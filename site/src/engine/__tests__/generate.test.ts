import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { applyArchetype } from "../selection";
import { installSteps, returnCommand } from "../install";
import { buildClaudeMd, SETUP_NOTE } from "../claudeMd";
import { buildPrompt } from "../prompt";
import { buildStartHere } from "../startHere";
import type { ArchetypeId, Os, Profile } from "../types";

function profileFor(archetype: ArchetypeId, os: Os = "mac", extra: Partial<Profile> = {}): Profile {
  return {
    os,
    plan: "pro",
    language: "en",
    level: "new",
    caution: "careful",
    situation: "fresh",
    archetypes: [archetype],
    picks: applyArchetype(CATALOG, ARCHETYPES, archetype),
    name: null,
    ...extra,
  };
}

const OSES = ["mac", "windows", "linux"] as const;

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

  it("windows makes Git a required step when a picked tool needs it", () => {
    const git = installSteps("windows", true).find((s) => s.command?.includes("Git.Git"));
    expect(git?.optional).toBe(false);
    expect(git?.title).toMatch(/your tools need it/);
  });

  it("linux uses the official script, fetched with curl or with wget (Ubuntu has no curl)", () => {
    const install = installSteps("linux").find((s) => s.title === "Install Claude Code");
    expect(install?.command).toContain("curl -fsSL https://claude.ai/install.sh | bash");
    expect(install?.command).toContain("wget -qO- https://claude.ai/install.sh | bash");
    expect(install?.note).toContain("Ctrl + Shift + V");
  });

  it("the last step starts Claude in a dedicated folder", () => {
    for (const os of OSES) {
      const last = installSteps(os).at(-1);
      expect(last?.optional).toBe(false);
      expect(last?.command).toMatch(/Claude.*claude$/);
    }
    expect(installSteps("windows").at(-1)?.note).toMatch(/open it again first/);
  });

  it("says what you should see after every step, and how to paste every command", () => {
    for (const os of OSES) {
      for (const step of installSteps(os, true)) {
        expect(step.expect.length, step.title).toBeGreaterThan(10);
        if (step.command && !step.optional) expect(step.note, step.title).toMatch(/[Pp]aste/);
      }
      const install = installSteps(os).find((s) => s.title === "Install Claude Code");
      expect(install?.expect).toContain("Claude Code successfully installed!");
    }
  });

  it("tells the computer where Claude lives before starting it, for everyone: the installer does not", () => {
    for (const os of OSES) {
      const steps = installSteps(os);
      const path = steps.findIndex((s) => /where Claude lives/.test(s.title));
      expect(path, os).toBe(steps.length - 2);
      expect(steps[path]?.optional).toBe(false);
      expect(steps[path]?.command).toContain(".local");
      expect(steps.some((s) => /^Only if/.test(s.title))).toBe(false);
    }
  });

  it("writes the PATH line once, in the file of each system's own shell", () => {
    const line = (os: "mac" | "linux") => installSteps(os).find((s) => /where Claude lives/.test(s.title))?.command ?? "";
    expect(line("mac")).toBe(`grep -qs '.local/bin' ~/.zshrc || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc; source ~/.zshrc`);
    expect(line("linux")).toContain("~/.bashrc");
    const win = installSteps("windows").find((s) => /where Claude lives/.test(s.title))?.command ?? "";
    expect(win).toContain("if (-not \"$p\".Contains($b))");
    expect(win).not.toContain("&&");
  });

  it("gives one line to come back another day", () => {
    expect(returnCommand("mac")).toBe("cd ~/Claude && claude");
    expect(returnCommand("windows")).toBe("cd $HOME\\Claude -ErrorAction Stop; claude");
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
    const md = buildClaudeMd(profileFor("writer", "mac", { name: "Sam", language: "fr" }), CATALOG, ARCHETYPES);
    expect(md).toContain("Call me Sam.");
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
      expect(prompt).toContain(buildClaudeMd(p, CATALOG, ARCHETYPES, true));
      for (const m of ARCHETYPES.find((a) => a.id === archetype)?.missions ?? []) expect(prompt).toContain(m);
      expect(prompt).toMatch(/first "save"/);
      expect(prompt).toContain(buildStartHere(os));
      expect(prompt).toContain(returnCommand(os));
      expect(prompt).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
      expect(prompt).toMatchSnapshot();
    },
  );

  it("only includes setup steps for the chosen OS", () => {
    const stepText = (s: (typeof CATALOG)[number]["setup"][number]) => (s.by === "claude" ? s.run : s.action);
    const steps = CATALOG.filter((i) => profileFor("builder").picks.includes(i.id)).flatMap((i) => i.setup);
    const winOnly = steps.filter((s) => s.os === "windows").map(stepText);
    const macOnly = steps.filter((s) => s.os === "mac").map(stepText);
    // If the Builder ever loses its OS-specific steps, this test must fail instead of passing on nothing.
    expect(winOnly.length).toBeGreaterThan(0);
    expect(macOnly.length).toBeGreaterThan(0);
    const macPrompt = buildPrompt(profileFor("builder", "mac"), CATALOG, ARCHETYPES);
    const winPrompt = buildPrompt(profileFor("builder", "windows"), CATALOG, ARCHETYPES);
    // ": " = a step of its own: the help about a missing git may name the same command in a sentence.
    for (const text of winOnly) {
      expect(winPrompt).toContain(`: ${text}`);
      expect(macPrompt).not.toContain(`: ${text}`);
    }
    for (const text of macOnly) {
      expect(macPrompt).toContain(`: ${text}`);
      expect(winPrompt).not.toContain(`: ${text}`);
    }
  });

  it("careful = pins Manual mode in the project settings and checks the mode line", () => {
    const prompt = buildPrompt(profileFor("writer"), CATALOG, ARCHETYPES);
    expect(prompt).toContain('{ "permissions": { "defaultMode": "manual" } }');
    expect(prompt).toContain("⏸ manual mode on");
  });

  it("careful = looks at the mode line first instead of pressing Shift+Tab blindly, and does not ask twice", () => {
    const prompt = buildPrompt(profileFor("writer"), CATALOG, ARCHETYPES);
    expect(prompt).toMatch(/I press Shift\+Tab until it does/);
    expect(prompt).not.toMatch(/press Shift\+Tab once/);
    expect(prompt).toMatch(/That box is the question: don't ask me the same thing in the chat as well/);
    expect(prompt).not.toMatch(/Ask before creating files/);
  });

  it("saves the person's own work before any outside tool is touched", () => {
    for (const a of ARCHETYPES) {
      const prompt = buildPrompt(profileFor(a.id, "windows"), CATALOG, ARCHETYPES);
      const at = (text: string) => prompt.indexOf(text);
      const firstSave = at('do my first "save" together');
      expect(firstSave, a.id).toBeGreaterThan(0);
      expect(at("STEP 2 — Get to know me"), a.id).toBeLessThan(firstSave);
      expect(at("Bring your ChatGPT memory"), a.id).toBeLessThan(firstSave);
      expect(at("STEP 5 — Set up my tools"), a.id).toBeGreaterThan(firstSave);
      expect(at("- Status bar:"), a.id).toBeGreaterThan(firstSave);
      for (const id of a.picks) {
        const item = CATALOG.find((i) => i.id === id);
        const marker = item?.connector ? "- Connectors (" : `- ${item?.name}:`;
        if (item && (item.connector || item.setup.length > 0)) expect(at(marker), id).toBeGreaterThan(firstSave);
      }
    }
  });

  it("has Claude set up the status bar itself: the person never goes back to the page", () => {
    for (const os of OSES) {
      const prompt = buildPrompt(profileFor("writer", os), CATALOG, ARCHETYPES);
      const bar = prompt.slice(prompt.indexOf("- Status bar:"));
      expect(bar, os).toMatch(/Set it up yourself: I type nothing/);
      expect(bar, os).toMatch(/Look at the line just under the box where you type/);
      expect(prompt, os).not.toMatch(/block D|you copied from the Startite page/);
      expect(prompt.match(/\/statusline Show one line/g), os).toHaveLength(1);
    }
    const fr = buildPrompt(profileFor("writer", "windows", { language: "fr" }), CATALOG, ARCHETYPES);
    expect(fr).toContain("Keep the commands, the whole /statusline line and the words save, RESUME, /clear, CHECKUP, LEVEL UP and /lvlup as they are");
  });

  it("gives the Student and the Analyst tools that need no account, and the Marketer Anthropic's own plugin", () => {
    const student = buildPrompt(profileFor("student", "windows"), CATALOG, ARCHETYPES);
    expect(student).toContain("claude mcp add --transport http claude-academy https://academy.claude.com/mcp");
    expect(student).toContain("claude mcp add --transport http wolfram https://agenttools.wolfram.com/mcp");
    expect(buildPrompt(profileFor("analyst"), CATALOG, ARCHETYPES)).toContain("- Wolfram:");
    const marketer = buildPrompt(profileFor("marketer", "windows"), CATALOG, ARCHETYPES);
    expect(marketer).toContain("claude plugin install marketing --marketplace anthropics/knowledge-work-plugins");
    expect(marketer).toMatch(/Never ask me to log in to one unless I ask for that app/);
    expect(marketer).not.toContain("marketing-skills");
  });

  it("gives the Builder the questions skill and the Student the diagram skill, with the download of their system", () => {
    const raw = "https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills";
    const mac = buildPrompt(profileFor("builder", "mac"), CATALOG, ARCHETYPES);
    const win = buildPrompt(profileFor("student", "windows"), CATALOG, ARCHETYPES);
    expect(mac).toContain(`: curl -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md ${raw}/grill-me/SKILL.md`);
    expect(mac).not.toContain("curl.exe");
    expect(win).toContain(`: curl.exe -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md ${raw}/show-me/SKILL.md`);
    expect(win).toContain(`-o .claude/skills/teach/SKILL.md ${raw}/teach/SKILL.md`);
    expect(win.match(/SKILL\.md https/g)).toHaveLength(3);
    for (const prompt of [mac, win]) {
      expect(prompt).toMatch(/nothing changes outside this folder/);
      expect(prompt).not.toMatch(/Tell me first that this one changes something outside my Claude folder: undefined/);
    }
  });

  it("writes Node.js once per tool that needs it, the browser of each system, and Firecrawl with no login", () => {
    const picks = [...applyArchetype(CATALOG, ARCHETYPES, "builder"), "node", "playwright", "firecrawl"];
    const win = buildPrompt(profileFor("builder", "windows", { picks }), CATALOG, ARCHETYPES);
    const mac = buildPrompt(profileFor("builder", "mac", { picks }), CATALOG, ARCHETYPES);
    expect(win.match(/winget install --id OpenJS\.NodeJS\.LTS -e --source winget/g)).toHaveLength(2);
    expect(win).toContain("claude mcp add playwright -- npx -y @playwright/mcp@latest --browser msedge");
    expect(win).not.toMatch(/node\.pkg|Mac password when it asks/);
    expect(mac).toMatch(/claude mcp add playwright -- npx -y @playwright\/mcp@latest\n/);
    expect(mac).not.toMatch(/winget|msedge/);
    expect(mac).toMatch(/open \/tmp\/node\.pkg/);
    for (const prompt of [win, mac]) {
      expect(prompt).toContain("claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp");
      expect(prompt.indexOf("- Node.js:")).toBeLessThan(prompt.indexOf("- Playwright:"));
    }
  });

  it("adds every connector in one trip to the browser", () => {
    const prompt = buildPrompt(profileFor("organizer"), CATALOG, ARCHETYPES);
    expect(prompt.match(/claude\.ai\/customize\/connectors/g)).toHaveLength(1);
    expect(prompt).toContain("- Connectors (Gmail, Google Calendar and Google Drive)");
    expect(prompt).toContain("add Gmail, Google Calendar and Google Drive, and log in to each one");
    expect(prompt).toContain("- Notion:");
  });

  it("warns before every tool that changes something outside the Claude folder", () => {
    const prompt = buildPrompt(profileFor("builder", "windows"), CATALOG, ARCHETYPES);
    expect(prompt.match(/changes something outside my Claude folder/g)?.length).toBe(4);
    expect(prompt).not.toMatch(/don't touch anything outside this folder/);
  });

  it("asks once, not twice: Manual mode has its own permission box, auto mode has none", () => {
    const careful = buildPrompt(profileFor("builder", "windows"), CATALOG, ARCHETYPES);
    const relaxed = buildPrompt(profileFor("builder", "windows", { caution: "relaxed" }), CATALOG, ARCHETYPES);
    expect(careful).toMatch(/Run this command yourself \(Claude Code will ask me to allow it\)/);
    expect(careful).not.toMatch(/\(ask me first\)/);
    expect(relaxed).toMatch(/Run this command yourself \(ask me first\)/);
  });

  it("ends the tools step by cleaning CLAUDE.md of anything left for later", () => {
    const prompt = buildPrompt(profileFor("organizer"), CATALOG, ARCHETYPES);
    expect(prompt).toMatch(/remove from CLAUDE\.md the line of any tool that is not set up and the "Setup not finished" line/);
  });

  it("never lets an interrupted setup pass for a finished one", () => {
    for (const a of ARCHETYPES) {
      const prompt = buildPrompt(profileFor(a.id, "windows"), CATALOG, ARCHETYPES);
      expect(prompt, a.id).toContain(`## My tools\n${SETUP_NOTE}\n`);
      expect(prompt, a.id).toContain('each tool of STEP 5 as "to do"');
      const update = buildPrompt(profileFor(a.id, "windows", { situation: "update" }), CATALOG, ARCHETYPES);
      expect(update, a.id).not.toContain(SETUP_NOTE);
    }
  });

  it("translates the START-HERE note when the person does not read English", () => {
    const fr = buildPrompt(profileFor("writer", "mac", { language: "fr" }), CATALOG, ARCHETYPES);
    expect(fr).toMatch(/START-HERE\.txt with this content, translated into French/);
    expect(buildPrompt(profileFor("writer"), CATALOG, ARCHETYPES)).toMatch(/START-HERE\.txt with exactly this content/);
  });

  it("a Mac builder is warned about the developer tools box; a Windows builder is not", () => {
    expect(buildPrompt(profileFor("builder", "mac"), CATALOG, ARCHETYPES)).toMatch(/command line developer tools/);
    expect(buildPrompt(profileFor("builder", "windows"), CATALOG, ARCHETYPES)).not.toMatch(/command line developer tools/);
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
    const p = { ...profileFor("writer"), archetypes: [] };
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

  it("marks an unverified connector by its name inside the shared block", () => {
    const catalog = CATALOG.map((i) => (i.id === "gmail" ? { ...i, verifiedAt: null } : i));
    const p = { ...profileFor("organizer"), picks: ["gmail", "google-drive"] };
    expect(buildPrompt(p, catalog, ARCHETYPES)).toMatch(/Gmail is not verified by Startite yet/);
  });

  it("a single connector reads naturally", () => {
    const p = { ...profileFor("organizer"), picks: ["gmail"] };
    const prompt = buildPrompt(p, CATALOG, ARCHETYPES);
    expect(prompt).toContain("- Connectors (Gmail)");
    expect(prompt).toContain("type /mcp here: it should be listed");
  });
});
