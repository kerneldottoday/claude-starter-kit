import type { Archetype } from "./types";

/** Order matters: it breaks ties in the quiz. Picks never include essentials (they are implicit). */
export const ARCHETYPES: readonly Archetype[] = [
  {
    id: "writer",
    name: "The Writer",
    tagline: "You turn ideas into documents, posts and stories.",
    picks: ["documents", "google-drive", "web-research"],
    missions: [
      "My first PDF: a nicely designed document made from my notes",
      "A writing helper that keeps my style and my drafts organized",
      "My first website to show my writing",
    ],
  },
  {
    id: "organizer",
    name: "The Organizer",
    tagline: "You want your emails, calendar and lists under control.",
    picks: ["gmail", "google-calendar", "google-drive", "notion"],
    missions: [
      "My weekly plan, made from my emails and my calendar",
      "My personal organization system (a small app made just for me)",
      "My first PDF: a tidy summary of my week",
    ],
  },
  {
    id: "builder",
    name: "The Builder",
    tagline: "You want to make websites and small apps.",
    picks: ["github", "vercel", "web-research"],
    missions: [
      "My first website, online with a real link",
      "A small app that solves one of my daily problems",
      "My first PDF: a one-page presentation of my project",
    ],
  },
  {
    id: "analyst",
    name: "The Analyst",
    tagline: "You want answers from your numbers and files.",
    picks: ["documents", "data-pages", "google-drive", "web-research"],
    missions: [
      "My first chart page, made from one of my spreadsheets",
      "A dashboard that updates from my files",
      "My first PDF report",
    ],
  },
  {
    id: "automator",
    name: "The Automator",
    tagline: "You want the boring, repetitive stuff done for you.",
    picks: ["gmail", "zapier", "claude-in-chrome"],
    missions: [
      "My first automation: a summary of my inbox, whenever I ask",
      "A browser task Claude does for me, with my permission",
      "My personal organization system (a small app made just for me)",
    ],
  },
];

export const GENERIC_MISSIONS: readonly [string, string, string] = [
  "My first PDF",
  "My personal organization system (a small app made just for me)",
  "My first website",
];
