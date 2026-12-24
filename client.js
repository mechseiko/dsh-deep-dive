window.__ModuleLoader__.load({
  id: '@mechseiko/dsh-deep-dive',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;

    const NS = 'deepDive';
    const VOICE_BUNDLE = '@deepseek-ai/dsh-experimental-voice-input-bundle';
    const SELF_BUNDLE = '@mechseiko/dsh-deep-dive';
    const MAX_UTTERANCE_SECONDS = 30;
    const WHALE_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z';
    const EN = {
      'button.label': 'Deep Dive',
      'button.aria': 'Turn Deep Dive voice mode on or off',
      'button.title': 'Deep Dive — talk to operate the harness',
      'button.titleActive': 'Deep Dive is on. Say “stop listening” to end.',
      'rightbar.resize': 'Resize the right sidebar',
      'phase.idle': 'Idle',
      'phase.starting': 'Starting microphone…',
      'phase.listening': 'Listening',
      'phase.hearing': 'Hearing you…',
      'phase.transcribing': 'Transcribing…',
      'phase.working': 'Working…',
      'phase.unavailable': 'Voice input is not ready',
      'phase.paused': 'Paused',
      'phase.error': 'Microphone unavailable',
      'hud.transcript': 'You said',
      'hud.end': 'End',
      'hud.retry': 'Retry',
      'hud.voiceSettings': 'Voice settings',
      'hud.providerCloud': '{name} · cloud',
      'hud.providerLocal': '{name} · local',
      'hud.hint': 'Try “open plugins”, “close sidebar”, or “stop listening”.',
      'hud.hintUnavailable': 'Enable Voice input, then Deep Dive will start listening.',
      'hud.hintPaused': 'Listening resumes when this page is visible again.',
      'notice.permission': 'Microphone access was denied. Allow it, then retry.',
      'notice.device': 'No microphone was found.',
      'notice.interrupted': 'The microphone was disconnected.',
      'notice.captureUnsupported': 'This browser cannot capture microphone audio.',
      'notice.startFailed': 'Could not start the microphone: {message}',
      'notice.empty': 'I didn’t catch that. Try again.',
      'notice.tooLarge': 'That recording was too long.',
      'notice.transcribeFailed': 'Could not transcribe that: {message}',
      'notice.signIn': 'Sign in to DeepSeek to use cloud recognition.',
      'notice.quota': 'Cloud recognition has no remaining balance.',
      'notice.tryAgain': 'Recognition failed. Try again.',
      'notice.voiceLost': 'Voice input was turned off. Re-enable it, then Deep Dive will listen again.',
      'result.openedPlugins': 'Opened Plugins.',
      'result.updates': 'Opened Plugins to check for updates.',
      'result.openedPlugin': 'Opened “{name}”.',
      'result.pluginNotFound': 'Could not find that plugin. Showing Plugins.',
      'result.pluginsUnavailable': 'Plugins is not available right now.',
      'result.openedSettings': 'Opened Settings.',
      'result.settingsNotFound': 'Could not find the Settings control. Open it from the account menu.',
      'result.openedVoice': 'Opened Voice input settings.',
      'result.voiceBundleUnavailable': 'Could not reach the Voice input plugin details.',
      'result.openedWorkspace': 'Opened workspace “{name}”.',
      'result.workspaceNotFound': 'Could not find a workspace named “{name}”.',
      'result.workspaceAmbiguous': 'More than one workspace matches “{name}”.',
      'result.workspacesUnavailable': 'Workspaces are not available right now.',
      'result.newSession': 'Started a new session.',
      'result.layoutUnavailable': 'The harness navigation is not available right now.',
      'result.openedChat': 'Back to the conversation.',
      'result.toggledSidebar': 'Toggled the sidebar.',
      'result.openedSidebar': 'Opened the sidebar.',
      'result.closedSidebar': 'Closed the sidebar.',
      'result.sidebarAlreadyOpen': 'The sidebar is already open.',
      'result.sidebarAlreadyClosed': 'The sidebar is already closed.',
      'result.scrolledUp': 'Scrolled up.',
      'result.scrolledDown': 'Scrolled down.',
      'result.scrolledTop': 'Scrolled to the top.',
      'result.scrolledBottom': 'Scrolled to the bottom.',
      'result.noConversationScroll': 'There is no conversation to scroll.',
      'result.agentSent': 'Sent to the agent in this conversation.',
      'result.noSession': 'Open a conversation first, then try again.',
      'result.agentUnavailable': 'The current conversation is not available.',
      'result.sendFailed': 'The agent did not accept that: {message}',
      'result.commandFailed': 'Deep Dive could not do that: {message}',
    };
    const ZH = {
      'button.label': 'Deep Dive',
      'button.aria': '开启或关闭 Deep Dive 语音模式',
      'button.title': 'Deep Dive——用语音操作 Harness',
      'button.titleActive': 'Deep Dive 已开启。说“停止聆听”即可结束。',
      'rightbar.resize': '调整右侧栏宽度',
      'phase.idle': '空闲',
      'phase.starting': '正在启动麦克风…',
      'phase.listening': '正在聆听',
      'phase.hearing': '正在听你说…',
      'phase.transcribing': '正在转写…',
      'phase.working': '正在执行…',
      'phase.unavailable': '语音输入尚未就绪',
      'phase.paused': '已暂停',
      'phase.error': '麦克风不可用',
      'hud.transcript': '你说',
      'hud.end': '结束',
      'hud.retry': '重试',
      'hud.voiceSettings': '语音设置',
      'hud.providerCloud': '{name} · 云端',
      'hud.providerLocal': '{name} · 本地',
      'hud.hint': '试试“打开插件”、“关闭侧边栏”或“停止聆听”。',
      'hud.hintUnavailable': '启用语音输入后，Deep Dive 会自动开始聆听。',
      'hud.hintPaused': '页面重新可见后会继续聆听。',
      'notice.permission': '麦克风权限被拒绝。请允许访问后重试。',
      'notice.device': '没有找到麦克风。',
      'notice.interrupted': '麦克风已断开。',
      'notice.captureUnsupported': '此浏览器无法采集麦克风音频。',
      'notice.startFailed': '无法启动麦克风：{message}',
      'notice.empty': '没有听清，请再说一次。',
      'notice.tooLarge': '这段录音太长了。',
      'notice.transcribeFailed': '无法转写：{message}',
      'notice.signIn': '登录 DeepSeek 后才能使用云端识别。',
      'notice.quota': '云端识别余额不足。',
      'notice.tryAgain': '识别失败，请重试。',
      'notice.voiceLost': '语音输入已关闭。重新启用后 Deep Dive 会继续聆听。',
      'result.openedPlugins': '已打开插件列表。',
      'result.updates': '已打开插件列表以检查更新。',
      'result.openedPlugin': '已打开“{name}”。',
      'result.pluginNotFound': '没有找到这个插件，已显示插件列表。',
      'result.pluginsUnavailable': '插件页面当前不可用。',
      'result.openedSettings': '已打开设置。',
      'result.settingsNotFound': '没有找到设置入口。请从账号菜单打开。',
      'result.openedVoice': '已打开语音输入设置。',
      'result.voiceBundleUnavailable': '无法打开语音输入插件详情。',
      'result.openedWorkspace': '已打开工作区“{name}”。',
      'result.workspaceNotFound': '没有找到名为“{name}”的工作区。',
      'result.workspaceAmbiguous': '有多个工作区匹配“{name}”。',
      'result.workspacesUnavailable': '工作区当前不可用。',
      'result.newSession': '已新建会话。',
      'result.layoutUnavailable': 'Harness 导航当前不可用。',
      'result.openedChat': '已回到对话。',
      'result.toggledSidebar': '已切换侧边栏。',
      'result.openedSidebar': '已打开侧边栏。',
      'result.closedSidebar': '已关闭侧边栏。',
      'result.sidebarAlreadyOpen': '侧边栏本来就是打开的。',
      'result.sidebarAlreadyClosed': '侧边栏本来就是关闭的。',
      'result.scrolledUp': '已向上滚动。',
      'result.scrolledDown': '已向下滚动。',
      'result.scrolledTop': '已滚动到顶部。',
      'result.scrolledBottom': '已滚动到底部。',
      'result.noConversationScroll': '当前没有可滚动的对话。',
      'result.agentSent': '已发送给当前对话中的智能体。',
      'result.noSession': '请先打开一个对话，再试一次。',
      'result.agentUnavailable': '当前对话不可用。',
      'result.sendFailed': '智能体没有接受这条消息：{message}',
      'result.commandFailed': 'Deep Dive 无法执行：{message}',
    };

    const CSS = `
      html[data-dsh-deep-dive='on'], html[data-dsh-deep-dive='on'] * { cursor: none !important; }
      .dd-layer { position: fixed; inset: 0; z-index: 9500; pointer-events: none; font-family: inherit; color: var(--dsw-alias-label-primary); }
      .dd-layer button { font: inherit; }
      .dd-cursor { position: absolute; left: 0; top: 0; width: 32px; height: 24px; z-index: 2; pointer-events: none; will-change: transform; }
      .dd-cursor svg { display: block; width: 32px; height: 24px; overflow: visible; filter: drop-shadow(0 3px 5px color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent)); }
      .dd-ripple-layer { position: absolute; inset: 0; z-index: 1; overflow: hidden; pointer-events: none; }
      .dd-ripple { position: absolute; width: 36px; height: 36px; border: 2px solid var(--dsw-alias-brand-primary); border-radius: 50%; opacity: 0.9; transform: translate(-50%, -50%); animation: dd-ripple 760ms ease-out forwards; pointer-events: none; }
      @keyframes dd-ripple { 0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0.9; } 100% { transform: translate(-50%, -50%) scale(2.3); opacity: 0; } }
      .dd-hud { position: absolute; top: calc(var(--dsh-frame-top-clearance, 0px) + 14px); left: 50%; width: min(620px, calc(100vw - 28px)); padding: 12px 14px; box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l2); border-radius: 18px; background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, transparent); box-shadow: 0 18px 56px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); transform: translateX(-50%); pointer-events: auto; backdrop-filter: blur(18px) saturate(1.15); -webkit-backdrop-filter: blur(18px) saturate(1.15); }
      .dd-hud:focus { outline: none; }
      .dd-hud:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dd-head { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .dd-brand { display: inline-flex; align-items: center; gap: 7px; flex: none; color: var(--dsw-alias-label-primary); font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
      .dd-brand svg { animation: dd-breathe 2.6s ease-in-out infinite; }
      .dd-status { display: inline-flex; align-items: center; gap: 8px; min-width: 0; margin-left: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .dd-status-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dd-bars { display: inline-flex; align-items: center; gap: 2px; height: 18px; flex: none; }
      .dd-bar { display: block; width: 2.5px; min-height: 3px; border-radius: 2px; background: var(--dsw-alias-brand-primary); opacity: 0.85; transition: height 80ms linear, opacity 160ms ease; }
      .dd-hud[data-phase='hearing'] .dd-bar { opacity: 1; }
      .dd-hud[data-phase='listening'] .dd-bar { opacity: 0.62; }
      .dd-provider { margin-left: auto; max-width: 170px; flex: 0 1 auto; overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; text-overflow: ellipsis; }
      .dd-end { flex: none; height: 26px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1; }
      .dd-end:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); }
      .dd-end:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dd-body { display: grid; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1); }
      .dd-section { display: grid; gap: 2px; min-width: 0; }
      .dd-caption { color: var(--dsw-alias-label-secondary); font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; }
      .dd-transcript { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 1.45; overflow-wrap: anywhere; }
      .dd-message { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.45; overflow-wrap: anywhere; }
      .dd-message[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
      .dd-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2px; }
      .dd-action { height: 26px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1; }
      .dd-action:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); }
      .dd-action:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dd-toggle { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 9px; flex: none; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1; white-space: nowrap; transition: background 150ms ease, color 150ms ease, border-color 150ms ease; }
      .dd-toggle:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-primary); }
      .dd-toggle:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dd-toggle-on { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); color: var(--dsw-alias-label-primary); }
      .dd-toggle-on:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); color: var(--dsw-alias-label-primary); }
      .dd-toggle svg { flex: none; }
      .dd-toggle-label { display: inline; }
      .dd-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
      .dd-footer { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 32px; height: 32px; margin: 0 2px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); }
      .dd-footer:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-primary); }
      .dd-footer:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dd-footer[aria-pressed='true'] { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); color: var(--dsw-alias-label-primary); }
      @keyframes dd-breathe { 0%, 100% { opacity: 0.72; transform: translateY(0); } 50% { opacity: 1; transform: translateY(1px); } }
      @media (max-width: 767.98px) {
        html [data-sidebar-right-panel='fullscreen'] { --dsh-sidebar-right-panel-width: var(--dd-rightbar-fullscreen-width, calc(100vw + 1px)) !important; }
      }
      .dd-rightbar-grip { position: fixed; z-index: 4; width: 14px; height: 64px; margin: 0; padding: 0; border: 1px solid var(--dsw-alias-border-l2); border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 92%, transparent); color: var(--dsw-alias-label-secondary); box-shadow: 0 4px 18px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent); pointer-events: auto; touch-action: none; transform: translateY(-50%); cursor: col-resize; display: flex; align-items: center; justify-content: center; opacity: 0.78; transition: opacity 120ms ease, background 120ms ease, color 120ms ease; }
      .dd-rightbar-grip::before { content: ''; width: 3px; height: 26px; border-radius: 2px; background: repeating-linear-gradient(to bottom, currentColor 0 4px, transparent 4px 8px); opacity: 0.75; }
      .dd-rightbar-grip:hover, .dd-rightbar-grip:focus-visible { opacity: 1; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 96%, transparent); }
      .dd-rightbar-grip:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      @media (max-width: 760px) {
        .dd-toggle { padding: 0 7px; }
        .dd-provider { display: none; }
        .dd-hud { top: calc(var(--dsh-frame-top-clearance, 0px) + 8px); padding: 10px 12px; border-radius: 14px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .dd-brand svg, .dd-ripple { animation: none; }
        .dd-bar, .dd-toggle { transition: none; }
      }
    `;

    const KNOWN_BUNDLES = {
      'deep dive': SELF_BUNDLE,
      'deepdive': SELF_BUNDLE,
      'voice': VOICE_BUNDLE,
      'voice input': VOICE_BUNDLE,
      'voice recognition': VOICE_BUNDLE,
      'microphone': VOICE_BUNDLE,
      'read aloud': '@deepseek-ai/dsh-read-aloud-bundle',
      'terminal': '@deepseek-ai/dsh-experimental-terminal-bundle',
      'persistent terminals': '@deepseek-ai/dsh-experimental-terminal-bundle',
      'session search': '@deepseek-ai/dsh-experimental-session-search',
      'timeline': '@deepseek-ai/dsh-timeline',
      'liveshare': '@deepseek-ai/dsh-experimental-liveshare',
      'live share': '@deepseek-ai/dsh-experimental-liveshare',
      'connectors': '@deepseek-ai/dsh-client-ui-connectors',
      'custom plugin indexes': '@deepseek-ai/dsh-experimental-plugin-market-bundle',
      'plugin market': '@deepseek-ai/dsh-experimental-plugin-market-bundle',
      'change requests': '@deepseek-ai/dsh-experimental-forge-bundle',
      'worktrees': '@deepseek-ai/dsh-experimental-forge-bundle',
      'forge': '@deepseek-ai/dsh-experimental-forge-bundle',
      'auto review': '@deepseek-ai/dsh-experimental-auto-review',
      'ralph': '@deepseek-ai/dsh-experimental-ralph-bundle',
      'ralph loops': '@deepseek-ai/dsh-experimental-ralph-bundle',
      'developer tools': '@deepseek-ai/dsh-experimental-inspector-profile',
      'inspector': '@deepseek-ai/dsh-experimental-inspector-profile',
      'office preview': '@deepseek-ai/dsh-office-frame-forwarding-bundle',
      'claude code subagent': '@deepseek-ai/dsh-subagent-claude-code',
      'codex subagent': '@deepseek-ai/dsh-subagent-codex',
      'session auto resume': '@deepseek-ai/dsh-session-auto-resume',
      'conversation-following titles': '@deepseek-ai/dsh-experimental-session-titles-bundle',
      'auto authorization review': '@deepseek-ai/dsh-experimental-auto-review',
    };

    function createStore(initial) {
      let snapshot = initial;
      const listeners = new Set();
      return {
        getSnapshot: () => snapshot,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        set(patch) {
          let changed = false;
          for (const key of Object.keys(patch)) {
            if (!Object.is(snapshot[key], patch[key])) { changed = true; break; }
          }
          if (!changed) return;
          snapshot = { ...snapshot, ...patch };
          for (const listener of [...listeners]) {
            try { listener(); } catch (error) { console.error('[deep-dive] store listener failed', error); }
          }
        },
      };
    }

    function useStore(store) {
      return React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
    }

    function delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function waitFor(predicate, timeoutMs = 2000, intervalMs = 60) {
      const deadline = Date.now() + timeoutMs;
      while (Date.now() < deadline) {
        let value;
        try { value = predicate(); } catch (_error) { value = undefined; }
        if (value) return value;
        await delay(intervalMs);
      }
      try { return predicate(); } catch (_error) { return undefined; }
    }

    function errorMessage(error) {
      return error && typeof error.message === 'string' ? error.message : String(error);
    }

    const GERUND_VERBS = {
      bringing: 'bring', closing: 'close', collapsing: 'collapse', creating: 'create', dismissing: 'dismiss',
      displaying: 'display', ending: 'end', expanding: 'expand', exiting: 'exit', going: 'go', hiding: 'hide',
      launching: 'launch', minimizing: 'minimize', opening: 'open', retracting: 'retract', revealing: 'reveal',
      scrolling: 'scroll', showing: 'show', shutting: 'shut', starting: 'start', stopping: 'stop',
      switching: 'switch', taking: 'take', toggling: 'toggle', turning: 'turn',
    };

    function normalizeTranscript(raw) {
      let text = String(raw ?? '').trim().toLowerCase();
      text = text.replace(/^[\s“”"'`]+|[\s“”"'`]+$/g, '');
      text = text.replace(/^(?:(?:hey|hi|ok|okay)\s+)?deep\s+dive[,\s]+/i, '');
      // Strip common lead-ins repeatedly so "could you please..." and
      // "I want you to..." reach the same compact command as the bare phrase.
      for (let pass = 0; pass < 4; pass += 1) {
        const before = text;
        text = text.replace(/^(?:please|pls|kindly|maybe|just|well|alright|okay|ok|so)[,\s]+/i, '');
        text = text.replace(/^(?:would|do)\s+you\s+mind\s+/i, '');
        text = text.replace(/^(?:can|could|would|will|may)\s+(?:you|i)\s+(?:please\s+)?/i, '');
        text = text.replace(/^i\s+(?:want|need)\s+(?:you\s+)?to\s+/i, '');
        text = text.replace(/^i(?:'d|\s+would)\s+like\s+(?:you\s+)?to\s+/i, '');
        text = text.replace(/^(?:help\s+me\s+(?:to\s+)?|go\s+ahead\s+and\s+)/i, '');
        if (text === before) break;
      }
      const gerund = text.match(/^([a-z]+ing)\b\s*/);
      if (gerund && GERUND_VERBS[gerund[1]]) {
        text = `${GERUND_VERBS[gerund[1]]} ${text.slice(gerund[0].length)}`;
      }
      text = text.replace(/^take\s+me\s+back\s+to\s+/i, 'back to ');
      text = text.replace(/^(?:take\s+me\s+to|bring\s+up|pull\s+up)\s+/i, 'open ');
      text = text.replace(/^(show|bring|give)\s+me\s+/i, '$1 ');
      text = text.replace(/\bside[\s_-]?bar\b/g, 'sidebar');
      text = text.replace(/[.!?,;:]+$/g, '');
      for (let pass = 0; pass < 3; pass += 1) {
        const before = text;
        text = text.replace(/[,\s]+(?:please|for\s+me|now)$/i, '');
        text = text.replace(/[.!?,;:]+$/g, '');
        if (text === before) break;
      }
      return text.replace(/\s+/g, ' ').trim();
    }

    function normalizeName(raw) {
      return String(raw ?? '').toLowerCase().normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[“”"'`]/g, '')
        .replace(/\b(?:the|a|an)\b/g, ' ')
        .replace(/[^a-z0-9\u00c0-\uffff]+/g, ' ')
        .replace(/\s+/g, ' ').trim();
    }

    function parseCommand(normalized) {
      const text = normalized;
      if (text === '') return { kind: 'agent' };
      if (/^(?:stop|stop listening|stop deep dive|turn off deep dive|end deep dive|exit deep dive|deep dive off)$/.test(text)
        || /^(?:停止聆听|停止收听|关闭深度探索|退出深度探索|结束深度探索|停止深度探索|停止)$/.test(text)) {
        return { kind: 'stop' };
      }
      if (/^(?:(?:open|go to|show|view)\s+)?(?:the\s+)?(?:my\s+)?(?:plugins?|plugin manager|plugin list)(?:\s+(?:page|list|manager|tab))?$/.test(text)
        || /^(?:打开|前往|显示)?(?:一下)?插件(?:列表|页面|管理)?$/.test(text)) {
        return { kind: 'local', name: 'plugins' };
      }
      if (/^(?:updates?|update plugins|plugin updates?|(?:open|go to|show|view|check(?:\s+for)?)\s+(?:the\s+)?(?:plugin\s+)?updates?)(?:\s+page)?$/.test(text)
        || /^(?:检查|打开|前往)?(?:插件)?更新$/.test(text)) {
        return { kind: 'local', name: 'updates' };
      }
      if (/^(?:(?:open|go to|show|view)\s+)?(?:the\s+)?(?:voice(?:\s+input)?\s+settings|voice(?:\s+input)?\s+plugin|voice recognition settings)$/.test(text)
        || /^(?:打开|前往|显示)?语音(?:输入)?设置$/.test(text)) {
        return { kind: 'local', name: 'voice-settings' };
      }
      if (/^(?:(?:open|go to|show|view)\s+)?(?:the\s+)?(?:settings|preferences)(?:\s+(?:page|tab|window|dialog))?$/.test(text)
        || /^(?:打开|前往|显示)?(?:一下)?设置$/.test(text)) {
        return { kind: 'local', name: 'settings' };
      }

      let match = text.match(/^(?:open|go to|show|view|launch)\s+(?:the\s+)?plugin\s+(?:named\s+|called\s+)?(.+)$/);
      if (match === null) {
        match = text.match(/^(?:open|go to|show|view|launch)\s+(?:the\s+)?(.+?)\s+plugin$/);
      }
      if (match === null) match = text.match(/^plugin\s+(.+)$/);
      if (match === null) {
        match = text.match(/^(?:打开|前往|显示)(?:一下)?(.+?)插件$/);
        if (match !== null && /^(?:插件|plugin)$/.test(match[1].trim())) match = null;
      }
      if (match !== null) return { kind: 'local', name: 'plugin', arg: match[1].trim() };

      match = text.match(/^(?:open|go to|switch to|show)\s+(?:the\s+)?workspace\s+(?:named\s+|called\s+)?(.+)$/);
      if (match === null) match = text.match(/^(?:open|go to|switch to|show)\s+(?:the\s+)?(.+?)\s+workspace$/);
      if (match === null) match = text.match(/^workspace\s+(.+)$/);
      if (match === null) match = text.match(/^(?:打开|前往|切换到?)\s*工作区\s*(?:named\s+)?(.+)$/);
      if (match !== null) return { kind: 'local', name: 'workspace', arg: match[1].trim() };

      if (/^(?:new\s+(?:session|chat|conversation)|(?:start|open|create|begin)\s+(?:a\s+)?new\s+(?:session|chat|conversation)|(?:start|create|begin)\s+(?:a\s+)?new\s+(?:session|chat|conversation))$/.test(text)
        || /^(?:新建|开始|创建)(?:一个)?(?:新)?会话$/.test(text) || text === '新会话') {
        return { kind: 'local', name: 'new-session' };
      }
      if (/^(?:(?:open|go to|show|go back to|back to|return to)\s+)?(?:the\s+)?(?:chat|conversation)(?:\s+(?:page|view|tab))?$/.test(text)
        || /^(?:返回|回到|打开)(?:当前)?对话$/.test(text)) {
        return { kind: 'local', name: 'chat' };
      }
      const sidebarShape = '(?:the\\s+)?(?:(?:left|navigation|nav)\\s+)*(?:sidebar(?:\\s+panel)?|side\\s+panel|nav(?:igation)?\\s+panel|left\\s+panel)';
      const sidebarVerb = '(open|show|expand|reveal|display|unhide|bring\\s+(?:up|back)|turn\\s+on|close|hide|collapse|shut|retract|dismiss|minimize|turn\\s+off|toggle|switch)';
      match = text.match(new RegExp(`^${sidebarVerb}\\s+${sidebarShape}$`));
      if (match === null) match = text.match(/^(打开|开启|显示|展开|关闭|隐藏|收起|折叠|切换|切换一下)\s*(?:左侧|左边|导航)?的?\s*(?:侧边栏|侧栏|側邊欄|側欄|侧边面板)$/);
      if (match !== null) {
        const verb = match[1];
        let action = 'toggle';
        if (/^(?:open|show|expand|reveal|display|unhide|bring\s+(?:up|back)|turn\s+on)$/.test(verb)
          || /^(?:打开|开启|显示|展开)$/.test(verb)) {
          action = 'open';
        } else if (/^(?:close|hide|collapse|shut|retract|dismiss|minimize|turn\s+off)$/.test(verb)
          || /^(?:关闭|隐藏|收起|折叠)$/.test(verb)) {
          action = 'close';
        }
        return { kind: 'local', name: 'sidebar', action };
      }
      if (new RegExp(`^${sidebarShape}$`).test(text)
        || /^(?:左侧|左边|导航)?的?(?:侧边栏|侧栏|側邊欄|側欄|侧边面板)$/.test(text)) {
        return { kind: 'local', name: 'sidebar', action: 'toggle' };
      }
      if (/^(?:scroll\s+to\s+(?:the\s+)?top|go\s+to\s+(?:the\s+)?top|back\s+to\s+top)$/.test(text)
        || /^(?:滚动到|回到)顶部$/.test(text)) {
        return { kind: 'local', name: 'scroll-top' };
      }
      if (/^(?:scroll\s+to\s+(?:the\s+)?bottom|go\s+to\s+(?:the\s+)?bottom|scroll\s+all\s+the\s+way\s+down)$/.test(text)
        || /^(?:滚动到|回到)底部$/.test(text)) {
        return { kind: 'local', name: 'scroll-bottom' };
      }
      match = text.match(/^(?:scroll|page)\s+(up|down)(?:\s+(?:a\s+(?:bit|little)(?:\s+bit)?|slightly))?$/);
      if (match === null) match = text.match(/^(?:向?)(上|下)滚动(?:一点)?$/);
      if (match !== null) {
        const direction = match[1] === 'up' || match[1] === '上' ? 'up' : 'down';
        return { kind: 'local', name: 'scroll', arg: direction };
      }
      return { kind: 'agent' };
    }

    function encodeWave(samples) {
      const bytes = new Uint8Array(44 + samples.length * 2);
      const view = new DataView(bytes.buffer);
      const text = (at, value) => { for (let i = 0; i < value.length; i++) bytes[at + i] = value.charCodeAt(i); };
      text(0, 'RIFF'); view.setUint32(4, bytes.length - 8, true); text(8, 'WAVE'); text(12, 'fmt ');
      view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
      view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
      view.setUint16(32, 2, true); view.setUint16(34, 16, true); text(36, 'data');
      view.setUint32(40, samples.length * 2, true);
      for (let i = 0; i < samples.length; i++) {
        const sample = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(44 + i * 2, Math.round(sample * (sample < 0 ? 32768 : 32767)), true);
      }
      return bytes;
    }

    function audioBase64(bytes) {
      let text = '';
      for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
      return btoa(text);
    }

    function speechFailureText(error, t) {
      const code = error && error.code === 'speech/transcription-failed' ? error.details && error.details.code : undefined;
      if (code === 'sign-in-required') return t('notice.signIn');
      if (code === 'quota-exceeded') return t('notice.quota');
      if (code === 'rate-limited' || code === 'timeout' || code === 'service-error') return t('notice.tryAgain');
      if (code === 'service-unavailable') return t('notice.tryAgain');
      return t('notice.transcribeFailed', { message: errorMessage(error) });
    }

    class CaptureError extends Error {
      constructor(kind, message) {
        super(message || kind);
        this.name = 'CaptureError';
        this.kind = kind;
      }
    }

    class LiveCapture {
      constructor(onInterrupt) {
        this.onInterrupt = onInterrupt;
        this.stream = undefined;
        this.context = undefined;
        this.analyser = undefined;
        this.samples = new Float32Array(512);
        this.recorder = undefined;
        this.chunks = [];
        this.disposed = false;
      }

      async start() {
        if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
          throw new CaptureError('unsupported');
        }
        if (typeof MediaRecorder === 'undefined' || typeof AudioContext === 'undefined') {
          throw new CaptureError('unsupported');
        }
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
            video: false,
          });
        } catch (error) {
          const name = error && error.name;
          if (name === 'NotAllowedError' || name === 'SecurityError') throw new CaptureError('permission', errorMessage(error));
          if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') throw new CaptureError('device', errorMessage(error));
          throw new CaptureError('start', errorMessage(error));
        }
        if (this.disposed) { stream.getTracks().forEach((track) => track.stop()); throw new CaptureError('cancelled'); }
        this.stream = stream;
        if (stream.getAudioTracks().length === 0) { await this.dispose(); throw new CaptureError('device'); }
        try {
          this.context = new AudioContext();
          if (this.context.state === 'suspended') await this.context.resume().catch(() => {});
          this.analyser = this.context.createAnalyser();
          this.analyser.fftSize = 512;
          this.samples = new Float32Array(this.analyser.fftSize);
          this.context.createMediaStreamSource(stream).connect(this.analyser);
          for (const track of stream.getAudioTracks()) {
            track.addEventListener('ended', () => { this.onInterrupt?.('interrupted'); });
          }
        } catch (error) {
          await this.dispose();
          throw new CaptureError('unsupported', errorMessage(error));
        }
      }

      level() {
        if (!this.analyser) return 0;
        this.analyser.getFloatTimeDomainData(this.samples);
        let sum = 0;
        for (let i = 0; i < this.samples.length; i++) sum += this.samples[i] * this.samples[i];
        return Math.sqrt(sum / this.samples.length);
      }

      isRecording() {
        return this.recorder !== undefined && this.recorder.state === 'recording';
      }

      beginUtterance() {
        if (this.isRecording()) return true;
        this.chunks = [];
        try {
          this.recorder = new MediaRecorder(this.stream);
          this.recorder.ondataavailable = (event) => {
            if (event.data && event.data.size > 0) this.chunks.push(event.data);
          };
          this.recorder.onerror = () => { this.onInterrupt?.('interrupted'); };
          this.recorder.start();
          return true;
        } catch (error) {
          this.recorder = undefined;
          this.chunks = [];
          throw new CaptureError('unsupported', errorMessage(error));
        }
      }

      async endUtterance() {
        const recorder = this.recorder;
        this.recorder = undefined;
        if (!recorder || recorder.state !== 'recording') { this.chunks = []; return undefined; }
        await new Promise((resolve, reject) => {
          recorder.onstop = () => resolve();
          recorder.onerror = () => reject(new CaptureError('unsupported'));
          recorder.stop();
        });
        const type = recorder.mimeType || 'audio/webm';
        const blob = new Blob(this.chunks, { type });
        this.chunks = [];
        if (blob.size === 0) return undefined;
        const context = this.context;
        if (!context) throw new CaptureError('unsupported');
        const decoded = await context.decodeAudioData(await blob.arrayBuffer());
        const duration = Math.min(decoded.duration, MAX_UTTERANCE_SECONDS);
        const offline = new OfflineAudioContext(1, Math.max(1, Math.floor(duration * 16000)), 16000);
        const source = offline.createBufferSource();
        source.buffer = decoded;
        source.connect(offline.destination);
        source.start();
        const rendered = await offline.startRendering();
        return encodeWave(rendered.getChannelData(0));
      }

      async dispose() {
        this.disposed = true;
        const recorder = this.recorder;
        this.recorder = undefined;
        if (recorder) {
          recorder.ondataavailable = null;
          recorder.onerror = null;
          try { if (recorder.state !== 'inactive') recorder.stop(); } catch (_error) { /* recorder already stopped */ }
        }
        this.chunks = [];
        if (this.stream) {
          for (const track of this.stream.getTracks()) track.stop();
          this.stream = undefined;
        }
        const context = this.context;
        this.context = undefined;
        this.analyser = undefined;
        if (context && context.state !== 'closed') await context.close().catch(() => {});
      }
    }

    function WhaleMark({ size = 18, fill = 'currentColor' }) {
      return h('svg', {
        width: size, height: size * 17.04 / 23.16, viewBox: '0 0 23.16 17.04',
        fill: 'none', 'aria-hidden': true, focusable: 'false', style: { flex: 'none' },
      }, h('path', { d: WHALE_PATH, fill }));
    }

    function CursorArt() {
      return h('svg', {
        viewBox: '0 0 23.16 17.04', width: 32, height: 24,
        'aria-hidden': true, focusable: 'false',
      }, h('path', { d: WHALE_PATH, fill: '#4176e6' }));
    }

    function baseName(path) {
      const parts = String(path ?? '').split(/[\\/]/).filter(Boolean);
      return parts[parts.length - 1] ?? '';
    }

    function findPluginCard(name) {
      const query = normalizeName(name);
      if (!query) return undefined;
      for (const card of document.querySelectorAll('[data-plugin-package]')) {
        const pkg = normalizeName(card.getAttribute('data-plugin-package') || '');
        const text = normalizeName(card.textContent || '');
        if (pkg.includes(query) || text.includes(query)) return card;
      }
      return undefined;
    }

    function findConversationScroll() {
      return document.querySelector('[data-conversation-scroll]');
    }

    function currentWorkspaceItems() {
      return ctx.get('workspaces')?.list?.getSnapshot()?.items ?? [];
    }

    function createRuntime(ctx) {
      const t = ctx.locale.bind(NS);
      const store = createStore({
        active: false, phase: 'idle', level: 0, transcript: '',
        message: '', messageTone: '', providerName: '', cloud: false,
        voiceReady: false, connected: false, pulseSeq: 0,
      });
      let disposed = false;
      let active = false;
      let speechNs = null;
      let catalog = null;
      let capture = null;
      let captureSelection = null;
      let captureStarting = false;
      let captureGeneration = 0;
      let monitorTimer = null;
      let consecutive = 0;
      let silenceFrames = 0;
      let utteranceStart = 0;
      let noiseFloor = 0.004;
      let threshold = 0.018;
      let finalizing = false;
      let pausedByVisibility = false;
      let currentUtteranceAbort = null;
      let lastSessionId = null;
      const pointer = { x: typeof window === 'undefined' ? 0 : window.innerWidth / 2, y: typeof window === 'undefined' ? 0 : window.innerHeight / 2 };
      const pointerSubscribers = new Set();
      let pointerMotion = null;

      const pointerListeners = {
        move: (event) => {
          if (pointerMotion) return;
          pointer.x = event.clientX;
          pointer.y = event.clientY;
          for (const listener of [...pointerSubscribers]) listener(pointer);
        },
        down: (event) => {
          if (pointerMotion) return;
          pointer.x = event.clientX;
          pointer.y = event.clientY;
          for (const listener of [...pointerSubscribers]) listener(pointer);
        },
      };
      window.addEventListener('pointermove', pointerListeners.move, { passive: true });
      window.addEventListener('pointerdown', pointerListeners.down, { passive: true, capture: true });

      function setPhase(phase, extra = {}) {
        store.set({ phase, ...extra });
      }

      function selectedProvider() {
        if (!catalog) return undefined;
        return catalog.providers.find((provider) => provider.id === catalog.selection.providerId);
      }

      function providerReady(provider) {
        const phase = provider?.preparation?.phase;
        return phase === 'ready' || phase === 'standby' || phase === 'waking';
      }

      function providerText() {
        const name = store.getSnapshot().providerName;
        if (!name) return '';
        return t(store.getSnapshot().cloud ? 'hud.providerCloud' : 'hud.providerLocal', { name });
      }

      function notifyPointer() {
        for (const listener of [...pointerSubscribers]) listener(pointer);
      }

      function subscribePointer(listener) {
        pointerSubscribers.add(listener);
        return () => { pointerSubscribers.delete(listener); };
      }

      function prefersReducedMotion() {
        return typeof window.matchMedia === 'function'
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }

      function cancelPointerMotion() {
        const motion = pointerMotion;
        if (!motion) return;
        pointerMotion = null;
        if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(motion.frame);
        motion.resolve(false);
      }

      function movePointerTo(x, y, duration = 420) {
        cancelPointerMotion();
        if (duration <= 0 || prefersReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
          pointer.x = x;
          pointer.y = y;
          notifyPointer();
          return Promise.resolve(true);
        }
        const startX = pointer.x;
        const startY = pointer.y;
        const started = performance.now();
        return new Promise((resolve) => {
          const motion = { frame: 0, resolve };
          pointerMotion = motion;
          const tick = () => {
            if (pointerMotion !== motion) return;
            const progress = Math.min(1, (performance.now() - started) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            pointer.x = startX + (x - startX) * eased;
            pointer.y = startY + (y - startY) * eased;
            notifyPointer();
            if (progress >= 1) {
              pointerMotion = null;
              resolve(true);
              return;
            }
            motion.frame = window.requestAnimationFrame(tick);
          };
          motion.frame = window.requestAnimationFrame(tick);
        });
      }

      function isVisibleTarget(element) {
        if (!element || typeof element.getBoundingClientRect !== 'function') return false;
        if (element.disabled === true) return false;
        const rect = element.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) return false;
        if (rect.bottom <= 0 || rect.right <= 0 || rect.top >= window.innerHeight || rect.left >= window.innerWidth) return false;
        if (typeof window.getComputedStyle === 'function') {
          const style = window.getComputedStyle(element);
          if (style && (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.05)) return false;
        }
        if (typeof element.closest === 'function' && element.closest('[inert]')) return false;
        return true;
      }

      function findVisible(selector) {
        if (typeof document.querySelectorAll !== 'function') return null;
        for (const element of document.querySelectorAll(selector)) {
          if (isVisibleTarget(element)) return element;
        }
        return null;
      }

      function findVisibleButton(label, scope = '', preferText = '') {
        if (!label) return null;
        const nodes = document.querySelectorAll(`${scope ? `${scope} ` : ''}button[aria-label]`);
        const matches = [];
        for (const element of nodes) {
          if ((element.getAttribute('aria-label') || '').trim() === label && isVisibleTarget(element)) matches.push(element);
        }
        if (preferText) {
          const withText = matches.find((element) => (element.textContent || '').trim().toLowerCase().includes(preferText.toLowerCase()));
          if (withText) return withText;
        }
        return matches[0] || null;
      }

      function visibleFirst(elements) {
        return elements.find((element) => isVisibleTarget(element)) || elements[0];
      }

      function pointerCenter(element) {
        const rect = element.getBoundingClientRect();
        return {
          x: Math.max(0, Math.min(window.innerWidth - 1, rect.left + rect.width / 2)),
          y: Math.max(0, Math.min(window.innerHeight - 1, rect.top + rect.height / 2)),
        };
      }

      async function movePointerToElement(element, duration = 420) {
        if (!isVisibleTarget(element)) return false;
        const center = pointerCenter(element);
        return await movePointerTo(center.x, center.y, duration);
      }

      function pulsePointer() {
        store.set({ pulseSeq: store.getSnapshot().pulseSeq + 1 });
      }

      function localeLabel(namespace, key) {
        try {
          const translate = ctx.locale?.bind?.(namespace);
          return typeof translate === 'function' ? translate(key) : '';
        } catch (_error) {
          return '';
        }
      }

      async function pointerClick(element, settleMs = 60) {
        if (!element) return false;
        const moved = await movePointerToElement(element);
        if (!moved || !active) return false;
        pulsePointer();
        if (settleMs > 0) await delay(settleMs);
        if (!active || element.isConnected === false || !isVisibleTarget(element)) return false;
        element.click();
        return true;
      }

      const rightbarWidthKey = 'dsh.deepDive.rightbarFullscreenWidth';
      let rightbarWidthPreference;
      try {
        const raw = window.localStorage?.getItem(rightbarWidthKey);
        const numeric = raw === null || raw === undefined ? NaN : Number(raw);
        rightbarWidthPreference = Number.isFinite(numeric) && numeric > 0 ? numeric : undefined;
      } catch (_error) {
        rightbarWidthPreference = undefined;
      }

      function applyRightbarWidthPreference() {
        if (rightbarWidthPreference === undefined) return;
        const viewport = Math.max(1, window.innerWidth || 0);
        const minimum = Math.min(300, viewport);
        const width = Math.max(minimum, Math.min(viewport, rightbarWidthPreference));
        try {
          document.documentElement?.style?.setProperty('--dd-rightbar-fullscreen-width', `${Math.round(width)}px`);
        } catch (_error) { /* keep the built-in fullscreen width */ }
      }

      function setRightbarWidth(width, persist = false) {
        const numeric = Number(width);
        if (!Number.isFinite(numeric)) return;
        const viewport = Math.max(1, window.innerWidth || 0);
        const minimum = Math.min(300, viewport);
        rightbarWidthPreference = Math.max(minimum, Math.min(viewport, Math.round(numeric)));
        applyRightbarWidthPreference();
        if (persist) {
          try { window.localStorage?.setItem(rightbarWidthKey, String(rightbarWidthPreference)); } catch (_error) { /* storage is optional */ }
        }
      }

      function clearRightbarWidth() {
        try { document.documentElement?.style?.removeProperty('--dd-rightbar-fullscreen-width'); } catch (_error) { /* no root style */ }
      }

      function setLayoutRightbarWidth(width) {
        try {
          const panels = ctx.get('layout')?.panels;
          if (typeof panels?.setRightbar !== 'function') return false;
          panels.setRightbar(width);
          return true;
        } catch (_error) {
          return false;
        }
      }

      function resizeRightbar(width, fullscreen, persist = false) {
        if (!fullscreen) setLayoutRightbarWidth(width);
        setRightbarWidth(width, persist);
        if (fullscreen && persist) setLayoutRightbarWidth(width);
      }

      applyRightbarWidthPreference();
      window.addEventListener('resize', applyRightbarWidthPreference);

      function noteSession(sessionId) {
        if (!sessionId) return;
        const sessions = ctx.get('sessions');
        let isMain = false;
        try {
          const info = sessions?.retainInfo?.(sessionId)?.getSnapshot?.();
          isMain = (info?.retainedBy?.mainView ?? 0) > 0;
        } catch (_error) { /* keep the last known session */ }
        if (isMain || lastSessionId === null) lastSessionId = sessionId;
      }

      function findMainSessionId() {
        const sessions = ctx.get('sessions');
        if (!sessions?.list?.getSnapshot || !sessions.retainInfo) return undefined;
        const list = sessions.list.getSnapshot();
        const ids = [...(list.ids ?? []), ...Object.keys(list.byId ?? {})];
        for (const id of ids) {
          try {
            const info = sessions.retainInfo(id)?.getSnapshot?.();
            if ((info?.retainedBy?.mainView ?? 0) > 0) return id;
          } catch (_error) { /* try the next session */ }
        }
        return undefined;
      }

      async function conversationForCurrentSession() {
        const sessions = ctx.get('sessions');
        if (!sessions) return undefined;
        const currentLayout = ctx.get('layout');
        if (currentLayout?.panelInfo?.getSnapshot) {
          try {
            const panelId = currentLayout.panelInfo.getSnapshot().activePanelId;
            if (panelId !== null && panelId !== undefined) currentLayout.selectPanel(null);
          } catch (_error) { /* the conversation can still be addressed directly */ }
        }
        let sessionId = findMainSessionId() ?? lastSessionId;
        if (!sessionId) return undefined;
        let scope = sessions.scope(sessionId);
        if (!scope) {
          const layout = ctx.get('layout');
          const uiWorkspace = ctx.get('uiWorkspace');
          try { layout?.selectPanel?.(null); } catch (_error) { /* navigation is optional */ }
          try { uiWorkspace?.openSession?.(sessionId); } catch (_error) { /* navigation is optional */ }
          scope = await waitFor(() => sessions.scope(sessionId), 1800, 80);
        }
        if (!scope) return undefined;
        let conversation = scope.get('conversation');
        if (!conversation) {
          try { ctx.get('uiWorkspace')?.openSession?.(sessionId); } catch (_error) { /* navigation is optional */ }
          scope = await waitFor(() => sessions.scope(sessionId), 1500, 80);
          conversation = scope?.get('conversation');
        }
        if (!conversation) return undefined;
        return conversation;
      }

      function startMonitor() {
        stopMonitor();
        if (!capture) return;
        consecutive = 0;
        silenceFrames = 0;
        utteranceStart = 0;
        monitorTimer = setInterval(monitorTick, 60);
      }

      function stopMonitor() {
        if (monitorTimer !== null) clearInterval(monitorTimer);
        monitorTimer = null;
      }

      function stopCapture() {
        captureGeneration += 1;
        stopMonitor();
        finalizing = false;
        if (currentUtteranceAbort) {
          currentUtteranceAbort.abort();
          currentUtteranceAbort = null;
        }
        captureStarting = false;
        const current = capture;
        capture = null;
        captureSelection = null;
        if (current) void current.dispose().catch(() => {});
      }

      function handleCaptureFailure(gen, error) {
        if (!active || disposed || gen !== captureGeneration) return;
        const kind = error && error.kind ? error.kind : 'start';
        stopCapture();
        store.set({ level: 0 });
        if (kind === 'permission') setPhase('error', { message: t('notice.permission'), messageTone: 'error' });
        else if (kind === 'device') setPhase('error', { message: t('notice.device'), messageTone: 'error' });
        else if (kind === 'unsupported') setPhase('error', { message: t('notice.captureUnsupported'), messageTone: 'error' });
        else if (kind === 'interrupted') setPhase('error', { message: t('notice.interrupted'), messageTone: 'error' });
        else if (kind === 'cancelled') setPhase('error', { message: t('notice.startFailed', { message: errorMessage(error) }), messageTone: 'error' });
        else setPhase('error', { message: t('notice.startFailed', { message: errorMessage(error) }), messageTone: 'error' });
      }

      async function startListening() {
        if (!active || disposed || capture || captureStarting) return;
        if (document.visibilityState === 'hidden') {
          pausedByVisibility = true;
          setPhase('paused', { level: 0, message: '', messageTone: '' });
          return;
        }
        if (!speechNs || !store.getSnapshot().connected || !store.getSnapshot().voiceReady) {
          setPhase('unavailable', { level: 0, message: '', messageTone: '' });
          return;
        }
        if (!catalog) {
          setPhase('unavailable', { level: 0, message: '', messageTone: '' });
          return;
        }
        const provider = selectedProvider();
        if (!provider || !providerReady(provider)) {
          setPhase('unavailable', { level: 0, message: '', messageTone: '' });
          return;
        }
        const gen = ++captureGeneration;
        captureStarting = true;
        pausedByVisibility = false;
        setPhase('starting', { level: 0, transcript: '', message: '', messageTone: '' });
        let next;
        try {
          next = new LiveCapture((kind) => {
            if (active && gen === captureGeneration) handleCaptureFailure(gen, new CaptureError(kind));
          });
          await next.start();
          if (!active || disposed || gen !== captureGeneration) { await next.dispose().catch(() => {}); return; }
          if (document.visibilityState === 'hidden') {
            pausedByVisibility = true;
            await next.dispose().catch(() => {});
            if (gen === captureGeneration) setPhase('paused', { level: 0 });
            return;
          }
          capture = next;
          captureSelection = { providerId: catalog.selection.providerId, language: catalog.selection.language };
          setPhase('listening', { level: 0 });
          startMonitor();
        } catch (error) {
          if (next) await next.dispose().catch(() => {});
          if (gen === captureGeneration) handleCaptureFailure(gen, error);
        } finally {
          if (gen === captureGeneration) captureStarting = false;
        }
      }

      function deactivate() {
        if (!active) return;
        active = false;
        captureGeneration += 1;
        cancelPointerMotion();
        stopCapture();
        pausedByVisibility = false;
        store.set({
          active: false, phase: 'idle', level: 0, transcript: '',
          message: '', messageTone: '', pulseSeq: 0,
        });
      }

      function activate() {
        if (active || disposed) return;
        active = true;
        pausedByVisibility = false;
        store.set({
          active: true, phase: 'starting', level: 0, transcript: '',
          message: '', messageTone: '', pulseSeq: 0,
        });
        void startListening();
      }

      function toggle(sessionId) {
        noteSession(sessionId);
        if (active) deactivate();
        else activate();
      }

      function retry() {
        if (!active) return;
        if (capture || captureStarting) return;
        pausedByVisibility = false;
        void startListening();
      }

      function pauseForVisibility() {
        if (!active) return;
        if (!capture && !captureStarting) return;
        stopCapture();
        pausedByVisibility = true;
        setPhase('paused', { level: 0, message: '', messageTone: '' });
      }

      function resumeForVisibility() {
        if (!active || !pausedByVisibility || disposed) return;
        pausedByVisibility = false;
        void startListening();
      }

      function monitorTick() {
        if (!active || !capture || finalizing) return;
        const level = capture.level();
        const quantized = Math.max(0, Math.min(1, Math.round(level * 7 * 20) / 20));
        store.set({ level: quantized });
        if (!capture.isRecording()) {
          if (level < threshold) {
            consecutive = 0;
            noiseFloor = Math.max(0.001, noiseFloor * 0.97 + level * 0.03);
            threshold = Math.max(0.014, Math.min(0.06, noiseFloor * 3.2 + 0.006));
            return;
          }
          consecutive += 1;
          if (consecutive >= 2) {
            try {
              if (!capture.beginUtterance()) return;
            } catch (error) {
              handleCaptureFailure(captureGeneration, error);
              return;
            }
            utteranceStart = performance.now();
            silenceFrames = 0;
            store.set({ phase: 'hearing', transcript: '', message: '', messageTone: '' });
          }
          return;
        }
        const silent = level < threshold * 0.55;
        if (silent) silenceFrames += 1;
        else silenceFrames = 0;
        const elapsed = performance.now() - utteranceStart;
        const limit = Math.min(catalog?.maxDurationSeconds ?? MAX_UTTERANCE_SECONDS, MAX_UTTERANCE_SECONDS) * 1000;
        if ((silenceFrames >= 20 && elapsed > 500) || elapsed >= limit) void finalizeUtterance();
      }

      async function finalizeUtterance() {
        if (finalizing || !capture || !active) return;
        finalizing = true;
        const localCapture = capture;
        const gen = captureGeneration;
        const selection = catalog
          ? { providerId: catalog.selection.providerId, language: catalog.selection.language }
          : captureSelection;
        stopMonitor();
        setPhase('transcribing', { level: 0 });
        const abort = new AbortController();
        currentUtteranceAbort = abort;
        let resume = true;
        try {
          const audio = await localCapture.endUtterance();
          if (abort.signal.aborted || gen !== captureGeneration || !active) { resume = false; return; }
          if (!audio || audio.byteLength === 0) {
            store.set({ message: t('notice.empty'), messageTone: 'info' });
            return;
          }
          if (catalog?.maxAudioBytes !== undefined && audio.byteLength > catalog.maxAudioBytes) {
            store.set({ message: t('notice.tooLarge'), messageTone: 'error' });
            return;
          }
          if (!speechNs || !selection) {
            store.set({ message: t('notice.voiceLost'), messageTone: 'error' });
            return;
          }
          const result = await speechNs.transcribe({
            audioBase64: audioBase64(audio),
            providerId: selection.providerId,
            language: selection.language,
          }, abort.signal);
          if (abort.signal.aborted || gen !== captureGeneration || !active) { resume = false; return; }
          if (!result.ok) {
            store.set({ message: speechFailureText(result.error, t), messageTone: 'error' });
            return;
          }
          const text = result.value.text.trim();
          if (!text) {
            store.set({ message: t('notice.empty'), messageTone: 'info' });
            return;
          }
          store.set({
            transcript: text,
            pulseSeq: store.getSnapshot().pulseSeq + 1,
          });
          await routeTranscript(text);
        } catch (error) {
          if (!abort.signal.aborted && gen === captureGeneration && active) {
            store.set({ message: t('notice.transcribeFailed', { message: errorMessage(error) }), messageTone: 'error' });
          } else {
            resume = false;
          }
        } finally {
          if (currentUtteranceAbort === abort) currentUtteranceAbort = null;
          if (resume && gen === captureGeneration && active) {
            finalizing = false;
            store.set({ level: 0 });
            const current = store.getSnapshot();
            if (current.phase !== 'unavailable') {
              setPhase('listening', { level: 0 });
              startMonitor();
            }
          }
        }
      }

      async function sendToAgent(text) {
        const conversation = await conversationForCurrentSession();
        if (!conversation) {
          return { message: t('result.agentUnavailable'), tone: 'error' };
        }
        try {
          await conversation.send(text);
          return { message: t('result.agentSent'), tone: 'ok' };
        } catch (error) {
          return { message: t('result.sendFailed', { message: errorMessage(error) }), tone: 'error' };
        }
      }

      async function routeTranscript(text) {
        const normalized = normalizeTranscript(text);
        const command = parseCommand(normalized);
        if (command.kind === 'stop') {
          deactivate();
          return;
        }
        if (command.kind === 'local') {
          setPhase('working', { message: '', messageTone: '' });
          let result;
          try { result = await runLocalCommand(command); }
          catch (error) { result = { message: t('result.commandFailed', { message: errorMessage(error) }), tone: 'error' }; }
          if (!active) return;
          if (result) store.set({ message: result.message ?? '', messageTone: result.tone ?? 'ok' });
          return;
        }
        setPhase('working', { message: '', messageTone: '' });
        const result = await sendToAgent(text);
        if (!active) return;
        store.set({ message: result.message ?? '', messageTone: result.tone ?? 'ok' });
      }

      function openVoiceSettings() {
        const nav = ctx.get('pluginNavigation');
        if (!nav?.openBundle) return { message: t('result.pluginsUnavailable'), tone: 'error' };
        nav.openBundle(VOICE_BUNDLE);
        return { message: t('result.openedVoice'), tone: 'ok' };
      }

      function requestVoiceSettings() {
        const result = openVoiceSettings();
        store.set({ message: result.message, messageTone: result.tone });
      }

      async function openPlugins() {
        const nav = ctx.get('pluginNavigation');
        if (!nav?.openList) return { message: t('result.pluginsUnavailable'), tone: 'error' };
        const label = localeLabel('pluginManager', 'panel');
        const target = findVisibleButton(label, 'nav') || findVisibleButton(label);
        if (target) {
          const clicked = await pointerClick(target);
          if (!clicked) return undefined;
          nav.openList();
          return { message: t('result.openedPlugins'), tone: 'ok' };
        }
        nav.openList();
        return { message: t('result.openedPlugins'), tone: 'ok' };
      }

      async function openPlugin(name) {
        const nav = ctx.get('pluginNavigation');
        if (!nav?.openBundle) return { message: t('result.pluginsUnavailable'), tone: 'error' };
        const known = KNOWN_BUNDLES[normalizeName(name)];
        if (known) {
          nav.openBundle(known);
          return { message: t('result.openedPlugin', { name }), tone: 'ok' };
        }
        if (/^@[a-z0-9._-]+\/[a-z0-9._-]+$/i.test(name.trim())) {
          nav.openBundle(name.trim());
          return { message: t('result.openedPlugin', { name: name.trim() }), tone: 'ok' };
        }
        let card = findPluginCard(name);
        if (!card) {
          nav.openList?.();
          card = await waitFor(() => findPluginCard(name), 3000, 80);
        }
        if (!card) return { message: t('result.pluginNotFound'), tone: 'error' };
        const pkg = card.getAttribute('data-plugin-package');
        if (!pkg) return { message: t('result.pluginNotFound'), tone: 'error' };
        nav.openBundle(pkg);
        return { message: t('result.openedPlugin', { name }), tone: 'ok' };
      }

      async function openSettings() {
        const settingsLabel = /^(?:settings|preferences|设置|設定|configuración|ajustes|paramètres|einstellungen|настройки|configurações)$/i;
        const direct = visibleFirst([...document.querySelectorAll('button[aria-haspopup="dialog"][aria-label]')]
          .filter((button) => settingsLabel.test((button.getAttribute('aria-label') || '').trim())));
        if (direct) {
          if (isVisibleTarget(direct)) {
            const clicked = await pointerClick(direct);
            if (!clicked) return undefined;
          } else {
            direct.click();
          }
          return { message: t('result.openedSettings'), tone: 'ok' };
        }
        const account = visibleFirst([...document.querySelectorAll('button[aria-haspopup="menu"][aria-label]')]
          .filter((button) => /account menu|账号菜单|アカウントメニュー|menu de la cuenta|menú de la cuenta|kontomenü|меню аккаунта|menu da conta/i.test(button.getAttribute('aria-label') || '')));
        if (account) {
          if (account.getAttribute('aria-expanded') !== 'true') {
            if (isVisibleTarget(account)) {
              const clicked = await pointerClick(account);
              if (!clicked) return undefined;
            } else {
              account.click();
            }
          }
          const item = await waitFor(() => {
            return visibleFirst([...document.querySelectorAll('[role="menuitem"]')]
              .filter((element) => settingsLabel.test((element.textContent || '').trim())));
          }, 900, 50);
          if (item) {
            if (isVisibleTarget(item)) {
              const clicked = await pointerClick(item);
              if (!clicked) return undefined;
            } else {
              item.click();
            }
            return { message: t('result.openedSettings'), tone: 'ok' };
          }
        }
        return { message: t('result.settingsNotFound'), tone: 'error' };
      }

      async function openWorkspace(name) {
        const uiWorkspace = ctx.get('uiWorkspace');
        if (!uiWorkspace?.startSession) return { message: t('result.workspacesUnavailable'), tone: 'error' };
        const query = normalizeName(name);
        const items = currentWorkspaceItems();
        const rows = items.map((item) => ({
          item,
          title: normalizeName(item.title),
          base: normalizeName(baseName(item.path)),
        }));
        const exact = rows.filter((row) => row.title === query || row.base === query);
        const partial = rows.filter((row) => row.title.includes(query) || row.base.includes(query));
        const matches = exact.length > 0 ? exact : partial;
        if (matches.length === 0) return { message: t('result.workspaceNotFound', { name }), tone: 'error' };
        if (matches.length > 1) return { message: t('result.workspaceAmbiguous', { name }), tone: 'error' };
        uiWorkspace.startSession(matches[0].item.workspaceId);
        return { message: t('result.openedWorkspace', { name: matches[0].item.title }), tone: 'ok' };
      }

      async function scrollConversation(direction) {
        const scroller = findConversationScroll();
        if (!scroller) return { message: t('result.noConversationScroll'), tone: 'error' };
        if (isVisibleTarget(scroller)) {
          const moved = await movePointerToElement(scroller, 320);
          if (!moved) return undefined;
          pulsePointer();
          await delay(40);
          if (!active) return undefined;
        }
        if (direction === 'top') { scroller.scrollTo({ top: 0, behavior: 'smooth' }); return { message: t('result.scrolledTop'), tone: 'ok' }; }
        if (direction === 'bottom') { scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' }); return { message: t('result.scrolledBottom'), tone: 'ok' }; }
        const delta = Math.max(260, Math.round(scroller.clientHeight * 0.78)) * (direction === 'up' ? -1 : 1);
        scroller.scrollBy({ top: delta, behavior: 'smooth' });
        return { message: t(direction === 'up' ? 'result.scrolledUp' : 'result.scrolledDown'), tone: 'ok' };
      }

      async function runSidebarCommand(action) {
        const layout = ctx.get('layout');
        const collapsed = Boolean(document.querySelector('[data-sidebar-collapsed]'));
        if (action === 'open' && !collapsed) {
          return { message: t('result.sidebarAlreadyOpen'), tone: 'info' };
        }
        if (action === 'close' && collapsed) {
          return { message: t('result.sidebarAlreadyClosed'), tone: 'info' };
        }
        const target = collapsed
          ? findVisible('[data-sidebar-opener]') || findVisible('[data-sidebar-toggle]')
          : findVisible('[data-sidebar-toggle]');
        if (target) {
          const clicked = await pointerClick(target);
          if (!clicked) return undefined;
        } else if (layout?.toggleSidebar) {
          layout.toggleSidebar();
        } else {
          return { message: t('result.layoutUnavailable'), tone: 'error' };
        }
        if (action === 'open') return { message: t('result.openedSidebar'), tone: 'ok' };
        if (action === 'close') return { message: t('result.closedSidebar'), tone: 'ok' };
        return { message: t('result.toggledSidebar'), tone: 'ok' };
      }

      async function runLocalCommand(command) {
        if (command.name === 'plugins') return openPlugins();
        if (command.name === 'updates') {
          const result = await openPlugins();
          if (!result) return undefined;
          if (result.tone === 'error') return result;
          return { message: t('result.updates'), tone: 'ok' };
        }
        if (command.name === 'plugin') return await openPlugin(command.arg);
        if (command.name === 'voice-settings') return openVoiceSettings();
        if (command.name === 'settings') return await openSettings();
        if (command.name === 'workspace') return await openWorkspace(command.arg);
        if (command.name === 'new-session') {
          const label = localeLabel('sidebar', 'session.new.label');
          const target = findVisibleButton(label, '', localeLabel('sidebar', 'session.new'));
          if (target) {
            const clicked = await pointerClick(target);
            if (!clicked) return undefined;
          } else {
            const uiWorkspace = ctx.get('uiWorkspace');
            if (!uiWorkspace?.startSession) return { message: t('result.workspacesUnavailable'), tone: 'error' };
            uiWorkspace.startSession();
          }
          return { message: t('result.newSession'), tone: 'ok' };
        }
        if (command.name === 'chat') {
          const layout = ctx.get('layout');
          if (!layout?.selectPanel) return { message: t('result.layoutUnavailable'), tone: 'error' };
          layout.selectPanel(null);
          return { message: t('result.openedChat'), tone: 'ok' };
        }
        if (command.name === 'sidebar') return await runSidebarCommand(command.action);
        if (command.name === 'scroll' || command.name === 'scroll-top' || command.name === 'scroll-bottom') {
          return await scrollConversation(command.name === 'scroll' ? command.arg : command.name === 'scroll-top' ? 'top' : 'bottom');
        }
        return { message: t('result.commandFailed', { message: command.name }), tone: 'error' };
      }

      const visibility = () => {
        if (document.visibilityState === 'hidden') pauseForVisibility();
        else resumeForVisibility();
      };
      document.addEventListener('visibilitychange', visibility);

      const dispose = () => {
        if (disposed) return;
        disposed = true;
        active = false;
        captureGeneration += 1;
        cancelPointerMotion();
        stopCapture();
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('pointermove', pointerListeners.move);
        window.removeEventListener('pointerdown', pointerListeners.down, true);
        window.removeEventListener('resize', applyRightbarWidthPreference);
        clearRightbarWidth();
        pointerSubscribers.clear();
        store.set({ active: false, phase: 'idle', level: 0, transcript: '', message: '', messageTone: '' });
      };

      ctx.effect(() => {
        let speechHandle;
        const detachSpeech = (voiceLost) => {
          speechNs = null;
          catalog = null;
          store.set({ connected: false, voiceReady: false, providerName: '', cloud: false });
          if (active) {
            stopCapture();
            setPhase('unavailable', {
              level: 0,
              message: voiceLost ? t('notice.voiceLost') : '',
              messageTone: voiceLost ? 'info' : '',
            });
          }
        };
        speechHandle = ctx.inject(['remote.speech'], (scope) => {
          speechNs = scope.get('remote.speech');
          scope.effect(() => {
            let disposedLocal = false;
            const remote = ctx.remote;
            if (!remote || typeof remote.$stream !== 'function') return undefined;
            const stream = remote.$stream({
              name: 'Deep Dive speech readiness',
              open: (signal) => speechNs.follow(signal),
              ended: () => new Error('Deep Dive speech readiness stream ended'),
              carrierFailed: () => {
                if (disposedLocal) return;
                store.set({ connected: false, voiceReady: false, providerName: '', cloud: false });
                if (active) {
                  stopCapture();
                  setPhase('unavailable', { level: 0, message: '', messageTone: '' });
                }
              },
            });
            const observing = (async () => {
              try {
                for await (const item of stream) {
                  if (disposedLocal) break;
                  catalog = item.value;
                  const provider = catalog.providers.find((row) => row.id === catalog.selection.providerId);
                  const ready = providerReady(provider);
                  store.set({
                    connected: true, voiceReady: ready,
                    providerName: provider?.name ?? '',
                    cloud: provider?.location === 'cloud',
                  });
                  if (active) {
                    if (!ready && (capture || captureStarting)) {
                      stopCapture();
                      setPhase('unavailable', { level: 0, message: '', messageTone: '' });
                    } else if (ready && !capture && !captureStarting && !pausedByVisibility
                      && store.getSnapshot().phase === 'unavailable') {
                      void startListening();
                    }
                  }
                  item.accept();
                }
              } catch (_error) {
                if (!disposedLocal) {
                  store.set({ connected: false, voiceReady: false, providerName: '', cloud: false });
                  if (active) {
                    stopCapture();
                    setPhase('unavailable', { level: 0, message: '', messageTone: '' });
                  }
                }
              }
            })();
            return async () => {
              disposedLocal = true;
              await stream.dispose();
              await observing;
              if (!disposed && active) {
                detachSpeech(true);
              } else if (speechNs !== null) {
                speechNs = null;
                catalog = null;
                store.set({ connected: false, voiceReady: false, providerName: '', cloud: false });
              }
            };
          }, 'deep-dive: speech readiness');
        });
        return () => {
          const handle = speechHandle;
          speechHandle = undefined;
          if (handle?.dispose) void Promise.resolve(handle.dispose()).catch(() => {});
          if (!disposed) detachSpeech(active);
          else {
            speechNs = null;
            catalog = null;
          }
        };
      }, 'deep-dive: speech service');

      return {
        store, dispose, toggle, activate, deactivate, retry, openVoiceSettings, requestVoiceSettings,
        noteSession, subscribePointer, getPointer: () => pointer,
        setRightbarWidth,
        resizeRightbar,
        get phase() { return store.getSnapshot().phase; },
        __test: { routeTranscript },
      };
    }

    function DeepDiveToggle({ sessionId, runtime, t }) {
      const state = useStore(runtime.store);
      React.useEffect(() => { runtime.noteSession(sessionId); }, [runtime, sessionId]);
      return h('button', {
        type: 'button',
        className: 'dd-toggle' + (state.active ? ' dd-toggle-on' : ''),
        'aria-label': t('button.aria'),
        'aria-pressed': state.active,
        title: state.active ? t('button.titleActive') : t('button.title'),
        onClick: () => runtime.toggle(sessionId),
        'data-deep-dive-toggle': '',
      }, h(WhaleMark, { size: 18 }), h('span', { className: 'dd-toggle-label' }, t('button.label')));
    }

    function DeepDiveFooter({ wide, runtime, t }) {
      const state = useStore(runtime.store);
      if (wide !== true) return null;
      return h('button', {
        type: 'button',
        className: 'dd-footer',
        'data-deep-dive-footer': '',
        'aria-label': t('button.aria'),
        'aria-pressed': state.active,
        title: state.active ? t('button.titleActive') : t('button.title'),
        onClick: () => runtime.toggle(),
      }, h(WhaleMark, { size: 18 }));
    }

    function resizableRightbar() {
      const narrow = typeof window.matchMedia === 'function'
        ? window.matchMedia('(max-width: 767.98px)').matches
        : window.innerWidth < 768;
      const panels = document.querySelectorAll('[data-sidebar-right-panel][data-sidebar-right-open]');
      for (const panel of panels) {
        const mode = panel.getAttribute('data-sidebar-right-panel');
        if (mode !== 'push' && !(mode === 'fullscreen' && narrow)) continue;
        if (panel.closest?.('[inert]')) continue;
        const rect = panel.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) continue;
        const style = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(panel) : undefined;
        if (style && (style.display === 'none' || style.visibility === 'hidden')) continue;
        return { panel, rect, fullscreen: mode === 'fullscreen' };
      }
      return undefined;
    }

    function RightbarResizeGrip({ runtime, t }) {
      const [position, setPosition] = React.useState(null);
      const drag = React.useRef(null);
      const measure = React.useCallback(() => {
        const hit = resizableRightbar();
        setPosition((current) => {
          if (!hit) return current === null ? current : null;
          const next = { left: hit.rect.left, top: hit.rect.top + hit.rect.height / 2 };
          if (current && current.left === next.left && current.top === next.top) return current;
          return next;
        });
      }, []);

      React.useEffect(() => {
        measure();
        const timer = window.setInterval(measure, 250);
        window.addEventListener('resize', measure);
        return () => {
          window.clearInterval(timer);
          window.removeEventListener('resize', measure);
        };
      }, [measure]);

      const onPointerDown = (event) => {
        if (event.button !== 0) return;
        const hit = resizableRightbar();
        if (!hit) return;
        const style = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(hit.panel) : undefined;
        const parsedMax = Number.parseFloat(style?.maxWidth || '');
        const viewport = Math.max(1, window.innerWidth || 0);
        const maximum = hit.fullscreen
          ? Math.max(1, Math.min(viewport, Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : viewport))
          : Math.max(300, viewport * 0.7);
        const minimum = hit.fullscreen ? Math.min(300, maximum) : 300;
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.setPointerCapture?.(event.pointerId);
        drag.current = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startWidth: hit.rect.width,
          fullscreen: hit.fullscreen,
          min: minimum,
          max: maximum,
          width: hit.rect.width,
          moved: false,
        };
      };

      const onPointerMove = (event) => {
        const state = drag.current;
        if (!state || state.pointerId !== event.pointerId) return;
        event.preventDefault();
        event.stopPropagation();
        const width = Math.max(state.min, Math.min(state.max, state.startWidth + state.startX - event.clientX));
        if (width !== state.width) state.moved = true;
        state.width = width;
        runtime.resizeRightbar(width, state.fullscreen, false);
        measure();
      };

      const finish = (event) => {
        const state = drag.current;
        if (!state || (event && state.pointerId !== event.pointerId)) return;
        drag.current = null;
        if (event) {
          event.preventDefault();
          event.stopPropagation();
          try { event.currentTarget.releasePointerCapture?.(event.pointerId); } catch (_error) { /* capture already released */ }
        }
        if (state.moved) runtime.resizeRightbar(state.width, state.fullscreen, true);
        measure();
      };

      const onLostPointerCapture = () => {
        const state = drag.current;
        if (!state) return;
        drag.current = null;
        if (state.moved) runtime.resizeRightbar(state.width, state.fullscreen, true);
        measure();
      };

      if (!position) return null;
      return h('button', {
        type: 'button',
        className: 'dd-rightbar-grip',
        style: { left: `${position.left}px`, top: `${position.top}px` },
        'aria-label': t('rightbar.resize'),
        title: t('rightbar.resize'),
        'data-deep-dive-rightbar-grip': '',
        onPointerDown,
        onPointerMove,
        onPointerUp: finish,
        onPointerCancel: finish,
        onLostPointerCapture,
      });
    }

    function DeepDiveOverlay({ runtime, t }) {
      const state = useStore(runtime.store);
      const cursorRef = React.useRef(null);
      const rippleRef = React.useRef(null);
      const hudRef = React.useRef(null);
      const previousFocus = React.useRef(null);
      const wasActive = React.useRef(false);

      const addRipple = React.useCallback((x, y) => {
        const layer = rippleRef.current;
        if (!layer) return;
        const ring = document.createElement('span');
        ring.className = 'dd-ripple';
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        layer.appendChild(ring);
        window.setTimeout(() => { ring.remove(); }, 800);
      }, []);

      React.useEffect(() => {
        const root = document.documentElement;
        root.setAttribute('data-dsh-deep-dive', 'on');
        return () => { root.removeAttribute('data-dsh-deep-dive'); };
      }, []);

      React.useEffect(() => {
        const was = wasActive.current;
        wasActive.current = state.active;
        if (state.active && !was) {
          previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          const frame = requestAnimationFrame(() => {
            if (hudRef.current) hudRef.current.focus({ preventScroll: true });
          });
          return () => cancelAnimationFrame(frame);
        }
        if (!state.active && was) {
          const target = previousFocus.current;
          previousFocus.current = null;
          if (target && target.isConnected) target.focus({ preventScroll: true });
          else {
            const fallback = document.querySelector('[data-deep-dive-toggle]');
            if (fallback instanceof HTMLElement) fallback.focus({ preventScroll: true });
          }
        }
        return undefined;
      }, [state.active]);

      React.useEffect(() => {
        const apply = (point) => {
          const node = cursorRef.current;
          if (node) node.style.transform = `translate3d(${point.x - 16}px, ${point.y - 12}px, 0)`;
        };
        apply(runtime.getPointer());
        return runtime.subscribePointer(apply);
      }, [runtime]);

      React.useEffect(() => {
        if (!state.active) return undefined;
        const down = (event) => addRipple(event.clientX, event.clientY);
        document.addEventListener('pointerdown', down, true);
        return () => document.removeEventListener('pointerdown', down, true);
      }, [state.active, addRipple]);

      React.useEffect(() => {
        if (!state.active || state.pulseSeq === 0) return;
        const point = runtime.getPointer();
        addRipple(point.x, point.y);
      }, [state.active, state.pulseSeq, runtime, addRipple]);

      const phase = state.phase;
      const bars = [0.38, 0.65, 0.9, 1, 0.78, 0.56, 0.34];
      const status = h('span', { className: 'dd-status' },
        h('span', { className: 'dd-bars', 'aria-hidden': true },
          bars.map((factor, index) => h('span', {
            key: index, className: 'dd-bar',
            style: { height: `${3 + Math.round(state.level * factor * 15)}px` },
          }))),
        h('span', { className: 'dd-status-text' }, t(`phase.${phase}`)));

      let message = state.message;
      let tone = state.messageTone;
      if (!message) {
        if (phase === 'unavailable') message = t('hud.hintUnavailable');
        else if (phase === 'paused') message = t('hud.hintPaused');
        else if (phase === 'listening' || phase === 'starting' || phase === 'hearing') message = t('hud.hint');
      }
      const actions = [];
      if (phase === 'error') {
        actions.push(h('button', {
          key: 'retry', type: 'button', className: 'dd-action',
          onClick: () => runtime.retry(),
        }, t('hud.retry')));
      }
      if (phase === 'unavailable') {
        actions.push(h('button', {
          key: 'voice', type: 'button', className: 'dd-action',
          onClick: () => { runtime.requestVoiceSettings(); },
        }, t('hud.voiceSettings')));
      }

      const provider = state.providerName
        ? t(state.cloud ? 'hud.providerCloud' : 'hud.providerLocal', { name: state.providerName })
        : '';
      const liveText = [
        t(`phase.${phase}`),
        state.transcript ? `${t('hud.transcript')}: ${state.transcript}` : '',
        state.message || '',
      ].filter(Boolean).join('. ');

      const hud = state.active ? h('section', {
        className: 'dd-hud', 'data-phase': phase, role: 'region', 'aria-label': t('button.label'),
        ref: hudRef, tabIndex: -1,
        onKeyDown: (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            runtime.deactivate();
          }
        },
      },
        h('span', { className: 'dd-sr-only', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, liveText),
        h('div', { className: 'dd-head' },
          h('span', { className: 'dd-brand' }, h(WhaleMark, { size: 20 }), h('span', null, t('button.label'))),
          status,
          provider ? h('span', { className: 'dd-provider', title: provider }, provider) : null,
          h('button', {
            type: 'button', className: 'dd-end', onClick: () => runtime.deactivate(),
          }, t('hud.end'))),
        h('div', { className: 'dd-body' },
          state.transcript ? h('div', { className: 'dd-section' },
            h('span', { className: 'dd-caption' }, t('hud.transcript')),
            h('p', { className: 'dd-transcript' }, state.transcript)) : null,
          message ? h('p', { className: 'dd-message', 'data-tone': tone || 'info' }, message) : null,
          actions.length > 0 ? h('div', { className: 'dd-actions' }, actions) : null)) : null;

      const layer = h('div', { className: 'dd-layer' },
        h('div', { className: 'dd-ripple-layer', ref: rippleRef, 'aria-hidden': true }),
        h('div', { className: 'dd-cursor', ref: cursorRef, 'aria-hidden': true }, h(CursorArt)),
        hud,
        h(RightbarResizeGrip, { runtime, t }));

      return ReactDOM.createPortal(
        h(React.Fragment, null, h('style', { 'data-deep-dive-style': '' }, CSS), layer),
        document.body,
      );
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'deep-dive: dictionaries');
      const runtime = createRuntime(ctx);
      ctx.effect(() => () => runtime.dispose(), 'deep-dive: runtime');
      const t = ctx.locale.bind(NS);
      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay', id: 'deep-dive', locale: NS,
        inject: () => ({ runtime }),
      }, DeepDiveOverlay));
      ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
        name: 'sidebar.footer.action', id: 'deep-dive', order: 35,
        label: () => t('button.label'), locale: NS,
        inject: () => ({ runtime }),
      }, DeepDiveFooter));
      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right', id: 'deep-dive', order: 30, locale: NS,
        inject: () => ({ runtime }),
      }, DeepDiveToggle));
    }

    return {
      inject: ['slots', 'locale', 'remote'],
      apply,
      __test: { normalizeTranscript, normalizeName, parseCommand, encodeWave, audioBase64, dictionaries: { en: EN, zh: ZH } },
    };
  },
});
