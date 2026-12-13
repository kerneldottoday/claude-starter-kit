import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { installSteps, startCommand } from "../install";
import { buildPrompt } from "../prompt";
import { applyArchetype } from "../selection";
import type { Os, Profile, Situation } from "../types";

/** Lessons from the first real run of the site (Windows, 13/12/2026). */
const OSES = ["mac", "windows", "linux"] as const;

function profile(situation: Situation, os: Os): Profile {
  return {
    os,
    plan: "pro",
    language: "en",
    level: "new",
    caution: "relaxed",
    situation,
    archetypes: ["organizer"],
    picks: applyArchetype(CATALOG, ARCHETYPES, "organizer"),
    name: null,
  };
}

describe("field test 13/12: Claude started outside the Claude folder", () => {
  it.each(OSES)("%s: the prompt checks the folder first and gives the start line", (os) => {
    const prompt = buildPrompt(profile("fresh", os), CATALOG, ARCHETYPES);
    const check = prompt.indexOf("FIRST — Check where we are");
    expect(check).toBeGreaterThan(-1);
    expect(check).toBeLessThan(prompt.indexOf("STEP 0"));
    expect(prompt).toContain(`paste ${startCommand(os)} and paste this prompt again`);
  });

  it("the start line makes the Claude folder on every computer", () => {
    expect(startCommand("windows")).toBe("mkdir $HOME\\Claude -Force; cd $HOME\\Claude -ErrorAction Stop; claude");
    expect(startCommand("mac")).toBe("mkdir -p ~/Claude && cd ~/Claude && claude");
    expect(startCommand("linux")).toBe(startCommand("mac"));
  });

  it.each(OSES)("%s: the start step says to paste the exact line, and what the top of Claude shows", (os) => {
    for (const situation of ["fresh", "installed"] as const) {
      const start = installSteps(os, false, situation).find((s) => s.command === startCommand(os));
      expect(start?.note).toContain("Paste this exact line, not just claude");
      expect(start?.expect).toContain("must end with Claude");
    }
  });

  it("the update prompt keeps its own folder check", () => {
    expect(buildPrompt(profile("update", "windows"), CATALOG, ARCHETYPES)).not.toContain("FIRST — Check where we are");
  });
});

describe("auto bench 13/12: what a beginner is shown", () => {
  it.each(["installed", "update"] as const)("%s: Claude says what a command does instead of showing it", (situation) => {
    const prompt = buildPrompt(profile(situation, "windows"), CATALOG, ARCHETYPES);
    expect(prompt).toContain("tell me in one plain line what it does, and don't show me the command itself unless I ask");
  });

  it("/reload-plugins is asked only when the skills are missing", () => {
    const prompt = buildPrompt(
      { ...profile("installed", "windows"), picks: [...profile("installed", "windows").picks, "documents"] },
      CATALOG,
      ARCHETYPES,
    );
    expect(prompt).toContain("check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins");
    expect(prompt).not.toContain("if they don't show up, ask me to type /reload-plugins");
  });
});

describe("field test 13/12: a ChatGPT profile pasted before the prompt", () => {
  it("Claude keeps it for STEP 2 and never puts it in its automatic memory", () => {
    const prompt = buildPrompt(profile("installed", "windows"), CATALOG, ARCHETYPES);
    expect(prompt).toContain("not even in your automatic memory: keep it for STEP 2");
    expect(prompt).toContain("If you already pasted it earlier in this chat, Claude uses that one.");
  });

  it("the MCP notice at start-up is explained before the person meets it", () => {
    const start = installSteps("windows", false, "installed").at(-1);
    expect(start?.expect).toContain("A notice about MCP servers or a new model can show too: ignore it for now.");
  });
});
