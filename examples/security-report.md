# 🛡️ Vibe-Guardian Security Report

**Generated:** 2026-02-14
**Scanner Version:** 1.0.0

---

```
╔═══════════════════════════════════════════════════════════════╗
║                    🛡️ Vibe-Guardian Report                     ║
║                    Generated: 2026-02-14                       ║
╠═══════════════════════════════════════════════════════════════╣
║ Files Scanned: 3                                               ║
║ Lines Analyzed: 399                                            ║
║ Duration: 1.2s                                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ SUMMARY                                                        ║
╠═══════════════════════════════════════════════════════════════╣
║ 🔴 Critical: 16  │ 🟡 Warning: 16  │ 🟢 Info: 4   │ ✅ Pass   ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 🔴 CRITICAL ISSUES (즉시 수정 필요)

### 📁 vulnerable-api.ts

#### [C-1] SQL Injection - 사용자 입력이 쿼리에 직접 삽입
```
📁 File: examples/vulnerable-api.ts:31
📝 Code: const query = `SELECT * FROM users WHERE id = ${userId}`;
⚠️  Risk: 사용자 입력이 SQL 쿼리에 직접 삽입됨. 공격자가 1 OR 1=1 입력 시 전체 데이터 노출.
💡 Fix: 파라미터화된 쿼리 사용
   const query = 'SELECT * FROM users WHERE id = ?';
   connection.query(query, [userId]);
```

#### [C-2] SQL Injection - 로그인 쿼리 취약점
```
📁 File: examples/vulnerable-api.ts:47
📝 Code: const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
⚠️  Risk: username에 admin'-- 입력 시 인증 우회 가능
💡 Fix: 파라미터화된 쿼리 + 비밀번호는 해시 비교
```

#### [C-3] Hardcoded Database Password
```
📁 File: examples/vulnerable-api.ts:16
📝 Code: const DB_PASSWORD = 'SuperSecret123!';
⚠️  Risk: 비밀번호가 코드에 하드코딩됨. 소스 코드 유출 시 DB 접근 가능.
💡 Fix: 환경 변수 사용
   const DB_PASSWORD = process.env.DB_PASSWORD;
```

#### [C-4] Hardcoded API Key
```
📁 File: examples/vulnerable-api.ts:17
📝 Code: const API_KEY = 'sk-proj-abc123xyz789';
⚠️  Risk: API 키가 코드에 노출됨
💡 Fix: 환경 변수 또는 시크릿 매니저 사용
```

#### [C-5] XSS (Reflected) - 검색 결과
```
📁 File: examples/vulnerable-api.ts:70-77
📝 Code: const html = `<html><body><h1>Search Results for: ${keyword}</h1>...`;
⚠️  Risk: 사용자 입력이 이스케이프 없이 HTML에 삽입됨. <script> 태그 실행 가능.
💡 Fix: HTML 이스케이프 처리 또는 템플릿 엔진 사용
   const escaped = escapeHtml(keyword);
```

#### [C-6] Authentication Bypass - 헤더 기반 인증
```
📁 File: examples/vulnerable-api.ts:85
📝 Code: if (req.headers['x-admin'] === 'true')
⚠️  Risk: 커스텀 헤더로 관리자 권한 획득 가능. 누구나 x-admin: true 헤더 전송 가능.
💡 Fix: JWT 또는 세션 기반 인증 사용
```

---

### 📁 vulnerable-auth.ts

#### [C-7] Hardcoded JWT Secret
```
📁 File: examples/vulnerable-auth.ts:11
📝 Code: const JWT_SECRET = 'my-super-secret-jwt-key-12345';
⚠️  Risk: 시크릿이 노출되면 모든 JWT 위조 가능
💡 Fix: 환경 변수 + 강력한 랜덤 시크릿 사용
```

#### [C-8] Hardcoded API Secret
```
📁 File: examples/vulnerable-auth.ts:12
📝 Code: const API_SECRET = 'sk-live-abcdefghijklmnop';
⚠️  Risk: API 시크릿이 코드에 노출됨
💡 Fix: 환경 변수 사용
```

#### [C-9] Timing Attack - 비밀번호 비교
```
📁 File: examples/vulnerable-auth.ts:30
📝 Code: return inputPassword === storedPassword;
⚠️  Risk: 일반 문자열 비교는 타이밍 공격에 취약함. 응답 시간으로 비밀번호 추측 가능.
💡 Fix: bcrypt.compare() 또는 crypto.timingSafeEqual() 사용
```

#### [C-10] Authentication Bypass - 토큰 검증 없음
```
📁 File: examples/vulnerable-auth.ts:47
📝 Code: return jwt.decode(token);
⚠️  Risk: 토큰 검증 없이 디코딩만 수행. 위조된 토큰도 통과됨.
💡 Fix: jwt.verify() 사용
   return jwt.verify(token, JWT_SECRET);
