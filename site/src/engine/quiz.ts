import { MAX_ARCHETYPES } from "./archetypes";
import { applyArchetype, normalizePicks } from "./selection";
import type { Archetype, ArchetypeId, CatalogItem, Os } from "./types";

/** Raw answers from the optional quiz: only what step 1 of the page does not already ask. */
export interface QuizAnswers {
  readonly goals: readonly string[];
  readonly tools: readonly string[];
}

export interface QuizResult {
  /** Every profile that got an answer, the most voted first, three at most. */
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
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
  readonly options: readonly QuizOption[];
}

const opt = (value: string, label: string, adds: readonly string[] = [], votes?: ArchetypeId): QuizOption =>
  votes ? { value, label, adds, votes } : { value, label, adds };

export const QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "goals",
    title: "What do you want Claude to do for you? (pick all that apply)",
    options: [
      opt("write", "Write documents, posts, PDFs", ["documents"], "writer"),
      opt("organize", "Organize my emails, calendar and lists", [], "organizer"),
      opt("website", "Make a website or a small app", ["github", "vercel"], "builder"),
      opt("data", "Understand my numbers and spreadsheets", ["data-pages"], "analyst"),
      opt("automate", "Automate boring, repetitive tasks", ["zapier"], "automator"),
      opt("create", "Create visuals and social posts", ["canva", "posters"], "creator"),
      opt("market", "Promote or sell something", [], "marketer"),
      opt("learn", "Study or learn something new", [], "student"),
    ],
  },
  {
    id: "tools",
    title: "Where do your emails, calendar and notes live? (pick what you use, or nothing)",
    options: [
      opt("gmail", "Gmail", ["gmail"]),
      opt("google-calendar", "Google Calendar", ["google-calendar"]),
      opt("google-drive", "Google Drive", ["google-drive"]),
      opt("microsoft-365", "Outlook or OneDrive (Microsoft)", ["microsoft-365"]),
      opt("notion", "Notion", ["notion"]),
    ],
  },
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

/** Profiles with at least one vote: most votes first, then the order of the list. Same answers = same result. */
function chooseArchetypes(goals: readonly QuizOption[], archetypes: readonly Archetype[]): readonly ArchetypeId[] {
  const votes = goals.flatMap((g) => (g.votes ? [g.votes] : []));
  if (votes.length === 0) return ["organizer"];
  const count = (id: ArchetypeId) => votes.filter((v) => v === id).length;
  const voted = archetypes.filter((a) => count(a.id) > 0);
  const ranked = [...voted].sort((a, b) => count(b.id) - count(a.id) || voted.indexOf(a) - voted.indexOf(b));
  return ranked.slice(0, MAX_ARCHETYPES).map((a) => a.id);
}

/**
 * Turn quiz answers into profiles and their ticked boxes. Same answers = same result.
 * The services of the second question (mail, calendar, notes) are only ticked when the person
 * says they use them: a profile never connects an account the person doesn't have.
 */
export function scoreQuiz(
  answers: QuizAnswers,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  os: Os,
): QuizResult {
  const goals = answers.goals.map((g) => pick("goals", g));
  const tools = answers.tools.map((t) => pick("tools", t));
  const chosen = chooseArchetypes(goals, archetypes);
  const services = new Set(optionsOf("tools").flatMap((o) => o.adds));
  const fromProfile = [...chosen.flatMap((id) => applyArchetype(catalog, archetypes, id)), ...goals.flatMap((o) => o.adds)];
  const wanted = [...fromProfile.filter((id) => !services.has(id)), ...tools.flatMap((o) => o.adds)];
  return { archetypes: chosen, picks: normalizePicks(catalog, wanted, os) };
}
