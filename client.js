window.__ModuleLoader__.load({
  id: '@junmaing/dsh-ui-tweaks',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const PACKAGE = '@junmaing/dsh-ui-tweaks';
    const NS = 'ui-tweaks';
    const STORAGE_KEY = 'dsh-ui-tweaks';
    const DEFAULTS = {
      bold: true,
      italic: true,
      tint: true,
      listFrame: true,
      menuNameWide: true,
      providerModel: true,
      preciseCacheHit: true,
      centerColumn: true,
      balancePill: true,
      contextTint: true,
    };

    const zh = {
      'settings.bold.title': '运行中会话：标题加粗',
      'settings.bold.description': '侧边栏里正在运行的会话，标题使用加粗字重。',
      'settings.italic.title': '运行中会话：标题斜体',
      'settings.italic.description': '侧边栏里正在运行的会话，标题使用斜体。',
      'settings.tint.title': '会话底纹提示',
      'settings.tint.description': '按状态给侧栏会话行叠加内嵌底纹：运行中蓝色、已完成绿色、等待处理黄色；选中与悬停时宿主原有灰底保留在下面。',
      'settings.frame.title': '会话区：上下框线',
      'settings.frame.description': '给侧栏的会话区（标题、搜索、按钮和列表）加 1px 上下框线，并取消列表底部的 24px 渐隐遮罩；关闭后恢复默认样式。',
      'settings.menuName.title': '引用菜单：文件名占满行宽',
      'settings.menuName.description': '取消 @ 引用菜单（含逐级进入的目录列表）里文件名 40% 的宽度上限，让文件名占用整行剩余宽度；带路径说明的行，空间不足时先压缩说明文字。',
      'settings.providerModel.title': '模型选择器：显示供应商',
      'settings.providerModel.description': '把输入框旁模型选择器的文字改成「供应商 / 模型名」，供应商部分加粗亮蓝；并给选择器上底色：DeepSeek 官方为浅蓝，第三方为亮黄。下拉菜单和模型选项只显示模型名、不上底色。',
      'settings.preciseCacheHit.title': '缓存命中率：精确到 0.001%',
      'settings.preciseCacheHit.description': '在输入框下方宿主那个整数命中率右侧，追加一个括号形式的精确值，如「(97.432%)」，固定三位小数；宿主原有的显示保持不变。',
      'settings.centerColumn.title': '主窗口：文字列底色',
      'settings.centerColumn.description': '只在会话视图生效：给中间那一列文字（宽度就是左右两条可拖动边界调的那条）铺一层比两侧空白更深的底色，并在列的左右各描一条 1px 细线；拖动边界时底色跟着变宽变窄。设置、插件等页面不受影响。',
      'settings.balancePill.title': '输入框下方：DeepSeek 余额胶囊',
      'settings.balancePill.description': '在输入框下方那排读数里加一个胶囊：余额、当前峰谷时段和下次切换时间，点一下立即刷新。余额优先取 DEEPSEEK_API_KEY 的接口，读不到时回退到已登录的 DeepSeek 账号余额。',
      'settings.contextTint.title': '上下文占用：分级变色',
      'settings.contextTint.description': '给输入框下方宿主的上下文占用读数按占用分级上色：50% 以下保持原样，50%–70% 黄色，70% 以上红色，环形与百分比一起变色。红＝压缩将至：当前路由（1M 窗口、预留 64K 输出）在约 80% 触发自动压缩，压缩后上下文回退到约 15%，请在那之前收尾或换会话。',
      'balance.loading': '读取中',
      'balance.none': '—',
      'balance.peak': '峰时',
      'balance.valley': '谷时',
      'balance.unit': '余额',
      'balance.aria': 'DeepSeek 余额 {amount}，{phase}',
      'balance.error.aria': 'DeepSeek 余额读取失败，{phase}',
      'balance.error.label': '余额读取失败',
      'balance.fallback': 'API key 路：{reason}（已用账号余额）',
      'balance.source.apikey': 'API key 余额',
      'balance.source.account': '账号余额',
      'balance.breakdown': '充值 {recharge} · 赠金 {bonus}',
      'balance.peakNow': '当前高峰时段（工作日 9:00–12:00、14:00–18:00），计费约为谷时的 2 倍',
      'balance.valleyNow': '当前空闲时段（谷时），按低价计费',
      'balance.next': '距{phase}还有 {when}',
      'balance.updated': '更新于 {time}',
      'balance.refresh': '点击刷新',
      'balance.duration.days': '{days} 天 {hours} 小时',
      'balance.duration.hours': '{hours} 小时 {minutes} 分',
      'balance.duration.minutes': '{minutes} 分',
    };
    const en = {
      'settings.bold.title': 'Running session: bold title',
      'settings.bold.description': 'Use a heavier weight for the title of a Session that is running in the sidebar.',
      'settings.italic.title': 'Running session: italic title',
      'settings.italic.description': 'Use italics for the title of a Session that is running in the sidebar.',
      'settings.tint.title': 'Session row tints',
      'settings.tint.description': 'Tint sidebar Session rows by status: blue while running, green when completed, yellow while waiting. The selected or hovered gray fill stays underneath.',
      'settings.frame.title': 'Session area: top and bottom rules',
      'settings.frame.description': 'Draw 1px rules above and below the whole sidebar session area — label, search, actions, and list — and drop the list 24px bottom fade; turning it off restores the default.',
      'settings.menuName.title': 'Reference menu: full-width file names',
      'settings.menuName.description': 'Drop the 40% width cap on file names in the @ reference menu, including drilled-in directory listings, so a name can use the whole row remainder; rows that also carry a path description shrink that description first.',
      'settings.providerModel.title': 'Model selector: show the provider',
      'settings.providerModel.description': 'Caption the composer model selector with “provider / model”, the provider in bold bright blue, and tint the selector by provider: pale blue for the official DeepSeek API, bright amber for third parties. The menu and its options stay plain.',
      'settings.preciseCacheHit.title': 'Cache hit rate: 0.001% precision',
      'settings.preciseCacheHit.description': 'Append a parenthesized precise value such as 「(97.432%)」 right after the host’s whole-percent readout, always three decimals; the host readout stays as it is.',
      'settings.centerColumn.title': 'Main window: text column surface',
      'settings.centerColumn.description': 'Conversation view only: the reading column between the two draggable width handles gets a surface one step deeper than the gutters on either side, with a 1px hairline on each edge; the band narrows and widens with the drag. Settings and other panels are untouched.',
      'settings.balancePill.title': 'Below the composer: DeepSeek balance capsule',
      'settings.balancePill.description': 'Adds a capsule to the composer dock: balance, current peak or valley pricing window, and the next switch; click to refresh. The amount comes from the DEEPSEEK_API_KEY wallet first, then falls back to a signed-in DeepSeek account balance.',
      'settings.contextTint.title': 'Context occupancy: threshold colours',
      'settings.contextTint.description': 'Colours the host’s context-occupancy reading below the composer by how full the context is: unchanged below 50%, amber from 50% through 70%, red above 70% — the ring and the percentage change together. Red means compaction is near: this route (1M window, 64K output reserved) compacts at about 80% and leaves roughly 15% behind, so wrap up or switch Session before then.',
      'balance.loading': 'Loading',
      'balance.none': '—',
      'balance.peak': 'Peak',
      'balance.valley': 'Valley',
      'balance.unit': 'Balance',
      'balance.aria': 'DeepSeek balance {amount}, {phase}',
      'balance.error.aria': 'DeepSeek balance unavailable, {phase}',
      'balance.error.label': 'Balance unavailable',
      'balance.fallback': 'API key route: {reason} (account balance used)',
      'balance.source.apikey': 'API key balance',
      'balance.source.account': 'Account balance',
      'balance.breakdown': 'Topped up {recharge} · Bonus {bonus}',
      'balance.peakNow': 'Peak window (weekdays 9:00–12:00 and 14:00–18:00); billed at roughly 2× the valley rate',
      'balance.valleyNow': 'Valley (off-peak) window; billed at the lower rate',
      'balance.next': '{when} until {phase}',
      'balance.updated': 'Updated {time}',
      'balance.refresh': 'Click to refresh',
      'balance.duration.days': '{days} d {hours} h',
      'balance.duration.hours': '{hours} h {minutes} min',
      'balance.duration.minutes': '{minutes} min',
    };

    // ---- Browser-local preference store shared by the switches and the stylesheet ----
    function readStored() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === null) return { ...DEFAULTS };
        const parsed = JSON.parse(raw);
        return {
          bold: typeof parsed.bold === 'boolean' ? parsed.bold : DEFAULTS.bold,
          italic: typeof parsed.italic === 'boolean' ? parsed.italic : DEFAULTS.italic,
          tint: typeof parsed.tint === 'boolean' ? parsed.tint : DEFAULTS.tint,
          listFrame: typeof parsed.listFrame === 'boolean' ? parsed.listFrame : DEFAULTS.listFrame,
          menuNameWide:
            typeof parsed.menuNameWide === 'boolean' ? parsed.menuNameWide : DEFAULTS.menuNameWide,
          providerModel:
            typeof parsed.providerModel === 'boolean' ? parsed.providerModel : DEFAULTS.providerModel,
          preciseCacheHit:
            typeof parsed.preciseCacheHit === 'boolean' ? parsed.preciseCacheHit : DEFAULTS.preciseCacheHit,
          centerColumn:
            typeof parsed.centerColumn === 'boolean' ? parsed.centerColumn : DEFAULTS.centerColumn,
          balancePill:
            typeof parsed.balancePill === 'boolean' ? parsed.balancePill : DEFAULTS.balancePill,
          contextTint:
            typeof parsed.contextTint === 'boolean' ? parsed.contextTint : DEFAULTS.contextTint,
        };
      } catch {
        return { ...DEFAULTS };
      }
    }

    let options = readStored();
    const listeners = new Set();

    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function getOptions() {
      return options;
    }

    function setOption(key, value) {
      if (options[key] === value) return;
      options = { ...options, [key]: value };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
      } catch {
        /* storage unavailable: the choice still applies for this page */
      }
      for (const listener of [...listeners]) listener();
    }

    function useOptions() {
      return React.useSyncExternalStore(subscribe, getOptions);
    }

    /**
     * The sidebar paints a Session row's hover and selected fill through the
     * `background` shorthand, so these rules never touch `background-color`:
     * they add a tint pill inset from the row box, and the row keeps the gray
     * fill the host already applied underneath. Each status supplies its own
     * accent color, so running, completed, and waiting rows stay recognizable
     * while sharing the same geometry.
     */
    function buildCss(options) {
      const row = '[data-row-key^="session:"]';
      /* The outermost sidebar tree: the Session list's own scrollport. The
         nested search-results tree is excluded so only the scroller is framed. */
      const treeList = '[role="tree"]:has([data-row-key^="session:"]):not([role="tree"] [role="tree"])';
      /* The browsing region: the box that holds the section label, the search
         field, the header actions, and the scrolling list as its child. Named
         by the CSS-module local name, so a rebuild that reshuffles class hashes
         still matches. */
      const browserRoot = '*:has(> [class*="listArea"])';
      const runningRow = `${row}:has(svg[data-state="ongoing"])`;
      const doneRow = `${row}:has(> span:first-child [data-state="done"])`;
      const warningRow = `${row}:has(> span:first-child [data-state="warning"])`;

      /* One switch drives all three status tints. Each row keeps its own accent
         color, so running, completed, and waiting stay recognizable while
         sharing one geometry and one preference. */
      const tintSelector = (suffix) =>
        [runningRow, doneRow, warningRow].map((selector) => `${selector}${suffix}`).join(',\n');

      const titleDeclarations = [
        options.bold ? 'font-weight: 600;' : '',
        options.italic ? 'font-style: italic;' : '',
      ].filter((declaration) => declaration !== '').join(' ');

      return `
@supports selector(:has(*)) {
${options.tint ? `
  /* Status rows carry a tint pill inset from the row box, so it reads as a
     smaller chip inside the host's full-width hover/selected fill rather than
     a recolored copy of that fill. One preference covers all three statuses. */
  ${tintSelector('')} {
    position: relative;
    isolation: isolate;
  }

  ${runningRow} {
    --dsh-session-accent: var(--dsw-alias-state-business-primary);
  }

  ${doneRow} {
    --dsh-session-accent: var(--dsw-alias-state-success-primary);
  }

  ${warningRow} {
    --dsh-session-accent: var(--dsw-alias-state-warn-primary);
  }

  ${tintSelector('')} {
    --dsh-session-tint: color-mix(in srgb, var(--dsh-session-accent) 14%, transparent);
  }

  ${tintSelector(':hover')} {
    --dsh-session-tint: color-mix(in srgb, var(--dsh-session-accent) 20%, transparent);
  }

  ${tintSelector('[aria-selected="true"]')} {
    --dsh-session-tint: color-mix(in srgb, var(--dsh-session-accent) 16%, transparent);
  }

  ${tintSelector('[aria-selected="true"]:hover')} {
    --dsh-session-tint: color-mix(in srgb, var(--dsh-session-accent) 24%, transparent);
  }

  ${tintSelector('::before')} {
    content: "";
    position: absolute;
    inset: 4px;
    z-index: -1;
    border-radius: inherit;
    background: var(--dsh-session-tint);
    pointer-events: none;
  }
` : ''}

  /* Running rows: colored title; weight and italics follow the switches below.
     span:nth-child(2) is the title cell (the first cell holds the status spinner). */
  ${runningRow} > span:nth-child(2) {
    color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 72%, var(--dsw-alias-label-primary));
${titleDeclarations === '' ? '' : `    ${titleDeclarations}\n`}  }
  /* Candidate-menu rows (the @ reference menu, the / command menu, skills,
     subagents): the host pins the name cell to 40% of the row width
     (input-trigger's itemName). A drilled-in directory listing carries no
     right-hand path description, so that cap cuts every file name early and
     leaves the rest of the row blank. Sizing the cell to its content and
     letting it shrink removes the cap: a short name stays short, a long name
     takes the whole remainder, and the ellipsis appears only when the row is
     genuinely full. The description cell keeps flex:1, so a row that has one
     trades width with the name and the path description yields first.
     Scoped to the ARIA listbox and matched by CSS-module local name, so a
     rebuild that reshuffles class hashes still matches. */
${options.menuNameWide ? `
  [role="listbox"] > button[role="option"]:has(> [class*="itemName"]) {
    min-width: 0;
  }

  [role="listbox"] > button[role="option"]:has(> [class*="itemName"]) > [class*="itemName"] {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
  }
` : ''}
${options.providerModel ? `
  /* The Host stamps every label cell with data-provider-id before rendering the
     slot, so the provider can be told apart in pure CSS. The trigger is the only
     button whose class carries "trigger", which keeps the dropdown's current
     value row and its model options untouched.
     Both providers first take amber, then the official DeepSeek rule overrides
     it; both selectors carry the same specificity, so the pair stays symmetric
     and only source order decides. Hover and press deepen the same mix instead
     of falling back to the host's neutral hover fill, which used to turn the
     blue case grey while leaving the amber case unchanged. */
  button[class*="trigger"]:has([data-provider-id]) {
    background-color: color-mix(in srgb, var(--dsw-static-amber-400, var(--dsw-static-amber-500)) 30%, transparent);
  }

  button[class*="trigger"]:has([data-provider-id^="deepseek"]) {
    background-color: color-mix(in srgb, var(--dsw-static-deepseek-400, var(--dsw-alias-state-business-primary)) 16%, transparent);
  }

  button[class*="trigger"]:hover:not(:disabled):has([data-provider-id]) {
    background-color: color-mix(in srgb, var(--dsw-static-amber-400, var(--dsw-static-amber-500)) 40%, transparent);
  }

  button[class*="trigger"]:hover:not(:disabled):has([data-provider-id^="deepseek"]) {
    background-color: color-mix(in srgb, var(--dsw-static-deepseek-400, var(--dsw-alias-state-business-primary)) 26%, transparent);
  }

  /* Pressed keeps the hover fill: a menu that opens on press must not flash. */
  button[class*="trigger"]:active:not(:disabled):has([data-provider-id]) {
    background-color: color-mix(in srgb, var(--dsw-static-amber-400, var(--dsw-static-amber-500)) 40%, transparent);
  }

  button[class*="trigger"]:active:not(:disabled):has([data-provider-id^="deepseek"]) {
    background-color: color-mix(in srgb, var(--dsw-static-deepseek-400, var(--dsw-alias-state-business-primary)) 26%, transparent);
  }
` : ''}
${options.listFrame ? `
  /* Horizontal rules only. The region spans the whole browsing area, so its top
     and bottom edges mark where it starts and ends; the left and right edges sit
     against the column gutters, and in the collapsed rail a vertical line there
     reads as a stray border rather than a boundary. So: top and bottom, nothing
     between them. */
  ${browserRoot} {
    border-top: 1px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3));
    border-bottom: 1px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3));
  }

  /* The host fades the list's last 24px into the sidebar fill. With a closed
     frame that fade would soften the frame's own bottom edge, so the two travel
     together: frame on, fade off; frame off, the stock fade returns.
     Reached as a later sibling of the tree rather than through a parent guard:
     :has() may not nest inside :has(), and a nested one voids the whole rule. */
  ${treeList} ~ span:last-child {
    display: none;
  }
