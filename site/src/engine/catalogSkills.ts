import type { CatalogItem, Pack, SetupStep } from "./types";

/**
 * Skills and community tools: the second half of the catalog.
 * Every line here was checked against its source on 12/12/2026:
 * - `claude plugin install <name> --marketplace <owner/repo>`: code.claude.com/docs/en/discover-plugins (shell form, v2.1.292+)
 * - anthropics/skills, .claude-plugin/marketplace.json: the plugin "example-skills" holds 12 skills, the four below among them
 * - coreyhaines31/marketingskills: one plugin "marketing-skills", skills only (no hook, no server), MIT
 * - Scrapling: scrapling.readthedocs.io/en/latest/ai/mcp-server.html, and uv: docs.astral.sh/uv/getting-started/installation
 * Added on 13/12/2026: grill-me and show-me, two skills kept in the kit (5-skills/), adapted from Melvyn Malherbe's
 * skills of the same names (MIT). His repository is no longer public, so the kit holds the files and Claude downloads
 * one text file per skill into the folder's own .claude/skills: code.claude.com/docs/en/skills ("Project" skills,
 * picked up within the current session, /reload-skills if one does not appear).
 * Added on 15/12/2026: teach, kept in the kit the same way, adapted from Matt Pocock's skill (github.com/mattpocock/skills, MIT);
 * Added on 16/12/2026: lvlup, the command behind the words LEVEL UP. Always included, and it weighs nothing until it is typed.
 * humanizer (github.com/blader/humanizer, MIT): one skill, no hook, no server. Its install was run on an empty Claude Code 2.1.347.
 */

const ALL = ["mac", "windows", "linux"] as const;
/** `scrapling install` fetches browsers with their system parts: on Linux that asks for an administrator password. */
const MAC_WINDOWS = ["mac", "windows"] as const;
const CHECKED = "2026-12-12";

/** A plugin install copies a repository with git. A new Mac has no git until this box is accepted. */
export const GIT_HELP =
  "If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.";

export const PLUGIN_FOLDER = "a plugin kept in Claude Code's own folder";
export const RELOAD = "After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it.";

export const PACKS: readonly Pack[] = [
  {
    id: "anthropic-skills",
    name: "Anthropic's creative skills",
    run: "claude plugin install example-skills --marketplace anthropics/skills",
    outside: PLUGIN_FOLDER,
    note: `Tell me that it comes as one pack of 12 skills made by Anthropic, and that I asked for the ones listed here. Before installing, look at the skills you already have: if the ones I asked for are there (they can come with my Claude account), skip the install and tell me. ${RELOAD} ${GIT_HELP}`,
  },
];

export const KIT_SKILLS = "https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills";
const KIT_SKILLS_PAGE = "https://github.com/kerneldottoday/startite/tree/main/5-skills";
const KIT_CHECKED = "2026-12-13";
const DEC_15 = "2026-12-15";

/** One download per system: in Windows PowerShell, "curl" alone is another program. */
function kitSkillSteps(id: string): readonly SetupStep[] {
  const rest = `-fsSL --create-dirs -o .claude/skills/${id}/SKILL.md ${KIT_SKILLS}/${id}/SKILL.md`;
  return [
    { by: "claude", run: `curl ${rest}`, os: "mac" },
    { by: "claude", run: `curl ${rest}`, os: "linux" },
    { by: "claude", run: `curl.exe ${rest}`, os: "windows" },
  ];
}

/** The command behind LEVEL UP. It only downloads the method (5-skills/LEVEL-UP.md): the skill itself never goes out of date. */
export const LVLUP_SKILL_URL = `${KIT_SKILLS}/lvlup/SKILL.md`;

function kitSkillNote(id: string, author = "Melvyn Malherbe"): string {
  return `It is one small text file, downloaded from the Startite kit into the .claude/skills folder of this folder: nothing is installed, and nothing changes outside this folder. It is a Startite skill, adapted from "${id}" by ${author} (MIT licence). Tell me beforehand that Claude Code may show a box asking to change a file in this folder's .claude folder, and that I choose Yes. Afterwards, read the file to check that it arrived, then tell me I can type /${id}. If Claude Code does not know /${id} yet, I type /reload-skills.`;
}

const PACK = { kind: "skill", os: ALL, needsAccount: null, origin: "anthropic", verifiedAt: CHECKED, setup: [], pack: "anthropic-skills", needsGit: true } as const;

