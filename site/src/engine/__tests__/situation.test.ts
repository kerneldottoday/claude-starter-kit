import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildClaudeMd } from "../claudeMd";
import { installSteps, returnCommand } from "../install";
import { buildPrompt } from "../prompt";
import { applyArchetype, initialPicks } from "../selection";
import { decodeShare, encodeShare, SHARE_PREFIX } from "../share";
import { buildStartHere } from "../startHere";
import { planSummary } from "../summary";
import type { Os, Profile, Shareable, Situation } from "../types";

const OSES = ["mac", "windows", "linux"] as const;

function profile(situation: Situation, os: Os = "windows", extra: Partial<Profile> = {}): Profile {
  return {
    os,
    plan: "pro",
    language: "en",
    level: "new",
    caution: "careful",
    situation,
    archetypes: ["organizer"],
    picks: applyArchetype(CATALOG, ARCHETYPES, "organizer"),
    name: null,
    ...extra,
  };
}

describe("installSteps by situation", () => {
  it.each(OSES)("%s, already installed: no installer, an update, then Claude in its own folder", (os) => {
    const cmds = installSteps(os, false, "installed").map((s) => s.command);
    expect(cmds.join(" ")).not.toMatch(/install\.(sh|ps1)/);
    expect(cmds).toContain("claude update");
    const last = installSteps(os, false, "installed").filter((s) => !s.optional).at(-1);
    expect(last?.command).toMatch(/Claude.*claude$/);
  });

  it.each(OSES)("%s, made with Startite before: an update, then back into the same folder", (os) => {
    const steps = installSteps(os, false, "update");
    expect(steps.map((s) => s.command)).toContain("claude update");
    expect(steps.map((s) => s.command).join(" ")).not.toMatch(/install\.(sh|ps1)|mkdir/);
    expect(steps.at(-1)?.command).toBe(returnCommand(os));
  });

  it("a fresh computer keeps the full install", () => {
    expect(installSteps("mac")).toEqual(installSteps("mac", false, "fresh"));
  });

  it("Windows still needs Git for GitHub when Claude Code is already there", () => {
    const git = installSteps("windows", true, "installed").find((s) => s.command?.includes("Git.Git"));
    expect(git?.optional).toBe(false);
  });
});

describe("the situation in a link", () => {
  const base: Shareable = {
    os: "mac",
    plan: "pro",
    language: "en",
    level: "new",
    caution: "careful",
    situation: "fresh",
    archetypes: [],
    picks: initialPicks(CATALOG),
  };

  it("round-trips, and a fresh start stays out of the address", () => {
    for (const situation of ["fresh", "installed", "update"] as const) {
      const state = { ...base, situation };
      expect(decodeShare(encodeShare(state, CATALOG), CATALOG, ARCHETYPES, base)).toEqual(state);
    }
    expect(encodeShare(base, CATALOG)).not.toContain("from=");
    expect(encodeShare({ ...base, situation: "update" }, CATALOG)).toContain("from=update");
  });

  it("an unknown value falls back", () => {
    expect(decodeShare(`${SHARE_PREFIX}from=hacker`, CATALOG, ARCHETYPES, base)?.situation).toBe("fresh");
  });
});

describe("CHECKUP, for coming back after a long break", () => {
  it("is a magic word in CLAUDE.md and in START-HERE", () => {
    expect(buildClaudeMd(profile("fresh"), CATALOG, ARCHETYPES)).toMatch(/"CHECKUP" →.*claude --version.*\/mcp/);
    for (const os of OSES) expect(buildStartHere(os)).toMatch(/CHECKUP/);
  });
});

describe("the update prompt", () => {
  const prompt = buildPrompt(profile("update"), CATALOG, ARCHETYPES);

  it("never rebuilds the folder: it reads it and keeps everything", () => {
    expect(prompt).not.toContain("Write CLAUDE.md with exactly this content");
    expect(prompt).not.toMatch(/STEP 1 — Create this structure/);
    expect(prompt).toMatch(/without losing anything/);
    expect(prompt).toMatch(/Never delete or overwrite one of my files/);
    expect(prompt).toMatch(/Read CLAUDE\.md, memory\/me\.md and memory\/INDEX\.md/);
  });

  it("stops in a folder that was not made with Startite", () => {
    expect(prompt).toMatch(/If this folder has no CLAUDE\.md or no memory\/INDEX\.md, stop/);
    expect(prompt).toContain(returnCommand("windows"));
  });

  it("offers the current rules as a comparison, and asks before adding a line", () => {
    expect(prompt).toContain(buildClaudeMd(profile("update"), CATALOG, ARCHETYPES));
    expect(prompt).toMatch(/ask me which ones to add/);
  });

  it("checks the tools already there before adding new ones, and saves before any new tool", () => {
    const at = (text: string) => prompt.indexOf(text);
    expect(at("/mcp")).toBeGreaterThan(0);
    const save = at('"save"');
    expect(save).toBeGreaterThan(at("/mcp"));
    expect(at("- Connectors (")).toBeGreaterThan(save);
    expect(prompt).toMatch(/already in the "My tools" part of my CLAUDE\.md: skip it/);
  });

  it("keeps the person's language and mode, and is deterministic", () => {
    const fr = buildPrompt(profile("update", "mac", { language: "fr", caution: "relaxed" }), CATALOG, ARCHETYPES);
    expect(fr).toContain("Talk to me in French");
    expect(fr).toContain("⏵⏵ auto mode on");
    expect(buildPrompt(profile("update"), CATALOG, ARCHETYPES)).toBe(prompt);
    expect(prompt).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
  });

  it("skips the first-day interview tools: the person already has a profile", () => {
    expect(prompt).not.toContain("- Bring your ChatGPT memory:");
    expect(planSummary(profile("update"), CATALOG, ARCHETYPES).join(" ")).not.toMatch(/ChatGPT/);
  });

  it("an already-installed Claude gets the normal first-day prompt", () => {
    expect(buildPrompt(profile("installed"), CATALOG, ARCHETYPES)).toBe(buildPrompt(profile("fresh"), CATALOG, ARCHETYPES));
  });
});

describe("planSummary by situation", () => {
  it("an update says it keeps everything and does not promise a new folder", () => {
    const lines = planSummary(profile("update"), CATALOG, ARCHETYPES);
    expect(lines.join(" ")).not.toMatch(/Creates your Claude folder/);
    expect(lines.join(" ")).toMatch(/keeps everything/i);
    expect(lines.join(" ")).toMatch(/connects Gmail/);
  });
});
