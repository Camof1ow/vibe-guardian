# Vibe-Guardian Installation Guide

## 📋 Prerequisites

- Claude Code installed
- Claude Code version 1.0.0+ recommended

---

## 🚀 Installation

### Method 1: Direct Copy (Recommended)

1. Locate the downloaded `vibe-guardian` folder

2. Copy to Claude Code skills folder:

```bash
# macOS / Linux
cp -r vibe-guardian ~/.claude/skills/

# Windows (PowerShell)
Copy-Item -Recurse vibe-guardian $env:USERPROFILE\.claude\skills\
```

3. Restart Claude Code

### Method 2: Manual Install

1. Open Claude Code settings folder:
   - macOS: `~/.claude/`
   - Windows: `%USERPROFILE%\.claude\`
   - Linux: `~/.claude/`

2. Create `skills` folder if it doesn't exist

3. Paste `vibe-guardian` folder inside `skills`

4. Restart Claude Code

---

## ✅ Verify Installation

In Claude Code, type:

```
/vibe-guardian
```

You should see:

```
🛡️ Vibe-Guardian loaded.
To scan code, type: /vibe-guardian [filepath]
```

---

## 🔧 Troubleshooting

### Skill Not Recognized

1. Check folder structure:
```
~/.claude/skills/vibe-guardian/SKILL.md
```

2. Verify SKILL.md file exists

3. Fully quit and restart Claude Code

### Permission Error (macOS/Linux)

```bash
chmod -R 755 ~/.claude/skills/vibe-guardian
```

### Windows Path Issues

In PowerShell:
```powershell
# Check path
Test-Path $env:USERPROFILE\.claude\skills\vibe-guardian\SKILL.md
```

---

## 📞 Need Help?

- Email: support@vibe-guardian.com
- Discord: https://discord.gg/vibe-guardian

---

*Vibe-Guardian v1.0.0*
