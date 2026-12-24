# design-board

웹·모바일 화면 요소의 통합 UI/UX 사전, AI(Claude·Codex) 지시문 작성법, 디자인 토큰과 아이콘 킷을 한 사이트로 보여 주는 디자인 스토리북이다. 사전의 용어마다 실제 모양 예시(모바일·웹 UI 킷 카드)가 붙어 있다. 스튜디오의 디자인 시스템 저장소 `design-system`과 짝을 이룬다.

사이트: https://whitesheep-game-studio.github.io/design-board/

## 기술 스택

| 구분 | 기술 | 쓰는 곳 |
|---|---|---|
| 엔진·언어 | HTML, CSS, JavaScript | 정적 페이지. 빌드 없이 마크다운을 브라우저에서 그린다 |
| 서버·외부 서비스 | GitHub Pages, Google Fonts | 사이트 제공, 글꼴 |

## 구성

| 파일 | 내용 |
|---|---|
| `index.html` · `assets/` | 정적 페이지 |
| `dictionary.md` | 통합 UI/UX 사전: 이름(한·영), 플랫폼, 뜻, 헷갈리는 짝 |
| `prompting.md` | 지시문 작성법: 원칙, 틀, 바꿔 말하기, 고칠 때 쓰는 말, CLAUDE.md/AGENTS.md, 점검표 |
| `heuristics.md` | 휴리스틱 평가: 스토리보드를 닐슨 10대 원칙으로 AI에게 점검시키는 프롬프트 |
| `platforms.md` | 플랫폼 가이드: Apple HIG(iOS·macOS), Material 3, Android 디자인 가이드 항목별 비교와 플랫폼별 프롬프트 |
| `naming.md` | 토큰 이름 짓기(KRDS 네이밍 원칙 요약). 토큰 킷 탭 아래에 보인다 |
| `icons.md` | 아이콘 가이드 요약(KRDS 아이콘 규칙). 아이콘 탭 아래에 보인다 |
| `sources.md` | 참고한 디자인 시스템, 표준, 이용 조건. 사이트의 「출처」 탭 |
| `assets/kit.js` | 모바일 킷 카드 데이터(모양, 설명, 지시 예) |
| `assets/kit-web.js` | 웹 킷 카드. KRDS 컴포넌트 목록 기준 |
| `assets/kit-dads.js` | 웹 킷 추가분. KRDS에 없어 DADS에서 더한 것(`src`로 출처 표시) |
| `assets/kit-more.js` | 웹 킷 추가분. 여러 디자인 시스템에 공통으로 있는 것 |
| `assets/kit-vars.js` | 킷 카드 아래 배리에이션 칩 |
| `assets/kit-map.js` | 사전 행 이름과 예시 카드 id 대응표(`m` 모바일, `w` 웹, `d` DADS, `x` 여러 시스템 + 묶음번호-순번) |
| `assets/ex/ex-*.js` · `ex-*.css` | 사전 전용 예시 카드. 카드마다 `key`(사전 행 첫 칸)로 연결하고, 클래스는 파일별 접두어(`xa-` 등)를 쓴다 |
| `assets/a11y.js` | KRDS 구성 요소·패턴별 접근성 규칙 요약. 사전 행 이름(`k`)에 붙어 예시 안 「접근성」 칸으로 보인다 |
| `assets/tokens-data.js` · `tokens.js` | 토큰 킷. KRDS·DADS 색상·간격·서체·모양 토큰(공식 값), 색 칸을 눌러 복사 |
| `assets/icons-data.js` · `icons-dads-data.js` · `icons.js` | 아이콘 탭. KRDS 시스템 아이콘과 DADS 아이콘(Material Symbols) SVG, 눌러 복사 |

## 쓰는 법

화면 요소의 이름이 모호하면 [용어 사전](dictionary.md)에서 먼저 찾는다. [플랫폼별 차이](platforms.md)를 확인한 뒤 [지시문 작성법](prompting.md)에 따라 대상 플랫폼과 원하는 동작을 함께 적는다.

- 용어를 더할 때는 `dictionary.md`의 해당 절 표에 한 줄을 더한다.
- 예시 카드는 `assets/kit*.js`에 항목을 더하고, `assets/kit-map.js`에 사전 행 이름과 카드 id를 잇는다.
- 사전은 큰 절(`## N.`)마다 한 쪽으로 나뉘어 보이고(`#dictionary/N`), 찾기는 모든 절에서 한다.

## 출처

- 전체 목록과 이용 조건: `sources.md`
- 사전의 웹 예시와 사전 일부: 행정안전부 「범정부 UI/UX 디자인시스템(KRDS)」, 공공누리 제1유형 — https://www.krds.go.kr
- DADS 표시 부분: 디지털청 디자인 시스템 웹사이트 https://design.digital.go.jp/dads/ 및 디지털청 가이드라인(공공데이터 이용규약 제1.0판·CC BY 4.0)의 콘텐츠를 가공하여 작성. 디지털청이 작성한 것이 아니다.

## WSDS 섹션 갱신

토큰·아이콘 탭 맨 앞 WSDS 섹션은 손으로 고치지 않습니다. WSDS 새 버전이 나오면 design-system·design-components를 옆에 체크아웃하고 다음을 실행한 뒤 커밋합니다(캐시 무효화용 `?v=`도 함께 바뀝니다).

```
python3 tools/build_wsds_data.py --design-system ../design-system --components ../design-components
```
