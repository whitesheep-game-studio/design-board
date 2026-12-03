# 참고한 디자인 시스템 · 표준

> 이 사이트의 사전·킷·지시문은 아래 디자인 시스템과 표준의 **컴포넌트 이름·종류·규칙을 조사해 한국어로 새로 쓴 것**이다. 원문 문장·그림을 옮기지 않았고, 킷의 모양은 어느 시스템의 모양도 베끼지 않은 일반 예시다. 각 시스템의 상표·저작권은 그 소유자에게 있다. 정확한 내용은 각 공식 사이트에서 확인한다.
>
> 조사일: 2026-12-02. 「확인 범위」는 이번 조사에서 실제로 본 것이며, 사이트가 막혀 저장소로 대신 본 경우를 적었다.

## 1. 나라별 공공 디자인 시스템

| 약칭 | 이름 · 나라 | 공식 사이트 | 확인 범위 | 이용 조건 |
|---|---|---|---|---|
| KRDS | 범정부 UI/UX 디자인 시스템 · 한국 | https://www.krds.go.kr | 컴포넌트 43 + GitHub 페이지 약 70 | 공공누리 제1유형(출처 표시) |
| DADS | 디지털청 디자인 시스템 · 일본 | https://design.digital.go.jp/dads/ | 컴포넌트 50 + 가이드라인 PDF·체크리스트 | 콘텐츠는 출처·가공 표시, 코드 MIT, PDL1.0·CC BY 4.0 |
| USWDS | U.S. Web Design System · 미국 | https://designsystem.digital.gov/ | 컴포넌트 47, 패턴 19 | 퍼블릭 도메인(국외 CC0), 서체 등 제3자 자산 제외 |
| GOV.UK | GOV.UK Design System · 영국 | https://design-system.service.gov.uk/ | 컴포넌트 37, 패턴 30(+보관 5) | 코드 MIT, 문서 OGL v3.0 |
| DSFR | Système de Design de l'État · 프랑스 | https://www.systeme-de-design.gouv.fr/ | 컴포넌트 52, 모델 10 (사이트 403 → GitHub 원문) | 프랑스 행정기관·.gouv.fr 전용 — 이름·개념만 참고 |
| KoliBri | KoliBri (public-ui) · 독일 | https://public-ui.github.io/ | 컴포넌트 53 | EUPL-1.2 |
| Italia | Designers Italia / Bootstrap Italia · 이탈리아 | https://designers.italia.it/ | 컴포넌트 55, 패턴 9 | 코드 BSD-3-Clause |
| GCDS | GC Design System · 캐나다 | https://design-system.canada.ca/ | 컴포넌트 35, 템플릿 1 | 코드 MIT |
| SGDS | Singapore Government Design System · 싱가포르 | https://www.designsystem.tech.gov.sg/ | 컴포넌트 46, 템플릿 8, 블록 51 | 코드 MIT |
| NSW | NSW Design System · 호주 뉴사우스웨일스 | https://designsystem.nsw.gov.au/ | 컴포넌트 46, 방법 6, 템플릿 6 | 코드 MIT |
| ECL | Europa Component Library · 유럽연합 | https://ec.europa.eu/component-library/ | 컴포넌트 64 (사이트 대신 GitHub) | EUPL-1.1 |
| Ágora | Ágora Design System · 포르투갈 | https://agora-design-system.gov.pt/ | Storybook 항목 88, 템플릿 8 (사이트 접속 불가 → 공식 Storybook) | npm 패키지 MIT |

## 2. 플랫폼 · 기업 디자인 시스템

