# 플랫폼 가이드 — iOS · macOS · Material 3 나란히 보기

Apple **Human Interface Guidelines**(iOS·macOS)와 Google **Material Design 3**(안드로이드·웹)을 항목별로 나란히 놓았습니다. 표에서 **같은 줄은 같은 역할**이므로 가로로 읽으면 차이가 보입니다. 항목마다 AI 에게 그대로 붙여 넣을 **프롬프트 예시**를 플랫폼별로 붙였습니다.

- 기준 시점: HIG 는 2026년 12월 공개본(Liquid Glass 디자인 포함), Material 3 는 2025년 **M3 Expressive** 확장까지 포함했습니다. Expressive 에서 바뀐 값은 <b>[Expressive]</b> 로 표시했습니다.
- 단위: Apple 은 **pt**, Material 은 **dp**(웹에서는 둘 다 대략 CSS px 1개로 보면 됩니다).
- 공식 문서에 숫자가 없는 칸은 「수치 없음」으로 비워 두었습니다. 지어낸 숫자를 AI 에게 주지 않도록 주의하세요.

## 0. 설계 철학 한눈에

| | Apple HIG (iOS·macOS 공통) | Material 3 |
|---|---|---|
| 원칙 | 목적(Purpose) · 주도권(Agency) · 책임(Responsibility) · 익숙함(Familiarity) · 유연성(Flexibility) · 단순함(Simplicity) · 완성도(Craft) · 즐거움(Delight) 8가지 | 개인화(Dynamic color) · 적응형(창 크기 등급) · 표현력(Expressive: 모양·움직임·색) |
| 화면 층 | **내용 층** 위에 **Liquid Glass 조작 층**(탭 바·툴바·사이드바)이 떠 있음 | 표면(surface) 위에 높이(elevation) 단계로 쌓음, 그림자보다 **색조(tonal)** 로 높이 표현 |
| 색 | 시스템 색·의미 색(label, background…)을 API 로 사용, 값 하드코딩 금지 | 키 색 → 톤 팔레트 → **색 역할**(primary, on-primary, surface-container…) |
| 맞춤 | 사용자 설정(글자 크기·대비·강조색)을 따르는 것이 기본 | 배경화면에서 색을 뽑는 **Dynamic color**(안드로이드 12+) |

**같은 점** — 둘 다 시스템 기본 컴포넌트를 먼저 쓰라고 하고, 접근성을 처음부터 넣으라고 하며, 의미 기반 색 이름(역할)을 쓰라고 합니다.
**다른 점** — Apple 은 「플랫폼 관례·사용자 설정 존중」, Material 은 「브랜드 색을 시스템 전체 역할로 펼치는 토큰 체계」가 중심입니다.

<p class="pf-lab pf-all">공통 머리말 — 모든 프롬프트 앞에 붙이기</p>

```text
대상 플랫폼: [iOS / macOS / Android(Material 3) / 웹(Material 3)]
앱 성격: [예: 가계부 앱, 회계 담당자용 업무 도구]
따를 기준: [Apple Human Interface Guidelines 최신판 / Material Design 3 (Expressive 포함)]
규칙: 기준에 공식 수치가 없는 값은 지어내지 말고 「기준 없음 — 제안값」이라고 표시해 줘.
```

## 1. 화면 크기와 레이아웃

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 크기 구분 | **크기 등급**(가로·세로 각각 compact / regular) | 크기 조절되는 창, 전체 화면 | **창 크기 등급**: Compact < 600 · Medium 600–839 · Expanded 840–1199 · Large 1200–1599 · Extra-large ≥ 1600dp (세로: < 480 · 480–899 · ≥ 900) |
| 판단 기준 | 기기·방향이 아니라 **크기 등급**으로 | 창 크기 | 기기가 아니라 **앱이 받은 창 크기**로 |
| 여백 | 시스템 safe area · 레이아웃 마진 · 읽기 폭 가이드 사용 (고정 수치 없음) | 같음 | 여백 Compact 16dp, 그 이상 24dp, 창 사이 간격 24dp (공식 사이트 기준, 현행 확인 권장) |
| 정석 배치 | 공간이 넓어지면 탭 바 → 사이드바 | 사이드바 + 내용, 분할 뷰 | **목록-상세 · 보조 창 · 피드** 3가지 표준 레이아웃 |
| 주의 | 손이 닿는 화면 아래·가운데에 조작 요소 | 창 아래쪽에 중요한 버튼 금지(창이 화면 밖으로 밀릴 수 있음) | 한 줄 본문 약 60자 이내 |

**같은 점** — 「기기 종류」가 아니라 「지금 쓸 수 있는 폭」으로 레이아웃을 바꾸고, 폭이 바뀌어도 기능은 같게 유지합니다.
**다른 점** — Material 은 구간 숫자(600·840…)를 공개하지만 Apple 은 compact/regular 두 단계만 말하고 숫자를 주지 않습니다.

<p class="pf-lab pf-ios">iOS</p>

```text
이 화면을 iPhone 세로(가로 compact)와 iPad(가로 regular) 두 크기 등급으로 설계해 줘. compact 에서는 하단 탭 바 + 한 열 목록, regular 에서는 사이드바 + 목록 + 상세의 분할 뷰로 바꾸고, 기능은 두 등급에서 같게 유지해. safe area 안에만 조작 요소를 두고, 자주 누르는 버튼은 화면 아래 절반에 둬.
```

<p class="pf-lab pf-macos">macOS</p>

```text
크기 조절 가능한 메인 창으로 설계해 줘. 왼쪽 사이드바(접기 가능) + 가운데 목록 + 오른쪽 상세, 각 창의 최소·최대 폭을 정하고 창이 좁아지면 사이드바부터 자동으로 숨겨. 창 아래쪽 가장자리에 중요한 버튼은 두지 마.
```

<p class="pf-lab pf-material">Material 3</p>

```text
창 크기 등급별로 레이아웃을 정의해 줘. Compact(<600dp): 1열 + 하단 Navigation bar, 여백 16dp / Medium(600–839dp): Navigation rail + 1~2열 / Expanded(≥840dp): 목록-상세(list-detail) 2창, 창 사이 24dp. 등급이 바뀌어도 선택 상태를 유지하고, 기기 종류로 분기하지 마.
```

