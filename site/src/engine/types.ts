/** Shared types for the Promptite engine. Pure data, no logic. */

export type Os = "mac" | "windows";
export type Plan = "pro" | "max" | "ultra";
export type Language = "en" | "fr" | "es" | "de";
export type Level = "new" | "some";
export type Caution = "careful" | "relaxed";

export type CategoryId =
  | "essentials"
  | "write"
  | "organize"
  | "website"
  | "research"
  | "data"
  | "create"
  | "automate";

export type ArchetypeId = "writer" | "organizer" | "builder" | "analyst" | "automator";

/** One setup action. "claude" = a shell command Claude runs (after asking); "you" = something the person does. */
export type SetupStep =
  | { readonly by: "claude"; readonly run: string; readonly os?: Os }
  | {
      readonly by: "you";
      readonly where: "claude" | "browser" | "terminal";
      readonly action: string;
      readonly os?: Os;
    };

export interface CatalogItem {
  readonly id: string;
  readonly name: string;
  readonly blurb: string;
  readonly category: CategoryId;
  readonly kind: "builtin" | "connector" | "mcp" | "skill" | "cli";
  readonly os: readonly Os[];
  /** Account the person needs, e.g. "GitHub (free)". null = none. */
  readonly needsAccount: string | null;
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
  readonly missions: readonly [string, string, string];
}

export interface Profile {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly level: Level;
  readonly caution: Caution;
  readonly archetype: ArchetypeId | null;
  readonly picks: readonly string[];
  /** Optional first name Claude should use. Never leaves the browser. */
  readonly name: string | null;
}

export interface InstallStep {
  readonly title: string;
  readonly command: string | null;
  readonly note: string;
  readonly optional: boolean;
}