| 약칭 | 이름 · 만든 곳 | 강점 | 공식 사이트 | 확인 범위 | 이용 조건 |
|---|---|---|---|---|---|
| M3 | Material Design 3 · Google | Android·웹·Flutter | https://m3.material.io/ · https://material-web.dev/ | 컴포넌트 37(Expressive 갱신 포함), Material Web 26 | 코드 Apache-2.0, 문서 재사용 표기 없음 |
| HIG | Human Interface Guidelines · Apple | iOS·iPadOS·macOS·watchOS·visionOS | https://developer.apple.com/design/human-interface-guidelines/ | 컴포넌트 64, 패턴 25 | Apple 저작물 — 이름·개념만 참고 |
| Fluent | Fluent 2 · Microsoft | 업무 도구·Windows·Office | https://fluent2.microsoft.design/ · https://react.fluentui.dev/ | 웹 47·iOS 12·Android 5 + React 전용 12 | 코드 MIT |
| Carbon | Carbon Design System · IBM | 엔터프라이즈·데이터·AI | https://carbondesignsystem.com/ | 컴포넌트 약 95, 패턴 17 + Carbon for AI | 코드 Apache-2.0 |
| Fiori | SAP Fiori · UI5 Web Components · SAP | ERP·회계·인사·구매 | https://www.sap.com/design-system/ · https://ui5.github.io/webcomponents/ | UI5 84, floorplan 7 (Fiori 사이트 403 — 일부 확인 필요) | UI5 Apache-2.0, Fiori 문서 SAP 저작물 |
| Ant | Ant Design · Ant Group | 관리자 화면·표·복합 검색·양식 | https://ant.design/ | 컴포넌트 71, 규칙 25 | MIT |
| Atlassian | Atlassian Design System | 프로젝트 관리·협업 | https://atlassian.design/ | 컴포넌트 56 + 레이아웃 14 | 대부분 Apache-2.0, 일부 자체 라이선스 |
| Spectrum | Spectrum 2 · Adobe | 전문 편집 도구 | https://spectrum.adobe.com/ · https://opensource.adobe.com/spectrum-web-components/ | 컴포넌트 66, 지침 약 60쪽 | 코드 Apache-2.0, 문서 Adobe 저작물 |
| SLDS | Lightning Design System · Salesforce | CRM·영업 | https://www.lightningdesignsystem.com/ | 컴포넌트 85, 지침 24 | 코드 BSD-3-Clause |
| Cloudscape | Cloudscape · AWS | 클라우드 콘솔 | https://cloudscape.design/ | 컴포넌트 약 105, 패턴 58 | Apache-2.0 |
| Primer | Primer · GitHub | 개발·협업 | https://primer.style/ | 컴포넌트 62(+내부 26), 패턴 26 | MIT |
| Pajamas | Pajamas · GitLab | DevOps | https://design.gitlab.com/ | 컴포넌트 47, 패턴 30 (원본 마크다운) | MIT |
| Polaris | Polaris · Shopify | 쇼핑몰·주문 관리 | https://polaris.shopify.com/ | 웹 컴포넌트 54, 레거시 68 | 레거시 코드 MIT, 웹 컴포넌트 문서 shopify.dev 약관 |
| PatternFly | PatternFly · Red Hat | 기업 관리 시스템 | https://www.patternfly.org/ | 컴포넌트 94 + 차트 15, 패턴 12, 확장 71쪽 | MIT |
| BaseWeb | Base Web · Uber | 범용 웹 | https://baseweb.design/ | 컴포넌트 약 79 | MIT |
| Geist | Geist · Vercel | SaaS·개발 도구 | https://vercel.com/geist | 컴포넌트 69 + Web Interface Guidelines | 문서만 공개(코드 비공개) |
| LeafyGreen | LeafyGreen · MongoDB | DB 관리 | https://www.mongodb.design/ | 컴포넌트 약 70, 패턴 11(3개 비공개) | Apache-2.0 |
| Blueprint | Blueprint · Palantir | 고밀도 데이터 분석 | https://blueprintjs.com/docs/ | 컴포넌트 약 65 | Apache-2.0 |
| EUI | Elastic UI · Elastic | 검색·데이터 분석 | https://eui.elastic.co/ | 컴포넌트 약 95, 패턴 7묶음 | SSPL·Elastic License 2.0 |
| iX | Industrial Experience · Siemens | 제조·산업 관리 | https://ix.siemens.io/ | 컴포넌트 약 76, 지침 다수 | 코드 MIT(브랜드 테마 별도) |
| Serendie | Serendie · 미쓰비시전기 | 일본 산업용 | https://serendie.design/ | 컴포넌트 36 | 코드 MIT |
| TDesign | TDesign · Tencent | 범용 웹·모바일·AI 채팅 | https://tdesign.tencent.com/ | 웹 70·모바일 66·AI 10 | MIT |
| Semi | Semi Design · ByteDance | 기업용 웹 | https://semi.design/ | 컴포넌트 82 | MIT |
| SmartHR | SmartHR Design System | 일본 인사·노무 | https://smarthr.design/ | 컴포넌트 96쪽, 패턴 24, 문구 지침 41쪽 | 코드 MIT, 문서 재배포 불가 — 이름·개념만 참고 |
| freee | freee Design System (Vibes) | 일본 회계·업무 | https://design.freee.co.jp/ | Storybook 175 + 접근성 가이드라인 (사이트 접속 불가 → GitHub·Storybook) | Vibes Apache-2.0, 접근성 가이드라인 CC BY 4.0 |

## 3. 표준 · 패턴 모음

