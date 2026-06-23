# 파장 PAJANG — 음악의 파동을 데이터로 읽다

**파장(PAJANG)**은 여러 음악 플랫폼의 차트·메타데이터를 한곳에서 모아, 트렌드·무드·장르·아티스트 성장률을 시각화하는 **음악 분석 대시보드**입니다.

차트 앱을 오가며 느끼는 불편함 — “지금 뭐가 뜨는지”, “왜 이 곡이 올라왔는지”, “비슷한 곡은 뭔지” — 을 **한 화면에서 탐색·비교·요약**할 수 있도록 만든 프로젝트입니다.

---

## 목적과 제공하는 편의성

| 불편함 | 파장이 하는 일 |
|--------|----------------|
| 플랫폼마다 차트가 달라 비교가 어렵다 | 지역별 Top 100, 플랫폼 비교 뷰로 한눈에 파악 |
| 숫자만 있고 “왜 인기인지” 설명이 없다 | 트랙/아티스트 **인사이트 카드**로 무드·특성·순위 맥락 요약 |
| 차트만 보고 분석하기 어렵다 | 무드 스펙트럼, 장르 레이더, 히트맵, 시대별 스냅샷 등 **시각화** |
| 급상승 아티스트를 놓친다 | **상승 지수(Velocity)** 기반 급부상 아티스트 추적 |
| 검색 후 상세 정보로 이어지기 어렵다 | 통합 검색 → **트랙/아티스트 상세 페이지**로 바로 이동 |
| 데스크톱·모바일 환경이 다르다 | 다크/라이트/시스템 테마, 반응형 레이아웃 |
| 앱 안에서 곡을 들으려 한다 | **인앱 재생 없음** — Apple Music / Spotify **외부 링크**로 이동 |

> **재생 정책:** 파장은 **스트리밍·미리듣기 앱이 아닙니다.** 차트·메타데이터·분석에만 집중하며, 앱 내 오디오 재생·미니 플레이어·재생 큐 기능은 **제공하지 않습니다.** 트랙 행·상세의 외부 링크로 각 플랫폼에서 감상하세요.

---

## 포지셔닝 · 타겟 · 시장

### 제품 카테고리

파장이 속하는 시장과, **의도적으로 겹치지 않는** 영역을 구분합니다.

