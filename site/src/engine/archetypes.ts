import type { Archetype, ArchetypeId } from "./types";

/** Order matters: it breaks ties in the quiz. Picks never include essentials (they are implicit). */
export const ARCHETYPES: readonly Archetype[] = [
  {
    id: "writer",
    name: "The Writer",
    tagline: "You turn ideas into documents, posts and stories.",
    picks: ["documents", "google-drive", "web-research", "long-docs"],
    suggests: ["humanizer"],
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
    picks: ["github", "vercel", "web-research", "web-design", "grill-me"],
    suggests: ["react-grab"],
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
    picks: ["documents", "data-pages", "google-drive", "web-research", "wolfram"],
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
    picks: ["gmail", "zapier", "claude-in-chrome", "skill-maker"],
    missions: [
      "My first automation: a summary of my inbox, whenever I ask",
      "A browser task Claude does for me, with my permission",
      "My personal organization system (a small app made just for me)",
    ],
  },
  {
    id: "marketer",
    name: "The Marketer",
    tagline: "You have something to promote or sell, and you want people to notice.",
    picks: ["documents", "web-research", "canva", "web-design", "marketing-anthropic"],
    suggests: ["marketing", "humanizer"],
    missions: [
      "My one-page marketing plan: who I talk to, and what I tell them",
      "A page that presents my offer, with words that make people act",
      "A month of posts, written and ready to publish",
    ],
  },
  {
    id: "creator",
    name: "The Creator",
    tagline: "You want posters, visuals and pages that look like you.",
    picks: ["web-design", "canva", "posters"],
    missions: [
      "My first poster, designed from one sentence",
      "A one-page website that looks like me",
      "A set of matching visuals for my posts",
    ],
  },
  {
    id: "student",
    name: "The Student",
    tagline: "You are learning something, and you want to understand it faster.",
    picks: ["documents", "web-research", "long-docs", "claude-academy", "wolfram", "show-me", "teach"],
    missions: [
      "A study sheet made from my course notes",
      "A quiz that tests me on one chapter (a small app made just for me)",
      "My first PDF: a clean report, with its sources",
    ],
  },
  {
    id: "neo",
    name: "Neo",
    tagline: "You want to understand the machine, not just use it. All the way down the rabbit hole.",
    picks: ["show-me", "teach", "skill-maker"],
    missions: [
      "Understand 5 terminal commands, one at a time, by trying them",
      "My first skill, made by me with Claude (the day I know kung fu)",
      "See what Claude is allowed to touch on my computer, and change one setting myself",
    ],
  },
];

export const GENERIC_MISSIONS: readonly [string, string, string] = [
  "My first PDF",
  "My personal organization system (a small app made just for me)",
  "My first website",
];

/** More than three and every box is ticked: the profile stops meaning anything. */
export const MAX_ARCHETYPES = 3;

/** The chosen profiles that exist, without doubles, in the order chosen, three at most. */
export function chosenArchetypes(ids: readonly ArchetypeId[], archetypes: readonly Archetype[]): readonly Archetype[] {
  const unique = ids.filter((id, n) => ids.indexOf(id) === n);
  return unique.flatMap((id) => archetypes.find((a) => a.id === id) ?? []).slice(0, MAX_ARCHETYPES);
}

/**
 * Three missions, dealt in turn: each chosen profile gives its next mission that is not already taken.
 * One profile = its three missions. Two = first of each, then the second of the first. Three = one each.
 */
export function missionsFor(ids: readonly ArchetypeId[], archetypes: readonly Archetype[], generic: readonly string[] = GENERIC_MISSIONS): readonly string[] {
  const chosen = chosenArchetypes(ids, archetypes);
  if (chosen.length === 0) return generic;
  const rounds = [0, 1, 2].flatMap((round) => chosen.flatMap((a) => a.missions[round] ?? []));
  return rounds.filter((m, n) => rounds.indexOf(m) === n).slice(0, 3);
}