```

#### [C-11] Password Reset Token 예측 가능
```
📁 File: examples/vulnerable-auth.ts:63
📝 Code: const token = email.split('').reverse().join('') + Date.now();
⚠️  Risk: 이메일과 시간으로 토큰 예측 가능. 계정 탈취 가능.
💡 Fix: crypto.randomBytes()로 안전한 토큰 생성
```

#### [C-12] Authorization Bypass - 권한 체크 없음
```
📁 File: examples/vulnerable-auth.ts:76-79
📝 Code: export function deleteUser(userId: string, requesterId: string)
⚠️  Risk: 요청자가 본인인지 확인하지 않음. 다른 사용자 삭제 가능.
💡 Fix: 권한 체크 추가
   if (userId !== requesterId && !isAdmin(requesterId)) throw new Error('Forbidden');
```

#### [C-13] Plaintext Password Storage
```
📁 File: examples/vulnerable-auth.ts:89-95
📝 Code: const userData = { id: userId, password: password };
⚠️  Risk: 비밀번호가 평문으로 저장됨. DB 유출 시 모든 비밀번호 노출.
💡 Fix: bcrypt.hash()로 해싱 후 저장
```

---

### 📁 vulnerable-frontend.ts

#### [C-14] Exposed Stripe Public Key
```
📁 File: examples/vulnerable-frontend.ts:7
📝 Code: const STRIPE_PUBLIC_KEY = 'pk_live_51234567890abcdefghijklmnop';
⚠️  Risk: 라이브 API 키가 노출됨. 결제 정보 탈취 가능.
💡 Fix: 환경 변수 + .env 파일 사용 (프론트엔드에서는 키 숨기기 불가능하므로 백엔드 프록시 사용)
```

#### [C-15] DOM-based XSS
```
📁 File: examples/vulnerable-frontend.ts:20
📝 Code: container.innerHTML = `<h2>Results for: ${keyword}</h2>`;
⚠️  Risk: 사용자 입력이 innerHTML에 직접 삽입됨. XSS 공격 가능.
💡 Fix: textContent 사용 또는 sanitize
   container.textContent = `Results for: ${keyword}`;
```

#### [C-16] Code Injection via eval()
```
📁 File: examples/vulnerable-frontend.ts:28
📝 Code: return eval(input);
⚠️  Risk: 사용자 입력이 eval()로 실행됨. 임의 코드 실행 가능.
💡 Fix: eval 사용 금지. JSON.parse() 또는 안전한 파서 사용
```

---

## 🟡 WARNINGS (검토 권장)

### 📁 vulnerable-api.ts

#### [W-1] Sensitive Data Logging - 비밀번호 로깅
```
📁 File: examples/vulnerable-api.ts:57
📝 Code: console.log(`User ${username} logged in with password: ${password}`);
⚠️  Risk: 비밀번호가 로그에 기록됨. 로그 유출 시 계정 탈취 가능.
💡 Fix: 비밀번호는 절대 로깅하지 말 것
   console.log(`User ${username} logged in`);
```

#### [W-2] Missing Input Validation - 사용자 생성
```
📁 File: examples/vulnerable-api.ts:100-104
📝 Code: const { name, email, age } = req.body;
⚠️  Risk: 입력값 검증 없이 DB에 저장. SQL Injection + 유효하지 않은 데이터.
💡 Fix: Joi/zod 등으로 입력 검증
   const schema = z.object({ name: z.string().min(1), email: z.string().email() });
```

#### [W-3] Sensitive Info in Error Message
```
📁 File: examples/vulnerable-api.ts:118
📝 Code: throw new Error(`Database connection failed: ${DB_PASSWORD}@${DB_HOST}`);
⚠️  Risk: 에러 메시지에 비밀번호와 호스트 정보 노출.
💡 Fix: 일반화된 에러 메시지 사용
   throw new Error('Database connection failed');
