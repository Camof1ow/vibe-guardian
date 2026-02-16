# 🛡️ Vibe-Guardian

> **"AI wrote your code. But is it safe to deploy?"**
> Check your vibe-coded code for security vulnerabilities in 1 minute.

A Claude Code skill that automatically scans AI-generated code for **security vulnerabilities** and **quality issues**. Essential for the Vibe Coding era.

---

## 🚀 Quick Start

### Step 1: Install

```bash
# Copy to Claude Code skills folder
cp -r vibe-guardian ~/.claude/skills/
```

Or manually:
1. Download the `vibe-guardian` folder
2. Copy to `~/.claude/skills/`
3. Restart Claude Code

### Step 2: Use

In Claude Code, type:

```
/vibe-guardian
```

Scans current file for security vulnerabilities.

### Step 3: Review Results

```
╔═══════════════════════════════════════════════════════════════╗
║                    🛡️ Vibe-Guardian Report                     ║
╠═══════════════════════════════════════════════════════════════╣
║ 🔴 Critical: 3  │ 🟡 Warning: 7  │ 🟢 Info: 12                ║
╠═══════════════════════════════════════════════════════════════╣
║ 📊 Security Score: 72/100                                     ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 🔍 What It Detects

### Security Scan

| Vulnerability | Description | Severity |
|---------------|-------------|----------|
| SQL Injection | User input directly in queries | 🔴 Critical |
| XSS | Cross-site scripting | 🔴 Critical |
| Hardcoded Secrets | API keys, passwords exposed | 🔴 Critical |
| Auth Bypass | Authentication/authorization flaws | 🔴 Critical |
| CORS Issues | Misconfigured CORS | 🟡 Warning |
| Insecure Cookies | Missing httpOnly, secure flags | 🟡 Warning |

### Quality Check

| Issue | Description | Severity |
|-------|-------------|----------|
| Missing Input Validation | No input sanitization | 🟡 Warning |
| Poor Error Handling | Exposed error messages | 🟡 Warning |
| Sensitive Logging | Passwords in logs | 🟡 Warning |

---

## 📋 Usage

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

### Output Format
```
/vibe-guardian --format json
/vibe-guardian --format markdown
```

---

## 📦 Pricing

**$29 - One-time purchase. All features included.**

| Feature | Included |
|---------|:--------:|
| Security Scan | ✅ |
| Quality Check | ✅ |
| Detailed Report | ✅ |
| Auto-fix Suggestions | ✅ |
| CI/CD Integration Guide | ✅ |
| Security Checklist | ✅ |
| Free Updates | ✅ |
| Single Developer License | ✅ |

---

## 🛠️ Requirements

- Claude Code installed
- No internet required (runs locally)
- Supports: JavaScript, TypeScript, Python, Java, Go

---

## 📁 Package Contents

```
vibe-guardian/
├── README.md           # This file
├── SKILL.md            # Main skill definition
└── examples/           # Example vulnerable code
    ├── vulnerable-api.ts
    ├── vulnerable-auth.ts
    └── vulnerable-frontend.ts
```

---

## 💡 Why Vibe-Guardian?

> "AI averages all public code... which means it also averages all security failures."

Vibe coding is fast and easy, but AI-generated code often contains:
- Security vulnerabilities (SQL injection, XSS, etc.)
- Hardcoded secrets and API keys
- Missing input validation
- Authentication flaws

**Vibe-Guardian catches these before you deploy.**

---

## ❓ FAQ

### Q: Which languages are supported?
A: JavaScript, TypeScript, Python, Java, Go, and more.

### Q: Does it find 100% of vulnerabilities?
A: No tool can guarantee 100%. Vibe-Guardian detects common vulnerability patterns. For business logic issues or runtime problems, additional testing is recommended.

### Q: Is there a refund policy?
A: Yes, 100% refund within 14 days of purchase.

---

## 💬 Support

- **Email**: support@vibe-guardian.com
- **Discord**: https://discord.gg/vibe-guardian
- **GitHub**: https://github.com/vibe-guardian

---

## 📜 License

For personal use. Redistribution prohibited.

---

*Vibe-Guardian v1.0.0*
*© 2026 Jiman - All Rights Reserved*
