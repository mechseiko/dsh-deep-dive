# Contributing to Deep Dive

Thanks for helping improve Deep Dive. This project is deliberately small: a Client-only DSH plugin with no third-party runtime dependencies.

## Set up

Requirements:

- Node.js 22 or newer
- DeepSeek Harness `^0.3.0-rc.2` for manual testing
- The **Voice input** bundle enabled in the test profile

Run the tests from this directory:

```powershell
npm test
```

Install this working copy for manual testing from DSH: **Plugins → Add plugin → Install a third-party plugin**, then enter the absolute path to this checkout.

## What to keep true

- The Host half stays empty unless there is a strong reason to change it.
- Navigation commands stay local. Only non-local utterances go to the active conversation.
- The plugin keeps using the Voice input speech service rather than adding a second recognizer.
- The microphone is off when the mode is off, when the page is hidden, and when the plugin is disabled.
- The plugin adds no telemetry, remote logging, or network calls of its own.
- UI copy belongs in the locale dictionaries in `client.js`; both English and Chinese dictionaries must stay in sync.
- New navigation commands need parser tests, user-facing result copy, and a note in `docs/DETAIL.md`.
- Do not commit `.npmrc`, tokens, `.env` files, session logs, screenshots with personal data, or local workspace paths.

## Pull requests

- Describe what changed and why.
- Include the test output.
- If you tested in DSH, name the DSH version and the speech provider you used.
- Keep changes focused. Security-sensitive changes should explain their data flow.

By contributing, you agree that your contributions are licensed under the MIT License in [LICENSE](LICENSE).
