# Security

## Supported versions

The current 1.x release is supported on DeepSeek Harness `^0.3.0-rc.2`.

## Reporting a vulnerability

Report vulnerabilities privately through this repository's **Security → Report a vulnerability** form. Do not open a public issue for a security report. Include the affected version, DSH version, reproduction steps, and any relevant logs with secrets removed.

## Security model

- Deep Dive is a Client plugin. Its Host entry is empty. It installs and runs inside the user's DeepSeek Harness profile.
- It has no third-party dependencies and no install scripts.
- It has no telemetry. The plugin does not add analytics, crash reporting, or remote logging.
- The microphone is requested only when the user turns Deep Dive on. Capture stops when the mode is turned off, the page is hidden, the microphone is interrupted, or the plugin is disabled.
- Deep Dive does not capture the screen and does not control the operating-system pointer, keyboard, or other applications. Its whale pointer is drawn over the DSH page, replaces cursor shapes with CSS while the plugin is enabled, and can activate DSH controls for the matched local commands.
- Recognition uses the provider selected in **Voice input**. A cloud provider receives the recording; a local provider runs on the Host machine.
- When an utterance is not a local navigation command, its transcript is sent to the active conversation through DSH's Conversation service. That turn uses the current agent's normal permissions, approvals, and tools.
- Local navigation uses DSH's own `pluginNavigation`, `uiWorkspace`, `workspaces`, and `layout` services and, for matched UI commands, clicks the visible DSH control when available. It does not read other applications' data.

To stop Deep Dive immediately, select **End** in the panel, say **stop listening**, press **Escape** while the panel has focus, or disable the plugin in Plugins. Disabling the plugin removes its microphone capture and overlay.
