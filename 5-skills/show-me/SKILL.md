---
name: show-me
description: Explain the current topic with the smallest picture that makes the point - a short text diagram, a tree, a before and after, a table, or one simple page opened in the browser. Use when the person says "show me" or types /show-me, asks for a diagram or a sketch, or says they do not understand an explanation.
metadata:
  version: "1.0"
---

Show it instead of describing it. No introduction: pick the smallest picture that makes the point, put one or two sentences next to it, and stop.

Pick one form (two at most, never all of them):

- Steps that follow each other → a numbered list, with an arrow where one step feeds the next.
- How things are connected (who sends what to whom) → boxes and arrows drawn in plain text.
- Where things are (folders, files, the parts of a page) → a small tree, with a few words next to each line.
- What changed → before and after, one under the other.
- A choice between options → a small table: one row per option, one column per thing that matters.
- Something to see for real (a layout, colours, a chart), or a picture too big for text → one HTML page.

For an HTML page:

- One single file, with nothing to install and nothing loaded from the internet.
- Save it in the folder we are working in, as show-me-<topic>.html.
- Open it for the person: `open` on a Mac, `start ""` on Windows, `xdg-open` on Linux. Then say where the file is.
- Use their real words and their real numbers, never filler text.

Rules:

- Keep only what answers the question: five boxes are better than fifteen.
- A text diagram must fit in 70 characters of width, so it does not break in the terminal.
- Use the person's language and plain words. Explain a technical word the first time it appears, in a few words.
- Finish with one sentence: what to look at first.

---

Adapted for Startite from "show-me" by Melvyn Malherbe (MIT licence: see the LICENSE file next to this folder).
