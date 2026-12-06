/**
 * Host half of the ui-tweaks bundle.
 *
 * Almost every capability is visual and lives in the Web client half
 * (`./client`). The one thing the browser cannot do on its own is read the
 * DeepSeek account balance: the wallet endpoint needs the API key, and the
 * key never reaches the page. So this module answers a single same-origin
 * read-only route, `/dsh-ui-tweaks/balance`, and the client pill renders whatever
 * it returns.
 *
 * Data sources, in the same order the whale widget uses:
 *   1. the configured `DEEPSEEK_API_KEY` against `api.deepseek.com/user/balance`
 *      (that is the wallet the API actually bills);
 *   2. DSH's own `deepseekAccount` service for a signed-in account that has no
 *      API key (login-only setups).
 * The route never carries a credential outward: it returns only amounts, the
 * currency, and which source answered.
 */

/** Reuse one reading for this long before asking DeepSeek again. */
const BALANCE_TTL_MS = 30_000
/** One upstream request may take at most this long. */
const REQUEST_TIMEOUT_MS = 8_000
const API_BALANCE_URL = 'https://api.deepseek.com/user/balance'

/** Last good or last failed reading, so a burst of widgets costs one request. */
let cache = null
/** The in-flight reading, shared by concurrent callers. */
let inflight = null

/**
 * Answer one JSON body.
 * @param {import('node:http').ServerResponse} res - response to own.
 * @param {number} status - HTTP status.
 * @param {unknown} payload - JSON-serializable body.
 */
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

/**
 * Reject a request that did not come from this page's own origin.
 *
 * The route exposes an amount, not a secret, but a cross-site page must not be
 * able to read the owner's balance by pointing a form or fetch at it. Same-site
 * navigation markers plus an Origin/Host comparison cover that without breaking
 * a LAN deployment (where the Host is not loopback).
 *
 * @param {import('node:http').IncomingMessage} req - incoming request.
 * @returns {number | null} status to reject with, or null to continue.
 */
function crossOriginRejection(req) {
  try {
    const headers = req.headers ?? {}
    const host = String(headers.host ?? '').toLowerCase()
    if (host === '') return 403
    if (String(headers['sec-fetch-site'] ?? '').toLowerCase() === 'cross-site') return 403
    const origin = headers.origin
    if (typeof origin === 'string' && origin !== '' && origin !== 'null') {
      let parsed
      try { parsed = new URL(origin) } catch { return 403 }
      if (parsed.host.toLowerCase() !== host) return 403
    }
    return null
  } catch {
    return 403
  }
}

/**
 * One short reason string for a failed step, safe to show in the tooltip.
 * @param {unknown} error - thrown value.
 * @returns {string} the message or the value's text.
 */
function reasonOf(error) {
  const message = error instanceof Error ? error.message : String(error)
  return message.slice(0, 160)
}

/**
 * Read a finite number, or null when the field is absent or unusable.
 * @param {unknown} value - wire value.
 * @returns {number | null} parsed amount.
 */
