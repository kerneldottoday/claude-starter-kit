# Tell your terminal where Claude lives

Do this once, right after installing, on every computer. Claude Code is installed, but your terminal doesn't know where to look yet: without this line, `claude` is "not found". The installer says so in its last lines ("Native installation exists but ... is not in your PATH"). You fix it once, and it stays fixed.

## Mac

Paste this line in the Terminal and press Enter:

```bash
grep -qs '.local/bin' ~/.zshrc || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc; source ~/.zshrc
```

## Linux

Paste this line in the terminal (Ctrl + Shift + V) and press Enter:

```bash
grep -qs '.local/bin' ~/.bashrc || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc; source ~/.bashrc
```

## Windows (PowerShell)

Paste this line in PowerShell and press Enter:

```powershell
$b = "$env:USERPROFILE\.local\bin"; $p = [Environment]::GetEnvironmentVariable('PATH', 'User'); if (-not "$p".Contains($b)) { [Environment]::SetEnvironmentVariable('PATH', "$p;$b", 'User') }; $env:PATH += ";$b"
```

## Then

Type `claude --version`. A version number = you're good. If it still says not found, close the terminal, open a new one and try again. Pasting the line twice is harmless: it only writes itself once.

Still not working? The official fix, step by step: https://code.claude.com/docs/en/troubleshoot-install
