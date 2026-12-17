import { OS_NAME, SHELL_NAME } from "./install";
import { fill } from "./text";
import type { InstallStep, Os } from "./types";

/**
 * "Stuck? Ask Claude": a ready question for claude.ai about one install step, with a spot for the error.
 * No personal data: only the system, the step and its command. Sent nowhere by Startite.
 * claude.ai/new?q= prefills the box when it works (documented for the Desktop app, not for the web);
 * the page also copies the text, so the person can paste it if the box is empty.
 */
export const HELP_BASE = "https://claude.ai/new";
export const PASTE_HERE = "[paste here what your screen shows]";

/** The question, sentence by sentence. The person goes on chatting in the language of the page. */
export const HELP_EN = {
  intro: "I'm a beginner installing Claude Code on {os}, in {shell}, with the Startite guide.",
  stuck: 'I\'m stuck at this step: "{title}".',
  pasted: "I pasted this command:",
  expected: "I expected to see: {expect}",
  instead: "Instead, my screen shows:",
  here: PASTE_HERE,
  ask: "Explain in simple words what went wrong, then give me the exact line to paste in {shell}. One step at a time, please.",
};
export type HelpWords = Readonly<typeof HELP_EN>;

export function helpMessage(os: Os, step: InstallStep, w: HelpWords = HELP_EN): string {
  const shell = SHELL_NAME[os];
  return [
    fill(w.intro, { os: OS_NAME[os], shell }),
    fill(w.stuck, { title: step.title }),
    ...(step.command ? [w.pasted, step.command] : []),
    fill(w.expected, { expect: step.expect }),
    w.instead,
    w.here,
    fill(w.ask, { shell }),
  ].join("\n\n");
}

export function helpUrl(message: string): string {
  return `${HELP_BASE}?q=${encodeURIComponent(message)}`;
}
