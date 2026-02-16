---
name: vibe-guardian
description: AI가 생성한 코드의 보안 취약점과 품질 문제를 검사하는 바이브 코딩 전용 보안 스캐너
user-invocable: true
metadata: {"openclaw": {"emoji": "🛡️", "requires": {"bins": [], "env": [], "config": []}, "primaryEnv": null, "install": []}, "version": "1.0.0", "author": "Jiman", "price": {"basic": 29, "pro": 59, "enterprise": 149}}
---

# 🛡️ Vibe-Guardian

> **"AI가 짠 코드, 진짜 괜찮을까요? Vibe-Guardian이 1분 만에 검사해 드립니다."**

바이브 코딩(Vibe Coding)으로 생성된 코드의 **보안 취약점**과 **품질 문제**를 자동으로 검사하는 스킬입니다. 배포 전에 반드시 한 번 검사하세요.

---

## 🎯 해결하는 문제

바이브 코딩의 가장 치명적인 문제들:

| 문제 | 심각도 | Vibe-Guardian |
|------|--------|---------------|
| SQL 인젝션 | 🔴 Critical | ✅ 자동 탐지 |
| XSS 취약점 | 🔴 Critical | ✅ 자동 탐지 |
| 인증/인가 우회 | 🔴 Critical | ✅ 자동 탐지 |
| 민감정보 노출 | 🔴 Critical | ✅ 자동 탐지 |
| 엣지 케이스 누락 | 🟡 Warning | ✅ 자동 생성 |
| 에러 핸들링 부재 | 🟡 Warning | ✅ 자동 탐지 |

---

## 📋 사용법

### 기본 검사

```
/vibe-guardian
```

현재 열려 있는 파일 또는 지정된 코드를 검사합니다.

### 프로젝트 전체 검사

```
/vibe-guardian --full
```

프로젝트 전체 코드를 스캔합니다.

### 특정 파일 검사

```
/vibe-guardian src/api/auth.ts
```

특정 파일만 검사합니다.

### 검사 결과 포맷

```
/vibe-guardian --format json
/vibe-guardian --format markdown
/vibe-guardian --format html
```

---

## 🔍 검사 항목

### 1. 보안 스캔 (Security Scan)

#### 1.1 인젝션 공격 탐지
- **SQL Injection**: 사용자 입력이 쿼리에 직접 삽입되는 경우
- **NoSQL Injection**: MongoDB 등 NoSQL 쿼리 인젝션
- **Command Injection**: 시스템 명령어 인젝션
- **LDAP Injection**: LDAP 쿼리 인젝션
- **XPath Injection**: XPath 쿼리 인젝션

#### 1.2 크로스사이트 스크립팅 (XSS)
- **Reflected XSS**: URL 파라미터에서 출력으로 직접 전달
- **Stored XSS**: DB 저장 후 출력 시 이스케이프 누락
- **DOM-based XSS**: 클라이언트 사이드 DOM 조작

#### 1.3 인증/인아 취약점
- **하드코딩된 비밀번호**: 코드에 평문 비밀번호 존재
- **약한 세션 관리**: 세션 ID 예측 가능, 타임아웃 없음
- **인증 우회**: 권한 체크 누락
- **비밀번호 평문 저장**: 해싱 없이 저장

#### 1.4 민감정보 노출
- **API Key 하드코딩**: `apiKey = "sk-xxx"`
- **데이터베이스 비밀번호**: 연결 문자열에 평문 비밀번호
- **AWS/Azure 키**: 클라우드 자격증명 노출
- **JWT Secret**: 시크릿 키 하드코딩
- **개인정보 로깅**: PII가 로그에 출력

#### 1.5 보안 설정
- **CORS 미설정**: `Access-Control-Allow-Origin: *`
- **HTTPS 미사용**: 민감 데이터 HTTP 전송
- **보안 헤더 누락**: CSP, X-Frame-Options 등

---

### 2. 코드 품질 체크 (Quality Check)

