import type { InstallStep, Os } from "./types";

/** Official install commands, checked in the handbook on 05/11/2026 (code.claude.com/docs/en/setup). */
const LOGIN_NOTE =
  "A browser window opens: log in with your Claude account (Pro or Max: the free plan doesn't include Claude Code), come back, and say yes when it asks if you trust this folder.";

const MAC: readonly InstallStep[] = [
  { title: "Open the Terminal", command: null, note: "Press Cmd + Space, type Terminal, press Enter.", optional: false },
  {
    title: "Install Claude Code",
    command: "curl -fsSL https://claude.ai/install.sh | bash",
    note: "Paste it, press Enter, wait about a minute.",
    optional: false,
  },
  {
    title: "Only if it says \"claude: command not found\" later",
    command: "echo 'export PATH=\"$HOME/.local/bin:$PATH\"' >> ~/.zshrc && source ~/.zshrc",
    note: "Tells your terminal where Claude lives. You do it once.",
    optional: true,
  },
  { title: "Start Claude in its own folder", command: "mkdir -p ~/Claude && cd ~/Claude && claude", note: LOGIN_NOTE, optional: false },
];

const WINDOWS: readonly InstallStep[] = [
  { title: "Open PowerShell", command: null, note: "Press the Windows key, type PowerShell, press Enter.", optional: false },
  {
    title: "Recommended: install Git",
    command: "winget install --id Git.Git -e --source winget",
    note: "Claude works without it, but better with it. Close and reopen PowerShell afterwards.",
    optional: true,
  },
  {
    title: "Install Claude Code",
    command: "irm https://claude.ai/install.ps1 | iex",
    note: "Paste it, press Enter, wait about a minute.",
    optional: false,
  },
  {
    title: "Only if it says \"claude is not recognized\" later",
    command:
      "$p = [Environment]::GetEnvironmentVariable('PATH', 'User'); [Environment]::SetEnvironmentVariable('PATH', \"$p;$env:USERPROFILE\\.local\\bin\", 'User')",
    note: "Tells Windows where Claude lives. Then close and reopen PowerShell.",
    optional: true,
  },
  { title: "Start Claude in its own folder", command: "mkdir $HOME\\Claude -Force; cd $HOME\\Claude; claude", note: LOGIN_NOTE, optional: false },
];

export function installSteps(os: Os): readonly InstallStep[] {
  return os === "mac" ? MAC : WINDOWS;
}
