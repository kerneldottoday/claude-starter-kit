import { applyArchetype, normalizePicks } from "./selection";
import type { Archetype, ArchetypeId, CatalogItem, Caution, Language, Level, Os, Plan, Profile } from "./types";

/** Raw answers from the optional 2-minute quiz. */
export interface QuizAnswers {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly goals: readonly string[];
  readonly tools: readonly string[];
  readonly level: Level;
  readonly caution: Caution;
  readonly name: string;
}

export interface QuizOption {
  readonly value: string;
  readonly label: string;
  readonly adds: readonly string[];
  readonly votes?: ArchetypeId;
}

export interface QuizQuestion {
  readonly id: keyof QuizAnswers;
  readonly title: string;
  readonly kind: "single" | "multi" | "text";
  readonly options: readonly QuizOption[];
}

const opt = (value: string, label: string, adds: readonly string[] = [], votes?: ArchetypeId): QuizOption =>
  votes ? { value, label, adds, votes } : { value, label, adds };

export const QUESTIONS: readonly QuizQuestion[] = [
  { id: "os", title: "Which computer do you use?", kind: "single", options: [opt("mac", "Mac"), opt("windows", "Windows")] },
  {
    id: "plan",
    title: "Which Claude plan do you have (or will you take)?",
    kind: "single",
    options: [opt("pro", "Pro"), opt("max", "Max"), opt("ultra", "Ultra")],
  },
  {
    id: "language",
    title: "Which language should Claude speak with you?",
    kind: "single",
    options: [opt("en", "English"), opt("fr", "Français"), opt("es", "Español"), opt("de", "Deutsch")],
  },
  {
    id: "goals",
    title: "What do you want Claude to do for you? (pick all that apply)",
    kind: "multi",
    options: [
      opt("write", "Write documents, posts, PDFs", ["documents"], "writer"),
      opt("organize", "Organize my emails, calendar and lists", ["google-calendar"], "organizer"),
      opt("website", "Make a website or a small app", ["github", "vercel"], "builder"),
      opt("data", "Understand my numbers and spreadsheets", ["data-pages"], "analyst"),
      opt("automate", "Automate boring, repetitive tasks", ["zapier"], "automator"),
      opt("create", "Create visuals and social posts", ["canva"], "writer"),
    ],
  },
  {
    id: "tools",
    title: "Which of these do you already use?",
    kind: "multi",
    options: [
      opt("gmail", "Gmail", ["gmail"]),
      opt("google-calendar", "Google Calendar", ["google-calendar"]),
      opt("google-drive", "Google Drive", ["google-drive"]),
      opt("notion", "Notion", ["notion"]),
      opt("canva", "Canva", ["canva"]),
      opt("github", "GitHub", ["github"]),
    ],
  },
  {
    id: "level",
    title: "Have you ever used a terminal (the black window with text)?",
    kind: "single",
    options: [opt("new", "Never, or almost never"), opt("some", "A few times")],
  },
  {
    id: "caution",
    title: "How careful should Claude be?",
    kind: "single",
    options: [opt("careful", "Ask me before every action"), opt("relaxed", "Ask for big things only, once I'm used to it")],
  },
  { id: "name", title: "What should Claude call you? (optional, stays on your computer)", kind: "text", options: [] },
];

function optionsOf(id: keyof QuizAnswers): readonly QuizOption[] {
  return QUESTIONS.find((q) => q.id === id)?.options ?? [];
}

function pick(id: keyof QuizAnswers, value: string): QuizOption {
  const found = optionsOf(id).find((o) => o.value === value);
  if (!found) throw new Error(`unknown option for ${id}: ${value}`);
  return found;
}

/** Letters, spaces, dots, dashes and apostrophes only; 40 characters max; empty = null. */
export function sanitizeName(raw: string): string | null {
  const clean = raw.replace(/[^\p{L}\p{M} .'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40).trim();
  return clean === "" ? null : clean;
}

function chooseArchetype(goals: readonly QuizOption[], archetypes: readonly Archetype[]): ArchetypeId {
  const votes = goals.flatMap((g) => (g.votes ? [g.votes] : []));
  if (votes.length === 0) return "organizer";
  const count = (id: ArchetypeId) => votes.filter((v) => v === id).length;
  const best = Math.max(...archetypes.map((a) => count(a.id)));
  const winner = archetypes.find((a) => count(a.id) === best);
  if (!winner) throw new Error("no archetype");
  return winner.id;
}

/** Turn quiz answers into a profile. Same answers = same profile. */
export function scoreQuiz(
  answers: QuizAnswers,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
): Profile {
  for (const id of ["os", "plan", "language", "level", "caution"] as const) pick(id, answers[id]);
  const goals = answers.goals.map((g) => pick("goals", g));
  const tools = answers.tools.map((t) => pick("tools", t));
  const archetype = chooseArchetype(goals, archetypes);
  const adds = [...goals, ...tools].flatMap((o) => o.adds);
  return {
    os: answers.os,
    plan: answers.plan,
    language: answers.language,
    level: answers.level,
    caution: answers.caution,
    archetype,
    picks: normalizePicks(catalog, [...applyArchetype(catalog, archetypes, archetype), ...adds], answers.os),
    name: sanitizeName(answers.name),
  };
}
