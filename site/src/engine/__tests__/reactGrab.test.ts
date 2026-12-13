import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import type { CatalogItem } from "../types";

const item = CATALOG.find((i) => i.id === "react-grab") as CatalogItem;

describe("React Grab (community, offered to the Builder)", () => {
  it("sits on the community shelf, names its author, and is never ticked by a profile", () => {
    expect(item.origin).toBe("community");
    expect(item.category).toBe("community");
    expect(item.by).toBe("Aiden Bai");
    expect(ARCHETYPES.some((a) => a.picks.includes("react-grab"))).toBe(false);
    expect(ARCHETYPES.find((a) => a.id === "builder")?.suggests).toContain("react-grab");
  });

  it("installs nothing on day one, and runs no command for it", () => {
    expect(item.setup.every((s) => s.by === "you")).toBe(true);
  });

  it("tells Claude the safe way: asked first, exact version, no install scripts, ping off, no CDN, no init report", () => {
    const rules = item.forClaude;
    for (const must of [
      "only after my yes",
      "development only",
      "npm i -D react-grab@0.2.0 --save-exact --ignore-scripts",
      "telemetry: false",
      "never from a CDN",
      "never use npx grab init",
      "loads a font from Google",
      "react-grab.com with that file's path",
    ]) {
      expect(rules).toContain(must);
    }
  });
});
