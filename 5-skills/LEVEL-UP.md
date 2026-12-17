# LEVEL UP: one addition at a time

This file is for Claude, when the person types /lvlup or LEVEL UP. "I" and "me" are the person. It is generated from the Startite catalog (site/src/engine/levelUp.ts): don't edit it by hand.

## How to choose

1. **Read what is here:** "My tools" in CLAUDE.md, my notes in memory/ (not startite-list.md: that is this list), and the names in projects/ and .claude/skills/. My notes stay on this computer: never search the web with them.
2. **Compare my Startite skills** with today's versions: grill-me 1.0, show-me 1.0, teach 1.0, lvlup 1.0. The version is at the top of each .claude/skills/<skill>/SKILL.md; none written means 1.0. For each older one, put its new version and what changed on the UPDATE line of the check, whatever else you find. Skills I don't have are not updates.
3. **Find my level** from what you read, without asking me. **1 · Starting**: fewer than 3 projects (home-base doesn't count). **2 · Regular**: 3 projects or more. **3 · On your own**: 3 projects or more, and either 3 "yes" under "Level ups" in memory/home-base.md, or a skill I made myself in .claude/skills/ (grill-me, show-me, teach and lvlup come from Startite). It says where I am, it is not a grade.
4. **Find a real need:** a task that comes back in my notes, or a place where I got stuck. If nothing stands out, NEXT is "nothing for now", at any level: that is a good answer. Show me the check of step 7, skip step 8 (at level 3, give me "The way out" instead if I haven't seen it yet), and go on to step 9.
5. **Look at what I have.** If something in "My tools" already does it, NEXT is to use that: show me how instead of adding a tool.
6. **Otherwise choose one tool below** that meets this need and works on my computer. Skip the ones I refused (they are under "Level ups"), and the lines marked NEW that were checked more than 60 days ago. Nothing fits? At level 1, NEXT is "nothing for now". At level 2: for a task of my own that I repeat, offer to turn it into a skill with "Make your own skills"; for an app I use, look for it in Claude's own directory (https://claude.com/connectors) and check who makes it, what it asks for and what it can do. At level 3: NEXT is "the way out", the last part of this file; read it and give it to me instead of step 8.
7. **Show me the check,** in my language, in this shape. Count only what is written in my notes, never guess a figure, and leave out a line that would be empty:
```
YOUR LEVEL   2 · Regular
You do       newsletter (5 times), quotes in PDF (3 times)
You use      PDF & Word, Gmail
Asleep       Canva: never in your notes
UPDATE       teach 1.1: shorter lessons
NEXT         Sound like yourself (Humanizer)
```
8. **Under it, in four short lines:** what you noticed, what the tool would change for me, who makes it (say it plainly when it is a community tool) and whether it needs an account, and its weight at the start of each session. Then ask me for a yes or a no. If something is asleep, add that I can switch it off: /mcp for an app, /skills for a skill. Never remove it yourself.
9. **If there is an UPDATE line,** ask me for a yes or a no about it, on its own. After a yes, follow "Updating a Startite skill", after the tools.
10. **After a yes to a tool,** read its part under "Setting them up" (search for its name), follow the steps one by one, tell me what each command does in one plain line, add its line to "My tools", and show me how to try it on something of mine. **After a no,** don't insist.
11. **Each time, add one line** in memory/home-base.md, under "Level ups": the date, my level, what you suggested (or "nothing"), and my answer, yes or no.
12. If .claude/skills/lvlup/SKILL.md is missing, end by offering me the command /lvlup, the same thing in one word. After a yes, run: curl (curl.exe on Windows) -fsSL --create-dirs -o .claude/skills/lvlup/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/lvlup/SKILL.md

## The tools, in short

- **PDF, Word, Excel & PowerPoint**: Official Anthropic skills to create and edit real office files. (Anthropic · no account · 1k tokens)
- **Any file to text (MarkItDown)**: Turns PDF, Word, Excel and PowerPoint files into clean text that Claude reads well. (Microsoft · no account · 100 tokens)
- **Gmail**: Read, sort and draft emails (Claude asks before sending anything). (Google · account: Google · 700 tokens)
- **Google Calendar**: See your week, find free time, plan events. (Google · account: Google · 200 tokens)
- **Google Drive**: Find and read your documents and spreadsheets. (Google · account: Google · 900 tokens)
- **Outlook & OneDrive**: Read your Outlook mail and calendar, and find your OneDrive files. (Anthropic · account: Microsoft · 200 tokens)
- **Notion**: Read and update your Notion pages and lists, with ready-made help: meeting prep, weekly summary, semester plan. (Notion · account: Notion · 2.7k tokens)
- **GitHub**: Keep your projects safe online and publish websites. (GitHub · account: GitHub (free) · weighs almost nothing · Mac and Windows only)
- **Vercel**: Put your website online with a real link, free for personal projects. (Vercel · account: Vercel (free Hobby plan, personal use) · 100 tokens · Mac and Windows only)
- **Canva**: Create and edit Canva designs from Claude. (Canva · account: Canva · 400 tokens)
- **Zapier**: Connect thousands of apps and let Claude trigger simple automations. (Zapier · account: Zapier (free plan: each action uses 2 tasks of the monthly quota) · 1k tokens)
- **Claude in Chrome**: Let Claude click and fill forms in your browser, with your permission. (Anthropic · no account · 2k tokens)
- **Todoist**: Add, find and tick off your tasks, and plan your day around them. (Doist · account: Todoist (free Beginner plan) · 600 tokens)
- **HubSpot**: Your customer list: find and update contacts, deals and campaigns. (HubSpot · account: HubSpot (free CRM) · 1.1k tokens)
- **WordPress.com**: Build and run a WordPress.com site by talking to Claude, free sites included. (Automattic · account: WordPress.com (free site) · 5.4k tokens)
- **Claude Academy**: Anthropic's free lessons about Claude, found and read right in your conversation. (Anthropic · no account · 500 tokens)
- **Quizlet**: Turn your notes into flashcards and study them right in the conversation. (Quizlet · account: Quizlet (free account) · 100 tokens)
- **Wolfram**: Exact maths, unit conversions and real-world figures, computed instead of guessed. (Wolfram Research · no account · 100 tokens)
- **Firecrawl**: Search the web and read any page as clean text, free within a daily limit, with no account. (Firecrawl · no account · 6.3k tokens)
- **Unsplash**: Find free photos for your website, your posts and your slides. (Unsplash · account: Unsplash (free account) · 600 tokens)
- **Marketing toolkit**: 8 skills by Anthropic: campaign plan, content, email sequence, SEO audit, brand review. (Anthropic · no account · 1.1k tokens)
- **Node.js**: The engine most web tools run on: with it, Claude can build and start real web apps on your computer. (OpenJS Foundation · no account · weighs almost nothing · Mac and Windows only)
- **Playwright**: Claude opens a browser window of its own to test your pages: it clicks, types and takes screenshots. (Microsoft · no account · 500 tokens · Mac and Windows only)
- **Long documents, step by step**: Claude walks you through a long document: the plan, each part, then a test with a fresh reader. (Anthropic · no account · 1.3k tokens)
- **Better-looking websites**: Pages with real design choices (type, colour, layout) instead of the usual template look. (Anthropic · no account · 1.3k tokens)
- **Posters & visuals**: A poster, a cover or a visual made from one sentence, saved as an image or a PDF. (Anthropic · no account · 1.3k tokens)
- **Make your own skills**: Teach Claude one of your tasks once, in plain words, and reuse it whenever you want. (Anthropic · no account · 1.3k tokens)
- **Questions first (grill-me)**: Before building, Claude asks up to 10 short questions, each with the answer it suggests. (Startite · no account · 200 tokens)
- **Show me (diagrams)**: Claude explains with a small diagram, or one simple page in your browser, instead of a long text. (Startite · no account · 100 tokens)
- **Learn anything (teach)**: Claude teaches you a subject in short lessons, makes you practise, and remembers where you stopped. (Startite · no account · 100 tokens)
- **Marketing skills**: 53 skills for sales pages, emails, SEO, pricing and launches, written by a marketer. (a community tool by Corey Haines, not by Anthropic · no account · 7k tokens)
- **Sound like yourself (Humanizer)**: Rewrites a text that sounds like AI so it sounds like you, and keeps what it says. Made for English. (a community tool by blader, not by Anthropic · no account · 200 tokens)
- **Web scraper (Scrapling)**: Collect the same information from many web pages, into one clean table. (a community tool by Karim Shoair, not by Anthropic · no account · 1.2k tokens · Mac and Windows only)
- **Point at it (React Grab)**: On your own website, point at any part and paste it to Claude to change it. (a community tool by Aiden Bai, not by Anthropic · no account · 200 tokens)

## Setting them up

### PDF, Word, Excel & PowerPoint

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: Before installing, look at the skills you already have: if pdf, docx, xlsx and pptx are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install document-skills --marketplace anthropics/skills`
- Line for "My tools": I have the official document skills: use them for PDF, Word, Excel and PowerPoint files.

### Any file to text (MarkItDown)

- Changes outside my Claude folder: two programs (uv and MarkItDown), in my user folder
- Good to know: If uv is already there (Scrapling uses it too), skip its install. If a command is not found right after its install, call it by its full path in the .local/bin folder of my home folder. If a step fails, stop and tell me instead of trying another way to install it.
- Steps:
  - (Mac) Run: `curl -LsSf https://astral.sh/uv/install.sh | sh`
  - (Linux) Run: `curl -LsSf https://astral.sh/uv/install.sh | sh`
  - (Windows) Run: `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
  - Run: `uv tool install "markitdown[all]==0.1.10"`
  - Run: `markitdown --version`
- Line for "My tools": MarkItDown (by Microsoft) is set up. When I give you a PDF, Word, Excel or PowerPoint file to read, summarize or compare, first turn it into text with markitdown "<file>" -o "inbox/<name>.md", then read that text. Only for files on my computer. Never use its -d, --use-cu or -p options (they send my file to paid online services or run add-ons). Warnings about fonts during a PDF conversion are normal.

### Gmail

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Gmail, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Gmail is connected. Never send an email without showing me the draft first.

### Google Calendar

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Google Calendar, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Google Calendar is connected. Ask me before creating or changing an event.

### Google Drive

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Google Drive, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Google Drive is connected: search it when I mention one of my documents.

### Outlook & OneDrive

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Microsoft 365, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Microsoft 365 is connected (Outlook mail and calendar, OneDrive). Never send an email or change an event without showing me first.

### Notion

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: If a server named notion is already listed in /mcp, skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install notion --marketplace anthropics/claude-plugins-official`
  - Ask me to do this in Claude, then wait for "done": Type /mcp, choose notion and log in to Notion when the browser opens.
- Line for "My tools": Notion is connected, with Notion's own skills (meeting prep, weekly summary, databases…). Ask me before deleting or moving a page.

### GitHub

- Changes outside my Claude folder: the GitHub program (gh), installed on my computer
- Steps:
  - Ask me to do this in my web browser, then wait for "done": Create a free account on github.com if you don't have one.
  - (Windows) Run: `winget install --id GitHub.cli -e --source winget`
  - (Mac) Run: `git --version`
  - (Mac) Ask me to do this on my screen, then wait for "done": If a box offers to install the "command line developer tools", click Install and wait until it finishes: it gives your Mac git. If no box appeared, just say "done".
  - (Mac) Run: `V=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | grep -m1 '"tag_name"' | cut -d'"' -f4 | tr -d v); A=$(uname -m | sed 's/x86_64/amd64/'); curl -fsSL -o /tmp/gh.zip "https://github.com/cli/cli/releases/download/v$V/gh_${V}_macOS_${A}.zip" && unzip -oq /tmp/gh.zip -d /tmp && mkdir -p ~/.local/bin && cp "/tmp/gh_${V}_macOS_${A}/bin/gh" ~/.local/bin/ && ~/.local/bin/gh --version`
  - Ask me to do this in a new terminal window, then wait for "done": Paste this line and press Enter: gh auth login --hostname github.com --git-protocol https --web --clipboard   Press Enter again when it asks, then paste the code in the browser page that opens (it is already copied). If it asks anything else, press Enter to accept the suggested answer.
- Line for "My tools": GitHub is set up (gh). Explain what a commit and a push are the first time we use them.

### Vercel

- Changes outside my Claude folder: one line in Claude Code's own settings
- Steps:
  - Ask me to do this in my web browser, then wait for "done": Create a free Vercel account on vercel.com, using "Continue with GitHub".
  - Run: `claude mcp add --transport http vercel https://mcp.vercel.com`
  - Ask me to do this in Claude, then wait for "done": Type /mcp, choose vercel and log in when the browser opens.
- Line for "My tools": Vercel is connected: to put a website online, use GitHub + Vercel.

### Canva

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Canva, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Canva is connected: use it for visuals, posters and social posts.

### Zapier

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Zapier, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Zapier is connected. Describe each automation in one line and ask before turning it on.

### Claude in Chrome

- Changes outside my Claude folder: an extension in my web browser
- Steps:
  - Ask me to do this in my web browser, then wait for "done": In Chrome or Edge, install the Claude extension from https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn and log in with the same Claude account.
  - Ask me to do this in Claude, then wait for "done": Type /chrome and choose the option that turns Chrome on by default.
- Line for "My tools": Claude in Chrome is set up. Never buy, send or delete anything in the browser without asking me.

### Todoist

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Todoist, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Todoist is connected. Ask me before deleting a task or a project.

### HubSpot

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add HubSpot, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": HubSpot is connected. Show me every change to a contact or a deal before you make it.

### WordPress.com

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add WordPress, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": WordPress.com is connected. Show me a page or a post before you publish it, and never delete anything without asking.

### Claude Academy

- Changes outside my Claude folder: one line in Claude Code's own settings
- Good to know: No account and no login: it only reads Anthropic's public lessons.
- Steps:
  - Run: `claude mcp add --transport http claude-academy https://academy.claude.com/mcp`
- Line for "My tools": Claude Academy is connected: when I ask how to do something with Claude, look there first and give me the lesson's link.

### Quizlet

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Quizlet, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Quizlet is connected: offer flashcards when I am learning something.

### Wolfram

- Changes outside my Claude folder: one line in Claude Code's own settings
- Good to know: No account and no login. It is free for limited personal use: if it answers that the limit is reached, tell me and carry on without it.
- Steps:
  - Run: `claude mcp add --transport http wolfram https://agenttools.wolfram.com/mcp`
- Line for "My tools": Wolfram is connected: use it for calculations, conversions and facts with numbers, and say when a result comes from it.

### Firecrawl

- Changes outside my Claude folder: one line in Claude Code's own settings
- Good to know: No account and no login: it works at once, within a free daily limit set by Firecrawl. Tell me that it is a company's service: my searches and the addresses of the pages you read go through its servers.
- Steps:
  - Run: `claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp`
- Line for "My tools": Firecrawl is connected without an account: use it to search the web and to read a page your own tools cannot read. It has a free daily limit: when it says the limit is reached, tell me and carry on with your own web search, or with Scrapling if I have it. Never ask me to sign up or to give a secret code.

### Unsplash

- Steps:
  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add Unsplash, and log in.
  - Then ask me to type /mcp: it should be listed.
- Line for "My tools": Unsplash is connected: use it for photos, and name the photographer under each one.

### Marketing toolkit

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: It also lists connectors for apps I may not use: in /mcp they show as needing a login. That is normal. Never ask me to log in to one unless I ask for that app. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install marketing --marketplace anthropics/knowledge-work-plugins`
- Line for "My tools": I have Anthropic's marketing plugin: use its skills for campaign plans, content, email sequences, SEO audits and brand reviews. Its app connectors stay off unless I ask for one.

### Node.js

- Changes outside my Claude folder: the Node.js program, installed on my computer for all my projects
- Good to know: Run node --version first: if it answers v20 or more, Node.js is already here, so skip its install and tell me. On Windows, tell me beforehand that a Windows box may ask to allow changes to my computer, and that I click Yes. Still on Windows, programs that were open before the install cannot see Node.js: right after it, ask me to close this terminal window, open a new one, start Claude in this folder again and type RESUME HOME-BASE, then carry on from there. On a Mac, the official installer opens in its own window and asks for my Mac password.
- Steps:
  - (Windows) Run: `winget install --id OpenJS.NodeJS.LTS -e --source winget`
  - (Mac) Run: `V=$(curl -fsSL https://nodejs.org/dist/index.tab | awk -F'\t' 'NR>1 && $10!="-" && !v {v=$1} END {print v}'); curl -fsSL -o /tmp/node.pkg "https://nodejs.org/dist/$V/node-$V.pkg" && open /tmp/node.pkg`
  - (Mac) Ask me to do this on my screen, then wait for "done": The Node.js installer is open: click Continue, then Agree, then Install, type your Mac password when it asks, and wait for "The installation was successful". Close that window. If Node.js was already there and nothing opened, just say "done".
- Line for "My tools": Node.js is installed (node, npm, npx). Before you add a package to one of my projects, tell me its name and what it is for.

### Playwright

- Changes outside my Claude folder: Node.js if it is missing, a small program from Microsoft fetched on first use, one line in Claude Code's settings
- Good to know: It needs Node.js 20 or newer. Run node --version first: if it answers v20 or more, Node.js is already here, so skip its install and tell me. On Windows, tell me beforehand that a Windows box may ask to allow changes to my computer, and that I click Yes. Still on Windows, programs that were open before the install cannot see Node.js: right after it, ask me to close this terminal window, open a new one, start Claude in this folder again and type RESUME HOME-BASE, then carry on from there. On a Mac, the official installer opens in its own window and asks for my Mac password. On Windows it drives Microsoft Edge, which is already there. On a Mac it drives Google Chrome: if Chrome is not on my Mac, ask me to install it from google.com/chrome before the first use. The first use fetches the Playwright program, which can take a minute.
- Steps:
  - (Windows) Run: `winget install --id OpenJS.NodeJS.LTS -e --source winget`
  - (Mac) Run: `V=$(curl -fsSL https://nodejs.org/dist/index.tab | awk -F'\t' 'NR>1 && $10!="-" && !v {v=$1} END {print v}'); curl -fsSL -o /tmp/node.pkg "https://nodejs.org/dist/$V/node-$V.pkg" && open /tmp/node.pkg`
  - (Mac) Ask me to do this on my screen, then wait for "done": The Node.js installer is open: click Continue, then Agree, then Install, type your Mac password when it asks, and wait for "The installation was successful". Close that window. If Node.js was already there and nothing opened, just say "done".
  - (Mac) Run: `claude mcp add playwright -- npx -y @playwright/mcp@latest`
  - (Windows) Run: `claude mcp add playwright -- npx -y @playwright/mcp@latest --browser msedge`
  - Ask me to do this in Claude, then wait for "done": Type /mcp: playwright should be listed as connected. If it isn't, close Claude, open it again in this folder and type RESUME HOME-BASE.
- Line for "My tools": Playwright is set up: it opens a separate browser window that you drive, with none of my logins. Use it to test the pages we build and to take screenshots; it keeps its captures in a .playwright-mcp folder here, which is normal. Never type one of my passwords in it, and never buy, send or delete anything with it without asking me.

### Long documents, step by step

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: Tell me that it comes as one pack of 12 skills made by Anthropic, and that I asked for the ones listed here. Before installing, look at the skills you already have: if the ones I asked for are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install example-skills --marketplace anthropics/skills` (one install for the Anthropic's creative skills pack)
- Line for "My tools": I have the doc-coauthoring skill: use it when I want to write a long document with you.

### Better-looking websites

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: Tell me that it comes as one pack of 12 skills made by Anthropic, and that I asked for the ones listed here. Before installing, look at the skills you already have: if the ones I asked for are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install example-skills --marketplace anthropics/skills` (one install for the Anthropic's creative skills pack)
- Line for "My tools": I have the frontend-design skill: use it each time you build or restyle a web page for me.

### Posters & visuals

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: Tell me that it comes as one pack of 12 skills made by Anthropic, and that I asked for the ones listed here. Before installing, look at the skills you already have: if the ones I asked for are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install example-skills --marketplace anthropics/skills` (one install for the Anthropic's creative skills pack)
- Line for "My tools": I have the canvas-design skill: use it when I ask for a poster, a cover or a visual.

### Make your own skills

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: Tell me that it comes as one pack of 12 skills made by Anthropic, and that I asked for the ones listed here. Before installing, look at the skills you already have: if the ones I asked for are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install example-skills --marketplace anthropics/skills` (one install for the Anthropic's creative skills pack)
- Line for "My tools": I have the skill-creator skill: when I do the same task for the third time, offer to turn it into a skill.

### Questions first (grill-me)

- Good to know: It is one small text file, downloaded from the Startite kit into the .claude/skills folder of this folder: nothing is installed, and nothing changes outside this folder. It is a Startite skill, adapted from "grill-me" by Melvyn Malherbe (MIT licence). Tell me beforehand that Claude Code may show a box asking to change a file in this folder's .claude folder, and that I choose Yes. Afterwards, read the file to check that it arrived, then tell me I can type /grill-me. If Claude Code does not know /grill-me yet, I type /reload-skills.
- Steps:
  - (Mac) Run: `curl -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/grill-me/SKILL.md`
  - (Linux) Run: `curl -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/grill-me/SKILL.md`
  - (Windows) Run: `curl.exe -fsSL --create-dirs -o .claude/skills/grill-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/grill-me/SKILL.md`
- Line for "My tools": I have the /grill-me skill in this folder: before you build something new for me (a site, an app, a long document, a plan), use it, unless I tell you to go straight ahead.

### Show me (diagrams)

- Good to know: It is one small text file, downloaded from the Startite kit into the .claude/skills folder of this folder: nothing is installed, and nothing changes outside this folder. It is a Startite skill, adapted from "show-me" by Melvyn Malherbe (MIT licence). Tell me beforehand that Claude Code may show a box asking to change a file in this folder's .claude folder, and that I choose Yes. Afterwards, read the file to check that it arrived, then tell me I can type /show-me. If Claude Code does not know /show-me yet, I type /reload-skills.
- Steps:
  - (Mac) Run: `curl -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/show-me/SKILL.md`
  - (Linux) Run: `curl -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/show-me/SKILL.md`
  - (Windows) Run: `curl.exe -fsSL --create-dirs -o .claude/skills/show-me/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/show-me/SKILL.md`
- Line for "My tools": I have the /show-me skill in this folder: use it when I say I don't understand, and when an explanation of yours gets long.

### Learn anything (teach)

- Good to know: It is one small text file, downloaded from the Startite kit into the .claude/skills folder of this folder: nothing is installed, and nothing changes outside this folder. It is a Startite skill, adapted from "teach" by Matt Pocock (MIT licence). Tell me beforehand that Claude Code may show a box asking to change a file in this folder's .claude folder, and that I choose Yes. Afterwards, read the file to check that it arrived, then tell me I can type /teach. If Claude Code does not know /teach yet, I type /reload-skills.
- Steps:
  - (Mac) Run: `curl -fsSL --create-dirs -o .claude/skills/teach/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md`
  - (Linux) Run: `curl -fsSL --create-dirs -o .claude/skills/teach/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md`
  - (Windows) Run: `curl.exe -fsSL --create-dirs -o .claude/skills/teach/SKILL.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md`
- Line for "My tools": I have the /teach skill in this folder: only I can start it. When I want to learn a subject for good, not just get an answer, suggest that I type /teach and the subject.

### Marketing skills

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: It only adds instructions for you (skills): it starts no program on my computer. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install marketing-skills --marketplace coreyhaines31/marketingskills`
- Line for "My tools": I have the marketing skills (a community pack by Corey Haines): use them for sales pages, emails, SEO, pricing and launches. They are advice, not rules: tell me when you disagree. Never run the programs in its tools folder, and never ask me for a secret key from another service.

### Sound like yourself (Humanizer)

- Changes outside my Claude folder: a plugin kept in Claude Code's own folder
- Good to know: It only adds one set of instructions for you (a skill): it starts no program on my computer. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. If the install says git is missing: on a Mac, run git --version, have me click Install in the box that opens, then try again; on Linux, have me install git with my system's own installer, then try again.
- Steps:
  - Run: `claude plugin install humanizer --marketplace blader/humanizer`
- Line for "My tools": I have the humanizer skill (community, by blader): use it when I ask you to make a text sound more like me or less like AI. Ask me once for a page I wrote myself, and follow its style. Never change a fact, a number or a quote. It was written for English: in another language, keep its spirit, not its word lists.

### Web scraper (Scrapling)

- Changes outside my Claude folder: two programs (uv and Scrapling) and their own web browsers, in my user folder
- Good to know: This is the heaviest tool on the list: it downloads a Python and several browsers, which can take a few minutes. Say so before starting. If a command is not found right after its install, call it by its full path in the .local/bin folder of my home folder. If a step fails, stop and tell me instead of trying another way to install it.
- Steps:
  - (Mac) Run: `curl -LsSf https://astral.sh/uv/install.sh | sh`
  - (Windows) Run: `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
  - Run: `uv tool install "scrapling[ai]"`
  - Run: `scrapling install`
  - Run: `claude mcp add scrapling -- scrapling-mcp`
  - Ask me to do this in Claude, then wait for "done": Type /mcp: scrapling should be listed as connected. If it isn't, close Claude, open it again in this folder and type RESUME HOME-BASE.
- Line for "My tools": Scrapling is set up to collect data from public web pages. Before each job, read the site's robots.txt and terms and tell me what they allow. Go slowly. Never log in for me, and never get around a login, a paywall or a block: if a site says no, stop and tell me. If Firecrawl is connected too: Firecrawl for a search or a single page, Scrapling for many pages or when Firecrawl's daily limit is reached.

### Point at it (React Grab)

- Steps:
  - Ask me to do this on my screen, then wait for "done": Nothing to install today: Claude adds it to your first React or Next.js website, the day you build one. Then, in the preview of your site, hover a part of the page, press Ctrl+C (Cmd+C on a Mac) and paste it into Claude.
- Line for "My tools": React Grab (community, by Aiden Bai, MIT): the first time we build a React or Next.js site, offer to add it, then do it only after my yes, in that project only and in development only. Install the exact version, without its install scripts: npm i -D react-grab@0.2.0 --save-exact --ignore-scripts. Load it with its ping turned off (option telemetry: false), and never from a CDN; never use npx grab init (it sends an install report). Tell me before: it loads a font from Google, and if opening a file in my editor fails it can open react-grab.com with that file's path. When I paste what I copied with it, change exactly that element, in the file and line it names.

## Updating a Startite skill

One skill at a time, only after my yes: download the new one with curl (curl.exe on Windows) -fsSL --create-dirs -o _trash/<skill>-new.md https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/teach/SKILL.md (that is the address for teach: put the skill's own name in its place) and read it. If my copy holds something I seem to have added myself, show it to me and ask whether to carry it over. Then move my copy to _trash/<skill>-<its version>.md, put the new one in its place (.claude/skills/<skill>/SKILL.md), check the file is there, and tell me in one line what changed. If Claude Code shows a box about the .claude folder, I choose Yes.

## The way out

Show this once, and write "way out shown" under "Level ups". Another day, one line is enough: the list has nothing new for me.

Tell me that I have outgrown Startite's list, that this was the goal, and that my folder, my notes and my words keep working. Then give me these four doors, one short line each, starting with the one that fits what you saw in my notes:

- **Choose:** type /plugin and open Discover, Anthropic's official shop, or look at https://claude.com/marketplace. Give me the word to search for. Startite has not checked what is there, and a plugin can run programs on my computer. So first: who makes it, what it asks for, what it can do.
- **Make:** turn a task I repeat into a skill of my own, with "Make your own skills".
- **Learn:** Anthropic's free lessons (https://academy.claude.com), and what to add when, by Claude Code's own team (https://code.claude.com/docs/en/features-overview).
- **Tidy:** /doctor checks the whole setup, /skill-doctor shows the skills I never use and what they weigh.

If I ask what is popular right now, https://github.com/trending is the place to look. It shows what developers like this week, with no safety check: never install something for me from there without the same three questions and my yes.
