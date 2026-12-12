import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { initialPicks } from "../selection";
import { encodeShare, sharedOs } from "../share";
import { startFrom } from "../start";
import type { Shareable } from "../types";

const WIN = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const LINUX = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36";

const defaults: Shareable = { os: "windows", plan: "pro", language: "en", level: "new", caution: "careful", situation: "fresh", archetype: null, picks: initialPicks(CATALOG) };
const start = (hash: string, userAgent: string, touchPoints = 0) => startFrom({ hash, userAgent, touchPoints }, CATALOG, ARCHETYPES, defaults);

describe("startFrom", () => {
  it("with no link, uses the computer it can see", () => {
    expect(start("", MAC)).toMatchObject({ setup: { os: "mac" }, device: "computer", osKnown: true, fromLink: false });
    expect(start("#faq", WIN)).toMatchObject({ setup: { os: "windows" }, osKnown: true, fromLink: false });
  });

  it("on a phone, keeps the default but does not call it known", () => {
    expect(start("", IPHONE)).toMatchObject({ setup: { os: "windows" }, device: "phone", osKnown: false, fromLink: false });
  });

  it("a link made on a phone does not force Windows steps on the Mac that opens it", () => {
    const fromPhone = encodeShare({ ...defaults, picks: [...defaults.picks, "notion"] }, CATALOG, false);
    expect(fromPhone).not.toContain("os=");
    const onMac = start(fromPhone, MAC);
    expect(onMac).toMatchObject({ setup: { os: "mac" }, osKnown: true, fromLink: true });
    expect(onMac.setup.picks).toContain("notion");
  });

  it("a link that names the computer wins over the one we see", () => {
    expect(start(encodeShare({ ...defaults, os: "mac" }, CATALOG), WIN).setup.os).toBe("mac");
  });

  it("treats an iPad (a Macintosh with a touch screen) as a tablet, sees Linux, and guesses nothing on a Chromebook", () => {
    expect(start("", MAC, 5)).toMatchObject({ device: "phone", osKnown: false });
    expect(start("", LINUX)).toMatchObject({ device: "computer", setup: { os: "linux" }, osKnown: true });
    const chromebook = "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
    expect(start("", chromebook)).toMatchObject({ device: "computer", setup: { os: "windows" }, osKnown: false });
  });

  it.each(["#my", "#my?", "#my?os=mac&os=windows", "#my?OS=Mac", "#my?tools=..", "#my?tools=gmail..notion", "#my?tools=__proto__.constructor", "#my?lang=%E0%A4%A&mode=%", `#my?tools=${"x.".repeat(50000)}`])(
    "never breaks on a hostile or broken link: %s",
    (hash) => {
      const got = start(hash.slice(0, 60) === hash ? hash : hash, WIN);
      const again = encodeShare(got.setup, CATALOG, got.osKnown);
      expect(start(again, WIN).setup).toEqual(got.setup);
      expect(encodeShare(start(again, WIN).setup, CATALOG)).toBe(again);
      for (const id of got.setup.picks) expect(CATALOG.some((i) => i.id === id)).toBe(true);
    },
  );

  it("reads the computer a link names, and nothing else", () => {
    expect(sharedOs("#my?os=mac")).toBe("mac");
    expect(sharedOs("#my?os=amiga")).toBeNull();
    expect(sharedOs("#faq")).toBeNull();
  });
});
