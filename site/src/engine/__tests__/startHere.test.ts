import { CONTACT_EMAIL } from "../../site";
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
    expect(buildStartHere("windows").split("\n").length).toBeLessThanOrEqual(24);
  });
});
