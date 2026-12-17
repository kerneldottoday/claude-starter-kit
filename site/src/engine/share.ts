import { chosenArchetypes } from "./archetypes";
import { normalizePicks } from "./selection";
import type { Archetype, ArchetypeId, CatalogItem, Language, Os, Shareable } from "./types";

/**
 * A setup written in the page address, after the "#". That part of an address is never sent
 * to a server, so "your answers never leave your browser" stays true. The name is not included.
 */
export const SHARE_PREFIX = "#my?";

const OSES = ["mac", "windows", "linux"] as const;
const PLANS = ["pro", "max", "ultra"] as const;
/** The languages of the page, and the ones Claude can be asked to speak. */
export const LANGUAGES = ["en", "fr", "es", "de"] as const;
const LEVELS = ["new", "some"] as const;
const CAUTIONS = ["careful", "relaxed"] as const;
const SITUATIONS = ["fresh", "installed", "update"] as const;

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return allowed.find((a) => a === value) ?? fallback;
}

function paramsOf(hash: string): URLSearchParams | null {
  return hash.startsWith(SHARE_PREFIX) ? new URLSearchParams(hash.slice(SHARE_PREFIX.length)) : null;
}

/** The computer a link names, or null: no link, no "os", or a value we don't know. */
export function sharedOs(hash: string): Os | null {
  const value = paramsOf(hash)?.get("os");
  return OSES.find((o) => o === value) ?? null;
}

/**
 * "#my?os=mac&plan=pro&lang=fr&level=new&mode=careful&from=update&profile=organizer.writer&tools=gmail.notion" ("from" only when not a fresh start)
 * `osKnown` false = leave the computer out: a link made on a phone must not force a guess on the computer that opens it.
 */
export function encodeShare(state: Shareable, catalog: readonly CatalogItem[], osKnown = true): string {
  const params = new URLSearchParams({
    ...(osKnown ? { os: state.os } : {}),
    plan: state.plan,
    lang: state.language,
    level: state.level,
    mode: state.caution,
  });
  if (state.situation !== "fresh") params.set("from", state.situation);
  if (state.archetypes.length > 0) params.set("profile", state.archetypes.join("."));
  const tools = catalog.filter((i) => !i.locked && state.picks.includes(i.id)).map((i) => i.id);
  if (tools.length > 0) params.set("tools", tools.join("."));
  return `${SHARE_PREFIX}${params.toString()}`;
}

/** One profile (the links made before several could be lit) or several, joined by dots. Unknown names are dropped. */
function profilesOf(value: string | null, archetypes: readonly Archetype[]): readonly ArchetypeId[] {
  const named = (value ?? "").split(".").flatMap((name) => archetypes.find((a) => a.id === name)?.id ?? []);
  return chosenArchetypes(named, archetypes).map((a) => a.id);
}

/**
 * Reads a setup back from the address. null = this is not a setup link (a plain anchor, or nothing).
 * Anything unknown or malformed falls back to `fallback`, field by field: a link never breaks the page.
 */
export function decodeShare(
  hash: string,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  fallback: Shareable,
): Shareable | null {
  const params = paramsOf(hash);
  if (!params) return null;
  const os = sharedOs(hash) ?? fallback.os;
  const known = new Set(catalog.map((i) => i.id));
  const tools = (params.get("tools") ?? "").split(".").filter((id) => known.has(id));
  return {
    os,
    plan: oneOf(params.get("plan"), PLANS, fallback.plan),
    language: oneOf(params.get("lang"), LANGUAGES, fallback.language),
    level: oneOf(params.get("level"), LEVELS, fallback.level),
    caution: oneOf(params.get("mode"), CAUTIONS, fallback.caution),
    situation: oneOf(params.get("from"), SITUATIONS, fallback.situation),
    archetypes: profilesOf(params.get("profile"), archetypes),
    picks: normalizePicks(catalog, tools, os),
  };
}

const SWITCH = "switch";

/**
 * The end of the address when the person changes the language of the page: their choices come along.
 * Claude's own language follows, unless they had picked another one than the page's. A plain anchor (#faq) stays.
 */
export function switchHash(hash: string, from: Language, to: Language): string {
  const params = paramsOf(hash);
  if (!params) return hash;
  if (params.get("lang") === from) params.set("lang", to);
  params.set(SWITCH, "1");
  return `${SHARE_PREFIX}${params.toString()}`;
}

/** true = the person just changed the language: the choices in the address are their own, not a link someone sent. */
export function isSwitch(hash: string): boolean {
  return paramsOf(hash)?.get(SWITCH) === "1";
}
