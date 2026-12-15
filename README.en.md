# dsh-ui-tweaks

[![dsh.so install · dsh 0.3.0-alpha.1](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.3.0-alpha.1.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

A switchable set of UI refinements for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH): bold sidebar titles, session status tints and area rules; full-width `@` file names and a model provider label in the composer; a precise cache hit rate, context occupancy thresholds, and a DeepSeek balance capsule below the composer (peak/valley marked with `¥` / `¥¥`: `¥` valley, `¥¥` peak). Display only — model calls and tool flow are untouched.

Every switch lives in **Settings → Plugins → UI Tweaks** and defaults to on.

Platforms: DSH Web (0.3.0-rc.2) and the Windows desktop app are verified; macOS is untested.

![Preview](docs/preview.png)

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
