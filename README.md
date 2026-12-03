<div align="center">

# Ark

[![Next.js](https://img.shields.io/badge/Next.js-16+-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

아크는 오래 건너갈 생각들을 싣는 개인의 방주입니다.

[https://ark-log.vercel.app](https://ark-log.vercel.app)

</div>

## 🛠 기술 스택

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=nextjs" width="48" height="48" alt="Next.js" />
<br>Next.js
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br>React
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" />
<br>TypeScript
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="CSS" />
<br>Tailwind
</td>
</tr>
</table>

**코어 스택:**

- **프레임워크:** Next.js 16+ (App Router, SSG/SSR)
- **언어:** TypeScript (Strict Mode)
- **스타일링:** Tailwind CSS + CSS Variables (필요한 영역에만 CSS Modules 사용)

**애니메이션:**

- **모션:** Framer Motion

**콘텐츠 처리:**

- **포맷:** MDX + `meta.json` (폴더 기반 콘텐츠 구조)
- **파이프라인:** `@mdx-js/loader` + remark/rehype + syntax highlighting

<br />

## 🏗 시스템 아키텍처

블로그의 콘텐츠와 조회수 처리 흐름은 다음과 같습니다.

```mermaid
flowchart LR
  browser[사용자 브라우저] -->|페이지 요청| app
  subgraph vercel[Vercel]
    app[Ark · Next.js] --> posts[MDX와 메타데이터]
    app --> views[조회수 서버 액션]
  end
  app -->|페이지 응답| browser
  views -->|조회 및 기록| supabase[(Supabase · 조회수)]
```

- 글은 저장소의 MDX와 메타데이터를 사용합니다.
- 조회수는 Supabase에 저장하고 조회합니다.
- Umami 연동 코드는 남아 있지만, 자체 호스팅 대시보드는 운영하지 않습니다.

<br />

## 📂 프로젝트 구조

```text
ark/
├── 📁 app/                     # Next.js route adapter
├── 📁 blog/                    # 글 도메인
├── 📁 resume/                  # 이력서 도메인
├── 📁 site/                    # 홈, AppShell, provider, site config
├── 📁 infra/                   # Supabase, Umami, SEO integration
├── 📁 ui/                      # 도메인 지식 없는 UI/레이아웃/모션
├── 📁 styles/                  # 전역 스타일과 토큰
├── 📁 tests/
│   ├── 📁 e2e/                 # Playwright E2E 테스트
│   └── 📁 support/             # Vitest support helper
├── 📁 tooling/
│   ├── 📁 config/              # lint/spell 설정
│   └── 📁 scripts/             # 자동화/유틸 스크립트
├── 📁 posts/                   # 블로그 글(MDX + 메타데이터)
│   └── 📁 [slug]/              # 글 단위 폴더
│       ├── index.mdx           # 글 본문
│       └── meta.json           # 글 메타데이터
├── 📁 public/                  # 정적 에셋
└── 📁 docs/                    # 문서
```
