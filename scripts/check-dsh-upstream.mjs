#!/usr/bin/env node
// Weekly watch of the upstream DSH release.
//
// Reads the supported range from `engines.dsh` in package.json and the latest
// verified release from `.github/dsh-upstream.json`, compares the npm
// dist-tags of `@deepseek-ai/dsh` with that baseline, and — with `--issue` —
// opens or updates a tracking issue in this repository. No dependencies: the
// small semver evaluator below only needs to cover the engine ranges this repo
// uses.
//
// Usage:
//   node scripts/check-dsh-upstream.mjs            # print the report only
//   node scripts/check-dsh-upstream.mjs --issue    # also create/update the issue
//                                                   # (needs GITHUB_TOKEN + GITHUB_REPOSITORY)

import { readFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PKG_NAME = '@deepseek-ai/dsh';
const PKG_PATH = PKG_NAME.replace('/', '%2F');
const REGISTRY = 'https://registry.npmjs.org';
const API = process.env.GITHUB_API_URL ?? 'https://api.github.com';
const ISSUE_LABEL = 'dsh-upstream';
const ISSUE_TITLE_PREFIX = 'DSH 上游版本更新';
const ISSUE_MARKER = '<!-- dsh-upstream-watch -->';
const UPSTREAM_RELEASES = 'https://github.com/deepseek-ai/deepseek-harness/releases';

// ---- minimal semver -------------------------------------------------------

const VERSION_RE = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/;

function parseVersion(input) {
  const m = VERSION_RE.exec(String(input).trim());
  if (!m) throw new Error(`Not a SemVer version: ${input}`);
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    prerelease: m[4] ? m[4].split('.') : [],
  };
}

function formatVersion(v) {
  return `${v.major}.${v.minor}.${v.patch}${v.prerelease.length ? '-' + v.prerelease.join('.') : ''}`;
}

function compareIdentifiers(a, b) {
  const an = /^\d+$/.test(a);
  const bn = /^\d+$/.test(b);
  if (an && bn) return Math.sign(Number(a) - Number(b));
  if (an) return -1;
  if (bn) return 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

function compareVersions(a, b) {
  for (const key of ['major', 'minor', 'patch']) {
    if (a[key] !== b[key]) return Math.sign(a[key] - b[key]);
  }
  if (!a.prerelease.length && !b.prerelease.length) return 0;
  if (!a.prerelease.length) return 1;
  if (!b.prerelease.length) return -1;
  const n = Math.max(a.prerelease.length, b.prerelease.length);
  for (let i = 0; i < n; i++) {
    if (a.prerelease[i] === undefined) return -1;
    if (b.prerelease[i] === undefined) return 1;
    const c = compareIdentifiers(a.prerelease[i], b.prerelease[i]);
    if (c) return c;
  }
  return 0;
}

function zeroPrerelease(major, minor, patch) {
  return { major, minor, patch, prerelease: ['0'] };
}

function expandComparator(token) {
  let op = '';
  for (const candidate of ['>=', '<=', '>', '<', '=', '^', '~']) {
    if (token.startsWith(candidate)) {
      op = candidate;
      token = token.slice(candidate.length);
      break;
    }
  }
  const v = parseVersion(token);
  if (op === '^') {
    const upper =
      v.major > 0
        ? zeroPrerelease(v.major + 1, 0, 0)
        : v.minor > 0
          ? zeroPrerelease(0, v.minor + 1, 0)
          : zeroPrerelease(0, 0, v.patch + 1);
    return [
      { op: '>=', v },
      { op: '<', v: upper },
    ];
  }
  if (op === '~') {
    return [
      { op: '>=', v },
      { op: '<', v: zeroPrerelease(v.major, v.minor + 1, 0) },
    ];
  }
  return [{ op: op || '=', v }];
}

function testComparator(comparator, version) {
  const cmp = compareVersions(version, comparator.v);
  switch (comparator.op) {
    case '>=':
      return cmp >= 0;
    case '<=':
      return cmp <= 0;
    case '>':
      return cmp > 0;
    case '<':
      return cmp < 0;
    case '=':
      return cmp === 0;
    default:
      throw new Error(`Unsupported operator: ${comparator.op}`);
  }
}

// Node-semver filtering for the subset of ranges used here: comparators,
// caret/tilde, space-separated AND, `||` OR. DSH evaluates engines.dsh with
// `includePrerelease: true`, so prerelease candidates are matched directly.
function satisfies(version, range) {
  for (const set of range.split('||')) {
    const tokens = set.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) continue;
    const comparators = tokens.flatMap(expandComparator);
    if (comparators.every((c) => testComparator(c, version))) return true;
  }
  return false;
}

// ---- GitHub API -----------------------------------------------------------

async function fetchJson(url, init = {}) {
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${url} -> ${res.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

function githubHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'dsh-ui-tweaks-upstream-watch',
    'Content-Type': 'application/json',
  };
}

async function ensureLabel(repo, headers) {
  const res = await fetch(`${API}/repos/${repo}/labels`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ name: ISSUE_LABEL, color: '0E8A16', description: 'DSH 上游版本更新跟踪' }),
  });
  // 422 means the label already exists.
  if (!res.ok && res.status !== 422) {
    throw new Error(`create label -> ${res.status} ${(await res.text()).slice(0, 300)}`);
  }
}