/** Among the essentials (catalog.ts): always included. */
export const LVLUP_ITEM: CatalogItem = {
  id: "lvlup",
  name: "Level up (/lvlup)",
  blurb: "For later: a short check of how you use Claude, and at most one thing to add",
  category: "essentials",
  kind: "skill",
  os: ALL,
  needsAccount: null,
  origin: "startite",
  source: KIT_SKILLS_PAGE,
  verifiedAt: "2026-12-16",
  setup: kitSkillSteps("lvlup"),
  summary: "Adds /lvlup for later: Claude checks how you work and suggests one thing to add",
  forClaude: "I have the /lvlup skill in this folder: only I can start it. It does the same as LEVEL UP.",
  locked: true,
  note: "It is one small text file, downloaded from the Startite kit into the .claude/skills folder of this folder: nothing is installed, and nothing changes outside this folder. Tell me beforehand that Claude Code may show a box asking to change a file in this folder's .claude folder, and that I choose Yes. Afterwards, read the file to check that it arrived. Don't run it today: tell me in one line that /lvlup is for when I have a few projects.",
};

export const SKILL_ITEMS: readonly CatalogItem[] = [
  {
    ...PACK,
    id: "long-docs",
    name: "Long documents, step by step",
    blurb: "Claude walks you through a long document: the plan, each part, then a test with a fresh reader",
    category: "write",
    source: "https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring",
    forClaude: "I have the doc-coauthoring skill: use it when I want to write a long document with you.",
  },
  {
    ...PACK,
    id: "web-design",
    name: "Better-looking websites",
    blurb: "Pages with real design choices (type, colour, layout) instead of the usual template look",
    category: "website",
    source: "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
    forClaude: "I have the frontend-design skill: use it each time you build or restyle a web page for me.",
  },
  {
    ...PACK,
    id: "posters",
    name: "Posters & visuals",
    blurb: "A poster, a cover or a visual made from one sentence, saved as an image or a PDF",
    category: "create",
    source: "https://github.com/anthropics/skills/tree/main/skills/canvas-design",
    forClaude: "I have the canvas-design skill: use it when I ask for a poster, a cover or a visual.",
  },
  {
    ...PACK,
    id: "skill-maker",
    name: "Make your own skills",
    blurb: "Teach Claude one of your tasks once, in plain words, and reuse it whenever you want",
    category: "automate",
    source: "https://github.com/anthropics/skills/tree/main/skills/skill-creator",
    forClaude: "I have the skill-creator skill: when I do the same task for the third time, offer to turn it into a skill.",
  },
  {
    id: "grill-me",
    name: "Questions first (grill-me)",
    blurb: "Before building, Claude asks up to 10 short questions, each with the answer it suggests",
    category: "website",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: KIT_SKILLS_PAGE,
    verifiedAt: KIT_CHECKED,
    setup: kitSkillSteps("grill-me"),
    summary: "Adds /grill-me: Claude asks its questions before it builds",
    forClaude:
      "I have the /grill-me skill in this folder: before you build something new for me (a site, an app, a long document, a plan), use it, unless I tell you to go straight ahead.",
    note: kitSkillNote("grill-me"),
  },
  {
    id: "show-me",
    name: "Show me (diagrams)",
    blurb: "Claude explains with a small diagram, or one simple page in your browser, instead of a long text",
    category: "learn",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: KIT_SKILLS_PAGE,
    verifiedAt: KIT_CHECKED,
    setup: kitSkillSteps("show-me"),
    summary: "Adds /show-me: a small diagram instead of a long text",
    forClaude:
      "I have the /show-me skill in this folder: use it when I say I don't understand, and when an explanation of yours gets long.",
    note: kitSkillNote("show-me"),
  },
  {
    id: "teach",
    name: "Learn anything (teach)",
    blurb: "Claude teaches you a subject in short lessons, makes you practise, and remembers where you stopped",
    category: "learn",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: KIT_SKILLS_PAGE,
    verifiedAt: DEC_15,
    setup: kitSkillSteps("teach"),
    summary: "Adds /teach: a subject in short lessons, one at a time",
    forClaude:
      "I have the /teach skill in this folder: only I can start it. When I want to learn a subject for good, not just get an answer, suggest that I type /teach and the subject.",
    note: kitSkillNote("teach", "Matt Pocock"),
  },
  {
    id: "marketing",
    name: "Marketing skills",
    blurb: "53 skills for sales pages, emails, SEO, pricing and launches, written by a marketer",
    category: "community",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "community",
    by: "Corey Haines",
    repo: "https://github.com/coreyhaines31/marketingskills",
    source: "https://github.com/coreyhaines31/marketingskills",
    verifiedAt: CHECKED,
    setup: [{ by: "claude", run: "claude plugin install marketing-skills --marketplace coreyhaines31/marketingskills" }],
    forClaude:
      "I have the marketing skills (a community pack by Corey Haines): use them for sales pages, emails, SEO, pricing and launches. They are advice, not rules: tell me when you disagree. Never run the programs in its tools folder, and never ask me for a secret key from another service.",
    outside: PLUGIN_FOLDER,
    note: `It only adds instructions for you (skills): it starts no program on my computer. ${RELOAD} ${GIT_HELP}`,
    needsGit: true,
  },
  {
    id: "humanizer",
    name: "Sound like yourself (Humanizer)",
    blurb: "Rewrites a text that sounds like AI so it sounds like you, and keeps what it says. Made for English",
    category: "community",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "community",
    by: "blader",
    repo: "https://github.com/blader/humanizer",
    source: "https://github.com/blader/humanizer",
    verifiedAt: DEC_15,
    setup: [{ by: "claude", run: "claude plugin install humanizer --marketplace blader/humanizer" }],
    forClaude:
      "I have the humanizer skill (community, by blader): use it when I ask you to make a text sound more like me or less like AI. Ask me once for a page I wrote myself, and follow its style. Never change a fact, a number or a quote. It was written for English: in another language, keep its spirit, not its word lists.",
    outside: PLUGIN_FOLDER,
    note: `It only adds one set of instructions for you (a skill): it starts no program on my computer. ${RELOAD} ${GIT_HELP}`,
    needsGit: true,
  },
  {
    id: "scrapling",
    name: "Web scraper (Scrapling)",
    blurb: "Collect the same information from many web pages, into one clean table",
    category: "community",
    kind: "mcp",
    os: MAC_WINDOWS,
    needsAccount: null,
    origin: "community",
    by: "Karim Shoair",
    repo: "https://github.com/D4Vinci/Scrapling",
    source: "https://scrapling.readthedocs.io/en/latest/ai/mcp-server.html",
    verifiedAt: CHECKED,
    setup: [
      { by: "claude", run: "curl -LsSf https://astral.sh/uv/install.sh | sh", os: "mac" },
      { by: "claude", run: 'powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"', os: "windows" },
      { by: "claude", run: 'uv tool install "scrapling[ai]"' },
      { by: "claude", run: "scrapling install" },
      { by: "claude", run: "claude mcp add scrapling -- scrapling-mcp" },
      {
        by: "you",
        where: "claude",
        action:
          "Type /mcp: scrapling should be listed as connected. If it isn't, close Claude, open it again in this folder and type RESUME HOME-BASE.",
      },
    ],
    forClaude:
      "Scrapling is set up to collect data from public web pages. Before each job, read the site's robots.txt and terms and tell me what they allow. Go slowly. Never log in for me, and never get around a login, a paywall or a block: if a site says no, stop and tell me. If Firecrawl is connected too: Firecrawl for a search or a single page, Scrapling for many pages or when Firecrawl's daily limit is reached.",
    outside: "two programs (uv and Scrapling) and their own web browsers, in my user folder",
    note: "This is the heaviest tool on the list: it downloads a Python and several browsers, which can take a few minutes. Say so before starting. If a command is not found right after its install, call it by its full path in the .local/bin folder of my home folder. If a step fails, stop and tell me instead of trying another way to install it.",
  },
  {
    // Checked 13/12/2026: README (manual install, dev only), npm 0.2.0 MIT, dist/index.global.js
    // (version ping to react-grab.com/api/version, react-grab.com/open-file fallback, Geist from Google Fonts).
    id: "react-grab",
    name: "Point at it (React Grab)",
    blurb: "On your own website, point at any part and paste it to Claude to change it",
    category: "community",
    kind: "extension",
    os: ALL,
    needsAccount: null,
    origin: "community",
    by: "Aiden Bai",
    repo: "https://github.com/aidenybai/react-grab",
    source: "https://github.com/aidenybai/react-grab",
    verifiedAt: "2026-12-13",
    setup: [
      {
        by: "you",
        where: "screen",
        action:
          "Nothing to install today: Claude adds it to your first React or Next.js website, the day you build one. Then, in the preview of your site, hover a part of the page, press Ctrl+C (Cmd+C on a Mac) and paste it into Claude.",
      },
    ],
    summary: "Notes React Grab for your first website: you point at what to change",
    forClaude:
      "React Grab (community, by Aiden Bai, MIT): the first time we build a React or Next.js site, offer to add it, then do it only after my yes, in that project only and in development only. Install the exact version, without its install scripts: npm i -D react-grab@0.2.0 --save-exact --ignore-scripts. Load it with its ping turned off (option telemetry: false), and never from a CDN; never use npx grab init (it sends an install report). Tell me before: it loads a font from Google, and if opening a file in my editor fails it can open react-grab.com with that file's path. When I paste what I copied with it, change exactly that element, in the file and line it names.",
  },
];
