# dsh-ui-tweaks guide

[Back to README](../README.en.md)

A switchable set of DSH UI refinements, thirteen in total, arranged in four groups: sidebar, composer, readouts, and sound alerts. UI and alerts only — prompts, tool calls, and model output are untouched.

The switches live in **Settings → Plugins → UI Tweaks**; Area rules, Streamlined sidebar, Completion sound, and Waiting-for-input sound are off by default and the rest default to on.

## Sidebar UI tweaks

<table>
  <thead>
    <tr>
      <th width="20%">Switch</th>
      <th width="10%">Default</th>
      <th width="70%">Effect</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="20%">Bold title</td>
      <td width="10%">on</td>
      <td width="70%">Sidebar title of a running Session at weight 600</td>
    </tr>
    <tr>
      <td width="20%">Session status tints</td>
      <td width="10%">on</td>
      <td width="70%">Inset tint per Session status: a running Session is blue, a completed Session is green, a waiting Session is yellow; Workspace rows show the same status dots between the folder icon and name, ordered yellow, green, blue when several types are present, and keep them after the Workspace's Sessions are folded. The green completion reminder stays visible when another page covers the Session or when the Session remains open in the background; it clears when you open or click that Session, start a new turn, or use DSH's Mark as read</td>
    </tr>
    <tr>
      <td width="20%">Area rules</td>
      <td width="10%">off</td>
      <td width="70%">1px rules above and below the sidebar session area; the sidebar list's bottom fade is dropped</td>
    </tr>
    <tr>
      <td width="20%">Compact workspace rows</td>
      <td width="10%">on</td>
      <td width="70%">Workspace and Session rows drop from 32px to 22px with text size unchanged; about 40% more rows fit on screen. Multi-line 48px search results keep their shipped size</td>
    </tr>
    <tr>
      <td width="20%">Streamlined sidebar</td>
      <td width="10%">off</td>
      <td width="70%">The account avatar (no nickname beside it) takes the logo slot and shows the nickname on hover; the fish mark moves inside New Session, which joins the top row between the avatar and the collapse button; the five global panels become one icon row whose labels show on hover or keyboard focus in the same dark tooltip style as the rest of the app, with the vertical gap between the top-row buttons and the icon row tightened to match the compact Session rows; the sidebar footer hides only the extra actions and account row, keeps the host connection-status notice below the session-list rule, and releases its space when the notice disappears; the bottom fade is removed. In the collapsed rail the avatar stays at the top-left above the fish/expand toggle. On Windows, macOS and Linux desktop, the host update prompt moves between the avatar and New Session while it is present, compressing New Session, and collapses to zero width when there is no prompt. Windows keeps its collapse button in the native titlebar while the avatar and New Session still share the top row; macOS desktop keeps the host top strip and its toggle while the avatar and New Session share the row just below it; the rest still applies</td>
    </tr>
    <tr>
      <td width="20%">Pinned workspaces</td>
      <td width="10%">on</td>
      <td width="70%">Pin or unpin a Workspace from its menu (<code>…</code> or right-click); pinned Workspaces move to the top, each group keeps its base order, and a pinned row shows a pin icon after its title; the pin set is stored only in the current browser</td>
    </tr>
  </tbody>
</table>

### Switch comparisons

In the combined image, each switch shows off on the left and on on the right (demo data).

![Sidebar switch comparisons: off / on](sidebar-toggles.png)

### Pinned workspaces

- Choose **Pin workspace** / **Unpin workspace** from a Workspace row's `…` menu or its right-click menu.
- Display order: pinned Workspaces first, then the rest; both groups keep the host's base Workspace order.
- Pin and unpin only move a Workspace between the two groups without rewriting that base order. Dragging reorders within the same group only; cross-group drops are ignored (use the menu to switch groups).
- Pinned rows show the same pin icon as a pinned Session, after the title. The pin set is stored in this browser's `localStorage` and is not synced to the account.

## Composer UI tweaks

