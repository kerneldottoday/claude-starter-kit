import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ARCHETYPES } from "../archetypes";
import { CATALOG, SOUND_COMMAND, SOUND_DOWNLOAD, SOUND_URL } from "../catalog";
import { buildPrompt } from "../prompt";
import { initialPicks } from "../selection";
import type { Os, Profile } from "../types";

const OSES = ["mac", "windows", "linux"] as const;
const KIT = resolve(__dirname, "../../../..");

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

  it("is always included, and the file it downloads is in the kit with its CC0 credit", () => {
    expect(item?.locked).toBe(true);
    expect(SOUND_URL).toBe("https://raw.githubusercontent.com/kerneldottoday/claude-starter-kit/main/sounds/startite-pop.wav");
    const wav = resolve(KIT, "sounds/startite-pop.wav");
    expect(existsSync(wav)).toBe(true);
    expect(readFileSync(wav).subarray(0, 4).toString("ascii")).toBe("RIFF");
    const readme = readFileSync(resolve(KIT, "sounds/README.md"), "utf8");
    expect(readme).toContain("Kenney");
    expect(readme).toContain("CC0");
  });

  it("downloads only into this folder, and falls back to the system's own sound", () => {
    for (const os of OSES) expect(SOUND_DOWNLOAD[os]).toMatch(/^curl(\.exe)? -fsSL --create-dirs -o \.claude\/sounds\/startite-pop\.wav https:\/\//);
    expect(SOUND_DOWNLOAD.windows.startsWith("curl.exe ")).toBe(true);
    expect(SOUND_COMMAND.windows).toContain("$env:CLAUDE_PROJECT_DIR");
    expect(SOUND_COMMAND.windows).toContain("Windows Notify System Generic.wav");
    expect(SOUND_COMMAND.mac).toContain("${CLAUDE_PROJECT_DIR:-$PWD}/.claude/sounds/startite-pop.wav");
    expect(SOUND_COMMAND.mac).toContain("/System/Library/Sounds/Glass.aiff");
    expect(SOUND_COMMAND.linux).toMatch(/complete\.oga; paplay "\$f" 2>\/dev\/null \|\| true$/);
  });

  it.each(OSES)("%s: the prompt downloads, plays once, then sets the two hooks in this folder only", (os) => {
    const prompt = buildPrompt(profile(os), CATALOG, ARCHETYPES);
    expect(prompt.indexOf(SOUND_DOWNLOAD[os])).toBeGreaterThan(-1);
    expect(prompt.indexOf(SOUND_DOWNLOAD[os])).toBeLessThan(prompt.indexOf(SOUND_COMMAND[os]));
    for (const other of OSES.filter((o) => o !== os)) expect(prompt).not.toContain(SOUND_COMMAND[other]);
    expect(prompt).toContain(".claude/settings.json in this folder");
    expect(prompt).toContain('"Notification" with "matcher": "permission_prompt"');
    expect(prompt).toContain('"async": true');
    expect(prompt).toContain('"no sound"');
  });

  it("comes after the first save, with the other tools", () => {
    const prompt = buildPrompt(profile("windows"), CATALOG, ARCHETYPES);
    expect(prompt.indexOf("A sound when Claude is done")).toBeGreaterThan(prompt.indexOf("STEP 5"));
  });
});
