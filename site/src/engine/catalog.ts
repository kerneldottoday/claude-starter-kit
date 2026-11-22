import type { CatalogItem, Category } from "./types";

/**
 * The Promptite catalog: 20 entries max, official or vetted tools only, never an API key.
 * verifiedAt = date of the last manual check against the official docs (null = to verify in P2).
 */

export const CATEGORIES: readonly Category[] = [
  { id: "essentials", title: "Essentials" },
  { id: "write", title: "Write & documents" },
  { id: "organize", title: "Organize my life" },
  { id: "website", title: "Build a website" },
  { id: "research", title: "Research" },
  { id: "data", title: "Data & charts" },
  { id: "create", title: "Create" },
  { id: "automate", title: "Automate" },
];

/** The sentence typed after /statusline (tested in the handbook, 05/11/2026). */
export const STATUSLINE_REQUEST =
  'Show one line, in this order, separated by " │ ": the model name and effort level; a folder emoji then the current folder name, then the git branch if any; "ctx" then tokens used / context window size, like 120k/1M; "5h" then the 5-hour allowance left in % and the time until it resets, like 4h33; "7d" then the same for the 7-day allowance, like 6d19h; finally "save" then tokens used divided by 200,000 as a percentage, capped at 100%, green under 50, yellow from 50, red at 100. Skip any piece whose data is missing. No network calls. Use only what is already installed on this computer (on Windows, PowerShell): do not install anything.';

const BOTH = ["mac", "windows"] as const;

/** claude.ai connectors show up in Claude Code automatically (code.claude.com/docs/en/mcp, checked 22/11/2026). */
const CONNECTOR_STEP = (app: string) =>
  ({
    by: "you",
    where: "browser",
    action: `Go to claude.ai/customize/connectors, add ${app} and log in to allow access. Then come back here and type /mcp: ${app} should be listed, marked as coming from claude.ai.`,
  }) as const;

const TODAY = "2026-11-22";

/** Official gh binary for this Mac's chip, put next to claude in ~/.local/bin (the .pkg installer is unsigned). */
const GH_MAC_SCRIPT =
  "V=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | grep -m1 '\"tag_name\"' | cut -d'\"' -f4 | tr -d v); A=$(uname -m | sed 's/x86_64/amd64/'); curl -fsSL -o /tmp/gh.zip \"https://github.com/cli/cli/releases/download/v$V/gh_${V}_macOS_${A}.zip\" && unzip -oq /tmp/gh.zip -d /tmp && mkdir -p ~/.local/bin && cp \"/tmp/gh_${V}_macOS_${A}/bin/gh\" ~/.local/bin/ && ~/.local/bin/gh --version";

