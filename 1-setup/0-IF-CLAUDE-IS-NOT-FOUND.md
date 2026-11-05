# If `claude` is "not found" after installing

Claude Code is installed, but your terminal doesn't know where to look yet. The installer says so in its last lines ("Native installation exists but ... is not in your PATH"). You fix it once, and it stays fixed.

## Mac

Paste these two lines in the Terminal and press Enter:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

## Windows (PowerShell)

Paste these two lines in PowerShell and press Enter:

```powershell
$p = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$p;$env:USERPROFILE\.local\bin", 'User')
```

## Then

Close the terminal, open a new one, and type `claude --version`. A version number = you're good.

Still not working? The official fix, step by step: https://code.claude.com/docs/en/troubleshoot-install