<table>
  <thead>
    <tr>
      <th width="20%">Switch</th>
      <th width="10%">Default</th>
      <th width="70%">Effect</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="20%">Full-width file names</td>
      <td width="10%">on</td>
      <td width="70%">Drops the 40% width cap on file names in the <code>@</code> menu</td>
    </tr>
    <tr>
      <td width="20%">Show model provider</td>
      <td width="10%">on</td>
      <td width="70%">The selector is tinted by provider: the official DeepSeek API is blue, other providers are yellow; the trigger shows only the model name and reasoning depth, with the full provider in the hover title and dropdown groups</td>
    </tr>
  </tbody>
</table>

### Model aliases

In the plugin settings page's “Model aliases” card, pick a model from the host catalog (options read “provider / model name”), enter a custom display name, and save. Aliases live in browser-local `localStorage` and apply only to this browser:

- The model button beside the composer and the dropdown model list show the alias; the reasoning depth rendered separately by the host is unchanged.
- The hover tooltip still shows the full “provider / model name · reasoning depth”.
- To edit an alias, select the model in the dropdown (the current alias fills the name field), change it, and press “Save”.
- Select a model and use “Clear”, press “Remove” in the list, or save an empty name to restore the default name.

## Readout UI tweaks

<table>
  <thead>
    <tr>
      <th width="20%">Switch</th>
      <th width="10%">Default</th>
      <th width="70%">Effect</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="20%">Precise cache hit rate</td>
      <td width="10%">on</td>
      <td width="70%">After the host's whole-percent cache hit rate, appends the precise cache hit rate to three decimals, such as <code>(97.432%)</code></td>
    </tr>
    <tr>
      <td width="20%">Context occupancy thresholds</td>
      <td width="10%">on</td>
      <td width="70%">Recolours the context occupancy reading below the composer (ring and percentage): amber from 50%, red above 70%</td>
    </tr>
    <tr>
      <td width="20%">Balance capsule</td>
      <td width="10%">on</td>
      <td width="70%">A standing capsule below the composer with balance, pricing tier and next switch; click to refresh. ¥ is the valley rate, ¥¥ the peak rate</td>
    </tr>
  </tbody>
</table>

### Balance capsule

![Valley: balance capsule shows ¥](dock-valley.png)
![Peak: balance capsule shows ¥¥](dock-peak.png)

- **Where**: the row of readings below the composer card, to the right of the host's context ring.
- **Pricing tier**: `¥` for the valley rate and `¥¥` for the peak rate. The marker is language-neutral and does not change with the interface language; hover and screen readers still spell out “valley / peak”, the current window, and the countdown to the next switch.
- **Data** (one read-only host route, `/dsh-ui-tweaks/balance`):
  1. `DEEPSEEK_API_KEY` against `https://api.deepseek.com/user/balance` — the wallet the API actually bills;
  2. otherwise DSH's own `deepseekAccount.getBalance` for a login-only setup, recharge and bonus wallets summed the way the account settings card does.
- **Pricing window**: weekdays 09:00–12:00 and 14:00–18:00 Beijing time are peak (roughly 2×), everything else — nights, weekends, Chinese public holidays — is valley. The whole capsule is tinted by that window: pale green for valley, pale amber for peak. The holiday table carries 2026 and 2027; refresh it when the next year's notice lands.
- **Refresh**: on mount, every 60 s, on tab return, and on click. The host caches for 30 s and coalesces concurrent reads; a click passes `?refresh=1` to bypass that cache.
- **Hover** shows the source, the reading time, the recharge/bonus split, the current pricing window, the countdown to the next switch, and why the API-key route failed when it did.
- **Status dot**: green when the reading came back, grey while a request is out, red on failure (with the reason in the tooltip).

### Context occupancy thresholds

![Amber](dock-warn.png)
![Red](dock-danger.png)

Only the colour of the context occupancy reading below the composer (ring and percentage) changes; its click-open breakdown keeps working.

The thresholds follow where compaction actually fires on this route: DSH's `compaction-basic` uses `thresholdRatio 0.8` with a 65,536-token headroom, and the routed model's 1,000,000-token window reserves 65,536 output tokens — so **compaction triggers at about 80%** and leaves roughly 15% behind. Hence amber from 50% (30 points of room) and red from 70% (10 points, at which point most of the context is about to be summarised away). Smaller-window models move the trigger earlier; see the note in `ContextTint` inside `client.js`.

## Sound alerts

