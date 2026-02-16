# 🛡️ Vibe-Guardian Gumroad 런칭 진행 체크시트

**목표 날짜:** 2026-02-15
**마지막 업데이트:** 2026-02-14
**상태:** 🟡 진행중

---

## 📊 전체 진행률

```
완료: ████████████████ 100% (런칭 준비 완료!)

[████████] 제품 개발      100% ✅
[████████] 콘텐츠 제작    100% ✅
[████████] 이미지/미디어  100% ✅
[████████] 배포 패키징    100% ✅
[░░░░░░░░] Gumroad 설정     0% ← 사용자 실행
[░░░░░░░░] 마케팅           0% ← 사용자 실행
```

---

## ✅ Phase 0: 제품 개발 (완료)

| # | 항목 | 파일 | 상태 |
|---|------|------|:----:|
| 1 | SKILL.md (메인 제품) | `SKILL.md` | ✅ |
| 2 | 테스트 코드 (3개) | `examples/*.ts` | ✅ |
| 3 | 검증 리포트 | `examples/security-report.md` | ✅ |
| 4 | 보안 취약점 탐지 테스트 | Ralph 모드 검증 완료 | ✅ |

---

## ✅ Phase 1: 콘텐츠 제작 (완료)

| # | 항목 | 파일 | 상태 |
|---|------|------|:----:|
| 1 | 상품 페이지 카피 (영문) | `gumroad-product-page.md` | ✅ |
| 2 | 배포용 README (영문) | `dist/README.md` | ✅ |
| 3 | 설치 가이드 (영문) | `dist/INSTALL.md` | ✅ |
| 4 | 데모 영상 시나리오 | `demo-script.md` | ✅ |
| 5 | 판매 전략 연구 | `sales-strategy-research.md` | ✅ |

---

## ✅ Phase 2: 이미지/미디어 (완료)

| # | 항목 | 파일 | 크기 | 상태 |
|---|------|------|------|:----:|
| 1 | 이미지 1 | vibe-guard-no-watermark-1.png | 8.1MB | ✅ |
| 2 | 이미지 2 | vibe-guard-no-watermark-2.png | 7.5MB | ✅ |
| 3 | 이미지 3 | vibe-guard-no-watermark-3.png | 7.6MB | ✅ |
| 4 | 이미지 4 | vibe-guard-no-watermark-4.png | 7.2MB | ✅ |
| 5 | 이미지 5 | vibe-guard-no-watermark-5.png | 6.5MB | ✅ |

**위치:** `dist/images/`

---

## ✅ Phase 3: 배포 패키징 (완료)

| # | 항목 | 상태 | 비고 |
|---|------|:----:|------|
| 1 | BONUS 폴더 생성 | ✅ | security-checklist.md, ci-cd-guide.md |
| 2 | templates 폴더 생성 | ✅ | report-template.md |
| 3 | examples 폴더 복사 | ✅ | vulnerable-*.ts (3개) |
| 4 | SKILL.md 복사 | ✅ | |
| 5 | 패키지 파일 생성 | ✅ | vibe-guardian-v1.0.0.tar.gz (15KB) |

### 배포용 패키지 구조
```
vibe-guardian-v1.0.0.tar.gz
├── README.md                    ✅ 완료
├── INSTALL.md                   ✅ 완료
├── SKILL.md                     ✅ 완료
├── examples/
│   ├── vulnerable-api.ts        ✅ 완료
│   ├── vulnerable-auth.ts       ✅ 완료
│   └── vulnerable-frontend.ts   ✅ 완료
├── templates/
│   └── report-template.md       ✅ 완료
└── BONUS/
    ├── security-checklist.md    ✅ 완료
    └── ci-cd-guide.md           ✅ 완료
```

---

## 🔴 Phase 4: Gumroad 설정 (필수)

| # | 항목 | 상태 | 비고 |
|---|------|:----:|------|
| 1 | Gumroad 계정 가입 | ⬜ | https://gumroad.com |
| 2 | 이메일 인증 | ⬜ | |
| 3 | 결제 수단 연결 | ⬜ | PayPal 또는 은행 계좌 |
| 4 | 프로필 완성 | ⬜ | 사진, 소개 |
| 5 | 상품 생성 | ⬜ | |
| 6 | 이미지 업로드 | ⬜ | 커버 + 스크린샷 |
| 7 | 상품 설명 입력 | ⬜ | gumroad-product-page.md 참고 |
| 8 | 가격 설정 | ⬜ | $29 / $59 / $149 |
| 9 | ZIP 파일 업로드 | ⬜ | |
| 10 | 테스트 구매 | ⬜ | 본인 계정으로 |

### Gumroad 상품 설정값

| 설정 | 값 |
|------|-----|
| 상품명 | `Vibe-Guardian - AI Code Security Scanner` |
| 짧은 설명 | Security scanner for AI-generated code |
| 카테고리 | Software > Developer Tools |
| 태그 | security, ai, code-review, claude-code, vibe-coding |
| 통화 | USD |

### 가격 플랜

| 플랜 | 가격 | 설명 |
|------|------|------|
| Vibe-Guardian | $29 | 모든 기능 포함 (One-time purchase) |