function amount(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

/**
 * Balance through the configured API key.
 * @param {import('@deepseek-ai/cordis').Context} ctx - host context.
 * @returns {Promise<object>} a successful reading or a failure with `error`.
 */
async function readApiKeyBalance(ctx) {
  let credentials
  try {
    credentials = ctx.get('credentials')
  } catch {
    credentials = undefined
  }
  if (credentials === undefined || typeof credentials.resolve !== 'function') {
    return { ok: false, error: '凭据服务不可用' }
  }
  let credential
  try {
    credential = await credentials.resolve('DEEPSEEK_API_KEY')
  } catch (error) {
    return { ok: false, error: `API key 读取失败：${reasonOf(error)}` }
  }
  if (credential === undefined || credential === null) {
    return { ok: false, error: '未配置 DEEPSEEK_API_KEY' }
  }
  if (typeof credential.value !== 'string' || credential.value === '') {
    return { ok: false, error: 'API key 记录为空' }
  }
  let response
  try {
    response = await fetch(API_BALANCE_URL, {
      headers: { Authorization: `Bearer ${credential.value}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (error) {
    return { ok: false, error: `余额接口请求失败：${reasonOf(error)}` }
  }
  if (!response.ok) return { ok: false, error: `余额接口 HTTP ${response.status}` }
  let data
  try {
    data = await response.json()
  } catch {
    return { ok: false, error: '余额接口返回不是合法 JSON' }
  }
  const infos = Array.isArray(data?.balance_infos) ? data.balance_infos : []
  const info = infos.find((entry) => entry?.currency === 'CNY' && amount(entry.total_balance) !== null)
    ?? infos.find((entry) => amount(entry.total_balance) !== null)
    ?? null
  if (info === null) return { ok: false, error: '余额接口返回结构异常' }
  return {
    ok: true,
    source: 'apikey',
    currency: String(info.currency ?? 'CNY'),
    total: amount(info.total_balance),
    recharge: amount(info.topped_up_balance),
    bonus: amount(info.granted_balance),
    at: new Date().toISOString(),
  }
}

/**
 * Balance of a signed-in DeepSeek account, through DSH's own service.
 *
 * A login-only setup has no API key, and this service owns the token, the
 * platform headers, and expiry handling. The wallet is split into recharge
 * (`value`) and bonus (`bonusWallets`) lists; both count, which is also what
 * the account settings card shows.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx - host context.
 * @returns {Promise<object|null>} a reading, or null when unavailable.
 */
async function readAccountBalance(ctx) {
  let account
  try {
    account = ctx.get('deepseekAccount')
  } catch {
    account = undefined
  }
  if (account === undefined || typeof account.getBalance !== 'function') return null
  let result
  try {
    result = await account.getBalance({
      version: String(process.env.DSH_CLIENT_VERSION ?? process.env.DSH_VERSION ?? 'unknown'),
      locale: String(process.env.DSH_LOCALE ?? '') || 'zh_CN',
      timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
    })
  } catch {
    return null
  }
  if (result === null || result === undefined || result.status !== 'ready') return null
  const wallets = [
    ...(Array.isArray(result.value) ? result.value : []),
    ...(Array.isArray(result.bonusWallets) ? result.bonusWallets : []),
  ].filter((wallet) => wallet !== null && typeof wallet === 'object' && amount(wallet.balance) !== null)
  if (wallets.length === 0) return null
  const currencyOf = (wallet) => String(wallet.currency ?? 'CNY').toUpperCase()
  const funded = wallets.filter((wallet) => amount(wallet.balance) > 0)
  const picked = funded.find((wallet) => currencyOf(wallet) === 'CNY')
    ?? funded[0]
    ?? wallets.find((wallet) => currencyOf(wallet) === 'CNY')
    ?? wallets[0]
  const currency = currencyOf(picked)
  const sumOf = (list, predicate) => list
    .filter((wallet) => currencyOf(wallet) === currency && predicate(wallet))
    .reduce((total, wallet) => total + amount(wallet.balance), 0)
  const recharge = sumOf(Array.isArray(result.value) ? result.value : [], () => true)
  const bonus = sumOf(Array.isArray(result.bonusWallets) ? result.bonusWallets : [], () => true)
  return {
    ok: true,
    source: 'account',
    currency,
    total: Number((recharge + bonus).toFixed(6)),
    recharge: Number(recharge.toFixed(6)),
    bonus: Number(bonus.toFixed(6)),
    at: new Date().toISOString(),
  }
}

/**
 * One reading, cached and de-duplicated.
 * @param {import('@deepseek-ai/cordis').Context} ctx - host context.
 * @param {boolean} force - bypass the cached reading.
 * @returns {Promise<object>} the payload to serve.
 */
function readBalance(ctx, force) {
  if (!force && cache !== null && Date.now() - cache.atMs < BALANCE_TTL_MS) return Promise.resolve(cache.payload)
  if (inflight !== null) return inflight
  inflight = (async () => {
    const apiKey = await readApiKeyBalance(ctx)
    if (apiKey.ok) return apiKey
    const account = await readAccountBalance(ctx)
    /* The fallback succeeds for a login-only setup, but it also hides a broken
       API key. Carry the first route's reason so the tooltip can say which
       wallet answered and why the other one did not. */
    if (account !== null) return { ...account, fallbackError: apiKey.error }
    return { ok: false, error: `${apiKey.error}；账号登录路：读取不到余额` }
  })().then(
    (payload) => {
      cache = { atMs: Date.now(), payload }
      inflight = null
      return payload
    },
    () => {
      const payload = { ok: false, error: '余额读取失败' }
      cache = { atMs: Date.now(), payload }
      inflight = null
      return payload
    },
  )
  return inflight
}

/**
 * Mount the balance route for the client pill.
 * @param {import('@deepseek-ai/cordis').Context} ctx - host context.
 */
export function apply(ctx) {
  /* The web server may not exist (headless bundles), and a missing carrier must
     not keep the visual half out: wait for it locally instead of injecting on
     the plugin itself. */
  ctx.inject(['webServer'], (scope) => {
    scope.effect(() => scope.webServer.register({
      kind: 'exact',
      path: '/dsh-ui-tweaks/balance',
      handler: async (req, res) => {
        if (crossOriginRejection(req) !== null) {
          sendJson(res, 403, { ok: false, error: 'cross-origin request' })
          return
        }
        /* The gate the page's own API calls pass through: Host/Origin trust plus
           the signed browser cookie. Delegated rather than re-implemented, so a
           plugin route is exactly as reachable as the UI that renders it — an
           unauthenticated client on the LAN reads nothing but a 401. A host
           without the service keeps the fence above. */
        try {
          const connection = ctx.get('connection')
          const rejection = connection === undefined || typeof connection.requestRejection !== 'function'
            ? undefined
            : connection.requestRejection(req)
          if (rejection !== undefined && rejection !== null && rejection !== false) {
            sendJson(res, typeof rejection === 'number' ? rejection : 403, { ok: false, error: 'unauthenticated' })
            return
          }
        } catch {
          sendJson(res, 403, { ok: false, error: 'unauthenticated' })
          return
        }
        const method = String(req.method ?? 'GET').toUpperCase()
        if (method !== 'GET' && method !== 'HEAD') {
          sendJson(res, 405, { ok: false, error: 'method not allowed' })
          return
        }
        const force = new URL(String(req.url ?? '/'), 'http://localhost').searchParams.get('refresh') === '1'
        let payload
        try {
          payload = await readBalance(ctx, force)
        } catch {
          payload = { ok: false, error: '余额读取失败' }
        }
        sendJson(res, 200, payload)
      },
    }), 'ui-tweaks: balance route')
  })
}
