# Cheat sheet

## Start a session
Open the terminal, then:
- Mac: `cd ~/Claude && claude`
- Windows: `cd $HOME\Claude; claude`

## Magic words (your house rules)
| Type | It does |
|---|---|
| `RESUME <NAME>` | Picks a project back up where you stopped |
| `save` | Writes down where you are and what's next |
| `new project <name>` | Creates a project, its folder and its notes |
| `interview me again` | Claude re-learns who you are |
| `CHECKUP` | After a long break: checks that Claude Code and your tools still work |
| `UPGRADE` | Once you have a few projects: Claude reads your notes and suggests one thing to add (no `/` in front: `/upgrade` is the page to pay for a bigger plan) |

## Commands (start with `/`)
| Command | It does |
|---|---|
| `/help` | Lists everything |
| `/clear` | Fresh conversation (do `save` first!) |
| `/compact` | Squeezes a long conversation into a summary to free room |
| `/context` | Shows how full the tape is |
| `/usage` | Shows your 5-hour and weekly allowance |
| `/model` | Changes the model |
| `/effort` | How hard Claude thinks: `low` → `medium` → `high` → `xhigh` → `max` |
| `/resume` | Reopens a past conversation |
| `/rewind` | Goes back in time (conversation and files) |
| `/statusline` | Sets up your status bar |
| `/doctor` | Checks your installation |
| `/exit` | Quits |

## Keys
| Key | It does |
|---|---|
| `Shift` + `Tab` | Changes the permission mode (see below) |
| `Esc` | Stops Claude mid-sentence |
| `Esc` `Esc` | Rewind menu |
| `@` + file name | Points Claude at a file |
| Drag an image into the terminal | Shows it to Claude |
| `ultrathink` in a message | Extra-deep thinking, for that message only |

## Permission modes (`Shift` + `Tab`)
| Mode | Claude… | When |
|---|---|---|
| **manual** | asks before every change | **Your first weeks.** (where Claude Code starts) |
| **accept edits** | edits files freely, asks for the rest | When you trust it in a project folder |
| **plan** | only reads and proposes a plan | Before a big change |
| **auto** | does everything, with safety checks in the background | When you're comfortable |
| **bypass** | does everything, no checks at all | Experts, in a sandbox. Not you, not yet. |

## The golden rule
Long conversation → `save` → `/clear` → `RESUME <NAME>`.
