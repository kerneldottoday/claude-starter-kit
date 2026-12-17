import { INSTALL_EN, type InstallWords } from "./installWords";
import type { InstallStep, Os, Situation } from "./types";

/**
 * Official install commands, rechecked against code.claude.com/docs/en/setup,
 * /troubleshoot-install and /terminal-guide on 12/12/2026. The sentences around them are in installWords.ts.
 */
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

/** PowerShell 5.1 has no "&&": without "-ErrorAction Stop", a missing folder would start Claude in the whole user profile. */
const WIN_RETURN = "cd $HOME\\Claude -ErrorAction Stop; claude";
const UNIX_RETURN = "cd ~/Claude && claude";
const UNIX_START = "mkdir -p ~/Claude && cd ~/Claude && claude";
const WIN_START = `mkdir $HOME\\Claude -Force; ${WIN_RETURN}`;

/** The official line for macOS, Linux and WSL. */
const UNIX_INSTALL = "curl -fsSL https://claude.ai/install.sh | bash";
/** Ubuntu ships wget but not curl. The official script accepts both, so this line fetches it with whichever is there. */
const LINUX_INSTALL = `if command -v curl >/dev/null; then ${UNIX_INSTALL}; else wget -qO- https://claude.ai/install.sh | bash; fi`;

function openStep(os: Os, w: InstallWords): InstallStep {
  return { ...w.open[os], command: null, optional: false };
}

function unix(os: "mac" | "linux", w: InstallWords): readonly InstallStep[] {
  const mac = os === "mac";
  return [
    openStep(os, w),
    { title: w.installTitle, command: mac ? UNIX_INSTALL : LINUX_INSTALL, note: `${w.paste[os]} ${w.wait}`, expect: w.installed, optional: false },
    { title: w.whereTitle[os], command: unixPath(mac ? "~/.zshrc" : "~/.bashrc"), note: `${w.paste[os]} ${w.pathNote}`, expect: w.silent, optional: false },
    { title: w.startTitle, command: UNIX_START, note: `${w.exactLine} ${w.paste[os]} ${w.login}`, expect: w.welcome, optional: false },
  ];
}

function gitStep(required: boolean, w: InstallWords): InstallStep {
  return {
    title: required ? w.gitRequired : w.gitRecommended,
    command: "winget install --id Git.Git -e --source winget",
    note: `${required ? "" : `${w.gitWithout} `}${w.paste.windows} ${w.gitNote}`,
    expect: w.gitExpect,
    optional: !required,
  };
}

function windows(needsGit: boolean, w: InstallWords): readonly InstallStep[] {
  return [
    openStep("windows", w),
    gitStep(needsGit, w),
    { title: w.installTitle, command: "irm https://claude.ai/install.ps1 | iex", note: `${w.paste.windows} ${w.wait}`, expect: w.installed, optional: false },
    { title: w.whereTitle.windows, command: WIN_PATH, note: `${w.paste.windows} ${w.pathNote}`, expect: w.silent, optional: false },
    { title: w.startTitle, command: WIN_START, note: `${w.reopen} ${w.exactLine} ${w.login}`, expect: w.welcome, optional: false },
  ];
}

/** Native installs update themselves at start-up; after a long break this takes the new version now (code.claude.com/docs/en/setup, 11/12/2026). */
function updateStep(os: Os, w: InstallWords): InstallStep {
  return { title: w.updateTitle, command: "claude update", note: `${w.paste[os]} ${w.updateNote}`, expect: w.updateExpect, optional: false };
}

function startStep(os: Os, w: InstallWords): InstallStep {
  return { title: w.startTitle, command: startCommand(os), note: `${w.exactLine} ${w.paste[os]} ${w.loginAgain}`, expect: w.welcome, optional: false };
}

function backStep(os: Os, w: InstallWords): InstallStep {
  return { title: w.backTitle, command: returnCommand(os), note: `${w.paste[os]} ${w.backNote} ${w.loginAgain}`, expect: w.welcome, optional: false };
}

/**
 * Steps for one computer. `needsGit` = a picked tool is installed with Git (GitHub, the skill packs): on Windows the Git step stops being optional.
 * "installed" skips the installer; "update" also skips the new folder and goes back into the existing one.
 * `words` = the sentences, in the language of the page. The commands never change.
 */
export function installSteps(os: Os, needsGit = false, situation: Situation = "fresh", words: InstallWords = INSTALL_EN): readonly InstallStep[] {
  if (situation === "fresh") return os === "windows" ? windows(needsGit, words) : unix(os, words);
  const git = os === "windows" && needsGit ? [gitStep(true, words)] : [];
  const last = situation === "installed" ? startStep(os, words) : backStep(os, words);
  return [openStep(os, words), ...git, updateStep(os, words), last];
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