## 2. 터치·클릭 영역

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 기본 크기 | **44×44pt** | 28×28pt | **48×48dp** |
| 최소 크기 | 28×28pt | 20×20pt | 48dp 보다 작게 보여도 누르는 영역은 48dp 유지 (예: 아이콘 버튼 40dp, 체크박스 18dp) |
| 요소 간격 | 테두리 있는 요소 둘레 약 12pt, 테두리 없는 요소 약 24pt | 같음 | — (터치 영역이 겹치지 않게) |
| 포인터 | — | 마우스·트랙패드 기본, **터치 디스플레이 Mac** 은 컨트롤 크기는 그대로 두고 누르는 영역만 키움 | 마우스 등 정밀 포인터는 더 작아도 됨 |

**같은 점** — 눈에 보이는 크기와 **누르는 영역**을 나눠 생각합니다.
**다른 점** — 손가락 기준이 44pt(Apple)와 48dp(Material)로 다르고, macOS 는 포인터 기준이라 훨씬 작습니다.

<p class="pf-lab pf-ios">iOS</p>

```text
모든 버튼·아이콘 버튼·목록 행의 누르는 영역을 44×44pt 이상으로 잡아 줘. 아이콘은 24pt 로 보여도 누르는 영역은 44pt. 테두리 있는 버튼 사이 간격 12pt 이상.
```

<p class="pf-lab pf-macos">macOS</p>

```text
기본 컨트롤은 28×28pt, 아무리 작아도 20×20pt. 도구 막대 아이콘 버튼은 테두리 없이 두되 클릭 영역은 이웃과 이어지게.
```

<p class="pf-lab pf-material">Material 3</p>

```text
모든 조작 요소의 터치 영역을 48×48dp 이상으로. 아이콘 버튼은 40dp 상태 레이어 + 48dp 터치 영역, 체크박스는 18dp 상자 + 40dp 상태 레이어로.
```

## 3. 글자 — 서체와 크기 단계

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 기본 서체 | SF Pro (세리프는 New York) | SF Pro | Roboto (새 킷은 Roboto Flex) |
| 본문 기본 | **Body 17pt** | **Body 13pt** | **Body Large 16/24sp** |
| 최소 | 11pt | 10pt | Label Small 11sp |
| 사용자 글자 크기 | **Dynamic Type** 지원 필수 (xSmall~xxxLarge + 접근성 AX1~AX5) | Dynamic Type 없음 | 시스템 글꼴 크기(sp 단위)로 자동 확대 |
| 확대 목표 | 200% 이상 확대 가능 | — | — |
| 단계 수 | 11단계 | 11단계 | 5역할 × 3크기 = **15단계** ([Expressive] 강조형 15개 추가) |

**크기 단계 나란히** — 같은 줄이 비슷한 역할입니다(크기/줄 높이).

| 역할 | iOS | macOS | Material 3 |
|---|---|---|---|
| 가장 큰 제목 | Large Title 34/41 | Large Title 26/32 | Display Large 57/64 · Medium 45/52 · Small 36/44 |
| 큰 제목 | Title 1 28/34 | Title 1 22/26 | Headline Large 32/40 · Medium 28/36 |
| 중간 제목 | Title 2 22/28 | Title 2 17/22 | Headline Small 24/32 · Title Large 22/28 |
| 작은 제목 | Title 3 20/25 | Title 3 15/20 | Title Medium 16/24 (Medium 500) |
| 강조 본문 | Headline 17/22 Semibold | Headline 13/16 Bold | Title Small 14/20 (Medium) |
| 본문 | Body 17/22 | Body 13/16 | Body Large 16/24 |
| 보조 본문 | Callout 16/21 · Subhead 15/20 | Callout 12/15 · Subheadline 11/14 | Body Medium 14/20 |
| 각주 | Footnote 13/18 | Footnote 10/13 | Body Small 12/16 |
| 캡션·라벨 | Caption 1 12/16 · Caption 2 11/13 | Caption 1·2 10/13 | Label Large 14/20 · Medium 12/16 · Small 11/16 (Medium) |

**같은 점** — 직접 px 를 쓰지 말고 **이름 붙은 글자 단계**를 쓰라고 합니다. 가는 굵기(Thin·Light) 대신 Regular 이상을 권합니다.
**다른 점** — 같은 「본문」이라도 iOS 17 · macOS 13 · Material 16 으로 다르고, Material 버튼 라벨은 Label Large(14, Medium)입니다.

<p class="pf-lab pf-ios">iOS</p>

```text
글자는 iOS 기본 텍스트 스타일만 써 줘: 화면 제목 Large Title(34pt), 목록 행 제목 Body(17pt), 보조 설명 Subhead(15pt), 날짜 Footnote(13pt). 직접 pt 를 지정하지 말고 Dynamic Type 으로 커지게 하고, AX5 크기에서도 잘리지 않도록 가로 배치는 세로로 쌓이게 해.
```

<p class="pf-lab pf-macos">macOS</p>

```text
macOS 텍스트 스타일로: 창 제목은 시스템 제목 막대, 본문·표 셀 Body(13pt), 열 머리 Headline(13pt Bold), 상태 표시줄 Footnote(10pt). 가는 굵기는 쓰지 마.
```

<p class="pf-lab pf-material">Material 3</p>

```text
Material 3 type scale 토큰만 써 줘: 화면 제목 Headline Small(24/32), 카드 제목 Title Medium(16/24, 500), 본문 Body Large(16/24), 보조 Body Medium(14/20), 버튼 Label Large(14/20, 500). 단위는 sp 로, 임의 크기 금지.
```

## 4. 색과 다크 모드

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 색 체계 | 시스템 색 12개(Red·Orange·Yellow·Green·Mint·Teal·Cyan·Blue·Indigo·Purple·Pink·Brown) + 회색 6단계 | 같은 시스템 색 + **동적 색**(labelColor, controlAccentColor, windowBackgroundColor …) | 키 색 5개(primary·secondary·tertiary·neutral·neutral-variant) + error → 톤 팔레트(0~100) |
| 의미 색 | label 4단계, background·groupedBackground 각 3단계, separator, link | labelColor 4단계, 선택·컨트롤·창 배경 색 | **색 역할**: primary / on-primary / primary-container / on-primary-container, surface / surface-container(lowest~highest), outline, inverse, scrim |
| 강조색 | 앱 tint | 사용자 **강조색 설정**을 따름(앱 색은 「다색」 설정일 때만) | Dynamic color(배경화면 기반) 또는 브랜드 색 → Material Theme Builder |
| 다크 모드 | 자동 전환, **앱 자체 밝기 설정 두지 말 것**, 다크에서는 base / elevated 배경 | 같음, 데스크톱 색 물듦(graphite) 고려 | 같은 팔레트의 다른 톤(예: primary 라이트 40 → 다크 80), 순검정 대신 surface 톤 6 |
| 대비 | 17pt 이하 4.5:1, 18pt 이상·굵은 글자 3:1, 사용자 색은 **7:1 목표** | 같음 | 본문 4.5:1, 큰 글자 3:1, 대비 단계(표준·중간·높음) 선택 |
| 금지 | 시스템 색 값을 하드코딩 | 같음 | on-X 가 아닌 색을 X 위에 올리기(예: tertiary-container 글자를 primary-container 위에) |

