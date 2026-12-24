# Deep Dive

**Talk to DeepSeek Harness. It opens, navigates, and hands the real work to your agent.**

Deep Dive is a voice layer for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). It is a local DSH plugin: it reuses the **Voice input** plugin's speech service, replaces the pointer with a DeepSeek whale whenever it is enabled, understands common commands locally before deciding what to do, uses the whale cursor to click the matching DSH control for supported UI commands, and sends everything else to the current conversation.

- [Repository](https://github.com/mechseiko/dsh-deep-dive)
- [Issues](https://github.com/mechseiko/dsh-deep-dive/issues)
- [Landing page](https://dshdeepdive.vercel.app)
- [Full command and privacy notes](docs/DETAIL.md)

Deep Dive is an unofficial community plugin. It is not affiliated with or endorsed by DeepSeek or OpenAI. The whale mark is taken from the DSH FishLogo geometry under the MIT license; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## What it does

- Adds a whale button to the composer and, in the expanded sidebar, a whale launcher that works from Plugins and Settings too.
- Replaces cursor shapes inside the DSH window with a DeepSeek whale whenever Deep Dive is enabled.
- Keeps the right sidebar width adjustable with a visible drag grip on the panel's left edge, at normal and zoomed/fullscreen widths.
- Shows a compact overlay with live voice status, the speech provider, the last transcript, and the result.
- Handles common navigation commands deterministically without a model call; sidebar, Plugins, Settings, New session, and scroll commands also drive the whale cursor.
- Recognizes polite phrasing such as “could you close the sidebar?” locally, so known navigation commands do not become agent turns.
- Sends anything else as a normal user message to the current conversation, where the agent uses its ordinary tools and permissions.
- Stops capture when the mode is turned off, the page is hidden, the provider becomes unavailable, or the plugin is disabled.

## Requirements

- DeepSeek Harness `^0.3.0-rc.2`.
- The **Voice input** bundle installed and enabled. Deep Dive reads its selected speech provider and language and uses the same speech Remote.
- Microphone access for the browser/Desktop app.
- An open conversation for composer activation. The sidebar launcher can start the mode from other views; an agent fallback command needs a conversation.

## Install

Open **Plugins → Add plugin → Install a third-party plugin** in DSH.

**From GitHub**

Enter the repository address:

```text
https://github.com/mechseiko/dsh-deep-dive
```

**From npm**

Install from [npm](https://www.npmjs.com/package/@mechseiko/dsh-deep-dive), or enter the package name:

```text
@mechseiko/dsh-deep-dive
```

**From a local checkout**

Enter the absolute path to this folder. After installation, keep **Voice input** enabled and switch **Deep Dive** on in Plugins if it is not already enabled.

## Use it

1. Open a conversation, or start Deep Dive from the whale button in the expanded sidebar footer.
2. Select the whale button. The voice HUD appears.
3. Speak a command. Deep Dive ends the utterance after about a second of silence.
4. Say **stop listening**, select **End**, or press **Escape** while the overlay has focus to turn the mode off.

The overlay shows the transcript, speech provider, and result. If the speech provider is not ready, it offers a shortcut to Voice input.

Drag the Deep Dive grip on the left edge of the right sidebar to widen or narrow it. When zooming in makes DSH fill the window with the sidebar, the grip resizes that panel; at normal widths it moves the rightbar divider.

## Local commands

These run inside DSH without a model call. Deep Dive tries them before agent fallback; polite lead-ins such as “could you…”, “would you mind…”, “please…”, and “take me to…” are understood.

| Say | Result |
| --- | --- |
| `open plugins` | Opens the Plugins list |
| `open plugin <name>` | Opens that bundle's details |
| `open settings` | Opens Settings |
| `open voice settings` | Opens Voice input bundle details |
| `updates` / `open plugin updates` | Opens Plugins to check plugin updates |
| `new session` | Starts a new session in the current workspace |
| `open workspace <name>` | Opens that workspace's blank session |
| `open chat` / `back to chat` | Returns to the conversation |
| `open sidebar` / `close sidebar` | Opens or closes the sidebar; the whale cursor moves to the sidebar control and clicks it |
| `toggle sidebar` | Toggles the sidebar |
| `scroll up` / `scroll down` | Scrolls the conversation |
| `scroll to top` / `scroll to bottom` | Jumps the conversation |
| `stop listening` | Ends Deep Dive |

For sidebar open/close, Plugins (including updates), Settings, and New session, Deep Dive animates the whale cursor to the DSH control and clicks it. Scroll commands move the cursor into the conversation before scrolling. If a control is not visible, the command still falls back to DSH's navigation services. Recognized local commands are never sent to the agent.

Any other sentence is sent to the current conversation as an ordinary user message. Deep Dive does not add hidden instructions to that message, and it does not replace or clear a composer draft.

## Privacy and security

Deep Dive has no telemetry and adds no analytics or remote logging. Its Host entry is empty, it has no third-party dependencies, and it has no install scripts.

- Microphone capture starts only when you turn Deep Dive on and stops when the mode is off, the page is hidden, or the plugin is disabled.
- Recognition uses the provider selected in Voice input. A cloud provider receives the recording; a local provider runs on the Host machine.
- Deep Dive does not stream the screen. Its pointer is drawn over the DSH page with CSS and can animate to and click local DSH controls. It does not move the operating-system pointer or control other apps.
- A non-local utterance becomes a normal agent turn in the current conversation and inherits that session's tools, approvals, and access.
- Deep Dive uses the system-default microphone rather than a saved Voice input device.

See [SECURITY.md](SECURITY.md) for the full security model and reporting instructions.

## Limits

- DSH-only. It is not a desktop automation agent and cannot use apps outside DeepSeek Harness.
- Cursor actions are limited to the local commands listed above; it does not click arbitrary controls.
- Uses the system-default microphone; the selected provider and language come from Voice input.
- Handles one utterance at a time and resumes listening after each command.
- Requires Voice input for recognition.
- The cursor replacement covers native text and resize cursor shapes whenever Deep Dive is enabled.

## Development

- Host entry: `index.js` (empty; the behavior is browser-side).
- Client entry: `client.js`, loaded as `@mechseiko/dsh-deep-dive` by the DSH Client module loader.
- Slots: `shell.overlay` for the Deep Dive layer, `conversation.input.right` for the composer button, and `sidebar.footer.action` for the expanded-sidebar launcher.
- Speech: follows the `remote.speech` readiness stream and sends recordings through `remote.speech.transcribe`.
- Navigation: `pluginNavigation`, `uiWorkspace`, `workspaces`, and `layout`; sidebar, Plugins, Settings, and New session clicks use the visible DSH controls when available.
- Cursor actions: a `requestAnimationFrame` pointer path moves the whale overlay; matched local actions click the DSH button and fall back to the navigation services.
- Agent fallback: `ctx.sessions.scope(sessionId).get('conversation').send(text)`.
- No build step and no third-party dependencies.

Run the tests from this directory:

```powershell
npm test
```

## License and attribution

Deep Dive is released under the [MIT License](LICENSE). The whale geometry is from DSH's `@deepseek-ai/dsh-client-ui-primitives` FishLogo component; its MIT notice is preserved in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
