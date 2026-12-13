# Your status bar

A status bar is one line at the bottom of Claude Code that tells you, at a glance, how much room is left.
It costs nothing: no tokens, no internet. Claude Code hands it the numbers.

Here is the one Yankel uses every day (translated from French):

```
Opus 5.5 medium │ 📁 Claude main │ ctx 120k 30% │ 5h 99% 4h33 │ 7d 100% 6d19h Δ-2% │ save 60%
```

| Piece | Means |
|---|---|
| `Opus 5.5 medium` | The model, and how hard it thinks (effort) |
| `📁 Claude main` | The folder you're in, and the git branch if there is one |
| `ctx 120k 30%` | How full the tape is: 120,000 tokens, 30% of the way to the point where Claude Code shortens the conversation by itself |
| `5h 99% 4h33` | Your 5-hour allowance: 99% left, resets in 4h33 |
| `7d 100% 6d19h` | Your weekly allowance (7 days): 100% left, resets in 6 days 19 h |
| `Δ-2%` | Your pace this week. Negative = you're spending slower than the week passes. Good. |
| `save 60%` | How close you are to the moment you should `save` and start fresh. 100% = do it now. |

## Install it (one command)

Type this inside Claude Code and press Enter:

```
/statusline Show one line, in this order, separated by " │ ": the model name and effort level; a folder emoji then the current folder name, then the git branch if any; "ctx" then the tokens now in the conversation (context_window.total_input_tokens, read as it is, never worked out from a percentage), like 120k, then context_window.used_percentage with a % sign, like 30%; "5h" then the 5-hour allowance left in % and the time until it resets, like 4h33; "7d" then the same for the 7-day allowance, like 6d19h, then my weekly pace "Δ" = the 7-day allowance used in % minus the share of those 7 days already gone in % (they end at its reset time), signed, like Δ-2%; finally "save" then the tokens now in the conversation divided by 200,000 as a percentage, capped at 100%, green under 50, yellow from 50, red at 100. Skip any piece whose data is missing. No network calls. Use only what is already installed on this computer (on Windows, PowerShell): do not install anything.
```

Claude writes a small script and wires it in, using what's already on your computer: nothing to install. It will ask before changing its settings file: say yes.

Don't like it? `/statusline` again with what you want changed, in plain words.
