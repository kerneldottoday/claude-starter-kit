import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { applyArchetype, initialPicks } from "../selection";
import { decodeShare, encodeShare, SHARE_PREFIX } from "../share";
import type { Shareable } from "../types";

const fallback: Shareable = {
  os: "windows",
  plan: "pro",
  language: "en",
  level: "new",
  caution: "careful",
  situation: "fresh",
  archetypes: [],
  picks: initialPicks(CATALOG),
};

const organizer: Shareable = {
  os: "mac",
  plan: "max",
  language: "fr",
  level: "some",
  caution: "relaxed",
  situation: "fresh",
  archetypes: ["organizer"],
  picks: applyArchetype(CATALOG, ARCHETYPES, "organizer"),
};

describe("encodeShare / decodeShare", () => {
  it("round-trips a full setup", () => {
    const hash = encodeShare(organizer, CATALOG);
    expect(hash.startsWith(SHARE_PREFIX)).toBe(true);
    expect(decodeShare(hash, CATALOG, ARCHETYPES, fallback)).toEqual(organizer);
  });

  it("round-trips a setup with no profile and no extra tool", () => {
    expect(decodeShare(encodeShare(fallback, CATALOG), CATALOG, ARCHETYPES, fallback)).toEqual(fallback);
  });

  it("is readable, leaves the essentials out and carries no name", () => {
    const hash = encodeShare(organizer, CATALOG);
    expect(hash).toContain("os=mac");
    expect(hash).toContain("profile=organizer");
    expect(hash).toContain("tools=gmail.google-calendar.google-drive.notion");
    expect(hash).not.toContain("home-base");
    expect(hash).not.toMatch(/name/i);
  });

  it("does not treat a plain anchor or an empty address as a setup", () => {
    expect(decodeShare("#faq", CATALOG, ARCHETYPES, fallback)).toBeNull();
    expect(decodeShare("", CATALOG, ARCHETYPES, fallback)).toBeNull();
  });

  it("still opens an old link whose tools left the catalog", () => {
    const got = decodeShare(`${SHARE_PREFIX}os=mac&tools=wordpress.hubspot.quizlet.todoist`, CATALOG, ARCHETYPES, fallback);
    expect(got?.picks).toContain("todoist");
    for (const gone of ["wordpress", "hubspot", "quizlet"]) expect(got?.picks).not.toContain(gone);
  });

  it("falls back field by field on anything unknown, and always keeps the essentials", () => {
    const got = decodeShare(`${SHARE_PREFIX}os=amiga&lang=xx&mode=yolo&profile=wizard&tools=gmail.ghost.<script>`, CATALOG, ARCHETYPES, fallback);
    expect(got).toEqual({ ...fallback, picks: [...initialPicks(CATALOG), "gmail"] });
  });

  it("ignores a locked id passed as a tool: essentials are never doubled", () => {
    const got = decodeShare(`${SHARE_PREFIX}tools=home-base.notion`, CATALOG, ARCHETYPES, fallback);
    expect(got?.picks).toEqual([...initialPicks(CATALOG), "notion"]);
  });
});