**같은 점** — 「파랑 #0088FF」가 아니라 「label」「primary」처럼 **의미 이름**으로 색을 지정해야 다크 모드·고대비가 자동으로 맞습니다. 색만으로 정보를 전달하지 않습니다.
**다른 점** — Apple 은 사용자가 정한 강조색·대비를 존중하는 쪽, Material 은 하나의 키 색으로 전체 역할을 계산하는 쪽입니다. Material 의 「container」 개념은 Apple 에 없습니다.

<p class="pf-lab pf-ios">iOS</p>

```text
색은 의미 색 이름으로만 지정해 줘: 배경 systemBackground, 묶음 목록 배경 systemGroupedBackground, 본문 label, 보조 secondaryLabel, 구분선 separator, 강조 앱 tint(파랑 계열). 삭제는 systemRed. 라이트·다크·고대비에서 모두 대비 4.5:1 이상인지 표로 확인하고, 앱 안에 밝기 전환 설정은 넣지 마.
```

<p class="pf-lab pf-macos">macOS</p>

```text
macOS 동적 색으로: 창 배경 windowBackgroundColor, 표 배경 controlBackgroundColor, 교차 행 alternatingContentBackgroundColors, 선택 행 selectedContentBackgroundColor, 강조는 controlAccentColor(사용자 강조색). 값 하드코딩 금지.
```

<p class="pf-lab pf-material">Material 3</p>

```text
브랜드 색 #2F6BFF 를 키 색으로 Material 3 색 역할을 만들어 줘(라이트·다크). 주 버튼 primary/on-primary, 선택 카드 secondary-container/on-secondary-container, 화면 배경 surface, 카드 surface-container-low, 입력칸 테두리 outline. 각 짝의 대비를 표로 보여 주고, 안드로이드 12+ 에서는 dynamic color 를 우선 적용해.
```

## 5. 재질과 높이

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 이름 | **Liquid Glass**(조작 층) + 표준 재질 | Liquid Glass + 용도별 재질(창 뒤 / 창 안 혼합) | **Elevation** 0~5단계 |
| 단계 | 표준 재질 ultraThin · thin · regular · thick | 용도별 | Level 0 = 0dp · 1 = 1 · 2 = 3 · 3 = 6 · 4 = 8 · 5 = 12dp |
| 쓰는 곳 | 탭 바·툴바·사이드바처럼 내용 위에 뜨는 조작 요소에만, **내용 영역에는 금지** | 같음 | 메뉴·내비게이션 바 2, FAB·대화상자·스낵바 3 |
| 표현 | 흐림 + 밝기 조절, 밝은 사진 위 clear 유리에는 35% 어두운 막 | 같음 | 그림자보다 **색조(tonal)**, 다크 모드에서도 색으로 높이 구분 |

**같은 점** — 「위에 떠 있는 것」을 시각적으로 구분합니다.
**다른 점** — Apple 은 반투명 유리, Material 은 단계별 표면 색(surface-container)과 약한 그림자입니다. Liquid Glass 를 카드·목록 같은 내용에 쓰는 것은 HIG 위반입니다.

<p class="pf-lab pf-ios">iOS</p>

```text
하단 탭 바와 상단 툴바만 Liquid Glass(regular) 로, 목록·카드 같은 내용은 불투명 배경으로 해 줘. 툴바 아래 내용이 비칠 때는 단색 배경 대신 scroll edge effect 를 써.
```

<p class="pf-lab pf-macos">macOS</p>

```text
사이드바와 도구 막대는 시스템 재질에 맡기고, 내용 영역 배경은 windowBackgroundColor. 사용자 정의 배경은 약간 투명하게 남겨 데스크톱 색 물듦이 보이게.
```

<p class="pf-lab pf-material">Material 3</p>

```text
높이는 토큰으로: 기본 카드 Level 0(surface-container-low), 떠 있는 카드 Level 1, 메뉴 Level 2, FAB·대화상자 Level 3. 그림자보다 surface-container 색 단계로 구분해 줘.
```

## 6. 모서리 모양

| 항목 | iOS · macOS | Material 3 |
|---|---|---|
| 규칙 | **동심(concentric)** — 막대 안 버튼·입력칸의 모서리는 바깥 막대 모서리와 같은 중심의 곡선 | **모서리 단계 토큰** |
| 수치 | 공식 수치 없음 (앱 아이콘은 시스템이 둥근 사각형으로 자름) | None 0 · Extra-small 4 · Small 8 · Medium 12 · Large 16 · [Expressive] Large-increased 20 · Extra-large 28 · [Expressive] 32 · 48 · Full(알약) |
| 컴포넌트 | 시스템 컴포넌트 기본값 사용 | 버튼·검색 막대·스위치 Full, 메뉴·스낵바 4, 칩 8, 카드 12, FAB 16, 대화상자·날짜 선택기 28 |

<p class="pf-lab pf-iosmacos">iOS · macOS</p>

```text
모서리 반지름은 숫자로 정하지 말고 시스템 컴포넌트 기본값을 써 줘. 사용자 정의 카드가 꼭 필요하면 바깥 컨테이너와 동심이 되게 안쪽 반지름 = 바깥 반지름 − 안쪽 여백 으로 계산해.
```

<p class="pf-lab pf-material">Material 3</p>

```text
shape 토큰으로: 버튼 full, 칩 small(8dp), 카드 medium(12dp), FAB large(16dp), 대화상자 extra-large(28dp), 메뉴 extra-small(4dp). [Expressive 사용 시] 누르면 둥근 모양 → 각진 모양으로 바뀌는 shape morph 를 주 버튼에만.
```

## 7. 아이콘

