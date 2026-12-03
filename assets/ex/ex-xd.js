/* 사전 예시 카드 — §11 움직임, §13 모양·여백·스타일, §14 사용자 심리(UX 원리), §16 리서치 방법 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: "이즈 아웃 Ease-out", name: '이즈 아웃', en: 'Ease-out', frame: 'br',
    desc: '처음엔 빠르게 움직이다 끝에서 천천히 멈추는 속도 곡선. 화면에 무언가 나타날 때 쓰면 반응이 즉각적이면서 부드럽다.',
    prompt: '드롭다운 메뉴가 열릴 때 「열림 200ms ease-out」: 위에서 8px 내려오며 투명도 0→1. 닫힘에는 ease-out 을 쓰지 말고 ease-in 으로.',
    html: `<div class="xd-wrap"><div class="xd-row"><svg class="xd-curve" viewBox="0 0 60 60"><path class="xd-ax" d="M6 54V6M6 54H54"/><path class="xd-cv" d="M6 54C6 54 15.6 6 54 6"/></svg><div class="xd-race"><div class="xd-lh">ease-out <em>빠르게 시작 → 천천히 멈춤</em></div><div class="xd-lane"><i class="xd-ball" style="--ease:cubic-bezier(0,0,.2,1)"></i></div><div class="xd-lh">linear (비교)</div><div class="xd-lane"><i class="xd-ball xd-gray" style="--ease:linear"></i></div></div></div><div class="xd-scene"><div class="xd-btnm">메뉴 ▾</div><div class="xd-menu xd-eo"><span>내 정보</span><span>설정</span><span>로그아웃</span></div></div><div class="xd-cap">나타날 때: 처음에 확 나타나 부드럽게 멈춘다 (데모는 느리게)</div></div>` },

  { key: "이즈 인 Ease-in", name: '이즈 인', en: 'Ease-in', frame: 'br',
    desc: '천천히 시작해 점점 빨라지는 속도 곡선. 화면에서 사라질 때 쓰면 시선을 끌지 않고 스르륵 빠져나간다.',
    prompt: '알림 카드가 닫힐 때 「닫힘 150ms ease-in」: 오른쪽으로 밀리며 투명해짐. 나타날 때(ease-out)보다 짧게.',
    html: `<div class="xd-wrap"><div class="xd-row"><svg class="xd-curve" viewBox="0 0 60 60"><path class="xd-ax" d="M6 54V6M6 54H54"/><path class="xd-cv" d="M6 54C25.2 54 54 6 54 6"/></svg><div class="xd-race"><div class="xd-lh">ease-in <em>천천히 시작 → 빨라짐</em></div><div class="xd-lane"><i class="xd-ball" style="--ease:cubic-bezier(.4,0,1,1)"></i></div><div class="xd-lh">linear (비교)</div><div class="xd-lane"><i class="xd-ball xd-gray" style="--ease:linear"></i></div></div></div><div class="xd-scene"><div class="xd-toastc xd-ei"><b>저장했어요</b><span>×</span></div></div><div class="xd-cap">사라질 때: 느리게 출발해 빠르게 빠져나간다 (데모는 느리게)</div></div>` },

  { key: "이즈 인 아웃 Ease-in-out", name: '이즈 인 아웃', en: 'Ease-in-out', frame: 'br',
    desc: '시작과 끝이 모두 느리고 가운데가 빠른 곡선. 화면 안에서 요소가 이쪽에서 저쪽으로 자리를 옮길 때 자연스럽다.',
    prompt: '선택 표시 막대가 탭 사이를 옮겨 갈 때 「이동 250ms ease-in-out」: 출발과 도착이 부드럽게, 중간이 빠르게.',
    html: `<div class="xd-wrap"><div class="xd-row"><svg class="xd-curve" viewBox="0 0 60 60"><path class="xd-ax" d="M6 54V6M6 54H54"/><path class="xd-cv" d="M6 54C25.2 54 15.6 6 54 6"/></svg><div class="xd-race"><div class="xd-lh">ease-in-out <em>양끝이 느림</em></div><div class="xd-lane"><i class="xd-ball" style="--ease:cubic-bezier(.4,0,.2,1)"></i></div><div class="xd-lh">linear (비교)</div><div class="xd-lane"><i class="xd-ball xd-gray" style="--ease:linear"></i></div></div></div><div class="xd-scene"><div class="xd-tabs3"><span>전체</span><span>진행</span><span>완료</span><i class="xd-ink"></i></div></div><div class="xd-cap">자리 이동: 밑줄이 탭 사이를 오간다 (데모는 느리게)</div></div>` },

  { key: "리니어 Linear", name: '리니어', en: 'Linear', frame: 'br',
    desc: '처음부터 끝까지 같은 속도. 진행 바나 로딩 스피너처럼 끝없이 일정하게 가야 하는 움직임에 맞고, 나타나고 사라지는 데 쓰면 기계처럼 어색하다.',
    prompt: '업로드 진행 바는 「width 를 linear 로」 채우고, 로딩 스피너는 「1초에 한 바퀴 linear 무한 반복」. 나타남·사라짐에는 linear 를 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-row"><svg class="xd-curve" viewBox="0 0 60 60"><path class="xd-ax" d="M6 54V6M6 54H54"/><path class="xd-cv" d="M6 54L54 6"/></svg><div class="xd-race"><div class="xd-lh">linear <em>일정한 속도</em></div><div class="xd-lane"><i class="xd-ball" style="--ease:linear"></i></div></div></div><div class="xd-scene xd-sc2"><div class="xd-up"><span>보고서.pdf</span><div class="xd-pbar"><i class="xd-pfill"></i></div></div><div class="xd-spin"></div></div><div class="xd-cap">○ 진행 바·회전처럼 계속 같은 속도로 가는 것</div></div>` },

  { key: "스프링 Spring", name: '스프링', en: 'Spring', frame: 'br',
    desc: '목표를 살짝 지나쳤다가 튕겨 돌아와 멈추는 움직임. 장난스러운 느낌을 주지만 정보 위주 업무 화면에서는 거의 쓰지 않는다.',
    prompt: '완료 배지가 나타날 때만 「스프링: 1.1배까지 커졌다 1배로 정착」. 표·폼 같은 업무 화면의 요소에는 스프링을 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-row"><svg class="xd-curve" viewBox="0 -10 60 70" style="overflow:visible"><path class="xd-ax" d="M6 54V6M6 54H54"/><path class="xd-cv" d="M6 54C22.3 -20.9 36.7 6 54 6"/></svg><div class="xd-race"><div class="xd-lh">spring <em>목표를 지나쳤다 돌아옴</em></div><div class="xd-lane"><i class="xd-ball xd-sp"></i></div><div class="xd-lh">ease-out (비교)</div><div class="xd-lane"><i class="xd-ball xd-gray xd-sp2"></i></div></div></div><div class="xd-scene xd-sc2"><div class="xd-badge xd-springin">✓ 가입 완료</div><span class="xd-tag xd-bad">업무 화면엔 거의 안 씀</span></div><div class="xd-cap">배지가 커졌다 살짝 줄며 정착한다</div></div>` },

  { key: "스태거 Stagger", name: '스태거', en: 'Stagger', frame: 'br',
    desc: '여러 요소가 한꺼번에 나타나지 않고 아주 짧은 시간차로 차례차례 나타나는 연출. 목록이 위에서 아래로 훑이며 들어와 시선이 따라간다.',
    prompt: '카드 목록이 처음 뜰 때 「카드 40ms 간격 스태거」: 각 카드가 아래에서 8px 올라오며 페이드 인. 전체 길이는 400ms 넘지 않게.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag xd-bad">✕ 한꺼번에</span><div class="xd-stk"><i class="xd-it xd-d0"></i><i class="xd-it xd-d0"></i><i class="xd-it xd-d0"></i><i class="xd-it xd-d0"></i></div></div><div><span class="xd-tag xd-ok">○ 차례로 (스태거)</span><div class="xd-stk"><i class="xd-it xd-d1"></i><i class="xd-it xd-d2"></i><i class="xd-it xd-d3"></i><i class="xd-it xd-d4"></i></div></div></div><div class="xd-cap">각 카드의 시작이 40ms 씩 밀린다 (데모는 느리게)</div></div>` },

  { key: "페이드 Fade / 페이드 업 Fade up", name: '페이드 / 페이드 업', en: 'Fade / Fade up', frame: 'br',
    desc: '페이드는 투명도만 바꿔 나타나는 가장 조용한 움직임이고, 페이드 업은 거기에 아래에서 살짝 떠오르는 움직임을 더한 것이다.',
    prompt: '본문 블록은 「페이드 업 300ms」: 투명도 0→1, 아래 12px→0. 위치가 바뀌면 안 되는 오버레이 딤은 위치 이동 없이 페이드만.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag">페이드</span><div class="xd-stk xd-g2"><div class="xd-card xd-fd"><b>이번 주 일정</b><i class="k-line w70"></i><i class="k-line w50"></i></div></div><div class="xd-cap">투명도만 0 → 1</div></div><div><span class="xd-tag xd-a">페이드 업</span><div class="xd-stk xd-g2"><div class="xd-card xd-fu"><b>이번 주 일정</b><i class="k-line w70"></i><i class="k-line w50"></i></div></div><div class="xd-cap">투명도 + 아래에서 12px 올라옴</div></div></div></div>` },

  { key: "슬라이드 Slide", name: '슬라이드', en: 'Slide', frame: 'br',
    desc: '요소가 화면 가장자리에서 위치를 밀며 들어오고 나가는 움직임. 어디서 왔는지 알려 줘서 닫을 때 어디로 돌아갈지도 짐작하게 한다.',
    prompt: '상세 드로어는 「오른쪽에서 슬라이드」: 폭 320px, 열림 250ms ease-out, 닫힘은 같은 방향으로 되돌아가기. 뒤 화면은 딤 처리.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-page"><div class="xd-bar"><b>주문 목록</b></div><div class="xd-rows"><i class="k-line w80"></i><i class="k-line w60"></i><i class="k-line w70"></i><i class="k-line w50"></i></div><div class="xd-dimm xd-dm"></div><div class="xd-drawer xd-sl"><b>주문 상세</b><i class="k-line w80"></i><i class="k-line w60"></i><span class="xd-btn">닫기 ›</span></div></div><div class="xd-capb">오른쪽에서 밀려 들어오고, 닫으면 같은 쪽으로 나간다</div></div>` },

  { key: "스케일 인 Scale in", name: '스케일 인', en: 'Scale in', frame: 'br',
    desc: '작은 크기에서 시작해 제 크기로 커지며 나타나는 움직임. 눌린 버튼 근처에서 팝오버가 커지며 나오면 어디서 나왔는지가 분명하다.',
    prompt: '필터 팝오버는 「스케일 인 150ms ease-out」: 0.95배에서 1배로, transform-origin 은 누른 버튼 쪽 모서리.',
    html: `<div class="xd-wrap"><div class="xd-scene xd-sc3"><div class="xd-btnm xd-on">필터 ▾</div><div class="xd-pop xd-sc"><b>상태</b><label><i class="xd-ck"></i>진행 중</label><label><i class="xd-ck xd-on"></i>완료</label><label><i class="xd-ck"></i>보류</label></div></div><div class="xd-cap">누른 버튼 모서리에서 작게 시작해 커진다</div></div>` },

  { key: "패럴랙스 Parallax", name: '패럴랙스', en: 'Parallax', frame: 'br',
    desc: '스크롤할 때 배경과 글이 서로 다른 속도로 움직여 깊이감을 주는 효과. 화려하지만 어지러움을 느끼는 사람이 있어 소개 페이지 정도에만 쓴다.',
    prompt: '소개 페이지 맨 위에 패럴랙스: 배경 이미지는 스크롤의 0.4배 속도, 제목 글은 1배. 움직임 줄이기 설정에서는 꺼서 고정.',
    html: `<div class="xd-wrap"><div class="xd-view"><div class="xd-bg xd-pbg"><i></i><i></i><i></i></div><div class="xd-fg xd-pfg"><b>우리 서비스 소개</b><span>일정과 비용을 한곳에서</span></div></div><div class="xd-arrows"><span>↕ 배경 느리게</span><span>↕ 글 빠르게</span></div><div class="xd-cap">스크롤하면 두 겹이 서로 다른 속도로 지나간다</div></div>` },

  { key: "스크롤 진행 바 Scroll progress", name: '스크롤 진행 바', en: 'Scroll progress', frame: 'br',
    desc: '글을 읽어 내려간 만큼 화면 맨 위의 가는 선이 차오르는 표시. 긴 글에서 지금 어디쯤인지 알려 준다.',
    prompt: '글 상세 맨 위에 높이 3px 진행 바 고정: 스크롤 비율만큼 width 가 0→100%, 색은 포인트 색, 움직임은 linear.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-prog"><i class="xd-pgbar"></i></div><div class="xd-article"><div class="xd-scrl"><b>출장비 정산 가이드</b><i class="k-line"></i><i class="k-line w80"></i><i class="k-line"></i><i class="k-line w60"></i><b>1. 영수증 준비</b><i class="k-line"></i><i class="k-line w70"></i><i class="k-line"></i><b>2. 신청서 작성</b><i class="k-line w80"></i><i class="k-line"></i><i class="k-line w50"></i></div></div></div>` },

  { key: "텍스트 리빌 Text reveal", name: '텍스트 리빌', en: 'Text reveal', frame: 'br',
    desc: '글이 줄마다 옅은 회색에서 진한 색으로 바뀌며 차례로 읽히는 연출. 소개 문구에서 읽는 속도에 맞춰 시선을 끌고 가는 데 쓴다.',
    prompt: '소개 문구 3줄을 「텍스트 리빌」: 처음엔 옅은 회색, 줄마다 0.4초 간격으로 진한 글자색으로. 움직임 줄이기에서는 처음부터 진하게.',
    html: `<div class="xd-wrap"><div class="xd-rev"><span class="xd-r1">흩어진 영수증과 일정을</span><span class="xd-r2">한곳에 모아 두면</span><span class="xd-r3">정산은 알아서 끝납니다.</span></div><div class="xd-steps"><span class="xd-s1">옅음</span><span>→</span><span class="xd-s2">진해짐</span></div><div class="xd-cap">줄이 순서대로 진해지며 읽는 순서를 안내한다</div></div>` },

  { key: "타이핑 Typewriter", name: '타이핑', en: 'Typewriter', frame: 'br',
    desc: 'AI 답변처럼 글자가 한 글자씩 쳐지며 이어지는 연출. 기다리는 동안 답이 만들어지고 있다는 느낌을 준다.',
    prompt: 'AI 답변은 글자가 이어서 나타나게(스트리밍) 하고 끝에 깜박이는 커서 표시. 서버에서 받은 만큼만 보여 주고, 일부러 느리게 만들지 않기.',
    html: `<div class="xd-wrap"><div class="xd-chat"><div class="xd-me">이번 주 일정 정리해 줘</div><div class="xd-ai"><b>AI</b><span class="xd-typ">월요일 회의 두 건이 있어요.</span></div></div><div class="xd-cap">한 글자씩 이어지고 끝에 커서가 깜박인다</div></div>` },

  { key: "카운트 업 Count up", name: '카운트 업', en: 'Count up', frame: 'br',
    desc: '숫자가 0에서 목표값까지 올라가며 멈추는 연출. 대시보드를 열 때 큰 숫자가 눈에 들어오게 한다. 값은 처음부터 정확해야 하고, 올라가는 시간은 1초 안쪽이 좋다.',
    prompt: '요약 카드의 숫자는 처음 보일 때 「0에서 목표값까지 카운트 업 1초 ease-out」. 움직임 줄이기에서는 바로 최종 숫자를 표시.',
    html: `<div class="xd-wrap"><div class="xd-kpis"><div class="xd-kpi"><span>신규 가입</span><b class="xd-cnt xd-c1"></b><em>명</em></div><div class="xd-kpi"><span>처리 완료율</span><b class="xd-cnt xd-c2"></b><em>%</em></div></div><div class="xd-cap">0에서 올라가다 목표값에서 멈춘다</div></div>` },

  { key: "스크램블 Scramble", name: '스크램블', en: 'Scramble', frame: 'br',
    desc: '뒤섞인 글자가 빠르게 바뀌다가 정답 글자로 맞춰지는 연출. 상태 문구가 바뀌는 순간에 시선을 모으는 데 쓰지만 읽기 어려워 길게 쓰지 않는다.',
    prompt: '상태 문구가 바뀔 때 「스크램블 600ms」: 무작위 글자가 몇 번 바뀐 뒤 「정산 완료」로 정착. 스크린 리더에는 최종 문구만 읽히게.',
    html: `<div class="xd-wrap"><div class="xd-scr2"><span class="xd-st xd-sa">랖솟봐뫈</span><span class="xd-st xd-sb">정삼완뵤</span><span class="xd-st xd-sd">정산완뵤</span><span class="xd-st xd-sf">정산 완료</span></div><div class="xd-cap">뒤섞인 글자가 몇 번 바뀐 뒤 제자리를 찾는다</div></div>` },

  { key: "블러 인 Blur in", name: '블러 인', en: 'Blur in', frame: 'br',
    desc: '흐릿한 상태에서 점점 또렷해지며 나타나는 연출. 이미지가 불러와지는 동안 흐린 미리보기를 먼저 보여 줄 때도 쓴다.',
    prompt: '히어로 제목은 「블러 인 500ms」: blur(8px)·투명도 0 에서 blur(0)·1 로. 이미지는 흐린 작은 버전을 먼저 두고 로드되면 선명하게.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag">제목</span><div class="xd-bl"><span class="xd-blt">한눈에 보는<br>이번 달 비용</span></div></div><div><span class="xd-tag">이미지</span><div class="xd-bl"><i class="xd-bli"></i></div></div></div><div class="xd-cap">흐림 → 또렷함</div></div>` },
  { key: "푸시 전환 Push", name: '푸시 전환', en: 'Push transition', frame: 'ph',
    desc: '다음 화면이 오른쪽에서 밀고 들어오고 지금 화면은 살짝 왼쪽으로 물러나는 이동. 모바일에서 앞으로 가기의 기본 움직임이고, 뒤로 가면 반대로 돌아간다.',
    prompt: '목록에서 항목을 누르면 상세 화면이 「오른쪽에서 푸시」: 상세 0.3초 ease-in-out, 목록은 30%만 왼쪽으로 물러남. 뒤로 가기는 반대 방향.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-stack"><div class="xd-pg xd-pushA"><div class="xd-bar"><b>메시지</b></div><div class="xd-li"><i class="xd-av"></i><div><b>김 팀장</b><span>회의 자료 확인 부탁드려요</span></div></div><div class="xd-li"><i class="xd-av"></i><div><b>총무팀</b><span>비품 신청이 승인됐어요</span></div></div><div class="xd-li"><i class="xd-av"></i><div><b>이 대리</b><span>점심 같이 하실래요?</span></div></div></div><div class="xd-pg xd-pushB"><div class="xd-bar"><span>‹</span><b>김 팀장</b></div><div class="xd-bub">회의 자료 확인 부탁드려요</div><div class="xd-bub xd-me2">네, 오후까지 볼게요</div></div></div><div class="xd-capb">앞으로 가기 = 오른쪽에서 밀고 들어옴</div></div>` },

  { key: "모달 등장 Modal present", name: '모달 등장', en: 'Modal present', frame: 'ph',
    desc: '새 작업 화면이 아래에서 올라와 지금 화면을 덮는 움직임. 지금 흐름과 별개의 작업이라는 신호이고, 닫으면 아래로 내려간다.',
    prompt: '「새 일정」 버튼을 누르면 입력 화면이 「아래에서 올라와 덮기」: 0.35초 ease-out, 뒤 화면은 살짝 작아지며 어두워짐. 닫을 땐 아래로.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-stack"><div class="xd-pg xd-mback"><div class="xd-bar"><b>일정</b><span class="xd-plus">＋</span></div><div class="xd-li"><i class="xd-av"></i><div><b>팀 회의</b><span>오전 10:00</span></div></div><div class="xd-li"><i class="xd-av"></i><div><b>고객 미팅</b><span>오후 2:00</span></div></div></div><div class="xd-dimm xd-dm2"></div><div class="xd-modal xd-mup"><span class="xd-grab"></span><b>새 일정</b><i class="xd-in">제목을 입력하세요</i><i class="xd-in">날짜 선택</i><span class="xd-btn xd-pri">저장</span></div></div><div class="xd-capb">아래에서 올라와 덮고, 닫으면 내려간다</div></div>` },

  { key: "탭 전환 Tab switch", name: '탭 전환', en: 'Tab switch', frame: 'ph',
    desc: '하단 탭을 누르면 화면이 옆으로 밀리지 않고 그 자리에서 바로 바뀐다. 탭은 서로 같은 위계의 장소라서 앞뒤 관계를 만들지 않는다.',
    prompt: '하단 탭 전환은 「밀지 않고 바로 교체」: 내용만 100ms 페이드로 바뀌고 선택 탭 색만 즉시 변경. 푸시 전환을 쓰지 않기.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-stack"><div class="xd-pg xd-tp1"><div class="xd-bar"><b>홈</b></div><div class="xd-pbody"><i class="k-ph-img"></i><i class="k-line w70"></i><i class="k-line w50"></i></div></div><div class="xd-pg xd-tp2"><div class="xd-bar"><b>검색</b></div><div class="xd-pbody"><i class="xd-in">⌕ 검색어 입력</i><i class="k-row"></i><i class="k-row"></i></div></div><div class="xd-pg xd-tp3"><div class="xd-bar"><b>마이</b></div><div class="xd-pbody"><i class="xd-av xd-big"></i><i class="k-line w50"></i><i class="k-line w30"></i></div></div></div><nav class="xd-nav"><span class="xd-n1">⌂<i>홈</i></span><span class="xd-n2">⌕<i>검색</i></span><span class="xd-n3">☺<i>마이</i></span></nav><div class="xd-capb xd-up2">✕ 옆으로 밀지 않음 ○ 그 자리에서 교체</div></div>` },

  { key: "공유 요소 전환 Shared element (카드 확장)", name: '공유 요소 전환', en: 'Shared element (카드 확장)', frame: 'ph',
    desc: '누른 카드가 그대로 커지면서 상세 화면이 되는 전환. 눈이 같은 물체를 따라가기 때문에 목록과 상세가 이어진 곳이라는 걸 알 수 있다.',
    prompt: '상품 카드를 누르면 「공유 요소 전환」: 카드 이미지가 제 자리에서 화면 폭으로 0.4초 동안 커지며 상세 화면이 되고, 뒤로 가면 같은 자리로 줄어든다.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-stack"><div class="xd-pg"><div class="xd-bar"><b>둘러보기</b></div><div class="xd-gridc"><i class="xd-gi"></i><i class="xd-gi xd-gfade"></i><i class="xd-gi xd-gfade"></i><i class="xd-gi xd-gfade"></i></div></div><div class="xd-hero"></div><div class="xd-detail"><b>가죽 노트 커버</b><span>29,000원</span><i class="k-line w80"></i><i class="k-line w60"></i></div></div><div class="xd-capb">누른 카드가 커져서 상세 화면이 된다</div></div>` },

  { key: "메뉴 변신 Morph", name: '메뉴 변신', en: 'Menu morph', frame: 'ph',
    desc: '햄버거 아이콘(≡)이 부드럽게 ✕ 로 바뀌는 움직임. 같은 버튼이 열기에서 닫기로 역할이 바뀌었다는 걸 모양 변화로 알려 준다.',
    prompt: '메뉴 버튼을 누르면 「≡ 가 ✕ 로 변신 250ms」: 위·아래 막대는 45도로 회전해 교차, 가운데 막대는 사라짐. 아래로 메뉴 목록이 펼쳐짐.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-bar"><b>마이앱</b><span class="xd-burger"><i></i><i></i><i></i></span></div><div class="xd-mlist"><span>홈</span><span>신청 내역</span><span>설정</span></div><div class="xd-pbody"><i class="k-line w70"></i><i class="k-line w50"></i></div><div class="xd-capb">≡ → ✕ 로 접히며 메뉴가 펼쳐진다</div></div>` },

  { key: "좋아요 버스트 Like burst", name: '좋아요 버스트', en: 'Like burst', frame: 'ph',
    desc: '좋아요를 누르면 하트가 톡 커졌다 터지며 작은 조각이 퍼지는 반응. 눌렀다는 확인을 즐거운 피드백으로 돌려준다.',
    prompt: '하트를 누르면 「좋아요 버스트 500ms」: 회색→빨강, 1.3배로 커졌다 1배로, 주변에 작은 점 6개가 퍼지며 사라짐. 한 번 더 누르면 조용히 해제.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-bar"><b>피드</b></div><div class="xd-post"><div class="xd-pimg"></div><div class="xd-pact"><span class="xd-heart"><u class="xd-k1"></u><u class="xd-k2"></u><u class="xd-k3"></u><u class="xd-k4"></u><u class="xd-k5"></u><u class="xd-k6"></u><b class="xd-hh">♥</b></span><span class="xd-cnt2">좋아요 128</span></div><i class="k-line w70"></i></div><div class="xd-capb">누르는 순간 하트가 톡 터진다</div></div>` },

  { key: "체크 그리기 Check draw", name: '체크 그리기', en: 'Check draw', frame: 'ph',
    desc: '완료 체크 표시가 선을 그리듯 슥 그려지는 움직임. 작은 성공을 또렷하게 알려 주면서 부담스럽지 않다.',
    prompt: '송금 완료 화면의 체크 아이콘은 「원이 그려지고 체크가 슥 그려지는 600ms」. 완료 문구는 아이콘과 동시에 나타나고, 움직임 줄이기에서는 완성된 모양만.',
    html: `<div class="xd-wrap"><div class="xd-done"><svg class="xd-chk" viewBox="0 0 52 52"><circle class="xd-chk-c" cx="26" cy="26" r="23"/><path class="xd-chk-p" d="M14 27l8 8 16-17"/></svg><b>송금이 완료됐어요</b><span>김민수님께 30,000원</span><span class="xd-btn xd-pri xd-wide">확인</span></div></div>` },

  { key: "컨페티 Confetti", name: '컨페티', en: 'Confetti', frame: 'ph',
    desc: '큰 성취가 끝났을 때 색 종이 조각이 떨어지는 축하 연출. 평소 자잘한 완료에는 쓰지 않고, 한 번뿐인 큰 순간에만 쓴다.',
    prompt: '첫 가입 완료 화면에서만 「컨페티 1.5초」: 색종이 14개가 위에서 떨어지며 사라짐. 반복하지 않고, 움직임 줄이기에서는 끄기.',
    html: `<div class="xd-wrap"><div class="xd-conf"><i class="xd-cf" style="left:8%;--bg:#ff6b6b;--dl:0s"></i><i class="xd-cf" style="left:20%;--bg:#ffd166;--dl:.3s"></i><i class="xd-cf" style="left:32%;--bg:#4dabf7;--dl:.1s"></i><i class="xd-cf" style="left:44%;--bg:#51cf66;--dl:.5s"></i><i class="xd-cf" style="left:56%;--bg:#ff6b6b;--dl:.2s"></i><i class="xd-cf" style="left:68%;--bg:#cc5de8;--dl:.6s"></i><i class="xd-cf" style="left:80%;--bg:#ffd166;--dl:.15s"></i><i class="xd-cf" style="left:90%;--bg:#4dabf7;--dl:.45s"></i><i class="xd-cf" style="left:14%;--bg:#51cf66;--dl:.7s"></i><i class="xd-cf" style="left:38%;--bg:#cc5de8;--dl:.9s"></i><i class="xd-cf" style="left:62%;--bg:#4dabf7;--dl:.8s"></i><i class="xd-cf" style="left:86%;--bg:#ff6b6b;--dl:1s"></i></div><div class="xd-done xd-cc"><b class="xd-emo">★</b><b>가입을 환영해요!</b><span>첫 혜택 쿠폰이 도착했어요</span><span class="xd-btn xd-pri xd-wide">시작하기</span></div></div>` },

  { key: "러버밴드 Rubber band (오버스크롤)", name: '러버밴드', en: 'Rubber band (오버스크롤)', frame: 'ph',
    desc: '목록 맨 위나 맨 아래에서 더 끌면 고무줄처럼 늘어났다가 튕겨 돌아오는 움직임. 더 갈 곳이 없다는 걸 손끝으로 알려 준다.',
    prompt: '목록 끝에서 더 끌면 「러버밴드」: 끌수록 저항이 커져 최대 48px 늘어나고, 놓으면 살짝 지나쳤다가 제자리로 돌아옴.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-bar"><b>주문 내역</b></div><div class="xd-rb"><span class="xd-end">여기가 맨 위예요</span><div class="xd-rbl xd-rbm"><i class="k-row"></i><i class="k-row"></i><i class="k-row"></i><i class="k-row"></i><i class="k-row"></i></div></div><div class="xd-capb">끌면 늘어나고, 놓으면 튕겨 돌아온다</div></div>` },

  { key: "줄인 움직임 Reduced motion", name: '줄인 움직임', en: 'Reduced motion', frame: 'br',
    desc: '운영체제에서 움직임 줄이기를 켠 사람은 화면의 이동·튕김·회전이 불편하거나 어지럽다. 그런 설정에서는 움직임을 끄고 바로 바뀌거나 페이드만 쓴다.',
    prompt: '모든 움직임에 「@media (prefers-reduced-motion: reduce)」 를 항상 적용: 이동·확대·회전 애니메이션은 끄고, 필요한 상태 변화는 페이드 없이 즉시 바뀌게.',
    html: `<div class="xd-wrap"><div class="xd-two"><div class="xd-rmc"><span class="xd-tag xd-bad">움직임 켬</span><div class="xd-rm1"><i class="xd-bounce"></i><i class="xd-slideb"></i></div><div class="xd-cap">튀고 밀리며 이동</div></div><div class="xd-rmc"><span class="xd-tag xd-ok">줄인 움직임</span><div class="xd-rm1"><i class="xd-still"></i><i class="xd-still xd-st2"></i></div><div class="xd-cap">같은 상태를 바로 표시</div></div></div><div class="xd-code">@media (prefers-reduced-motion: reduce) {<br>&nbsp;&nbsp;* { animation: none; transition: none; }<br>}</div></div>` },
  { key: "패딩 Padding", name: '패딩', en: 'Padding', frame: 'br',
    desc: '상자 안쪽, 테두리와 내용 사이의 빈 공간. 색이 칠해진 부분이 패딩이다. 너무 좁으면 답답하고 내용이 테두리에 붙어 보인다.',
    prompt: '카드 안쪽 패딩 16px(위아래 12px): 제목과 본문이 테두리에 붙지 않게. 카드 사이 간격은 패딩이 아니라 마진·갭으로 따로 지정.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag xd-bad">✕ 패딩 0</span><div class="xd-bx xd-pd0"><b>청구서</b><span>이번 달 사용 내역</span></div></div><div><span class="xd-tag xd-ok">○ 패딩 16px</span><div class="xd-bx xd-pd16"><div class="xd-inner"><b>청구서</b><span>이번 달 사용 내역</span></div><em class="xd-dim1">16</em></div></div></div><div class="xd-cap">색 띠 = 패딩. 테두리 <b>안쪽</b>의 여유</div></div>` },

  { key: "마진 Margin", name: '마진', en: 'Margin', frame: 'br',
    desc: '상자 바깥, 다른 요소와의 거리. 줄무늬 띠가 마진이다. 서로 다른 덩어리를 떼어 놓아 같은 묶음인지 다른 묶음인지 구분하게 한다.',
    prompt: '섹션 제목과 카드 묶음 사이 「섹션 사이 마진 24px」, 같은 섹션 안 카드끼리는 8px. 간격이 위계(가까움 = 같은 묶음)를 보여 주게.',
    html: `<div class="xd-wrap"><div class="xd-mg"><div class="xd-bx2"><b>공지사항</b><span>점검 안내</span></div><div class="xd-mgz"><em>마진 24px</em></div><div class="xd-bx2"><b>이벤트</b><span>가입 혜택 안내</span></div></div><div class="xd-cap">줄무늬 = 마진. 테두리 <b>바깥</b>의 거리</div></div>` },

  { key: "갭 Gap", name: '갭', en: 'Gap', frame: 'br',
    desc: '나란히 놓인 요소들 사이의 일정한 간격(flex·grid). 각 요소에 마진을 따로 주지 않고 부모에서 한 번에 정해 균일하게 만든다.',
    prompt: '버튼 줄은 flex 로 「버튼 사이 gap 8px」: 각 버튼에 margin 을 따로 주지 않고 부모 컨테이너에 gap 한 번만.',
    html: `<div class="xd-wrap"><span class="xd-tag">flex · gap: 8px</span><div class="xd-gp"><span class="xd-btn">취소</span><i class="xd-gz">8</i><span class="xd-btn">임시저장</span><i class="xd-gz">8</i><span class="xd-btn xd-pri">제출</span></div><span class="xd-tag">grid · gap: 12px</span><div class="xd-gg"><i></i><i></i><i></i><i></i></div><div class="xd-cap">색 띠 = 요소 사이 간격(gap)</div></div>` },

  { key: "줄 간격 Line height", name: '줄 간격', en: 'Line height', frame: 'br',
    desc: '글줄과 글줄 사이의 높이. 너무 좁으면 줄이 엉겨 읽기 어렵고, 너무 넓으면 줄이 끊겨 보인다. 한글 본문은 보통 글자 크기의 1.5배 안팎.',
    prompt: '본문 줄 간격은 「line-height 1.6」 (글자 14px 이면 약 22px). 제목은 1.3, 버튼 안 글자는 1 로 따로.',
    html: `<div class="xd-wrap"><div class="xd-three"><div><span class="xd-tag xd-bad">1.0 좁음</span><p class="xd-lh1">월말 정산은 영수증을 모아 한꺼번에 신청해 주세요. 누락되면 다음 달에 처리됩니다.</p></div><div><span class="xd-tag xd-ok">1.6 알맞음</span><p class="xd-lh2">월말 정산은 영수증을 모아 한꺼번에 신청해 주세요. 누락되면 다음 달에 처리됩니다.</p></div><div><span class="xd-tag xd-bad">2.4 넓음</span><p class="xd-lh3">월말 정산은 영수증을 모아 한꺼번에 신청해 주세요. 누락되면 다음 달에 처리됩니다.</p></div></div></div>` },

  { key: "자간 Letter spacing", name: '자간', en: 'Letter spacing', frame: 'br',
    desc: '글자와 글자 사이의 간격. 본문은 기본값 그대로 두고, 영문 대문자 라벨은 조금 벌리고, 큰 제목은 살짝 좁히는 식으로 쓴다.',
    prompt: '큰 제목은 「letter-spacing -0.02em」, 영문 대문자 라벨은 「+0.08em」, 한글 본문은 0 그대로. 본문 자간을 임의로 좁히지 않기.',
    html: `<div class="xd-wrap"><div class="xd-ls"><div><span class="xd-tag">-0.05em 너무 좁음</span><b class="xd-lsa">월간 비용 보고서</b></div><div><span class="xd-tag xd-ok">0 / -0.02em 제목 기본</span><b class="xd-lsb">월간 비용 보고서</b></div><div><span class="xd-tag xd-bad">+0.2em 너무 넓음</span><b class="xd-lsc">월간 비용 보고서</b></div><div><span class="xd-tag xd-ok">영문 대문자 라벨 +0.08em</span><b class="xd-lsd">SETTINGS</b></div></div></div>` },

  { key: "정렬 Alignment", name: '정렬', en: 'Alignment', frame: 'br',
    desc: '글과 숫자를 어느 쪽 선에 맞출지. 글자는 왼쪽, 숫자 열은 오른쪽에 맞춰야 자릿수가 줄지어 비교가 쉽다.',
    prompt: '표에서 「품목은 왼쪽 정렬, 금액 열은 오른쪽 정렬」에 숫자는 고정폭(tabular-nums). 열 제목도 열 내용과 같은 쪽으로.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag xd-bad">✕ 금액 왼쪽</span><table class="xd-tb"><tr><th>품목</th><th>금액</th></tr><tr><td>복사용지</td><td>8,900</td></tr><tr><td>모니터</td><td>329,000</td></tr><tr><td>마우스</td><td>12,500</td></tr></table></div><div><span class="xd-tag xd-ok">○ 금액 오른쪽</span><table class="xd-tb xd-tr"><tr><th>품목</th><th>금액</th></tr><tr><td>복사용지</td><td>8,900</td></tr><tr><td>모니터</td><td>329,000</td></tr><tr><td>마우스</td><td>12,500</td></tr></table></div></div><div class="xd-cap">오른쪽에 맞추면 자릿수가 세로로 줄지어 크기를 바로 비교</div></div>` },

  { key: "위계 Hierarchy", name: '위계', en: 'Hierarchy', frame: 'br',
    desc: '크기·굵기·색으로 무엇이 먼저 읽히고 무엇이 부가 설명인지 차이를 두는 것. 모두 같은 모양이면 눈이 어디서 시작할지 모른다.',
    prompt: '카드 글자는 「제목 > 소제목 > 본문 3단」: 제목 18px 굵게, 소제목 14px 중간 굵기, 본문 12px 옅은 회색. 단계 사이 크기 차이를 분명히.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag xd-bad">✕ 모두 같음</span><div class="xd-bx3 xd-flat"><b>환불 안내</b><b>기간</b><span>구매 후 7일 이내 가능</span><b>방법</b><span>마이페이지에서 신청</span></div></div><div><span class="xd-tag xd-ok">○ 3단 위계</span><div class="xd-bx3"><b class="xd-h1">환불 안내</b><b class="xd-h2">기간</b><span class="xd-h3">구매 후 7일 이내 가능</span><b class="xd-h2">방법</b><span class="xd-h3">마이페이지에서 신청</span></div></div></div><div class="xd-lev"><span>① 제목</span><span>② 소제목</span><span>③ 본문</span></div></div>` },

  { key: "디자인 토큰 Design token", name: '디자인 토큰', en: 'Design token', frame: 'br',
    desc: '색·간격·모서리 같은 값에 이름을 붙여 두고 화면에서는 이름으로만 쓰는 약속. 값이 바뀌어도 이름 하나만 고치면 화면 전체가 따라 바뀐다.',
    prompt: '색과 간격은 「정해 둔 토큰만, 새 색 금지」: 배경은 color-bg, 글자는 color-text, 포인트는 color-accent, 간격은 space-2·space-3.',
    html: `<div class="xd-wrap"><div class="xd-tkrow"><div class="xd-tcard"><b>예약 확인</b><span>내일 오후 3시</span><span class="xd-btn xd-pri">변경하기</span></div><div class="xd-tmap"><div><i class="xd-sw" style="background:#fff;border:1px solid #ccd"></i><code>color-bg</code></div><div><i class="xd-sw" style="background:#16191f"></i><code>color-text</code></div><div><i class="xd-sw" style="background:#2f6bff"></i><code>color-accent</code></div><div><i class="xd-sw xd-rdx"></i><code>radius-m 8px</code></div><div><i class="xd-sw xd-spc"></i><code>space-3 12px</code></div></div></div><div class="xd-cap">값 대신 이름을 쓰면 한 곳만 바꿔도 전체가 바뀐다</div></div>` },

  { key: "터치 영역 Touch target", name: '터치 영역', en: 'Touch target', frame: 'ph',
    desc: '손가락으로 눌러서 반응하는 최소 영역. 모바일은 44px 이상이어야 오타 없이 눌린다. 아이콘이 작아도 누르는 영역은 키워 둔다.',
    prompt: '아이콘 버튼은 아이콘이 20px 이어도 「터치 영역 44×44px 이상」, 인접한 버튼 사이 8px. 웹은 최소 24px 확보.',
    html: `<div class="xd-wrap"><span class="xd-tag xd-bad">✕ 영역 24px</span><div class="xd-tt"><span class="xd-t24">♡</span><span class="xd-t24">↗</span><span class="xd-t24">⋮</span><em>옆 버튼을 누르기 쉬움</em></div><span class="xd-tag xd-ok">○ 영역 44px</span><div class="xd-tt"><span class="xd-t44">♡</span><span class="xd-t44">↗</span><span class="xd-t44">⋮</span><em>점선 = 눌리는 범위</em></div><div class="xd-fing"><i></i><span>손가락 끝 약 44px</span></div></div>` },

  { key: "다크 모드 Dark mode", name: '다크 모드', en: 'Dark mode', frame: 'br',
    desc: '어두운 배경에 밝은 글자로 바꾼 색 모드. 단순히 색을 뒤집는 게 아니라 순검정·순백을 피하고 포인트 색도 어두운 바탕에 맞게 따로 고른다.',
    prompt: '다크 모드 토큰 별도 정의: 배경 #14161a(순검정 아님), 글자 #e8eaed(순백 아님), 포인트는 밝은 파랑 #8ab4ff. 그림자 대신 면 밝기 차이로 층을 표현.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag">라이트</span><div class="xd-mode"><b>오늘 일정</b><span>회의 3건</span><i class="xd-chip">확인</i></div></div><div><span class="xd-tag">다크</span><div class="xd-mode xd-dark"><b>오늘 일정</b><span>회의 3건</span><i class="xd-chip">확인</i></div></div></div><div class="xd-cap">배경 #14161a · 글자 #e8eaed · 포인트는 더 밝은 파랑</div></div>` },

  { key: "고대비 모드 High contrast", name: '고대비 모드', en: 'High contrast', frame: 'br',
    desc: '글자·테두리와 배경의 밝기 차이를 크게 높인 색 모드. 저시력 사용자나 밝은 야외에서 화면을 보는 사람에게 필요하다.',
    prompt: '라이트·고대비 두 모드 토큰을 같이 만들어 줘: 고대비는 글자 대비 7:1 이상, 테두리 2px 검정, 비활성도 구분되게, 링크는 밑줄.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag">기본 (대비 약 3:1)</span><div class="xd-hc"><b>회원 정보</b><span>이름과 연락처를 입력</span><i class="xd-inp">이름</i><span class="xd-btn xd-pri">저장</span></div></div><div><span class="xd-tag xd-ok">고대비 (21:1)</span><div class="xd-hc xd-hi"><b>회원 정보</b><span>이름과 연락처를 입력</span><i class="xd-inp">이름</i><span class="xd-btn xd-pri">저장</span></div></div></div><div class="xd-cap">글자는 순수 검정·흰색, 테두리는 굵게, 상태는 색 + 모양</div></div>` },

  { key: "원시 토큰 Primitive token", name: '원시 토큰', en: 'Primitive token', frame: 'br',
    desc: '색·크기의 원재료 값에 번호나 숫자 이름을 붙인 가장 아래 층(blue-500, 16px). 어디에 쓰는지는 모르고 값만 담고 있어서 화면 코드가 직접 가리키지 않는다.',
    prompt: '원시 토큰 팔레트와 간격 스케일(blue-50~900, 4·8·16·24px)을 정의하되 「화면 코드에서는 원시 토큰을 직접 쓰지 않기」 — 반드시 시맨틱 토큰을 거치게.',
    html: `<div class="xd-wrap"><div class="xd-pal"><i style="background:#eaf1ff">50</i><i style="background:#c4d8ff">100</i><i style="background:#8fb4ff">300</i><i style="background:#2f6bff;color:#fff">500</i><i style="background:#1b45b3;color:#fff">700</i><i style="background:#0e2459;color:#fff">900</i></div><div class="xd-nm">blue-50 … blue-900 <em>색 원재료</em></div><div class="xd-spcs"><i style="width:4px"></i><i style="width:8px"></i><i style="width:16px"></i><i style="width:24px"></i><i style="width:40px"></i></div><div class="xd-nm">space-4 · 8 · 16 · 24 · 40 <em>크기 원재료</em></div><div class="xd-bad2"><span class="xd-tag xd-bad">✕ 화면에서 직접</span><code>button { background: blue-500 }</code></div></div>` },

  { key: "시맨틱 토큰 Semantic token", name: '시맨틱 토큰', en: 'Semantic token', frame: 'br',
    desc: '배경·글자·강조처럼 쓰임새로 이름 지은 층. 원시 토큰을 가리키기만 해서 모드가 바뀌면 가리키는 대상만 바꾸면 되고, 화면 코드는 그대로다.',
    prompt: '색은 시맨틱 토큰으로만: color-bg-brand → 라이트에선 blue-500, 다크에선 blue-300 을 가리키게. 화면 코드에 blue-500 같은 원시 이름을 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-map"><div class="xd-mh"><span></span><span>라이트</span><span>다크</span></div><div class="xd-mr"><code>color-bg</code><i><s style="background:#fff;border:1px solid #ccd"></s>white</i><i><s style="background:#14161a"></s>gray-900</i></div><div class="xd-mr"><code>color-text</code><i><s style="background:#16191f"></s>gray-900</i><i><s style="background:#e8eaed;border:1px solid #ccd"></s>gray-100</i></div><div class="xd-mr"><code>color-brand</code><i><s style="background:#2f6bff"></s>blue-500</i><i><s style="background:#8ab4ff"></s>blue-300</i></div></div><div class="xd-cap">화면은 왼쪽 이름만 쓴다 · 오른쪽 가리키는 값만 모드마다 바뀐다</div></div>` },

  { key: "반응형 토큰 Responsive token", name: '반응형 토큰', en: 'Responsive token', frame: 'br',
    desc: '같은 이름이 화면 크기에 따라 다른 값을 갖는 토큰. 글자 크기나 여백을 PC·모바일별로 따로 코딩하지 않고 이름 하나로 쓴다.',
    prompt: '글자·여백은 반응형 토큰으로: font-title 은 PC 28px·모바일 22px, space-page 는 PC 32px·모바일 16px. 화면마다 px 을 직접 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-rsp"><div class="xd-pc"><span class="xd-lbl">PC</span><div class="xd-pcb"><b class="xd-ttl1">제목</b><i class="k-line"></i><i class="k-line w70"></i></div></div><div class="xd-mo"><span class="xd-lbl">모바일</span><div class="xd-mob"><b class="xd-ttl2">제목</b><i class="k-line"></i><i class="k-line w70"></i></div></div></div><table class="xd-tb xd-rt"><tr><th>토큰</th><th>PC</th><th>모바일</th></tr><tr><td>font-title</td><td>28px</td><td>22px</td></tr><tr><td>space-page</td><td>32px</td><td>16px</td></tr></table></div>` },
  { key: "앵커링 Anchoring", name: '앵커링', en: 'Anchoring', frame: 'br',
    desc: '사람은 가장 먼저 본 숫자를 기준으로 삼아 뒤의 값을 판단한다. 취소선이 그어진 원래 가격 옆의 판매가가 더 싸게 느껴지는 이유다. 실제 판매했던 가격일 때만 쓴다.',
    prompt: '상품 가격 영역에 정가를 취소선으로 먼저, 그 옆에 할인가를 크게: 「정가 120,000원 → 79,000원 34% 할인」. 실제로 판매한 적 없는 가짜 정가는 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-two"><div class="xd-pc2"><span class="xd-tag">기준 없음</span><div class="xd-prod"><i class="xd-pim"></i><b>무선 키보드</b><strong>79,000원</strong><span class="xd-cap">비싼가? 싼가?</span></div></div><div class="xd-pc2"><span class="xd-tag xd-ok">앵커 있음</span><div class="xd-prod"><i class="xd-pim"></i><b>무선 키보드</b><s class="xd-old">120,000원</s><div class="xd-sale"><em>34%</em><strong>79,000원</strong></div><span class="xd-cap">먼저 본 120,000이 기준</span></div></div></div></div>` },

  { key: "타협 효과 Compromise effect", name: '타협 효과', en: 'Compromise effect', frame: 'br',
    desc: '선택지가 셋이면 극단을 피하고 가운데를 고르기 쉽다. 요금제를 세 단계로 두고 원하는 플랜을 가운데에 놓는 이유다.',
    prompt: '요금제 3단 카드: 가운데 「스탠다드」에 「추천」 배지와 강조 테두리. 오른쪽 아래에 선택 비율 막대를 넣어 가운데가 많이 선택됨을 보여 줘.',
    html: `<div class="xd-wrap"><div class="xd-plans"><div class="xd-plan"><b>베이직</b><strong>5,000원</strong><span>기능 3개</span></div><div class="xd-plan xd-mid"><em>추천</em><b>스탠다드</b><strong>9,000원</strong><span>기능 8개</span></div><div class="xd-plan"><b>프리미엄</b><strong>19,000원</strong><span>기능 전체</span></div></div><div class="xd-pick"><span>선택 비율</span><div class="xd-pbarx"><i style="width:18%">18%</i><i class="xd-hi2" style="width:57%">57%</i><i style="width:25%">25%</i></div></div><div class="xd-cap">극단보다 가운데가 안전해 보인다</div></div>` },

  { key: "손실 회피 Loss aversion", name: '손실 회피', en: 'Loss aversion', frame: 'br',
    desc: '같은 크기라도 얻는 기쁨보다 잃는 아픔을 더 크게 느낀다. 해지 화면에서 무엇을 잃는지 알려 주면 신중해진다. 실제로 잃는 것만 사실대로 보여 줘야 한다.',
    prompt: '구독 해지 확인 창에 「해지하면 사라지는 것」 목록을 보여 줘: 적립 포인트 3,200P 소멸, 무료 배송 혜택 종료. 사실만 쓰고 죄책감을 주는 문구는 쓰지 않기.',
    html: `<div class="xd-wrap"><div class="xd-two xd-top"><div><span class="xd-tag">얻는 쪽 표현</span><div class="xd-dlg"><b>구독 유지 시</b><span>혜택을 계속 받아요</span><span class="xd-btn">유지</span></div></div><div><span class="xd-tag xd-ok">잃는 쪽 표현</span><div class="xd-dlg xd-lossd"><b>해지하면 사라져요</b><ul><li>적립 포인트 3,200P 소멸</li><li>무료 배송 혜택 종료</li></ul><div class="xd-btns"><span class="xd-btn xd-sm">그래도 해지</span><span class="xd-btn xd-sm xd-pri">유지</span></div></div></div></div><div class="xd-cap">같은 정보라도 잃는 것이 더 크게 느껴진다</div></div>` },

  { key: "기본값 효과 Default effect", name: '기본값 효과', en: 'Default effect', frame: 'br',
    desc: '사람들은 처음 정해져 있는 값을 그대로 쓰는 경우가 많다. 그래서 기본값은 대부분에게 이로운 쪽으로 정해야 하고, 사용자에게 불리한 쪽으로 몰래 켜 두면 안 된다.',
    prompt: '배송 옵션은 「일반 배송(무료)」가 기본 선택, 마케팅 수신 동의는 기본 꺼짐. 사용자가 바꾸기 쉽게 모든 옵션을 한눈에 보이게.',
    html: `<div class="xd-wrap"><div class="xd-frm"><b>배송 방법</b><label class="xd-rad xd-sel"><i class="xd-ro xd-on"></i>일반 배송 · 무료 <em>기본값</em></label><label class="xd-rad"><i class="xd-ro"></i>빠른 배송 · 3,000원</label><label class="xd-rad"><i class="xd-ro"></i>매장 수령</label></div><div class="xd-stat"><span>바꾸지 않고 그대로 쓰는 사람</span><div class="xd-pbarx"><i class="xd-hi2" style="width:82%">82%</i><i style="width:18%">18%</i></div></div><div class="xd-cap">처음 정한 값이 곧 대부분의 선택이 된다</div></div>` },

  { key: "사회적 증거 Social proof", name: '사회적 증거', en: 'Social proof', frame: 'br',
    desc: '사람은 자신이 확신하지 못할 때 다른 사람들의 선택을 따라간다. 후기·평점·신청 수 같은 표시가 믿음을 준다. 실제 수치만 써야 한다.',
    prompt: '강의 카드에 별점 4.8(후기 1,240개), 「이번 주 312명 신청」, 후기 한 줄 인용을 넣어 줘. 수치는 실제 데이터에서만 가져오기.',
    html: `<div class="xd-wrap"><div class="xd-crs"><i class="xd-pim xd-wide2"></i><b>엑셀 업무 자동화 입문</b><div class="xd-rate"><span class="xd-star">★★★★★</span><b>4.8</b><span>후기 1,240개</span></div><div class="xd-hot"><i>●</i> 이번 주 312명이 신청했어요</div><div class="xd-rev2">“퇴근이 한 시간 빨라졌어요” <em>— 수강생 후기</em></div><span class="xd-btn xd-pri">수강 신청</span></div></div>` },

  { key: "희소성 Scarcity", name: '희소성', en: 'Scarcity', frame: 'br',
    desc: '얼마 남지 않았다고 하면 사람은 서둘러 결정한다. 실제 재고와 마감 시간을 정직하게 보여 줄 때만 쓰고, 거짓 카운트다운은 신뢰를 잃는다.',
    prompt: '상품 카드에 실제 재고 기준 「남은 수량 3개」 배지와 재고 막대, 마감 시각 표시. 재고가 충분하면 표시를 숨기고 가짜 카운트다운은 만들지 않기.',
    html: `<div class="xd-wrap"><div class="xd-crs"><i class="xd-pim xd-wide2"></i><b>한정판 노트 세트</b><div class="xd-stk2"><span class="xd-low">남은 수량 3개</span><div class="xd-meter"><i style="width:12%"></i></div></div><div class="xd-time">마감까지 <b>02:14:09</b></div><span class="xd-btn xd-pri">지금 담기</span><span class="xd-cap">실제 재고·마감일 때만 표시</span></div></div>` },

  { key: "가변 보상 Variable reward", name: '가변 보상', en: 'Variable reward', frame: 'ph',
    desc: '매번 같은 결과가 아니라 가끔 좋은 게 나오는 보상은 자꾸 확인하게 만든다. 당겨서 새로고침할 때 새 글이 있을 때도 없을 때도 있는 것이 그 예다.',
    prompt: '당겨서 새로고침: 결과가 「새 글 5개 / 새 글 없음 / 추천 글 1개」처럼 매번 달라질 수 있음. 중독을 노린 무한 반복 대신 사용자가 멈출 수 있는 끝을 두기.',
    html: `<div class="xd-wrap xd-p0"><div class="xd-bar"><b>피드</b></div><div class="xd-ptr xd-pt"><span class="xd-sp0">↻</span></div><div class="xd-rsl"><span class="xd-r1b">새 글 5개</span><span class="xd-r2b">새 글 없음</span><span class="xd-r3b">★ 추천 글 1개</span></div><div class="xd-pfd"><i class="k-row"></i><i class="k-row"></i><i class="k-row"></i></div><div class="xd-capb">당길 때마다 결과가 달라서 또 당기게 된다</div></div>` },

  { key: "힉의 법칙 Hick's law", name: '힉의 법칙', en: "Hick's law", frame: 'br',
    desc: '선택지가 늘수록 고르는 데 걸리는 시간이 늘어난다. 한 번에 보여 줄 선택지는 적게, 많으면 묶거나 단계로 나눈다.',
    prompt: '문의 유형 선택은 한 화면에 12개를 늘어놓지 말고 「3~4개 큰 분류 → 선택하면 세부 항목」 2단계로. 가장 많이 쓰는 것을 맨 앞에.',
    html: `<div class="xd-wrap"><div class="xd-two"><div><span class="xd-tag xd-bad">✕ 선택지 12개</span><div class="xd-opts"><i>배송</i><i>환불</i><i>교환</i><i>결제</i><i>쿠폰</i><i>포인트</i><i>회원</i><i>탈퇴</i><i>오류</i><i>제안</i><i>제휴</i><i>기타</i></div><div class="xd-tm"><i style="width:92%"></i><span>고르는 시간 ↑</span></div></div><div><span class="xd-tag xd-ok">○ 4개로 묶음</span><div class="xd-opts xd-o4"><i>주문·배송</i><i>결제·환불</i><i>회원 정보</i><i>기타</i></div><div class="xd-tm"><i style="width:34%"></i><span>고르는 시간 ↓</span></div></div></div><div class="xd-cap">선택지 수 ↑ → 결정 시간 ↑</div></div>` },

  { key: "피츠의 법칙 Fitts's law", name: '피츠의 법칙', en: "Fitts's law", frame: 'br',
    desc: '목표물이 크고 가까울수록 누르기 쉽고 빠르다. 자주 쓰는 주 버튼은 크게, 손이나 마우스가 있는 곳 가까이에 둔다.',
    prompt: '결제 화면의 「결제하기」 는 「폭 전체 높이 48px, 엄지가 닿는 하단」에 두고, 작은 취소 링크는 멀리 떨어뜨려 실수 눌림을 막기.',
    html: `<div class="xd-wrap"><div class="xd-ft"><span class="xd-tag xd-bad">✕ 작고 멀다</span><div class="xd-path"><i class="xd-cur">➤</i><i class="xd-dash"></i><span class="xd-tgt xd-small">확인</span></div></div><div class="xd-ft"><span class="xd-tag xd-ok">○ 크고 가깝다</span><div class="xd-path"><i class="xd-cur" style="--dx:22px">➤</i><i class="xd-dash xd-sh2"></i><span class="xd-tgt xd-bigt">결제하기</span></div></div><div class="xd-cap">거리 D 가 짧고 목표 폭 W 가 클수록 쉽다</div></div>` },

  { key: "점진적 공개 Progressive disclosure", name: '점진적 공개', en: 'Progressive disclosure', frame: 'br',
    desc: '처음에는 꼭 필요한 핵심만 보여 주고, 자세한 건 사용자가 펼칠 때 보여 주는 방식. 화면이 단순해져 처음 쓰는 사람도 막히지 않는다.',
    prompt: '신청 폼은 이름·연락처만 기본으로 보이고, 「상세 설정 ▾」 를 누르면 알림·공개 범위 같은 고급 항목이 부드럽게 펼쳐지게. 필수 항목은 숨기지 않기.',
    html: `<div class="xd-wrap"><div class="xd-form"><b>모임 만들기</b><i class="xd-inp">모임 이름</i><i class="xd-inp">연락처</i><div class="xd-more"><span class="xd-mt">상세 설정 <u class="xd-car">▾</u></span><div class="xd-adv xd-ad"><i class="xd-inp">알림 시간</i><i class="xd-inp">공개 범위</i></div></div><span class="xd-btn xd-pri">만들기</span></div></div>` },

  { key: "어디서 빠져나가나", name: '퍼널 분석 (어디서 빠져나가나)', en: 'Funnel analysis', frame: 'br',
    desc: '단계마다 몇 명이 다음으로 넘어가는지 그래프로 보고 가장 많이 빠지는 곳을 찾는 방법. 수치로 어디가 문제인지는 알려 주지만 왜인지는 알려 주지 않는다.',
    prompt: '결제 과정 퍼널 분석 화면: 방문→상품 보기→장바구니→결제 정보→완료 5단계 막대와 단계별 이탈률, 가장 크게 빠지는 구간을 빨강으로 강조.',
    html: `<div class="xd-wrap"><div class="xd-fn"><div class="xd-fb" style="width:100%"><span>방문</span><b>10,000</b></div><div class="xd-fb" style="width:62%"><span>상품 보기</span><b>6,200</b></div><div class="xd-dr"><em>-38%</em></div><div class="xd-fb" style="width:34%"><span>장바구니</span><b>2,100</b></div><div class="xd-dr"><em>-66%</em></div><div class="xd-fb xd-leak" style="width:15%"><span>결제 정보</span><b>900</b></div><div class="xd-dr xd-bigd"><em>-57% ← 여기서 샌다</em></div><div class="xd-fb xd-fin" style="width:11%"><span>완료</span><b>640</b></div></div></div>` },

  { key: "왜 그러나", name: '사용자 인터뷰 (왜 그러나)', en: 'User interview', frame: 'br',
    desc: '사용자를 직접 만나 이유와 상황을 묻고 듣는 방법. 몇 명 안 되는 사례지만 왜 그렇게 행동하는지 말로 알 수 있다.',
    prompt: '인터뷰 메모 화면: 참가자 정보, 질문과 답변 인용, 오른쪽에 「발견한 것」 메모와 태그. 답변은 그대로 인용하고 해석은 따로 적기.',
    html: `<div class="xd-wrap"><div class="xd-iv"><div class="xd-ivl"><div class="xd-who"><i class="xd-av"></i><div><b>참가자 P3</b><span>30대 · 프리랜서 · 매달 정산</span></div></div><div class="xd-qa"><em>Q</em> 정산할 때 가장 번거로운 건?</div><div class="xd-qa xd-an"><em>A</em> “영수증을 어디에 올리는지 매번 찾아요. 결국 메신저로 보내요.”</div><div class="xd-qa"><em>Q</em> 그럴 땐 어떻게 하세요?</div><div class="xd-qa xd-an"><em>A</em> “캡처해서 팀장님께 먼저 물어봐요.”</div></div><div class="xd-ivr"><div class="xd-note"><b>발견</b>첨부 위치를 못 찾아 우회함</div><div class="xd-note xd-n2b"><b>이유</b>메뉴 이름이 낯섦</div><div class="xd-tgs"><i>첨부</i><i>메뉴명</i></div></div></div></div>` },

  { key: "실제로 쓸 수 있나", name: '사용성 테스트 (실제로 쓸 수 있나)', en: 'Usability test', frame: 'br',
    desc: '사람에게 과제를 주고 화면을 직접 쓰게 하면서 어디서 막히는지 지켜보는 방법. 5명만 봐도 큰 문제 대부분이 드러난다.',
    prompt: '사용성 테스트 결과표: 과제 「영수증 첨부해 경비 신청」, 참가자 5명의 성공·실패·소요 시간, 막힌 지점 메모(첨부 버튼 못 찾음)와 심각도.',
    html: `<div class="xd-wrap"><div class="xd-task"><em>과제</em> 영수증을 첨부해 경비를 신청해 보세요</div><table class="xd-tb"><tr><th>참가자</th><th>결과</th><th>시간</th><th>막힌 곳</th></tr><tr><td>P1</td><td class="xd-okc">● 성공</td><td>1:12</td><td>-</td></tr><tr><td>P2</td><td class="xd-ngc">✕ 실패</td><td>3:40</td><td>첨부 버튼</td></tr><tr><td>P3</td><td class="xd-ngc">✕ 실패</td><td>4:05</td><td>첨부 버튼</td></tr><tr><td>P4</td><td class="xd-okc">● 성공</td><td>2:20</td><td>헤맴</td></tr><tr><td>P5</td><td class="xd-ngc">✕ 실패</td><td>3:15</td><td>첨부 버튼</td></tr></table><div class="xd-find"><b>성공 2/5</b><span class="xd-tag xd-bad">심각도 높음</span><span>첨부 버튼이 눈에 안 띈다</span></div></div>` },

  { key: "고친 게 진짜 나은가", name: 'A/B 테스트 (고친 게 진짜 나은가)', en: 'A/B test', frame: 'br',
    desc: '같은 사람 무리를 둘로 나눠 서로 다른 화면을 보여 주고 결과를 비교하는 방법. 한 번에 한 가지만 바꿔야 어느 쪽 덕분인지 알 수 있다.',
    prompt: 'A/B 테스트 결과 화면: A(기존 「신청하기」)와 B(「무료로 시작」) 버튼 모습, 각 4,800명, 클릭률 3.1% vs 4.2%, 통계적 유의 95% 와 승자 표시.',
    html: `<div class="xd-wrap"><div class="xd-two"><div class="xd-ab"><span class="xd-tag">A · 기존</span><div class="xd-abv"><i class="k-line w60"></i><span class="xd-btn">신청하기</span></div><b class="xd-rt2">3.1%</b><div class="xd-meter"><i style="width:55%"></i></div><span class="xd-cap">4,800명 중 149명 클릭</span></div><div class="xd-ab xd-win"><span class="xd-tag xd-ok">B · 변경 ★ 승</span><div class="xd-abv"><i class="k-line w60"></i><span class="xd-btn xd-pri">무료로 시작</span></div><b class="xd-rt2">4.2%</b><div class="xd-meter xd-mb"><i style="width:75%"></i></div><span class="xd-cap">4,800명 중 202명 클릭</span></div></div><div class="xd-find"><b>+35%</b><span>신뢰도 95% · 바꾼 것은 버튼 문구 하나</span></div></div>` },

  { key: "메뉴 묶음이 맞나", name: '카드 소팅 / 트리 테스트 (메뉴 묶음이 맞나)', en: 'Card sorting / Tree test', frame: 'br',
    desc: '카드 소팅은 사용자에게 항목 카드를 직접 묶어 보게 해서 자연스러운 분류를 찾고, 트리 테스트는 만든 메뉴 구조에서 항목을 찾아가게 해서 길이 맞는지 본다.',
    prompt: '카드 소팅 결과 화면: 항목 카드 8장을 참가자들이 묶은 그룹(결제·내 정보·고객센터)과 사람마다 갈린 카드(환불 안내)를 표시하고 일치도 72% 를 보여 줘.',
    html: `<div class="xd-wrap"><div class="xd-cs"><div class="xd-grp"><b>결제</b><i>카드 등록</i><i>결제 내역</i></div><div class="xd-grp"><b>내 정보</b><i>비밀번호</i><i>알림 설정</i></div><div class="xd-grp"><b>고객센터</b><i>문의하기</i><i>자주 묻는 질문</i></div></div><div class="xd-split"><i class="xd-card2 xd-dragc">환불 안내</i><span>→ 결제 5명 / 고객센터 4명으로 갈림</span></div><div class="xd-find"><b>일치도 72%</b><span>트리 테스트: 「환불 신청」 찾기 성공 4/5</span></div></div>` },

  { key: "얼마나 추천하나", name: 'NPS 설문 (얼마나 추천하나)', en: 'Net Promoter Score', frame: 'br',
    desc: '“이 서비스를 지인에게 추천하시겠어요?”를 0~10점으로 묻고, 추천하는 사람 비율에서 비추천 비율을 뺀 값으로 충성도를 재는 설문.',
    prompt: 'NPS 설문 화면: 「0~10 점 척도」(0~6 비추천, 7~8 중립, 9~10 추천 색 구분)와 결과 막대, 「NPS = 추천 45% − 비추천 15% = +30」 계산을 보여 줘.',
    html: `<div class="xd-wrap"><div class="xd-q">이 서비스를 지인에게 추천하시겠어요?</div><div class="xd-scale"><i class="xd-b">0</i><i class="xd-b">1</i><i class="xd-b">2</i><i class="xd-b">3</i><i class="xd-b">4</i><i class="xd-b">5</i><i class="xd-b">6</i><i class="xd-n">7</i><i class="xd-n">8</i><i class="xd-g">9</i><i class="xd-g xd-on2">10</i></div><div class="xd-lg"><span>전혀 아님</span><span>매우 그렇다</span></div><div class="xd-dist"><i class="xd-db" style="width:15%">15%</i><i class="xd-dn" style="width:40%">40%</i><i class="xd-dg" style="width:45%">45%</i></div><div class="xd-lg2"><span>비추천 0~6</span><span>중립 7~8</span><span>추천 9~10</span></div><div class="xd-eq">NPS = 45% − 15% = <b>+30</b></div></div>` }
);
