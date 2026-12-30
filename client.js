window.__ModuleLoader__.load({
  id: '@junmaing/dsh-ui-tweaks',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const PACKAGE = '@junmaing/dsh-ui-tweaks';
    const NS = 'ui-tweaks';
    const STORAGE_KEY = 'dsh-ui-tweaks';
    const NICKNAME_KEY = 'dsh-ui-tweaks.nickname';
    const DEFAULTS = {
      bold: true,
      tint: true,
      listFrame: false,
      compactRows: true,
      slimSidebar: false,
      workspacePin: true,
      menuNameWide: true,
      providerModel: true,
      preciseCacheHit: true,
      balancePill: true,
      contextTint: true,
      doneSound: false,
      attentionSound: false,
    };

    const zh = {
      'settings.group.sidebar': '左侧栏界面微调',
      'settings.group.composer': '输入区界面微调',
      'settings.group.data': '数据区界面微调',
      'settings.group.count': '{on}/{total} 开',
      'settings.bold.title': '标题加粗',
      'settings.bold.description': '运行中的会话标题使用加粗字重。',
      'settings.tint.title': '会话状态底纹',
      'settings.tint.description': '运行中的会话显示蓝色，已完成的会话显示绿色，等待处理的会话显示黄色；工作区行按这些状态显示提示点，顺序为黄、绿、蓝。完成后出现的绿色提示会保留，即使你切换页面或让会话留在后台；点击该会话或开始新一轮后清除。',
      'settings.frame.title': '上下框线',
      'settings.frame.description': '侧栏会话区上下各一条 1px 线，并去掉侧栏列表底部渐隐。',
      'settings.compactRows.title': '紧凑工作区行距',
      'settings.compactRows.description': '工作区与会话行高从 32px 收到 22px，文字大小不变；一屏约多显示四成行。',
      'settings.slimSidebar.title': '精简侧栏布局',
      'settings.slimSidebar.description': '头像放到 Logo 位置（悬停显示昵称），大肥鱼 Logo 移进「新会话」按钮，新会话并入顶行；全局面板改成横向图标（悬停显示名称），顶栏与图标行的垂直间距收紧到与下方会话行距一致；侧栏底部只隐藏额外按钮与账号行，保留连接状态提示，提示消失后空间自动收回；Windows、macOS 与 Linux 桌面版的升级提示放进头像与新会话之间，没有升级提示时自动收起；底部渐隐去掉。',
      'settings.workspacePin.title': '工作区置顶',
      'settings.workspacePin.description': '在工作区菜单（… 或右键）里置顶重要工作区：置顶组排在最前、组内保持原顺序；置顶、取消置顶只切换分组，不改动原顺序，拖拽只在同一分组内调整原顺序；置顶行在标题后显示图钉图标。',
      'workspace.pin.title': '置顶工作区',
      'workspace.pin.unpin': '取消置顶',
      'settings.group.sound': '提示音',
      'settings.doneSound.title': '完成提示音',
      'settings.doneSound.description': '会话完成一轮回复时，播放 C 大调上行分解和弦（do–mi–so–do）；手动停止不播放，不区分是否正在查看或已读未读。',
      'settings.attentionSound.title': '等待交互提示音',
      'settings.attentionSound.description': '会话需要你回答提问或批准授权时，播放 D 小调上行分解和弦（re–fa–la）。',
      'settings.soundHint': '首次使用先点试听，解锁浏览器音频播放；仅在页面打开时有效。',
      'settings.soundTestDone': '试听完成音',
      'settings.soundTestAttention': '试听等待交互音',
      'settings.menuName.title': '文件名占满行宽',
      'settings.menuName.description': '取消 @ 菜单里文件名 40% 的宽度上限。',
      'settings.providerModel.title': '显示模型供应商',
      'settings.providerModel.description': '模型选择器按供应商上底色：DeepSeek 官方 API 显示蓝色，其余供应商显示黄色；触发按钮只显示模型名和推理深度，完整供应商在悬停提示和下拉列表中显示。',
      'aliases.title': '模型别名',
      'aliases.count': '{n} 个',
      'aliases.description': '选择一个模型并写一个自定义显示名；输入框旁的模型按钮和下拉列表会显示别名，悬停提示仍显示完整的「供应商 / 模型」。',
      'aliases.model': '模型',
      'aliases.modelPlaceholder': '选择模型…',
      'aliases.name': '自定义名称',
      'aliases.namePlaceholder': '留空并保存可恢复默认名称',
      'aliases.save': '保存',
      'aliases.clear': '清除',
      'aliases.remove': '移除',
      'aliases.empty': '还没有自定义别名',
      'aliases.loading': '正在加载模型列表…',
      'aliases.loadError': '模型列表加载失败',
      'aliases.retry': '重试',
      'settings.preciseCacheHit.title': '精确缓存命中率',
      'settings.preciseCacheHit.description': '在宿主显示的整数缓存命中率后面，追加三位小数的精确缓存命中率，例如 (97.432%)。',
      'settings.balancePill.title': '余额胶囊',
      'settings.balancePill.description': '输入框下方显示余额与峰谷标记（¥ 表示谷时，¥¥ 表示峰时），点击刷新。',
      'settings.contextTint.title': '上下文占用分级',
      'settings.contextTint.description': '输入框下方的上下文占用读数（环形和百分比）按占用比例变色：达到 50% 变黄，超过 70% 变红。',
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
      'settings.group.sidebar': 'Sidebar UI tweaks',
      'settings.group.composer': 'Composer UI tweaks',
      'settings.group.data': 'Readout UI tweaks',
      'settings.group.count': '{on}/{total} on',
      'settings.bold.title': 'Bold title',
      'settings.bold.description': 'Use a heavier weight for a running Session title.',
      'settings.tint.title': 'Session status tints',
      'settings.tint.description': 'A running Session is blue, a completed Session is green, and a waiting Session is yellow; Workspace rows show the same status dots in yellow, green, blue order. The green completion reminder stays after you switch pages or leave the Session in the background; it clears when you open the Session or start a new turn.',
      'settings.frame.title': 'Area rules',
      'settings.frame.description': '1px rules above and below the sidebar session area; drop the sidebar list bottom fade.',
      'settings.compactRows.title': 'Compact workspace rows',
      'settings.compactRows.description': 'Workspace and Session rows drop from 32px to 22px with text size unchanged; about 40% more rows fit on screen.',
      'settings.slimSidebar.title': 'Streamlined sidebar',
      'settings.slimSidebar.description': 'The account avatar takes the logo slot (hover shows the nickname), the fish mark moves inside New Session, which joins the top row; global panels become one icon row with hover labels, with the vertical gap between the top row and icon row tightened to match the compact Session rows; the sidebar footer hides only the extra actions and account row, keeps the connection-status notice below the list rule, and releases that space when the notice disappears; on Windows, macOS and Linux desktop, the update prompt moves between the avatar and New Session and collapses when there is no prompt; the bottom fade is removed.',
      'settings.workspacePin.title': 'Pinned workspaces',
      'settings.workspacePin.description': 'Pin important workspaces from the workspace menu (… or right-click): pinned workspaces move to the top while each group keeps its existing order. Pin and unpin only switch groups without rewriting that order; dragging only reorders within a group. Pinned rows show a pin icon after the title.',
      'workspace.pin.title': 'Pin workspace',
      'workspace.pin.unpin': 'Unpin workspace',
      'settings.group.sound': 'Sound alerts',
      'settings.doneSound.title': 'Completion sound',
      'settings.doneSound.description': 'Play an ascending C-major arpeggio (do–mi–so–do) when a Session finishes a turn; a manual stop stays silent, whether or not it is being viewed or read.',
      'settings.attentionSound.title': 'Waiting-for-input sound',
      'settings.attentionSound.description': 'Play an ascending D-minor arpeggio (re–fa–la) when a Session needs you to answer a question or approve an authorization.',
      'settings.soundHint': 'Click Preview once to unlock browser audio; alerts play only while the page is open.',
      'settings.soundTestDone': 'Preview completion',
      'settings.soundTestAttention': 'Preview waiting',
      'settings.menuName.title': 'Full-width file names',
      'settings.menuName.description': 'Drop the 40% width cap on file names in the @ menu.',
      'settings.providerModel.title': 'Show model provider',
      'settings.providerModel.description': 'The model selector is tinted by provider: the official DeepSeek API is blue and other providers are yellow. The trigger shows only the model name and reasoning depth; the full provider stays in the hover title and the dropdown groups.',
      'aliases.title': 'Model aliases',
      'aliases.count': '{n} saved',
      'aliases.description': 'Pick a model and write a custom display name. The model button and dropdown show the alias while the hover tooltip keeps the full “provider / model”.',
      'aliases.model': 'Model',
      'aliases.modelPlaceholder': 'Choose a model…',
      'aliases.name': 'Custom name',
      'aliases.namePlaceholder': 'Save empty to restore the default name',
      'aliases.save': 'Save',
      'aliases.clear': 'Clear',
      'aliases.remove': 'Remove',
      'aliases.empty': 'No custom aliases yet',
      'aliases.loading': 'Loading models…',
      'aliases.loadError': 'Failed to load models',
      'aliases.retry': 'Retry',
      'settings.preciseCacheHit.title': 'Precise cache hit rate',
      'settings.preciseCacheHit.description': 'After the host’s whole-percent cache hit rate, append the precise cache hit rate to three decimals, such as (97.432%).',
      'settings.balancePill.title': 'Balance capsule',
      'settings.balancePill.description': 'Balance and pricing tier below the composer (¥ for the valley rate, ¥¥ for the peak rate); click to refresh.',
      'settings.contextTint.title': 'Context occupancy thresholds',
      'settings.contextTint.description': 'The context occupancy reading below the composer (ring and percentage) changes colour by occupancy: amber from 50%, red from 70%.',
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
        /* Rebuild from DEFAULTS so a key removed from this bundle is dropped
           instead of lingering in the stored object. */
        const next = { ...DEFAULTS };
        for (const key of Object.keys(DEFAULTS)) {
          if (typeof parsed[key] === 'boolean') next[key] = parsed[key];
        }
        return next;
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

    /* ---- Pinned Workspaces (browser-local, like the switches) ----
       The host has no workspace pin field and its durable workspace order is
       the base ("original") order. Only the set of pinned workspace ids lives
       here; display order is pinned first, then base order, painted through
       CSS `order` so neither the host's DOM order nor its drag bookkeeping
       changes. Unpinning therefore returns a workspace to its original spot. */
    const WORKSPACE_PIN_KEY = 'dsh-ui-tweaks.workspace-pins';

    function readWorkspacePins() {
      try {
        const raw = window.localStorage.getItem(WORKSPACE_PIN_KEY);
        if (raw === null) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return [...new Set(parsed.filter((id) => typeof id === 'string' && id !== ''))];
      } catch {
        return [];
      }
    }

    let workspacePins = readWorkspacePins();
    const pinListeners = new Set();

    function subscribeWorkspacePins(listener) {
      pinListeners.add(listener);
      return () => pinListeners.delete(listener);
    }

    function getWorkspacePins() {
      return workspacePins;
    }

    function isWorkspacePinned(workspaceId) {
      return workspacePins.includes(workspaceId);
    }

    function setWorkspacePinned(workspaceId, pinned) {
      if (workspacePins.includes(workspaceId) === pinned) return;
      workspacePins = pinned
        ? [...workspacePins, workspaceId]
        : workspacePins.filter((id) => id !== workspaceId);
      try {
        window.localStorage.setItem(WORKSPACE_PIN_KEY, JSON.stringify(workspacePins));
      } catch {
        /* storage unavailable: keep the in-memory copy */
      }
      for (const listener of [...pinListeners]) listener();
    }

    function useWorkspacePins() {
      return React.useSyncExternalStore(subscribeWorkspacePins, getWorkspacePins);
    }

    /* The same pin glyph the host renders beside a pinned Session, inlined so
       the bundle does not load any Harness Client package as a module. */
    const PIN_HEAD = 'M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z';
    const PIN_TAIL = 'M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z';

    function PinIcon({ filled = true }) {
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: '0 0 16 16',
        width: 16,
        height: 16,
        fill: 'none',
        'aria-hidden': 'true',
      }, [
        h('path', {
          key: 'head',
          d: PIN_HEAD,
          fill: filled ? 'currentColor' : 'none',
          stroke: 'currentColor',
          strokeLinejoin: 'round',
        }),
        h('path', {
          key: 'tail',
          d: PIN_TAIL,
          fill: 'currentColor',
        }),
      ]);
    }

    /* ---- Session alert sounds (page-local, Web Audio) ----
       Keep the whole feature inside the page: Web Audio needs no secure
       context and no notification permission, so it works the same on the Web
       client and in the Electron desktop apps. The context is created lazily
       and only from a user gesture (or a later alert after that gesture), which
       is what the browsers' autoplay policies require. */
    let soundContext = null;

    function getSoundContext() {
      try {
        if (soundContext === null) {
          const Audio = window.AudioContext || window.webkitAudioContext;
          if (typeof Audio !== 'function') return null;
          soundContext = new Audio();
        }
        if (soundContext.state === 'suspended') {
          const resumed = soundContext.resume();
          if (resumed !== undefined && typeof resumed.catch === 'function') {
            resumed.catch(() => {});
          }
        }
        return soundContext;
      } catch {
        return null;
      }
    }

    function unlockSound() {
      getSoundContext();
    }

    /* Two arpeggios in different keys, so the ear can tell "finished" from
       "needs me" before thinking about it. Completion is an ascending C-major
       arpeggio (do–mi–so–do) that settles on the octave; waiting is an
       ascending D-minor arpeggio (re–fa–la) whose open fifth feels like a
       question. Their pitch classes (C/E/G vs D/F/A) do not overlap. Notes are
       spaced ~0.21–0.22s and the final note rings longer; the whole pattern is
       about 20% quicker than the first arpeggio pass. */
    const CHIME_PATTERNS = {
      done: [
        { frequency: 523.25, at: 0, length: 0.45 },
        { frequency: 659.25, at: 0.21, length: 0.45 },
        { frequency: 783.99, at: 0.42, length: 0.45 },
        { frequency: 1046.5, at: 0.63, length: 0.75 },
      ],
      attention: [
        { frequency: 587.33, at: 0, length: 0.48 },
        { frequency: 698.46, at: 0.22, length: 0.48 },
        { frequency: 880, at: 0.44, length: 0.76 },
      ],
    };

    function scheduleTone(context, frequency, begin, length, level) {
      try {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, begin);
        gain.gain.setValueAtTime(0.0001, begin);
        gain.gain.exponentialRampToValueAtTime(level, begin + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, begin + length);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(begin);
        oscillator.stop(begin + length + 0.03);
      } catch {
        /* Web Audio unavailable or blocked: stay silent */
      }
    }

    /** Play one of the two synthesized arpeggios (no audio assets). */
    function playChime(kind) {
      const pattern = CHIME_PATTERNS[kind];
      if (pattern === undefined) return;
      const context = getSoundContext();
      if (context === null) return;
      const start = context.currentTime;
      for (const note of pattern) {
        const begin = start + note.at;
        /* Fundamental plus a quieter octave partial with a shorter decay: a
           soft bell/glockenspiel colour without harsh upper harmonics. */
        scheduleTone(context, note.frequency, begin, note.length, 0.17);
        scheduleTone(context, note.frequency * 2, begin, note.length * 0.55, 0.045);
      }
    }

    /* ---- Per-model display aliases (browser-local, like the switches) ---- */
    const ALIAS_KEY = 'dsh-ui-tweaks.aliases';

    function aliasKey(providerId, modelId) {
      return JSON.stringify([providerId, modelId]);
    }

    function parseAliasKey(key) {
      try {
        const parsed = JSON.parse(key);
        if (Array.isArray(parsed) && parsed.length === 2
          && typeof parsed[0] === 'string' && typeof parsed[1] === 'string') {
          return { providerId: parsed[0], modelId: parsed[1] };
        }
      } catch {
        /* ignore malformed keys */
      }
      return null;
    }

    function readAliases() {
      try {
        const raw = window.localStorage.getItem(ALIAS_KEY);
        if (raw === null) return {};
        const parsed = JSON.parse(raw);
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
        const next = {};
        for (const [key, value] of Object.entries(parsed)) {
          if (parseAliasKey(key) === null) continue;
          if (typeof value === 'string' && value.trim() !== '') next[key] = value.trim();
        }
        return next;
      } catch {
        return {};
      }
    }

    let aliases = readAliases();

    function getAliases() {
      return aliases;
    }

    function useAliases() {
      return React.useSyncExternalStore(subscribe, getAliases);
    }

    function setAlias(providerId, modelId, value) {
      const key = aliasKey(providerId, modelId);
      const trimmed = typeof value === 'string' ? value.trim() : '';
      if ((aliases[key] || '') === trimmed) return;
      const next = { ...aliases };
      if (trimmed === '') delete next[key];
      else next[key] = trimmed;
      aliases = next;
      try {
        window.localStorage.setItem(ALIAS_KEY, JSON.stringify(aliases));
      } catch {
        /* storage unavailable: keep the in-memory copy */
      }
      for (const listener of [...listeners]) listener();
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
      /* The browsing region: the box that holds the section label, the search
         field, the header actions, and the scrolling list as its child. Named
         by the CSS-module local name, so a rebuild that reshuffles class hashes
         still matches. */
      const browserRoot = '*:has(> [class*="listArea"])';
      /* The status slot is the row's first cell. DSH 0.3 renders the live
         spinner as nested spans and older releases as an svg, but both put
         data-state on the element inside that first cell, so match the slot
         rather than the tag. */
      const statusSlot = '> span:first-child';
      const runningRow = `${row}:has(${statusSlot} [data-state="ongoing"])`;
      const doneRow = `${row}:has(${statusSlot} [data-state="done"])`;
      const warningRow = `${row}:has(${statusSlot} [data-state="warning"])`;

      /* One switch drives all three status tints. Each row keeps its own accent
         color, so running, completed, and waiting stay recognizable while
         sharing one geometry and one preference. */
      const tintSelector = (suffix) =>
        [runningRow, doneRow, warningRow].map((selector) => `${selector}${suffix}`).join(',\n');

      const titleDeclarations = options.bold ? 'font-weight: 600;' : '';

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

  /* Workspace status dots are written onto the Workspace row by
     WorkspaceStatusProbe from the Host Workspace + Session status snapshots,
     not from the rendered Session rows. Folding or unmounting the Session
     list therefore cannot remove them. The value is a subset of "ygb" in
     fixed yellow/green/blue order, and this stays under the same status-tint
     preference: switching it off removes the fills and these summaries. */
  [data-row-key^="workspace:"][data-dui-workspace-status] [class*="_projectText"] {
    flex-direction: row;
    align-items: center;
    gap: 6px;
  }

  [data-row-key^="workspace:"][data-dui-workspace-status] [class*="_projectText"]::before {
    content: "";
    display: block;
    flex: none;
    height: 6px;
    width: 6px;
    background-repeat: no-repeat;
  }

  [data-row-key^="workspace:"][data-dui-workspace-status] [class*="_projectText"] > [class*="_title"] {
    flex: 1;
    min-width: 0;
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="y"] [class*="_projectText"]::before {
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-warn-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="g"] [class*="_projectText"]::before {
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-success-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="b"] [class*="_projectText"]::before {
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-business-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="yg"] [class*="_projectText"]::before {
    width: 14px;
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-warn-primary) 0 3px, transparent 3.5px), radial-gradient(circle at 11px 3px, var(--dsw-alias-state-success-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="yb"] [class*="_projectText"]::before {
    width: 14px;
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-warn-primary) 0 3px, transparent 3.5px), radial-gradient(circle at 11px 3px, var(--dsw-alias-state-business-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="gb"] [class*="_projectText"]::before {
    width: 14px;
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-success-primary) 0 3px, transparent 3.5px), radial-gradient(circle at 11px 3px, var(--dsw-alias-state-business-primary) 0 3px, transparent 3.5px);
  }

  [data-row-key^="workspace:"][data-dui-workspace-status="ygb"] [class*="_projectText"]::before {
    width: 22px;
    background-image: radial-gradient(circle at 3px 3px, var(--dsw-alias-state-warn-primary) 0 3px, transparent 3.5px), radial-gradient(circle at 11px 3px, var(--dsw-alias-state-success-primary) 0 3px, transparent 3.5px), radial-gradient(circle at 19px 3px, var(--dsw-alias-state-business-primary) 0 3px, transparent 3.5px);
  }