---

## 🟡 Phase 5: 마케팅 (런칭 당일)

| # | 채널 | 포스팅 내용 | 상태 |
|---|------|-------------|:----:|
| 1 | r/ChatGPT | "I built a security scanner for AI code" | ⬜ |
| 2 | r/ClaudeAI | Claude Code 활용 사례 | ⬜ |
| 3 | r/programming | 오픈소스 대안 제시 | ⬜ |
| 4 | IndieHackers | 제품 쇼케이스 | ⬜ |
| 5 | Hacker News | Show HN (선택) | ⬜ |
| 6 | Twitter/X | @karpathy 멘션 (바이브 코딩) | ⬜ |
| 7 | Dev.to | 기술 블로그 포스팅 | ⬜ |

### Reddit 포스팅 템플릿

**제목:**
```
I built a security scanner for AI-generated code (because ChatGPT almost got me hacked)
```

**본문:**
```
TL;DR: I made Vibe-Guardian, a Claude Code skill that scans AI-generated code for security vulnerabilities in 1 minute.

The Problem:
We're all using AI to write code now. But AI averages ALL public code... including all the vulnerable code ever written.

Last week, ChatGPT gave me code with:
- SQL injection (user input directly in queries)
- Hardcoded API keys
- Missing authentication checks

The Solution:
Vibe-Guardian scans your code and catches these issues before deployment.

What it detects:
✅ SQL Injection
✅ XSS
✅ Hardcoded Secrets
✅ Auth Bypass
✅ CORS Issues
+ more

Check it out: [Gumroad Link]

Would love feedback from the community!
```

---

## 📅 실행 타임라인

### Day 1 (오늘) - 준비
| 시간 | 작업 | 상태 |
|------|------|:----:|
| ☐ | BONUS 파일 생성 (security-checklist.md) | ⬜ |
| ☐ | BONUS 파일 생성 (ci-cd-guide.md) | ⬜ |
| ☐ | templates/report-template.md 생성 | ⬜ |
| ☐ | ZIP 패키징 | ⬜ |
| ☐ | 메인 커버 이미지 제작 | ⬜ |

### Day 2 (내일) - 런칭
| 시간 | 작업 | 상태 |
|------|------|:----:|
| ☐ | Gumroad 계정 생성 | ⬜ |
| ☐ | 상품 업로드 | ⬜ |
| ☐ | 테스트 구매 | ⬜ |
| ☐ | Reddit 포스팅 | ⬜ |
| ☐ | Twitter 포스팅 | ⬜ |

---

## 🎯 현재 액션 아이템

### 즉시 실행 (지금)
1. [ ] `BONUS/security-checklist.md` 생성
2. [ ] `BONUS/ci-cd-guide.md` 생성
3. [ ] `templates/report-template.md` 생성
4. [ ] ZIP 패키징

### 사용자 실행 필요
1. [ ] Canva에서 커버 이미지 제작
2. [ ] Gumroad 계정 생성
3. [ ] 상품 업로드

---

## 📁 관련 파일 목록

| 파일 | 경로 | 용도 |
|------|------|------|
| SKILL.md | `skills/vibe-guardian/SKILL.md` | 메인 제품 |
| README | `skills/vibe-guardian/dist/README.md` | 배포용 |
| INSTALL | `skills/vibe-guardian/dist/INSTALL.md` | 배포용 |
| 상품 페이지 | `skills/vibe-guardian/gumroad-product-page.md` | Gumroad용 |
| 판매 전략 | `skills/vibe-guardian/sales-strategy-research.md` | 참고용 |
| 데모 시나리오 | `skills/vibe-guardian/demo-script.md` | 영상 제작용 |
| 이 체크시트 | `skills/vibe-guardian/gumroad-launch-checklist.md` | 진행 관리 |

---

## 💡 팁 & 리소스

### 이미지 제작
- **Canva** (무료): https://canva.com
- 템플릿 검색: "Software Cover", "SaaS Landing"

### GIF 제작 (선택)
- **Peek** (Linux): `sudo apt install peek`
- **LICEcap** (Mac/Windows): https://www.cockos.com/licecap/

### 마케팅 A/B 테스트
| 버전 | 카피 |
|------|------|
| A | "AI Code Security Scanner" |
| B | "Essential Security Tool for Vibe Coding" |

---

## 📈 예상 수익 시나리오

### Conservative (보수적)
| 기간 | 판매 | 수익 |
|------|------|------|
| Week 1 | 3개 | $87 |
| Month 1 | 35개 | $1,015 |

### Optimistic (낙관적)
| 기간 | 판매 | 수익 |
|------|------|------|
| Week 1 | 10개 | $290 |
| Month 1 | 100개 | $2,900 |

---

## ⚠️ 리스크 & 대응

| 리스크 | 대응 전략 |
|--------|----------|
| 복제품 등장 | 첫 3-6개월 선점, 지속 업데이트 |
| 판매 부진 | Reddit/Twitter 마케팅 강화, 가격 조정 |
| 기술 이슈 | 빠른 업데이트, 고객 지원 |

---

*체크시트 생성일: 2026-02-14*
*마지막 업데이트: 2026-02-14*
