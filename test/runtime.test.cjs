const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const source = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8');
let definition;
const cleanups = [];
const registrations = [];
const injections = [];
let sidebarCollapsed = false;
let sidebarToggleClicks = 0;
let layoutToggleCalls = 0;
const layoutRightbarWidths = [];
const storage = new Map();
const sidebarToggle = {
  disabled: false,
  getBoundingClientRect: () => ({ width: 28, height: 28, left: 12, top: 12, right: 40, bottom: 40 }),
  getAttribute: (name) => (name === 'aria-label' ? 'Collapse sidebar' : null),
  closest: () => null,
  click() {
    sidebarToggleClicks += 1;
    sidebarCollapsed = !sidebarCollapsed;
  },
};
const sandbox = {
  window: { __ModuleLoader__: { load(value) { definition = value; } }, innerWidth: 1280, innerHeight: 800,
    addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout,
    localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => { storage.set(key, String(value)); } } },
  console, setTimeout, clearTimeout, AbortController, Uint8Array, DataView, Promise, performance,
  btoa: (text) => Buffer.from(text, 'binary').toString('base64'),
  navigator: { mediaDevices: { getUserMedia: async () => { throw new Error('unused'); } } },
  document: {
    visibilityState: 'visible',
    documentElement: { setAttribute() {}, removeAttribute() {}, style: { values: {}, setProperty(name, value) { this.values[name] = value; }, removeProperty(name) { delete this.values[name]; } } },
    querySelector(selector) { return selector === '[data-sidebar-collapsed]' && sidebarCollapsed ? {} : null; },
    querySelectorAll(selector) { return selector === '[data-sidebar-toggle]' ? [sidebarToggle] : []; },
    addEventListener() {}, removeEventListener() {}, body: {},
  },
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: 'deep-dive/client.js' });
const plugin = definition.factory((id) => {
  if (id === 'react') return { createElement() { return {}; }, useSyncExternalStore() {}, useRef() {}, useCallback() {}, useEffect() {} };
  if (id === 'react-dom') return { createPortal(value) { return value; } };
  throw new Error('unexpected require ' + id);
});

const catalog = {
  providers: [{ id: 'p1', name: 'Local speech', location: 'host-local', languages: ['en'], preparation: { phase: 'ready' } }],
  selection: { mode: 'explicit', providerId: 'p1', language: 'en' },
};
const translate = (ns, key, params) => {
  const dictionary = ns === 'deepDive' ? plugin.__test.dictionaries.en : undefined;
  if (dictionary === undefined) return key;
  let value = dictionary[key] ?? key;
  if (params) for (const [name, replacement] of Object.entries(params)) value = value.replaceAll(`{${name}}`, String(replacement));
  return value;
};
const ctx = {
  locale: {
    register() { return () => {}; },
    bind(ns) { return (key, params) => translate(ns, key, params); },
  },
  effect(fn) { cleanups.push(fn()); },
  slots: {
    inject(name, fn) { fn(); },
    register(options) { registrations.push(options); return () => {}; },
  },
  inject(deps, callback) { injections.push({ deps, callback }); return { dispose() {} }; },
  get(name) {
    if (name === 'sessions') return { list: { getSnapshot: () => ({ ids: [], byId: {} }) }, retainInfo: () => ({ getSnapshot: () => ({ retainedBy: {} }) }), scope: () => undefined };
    if (name === 'layout') return { panelInfo: { getSnapshot: () => ({ activePanelId: null }) }, selectPanel() {}, toggleSidebar() { layoutToggleCalls += 1; }, panels: { setRightbar(px) { layoutRightbarWidths.push(px); } } };
    if (name === 'workspaces') return { list: { getSnapshot: () => ({ items: [] }) } };
    if (name === 'uiWorkspace' || name === 'pluginNavigation') return undefined;
    return undefined;
  },
  remote: { $stream() { return { [Symbol.asyncIterator]() { return { async next() { return { done: true, value: undefined }; } }; }, dispose: async () => {} }; } },
};
plugin.apply(ctx);
const overlay = registrations.find((entry) => entry.name === 'shell.overlay');
const toggle = registrations.find((entry) => entry.name === 'conversation.input.right');
const footer = registrations.find((entry) => entry.name === 'sidebar.footer.action');
assert.ok(overlay, 'shell.overlay registered');
assert.ok(toggle, 'conversation.input.right registered');
assert.ok(footer, 'sidebar.footer.action registered');
assert.equal(footer.order, 35);
assert.equal(overlay.locale, 'deepDive');
const runtime = overlay.inject().runtime;
assert.equal(typeof runtime.toggle, 'function');
assert.equal(injections.length, 1);
assert.deepEqual(JSON.parse(JSON.stringify(injections[0].deps)), ['remote.speech']);
runtime.toggle('session-1');
assert.equal(runtime.store.getSnapshot().active, true);
assert.equal(runtime.store.getSnapshot().phase, 'unavailable');
assert.equal(runtime.store.getSnapshot().voiceReady, false);
runtime.toggle('session-1');
assert.equal(runtime.store.getSnapshot().active, false);
assert.equal(runtime.store.getSnapshot().phase, 'idle');
(async () => {
  try {
    runtime.toggle('session-1');
    assert.equal(runtime.store.getSnapshot().active, true);
    const before = { ...runtime.getPointer() };

    await runtime.__test.routeTranscript('close sidebar');
    assert.equal(sidebarToggleClicks, 1);
    assert.equal(sidebarCollapsed, true);
    assert.equal(runtime.store.getSnapshot().message, 'Closed the sidebar.');
    assert.equal(runtime.store.getSnapshot().messageTone, 'ok');
    assert.deepEqual({ ...runtime.getPointer() }, { x: 26, y: 26 });
    assert.notDeepEqual({ ...runtime.getPointer() }, before);
    assert.equal(layoutToggleCalls, 0, 'the pointer clicks the sidebar control instead of toggling the service');

    await runtime.__test.routeTranscript('close sidebar');
    assert.equal(sidebarToggleClicks, 1, 'closing an already-closed sidebar must not open it');
    assert.equal(runtime.store.getSnapshot().message, 'The sidebar is already closed.');
    assert.equal(runtime.store.getSnapshot().messageTone, 'info');

    await runtime.__test.routeTranscript('open sidebar');
    assert.equal(sidebarToggleClicks, 2);
    assert.equal(sidebarCollapsed, false);
    assert.equal(runtime.store.getSnapshot().message, 'Opened the sidebar.');

    await runtime.__test.routeTranscript('open the sidebar');
    assert.equal(sidebarToggleClicks, 2);
    assert.equal(runtime.store.getSnapshot().message, 'The sidebar is already open.');

    runtime.setRightbarWidth(420, true);
    assert.equal(storage.get('dsh.deepDive.rightbarFullscreenWidth'), '420');
    assert.equal(sandbox.document.documentElement.style.values['--dd-rightbar-fullscreen-width'], '420px');
    runtime.resizeRightbar(360, false, true);
    assert.deepEqual(layoutRightbarWidths, [360]);
    assert.equal(storage.get('dsh.deepDive.rightbarFullscreenWidth'), '360');
    assert.equal(sandbox.document.documentElement.style.values['--dd-rightbar-fullscreen-width'], '360px');

    runtime.toggle('session-1');
    assert.equal(runtime.store.getSnapshot().active, false);
    let thrown;
    try { for (const cleanup of cleanups) if (typeof cleanup === 'function') cleanup(); }
    catch (error) { thrown = error; }
    assert.equal(thrown, undefined, thrown && thrown.stack);
    console.log('runtime smoke passed');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
})();
