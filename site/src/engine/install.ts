import type { InstallStep, Os } from "./types";

/**
 * Official install commands and wording, rechecked against code.claude.com/docs/en/setup
 * and /terminal-guide on 09/12/2026.
 */
const INSTALLED = 'The words "Claude Code successfully installed!"';
const WELCOME = "The Claude Code welcome screen: its version and your folder at the top, and a line where you type.";
const SILENT = "No message at all: that's normal.";
const WAIT = "Nothing moves while it downloads: leave the window open and wait.";
const LOGIN =
  "A browser window opens: log in with your Claude account (Pro, Max or Ultra: the free plan doesn't include Claude Code). If it asks how you want to log in, choose the Claude subscription, not the Console. Come back, and say yes when it asks if you trust this folder.";

/** PowerShell 5.1 has no "&&": without "-ErrorAction Stop", a missing folder would start Claude in the whole user profile. */
const WIN_RETURN = "cd $HOME\\Claude -ErrorAction Stop; claude";

const MAC_PASTE = "Paste it with Cmd + V and press Enter.";
const WIN_PASTE = "Paste it with Ctrl + V (or a right-click) and press Enter.";

const MAC: readonly InstallStep[] = [
  {
    title: "Open the Terminal",
    command: null,
    note: "Press Cmd + Space, type Terminal, press Enter.",
    expect: "A window with a blinking cursor: this is where you paste commands.",
    optional: false,
  },
  {
    title: "Install Claude Code",
    command: "curl -fsSL https://claude.ai/install.sh | bash",
    note: `${MAC_PASTE} ${WAIT}`,
    expect: INSTALLED,
    optional: false,
  },
  {
    title: "Start Claude in its own folder",
    command: "mkdir -p ~/Claude && cd ~/Claude && claude",
    note: `Open a new Terminal window first (Cmd + N), then paste the line. ${LOGIN}`,
    expect: WELCOME,
    optional: false,
  },
  {
    title: 'Only if the step above said "command not found: claude"',
    command: "echo 'export PATH=\"$HOME/.local/bin:$PATH\"' >> ~/.zshrc && source ~/.zshrc",
    note: "Tells your terminal where Claude lives. You do it once, then paste the line of the step above again.",
    expect: SILENT,
    optional: true,
  },
];

function gitStep(required: boolean): InstallStep {
  return {
    title: required ? "Install Git (GitHub needs it)" : "Recommended: install Git",
    command: "winget install --id Git.Git -e --source winget",
    note: `${required ? "" : "Claude works without it, but better with it. "}${WIN_PASTE} If Windows asks to allow changes, click Yes. If it asks a yes or no question, type Y and press Enter.`,
    expect: "The line starting with PS comes back when it's done.",
    optional: !required,
  };
}

function windows(needsGit: boolean): readonly InstallStep[] {
  return [
    {
      title: "Open PowerShell",
      command: null,
      note: "Press the Windows key, type PowerShell, press Enter.",
      expect: "A window whose line starts with PS C:\\Users\\ and your name.",
      optional: false,
    },
    gitStep(needsGit),
    {
      title: "Install Claude Code",
      command: "irm https://claude.ai/install.ps1 | iex",
      note: `${WIN_PASTE} ${WAIT}`,
      expect: INSTALLED,
      optional: false,
    },
    {
      title: "Start Claude in its own folder",
      command: `mkdir $HOME\\Claude -Force; ${WIN_RETURN}`,
      note: `Close PowerShell and open it again first, then paste the line. ${LOGIN}`,
      expect: WELCOME,
      optional: false,
    },
    {
      title: 'Only if the step above said "claude is not recognized"',
      command:
        "$p = [Environment]::GetEnvironmentVariable('PATH', 'User'); [Environment]::SetEnvironmentVariable('PATH', \"$p;$env:USERPROFILE\\.local\\bin\", 'User')",
      note: "Tells Windows where Claude lives. Close PowerShell, open it again, and paste the line of the step above once more.",
      expect: SILENT,
      optional: true,
    },
  ];
}

/** Install steps for one computer. `needsGit` = a picked tool requires Git (GitHub does): on Windows the Git step stops being optional. */
export function installSteps(os: Os, needsGit = false): readonly InstallStep[] {
  return os === "mac" ? MAC : windows(needsGit);
}

/** The one line that brings the person back to Claude, in their Claude folder, another day. */
export function returnCommand(os: Os): string {
  return os === "mac" ? "cd ~/Claude && claude" : WIN_RETURN;
}
