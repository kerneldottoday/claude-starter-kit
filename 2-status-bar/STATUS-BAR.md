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
/statusline Show one line, in this order, separated by " │ ": model.display_name followed by effort.level; a folder emoji 📁 then the name of the folder in workspace.current_dir, then the git branch if it is a git repository; "ctx" then tokens used / context_window.context_window_size, written like 120k/1M, where tokens used = context_window.used_percentage × context_window.context_window_size / 100; "5h" then 100 minus rate_limits.five_hour.used_percentage with a % sign, then the time until rate_limits.five_hour.resets_at (Unix seconds), like 4h33; "7d" then the same for rate_limits.seven_day, with the time like 6d19h, then the weekly pace "Δ" = rate_limits.seven_day.used_percentage minus the percentage of the 7-day window already elapsed (the window started 7 days before resets_at), signed, like Δ-2%; finally "save" then tokens used divided by 200,000 as a percentage, capped at 100%, green under 50, yellow from 50, red at 100. Skip any piece whose data is missing instead of showing an error. Keep it fast: no network calls, read only the JSON Claude Code provides. Use only what is already installed on this computer (on Windows, PowerShell is always there): do not install anything for this.
```

Claude writes a small script and wires it in, using what's already on your computer: nothing to install. It will ask before changing its settings file: say yes.

Don't like it? `/statusline` again with what you want changed, in plain words.
