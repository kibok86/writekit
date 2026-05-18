# WriteKit — 배포 가이드

## 아키텍처

```
사용자 브라우저
    │
    ▼
Next.js 서버 (Vercel)   ← Groq API 키가 여기에 숨겨짐
    │
    ▼
Groq API (Llama 3.1)    ← 무료 14,400 req/일
```

사용자는 API 키를 볼 수 없고, 비용은 개발자 Groq 무료 계정에서 처리됩니다.

---

## 배포 단계

### 1. Groq API 키 발급 (무료, 카드 불필요)
1. https://console.groq.com 접속
2. 회원가입 → API Keys → Create API Key
3. `gsk_...` 형태의 키 복사

### 2. GitHub에 코드 올리기
```bash
git init
git add .
git commit -m "init writekit"
gh repo create writekit --public --push
```

### 3. Vercel 배포
1. https://vercel.com 접속 → Import Git Repository
2. writekit 저장소 선택
3. Settings → Environment Variables 에 추가:
   - Key: `GROQ_API_KEY`
   - Value: `gsk_...` (본인 키)
4. Deploy 클릭 → 완료

### 4. Google AdSense 신청
배포 완료 후:
1. https://adsense.google.com 신청
2. 사이트 URL 등록
3. 승인 후 `<AdUnit>` 컴포넌트를 실제 AdSense 코드로 교체

---

## 광고 슬롯 위치 (app/page.js)

| 위치 | 크기 | 예상 노출 |
|------|------|----------|
| 상단 배너 | 728×90 | 모든 방문자 |
| 좌측 사이드바 | 160×600 | 모든 방문자 |
| 우측 사이드바 | 300×600 | 데스크탑 방문자 |
| 결과 하단 | 300×100 | 변환 완료 후 |

---

## 무료 한도 (Groq)

| 모델 | 요청/일 | 토큰/분 |
|------|---------|---------|
| llama-3.1-8b-instant | 14,400 | 6,000 |
| llama-3.1-70b-versatile | 1,000 | 6,000 |

트래픽이 늘면 Groq 유료 플랜 ($0.05/M tokens) 전환.