#### 2.1 엣지 케이스 검사
- Null/Undefined 처리 누락
- 빈 배열/객체 처리
- 0, 빈 문자열 경계값
- 타임아웃/에러 상황

#### 2.2 에러 핸들링
- try-catch 누락
- Promise rejection 미처리
- 예외 무시 (빈 catch)
- 에러 메시지 노출

#### 2.3 입력 검증
- 사용자 입력 검증 누락
- 타입 체크 없음
- 길이/형식 제한 없음
- 화이트리스트 미사용

#### 2.4 성능 이슈
- N+1 쿼리
- 무한 루프 가능성
- 메모리 누수
- 동기 I/O 블로킹

---

### 3. 검증 리포트 생성

#### 리포트 형식

```
╔═══════════════════════════════════════════════════════════════╗
║                    🛡️ Vibe-Guardian Report                     ║
║                    Generated: 2026-02-14 10:30                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Files Scanned: 12                                              ║
║ Lines Analyzed: 1,847                                          ║
║ Duration: 2.3s                                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ SUMMARY                                                        ║
╠═══════════════════════════════════════════════════════════════╣
║ 🔴 Critical: 3   │ 🟡 Warning: 7   │ 🟢 Info: 12   │ ✅ Pass   ║
╚═══════════════════════════════════════════════════════════════╝

🔴 CRITICAL ISSUES (즉시 수정 필요)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[1] SQL Injection Vulnerability
    📁 File: src/api/users.ts:45
    📝 Code: const query = `SELECT * FROM users WHERE id = ${userId}`;
    ⚠️  Risk: 사용자 입력이 쿼리에 직접 삽입됨
    💡 Fix: 파라미터화된 쿼리 사용
       const query = 'SELECT * FROM users WHERE id = ?';
       db.query(query, [userId]);

[2] Hardcoded API Key
    📁 File: src/config/api.ts:12
    📝 Code: const API_KEY = "sk-proj-xxxxx";
    ⚠️  Risk: API 키가 코드에 노출됨
    💡 Fix: 환경 변수 사용
       const API_KEY = process.env.API_KEY;

[3] Authentication Bypass
    📁 File: src/middleware/auth.ts:28
    📝 Code: if (req.headers['x-admin']) { next(); }
    ⚠️  Risk: 커스텀 헤더로 인증 우회 가능
    💡 Fix: JWT 또는 세션 기반 인증 사용

🟡 WARNINGS (검토 권장)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[1] Missing Null Check
    📁 File: src/services/user.ts:67
    📝 user.name.toString() - user가 null일 수 있음
    💡 user?.name?.toString() ?? 'Unknown'

[2] Unhandled Promise Rejection
    📁 File: src/api/data.ts:34
    📝 fetchData().then(...) - catch 누락
    💡 fetchData().then(...).catch(console.error)

... (7 more warnings)

🟢 INFO (개선 제안)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[1] Consider using optional chaining
[2] Add input validation for email field
[3] Use constant-time comparison for password
... (9 more suggestions)

✅ SECURITY CHECKLIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[✅] No hardcoded secrets in committed files
[❌] Input validation present on all user inputs
[✅] HTTPS enforced for sensitive data
[❌] Proper authentication on all protected routes
[✅] Error messages don't leak sensitive info
[❌] Rate limiting implemented on API endpoints

📊 SECURITY SCORE: 72/100
🎯 Target: 90+ for production deployment
```

---

## 🛠️ 도구

이 스킬은 다음 Claude Code 도구를 활용합니다:

| 도구 | 용도 |
|------|------|
| `Read` | 코드 파일 읽기 |
| `Grep` | 패턴 검색 (취약점 탐지) |
| `Glob` | 파일 패턴 매칭 |
| `Bash` | 외부 도구 실행 (선택) |

---

## 📝 예시

### 예시 1: 기본 사용