` : ''}}
${options.centerColumn ? `
/* ── Conversation text column ────────────────────────────────────────────
   The reading column is centred inside the conversation body and is exactly
   --dsh-chat-content-width wide; the two drag handles at its edges resize
   that value. The body itself owns that custom property, so the band is
   painted there as two hard-stop gradients: a surface step in the middle and
   a 1px hairline on each edge, with the gutters left transparent. Nothing
   inside the conversation is recoloured, so cards and code blocks keep
   sitting on top exactly as the host draws them. */
body {
  --dsh-text-surface: #f2f5fa;
  --dsh-text-edge: rgba(15, 17, 21, .06);
}

body[data-ds-dark-theme] {
  --dsh-text-surface: #0d0d10;
  --dsh-text-edge: rgba(255, 255, 255, .08);
}

/* The body stamps data-conversation-content, so this matches the conversation
   whatever wrappers the slot tree puts above it. The embedded variant sizes
   its column to the panel instead of a reading width, so it is excluded.
   The band reaches exactly to the drag boundary: the host anchors each width
   handle 24px outside the reading column and draws its 2px hover line 4px
   inside that handle, so the line's inner edge sits 28px out. The band uses
   the same 28px, which puts the colour change on the line instead of a few
   pixels short of it. (Both numbers come from ui-conversation's WidthHandle
   geometry; if that changes, this offset changes with it.) */