export const CATALOG: readonly CatalogItem[] = [
  {
    id: "home-base",
    name: "Home base & save",
    blurb: "Your folders, house rules, and the save / RESUME system so Claude remembers you",
    category: "essentials",
    kind: "builtin",
    os: BOTH,
    needsAccount: null,
    source: "https://code.claude.com/docs/en/memory",
    verifiedAt: "2026-11-05",
    setup: [],
    forClaude: "Home base: CLAUDE.md, memory/, projects/, inbox/ and _trash/ in this folder. \"save\" and \"RESUME\" work as written above.",
    locked: true,
  },
  {
    id: "memory-import",
    name: "Bring your ChatGPT memory",
    blurb: "Move what ChatGPT or Gemini knows about you, so you don't start from zero",
    category: "essentials",
    kind: "builtin",
    os: BOTH,
    needsAccount: null,
    source: "https://github.com/kerneldottoday/claude-starter-kit/blob/main/1-setup/1-IMPORT-FROM-CHATGPT.md",
    verifiedAt: "2026-11-05",
    setup: [
      {
        by: "you",
        where: "claude",
        action:
          'Paste the profile you got from ChatGPT or Gemini with the Promptite "memory" prompt, or say "skip". Claude cleans it up and saves it as memory/me.md.',
      },
    ],
    summary: "Asks for your ChatGPT memory (or you skip it)",
    forClaude: "memory/me.md holds my profile. Keep it up to date when you learn something important about me.",
    locked: true,
  },
  {
    id: "status-bar",
    name: "Status bar",
    blurb: "One line at the bottom that shows how much room and allowance you have left",
    category: "essentials",
    kind: "builtin",
    os: BOTH,
    needsAccount: null,
    source: "https://code.claude.com/docs/en/statusline",
    verifiedAt: "2026-11-05",
    setup: [{ by: "you", where: "claude", action: `Type this line in Claude and press Enter: /statusline ${STATUSLINE_REQUEST}` }],
    summary: "Has you paste one line for your status bar",
    forClaude: 'My status bar shows "save" in %: when it is near 100%, remind me to save, /clear and RESUME.',
    locked: true,
  },
  {
    id: "documents",
    name: "PDF, Word, Excel & PowerPoint",
    blurb: "Official Anthropic skills to create and edit real office files",
    category: "write",
    kind: "skill",
    os: BOTH,
    needsAccount: null,
    source: "https://github.com/anthropics/skills",
    verifiedAt: TODAY,
    setup: [
      { by: "claude", run: "claude plugin install document-skills --marketplace anthropics/skills" },
      { by: "you", where: "claude", action: "Type /reload-plugins and press Enter, so the new skills load now." },
    ],
    forClaude: "I have the official document skills: use them for PDF, Word, Excel and PowerPoint files.",
  },
  {
    id: "gmail",
    name: "Gmail",
    blurb: "Read, sort and draft emails (Claude asks before sending anything)",
    category: "organize",
    kind: "connector",
    os: BOTH,
    needsAccount: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: TODAY,
    setup: [CONNECTOR_STEP("Gmail")],
    forClaude: "Gmail is connected. Never send an email without showing me the draft first.",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    blurb: "See your week, find free time, plan events",
    category: "organize",
    kind: "connector",
    os: BOTH,
    needsAccount: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: TODAY,
    setup: [CONNECTOR_STEP("Google Calendar")],
    forClaude: "Google Calendar is connected. Ask me before creating or changing an event.",
  },
  {
    id: "google-drive",
    name: "Google Drive",
    blurb: "Find and read your documents and spreadsheets",
    category: "organize",
    kind: "connector",
    os: BOTH,
    needsAccount: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: TODAY,
    setup: [CONNECTOR_STEP("Google Drive")],
    forClaude: "Google Drive is connected: search it when I mention one of my documents.",
  },
  {
    id: "notion",
    name: "Notion",
    blurb: "Read and update your Notion pages and lists",
    category: "organize",
    kind: "mcp",
    os: BOTH,
    needsAccount: "Notion",
    source: "https://developers.notion.com/guides/mcp/get-started-with-mcp",
    verifiedAt: TODAY,
    setup: [
      { by: "claude", run: "claude mcp add --transport http notion https://mcp.notion.com/mcp" },
      { by: "you", where: "claude", action: "Type /mcp, choose notion and log in to Notion when the browser opens." },
    ],
    forClaude: "Notion is connected. Ask me before deleting or moving a page.",
  },
  {
    id: "github",
    name: "GitHub",
    blurb: "Keep your projects safe online and publish websites",
    category: "website",
    kind: "cli",
    os: BOTH,
    needsAccount: "GitHub (free)",
    source: "https://github.com/cli/cli#installation",
    verifiedAt: TODAY,
    setup: [
      { by: "you", where: "browser", action: "Create a free account on github.com if you don't have one." },
      { by: "claude", run: "winget install --id GitHub.cli -e --source winget", os: "windows" },
      { by: "claude", run: GH_MAC_SCRIPT, os: "mac" },
      { by: "you", where: "terminal", action: "Open a new terminal window, type gh auth login and follow the questions (choose GitHub.com, then log in with a browser)." },
    ],
    forClaude: "GitHub is set up (gh). Explain what a commit and a push are the first time we use them.",
  },
  {
    id: "vercel",
    name: "Vercel",
    blurb: "Put your website online with a real link, free for personal projects",
    category: "website",
    kind: "mcp",
    os: BOTH,
    needsAccount: "Vercel (free Hobby plan, personal use)",
    source: "https://vercel.com/docs/agent-resources/vercel-mcp",
    verifiedAt: TODAY,
    setup: [
      { by: "you", where: "browser", action: "Create a free Vercel account on vercel.com, using \"Continue with GitHub\"." },
      { by: "claude", run: "claude mcp add --transport http vercel https://mcp.vercel.com" },
      { by: "you", where: "claude", action: "Type /mcp, choose vercel and log in when the browser opens." },
    ],
    forClaude: "Vercel is connected: to put a website online, use GitHub + Vercel.",
  },
  {
    id: "web-research",
    name: "Web research",
    blurb: "Claude searches the web and reads pages for you, with links",
    category: "research",
    kind: "builtin",
    os: BOTH,
    needsAccount: null,
    source: "https://code.claude.com/docs/en/tools-reference",
    verifiedAt: TODAY,
    setup: [],
    forClaude: "When I ask a question about the world, search the web and always give me your sources as links.",
  },
  {
    id: "data-pages",
    name: "Charts & dashboards",
    blurb: "Turn a spreadsheet into charts you open in your browser, nothing to install",
    category: "data",
    kind: "builtin",
    os: BOTH,
    needsAccount: null,
    source: "https://code.claude.com/docs/en/overview",
    verifiedAt: TODAY,
    setup: [],
    forClaude: "For charts and dashboards, make a single HTML file I can open in my browser. No installs.",
  },
  {
    id: "canva",
    name: "Canva",
    blurb: "Create and edit Canva designs from Claude",
    category: "create",
    kind: "connector",
    os: BOTH,
    needsAccount: "Canva",
    source: "https://www.canva.com/help/mcp-agent-setup/",
    verifiedAt: TODAY,
    setup: [CONNECTOR_STEP("Canva")],
    forClaude: "Canva is connected: use it for visuals, posters and social posts.",
  },
  {
    id: "zapier",
    name: "Zapier",
    blurb: "Connect thousands of apps and let Claude trigger simple automations",
    category: "automate",
    kind: "connector",
    os: BOTH,
    needsAccount: "Zapier (free plan: each action uses 2 tasks of the monthly quota)",
    source: "https://zapier.com/mcp",
    verifiedAt: TODAY,
    setup: [CONNECTOR_STEP("Zapier")],
    forClaude: "Zapier is connected. Describe each automation in one line and ask before turning it on.",
  },
  {
    id: "claude-in-chrome",
    name: "Claude in Chrome",
    blurb: "Let Claude click and fill forms in your browser, with your permission",
    category: "automate",
    kind: "connector",
    os: BOTH,
    needsAccount: null,
    source: "https://code.claude.com/docs/en/chrome",
    verifiedAt: TODAY,
    setup: [
      {
        by: "you",
        where: "browser",
        action:
          "In Chrome or Edge, install the Claude extension from https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn and log in with the same Claude account.",
      },
      { by: "you", where: "claude", action: "Type /chrome and choose the option that turns Chrome on by default." },
    ],
    forClaude: "Claude in Chrome is set up. Never buy, send or delete anything in the browser without asking me.",
  },
];
