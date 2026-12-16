import { CONTACT_EMAIL } from "../site";
import { STATUSLINE_COMMAND } from "./catalog";
import { returnCommand } from "./install";
import type { Os } from "./types";

/**
 * The note left at the top of the Claude folder: how to come back another day.
 * A plain .txt on purpose: a double-click opens it on any computer.
 */
const OPEN_SHELL: Readonly<Record<Os, string>> = {
  mac: "the Terminal (Cmd + Space, type Terminal, Enter)",
  windows: "PowerShell (Windows key, type PowerShell, Enter)",
  linux: "a terminal (Ctrl + Alt + T)",
};

export function buildStartHere(os: Os): string {
  const shell = OPEN_SHELL[os];
  return [
    "START HERE: your Claude folder (made with Startite)",
    "",
    "To come back another day:",
    `1. Open ${shell}.`,
    `2. Paste this line and press Enter: ${returnCommand(os)}`,
    "3. Type RESUME HOME-BASE and press Enter.",
    "",
    "Words to remember:",
    "- save: Claude writes down where you are.",
    "- RESUME and a project name: Claude picks up where you stopped.",
    "- /clear: empties a long conversation. Type save first.",
    "- CHECKUP: after a long break, Claude checks that everything still works.",
    "- /lvlup (or LEVEL UP): once you have a few projects, Claude checks how you work and suggests one thing to add.",
    "",
    "What is in this folder:",
    "- CLAUDE.md: your house rules. Change them any time, or ask Claude to.",
    "- memory/: the notes Claude keeps about you and your projects.",
    "- projects/: your actual files. inbox/: drop files here for Claude.",
    "- _trash/: nothing gets deleted, it goes here first.",
    "",
    "To leave Claude: type exit and press Enter.",
    `Stuck? Tell Claude what you see on screen. Still stuck: ${CONTACT_EMAIL}`,
    "",
    "Status bar gone (the line under the box where you type)? Paste this whole line in Claude and press Enter:",
    STATUSLINE_COMMAND,
  ].join("\n");
}
