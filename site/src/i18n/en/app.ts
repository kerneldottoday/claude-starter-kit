import { GENERIC_MISSIONS } from "@/engine/archetypes";
import { BEFORE, WHY_FEW } from "@/engine/content";
import { HELP_EN } from "@/engine/help";
import { INSTALL_EN } from "@/engine/installWords";
import { MEMORY_IMPORT_PROMPT } from "@/engine/memoryPrompt";
import { VERDICT_EN } from "@/engine/petalGame";
import { QUESTIONS, type QuizQuestion } from "@/engine/quiz";
import { SUMMARY_EN, type SummaryWords } from "@/engine/summary";
import { MASCOT_DIZZY, MASCOT_HELLO } from "@/engine/content";
import { TIPS } from "@/engine/tips";
import type { ArchetypeId, CategoryId, Language } from "@/engine/types";
import { SPEECH_EN } from "@/engine/weight";
import type { Widen } from "../build";

/** The words of one tool on the page. What Claude reads about it (the prompt) stays in English. */
export interface ToolWords {
  readonly name?: string;
  readonly blurb: string;
  /** Its account line, when it has one. */
  readonly account?: string;
  /** Its line in "What Claude will do", when the English one has its own. */
  readonly summary?: string;
}

export interface ProfileWords {
  readonly name: string;
  readonly tagline: string;
  readonly missions: readonly [string, string, string];
}

interface QuizWords {
  readonly title: string;
  readonly options: Readonly<Record<string, string>>;
}

const quizWords = (q: QuizQuestion): QuizWords => ({ title: q.title, options: Object.fromEntries(q.options.map((o) => [o.value, o.label])) });
const question = (id: QuizQuestion["id"]): QuizWords => {
  const found = QUESTIONS.find((q) => q.id === id);
  if (!found) throw new Error(`no quiz question ${id}`);
  return quizWords(found);
};

