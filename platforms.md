# 플랫폼 가이드 — iOS · macOS · Material 3 · Android 나란히 보기

Apple **Human Interface Guidelines**(iOS·macOS)와 Google **Material Design 3**(안드로이드·웹), 그리고 Google 의 **Android 디자인 가이드(모바일)** 를 항목별로 나란히 놓았습니다. 표에서 **같은 줄은 같은 역할**이므로 가로로 읽으면 차이가 보입니다. 항목마다 AI 에게 그대로 붙여 넣을 **프롬프트 예시**를 플랫폼별로 붙였습니다.

- 기준 시점: HIG 는 2026년 12월 공개본(Liquid Glass 디자인 포함), Material 3 는 2025년 **M3 Expressive** 확장까지 포함했습니다. Expressive 에서 바뀐 값은 <b>[Expressive]</b> 로 표시했습니다.
- 단위: Apple 은 **pt**, Material 은 **dp**(웹에서는 둘 다 대략 CSS px 1개로 보면 됩니다).
- **Material 3 와 Android 는 같지 않습니다.** Material 3 는 컴포넌트·색·글자 체계(안드로이드와 웹 공용)이고, Android 디자인 가이드는 그 위에 **OS 가 맡는 부분** — 시스템 바·가장자리까지 그리기, 시스템 뒤로 가기와 예측형 뒤로, 알림·위젯·앱 아이콘·스플래시, 폴더블 자세, 권한·공유·설정 관례 — 을 더합니다. 그래서 각 항목의 Material 3 프롬프트 뒤에 **Android 에서 더할 점**과 Android 프롬프트를 붙였고, Material 3 에 아예 없는 것은 [22. Android 만의 항목](#22-android-만의-항목)에 모았습니다.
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
대상 플랫폼: [iOS / macOS / Android 앱 / 웹(Material 3)]
앱 성격: [예: 가계부 앱, 회계 담당자용 업무 도구]
따를 기준: [Apple Human Interface Guidelines 최신판 / Material Design 3 (Expressive 포함) / Android 디자인 가이드(developer.android.com/design/ui/mobile)]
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

**Android 에서 더할 점**

- 단위: 배치는 **dp**, 글자는 **sp**(사용자 글꼴 설정을 따름). 비트맵은 밀도별로 — mdpi ×1 · hdpi ×1.5 · xhdpi ×2 · xxhdpi ×3 · xxxhdpi ×4.
- 기준 폭: **412dp 로 그리고 360dp 에서 시험**. 휴대폰 기본 여백 16dp, 큰 화면에서는 넓힘.
- 격자: 배치·컴포넌트는 8dp, 아이콘·글자 같은 작은 요소는 4dp 단위.
- **세로 고정 금지** — 크기 조절·멀티 윈도·데스크톱 창에서 앱 둘레에 빈 띠(레터박스)가 생깁니다. 세로에서 스크롤이 없던 화면은 가로에서도 없게.
- 폴더블 자세: 펼침 · 접힘(바깥 화면, 대개 Compact, 정사각형일 수도) · **테이블탑**(반쯤 접어 세움). 힌지 위에는 넓은 간격을 두고 버튼을 놓지 않습니다.
- 창 크기 등급만으로 모자라면 입력 장치·자세·보는 거리를 따로 판단합니다.

<p class="pf-lab pf-android">Android</p>

```text
Android 휴대폰·폴더블·태블릿용으로 설계해 줘. 기준 폭 412dp 로 그리고 360dp 에서 잘림이 없는지 확인, 기본 여백 16dp, 간격은 8dp 배수. 화면 방향을 세로로 고정하지 말고 회전·멀티 윈도를 지원해(세로에서 스크롤 없던 화면은 가로에서도 스크롤 없게). 반쯤 접은 테이블탑 자세에서는 위 절반에 내용, 아래 절반에 조작 버튼을 두고 힌지 위에는 아무 것도 놓지 마. Compact 1창 / Medium 1~2창 / Expanded 이상 목록-상세 2창.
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

**Android 에서 더할 점**

- 터치 대상 48dp 는 같지만, Android 는 **시스템 제스처 영역**을 피해야 합니다: 화면 좌우 가장자리(뒤로 가기 스와이프)와 아래쪽 손잡이(홈) 영역에는 버튼·끌기 대상을 두지 않습니다. 자세한 내용은 [22-1](#22-1-시스템-바와-가장자리까지-그리기).

<p class="pf-lab pf-android">Android</p>

```text
모든 터치 대상을 48×48dp 이상으로 잡고, 화면 좌우 가장자리의 뒤로 가기 제스처 영역과 아래쪽 제스처 손잡이 영역에는 버튼·슬라이더·끌기 대상을 두지 마. 화면 폭 전체를 쓰는 가로 슬라이더는 양 끝을 안쪽으로 들여서 뒤로 가기 스와이프와 겹치지 않게 해.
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

**Android 에서 더할 점**

- 시스템 서체는 Roboto 이고, 브랜드 서체·Google Fonts 사용도 권합니다. 글자 크기는 **항상 sp**.
- 본문은 **12sp 미만 금지**(접근성 항목).
- 안드로이드 14 부터 글꼴 크기를 **200% 까지** 키울 수 있고, 확대가 **비선형**이라 큰 글자는 덜 커집니다(작은 본문이 가장 많이 커짐). 200% 에서 꼭 시험합니다.

<p class="pf-lab pf-android">Android</p>

```text
글자는 Material type scale 토큰을 sp 단위로 쓰고 본문은 12sp 밑으로 내리지 마. 시스템 글꼴 크기 200%(안드로이드 14 비선형 확대)에서 화면을 한 번 더 그려 줘: 글자가 잘리지 않게 줄바꿈·세로 쌓기로 바꾸고, 높이 고정 상자 대신 최소 높이를 써.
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

**Android 에서 더할 점**

- **다크 테마는 시스템 디스플레이 설정**(항상·끔·시간대별)을 따르는 것이 기본입니다. 앱 안 전환은 덧붙이는 선택 사항이고, 밝은 테마로 고정하는 것은 가능하지만 권하지 않습니다. OS 가 앱을 강제로 어둡게 칠할 수도 있으니 직접 다크 테마를 주는 편이 낫습니다.
- **Dynamic color(안드로이드 12+)** 는 배경화면이나 앱 콘텐츠에서 원천 색을 뽑습니다. **정적 대체 색 구성표를 꼭 넣어야** 합니다(없으면 기본 보라 테마가 나옴). 성공·경고 같은 맞춤 의미 색은 동적 색에 맞춰 **조화(harmonize)** 시킵니다.
- 라이트·다크 외에 **대비 테마**(중간·높음)도 만들고, 제조사 테마가 씌워질 수 있다는 점을 고려합니다.

<p class="pf-lab pf-android">Android</p>

```text
라이트·다크·높은 대비 3가지 색 구성표를 만들어 줘. 안드로이드 12 이상에서는 dynamic color 를 쓰고, 그 아래 버전과 동적 색이 꺼진 기기를 위해 브랜드 색 #2F6BFF 로 만든 정적 구성표를 대체로 넣어. 「수입(초록)·지출(빨강)」 같은 맞춤 의미 색은 동적 색과 조화시키고, 다크 모드는 시스템 설정을 따르게(앱 안 전환은 설정 화면에 선택 항목으로만).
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

**Android 에서 더할 점**

- 앱 안 아이콘은 Material Symbols 를 쓰되 **한 앱에 한 스타일**로 통일합니다.
- 런처 아이콘은 Material 3 가 아니라 Android 규격(적응형 아이콘 108dp, 테마 아이콘용 단색 층)을 따릅니다 → [22-5](#22-5-앱-아이콘과-스플래시-화면).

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

**Android 에서 더할 점**

- **뒤로 가는 길이 둘**입니다. 시스템 **뒤로**(버튼 또는 좌우 가장자리 스와이프)는 방문 기록을 거슬러 앱 밖으로도 나갈 수 있고, 앱 바의 **Up 화살표**(←)는 앱 계층의 한 단계 위로만 가며 앱을 떠나지 않습니다. 시작 화면에는 Up 이 없습니다 → [22-2](#22-2-뒤로-가기--예측형-뒤로와-up).
- 목적지가 5개를 넘으면 Navigation drawer 도 되지만, 휴대폰에서는 손이 닿기 어려워 덜 권합니다. **큰 화면에서는 하단 Navigation bar 대신 rail**.
- 자주 안 쓰는 동작은 앱 바의 더보기(⋮) 메뉴로. **「설정」은 드로어·더보기 메뉴의 맨 끝**(「도움말·의견 보내기」만 그 뒤) → [22-7](#22-7-설정--도움말--패스키).

<p class="pf-lab pf-android">Android</p>

```text
하단 Navigation bar(목적지 4개)로 최상위 이동, 하위 화면은 Small app bar 의 왼쪽 Up 화살표(앱 안 한 단계 위로만, 시작 화면에는 없음)와 왼쪽 정렬 제목. 시스템 뒤로 가기는 방문 기록을 거슬러 가고, 깊은 링크로 들어왔을 때는 Up 을 누르면 직접 찾아 들어온 것처럼 상위 화면으로 가게 해. 더보기(⋮) 메뉴 순서는 「내보내기」 「설정」 「도움말·의견 보내기」. Medium 이상에서는 Navigation rail 로 바꿔.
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

**Android 에서 더할 점**

- **공유는 시스템 공유 시트(Sharesheet)** 를 씁니다. 직접 만든 공유 창은 권하지 않고, 앱 맞춤 대상은 2개까지 덧붙일 수 있습니다.
- 전체 화면 모달은 **X 아이콘**으로 닫습니다(iOS 처럼 글자 「취소」 버튼이 아님). 저장은 오른쪽 위 글자 버튼.

<p class="pf-lab pf-android">Android</p>

```text
「공유」는 시스템 공유 시트를 열고 직접 만든 공유 창은 쓰지 마. 새 거래 입력은 Compact 에서 Full-screen dialog: 왼쪽 위 X 아이콘(닫기), 제목, 오른쪽 위 「저장」 글자 버튼. Expanded 에서는 같은 내용을 Side sheet 로. 정렬 옵션은 Modal bottom sheet, 시스템 뒤로 가기를 누르면 시트가 닫히게.
```

## 15. 진행과 로딩

| 항목 | iOS | macOS | Material 3 |
|---|---|---|---|
| 종류 | **확정형**(막대·원) / **불확정형**(activity indicator) | 막대 / 스피너(배경 작업, 라벨 없이) | **Linear**(4dp) · **Circular**(48dp) — 확정/불확정, [Expressive] 두꺼운 8dp·물결 모양, **Loading indicator**(5초 이내 대기) |
| 규칙 | 확정형 우선, 정확하게(5초에 90% 후 5분에 10% 금지), 멈춰 보이지 않게, 취소 허용 | 같음 | 같음 |
| 새로고침 | **당겨서 새로고침**(refresh control) + 자동 갱신 | — | 당겨서 새로고침 |
| 첫 화면 | Launch screen — 첫 화면과 거의 같게, **글자·광고 금지** | 없음 | 스플래시(안드로이드 시스템, 규격은 [22-5](#22-5-앱-아이콘과-스플래시-화면)) |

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

**Android 에서 더할 점**

- Snackbar 외에 가벼운 안내용 **토스트**도 씁니다(동작 버튼 없음).
- 시스템 알림은 Material 3 가 아니라 Android 가 정합니다: 채널·중요도, 동작 3개, 제목 30자, 잠금 화면 공개 범위, 안드로이드 13 부터 알림 권한 → [22-3](#22-3-알림).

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

**Android 에서 더할 점**

- 누름 피드백은 **물결(ripple)**.
- 시스템 뒤로 가기 제스처 중 도착할 화면을 미리 보여 주는 **예측형 뒤로** 애니메이션이 있습니다(축소 비율·페이드 시점 수치는 [22-2](#22-2-뒤로-가기--예측형-뒤로와-up)).
- iOS 화면을 옮길 때도 움직임은 각 플랫폼 고유의 것을 씁니다.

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

**Android 에서 더할 점**

- 시스템 내비게이션은 사용자가 고릅니다: **제스처 내비게이션**(좌우 가장자리 스와이프 = 뒤로, 아래에서 위로 = 홈, 위로 밀고 멈춤 = 최근 앱) 또는 **3버튼**(뒤로·홈·최근 앱). 두 방식 모두에서 맞아야 합니다.
- 햅틱은 **적을수록 좋다**가 원칙입니다. 짧고 또렷한 진동을 쓰고, 윙윙 울리는 긴 진동은 피합니다. 진동 패턴을 직접 만들기보다 **동작 이름이 붙은 시스템 햅틱 상수**(확인·거절 등)를 쓰면 기기마다 알맞은 대체가 들어갑니다.

<p class="pf-lab pf-android">Android</p>

```text
제스처 내비게이션과 3버튼 내비게이션 두 방식에서 모두 맞게 설계해 줘. 저장 성공은 시스템 「확인」 햅틱, 실패는 「거절」 햅틱만 쓰고 직접 만든 진동 패턴·긴 진동은 쓰지 마. 화면 가장자리에서 시작하는 사용자 정의 스와이프는 만들지 마(뒤로 가기와 충돌).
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

**Android 에서 더할 점**

- 도구: **TalkBack**(화면 낭독), **Accessibility Scanner**(자동 점검), **Voice Access**(음성 조작), **Switch Access**(스위치 조작).
- 글자 대비 4.5:1, **아이콘 같은 비텍스트 요소 3:1**. 링크·동작은 색 말고도 단서를 하나 더.
- 관련 요소를 **묶어서** 낭독 사용자가 덩어리 단위로 건너뛰게 합니다.
- 제스처만으로 되는 기능은 금지 — 스와이프 삭제가 있으면 **접근성 동작이나 삭제 버튼**도 함께.

<p class="pf-lab pf-android">Android</p>

```text
TalkBack 기준으로 다시 검토해 줘: 아이콘 버튼 설명은 목적으로, 장식 이미지는 설명 null, 목록 행은 제목·금액·날짜를 한 덩어리로 묶어 한 번에 읽히게. 스와이프 삭제에는 같은 기능의 접근성 동작(「삭제」)을 추가하고, 아이콘 대비 3:1·글자 대비 4.5:1 을 표로 확인. 마지막에 Accessibility Scanner 로 볼 항목을 목록으로.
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

**Android 에서 더할 점**

- 처음 실행 안내는 **시작 때 한 번에**(welcome) 또는 **쓰는 순간마다**(contextual) 중에서 고릅니다. 언제나 **건너뛰기·나중에 이어 하기**를 주고, 단계 표시(stepper)로 진행을 보여 줍니다.
- 받는 정보는 최소로, 비밀번호는 미리 채우지 않습니다. 가입·로그인은 **패스키**를 기본으로.
- 권한은 **기능을 쓰는 순간**, 앱 화면에서 먼저 이유를 설명한 뒤 요청합니다. 거부해도 기능을 줄여 계속 쓰게 하고, **두 번 거부하면 시스템 창이 다시 뜨지 않으니** 설정으로 안내합니다 → [22-6](#22-6-앱-바로가기--공유--권한).

<p class="pf-lab pf-android">Android</p>

```text
첫 실행: 시스템 스플래시(앱 아이콘만, 추가 스피너 없음) → 3장짜리 안내(단계 표시, 「건너뛰기」 항상 표시, 중간에 나가도 다음에 이어 하기). 가입은 패스키를 기본으로, 비밀번호는 보조. 알림 권한은 첫 거래를 저장한 직후 앱 화면에서 이유를 먼저 보여 주고 사용자가 「알림 받기」를 누를 때만 시스템 권한 창을 띄워. 거부하면 기능을 막지 말고 설정으로 가는 안내만.
```

## 22. Android 만의 항목

Material 3 는 앱 안의 컴포넌트·스타일을 다루고, 아래 항목은 **Android OS 가 그리거나 정하는** 부분이라 Material 3 문서에는 없습니다. iOS 와 비교할 수 있는 것은 오른쪽에 함께 적었습니다.

| 항목 | Android | 비슷한 iOS 개념 |
|---|---|---|
| 시스템 바 | 상태 표시줄 · 내비게이션 바(제스처 손잡이 또는 3버튼), 안드로이드 15 부터 **가장자리까지 그리기 강제** | 상태 표시줄 · 홈 인디케이터 · safe area |
| 뒤로 가기 | 시스템 뒤로(+ 예측형 뒤로 애니메이션) **와** 앱 바 Up 화살표 | 툴바 뒤로 버튼 + 왼쪽 가장자리 스와이프 |
| 알림 | 채널·중요도 4단계·동작 3개·잠금 화면 공개 범위 | 알림 동작 4개 이하 |
| 홈 화면 | 위젯 · 앱 바로가기 · 테마 아이콘 · 빠른 설정 타일 | 위젯 · 홈 화면 빠른 동작 |
| 앱 아이콘 | 적응형 아이콘(제조사마다 다른 모양으로 잘림) | 시스템이 둥근 사각형으로 자름 |
| 화면 모양 | 폴더블 자세 · 힌지 · 바깥 화면 · 데스크톱 창 | iPad 멀티태스킹 |

### 22-1. 시스템 바와 가장자리까지 그리기

| 항목 | 규칙 |
|---|---|
| 기본 | 배경과 스크롤 내용은 **시스템 바 밑까지** 그리고, 글자·버튼은 안쪽으로 들입니다. 안드로이드 15 를 대상으로 하면 강제이고, 그 아래 버전은 직접 켭니다. |
| 들여쓰기(inset) 3종 | **시스템 바 영역**(가려지면 안 되는 조작) · **시스템 제스처 영역**(OS 제스처가 앱보다 우선) · **화면 노치(cutout) 영역** |
| 상태 표시줄 | 아래에 아무것도 안 지나가거나 사진이 깔리면 **투명**, 내용이 스크롤되어 지나가면 **반투명** |
| 제스처 손잡이 | 배경을 칠하지 말고 **투명하게**(손잡이 색은 시스템이 뒤 내용에 맞춤) |
| 3버튼 내비게이션 | 시스템이 반투명 막을 깔아 줌. 하단 앱 바·Navigation bar 가 있으면 투명, 스크롤 내용 위면 반투명 |
| 상단 앱 바 | 스크롤하면 접힘(Small 은 상태 표시줄 높이로 붙거나 화면 밖으로, Medium·Large 는 작은 바로). 보호 막(그라데이션)을 **두 겹으로 쌓지 않기**, 배경색이 다른 창마다 따로 |
| 노치 | 중요한 UI 는 노치 영역 밖으로. 단색 앱 바 배경·가로 캐러셀은 노치 안까지 그려도 됨 |
| 키보드 | 입력 칸은 키보드 위에 붙여 가려지지 않게, 화면 전환은 키보드 애니메이션과 맞춤 |

<p class="pf-lab pf-android">Android</p>

```text
화면을 가장자리까지 그리기(edge-to-edge)로 설계해 줘. 배경색·사진·스크롤 목록은 상태 표시줄과 내비게이션 바 밑까지, 글자·버튼·FAB 은 시스템 바 영역 안쪽으로. 상태 표시줄은 목록이 지나갈 때만 반투명, 아래 제스처 손잡이 영역은 투명하게 두고 배경을 칠하지 마. 상단 앱 바는 스크롤 시 접히게, 노치 쪽에는 중요한 버튼을 두지 말고, 입력 칸은 키보드 위에 붙여. 제스처 내비게이션과 3버튼 두 경우의 화면을 각각 보여 줘.
```

### 22-2. 뒤로 가기 — 예측형 뒤로와 Up

| 항목 | 규칙 |
|---|---|
| Up(앱 바 ←) | 앱 계층 한 단계 위로, **앱을 떠나지 않음**, 시작 화면에는 없음 |
| 시스템 뒤로 | 방문 기록을 거슬러 감, 앱 밖으로 나갈 수 있음. 앱 안에서는 Up 과 같게 동작 |
| 깊은 링크로 들어온 경우 | Up 을 누르면 사용자가 직접 찾아 들어온 것과 같은 상위 화면으로 |
| 예측형 뒤로 | 뒤로 스와이프 도중 **돌아갈 화면을 미리 보여 주고**, 손을 떼면 확정·되돌리면 취소 |
| 전체 화면 전환 수치 | 나가는 화면 100% → 90% 축소, 들어오는 화면 110% → 100%, 진행 35% 지점에서 페이드 교차 |
| 사용자 정의 전환 | 최소 90% 축소, 화면 가장자리와 8dp 여백 유지, 가로 이동량 = 화면 폭 ÷ 20 − 8dp |
| 시트·검색 | 바텀 시트·사이드 시트·검색 창도 예측형 뒤로 애니메이션으로 닫힘 |

<p class="pf-lab pf-android">Android</p>

```text
예측형 뒤로 가기를 지원하도록 설계해 줘. 뒤로 스와이프하는 동안 지금 화면은 90% 까지 줄어들며 뒤 화면이 보이고, 손을 떼면 이동·되돌리면 원래대로. 바텀 시트와 검색 창도 뒤로 스와이프로 닫히게. 하위 화면 앱 바에는 Up 화살표(앱 안 한 단계 위)를 두고, 시작 화면에는 두지 마. 저장하지 않은 입력이 있을 때만 뒤로 가기를 가로채 「변경 사항을 버릴까요?」를 묻고, 그 외에는 가로채지 마.
```

### 22-3. 알림

| 항목 | 규칙 |
|---|---|
| 권한 | 안드로이드 13 부터 대부분의 알림은 **사용자 동의 필요**. 앱 화면에서 이점을 먼저 설명하고, 사용자가 닫으면 시스템 창을 띄우지 않음 |
| 채널 | 안드로이드 8 부터 필수. 중요도 **높음**(소리 + 화면 위 배너) · **기본**(소리) · **낮음**(소리 없음) · **최소**(소리·표시 없음) |
| 구성 | 앱 아이콘(상태 표시줄에서는 단색) · 머리글 · 시간 · 펼침 표시 · 본문 · 선택적 큰 아이콘(사람은 원, 그 외 사각, 브랜드 로고로 쓰지 않기) |
| 동작 | 펼쳤을 때 **최대 3개**(추천 답장·강조 동작·글자 동작). 본문 누르기와 같은 동작을 버튼으로 중복하지 않기 |
| 템플릿 | 기본 · 긴 글 · 큰 그림 · 진행(취소 필수) · 미디어 · 메시지 · 통화 |
| 문구 | 제목 1줄 **30자 이내, 앱 이름 넣지 않기**, 본문 40자 이내 |
| 잠금 화면 | 공개 · 비공개(앱 이름·아이콘 또는 「새 메시지 2개」 같은 안전한 문구만) · 비밀 |
| 보내지 말 것 | 광고·다른 앱 홍보, 「돌아오세요」 독촉, 평점 요청, 동기화 중 표시, 앱이 스스로 해결할 수 있는 오류, 명절 인사 |
| 기타 | 같은 종류는 묶음 알림 + 요약, 지난 알림은 지우기, 런처 아이콘 점 표시, 백그라운드 작업 중 알림은 「중지」 동작 포함 |

<p class="pf-lab pf-android">Android</p>

```text
가계부 앱의 알림을 설계해 줘. 채널 3개: 「결제 알림」(중요도 높음), 「월간 리포트」(기본), 「동기화」(낮음). 각 알림의 제목(30자 이내, 앱 이름 넣지 않기)·본문(40자 이내)·동작 버튼(최대 3개, 본문 누르기와 겹치지 않게)을 표로 정리하고, 잠금 화면에서는 금액을 숨긴 비공개 문구(「새 결제 1건」)를 써. 알림 권한은 첫 결제를 기록한 뒤 앱 화면에서 이유를 설명하고 요청해. 광고·「오랜만이에요」 알림은 만들지 마.
```

### 22-4. 위젯

| 항목 | 규칙 |
|---|---|
| 목적 | 위젯 하나에 **주된 용도 하나** |
| 표준 배치 | 글자형 · 도구 모음형(검색 막대 포함, 크기 단계마다 48dp 버튼 추가) · 목록형 · 격자형 |
| 크기 | 휴대폰·태블릿 각각 기본 칸 수 지정, 크기 단계(breakpoint)별로 내용 바꾸기, **격자 칸을 꽉 채우고** 임의 안쪽 여백 금지(어긋남이 삭제의 주 원인) |
| 모양·색 | 사각 위젯은 **시스템 모서리 값**을 따름(고정 수치 없음), 동적 색(안드로이드 12+), 라이트·다크 둘 다 필수 |
| 설정 화면 | 설정하지 않으면 위젯이 비어 버릴 때만 놓는 순간 띄움, 1~2화면, 중간에 그만둬도 위젯 놓기를 취소하지 않기 |
| 위젯 고르기 화면 | 아이콘 말고 **실제 모양 미리보기**, 변형은 6~8개 이하, 색만 다른 중복 위젯 금지 |

<p class="pf-lab pf-android">Android</p>

```text
「이번 달 지출」 홈 화면 위젯을 설계해 줘. 주 용도는 남은 예산 확인 하나. 2×1 은 금액만, 4×2 는 금액 + 최근 거래 3건 목록 + 「거래 추가」 48dp 버튼으로 크기 단계별 배치를 따로 그려. 격자 칸을 꽉 채우고 모서리는 시스템 위젯 모서리 값을 따르며, 동적 색으로 라이트·다크 모두. 위젯 고르기 화면용 미리보기도 실제 모양으로.
```

### 22-5. 앱 아이콘과 스플래시 화면

| 항목 | 규칙 |
|---|---|
| 적응형 아이콘 | 앞·뒤 층 각각 **108×108dp**, 바깥 18dp 는 시스템 효과용 여유, 로고는 **48~66dp**, 가운데 **66dp 안전 영역**은 제조사 마스크(원·둥근 사각 등)에 잘리지 않음 |
| 테마 아이콘 | 단색(monochrome) 층을 주면 안드로이드 13 부터 사용자 배경색에 맞춰 칠해짐 |
| 스플래시 아이콘 | 배경 있는 아이콘 240×240dp(지름 160dp 원 안에), 배경 없는 아이콘 288×288dp(지름 192dp 원 안에) |
| 스플래시 규칙 | 휴대폰은 **1초 이내** 권장, 추가 스피너 금지, 브랜드 이미지(200×80dp)는 가능하지만 권하지 않음 |
| 앱 안 그림 | 벡터 우선, 비트맵은 밀도별로 내보내기, **그림 안에 글자 넣지 않기**, 파일명은 소문자 |

<p class="pf-lab pf-android">Android</p>

```text
앱 아이콘을 Android 적응형 아이콘으로 만들어 줘. 앞 층·뒤 층 각각 108×108dp, 로고는 가운데 66dp 안전 영역 안에(원·둥근 사각·물방울 마스크로 잘라 봐도 안 잘리게), 테마 아이콘용 단색 층도 따로. 스플래시는 배경 있는 아이콘 240dp(160dp 원 안)에 앱 배경색 한 가지, 글자·스피너 없이 1초 안에 첫 화면으로.
```

### 22-6. 앱 바로가기 · 공유 · 권한

| 항목 | 규칙 |
|---|---|
| 앱 바로가기 | 아이콘 길게 누르기 메뉴. 정적·동적·고정(홈에 꽂기) 3종, 런처는 대개 **4개**까지 보여 줌, 짧은 라벨 10자·긴 라벨 25자 |
| 공유 | 시스템 공유 시트 사용(순위·바로 공유 대상이 일관됨), 앱 맞춤 대상은 2개까지 |
| 권한 요청 시점 | 그 기능을 쓰는 순간, 필요하면 앱 화면에서 이유를 먼저 |
| 거부했을 때 | 막지 말고 기능을 줄여서 계속. 두 번 거부하면 시스템 창이 더는 뜨지 않음. 1회 허용·자동 해제(안드로이드 11+)도 있음 |

<p class="pf-lab pf-android">Android</p>

```text
앱 아이콘을 길게 눌렀을 때 바로가기 3개(「거래 추가」 「영수증 촬영」 「이번 달 리포트」)를 짧은 라벨 10자 이내로 정해 줘. 「영수증 촬영」을 처음 누르면 카메라 권한을 요청하기 전에 앱 화면에서 이유를 한 줄로 설명하고, 거부하면 갤러리에서 고르기로 대신할 수 있게. 리포트 공유는 시스템 공유 시트로.
```

### 22-7. 설정 · 도움말 · 패스키

| 항목 | 규칙 |
|---|---|
| 설정 진입 | 드로어·더보기 메뉴 **맨 끝**(「도움말·의견 보내기」만 그 뒤), 이름은 「설정」(「옵션」「환경설정」 아님), 로그아웃 상태에서도 열 수 있게 |
| 설정 화면 | **15개 이상이면 하위 화면**으로 나눔, 켜기·끄기는 Switch 또는 Checkbox, 여러 개 중 하나는 대화상자·하위 화면의 Radio button, 큰 화면은 목록-상세 |
| 설정 문구 | 「안 함」「절대」 같은 부정형, 「설정·변경·관리」 같은 뭉뚱그린 동사, 「나는」 피하기 |
| 시스템 설정 | 시스템 설정(글꼴·다크 모드 등)을 앱이 베끼거나 덮어쓰지 않기, 자주 쓰는 동작은 빠른 설정 타일도 가능 |
| 도움말 | 보조 위치(더보기·드로어 아래·설정)에 「도움말」 「의견 보내기」 |
| 패스키 | 가입·로그인 기본값으로, 가입할 때·계정 복구 때·비밀번호 로그인 직후·설정에서 제안, 설정에서 지울 수도 있게 |

<p class="pf-lab pf-android">Android</p>

```text
설정 화면을 설계해 줘. 더보기 메뉴 끝에 「설정」, 그 아래 「도움말·의견 보내기」. 항목이 15개를 넘으니 「계정 · 알림 · 화면 · 데이터」 하위 화면으로 나누고, 켜기·끄기는 Switch, 「시작 화면」처럼 하나를 고르는 항목은 Radio button 대화상자. 글꼴 크기·다크 모드는 앱에서 따로 두지 말고 시스템 설정을 따르게. 계정 화면에 「패스키 만들기·삭제」. Expanded 에서는 목록-상세로.
```

### 22-8. 몰입 화면 · PIP · 진행 상황 알림

| 항목 | 규칙 |
|---|---|
| 몰입 화면 | 동영상·게임 등에서 시스템 바를 숨길 수 있지만 **한 번 누르면 다시 나타나게**, 개인 기기에서 영구히 숨기기 금지 |
| PIP(작은 창 재생) | 동영상 전용, 영상 외 UI 는 모두 숨김. 닫기·크게 보기·재생 조작은 시스템이 제공, 홈으로 쓸어 올리면 자연스럽게 PIP 로 |
| 진행 상황 알림(Live Updates) | 사용자가 시작했고 끝이 분명한 일(배달·차량 호출·길 안내)만. 도착 같은 **중요한 상태 변화에만 알림**, 도착 예정 시간이 바뀔 때마다 울리지 않기 |

<p class="pf-lab pf-android">Android</p>

```text
동영상 강의 화면: 재생 중 화면을 누르지 않으면 시스템 바와 조작 UI 를 숨기고, 한 번 누르면 다시 나타나게. 홈으로 나가면 자동으로 PIP 로 바뀌고 PIP 에서는 영상만 보이게(재생·멈춤만 사용자 동작으로 추가).
```

### 22-9. iOS 디자인을 Android 로 옮길 때

| iOS | Android |
|---|---|
| 탭 바 | Navigation bar(5개 이하) |
| 내비게이션 바(가운데 제목) | Top app bar, 제목 **왼쪽 정렬**이 기본 |
| Large Title | Medium·Large flexible app bar |
| 세그먼트 컨트롤 | Tabs(좌우로 쓸어 넘길 수 있음) |
| Sheet · Action sheet · 공유 시트 | Bottom sheet 또는 Full-screen dialog, 공유는 시스템 공유 시트 |
| 글자 버튼 「취소」「완료」 | 아이콘(X, ✓) |
| SF Pro · SF Symbols | Roboto · Material Symbols |
| 목록 행 오른쪽 꺾쇠(›) · 촘촘한 구분선 | 꺾쇠 없음, 구분선은 아껴서 |
| 왼쪽 가장자리 스와이프로 뒤로 | 좌우 **양쪽** 가장자리 스와이프 = 시스템 뒤로 |
| 기준 폭 375·393pt | 기준 폭 412dp, 시험 360dp, 여백 16dp |

<p class="pf-lab pf-android">Android</p>

```text
이 iOS 화면 설계를 Android 관례로 옮겨 줘. 탭 바 → Navigation bar, 가운데 제목 → 왼쪽 정렬 Top app bar(Large Title 은 Large flexible app bar), 세그먼트 컨트롤 → 쓸어 넘길 수 있는 Tabs, 글자 「취소」「완료」 → X·✓ 아이콘, Sheet → Bottom sheet 또는 Full-screen dialog, SF Symbols → Material Symbols, 목록 행 오른쪽 꺾쇠 제거, 공유는 시스템 공유 시트. 기준 폭 412dp, 여백 16dp. 바꾼 곳마다 「iOS → Android」 비교표로 정리해 줘.
```

## 23. 한 화면을 네 플랫폼으로

같은 기획을 플랫폼별로 바꿔 달라고 할 때 쓰는 종합 프롬프트입니다.

```text
아래 기능을 iOS · macOS · Android · 웹(Material 3) 네 플랫폼으로 각각 설계해 줘. 각 플랫폼의 공식 가이드라인(Apple HIG 최신판 / Material Design 3 / Android 디자인 가이드)을 따르고, 공식 수치가 없는 값은 「기준 없음 — 제안값」이라고 표시해.

기능: [예: 거래 목록 보기 · 검색 · 새 거래 추가 · 삭제]

플랫폼마다 아래 순서로 정리해 줘.
1) 내비게이션: (iOS 탭 바·툴바 / macOS 사이드바·툴바·메뉴 막대 / Android·웹 Navigation bar·rail·app bar·FAB, Android 는 Up 화살표와 시스템 뒤로·예측형 뒤로까지)
2) 레이아웃: 크기 등급·창 크기별 변화
3) 컴포넌트 표: | 역할 | 컴포넌트 이름(공식 영문) | 크기·스타일 토큰 | 상태 |
4) 글자 단계·색 이름(의미 색 / 색 역할)
5) 확인·삭제·오류 흐름(Alert·Action sheet·Sheet / Dialog·Bottom sheet·Snackbar)
6) 접근성(VoiceOver·Dynamic Type / TalkBack·sp·200% 글꼴), 터치 영역(44pt / 48dp)
7) Android 만: 가장자리까지 그리기·시스템 제스처 영역, 알림 채널·권한 요청 시점, 위젯·앱 바로가기
마지막에 네 플랫폼이 다르게 처리한 부분만 모아 비교표로 보여 줘.
```

---

<small>이 쪽은 Apple 「Human Interface Guidelines」(<a href="https://developer.apple.com/design/human-interface-guidelines/" target="_blank" rel="noopener">developer.apple.com</a>, 2026년 12월 확인)와 Google 「Material Design 3」(<a href="https://m3.material.io/" target="_blank" rel="noopener">m3.material.io</a>) , Google 「Android 디자인 가이드 — 모바일」(<a href="https://developer.android.com/design/ui/mobile" target="_blank" rel="noopener">developer.android.com/design/ui/mobile</a>, 2026년 12월 확인) 및 Material 공식 토큰(material-web, Jetpack Compose Material3, Android Developers 개발 문서)을 Design Board 가 조사해 한국어로 요약·비교한 것입니다. 원문을 옮긴 것이 아니며, 수치는 공식 문서·토큰에 있는 값만 적었습니다. Apple, iOS, macOS, SF Symbols, Liquid Glass 는 Apple Inc. 의, Android, Material Design, Roboto, Google Play 는 Google LLC 의 상표입니다. 가이드라인은 자주 바뀌므로 실제 적용 전에 원문을 확인하세요.</small>
