# Deep dive

Deep Dive is a voice-first way to operate the DeepSeek Harness app. Turn it on from the whale button beside the composer controls or from the whale button in the expanded sidebar footer, then talk. The pointer inside the DSH window is replaced by a DeepSeek whale pointer whenever Deep Dive is enabled. For local UI commands it can move that whale to the relevant DSH control and click it.

Deep Dive does not start a second speech recognizer. It uses the same Voice input plugin, speech providers, and selected language. Enable **Voice input** first; if recognition is not ready, the Deep Dive panel offers a shortcut to Voice input settings.

## Use it

1. Open a conversation, or use the expanded-sidebar whale button from any view.
2. Select the whale button. Deep Dive asks for microphone access and starts listening.
3. Speak a command. Deep Dive detects the end of the utterance, transcribes it with the Voice input provider, matches local intents first, and then either handles the command or sends an unmatched sentence to the agent in the current conversation.
4. Select **End**, say **stop listening**, or press **Escape** while the Deep Dive panel has focus to turn the mode off and release the microphone.

An utterance finishes after about a second of silence. While listening, the panel shows what you said, the provider in use, and what happened next. If the recording or transcript is empty, the panel says so instead of leaving stale text. Deep Dive pauses capture while the DSH page is hidden and resumes when the page is visible again.

## Right sidebar sizing

DSH presents the right sidebar fullscreen when its frame is narrower than 768 px, which browser zoom can trigger. Deep Dive adds a visible drag grip to the panel's left edge in both normal and fullscreen presentations. At normal widths the grip moves the rightbar divider; in fullscreen it decides how much of the window the panel occupies. The fullscreen width is remembered for later sessions.

## Local commands

These commands are handled inside DSH without a model call. Deep Dive normalizes case, punctuation, polite lead-ins (“could you…”, “would you mind…”, “please…”, “take me to…”), and common speech-recognition spacing such as “side bar” before matching. If a local command is recognized, it is not also sent to the agent.

| Say | Result |
| --- | --- |
| `open plugins` | Opens the Plugins list |
| `open plugin <name>` | Opens that bundle's details, for example `open plugin Voice input` |
| `open settings` | Opens Settings |
| `open voice settings` | Opens the Voice input bundle details |
| `updates` / `open plugin updates` | Opens Plugins to check plugin updates |
| `new session` | Starts a new session in the current workspace |
| `open workspace <name>` | Opens that workspace's blank session |
| `open chat` / `back to chat` | Returns to the conversation |
| `open sidebar` / `close sidebar` | Opens or closes the sidebar; the whale cursor moves to the sidebar control and clicks it |
| `toggle sidebar` | Toggles the sidebar |
| `scroll up` / `scroll down` | Scrolls the conversation |
| `scroll to top` / `scroll to bottom` | Jumps the conversation |
| `stop listening` | Ends Deep Dive |

For sidebar open/close, Plugins (including updates), Settings, and New session, Deep Dive animates the whale cursor to a visible DSH control and clicks it. Scroll commands move the whale into the conversation before scrolling. If the control is not visible, the command falls back to DSH's navigation services.

Only unmatched sentences are sent as normal user messages through the harness Conversation service. The view returns to the conversation so the work is visible. The agent there then does the work with its ordinary tools. The message does not replace or clear a draft in the composer.

## Voice, privacy, and limits

- Recognition uses the provider and language currently selected in **Voice input**. A cloud provider sends the recording to that provider exactly as Voice input does; a local provider runs on the host machine. Deep Dive captures from the system-default microphone rather than the microphone device saved in Voice input.
- Deep Dive captures only while it is active and the page is visible. It does not stream the screen.
- Common navigation commands are matched deterministically and locally before the agent fallback. Unrecognized sentences become ordinary agent turns, which use model tokens and the current session's context.
- One utterance is handled at a time. Listening resumes after the command has been dispatched.
- The whale pointer is drawn inside the DSH page and can animate to and click local DSH controls. It does not open a second browser, move the operating-system pointer, or operate apps outside DSH. While Deep Dive is enabled, the replacement pointer also covers native text and resize cursor shapes.
- Deep Dive pauses when the page is hidden, when the speech provider becomes unavailable, and when the plugin is disabled. A permission denial needs **Retry** after access is allowed.
- Deep Dive is a DSH-only client plugin. It requires the Voice input bundle and does not work in other applications.

## Notes

The whale mark comes from DeepSeek's official FishLogo geometry shipped with DSH. Deep Dive is an independent, unofficial community plugin, not an OpenAI Skydive client, and is not affiliated with or endorsed by DeepSeek or OpenAI. Source and issues: [github.com/mechseiko/dsh-deep-dive](https://github.com/mechseiko/dsh-deep-dive).
