---
tags: [claude-code, reference]
---
# Claude Code basics

Claude Code is the agent that edits files and runs commands. Always `cd` into the project before running `claude`.

| Type | Does |
|---|---|
| `claude -c` | Continue last conversation |
| `/init` | Write CLAUDE.md for the project |
| Shift+Tab | Cycle modes (normal, auto-accept edits, plan) |
| Esc / Esc Esc | Stop / rewind to an earlier message |
| `@file` | Point at a specific file |
| `/clear`, `/compact` | Fresh conversation / shrink a long one |
| `/model`, `/plugin` | Switch model / browse plugins |
| `!cmd` | Run a shell command yourself |

The work loop: ask, look, correct, commit. See [[claude-prompting-tips]] and [[git-and-github-basics]].
