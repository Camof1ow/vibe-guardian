# Vibe-Guardian Image Generation Prompts

> Use these prompts with AI image generators (DALL-E, Midjourney, Stable Diffusion, or Canva AI)

---

## 🎨 Main Cover Image (1280x800px)

### Option A: Terminal Style

```
Create a professional software product cover image with the following specifications:

Layout: Dark developer/terminal aesthetic, horizontal banner format (1280x800 pixels)

Main Elements:
- Large shield icon with a security lock symbol in the center
- The shield should have a subtle neon green glow (#00ff88)
- Background: Dark navy/charcoal (#0d1117) with subtle code patterns
- Text: "Vibe-Guardian" in modern sans-serif font (white, bold)
- Subtitle: "AI Code Security Scanner" in smaller text below
- Tagline: "Check in 1 minute before you deploy"

Visual Elements:
- Floating code snippets in the background (faded)
- Small icons representing: SQL injection, XSS, API key, shield
- A mini terminal window showing a security report with:
  - Red dot for "Critical: 3"
  - Yellow dot for "Warning: 7"
  - Green dot for "Security Score: 72/100"

Color Palette:
- Primary: #0d1117 (dark background)
- Accent: #00ff88 (neon green)
- Warning: #ff4444 (red), #ffaa00 (yellow)
- Text: #ffffff (white), #8b949e (gray)

Style: Modern, clean, professional developer tool aesthetic
```

### Option B: Minimalist

```
Create a minimalist software product cover (1280x800 pixels):

Center:
- Large gradient shield icon (green to teal)
- Simple lock symbol inside the shield

Background:
- Solid dark navy (#0d1117)
- Subtle grid pattern overlay

Typography:
- "Vibe-Guardian" centered, large, white, bold
- "AI Code Security Scanner" below, smaller, gray
- "1 Minute Security Check" at bottom, accent green

Style: Clean, modern, SaaS product aesthetic
No photos, flat design only
```

### Option C: Dramatic

```
Create a dramatic cybersecurity product cover (1280x800 pixels):

Scene:
- A glowing shield protecting code from red threat arrows
- Code streams flowing in the background (Matrix-style but subtle)
- The shield has "VG" monogram in center

Colors:
- Background: Deep space black with blue undertones
- Shield: Bright green glow (#00ff88)
- Threats: Red/orange arrows being blocked
- Code: Cyan/teal streaming text

Text overlay:
- "Vibe-Guardian" top center, futuristic font
- "Protect Your AI Code" below

Style: Cinematic, high-tech, cybersecurity aesthetic
```

---

## 📸 Screenshot 1: Security Report (1280x800px)

### Mockup Prompt

```
Create a realistic terminal/application screenshot mockup:

Content:
- Dark terminal window with rounded corners
- Title bar: "Vibe-Guardian Security Report"

Terminal Content:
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

Style:
- Dark theme (GitHub Dark style)
- Monospace font (JetBrains Mono or similar)
- Syntax highlighting colors for code
- Realistic terminal appearance
```

---

## 📸 Screenshot 2: Before/After Comparison (1280x800px)

### Mockup Prompt

```
Create a code comparison image with before/after panels:

Layout: Split screen, two code panels side by side

LEFT PANEL - "Before" (with red border):
```typescript
// ❌ Vulnerable Code
app.get('/user/:id', (req, res) => {
  const query = `SELECT * FROM users WHERE id = ${req.params.id}`;
  db.query(query, (err, result) => {
    res.send(result);
  });
});
```
- Red "X" icon or "VULNERABLE" badge
- Highlight the SQL injection line in red

RIGHT PANEL - "After" (with green border):
```typescript
// ✅ Secure Code
app.get('/user/:id', (req, res) => {
  const query = 'SELECT * FROM users WHERE id = $1';
  db.query(query, [req.params.id], (err, result) => {
    res.send(result);
  });
});
```
- Green checkmark icon or "SECURED" badge
- Highlight the fixed line in green

Style:
- Dark code editor theme
- VS Code style interface
- Clear visual distinction between vulnerable and secure
```

---

## 📸 Screenshot 3: Security Score Gauge (800x800px)

### Square Format Prompt

```
Create a security score visualization graphic (800x800 pixels):

Center:
- Large circular gauge/meter
- Needle pointing to "72" out of 100
- Color gradient: Red (0-30) → Yellow (31-70) → Green (71-100)

Surrounding:
- Small icons for different vulnerability types:
  - SQL Injection (red dot)
  - XSS (red dot)
  - Hardcoded Secrets (red dot)
  - Auth Issues (yellow dot)
  - Input Validation (yellow dot)
  - CORS (green checkmark)

Bottom text:
- "Security Score: 72/100"
- "3 Critical, 7 Warnings found"

Style: Clean infographic, dark background, modern icon style
```

---

## 🛠️ Canva Instructions

If using Canva:

1. **Template Search:** "Software Cover", "SaaS Banner", "Developer Tool"
2. **Recommended Templates:**
   - "Modern Tech Banner"
   - "Dark Mode Software"
   - "Cybersecurity Banner"

3. **Elements to Add:**
   - Shield icon (search "shield security")
   - Lock icon (search "lock security")
   - Code elements (search "code snippet")
   - Terminal window (search "terminal")

4. **Font Recommendations:**
   - Title: Inter Bold, Poppins Bold
   - Code: JetBrains Mono, Fira Code
   - Subtitle: Inter Regular, Roboto

5. **Color Scheme:**
   - Background: #0d1117
   - Accent: #00ff88
   - Red: #ff4444
   - Yellow: #ffaa00

---

## 📋 Quick Image Checklist

| Image | Size | Format | Use |
|-------|------|--------|-----|
| Cover | 1280x800 | PNG | Gumroad main image |
| Screenshot 1 | 1280x800 | PNG | Gumroad gallery |
| Screenshot 2 | 1280x800 | PNG | Gumroad gallery |
| Square | 800x800 | PNG | Social media, thumbnail |

---

*Generated for Vibe-Guardian v1.0.0*
