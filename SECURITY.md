# Security

This kit is made of prompts that people paste into an AI agent that can act on their computer. A prompt here that leads Claude to delete files, leak something private, or switch off safety checks without explaining it is a security issue.

## Report privately

Use **Report a vulnerability** in the Security tab of this repository, or write to **contact@kernel.today**. Please don't open a public issue for it.

Include: which file, what you pasted, what Claude did, and your Claude Code version (`claude --version`).

## What the kit promises

- It never asks you to run in bypass mode. It explains it and recommends against it for beginners, like Anthropic's documentation.
- It never asks for a password, an API key or a payment.
- It tells Claude to move files to a `_trash` folder instead of deleting them.