| 약칭 | 이름 | 공식 문서 | 이 사이트에서 쓴 곳 |
|---|---|---|---|
| WCAG | WCAG 2.2 (W3C) | https://www.w3.org/TR/WCAG22/ | 지시문 규칙(기준 번호 표시) |
| APG | WAI-ARIA Authoring Practices Guide | https://www.w3.org/WAI/ARIA/apg/patterns/ | 컴포넌트 이름·키보드 규칙 |
| OpenUI | Open UI | https://open-ui.org/ | 시스템별 별칭 비교 |
| KWCAG 2.2 | 한국형 웹 콘텐츠 접근성 지침 2.2 (KS X OT0003) | 한국지능정보사회진흥원(NIA) 공개 | 지시문 11절 |
| WCAG 2.1 | WCAG 2.1 (W3C) | https://www.w3.org/TR/WCAG21/ | 사전 「접근성」 칸의 기준 번호 |
| W3C WAI | Design and Develop Overview | https://www.w3.org/WAI/design-develop/ | 역할별 접근성 할 일 |

### KRDS 에서 요약해 온 쪽

| 쪽 | 쓴 곳 |
|---|---|
| 디자인 원칙 (7가지) | [지시문 작성법](#prompting) 10절 |
| 네이밍 원칙 | [토큰 킷](#tokens) 아래 「토큰 이름 짓기」 |
| 디지털 포용 — KRDS 와 웹 접근성, 구성 요소·기본 패턴·서비스 패턴별 접근성 가이드라인 | 지시문 11절 · [사전](#dictionary) 예시 안 「접근성」 칸 |
| 디지털 취약계층 특화 구성 요소 (선명한 화면 모드·언어 변경·화면 크기 조정·접근 가능한 미디어·숨긴 콘텐츠·음성지원) | 사전 12-7절 |
| 스타일 — 아이콘 (크기·키라인·두께·둥글기·디테일·색·사용 가이드) | [아이콘](#icons) 탭 「아이콘 가이드 요약」 |

모두 https://www.krds.go.kr 의 공개 내용을 Design Board 가 요약·재구성한 것이다(공공누리 제1유형, 출처: 행정안전부).

### 플랫폼 가이드 · 휴리스틱 평가 출처

| 쓴 곳 | 원본 | 비고 |
|---|---|---|
| [플랫폼 가이드](#platforms) | Apple Human Interface Guidelines — https://developer.apple.com/design/human-interface-guidelines/ (2026-12 확인) | iOS·macOS 항목 요약·비교, 수치는 HIG 본문에 있는 값만 |
| [플랫폼 가이드](#platforms) | Material Design 3 — https://m3.material.io/ · material-web 토큰 · Jetpack Compose Material3 · Android Developers | M3 Expressive(2025) 포함, 수치는 공식 토큰 기준 |
| [플랫폼 가이드](#platforms) | Android 디자인 가이드(모바일) — https://developer.android.com/design/ui/mobile (2026-12 확인) · Android Developers 개발 문서(적응형 아이콘·스플래시·앱 바로가기·권한·햅틱·글꼴 확대) | Material 3 와 다른·덧붙는 부분(시스템 바·예측형 뒤로·알림·위젯 등) 요약, 수치는 원문에 있는 값만 |
| [휴리스틱 평가](#heuristics) | Jakob Nielsen, 10 Usability Heuristics for User Interface Design · Severity Ratings for Usability Problems — https://www.nngroup.com/articles/ten-usability-heuristics/ | 원칙 이름·심각도 단계 참고, 프롬프트는 새로 작성 |

### 아이콘 출처

| 아이콘 | 원본 | 이용 조건 |
|---|---|---|
| KRDS 시스템 아이콘 116개 | 「KRDS v1.0.0 (Community)」 Figma — 스타일가이드 아이콘 컴포넌트 (https://www.figma.com/@krds) | 공공누리 제1유형(출처: 행정안전부). 정부 상징은 사용 제한이라 제외, 소셜 로고는 각 회사 상표 |
| DADS 아이콘 104개(변형 포함) | 디지털청 디자인 시스템 디자인 데이터 v2.18.2 (Figma Community) 의 Material Symbols 컴포넌트 | 디자인 데이터 CC BY 4.0 — 디지털청 디자인 시스템 웹사이트 https://design.digital.go.jp/dads/ 의 콘텐츠를 가공하여 작성(디지털청이 작성한 것이 아님) |
| (DADS 아이콘의 원형) | Google Material Symbols — https://fonts.google.com/icons | Apache License 2.0 |

두 묶음 모두 Figma 컴포넌트를 SVG 로 내보낸 뒤 좌표를 소수 둘째 자리로 줄이고 색을 `currentColor` 로 바꾼 것이다.

### 접근성 확인 도구

| 도구 | 하는 일 | 주소 |
|---|---|---|
| WebAIM Contrast Checker | 글자·바탕 명도 대비 계산 | https://webaim.org/resources/contrastchecker/ |
| Adobe Color 접근성 도구 | 색 조합의 대비·색각 이상 충돌 확인 | https://color.adobe.com/create/color-accessibility |
| 센스리더 | 국내에서 많이 쓰는 화면낭독기(실제 읽기 확인) | 엑스비전테크놀로지 배포 |

### 국제 표준 요약 (공개 요약 수준, 원문 아님)

| 표준 | 다루는 것 | 핵심 원칙 | 지시문에 쓸 한 줄 |
|---|---|---|---|
| ISO 9241-11:2018 | 사용성의 정의 | 정해진 사용자가 정해진 상황에서 목표를 **효과적으로**·**효율적으로**·**만족스럽게** 이루는 정도. 사용 맥락(사용자·과업·환경·자원)을 함께 정의 | 화면마다 「누가, 어떤 상황에서, 무엇을 끝내야 성공인지」를 먼저 한 줄로 |
| ISO 9241-110:2020 | 상호작용 원칙 | 과업 적합성 · 자기 설명성 · 기대 일치 · 배우기 쉬움 · 사용자 통제 · 오류 견고성 · 사용자 몰입 | 모든 동작에 되돌리기·취소 경로, 오류는 막기 → 알리기 → 고치기 쉽게 순으로 |
| ISO 9241-112:2017 | 정보 표현 원칙 | 잘 띔 · 방해 없음 · 구별됨 · 해석 가능 · 간결함 · 일관성 | 같은 의미는 같은 모양·색·위치, 다른 의미는 확실히 다르게, 장식은 덜어 냄 |
| ISO 9241-210:2019 | 인간 중심 설계 | 맥락 이해 → 요구 정의 → 해결안 → 사용자 평가 → 반복, 사용자 참여·다학제 팀 | 한 번에 확정하지 말고 사용자 평가 결과로 고쳐 간다 |
| ISO/IEC 25010:2023 | 소프트웨어 품질 모델 | 9특성 중 **상호작용 역량**: 알아보기·배우기·조작·오류 보호·몰입·포용성·사용자 지원·자기 설명성 | UI 요구사항을 이 항목별 확인 기준으로 적는다 |
| EN 301 549 | 유럽 공공조달 ICT 접근성 | 웹·앱·문서·소프트웨어에 WCAG 2.1 AA 수준 + 사용자 설정 존중·보조기술 호환 | 앱·PDF 까지 WCAG AA, OS 글자 크기·고대비 설정을 따른다 |
| JIS X 8341-3:2016 | 일본 웹 접근성 | WCAG 2.0 과 일치하는 국가 규격, 공공은 AA 목표 | 일본 공공 화면은 최소 AA, 실제 목표는 WCAG 2.2 AA |

## 4. 더 볼 곳 — 아직 분석하지 않은 나라별 공공 디자인 시스템

모음 사이트([Design Systems Gallery](https://awesomedesignsystems.dev/), [Design Systems Repo](https://designsystemsrepo.com/), [DesignOps World](https://designops.world/), [Storybook Showcase](https://storybook.js.org/showcase/))에서 찾은 것. 이번 조사에는 넣지 않았다.

| 이름 | 나라 | 사이트 |
|---|---|---|
| NL Design System | 네덜란드 | https://nldesignsystem.nl/ |
| Designsystemet | 노르웨이 | https://designsystemet.no/ |
| Det Fælles Designsystem | 덴마크 | https://designsystem.dk/ |
| Czech Design System | 체코 | https://designsystem.gov.cz/ |
| gov.cy Design System | 키프로스 | https://gov-cy.github.io/ |
| GOV.BR Design System | 브라질 | https://www.gov.br/ds/ |
| Poncho | 아르헨티나 | https://argob.github.io/poncho/ |
| MYDS | 말레이시아 | https://design.digital.gov.my/ |
| UX4G | 인도 | https://ux4g.gov.in/ |
| UAE Design System | 아랍에미리트 | https://designsystem.gov.ae/ |
| NZ Government Design System (알파) | 뉴질랜드 | https://design-system-alpha.digital.govt.nz/ |
| Canada.ca Design | 캐나다 | https://design.canada.ca/ |

부처·지방 단위(NHS, HMRC, VA, CMS, Ontario, Queensland, Helsinki 등)도 많다 — 영국 NHS 「Service manual」, 미국 VA 「Design System」이 대표적.
