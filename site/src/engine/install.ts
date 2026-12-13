import type { InstallStep, Os, Situation } from "./types";

/**
 * Official install commands and wording, rechecked against code.claude.com/docs/en/setup,
 * /troubleshoot-install and /terminal-guide on 12/12/2026.
 */
const INSTALLED = 'The words "Claude Code successfully installed!"';
const WELCOME =
  "The Claude Code welcome screen: its version at the top, then your folder, which must end with Claude (~/Claude), and a line where you type. A notice about MCP servers or a new model can show too: ignore it for now.";
/** Field test 13/12: a person typed claude alone and Claude started in the whole user folder. */
const EXACT_LINE = "Paste this exact line, not just claude: it makes your Claude folder and opens Claude inside it.";
const SILENT = "No message at all: that's normal.";
const WAIT = "Nothing moves while it downloads: leave the window open and wait.";
const LOGIN =
  "A browser window opens: log in with your Claude account (Pro, Max or Ultra: the free plan doesn't include Claude Code). If it asks how you want to log in, choose the Claude subscription, not the Console. Come back, and say yes when it asks if you trust this folder.";
const LOGIN_AGAIN = "If it asks you to log in or to trust this folder, say yes.";

/** How to paste in each terminal. */
const PASTE: Readonly<Record<Os, string>> = {
  mac: "Paste it with Cmd + V and press Enter.",
  windows: "Paste it with Ctrl + V (or a right-click) and press Enter.",
  linux: "Paste it with Ctrl + Shift + V and press Enter.",
};

/**
 * The installer puts Claude in ~/.local/bin and does not add that folder to the PATH itself (troubleshoot-install,
 * "Verify your PATH"): on a new computer the next step would answer "command not found". So everyone runs this line.
 * It writes the official line once (never twice), then applies it to the open window.
 */
function unixPath(file: string): string {
  return `grep -qs '.local/bin' ${file} || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${file}; source ${file}`;
}

/** Same idea on Windows: add the folder to the user PATH if it is missing, and to the open window. */
const WIN_PATH =
  "$b = \"$env:USERPROFILE\\.local\\bin\"; $p = [Environment]::GetEnvironmentVariable('PATH', 'User'); if (-not \"$p\".Contains($b)) { [Environment]::SetEnvironmentVariable('PATH', \"$p;$b\", 'User') }; $env:PATH += \";$b\"";

const PATH_NOTE = "The installer doesn't do it for you, and without it the next step can answer that claude is not found. Doing it twice is harmless.";

/** PowerShell 5.1 has no "&&": without "-ErrorAction Stop", a missing folder would start Claude in the whole user profile. */
const WIN_RETURN = "cd $HOME\\Claude -ErrorAction Stop; claude";
const UNIX_RETURN = "cd ~/Claude && claude";
const UNIX_START = "mkdir -p ~/Claude && cd ~/Claude && claude";
const WIN_START = `mkdir $HOME\\Claude -Force; ${WIN_RETURN}`;

/** The official line for macOS, Linux and WSL. */
const UNIX_INSTALL = "curl -fsSL https://claude.ai/install.sh | bash";
/** Ubuntu ships wget but not curl. The official script accepts both, so this line fetches it with whichever is there. */
const LINUX_INSTALL = `if command -v curl >/dev/null; then ${UNIX_INSTALL}; else wget -qO- https://claude.ai/install.sh | bash; fi`;

const OPEN: Readonly<Record<Os, InstallStep>> = {
  mac: {
    title: "Open the Terminal",
    command: null,
    note: "Press Cmd + Space, type Terminal, press Enter.",
    expect: "A window with a blinking cursor: this is where you paste commands.",
    optional: false,
  },
  windows: {
    title: "Open PowerShell",
    command: null,
    note: "Press the Windows key, type PowerShell, press Enter.",
    expect: "A window whose line starts with PS C:\\Users\\ and your name.",
    optional: false,
  },
  linux: {
    title: "Open a terminal",
    command: null,
    note: "Press Ctrl + Alt + T. If nothing opens, look for Terminal in your apps.",
    expect: "A window with a blinking cursor: this is where you paste commands.",
    optional: false,
  },
};

