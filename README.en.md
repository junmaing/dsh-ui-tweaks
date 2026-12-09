# dsh-ui-tweaks

[![dsh.so install · dsh 0.2.3-alpha.2](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.2.3-alpha.2.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

A switchable set of Web UI refinements for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH): a surface for the center text column, sidebar status tints, a framed session area, full-width names in the `@` menu, the provider in the composer model label, a precise cache-hit readout, a **DeepSeek balance capsule with peak/valley pricing** below the composer, and **threshold colours on the context-occupancy meter**.

Every switch lives in **Settings → Plugins → UI Tweaks** and defaults to on.

![Preview](docs/preview.png)

## What it does

| Switch | Default | Effect |
|---|---|---|
| Running Session: bold title | on | Sidebar title of a running Session at weight 600 |
| Running Session: italic title | on | Italics for the same title |
| Session row tints | on | Inset tint per status: blue running, green completed, yellow waiting |
| Session area: top and bottom rules | on | 1px rules above and below the sidebar session area; the list's bottom fade is dropped |
| Main window: text column surface | on | A deeper surface for the reading column plus a 1px hairline on each edge; follows the drag handles |
| Reference menu: full-width file names | on | Drops the 40% width cap on file names in the `@` menu |
| Model selector: show the provider | on | Captions the composer selector with “provider / model”; pale blue for the official DeepSeek API, amber for third parties |
| Cache hit rate: 0.001% precision | on | Appends a precise value such as `(97.432%)` after the host's whole-percent readout |
| DeepSeek balance capsule below the composer | on | A standing capsule with balance, pricing window and next switch; click to refresh |
| Context occupancy: threshold colours | on | Recolours the host's ring reading: unchanged below 50%, amber 50–70%, red above 70% |

### Balance capsule

![Valley](docs/dock-valley.png)
![Peak](docs/dock-peak.png)

- **Where**: the row of readings below the composer card, to the right of the host's context ring.
- **Data** (one read-only host route, `/dsh-ui-tweaks/balance`):
  1. `DEEPSEEK_API_KEY` against `https://api.deepseek.com/user/balance` — the wallet the API actually bills;
  2. otherwise DSH's own `deepseekAccount.getBalance` for a login-only setup, recharge and bonus wallets summed the way the account settings card does.
- **Pricing window**: weekdays 09:00–12:00 and 14:00–18:00 Beijing time are peak (roughly 2×), everything else — nights, weekends, Chinese public holidays — is valley. The whole capsule is tinted by that window: pale green for valley, pale amber for peak. The holiday table carries 2026 and 2027; refresh it when the next year's notice lands.
- **Refresh**: on mount, every 60 s, on tab return, and on click. The host caches for 30 s and coalesces concurrent reads; a click passes `?refresh=1` to bypass that cache.
- **Hover** shows the source, the reading time, the recharge/bonus split, the current pricing window, the countdown to the next switch, and why the API-key route failed when it did.
- **Status dot**: green when the reading came back, grey while a request is out, red on failure (with the reason in the tooltip).

### Context occupancy thresholds

![Amber](docs/dock-warn.png)
![Red](docs/dock-danger.png)

Only the host ring's colour changes; its click-open breakdown keeps working.

The thresholds follow where compaction actually fires on this route: DSH's `compaction-basic` uses `thresholdRatio 0.8` with a 65,536-token headroom, and the routed model's 1,000,000-token window reserves 65,536 output tokens — so **compaction triggers at about 80%** and leaves roughly 15% behind. Hence amber from 50% (30 points of room) and red from 70% (10 points, at which point most of the context is about to be summarised away). Smaller-window models move the trigger earlier; see the note in `ContextTint` inside `client.js`.

## Install

Requires DSH Web; verified on **0.2.2-rc.5**.

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

Local development:

```bash
git clone https://github.com/junmaing/dsh-ui-tweaks.git
dsh plugin --profile web add link:/absolute/path/to/dsh-ui-tweaks
```

Then open **Settings → Plugins → UI Tweaks**. `client.js` changes apply on a page refresh; `index.js` changes need the plugin reloaded.

## Layout

```
index.js           Host half: the single read-only /dsh-ui-tweaks/balance route
client.js          Web half: stylesheet + three dock entries + the settings page
cordis.patch.yml   Bundle mount declaration
locale/            Plugin-page title and description
docs/              Screenshots
```

No third-party dependencies: the host half uses Node's built-in `fetch`, the Web half uses the React and slot APIs the page already provides.

## Known limits

- The capsule only appears inside a Session; a brand-new Session's centred composer does not render that dock slot.
- The holiday table is static data; 2028 onward falls back to the weekday rule and would treat holidays as peak until the table is updated.
- The balance route needs the page's own login cookie (the same gate as `/api`); an unauthenticated request gets a 401.
- A DSH upgrade may rename a CSS module the stylesheet targets; that is ordinary maintenance for a UI tweak bundle.

## License

[MIT](LICENSE)

---

中文说明：[README.md](README.md)
