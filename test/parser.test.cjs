const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const source = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8');
let definition;
const sandbox = {
  window: {
    __ModuleLoader__: { load(value) { definition = value; } },
    innerWidth: 1280, innerHeight: 800,
    addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout,
  },
  console, setTimeout, clearTimeout, AbortController, Uint8Array, DataView, btoa: (text) => Buffer.from(text, 'binary').toString('base64'),
  navigator: { mediaDevices: { getUserMedia: async () => { throw new Error('unused'); } } },
  document: { documentElement: { setAttribute() {}, removeAttribute() {} }, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() {}, removeEventListener() {}, body: {} },
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: 'deep-dive/client.js' });
assert.equal(definition.id, '@mechseiko/dsh-deep-dive');
const plugin = definition.factory((id) => {
  if (id === 'react') return { createElement() {}, useSyncExternalStore() {}, useRef() {}, useCallback() {}, useEffect() {} };
  if (id === 'react-dom') return { createPortal() {} };
  throw new Error('unexpected require ' + id);
});
const { normalizeTranscript, parseCommand, dictionaries } = plugin.__test;
assert.deepEqual(
  JSON.parse(JSON.stringify(Object.keys(dictionaries.en).sort())),
  JSON.parse(JSON.stringify(Object.keys(dictionaries.zh).sort())),
);
const cases = [
  ['open plugins', { kind: 'local', name: 'plugins' }],
  ['go to the plugins page', { kind: 'local', name: 'plugins' }],
  ['open plugin manager', { kind: 'local', name: 'plugins' }],
  ['open my plugins', { kind: 'local', name: 'plugins' }],
  ['open plugins tab', { kind: 'local', name: 'plugins' }],
  ['open plugin voice input', { kind: 'local', name: 'plugin', arg: 'voice input' }],
  ['open the voice input plugin', { kind: 'local', name: 'voice-settings' }],
  ['open plugin deep dive', { kind: 'local', name: 'plugin', arg: 'deep dive' }],
  ['open plugin @deepseek-ai/dsh-timeline', { kind: 'local', name: 'plugin', arg: '@deepseek-ai/dsh-timeline' }],
  ['open settings', { kind: 'local', name: 'settings' }],
  ['open settings page', { kind: 'local', name: 'settings' }],
  ['open the settings tab', { kind: 'local', name: 'settings' }],
  ['open voice settings', { kind: 'local', name: 'voice-settings' }],
  ['open voice input plugin', { kind: 'local', name: 'voice-settings' }],
  ['updates', { kind: 'local', name: 'updates' }],
  ['check for updates', { kind: 'local', name: 'updates' }],
  ['open plugin updates', { kind: 'local', name: 'updates' }],
  ['open updates page', { kind: 'local', name: 'updates' }],
  ['open plugin updates page', { kind: 'local', name: 'updates' }],
  ['new session', { kind: 'local', name: 'new-session' }],
  ['new conversation', { kind: 'local', name: 'new-session' }],
  ['start a new chat', { kind: 'local', name: 'new-session' }],
  ['open workspace demo-workspace', { kind: 'local', name: 'workspace', arg: 'demo-workspace' }],
  ['go to the demo-workspace workspace', { kind: 'local', name: 'workspace', arg: 'demo-workspace' }],
  ['switch to workspace sample-workspace', { kind: 'local', name: 'workspace', arg: 'sample-workspace' }],
  ['workspace alpha', { kind: 'local', name: 'workspace', arg: 'alpha' }],
  ['open chat', { kind: 'local', name: 'chat' }],
  ['open the chat page', { kind: 'local', name: 'chat' }],
  ['back to chat', { kind: 'local', name: 'chat' }],
  ['go back to the chat', { kind: 'local', name: 'chat' }],
  ['toggle sidebar', { kind: 'local', name: 'sidebar', action: 'toggle' }],
  ['open the left sidebar', { kind: 'local', name: 'sidebar', action: 'open' }],
  ['close sidebar', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['close the sidebar please', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['could you close the sidebar for me?', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['would you mind closing the sidebar?', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['do you mind opening the sidebar?', { kind: 'local', name: 'sidebar', action: 'open' }],
  ['hide the side bar', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['collapse the left sidebar', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['show me the sidebar', { kind: 'local', name: 'sidebar', action: 'open' }],
  ['bring up the sidebar', { kind: 'local', name: 'sidebar', action: 'open' }],
  ['close the sidebar now', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['scroll up', { kind: 'local', name: 'scroll', arg: 'up' }],
  ['scroll down a bit', { kind: 'local', name: 'scroll', arg: 'down' }],
  ['scroll down a little bit', { kind: 'local', name: 'scroll', arg: 'down' }],
  ['scroll to top', { kind: 'local', name: 'scroll-top' }],
  ['go to bottom', { kind: 'local', name: 'scroll-bottom' }],
  ['stop listening', { kind: 'stop' }],
  ['stop', { kind: 'stop' }],
  ['could you open plugins please', { kind: 'local', name: 'plugins' }],
  ['would you mind opening plugins?', { kind: 'local', name: 'plugins' }],
  ['take me to settings', { kind: 'local', name: 'settings' }],
  ['take me back to chat', { kind: 'local', name: 'chat' }],
  ['open deep dive', { kind: 'agent' }],
  ['what is in this workspace?', { kind: 'agent' }],
  ['close the file', { kind: 'agent' }],
  ['can you explain this workspace?', { kind: 'agent' }],
  ['close the side panel and open settings', { kind: 'agent' }],
  ['打开插件', { kind: 'local', name: 'plugins' }],
  ['打开语音设置', { kind: 'local', name: 'voice-settings' }],
  ['打开设置', { kind: 'local', name: 'settings' }],
  ['打开工作区 alpha', { kind: 'local', name: 'workspace', arg: 'alpha' }],
  ['打开对话', { kind: 'local', name: 'chat' }],
  ['新建会话', { kind: 'local', name: 'new-session' }],
  ['向下滚动', { kind: 'local', name: 'scroll', arg: 'down' }],
  ['滚动到顶部', { kind: 'local', name: 'scroll-top' }],
  ['关闭侧边栏', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['打开侧边栏', { kind: 'local', name: 'sidebar', action: 'open' }],
  ['切换侧边栏', { kind: 'local', name: 'sidebar', action: 'toggle' }],
  ['收起侧边栏', { kind: 'local', name: 'sidebar', action: 'close' }],
  ['停止聆听', { kind: 'stop' }],
];
for (const [input, expected] of cases) {
  const actual = parseCommand(normalizeTranscript(input));
  try { assert.deepEqual(JSON.parse(JSON.stringify(actual)), expected); }
  catch (error) { console.error('FAILED', JSON.stringify(input), 'expected', expected, 'actual', actual); throw error; }
}
console.log('passed', cases.length, 'parser cases');
console.log('normalize', normalizeTranscript('  Hey Deep Dive, open plugins, please!  '));
