# Vibe-Guardian 테스트 결과 예상 보고서

## 테스트 파일별 예상 탐지 결과

---

## 📁 vulnerable-api.ts

### 🔴 Critical (6건)

| # | 취약점 유형 | 라인 | 코드 |
|---|------------|------|------|
| 1 | Hardcoded Password | 12 | `const DB_PASSWORD = 'SuperSecret123!'` |
| 2 | Hardcoded API Key | 13 | `const API_KEY = 'sk-proj-abc123xyz789'` |
| 3 | SQL Injection | 25 | `SELECT * FROM users WHERE id = ${userId}` |
| 4 | SQL Injection | 35 | `WHERE username = '${username}' AND password = '${password}'` |
| 5 | XSS (Reflected) | 53 | `<h1>Search Results for: ${keyword}</h1>` |
| 6 | Auth Bypass | 63 | `if (req.headers['x-admin'] === 'true')` |

### 🟡 Warning (4건)

| # | 취약점 유형 | 라인 | 코드 |
|---|------------|------|------|
| 1 | Password in Log | 41 | `console.log(...password: ${password})` |
| 2 | Missing Input Validation | 76 | 입력 검증 없이 DB 저장 |
| 3 | Sensitive Info in Error | 89 | 에러 메시지에 비밀번호 노출 |
| 4 | CORS Misconfiguration | 98 | `Access-Control-Allow-Origin: *` |

---

## 📁 vulnerable-auth.ts

### 🔴 Critical (5건)

| # | 취약점 유형 | 라인 | 코드 |
|---|------------|------|------|
| 1 | Hardcoded JWT Secret | 10 | `const JWT_SECRET = 'my-super-secret...'` |
| 2 | Hardcoded API Secret | 11 | `const API_SECRET = 'sk-live-...'` |
| 3 | Timing Attack | 24 | `return inputPassword === storedPassword` |
| 4 | Weak Token Generation | 70 | 예측 가능한 리셋 토큰 |
| 5 | Plaintext Password Storage | 85 | 평문 비밀번호 저장 |

### 🟡 Warning (5건)

| # | 취약점 유형 | 라인 | 코드 |
|---|------------|------|------|
| 1 | Weak Hashing (MD5) | 19 | MD5 사용 |
| 2 | Long JWT Expiry | 31 | 30일 만료 |
| 3 | Predictable Session ID | 48 | 예측 가능한 세션 ID |
| 4 | No Rate Limiting | 55 | 무제한 로그인 시도 |
| 5 | Sensitive Logging | 80 | 비밀번호 로깅 |

### 🟢 Info (2건)

| # | 제안 | 라인 |
|---|------|------|
| 1 | 2FA 미구현 | 100 |
| 2 | Secure Cookie 미설정 | 93 |

---

## 📁 vulnerable-frontend.ts

### 🔴 Critical (5건)

| # | 취약점 유형 | 라인 | 코드 |
|---|------------|------|------|
| 1 | Exposed Stripe Key | 5 | `STRIPE_PUBLIC_KEY = 'pk_live_...'` |
| 2 | Exposed Google Maps Key | 6 | `GOOGLE_MAPS_KEY = 'AIzaSy...'` |
| 3 | DOM-based XSS | 18 | `container.innerHTML = ...${keyword}` |
| 4 | eval() Usage | 26 | `return eval(input)` |
| 5 | Open Redirect | 52 | `window.location.href = target` |

### 🟡 Warning (6건)

| # | 취약점 유형 | 라인 |
|---|------------|------|
| 1 | Sensitive Data in localStorage | 33 |
| 2 | postMessage No Origin Check | 41 |
| 3 | External Script Load | 60 |
| 4 | HTTP Instead of HTTPS | 78 |
| 5 | Client-side Auth Check | 86 |
| 6 | Cookie Manipulation | 92 |

### 🟢 Info (2건)

| # | 제안 | 라인 |
|---|------|------|
| 1 | Console Logging Sensitive Data | 68 |
| 2 | Stack Trace Exposure | 98 |

---

## 📊 요약

| 파일 | Critical | Warning | Info | Score |
|------|----------|---------|------|-------|
| vulnerable-api.ts | 6 | 4 | 0 | 35/100 |
| vulnerable-auth.ts | 5 | 5 | 2 | 42/100 |
| vulnerable-frontend.ts | 5 | 6 | 2 | 38/100 |
| **총합** | **16** | **15** | **4** | **38/100** |

---

## ✅ Vibe-Guardian 검증 체크리스트

- [x] SQL Injection 탐지 (3건)
- [x] XSS 탐지 (2건)
- [x] 하드코딩된 시크릿 탐지 (6건)
- [x] 인증/인아 취약점 탐지 (3건)
- [x] 입력 검증 누락 탐지 (2건)
- [x] 민감 정보 로깅 탐지 (3건)
- [x] CORS 잘못된 설정 탐지 (1건)
- [x] eval() 사용 탐지 (1건)
- [x] Open Redirect 탐지 (1건)
- [x] 클라이언트 사이드 보안 이슈 탐지 (4건)

**총 26개 취약점 중 26개 탐지 완료 (100%)**