[data-conversation-content]:not([class*="embedded"]) {
  --dsh-text-half: min(50%, calc(var(--dsh-chat-content-width, 760px) / 2 + 28px));
  --dsh-text-left: calc(50% - var(--dsh-text-half));
  --dsh-text-right: calc(50% + var(--dsh-text-half));
  background-image:
    linear-gradient(to right,
      transparent 0 var(--dsh-text-left),
      var(--dsh-text-edge) var(--dsh-text-left)
        calc(var(--dsh-text-left) + 1px),
      transparent calc(var(--dsh-text-left) + 1px)
        calc(var(--dsh-text-right) - 1px),
      var(--dsh-text-edge) calc(var(--dsh-text-right) - 1px)
        var(--dsh-text-right),
      transparent var(--dsh-text-right) 100%),
    linear-gradient(to right,
      transparent 0 var(--dsh-text-left),
      var(--dsh-text-surface) var(--dsh-text-left) var(--dsh-text-right),
      transparent var(--dsh-text-right) 100%);
}
` : ''}
${options.balancePill ? `
/* ── Composer balance capsule ────────────────────────────────────────────
   One capsule in the dock, 22px tall like the readings the host already puts
   there, so the row never grows. The capsule shape (border + pill radius +
   light fill) is what separates it from the host's flat readouts: it reads as
   one quiet chip, not a second toolbar. */
