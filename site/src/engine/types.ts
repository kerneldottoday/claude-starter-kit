/** Shared types for the Startite engine. Pure data, no logic. */

export type Os = "mac" | "windows" | "linux";
export type Plan = "pro" | "max" | "ultra";
export type Language = "en" | "fr" | "es" | "de";
export type Level = "new" | "some";
export type Caution = "careful" | "relaxed";
/** Where the person starts: a computer without Claude Code, Claude Code already there, or a folder made with Startite before. */
export type Situation = "fresh" | "installed" | "update";

export type CategoryId =
  | "essentials"
  | "write"
  | "organize"
  | "website"
  | "research"
  | "learn"
  | "data"
  | "create"
  | "automate"
  | "community";

export type ArchetypeId = "writer" | "organizer" | "builder" | "analyst" | "automator" | "marketer" | "creator" | "student";

/** Who makes a tool: Anthropic, Startite, the company behind the app, or an independent author. */
export type Origin = "anthropic" | "startite" | "maker" | "community";

/** One setup action. "claude" = a shell command Claude runs (after asking); "you" = something the person does. */
export type SetupStep =
  | { readonly by: "claude"; readonly run: string; readonly os?: Os }
  | {
      readonly by: "you";
      readonly where: "claude" | "browser" | "terminal" | "screen";
      readonly action: string;
      readonly os?: Os;
    };

export interface CatalogItem {
  readonly id: string;
  readonly name: string;
  readonly blurb: string;
  readonly category: CategoryId;
  readonly kind: "builtin" | "connector" | "mcp" | "skill" | "cli" | "extension";
  readonly os: readonly Os[];
  /** Account the person needs, e.g. "GitHub (free)". null = none. */
  readonly needsAccount: string | null;
  readonly origin: Origin;
  /** Who makes it, when it is not Anthropic or Startite: "Notion", "Corey Haines". */
  readonly by?: string;
  /** A community tool's GitHub repository: the card links to it with the GitHub mark. */
  readonly repo?: string;
  readonly source: string;
  /** ISO date of the last manual check against the official docs. null = not verified yet. */
  readonly verifiedAt: string | null;
  readonly setup: readonly SetupStep[];
  /** One line written in CLAUDE.md under "My tools". */
  readonly forClaude: string;
  /** Custom line for "What Claude will do". Default: "Sets up <name>". */
  readonly summary?: string;
  /** Always included, cannot be unticked. */
  readonly locked?: boolean;
  /** Name in claude.ai's connector list. All connectors are added in one trip to the browser. */
  readonly connector?: string;
  /** Set up before the first save. Everything else waits until the work is saved. */
  readonly early?: boolean;
  /** What this tool changes outside the Claude folder. Claude says it before starting. */
  readonly outside?: string;
  /** One extra instruction for Claude, given before the steps. */
  readonly note?: string;
  /** Installed with others in one go: the id of its pack. A pack member has no steps of its own. */
  readonly pack?: string;
  /** Its install copies a repository with git: on Windows the Git step stops being optional. */
  readonly needsGit?: boolean;
}

/** Several skills that come in one install. */
export interface Pack {
  readonly id: string;
  readonly name: string;
  readonly run: string;
  readonly outside: string;
  readonly note: string;
}

export interface Category {
  readonly id: CategoryId;
  readonly title: string;
}

export interface Archetype {
  readonly id: ArchetypeId;
  readonly name: string;
  readonly tagline: string;
  readonly picks: readonly string[];
  /** Tools that fit the profile but are left to the person: community tools, or ones with more to install. Never ticked, only offered. */
  readonly suggests?: readonly string[];
  readonly missions: readonly [string, string, string];
}

export interface Profile {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly level: Level;
  readonly caution: Caution;
  readonly situation: Situation;
  /** The profiles the person lit, in the order they chose them. Empty = none. */
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
  /** Optional first name Claude should use. Never leaves the browser. */
  readonly name: string | null;
}

export interface InstallStep {
  readonly title: string;
  readonly command: string | null;
  readonly note: string;
  /** What the person sees when the step worked. */
  readonly expect: string;
  readonly optional: boolean;
}

/** The part of the page state that fits in a link. The name is left out on purpose. */
export interface Shareable {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly level: Level;
  readonly caution: Caution;
  readonly situation: Situation;
  /** The profiles the person lit, in the order they chose them. Empty = none. */
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
}
