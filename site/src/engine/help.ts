import { OS_NAME, SHELL_NAME } from "./install";
import type { InstallStep, Os } from "./types";

/**
 * "Stuck? Ask Claude": a ready question for claude.ai about one install step, with a spot for the error.
 * No personal data: only the system, the step and its command. Sent nowhere by Startite.
 * claude.ai/new?q= prefills the box when it works (documented for the Desktop app, not for the web);
 * the page also copies the text, so the person can paste it if the box is empty.
 */
export const HELP_BASE = "https://claude.ai/new";
export const PASTE_HERE = "[paste here what your screen shows]";

export function helpMessage(os: Os, step: InstallStep): string {
  const shell = SHELL_NAME[os];
  return [
    `I'm a beginner installing Claude Code on ${OS_NAME[os]}, in ${shell}, with the Startite guide.`,
    `I'm stuck at this step: "${step.title}".`,
    ...(step.command ? ["I pasted this command:", step.command] : []),
    `I expected to see: ${step.expect}`,
    "Instead, my screen shows:",
    PASTE_HERE,
    `Explain in simple words what went wrong, then give me the exact line to paste in ${shell}. One step at a time, please.`,
  ].join("\n\n");
}

export function helpUrl(message: string): string {
  return `${HELP_BASE}?q=${encodeURIComponent(message)}`;
}
