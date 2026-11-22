/** Page copy (English v1). Facts checked against code.claude.com on 22/11/2026. */

export interface Card {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

export const HERO = {
  title: "Set up Claude for you in 5 minutes",
  subtitle: "No code. No jargon. Just pick what you want and go.",
} as const;

export const CARDS: readonly Card[] = [
  {
    id: "memory",
    title: "Claude forgets. On purpose.",
    body: "Each new session starts from a blank page. That keeps things fast and private, but it means Claude doesn't remember yesterday unless something tells it. Promptite gives it two things to read: your house rules and your project notes.",
  },
  {
    id: "claude-md",
    title: "CLAUDE.md, your house rules",
    body: "A plain text file in your Claude folder. Claude reads it at the start of every session: who you are, how you like to be talked to, which tools you have. Change it any time, in plain English, or ask Claude to change it for you.",
  },
  {
    id: "save",
    title: "Why you type \"save\"",
    body: "\"save\" makes Claude write down what you did, where you are and what's next, in a small file per project. Next time, type RESUME and the project name: Claude reads that file and picks up where you stopped.",
  },
  {
    id: "context",
    title: "The context: Claude's desk",
    body: "Everything in the current conversation sits on Claude's desk. When the desk gets full, answers get slower and less sharp. Your status bar shows how full it is. Near 100%: save, type /clear, then RESUME. Fresh desk, same project.",
  },
  {
    id: "limits",
    title: "Credits and limits",
    body: "Your plan gives you an allowance that refills every 5 hours, plus a weekly one. Big tasks use more. The status bar shows both, with the time until they refill. By default nothing extra is charged: when it runs out, you wait for the refill.",
  },
  {
    id: "modes",
    title: "Who decides: you or Claude?",
    body: "In Manual mode, Claude asks before every action. In auto mode, a safety checker reviews its actions for you. Press Shift+Tab to switch; the line under the prompt shows the mode. Promptite lets you choose, and never turns safety checks off.",
  },
];

export const PROMISES: readonly string[] = [
  "use only official tools, each checked against its documentation, with the date",
  "never ask you for an API key or a credit card",
  "let you choose Manual mode, where Claude asks before every action",
  "keep everything in one Claude folder on your computer",
  "set up a save system so Claude remembers you",
  "work the same on Mac and Windows",
  "keep your answers in your browser: no account, no cookies, no tracking",
  "save you an afternoon of tutorials",
];

export const FAQ: readonly Card[] = [
  {
    id: "terminal",
    title: "The terminal scares me.",
    body: "You'll paste two lines and press Enter. We show you exactly what you should see after each one. After that, you just talk to Claude in plain English.",
  },
  {
    id: "safety",
    title: "Is it safe to let an AI touch my computer?",
    body: "Claude works inside one folder, and you choose how careful it is. In Manual mode it asks before every action. Tools come from official sources only, and nothing is sent, bought or deleted without asking you.",
  },
  {
    id: "cost",
    title: "How much does it cost?",
    body: "Promptite is free and open source. You need a Claude Pro plan or above, because the free plan doesn't include Claude Code. Every tool we suggest has a free option.",
  },
];
