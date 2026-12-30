# dsh-ui-tweaks

[![dsh.so risk: low](https://cdn.dsh.so/badge/dsh-ui-tweaks-junmaing.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge) [![dsh.so install · dsh 0.3.0-rc.4 (plugin 2.6.2, historical)](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.3.0-rc.4.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

> Compatibility note: the dsh.so install-verified badge above records validation on **DSH 0.3.0-rc.4** for plugin **2.6.2** (L5 runtime verification passed); `0.3.0-rc.4` in the badge is the DSH version, not this plugin's version. **Version 3.x has not yet been re-verified on dsh.so.** This plugin supports all DSH 0.4.x releases; the currently verified environment is DSH Web 0.4.0-rc.2.

A switchable set of UI refinements for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH): bold sidebar titles, session status tints and workspace status dots (with a retained completion reminder), area rules, compact workspace rows, a streamlined sidebar (including the desktop update prompt) and pinned workspaces; full-width `@` file names, a model provider label, and browser-local model aliases in the composer; a precise cache hit rate, context occupancy thresholds, and a DeepSeek balance capsule below the composer (peak/valley marked with `¥` / `¥¥`: `¥` valley, `¥¥` peak); and in-page completion and waiting-for-input chimes. UI and alerts only — model calls and tool flow are untouched.

Every switch lives in **Settings → Plugins → UI Tweaks**; Area rules, Streamlined sidebar, Completion sound and Waiting-for-input sound are off by default and the rest default to on.

Platforms: compatible with all DSH 0.4.x releases; verified on DSH Web (0.4.0-rc.2); the Windows, macOS and Linux desktop apps are untested.

![Preview](docs/preview.png)

![Sidebar switch comparisons (left: off, right: on)](docs/sidebar-toggles.png)

**Install**

For DSH 0.4.x:

From npm:

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks
```

Or from GitHub:

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

**DSH 0.3.x compatibility install:** install `@junmaing/dsh-ui-tweaks@2.6.2`. Version 3.x requires DSH 0.4.x; on 0.3.x, installing without a version resolves to the latest 3.x, which DSH rejects as incompatible.

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks@2.6.2
```

Full guide (each switch, balance sources, threshold rationale, limitations): [docs/GUIDE.md](docs/GUIDE.md).

[MIT](LICENSE) · 中文: [README.md](README.md)
