# design-board

웹·모바일 화면 요소의 **통합 UI/UX 사전**, AI(Claude·Codex) **지시문 작성법**, **모바일·웹 UI 킷** 갤러리.

사이트: https://whitesheep-game-studio.github.io/design-board/

| 파일 | 내용 |
|---|---|
| `dictionary.md` | 통합 UI/UX 사전 — 이름(한·영) · 플랫폼 · 뜻 · 헷갈리는 짝 |
| `prompting.md` | 지시문 작성법 — 원칙 · 틀 · 바꿔 말하기 · 고칠 때 쓰는 말 · CLAUDE.md/AGENTS.md · 점검표 |
| `assets/kit.js` | 모바일 킷 카드 데이터(모양 · 설명 · 지시 예) |
| `assets/kit-web.js` | 웹 킷 카드 — KRDS 컴포넌트 목록 기준 |
| `assets/tokens-data.js` · `tokens.js` | 토큰 킷 — KRDS·DADS 색상·간격·서체·모양 토큰(공식 값), 색 칸 눌러 복사 |
| `sources.md` | 참고한 디자인 시스템 37곳·표준·이용 조건 (사이트 「출처」 탭) |
| `assets/kit-more.js` | 웹 킷 추가분 — 여러 디자인 시스템에 공통으로 있는 것 |
| `assets/kit-vars.js` | 킷 카드 아래 배리에이션 칩 |
| `assets/kit-dads.js` | 웹 킷 추가분 — KRDS 에 없어 DADS 에서 더한 것 (`src` 로 출처 표시) |
| `index.html` · `assets/` | 정적 페이지(빌드 없음 — 마크다운을 브라우저에서 그린다) |

용어를 더할 때는 `dictionary.md` 해당 절의 표에 한 줄을 더한다. 모바일 킷 카드는 `assets/kit.js` 에 항목을 더한다.

## 출처

- 전체 목록과 이용 조건: `sources.md`

- 웹 킷과 사전 일부: 행정안전부 「범정부 UI/UX 디자인시스템(KRDS)」, 공공누리 제1유형 — https://www.krds.go.kr
- DADS 표시 부분: 디지털청 디자인 시스템 웹사이트 https://design.digital.go.jp/dads/ 및 디지털청 가이드라인(공공데이터 이용규약 제1.0판·CC BY 4.0)의 콘텐츠를 가공하여 작성. 디지털청이 작성한 것이 아니다.
