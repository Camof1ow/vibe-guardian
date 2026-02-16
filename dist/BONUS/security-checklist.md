# Security Checklist for AI-Generated Code

> Use this checklist before deploying any AI-generated code to production.

---

## 🔴 Critical Security Checks

### 1. SQL Injection
- [ ] All user inputs are parameterized (not string concatenation)
- [ ] No direct SQL queries with user-provided values
- [ ] ORM/query builder used instead of raw SQL where possible

```typescript
// ❌ Bad
const query = `SELECT * FROM users WHERE id = ${userId}`;

// ✅ Good
const query = db.query('SELECT * FROM users WHERE id = $1', [userId]);
```

### 2. Cross-Site Scripting (XSS)
- [ ] User inputs are sanitized before rendering
- [ ] No use of `innerHTML`, `dangerouslySetInnerHTML`, or similar
- [ ] Content Security Policy (CSP) headers configured

```typescript
// ❌ Bad
element.innerHTML = userInput;

// ✅ Good
element.textContent = userInput;
```

### 3. Hardcoded Secrets
- [ ] No API keys in source code
- [ ] No passwords in configuration files
- [ ] All secrets moved to environment variables
- [ ] `.env` files added to `.gitignore`

```typescript
// ❌ Bad
const apiKey = "sk-live-abc123...";

// ✅ Good
const apiKey = process.env.API_KEY;
```

### 4. Authentication & Authorization
- [ ] Authentication checks on all protected routes
- [ ] Authorization checks before sensitive operations
- [ ] Session tokens are securely stored
- [ ] Passwords are hashed (bcrypt, argon2)

```typescript
// ❌ Bad
app.get('/admin', (req, res) => { /* no auth check */ });

// ✅ Good
app.get('/admin', authenticate, requireAdmin, (req, res) => { ... });
```

---

## 🟡 Warning Level Checks

### 5. Input Validation
- [ ] All user inputs are validated (type, length, format)
- [ ] Validation on both client and server side
- [ ] Use validation libraries (zod, joi, yup)

```typescript
// ❌ Bad
const email = req.body.email; // no validation

// ✅ Good
const email = z.string().email().parse(req.body.email);
```

### 6. Error Handling
- [ ] No sensitive information in error messages
- [ ] Proper HTTP status codes returned
- [ ] Errors logged securely (no passwords in logs)

```typescript
// ❌ Bad
res.status(500).send(`Database error: ${err.message}`);

// ✅ Good
res.status(500).json({ error: 'Internal server error' });
```

### 7. CORS Configuration
- [ ] CORS origins are explicitly defined
- [ ] No wildcard (`*`) in production
- [ ] Credentials only sent to trusted origins

```typescript
// ❌ Bad
app.use(cors({ origin: '*', credentials: true }));

// ✅ Good
app.use(cors({ origin: ['https://myapp.com'], credentials: true }));
```

### 8. Cookie Security
- [ ] `httpOnly` flag set on sensitive cookies
- [ ] `secure` flag set in production
- [ ] `sameSite` attribute configured

```typescript
// ❌ Bad
res.cookie('session', token);

// ✅ Good
res.cookie('session', token, { httpOnly: true, secure: true, sameSite: 'strict' });
```

---

## 🟢 Best Practices

### 9. Dependencies
- [ ] Run `npm audit` regularly
- [ ] Keep dependencies updated
- [ ] Remove unused dependencies

### 10. Logging
- [ ] No sensitive data in logs (passwords, tokens)
- [ ] Proper log levels (error, warn, info, debug)
- [ ] Log rotation configured

### 11. Rate Limiting
- [ ] Rate limiting on authentication endpoints
- [ ] Rate limiting on API endpoints
- [ ] IP-based blocking for suspicious activity

### 12. HTTPS
- [ ] HTTPS enforced in production
- [ ] HSTS header configured
- [ ] SSL certificates valid and up-to-date

---

## Quick Scan Commands

```bash
# Check for hardcoded secrets
grep -r "api_key\|apikey\|secret\|password" --include="*.ts" --include="*.js" .

# Check for SQL injection patterns
grep -r "\$\{.*\}" --include="*.ts" --include="*.js" . | grep -i "select\|insert\|update\|delete"

# Check for dangerous HTML methods
grep -r "innerHTML\|dangerouslySetInnerHTML\|document.write" --include="*.ts" --include="*.js" .

# Run npm audit
npm audit
```

---

## Pre-Deployment Checklist

| Category | Items | Checked |
|----------|-------|:-------:|
| SQL Injection | Parameterized queries | ⬜ |
| XSS | Input sanitization | ⬜ |
| Secrets | Environment variables | ⬜ |
| Auth | All routes protected | ⬜ |
| Validation | All inputs validated | ⬜ |
| Errors | No sensitive data exposed | ⬜ |
| CORS | Strict origins | ⬜ |
| Cookies | Secure flags set | ⬜ |
| Dependencies | Audit passed | ⬜ |
| HTTPS | Enforced | ⬜ |

---

*Vibe-Guardian Security Checklist v1.0*