| 항목 | iOS · macOS | Material 3 |
|---|---|---|
| 아이콘 세트 | **SF Symbols** (수천 개, SF 글자와 정렬) | **Material Symbols** (가변 글꼴) |
| 조절 | 굵기 9단계(글자 굵기와 맞춤) · 크기 3단계(small·medium·large) | 축 4개: Fill 0–1 · Weight 100–700 · Grade −25~200 · Optical size 20–48 |
| 스타일 | 렌더링 4가지: Monochrome · Hierarchical · Palette · Multicolor (+ 그라데이션) | Outlined · Rounded · Sharp |
| 기본 크기 | 텍스트 크기에 맞춰 자동 | 24dp (버튼·칩 안 18dp) |
| 채움 | 탭 바·스와이프 동작·선택 상태는 채움, 글자 옆은 외곽선 | 선택된 내비게이션 항목은 채움 ([Expressive] 아이콘 버튼 기본 채움) |
| 앱 아이콘 | 1024×1024px 하나, 여러 층(Icon Composer), 시스템이 광택·그림자 추가 — **직접 그림자·광택 금지** | 안드로이드 적응형 아이콘(별도 규격) |

<p class="pf-lab pf-ios">iOS</p>

```text
아이콘은 SF Symbols 로: 추가 plus, 공유 square.and.arrow.up, 삭제 trash, 더보기 ellipsis, 완료 checkmark. 탭 바는 채움(fill) 변형, 목록 글자 옆은 외곽선, 굵기는 옆 글자 굵기와 같게. 아이콘만 있는 버튼에는 접근성 라벨.
```

<p class="pf-lab pf-macos">macOS</p>

```text
도구 막대 아이콘은 테두리 없는 SF Symbols, 렌더링은 Monochrome, 크기 medium. 모든 도구 막대 동작은 메뉴 막대에도 같은 이름으로 넣어 줘.
```

<p class="pf-lab pf-material">Material 3</p>

```text
Material Symbols Rounded, weight 400, optical size 24, 기본 Fill 0, 선택된 내비게이션 항목만 Fill 1. 버튼 안 아이콘은 18dp. 아이콘 버튼에는 contentDescription(역할 말고 목적: 「보내기」).
```

## 8. 내비게이션

| 역할 | iOS | macOS | Material 3 |
|---|---|---|---|
| 최상위 이동(좁은 화면) | **탭 바** — 하단 Liquid Glass, 스크롤 시 작아짐, 끝에 검색 탭 가능. 이동 전용(동작 금지), 탭 숨기기·비활성 금지, 한 단어 라벨 | — (탭 바 없음) | **Navigation bar** — 3~5개, 항상 라벨 표시. 기본 80dp / [Expressive] 64dp |
| 최상위 이동(넓은 화면) | iPad: 탭 바 ↔ 사이드바 전환 | **사이드바** — 계층 2단계까지 | **Navigation rail** 80dp 폭 / [Expressive] 펼친 rail 이 Navigation drawer(360dp) 를 대체 |
| 화면 제목·뒤로 | **툴바**(「내비게이션 바」라고도 함) — 앞쪽: 뒤로·제목 / 가운데 / 뒤쪽: 주 동작. 묶음 3개 이하, 제목 15자 이내, 큰 제목은 스크롤 시 작아짐 | 창 제목 막대와 합쳐진 툴바, 사용자 맞춤 지원 | **App bar**(옛 Top app bar) — Small 64dp, Medium 112, Large 152 / [Expressive] flexible·검색 app bar |
| 화면 안 하위 보기 | 세그먼트 컨트롤 | **탭 뷰**(6개 이하) | **Tabs** — Primary / Secondary |
| 명령 모음 | — | **메뉴 막대**(24pt) — 앱·파일·편집·형식·보기·…·윈도우·도움말 순서, 모든 명령 포함 | [Expressive] Docked toolbar(옛 Bottom app bar) · Floating toolbar |
| 주 동작 단추 | 툴바 뒤쪽 prominent 버튼 하나 | 툴바·기본 버튼 | **FAB** — 화면당 하나, 긍정적 동작만 |

**같은 점** — 좁은 화면은 아래쪽 최상위 이동, 넓은 화면은 옆쪽 이동으로 바꿉니다. 이동과 동작을 섞지 않습니다.
**다른 점** — macOS 는 **메뉴 막대가 모든 명령의 집**이고 탭 바가 없습니다. Material 은 FAB 이 주 동작을 맡고, Apple 은 툴바의 강조 버튼이 맡습니다.

<p class="pf-lab pf-ios">iOS</p>

```text
최상위 화면 4개(홈·거래·통계·설정)를 하단 탭 바로, 아이콘은 SF Symbols 채움형, 라벨은 한 단어. 탭 안 화면은 툴바: 앞쪽 뒤로 버튼(글자 「뒤로」 없이 기본 모양), 제목은 15자 이내 Large Title(스크롤 시 작아짐), 뒤쪽에 주 동작 「추가」 하나만 prominent 스타일. 탭 바에는 동작 버튼을 넣지 마.
```

<p class="pf-lab pf-macos">macOS</p>

```text
왼쪽 사이드바(섹션 2단계까지, 접기 가능)로 이동, 창 위 통합 툴바(뒤쪽에 검색·추가), 메뉴 막대는 앱 이름·파일·편집·보기·윈도우·도움말 표준 순서. 툴바와 사이드바의 모든 동작을 메뉴 막대 명령과 단축키로도 제공해 줘.
```

<p class="pf-lab pf-material">Material 3</p>

```text
Compact 에서는 Navigation bar(목적지 4개, 라벨 항상 표시, 선택 항목은 채움 아이콘 + 알약 표시기), Medium 이상은 Navigation rail 로 바꿔. 상단은 Small app bar(64dp), 화면의 주 동작은 오른쪽 아래 FAB 하나(「새 거래」). 삭제 같은 파괴적 동작은 FAB 에 두지 마.
```

## 9. 버튼

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 종류 | 스타일(prominent 등) × 역할(Normal · **Primary** · Cancel · **Destructive**) | **Push button**(기본, 창을 여는 버튼은 끝에 「…」) · Square · **Help(?)** · Image | **Filled** · **Filled tonal** · **Outlined** · **Text** · **Elevated** (+ FAB · Icon button) |
| 강조 | 가장 가능성 높은 동작에 prominent, **한 화면 1~2개** | 기본(default) 버튼은 Return 키 | 강조 순서 FAB > Filled > Tonal > Outlined/Elevated > Text, **영역당 Filled 하나** |
| 크기 | 누르는 영역 ≥ 44pt, 크기 말고 **스타일로** 구분 | 28pt | 높이 40dp / [Expressive] XS 32 · S 40 · M 56 · L 96 · XL 136dp |
| 파괴적 동작 | 빨강(Destructive), **Primary 역할 금지** | 같음 | error 색, FAB 금지 |
| 라벨 | 동사로 시작, Title 대문자 규칙 | 같음 | 동사, 문장형 대소문자(전부 대문자 X) |
| 새 컴포넌트 | — | — | [Expressive] Button group(세그먼트 버튼 대체) · Split button |

