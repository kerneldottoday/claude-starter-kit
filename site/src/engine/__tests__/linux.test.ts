import { describe, expect, it } from "vitest";
import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { OS_NAME, SHELL_NAME, returnCommand } from "../install";
import { buildPrompt } from "../prompt";
import { applyArchetype, normalizePicks } from "../selection";
import { encodeShare, sharedOs } from "../share";
import { buildStartHere } from "../startHere";
import type { Profile } from "../types";

const LINUX: Profile = {
  os: "linux",
  plan: "pro",
  language: "en",
  caution: "careful",
  level: "new",
  situation: "fresh",
  archetypes: [],
  picks: normalizePicks(CATALOG, [], "linux"),
  name: null,
};

describe("Linux", () => {
  it("offers every tool except the five that need an administrator there, or a tool that does", () => {
    const missing = CATALOG.filter((i) => !i.os.includes("linux")).map((i) => i.id);
    expect(missing).toEqual(["github", "vercel", "node", "playwright", "scrapling"]);
    for (const item of CATALOG) expect(item.os, item.id).toEqual(expect.arrayContaining(["mac", "windows"]));
  });

  it("drops GitHub and Vercel from a profile and keeps the rest: Vercel's steps go through GitHub", () => {
    const builder = normalizePicks(CATALOG, applyArchetype(CATALOG, ARCHETYPES, "builder"), "linux");
    expect(builder).not.toContain("github");
    expect(builder).not.toContain("vercel");
    expect(builder).toContain("web-research");
    expect(buildPrompt({ ...LINUX, archetypes: ["builder"], picks: builder }, CATALOG, ARCHETYPES)).not.toMatch(/Vercel|GitHub/);
  });

  it("writes house rules and a way back for a Linux computer", () => {
    const prompt = buildPrompt(LINUX, CATALOG, ARCHETYPES);
    expect(prompt).toContain("I use a Linux computer");
    expect(prompt).toContain("cd ~/Claude && claude");
    expect(prompt).not.toMatch(/winget|Cmd \+/);
    expect(buildStartHere("linux")).toContain("Open a terminal (Ctrl + Alt + T).");
    expect(returnCommand("linux")).toBe(returnCommand("mac"));
  });

  it("names the computer and its window on the page", () => {
    expect(OS_NAME.linux).toBe("Linux");
    expect(SHELL_NAME).toEqual({ mac: "Terminal", windows: "PowerShell", linux: "Terminal" });
  });

  it("travels in a link", () => {
    const hash = encodeShare({ ...LINUX, picks: LINUX.picks }, CATALOG);
    expect(hash).toContain("os=linux");
    expect(sharedOs(hash)).toBe("linux");
  });
});
