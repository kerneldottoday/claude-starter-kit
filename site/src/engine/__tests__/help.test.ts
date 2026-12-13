import { HELP_BASE, helpMessage, helpUrl, PASTE_HERE } from "../help";
import { installSteps } from "../install";
import type { Os } from "../types";

const OSES: readonly Os[] = ["windows", "mac", "linux"];

describe("Stuck? Ask Claude", () => {
  it.each(OSES)("%s: every install step gets a question with its system, step, command and a spot for the error", (os) => {
    for (const step of installSteps(os, true, "fresh")) {
      const msg = helpMessage(os, step);
      expect(msg).toContain(`"${step.title}"`);
      expect(msg).toContain(step.expect);
      expect(msg).toContain(PASTE_HERE);
      if (step.command) expect(msg).toContain(step.command);
    }
  });

  it("the link opens claude.ai with the whole question, encoded, well under the 14,000-character limit", () => {
    for (const os of OSES) {
      for (const step of installSteps(os, true, "fresh")) {
        const url = helpUrl(helpMessage(os, step));
        expect(url.startsWith(`${HELP_BASE}?q=`)).toBe(true);
        expect(decodeURIComponent(url.slice(HELP_BASE.length + 3))).toBe(helpMessage(os, step));
        expect(helpMessage(os, step).length).toBeLessThan(4000);
      }
    }
  });

  it("says nothing personal: no name, no email, no plan", () => {
    const msg = helpMessage("windows", installSteps("windows")[0]!);
    expect(msg).not.toMatch(/@|Max|Pro plan|name is/);
  });
});
