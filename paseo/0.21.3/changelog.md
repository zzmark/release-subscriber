## 0.21.3 - 2026-12-13

- **Reopen closed tabs:** Cmd/Ctrl+Shift+T reopens the last tab you closed, and closing an agent tab shows an Undo toast. New terminal moved to Ctrl+Shift+`. ([#13152](https://github.com/getpaseo/paseo/pull/13152))
- **Unarchive from any tab:** Command Center now shows your latest archived workspaces under All and Workspaces, every archived row has an Unarchive button, and Cmd/Ctrl+Y opens Archived. ([#13176](https://github.com/getpaseo/paseo/pull/13176))
- **Smaller Android app:** The Android app download is about 37 MB smaller. ([#13167](https://github.com/getpaseo/paseo/pull/13167) by @luoph, @RRD-dev)

<details>
<summary>All changes</summary>

### Improved

- Showed a running turn as flat rows and folded it into its summary only when the turn ends ([#13166](https://github.com/getpaseo/paseo/pull/13166))
- Showed archived workspaces and agents in Command Center without waiting for each host to reply ([#13165](https://github.com/getpaseo/paseo/pull/13165))
- Stopped downloading the provider and model catalog again when a new worktree uses a catalog the app already has ([#13159](https://github.com/getpaseo/paseo/pull/13159))

### Changed

- Changed dictation to let the speech provider detect the language when no dictation language is set ([#13122](https://github.com/getpaseo/paseo/pull/13122) by @fidelix)

### Plugins

- Fixed `useComposer()` and `useComposers({ agentId })` returning different objects for the same composer ([#13168](https://github.com/getpaseo/paseo/pull/13168))

### Fixed

- Fixed finished turns staying expanded when you scrolled up while the agent worked ([#13150](https://github.com/getpaseo/paseo/pull/13150))
- Fixed archived results in Command Center moving under the cursor while you type ([#13151](https://github.com/getpaseo/paseo/pull/13151))
- Fixed the Command Center highlight flashing off on each keystroke ([#13145](https://github.com/getpaseo/paseo/pull/13145))
- Fixed the subagents popover showing raw model IDs for a moment when it opens ([#13155](https://github.com/getpaseo/paseo/pull/13155))
- Fixed desktop messages failing to send when the file of one attached image is missing ([#13115](https://github.com/getpaseo/paseo/pull/13115))
- Fixed New workspace creating a second workspace and agent when reopened while the first creation is still running ([#13077](https://github.com/getpaseo/paseo/pull/13077) by @jasonhnd)
- Fixed the Agent finished alert firing while a lead agent still waits for its subagents ([#13128](https://github.com/getpaseo/paseo/pull/13128) by @TheUnlimited64)
- Fixed voice mode cutting off spoken replies longer than 60 seconds on Claude Code and Pi ([#13137](https://github.com/getpaseo/paseo/pull/13137))
- Fixed Codex turns and chat history failing with "Maximum call stack size exceeded" on large generated images ([#13136](https://github.com/getpaseo/paseo/pull/13136) by @m8928)
- Fixed Grok background task reminders and other hidden ACP prompts showing as user messages ([#9456](https://github.com/getpaseo/paseo/pull/9456) by @luoph, @RRD-dev)
- Fixed `paseo terminal send-keys` over an `ssh://` host reporting keys as sent when the terminal never received them ([#13148](https://github.com/getpaseo/paseo/pull/13148))

</details>
