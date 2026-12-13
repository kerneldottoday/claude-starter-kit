import type { CatalogItem, SetupStep } from "./types";

/**
 * Tools for people who build: Node.js and what stands on it. Read at the source on 13/12/2026:
 * - nodejs.org/dist/index.tab lists every release; the first line with a name in its "lts" column is the current LTS,
 *   (awk reads the whole list: stopping at the first match makes curl print a harmless but worrying error)
 *   and nodejs.org/dist/<version>/node-<version>.pkg is the official Mac installer (answered 200 for v26.15.0)
 * - winget: the package OpenJS.NodeJS.LTS, published by the Node.js project
 * - github.com/microsoft/playwright-mcp: "Node.js 20 or newer", `claude mcp add playwright npx @playwright/mcp@latest`,
 *   --browser takes chrome, firefox, webkit or msedge
 * Run on Windows that day (Claude Code 2.1.346, Node 24): the plain npx form answers "Connected". The "cmd /c npx" form
 * is left out on purpose: typed through Git Bash, "/c" is rewritten as "C:/" and the server never starts.
 * The same command, spoken to directly over MCP, opened Edge and read the title of example.com on the first try;
 * it writes its page captures in a .playwright-mcp folder of the folder Claude runs in.
 * Not offered on Linux yet: browsers there need system parts installed with an administrator password.
 */

const MAC_WINDOWS = ["mac", "windows"] as const;
const CHECKED = "2026-12-13";

/** The official Mac installer of the current LTS, opened in its own window: the person clicks through it. */
const NODE_MAC_SCRIPT =
  "V=$(curl -fsSL https://nodejs.org/dist/index.tab | awk -F'\\t' 'NR>1 && $10!=\"-\" && !v {v=$1} END {print v}'); curl -fsSL -o /tmp/node.pkg \"https://nodejs.org/dist/$V/node-$V.pkg\" && open /tmp/node.pkg";

const NODE_STEPS: readonly SetupStep[] = [
  { by: "claude", run: "winget install --id OpenJS.NodeJS.LTS -e --source winget", os: "windows" },
  { by: "claude", run: NODE_MAC_SCRIPT, os: "mac" },
  {
    by: "you",
    where: "screen",
    os: "mac",
    action:
      'The Node.js installer is open: click Continue, then Agree, then Install, type your Mac password when it asks, and wait for "The installation was successful". Close that window. If Node.js was already there and nothing opened, just say "done".',
  },
];

const NODE_NOTE =
  "Run node --version first: if it answers v20 or more, Node.js is already here, so skip its install and tell me. On Windows, tell me beforehand that a Windows box may ask to allow changes to my computer, and that I click Yes. Still on Windows, programs that were open before the install cannot see Node.js: right after it, ask me to close this terminal window, open a new one, start Claude in this folder again and type RESUME HOME-BASE, then carry on from there. On a Mac, the official installer opens in its own window and asks for my Mac password.";

export const BUILDER_ITEMS: readonly CatalogItem[] = [
  {
    id: "node",
    name: "Node.js",
    blurb: "The engine most web tools run on: with it, Claude can build and start real web apps on your computer",
    category: "website",
    kind: "cli",
    os: MAC_WINDOWS,
    needsAccount: null,
    origin: "maker",
    by: "OpenJS Foundation",
    source: "https://nodejs.org/en/download",
    verifiedAt: CHECKED,
    setup: NODE_STEPS,
    forClaude:
      "Node.js is installed (node, npm, npx). Before you add a package to one of my projects, tell me its name and what it is for.",
    outside: "the Node.js program, installed on my computer for all my projects",
    note: NODE_NOTE,
  },
  {
    id: "playwright",
    name: "Playwright",
    blurb: "Claude opens a browser window of its own to test your pages: it clicks, types and takes screenshots",
    category: "website",
    kind: "mcp",
    os: MAC_WINDOWS,
    needsAccount: null,
    origin: "maker",
    by: "Microsoft",
    source: "https://github.com/microsoft/playwright-mcp",
    verifiedAt: CHECKED,
    setup: [
      ...NODE_STEPS,
      { by: "claude", run: "claude mcp add playwright -- npx -y @playwright/mcp@latest", os: "mac" },
      { by: "claude", run: "claude mcp add playwright -- npx -y @playwright/mcp@latest --browser msedge", os: "windows" },
      {
        by: "you",
        where: "claude",
        action:
          "Type /mcp: playwright should be listed as connected. If it isn't, close Claude, open it again in this folder and type RESUME HOME-BASE.",
      },
    ],
    forClaude:
      "Playwright is set up: it opens a separate browser window that you drive, with none of my logins. Use it to test the pages we build and to take screenshots; it keeps its captures in a .playwright-mcp folder here, which is normal. Never type one of my passwords in it, and never buy, send or delete anything with it without asking me.",
    outside: "Node.js if it is missing, a small program from Microsoft fetched on first use, one line in Claude Code's settings",
    note: `It needs Node.js 20 or newer. ${NODE_NOTE} On Windows it drives Microsoft Edge, which is already there. On a Mac it drives Google Chrome: if Chrome is not on my Mac, ask me to install it from google.com/chrome before the first use. The first use fetches the Playwright program, which can take a minute.`,
  },
];
