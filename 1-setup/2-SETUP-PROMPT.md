# Step 2 — Build your home base (one prompt does it all)

Before you paste this, you should be **inside your `Claude` folder** with Claude Code running:

- Mac: `mkdir -p ~/Claude && cd ~/Claude && claude`
- Windows (PowerShell): `mkdir $HOME\Claude -Force; cd $HOME\Claude; claude`

Then paste everything below the line. Claude will:

1. create your folders and your house rules (`CLAUDE.md`),
2. ask for your ChatGPT/Gemini profile (step 1) and file it,
3. **interview you** for about 10 minutes to really get to know you,
4. write your personal roadmap: 3 missions and the tools that fit you,
5. teach you `save` and `RESUME`.

It will ask permission before creating files. Read, then press Enter. That's the job.

---

## The prompt (copy everything below this line)

```
Hi Claude. I'm a complete beginner with Claude Code. Please set up my personal workspace in the current folder, step by step. Talk to me in plain, friendly English, explain any technical word the first time you use it, and tell me in one line what you're about to do before each step.

STEP 1 — Create this structure (don't touch anything outside this folder):
  CLAUDE.md
  memory/me.md
  memory/INDEX.md
  memory/my-roadmap.md
  projects/
  inbox/
  _trash/

Write CLAUDE.md with exactly this content:

---
# My Claude — house rules

## Who I am
Read memory/me.md at the start of every session.

## How to talk to me
- Plain English, short and friendly. Explain technical words the first time.
- Before doing something big, say what you're about to do in one line.
- Never delete or overwrite a file without asking me. Prefer moving things to _trash/.
- Give me one clear recommendation, not ten options.

## My projects
- memory/INDEX.md = one line per project with its RESUME keyword.
- memory/<project>.md = status, decisions, next step.
- projects/<project>/ = the actual files.
- inbox/ = where I drop photos and documents for you to process.

## Magic words
- "save" → update memory/<current project>.md (what we did, where we are, next step) and its line in memory/INDEX.md. Then tell me the RESUME keyword. If my notes show the same kind of task for the third time, end with: "Type LEVEL UP, I have an idea for you."
- "RESUME <NAME>" → read memory/<name>.md and continue where we stopped. Start by telling me in 3 lines where we are.
- "new project <name>" → create projects/<name>/, memory/<name>.md and a line in memory/INDEX.md.
- "interview me again" → redo the onboarding interview and update memory/me.md.
- "CHECKUP" → after a long break: run claude update (it looks for a newer version and installs it), tell me in one line which version I have now, ask me to type /mcp and help me reconnect any tool that no longer answers, then give me 3 lines on where each project in memory/INDEX.md stands.
- "LEVEL UP" → suggest one addition that fits what I really do: run curl (curl.exe on Windows) -fsSL -o memory/startite-list.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/LEVEL-UP.md, read the first 70 lines of that file and follow its "How to choose" part with my other notes in memory/. One suggestion at most, and nothing is installed before my yes. (/lvlup does the same.)

## Keep me safe and efficient
- If our conversation gets long (context above ~150k tokens), suggest: "save", then /clear, then RESUME.
- If something could break my computer or cost money, stop and ask first.
---

STEP 2 — Ask me to paste the profile I got from ChatGPT or Gemini (I may say "skip"). Clean it up and save it as memory/me.md. Show me a short summary and ask if anything is wrong.

STEP 3 — Interview me so you really get to know me. Rules:
- Rounds of 3 or 4 questions at a time, numbered, each with a suggested answer in brackets so I can just say "ok" or correct you.
- Use what you already learned from my profile: don't ask what you already know, confirm it instead.
- Cover: what to call me · my job or studies · my level with computers and with AI (1 to 5) · what I already do with ChatGPT or Gemini · what I'm worried about (breaking my computer, privacy, cost, "I'm not technical"...) · my projects for work · personal projects · fun projects · tools I already use (Canva, Notion, Google Drive, Instagram, Excel...) · how much time I have per week · the tone I like (funny or serious, short or detailed) · Mac or Windows.
- Keep it light and short: about 10 minutes, 4 rounds maximum.
- After the interview, update memory/me.md and add my tone preferences to CLAUDE.md under "How to talk to me".

STEP 4 — Write memory/my-roadmap.md:
- My 3 first missions, adapted to who I am. Start from these three and tailor them: (1) my first PDF, (2) my personal organization system (a small app or widget made for me), (3) my first website.
- For each mission: what I'll get, why it's useful to me, and the exact sentence I can type to start it.
- "My stack": the tools I should use, explained in one line each, adapted to my projects. Start with tools that need no account. Only suggest a service (GitHub, Vercel, etc.) when one of my projects needs it, and say why. To put a website online, use GitHub + Vercel: that's what my handbook teaches, so stay consistent with it.
- One line on my worries: an honest answer to each.

STEP 5 — In memory/INDEX.md, add a first line for a project called "home-base" (keyword: RESUME HOME-BASE). Then explain "save" and "RESUME" to me in 3 short sentences, and do my first "save" together. Last, add the /lvlup skill for later: run curl (curl.exe on Windows) -fsSL --create-dirs -o .claude/skills/lvlup/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/lvlup/SKILL.md (one small text file in this folder; if a box asks to change a file in .claude, I choose Yes). Tell me in one line that it is for when I have a few projects.

Finish by showing me the folder tree you created and telling me which mission you recommend I start with, and why.
```
