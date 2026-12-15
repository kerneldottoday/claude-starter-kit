# Startite skills

A skill is a small instruction file that teaches Claude one way of working. These three are written for beginners.

| Skill | What it does | You say |
|---|---|---|
| `grill-me` | Before building, Claude asks up to 10 short questions, each with the answer it suggests | `/grill-me` or "grill me" |
| `show-me` | Claude explains with a small diagram, or one simple page in your browser, instead of a long text | `/show-me` or "show me" |
| `teach` | Claude teaches you something over several short sessions: one small lesson at a time, practice, and a record of what you know | `/teach`, then what you want to learn |

## How to get them

The easy way: tick them on [startite.pages.dev](https://startite.pages.dev). Claude then puts them in your `Claude` folder itself.

By hand, from your `Claude` folder (on Windows, write `curl.exe` instead of `curl`):

```
curl -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/grill-me/SKILL.md
curl -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/show-me/SKILL.md
curl -fsSL --create-dirs -o .claude/skills/teach/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md
```

Each one is a single text file in `.claude/skills/` inside your `Claude` folder. Nothing is installed anywhere else. To remove a skill, delete its folder.

## Later: UPGRADE

Once you have a few projects, type `UPGRADE` in your `Claude` folder. Claude reads your notes, sees what keeps coming back, and suggests one skill or tool at most. It picks from `UPGRADE.md`, the list in this folder, which is generated from the Startite catalog. (`/upgrade`, with a slash, is something else: the page to pay for a bigger plan.)

## Where they come from

`grill-me` and `show-me` are adapted from skills written by Melvyn Malherbe, `teach` from the one by [Matt Pocock](https://github.com/mattpocock/skills). All are published under the MIT licence (see `LICENSE`). The Startite versions are shorter, use plain words, and need no other tool.
