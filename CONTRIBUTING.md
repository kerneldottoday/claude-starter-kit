# Contributing

Thank you. This kit is for people who have never opened a terminal, so the best contributions are often small: a sentence that confused you, a step that didn't match your screen, a translation.

## The easiest way: tell us where you got stuck

Open an issue with the **I'm stuck** form. Say what you expected, what you saw, and paste a screenshot if you can. You don't need to know how to fix it. Every "I got lost here" makes the next reader's first day better.

No GitHub account? Write to **contact@startite.com**.

## Fixing the handbook

The book is one HTML file: `handbook/guide.html` (+ `cover.html`, `style.css`).

```bash
cd handbook
pip install pymupdf pypdf playwright pillow pytest
playwright install chromium
python fetch_images.py      # once: the photos (Unsplash, free license)
python build.py             # rebuilds guide/Startite-Handbook.pdf
python -m pytest            # checks editions, placeholders, private details, links
```

Rules of the house:
- **Plain words.** If a word needs the glossary, it goes in the glossary.
- **Check commands against the official docs** (code.claude.com/docs) before writing them. Claude Code changes fast; put the docs link in your pull request.
- **One book for every computer.** When Mac, Windows and Linux differ, say the three side by side. Installing is the site's job: the book starts after it, and gives no tool list, count or price, because those change on the site.
- **The PDF follows the book.** Readers download `guide/Startite-Handbook.pdf` (the site serves a copy of it), not the HTML. A change in `handbook/`, or on the site when the book talks about the same thing, ships with the PDF rebuilt, in the same commit.
- **A skill that changes gets a new version.** Raise `version` in its `SKILL.md` and in `site/src/engine/skillVersions.ts`, with a few plain words on what changed: that is how people hear about it. A test fails if you forget.
- **No personal details** in the repo. Personal editions stay on your computer (`*.local.json` is ignored by git).

## Translations

**The site** speaks English, French, Spanish and German. Its words live in `site/src/i18n/<lang>/`, and English is the source: for tools, profiles, questions and install steps, it is read straight from `site/src/engine/`. When you change an English sentence, change it in the three other languages in the same commit. A test fails if a sentence, a tool, a `{value}` or a link is missing, but not if a translation has become out of date: that part is on you. The prompt stays in English in every language.

**The handbook**: Copy `handbook/guide.html` to `handbook/guide.<lang>.html`, translate, and open a pull request even if it's half done. French is next on the list.

## Prompts and missions

Prompts in `1-setup/` and `3-missions/` must work when pasted into a fresh Claude Code session, by someone who knows nothing. Test them that way (a new folder, no CLAUDE.md) and say so in the pull request.
