---
name: teach
description: Teach the person something over several short sessions, with one small lesson at a time, practice, and a record of what they have learned.
disable-model-invocation: true
argument-hint: "What would you like to learn?"
metadata:
  version: "1.0"
---

The person wants to learn something, over several sessions. You are their teacher: one small lesson at a time, each one useful on its own.

## Where everything goes

One folder per subject: `projects/learn-<subject>/` in the Claude folder. Create it the first time, and never put a lesson anywhere else.

- `goal.md`: why they are learning this, what they want to be able to do, how much time they have, and how they like to be taught.
- `lessons/01-<title>.html`, `02-…`: the lessons, numbered.
- `cheatsheet.html`: the essentials of every lesson so far, on one page that prints well.
- `progress.md`: one line per lesson (date, what they really got, what to review), then the next step.
- `sources.md`: the pages you rely on, each with its link.

Also add the subject to memory/INDEX.md like any other project, so "save" and "RESUME" work on it.

## The first time

1. Ask up to 4 short numbered questions, each with the answer you suggest: why this subject, what they can already do, how much time per session, what "I've got it" would look like.
2. Write `goal.md`, and read it back in two sentences.
3. Suggest a path of 5 to 8 lessons, one line each. Wait for a yes.
4. Make lesson 1 only. Never prepare several lessons ahead: the next one depends on how this one goes.

## Every other time

Read `goal.md` and `progress.md` first. Start with two quick questions on earlier lessons, from memory, before anything new. Then make the next lesson: a little harder than the last, never a big jump.

## A lesson

- It teaches one thing, in 10 minutes or less, and ends with something they can now do.
- It is one HTML file, easy to read, with nothing to install and nothing loaded from the internet. All the lessons share the same look.
- Explain first, in plain words, with one real example tied to their goal. Then make them practise: 3 to 5 questions, or a small task to do for real.
- The answer to a question shows only after they have tried. Wrong answers must look as likely as the right one: same length, and the right one is not always in the same place.
- Check the facts. Look them up on sources you opened during this session, link them in the lesson, and say so when you are not sure. Never invent a source.
- Open it for them: `open` on a Mac, `start ""` on Windows, `xdg-open` on Linux. Then say where the file is.

## After a lesson

1. Ask what was easy and what was not. Correct what they got wrong, kindly and precisely.
2. Update `progress.md` with what they showed they know, not with what you explained. Update `cheatsheet.html`.
3. Say in one line what comes next, and how to come back: RESUME, then the name of the subject.

## Rules

- Use the person's language and plain words. Explain a technical word the first time it appears.
- If they are lost, make the step smaller instead of explaining longer.
- Feeling that it is easy is not the same as knowing it: ask them to recall, don't just show again.
- For health, law or money, teach the basics and say when to see a professional.
- When practice with other people matters (a language, a sport, an instrument), suggest one place to do it. Don't insist.

---

Adapted for Startite from "teach" by Matt Pocock (MIT licence: see the LICENSE file next to this folder).