<p class="pf-lab pf-ios">iOS</p>

```text
하단에 버튼 두 개: 주 동작 「저장」은 prominent 스타일(강조색 배경), 「취소」는 일반 스타일. 크기는 같게 두고 스타일로만 구분해. 삭제는 목록 아래 별도 Destructive 버튼(빨강)으로, 누르면 확인 action sheet.
```

<p class="pf-lab pf-macos">macOS</p>

```text
대화상자 오른쪽 아래에 「취소」 Push button, 그 오른쪽 「저장」은 기본(default) 버튼(강조색, Return 키). 다른 창을 여는 「옵션…」 버튼은 끝에 말줄임표. 왼쪽 아래 Help(?) 버튼 하나.
```

<p class="pf-lab pf-material">Material 3</p>

```text
화면 아래 동작: 「저장」 Filled button, 「임시 저장」 Outlined button, 「취소」 Text button. 높이 40dp, 모서리 full, 라벨 Label Large. 한 영역에 Filled 는 하나만. [Expressive] 주 동작은 M(56dp) 크기, 눌렀을 때 모양 바뀜.
```

## 10. 입력 칸

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 종류 | Text field, Secure field | Text field, **Combo box**(입력 + 목록) | **Filled** / **Outlined** text field |
| 크기 | 기대 입력 길이에 맞춤 | 같음 | 최소 높이 56dp, 최소 폭 280dp |
| 라벨 | 플레이스홀더로 목적 안내 | 같음 | **떠 있는 라벨**(입력하면 위로 작아짐), 플레이스홀더만 쓰지 말 것 |
| 보조 | 오른쪽 끝 **지우기(Clear) 버튼**, 알맞은 키보드 종류 | 잘린 글자 툴팁 | 보조 문구·글자 수·오류 문구는 칸 아래(Body Small) |
| 검증 | 알맞을 때 검증, 숫자는 포매터 | 같음 | 오류는 색 + 아래 문구, 필수 표시 |

**다른 점** — Apple 은 플레이스홀더 힌트를 쓰라고 하지만 Material 은 **항상 보이는 라벨**을 강조합니다. 웹 접근성까지 생각하면 라벨을 따로 두는 쪽이 안전합니다.

<p class="pf-lab pf-ios">iOS</p>

```text
이메일 칸: 플레이스홀더 「name@example.com」, 키보드 종류 email, 오른쪽 끝 지우기 버튼, 자동 대문자 끔. 비밀번호는 Secure field. 칸 사이 간격은 같게, Tab/다음 키 순서는 위에서 아래로.
```

<p class="pf-lab pf-macos">macOS</p>

```text
거래처 칸은 Combo box(직접 입력 + 최근 거래처 목록), 금액 칸은 숫자 포매터로 천 단위 쉼표, 긴 값이 잘리면 툴팁으로 전체 보이기.
```

<p class="pf-lab pf-material">Material 3</p>

```text
Outlined text field, 라벨 「이메일」(떠 있는 라벨), 보조 문구 「회사 메일을 입력하세요」, 오류 시 테두리 error 색 + 아래 「이메일 형식이 아니에요」, 높이 56dp 이상. 플레이스홀더만으로 라벨을 대신하지 마.
```

## 11. 선택 컨트롤

| 역할 | iOS | macOS | Material 3 |
|---|---|---|---|
| 켜고 끄기 | **Switch** — 목록 행 안에서만 | Switch(강조 설정), mini switch | **Switch** — 즉시 적용(저장 단계 없음), 트랙 52×32dp |
| 여러 개 고르기 | (목록 체크 표시) | **Checkbox** — 빈칸·체크·대시(일부) | **Checkbox** — 18dp, 일부 선택 상태 |
| 하나 고르기 | Picker / 메뉴 | **Radio button** — 약 5개 넘으면 Pop-up button | **Radio button** — 선택지를 모두 보여야 할 때 |
| 보기 전환 | **Segmented control** — iPhone 약 5개, 넓은 화면 5~7개, 라벨은 명사 | 메인 창 보기 전환은 탭 뷰 | **Segmented button** 2~5개 / [Expressive] Connected button group 으로 대체 |
| 칩 | 토큰(검색 필터) | 토큰 | **Chips** — Assist · Filter · Input · Suggestion (32dp) |
| 날짜 | Date picker — Compact · Inline · Wheels | NSDatePicker | Date picker — Docked · Modal · 직접 입력 |

<p class="pf-lab pf-ios">iOS</p>

```text
설정 화면은 묶음 목록(inset grouped), 「알림 받기」는 행 오른쪽 Switch. 기간 선택 「일·주·월」은 Segmented control(3개, 명사 라벨). 날짜는 Compact date picker(누르면 달력).
```

<p class="pf-lab pf-macos">macOS</p>

```text
환경설정 창: 「시작 시 열기」 Checkbox, 정렬 기준 3개는 Radio button, 통화 선택(20개)은 Pop-up button. 컨트롤은 모두 창 본문에.
```

<p class="pf-lab pf-material">Material 3</p>

```text
필터는 Filter chip 그룹(다중 선택, 선택 시 체크 아이콘), 「알림」은 Switch(즉시 적용), 보기 방식 「목록·카드」는 Segmented button 2개 [Expressive 사용 시 Connected button group], 날짜는 Modal date picker.
```

## 12. 목록과 표

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 기본 | 목록(List) — 스와이프 동작(삭제·보관), 편집 모드(선택·순서) | **표**(여러 열) — 열 머리 눌러 정렬, 열 폭 조절, 교차 행 색, 계층은 **Outline view** | **Lists** — 1줄 56dp · 2줄 72dp · 3줄 88dp |
| 선택 | 선택 피드백 | 선택 행 강조 유지 | 선택 상태는 색(container) |
| 정보 버튼 | ⓘ 는 행 상세 보기에만 | — | 앞쪽 아바타 40dp, 이미지 56dp, 아이콘 24dp |
| 카드 | — | — | **Cards** — Elevated · Filled · Outlined, 모서리 12dp |

<p class="pf-lab pf-ios">iOS</p>

```text
거래 목록: 행마다 제목(Body)·보조(Subhead)·오른쪽 금액, 왼쪽으로 밀면 「삭제」(빨강)·「보관」, 오른쪽 위 「편집」으로 여러 행 선택. 행 높이는 Dynamic Type 에 따라 늘어나게.
```

<p class="pf-lab pf-macos">macOS</p>

