# dsh-ui-tweaks

[![dsh.so install · dsh 0.2.3-alpha.2](https://cdn.dsh.so/badge/install/dsh-ui-tweaks-junmaing@0.2.3-alpha.2.svg)](https://www.dsh.so/artifact/dsh-ui-tweaks-junmaing/?ref=badge-install)

给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）Web 界面的一组**可单独开关**的界面微调：主窗口文字列底色、会话状态底纹、会话区框线、@ 菜单文件名宽度、模型选择器显示供应商、缓存命中率精确值、**输入框下方 DeepSeek 余额胶囊（含峰谷时段）**、**上下文占用分级变色**。

全部开关在 **设置 → 插件 → 界面微调** 里，默认全开。

![界面预览](docs/preview.png)

---

## 功能

| 开关 | 默认 | 作用 |
|---|---|---|
| 运行中会话：标题加粗 | 开 | 侧边栏里正在运行的会话，标题用 600 字重 |
| 运行中会话：标题斜体 | 开 | 同上的斜体 |
| 会话底纹提示 | 开 | 按状态给侧栏会话行加内嵌底纹：运行中蓝、已完成绿、等待处理黄 |
| 会话区：上下框线 | 开 | 给侧栏会话区加 1px 上下框线，并取消列表底部 24px 渐隐 |
| 主窗口：文字列底色 | 开 | 会话视图里中间那条文字列铺一层更深的底色 + 左右 1px 细线，随拖动边界变宽 |
| 引用菜单：文件名占满行宽 | 开 | 取消 `@` 菜单里文件名 40% 的宽度上限 |
| 模型选择器：显示供应商 | 开 | 输入框旁模型选择器显示「供应商 / 模型」，DeepSeek 官方浅蓝、第三方亮黄 |
| 缓存命中率：精确到 0.001% | 开 | 在宿主的整数命中率右侧追加 `(97.432%)` 这样的三位小数精确值 |
| 输入框下方：DeepSeek 余额胶囊 | 开 | 常驻胶囊：余额 + 峰谷时段 + 下次切换；点击刷新 |
| 上下文占用：分级变色 | 开 | 宿主那个环形读数按占用分级上色：<50% 原样、50–70% 黄、>70% 红 |

### 余额胶囊

![谷时](docs/dock-valley.png)
![峰时](docs/dock-peak.png)

- **位置**：输入框卡片下方那排读数里，排在宿主的上下文环右侧。
- **数据源**（宿主侧只读路由 `/dsh-ui-tweaks/balance`）：
  1. `DEEPSEEK_API_KEY` → `https://api.deepseek.com/user/balance`（实际的充值钱包）
  2. 读不到时回退 DSH 自己的 `deepseekAccount.getBalance`（只登录、没有 API key 的场景），充值 + 赠金合并，与「账号与余额」设置卡片同口径
- **峰谷**：北京时间**工作日 9:00–12:00、14:00–18:00 = 峰时**（约 2× 计费），其余时段含周末、法定节假日全天 = 谷时；胶囊整颗按峰谷上底色（谷时淡绿、峰时淡琥珀）。节假日表已含 2026、2027，每年 11 月国务院发布次年安排后需补一行。
- **刷新**：进入会话即读一次，之后每 60 秒一次、切回标签页一次、点击胶囊一次；宿主侧缓存 30 秒并合并并发请求（点击会带 `?refresh=1` 跳过缓存）。
- **悬停**可看到：来源（API key / 账号）、更新时间、充值/赠金拆分、当前计费时段、下次切换倒计时、回退原因。
- **状态点**：绿 = 读到了，灰 = 请求中，红 = 读取失败（附原因）。

### 上下文占用分级

![黄色档](docs/dock-warn.png)
![红色档](docs/dock-danger.png)

只改宿主那个环形读数的颜色，不动它的点击明细面板。

阈值按本机实测的压缩触发点校准：DSH 的 `compaction-basic` 默认 `thresholdRatio 0.8`、`headroomTokens 65536`，本机路由窗口 1,000,000、请求预留 65,536，故**约 80% 触发自动压缩**，压缩后上下文回退到 ~15%。所以：

- 50% 起黄（距压缩 30 个点）
- 70% 起红（距压缩 10 个点，届时会砍掉大部分上下文）
- 换到更小窗口的模型时触发点会前移，届时该阈值需要同步调整（见 `client.js` 里 `ContextTint` 的注释）。

---

## 安装

要求：DSH Web（本插件只作用于 Web 界面），已在 **0.2.2-rc.5** 上验证。

**从 GitHub 安装（推荐）**

```bash
dsh plugin --profile web add git+https://github.com/junmaing/dsh-ui-tweaks.git
```

**本地开发（link）**

```bash
git clone https://github.com/junmaing/dsh-ui-tweaks.git
dsh plugin --profile web add link:/绝对路径/dsh-ui-tweaks
```

装好后在 **设置 → 插件 → 界面微调** 打开所需开关；改 `client.js` 后刷新页面即可生效，改 `index.js` 需要重载插件。

## 结构

```
index.js           宿主半边：唯一的路由 /dsh-ui-tweaks/balance（只读，读余额并回退账号）
client.js          Web 半边：样式表 + 三个 dock 条目（余额胶囊、上下文分级、精确命中率）+ 开关页
cordis.patch.yml   bundle 挂载声明
locale/            插件页的中英文标题与描述
docs/              截图
```

无第三方依赖：宿主半边只用 Node 内置 `fetch`，Web 半边只用页面已提供的 React 与 slot API。

## 已知限制

- 余额胶囊只在**会话内**出现；新建会话的居中输入框不渲染这排 dock 插槽，那里看不到。
- 峰谷节假日表是静态数据，2028 年及以后按「工作日与否」计算，节假日会误判为峰时，需补表。
- 余额路由需要页面自身的登录 cookie（与 `/api` 同一套鉴权）；未登录访问返回 401。
- 本插件改了宿主界面的颜色与布局，升级 DSH 后如个别选择器失效，属预期内的维护成本。

## 许可

[MIT](LICENSE)

---

English: [README.en.md](README.en.md)
