import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { applyArchetype } from "../selection";
import { installSteps } from "../install";
import { buildClaudeMd } from "../claudeMd";
import { buildPrompt } from "../prompt";
import type { ArchetypeId, Os, Profile } from "../types";

function profileFor(archetype: ArchetypeId, os: Os = "mac", extra: Partial<Profile> = {}): Profile {
  return {
    os,
    plan: "pro",
    language: "en",
    level: "new",
    caution: "careful",
    archetype,
    picks: applyArchetype(CATALOG, ARCHETYPES, archetype),
    name: null,
    ...extra,
  };
}

describe("installSteps", () => {
  it("mac uses the official install script", () => {
    const cmds = installSteps("mac").map((s) => s.command);
    expect(cmds).toContain("curl -fsSL https://claude.ai/install.sh | bash");
  });

  it("windows uses the official PowerShell installer and offers Git as optional", () => {
    const steps = installSteps("windows");
    expect(steps.map((s) => s.command)).toContain("irm https://claude.ai/install.ps1 | iex");
    const git = steps.find((s) => s.command?.includes("Git.Git"));
    expect(git?.optional).toBe(true);
  });

  it("ends by starting Claude in a dedicated folder", () => {
    for (const os of ["mac", "windows"] as const) {
      const last = installSteps(os).at(-1);
      expect(last?.command).toMatch(/Claude.*claude$/);
    }
  });
});

describe("buildClaudeMd", () => {
  it("lists one line per picked tool", () => {
    const p = profileFor("builder");
    const md = buildClaudeMd(p, CATALOG, ARCHETYPES);
    for (const id of p.picks) {
      const item = CATALOG.find((i) => i.id === id);
      expect(md).toContain(item?.forClaude);
    }
  });

  it("uses the name when given and the language", () => {
    const md = buildClaudeMd(profileFor("writer", "mac", { name: "Abby", language: "fr" }), CATALOG, ARCHETYPES);
    expect(md).toContain("Call me Abby.");
    expect(md).toContain("Talk to me in French");
  });

  it("careful = stay in Manual mode; relaxed = explain auto mode later", () => {
    const careful = buildClaudeMd(profileFor("writer"), CATALOG, ARCHETYPES);
    const relaxed = buildClaudeMd(profileFor("writer", "mac", { caution: "relaxed" }), CATALOG, ARCHETYPES);
    expect(careful).toMatch(/Manual mode/);
    expect(relaxed).toMatch(/auto mode/);
    expect(careful).not.toEqual(relaxed);
  });
});

describe("buildPrompt", () => {
  it.each(ARCHETYPES.flatMap((a) => (["mac", "windows"] as const).map((os) => [a.id, os] as const)))(
    "%s on %s is deterministic and complete",
    (archetype, os) => {
      const p = profileFor(archetype, os);
      const prompt = buildPrompt(p, CATALOG, ARCHETYPES);
      expect(buildPrompt(p, CATALOG, ARCHETYPES)).toBe(prompt);
      expect(prompt).toContain(buildClaudeMd(p, CATALOG, ARCHETYPES));
      for (const m of ARCHETYPES.find((a) => a.id === archetype)?.missions ?? []) expect(prompt).toContain(m);
      expect(prompt).toMatch(/first "save"/);
      expect(prompt).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
      expect(prompt).toMatchSnapshot();
    },
  );

  it("only includes setup steps for the chosen OS", () => {
    const winOnly = CATALOG.flatMap((i) => i.setup).find((s) => s.os === "windows");
    if (!winOnly) return;
    const text = winOnly.by === "claude" ? winOnly.run : winOnly.action;
    const macPrompt = buildPrompt(profileFor("builder", "mac"), CATALOG, ARCHETYPES);
    expect(macPrompt).not.toContain(text);
  });

  it("careful = pins Manual mode in the project settings and checks the mode line", () => {
    const prompt = buildPrompt(profileFor("writer"), CATALOG, ARCHETYPES);
    expect(prompt).toContain('{ "permissions": { "defaultMode": "manual" } }');
    expect(prompt).toContain("⏸ manual mode on");
  });

  it("relaxed = keeps the built-in auto mode, no settings file", () => {
    const prompt = buildPrompt(profileFor("writer", "mac", { caution: "relaxed" }), CATALOG, ARCHETYPES);
    expect(prompt).not.toContain("defaultMode");
    expect(prompt).toContain("⏵⏵ auto mode on");
  });

  it("order of picks does not change the prompt", () => {
    const p = profileFor("organizer");
    const shuffled = { ...p, picks: [...p.picks].reverse() };
    expect(buildPrompt(shuffled, CATALOG, ARCHETYPES)).toBe(buildPrompt(p, CATALOG, ARCHETYPES));
  });

  it("without an archetype it still builds, with generic missions", () => {
    const p = { ...profileFor("writer"), archetype: null };
    expect(buildPrompt(p, CATALOG, ARCHETYPES)).toMatch(/my first PDF/i);
  });

  it("marks unverified tools so Claude double-checks them", () => {
    const vercel = CATALOG.find((i) => i.id === "vercel");
    if (!vercel) throw new Error("fixture: vercel missing");
    const catalog = CATALOG.map((i) => (i.id === "vercel" ? { ...i, verifiedAt: null } : i));
    const p = { ...profileFor("builder"), picks: ["vercel"] };
    expect(buildPrompt(p, catalog, ARCHETYPES)).toMatch(/check the official docs first \(https:\/\/vercel\.com/);
    expect(buildPrompt(p, CATALOG, ARCHETYPES)).not.toMatch(/check the official docs first/);
  });
});