```text
거래 표: 열 날짜·거래처·금액·상태, 열 머리 클릭 정렬(▲▼ 표시), 열 폭 조절, 교차 행 색, 행 더블클릭으로 상세 창, 우클릭 컨텍스트 메뉴.
```

<p class="pf-lab pf-material">Material 3</p>

```text
2줄 List item(72dp): 앞쪽 아바타 40dp, 제목 Body Large, 보조 Body Medium, 뒤쪽 금액(Label Large). 항목 사이 구분선 없이 8dp 간격, 누르면 상태 레이어 10%.
```

## 13. 검색

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 위치 | 탭 바의 **검색 탭** / 툴바(공간이 있으면 **아래쪽** 우선) / 목록 위 인라인 | 툴바 **뒤쪽 끝**, 사이드바 위(걸러 보기) | **Search bar**(56dp, 알약) → 누르면 **Search view**(전체 화면 또는 도킹) |
| 기능 | 입력하면서 검색, 제안, **범위 막대**(scope), 토큰(필터 칩) | 같음 | 최근 검색·제안 |
| 플레이스홀더 | 무엇을 찾을 수 있는지 | 같음 | 같음 |

<p class="pf-lab pf-ios">iOS</p>

```text
거래 화면 하단 툴바에 검색 칸(플레이스홀더 「거래처·메모 검색」), 입력하면서 결과 갱신, 위에 범위 막대 「전체·수입·지출」, 고른 거래처는 토큰으로 칸 안에 표시.
```

<p class="pf-lab pf-macos">macOS</p>

```text
창 툴바 오른쪽 끝에 검색 칸(⌘F 로 포커스), 사이드바 맨 위에 걸러 보기 칸. 창이 좁아지면 검색 칸이 아이콘으로 접히게.
```

<p class="pf-lab pf-material">Material 3</p>

```text
상단 Search bar(56dp, full 모서리, 앞쪽 검색 아이콘, 뒤쪽 프로필 아바타). 누르면 Compact 에서는 전체 화면 Search view(최근 검색 5개 + 제안), Expanded 에서는 도킹형.
```

## 14. 대화상자 · 시트 · 메뉴

| 역할 | iOS | macOS | Material 3 |
|---|---|---|---|
| 꼭 알려야 할 결정 | **Alert** — 버튼 3개 이하, 제목 2줄 이내, 「OK」 피하기, 기본 버튼은 뒤쪽(가로)·위(세로), 취소는 앞·아래 | Alert — 아이콘·숨김 체크박스·도움말 가능, Esc/⌘. 로 취소 | **Dialog**(Basic) — 모서리 28dp, 동작 2개 이하, 확인 동작이 끝쪽, 남용 금지 |
| 사용자가 시작한 동작의 선택지 | **Action sheet**(삭제 등) | 메뉴 | 메뉴 또는 Bottom sheet |
| 범위가 정해진 작업 | **Sheet** — large/medium 높이, 손잡이, 쓸어내려 닫기, 「취소·완료·뒤로」 셋을 한꺼번에 두지 않기 | Sheet — 부모 창 위 카드, 항상 모달, 반복 입력은 Panel | **Bottom sheet**(Standard/Modal, 손잡이 32×4dp) · 큰 화면은 Side sheet · 복잡한 일은 Full-screen dialog |
| 작은 부가 정보 | **Popover** — compact 폭에서는 피함, 경고에 쓰지 않기 | Popover(떼어 내면 Panel) | **Tooltip** — Plain / Rich |
| 명령 목록 | **Menu** — 하위 메뉴 1단계, 레이아웃 small(아이콘 4)·medium(3)·large(목록) | 메뉴 막대 메뉴(안 되는 항목은 **비활성**) | **Menu** — 모서리 4dp, 항목 48dp |
| 길게 누르기·우클릭 | **Context menu** — 안 되는 항목은 **숨김**, 미리보기 | Contextual menu | Menu |

**같은 점** — 대화상자는 꼭 필요할 때만, 하나씩만 띄웁니다. 파괴적 동작에는 취소를 함께 둡니다.
**다른 점** — Apple 은 Alert(경고)와 Action sheet(선택지)를 구분하고, Material 은 Dialog 하나에 Bottom sheet·Menu 로 나눕니다. 메뉴 막대는 안 되는 항목을 **비활성**, 컨텍스트 메뉴는 **숨김**입니다.

<p class="pf-lab pf-ios">iOS</p>

```text
「삭제」를 누르면 Action sheet: 「거래 삭제」(Destructive, 빨강) + 「취소」. 저장하지 않고 나가면 Alert: 제목 「변경 사항을 버릴까요?」, 버튼 「버리기」(Destructive)·「계속 편집」. 새 거래 입력은 Sheet(medium → large), 왼쪽 위 「취소」, 오른쪽 위 「추가」.
```

<p class="pf-lab pf-macos">macOS</p>

```text
저장 확인은 창에 붙는 Sheet, 버튼 오른쪽 아래 「저장」(기본)·「취소」, 왼쪽 「저장 안 함」. 「다시 묻지 않기」 체크박스. Esc 로 취소.
```

<p class="pf-lab pf-material">Material 3</p>

```text
삭제 확인 Basic dialog: 제목 「거래를 삭제할까요?」, 본문 한 줄, 동작 Text button 「취소」 · 「삭제」(끝쪽). 정렬 옵션은 Modal bottom sheet(손잡이 포함). 대화상자 위에 대화상자를 겹치지 마.
```

## 15. 진행과 로딩

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 종류 | **확정형**(막대·원) / **불확정형**(activity indicator) | 막대 / 스피너(배경 작업, 라벨 없이) | **Linear**(4dp) · **Circular**(48dp) — 확정/불확정, [Expressive] 두꺼운 8dp·물결 모양, **Loading indicator**(5초 이내 대기) |
| 규칙 | 확정형 우선, 정확하게(5초에 90% 후 5분에 10% 금지), 멈춰 보이지 않게, 취소 허용 | 같음 | 같음 |
| 새로고침 | **당겨서 새로고침**(refresh control) + 자동 갱신 | — | 당겨서 새로고침 |
| 첫 화면 | Launch screen — 첫 화면과 거의 같게, **글자·광고 금지** | 없음 | 스플래시(안드로이드 시스템) |

<p class="pf-lab pf-ios">iOS</p>

```text
목록은 당겨서 새로고침, 처음 불러올 때는 행 모양 자리 표시. 파일 업로드는 확정형 진행 막대 + 「3/10」 + 취소 버튼. 짧은 대기(2초 미만)는 버튼 안 activity indicator.
```

<p class="pf-lab pf-macos">macOS</p>