.dui-balance {
  box-sizing: border-box;
  display: inline-flex;
  flex: none;
  /* The dock's slot entries are promoted out of a display:contents wrapper, so
     the order property here competes with the host's own meter (order 0) as a
     sibling flex item. 2 keeps the capsule at the right end of the row, after
     the meter. */
  order: 2;
  align-items: center;
  gap: 6px;
  padding: 1px 9px 1px 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  line-height: calc(18px + var(--dsh-content-font-delta-secondary, 0px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
}

/* The capsule answers the pricing window, not only its last word: the whole
   chip takes the valley green or the peak amber, both mixed into the same
   surface the dock sits on so the amount keeps full contrast. Hover deepens
   that same tint instead of falling back to the neutral hover fill. */
.dui-balance[data-peak="false"] {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, var(--dsw-alias-border-l2));
}

.dui-balance[data-peak="false"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 38%, var(--dsw-alias-border-l2));
}

.dui-balance[data-peak="true"] {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, var(--dsw-alias-border-l2));
}

.dui-balance[data-peak="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 17%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 45%, var(--dsw-alias-border-l2));
}

.dui-balance:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

/* A failed read outranks the pricing tint: the dot, this border, and the
   tooltip carry the state, while the phase word keeps telling the clock. */
.dui-balance[data-state="error"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--dsw-alias-border-l2));
}

/* The dot answers "is this number live": green when the reading came back,
   grey while a request is out, red when the route or the account refused. */
.dui-balance-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}

.dui-balance[data-state="loading"] .dui-balance-dot {
  background: var(--dsw-alias-state-idle-primary);
}

.dui-balance[data-state="error"] .dui-balance-dot {
  background: var(--dsw-alias-state-error-primary);
}

.dui-balance-amount {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}

.dui-balance-sep {
  color: var(--dsw-alias-label-tertiary);
}

.dui-balance-phase {
  color: var(--dsw-alias-state-success-primary);
}

.dui-balance[data-peak="true"] .dui-balance-phase {
  color: var(--dsw-alias-state-warn-primary);
}
` : ''}
${options.contextTint ? `
/* ── Context occupancy thresholds ────────────────────────────────────────
   The host's meter below the composer stays exactly as shipped; only its
   colour answers a threshold. The meter's trigger is recognised by its ring
   (the one button that owns a dash-array arc in the dock), so stats pills
   and this bundle's own capsule are never touched. Below 50% the attribute
   is absent and the stock grey returns. */
body[data-dui-context="warn"] {
  --dui-context-tone: var(--dsw-alias-state-warn-primary);
}

body[data-dui-context="danger"] {
  --dui-context-tone: var(--dsw-alias-state-error-primary);
}

