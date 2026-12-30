# dsh-ui-tweaks

[![dsh.so risk: low](https://cdn.dsh.so/badge/dsh-ui-tweaks-junmaing.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge) [![dsh.so 安装验证 · dsh 0.3.0-rc.4（插件 2.6.2，历史记录）](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.3.0-rc.4.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

> 兼容性说明：上方 dsh.so 安装验证徽章对应 **DSH 0.3.0-rc.4** 上的验证记录（插件 **2.6.2**，L5 运行验证通过）；徽章中的 `0.3.0-rc.4` 是 DSH 版本，不是本插件版本。**3.x 尚未在 dsh.so 复测**；本插件兼容 DSH 0.4.x 全系，当前已在 DSH Web 0.4.0-rc.2 上验证。

给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）界面的一组可单独开关的界面微调：左侧栏的标题加粗、会话状态底纹（含工作区状态点与完成绿点保留）、上下框线、紧凑工作区行距、精简侧栏布局（桌面版保留升级提示）与工作区置顶；输入区的 @ 文件名宽度、模型供应商标签与浏览器本地的模型别名；输入框下方的精确缓存命中率、上下文占用分级与 DeepSeek 余额胶囊（峰谷用 `¥` / `¥¥` 标记：`¥` 谷时，`¥¥` 峰时）；以及页面内的完成提示音与等待交互提示音。只改界面与提示，不动模型交互。

全部开关在 **设置 → 插件 → 界面微调**；其中「上下框线」「精简侧栏布局」「完成提示音」「等待交互提示音」默认关闭，其余默认开启。

平台：兼容 DSH 0.4.x 全系；已在 DSH Web（0.4.0-rc.2）验证，Windows、macOS 与 Linux 桌面版未实测。

![界面预览](docs/preview.png)

![左侧栏开关效果对比（左：关闭，右：开启）](docs/sidebar-toggles.png)

**安装**

适用于 DSH 0.4.x 全系：

从 npm：

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks
```

或从 GitHub：

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

**DSH 0.3.x 兼容安装：** 请安装 `@junmaing/dsh-ui-tweaks@2.6.2`。3.x 起要求 DSH 0.4.x；在 0.3.x 上安装不带版本号的包会解析到最新 3.x，并被 DSH 以版本不兼容拒绝加载。

```bash
dsh plugin --profile web add @junmaing/dsh-ui-tweaks@2.6.2
```

完整说明（各开关作用、余额口径、阈值依据与已知限制）见 [docs/GUIDE.zh.md](docs/GUIDE.zh.md)。

[MIT](LICENSE) · English: [README.en.md](README.en.md)