```text
동기화는 창 아래 상태 영역에 작은 스피너(라벨 없음), 내보내기는 진행 막대가 있는 Sheet + 「취소」.
```

<p class="pf-lab pf-material">Material 3</p>

```text
업로드는 Linear progress indicator(확정형), 5초 미만 대기는 Loading indicator [Expressive] 또는 불확정 Circular, 목록은 당겨서 새로고침.
```

## 16. 피드백과 알림

| 항목 | iOS · macOS | Material 3 |
|---|---|---|
| 짧은 결과 알림 | 공식 컴포넌트 없음 — 화면 안 상태로 통합하라고 권장 | **Snackbar** — 아래쪽, 한 번에 하나, 동작 1개, Short 4초 · Long 10초 · 계속 |
| 오류 | 꼭 필요하고 행동이 필요할 때만 Alert | Dialog 또는 칸 아래 오류 문구 |
| 시스템 알림 | 동의 필수, 배너·배지·알림 센터, 동작 버튼 4개 이하, 앱 이름·아이콘 넣지 않기, 오류를 알림으로 보내지 않기 | 안드로이드 알림 |
| 배지 | 빨간 타원 + 흰 숫자, 읽지 않은 수만 | **Badge** — Small 6dp 점, Large 16dp 숫자 |

**다른 점** — Material 의 스낵바·토스트에 해당하는 공식 iOS 컴포넌트는 없습니다. iOS 앱에서 「토스트」를 원하면 화면 안 상태 표시나 짧은 배너로 구현하고, 정보를 그것에만 의존하지 않게 합니다.

<p class="pf-lab pf-ios">iOS</p>

```text
저장 성공은 별도 팝업 대신 버튼 자리에 「저장됨 ✓」 1.5초 표시 + 성공 햅틱(Notification Success). 동기화 실패는 목록 위 인라인 배너(다시 시도 버튼). 시스템 알림은 처음 사용 흐름에서 이유를 설명한 뒤 권한 요청.
```

<p class="pf-lab pf-material">Material 3</p>

```text
삭제 후 Snackbar 「거래를 삭제했어요」 + 동작 「실행 취소」, 길이 Long. FAB·Navigation bar 위에 뜨게, 한 번에 하나만. 탭 아이콘의 읽지 않은 수는 Large badge.
```

## 17. 움직임

| 항목 | iOS · macOS | Material 3 |
|---|---|---|
| 원칙 | 목적이 있을 때만, **선택 사항**(정보를 움직임만으로 전달하지 않기), 짧고 정확하게, 자주 하는 조작에는 피하기 | 의미 있는 전환, 진입은 감속·퇴장은 가속, 퇴장이 진입보다 짧게 |
| 수치 | 공식 수치 없음 (시스템 애니메이션·SF Symbols 애니메이션 사용) | 길이 토큰 Short 50–200 · Medium 250–400 · Long 450–600 · Extra-long 700–1000ms / 곡선 Emphasized decelerate (0.05, 0.7, 0.1, 1) · Standard (0.2, 0, 0, 1) |
| 스프링 | 시스템 스프링 | [Expressive] Spatial(위치·크기, 튐 허용) · Effects(색·투명도, 튐 없음), 각각 fast·default·slow |
| 움직임 줄이기 | **Reduce Motion** 켜면 튐 줄이기, 깊이 이동 → 페이드 | 시스템 애니메이션 배율 따르기 |

<p class="pf-lab pf-ios">iOS</p>

```text
화면 전환은 시스템 기본 push, 카드 펼침은 시스템 스프링. Reduce Motion 이 켜져 있으면 확대·이동 대신 페이드로 바꾸고, 반복 조작(목록 스크롤, 탭 전환)에는 장식 애니메이션을 넣지 마.
```

<p class="pf-lab pf-material">Material 3</p>

```text
패널 진입 medium2(300ms) + emphasized decelerate, 퇴장 short4(200ms) + emphasized accelerate. [Expressive] 버튼 눌림은 spatial fast 스프링, 색 변화는 effects default. 시스템 애니메이션 끄기 설정을 따르게.
```

## 18. 햅틱 · 제스처 · 키보드

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 햅틱 | Notification(성공·경고·오류) · Impact(가벼움~무거움) · Selection(값 바뀔 때), 남용 금지 | 포스 터치 트랙패드: 정렬 · 단계 변경 · 일반 | 안드로이드 햅틱 상수(시스템) |
| 제스처 | 탭·스와이프·끌기·길게 누르기·두 번 탭·핀치·회전, 세 손가락 쓸기로 실행 취소 | 트랙패드 + **터치 디스플레이 Mac**(탭=선택, 길게 누르기=컨텍스트 메뉴) | 누르기·길게 누르기·끌기·스와이프, 당기면 늘어나는 오버스크롤 |
| 사용자 제스처 | 꼭 필요할 때만, 시스템 제스처와 충돌 금지, **유일한 방법으로 두지 않기** | 같음 | 같음 |
| 키보드 | 하드웨어 키보드 단축키(iPad) | 표준 단축키(⌘N·⌘S·⌘F·⌘W·⌘Z…), 보조키 순서 **Control · Option · Shift · Command**, 자주 쓰는 명령만 사용자 단축키 | 키보드 포커스 순서, 포커스 표시 |

<p class="pf-lab pf-ios">iOS</p>

```text
목록 행 스와이프 삭제(왼쪽), 저장 성공 시 Notification Success 햅틱, 피커 값 바뀔 때 Selection 햅틱. 길게 누르기 컨텍스트 메뉴의 모든 기능은 화면 버튼으로도 할 수 있게.
```

<p class="pf-lab pf-macos">macOS</p>

```text
표준 단축키 지원: 새 거래 ⌘N, 저장 ⌘S, 찾기 ⌘F, 삭제 ⌘⌫, 설정 ⌘,. 사용자 단축키는 「대사 실행 ⌃⌥R」 하나만 추가하고 표준 단축키를 바꾸지 마. 터치 디스플레이에서도 같은 크기로 쓸 수 있게 누르는 영역만 넓혀.
```

<p class="pf-lab pf-material">Material 3</p>

```text
목록 항목 스와이프로 보관, 길게 누르면 다중 선택 모드. 키보드 Tab 순서는 화면 읽는 순서대로, 포커스는 상태 레이어 10% + 포커스 링.
```

## 19. 접근성