function unix(os: "mac" | "linux"): readonly InstallStep[] {
  const mac = os === "mac";
  return [
    OPEN[os],
    {
      title: "Install Claude Code",
      command: mac ? UNIX_INSTALL : LINUX_INSTALL,
      note: `${PASTE[os]} ${WAIT}`,
      expect: INSTALLED,
      optional: false,
    },
    {
      title: `Tell your ${mac ? "Terminal" : "terminal"} where Claude lives`,
      command: unixPath(mac ? "~/.zshrc" : "~/.bashrc"),
      note: `${PASTE[os]} ${PATH_NOTE}`,
      expect: SILENT,
      optional: false,
    },
    {
      title: "Start Claude in its own folder",
      command: UNIX_START,
      note: `${EXACT_LINE} ${PASTE[os]} ${LOGIN}`,
      expect: WELCOME,
      optional: false,
    },
  ];
}

function gitStep(required: boolean): InstallStep {
  return {
    title: required ? "Install Git (your tools need it)" : "Recommended: install Git",
    command: "winget install --id Git.Git -e --source winget",
    note: `${required ? "" : "Claude works without it, but better with it. "}${PASTE.windows} If Windows asks to allow changes, click Yes. If it asks a yes or no question, type Y and press Enter.`,
    expect: "The line starting with PS comes back when it's done.",
    optional: !required,
  };
}

function windows(needsGit: boolean): readonly InstallStep[] {
  return [
    OPEN.windows,
    gitStep(needsGit),
    {
      title: "Install Claude Code",
      command: "irm https://claude.ai/install.ps1 | iex",
      note: `${PASTE.windows} ${WAIT}`,
      expect: INSTALLED,
      optional: false,
    },
    {
      title: "Tell Windows where Claude lives",
      command: WIN_PATH,
      note: `${PASTE.windows} ${PATH_NOTE}`,
      expect: SILENT,
      optional: false,
    },
    {
      title: "Start Claude in its own folder",
      command: WIN_START,
      note: `Close PowerShell and open it again first. ${EXACT_LINE} ${LOGIN}`,
      expect: WELCOME,
      optional: false,
    },
  ];
}

/** Native installs update themselves at start-up; after a long break this takes the new version now (code.claude.com/docs/en/setup, 11/12/2026). */
function updateStep(os: Os): InstallStep {
  return {
    title: "Update Claude Code",
    command: "claude update",
    note: `${PASTE[os]} Claude Code updates itself, but after a long break this gets the new version right away.`,
    expect: "A line saying Claude Code is up to date, or that it was updated.",
    optional: false,
  };
}

function startStep(os: Os): InstallStep {
  return {
    title: "Start Claude in its own folder",
    command: startCommand(os),
    note: `${EXACT_LINE} ${PASTE[os]} ${LOGIN_AGAIN}`,
    expect: WELCOME,
    optional: false,
  };
}

function backStep(os: Os): InstallStep {
  return {
    title: "Open your Claude folder",
    command: returnCommand(os),
    note: `${PASTE[os]} It opens Claude in the folder Startite made for you, with your notes. ${LOGIN_AGAIN}`,
    expect: WELCOME,
    optional: false,
  };
}

/**
 * Steps for one computer. `needsGit` = a picked tool is installed with Git (GitHub, the skill packs): on Windows the Git step stops being optional.
 * "installed" skips the installer; "update" also skips the new folder and goes back into the existing one.
 */
export function installSteps(os: Os, needsGit = false, situation: Situation = "fresh"): readonly InstallStep[] {
  if (situation === "fresh") return os === "windows" ? windows(needsGit) : unix(os);
  const git = os === "windows" && needsGit ? [gitStep(true)] : [];
  const last = situation === "installed" ? startStep(os) : backStep(os);
  return [OPEN[os], ...git, updateStep(os), last];
}

/** The first-day line: makes the Claude folder and opens Claude inside it. */
export function startCommand(os: Os): string {
  return os === "windows" ? WIN_START : UNIX_START;
}

/** The one line that brings the person back to Claude, in their Claude folder, another day. */
export function returnCommand(os: Os): string {
  return os === "windows" ? WIN_RETURN : UNIX_RETURN;
}

/** The name of the window where commands are pasted, and of the computer, as the page and the notes say them. */
export const SHELL_NAME: Readonly<Record<Os, string>> = { mac: "Terminal", windows: "PowerShell", linux: "Terminal" };
export const OS_NAME: Readonly<Record<Os, string>> = { mac: "Mac", windows: "Windows", linux: "Linux" };
