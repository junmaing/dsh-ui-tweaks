# dsh-ui-tweaks

[![dsh.so risk: low](https://cdn.dsh.so/badge/dsh-ui-tweaks-junmaing.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge) [![dsh.so install · dsh 0.3.0-rc.1](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.3.0-rc.1.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

A switchable set of UI refinements for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH): bold sidebar titles, session status tints and workspace status dots, area rules, compact workspace rows, a streamlined sidebar and pinned workspaces; full-width `@` file names, a model provider label, and browser-local model aliases in the composer; a precise cache hit rate, context occupancy thresholds, and a DeepSeek balance capsule below the composer (peak/valley marked with `¥` / `¥¥`: `¥` valley, `¥¥` peak); and in-page completion and waiting-for-input chimes. UI and alerts only — model calls and tool flow are untouched.

Every switch lives in **Settings → Plugins → UI Tweaks**; Area rules, Streamlined sidebar, Completion sound and Waiting-for-input sound are off by default and the rest default to on.

Platforms: DSH Web (0.3.0-rc.4) and the Windows desktop app are verified; macOS is untested.

![Preview](docs/preview.png)

![Sidebar switch comparisons (left: off, right: on)](docs/sidebar-toggles.png)

**Install**

From npm:

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks
```

Or from GitHub:

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

Full guide (each switch, balance sources, threshold rationale, limitations): [docs/GUIDE.md](docs/GUIDE.md).

[MIT](LICENSE) · 中文: [README.md](README.md)