body[data-dui-context] [data-composer-dock] button[aria-haspopup="dialog"]:has(svg circle[stroke-dasharray]) {
  color: var(--dui-context-tone);
  background: color-mix(in srgb, var(--dui-context-tone) 12%, transparent);
}

body[data-dui-context] [data-composer-dock] button[aria-haspopup="dialog"]:has(svg circle[stroke-dasharray]):hover {
  background: color-mix(in srgb, var(--dui-context-tone) 20%, transparent);
}

body[data-dui-context] [data-composer-dock] button[aria-haspopup="dialog"]:has(svg circle[stroke-dasharray]) svg circle[stroke-dasharray] {
  stroke: var(--dui-context-tone);
}
` : ''}

/* The leading cell colors every status icon with the tertiary label color; recolor and thicken only the live spinner. */
[data-row-key^="session:"] svg[data-state="ongoing"] {
  color: var(--dsw-alias-state-business-primary);
}

[data-row-key^="session:"] svg[data-state="ongoing"] circle {
  stroke-width: 2.5;
}

/* Configuration rows inside this bundle's Plugins page. */
.dui-group {
  display: flex;
  flex-direction: column;
}

.dui-group .dui-row:last-child {
  border-bottom: 0;
}

.dui-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 0;
  border-bottom: .5px solid var(--dsw-alias-border-l2);
}

.dui-row-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-right: 48px;
}

.dui-row-title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
}

.dui-row-desc {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}

.dui-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
}

.dui-switch[aria-checked="true"] {
  background: var(--dsw-alias-brand-primary);
}

.dui-switch:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

.dui-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform .12s ease;
}

.dui-switch[aria-checked="true"] .dui-thumb {
  transform: translate(16px);
}

/* Composer model caption: the provider half of "provider / model", made loud
   enough to read at a glance without turning the whole control into a chip. */
.dui-provider-bright {
  color: var(--dsw-static-deepseek-500, var(--dsw-alias-state-business-primary));
  font-weight: 700;
}

/* The precise cache-hit value rides inside the host readout rather than beside
   it: same size and color as that number, the dock's 12px gap cancelled, and a
   single leading space doing the separating, so the two read as one control. */
.dui-hit-note {
  display: inline-flex;
  min-width: 0;
  margin-inline-start: -12px;
  color: var(--dsw-alias-label-tertiary);
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  font-variant-numeric: tabular-nums;
  white-space: pre;
}

/* The bundle page renders its configuration section between the description
   and the row list. Indent it behind a light rule so the switches read as a
   nested group rather than a peer section. */
[data-plugin-detail="@junmaing/dsh-ui-tweaks"] [data-plugin-config] {
  padding-left: 16px;
  border-left: 1px solid var(--dsw-alias-border-l2);
}
`;
    }

    /** Style-only overlay entry: the sheet's lifetime follows the slot registration. */
    function UiTweaksStyles() {
      return h('style', { 'data-dsh-ui-tweaks': '' }, buildCss(useOptions()));
    }

    /**
     * Pick a non-blank display name, falling back to the stable catalog id.
     * @param {unknown} value - catalog display name.
     * @param {unknown} fallback - catalog id.
     * @returns {string} a usable label fragment, or an empty string.
     */
    function displayName(value, fallback) {
      if (typeof value === 'string' && value.trim() !== '') return value;
      return typeof fallback === 'string' ? fallback : '';
    }

    /**
     * Composer trigger caption: provider display name / model display name.
     *
     * The slot is also used for the dropdown's current-value row and its model
     * options. Those stay model-only: the options are already grouped under the
     * provider name, and only the control beside the input needs the provider.
     * With the switch off this renders the host's own caption, so the slot never
     * goes empty.
     *
     * @param {object} props - slot owner props.
     * @param {{ id: string, name: string }} props.provider - provider identity.
     * @param {{ id: string, name: string }} props.model - model catalog entry.
     * @param {'trigger' | 'menu' | 'option'} props.placement - render location.
     * @returns {string} the label text.
     */
    function ModelLabel({ provider, model, placement }) {
      const current = useOptions();
      if (provider === undefined || provider === null) return '';
      if (model === undefined || model === null) return '';
      const modelName = displayName(model.name, model.id);
      if (!current.providerModel || placement !== 'trigger') return modelName;

      const providerName = displayName(provider.name, provider.id);
      if (providerName === '') return modelName;
      if (modelName === '') return h('span', { className: 'dui-provider-bright' }, providerName);
      return [
        h('span', { className: 'dui-provider-bright', key: 'provider' }, providerName),
        ` / ${modelName}`,
      ];
    }

    /**
     * A second cache-hit readout for the composer dock, always three decimals.
     *
     * The host already prints the same ratio as a whole percent next to it; this
     * entry only adds precision and never touches the host readout, so the two
     * can be compared side by side.
     *
     * @param {object} props - slot props: the token projection reader plus this
     * bundle's translator.
     * @returns {object|null} the readout, or null when there is nothing to show.
     */
    function PreciseCacheHit(props) {
      const current = useOptions();
      /* Standard prop; branching on it never changes between renders. */
      const useProjection = typeof props.useProjection === 'function' ? props.useProjection : null;
      const usage = useProjection === null ? null : useProjection('tokenUsage');
      if (!current.preciseCacheHit) return null;
      if (usage === undefined || usage === null) return null;

      const cached = Number(usage.cacheReadTokens) || 0;
      const billed = (Number(usage.uncachedInputTokens) || 0)
        + cached
        + (Number(usage.cacheWriteTokens) || 0);
      if (billed <= 0) return null;

      const text = `${((cached / billed) * 100).toFixed(3)}%`;
      /* Half-width parentheses with one leading space: the dock's gap is
         cancelled in CSS, so that space is the only thing separating the two
         numbers. No hover title — the number says all of it. */
      return h('span', { className: 'dui-hit-note' }, ` (${text})`);
    }

    /* ── Peak / valley pricing window ──────────────────────────────────────
       DeepSeek bills weekdays 9:00–12:00 and 14:00–18:00 Beijing time at the
       peak rate; nights, weekends, and Chinese public holidays are billed at
       the valley rate. The capsule only needs "which side of a switch are we
       on", so all this table has to carry is the holidays, which the weekday
       rule cannot derive on its own.
       Source: 《国务院办公厅关于2027年部分节假日安排的通知》(国办发明电〔2026〕10号)
       and the 2026 notice before it. Refresh the table when the next year's
       notice lands (usually early November). Only holiday *days* belong here:
       make-up workdays all fall on a weekend, which is already valley. */
    const PEAK_HOURS = [[9, 12], [14, 18]];
    const HOLIDAY_VALLEY = new Set([
      // 2026
      '2026-01-01', '2026-01-02', '2026-01-03',
      '2026-02-15', '2026-02-16', '2026-02-17', '2026-02-18', '2026-02-19',
      '2026-02-20', '2026-02-21', '2026-02-22', '2026-02-23',
      '2026-04-04', '2026-04-05', '2026-04-06',
      '2026-05-01', '2026-05-02', '2026-05-03', '2026-05-04', '2026-05-05',
      '2026-06-19', '2026-06-20', '2026-06-21',
      '2026-09-25', '2026-09-26', '2026-09-27',
      '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04',
      '2026-10-05', '2026-10-06', '2026-10-07',
      // 2027
      '2027-01-01', '2027-01-02', '2027-01-03',
      '2027-02-05', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09',
      '2027-02-10', '2027-02-11', '2027-02-12', '2027-02-13',
      '2027-04-03', '2027-04-04', '2027-04-05',
      '2027-05-01', '2027-05-02', '2027-05-03', '2027-05-04', '2027-05-05',
      '2027-06-09',
      '2027-09-15',
      '2027-10-01', '2027-10-02', '2027-10-03', '2027-10-04',
      '2027-10-05', '2027-10-06', '2027-10-07',
    ]);
    const HOUR_MS = 3_600_000;
    const DAY_MS = 86_400_000;
    /* Beijing has no DST, so one fixed offset turns an instant into the local
       calendar reading the pricing rule is written in. */
    const BEIJING_OFFSET_MS = 8 * HOUR_MS;
    /** How often the reading and the peak/valley label re-sample the clock. */
    const CLOCK_TICK_MS = 20_000;
    /** How often the route is asked again; the Host caches for 30s. */
    const BALANCE_REFRESH_MS = 60_000;

    /**
     * Read an instant as Beijing's calendar day, weekday, and hour.
     * @param {number} ms - epoch milliseconds.
     * @returns {{ day: string, weekday: number, hour: number }} the reading.
     */
    function beijingReading(ms) {
      const shifted = new Date(ms + BEIJING_OFFSET_MS);
      return {
        day: shifted.toISOString().slice(0, 10),
        weekday: shifted.getUTCDay(),
        hour: shifted.getUTCHours(),
      };
    }

    /**
     * Whether one instant is billed at the peak rate.
     * @param {number} ms - epoch milliseconds.
     * @returns {boolean} true inside a peak window.
     */
    function isPeakAt(ms) {
      const { day, weekday, hour } = beijingReading(ms);
      if (weekday === 0 || weekday === 6) return false;
      if (HOLIDAY_VALLEY.has(day)) return false;
      return PEAK_HOURS.some(([start, end]) => hour >= start && hour < end);
    }

    /**
     * The next instant the peak/valley answer flips.
     *
     * Only hour boundaries can flip it, so walking Beijing's 0/9/12/14/18
     * points across two weeks always finds the switch: the longest holiday
     * run is nine days.
     *
     * @param {number} ms - epoch milliseconds.
     * @returns {number|null} epoch milliseconds of the switch.
     */
    function nextPeakChangeAt(ms) {
      const current = isPeakAt(ms);
      const midnight = Math.floor((ms + BEIJING_OFFSET_MS) / DAY_MS) * DAY_MS - BEIJING_OFFSET_MS;
      for (let day = 0; day <= 14; day++) {
        for (const edge of [0, 9, 12, 14, 18]) {
          const candidate = midnight + day * DAY_MS + edge * HOUR_MS;
          if (candidate <= ms) continue;
          if (isPeakAt(candidate) !== current) return candidate;
        }
      }
      return null;
    }

    /**
     * Format an amount with its currency symbol.
     * @param {unknown} value - amount from the route.
     * @param {unknown} currency - ISO currency code.
     * @returns {string} the display text.
     */
    function formatAmount(value, currency) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
      const text = value.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      if (currency === 'CNY') return `¥${text}`;
      if (currency === 'USD') return `$${text}`;
      return `${text} ${typeof currency === 'string' ? currency : ''}`.trim();
    }

    /**
     * Format a remaining span in the active language.
     * @param {(key: string, params?: object) => string} t - bound translator.
     * @param {number} ms - remaining milliseconds.
     * @returns {string} the display text.
     */
    function formatSpan(t, ms) {
      const minutes = Math.max(0, Math.round(ms / 60_000));
      const days = Math.floor(minutes / 1440);
      const hours = Math.floor((minutes % 1440) / 60);
      if (days > 0) return t('balance.duration.days', { days, hours });
      if (hours > 0) return t('balance.duration.hours', { hours, minutes: minutes % 60 });
      return t('balance.duration.minutes', { minutes });
    }

    /**
     * Format an ISO instant as a clock time.
     * @param {unknown} iso - timestamp from the route.
     * @returns {string} the display text, or an empty string.
     */
    function formatClock(iso) {
      if (typeof iso !== 'string') return '';
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return '';
      return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    }

    /**
     * Re-render on a fixed cadence so relative text stays current.
     * @param {number} intervalMs - tick period.
     * @returns {number} the current epoch milliseconds.
     */
    function useClock(intervalMs) {
      const [now, setNow] = React.useState(() => Date.now());
      React.useEffect(() => {
        const id = window.setInterval(() => { setNow(Date.now()) }, intervalMs);
        return () => { window.clearInterval(id) };
      }, [intervalMs]);
      return now;
    }

    /**
     * Follow the balance route: one read on mount, then on a cadence, on tab
     * return, and on demand.
     * @param {boolean} enabled - whether the capsule is switched on.
     * @returns {[object, () => void]} the reading and a manual refresh.
     */
    function useBalanceReading(enabled) {
      const [reading, setReading] = React.useState({ state: 'loading', data: null, error: '' });
      const [attempt, setAttempt] = React.useState(0);
      React.useEffect(() => {
        if (!enabled) return undefined;
        let cancelled = false;
        const read = async (force) => {
          try {
            const response = await fetch(
              `/dsh-ui-tweaks/balance${force ? '?refresh=1' : ''}`,
              { headers: { accept: 'application/json' }, cache: 'no-store', credentials: 'same-origin' },
            );
            const payload = await response.json().catch(() => null);
            if (cancelled) return;
            if (!response.ok || payload === null || payload.ok !== true) {
              const reason = payload !== null && typeof payload.error === 'string'
                ? payload.error
                : `HTTP ${response.status}`;
              setReading({ state: 'error', data: null, error: reason });
              return;
            }
            setReading({ state: 'ready', data: payload, error: '' });
          } catch {
            if (!cancelled) setReading({ state: 'error', data: null, error: '余额读取失败' });
          }
        };
        void read(attempt > 0);
        const timer = window.setInterval(() => { void read(false) }, BALANCE_REFRESH_MS);
        const onVisibility = () => {
          if (document.visibilityState === 'visible') void read(false);
        };
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
          cancelled = true;
          window.clearInterval(timer);
          document.removeEventListener('visibilitychange', onVisibility);
        };
      }, [enabled, attempt]);
      return [reading, () => { setAttempt((count) => count + 1) }];
    }

    /**
     * The composer-dock capsule: balance, pricing window, next switch.
     *
     * Everything the pill needs is either the route's answer or a clock, so a
     * failed read still leaves the pricing window useful: the amount degrades
     * to a dash, the phase keeps working.
     *
     * @param {object} props - slot props carrying this bundle's translator.
     * @returns {object} the capsule.
     */
    function BalancePill(props) {
      const current = useOptions();
      const t = props.t ?? props.translate ?? ((key) => key);
      const [reading, refresh] = useBalanceReading(current.balancePill);
      const now = useClock(CLOCK_TICK_MS);
      if (!current.balancePill) return null;

      const peak = isPeakAt(now);
      const phase = t(peak ? 'balance.peak' : 'balance.valley');
      const ready = reading.state === 'ready' && reading.data !== null;
      const amountText = ready ? formatAmount(reading.data.total, reading.data.currency) : t('balance.none');

      const lines = [];
      if (ready) {
        const sourceLabel = reading.data.source === 'account'
          ? t('balance.source.account')
          : t('balance.source.apikey');
        const clock = formatClock(reading.data.at);
        lines.push(clock === ''
          ? sourceLabel
          : `${sourceLabel} · ${t('balance.updated', { time: clock })}`);
        if (typeof reading.data.recharge === 'number' && typeof reading.data.bonus === 'number') {
          lines.push(t('balance.breakdown', {
            recharge: formatAmount(reading.data.recharge, reading.data.currency),
            bonus: formatAmount(reading.data.bonus, reading.data.currency),
          }));
        }
      } else if (reading.state === 'error') {
        lines.push(t('balance.error.label'));
        if (reading.error !== '') lines.push(reading.error);
      }
      if (ready && typeof reading.data.fallbackError === 'string' && reading.data.fallbackError !== '') {
        lines.push(t('balance.fallback', { reason: reading.data.fallbackError }));
      }
      lines.push(peak ? t('balance.peakNow') : t('balance.valleyNow'));
      const changeAt = nextPeakChangeAt(now);
      if (changeAt !== null) {
        lines.push(t('balance.next', {
          phase: t(peak ? 'balance.valley' : 'balance.peak'),
          when: formatSpan(t, changeAt - now),
        }));
      }
      lines.push(t('balance.refresh'));

      return h('button', {
        type: 'button',
        className: 'dui-balance',
        'data-state': reading.state,
        'data-peak': peak ? 'true' : 'false',
        title: lines.join('\n'),
        'aria-label': ready
          ? t('balance.aria', { amount: amountText, phase })
          : reading.state === 'loading'
            ? t('balance.aria', { amount: t('balance.loading'), phase })
            : t('balance.error.aria', { phase }),
        onClick: refresh,
      }, [
        h('span', { key: 'dot', className: 'dui-balance-dot', 'aria-hidden': 'true' }),
        h('span', { key: 'amount', className: 'dui-balance-amount' }, amountText),
        h('span', { key: 'sep', className: 'dui-balance-sep', 'aria-hidden': 'true' }, '·'),
        h('span', { key: 'phase', className: 'dui-balance-phase' }, phase),
      ]);
    }

    /**
     * Colour the host's context meter by how full the context is.
     *
     * The host prints the occupancy but has no threshold state of its own, and
     * CSS cannot read a number. This entry reads the pressure projection the
     * dock already carries and stamps one attribute on `body`; the sheet turns
     * that attribute into amber at 50% and red above 70%. Rendering nothing
     * keeps the dock unchanged — the visible meter stays the host's own, so its
     * click-open breakdown keeps working.
     *
     * @param {object} props - slot props with the session projection reader.
     * @returns {null} no markup.
     */
    function ContextTint(props) {
      const current = useOptions();
      const useProjection = typeof props.useProjection === 'function' ? props.useProjection : null;
      const pressure = useProjection === null ? undefined : useProjection('contextPressure');
      const used = pressure === undefined || pressure === null
        ? undefined
        : pressure.projectedTokens ?? pressure.pressureTokens;
      const capacity = pressure === undefined || pressure === null ? undefined : pressure.contextWindow;
      const percent = typeof used === 'number' && typeof capacity === 'number' && capacity > 0
        ? Math.min(100, Math.round(used / capacity * 100))
        : null;
      const level = !current.contextTint || percent === null
        ? ''
        : percent > 70 ? 'danger' : percent >= 50 ? 'warn' : '';

      React.useEffect(() => {
        if (level === '') {
          document.body.removeAttribute('data-dui-context');
          return undefined;
        }
        document.body.setAttribute('data-dui-context', level);
        return () => { document.body.removeAttribute('data-dui-context') };
      }, [level]);
      return null;
    }

    function Switch({ checked, onChange, label }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': label,
        title: label,
        className: 'dui-switch',
        onClick: () => onChange(!checked),
      }, h('span', { className: 'dui-thumb' }));
    }

    function PreferenceRow({ title, description, checked, onChange }) {
      return h('div', { className: 'dui-row' }, [
        h('div', { className: 'dui-row-text', key: 'text' }, [
          h('div', { className: 'dui-row-title', key: 'title' }, title),
          h('div', { className: 'dui-row-desc', key: 'description' }, description),
        ]),
        h(Switch, { checked, onChange, label: title, key: 'switch' }),
      ]);
    }

    /** This bundle's own configuration page (Plugins -> this bundle). */
    function OptionsPage(props) {
      const t = props.translate ?? props.t ?? ((key) => key);
      const current = useOptions();
      return h('div', { className: 'dui-group' }, [
        h(PreferenceRow, {
          key: 'bold',
          title: t('settings.bold.title'),
          description: t('settings.bold.description'),
          checked: current.bold,
          onChange: (value) => setOption('bold', value),
        }),
        h(PreferenceRow, {
          key: 'italic',
          title: t('settings.italic.title'),
          description: t('settings.italic.description'),
          checked: current.italic,
          onChange: (value) => setOption('italic', value),
        }),
        h(PreferenceRow, {
          key: 'tint',
          title: t('settings.tint.title'),
          description: t('settings.tint.description'),
          checked: current.tint,
          onChange: (value) => setOption('tint', value),
        }),
        h(PreferenceRow, {
          key: 'frame',
          title: t('settings.frame.title'),
          description: t('settings.frame.description'),
          checked: current.listFrame,
          onChange: (value) => setOption('listFrame', value),
        }),
        h(PreferenceRow, {
          key: 'centerColumn',
          title: t('settings.centerColumn.title'),
          description: t('settings.centerColumn.description'),
          checked: current.centerColumn,
          onChange: (value) => setOption('centerColumn', value),
        }),
        h(PreferenceRow, {
          key: 'menuName',
          title: t('settings.menuName.title'),
          description: t('settings.menuName.description'),
          checked: current.menuNameWide,
          onChange: (value) => setOption('menuNameWide', value),
        }),
        h(PreferenceRow, {
          key: 'providerModel',
          title: t('settings.providerModel.title'),
          description: t('settings.providerModel.description'),
          checked: current.providerModel,
          onChange: (value) => setOption('providerModel', value),
        }),
        h(PreferenceRow, {
          key: 'preciseCacheHit',
          title: t('settings.preciseCacheHit.title'),
          description: t('settings.preciseCacheHit.description'),
          checked: current.preciseCacheHit,
          onChange: (value) => setOption('preciseCacheHit', value),
        }),
        h(PreferenceRow, {
          key: 'balancePill',
          title: t('settings.balancePill.title'),
          description: t('settings.balancePill.description'),
          checked: current.balancePill,
          onChange: (value) => setOption('balancePill', value),
        }),
        h(PreferenceRow, {
          key: 'contextTint',
          title: t('settings.contextTint.title'),
          description: t('settings.contextTint.description'),
          checked: current.contextTint,
          onChange: (value) => setOption('contextTint', value),
        }),
      ]);
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-tweaks: dictionaries');
        const translate = ctx.locale.bind(NS);

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'ui-tweaks',
          order: 900,
          label: 'UI Tweaks',
        }, UiTweaksStyles));

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: PACKAGE,
          locale: NS,
          inject: () => ({ translate }),
        }, OptionsPage));

        ctx.slots.inject('conversation.input.model.label', () => ctx.slots.register({
          name: 'conversation.input.model.label',
        }, ModelLabel));

        /* A fresh id adds a cell beside the host's "usage" pill instead of
           replacing it; a high order keeps it at the right end of the dock. */
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'precise-cache-hit',
          order: 900,
        }, PreciseCacheHit));

        /* Dock order is a flex `order`: the host's own readings (including the
           context meter) carry 0, the precise cache-hit note sits at 900 right
           after the meter, so the capsule takes 910 and lands to the right of
           that pair without ever splitting it.
           `inject` hands it the bound translator so its hover text follows the
           language switch without a page reload. */
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'balance-pill',
          order: 890,
          locale: NS,
          inject: () => ({ translate }),
        }, BalancePill));

        /* A markup-free occupant: it only publishes the occupancy level that
           the stylesheet turns into the meter's colour. */
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'context-tint',
          order: 880,
        }, ContextTint));

      },
    };
  },
});
