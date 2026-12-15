import { MASCOT_DIZZY, MASCOT_HELLO } from "../content";
import { nextTip, TIPS } from "../tips";

describe("tips", () => {
  it("has 15 different tips, each short enough for two lines under the crystal", () => {
    expect(TIPS).toHaveLength(15);
    expect(new Set(TIPS).size).toBe(15);
    for (const tip of [...TIPS, MASCOT_HELLO, MASCOT_DIZZY]) expect(tip.length, tip).toBeLessThanOrEqual(76);
  });

  it("only names commands that exist in Claude Code", () => {
    const known = ["/mcp", "/clear", "/context", "/usage", "/model", "/effort", "/skills", "/compact"];
    const used = TIPS.join(" ").match(/\/[a-z]+/g) ?? [];
    for (const command of used) expect(known).toContain(command);
  });

  it("goes round: the first click gives the first tip, the last one leads back to it", () => {
    expect(nextTip(-1)).toBe(0);
    expect(nextTip(TIPS.length - 1)).toBe(0);
  });
});
