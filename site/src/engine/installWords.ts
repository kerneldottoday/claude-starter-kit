import type { Os } from "./types";

interface OpenWords {
  readonly title: string;
  readonly note: string;
  readonly expect: string;
}

/** Every sentence of the install steps. One object per language: English here, the others in src/i18n. */
export interface InstallWords {
  readonly open: Readonly<Record<Os, OpenWords>>;
  /** How to paste in each terminal. */
  readonly paste: Readonly<Record<Os, string>>;
  readonly installTitle: string;
  readonly installed: string;
  readonly wait: string;
  readonly whereTitle: Readonly<Record<Os, string>>;
  readonly pathNote: string;
  readonly silent: string;
  readonly startTitle: string;
  readonly reopen: string;
  readonly exactLine: string;
  readonly login: string;
  readonly loginAgain: string;
  readonly welcome: string;
  readonly gitRequired: string;
  readonly gitRecommended: string;
  readonly gitWithout: string;
  readonly gitNote: string;
  readonly gitExpect: string;
  readonly updateTitle: string;
  readonly updateNote: string;
  readonly updateExpect: string;
  readonly backTitle: string;
  readonly backNote: string;
}

const CURSOR = "A window with a blinking cursor: this is where you paste commands.";

/** Wording rechecked against code.claude.com/docs/en/setup, /troubleshoot-install and /terminal-guide on 12/12/2026. */
export const INSTALL_EN: InstallWords = {
  open: {
    mac: { title: "Open the Terminal", note: "Press Cmd + Space, type Terminal, press Enter.", expect: CURSOR },
    windows: {
      title: "Open PowerShell",
      note: "Press the Windows key, type PowerShell, press Enter.",
      expect: "A window whose line starts with PS C:\\Users\\ and your name.",
    },
    linux: { title: "Open a terminal", note: "Press Ctrl + Alt + T. If nothing opens, look for Terminal in your apps.", expect: CURSOR },
  },
  paste: {
    mac: "Paste it with Cmd + V and press Enter.",
    windows: "Paste it with Ctrl + V (or a right-click) and press Enter.",
    linux: "Paste it with Ctrl + Shift + V and press Enter.",
  },
  installTitle: "Install Claude Code",
  installed: 'The words "Claude Code successfully installed!"',
  wait: "Nothing moves while it downloads: leave the window open and wait.",
  whereTitle: {
    mac: "Tell your Terminal where Claude lives",
    windows: "Tell Windows where Claude lives",
    linux: "Tell your terminal where Claude lives",
  },
  pathNote:
    "The installer doesn't do it for you, and without it the next step can answer that claude is not found. Doing it twice is harmless.",
  silent: "No message at all: that's normal.",
  startTitle: "Start Claude in its own folder",
  reopen: "Close PowerShell and open it again first.",
  /** Field test 13/12: a person typed claude alone and Claude started in the whole user folder. */
  exactLine: "Paste this exact line, not just claude: it makes your Claude folder and opens Claude inside it.",
  login:
    "A browser window opens: log in with your Claude account (Pro, Max or Ultra: the free plan doesn't include Claude Code). If it asks how you want to log in, choose the Claude subscription, not the Console. Come back, and say yes when it asks if you trust this folder.",
  loginAgain: "If it asks you to log in or to trust this folder, say yes.",
  welcome:
    "The Claude Code welcome screen: its version at the top, then your folder, which must end with Claude (~/Claude), and a line where you type. A notice about MCP servers or a new model can show too: ignore it for now.",
  gitRequired: "Install Git (your tools need it)",
  gitRecommended: "Recommended: install Git",
  gitWithout: "Claude works without it, but better with it.",
  gitNote: "If Windows asks to allow changes, click Yes. If it asks a yes or no question, type Y and press Enter.",
  gitExpect: "The line starting with PS comes back when it's done.",
  updateTitle: "Update Claude Code",
  updateNote: "Claude Code updates itself, but after a long break this gets the new version right away.",
  updateExpect: "A line saying Claude Code is up to date, or that it was updated.",
  backTitle: "Open your Claude folder",
  backNote: "It opens Claude in the folder Startite made for you, with your notes.",
};
