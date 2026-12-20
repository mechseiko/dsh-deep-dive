# Deep dive

Deep Dive is a voice-first way to operate the DeepSeek Harness app. Turn it on from the whale button beside the composer controls or from the whale button in the expanded sidebar footer, then talk. The pointer inside the DSH window is replaced by a DeepSeek whale pointer while Deep Dive is on.

Deep Dive does not start a second speech recognizer. It uses the same Voice input plugin, speech providers, and selected language. Enable **Voice input** first; if recognition is not ready, the Deep Dive panel offers a shortcut to Voice input settings.

## Use it

1. Open a conversation, or use the expanded-sidebar whale button from any view.
2. Select the whale button. Deep Dive asks for microphone access and starts listening.
3. Speak a command. Deep Dive detects the end of the utterance, transcribes it with the Voice input provider, and then either handles it locally or sends it to the agent in the current conversation.
4. Select **End**, say **stop listening**, or press **Escape** while the Deep Dive panel has focus to turn the mode off and release the microphone.

An utterance finishes after about a second of silence. While listening, the panel shows what you said, the provider in use, and what happened next. If the recording or transcript is empty, the panel says so instead of leaving stale text. Deep Dive pauses capture while the DSH page is hidden and resumes when the page is visible again.

## Local commands

These commands are handled inside DSH without a model call:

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
| `toggle sidebar` | Shows or hides the sidebar |
| `scroll up` / `scroll down` | Scrolls the conversation |
| `scroll to top` / `scroll to bottom` | Jumps the conversation |
| `stop listening` | Ends Deep Dive |

Any other sentence is sent as a normal user message to the current conversation through the harness Conversation service. The view returns to the conversation so the work is visible. The agent there then does the work with its ordinary tools. The message does not replace or clear a draft in the composer.

## Voice, privacy, and limits

- Recognition uses the provider and language currently selected in **Voice input**. A cloud provider sends the recording to that provider exactly as Voice input does; a local provider runs on the host machine. Deep Dive captures from the system-default microphone rather than the microphone device saved in Voice input.
- Deep Dive captures only while it is active and the page is visible. It does not stream the screen.
- Common navigation commands are deterministic and local. Unrecognized sentences become ordinary agent turns, which use model tokens and the current session's context.
- One utterance is handled at a time. Listening resumes after the command has been dispatched.
- The whale pointer is drawn inside the DSH page. It does not open a second browser, move the operating-system pointer, or operate apps outside DSH. While Deep Dive is on, the replacement pointer also covers native text and resize cursor shapes.
- Deep Dive pauses when the page is hidden, when the speech provider becomes unavailable, and when the plugin is disabled. A permission denial needs **Retry** after access is allowed.
- Deep Dive is a DSH-only client plugin. It requires the Voice input bundle and does not work in other applications.

## Notes

The whale mark comes from DeepSeek's official FishLogo geometry shipped with DSH. Deep Dive is an independent, unofficial community plugin, not an OpenAI Skydive client, and is not affiliated with or endorsed by DeepSeek or OpenAI. Source and issues: [github.com/mechseiko/dsh-deep-dive](https://github.com/mechseiko/dsh-deep-dive).