```
사용자: /vibe-guardian src/api/auth.ts

Vibe-Guardian: 🔍 src/api/auth.ts 검사 중...

🔴 Critical: 1
   - [Line 23] SQL Injection: 사용자 입력이 쿼리에 직접 삽입

🟡 Warning: 2
   - [Line 45] Missing null check on user object
   - [Line 67] Unhandled promise rejection

🟢 Info: 3
   - Consider adding rate limiting
   - Use bcrypt for password hashing
   - Add CSRF protection

Security Score: 68/100
⚠️  배포 전 수정을 권장합니다.
```

### 예시 2: 프로젝트 전체 검사

```
사용자: /vibe-guardian --full

Vibe-Guardian: 🔍 프로젝트 전체 스캔 중...

Files Scanned: 47
Lines Analyzed: 8,234

🔴 Critical: 5
🟡 Warning: 23
🟢 Info: 41

Top Issues:
1. Hardcoded API keys in 3 files
2. Missing input validation in 12 endpoints
3. SQL injection risk in 2 queries

📊 Security Score: 61/100
🚨 Production 배포 부적합
```

### 예시 3: 자동 수정 제안 (Pro)

```
사용자: /vibe-guardian src/api/users.ts --fix

Vibe-Guardian: 🔍 검사 및 수정 제안 생성 중...

[Critical #1] SQL Injection
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before:
┌─────────────────────────────────────────┐
│ const query = `SELECT * FROM users      │
│   WHERE id = ${userId}`;                │
└─────────────────────────────────────────┘

After:
┌─────────────────────────────────────────┐
│ const query = 'SELECT * FROM users      │
│   WHERE id = ?';                        │
│ const result = await db.query(          │
│   query, [userId]                       │
│ );                                      │
└─────────────────────────────────────────┘

이 수정을 적용하시겠습니까? (y/n)
```

---

## ⚠️ 주의사항

### 이 스킬이 할 수 있는 것
- ✅ 일반적인 보안 취약점 패턴 탐지
- ✅ 코드 품질 문제 식별
- ✅ 수정 제안 제공
- ✅ 엣지 케이스 생성

### 이 스킬이 할 수 없는 것
- ❌ 100% 모든 취약점 탐지 보장
- ❌ 비즈니스 로직 취약점 탐지
- ❌ 런타임 보안 문제 감지
- ❌ 암호화된 코드 분석

### 권장사항
1. **배포 전 필수 검사**: 모든 코드는 배포 전 Vibe-Guardian 검사 권장
2. **정기 스캔**: 주간/일간 자동 스캔 설정
3. **CI/CD 통합**: 파이프라인에 보안 게이트 추가
4. **전문가 리뷰**: Critical 이슈는 보안 전문가 검토 권장

---

## 📦 버전별 기능

| 기능 | Basic ($29) | Pro ($59) | Enterprise ($149) |
|------|-------------|-----------|-------------------|
| 보안 스캔 | ✅ | ✅ | ✅ |
| 품질 체크 | ✅ | ✅ | ✅ |
| 기본 리포트 | ✅ | ✅ | ✅ |
| 자동 수정 제안 | ❌ | ✅ | ✅ |
| CI/CD 연동 | ❌ | ✅ | ✅ |
| 커스텀 룰 | ❌ | ❌ | ✅ |
| 무제한 스캔 | 제한 | 제한 | ✅ |
| 우선 지원 | ❌ | ❌ | ✅ |

---

## 🔗 관련 스킬

- **Vibe-Debugger**: AI 코드 디버깅
- **Vibe-Refactor**: 코드 정리 및 리팩토링
- **Vibe-Memory**: 컨텍스트 유지
- **Vibe-Docs**: 아키텍처 문서화

---

## 💬 지원

- **이메일**: support@vibe-guardian.com
- **Discord**: https://discord.gg/vibe-guardian
- **GitHub Issues**: https://github.com/vibe-guardian/issues

---

*Vibe-Guardian v1.0.0 - Created for Vibe Coding Security*
*© 2026 Jiman - All Rights Reserved*
