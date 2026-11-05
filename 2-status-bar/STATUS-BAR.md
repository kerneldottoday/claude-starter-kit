# Your status bar

A status bar is one line at the bottom of Claude Code that tells you, at a glance, how much room is left.
It costs nothing: no tokens, no internet. Claude Code hands it the numbers.

Here is the one Yankel uses every day (translated from French):

```
Opus 5.5 medium 📁 Claude main │ ctx 120k/1M │ 5h 99% 4h33 │ 7d 100% 6d19h Δ-2% │ save 30%
```

| Piece | Means |
|---|---|
| `Opus 5.5 medium` | The model, and how hard it thinks (effort) |
| `📁 Claude main` | The folder you're in, and the git branch if there is one |
| `ctx 120k/1M` | How full the tape is: 120,000 tokens used out of 1,000,000 |
| `5h 99% 4h33` | Your 5-hour allowance: 99% left, resets in 4h33 |
| `7d 100% 6d19h` | Your weekly allowance (7 days): 100% left, resets in 6 days 19 h |
| `Δ-2%` | Your pace this week. Negative = you're spending slower than the week passes. Good. |
| `save 30%` | How close you are to the moment you should `save` and start fresh. 100% = do it now. |

## Install it (one command)

Type this inside Claude Code and press Enter:

```
/statusline Show one line, in this order, separated by " │ ": the model display name followed by the effort level; a folder emoji 📁 then the current folder name, then the git branch if the folder is a git repository; "ctx" then context tokens used / context window size, written like 120k/1M; "5h" then the percentage LEFT of the five-hour rate limit (100 minus used_percentage) and the time until it resets, like 4h33; "7d" then the percentage LEFT of the seven-day limit and the time until reset, like 6d19h, then the weekly pace as "Δ" = (percentage of the 7-day limit used) minus (percentage of the 7-day window already elapsed), signed, like Δ-2%; finally "save" then a percentage = context tokens used divided by 200,000, capped at 100%, green under 50, yellow from 50, red at 100. Skip any piece whose data is missing instead of showing an error. Keep it fast: no network calls, read only the JSON Claude Code provides.
```

Claude writes a small script and wires it in. If it asks to install something (like Python), say yes.

Don't like it? `/statusline` again with what you want changed, in plain words.
