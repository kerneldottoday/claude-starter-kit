import { CONTACT_EMAIL } from "../../site";
import { STATUSLINE_COMMAND } from "../catalog";
import { returnCommand } from "../install";
import { buildStartHere } from "../startHere";

describe("buildStartHere", () => {
  it.each(["mac", "windows"] as const)("%s: gives the line to come back, the three words and a way to get help", (os) => {
    const note = buildStartHere(os);
    expect(note).toContain(returnCommand(os));
    expect(note).toContain("RESUME HOME-BASE");
    for (const word of ["save", "RESUME", "/clear"]) expect(note).toContain(word);
    expect(note).toContain(CONTACT_EMAIL);
    expect(note).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
  });

  it("names the right window to open", () => {
    expect(buildStartHere("mac")).toMatch(/Open the Terminal/);
    expect(buildStartHere("windows")).toMatch(/Open PowerShell/);
  });

  it("stays short enough to read in one screen", () => {
    expect(buildStartHere("windows").split("\n").length).toBeLessThanOrEqual(25);
  });

  it("ends with the line that rebuilds the status bar, word for word", () => {
    for (const os of ["mac", "windows", "linux"] as const) {
      const lines = buildStartHere(os).split("\n");
      expect(lines.at(-1)).toBe(STATUSLINE_COMMAND);
      expect(lines.at(-2)).toMatch(/^Status bar gone/);
    }
    expect(STATUSLINE_COMMAND).toMatch(/^\/statusline Show one line/);
    expect(STATUSLINE_COMMAND).toContain("do not install anything");
  });
});
