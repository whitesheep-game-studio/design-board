## 토큰 이름 짓기 — KRDS 네이밍 원칙 요약

토큰·컴포넌트 이름을 정해 두면 기획·디자인·개발이 같은 말을 쓰고, 나중에 늘려도 구조가 무너지지 않는다. AI 에게 토큰을 만들게 할 때도 이 규칙을 그대로 붙여 넣으면 된다.

### 기본 규칙 5가지

| 규칙 | 뜻 | 예 |
|---|---|---|
| 논리 구조 | 늘 같은 순서·구조로 짓는다 | 아래 「이름 순서」 |
| 모양 말 빼기 | 색·모양 대신 **역할**로 짓는다 | `blue-button` ✕ → `button-primary` ○ |
| 늘릴 수 있게 | 나중에 종류가 늘어도 끼워 넣을 자리가 있게 | `primary` · `secondary` → `tertiary` 추가 |
| 표기 통일 | 단어 구분은 하이픈(-), 언더바(_)는 정해진 곳에만 | `size-height` |
| 줄이지 않기 | 뜻이 분명한 온전한 말 | `bg` ✕ `background` ○ · `xs` ✕ `xsmall` ○ |

### 이름 순서

**namespace → theme → category → component → type → variant → element → state → size → modifier**, 구분자는 하이픈(-). 점(.)·슬래시(/)보다 CSS 와 맞고 읽기 쉽다. 필요 없는 칸은 뺀다.

```
krds-light-color-button-background-primary-default
krds-high-contrast-color-text-bolder
```

| 칸 | 쓰는 말 |
|---|---|
| namespace 이름 | `krds` — 코드에서 다른 것과 구분 |
| theme 테마 | `light` 기본 · `high-contrast` 선명한 화면 |
| category 범주 | `color` 색 · `typography` 글자 · `spacing` 간격 · `shape` 형태 |
| component 컴포넌트 | `button` · `input` · `link` · `card` |
| type 유형 | `background` · `surface` · `icon` · `padding` · `text` |
| variant 변형 | 위계 `primary` · `secondary` · `tertiary` / 시스템 `danger` · `warning` · `success` · `info` |
| element 요소 | `label` · `title` · `body` · `line` |
| state 상태 | `default` · `hover` · `pressed` · `selected` · `unselected` · `indeterminate` … (아래 표) |
| size 크기 | `xxsmall` · `xsmall` · `small` · `medium` · `large` · `xlarge` · `xxlarge` (줄임말 금지) |
| modifier 수식 | `rounded` · `square` · `line` · `fill` / 강조 `subtler`~`bolder` / 밝기 `lighter`~`darker` |

### 범주별 규칙

- **색**: 목적 이름(`primary` · `secondary` · `gray`)을 쓰고 `blue` · `red` 같은 색 이름은 쓰지 않는다. 단계는 숫자 척도 `primary-10` · `primary-20` … 10 단위, 더 세밀하면 5 단위(`primary-5`). → [토큰 킷](#tokens)의 색 칸 이름이 이 규칙이다.
- **글자**: `font-family` · `font-size` · `line-height` 처럼 유형별로 나누고, 크기 단위는 하나(px 또는 rem)로 통일.
- **숫자**(간격·모서리·높이): 작은 것에서 큰 것 순, **4·8 의 배수**가 기본이고 사이 단계로 2 · 10 을 더한다. 역할이 있으면 `small` · `medium` · `large`, 단계만 나타내면 `1` · `2` …

### 자주 쓰는 꼬리말

| 꼬리말 | 뜻 |
|---|---|
| `-background` | 쪽 전체 바탕 |
| `-surface` | 떠 있는(높이 개념이 있는) 면 |
| `-divider` | 내용 사이를 나누는 선 |
| `-element` | 컴포넌트 안 작은 부품(단계·체크박스·라디오·스위치·캐러셀 점) |
| `-action` | 버튼이 아닌 상호작용 UI |
| `-gap` · `-padding` | 요소 사이 간격 · 안쪽 여백 |
| `-fill` · `-line` | 채움 · 선 스타일 |
| `-alpha` · `-transparency` | 반투명 · 완전 투명(0) |
| `-neutral` | 상태 없는 중립 |
| `-on` | 색 바탕 **위에** 올라가는 것(`on-primary` 글자) |
| `-dim` | 뒤를 덮는 어두운 막 |
| `-inverse` | 반대 색(강조용) |
| `-static` | 모드가 바뀌어도 그대로인 색 |

| 강조 | 밝기 | 상태 |
|---|---|---|
| `subtler` 더 옅게 | `lighter` 더 밝게 | `default` 기본 · `hover` 올림 · `pressed` 누름 · `focused` 초점 |
| `subtle` 옅게 | `light` 밝게 | `disabled` 비활성 · `error` 오류 · `active` 활성 · `completed` 완료 |
| `bold` 진하게 | `normal` 기본 | `view` 읽기 전용 · `selected` 선택 · `unselected` 미선택 |
| `bolder` 더 진하게 | `dark` · `darker` 어둡게 | `indeterminate` 중립(일부 선택) |

### 작업 파일(피그마) 이름

| 대상 | 규칙 | 예 |
|---|---|---|
| 컴포넌트(코드와 같은 이름) | 모두 소문자, 단어 사이 `_`, 컴포넌트와 유형 사이 `__` | `text_input__error` |
| 로컬 변수·스타일 | 소문자, 띄어쓰기 `_`, 토큰 구분 `-` | `size-height_large` |
| 페이지·프레임 | 검색되게 영어(첫 글자만 대문자) + 한글, 띄어쓰기 허용, 상태는 이모지 | `Main menu (메인 메뉴)` · ✍ 작업 중 · ✅ 완료 |
| 프로퍼티 | 이름은 첫 글자 대문자, 값은 모두 소문자 | `Size` = `large` |

### 지시문에 붙여 쓰기

```
토큰 이름 규칙: {namespace}-{theme}-{category}-{component}-{type}-{variant}-{state}, 하이픈 구분, 소문자.
색은 역할 이름(primary·secondary·gray·danger)과 10 단위 숫자 척도(primary-10…90, 필요하면 5)로, blue·red 같은 색 이름 금지.
간격·모서리는 4·8 배수(사이 단계 2·10), 크기는 xsmall~xxlarge 처럼 줄이지 않은 말.
상태 꼬리말은 default·hover·pressed·focused·disabled·selected 로 통일.
```

> 출처: 행정안전부 「범정부 UI/UX 디자인시스템(KRDS)」 네이밍 원칙(공공누리 제1유형)을 요약·재구성.