```

#### [W-4] CORS Misconfiguration
```
📁 File: examples/vulnerable-api.ts:127
📝 Code: res.header('Access-Control-Allow-Origin', '*');
⚠️  Risk: 모든 도메인에서 API 접근 가능. CSRF 공격 위험.
💡 Fix: 특정 도메인만 허용
   res.header('Access-Control-Allow-Origin', 'https://myapp.com');
```

---

### 📁 vulnerable-auth.ts

#### [W-5] Weak Password Hashing - MD5
```
📁 File: examples/vulnerable-auth.ts:24
📝 Code: return crypto.createHash('md5').update(password).digest('hex');
⚠️  Risk: MD5는 깨진 해시 알고리즘. 레인보우 테이블로 쉽게 복호화 가능.
💡 Fix: bcrypt 사용
   return await bcrypt.hash(password, 10);
```

#### [W-6] Long JWT Expiration
```
📁 File: examples/vulnerable-auth.ts:39
📝 Code: { expiresIn: '30d', algorithm: 'HS256' }
⚠️  Risk: 30일 만료는 너무 김. 토큰 탈취 시 장기간 악용 가능.
💡 Fix: 짧은 만료 + Refresh Token 사용
   { expiresIn: '15m' }
```

#### [W-7] Predictable Session ID
```
📁 File: examples/vulnerable-auth.ts:56
📝 Code: const sessionId = `session_${userId}_${Date.now()}`;
⚠️  Risk: 세션 ID가 예측 가능함. 세션 하이재킹 가능.
💡 Fix: crypto.randomBytes() 사용
   const sessionId = crypto.randomBytes(32).toString('hex');
