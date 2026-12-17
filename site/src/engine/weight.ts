import { PACKS } from "./catalogSkills";
import { fill } from "./text";
import type { CatalogItem } from "./types";

/**
 * What a setup weighs BEFORE the first message: the tokens Claude Code loads at the start of every session.
 *
 * Measured on 15/12/2026 with Claude Code 2.1.347 (`claude -p /context`, Sonnet, Windows), on an empty configuration,
 * one tool at a time, then the first eight profiles as a whole: adding the parts up gives each measured total within 200 tokens.
 * Tools that need an account were measured with the tool names Claude's directory lists for them: their figure is a minimum.
 * By default only the NAMES of a tool's functions are loaded (code.claude.com/docs/en/mcp, "tool search"):
 * that is why a tool with 25 functions can weigh 400 tokens. To measure again: see weight.test.ts.
 */
export const MEASURED_ON = "2026-12-15";
/** Claude Code alone, with nothing added. */
export const CLAUDE_ALONE = 22_500;
/** The house rules (CLAUDE.md) and the essentials, the same for everyone. */
export const HOUSE_RULES = 1100;
/** Where a conversation is shortened by itself on current models (code.claude.com/docs/en/model-config, "auto"). */
export const LONG_CHAT = 400_000;

/** Tokens loaded at the start, per tool. A tool that loads nothing until it is used is at 0, and says so here. */
export const STARTUP: Readonly<Record<string, number>> = {
  documents: 1000,
  markitdown: 0,
  gmail: 700,
  "google-calendar": 200,
  "google-drive": 900,
  "microsoft-365": 200,
  notion: 2700,
  github: 0,
  vercel: 100,
  "web-research": 0,
  "data-pages": 0,
  canva: 400,
  zapier: 1000,
  "claude-in-chrome": 2000,
  node: 0,
  playwright: 400,
  todoist: 600,
  hubspot: 1100,
  wordpress: 5400,
  "claude-academy": 500,
  quizlet: 100,
  wolfram: 100,
  firecrawl: 6200,
  unsplash: 600,
  "marketing-anthropic": 1000,
  "grill-me": 100,
  "show-me": 100,
  teach: 0,
  marketing: 6900,
  humanizer: 100,
  scrapling: 1100,
  "react-grab": 0,
};

/** A pack is loaded whole, once, however many of its skills are ticked. */
export const PACK_STARTUP: Readonly<Record<string, number>> = { "anthropic-skills": 1300 };

/** Each tool also adds its line to CLAUDE.md: about 3 characters per token on these lines. */
const CHARS_PER_TOKEN = 3;

export type Level = "light" | "fair" | "heavy";
const FAIR_FROM = 7_000;
const HEAVY_FROM = 14_000;

export interface Part {
  readonly id: string;
  readonly name: string;
  readonly tokens: number;
}

export interface Weight {
  /** Everything the setup adds to Claude Code alone. */
  readonly total: number;
  /** The tools that weigh something, heaviest first. House rules are not a tool: they are in the total only. */
  readonly parts: readonly Part[];
  readonly level: Level;
}

function startupOf(item: CatalogItem): number {
  const tokens = STARTUP[item.id];
  if (tokens === undefined) throw new Error(`${item.id}: no measured weight, add it to STARTUP`);
  return tokens;
}

const ruleLine = (item: CatalogItem): number => item.forClaude.length / CHARS_PER_TOKEN;
const round = (tokens: number): number => Math.round(tokens / 100) * 100;

function levelOf(total: number): Level {
  if (total >= HEAVY_FROM) return "heavy";
  return total >= FAIR_FROM ? "fair" : "light";
}

/** The weight of the ticked tools. Essentials are in HOUSE_RULES; the members of a pack count as one part. */
export function weigh(catalog: readonly CatalogItem[], picks: readonly string[], packNames: Readonly<Record<string, string>> = {}): Weight {
  const picked = catalog.filter((i) => !i.locked && picks.includes(i.id));
  const tools = picked
    .filter((i) => i.pack === undefined)
    .map((i) => ({ id: i.id, name: i.name, tokens: startupOf(i) + ruleLine(i) }));
  const packs = PACKS.flatMap((pack) => {
    const members = picked.filter((i) => i.pack === pack.id);
    if (members.length === 0) return [];
    const lines = members.reduce((sum, m) => sum + ruleLine(m), 0);
    return [{ id: pack.id, name: packNames[pack.id] ?? pack.name, tokens: (PACK_STARTUP[pack.id] ?? 0) + lines }];
  });
  const all = [...tools, ...packs];
  const total = round(all.reduce((sum, p) => sum + p.tokens, HOUSE_RULES));
  const parts = all
    .map((p) => ({ ...p, tokens: round(p.tokens) }))
    .filter((p) => p.tokens > 0)
    .sort((a, b) => b.tokens - a.tokens);
  return { total, parts, level: levelOf(total) };
}

/** 4200 → "4.2k", 400000 → "400k", 100 → "100". */
export function shortTokens(tokens: number): string {
  if (tokens < 1000) return String(tokens);
  return `${(tokens / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}

/** The same figure with the decimal mark of the page: "4,2k" in French. */
export function tokensIn(tokens: number, decimal: string): string {
  return shortTokens(tokens).replace(".", decimal);
}

export const SPEECH_EN = {
  start: "Your setup adds about {tokens} tokens before you say a word.",
  light: "That's light.",
  fair: "Still fine, but it adds up.",
  heavy: "That's a lot to carry every day.",
  chats: "Long chats cost far more than tools.",
  heaviest: "The heaviest is {name}: keep it only if you'll use it this week.",
  decimal: ".",
};
export type SpeechWords = Readonly<typeof SPEECH_EN>;

/** What the crystal says about the current choice: one fact, one thing to do. */
export function speech(weight: Weight, w: SpeechWords = SPEECH_EN): string {
  const heaviest = weight.parts[0];
  const start = `${fill(w.start, { tokens: tokensIn(weight.total, w.decimal) })} ${w[weight.level]}`;
  if (weight.level === "light" || !heaviest) return `${start} ${w.chats}`;
  return `${start} ${fill(w.heaviest, { name: heaviest.name })}`;
}