` : ''}

${options.workspacePin ? `
  /* Pinned Workspaces. The host keeps the durable base order in the DOM; CSS
     order lifts pinned group sections to the top without touching that DOM
     order, so dragging and unpinning keep every base position. A group section
     is one Workspace row plus its expanded Sessions, so the whole group moves
     together. Pinned rows get the same filled pin glyph the host shows for a
     pinned Session, placed after the title cell. */
  [class*="_treeBody"] > [class*="_list"]:has(> [class*="_groupSection"]) {
    display: flex;
    flex-direction: column;
  }

  [class*="_treeBody"] > [class*="_list"] > *,
  [class*="_groupSection"] > div[role="group"] > [class*="_groupSection"] {
    flex: none;
  }

  [class*="_treeBody"] > [class*="_list"] > [class*="_groupSection"],
  [class*="_groupSection"] > div[role="group"] > [class*="_groupSection"] {
    order: var(--dui-workspace-order, 0);
  }

  [class*="_groupSection"] > div[role="group"] {
    display: flex;
    flex-direction: column;
  }

  [data-row-key^="workspace:"][data-dui-workspace-pinned] [class*="_projectText"] {
    flex-direction: row;
    align-items: center;
    gap: 6px;
  }

  [data-row-key^="workspace:"][data-dui-workspace-pinned] [class*="_projectText"] > [class*="_title"] {
    flex: 1;
    min-width: 0;
  }

  [data-row-key^="workspace:"][data-dui-workspace-pinned] [class*="_projectText"]::after {
    content: "";
    display: block;
    flex: none;
    width: 14px;
    height: 14px;
    background-color: var(--dsw-alias-label-caption);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z'/%3E%3Cpath d='M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z'/%3E%3C/svg%3E") center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z'/%3E%3Cpath d='M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z'/%3E%3C/svg%3E") center / contain no-repeat;
  }
