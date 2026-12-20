# dsh-ui-tweaks

[![dsh.so risk: low](https://cdn.dsh.so/badge/dsh-ui-tweaks-junmaing.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge) [![dsh.so install · dsh 0.3.0-rc.1](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.3.0-rc.1.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）界面的一组可单独开关的界面微调：左侧栏的标题加粗、会话状态底纹（含工作区状态点）、上下框线、紧凑工作区行距、精简侧栏布局与工作区置顶；输入区的 @ 文件名宽度、模型供应商标签与浏览器本地的模型别名；输入框下方的精确缓存命中率、上下文占用分级与 DeepSeek 余额胶囊（峰谷用 `¥` / `¥¥` 标记：`¥` 谷时，`¥¥` 峰时）；以及页面内的完成提示音与等待交互提示音。只改界面与提示，不动模型交互。

全部开关在 **设置 → 插件 → 界面微调**；其中「上下框线」「精简侧栏布局」「完成提示音」「等待交互提示音」默认关闭，其余默认开启。

平台：DSH Web（0.3.0-rc.4）与 Windows 桌面版已验证；macOS 未实测。

![界面预览](docs/preview.png)

![左侧栏开关效果对比（左：关闭，右：开启）](docs/sidebar-toggles.png)

**安装**

从 npm：

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks
```

或从 GitHub：

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

完整说明（各开关作用、余额口径、阈值依据与已知限制）见 [docs/GUIDE.zh.md](docs/GUIDE.zh.md)。

[MIT](LICENSE) · English: [README.en.md](README.en.md)
