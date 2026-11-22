/** Prompt pasted into ChatGPT or Gemini to export what they know (from the kit, 1-setup/1-IMPORT-FROM-CHATGPT.md). */
export const MEMORY_IMPORT_PROMPT = `I'm moving to a new AI assistant and I want to bring my context with me.

Write a profile of me based on everything you remember about me and everything you can infer from our past conversations. Be specific and factual. Mark anything you're guessing with (?).

Use exactly these headings, in Markdown:

## About me
(name I use, where I live roughly, languages, what I do for a living or study)

## Work
(job, field, skills, tools, current challenges)

## Projects
(active projects, ideas I mentioned, things I wanted to build or learn)

## Interests and taste
(hobbies, music, travel, style, things I love)

## How I like answers
(tone, length, format, language, what annoys me)

## Tools I use
(apps, websites, devices)

## Things to avoid
(topics, styles or mistakes I didn't like)

Do not include passwords, financial details or health information.
End with a short list of 5 things a new assistant should know first.`;
