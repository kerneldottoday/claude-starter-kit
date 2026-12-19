import { z } from "zod";
import { PACKS } from "./catalogSkills";
import type { Archetype, CatalogItem, Category, Pack } from "./types";

const OS = z.enum(["mac", "windows", "linux"]);
const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

const stepSchema = z.discriminatedUnion("by", [
  z.object({ by: z.literal("claude"), run: z.string().min(1), os: OS.optional() }),
  z.object({
    by: z.literal("you"),
    where: z.enum(["claude", "browser", "terminal", "screen"]),
    action: z.string().min(1),
    os: OS.optional(),
  }),
]);

function itemSchema(categoryIds: readonly string[]) {
  const [first, ...rest] = categoryIds;
  if (first === undefined) throw new Error("no categories");
  return z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(1),
    blurb: z.string().min(1).max(120),
    category: z.enum([first, ...rest]),
    kind: z.enum(["builtin", "connector", "mcp", "skill", "cli", "extension"]),
    os: z.array(OS).min(1),
    needsAccount: z.string().min(1).nullable(),
    origin: z.enum(["anthropic", "startite", "maker", "community"]),
    by: z.string().min(1).max(40).optional(),
    repo: z.string().regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/).optional(),
    source: z.string().url(),
    verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
    setup: z.array(stepSchema),
    forClaude: z.string().min(1),
    summary: z.string().min(1).max(80).optional(),
    locked: z.boolean().optional(),
    connector: z.string().min(1).optional(),
    early: z.boolean().optional(),
    outside: z.string().min(1).max(120).optional(),
    note: z.string().min(1).optional(),
    pack: z.string().min(1).optional(),
    needsGit: z.boolean().optional(),
  });
}

/** Who makes it must be said for a maker or a community tool, and community tools stay on their own shelf. */
function checkOrigin(item: CatalogItem): void {
  const named = item.origin === "maker" || item.origin === "community";
  if (named !== (item.by !== undefined)) throw new Error(`${item.id}: "by" goes with a maker or community tool, and only with one`);
  if ((item.origin === "community") !== (item.category === "community")) throw new Error(`${item.id}: community tools live in the community category, and only there`);
  if (item.origin === "community" && item.locked) throw new Error(`${item.id}: a community tool is never locked`);
  if ((item.origin === "community") !== (item.repo !== undefined)) throw new Error(`${item.id}: a community tool links to its GitHub repository, and only one does`);
}

function checkPack(item: CatalogItem, packs: readonly Pack[]): void {
  if (item.pack === undefined) return;
  if (!packs.some((p) => p.id === item.pack)) throw new Error(`${item.id}: unknown pack ${item.pack}`);
  if (item.setup.length > 0) throw new Error(`${item.id}: a pack member takes no setup steps, its pack installs it`);
}

function checkIntegrity(item: CatalogItem, packs: readonly Pack[]): void {
  checkOrigin(item);
  checkPack(item, packs);
  const isConnector = item.connector !== undefined;
  if ((item.kind === "connector") !== isConnector) throw new Error(`${item.id}: a connector needs its claude.ai name, and only a connector has one`);
  if (isConnector && item.setup.length > 0) throw new Error(`${item.id}: connectors are set up together, they take no setup steps`);
  if (item.kind !== "builtin" && !isConnector && item.pack === undefined && item.setup.length === 0) throw new Error(`${item.id}: no setup steps`);
  for (const step of item.setup) {
    if (step.os !== undefined && !item.os.includes(step.os)) {
      throw new Error(`${item.id}: setup step for unsupported os ${step.os}`);
    }
  }
  if (textsOf(item).some((t) => CONTROL_CHARS.test(t))) throw new Error(`${item.id}: control character in text`);
}

function textsOf(item: CatalogItem): readonly string[] {
  const steps = item.setup.map((s) => (s.by === "claude" ? s.run : s.action));
  const extras = [item.needsAccount, item.connector, item.outside, item.note, item.by].flatMap((t) => (t ? [t] : []));
  return [item.name, item.blurb, item.forClaude, item.source, ...extras, ...steps];
}

/** Throws with a clear message if the catalog is malformed. */
export function validateCatalog(catalog: readonly CatalogItem[], categories: readonly Category[], packs: readonly Pack[] = PACKS): void {
  const schema = itemSchema(categories.map((c) => c.id));
  const seen = new Set<string>();
  for (const item of catalog) {
    schema.parse(item);
    if (seen.has(item.id)) throw new Error(`duplicate id: ${item.id}`);
    seen.add(item.id);
    checkIntegrity(item, packs);
  }
}

/** Throws if an archetype picks an unknown or locked item. */
export function validateArchetypes(archetypes: readonly Archetype[], catalog: readonly CatalogItem[]): void {
  const byId = new Map(catalog.map((i) => [i.id, i]));
  for (const a of archetypes) {
    for (const pick of a.picks) {
      const item = byId.get(pick);
      if (!item) throw new Error(`${a.id}: unknown pick ${pick}`);
      if (item.locked) throw new Error(`${a.id}: locked pick ${pick} (essentials are implicit)`);
      if (item.origin === "community") throw new Error(`${a.id}: community pick ${pick} (a profile never ticks a community tool)`);
    }
    for (const id of a.suggests ?? []) {
      const item = byId.get(id);
      if (!item) throw new Error(`${a.id}: unknown suggestion ${id}`);
      if (item.locked || a.picks.includes(id)) throw new Error(`${a.id}: ${id} is already included, don't suggest it too`);
    }
  }
}