| 카테고리 | 대표 제품 | 파장과의 관계 |
|----------|-----------|---------------|
| **B2B 음악 인텔리전스** | [Chartmetric](https://chartmetric.com), [Soundcharts](https://soundcharts.com), Songstats, Viberate | ❌ 직접 경쟁 아님 — 레이블·A&R·매니지먼트용 유료 SaaS ($10~$1,400+/월) |
| **아티스트 전용 분석** | Spotify for Artists, Apple Music for Artists | ❌ 본인 곡 분석 도구 — 파장은 **타인 차트·트렌드 탐색** |
| **음악 스트리밍** | Spotify, Apple Music, Melon, YouTube Music | ❌ 재생·구독 서비스 아님 — **메타데이터·차트 뷰어** |
| **차트 집계·팬 커뮤니티** | Kworb, instiz iChart, 각종 차트 트위터/디시 | ⚪ 부분 겹침 — 파장은 **시각화·인사이트·탐색 UX** 강화 |
| **음악 데이터 시각화 / 팬 대시보드** | *(공백 지대)* | ✅ **파장의 1차 포지션** — 무료·한글·크로스 리전 차트 탐색 |

**한 줄 정의**

> 파장 = **음악 애호가·팬·크리에이터를 위한, 무료 오픈소스 음악 트렌드 탐색 대시보드**  
> (B2B 인텔리전스의 가벼운 소비자-facing 버전 + 차트 사이트의 분석 UX 업그레이드)

---

### 시장 조사 요약 (2025–2026)

#### 1) 글로벌 음악 분석 시장

- 업계 표준 도구(Chartmetric, Soundcharts 등)는 **스트리밍·소셜·플레이리스트·라디오**를 한 대시보드에 모으는 **B2B·프로 유저** 시장이 중심입니다.
- 진입 가격대: 약 **$10~60/월(아티스트)** ~ **수백~수천 달러/월(레이블·API)** — 인디 아티스트도 유료 전환을 검토할 정도로 기능이 깊지만, **일반 리스너·팬에게는 과잉**입니다.
- 공통 pain point: *“플랫폼마다 로그인하고 숫자를 수동으로 비교한다”* — 파장은 이 **파편화** 문제의 **가벼운 소비자 버전**을 겨냥합니다.

#### 2) 한국·K-pop 차트 시장

- 2025년 기준 국내 MAU: **YouTube Music(~800만) > Melon(~700만) > Genie(~300만)** 순으로 재편. 글로벌 플랫폼 비중이 빠르게 커지는 중입니다. ([Koreaboo / IGAWorks](https://www.koreaboo.com/lists/shocking-data-exposes-korean-chart-matters-based-active-users/), [MK](https://www.mk.co.kr/en/business/12079535))
- K-pop 팬덤은 여전히 **멜론·지니 총공(집중 스트리밍)** 문화가 있으나, 젊은 층은 **YouTube·Spotify·TikTok·Billboard** 등 글로벌 지표에 더 민감해지는 추세입니다. ([Korea Herald](https://m.koreaherald.com/article/10465955))
- Melon은 **Global-K Chart**(한·중·일 통합 K-pop 차트)로 아시아권 경쟁력을 강화 중이나, **공개 API는 없고** 해외 팬의 국내 차트 접근은 여전히 어렵습니다.
- **시사점:** “한국 + 글로벌을 한 화면에서 읽고 싶은” 수요는 있으나, 멜론/지니 실차트를 합법적으로 넣을 공식 경로가 없어 **현재 파장은 Apple Music KR RSS + 글로벌 소스**로 근사합니다.

#### 3) 소비자 측 공백 (기회)

| 니즈 | 기존 대안 | 불만 |
|------|-----------|------|
| 지금 뭐가 뜨는지 빠르게 | 각 앱 차트 탭, SNS | 플랫폼 분산, 맥락 부족 |
| 왜 뜨는지 감 잡기 | 유튜브·뉴스·팬 카페 | 주관적, 검색 비용 큼 |
| 신인·급상승 포착 | Chartmetric 등 | 유료·전문가 UI |
| 플레이리스트 큐레이션 | Spotify 추천 | 차트 맥락·비교 약함 |
| K-pop + 해외 동시 보기 | 멜론 + Spotify 따로 | 비교·시각화 없음 |

→ **무료 · 한글 · 탐색 중심 · 시각화 강한 소비자 대시보드**는 상대적으로 비어 있습니다.

---

### 타겟 사용자 (페르소나)

#### 🎯 1차 타겟 — **음악 트렌드 탐색자** (Core)

| 항목 | 내용 |
|------|------|
| **누구** | 20–35세, K-pop·팝·힙합 등 장르 가리지 않고 “요즘 뭐가 핫한지” 궁금한 리스너 |
| **행동** | 멜론/스포티파이 차트를 자주 보지만, 플랫폼을 오가며 비교·메모함 |
| **Pain** | 차트 숫자만으로는 감이 안 옴. 검색→상세→유사곡까지 이어지는 흐름이 없음 |
| **파장 가치** | 오버뷰 한 화면, 무드/장르 차트, 트랙·아티스트 상세, 통합 검색 |
| **사용 빈도** | 주 2–4회 (컴백 시즌·플레이리스트 정리 때 집중) |

#### 🎯 2차 타겟 — **데이터에 관심 있는 팬 · 스밍 참여자**

| 항목 | 내용 |
|------|------|
| **누구** | K-pop 팬, 스밍·차트 운영에 관심은 있으나 Chartmetric급 툴은 부담스러운 층 |
| **행동** | 컴백 주간 차트 추적, 급상승 아티스트 모니터링, 플리 구성 |
| **Pain** | 멜론·지니·유튜브·스포티 각각 확인. “상승세”를 한눈에 못 봄 |
| **파장 가치** | 급상승 아티스트(Velocity), 지역별 Top 100, 신곡 레이더 |
| **한계 인지** | 국내 멜론 실차트 미연동 — **글로벌·Apple KR 근사치**임을 README/뱃지로 명시 |

#### 🎯 3차 타겟 — **인디·신인 크리에이터 · 음악 큐레이터**

| 항목 | 내용 |
|------|------|
| **누구** | 자작곡 아티스트, DJ, 플레이리스트 운영자, 음악 유튜버·블로거 |
| **행동** | 벤치마크 곡 조사, 장르·무드 트렌드 참고, 레퍼런스 수집 |
| **Pain** | Chartmetric/Soundcharts 월 구독 부담, 본인 곡이 아닌 **시장 전체** 트렌드가 필요 |
| **파장 가치** | 심층 분석(장르·무드·시대별), 유사 트랙, 무료·오픈소스 |
| **확장 시** | Spotify Audio Features 실측, 히스토리 DB → 크리에이터 설득력 ↑ |

#### 🔹 부가 타겟 — **개발자 · 음악+데이터 입문자**

| 항목 | 내용 |
|------|------|
| **누구** | Next.js/React 학습, BFF·시각화 포트폴리오를 원하는 개발자 |
| **파장 가치** | 오픈소스, API 라우트 구조, Hybrid 데이터 전략 학습용 |

---

### 의도적으로 노리지 않는 사용자

| 사용자 | 이유 |
|--------|------|
| 레이블 A&R / 매니지먼트 팀 | 플레이리스트 큐레이터 연락처·라디오·소셜 deep dive·리포트 export 부재 |
| 멜론 총공 전용 하드코어 팬 | 국내 실시간 차트·총공 가이드 미제공 |
| 음악 **재생**이 주목적인 사용자 | 스트리밍 앱이 아님 — **인앱 재생·미리듣기 미제공**, 외부 링크만 지원 |
| 투자·상업 의사결정용 분석가 | 오디오 특성·히트맵 등 다수 **추정/목 데이터** 포함 |

---

### 경쟁 포지션 맵

```
                    전문가 / B2B
                         ▲
                         │  Chartmetric
                         │  Soundcharts
                         │
    데이터 깊이 ─────────┼─────────► 탐색·UX·접근성
                         │
                         │      ★ 파장 PAJANG
                         │        (무료·한글·소비자)
                         │
                         ▼
                    캐주얼 / 팬
```

| 축 | 파장 선택 |
|----|-----------|
| 가격 | 무료 (오픈소스) |
| 언어 | 한국어 UI 우선 |
| 데이터 깊이 | 중간 이하 (차트·메타 중심, 소셜/라디오 없음) |
| UX | 대시보드·차트·상세 페이지·다크모드 |
| 지역 | KR / US / JP / UK / Global |
| 신뢰성 | `dataMode` 뱃지로 live/mock 투명 공개 |

---

### 제품 전략 방향 (로드맵과 연결)

시장 조사를 바탕으로 우선순위를 이렇게 둡니다.

1. **단기** — 1·2차 타겟: 탐색 UX 강화 (검색, 상세, 지역 차트, 한글 인사이트)
2. **중기** — 3차 타겟: Spotify Audio Features 실측, 순위 히스토리 적재
3. **장기** — 한국 팬 니즈: 멜론/지니 **합법적** 데이터 파트너십 또는 공식 API 대안 검토
4. **비목표** — Chartmetric급 B2B 기능 (큐레이터 DB, 유료 티어, 팀 협업)·**인앱 오디오 재생**은 범위 외

---

## UI 컨트롤 (사용자 설정)

대시보드에서 직접 조작할 수 있는 항목입니다.

| 위치 | 컨트롤 | 설명 | 저장 |
|------|--------|------|------|
| **로그인** | `/login` | 데모 계정 인증 후 대시보드 진입 | 쿠키 + `pajang-auth` |
| **헤더** | 지역 · 데이터 소스 | KR/US/JP/UK/Global, Apple/Spotify/Last.fm 등 | `pajang-dashboard` |
| **헤더** | 검색 · 새로고침 · dataMode | 통합 검색, 수동 갱신, 실시간/샘플 뱃지 | — |
| **사이드바** | 테마 · 표시 설정 | 다크/라이트/시스템, 컴팩트 목록·자동 새로고침 | `pajang-ui` |
| **심층 분석** | 차트 유형 | 레이더 · 막대 · 라인 · 영역 | `pajang-ui` |
| **인기 100** | 장르 · 순위 변동 필터 | 목록 필터링 | 세션 |
| **아티스트** | 정렬 | 상승 지수 · 인기도 · 월간 리스너 | 세션 |
| **트랙 행** | 외부 링크 | Apple Music / Spotify (새 탭) — **인앱 재생 없음** | — |

### 데모 로그인

| 이메일 | 비밀번호 |
|--------|----------|
| `demo@pajang.kr` | `pajang2026` |

### 데이터 소스 (`source` 쿼리)

| 선택 | 동작 |
|------|------|
| 전체 | Spotify → Apple → Last.fm fallback |
| Apple / Spotify / Last.fm | 해당 소스만 |
| 통합 | 다중 소스 병합 후 재랭킹 |

### 차트 유형 (`chartType`)

| 유형 | 장르 | 무드 | 트렌드 |
|------|------|------|--------|
| 레이더 | Radar | Bar | Area |
| 막대 | Bar | Bar | Line |
| 라인 | Bar | Area | Line |
| 영역 | Bar | Area | Area |

---

## 주요 기능

| 메뉴 | 경로 | 설명 |
|------|------|------|
| **오버뷰** | `/dashboard` | 오늘의 펄스, Top 트랙, 급상승 아티스트, 신곡, 트렌드 스냅샷 |
| **인기 100** | `/dashboard/charts` | 지역별 Top 100, **장르·순위 변동 필터** |
| **심층 분석** | `/dashboard/analytics` | 장르·무드·히트맵·트렌드, **차트 유형 전환** |
| **아티스트** | `/dashboard/artists` | 급상승 아티스트, **정렬 옵션** |
| **음악 탐색** | `/dashboard/discovery` | 추천 트랙·신곡 레이더 |
| **검색** | `/dashboard/search` | 트랙·아티스트 통합 검색 |
| **트랙 상세** | `/dashboard/track/[id]` | 인사이트, 7일 순위, 오디오 특성, 유사 트랙 |
| **아티스트 상세** | `/dashboard/artist/[id]` | 프로필, 인사이트, 인기 트랙, 유사 아티스트 |

### 지원 지역

`글로벌 · 한국 · 미국 · 일본 · 영국` — 헤더의 지역 선택기로 변경 가능합니다. 선택한 지역은 브라우저에 저장됩니다.

---

## 시작하기

### 요구 사항

- Node.js 20+
- npm

### 설치 및 실행

```bash
git clone <repository-url>
cd port2
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속 → **로그인 페이지**로 이동합니다. 데모 계정으로 로그인하면 `/dashboard`에 진입합니다.

```
이메일: demo@pajang.kr
비밀번호: pajang2026
```

### 프로덕션 빌드

```bash
npm run build
npm run start
```

### 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (기본 포트 3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 |
| `npm run lint` | ESLint 검사 |

---

## 사용 방법

> 상세 컨트롤 목록은 [UI 컨트롤](#ui-컨트롤-사용자-설정) 섹션을 참고하세요.

### 0. 로그인

- `/` 또는 `/dashboard` 접속 시 미로그인이면 `/login`으로 리다이렉트
- 로그인 성공 시 httpOnly 쿠키 `pajang-session` 발급
- 사이드바 하단에서 로그아웃

### 1. 지역 · 데이터 소스

- **지역**: 헤더 드롭다운 — 차트·검색·상세 API의 `region` 파라미터
- **데이터 소스**: 헤더(데스크톱) 또는 사이드바 — `source` 파라미터로 차트 fetch 소스 제한
- 변경 시 현재 페이지 데이터 자동 재조회

### 2. 차트 탐색

- **인기 100** 또는 **오버뷰**의 트랙 행 클릭 → 트랙 상세
- **장르 필터** · **순위 변동만** (인기 100)
- **컴팩트 목록**: 사이드바 표시 설정 (행 높이 축소)
- **외부 링크**: Apple Music / Spotify (새 탭) — 앱 내 재생 없음

### 3. 차트 · 분석 시각화

- **심층 분석** 상단 또는 **오버뷰** 장르 카드: 차트 유형 토글 (레이더/막대/라인/영역)
- 차트 종류에 따라 장르·무드·트렌드 표현 방식이 달라짐

### 4. 아티스트 탐색

- 카드 클릭 → 아티스트 상세
- **정렬**: 상승 지수순 · 인기도순 · 월간 리스너순

### 5. 검색

- 헤더 검색창: 2글자 이상, 드롭다운 → 상세 페이지 이동
- `/dashboard/search?q=검색어`

### 6. 테마 · 표시 설정

- **테마**: 사이드바 — 다크 / 라이트 / 시스템
- **표시 설정** (사이드바):
  - 컴팩트 목록 on/off
  - 자동 새로고침: 끔 / 5분 / 15분

### 7. 데이터 모드 확인

API 응답의 `dataMode` / 검색 결과의 `source` 뱃지로 데이터 출처를 확인할 수 있습니다.

| 표시 | 의미 |
|------|------|
| **실시간** (`live`) | 외부 API에서 차트/검색 결과를 가져옴 |
| **샘플** (`mock`) | API 실패 시 또는 검색 결과 없을 때 목 데이터 |
| **혼합** (`hybrid`) | 실시간 + 목 데이터가 병합됨 (주로 검색) |

---

## 기술 스택

### 한눈에 보기

```
┌─────────────────────────────────────────────────────────────┐
│  Presentation    React 19 · Next.js 16 App Router · Tailwind 4 │
│  State           Zustand 5 (persist)                         │
│  Visualization   Recharts 3 · Framer Motion · Lucide Icons    │
│  Utilities       date-fns · clsx · tailwind-merge            │
│  Language/Build  TypeScript 5 · ESLint · Turbopack (dev/build)│
│  Backend (BFF)   Next.js Route Handlers · Middleware         │
│  External Data   Apple RSS/iTunes · Spotify · Last.fm (선택)  │
└─────────────────────────────────────────────────────────────┘
```

| 계층 | 기술 | 버전 | 역할 |
|------|------|------|------|
| **Framework** | [Next.js](https://nextjs.org/) | 16.2.9 | App Router, SSR/CSR, API Routes, Middleware |
| **UI Runtime** | [React](https://react.dev/) | 19.2.4 | 컴포넌트 렌더링 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | 5.x | strict 모드, `@/*` path alias |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | 4.x | 유틸리티 CSS, CSS 변수 테마 |
| **State** | [Zustand](https://zustand.docs.pmnd.rs/) | 5.0.14 | 대시보드·UI·인증 상태 |
| **Charts** | [Recharts](https://recharts.org/) | 3.8.1 | 레이더·라인·바·영역 차트 |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | 12.40.0 | 오버뷰 진입 애니메이션 |
| **Icons** | [Lucide React](https://lucide.dev/) | 1.21.0 | 네비·버튼·상태 아이콘 |
| **Date** | [date-fns](https://date-fns.org/) | 4.4.0 | 날짜·상대 시간 포맷 (한국어 locale) |
| **CSS Utils** | clsx + tailwind-merge | 2.1 / 3.6 | 조건부 className 병합 (`cn()`) |
| **Validation** | [Zod](https://zod.dev/) | 4.4.3 | *의존성만 추가, API 검증은 확장 예정* |
| **Font** | Geist (next/font) | — | 본문·모노스페이스 (Next.js 내장) |
| **Lint** | ESLint + eslint-config-next | 9.x | `npm run lint` |

---

### Next.js 기능 활용

| 기능 | 사용 위치 | 용도 |
|------|-----------|------|
| **App Router** | `src/app/` | 파일 기반 라우팅, 레이아웃 중첩 |
| **Route Handlers** | `src/app/api/**/route.ts` | BFF — 서버에서 외부 API 호출 |
| **Middleware** | `middleware.ts` | 로그인 쿠키 검사, `/dashboard` 보호 |
| **Client Components** | `"use client"` 파일 | Zustand, 차트, 인터랙션 |
| **Server Components** | 기본 (미사용 페이지 다수) | 대부분 클라이언트 fetch 패턴 |
| **next/font** | `app/layout.tsx` | Geist Sans / Geist Mono |
| **next/image** | TrackRow, 상세 페이지 등 | 앨범 아트 최적화 로딩 |
| **fetch cache** | `lib/api/*.ts` | `revalidate: 300~3600` ISR 캐시 |
| **Turbopack** | `next dev` / `next build` | 개발·빌드 번들러 (Next 16 기본) |

---

### 프로덕션 의존성 (`dependencies`) 상세

#### 코어

| 패키지 | 프로젝트에서 쓰는 곳 | 선택 이유 |
|--------|---------------------|-----------|
| `next` | 전체 | 풀스택 React 프레임워크, BFF·라우팅·미들웨어 일체 |
| `react` / `react-dom` | 전체 | UI 렌더링 |

#### 상태 관리 — Zustand

3개 스토어로 관심사 분리. Redux 대비 보일러플레이트가 적고, `persist` 미들웨어로 localStorage 연동이 간단합니다.

| 스토어 | persist 키 | 저장 항목 |
|--------|------------|-----------|
| `useDashboardStore` | `pajang-dashboard` | `region`, `dataSource` |
| `useUIStore` | `pajang-ui` | theme, sidebar, chartType, compactTrackList, autoRefreshMinutes |
| `useAuthStore` | `pajang-auth` | `user` |

#### 스타일링 — Tailwind CSS v4

| 구성 | 파일 | 설명 |
|------|------|------|
| Tailwind v4 | `tailwindcss` | `@import "tailwindcss"` 방식 (`globals.css`) |
| PostCSS | `@tailwindcss/postcss` | `postcss.config.mjs` |
| 디자인 토큰 | `globals.css` | `:root` / `[data-theme="dark"]` CSS 변수 |
| class 병합 | `clsx` + `tailwind-merge` | `src/lib/utils/cn.ts` |

커스텀 유틸: `gradient-mesh`, `text-gradient`, `glow-accent`, `glass`, `wave-bar` 등.

#### 차트 — Recharts

`components/charts/`에서 사용. **HeatmapChart·DecadeTimeline은 Recharts 없이** 순수 CSS/Tailwind로 구현했습니다.

| 컴포넌트 | Recharts 차트 타입 |
|----------|-------------------|
| `GenreRadar.tsx` | RadarChart |
| `AudioFeatureRadar.tsx` | RadarChart |
| `MoodSpectrum.tsx` | BarChart (horizontal) |
| `TrendLine.tsx` | AreaChart |
| `RankHistoryChart.tsx` | LineChart |
| `PlatformCompareChart.tsx` | BarChart |

#### 애니메이션 — Framer Motion

| 파일 | 용도 |
|------|------|
| `DashboardOverview.tsx` | `motion.div` stagger 진입 효과 |

#### 아이콘 — Lucide React

Sidebar 네비, Header, TrackRow, 로그인 폼, StatCard 등 **15개 이상 파일**에서 tree-shakeable 아이콘 import.

#### 날짜 — date-fns v4

| 파일 | 함수 |
|------|------|
| `lib/utils/format.ts` | `format`, `formatDistanceToNow` + `ko` locale |
| `TrendLine.tsx`, `RankHistoryChart.tsx` | 축 라벨 `format` |

#### 검증 — Zod

현재 `src/`에서 **직접 import하지 않음**. `package.json`에 포함되어 있으며, 향후 API 응답 스키마 검증(`z.object(...)`) 확장용으로 예약된 상태입니다.

---

### 개발 의존성 (`devDependencies`)

| 패키지 | 역할 |
|--------|------|
| `typescript` | 타입 체크 (`strict: true`, `noEmit: true`) |
| `@types/node`, `@types/react`, `@types/react-dom` | 타입 정의 |
| `eslint`, `eslint-config-next` | Next 권장 린트 규칙 |
| `tailwindcss`, `@tailwindcss/postcss` | CSS 빌드 파이프라인 |

### TypeScript 설정 (`tsconfig.json`)

- **strict** 모드 활성화
- **path alias**: `@/*` → `./src/*`
- **moduleResolution**: `bundler` (Next.js 권장)
- **jsx**: `react-jsx` (React 19)

---

### 외부 API · 데이터 소스 (npm 아님)

| 소스 | 프로토콜 | 인증 | 사용 파일 |
|------|----------|------|-----------|
| Apple Music RSS | HTTPS JSON | 없음 | `lib/api/itunes.ts` |
| iTunes Search API | HTTPS JSON | 없음 | `lib/api/itunes.ts` |
| Spotify Web API | HTTPS REST | Client Credentials (`.env`) | `lib/api/spotify.ts` |
| Last.fm API | HTTPS REST | API Key (`.env`) | `lib/api/lastfm.ts` |

---

### 스크립트 · 빌드 파이프라인

```bash
npm run dev      # next dev — Turbopack 개발 서버 (기본 :3000)
npm run build    # next build — 프로덕션 빌드 + 타입체크
npm run start    # next start — 빌드 결과 서빙
npm run lint     # eslint — 정적 분석
```

**런타임 요구:** Node.js 20+

---

### 기술 선택 이유 (요약)

| 결정 | 이유 |
|------|------|
| Next.js App Router | BFF + 프론트 한 repo, Route Handler로 API 키 보호 |
| Zustand | Redux 대비 경량, persist 내장, 훅 API 직관적 |
| Tailwind v4 | CSS 변수 기반 다크/라이트 테마, 빠른 UI 반복 |
| Recharts | React 친화적, 커스텀 스타일·반응형 차트 |
| Feature 폴더 | 페이지별 로직 격리, 컴포넌트 재사용 극대화 |
| httpOnly 쿠키 + middleware | 클라이언트 목 인증, 대시보드 라우트 서버 가드 |

---

## 아키텍처

```
src/
├── app/
│   ├── api/                    # BFF — 서버에서만 외부 API 호출
│   │   ├── dashboard/          # 오버뷰 집계
│   │   ├── charts/             # Top 100
│   │   ├── analytics/          # 심층 분석
│   │   ├── artists/            # 아티스트 목록
│   │   ├── artists/[id]/       # 아티스트 상세
│   │   ├── tracks/[id]/        # 트랙 상세
│   │   ├── discovery/          # 음악 탐색
│   │   ├── search/             # 통합 검색
│   │   └── auth/               # 로그인·로그아웃·세션
│   ├── login/                  # 로그인 페이지
│   └── dashboard/              # 대시보드 페이지 (인증 필요)
├── components/
│   ├── auth/                   # 인증 관련 (세션 동기화)
│   ├── charts/                 # Recharts 차트
│   ├── layout/                 # Sidebar, Header, DashboardShell
│   ├── providers/              # ThemeProvider
│   └── ui/                     # 공통 UI
├── features/                   # 페이지별 기능 모듈
├── lib/
│   ├── api/                    # Spotify, Apple/iTunes, Last.fm 클라이언트
│   ├── aggregator.ts           # 차트 fetch 전략 (live → mock 폴백)
│   ├── enrichment.ts           # 차트 기반 아티스트·신곡 파생
│   ├── detail.ts               # 상세 인사이트·유사곡·순위 히스토리
│   ├── search.ts               # 검색 병합 로직
│   └── mock-data.ts            # 목·추정 데이터
├── stores/
│   ├── useDashboardStore.ts    # 대시보드 데이터·필터
│   ├── useUIStore.ts           # 사이드바·테마·표시 설정
│   └── useAuthStore.ts         # 로그인 사용자 상태
├── middleware.ts               # 대시보드 라우트 인증 가드
└── types/music.ts              # 도메인 타입
```

> 폴더별 역할·데이터 흐름·페이지 패턴 등 **상세 설명**은 [프론트엔드 아키텍처 상세](#프론트엔드-아키텍처-상세)를 참고하세요.

### 설계 원칙

1. **BFF 패턴** — 클라이언트는 `/api/*`만 호출. API 키는 서버 환경 변수에만 존재.
2. **Hybrid 데이터 전략** — Live API 우선, 실패 시 Mock 자동 폴백.
3. **Feature 기반 구조** — 페이지 로직은 `features/`, UI는 `components/`.
4. **스토어 분리** — Dashboard / UI / Auth 관심사 분리.
5. **Thin Route, Thick Feature** — `app/dashboard/*/page.tsx`는 얇게, 실제 UI·로직은 `features/`에 둠.

---

## 데이터 정책

이 섹션이 가장 중요합니다. **어떤 수치가 실데이터이고, 어떤 것이 추정·목 데이터인지** 반드시 구분해서 사용하세요.

### 재생·오디오 정책

| 항목 | 정책 |
|------|------|
| **인앱 재생** | ❌ 미제공 — 미니 플레이어·미리듣기·재생 큐 없음 |
| **감상 경로** | 트랙 행·상세의 **외부 링크** (`externalUrl`) → Apple Music / Spotify 등 |
| **`previewUrl` 필드** | iTunes·Spotify API 응답 매핑용 타입 필드로만 유지. **UI에서 재생에 사용하지 않음** |
| **향후 방향** | 인앱 스트리밍·SDK 연동은 **제품 범위 외**. 필요 시 외부 앱 딥링크 강화만 검토 |

### 데이터 분류 요약

```
┌─────────────────────────────────────────────────────────────┐
│  🟢 실 API 연동 (외부 서비스에서 직접 수집)                    │
│     트랙 제목·아티스트·앨범·커버·발매일·외부 URL·차트 순위 등    │
├─────────────────────────────────────────────────────────────┤
│  🟡 실데이터 기반 파생 (차트 트랙으로부터 계산·추론)            │
│     장르 통계, 무드 분포, 급상승 아티스트 목록, 신곡 목록 등    │
├─────────────────────────────────────────────────────────────┤
│  🔴 목·추정·시뮬레이션 (데모·시각화용, 실측 아님)              │
│     오디오 특성, 순위 히스토리, 플랫폼 비교, 히트맵, 트렌드 등  │
└─────────────────────────────────────────────────────────────┘
```

---

### 🟢 실 API 연동 — 어디서 무엇을 가져오는가

#### Apple Music RSS + iTunes Search API (기본, **API 키 불필요**)

| 용도 | 파일 | 엔드포인트 |
|------|------|-----------|
| 지역별 Top 100 차트 | `src/lib/api/itunes.ts` → `fetchAppleMusicChart` | Apple Marketing Tools RSS |
| 트랙·아티스트 검색 | `searchiTunesTracks`, `searchiTunesArtists` | `itunes.apple.com/search` |
| 아티스트/신곡 커버 보강 | `src/lib/enrichment.ts` | iTunes Search |
| 트랙 상세 resolve (차트에 없을 때) | `src/app/api/tracks/[id]/route.ts` | iTunes Search |
| 아티스트 상세 프로필·링크 | `src/app/api/artists/[id]/route.ts` | iTunes Search |

RSS URL 정의: `src/lib/constants.ts` → `ITUNES_CHART_URLS`

#### Spotify Web API (**선택**, `SPOTIFY_CLIENT_ID` + `SPOTIFY_CLIENT_SECRET` 필요)

| 용도 | 파일 | 비고 |
|------|------|------|
| 글로벌 Top 50 플레이리스트 차트 | `src/lib/api/spotify.ts` → `fetchSpotifyTopTracks` | aggregator에서 **최우선** 시도 |
| Audio Features | `fetchSpotifyAudioFeatures` | **구현만 되어 있고 현재 미사용** |

#### Last.fm API (**선택**, `LASTFM_API_KEY` 필요)

| 용도 | 파일 | 비고 |
|------|------|------|
| 글로벌 인기 트랙 | `src/lib/api/lastfm.ts` → `fetchLastFmTopTracks` | aggregator에서 Apple 다음 fallback |

#### 차트 fetch 우선순위 (`src/lib/api/aggregator.ts`)

**`source=all` (기본)**

```
1. Spotify (환경 변수 있을 때)
2. Apple Music RSS
3. Last.fm (환경 변수 있을 때)
4. 전부 실패 → getMockTracks() 목 폴백
```

**`source` 지정 시** — 해당 소스만 fetch, 실패 시 mock 폴백.

**`source=aggregated`** — 사용 가능한 소스를 병합·중복 제거·인기도 재랭킹 (`mergeAndRank`).

BFF는 `?region=kr&source=apple` 형태로 쿼리를 받습니다 (`lib/api/request-params.ts`).

---

### 🟡 실데이터 기반 파생 — API가 아닌 계산

차트에서 가져온 **실제 트랙 목록**을 입력으로 서버에서 가공합니다.

| 데이터 | 생성 위치 | 설명 |
|--------|-----------|------|
| 장르 통계 | `getMockGenreStats(tracks)` | 트랙 `genre` 집계 (이름은 mock-data지만 **입력은 실차트**) |
| 무드 분포 | `getMockMoodDistribution(tracks)` | 트랙별 audioFeatures → 무드 분류 (특성값은 추정, 아래 참고) |
| 대시보드 통계 | `getMockDashboardStats(tracks)` | 분석 곡 수, 아티스트 수, 평균 인기도 등 |
| 급상승 아티스트 | `buildRisingArtistsFromTracks` | 차트 순위·인기도 기반 그룹핑 |
| 이번 주 신곡 | `buildReleasesFromTracks` | `releaseDate` 기준 최신 앨범/싱글 추출 |
| 유사 트랙 | `findSimilarTracks` | 장르·오디오 특성 유사도 스코어링 |
| 트랙/아티스트 인사이트 | `buildTrackInsight`, `buildArtistInsight` | 규칙 기반 텍스트 요약 (LLM 아님) |
| 검색 hybrid 병합 | `src/lib/search.ts` | iTunes 결과 + 목 검색 결과 dedupe |

> 함수명에 `Mock`이 붙은 것(`getMockGenreStats` 등)은 **초기에 mock 전용으로 만들었다가, 현재는 실차트 트랙을 인자로 받아 집계**하는 경우가 많습니다. 이름과 달리 “전부 가짜”가 아닙니다.

---

### 🔴 목·추정·시뮬레이션 — 실측이 아닌 데이터

아래 항목은 **시각화·데모 목적**이며, 투자·비즈니스·학술 분석에 그대로 사용하면 안 됩니다.

| 데이터 | 위치 | 설명 |
|--------|------|------|
| **오디오 특성** (energy, valence, danceability, tempo 등) | `randomFeatures()` in `mock-data.ts` | 모든 소스(Apple/Spotify/Last.fm 포함) 트랙에 **시드 기반 난수** 부여. Spotify Audio Features API **미연동** |
| **7일 순위 히스토리** | `buildRankHistory()` in `detail.ts` | 현재 순위 주변 **랜덤 변동** 시뮬레이션 |
| **플랫폼 간 비교** | `getMockPlatformComparison()` | Spotify/Apple/Last.fm 겹침률 **고정 샘플 값** |
| **리스닝 히트맵** | `getMockHeatmap()` | 요일×시간 **랜덤 생성** |
| **30일 트렌드 곡선** | `getMockTrendPoints()` | sin + random **시뮬레이션** |
| **시대별 스냅샷** | `getMockDecadeSnapshots()` | 1990s~2020s **정적 참고 데이터** |
| **아티스트 월간 청취자·팔로워** | `buildRisingArtistsFromTracks` | 순위 기반 **추정치** |
| **상승 지수 (Velocity)** | `buildRisingArtistsFromTracks` | 차트 순위에서 **산출한 지표** (공식 플랫폼 지표 아님) |
| **차트 폴백 트랙** | `getMockTracks()` | API 전부 실패 시 20곡 샘플 차트 |
| **차트 폴백 아티스트** | `getMockArtists()` | 파생 아티스트 부족 시 8명 샘플 |
| **차트 폴백 신곡** | `getMockReleases()` | 파생 신곡 부족 시 6개 샘플 |
| **검색 목 결과** | `searchMockTracks`, `searchMockArtists` | iTunes 실패·보완용 로컬 필터 |

---

### API 엔드포인트별 데이터 구성

| API | 실 API | 파생 | 목/추정 |
|-----|--------|------|---------|
| `GET /api/charts` | 트랙 목록 | — | audioFeatures, 폴백 트랙 |
| `GET /api/dashboard` | 트랙 | genre/mood/stats, 아티스트, 신곡 | platformComparison, trendPoints, velocity·listeners 추정, audioFeatures |
| `GET /api/analytics` | 트랙 | genre/mood | heatmap, trendPoints, decadeSnapshots, audioFeatures |
| `GET /api/artists` | 트랙→아티스트 | rising artists | 폴백 artists, listeners 추정 |
| `GET /api/discovery` | 트랙, 신곡 | shuffle 추천 | 폴백 releases |
| `GET /api/search` | iTunes 검색 | hybrid 병합 | mock 검색 보완 |
| `GET /api/tracks/[id]` | 트랙 메타 | insight, similar | rankHistory, audioFeatures, chartAvg |
| `GET /api/artists/[id]` | iTunes 프로필, 차트 트랙 | insight, topTracks, similar | velocity·listeners 추정, audioFeatures |

---

## 환경 변수

`.env.local` 파일을 프로젝트 루트에 생성합니다. `.env.example`을 참고하세요.

```env
# Spotify (선택 — Client Credentials Flow)
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=

# Last.fm (선택)
LASTFM_API_KEY=
```

| 변수 | 필수 | 설명 |
|------|------|------|
| `SPOTIFY_CLIENT_ID` | 아니오 | 있으면 Spotify Top 50을 차트 1순위 소스로 사용 |
| `SPOTIFY_CLIENT_SECRET` | 아니오 | Spotify 토큰 발급용 |
| `LASTFM_API_KEY` | 아니오 | 있으면 Apple 실패 시 Last.fm fallback |

**API 키 없이도** Apple Music RSS + iTunes Search로 대부분 동작합니다.

### API 키 발급

- **Spotify:** [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
- **Last.fm:** [Last.fm API Account](https://www.last.fm/api/account/create)
- **Apple Music / iTunes:** 별도 키 불필요 (공개 RSS·Search API)

---

## 외부 서비스 이용 정책 및 면책

### 서비스 약관 준수

- Apple, Spotify, Last.fm 등 **제3자 API 이용 약관**을 준수해야 합니다.
- 본 프로젝트는 **개인·학습·데모** 목적의 오픈소스 대시보드입니다.
- 상업적 재배포, 대량 크롤링, API 응답의 무단 재판매는 각 플랫폼 정책을 위반할 수 있습니다.

### 데이터 정확성

- 차트 순위·메타데이터는 각 플랫폼 API 시점 기준이며 **실시간 보장 없음** (캐시: 차트 1시간, 검색 5분 등).
- 오디오 특성·순위 히스토리·히트맵·플랫폼 비교는 **시각화 데모**이며 실측이 아닙니다.
- UI에 표시되는 `dataMode` / `source` 뱃지로 출처를 확인하세요.

### 미지원 플랫폼

- **멜론, 지니, 유튜브 뮤직** 등 한국 로컬 플랫폼은 공식 공개 차트 API가 없어 **현재 미연동**입니다.
- Apple Music 한국 RSS가 한국 차트의 근사치 역할을 합니다.

### API 키 보안

- `.env.local`은 **절대 Git에 커밋하지 마세요**.
- 프로덕션 배포 시 Vercel 등 호스트의 환경 변수 설정을 사용하세요.

### 저작권

- 앨범 아트, 트랙명, 아티스트명 등 메타데이터의 저작권은 **각 권리자**에게 있습니다.
- 본 프로젝트는 메타데이터 표시·분석 UI만 제공하며, 음원 파일을 호스팅하지 않습니다.

---

## 프론트엔드 아키텍처 상세

이 섹션은 **코드를 어떤 기준으로 나눴고, 요청이 어떻게 흐르는지**를 파일 단위로 설명합니다.

### 전체 요청 흐름

```
브라우저
  │
  ├─ middleware.ts ───────────── 인증 쿠키 검사 (/dashboard 차단)
  │
  ├─ app/login/page.tsx ──────── 목 계정 로그인 → POST /api/auth/login
  │
  └─ app/dashboard/**/page.tsx ─ Thin Route (데이터 fetch 트리거만)
         │
         ├─ features/*Page.tsx ── 화면별 UI·비즈니스 로직
         ├─ components/* ──────── 재사용 UI·차트·레이아웃
         ├─ stores/* ──────────── 클라이언트 상태 (Zustand)
         │
         └─ fetch /api/* ──────── BFF Route Handler
                │
                ├─ lib/api/* ──── 외부 API (Apple, Spotify, Last.fm)
                ├─ lib/enrichment.ts, detail.ts, search.ts
                └─ lib/mock-data.ts (폴백·추정)
```

**풀어나간 순서 (개발 진행 방식)**

1. **도메인 타입** (`types/music.ts`) — Track, Artist 등 공통 모델 정의
2. **BFF + 외부 API** (`lib/api`, `app/api`) — 데이터 소스 확보·폴백
3. **Zustand 스토어** (`stores`) — 페이지 간 공유 상태
4. **공통 UI** (`components/ui`, `layout`) — Sidebar, TrackRow, Card 등
5. **Feature 모듈** (`features`) — 페이지별 조합
6. **Thin Route** (`app/dashboard/*/page.tsx`) — 라우팅·헤더·fetch만
7. **상세·검색·인증** — 트랙/아티스트 상세, SearchBar, login/middleware

---

### 레이어 역할

| 레이어 | 경로 | 책임 | 하지 않는 것 |
|--------|------|------|--------------|
| **Route** | `app/` | URL 매핑, 레이아웃, SSR 경계 | 복잡한 UI·차트 로직 |
| **Feature** | `features/` | 페이지 단위 화면·데이터 소비 | 외부 API 직접 호출 |
| **Component** | `components/` | 재사용 UI·차트·셸 | 페이지 전용 비즈니스 규칙 |
| **Store** | `stores/` | 클라이언트 상태·API fetch 오케스트레이션 | 서버 시크릿·DB |
| **Lib** | `lib/` | 순수 함수·API 클라이언트·집계 | React 렌더링 |
| **BFF** | `app/api/` | 서버 전용 데이터 조합·캐시 | DOM 조작 |
| **Types** | `types/` | TypeScript 도메인 모델 | 런타임 로직 |

---

### `app/` — 라우팅·레이아웃

| 파일 | 역할 |
|------|------|
| `app/layout.tsx` | 루트 HTML, Geist 폰트, `ThemeProvider`, FOUC 방지 테마 스크립트 |
| `app/globals.css` | Tailwind v4, CSS 변수 기반 **다크/라이트** 토큰 (`data-theme`) |
| `app/login/page.tsx` | 로그인 폼, 데모 계정 자동 입력, 성공 시 쿠키+Zustand 설정 |
| `app/dashboard/layout.tsx` | `DashboardShell` 래핑 (Sidebar + Main) |
| `app/dashboard/page.tsx` | 오버뷰 — `fetchDashboard()` + `DashboardOverview` |
| `app/dashboard/charts/page.tsx` | 인기 100 — `ChartsPage` |
| `app/dashboard/analytics/page.tsx` | 심층 분석 — `AnalyticsPage` |
| `app/dashboard/artists/page.tsx` | 급상승 아티스트 — `ArtistsPage` |
| `app/dashboard/discovery/page.tsx` | 음악 탐색 — `DiscoveryPage` |
| `app/dashboard/search/page.tsx` | 검색 결과 (`useSearchParams`로 `q` 읽기) |
| `app/dashboard/track/[id]/page.tsx` | 트랙 상세 — 자체 `fetch` (스토어 미사용) |
| `app/dashboard/artist/[id]/page.tsx` | 아티스트 상세 — 자체 `fetch` |

**페이지 패턴 (대부분의 대시보드 화면)**

```tsx
// app/dashboard/charts/page.tsx — 대표 예시
export default function ChartsRoute() {
  const { fetchCharts } = useDashboardStore();
  return (
    <>
      <Header title="인기 100" onRefresh={fetchCharts} />
      <ChartsPage />   {/* features/ 에서 실제 UI */}
    </>
  );
}
```

상세 페이지(`track/[id]`, `artist/[id]`)는 **독립 fetch** — 목록 스토어와 분리해 deep link·쿼리 파라미터(`title`, `artist`, `name`)를 직접 처리합니다.

---

### `middleware.ts` — 인증 가드

| 동작 | 설명 |
|------|------|
| `/` | 로그인 시 `/dashboard`, 미로그인 시 `/login` |
| `/dashboard/*` | 쿠키 `pajang-session` 없으면 `/login?redirect=...` |
| `/login` | 이미 로그인이면 `/dashboard` |

쿠키 검증 로직은 `lib/auth.ts`의 `getUserBySessionToken`과 공유합니다.

---

### `app/api/` — BFF Route Handlers

| 엔드포인트 | 파일 | 하는 일 |
|-----------|------|---------|
| `GET /api/dashboard` | `dashboard/route.ts` | 차트 + 장르/무드/통계/아티스트/신곡/트렌드 집계 |
| `GET /api/charts` | `charts/route.ts` | Top 100 트랙만 |
| `GET /api/analytics` | `analytics/route.ts` | 분석용 집계 + 히트맵·시대별 |
| `GET /api/artists` | `artists/route.ts` | 급상승 아티스트 목록 |
| `GET /api/artists/[id]` | `artists/[id]/route.ts` | 아티스트 상세·인기곡·유사 아티스트 |
| `GET /api/tracks/[id]` | `tracks/[id]/route.ts` | 트랙 상세·인사이트·유사곡 |
| `GET /api/discovery` | `discovery/route.ts` | 셔플 추천 + 신곡 |
| `GET /api/search` | `search/route.ts` | iTunes + mock hybrid 검색 |
| `POST /api/auth/login` | `auth/login/route.ts` | 목 계정 검증 → httpOnly 쿠키 |
| `POST /api/auth/logout` | `auth/logout/route.ts` | 쿠키 삭제 |
| `GET /api/auth/me` | `auth/me/route.ts` | 현재 세션 사용자 (사이드바 동기화) |

클라이언트는 **절대** Spotify/Apple API를 직접 호출하지 않습니다.

---

### `features/` — 페이지 기능 모듈

| 파일 | 화면 | 주요 동작 |
|------|------|-----------|
| `dashboard/DashboardOverview.tsx` | 오버뷰 | StatCard, TrackRow, 급상승 아티스트 Link, GenreRadar, MoodSpectrum, TrendLine |
| `charts/ChartsPage.tsx` | 인기 100 | 장르·순위 변동 필터, TrackRow, dataMode 뱃지 |
| `analytics/AnalyticsPage.tsx` | 심층 분석 | ChartTypeToggle, GenreRadar, MoodSpectrum, … |
| `artists/ArtistsPage.tsx` | 아티스트 | 정렬(velocity/popularity/listeners), 상세 Link |
| `discovery/DiscoveryPage.tsx` | 음악 탐색 | 추천 트랙 그리드 + 신곡 카드 |

Feature는 `useDashboardStore`에서 데이터를 읽고, `components/`를 조합합니다. **API URL을 직접 쓰지 않고** 스토어의 `fetch*`만 호출하는 것이 원칙입니다 (상세 페이지 제외).

---

### `components/` — UI 계층

#### `layout/` — 앱 셸

| 파일 | 역할 |
|------|------|
| `DashboardShell.tsx` | Sidebar + main, AuthHydrator, AutoRefresh |
| `Sidebar.tsx` | 네비, 테마, 데이터 소스, SettingsPanel, 로그아웃 |
| `Header.tsx` | 제목, SearchBar, RegionSelect, DataSourceSelect, dataMode 뱃지, 새로고침 |
| `AutoRefresh.tsx` | 자동 새로고침 interval (현재 페이지 fetch) |

#### `ui/` — 디자인 시스템 프리미티브

| 파일 | 역할 |
|------|------|
| `Card.tsx` / `CardHeader` | 섹션 컨테이너, glow/neon, `action` 슬롯 |
| `Button.tsx` | primary/secondary/ghost/gradient 변형 |
| `Badge.tsx` | live/mock 상태, 무드·장르 라벨 |
| `TrackRow.tsx` | 트랙 행 — 상세 이동, 외부 링크 (인앱 재생 없음) |
| `SearchBar.tsx` | 헤더 검색, debounce, 상세 이동 |
| `DataSourceSelect.tsx` | 데이터 소스 필터 (select / inline) |
| `ChartTypeToggle.tsx` | 차트 유형 4종 토글 |
| `SettingsPanel.tsx` | 컴팩트 목록·자동 새로고침 설정 |
| `RegionSelect.tsx` | 지역 선택 |
| `ThemeToggle.tsx` | dark/light/system |
| `StatCard.tsx` | KPI 카드 |
| `InsightCard.tsx` | 인사이트 요약 |
| `Logo.tsx` | 브랜드 마크 |
| `Skeleton.tsx` | 로딩 스켈레톤 |

#### `charts/` — Recharts 래퍼

| 파일 | 시각화 |
|------|--------|
| `GenreRadar.tsx` | 장르 분포 — **chartType**에 따라 Radar / Bar |
| `MoodSpectrum.tsx` | 무드 비율 — Bar / Area (chartType) |
| `TrendLine.tsx` | 30일 트렌드 — Area / Line (chartType) |
| `PlatformCompareChart.tsx` | 플랫폼 겹침률 막대 |
| `HeatmapChart.tsx` | 요일×시간 히트맵 |
| `DecadeTimeline.tsx` | 시대별 스냅샷 |
| `AudioFeatureRadar.tsx` | 트랙 vs 차트 평균 레이더 (상세) |
| `RankHistoryChart.tsx` | 7일 순위 추이 (상세) |

차트 컴포넌트는 **props in → SVG out** 만 담당. 데이터 fetch는 상위 Feature/Page.

#### `auth/` · `providers/`

| 파일 | 역할 |
|------|------|
| `AuthHydrator.tsx` | 새로고침 시 `/api/auth/me`로 Zustand 사용자 복원 |
| `ThemeProvider.tsx` | `useUIStore.theme` → `data-theme` DOM 반영 |

---

### `stores/` — Zustand 상태

| 스토어 | persist | 담당 |
|--------|---------|------|
| `useDashboardStore` | `region`, `dataSource` | API fetch, tracks/artists/stats 등 **서버 데이터 캐시** |
| `useUIStore` | 전체 | sidebar, theme, chartType, compactTrackList, autoRefreshMinutes |
| `useAuthStore` | `user` | 로그인 사용자, logout → API 호출 |

**데이터 흐름 (대시보드 페이지)**

```
region / dataSource 변경 (RegionSelect, DataSourceSelect)
  → useDashboardStore 업데이트 (persist)
  → page useEffect → fetchDashboard() 등
  → GET /api/dashboard?region=kr&source=apple
  → set({ tracks, artists, ... })
  → features/* 리렌더
```

`dataSource`는 `pajang-dashboard` localStorage에 함께 persist됩니다.

`fetchDashboard`, `fetchCharts` 등은 스토어 내부의 `apiFetch` 헬퍼로 통일했습니다.

---

### `lib/` — 서버·공유 로직

| 파일 | 역할 |
|------|------|
| `constants.ts` | APP_NAME, NAV_ITEMS, REGIONS, MOOD_LABELS, ITUNES_CHART_URLS |
| `auth.ts` | 목 계정, 세션 토큰, 쿠키명 |
| `aggregator.ts` | 차트 소스 우선순위 + mock 폴백 |
| `enrichment.ts` | 차트→아티스트/신곡 파생, iTunes 이미지 보강 |
| `detail.ts` | 인사이트 텍스트, 유사곡, 순위 히스토리, 평균 특성 |
| `search.ts` | iTunes + mock hybrid 검색 |
| `mock-data.ts` | 폴백 트랙/아티스트, 추정 audioFeatures, 히트맵 등 |
| `api/itunes.ts` | Apple RSS 차트, iTunes Search |
| `api/spotify.ts` | Client Credentials, Top 50 |
| `api/lastfm.ts` | chart.gettoptracks |
| `utils/format.ts` | formatNumber, formatDuration, formatDate, formatRelativeTime |
| `utils/cn.ts` | clsx + tailwind-merge |

---

### `types/music.ts` — 도메인 모델

모든 레이어가 공유하는 타입:

- `Track`, `Artist` — 핵심 엔티티
- `AudioFeatures`, `MoodLabel` — 분석·무드
- `GenreStat`, `MoodDistribution`, `DashboardStats` — 집계
- `PlatformComparison`, `ReleaseItem`, `TrendPoint`, `ListeningHeatmapCell`, `DecadeSnapshot` — 시각화용

API 응답·스토어·컴포넌트 props가 **동일 타입**을 참조해 drift를 줄입니다.

---

### 스타일·테마 구조

- **Tailwind v4** + `@theme inline` (`globals.css`)
- 색·글로우·메시는 CSS 변수 (`--accent`, `--card`, `--mesh-1` …)
- `data-theme="dark" | "light"` 로 전환 — `ThemeProvider` + 초기 inline script
- 유틸 클래스: `gradient-mesh`, `text-gradient`, `glow-accent`, `surface-neon`, `glass`

컴포넌트는 hex 하드코딩 대신 **토큰·Tailwind semantic class** (`bg-card`, `text-muted`) 사용.

---

### 네비게이션·딥링크 규칙

| 유틸 | 위치 | 생성 URL |
|------|------|----------|
| `trackDetailHref(track, region)` | `TrackRow.tsx` | `/dashboard/track/[id]?region&title&artist` |
| `artistDetailHref(id, name, region)` | `TrackRow.tsx` | `/dashboard/artist/[id]?region&name` |

TrackRow는 `router.push`로 행 클릭 처리 (내부 `<a>` 중첩 방지). 외부 링크는 `stopPropagation`.

---

### 새 기능 추가 시 체크리스트

1. 타입이 필요하면 `types/music.ts`에 추가
2. 데이터가 필요하면 `app/api/새경로/route.ts` + `lib/` 로직
3. `useDashboardStore`에 `fetch*` 액션 추가 (또는 상세처럼 page local fetch)
4. UI는 `features/새Page.tsx` + `components/` 재사용
5. `app/dashboard/새경로/page.tsx`는 Header + Feature만
6. `constants.ts`의 `NAV_ITEMS`에 메뉴 등록
7. README 데이터 정책 표에 **실 API / 목** 구분 업데이트

---

## 한국 차트·로컬 플랫폼 관련

| 플랫폼 | 상태 | 비고 |
|--------|------|------|
| Apple Music (KR RSS) | ✅ 연동 | `region=kr` 시 한국 차트 RSS |
| Spotify | ⚪ 선택 | 글로벌 Top 50 위주 |
| 멜론 / 지니 / 유튜브 | ❌ 미연동 | 공식 API 없음, 스크래핑은 ToS·법적 리스크 |

---

## 로드맵 (미구현·개선 예정)

- [ ] Spotify Audio Features **실측** 연동 (`fetchSpotifyAudioFeatures` 활용)
- [ ] 7일 순위 히스토리 실데이터 적재 (일별 스냅샷 DB)
- [x] 데이터 소스 필터 · 차트 유형 토글 · 자동 새로고침 · 컴팩트 목록
- [x] **인앱 재생 제거** — 미니 플레이어·미리듣기·재생 큐 삭제, 외부 링크만 유지 (제품 정책)
- [ ] 한국 로컬 차트 합법적 데이터 소스 검토
- [ ] WebSocket 실시간 차트 변동 알림
- [ ] AI 기반 인사이트 (현재는 규칙 기반)
- [ ] PWA + 오프라인 캐시
- [ ] 관심 아티스트 / 즐겨찾기 트랙

---

## 라이선스

MIT

---

## 문의·기여

이슈·PR 환영합니다. 데이터 정책 관련 수정 시 **이 README의 실 API / 목 데이터 구분 표**도 함께 업데이트해 주세요.
