import { GIT_HELP, PLUGIN_FOLDER, RELOAD } from "./catalogSkills";
import type { CatalogItem } from "./types";

/**
 * Tools taken from Claude's own directory (claude.com/connectors), read on 13/12/2026.
 * For each one we checked, on the maker's own page: who makes it, that a free plan covers it,
 * and whether it asks for a sign-in. The two with no sign-in were added and listed with
 * `claude mcp add` + `claude mcp list` (both "Connected", Claude Code 2.1.346).
 * Left out on purpose: Figma (its free plan allows 20 tool calls a month).
 * Taken out on 19/12/2026: WordPress.com (Claude builds the site itself, and it weighed 5.4k), HubSpot (a customer
 * list starts as a file), Quizlet (/teach and a quiz made by Claude do the same).
 * Firecrawl: docs.firecrawl.dev/mcp-server/keyless gives a server with "no account or key", limited per day
 * to Search, Scrape and Parse. Added and listed the same way ("Connected", Claude Code 2.1.346).
 */

const ALL = ["mac", "windows", "linux"] as const;
const CHECKED = "2026-12-13";
const SETTINGS_LINE = "one line in Claude Code's own settings";

/** Where the person can look for more, with the three checks to do first. */
export const DIRECTORY_URL = "https://claude.com/connectors";

export const DIRECTORY_ITEMS: readonly CatalogItem[] = [
  {
    id: "todoist",
    name: "Todoist",
    blurb: "Add, find and tick off your tasks, and plan your day around them",
    category: "organize",
    kind: "connector",
    os: ALL,
    needsAccount: "Todoist (free Beginner plan)",
    origin: "maker",
    by: "Doist",
    source: "https://www.todoist.com/pricing",
    verifiedAt: CHECKED,
    connector: "Todoist",
    setup: [],
    forClaude: "Todoist is connected. Ask me before deleting a task or a project.",
  },
  {
    id: "claude-academy",
    name: "Claude Academy",
    blurb: "Anthropic's free lessons about Claude, found and read right in your conversation",
    category: "learn",
    kind: "mcp",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://academy.claude.com/help/mcp",
    verifiedAt: CHECKED,
    setup: [{ by: "claude", run: "claude mcp add --transport http claude-academy https://academy.claude.com/mcp" }],
    forClaude: "Claude Academy is connected: when I ask how to do something with Claude, look there first and give me the lesson's link.",
    outside: SETTINGS_LINE,
    note: "No account and no login: it only reads Anthropic's public lessons.",
  },
  {
    id: "wolfram",
    name: "Wolfram",
    blurb: "Exact maths, unit conversions and real-world figures, computed instead of guessed",
    category: "data",
    kind: "mcp",
    os: ALL,
    needsAccount: null,
    origin: "maker",
    by: "Wolfram Research",
    source: "https://www.wolfram.com/artificial-intelligence/mcp-service/",
    verifiedAt: CHECKED,
    setup: [{ by: "claude", run: "claude mcp add --transport http wolfram https://agenttools.wolfram.com/mcp" }],
    forClaude: "Wolfram is connected: use it for calculations, conversions and facts with numbers, and say when a result comes from it.",
    outside: SETTINGS_LINE,
    note: "No account and no login. It is free for limited personal use: if it answers that the limit is reached, tell me and carry on without it.",
  },
  {
    id: "firecrawl",
    name: "Firecrawl",
    blurb: "Search the web and read any page as clean text, free within a daily limit, with no account",
    category: "research",
    kind: "mcp",
    os: ALL,
    needsAccount: null,
    origin: "maker",
    by: "Firecrawl",
    source: "https://docs.firecrawl.dev/mcp-server/keyless",
    verifiedAt: CHECKED,
    setup: [{ by: "claude", run: "claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp" }],
    forClaude:
      "Firecrawl is connected without an account: use it to search the web and to read a page your own tools cannot read. It has a free daily limit: when it says the limit is reached, tell me and carry on with your own web search, or with Scrapling if I have it. Never ask me to sign up or to give a secret code.",
    outside: SETTINGS_LINE,
    note: "No account and no login: it works at once, within a free daily limit set by Firecrawl. Tell me that it is a company's service: my searches and the addresses of the pages you read go through its servers.",
  },
  {
    id: "unsplash",
    name: "Unsplash",
    blurb: "Find free photos for your website, your posts and your slides",
    category: "create",
    kind: "connector",
    os: ALL,
    needsAccount: "Unsplash (free account)",
    origin: "maker",
    by: "Unsplash",
    source: "https://unsplash.com/license",
    verifiedAt: CHECKED,
    connector: "Unsplash",
    setup: [],
    forClaude: "Unsplash is connected: use it for photos, and name the photographer under each one.",
  },
  {
    id: "marketing-anthropic",
    name: "Marketing toolkit",
    blurb: "8 skills by Anthropic: campaign plan, content, email sequence, SEO audit, brand review",
    category: "write",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing",
    verifiedAt: CHECKED,
    setup: [{ by: "claude", run: "claude plugin install marketing --marketplace anthropics/knowledge-work-plugins" }],
    forClaude:
      "I have Anthropic's marketing plugin: use its skills for campaign plans, content, email sequences, SEO audits and brand reviews. Its app connectors stay off unless I ask for one.",
    outside: PLUGIN_FOLDER,
    note: `It also lists connectors for apps I may not use: in /mcp they show as needing a login. That is normal. Never ask me to log in to one unless I ask for that app. ${RELOAD} ${GIT_HELP}`,
    needsGit: true,
  },
];
