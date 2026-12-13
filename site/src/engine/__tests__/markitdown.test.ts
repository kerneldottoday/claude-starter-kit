import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildPrompt } from "../prompt";
import { makerColor } from "../makerColors";
import type { CatalogItem, Profile } from "../types";

const item = CATALOG.find((i) => i.id === "markitdown") as CatalogItem;

describe("MarkItDown (Microsoft, files to text)", () => {
  it("is a maker tool by Microsoft, on the documents shelf, on every system, with Microsoft's colour", () => {
    expect(item.origin).toBe("maker");
    expect(item.by).toBe("Microsoft");
    expect(item.category).toBe("write");
    expect(item.os).toEqual(["mac", "windows", "linux"]);
    expect(makerColor(item)).toBe("#00A4EF");
  });

  it("installs one exact version through uv, with uv for each system", () => {
    const runs = item.setup.flatMap((s) => ("run" in s ? [s.run] : []));
    expect(runs).toContain('uv tool install "markitdown[all]==0.1.10"');
    for (const os of ["mac", "linux", "windows"]) {
      expect(item.setup.some((s) => s.os === os && "run" in s && s.run.includes("astral.sh/uv"))).toBe(true);
    }
  });

  it("keeps files on the computer: no paid online services, no add-ons", () => {
    for (const must of ["Only for files on my computer", "Never use its -d, --use-cu or -p options"]) {
      expect(item.forClaude).toContain(must);
    }
  });

  it.each(["mac", "windows", "linux"] as const)("once ticked, the %s prompt carries the pinned install and uv for that system", (os) => {
    const profile: Profile = {
      os,
      plan: "pro",
      language: "en",
      level: "some",
      caution: "relaxed",
      situation: "installed",
      archetypes: [],
      picks: ["home-base", "markitdown"],
      name: "sam",
    };
    const prompt = buildPrompt(profile, CATALOG, ARCHETYPES);
    expect(prompt).toContain('uv tool install "markitdown[all]==0.1.10"');
    expect(prompt).toContain(os === "windows" ? "install.ps1" : "install.sh");
    expect(prompt).not.toContain(os === "windows" ? "install.sh" : "install.ps1");
  });
});