/** Sentences used by the live parts of the page. Sent to the browser in one language only: the one of the page. */
const EN_UI = {
  dates: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    day: "{d} {m}",
    dayYear: "{d} {m} {y}",
  },
  start: "Create my prompt",
  motion: { play: "Play animations", pause: "Pause animations" },
  copy: {
    copy: "Copy",
    copied: "Copied ✓",
    group: "{label}: text to copy",
    done: "Copied to the clipboard",
    selected: "Text selected, press Ctrl+C or Cmd+C",
  },
  send: {
    subject: "My Startite setup",
    body: "Open this on your computer:",
    link: "Link to this setup",
    copy: "Copy the link",
    mail: "Email it to me",
    copied: "Link copied.",
    blocked: "Your browser blocked the copy. The link is selected: press Ctrl+C (Cmd+C on a Mac).",
  },
  before: {
    title: "Before you start",
    list: BEFORE,
    phone: "You're on a phone or a tablet.",
    phoneLead: "Make your choices below, then send this link to your computer and finish there. It keeps your choices.",
  },
  steps: {
    one: ["Step 1", "Tell us about you."],
    two: ["Step 2", "Pick what you want Claude to do."],
    three: ["Step 3", "Get your Startite."],
    fromLink: "**These choices come from a link.** Check them before you go on: your computer, then the boxes in step 2.",
    quizAsk: "Not sure what you need?",
    quizLink: "Answer 2 questions",
    quizAfter: "and we tick the boxes for you.",
    show: "Show my prompt",
    recap: "{n} tools · {os} · works with Claude Pro, Max and Ultra",
    noscript:
      "This page builds your prompt inside your browser, so it needs JavaScript. Turn JavaScript on and reload the page, or follow the [steps by hand on GitHub](hand).",
  },
  about: {
    computer: "Your computer",
    computerPhone: "Your computer (not this device)",
    situation: "Claude Code on that computer",
    fresh: "Not installed yet",
    installed: "Already installed",
    update: "Set up with Startite before",
    language: "Claude talks to you in",
    caution: "How careful should Claude be?",
    careful: "Ask before every action",
    relaxed: "Auto, with a safety checker",
    name: "What should Claude call you?",
    nameNote: "(optional, stays here)",
    more: "More options: your Claude plan, your experience",
    plan: "Your Claude plan",
    level: "Ever used a terminal?",
    levelNew: "Never",
    levelSome: "A few times",
  },
  picker: {
    profiles: "Start from one or more profiles",
    upTo: "Pick up to {n}: their tools add up. Click one again to turn it off.",
    full: "That is {n} profiles, the most you can light. Turn one off to choose another.",
    weight: "Your setup adds about {tokens} tokens to each session.",
    weightAsk: "What does that mean?",
    suggest: "Goes well with what you chose: {name}, a community tool by {by}. It is yours to choose.",
    suggestMaker: "Goes well with what you chose: {name}, by {by}. It is yours to choose.",
    add: "Add {name}",
    whyFew: WHY_FEW,
    community: "Made by independent authors, not by Anthropic. We read each one and date the check. Never ticked for you.",
    always: "always included",
    by: "By {maker}",
    byCommunity: "Community · {maker}",
    onGithub: "{maker} on GitHub",
    skill: "Skill",
    verified: "verified {date}",
    notVerified: "not verified yet",
    otherTitle: "Looking for another app?",
    other: "[Claude's own directory](directory) lists more than a thousand connectors. Before you add one, check three things on its page:",
    checks: [
      "Who makes it: “Made by” should name the company behind the app, one you already know.",
      "What it asks for: a sign-in to an account you already have, with a free plan that covers it.",
      "What it can do: read its list of tools, and skip it if it can do more than you need.",
    ],
    otherEnd: "Anthropic lists them but says it cannot verify that each one works as intended: only add connectors from makers you trust.",
    missing:
      "Not on {os} yet: {list}. There, they need an administrator password, or a tool that does, and Claude can't type it for you.",
  },
  quiz: { count: "Question {n} of {total}", cancel: "Cancel", back: "Back", done: "See my setup", next: "Next", goals: question("goals"), tools: question("tools") },
  result: {
    sendTitle: "First, send this to your computer",
    sendLead: "The steps below are done on your computer. This link reopens the page there, with your choices.",
    installTitle: {
      fresh: "Install Claude Code",
      installed: "Update Claude Code, then make your Claude folder",
      update: "Update Claude Code, then open your Claude folder",
    },
    optional: "optional",
    expect: "You should see",
    different:
      "Something looks different? Read Anthropic's [terminal guide for beginners](terminal) and its [install troubleshooting](troubleshoot), or write to [{mail}](mail).",
    pasteTitle: "Paste this into Claude",
    paste:
      "Claude is open in your Claude folder (step A): the top of Claude shows a folder ending with Claude. Paste this first, before anything else, press Enter, and follow along.",
    /** Only on the translated pages: why the text to paste is in English. Empty = not shown. */
    promptNote: "",
    bookTitle: "While Claude works, meet your book",
    book:
      "The Startite Handbook starts where this page ends: what Claude just built, how to ask for what you want, your first week day by day, and what to do when something breaks. It's free.",
    bookOpen: "Open the handbook (PDF)",
    memoryTitle: "Optional: when Claude asks for your profile",
    memory:
      "While Claude builds your folder, paste this into ChatGPT (or Gemini). Read the answer, delete anything private, and keep it in a note. Don't paste it into Claude yet: after a few minutes, Claude asks for your profile. Paste it then.",
    memoryLabel: "ChatGPT or Gemini",
    doTitle: "What Claude will do",
    explains: "It explains each step in one line before doing it.",
    keeps: "Nothing in your folder is replaced without your yes.",
    halfHour: "Plan about half an hour, questions included.",
    backTitle: "Coming back another day",
    back: "Open {shell}, paste this line and press Enter. Then type RESUME HOME-BASE. It is also written in START-HERE.txt, in your Claude folder.",
  },
  stuck: {
    link: "Stuck? Ask Claude",
    hint: "(opens claude.ai with your question ready, free account)",
    opened: "Opened in a new tab, question copied too: if the box is empty, paste it ({keys}), then add what your screen shows.",
  },
  buddy: {
    label: "What your setup weighs",
    setup: "Your setup",
    itself: "Claude Code itself",
    long: "A long chat, never cleared",
    compareNote: "Claude reads the whole chat again at each message. Type save, then /clear, and you are back to the first two lines.",
    about: "about {tokens} tokens",
    adds: "Your setup adds about {tokens} tokens.",
    small: "Make it small",
    details: "Show the details",
    close: "Close",
    back: "Back to my tools",
    compare: "Compare with a long chat",
    note: "In tokens, the small pieces of words Claude reads. Measured on {date}, at the start of a session; opening a tool adds more.",
  },
  tips: { give: "Give me a tip", another: "Another tip", list: TIPS },
  crystal: {
    label: "The Startite crystal, drawn in text characters. It turns, and its face follows the pointer.",
    hello: MASCOT_HELLO,
    dizzy: MASCOT_DIZZY,
    late: "It's late. Type save, and go to bed.",
    asleep: "zzz…",
    awake: "I wasn't sleeping!",
  },
  /** Said in the corner of the page: see components/Eggs.tsx. */
  eggs: {
    save: "Noted. Well, in Claude it will be for real.",
    resume: "We were right here. In Claude, I'll remember the rest too.",
    cleared: "All clear. Your choices are safe. Type RESUME to bring the page back.",
    bringBack: "Bring it back",
    resumed: "And we're back. That is exactly what RESUME does.",
    switched: "Hello! Same crystal, other words.",
    heavy: "So I'm the one carrying all this?",
    realWorld: "Welcome to the real world.",
    console: "You opened the console? Then the terminal won't scare you.",
  },
  secret: {
    label: "Secret game",
    title: "You found the secret.",
    text: "You know your classics. Catch a few petals?",
    close: "Back to the page",
  },
  demo: {
    label: "Example: Claude setting itself up",
    hello: "Hi Claude. I set this up with Startite…",
    settingUp: "Setting up",
    status: "Status",
    ok: "OK",
    busy: "Setting up",
    wait: "Waiting",
    caption: "Example: {name}, set up by Claude",
  },
  game: {
    label: "Page not found",
    title: "This page isn't here.",
    text: "The wind took it. Catch a few petals while you're here?",
    play: "Catch petals",
    again: "Play again",
    home: "Back to the setup",
    hint: "Mouse, finger or arrow keys. A page is worth five petals.",
    started: "The game started. Press Escape to stop.",
    verdict: VERDICT_EN,
  },
  install: INSTALL_EN,
  help: HELP_EN,
  speech: SPEECH_EN,
  memoryPrompt: MEMORY_IMPORT_PROMPT,
  genericMissions: GENERIC_MISSIONS,
};

/** Keyed by id. Empty in English: the engine already has those words. */
interface Overlays {
  readonly lang: Language;
  readonly summary: SummaryWords;
  readonly categories: Readonly<Partial<Record<CategoryId, string>>>;
  readonly profiles: Readonly<Partial<Record<ArchetypeId, ProfileWords>>>;
  readonly tools: Readonly<Record<string, ToolWords>>;
}

export type UiText = Widen<typeof EN_UI>;
export type AppText = UiText & Overlays;

export const EN_APP: AppText = { ...EN_UI, lang: "en", summary: SUMMARY_EN, categories: {}, profiles: {}, tools: {} };
