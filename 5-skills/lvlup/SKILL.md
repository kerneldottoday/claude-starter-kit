---
name: lvlup
description: A short check of how the person uses Claude - their level, what they do, what they use, what sleeps - and at most one thing to add.
disable-model-invocation: true
metadata:
  version: "1.0"
---

The person typed /lvlup (the words LEVEL UP do the same). Talk to them in the language of their CLAUDE.md, in plain words.

1. If this folder has no memory/INDEX.md, it is not their Startite folder: say so in one line, and stop.
2. Download today's list. Run `curl -fsSL -o memory/startite-list.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/LEVEL-UP.md` (on Windows, write `curl.exe` instead of `curl`).
3. Read the first 70 lines of memory/startite-list.md and follow its "How to choose" part.

If the download fails, use the copy already in memory/ and say that it may be out of date. If there is no copy, say what you see in their notes and suggest nothing today.

Two rules that always hold:

- **Their notes stay here.** The download above is the only thing you need from the internet: never put their notes, or words taken from them, in a web search or a web address.
- **One suggestion at most,** plus the new versions of their Startite skills, and nothing is installed, changed or removed before their yes. "You need nothing for now" is a good answer.