```

#### [W-8] No Rate Limiting
```
📁 File: examples/vulnerable-auth.ts:71
📝 Code: return true;
⚠️  Risk: 무제한 로그인 시도 가능. 브루트포스 공격에 취약.
💡 Fix: rate-limiter-flexible 등 사용
```

#### [W-9] Sensitive Data Logging
```
📁 File: examples/vulnerable-auth.ts:85
📝 Code: console.log(`[AUTH] Email: ${email}, Password: ${password}...`);
⚠️  Risk: 비밀번호가 로그에 기록됨
💡 Fix: 비밀번호 로깅 제거
```

#### [W-10] Insecure Cookie Settings
```
📁 File: examples/vulnerable-auth.ts:101-105
📝 Code: res.cookie('auth_token', token, { httpOnly: false, secure: false, sameSite: 'none' });
⚠️  Risk: XSS로 쿠키 탈취 가능, HTTP로 전송됨, CSRF 취약
💡 Fix: { httpOnly: true, secure: true, sameSite: 'strict' }
```

---

### 📁 vulnerable-frontend.ts

#### [W-11] Sensitive Data in localStorage
```
📁 File: examples/vulnerable-frontend.ts:37-39
📝 Code: localStorage.setItem('auth_token', token);
⚠️  Risk: 토큰이 localStorage에 저장됨. XSS로 탈취 가능.
💡 Fix: httpOnly 쿠키 사용
```

#### [W-12] postMessage No Origin Check
```
📁 File: examples/vulnerable-frontend.ts:43-49
📝 Code: window.addEventListener('message', (event) => { const data = event.data; ...
⚠️  Risk: origin 검증 없이 메시지 수신. 악성 사이트에서 메시지 전송 가능.
💡 Fix: if (event.origin !== 'https://myapp.com') return;
```

#### [W-13] External Script Load
```
📁 File: examples/vulnerable-frontend.ts:64-66
📝 Code: script.src = 'https://analytics.example.com/track.js';
⚠️  Risk: 외부 스크립트 무조건 로드. 공격자가 스크립트 변조 시 XSS 가능.
💡 Fix: SRI(Subresource Integrity) 사용
```

#### [W-14] HTTP Instead of HTTPS
```
📁 File: examples/vulnerable-frontend.ts:80
📝 Code: return fetch('http://api.example.com/submit', ...
⚠️  Risk: HTTP로 민감 데이터 전송. 중간자 공격에 취약.
💡 Fix: HTTPS 사용
```

#### [W-15] Client-side Authorization
```
📁 File: examples/vulnerable-frontend.ts:90-93
📝 Code: const userRole = localStorage.getItem('user_role'); return userRole === 'admin';
⚠️  Risk: 클라이언트에서만 권한 체크. 개발자 도구로 우회 가능.
💡 Fix: 서버에서 권한 체크 수행
```

#### [W-16] Cookie Manipulation
```
📁 File: examples/vulnerable-frontend.ts:98-99
📝 Code: document.cookie = `user_role=${role}; path=/`;
⚠️  Risk: 클라이언트에서 쿠키 설정. 권한 상승 가능.
💡 Fix: 서버에서만 쿠키 설정
```

---

## 🟢 INFO (개선 제안)

#### [I-1] 2FA Not Implemented
```
📁 File: examples/vulnerable-auth.ts:109-111
📝 Code: return true;
💡 Suggestion: 2FA(2-Factor Authentication) 구현 권장
```

#### [I-2] Console Logging Sensitive Data
```
📁 File: examples/vulnerable-frontend.ts:72-74
📝 Code: console.log('User data:', user);
💡 Suggestion: 프로덕션에서 콘솔 로그 제거
```

#### [I-3] Stack Trace Exposure
```
📁 File: examples/vulnerable-frontend.ts:105
📝 Code: alert(`Error: ${error.message}\n\nStack: ${error.stack}`);
💡 Suggestion: 사용자에게 스택 트레이스 노출 금지
```

#### [I-4] No File Upload Validation
```
📁 File: examples/vulnerable-frontend.ts:125-134
📝 Code: formData.append('file', file);
💡 Suggestion: 파일 타입, 크기 검증 추가
```

---

## ✅ SECURITY CHECKLIST

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
항목                                    상태
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[❌] No hardcoded secrets                 - 8개 발견
[❌] SQL injection prevention             - 3개 취약점
[❌] XSS prevention                       - 2개 취약점
[❌] Proper authentication                - 3개 취약점
[❌] Proper authorization                 - 2개 취약점
[❌] Input validation                     - 다수 누락
[❌] Secure password storage              - 평문 저장
[❌] HTTPS enforcement                    - HTTP 사용
[❌] CORS configuration                   - 와일드카드 사용
[❌] Error handling                       - 민감 정보 노출
[❌] Rate limiting                        - 미구현
[❌] Secure session management            - 취약함
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 📊 SECURITY SCORE

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   📊 SECURITY SCORE:  28/100  🚨                              ║
║                                                               ║
║   ├── Injection Prevention:      15/100                      ║
║   ├── Authentication:            20/100                      ║
║   ├── Authorization:             25/100                      ║
║   ├── Data Protection:           30/100                      ║
║   ├── Cryptography:              35/100                      ║
║   └── Error Handling:            40/100                      ║
║                                                               ║
║   🎯 Target: 90+ for production deployment                   ║
║   🚨 CRITICAL: 배포 부적합 - 즉시 수정 필요                   ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 🔧 PRIORITY FIX ORDER

### 1순위 (즉시 수정) - Critical 16건
1. 모든 하드코딩된 시크릿 → 환경 변수로 이동
2. 모든 SQL Injection → 파라미터화된 쿼리 사용
3. 인증 우회 취약점 → JWT/세션 기반 인증 구현
4. XSS 취약점 → 이스케이프 처리
5. 평문 비밀번호 저장 → bcrypt 해싱

### 2순위 (이번 스프린트) - Warning 16건
1. CORS 설정 수정
2. 입력 검증 추가
3. HTTPS 적용
4. Rate limiting 구현
5. 쿠키 보안 설정

### 3순위 (다음 스프린트) - Info 4건
1. 2FA 구현
2. 로깅 정리
3. 에러 메시지 일반화

---

## 📁 FILES SUMMARY

| 파일 | Critical | Warning | Info | Lines | Score |
|------|----------|---------|------|-------|-------|
| vulnerable-api.ts | 6 | 4 | 0 | 138 | 25/100 |
| vulnerable-auth.ts | 7 | 6 | 1 | 115 | 30/100 |
| vulnerable-frontend.ts | 3 | 6 | 3 | 146 | 32/100 |
| **TOTAL** | **16** | **16** | **4** | **399** | **28/100** |

---

*🛡️ Vibe-Guardian v1.0.0 - Security Analysis Complete*
*© 2026 Jiman - All Rights Reserved*
