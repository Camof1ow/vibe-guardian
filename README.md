# 🛡️ Vibe-Guardian

> **"AI wrote your code. But is it safe to deploy?"**
> Check your vibe-coded code for security vulnerabilities **before you commit**.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/camof1ow/vibe-guardian.svg?style=social)](https://github.com/camof1ow/vibe-guardian/stargazers)

A Claude Code skill that automatically scans AI-generated code for **security vulnerabilities** and **quality issues**. Essential for the Vibe Coding era.

## ⭐ Why Vibe-Guardian?

> "Git history is forever. Catch vulnerabilities BEFORE you commit."

### The Problem with Post-Deploy Scanners

Most security scanners check your code **after** you've already:
- ❌ Pushed to GitHub (vulnerabilities visible in commit history)
- ❌ Deployed to production (already exposed to attacks)
- ❌ Created a security incident (damage done)

Even if you fix the vulnerability later, **the original vulnerable code stays in your Git history forever**. Anyone with repo access can see it. Attackers scan public repos for exactly this.

### The Vibe-Guardian Difference

**Scan BEFORE you commit. Keep your Git history clean.**

```
Traditional Flow (Risky):
Code → Commit → Push → Deploy → [SCAN] → Fix → Commit again
                      ↑
               Already too late. Vulnerability in Git history.

Vibe-Guardian Flow (Safe):
Code → [SCAN] → Fix → Commit → Push → Deploy
        ↑
   Catch it here. Git history stays clean.
```

| Other Scanners | Vibe-Guardian |
|----------------|---------------|
| Scan after deploy | **Scan before commit** |
| Vulnerabilities in Git history | **Clean Git history** |
| Fixes create more commits | **Fix before first commit** |
| Web-based (code sent to server) | **Runs locally** |
| Paid subscriptions | **100% Free & Open Source** |

### Real Example

```bash
# Without Vibe-Guardian
git commit -m "Add user API"      # Contains SQL injection
git push                           # Vulnerability now public
# Security scanner finds it later
git commit -m "Fix SQL injection"  # But original code is still in history!

# With Vibe-Guardian
/vibe-guardian                     # Finds SQL injection
# Fix the code
git commit -m "Add user API"       # Clean from the start
git push                           # No vulnerability ever exposed
```

---

## 🚀 Quick Start

### Install

```bash
# Clone the repository
git clone https://github.com/camof1ow/vibe-guardian.git

# Copy to Claude Code skills folder
cp -r vibe-guardian ~/.claude/skills/
```

Or manually:
1. Download this repository
2. Copy the `vibe-guardian` folder to `~/.claude/skills/`
3. Restart Claude Code

### Use

In Claude Code, type:

```
/vibe-guardian
```

Scans current file for security vulnerabilities.

---

## 🔍 What It Detects

### 🔴 Critical Security Issues

| Vulnerability | Description |
|---------------|-------------|
| SQL Injection | User input directly in queries |
| XSS | Cross-site scripting vulnerabilities |
| Hardcoded Secrets | API keys, passwords exposed in code |
| Auth Bypass | Authentication/authorization flaws |
| Path Traversal | Directory traversal attacks |
| Command Injection | OS command execution vulnerabilities |

### 🟡 Warning Level Issues

| Issue | Description |
|-------|-------------|
| Missing Input Validation | No input sanitization |
| Poor Error Handling | Exposed error messages |
| Sensitive Logging | Passwords in logs |
| CORS Issues | Misconfigured CORS |
| Insecure Cookies | Missing httpOnly, secure flags |

---

## 📋 Usage Examples

### Basic Scan
```
/vibe-guardian
```
Scans current file

### Full Project Scan
```
/vibe-guardian --full
```
Scans all project files

### Specific File
```
/vibe-guardian src/api/auth.ts
```

### With Fix Suggestions
```
/vibe-guardian --fix
```

---

## 📊 Sample Output

```
╔═══════════════════════════════════════════════════════════════╗
║              🛡️ Vibe-Guardian Security Report                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Files Scanned: 12     Lines: 1,847     Duration: 2.3s        ║
╠═══════════════════════════════════════════════════════════════╣
║ 🔴 Critical: 3  │  🟡 Warning: 7  │  🟢 Info: 12             ║
╠═══════════════════════════════════════════════════════════════╣
║ 📊 Security Score: 72/100                                     ║
╚═══════════════════════════════════════════════════════════════╝

🔴 [Critical #1] SQL Injection - src/api/users.ts:45
   💡 Fix: Use parameterized queries

🔴 [Critical #2] Hardcoded API Key - src/config.ts:12
   💡 Fix: Use environment variables

🟡 [Warning #1] Missing Null Check - src/services/user.ts:67
   💡 Fix: Use optional chaining
```

---

## 🛠️ Requirements

- Claude Code installed
- No internet required (runs locally)
- Supports: JavaScript, TypeScript, Python, Java, Go

---

## 📁 Project Structure

```
vibe-guardian/
├── SKILL.md              # Main skill definition
├── README.md             # This file
├── LICENSE               # MIT License
├── CONTRIBUTING.md       # How to contribute
├── examples/             # Example vulnerable code
│   ├── vulnerable-api.ts
│   ├── vulnerable-auth.ts
│   └── vulnerable-frontend.ts
├── templates/            # Report templates
│   └── report-template.md
└── BONUS/               # Additional resources
    ├── security-checklist.md
    └── ci-cd-guide.md
```

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md)

### Ways to Contribute
- 🐛 Report bugs
- 💡 Suggest new vulnerability patterns
- 🔧 Submit pull requests
- 📖 Improve documentation

---

## 📜 License

MIT License - see [LICENSE](LICENSE)

Free to use, modify, and distribute.

---

## 💖 Support This Project

If Vibe-Guardian helped you catch a vulnerability, consider supporting:

[![Gumroad](https://img.shields.io/badge/Gumroad-Download-blue)](https://astkster.gumroad.com/l/vibe-guardian)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-orange)](https://buymeacoffee.com/camof1ow)

### ⭐ Star this repo if you find it useful!

---

## 🔗 Links

- **GitHub:** https://github.com/camof1ow/vibe-guardian
- **Gumroad:** https://astkster.gumroad.com/l/vibe-guardian
- **Issues:** https://github.com/camof1ow/vibe-guardian/issues
- **Discussions:** https://github.com/camof1ow/vibe-guardian/discussions

---

*Made with ❤️ for the Vibe Coding community*

*Vibe-Guardian v1.0.0 | © 2026 Jiman*