async function createOrUpdateIssue({ title, body }) {
  const repo = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  if (!repo || !token) {
    throw new Error('--issue requires GITHUB_REPOSITORY and GITHUB_TOKEN');
  }
  const headers = githubHeaders(token);
  await ensureLabel(repo, headers);
  const open = await fetchJson(
    `${API}/repos/${repo}/issues?state=open&labels=${encodeURIComponent(ISSUE_LABEL)}&per_page=100`,
    { headers },
  );
  const existing = open.find(
    (issue) => !issue.pull_request && issue.title.startsWith(ISSUE_TITLE_PREFIX),
  );
  if (!existing) {
    const created = await fetchJson(`${API}/repos/${repo}/issues`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ title, body, labels: [ISSUE_LABEL] }),
    });
    return { number: created.number, action: 'created' };
  }
  if (existing.title === title && existing.body === body) {
    return { number: existing.number, action: 'unchanged' };
  }
  await fetchJson(`${API}/repos/${repo}/issues/${existing.number}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ title, body }),
  });
  return { number: existing.number, action: 'updated' };
}

// ---- main -----------------------------------------------------------------

async function main() {
  const withIssue = process.argv.includes('--issue');
  const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const range = pkg.engines?.dsh;
  if (!range) throw new Error('package.json has no engines.dsh range');

  const baselineFile = JSON.parse(
    readFileSync(path.join(ROOT, '.github/dsh-upstream.json'), 'utf8'),
  );
  const baseline = parseVersion(baselineFile.verifiedVersion);
  const distTags = await fetchJson(`${REGISTRY}/-/package/${PKG_PATH}/dist-tags`);
  const tags = Object.entries(distTags)
    .map(([tag, version]) => ({ tag, version, parsed: parseVersion(version) }))
    .sort((a, b) => compareVersions(b.parsed, a.parsed));

  const newer = tags.filter((t) => compareVersions(t.parsed, baseline) > 0);
  const updateAvailable = newer.length > 0;
  const newest = updateAvailable ? newer[0] : null;

  const table = [
    '| dist-tag | 版本 | 相对已验证基线 | 在 `engines.dsh` 范围内 |',
    '|---|---|---|---|',
    ...tags.map((t) => {
      const cmp = compareVersions(t.parsed, baseline);
      const rel = cmp > 0 ? '**更新**' : cmp < 0 ? '更旧' : '相同';
      return `| \`${t.tag}\` | \`${t.version}\` | ${rel} | ${satisfies(t.parsed, range) ? '是' : '否'} |`;
    }),
  ].join('\n');

  const outOfRange = newer.some((t) => !satisfies(t.parsed, range));
  const summary = [
    `## DSH 上游版本检查`,
    '',
    `- 包：\`${PKG_NAME}\``,
    `- 当前声明：\`engines.dsh: ${range}\`（已验证基线 \`${formatVersion(baseline)}\`）`,
    `- 结果：${updateAvailable ? `发现更新版本 \`${newest.version}\`` : '无更新，基线已是最新'}`,
    '',
    table,
    '',
    updateAvailable
      ? outOfRange
        ? '⚠️ 有更新版本超出 `engines.dsh` 范围：插件会在不匹配的 DSH 上拒绝加载，需按 DSH 升级指南评估后再放宽范围。'
        : '更新版本在 `engines.dsh` 范围内，仍需回归验证。'
      : '',
  ]
    .join('\n')
    .trimEnd();

  console.log(summary);

  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
  }

  if (!withIssue || !updateAvailable) return;

  const title = `${ISSUE_TITLE_PREFIX}：${newest.version}`;
  const body = [
    ISSUE_MARKER,
    `DSH 上游 npm 包 \`${PKG_NAME}\` 出现了比当前已验证基线 \`${formatVersion(baseline)}\` 更新的版本。`,
    '',
    table,
    '',
    `- 当前声明：\`engines.dsh: ${range}\``,
    '- 上游发布页：' + UPSTREAM_RELEASES,
    '- npm 页面：https://www.npmjs.com/package/' + PKG_NAME,
    '',
    outOfRange
      ? '> ⚠️ 新版本超出 `engines.dsh` 范围：插件会被 DSH 以 `incompatible-version` 拒绝加载。先按官方升级指南评估插槽、服务与 DOM 结构变化，再放宽范围。'
      : '> 新版本仍在 `engines.dsh` 范围内，但本插件依赖 DSH 内部 DOM 选择器与插槽，仍需在目标版本上回归验证。',
    '',
    '### 处理清单',
    '- [ ] 阅读该版本的 DSH 升级说明与 Release Notes',
    '- [ ] 在目标版本上验证插件（Web；Windows 桌面）',
    '- [ ] 更新 `.github/dsh-upstream.json` 的 `verifiedVersion`、`engines.dsh`（如兼容范围有变）与 README 已验证版本',
    '- [ ] 发布新版插件并关闭本 issue',
    '',
    '_由 `.github/workflows/dsh-upstream.yml` 每周自动检查并更新本 issue。_',
  ].join('\n');

  const result = await createOrUpdateIssue({ title, body });
  console.log(`issue #${result.number} ${result.action}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