| 항목 | iOS · macOS | Material 3 |
|---|---|---|
| 화면 낭독 | **VoiceOver** — 모든 주요 요소에 라벨, 장식 이미지는 숨김, 제목으로 이동, 화면 변화 알림 | **TalkBack** — contentDescription: 목적을 말하고 역할 이름(「버튼」)은 빼기, 장식은 null |
| 글자 | Dynamic Type, 200% 확대 | sp 단위 확대 |
| 대비 | 4.5:1 / 3:1, 사용자 색 7:1 목표, **Increase Contrast** 대응 | 4.5:1 / 3:1, 대비 단계(표준·중간·높음) |
| 움직임·시간 | Reduce Motion, 자동으로 사라지는 화면 피하기, 깜박임 줄이기 | 스낵바 시간은 접근성 시간 설정만큼 늘어남 |
| 기타 | Voice Control·Switch Control·Full Keyboard Access, 되돌리기 어려운 동작은 두 번 확인(Assistive Access) | 터치 48dp, 포커스 순서 |

<p class="pf-lab pf-ios">iOS</p>

```text
모든 아이콘 버튼에 VoiceOver 라벨(예: 「거래 추가」), 차트에는 요약 설명, 장식 이미지는 숨김. Dynamic Type AX5 에서 레이아웃 깨짐 확인, Increase Contrast·Reduce Motion·Reduce Transparency 켠 상태 화면도 함께 설계해 줘.
```

<p class="pf-lab pf-material">Material 3</p>

```text
아이콘 버튼 contentDescription 은 목적으로(「보내기」, 「보내기 버튼」 아님), 목록 항목마다 서로 다른 설명, 장식 아이콘은 null. 글자는 sp, 대비는 높음 단계에서도 확인.
```

## 20. 문구 쓰기

| 항목 | Apple HIG | Material 3 |
|---|---|---|
| 목소리 | 앱 성격에 맞는 하나의 목소리 + 상황에 따른 어조 | 명확·간결·유용 |
| 버튼 | 동사, 귀여운 말보다 「보내기」, 「여기를 클릭」 금지 | 동사로 시작, 「확인」보다 구체적 동사 |
| 대소문자(영어) | Title / Sentence 중 요소별로 정해 일관되게 | Sentence case (M2 의 전부 대문자 버튼 폐지) |
| 인칭 | 「내/당신의」 최소화, **「우리」 피하기** | 「you」 사용 |
| 오류 | 고치는 방법을 말하기(「8자 이상 비밀번호를 고르세요」) | 무슨 일이 생겼고 어떻게 고치는지, 사용자 탓하지 않기 |
| 빈 화면 | 다음에 할 일을 보여 주기 | 같음 |

<p class="pf-lab pf-all">공통</p>

```text
화면 문구를 다시 써 줘. 버튼은 동사(「저장」「보내기」), 「확인」「OK」는 정보만 알릴 때만. 오류는 「무엇이 잘못됐는지 + 고치는 방법」(예: 「비밀번호는 8자 이상이어야 해요」). 빈 화면에는 다음 행동 버튼 하나. iOS 는 「우리」라는 표현을 쓰지 말고, Material 은 영어 라벨을 Sentence case 로.
```

## 21. 처음 실행과 온보딩

| 항목 | Apple HIG | Material 3 |
|---|---|---|
| 원칙 | 쓰면서 배우는 것이 가장 좋음, 온보딩은 빠르고 **건너뛸 수 있게**, 긴 흐름보다 그 자리 팁 | (공식 페이지 내용 미확인 — 일반 관례: 짧게, 건너뛰기) |
| 권한 | 필요한 순간에 이유와 함께 요청 | 필요한 순간에 요청 |
| 금지 | 라이선스 문구, 큰 다운로드로 막기, 써 보기 전 평가·구매 요청 | — |

<p class="pf-lab pf-ios">iOS</p>

```text
첫 실행: Launch screen 은 첫 화면과 같은 빈 틀(글자·로고 광고 없음) → 바로 홈. 온보딩 3장(건너뛰기 버튼 항상 표시), 알림 권한은 첫 거래를 저장한 직후 이유 한 줄과 함께 요청.
```

<p class="pf-lab pf-material">Material 3</p>

```text
첫 실행: 시스템 스플래시 → 홈의 빈 화면 안내(일러스트 + 「첫 거래 추가」 Filled button). 위치 권한은 지도 화면을 처음 열 때 요청.
```

## 22. 한 화면을 세 플랫폼으로

같은 기획을 플랫폼별로 바꿔 달라고 할 때 쓰는 종합 프롬프트입니다.

```text
아래 기능을 iOS · macOS · Material 3(안드로이드) 세 플랫폼으로 각각 설계해 줘. 각 플랫폼의 공식 가이드라인(Apple HIG 최신판 / Material Design 3)을 따르고, 공식 수치가 없는 값은 「기준 없음 — 제안값」이라고 표시해.

기능: [예: 거래 목록 보기 · 검색 · 새 거래 추가 · 삭제]

플랫폼마다 아래 순서로 정리해 줘.
1) 내비게이션: (iOS 탭 바·툴바 / macOS 사이드바·툴바·메뉴 막대 / M3 Navigation bar·rail·app bar·FAB)
2) 레이아웃: 크기 등급·창 크기별 변화
3) 컴포넌트 표: | 역할 | 컴포넌트 이름(공식 영문) | 크기·스타일 토큰 | 상태 |
4) 글자 단계·색 이름(의미 색 / 색 역할)
5) 확인·삭제·오류 흐름(Alert·Action sheet·Sheet / Dialog·Bottom sheet·Snackbar)
6) 접근성(VoiceOver·Dynamic Type / TalkBack·sp), 터치 영역(44pt / 48dp)
마지막에 세 플랫폼이 다르게 처리한 부분만 모아 비교표로 보여 줘.
```

---

<small>이 쪽은 Apple 「Human Interface Guidelines」(<a href="https://developer.apple.com/design/human-interface-guidelines/" target="_blank" rel="noopener">developer.apple.com</a>, 2026년 12월 확인)와 Google 「Material Design 3」(<a href="https://m3.material.io/" target="_blank" rel="noopener">m3.material.io</a>) 및 Material 공식 토큰(material-web, Jetpack Compose Material3, Android Developers 문서)을 Design Board 가 조사해 한국어로 요약·비교한 것입니다. 원문을 옮긴 것이 아니며, 수치는 공식 문서·토큰에 있는 값만 적었습니다. Apple, iOS, macOS, SF Symbols, Liquid Glass 는 Apple Inc. 의, Android, Material Design, Roboto 는 Google LLC 의 상표입니다. 가이드라인은 자주 바뀌므로 실제 적용 전에 원문을 확인하세요.</small>
