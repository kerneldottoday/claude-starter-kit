# Startite skills

A skill is a small instruction file that teaches Claude one way of working. These four are written for beginners.

| Skill | What it does | You say |
|---|---|---|
| `grill-me` | Before building, Claude asks up to 10 short questions, each with the answer it suggests | `/grill-me` or "grill me" |
| `show-me` | Claude explains with a small diagram, or one simple page in your browser, instead of a long text | `/show-me` or "show me" |
| `teach` | Claude teaches you something over several short sessions: one small lesson at a time, practice, and a record of what you know | `/teach`, then what you want to learn |
| `lvlup` | A short check of how you use Claude: your level, what you do most, which tools sleep, and at most one thing to add | `/lvlup` or "LEVEL UP" |

## How to get them

The easy way: tick them on [startite.pages.dev](https://startite.pages.dev) (`lvlup` is always included). Claude then puts them in your `Claude` folder itself.

By hand, from your `Claude` folder (on Windows, write `curl.exe` instead of `curl`):

```
curl -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/grill-me/SKILL.md
curl -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/show-me/SKILL.md
curl -fsSL --create-dirs -o .claude/skills/teach/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md
curl -fsSL --create-dirs -o .claude/skills/lvlup/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/lvlup/SKILL.md
```

Each one is a single text file in `.claude/skills/` inside your `Claude` folder. Nothing is installed anywhere else. To remove a skill, delete its folder.

## Later: /lvlup

On day one, nobody knows what they will need. So Startite begins with a few tools, and `/lvlup` (or the words `LEVEL UP`) adds the next one when your own notes call for it:

| Your level | When | What Claude does |
|---|---|---|
| 1 · Starting | fewer than 3 projects | one tool from our list at most, often none |
| 2 · Regular | 3 projects or more | the same, or a skill made from a task you repeat |
| 3 · On your own | 3 additions you said yes to, or a skill you made | the same, and the day our list has nothing more for you, the way out: Anthropic's marketplace, your own skills, free lessons |

Your notes stay on your computer: Claude only downloads `LEVEL-UP.md`, the list in this folder, which is generated from the Startite catalog. A line marked NEW is a recent tool we tried ourselves; after 60 days without a new check, Claude skips it. (`UPGRADE.md` only points to it: the word had that name for a few hours.)

## New versions

A skill is a file on your computer: it never changes behind your back. Each one carries its version at the top. When you type `/lvlup` (or use "Set up with Startite before" on the site), Claude compares yours with today's, tells you what changed, and asks. After your yes, the old file goes to `_trash/`. The method and the list behind `/lvlup` are read online each time, so those are always up to date.

## Where they come from

`grill-me` and `show-me` are adapted from skills written by Melvyn Malherbe, `teach` from the one by [Matt Pocock](https://github.com/mattpocock/skills). These three are published under the MIT licence (see `LICENSE`). `lvlup` was written for Startite. The Startite versions are shorter, use plain words, and need no other tool.
