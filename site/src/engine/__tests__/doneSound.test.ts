import { ARCHETYPES } from "../archetypes";
import { CATALOG, SOUND_COMMAND } from "../catalog";
import { buildPrompt } from "../prompt";
import { initialPicks } from "../selection";
import type { Os, Profile } from "../types";

const OSES = ["mac", "windows", "linux"] as const;

function profile(os: Os): Profile {
  return {
    os,
    plan: "pro",
    language: "en",
    level: "new",
    caution: "relaxed",
    situation: "fresh",
    archetypes: [],
    picks: initialPicks(CATALOG),
    name: null,
  };
}

describe("the done sound", () => {
  const item = CATALOG.find((i) => i.id === "done-sound");

  it("is always included and uses only a sound the system already has", () => {
    expect(item?.locked).toBe(true);
    expect(SOUND_COMMAND.windows).toContain("$env:windir + '\\Media\\Windows Notify System Generic.wav'");
    expect(SOUND_COMMAND.mac).toBe("afplay /System/Library/Sounds/Glass.aiff");
    expect(SOUND_COMMAND.linux).toMatch(/^paplay \/usr\/share\/sounds\/freedesktop\/stereo\/complete\.oga .*\|\| true$/);
    for (const run of Object.values(SOUND_COMMAND)) expect(run).not.toMatch(/https?:|curl|wget|install/);
  });

  it.each(OSES)("%s: the prompt plays it once, then sets the two hooks in this folder only", (os) => {
    const prompt = buildPrompt(profile(os), CATALOG, ARCHETYPES);
    expect(prompt).toContain(SOUND_COMMAND[os]);
    for (const other of OSES.filter((o) => o !== os)) expect(prompt).not.toContain(SOUND_COMMAND[other]);
    expect(prompt).toContain('.claude/settings.json in this folder');
    expect(prompt).toContain('"Notification" with "matcher": "permission_prompt"');
    expect(prompt).toContain('"async": true');
    expect(prompt).toContain('"no sound"');
  });

  it("comes after the first save, with the other tools", () => {
    const prompt = buildPrompt(profile("windows"), CATALOG, ARCHETYPES);
    expect(prompt.indexOf("A sound when Claude is done")).toBeGreaterThan(prompt.indexOf("STEP 5"));
  });
});