` : ''}

  /* Running rows: colored title; weight follows the switch below.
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
     Scope it to the sidebar's own scrollport: other plugins reuse a CSS-module
     scrollFade class (workflow-lite's step library did), and a bare
     [class*="_scrollFade"] rule hid their whole list. The host renders the
     sidebar fade as a span right after the scrollport div, so the sibling
     selector reaches only that fade. */
  [data-sidebar-scrollport] ~ span[class*="_scrollFade"] {
    display: none;
  }
` : ''}}
${options.compactRows ? `
  /* Native Workspace and Session rows ship 32px tall around a 20px text line,
     with a 2px gap between rows. A 22px row box leaves 1px above and below the
     line, so with the 2px row gap the visible space between lines is 4px. The
     host row action targets remain 24px and may extend 1px above/below the
     row; their 16px layout footprint still centers them. The attribute pair
     beats the host's class order-independently, so a CSS module rebuild cannot
     silently restore the old height. Search results, section headers, and the
     overflow control keep their shipped sizes. */
  [data-row-key^="workspace:"][role="treeitem"],
  [data-row-key^="session:"][role="treeitem"] {
    height: 22px;
  }
` : ''}
${options.slimSidebar ? `
@supports selector(:has(*)) {
  div[class*="_logoRow"] {
    anchor-name: --dui-logo-row;
  }

  div[class*="_root"]:not([class*="_collapsed"]) button[class*="_newSession"] [class*="_newSessionLabel"] {
    anchor-name: --dui-new-session-label;
  }

  /* The expanded sidebar's own chrome has a lot of dead height: a logo row
     plus a full-width New Session bar, five stacked panel rows, and a footer
     with an account row and slot-injected actions. Fold those into the areas
     that already exist rather than adding a second toolbar.

     Top row (all expanded layouts except macOS desktop): the account avatar
     takes the logo slot, the fish mark moves into the existing New Session
     bar, and that bar is lifted into the same row. On Web/Linux the bar sits
     between the avatar and the collapse button; on Windows the collapse
     button stays in the native titlebar, so the bar runs to the sidebar edge.
     The bar stays the host's own button, so its shortcut tooltip and click
     path are untouched. */
  html:not([data-platform="darwin"]) div[class*="_root"]:has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) {
    position: relative;
  }

  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > div[class*="_logoRow"] {
    height: 40px;
    padding: 4px 0 4px 8px;
    justify-content: flex-end;
    gap: 0;
  }

  /* The stock scroll viewport adds an 8px top grid row plus a 4px region
     margin below the logo row. With the slim layout those spacers would make
     the panel icons sit 18px below the New Session/avatar buttons. Remove
     them so the 32px top-row buttons and the 32px panel buttons are separated
     by 4px — the same visible gap the 22px Session rows have between their
     20px text lines (2px line slack + 2px row gap). */
  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > [class*="_scrollRegion"] {
    margin-top: 0;
  }

  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > [class*="_scrollRegion"] > [class*="_scrollArea"] {
    grid-template-rows: 0 max-content 2px max-content;
  }

  /* The host fish mark is the same New Session shortcut as the bar below it.
     Move the mark into that bar beside the label, and keep the bar's own
     chat glyph as a 24×18 invisible slot so the label and centered group do
     not jump. The brand element is left visible only as a decorative child:
     it is pointer-transparent and its button chrome is hidden, so hover and
     clicks belong to the real New Session button underneath. */
  div[class*="_root"]:not([class*="_collapsed"]) > div[class*="_logoRow"] [class*="_brand"] {
    position: fixed;
    position-anchor: --dui-new-session-label;
    left: calc(anchor(left) - 30px);
    top: calc(anchor(top) + 2px);
    z-index: 3;
    flex: none;
    width: 24px;
    height: 18px;
    padding: 0;
    margin: 0;
    border: 0;
    background: transparent;
    overflow: visible;
    visibility: hidden;
    pointer-events: none;
  }

  div[class*="_root"]:not([class*="_collapsed"]) > div[class*="_logoRow"] [class*="_brand"] [class*="_brandIdentity"],
  div[class*="_root"]:not([class*="_collapsed"]) > div[class*="_logoRow"] [class*="_brand"] [class*="_brandMark"] {
    visibility: visible;
    pointer-events: none;
  }

  div[class*="_root"]:not([class*="_collapsed"]) > div[class*="_logoRow"] [class*="_brand"] [class*="_brandName"] {
    display: none;
  }

  div[class*="_root"]:not([class*="_collapsed"]) button[class*="_newSession"] [class*="_newSessionContent"] > svg {
    width: 24px;
    height: 18px;
    visibility: hidden;
  }

  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > div[class*="_newSessionRow"] {
    position: absolute;
    top: 10px;
    left: 48px;
    right: 44px;
    height: 32px;
    margin: 0;
    display: flex;
    align-items: center;
  }

  /* Windows keeps its collapse button in the native titlebar, so the lifted
     New Session bar uses the sidebar's content edge instead of reserving the
     28px toggle slot at the right of the row. */
  html[data-windows-titlebar] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > div[class*="_newSessionRow"] {
    right: 8px;
  }

  /* Desktop shells keep the update prompt in the footer trigger row, which
     the slim layout hides. Lift the host's own button into the top row
     between the avatar and New Session on Windows, macOS and Linux; the DOM
     probe publishes its measured width, and with no prompt the variable is
     absent so the New Session row keeps its stock start. */
  div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"]) [data-slot="sidebar.settings"] [class*="_triggerRow"] > button[class*="_indicator"]:not([data-phase]) {
    position: fixed;
    position-anchor: --dui-logo-row;
    left: calc(anchor(left) + 44px);
    top: calc(anchor(top) + 6px);
    z-index: 60;
    max-width: 140px;
    grid-template-columns: 14px minmax(0, 1fr);
    overflow: hidden;
    -webkit-app-region: no-drag;
    visibility: visible;
    pointer-events: auto;
  }

  div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"]) [data-slot="sidebar.settings"] [class*="_triggerRow"] > button[class*="_indicator"]:not([data-phase]) > span:last-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  html:not([data-platform="darwin"])[data-dui-update] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > div[class*="_newSessionRow"] {
    left: calc(48px + var(--dui-update-width, 0px) + 8px);
  }

  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) > div[class*="_newSessionRow"] button[class*="_newSession"] {
    height: 32px;
    padding: 4px 10px;
  }

  /* macOS desktop has a host-rendered top strip (52px tall, holding the
     collapse button) above a 60px logoRow that overlaps the strip by 12px.
     Keep that strip and its toggle untouched, collapse the now-empty logoRow
     out of the flow, and place the avatar and New Session on one row below
     the strip. The avatar is fixed to the logoRow anchor; the row starts
     8px below that anchor so it clears the strip's toggle. */
  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > div[class*="_logoRow"] {
    height: 0;
    padding: 0;
    overflow: visible;
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > div[class*="_newSessionRow"] {
    height: 32px;
    margin: 8px 0 4px 40px;
    display: flex;
    align-items: center;
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"]) [data-slot="sidebar.settings"] [class*="_triggerRow"] > button[class*="_indicator"]:not([data-phase]) {
    top: calc(anchor(top) + 10px);
  }

  html[data-platform="darwin"][data-dui-update] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > div[class*="_newSessionRow"] {
    margin-left: calc(48px + var(--dui-update-width, 0px));
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > div[class*="_newSessionRow"] button[class*="_newSession"] {
    height: 32px;
    padding: 4px 10px;
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > [class*="_scrollRegion"] {
    margin-top: 0;
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) > [class*="_scrollRegion"] > [class*="_scrollArea"] {
    grid-template-rows: 0 max-content 2px max-content;
  }

  html[data-platform="darwin"] div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_topStrip"]) [data-slot="sidebar.settings"] span:has(> button[aria-haspopup="menu"]) {
    top: calc(anchor(top) + 8px);
  }

  /* Panel entries become one horizontal icon row. Each row keeps its 32px
     hit target, its aria-label and its host click handler; only the visible
     title and the hover-only pin affordance go away. The rail keeps its stock
     vertical icon layout. */
  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] {
    flex-direction: row;
    align-items: center;
    gap: 4px;
    margin-bottom: 4px;
  }

  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] > * {
    flex: 0 0 32px;
    width: 32px;
  }

  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] [class*="_panelEntry"] {
    width: 32px;
    height: 32px;
    border-inline: 0;
  }

  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] button[class*="_panelRow"] {
    position: relative;
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    min-height: 32px;
    padding: 0;
    justify-content: center;
    gap: 0;
    border-inline: 0;
  }

  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] [class*="_panelTitle"],
  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] [class*="_panelTrailing"],
  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] [class*="_panelUnpin"] {
    display: none;
  }

  /* Tooltips: the host disables its Tooltip while the sidebar is expanded,
     since the label used to sit beside the icon. The label node is still
     rendered, so an icon-only row can bring it back as a hover/focus label.
     Positioning it from the button keeps the tooltip attached through a
     resize; z-index puts it above the Workspace list that follows the nav. */
  div[class*="_root"]:not([class*="_collapsed"]) nav[class*="_panelList"] button[class*="_panelRow"]:is(:hover, :focus-visible) > span[class*="_panelTitle"] {
    display: block;
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    z-index: 50;
    padding: 3px 7px;
    border-radius: var(--dsw-radius-sm);
    background: var(--dsw-alias-tooltip-bg);
    color: var(--dsw-alias-tooltip-label);
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    white-space: nowrap;
    pointer-events: none;
    animation: none;
  }

  /* Footer: the injected actions (plugin market today, any future footer slot)
     stay hidden, but the host's connection indicator must keep working. It is
     a direct, conditionally mounted child of the settings trigger row, so the
     footer takes its natural height only while that indicator exists (below
     the list rule) and collapses back to zero when it unmounts. */
  /* Scope to the sidebar footArea. The host question composer also uses a
     CSS-module footerActions class for its Skip/Submit buttons; a bare
     _footerActions substring selector would hide those while answering a
     question in the conversation. */
  [class*="_footArea"] > [class*="_footerActions"] {
    display: none;
  }

  [class*="_footArea"] {
    height: 0;
    min-height: 0;
    overflow: visible;
    visibility: hidden;
    pointer-events: none;
  }

  div[class*="_root"]:not([class*="_collapsed"]) [class*="_footArea"]:has([class*="_triggerRow"] > [class*="_indicator"]:is([data-phase], [role="status"])) {
    height: auto;
    visibility: visible;
    pointer-events: auto;
  }

  /* The account launcher is out of flow (the avatar is fixed above), so the
     connection pill sits at the footer's left edge instead of being pushed
     right by the 260px launcher box. */
  div[class*="_root"]:not([class*="_collapsed"]) [data-slot="sidebar.settings"] [data-slot="settings.launcher"] > [class*="_root"] {
    display: contents;
  }

  /* The account menu is anchored to its wrapper, not to the button, so the
     wrapper moves to the logo's slot at the top-left of the expanded sidebar
     and stays an anchor for the host menu. The trigger keeps its original
     event handlers and aria-label; only its label and width go away. */
  div[class*="_root"]:not([class*="_collapsed"]) [data-slot="sidebar.settings"] span:has(> button[aria-haspopup="menu"]) {
    position: fixed;
    position-anchor: --dui-logo-row;
    left: calc(anchor(left) + 8px);
    top: calc(anchor(top) + 6px);
    z-index: 60;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    margin: 0;
    padding: 0;
    visibility: visible;
    pointer-events: auto;
  }

  div[class*="_root"]:not([class*="_collapsed"]) [data-slot="sidebar.settings"] button[aria-haspopup="menu"] {
    position: relative;
    width: 32px;
    height: 32px;
    margin: 0;
    padding: 0;
    border: 0;
    border-inline: 0;
    border-radius: 50%;
    background: transparent;
    justify-content: center;
    gap: 0;
    visibility: visible;
    pointer-events: auto;
  }

  div[class*="_root"]:not([class*="_collapsed"]) [data-slot="sidebar.settings"] button[aria-haspopup="menu"] > span[class*="_label"] {
    display: none;
  }

  /* The Web/Linux and Windows top rows are 40px tall (32px buttons + 4px
     inset); center the fixed avatar on that row instead of the generic
     44px-row offset. */
  html:not([data-platform="darwin"]) div[class*="_root"]:not([class*="_collapsed"]):has(> div[class*="_logoRow"] > button[data-sidebar-toggle]) [data-slot="sidebar.settings"] span:has(> button[aria-haspopup="menu"]) {
    top: calc(anchor(top) + 4px);
  }

  /* In the collapsed rail the avatar stays at the top-left and the fish/expand
     toggle moves down beneath it. This is the Web/Linux rail where the toggle
     lives in the logo row; Windows' titlebar toggle and macOS' top strip keep
     their native geometry. */
  html:not([data-windows-titlebar]):not([data-platform="darwin"]) div[class*="_root"][class*="_collapsed"] > div[class*="_logoRow"] {
    margin-top: 34px;
  }

  html:not([data-windows-titlebar]):not([data-platform="darwin"]) div[class*="_root"][class*="_collapsed"] [data-slot="sidebar.settings"] span:has(> button[aria-haspopup="menu"]) {
    position: fixed;
    left: 10px;
    top: 12px;
    z-index: 60;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    margin: 0;
    padding: 0;
    visibility: visible;
    pointer-events: auto;
  }

  html:not([data-windows-titlebar]):not([data-platform="darwin"]) div[class*="_root"][class*="_collapsed"] [data-slot="sidebar.settings"] button[aria-haspopup="menu"] {
    position: relative;
    width: 32px;
    height: 32px;
    margin: 0;
    padding: 0;
    border: 0;
    border-inline: 0;
    border-radius: 50%;
    background: transparent;
    justify-content: center;
    gap: 0;
    visibility: visible;
    pointer-events: auto;
  }

  /* Nickname tooltip for the avatar, using the host's own tooltip tokens so
     it matches the dark bubbles elsewhere in the app. The text is mirrored
     from the account label onto data-dui-nickname by useAvatarNickname. */
  [data-slot="sidebar.settings"] button[aria-haspopup="menu"][data-dui-nickname]::after {
    content: attr(data-dui-nickname);
    display: none;
    position: absolute;
    top: 50%;
    left: calc(100% + 8px);
    z-index: 70;
    padding: 3px 7px;
    border-radius: var(--dsw-radius-sm);
    background: var(--dsw-alias-tooltip-bg);
    color: var(--dsw-alias-tooltip-label);
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    white-space: nowrap;
    pointer-events: none;
    transform: translateY(-50%);
  }

  [data-slot="sidebar.settings"] button[aria-haspopup="menu"][data-dui-nickname]:is(:hover, :focus-visible):not([aria-expanded="true"])::after {
    display: inline-flex;
    align-items: center;
  }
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

/* The leading cell colors every status icon with the tertiary label color; recolor the live spinner. DSH 0.3's loader is a span, older releases use an svg. */
[data-row-key^="session:"] > span:first-child [data-state="ongoing"] {
  color: var(--dsw-alias-state-business-primary);
}

/* Legacy svg spinner (DSH 0.2.x): keep the thicker arc. */
[data-row-key^="session:"] > span:first-child svg[data-state="ongoing"] circle {
  stroke-width: 2.5;
}

/* ── Configuration page ──────────────────────────────────────────────────
   Three cards, one per feature group. The host supplies only the section
   wrapper: every gap below is this bundle's own, so the page no longer
   carries the host-style 16px row padding. One row is one switch, and the
   whole row is the hit target. */
.dui-groups {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dui-card {
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  overflow: hidden;
}

.dui-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent);
}

.dui-card-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
  line-height: 22px;
}

.dui-card-count {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.dui-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
}

.dui-sound-test {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 0 6px;
  padding: 10px 4px 10px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.dui-sound-test > span {
  flex: 1 1 180px;
  min-width: 0;
}

.dui-sound-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.dui-opt {
  box-sizing: border-box;
  display: block;
  width: 100%;
  margin: 0;
  padding: 8px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.dui-opt:hover {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, transparent);
}

.dui-opt:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}

.dui-opt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dui-opt-title {
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

.dui-opt-desc {
  display: block;
  margin: 2px 0 0;
  margin-inline-start: 28px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.dui-track {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border-radius: 999px;
  background: var(--dsw-alias-border-l3);
  transition: background .12s ease;
}

.dui-opt[aria-checked="true"] .dui-track {
  background: var(--dsw-alias-brand-primary);
}

.dui-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform .12s ease;
}

.dui-opt[aria-checked="true"] .dui-thumb {
  transform: translate(16px);
}

/* Model alias editor inside the configuration page. */
.dui-alias-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 12px 12px;
}

.dui-alias-desc {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.dui-alias-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dui-alias-input,
.dui-alias-select {
  box-sizing: border-box;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
}

.dui-alias-select { flex: 1 1 260px; cursor: pointer; }
.dui-alias-input { flex: 1 1 180px; }
.dui-alias-input::placeholder { color: var(--dsw-alias-label-tertiary); }
.dui-alias-input:focus-visible,
.dui-alias-select:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.dui-alias-input:disabled,
.dui-alias-select:disabled { opacity: .5; cursor: default; }

.dui-alias-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
}

.dui-alias-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, transparent);
}
.dui-alias-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.dui-alias-btn:disabled { opacity: .45; cursor: default; }

.dui-alias-status {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.dui-alias-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dui-alias-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 6px 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 18px;
}

.dui-alias-item:hover {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, transparent);
}

.dui-alias-item-text {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  min-width: 0;
  color: var(--dsw-alias-label-tertiary);
}

.dui-alias-item-name {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
}

.dui-alias-item-full {
  overflow-wrap: anywhere;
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

`;
    }

    /**
     * Mirror the account nickname onto the avatar trigger as a data attribute.
     *
     * The host removes the nickname label in the collapsed rail, so the label
     * is copied into a small localStorage cache while it exists. The CSS then
     * owns the tooltip presentation; the host markup is never rewritten. The
     * observer is scoped to the sidebar root (not the streaming transcript)
     * and updates when the account row remounts or changes name.
     *
     * @param {boolean} enabled - whether the avatar tooltip is on.
     */
    function useAvatarNickname(enabled) {
      React.useEffect(() => {
        if (!enabled) return undefined;
        let rootObserver = null;
        let waitObserver = null;
        let observedRoot = null;
        let nickname = '';
        try {
          nickname = window.localStorage.getItem(NICKNAME_KEY) || '';
        } catch {
          /* storage unavailable: the nickname still comes from the label */
        }

        const apply = () => {
          const trigger = document.querySelector(
            '[data-slot="sidebar.settings"] button[aria-haspopup="menu"]',
          );
          if (trigger === null) return;
          const label = trigger.querySelector(':scope > span[class*="_label"]');
          const text = label === null
            ? ''
            : (label.textContent || '')
              .replace(/\p{Co}/gu, '')
              .replace(/\s+/g, ' ')
              .trim();
          if (text !== '' && text !== nickname) {
            nickname = text;
            try {
              window.localStorage.setItem(NICKNAME_KEY, nickname);
            } catch {
              /* storage unavailable: keep the in-memory copy */
            }
          }
          if (nickname === '') trigger.removeAttribute('data-dui-nickname');
          else trigger.setAttribute('data-dui-nickname', nickname);
        };

        const connect = () => {
          const root = document.querySelector(
            'div[class*="_root"]:has(> div[class*="_logoRow"])',
          );
          if (root === observedRoot) {
            apply();
            return;
          }
          if (rootObserver !== null) rootObserver.disconnect();
          observedRoot = root;
          if (root === null) return;
          rootObserver = new MutationObserver(apply);
          rootObserver.observe(root, {
            childList: true,
            characterData: true,
            subtree: true,
          });
          if (waitObserver !== null) {
            waitObserver.disconnect();
            waitObserver = null;
          }
          apply();
        };

        connect();
        if (observedRoot === null) {
          waitObserver = new MutationObserver(connect);
          waitObserver.observe(document.body, { childList: true, subtree: true });
        }

        return () => {
          if (rootObserver !== null) rootObserver.disconnect();
          if (waitObserver !== null) waitObserver.disconnect();
          const trigger = document.querySelector(
            '[data-slot="sidebar.settings"] button[aria-haspopup="menu"]',
          );
          if (trigger !== null) trigger.removeAttribute('data-dui-nickname');
        };
      }, [enabled]);
    }

    /**
     * Keep the desktop update prompt between the avatar and New
     * Session. The host still renders the button inside the footer trigger
     * row; CSS lifts it into the slim top row, and this probe publishes its
     * measured width so the New Session row can shrink only while it exists.
     *
     * @param {boolean} enabled - whether the slim sidebar layout is on.
     * @returns {undefined} no markup.
     */
    function useUpdateIndicatorWidth(enabled) {
      React.useEffect(() => {
        const html = document.documentElement;
        const clear = () => {
          html.removeAttribute('data-dui-update');
          html.style.removeProperty('--dui-update-width');
        };
        if (!enabled) {
          clear();
          return undefined;
        }
        let indicator = null;
        let measured = -1;
        let resizeObserver = null;
        let rootObserver = null;
        let waitObserver = null;
        let observedRoot = null;

        const findIndicator = () => document.querySelector(
          '[data-slot="sidebar.settings"] [class*="_triggerRow"] > button[class*="_indicator"]:not([data-phase])',
        );

        const apply = () => {
          const next = findIndicator();
          if (next !== indicator) {
            if (resizeObserver !== null) {
              resizeObserver.disconnect();
              resizeObserver = null;
            }
            indicator = next;
            if (indicator !== null) {
              resizeObserver = new ResizeObserver(apply);
              resizeObserver.observe(indicator);
            }
          }
          if (indicator === null) {
            measured = -1;
            clear();
            return;
          }
          const width = Math.ceil(indicator.getBoundingClientRect().width);
          if (width <= 0) {
            measured = -1;
            clear();
            return;
          }
          if (width === measured && html.hasAttribute('data-dui-update')) return;
          measured = width;
          html.setAttribute('data-dui-update', '');
          html.style.setProperty('--dui-update-width', `${width}px`);
        };

        const connect = () => {
          const root = document.querySelector(
            'div[class*="_root"]:has(> div[class*="_logoRow"])',
          );
          if (root === observedRoot) {
            apply();
            return;
          }
          if (rootObserver !== null) rootObserver.disconnect();
          observedRoot = root;
          if (root === null) return;
          rootObserver = new MutationObserver(apply);
          rootObserver.observe(root, { childList: true, subtree: true });
          if (waitObserver !== null) {
            waitObserver.disconnect();
            waitObserver = null;
          }
          apply();
        };

        connect();
        if (observedRoot === null) {
          waitObserver = new MutationObserver(connect);
          waitObserver.observe(document.body, { childList: true, subtree: true });
        }

        return () => {
          if (resizeObserver !== null) resizeObserver.disconnect();
          if (rootObserver !== null) rootObserver.disconnect();
          if (waitObserver !== null) waitObserver.disconnect();
          clear();
        };
      }, [enabled]);
    }

    /**
     * Retain a completion marker beyond the host's visible-view acknowledgement.
     *
     * DSH suppresses an open Session's unread completion while its main view
     * is visible/focused and clears a background Session's natural reminder
     * when the view returns. A running-to-stopped transition is therefore
     * promoted to a manual unread mark so the green dot survives page/routes
     * changes and leaving the page focused on the Session. The plugin clears
     * its own marks when that Session is clicked or when a new turn starts;
     * DSH's native “Mark as read” continues to work as usual.
     *
     * @param {object} props - shell.overlay hooks plus mark helpers.
     * @returns {null} no markup.
     */
    function CompletionMarkerProbe(props) {
      const statuses = props.useSessionStatus((snapshot) => snapshot);
      const sessions = props.useSessions((snapshot) => snapshot);
      const workspaces = props.useWorkspaces((snapshot) => snapshot);
      const previous = React.useRef(null);
      const retained = React.useRef(new Set());

      React.useEffect(() => {
        if (sessions.phase !== 'ready' || workspaces.phase !== 'ready') return;
        const archived = new Set(workspaces.archivedSessionIds ?? []);
        const eligible = new Set();
        for (const session of Object.values(sessions.byId ?? {})) {
          if (session === null || typeof session !== 'object') continue;
          if (session.blank === true) continue;
          if (session.origin === 'subagent' || session.origin === 'side') continue;
          const id = typeof session.id === 'string' ? session.id : session.sessionId;
          if (typeof id !== 'string' || archived.has(id)) continue;
          eligible.add(id);
        }
        for (const id of [...retained.current]) {
          if (!eligible.has(id)) retained.current.delete(id);
        }

        const next = new Map();
        for (const [id, status] of statuses) {
          if (status === undefined || status === null) continue;
          next.set(id, { running: status.running === true });
        }
        const before = previous.current;
        previous.current = next;
        if (before === null) return;

        for (const [id, now] of next) {
          if (!eligible.has(id)) continue;
          const old = before.get(id);
          if (old === undefined) continue;
          if (old.running === false && now.running === true && retained.current.has(id)) {
            retained.current.delete(id);
            props.markRead(id);
          }
          if (old.running === true && now.running === false) {
            retained.current.add(id);
            props.markUnread(id);
          }
        }
      }, [statuses, sessions, workspaces, props.markRead, props.markUnread]);

      React.useEffect(() => {
        const clear = (id) => {
          if (!retained.current.has(id)) return;
          retained.current.delete(id);
          props.markRead(id);
        };
        const idOf = (target) => {
          if (!(target instanceof Element)) return null;
          const row = target.closest('[data-row-key^="session:"]');
          if (row === null) return null;
          const key = row.getAttribute('data-row-key') ?? '';
          return key.startsWith('session:') ? key.slice('session:'.length) : null;
        };
        const onClick = (event) => {
          const id = idOf(event.target);
          if (id !== null) clear(id);
        };
        const onKeyDown = (event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          if (event.key !== 'Enter' && event.key !== ' ') return;
          const row = event.target;
          if (!(row instanceof Element) || !row.matches('[data-row-key^="session:"]')) return;
          const id = idOf(row);
          if (id !== null) clear(id);
        };
        document.addEventListener('click', onClick);
        document.addEventListener('keydown', onKeyDown);
        return () => {
          document.removeEventListener('click', onClick);
          document.removeEventListener('keydown', onKeyDown);
        };
      }, [props.markRead]);

      return null;
    }

    /**
     * Mirror each Workspace's Session status summary onto its row.
     *
     * The rendered Session rows disappear when a Workspace is folded, so the
     * summary is derived from the Host Workspace snapshot and the Session
     * status table instead. The row attribute is preserved across folds and
     * is re-applied if React replaces the row. The probe is only mounted while
     * the existing status-tint preference is on.
     *
     * @param {object} props - shell.overlay standard hooks.
     * @returns {null} no markup.
     */
    function WorkspaceStatusProbe(props) {
      const useWorkspaces = props.useWorkspaces;
      const useSessionStatus = props.useSessionStatus;
      const workspaces = useWorkspaces((snapshot) => snapshot);
      const statuses = useSessionStatus((snapshot) => snapshot);

      React.useEffect(() => () => {
        for (const row of document.querySelectorAll('[data-dui-workspace-status]')) {
          row.removeAttribute('data-dui-workspace-status');
        }
      }, []);

      React.useEffect(() => {
        const archived = new Set(workspaces.archivedSessionIds ?? []);
        const summary = new Map();
        for (const workspace of workspaces.items ?? []) {
          const flags = { y: false, g: false, b: false };
          for (const sessionId of workspace.sessionIds ?? []) {
            if (archived.has(sessionId)) continue;
            const status = statuses.get(sessionId);
            if (status === undefined) continue;
            /* Match the Session row's primary status precedence:
               pending > running > completed. */
            if (status.pendingInteraction !== undefined) flags.y = true;
            else if (status.running === true) flags.b = true;
            else if (status.completionUnread === true && status.completionFailed !== true) flags.g = true;
          }
          let value = '';
          if (flags.y) value += 'y';
          if (flags.g) value += 'g';
          if (flags.b) value += 'b';
          if (value !== '') summary.set(workspace.workspaceId, value);
        }

        const apply = () => {
          for (const row of document.querySelectorAll('[data-row-key^="workspace:"]')) {
            const key = row.getAttribute('data-row-key') ?? '';
            const workspaceId = key.slice('workspace:'.length);
            const value = summary.get(workspaceId);
            if (value === undefined) row.removeAttribute('data-dui-workspace-status');
            else row.setAttribute('data-dui-workspace-status', value);
          }
        };

        apply();
        const findRoot = () => document.querySelector(
          'div[class*="_root"]:has(> div[class*="_logoRow"])',
        );
        let rootObserver = null;
        let waitObserver = null;
        let observedRoot = null;
        const connect = () => {
          const root = findRoot();
          if (root === observedRoot) {
            apply();
            return;
          }
          if (rootObserver !== null) rootObserver.disconnect();
          observedRoot = root;
          if (root === null) return;
          rootObserver = new MutationObserver(apply);
          rootObserver.observe(root, { childList: true, subtree: true });
          if (waitObserver !== null) {
            waitObserver.disconnect();
            waitObserver = null;
          }
          apply();
        };

        connect();
        if (observedRoot === null) {
          waitObserver = new MutationObserver(connect);
          waitObserver.observe(document.body, { childList: true, subtree: true });
        }

        return () => {
          if (rootObserver !== null) rootObserver.disconnect();
          if (waitObserver !== null) waitObserver.disconnect();
        };
      }, [workspaces, statuses]);

      return null;
    }

    /**
     * Mirror the browser-local pin set onto the rendered Workspace rows.
     *
     * The host's workspace order is the base order and lives in the DOM; this
     * probe never moves nodes. It stamps the pin attribute for the indicator and
     * writes a CSS `order` custom property on each group section, so pinned
     * sections paint first while both groups keep their base order. Ordering is
     * computed per parent container, which also covers the nested groups of the
     * workspace-tree view. A MutationObserver re-applies after React updates.
     *
     * Drag reorders in the host always write the base order. Dropping a
     * Workspace across the pinned/unpinned boundary could therefore only move
     * it somewhere its new category does not show, so cross-group workspace
     * drops are refused in the capture phase; dragging still reorders within a
     * group and toggling the group is the menu's job.
     *
     * @returns {null} no markup.
     */
    function WorkspacePinProbe() {
      const pins = useWorkspacePins();

      React.useEffect(() => {
        const pinned = new Set(pins);
        const touched = new Set();
        let drag = null;

        const idOfRow = (element) => {
          if (!(element instanceof Element)) return null;
          const row = element.closest('[data-row-key^="workspace:"]');
          if (row === null) return null;
          const key = row.getAttribute('data-row-key') ?? '';
          return key.startsWith('workspace:') ? key.slice('workspace:'.length) : null;
        };

        const idOfGroup = (element) => {
          if (!(element instanceof Element)) return null;
          const section = element.closest('[class*="_groupSection"]');
          if (section === null) return null;
          const row = section.querySelector('[data-row-key^="workspace:"]');
          if (row === null) return null;
          const key = row.getAttribute('data-row-key') ?? '';
          return key.startsWith('workspace:') ? key.slice('workspace:'.length) : null;
        };

        const apply = () => {
          const rows = document.querySelectorAll('[data-row-key^="workspace:"]');
          const sections = new Map();
          for (const row of rows) {
            const key = row.getAttribute('data-row-key') ?? '';
            if (!key.startsWith('workspace:')) continue;
            const id = key.slice('workspace:'.length);
            const isPinned = pinned.has(id);
            if (isPinned) row.setAttribute('data-dui-workspace-pinned', '');
            else row.removeAttribute('data-dui-workspace-pinned');
            const section = row.closest('[class*="_groupSection"]');
            if (section !== null) sections.set(section, isPinned);
          }

          const groups = new Map();
          for (const [section, isPinned] of sections) {
            const parent = section.parentElement;
            if (parent === null) continue;
            const list = groups.get(parent);
            if (list === undefined) groups.set(parent, [{ section, isPinned }]);
            else list.push({ section, isPinned });
          }

          const next = new Set();
          if (pinned.size > 0) {
            for (const items of groups.values()) {
              let top = 0;
              let rest = items.reduce((count, item) => count + (item.isPinned ? 1 : 0), 0);
              for (const item of items) {
                const order = item.isPinned ? top++ : rest++;
                item.section.style.setProperty('--dui-workspace-order', String(order));
                next.add(item.section);
              }
            }
          }
          for (const section of touched) {
            if (!next.has(section)) section.style.removeProperty('--dui-workspace-order');
          }
          touched.clear();
          for (const section of next) touched.add(section);
        };

        const crossGroup = (event) => {
          if (drag === null) return false;
          const targetId = idOfGroup(event.target);
          if (targetId === null) return false;
          return pinned.has(targetId) !== drag.pinned;
        };

        const onDragStart = (event) => {
          const id = idOfRow(event.target);
          drag = id === null ? null : { pinned: pinned.has(id) };
        };

        const onDragOver = (event) => {
          if (!crossGroup(event)) return;
          event.preventDefault();
          event.stopPropagation();
          if (event.dataTransfer !== null) event.dataTransfer.dropEffect = 'none';
        };

        const onDrop = (event) => {
          if (!crossGroup(event)) return;
          event.preventDefault();
          event.stopPropagation();
        };

        const onDragEnd = () => {
          drag = null;
        };

        document.addEventListener('dragstart', onDragStart, true);
        document.addEventListener('dragover', onDragOver, true);
        document.addEventListener('drop', onDrop, true);
        document.addEventListener('dragend', onDragEnd, true);

        let rootObserver = null;
        let waitObserver = null;
        let observedRoot = null;
        const findRoot = () => document.querySelector(
          'div[class*="_root"]:has(> div[class*="_logoRow"])',
        );
        const connect = () => {
          const root = findRoot();
          if (root === observedRoot) {
            apply();
            return;
          }
          if (rootObserver !== null) rootObserver.disconnect();
          observedRoot = root;
          if (root === null) return;
          rootObserver = new MutationObserver(apply);
          rootObserver.observe(root, { childList: true, subtree: true });
          if (waitObserver !== null) {
            waitObserver.disconnect();
            waitObserver = null;
          }
          apply();
        };

        connect();
        if (observedRoot === null) {
          waitObserver = new MutationObserver(connect);
          waitObserver.observe(document.body, { childList: true, subtree: true });
        }

        return () => {
          if (rootObserver !== null) rootObserver.disconnect();
          if (waitObserver !== null) waitObserver.disconnect();
          document.removeEventListener('dragstart', onDragStart, true);
          document.removeEventListener('dragover', onDragOver, true);
          document.removeEventListener('drop', onDrop, true);
          document.removeEventListener('dragend', onDragEnd, true);
          for (const section of touched) section.style.removeProperty('--dui-workspace-order');
          touched.clear();
          for (const row of document.querySelectorAll('[data-dui-workspace-pinned]')) {
            row.removeAttribute('data-dui-workspace-pinned');
          }
        };
      }, [pins]);
      return null;
    }

    /**
     * Read the end reason of the latest finished turn in one Session.
     *
     * The status table only exposes running true/false, which cannot tell a
     * natural completion from a user stop. The durable Session log carries
     * `turn/end.data.reason`; a manual stop is stored as `{ kind: "aborted" }`.
     * Read the tail of the log (one message-aligned page) and return that
     * reason kind, or null when the Session has no readable finished turn or
     * the read fails. Callers fall back to the previous running-state behavior
     * when no reason is available.
     *
     * @param {object} remote - the Host remote service.
     * @param {string} sessionId - Session to inspect.
     * @returns {Promise<string | null>} the latest turn/end reason kind.
     */
    async function readLatestTurnEndKind(remote, sessionId) {
      const read = remote && remote.session && remote.session.events;
      if (typeof read !== 'function') return null;
      try {
        const response = await read.call(remote.session, {
          address: { kind: 'session', sessionId },
          maxMessages: 1,
        });
        const value = response && response.ok === false
          ? null
          : response && response.ok === true
            ? response.value
            : response;
        const records = value && Array.isArray(value.records) ? value.records : [];
        for (let index = records.length - 1; index >= 0; index -= 1) {
          const event = records[index] && records[index].event;
          if (!event || event.type !== 'turn/end') continue;
          const reason = event.data && event.data.reason;
          return reason && typeof reason.kind === 'string' ? reason.kind : null;
        }
        return null;
      } catch {
        return null;
      }
    }

    /**
     * Page-local sound alerts for finished turns and pending interactions.
     *
     * Uses the shared Session status table, the same table the sidebar paints
     * its reminder dots from. Completion follows the running state: a turn
     * that was running and has stopped finishes the alert, whether or not the
     * Session is being viewed or its unread reminder is suppressed. Before a
     * completion chime plays, the durable turn-end reason is checked so a
     * manual stop (an aborted turn) stays silent; an unavailable reason falls
     * back to the running-state behavior. Pending interactions still take
     * precedence, and subagent, side, blank, and archived Sessions are skipped.
     * The first snapshot after both lists settle is only a baseline, with a
     * short grace period so late hydration cannot replay old work as new
     * alerts. Alerts play only while their switch is on and the page is alive;
     * sounds need no secure context, notification permission, or asset.
     *
     * @param {object} props - shell.overlay standard hooks.
     * @returns {null} no markup.
     */
    function SessionSoundProbe(props) {
      const options = useOptions();
      const statuses = props.useSessionStatus((snapshot) => snapshot);
      const sessions = props.useSessions((snapshot) => snapshot);
      const workspaces = props.useWorkspaces((snapshot) => snapshot);
      const previous = React.useRef(null);
      const graceUntil = React.useRef(0);
      const completionRun = React.useRef(0);
      const latestOptions = React.useRef(options);
      latestOptions.current = options;

      React.useEffect(() => {
        if (!options.doneSound && !options.attentionSound) return undefined;
        const unlock = () => unlockSound();
        window.addEventListener('pointerdown', unlock, true);
        window.addEventListener('keydown', unlock, true);
        return () => {
          window.removeEventListener('pointerdown', unlock, true);
          window.removeEventListener('keydown', unlock, true);
        };
      }, [options.doneSound, options.attentionSound]);

      React.useEffect(() => {
        if (sessions.phase !== 'ready' || workspaces.phase !== 'ready') return;
        const archived = new Set(workspaces.archivedSessionIds ?? []);
        const eligible = new Set();
        for (const session of Object.values(sessions.byId ?? {})) {
          if (session === null || typeof session !== 'object') continue;
          if (session.blank === true) continue;
          if (session.origin === 'subagent' || session.origin === 'side') continue;
          const id = typeof session.id === 'string' ? session.id : session.sessionId;
          if (typeof id !== 'string' || archived.has(id)) continue;
          eligible.add(id);
        }

        const next = new Map();
        for (const [id, status] of statuses) {
          if (status === undefined || status === null) continue;
          const interaction = status.pendingInteraction;
          let pending = null;
          if (interaction !== undefined && interaction !== null) {
            pending = typeof interaction.kind === 'string' ? interaction.kind : 'pending';
          }
          next.set(id, { pending, running: status.running === true });
        }

        const before = previous.current;
        previous.current = next;
        if (before === null) {
          graceUntil.current = Date.now() + 2500;
          return;
        }
        if (Date.now() < graceUntil.current) return;

        let attention = false;
        const completions = [];
        for (const [id, now] of next) {
          if (!eligible.has(id)) continue;
          const old = before.get(id);
          if (now.pending !== null && now.pending !== (old === undefined ? null : old.pending)) {
            attention = true;
          }
          if (old !== undefined && old.running === true && now.running === false && now.pending === null) {
            completions.push(id);
          }
        }
        const wantsAttention = attention && options.attentionSound;
        const wantsCompletion = completions.length > 0 && options.doneSound;
        if (wantsAttention) {
          completionRun.current += 1;
          playChime('attention');
        } else if (wantsCompletion) {
          const run = ++completionRun.current;
          const readTurnEnd = props.readTurnEnd;
          const decide = async () => {
            for (const id of completions) {
              let kind = null;
              try {
                kind = typeof readTurnEnd === 'function' ? await readTurnEnd(id) : null;
              } catch {
                kind = null;
              }
              if (kind !== 'aborted') return true;
            }
            return false;
          };
          decide().then((play) => {
            if (!play || run !== completionRun.current) return;
            if (!latestOptions.current.doneSound) return;
            playChime('done');
          });
        }
      }, [statuses, sessions, workspaces, options.doneSound, options.attentionSound, props.readTurnEnd]);
      return null;
    }

    /** Style-only overlay entry: the sheet's lifetime follows the slot registration. */
    function UiTweaksStyles(props) {
      const current = useOptions();
      useAvatarNickname(current.slimSidebar);
      useUpdateIndicatorWidth(current.slimSidebar);
      const probe = current.tint
        && typeof props.useWorkspaces === 'function'
        && typeof props.useSessionStatus === 'function'
        ? h(WorkspaceStatusProbe, {
          useWorkspaces: props.useWorkspaces,
          useSessionStatus: props.useSessionStatus,
        })
        : null;
      const completionProbe = current.tint
        && typeof props.useSessionStatus === 'function'
        && typeof props.useSessions === 'function'
        && typeof props.useWorkspaces === 'function'
        ? h(CompletionMarkerProbe, {
          useSessionStatus: props.useSessionStatus,
          useSessions: props.useSessions,
          useWorkspaces: props.useWorkspaces,
          markRead: props.markRead,
          markUnread: props.markUnread,
        })
        : null;
      const pinProbe = current.workspacePin ? h(WorkspacePinProbe) : null;
      const soundProbe = typeof props.useSessionStatus === 'function'
        && typeof props.useSessions === 'function'
        && typeof props.useWorkspaces === 'function'
        ? h(SessionSoundProbe, {
          useSessionStatus: props.useSessionStatus,
          useSessions: props.useSessions,
          useWorkspaces: props.useWorkspaces,
          readTurnEnd: props.readTurnEnd,
        })
        : null;
      return h(React.Fragment, null,
        h('style', { 'data-dsh-ui-tweaks': '' }, buildCss(current)),
        probe,
        completionProbe,
        pinProbe,
        soundProbe);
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
     * Composer trigger caption: model display name only.
     *
     * The slot is shared by the dropdown's current-value row and its model
     * options, which already stay model-only because they are grouped under the
     * provider name. The trigger now follows the same rule: the provider is
     * conveyed by the trigger tint and the dropdown grouping, while the full
     * "provider / model" pair stays available as the label's hover title. The
     * host appends its own reasoning-effort label after this slot, so the depth
     * is never folded into or stripped from the model text. With the switch off
     * this renders the host's own caption, so the slot never goes empty.
     *
     * @param {object} props - slot owner props.
     * @param {{ id: string, name: string }} props.provider - provider identity.
     * @param {{ id: string, name: string }} props.model - model catalog entry.
     * @param {'trigger' | 'menu' | 'option'} props.placement - render location.
     * @returns {string|object} the label text or label node.
     */
    function ModelLabel({ provider, model, placement }) {
      const current = useOptions();
      const aliases = useAliases();
      const labelRef = React.useRef(null);
      const providerName = provider === undefined || provider === null
        ? ''
        : displayName(provider.name, provider.id);
      const modelName = model === undefined || model === null
        ? ''
        : displayName(model.name, model.id);
      const customName = provider === undefined || provider === null
        || model === undefined || model === null
        ? ''
        : aliases[aliasKey(provider.id, model.id)] || '';
      const shownName = customName !== '' ? customName : modelName;
      const showProviderTitle = current.providerModel || customName !== '';

      /* The host keeps its own title on the trigger button ("model · effort"),
         so a title on this inner label only covers the few pixels of the text.
         Decorate the button itself instead, and restore it on cleanup. Aliases
         keep the host's full model name in that title. */
      React.useEffect(() => {
        if (!showProviderTitle || placement !== 'trigger') return undefined;
        if (providerName === '' || modelName === '') return undefined;
        const span = labelRef.current;
        if (span === null) return undefined;
        const trigger = span.closest('button[class*="trigger"]');
        if (trigger === null) return undefined;
        const prefix = `${providerName} / `;
        const decorate = () => {
          const title = trigger.getAttribute('title');
          if (title === null || title === '' || title.startsWith(prefix)) return;
          trigger.setAttribute('title', `${prefix}${title}`);
        };
        decorate();
        const observer = new MutationObserver(decorate);
        observer.observe(trigger, { attributes: true, attributeFilter: ['title'] });
        return () => {
          observer.disconnect();
          const title = trigger.getAttribute('title');
          if (title !== null && title.startsWith(prefix)) {
            trigger.setAttribute('title', title.slice(prefix.length));
          }
        };
      }, [showProviderTitle, placement, providerName, modelName]);

      if (provider === undefined || provider === null) return '';
      if (model === undefined || model === null) return '';
      const fullTitle = `${providerName} / ${modelName}`;

      if (placement !== 'trigger') {
        if (shownName === '') return '';
        if (customName !== '') return h('span', { title: fullTitle }, shownName);
        return modelName;
      }

      if (!showProviderTitle) return modelName;
      if (providerName === '') return shownName;
      if (shownName === '') return h('span', { className: 'dui-provider-bright' }, providerName);
      return h('span', { ref: labelRef }, shownName);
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
      /* The visible phase is a language-neutral price tier (one sign for the
         valley rate, two for the peak rate); the words stay in the tooltip and
         the accessible name so the tier still has a meaning for a reader who
         cannot see the glyphs. */
      const phaseName = t(peak ? 'balance.peak' : 'balance.valley');
      const priceMark = peak ? '¥¥' : '¥';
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
          ? t('balance.aria', { amount: amountText, phase: phaseName })
          : reading.state === 'loading'
            ? t('balance.aria', { amount: t('balance.loading'), phase: phaseName })
            : t('balance.error.aria', { phase: phaseName }),
        onClick: refresh,
      }, [
        h('span', { key: 'dot', className: 'dui-balance-dot', 'aria-hidden': 'true' }),
        h('span', { key: 'amount', className: 'dui-balance-amount' }, amountText),
        h('span', { key: 'sep', className: 'dui-balance-sep', 'aria-hidden': 'true' }, '·'),
        h('span', { key: 'phase', className: 'dui-balance-phase', 'aria-hidden': 'true' }, priceMark),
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

    /**
     * One switch row: the title and its switch share the first line, the
     * description sits below in the secondary colour. The whole row is the hit
     * target; the track is only its visual state.
     *
     * @param {object} props - row props.
     * @param {string} props.id - description element id for aria-describedby.
     * @param {string} props.title - visible label.
     * @param {string} props.description - visible explanation.
     * @param {boolean} props.checked - current value.
     * @param {(value: boolean) => void} props.onChange - setter.
     * @returns {object} the row button.
     */
    function OptionSwitch({ id, title, description, checked, onChange }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': title,
        'aria-describedby': id,
        className: 'dui-opt',
        onClick: () => onChange(!checked),
      }, [
        h('span', { className: 'dui-opt-head', key: 'head' }, [
          h('span', { className: 'dui-opt-title', key: 'title' }, title),
          h('span', { className: 'dui-track', key: 'track', 'aria-hidden': 'true' },
            h('span', { className: 'dui-thumb' })),
        ]),
        h('span', { className: 'dui-opt-desc', id, key: 'desc' }, description),
      ]);
    }

    /** Preview line under the sound switches; the click also unlocks audio. */
    function SoundTestRow({ t }) {
      return h('div', { className: 'dui-sound-test' }, [
        h('span', { key: 'hint' }, t('settings.soundHint')),
        h('div', { className: 'dui-sound-actions', key: 'actions' }, [
          h('button', {
            type: 'button',
            className: 'dui-alias-btn',
            key: 'done',
            onClick: () => playChime('done'),
          }, t('settings.soundTestDone')),
          h('button', {
            type: 'button',
            className: 'dui-alias-btn',
            key: 'attention',
            onClick: () => playChime('attention'),
          }, t('settings.soundTestAttention')),
        ]),
      ]);
    }

    /* The dictionary keys behind each option, in the order the groups show. */
    const PREFERENCES = {
      bold: { title: 'settings.bold.title', description: 'settings.bold.description' },
      tint: { title: 'settings.tint.title', description: 'settings.tint.description' },
      listFrame: { title: 'settings.frame.title', description: 'settings.frame.description' },
      compactRows: { title: 'settings.compactRows.title', description: 'settings.compactRows.description' },
      slimSidebar: { title: 'settings.slimSidebar.title', description: 'settings.slimSidebar.description' },
      workspacePin: { title: 'settings.workspacePin.title', description: 'settings.workspacePin.description' },
      menuNameWide: { title: 'settings.menuName.title', description: 'settings.menuName.description' },
      providerModel: { title: 'settings.providerModel.title', description: 'settings.providerModel.description' },
      preciseCacheHit: { title: 'settings.preciseCacheHit.title', description: 'settings.preciseCacheHit.description' },
      contextTint: { title: 'settings.contextTint.title', description: 'settings.contextTint.description' },
      balancePill: { title: 'settings.balancePill.title', description: 'settings.balancePill.description' },
      doneSound: { title: 'settings.doneSound.title', description: 'settings.doneSound.description' },
      attentionSound: { title: 'settings.attentionSound.title', description: 'settings.attentionSound.description' },
    };

    /* Four groups, each a card. Every option stays visible: the page got long
       because the README used to render above it, not because a group hides
       something. */
    const GROUPS = [
      { id: 'sidebar', title: 'settings.group.sidebar', items: ['bold', 'tint', 'listFrame', 'compactRows', 'slimSidebar', 'workspacePin'] },
      { id: 'composer', title: 'settings.group.composer', items: ['menuNameWide', 'providerModel'] },
      { id: 'data', title: 'settings.group.data', items: ['preciseCacheHit', 'contextTint', 'balancePill'] },
      { id: 'sound', title: 'settings.group.sound', items: ['doneSound', 'attentionSound'] },
    ];

    /**
     * One group card: a header with the live enabled count, then the rows in a
     * single column.
     *
     * @param {object} props - group props.
     * @param {{ id: string, title: string, items: string[] }} props.group - the group.
     * @param {(key: string, params?: object) => string} props.t - translator.
     * @param {object} props.current - current option values.
     * @returns {object} the card.
     */
    function PreferenceGroup({ group, t, current, footer }) {
      const titleId = `dui-group-${group.id}`;
      const enabled = group.items.filter((key) => current[key]).length;
      return h('section', { className: 'dui-card', 'aria-labelledby': titleId }, [
        h('header', { className: 'dui-card-head', key: 'head' }, [
          h('h4', { className: 'dui-card-title', id: titleId, key: 'title' }, t(group.title)),
          h('span', { className: 'dui-card-count', key: 'count' },
            t('settings.group.count', { on: enabled, total: group.items.length })),
        ]),
        h('div', { className: 'dui-list', key: 'list' }, group.items.map((key) => {
          const pref = PREFERENCES[key];
          return h(OptionSwitch, {
            key,
            id: `dui-desc-${key}`,
            title: t(pref.title),
            description: t(pref.description),
            checked: current[key],
            onChange: (value) => setOption(key, value),
          });
        })),
        footer || null,
      ]);
    }

    /**
     * Model alias card: pick a model from the host catalog and give it a short
     * display name. Aliases are browser-local overrides; the full provider and
     * model names stay in the tooltip.
     */
    function ModelAliasCard({ t, loadCatalog }) {
      const aliases = useAliases();
      const [catalog, setCatalog] = React.useState({ status: 'loading', groups: [], error: '' });
      const [selected, setSelected] = React.useState('');
      const [name, setName] = React.useState('');
      const loadRef = React.useRef(loadCatalog);
      loadRef.current = loadCatalog;

      const load = React.useCallback(() => {
        let alive = true;
        setCatalog((previous) => ({ ...previous, status: 'loading', error: '' }));
        Promise.resolve()
          .then(() => loadRef.current())
          .then((response) => {
            if (!alive) return;
            if (response && response.ok && response.value) {
              setCatalog({ status: 'ready', groups: response.value.groups || [], error: '' });
            } else {
              setCatalog({ status: 'error', groups: [], error: response && response.error && response.error.message ? response.error.message : '' });
            }
          })
          .catch((error) => {
            if (!alive) return;
            setCatalog({ status: 'error', groups: [], error: error instanceof Error ? error.message : String(error) });
          });
        return () => { alive = false; };
      }, []);

      React.useEffect(() => load(), [load]);
      React.useEffect(() => {
        if (selected === '') return;
        setName(aliases[selected] || '');
      }, [selected, aliases]);

      const entries = [];
      for (const group of catalog.groups) {
        for (const model of group.models || []) {
          entries.push({
            key: aliasKey(group.id, model.id),
            providerName: group.name || group.id,
            modelName: model.name || model.id,
          });
        }
      }
      const selectedEntry = entries.find((entry) => entry.key === selected) || null;
      const selectedParsed = selected === '' ? null : parseAliasKey(selected);
      const selectedMissing = selected !== '' && selectedEntry === null;
      const aliasRows = Object.entries(aliases).map(([key, value]) => {
        const parsed = parseAliasKey(key);
        const entry = parsed === null
          ? null
          : entries.find((candidate) => candidate.key === key) || null;
        const full = entry !== null
          ? `${entry.providerName} / ${entry.modelName}`
          : parsed !== null ? `${parsed.providerId} / ${parsed.modelId}` : key;
        return { key, value, full, parsed };
      }).sort((a, b) => a.full.localeCompare(b.full));

      const onSave = () => {
        if (selectedParsed === null) return;
        setAlias(selectedParsed.providerId, selectedParsed.modelId, name);
      };
      const onRemove = (key) => {
        const parsed = parseAliasKey(key);
        if (parsed === null) return;
        setAlias(parsed.providerId, parsed.modelId, '');
      };
      const onClear = () => {
        setName('');
        if (selectedParsed !== null) setAlias(selectedParsed.providerId, selectedParsed.modelId, '');
      };

      return h('section', { className: 'dui-card', 'aria-labelledby': 'dui-alias-title' }, [
        h('header', { className: 'dui-card-head', key: 'head' }, [
          h('h4', { className: 'dui-card-title', id: 'dui-alias-title', key: 'title' }, t('aliases.title')),
          h('span', { className: 'dui-card-count', key: 'count' }, t('aliases.count', { n: aliasRows.length })),
        ]),
        h('div', { className: 'dui-alias-body', key: 'body' }, [
          h('p', { className: 'dui-alias-desc', key: 'desc' }, t('aliases.description')),
          catalog.status === 'loading'
            ? h('p', { className: 'dui-alias-status', key: 'loading' }, t('aliases.loading'))
            : null,
          catalog.status === 'error'
            ? h('div', { className: 'dui-alias-row', key: 'error' }, [
                h('p', { className: 'dui-alias-status', key: 'text' },
                  `${t('aliases.loadError')}${catalog.error === '' ? '' : `: ${catalog.error}`}`),
                h('button', { type: 'button', className: 'dui-alias-btn', key: 'retry', onClick: load }, t('aliases.retry')),
              ])
            : null,
          catalog.status === 'ready'
            ? h('div', { className: 'dui-alias-row', key: 'form' }, [
                h('select', {
                  className: 'dui-alias-select',
                  key: 'model',
                  'aria-label': t('aliases.model'),
                  value: selected,
                  onChange: (event) => setSelected(event.target.value),
                }, [
                  h('option', { value: '', key: 'placeholder' }, t('aliases.modelPlaceholder')),
                  catalog.groups.flatMap((group) => (group.models || []).map((model) => {
                    const key = aliasKey(group.id, model.id);
                    return h('option', {
                      value: key,
                      key,
                    }, `${group.name || group.id} / ${model.name || model.id}`);
                  })),
                  selectedMissing
                    ? h('option', { value: selected, key: 'selected-missing' },
                        selectedParsed === null ? selected : `${selectedParsed.providerId} / ${selectedParsed.modelId}`)
                    : null,
                ]),
                h('input', {
                  className: 'dui-alias-input',
                  key: 'name',
                  type: 'text',
                  maxLength: 60,
                  'aria-label': t('aliases.name'),
                  placeholder: t('aliases.namePlaceholder'),
                  value: name,
                  disabled: selectedParsed === null,
                  onChange: (event) => setName(event.target.value),
                }),
                h('button', {
                  type: 'button',
                  className: 'dui-alias-btn',
                  key: 'save',
                  disabled: selectedParsed === null,
                  onClick: onSave,
                }, t('aliases.save')),
                h('button', {
                  type: 'button',
                  className: 'dui-alias-btn',
                  key: 'clear',
                  disabled: selectedParsed === null,
                  onClick: onClear,
                }, t('aliases.clear')),
              ])
            : null,
          aliasRows.length === 0
            ? h('p', { className: 'dui-alias-status', key: 'empty' }, t('aliases.empty'))
            : h('ul', { className: 'dui-alias-list', key: 'list' }, aliasRows.map((row) => h('li', {
              className: 'dui-alias-item',
              key: row.key,
            }, [
              h('span', { className: 'dui-alias-item-text', key: 'text' }, [
                h('span', { className: 'dui-alias-item-name', key: 'alias' }, row.value),
                h('span', { className: 'dui-alias-item-full', key: 'full' }, `— ${row.full}`),
              ]),
              h('button', {
                type: 'button',
                className: 'dui-alias-btn',
                key: 'remove',
                'aria-label': `${t('aliases.remove')} ${row.value}`,
                onClick: () => onRemove(row.key),
              }, t('aliases.remove')),
            ]))),
        ]),
      ]);
    }

    /** This bundle's own configuration page (Plugins -> this bundle). */
    function OptionsPage(props) {
      const t = props.translate ?? props.t ?? ((key) => key);
      const current = useOptions();
      return h('div', { className: 'dui-groups' }, [
        ...GROUPS.map((group) => h(PreferenceGroup, {
          key: group.id,
          group,
          t,
          current,
          footer: group.id === 'sound' ? h(SoundTestRow, { key: 'sound-test', t }) : null,
        })),
        h(ModelAliasCard, { key: 'aliases', t, loadCatalog: props.loadCatalog }),
      ]);
    }

    return {
      inject: [
        'slots', 'locale', 'remote', 'remote:models', 'remote:session',
        'uiSession', 'uiSession:sessionStatus',
      ],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-tweaks: dictionaries');
        const translate = ctx.locale.bind(NS);
        const readTurnEnd = (sessionId) => readLatestTurnEndKind(ctx.remote, sessionId);
        const markSessionStatus = (sessionId, unread) => {
          try {
            const service = ctx.uiSession === undefined ? undefined : ctx.uiSession.sessionStatus;
            if (service === undefined || typeof service.mark !== 'function') return;
            const pending = service.mark(sessionId, unread);
            if (pending !== undefined && pending !== null && typeof pending.catch === 'function') {
              pending.catch(() => {});
            }
          } catch {
            /* Reading state can be between connections; a later mark or native action wins. */
          }
        };
        const markRead = (sessionId) => { markSessionStatus(sessionId, false); };
        const markUnread = (sessionId) => { markSessionStatus(sessionId, true); };

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'ui-tweaks',
          order: 900,
          label: 'UI Tweaks',
        }, function UiTweaksOverlay(props) {
          return UiTweaksStyles({ ...props, readTurnEnd, markRead, markUnread });
        }));

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: PACKAGE,
          locale: NS,
          inject: () => ({
            translate,
            loadCatalog: () => ctx.remote.models.catalog(),
          }),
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

        /* Workspace pin: two menu glyphs using the host's pin artwork, plus
           one workspace-menu item. `contextMenus` is injected optionally so
           the display tweaks still load on a client without the menu service.
           The item sits above the host's Rename (order 100). */
        ctx.slots.inject('contextMenu.icon', function* () {
          yield ctx.slots.register({ name: 'contextMenu.icon', key: 'ui-tweaks.pin' }, function PinMenuIcon() {
            return h(PinIcon, { filled: false });
          });
          yield ctx.slots.register({ name: 'contextMenu.icon', key: 'ui-tweaks.unpin' }, function UnpinMenuIcon() {
            return h(PinIcon, { filled: true });
          });
        });

        ctx.inject(['contextMenus'], (menuCtx) => {
          menuCtx.effect(() => menuCtx.contextMenus.register({
            id: 'ui-tweaks.workspace-pin',
            target: 'workspace',
            order: 50,
            resolve: ({ workspaceId }) => {
              if (!getOptions().workspacePin) return [];
              const pinned = isWorkspacePinned(workspaceId);
              return [{
                id: 'pin',
                label: translate(pinned ? 'workspace.pin.unpin' : 'workspace.pin.title'),
                icon: { key: pinned ? 'ui-tweaks.unpin' : 'ui-tweaks.pin' },
                run: () => setWorkspacePinned(workspaceId, !pinned),
              }];
            },
          }), 'ui-tweaks: workspace pin menu');
        });

      },
    };
  },
});
