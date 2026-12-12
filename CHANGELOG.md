# Changelog

All notable changes to the Claude Starter Kit. Dates are YYYY-MM-DD.

## [Unreleased]

### Added
- **Site, Linux**: a third choice next to Mac and Windows, with its own steps (terminal shortcut, paste shortcut, an install line that works with curl or wget). Every tool is offered there except GitHub, and the page says why.
- **Site, pause button**: "Pause animations" stops the video, the crystal and the other moving parts, and remembers the choice.
- `handbook/`: the source of the handbook (HTML + CSS + build script), so anyone can fix a typo, translate it or rebuild the PDFs.
- **Personal editions**: an edition file (`handbook/editions/*.json`) changes the dedication, the contact page and any sentence of the book. Make a copy written for the friend you're helping. See `handbook/editions/example-sam.json`.
- Checks that run on every change: the editions still apply, no placeholder is left, no private detail slipped in, links still work.
- `CONTRIBUTING.md`, `SECURITY.md`, issue forms ("I'm stuck", "Idea"), French README.
- Licenses: CC BY 4.0 for the handbook and prompts, MIT for the build scripts. Photos keep the Unsplash License.

### Fixed
- **Site, "claude not found" on a new computer**: telling the terminal where Claude lives is now a normal step for everyone (Mac, Windows, Linux), before starting Claude, instead of a repair shown after the error. The line is safe to run twice.
- **Site, accessibility**: small grey labels are readable (contrast 5.7:1), the text blocks to copy can be scrolled with the keyboard, links and buttons are at least 44 px tall on touch screens, Windows contrast themes show the chosen answer, and the page says what to do when JavaScript is off.
- **"command not found" right after installing** (tested on a clean machine: the installer doesn't add Claude Code to the PATH, it only prints a note). The handbook now shows the two-line fix for Mac and Windows, also in `1-setup/0-IF-CLAUDE-IS-NOT-FOUND.md`.
- Status bar one-liner names the exact fields Claude Code provides (effort, context, 5-hour and 7-day limits) and asks for a script that needs nothing installed. Tested on a simulated fresh Windows (PowerShell only): the bar comes out as described.
- The first permission mode is now called **Manual** in Claude Code (it was "default"). Handbook and cheatsheet updated.
- Bypass isn't in the `Shift`+`Tab` loop unless Claude Code was started with a special option: the handbook now says so.
- `/rewind` undoes the conversation and the files Claude edited, not what shell commands did: the handbook no longer promises more.
- Pasting a screenshot: `Ctrl`+`V` on Mac, `Alt`+`V` on Windows.
- Effort: `medium` is the default on the current models (was described as the author's personal choice).

## [0.2.0] - 2026-11-05

### Added
- ASCII illustrations in the handbook (mascot, chatbot vs agent, permission gates, context cassette, status bar).

### Changed
- The setup prompt suggests GitHub + Vercel for the first website (tested end to end in a fresh Claude Code session).

## [0.1.0] - 2026-11-05

### Added
- First public version: handbook PDF (Mac and Windows), setup prompts with a welcome interview, status bar one-liner, three missions, stacks, cheatsheet.