<table>
  <thead>
    <tr>
      <th width="20%">Switch</th>
      <th width="10%">Default</th>
      <th width="70%">Effect</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="20%">Completion sound</td>
      <td width="10%">off</td>
      <td width="70%">Plays an ascending C-major arpeggio (do–mi–so–do) when a Session finishes a turn; a manual stop stays silent; whether or not it is being viewed or already read</td>
    </tr>
    <tr>
      <td width="20%">Waiting-for-input sound</td>
      <td width="10%">off</td>
      <td width="70%">Plays an ascending D-minor arpeggio (re–fa–la) when a Session waits for you to answer a question or approve an authorization</td>
    </tr>
  </tbody>
</table>

The chimes are synthesized in the page with Web Audio. No audio files, whale widget, or system-notification permission are needed, and the Web client and the Windows, macOS and Linux desktop apps (all Chromium) behave the same.

- **Completion sound**: follows the Session's running state and plays when a running turn ends, after checking that turn's `turn/end` reason; a manual stop (`aborted`) stays silent. It no longer relies on the unread reminder, so it still sounds for a normal completion while you watch the Session.
- **Waiting-for-input sound**: follows the host's `pendingInteraction` (questions, plan reviews, approvals), and plays when one appears.
- **Tone and tempo**: completion is a C-major arpeggio do–mi–so–do (C5–E5–G5–C6, about 0.21 s between notes, the last one held); waiting is a D-minor arpeggio re–fa–la (D5–F5–A5, about 0.22 s between notes, ending on the open fifth). The two sets share no note, so they are easy to tell apart; both use a soft glockenspiel/marimba colour (sine fundamental plus a quieter octave partial) and last roughly 1.2–1.4 s.
- **Only while the page is open**: a closed browser cannot sound; a muted tab, muted system output, or very low volume also silences it.
- **Unlock audio first**: browsers require one user interaction before audio may play. After enabling a switch, click **Preview completion** or **Preview waiting** in the Sound alerts card (Settings) once to unlock it.

## Install

Applies to DSH Web and the Windows, macOS and Linux desktop apps. This plugin supports all DSH 0.4.x releases; DSH Web **0.4.0-rc.2** is verified, and the Windows, macOS and Linux desktop apps are untested. The dsh.so install-verified record is for plugin **2.6.2** on **DSH 0.3.0-rc.4** (L5 runtime verification passed); **3.x has not yet been re-verified on dsh.so**.

For DSH 0.4.x:

From npm:

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks
```

Or from GitHub:

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

Local development:

```bash
git clone https://github.com/junmaing/dsh-ui-tweaks.git
dsh plugin --profile web add link:/absolute/path/dsh-ui-tweaks
```

After installation, open **Settings → Plugins → UI Tweaks** and choose the switches you want. Refresh the page after editing `client.js`; reload the plugin after editing `index.js`.

**DSH 0.3.x compatibility install:** install `@junmaing/dsh-ui-tweaks@2.6.2`. Version 3.x requires DSH 0.4.x; 0.3.x rejects it as incompatible.

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks@2.6.2
```

## Structure

```
index.js           Host half: the single /dsh-ui-tweaks/balance route (read-only, API-key wallet with account fallback)
client.js          Web half: stylesheet + three dock entries (balance capsule, context colours, precise hit rate) + the four-group switch page + in-page sound alerts
cordis.patch.yml   Bundle mount declaration
locale/            Plugin page titles, descriptions and the detail-document declaration
docs/              Screenshots, the plugin-page detail documents (DETAIL) and this guide (GUIDE)
```

No third-party dependencies: the host half uses Node's built-in `fetch`, and the Web half only uses the React and slot APIs the page already provides plus the browser's Web Audio.

## Known limitations

- The balance capsule appears only **inside a Session**; the centred composer of a new Session does not render that dock row.
- The holiday table is static: from 2028 on, only weekdays are considered, so holidays are misclassified as peak until the table is extended.
- The balance route needs the page's own login cookie (the same auth as `/api`); an unauthenticated request gets 401.
- The plugin changes host colours and layout; if a selector breaks after a DSH upgrade, that is expected maintenance.

## License

[MIT](../LICENSE)
