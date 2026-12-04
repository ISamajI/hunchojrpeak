---
tags: [onboarding, mac, setup, ronnie]
---
# Mac dev setup

The ten-minute path from a fresh MacBook to a working Claude + web-dev machine. Full interactive version: `outputs/project-get-ronnie-started.html`.

1. Accounts: Claude (Pro or Max, needed for Claude Code) and GitHub with two-factor on.
2. Claude for Mac: https://claude.ai/download
3. Homebrew: https://brew.sh (run the two "Next steps" lines it prints).
4. Toolkit: `brew install git gh node` and `brew install --cask visual-studio-code obsidian google-chrome github rectangle`
5. Claude Code: `curl -fsSL https://claude.ai/install.sh | bash`, then a new Terminal window and `claude --version`.
6. GitHub login: `gh auth login` (browser flow), `gh auth setup-git`, set `user.name` and `user.email`.
7. Obsidian vault with `raw`, `wiki`, `outputs`. See [[obsidian-vault-structure]].
8. Connectors and plugins. See [[claude-agents-connectors-skills]].

Next: [[claude-code-basics]], [[claude-prompting-tips]], [[project-get-ronnie-started]]
