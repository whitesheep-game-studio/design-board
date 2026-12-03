/* 사전 예시 카드 — 18. 화면 패턴 뒷부분 (탐색·정보 구조, AI 화면, 데이터 시각화, 문구·표기, 플랫폼·조작) */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '현재 위치 표시 You are here', name: '현재 위치 표시', en: 'You are here', frame: 'br',
    desc: '위쪽 메인 메뉴와 옆 내비에서 지금 보고 있는 쪽을 같이 강조해, 깊은 메뉴 안에서도 길을 잃지 않게 한다.',
    prompt: '「메인 메뉴에서 현재 대메뉴(민원)를 파란 글자+아래 줄로, 사이드 내비에서 현재 쪽(구비 서류)을 왼쪽 굵은 선+옅은 파란 바탕으로 강조하고, 본문 위 브레드크럼 마지막은 현재 쪽 이름으로.」 두 곳 모두 aria-current 를 달고, 색만으로 구분하지 않는다.',
    html: `<div class="xh-top"><b class="xh-logo">기관명</b><span>정책</span><span class="xh-on">민원</span><span>알림</span><span>소개</span></div>
<div class="xh-split"><nav class="xh-side"><b style="padding:0 12px 4px">민원 안내</b><span>신청 방법</span><span class="xh-on">구비 서류</span><span>처리 기간</span><span>수수료</span></nav>
<div class="xh-p"><div class="xh-crumb">홈 › 민원 › <b style="color:var(--t)">구비 서류</b></div><h4 class="xh-h">구비 서류</h4><div class="k-line w80"></div><div class="k-line w60"></div>
<div class="xh-tip">위·옆·경로 세 곳이 같은 쪽을 가리킨다</div></div></div>` },

  { key: '내비게이션 종류 Navigation types', name: '내비게이션 종류', en: 'Navigation types', frame: 'br',
    desc: '전역, 하위 사이트, 쪽 안, 드릴다운, 뒤로, 연관 이동은 역할이 다르다. 한 줄에 섞지 않고 자리를 나눠 둔다.',
    prompt: '「한 화면 안에 전역 메뉴(맨 위), 하위 메뉴(왼쪽), 쪽 안 목차(오른쪽), 연관 이동(본문 아래)을 서로 다른 자리에 두고, 드릴다운 화면에는 맨 위에 ‹ 뒤로 + 브레드크럼을 같이 넣어 줘.」 한 종류를 다른 종류 자리에 쓰지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box"><span class="xh-lab">① 전역</span><div class="xh-row xh-s"><span>홈</span><span>민원</span><span>알림</span></div></div>
<div class="xh-box"><span class="xh-lab">② 하위 사이트</span><div class="xh-col xh-s"><span class="xh-b" style="color:var(--a)">민원 안내</span><span>신청 · 조회</span></div></div>
<div class="xh-box"><span class="xh-lab">③ 쪽 안</span><div class="xh-col xh-s"><span style="color:var(--a)">· 신청 방법</span><span>· 구비 서류</span></div></div>
<div class="xh-box"><span class="xh-lab">④ 드릴다운</span><div class="xh-row xh-s"><span class="xh-b">‹ 뒤로</span><span>목록 › 상세</span></div></div>
<div class="xh-box"><span class="xh-lab">⑤ 연관 이동</span><div class="xh-s">함께 보면 좋은 글 →</div></div>
<div class="xh-box xh-a"><span class="xh-lab xh-a">⑥ 뒤로</span><div class="xh-s">직전 화면으로 되돌아감</div></div>
</div></div>` },

  { key: '탭과 주소 Tabs and URL', name: '탭과 주소', en: 'Tabs and URL', frame: 'br',
    desc: '주요 탭을 고르면 주소도 같이 바뀌어, 새로고침하거나 링크를 보내도 같은 탭이 열린다. 사이트 전체 이동에는 탭을 쓰지 않는다.',
    prompt: '「상세 화면 탭(개요·내역·설정)을 누르면 주소가 ?tab=history 처럼 바뀌고 새로고침해도 그 탭이 열리게 해 줘.」 전역 메뉴 이동에 탭을 쓰지 말고, 다른 쪽으로 가는 탭과 같은 쪽 안 패널 탭(role=tab)은 모양을 구분한다.',
    html: `<div class="xh-p"><div class="xh-in xh-mono">orders/1042<b style="color:var(--a)">?tab=history</b></div>
<div class="xh-tabs"><span>개요</span><span class="xh-on">내역</span><span>설정</span></div>
<div class="xh-g2"><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 같은 쪽 안 · 패널형</span><div class="xh-s">탭 따라 아래 내용만 교체, 주소에 탭 값 기록</div></div>
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 전역 이동에 탭</span><div class="xh-tabs"><span class="xh-on">홈</span><span>민원</span></div><div class="xh-s">사이트 이동은 메뉴로</div></div></div>
<div class="xh-note">링크를 복사해 보내면 받는 사람도 「내역」 탭이 열린다</div></div>` },

  { key: '언어 선택 Select a language', name: '언어 선택', en: 'Select a language', frame: 'br',
    desc: '언어가 둘이면 눌러서 바로 바꾸는 버튼, 셋 이상이면 목록으로 고르게 한다. 일부만 번역된 언어는 그 사실을 알려 준다.',
    prompt: '「언어가 한국어·English 두 개면 헤더 오른쪽에 「English」 버튼 하나, 셋 이상이면 「언어 ▾」 목록(각 언어를 자기 언어로 표기)으로 만들어 줘.」 일부만 번역된 언어에는 「일부 번역」 배지를 붙이고, 버튼에는 lang 속성을 단다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box"><span class="xh-lab">언어 2개 → 버튼</span><div class="xh-row xh-sp"><span class="xh-s">한국어 화면</span><span class="xh-btn xh-sm">English</span></div></div>
<div class="xh-box"><span class="xh-lab">언어 3개 이상 → 목록</span><span class="xh-btn xh-sm" style="align-self:flex-start">언어 ▾</span>
<div class="xh-menu"><span class="xh-on">한국어 ✓</span><span>English</span><span>中文 <i class="xh-bd xh-y" style="font-style:normal">일부 번역</i></span></div></div>
</div><div class="xh-note xh-w">일부만 번역된 쪽은 「이 쪽은 한국어로만 제공됩니다」를 위에 알린다</div></div>` },

  { key: '일관된 도움 위치 Consistent help', name: '일관된 도움 위치', en: 'Consistent help', frame: 'br',
    desc: '문의·채팅·자주 묻는 질문 링크를 모든 쪽에서 같은 자리, 같은 순서로 둔다. 쪽마다 위치가 달라지면 찾기 어렵다.',
    prompt: '「신청·결제·완료 세 화면 모두 오른쪽 아래에 같은 모양의 「도움말 ?」 버튼을 두고, 눌렀을 때 문의 · 채팅 · 자주 묻는 질문 순서로 같은 목록이 열리게 해 줘.」 쪽마다 위치나 순서를 바꾸지 않는다.',
    html: `<div class="xh-p"><div class="xh-g3">
<div class="xh-box" style="height:130px;justify-content:space-between"><span class="xh-b xh-s">1 신청</span><div class="k-line w70"></div><div class="k-line w50"></div><span class="xh-btn xh-sm xh-p" style="align-self:flex-end">도움말 ?</span></div>
<div class="xh-box" style="height:130px;justify-content:space-between"><span class="xh-b xh-s">2 결제</span><div class="k-line w60"></div><div class="k-line w80"></div><span class="xh-btn xh-sm xh-p" style="align-self:flex-end">도움말 ?</span></div>
<div class="xh-box" style="height:130px;justify-content:space-between"><span class="xh-b xh-s">3 완료</span><div class="k-line w50"></div><div class="k-line w70"></div><span class="xh-btn xh-sm xh-p" style="align-self:flex-end">도움말 ?</span></div>
</div><div class="xh-note xh-g">세 쪽 모두 같은 자리 · 같은 이름 · 같은 목록(문의 / 채팅 / FAQ)</div></div>` },

  { key: '작업 넘김 Handoff', name: '작업 넘김', en: 'Handoff', frame: 'br',
    desc: '다른 화면이나 앱으로 옮겨 갈 때 하던 내용과 다음에 할 일을 같이 넘긴다. 처음부터 다시 하지 않게 해 준다.',
    prompt: '「PC에서 작성하던 신청서(3/5 단계, 입력값 저장됨)를 「휴대폰에서 이어서 하기」로 보내면 휴대폰에는 같은 단계와 「다음: 서류 첨부」 안내가 먼저 보이게 해 줘.」 넘기는 순간 저장 완료를 알리고, 입력을 지우지 않는다.',
    html: `<div class="xh-p"><div class="xh-row" style="align-items:stretch">
<div class="xh-box xh-fl"><span class="xh-lab">PC · 신청서 작성</span><div class="xh-step xh-done"><i>✓</i>기본 정보</div><div class="xh-step xh-now"><i>3</i>연락처 입력 중</div><div class="xh-in">010-1234-5678</div><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">📱 휴대폰에서 이어서</span></div>
<div class="xh-arrow">→</div>
<div class="xh-box xh-a xh-fl"><span class="xh-lab xh-a">휴대폰 · 이어서 하기</span><div class="xh-s">3/5 단계에서 계속</div><div class="xh-in">010-1234-5678</div><div class="xh-note xh-g">다음 할 일: 서류 첨부</div><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">계속</span></div>
</div><div class="xh-s">넘김 = 내용(입력값) + 위치(단계) + 다음 행동</div></div>` },

  { key: '예측형 뒤로 Predictive back', name: '예측형 뒤로', en: 'Predictive back', frame: 'ph',
    desc: '화면 가장자리에서 뒤로 스와이프하는 도중에 돌아갈 이전 화면이 뒤에서 살짝 보인다. 손을 떼면 이동하고, 되돌리면 취소된다.',
    prompt: '「가장자리 뒤로 스와이프를 시작하면 현재 화면이 오른쪽으로 밀리며 줄어들고(93%) 뒤에서 이전 화면(목록)이 보이게, 끝까지 밀고 놓으면 이동, 중간에 되돌리면 원래 화면으로 복귀(취소)하게 해 줘.」 앱 안에서 뒤로 가기 동작을 따로 막지 않는다.',
    html: `<div class="xh-pv"><div class="xh-prev"><b>주문 목록</b><div class="k-row"></div><div class="k-row"></div><div class="k-row"></div></div>
<div class="xh-cur"><b>주문 상세</b><div class="k-line w70"></div><div class="k-line w50"></div><div class="k-ph-img" style="height:90px"></div></div><div class="xh-edge"></div></div>
<div style="position:absolute;left:10px;right:10px;bottom:22px;z-index:3" class="xh-note">‹ 스와이프 중 · 놓으면 이동 / 되돌리면 취소</div>` },

  { key: '사이트 등급별 푸터 Footer tiers', name: '사이트 등급별 푸터', en: 'Footer tiers', frame: 'br',
    desc: '같은 기관 아래 여러 사이트가 있을 때, 사이트의 소속 등급에 따라 푸터에 넣는 정보의 양을 다르게 정한다.',
    prompt: '「본 사이트는 푸터에 기관 소개·연락처·정책 링크·소셜을 모두, 산하 사이트는 연락처·정책 링크, 소규모 사이트는 저작권 한 줄만 넣는 세 등급 푸터를 만들어 줘.」 공통 요소(개인정보처리방침 링크)는 등급이 달라도 같은 자리에 둔다.',
    html: `<div class="xh-p"><div class="xh-col" style="flex:1">
<div class="xh-box xh-s"><span class="xh-lab xh-a">등급 1 · 기관 본 사이트</span><div class="xh-row xh-s xh-sp"><span>기관 소개</span><span>연락처</span><span>소셜</span><span>개인정보처리방침</span></div></div>
<div class="xh-box xh-s"><span class="xh-lab xh-a">등급 2 · 산하 사이트</span><div class="xh-row xh-s xh-sp"><span>연락처</span><span>개인정보처리방침</span></div></div>
<div class="xh-box xh-s"><span class="xh-lab xh-a">등급 3 · 소규모 사이트</span><div class="xh-row xh-s xh-sp"><span>ⓒ 기관명</span><span>개인정보처리방침</span></div></div>
</div></div>` },

  { key: '긴 쪽 나누기 Split long pages', name: '긴 쪽 나누기', en: 'Split long pages', frame: 'br',
    desc: '내용이 많은 쪽은 맨 위 요약문, 묶음 제목, 쪽 안 목차로 나누고 너무 길면 여러 쪽으로 쪼갠다. 모바일에서 가로·세로 두 방향 스크롤은 만들지 않는다.',
    prompt: '「긴 안내 쪽 맨 위에 두 줄 리드문, 그 아래 「이 쪽의 내용」 목차(앵커 링크 4개), 묶음마다 제목, 맨 아래에 「다음 쪽: 수수료 →」를 넣어 줘.」 모바일에서는 표를 카드로 바꿔 세로 스크롤만 남긴다.',
    html: `<div class="xh-p"><h4 class="xh-h">신청 안내</h4><div class="xh-s">누가, 언제, 무엇을 준비하면 되는지 두 줄로 먼저 알려 줍니다.</div>
<div class="xh-box xh-s"><span class="xh-lab">이 쪽의 내용</span><div class="xh-row xh-wrap xh-s" style="color:var(--a)"><u>자격</u><u>기간</u><u>서류</u><u>문의</u></div></div>
<div class="xh-b" style="font-size:12px">1. 자격</div><div class="k-line w80"></div><div class="k-line w60"></div>
<div class="xh-b" style="font-size:12px">2. 기간</div><div class="k-line w70"></div>
<div class="xh-row xh-sp" style="margin-top:auto"><span class="xh-s">1 / 3 쪽</span><span class="xh-btn xh-sm">다음 쪽: 수수료 →</span></div></div>` },

  { key: '묶기·시선 유도 Grouping and visual flow', name: '묶기·시선 유도', en: 'Grouping and visual flow', frame: 'br',
    desc: '관련된 것은 여백, 상자, 선 중 한 가지 방식으로만 묶고 두 단계까지만 쓴다. 눈은 위에서 아래, 큰 것에서 작은 것으로 흐르게 한다.',
    prompt: '「입력 폼을 여백·상자·선 중 상자 한 방식으로만 묶고(2단까지), 상자 안쪽 여백은 상자 사이 간격보다 작게, 제목은 크게·설명은 작게 위에서 아래로 배치해 줘.」 상자 안에 상자를 세 겹으로 겹치지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box xh-no" style="gap:3px"><span class="xh-lab xh-no">✕ 겹겹이 묶음</span><div class="xh-box" style="padding:3px"><div class="xh-box" style="padding:3px"><div class="xh-box" style="padding:3px"><span class="xh-s">이름</span></div></div></div></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 한 방식 · 2단</span><div class="xh-box" style="padding:3px 6px"><span class="xh-b">① 기본 정보</span><span class="xh-s">이름 · 연락처</span></div><div class="xh-box" style="padding:3px 6px"><span class="xh-b">② 배송</span><span class="xh-s">주소 · 메모</span></div></div>
</div><div class="xh-row xh-sp"><span class="xh-note" style="flex:1">시선: ① 큰 제목 → ② 입력 → ③ 버튼 (위→아래)</span></div>
<div class="xh-s">안쪽 여백 &lt; 바깥 간격 → 한 덩어리로 읽힌다</div></div>` },

  { key: '주의 위계 Attention hierarchy', name: '주의 위계', en: 'Attention hierarchy', frame: 'br',
    desc: '강조에 단계를 두고 한 화면에서 가장 센 강조는 하나만 쓴다. 다 강조하면 아무것도 눈에 띄지 않는다.',
    prompt: '「화면 하단 버튼을 세 단계로: 가장 센 채운 버튼 「제출」은 하나만, 중간은 테두리 버튼 「임시 저장」, 약한 것은 글자 버튼 「취소」로 만들어 줘.」 같은 화면에 채운 버튼을 둘 이상 두지 않고, 빨간 배지도 꼭 필요한 곳 한 곳만.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 모두 센 강조</span><span class="xh-btn xh-p">제출</span><span class="xh-btn xh-d">삭제</span><span class="xh-btn xh-p" style="background:#e0a100;border-color:#e0a100">임시 저장</span><div class="xh-s">어디부터 봐야 할지 모름</div></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 단계를 나눔</span><span class="xh-btn xh-p">제출</span><span class="xh-btn">임시 저장</span><span class="xh-btn xh-t" style="align-self:flex-start">취소</span><div class="xh-s">가장 센 것은 하나</div></div>
</div><div class="xh-row"><span class="xh-bd xh-r">긴급 1</span><span class="xh-bd">진행 3</span><span class="xh-bd">완료 8</span><span class="xh-s">배지도 한 곳만 센 색</span></div></div>` },

  { key: '정보 구조 산출물 IA outputs', name: '정보 구조 산출물', en: 'IA outputs', frame: 'br',
    desc: '화면을 그리기 전에 개념 모델, 객체 모델, 메인 내비, 화면 관계도, 조작 기술서를 순서대로 만들어 구조를 먼저 정한다.',
    prompt: '「화면 설계 전에 ① 개념 모델(말의 관계) ② 객체 모델(속성) ③ 메인 내비 ④ 화면 관계도 ⑤ 조작 기술서 5개 문서를 순서대로 한 장씩 만들어 줘.」 예시는 「주문 · 고객 · 상품」으로 하고, 화면 모양은 아직 그리지 않는다.',
    html: `<div class="xh-p"><div class="xh-row xh-wrap" style="align-items:stretch;gap:5px">
<div class="xh-box xh-fl"><span class="xh-lab">① 개념 모델</span><div class="xh-s">고객 —주문→ 상품</div></div><span class="xh-arrow">›</span>
<div class="xh-box xh-fl"><span class="xh-lab">② 객체 모델</span><div class="xh-s">주문: 번호 · 상태 · 금액</div></div><span class="xh-arrow">›</span>
<div class="xh-box xh-fl"><span class="xh-lab">③ 메인 내비</span><div class="xh-s">주문 · 고객 · 상품</div></div></div>
<div class="xh-row" style="align-items:stretch;gap:5px"><span class="xh-arrow">↳</span>
<div class="xh-box xh-fl"><span class="xh-lab">④ 화면 관계도</span><div class="xh-s">목록 → 상세 → 수정</div></div><span class="xh-arrow">›</span>
<div class="xh-box xh-fl"><span class="xh-lab">⑤ 조작 기술서</span><div class="xh-s">상세: 취소 버튼은 접수 상태에서만</div></div></div>
<div class="xh-note">모양(화면 그리기)은 이 다섯 장이 끝난 다음 단계</div></div>` },
  { key: 'AI 라벨·되돌리기 AI label and revert', name: 'AI 라벨·되돌리기', en: 'AI label and revert', frame: 'br',
    desc: 'AI 가 채우거나 만든 값 옆에 표시를 붙이고, 누르면 근거를 요약해 보여 준다. 사람이 고친 뒤에도 AI 가 낸 값으로 되돌릴 수 있다.',
    prompt: '「AI 가 채운 「요약」 칸 옆에 ✦AI 배지를 붙이고, 배지를 누르면 「회의록 3건을 바탕으로 작성」 같은 근거 한 줄이 말풍선으로 뜨게 해 줘. 사람이 고친 칸에는 「수정됨 · AI 값으로 되돌리기」 링크를 보여 준다.」 AI 가 만든 칸과 사람이 쓴 칸을 같은 모양으로 두지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-col"><div class="xh-row"><b>요약</b><span class="xh-bd xh-ai">✦ AI</span></div><div class="xh-in xh-f" style="height:auto;padding:5px 8px">다음 주 출시 일정이 이틀 미뤄짐</div><div class="xh-tip">근거: 회의록 3건을 바탕으로 작성</div></div>
<div class="xh-col"><div class="xh-row"><b>요약</b><span class="xh-bd xh-ai">✦ AI</span><span class="xh-bd xh-y">수정됨</span></div><div class="xh-in" style="height:auto;padding:5px 8px;color:var(--t)">출시 일정이 이틀 미뤄짐 (확정)</div><span class="xh-btn xh-t xh-sm" style="align-self:flex-start">↶ AI 값으로 되돌리기</span></div>
</div><div class="xh-row"><span class="xh-s">담당자</span><div class="xh-in xh-fl">박지민</div><span class="xh-xs">사람이 입력 · 배지 없음</span></div></div>` },

  { key: 'AI 사용 고지 Acknowledgement', name: 'AI 사용 고지', en: 'Acknowledgement', frame: 'br',
    desc: 'AI 기능을 처음 쓸 때 AI 가 만든다는 사실, 입력한 내용을 어떻게 다루는지, 틀릴 수 있다는 한계를 한 번 알리고 동의를 받는다.',
    prompt: '「AI 요약을 처음 누르면 가운데 창에 「AI 가 만든 결과입니다」「입력한 내용은 학습에 쓰이지 않습니다」「틀릴 수 있으니 확인해 주세요」 세 줄과 「시작하기」·「나중에」 버튼을 띄워 줘.」 한 번 동의하면 다음부터는 다시 묻지 않고, 설정에서 다시 볼 수 있게 한다.',
    html: `<div class="xh-p"><div class="xh-row xh-sp"><b>회의 메모</b><span class="xh-btn xh-sm">✦ AI 요약</span></div><div class="k-line w80"></div><div class="k-line w60"></div><div class="k-line w70"></div></div>
<div class="xh-cov"></div><div class="xh-modal"><b>✦ AI 요약을 시작할까요?</b>
<div class="xh-s">① AI 가 만든 결과입니다</div><div class="xh-s">② 입력한 내용은 모델 학습에 쓰이지 않습니다</div><div class="xh-s">③ 틀릴 수 있으니 꼭 확인해 주세요</div>
<div class="xh-row xh-end"><span class="xh-btn xh-sm">나중에</span><span class="xh-btn xh-sm xh-p">시작하기</span></div></div>` },

  { key: '준비된 지시 Quick prompt', name: '준비된 지시', en: 'Quick prompt', frame: 'br',
    desc: '자주 쓰는 지시를 버튼이나 칩으로 미리 보여 줘, 지시문을 직접 쓰기 어려운 사용자도 바로 쓰게 한다. 글을 고르면 그 자리에 AI 도움이 뜬다.',
    prompt: '「입력창 위에 「요약해 줘」「쉬운 말로」「영어로」 칩 3개를 두고 누르면 그 지시가 바로 실행되게, 편집기에서 문장을 드래그해 고르면 바로 아래에 「✦ 다듬기 · 줄이기」 작은 메뉴가 뜨게 해 줘.」 자유 입력창은 그대로 남긴다.',
    html: `<div class="xh-p"><div class="xh-box" style="gap:6px"><div class="xh-s">신청 접수 기간은 다음 달 1일부터 <span style="background:#cfe0ff;color:var(--t)">15일까지이며 접수 마감 후에는 변경이 어렵습니다.</span></div>
<div class="xh-menu" style="align-self:flex-start;flex-direction:row;padding:2px"><span>✦ 다듬기</span><span>줄이기</span><span>번역</span></div></div>
<div class="xh-lab" style="margin-top:2px">자주 쓰는 지시</div><div class="xh-row xh-wrap"><span class="xh-chip">요약해 줘</span><span class="xh-chip">쉬운 말로</span><span class="xh-chip">영어로</span><span class="xh-chip">표로 정리</span></div>
<div class="xh-in" style="margin-top:auto">직접 지시를 입력하세요…</div></div>` },

  { key: '다시 생성·피드백 Regenerate and feedback', name: '다시 생성·피드백', en: 'Regenerate and feedback', frame: 'br',
    desc: 'AI 결과 바로 옆에 다시 생성, 이전 결과로 되돌리기, 좋아요·싫어요를 모아 둔다. 마음에 안 들 때 바로 다른 결과를 받아 볼 수 있다.',
    prompt: '「AI 답변 카드 아래에 ↻ 다시 생성, ↶ 이전 답으로, 👍, 👎 아이콘 버튼 줄을 두고, 다시 생성하면 「2 / 2」처럼 몇 번째 답인지 보여 줘.」 👎를 누르면 이유를 고르는 칩(부정확·길어요·관련 없음)을 한 줄 보여 준다.',
    html: `<div class="xh-p"><div class="xh-row"><span class="xh-av xh-ai">✦</span><b>AI 답변</b><span class="xh-xs">2 / 2</span></div>
<div class="xh-box xh-s" style="gap:5px"><div class="xh-s" style="color:var(--t)">이번 분기 매출은 지난 분기보다 8% 늘었고, 신규 고객이 가장 큰 영향을 줬습니다.</div></div>
<div class="xh-row"><span class="xh-btn xh-sm">↻ 다시 생성</span><span class="xh-btn xh-sm">↶ 이전 답</span><span class="xh-btn xh-sm xh-ghost">👍</span><span class="xh-btn xh-sm xh-ghost" style="background:#fde7e3">👎</span></div>
<div class="xh-s" style="margin-top:2px">어떤 점이 아쉬웠나요?</div><div class="xh-row xh-wrap"><span class="xh-chip xh-on">부정확해요</span><span class="xh-chip">너무 길어요</span><span class="xh-chip">관련 없어요</span></div></div>` },

  { key: '실행 전 승인 Approval before action', name: '실행 전 승인', en: 'Approval before action', frame: 'br',
    desc: 'AI 가 대신 실행하는 동작은 하기 전에 무엇을 할지 보여 주고 사람이 승인해야 시작한다. 시작한 뒤에는 어느 단계인지 보여 준다.',
    prompt: '「AI 에이전트가 「오래된 파일 12개를 휴지통으로 이동」하려면 먼저 목록·영향을 보여 주고 「승인하고 실행」·「수정」·「취소」를 누른 뒤에만 시작하고, 진행 중에는 1/3·2/3 단계 표시와 「중지」 버튼을 보여 줘.」 승인 전에는 아무것도 바꾸지 않는다.',
    html: `<div class="xh-p"><div class="xh-box xh-a"><span class="xh-lab xh-a">✦ 실행 계획 (아직 실행 안 함)</span><div class="xh-s" style="color:var(--t)">90일 넘게 안 쓴 파일 12개를 휴지통으로 옮깁니다.</div><div class="xh-xs">복구 가능 · 30일간 보관</div>
<div class="xh-row xh-end"><span class="xh-btn xh-sm">취소</span><span class="xh-btn xh-sm">수정</span><span class="xh-btn xh-sm xh-p">승인하고 실행</span></div></div>
<div class="xh-lab" style="margin-top:2px">승인 뒤 진행 상황</div>
<div class="xh-step xh-done"><i>✓</i>목록 확인</div><div class="xh-step xh-now"><i>2</i>이동 중 (8 / 12)</div><div class="xh-step"><i>3</i>결과 알림</div>
<span class="xh-btn xh-sm xh-d" style="align-self:flex-start">중지</span></div>` },

  { key: '작성 주체 표시 Actor attribution', name: '작성 주체 표시', en: 'Actor attribution', frame: 'br',
    desc: '문서의 변경 기록에 사람이 바꾼 것과 AI 에이전트가 바꾼 것을 구분해 보여 주고, 각각 되돌릴 수 있게 한다. AI 가 스스로 해도 되는 정도도 고를 수 있다.',
    prompt: '「변경 기록 목록에 사람은 이니셜 아바타, AI 는 ✦ 아바타로 구분해 「박지민이 제목 수정」「AI 가 표 3개 추가 · 되돌리기」처럼 보여 주고, 위쪽에 자율 수준 선택(제안만 · 승인 후 적용 · 자동 적용)을 둬 줘.」 기본값은 「승인 후 적용」.',
    html: `<div class="xh-p"><div class="xh-row xh-sp"><b>변경 기록</b><span class="xh-s">AI 자율 수준</span></div>
<div class="xh-row xh-wrap"><span class="xh-chip">제안만</span><span class="xh-chip xh-on">승인 후 적용</span><span class="xh-chip">자동 적용</span></div><div class="xh-sep"></div>
<div class="xh-row"><span class="xh-av">박</span><span class="xh-fl">박지민이 제목을 수정</span><span class="xh-xs">10:02</span></div>
<div class="xh-row"><span class="xh-av xh-ai">✦</span><span class="xh-fl">AI 가 표 3개를 추가</span><span class="xh-btn xh-sm xh-t">되돌리기</span></div>
<div class="xh-row"><span class="xh-av">이</span><span class="xh-fl">이서연이 댓글 2개 해결</span><span class="xh-xs">10:15</span></div>
<div class="xh-row"><span class="xh-av xh-ai">✦</span><span class="xh-fl">AI 가 맞춤법 14곳 수정</span><span class="xh-btn xh-sm xh-t">되돌리기</span></div></div>` },

  { key: '과신 막기 Overreliance guard', name: '과신 막기', en: 'Overreliance guard', frame: 'br',
    desc: '판단에 쓰일 AI 답에는 출처와 확신 정도를 같이 보여 주고, 틀리거나 한쪽으로 치우칠 수 있다고 알려 주어 무조건 믿지 않게 한다.',
    prompt: '「AI 답변 아래에 「출처 2건」 링크 목록, 「확신도: 보통」 막대, 「이 답은 틀리거나 치우칠 수 있어요. 중요한 결정 전에는 원문을 확인하세요」 안내를 붙여 줘.」 확신도가 낮을 때는 답을 접어 두고 「그래도 보기」로 펼친다.',
    html: `<div class="xh-p"><div class="xh-row"><span class="xh-av xh-ai">✦</span><b>AI 답변</b></div><div class="xh-box xh-s"><div style="color:var(--t)">이 계약의 해지 위약금은 잔여 기간의 10% 로 보입니다.</div></div>
<div class="xh-row"><span class="xh-s">확신도</span><div style="flex:1;max-width:110px;height:6px;background:#e3e6ea;border-radius:3px"><div style="width:55%;height:6px;background:#e0a100;border-radius:3px"></div></div><span class="xh-bd xh-y">보통</span></div>
<div class="xh-row xh-wrap xh-s"><span>출처</span><u style="color:var(--a)">계약서 12쪽</u><u style="color:var(--a)">약관 제8조</u></div>
<div class="xh-note xh-w">틀리거나 치우칠 수 있어요. 중요한 결정 전에는 원문을 꼭 확인하세요.</div></div>` },

  { key: 'AI 진입점 스타일 AI entry style', name: 'AI 진입점 스타일', en: 'AI entry style', frame: 'br',
    desc: 'AI 기능으로 이어지는 버튼과 태그만 따로 정한 전용 스타일(그라데이션 등)로 그려, 일반 기능과 한눈에 구분되게 한다.',
    prompt: '「도구 줄의 일반 버튼은 흰 바탕·회색 테두리, AI 로 이어지는 「✦ AI 요약」 버튼과 「AI」 태그만 보라→파랑 그라데이션으로 만들어 줘.」 그라데이션은 AI 진입점에만 쓰고, 다른 버튼에는 쓰지 않는다.',
    html: `<div class="xh-p"><div class="xh-row xh-wrap"><span class="xh-btn xh-sm">저장</span><span class="xh-btn xh-sm">공유</span><span class="xh-btn xh-sm" style="background:linear-gradient(90deg,#7b4dff,#2f6bff);border-color:transparent;color:#fff">✦ AI 요약</span><span class="xh-btn xh-sm">인쇄</span></div>
<div class="xh-sep"></div><div class="xh-row"><b>분기 보고서</b><span class="xh-bd xh-ai">AI</span><span class="xh-s">초안 자동 작성됨</span></div>
<div class="k-line w80"></div><div class="k-line w60"></div>
<div class="xh-g2"><div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 모든 버튼에 그라데이션</span><div class="xh-s">AI 가 어디인지 사라짐</div></div><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ AI 만 전용 스타일</span><div class="xh-s">한눈에 구분</div></div></div></div>` },

  { key: '슬래시 명령·대화 기록 Slash commands and history', name: '슬래시 명령·대화 기록', en: 'Slash commands and history', frame: 'br',
    desc: '입력창에 「/」 를 치면 쓸 수 있는 명령 목록이 뜨고, 지난 대화는 옆 서랍에서 검색해 다시 이어 간다.',
    prompt: '「채팅 입력창에서 /를 입력하면 입력창 위에 명령 목록(/요약, /번역, /표로)이 뜨고 화살표·Enter로 고르게, 왼쪽 서랍에는 검색창과 지난 대화 제목 목록을 두고 누르면 그 대화를 이어 가게 해 줘.」',
    html: `<div class="xh-split"><div class="xh-side" style="width:104px"><div class="xh-in" style="margin:0 6px 6px;height:24px">⌕ 검색</div><span class="xh-lab" style="padding:2px 12px">지난 대화</span><span class="xh-on">분기 매출 정리</span><span>출장 일정</span><span>계약서 검토</span></div>
<div class="xh-p"><div class="xh-box xh-s" style="align-self:flex-end;max-width:80%">지난 회의 내용 정리해 줘</div><div class="xh-row"><span class="xh-av xh-ai">✦</span><span class="xh-s">정리했어요. 3가지 결정 사항이…</span></div>
<div class="xh-menu" style="margin-top:auto"><span class="xh-on"><b>/요약</b> 길게 읽기 줄이기</span><span><b>/번역</b> 다른 언어로</span><span><b>/표로</b> 표 형태로</span></div><div class="xh-in xh-f">/</div></div></div>` },

  { key: '대화 설계 단계 Conversational design', name: '대화 설계 단계', en: 'Conversational design', frame: 'br',
    desc: '상담 챗봇의 대화를 인사, 의도 파악, 좁히기, 확인, 사람에게 넘기기, 오류, 종료의 일곱 단계로 나눠 각 단계의 말투와 동작을 정한다.',
    prompt: '「상담 챗봇 흐름을 ① 인사 ② 의도 파악 ③ 좁히기 ④ 확인 ⑤ 사람에게 넘기기 ⑥ 오류 ⑦ 종료로 나눠, 단계마다 챗봇이 하는 첫 말 한 줄 예시와 다음으로 가는 조건을 표로 정리해 줘.」 ⑥ 오류에서는 같은 말을 반복하지 말고 ⑤로 넘길 길을 연다.',
    html: `<div class="xh-p" style="gap:4px"><table class="xh-tbl"><tr><th>단계</th><th>챗봇의 말 (예)</th></tr>
<tr><td class="xh-b">① 인사</td><td>안녕하세요, 무엇을 도와드릴까요?</td></tr>
<tr><td class="xh-b">② 의도 파악</td><td>환불 문의로 이해했어요.</td></tr>
<tr><td class="xh-b">③ 좁히기</td><td>주문 번호를 알려 주세요.</td></tr>
<tr><td class="xh-b">④ 확인</td><td>1042번 주문이 맞나요?</td></tr>
<tr><td class="xh-b">⑤ 넘기기</td><td>상담원을 연결해 드릴게요.</td></tr>
<tr><td class="xh-b">⑥ 오류</td><td>잘 못 알아들었어요. 다시…</td></tr>
<tr><td class="xh-b">⑦ 종료</td><td>더 도울 일이 있을까요?</td></tr></table></div>` },
  { key: '접근 가능한 차트 Accessible chart', name: '접근 가능한 차트', en: 'Accessible chart', frame: 'br',
    desc: '차트 위에 한 문장 요약을 쓰고, 같은 숫자를 표로도 볼 수 있게 하며, 막대와 배경은 색 차이가 충분하게 그린다.',
    prompt: '「차트 제목 아래에 「3월 매출이 가장 높았습니다」 한 문장 요약을 쓰고, 막대마다 값 라벨을 붙이며, 「표로 보기」 버튼을 누르면 같은 데이터가 표로 펼쳐지게 해 줘.」 막대와 배경 대비는 3:1 이상, 색만으로 항목을 구분하지 않는다.',
    html: `<div class="xh-p"><b>월별 매출 (만 원)</b><div class="xh-note">요약: 3월 매출이 가장 높았습니다 (420)</div>
<div class="xh-row" style="align-items:stretch"><div class="xh-fl"><div class="xh-bars xh-sm" style="height:60px"><i style="height:55%"></i><i style="height:70%"></i><i class="xh-hi" style="height:100%"></i><i style="height:62%"></i></div><div class="xh-axis"><span>1월 230</span><span>2월 290</span><span>3월 420</span><span>4월 260</span></div></div>
<div class="xh-box xh-s" style="flex:none;min-width:92px"><span class="xh-lab">표로 보기 ▾</span><table class="xh-tbl" style="width:auto"><tr><td>1월</td><td class="xh-r">230</td></tr><tr><td>2월</td><td class="xh-r">290</td></tr><tr><td>3월</td><td class="xh-r">420</td></tr><tr><td>4월</td><td class="xh-r">260</td></tr></table></div></div></div>` },

  { key: '한 차트 한 메시지 One message per chart', name: '한 차트 한 메시지', en: 'One message per chart', frame: 'br',
    desc: '차트 하나에는 전하려는 말 하나만 담는다. 말하려는 막대만 진하게 하고 제목에 결론을 적어 읽는 사람이 바로 알게 한다.',
    prompt: '「보고용 차트는 제목에 결론(「서울 지점만 목표를 넘었다」)을 쓰고, 강조할 막대 하나만 진한 파랑, 나머지는 옅은 회색, 눈금선과 범례는 최소로 해 줘.」 한 차트에 선·막대·원을 섞지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 말이 여럿</span><b class="xh-s" style="color:var(--t)">지점별 현황</b><div class="xh-bars xh-sm"><i style="height:60%;background:#e0a100"></i><i style="height:80%;background:#d9381e"></i><i style="height:50%;background:#1f9d55"></i><i style="height:90%;background:#7b4dff"></i></div><div class="xh-xs">무엇을 봐야 할지 모름</div></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 말이 하나</span><b class="xh-s" style="color:var(--t)">서울 지점만 목표를 넘었다</b><div class="xh-bars xh-sm"><i class="xh-mu" style="height:60%"></i><i class="xh-hi" style="height:90%"></i><i class="xh-mu" style="height:50%"></i><i class="xh-mu" style="height:55%"></i></div><div class="xh-axis"><span>부산</span><span>서울</span><span>대구</span><span>광주</span></div></div>
</div></div>` },

  { key: '대시보드 구성 Dashboard practice', name: '대시보드 구성', en: 'Dashboard practice', frame: 'br',
    desc: '위에서 아래로 요약에서 세부 순서로 놓고, 관련 차트를 한 행으로 묶는다. 같은 행의 차트는 높이를, 숫자는 표기를 맞춘다.',
    prompt: '「대시보드 맨 위 행에 핵심 숫자 3개(매출·주문·반품률), 가운데 행에 높이가 같은 차트 2개, 맨 아래에 세부 표 한 개를 두고 숫자는 모두 천 단위 쉼표·소수 한 자리로 통일해 줘.」',
    html: `<div class="xh-p" style="gap:6px"><div class="xh-lab">① 요약 행</div><div class="xh-g3" style="flex:none"><div class="xh-box"><span class="xh-xs">매출</span><b>1,240만</b></div><div class="xh-box"><span class="xh-xs">주문</span><b>3,812건</b></div><div class="xh-box"><span class="xh-xs">반품률</span><b>2.4%</b></div></div>
<div class="xh-lab">② 차트 행 · 높이 같음</div><div class="xh-g2" style="flex:none"><div class="xh-box"><div class="xh-bars xh-sm"><i style="height:50%"></i><i style="height:80%"></i><i style="height:65%"></i><i class="xh-hi" style="height:95%"></i></div></div><div class="xh-box"><div class="xh-bars xh-sm"><i class="xh-mu" style="height:70%"></i><i class="xh-mu" style="height:40%"></i><i class="xh-hi" style="height:85%"></i><i class="xh-mu" style="height:55%"></i></div></div></div>
<div class="xh-lab">③ 세부 표</div><div class="k-row" style="height:22px"></div></div>` },

  { key: '보여주기용·분석용 대시보드 Presentation vs analysis', name: '보여주기용·분석용 대시보드', en: 'Presentation vs analysis', frame: 'br',
    desc: '발표용 대시보드는 큰 숫자 몇 개로 한눈에 보이게, 분석용은 필터를 두고 차트끼리 연동해 파고들 수 있게 만든다.',
    prompt: '「발표용 대시보드는 큰 숫자 3개(글자 32px)와 추세 화살표만, 분석용 대시보드는 위쪽 필터(기간·지역)와 차트·표, 차트 막대를 누르면 표가 그 값으로 걸러지게 만들어 줘.」 목적이 다른 두 화면을 한 화면에 섞지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box xh-a" style="gap:5px"><span class="xh-lab xh-a">발표용 · 큰 숫자</span><div><span class="xh-xs">올해 매출</span><div class="xh-kpi">1.2억</div><span class="xh-up">▲ 12%</span></div><div><span class="xh-xs">신규 고객</span><div class="xh-kpi">840</div><span class="xh-up">▲ 5%</span></div></div>
<div class="xh-box" style="gap:5px"><span class="xh-lab">분석용 · 필터 + 연동</span><div class="xh-row xh-wrap"><span class="xh-chip xh-on">2026 ▾</span><span class="xh-chip">서울 ▾</span></div><div class="xh-bars xh-sm"><i class="xh-mu" style="height:50%"></i><i class="xh-hi" style="height:90%"></i><i class="xh-mu" style="height:60%"></i></div><div class="xh-s">↓ 선택한 막대로 표가 걸러짐</div><div class="k-line"></div></div>
</div></div>` },

  { key: '지표 타일 Metric chart', name: '지표 타일', en: 'Metric chart', frame: 'br',
    desc: '핵심 숫자 하나에 비교값(오르내림)과 데이터가 없을 때의 모습까지 한 세트로 만든 작은 타일이다.',
    prompt: '「지표 타일은 제목 · 큰 값 · 지난 달 대비 ▲▼ 변화율 · 작은 추세선을 한 세트로, 데이터가 아직 없으면 값 자리에 「—」와 「집계 전입니다」를 보여 줘.」 0과 데이터 없음을 같은 모양으로 쓰지 않는다.',
    html: `<div class="xh-p"><div class="xh-g3">
<div class="xh-box" style="gap:2px"><span class="xh-xs">월 매출</span><div class="xh-kpi">840만</div><span class="xh-up">▲ 12%</span><div class="xh-spark"><i style="height:6px"></i><i style="height:9px"></i><i style="height:8px"></i><i style="height:14px"></i><i style="height:18px"></i></div></div>
<div class="xh-box" style="gap:2px"><span class="xh-xs">반품률</span><div class="xh-kpi">2.4%</div><span class="xh-dn">▼ 0.3%p</span><div class="xh-spark"><i style="height:16px"></i><i style="height:14px"></i><i style="height:12px"></i><i style="height:9px"></i><i style="height:7px"></i></div></div>
<div class="xh-box xh-s" style="gap:2px"><span class="xh-xs">신규 문의</span><div class="xh-kpi" style="color:#8a949e">—</div><span class="xh-xs">집계 전입니다</span></div>
</div><div class="xh-note">값 · 비교 · 데이터 없음, 세 상태를 한 틀에서 같이 설계</div></div>` },

  { key: '목소리와 어조 Voice and tone', name: '목소리와 어조', en: 'Voice and tone', frame: 'br',
    desc: '서비스의 말투 성격(목소리)은 늘 같게 두고, 상황에 따라 달라지는 분위기(어조)만 따로 정한다.',
    prompt: '「목소리는 「친절하고 간결하게, 존댓말」로 고정하고, 어조는 성공=밝게, 오류=차분하게 해결책 먼저, 경고=단호하되 비난하지 않게 정해 같은 목소리의 문구 세 가지를 보여 줘.」',
    html: `<div class="xh-p"><div class="xh-box xh-a"><span class="xh-lab xh-a">목소리 (늘 같음)</span><div>친절하고 간결하게 · 존댓말 · 우리가 돕는 입장</div></div>
<span class="xh-lab" style="margin-top:2px">어조 (상황마다 다름)</span>
<div class="xh-box xh-ok"><span class="xh-xs">성공 · 밝게</span>신청이 끝났어요. 감사합니다!</div>
<div class="xh-box xh-no"><span class="xh-xs">오류 · 차분하게, 해결책 먼저</span>저장하지 못했어요. 네트워크를 확인하고 다시 눌러 주세요.</div>
<div class="xh-box" style="border-color:#e0a100;background:#fff8e3"><span class="xh-xs">경고 · 단호하되 비난 없이</span>삭제하면 복구할 수 없어요.</div></div>` },

  { key: 'UI 문구·용어 고정 UI text and terminology', name: 'UI 문구·용어 고정', en: 'UI text and terminology', frame: 'br',
    desc: '제목과 항목 이름은 명사로, 버튼은 동작 동사로 쓰고 같은 조작은 화면 전체에서 같은 단어 하나로 부른다.',
    prompt: '「화면 제목·항목명은 「회원 정보」「연락처」처럼 명사, 버튼은 「저장하기」「삭제하기」처럼 동작 동사로 쓰고, 같은 동작을 어느 화면에서나 「삭제」 한 단어로만 부르게(제거·지우기 혼용 금지) 바꿔 줘.」',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 섞여 있음</span><span class="xh-s">제목 「회원 정보를 입력하세요」</span><div class="xh-row xh-wrap"><span class="xh-btn xh-sm">확인</span><span class="xh-btn xh-sm">제거</span><span class="xh-btn xh-sm">지우기</span></div><span class="xh-xs">같은 동작인데 단어가 셋</span></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 고정</span><span class="xh-s">제목 「회원 정보」 (명사)</span><div class="xh-row xh-wrap"><span class="xh-btn xh-sm xh-p">저장</span><span class="xh-btn xh-sm">삭제</span></div><span class="xh-xs">어느 화면에서나 「삭제」</span></div>
</div><div class="xh-note">제목·항목 = 명사 / 버튼 = 동사 / 같은 조작 = 같은 단어</div></div>` },

  { key: '버튼 문구 짝 Save vs apply and matching verbs', name: '버튼 문구 짝', en: 'Save vs apply and matching verbs', frame: 'br',
    desc: '영구히 반영하는 것은 「저장」, 임시로 반영하는 것은 「적용」이라 부르고, 확인 창의 제목과 확인 버튼은 같은 동사로 맞춘다.',
    prompt: '「필터 패널의 버튼은 「적용」(닫으면 사라짐), 설정 화면 버튼은 「저장」(계속 유지)으로 쓰고, 삭제 확인 창은 제목 「이 항목을 삭제할까요?」에 버튼 「삭제」·「취소」로 동사를 맞춰 줘.」 「확인/예/아니오」로 쓰지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box"><span class="xh-lab">임시 반영 → 적용</span><div class="xh-row xh-wrap"><span class="xh-chip xh-on">진행 중</span><span class="xh-chip">완료</span></div><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">적용</span><span class="xh-xs">닫으면 필터 사라짐</span></div>
<div class="xh-box"><span class="xh-lab">영구 반영 → 저장</span><div class="xh-row"><span class="xh-s">알림</span><span class="xh-sw xh-on"></span></div><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">저장</span><span class="xh-xs">다음에 열어도 유지</span></div></div>
<div class="xh-g2"><div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 짝이 안 맞음</span><b>삭제할까요?</b><div class="xh-row"><span class="xh-btn xh-sm">아니오</span><span class="xh-btn xh-sm xh-p">확인</span></div></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 같은 동사</span><b>이 항목을 삭제할까요?</b><div class="xh-row"><span class="xh-btn xh-sm">취소</span><span class="xh-btn xh-sm xh-d">삭제</span></div></div></div></div>` },

  { key: '숫자·데이터 형식 Numbers and data format', name: '숫자·데이터 형식', en: 'Numbers and data format', frame: 'br',
    desc: '표와 상세에서 숫자는 반각, 천 단위 쉼표, 금액은 오른쪽 정렬과 단위 표시, 기간은 물결표로 쓰고 개인정보는 가운데를 가린다.',
    prompt: '「표에서 금액은 오른쪽 정렬·천 단위 쉼표·「원」 단위, 숫자는 반각(1, 2)으로, 기간은 「2026.03.01 ~ 2026.03.31」, 전화번호는 「010-****-5678」처럼 가운데를 가려 줘.」 원 숫자(①)와 전각 숫자(１２)는 쓰지 않는다.',
    html: `<div class="xh-p"><table class="xh-tbl"><tr><th>항목</th><th>기간</th><th class="xh-r">금액</th></tr>
<tr><td>임대료</td><td>2026.03.01 ~ 03.31</td><td class="xh-r">1,250,000원</td></tr>
<tr><td>관리비</td><td>2026.03.01 ~ 03.31</td><td class="xh-r">85,400원</td></tr>
<tr><td>합계</td><td></td><td class="xh-r xh-b">1,335,400원</td></tr></table>
<div class="xh-row"><span class="xh-s">연락처</span><span class="xh-mono">010-****-5678</span><span class="xh-bd">가림</span></div>
<div class="xh-g2"><div class="xh-box xh-no"><span class="xh-lab xh-no">✕</span><span class="xh-s">１２３ · ① · 1250000</span></div><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○</span><span class="xh-s">123 · 1 · 1,250,000</span></div></div></div>` },

  { key: '날짜·시각 표기 Date and time', name: '날짜·시각 표기', en: 'Date and time', frame: 'br',
    desc: '최근 일은 「3분 전」처럼 상대 시간으로, 오래된 일은 날짜로 보여 주고, 마우스를 올리면 정확한 시각을 알려 준다. 시각에는 시간대를 붙인다.',
    prompt: '「활동 기록에서 24시간 안은 「3분 전」「2시간 전」, 그보다 오래되면 「2026.11.02」로 쓰고, 마우스를 올리거나 포커스하면 「2026.12.03 14:05 (KST)」 툴팁을 띄워 줘.」 시각을 표시할 때는 시간대를 함께 적는다.',
    html: `<div class="xh-p"><b>활동 기록</b>
<div class="xh-row xh-sp"><span class="xh-row"><span class="xh-av">김</span>보고서를 수정했어요</span><span class="xh-s" style="border-bottom:1px dotted #8a949e">3분 전</span></div>
<div class="xh-tip" style="align-self:flex-end">2026.12.03 14:05 (KST)</div>
<div class="xh-row xh-sp"><span class="xh-row"><span class="xh-av">이</span>댓글을 남겼어요</span><span class="xh-s">2시간 전</span></div>
<div class="xh-row xh-sp"><span class="xh-row"><span class="xh-av">박</span>파일을 올렸어요</span><span class="xh-s">2026.11.02</span></div>
<div class="xh-sep"></div><div class="xh-row xh-wrap xh-s"><span class="xh-bd xh-g">최근 → 상대 시간</span><span class="xh-bd">오래됨 → 날짜</span><span class="xh-bd xh-b">시각 → 시간대</span></div></div>` },

  { key: '사람 표기 Person display', name: '사람 표기', en: 'Person display', frame: 'br',
    desc: '담당자나 결재자를 보여 줄 때 같은 이름이 있어도 헷갈리지 않게 사번을 함께 쓰고, 경칭을 붙이며, 업무용 이름과 법적 이름을 구분한다.',
    prompt: '「결재선에 이름 옆 사번과 부서를 함께 보여 주고(「김민준 · 1042 · 영업팀」), 호칭은 「님」으로 통일하며, 업무용 이름(닉네임)과 법적 이름이 다른 사람은 상세에서만 법적 이름을 보이게 해 줘.」',
    html: `<div class="xh-p"><b>결재선</b>
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 이름만</span><div class="xh-row"><span class="xh-av">김</span>김민준 · <span class="xh-av">김</span>김민준</div><span class="xh-xs">같은 이름 — 누가 누구인지 모름</span></div>
<div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 사번 병기</span><div class="xh-row"><span class="xh-av">김</span>김민준 님<span class="xh-xs">1042 · 영업팀</span></div><div class="xh-row"><span class="xh-av">김</span>김민준 님<span class="xh-xs">2318 · 재무팀</span></div></div>
<div class="xh-s">업무용 이름 「Jin」 · 법적 이름은 상세 화면에서만</div></div>` },

  { key: '상태어 Status labels', name: '상태어', en: 'Status labels', frame: 'br',
    desc: '상태 배지는 시작 전, 진행 중, 완료, 문제 발생 네 가지 어휘에서 골라 쓴다. 화면마다 비슷한 말을 따로 만들지 않는다.',
    prompt: '「작업 상태 배지는 「시작 전(회색)·진행 중(파랑)·완료(초록)·문제 발생(빨강)」 네 가지만 쓰고, 대기·처리중·끝·에러 같은 다른 말은 쓰지 않게 목록 전체에 같은 배지를 적용해 줘.」 색과 함께 글자를 꼭 적는다.',
    html: `<div class="xh-p"><div class="xh-row xh-wrap"><span class="xh-bd">시작 전</span><span class="xh-bd xh-b">진행 중</span><span class="xh-bd xh-g">완료</span><span class="xh-bd xh-r">문제 발생</span></div>
<div class="xh-sep"></div><table class="xh-tbl"><tr><th>작업</th><th>상태</th></tr><tr><td>자료 수집</td><td><span class="xh-bd xh-g">완료</span></td></tr><tr><td>초안 작성</td><td><span class="xh-bd xh-b">진행 중</span></td></tr><tr><td>외부 검토</td><td><span class="xh-bd">시작 전</span></td></tr><tr><td>데이터 연동</td><td><span class="xh-bd xh-r">문제 발생</span></td></tr></table>
<div class="xh-note xh-r">✕ 대기 · 처리중 · 끝 · 에러 — 같은 뜻의 다른 말</div></div>` },

  { key: '메시지별 문구 틀 Message wording', name: '메시지별 문구 틀', en: 'Message wording', frame: 'br',
    desc: '오류, 경고, 빈 상태, 토스트, 툴팁, 진행 메시지는 종류마다 정해 둔 문장 틀에 맞춰 쓴다.',
    prompt: '「메시지 종류별 문장 틀을 표로 만들어 줘: 오류=무슨 일+해결 방법, 경고=결과+선택지, 빈 상태=이유+할 일, 토스트=한 일(과거형), 툴팁=설명 한 줄, 진행=지금 하는 일.」 각 틀마다 실제 문장 예시 하나를 같이 적는다.',
    html: `<div class="xh-p" style="gap:3px"><table class="xh-tbl"><tr><th>종류</th><th>틀 → 예</th></tr>
<tr><td class="xh-b">오류</td><td>무슨 일 + 해결 → 파일이 커서 올리지 못했어요. 10MB 이하로 줄여 주세요.</td></tr>
<tr><td class="xh-b">경고</td><td>결과 + 선택 → 삭제하면 복구할 수 없어요.</td></tr>
<tr><td class="xh-b">빈 상태</td><td>이유 + 할 일 → 아직 주문이 없어요. 첫 주문을 만들어 보세요.</td></tr>
<tr><td class="xh-b">토스트</td><td>한 일 → 저장했어요.</td></tr>
<tr><td class="xh-b">툴팁</td><td>설명 한 줄 → 이 값은 매월 1일에 갱신돼요.</td></tr>
<tr><td class="xh-b">진행</td><td>지금 하는 일 → 파일을 올리는 중…</td></tr></table></div>` },

  { key: '파일명·시스템 메일 File names and emails', name: '파일명·시스템 메일', en: 'File names and emails', frame: 'br',
    desc: '내려받는 파일 이름에는 내용과 날짜를 넣고, 시스템이 보내는 메일은 종류마다 제목·본문·바닥글의 틀을 정해 둔다.',
    prompt: '「내보내기 파일명은 「주문내역_2026-12-03.csv」(내용_날짜)로, 시스템 메일은 제목 「[결제] 영수증이 발행되었습니다」, 본문 첫 줄에 핵심, 바닥글에 문의처·수신 거부 안내를 고정 틀로 만들어 줘.」 「download(1).csv」 같은 이름은 쓰지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2"><div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 파일명</span><span class="xh-mono">download(1).csv</span><span class="xh-mono">export_final2.csv</span></div><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 내용_날짜</span><span class="xh-mono">주문내역_2026-12-03.csv</span><span class="xh-mono">회원목록_2026-12-03.csv</span></div></div>
<div class="xh-box"><div class="xh-s">제목</div><b>[결제] 영수증이 발행되었습니다</b><div class="xh-sep"></div><div class="xh-s">본문 · 핵심 먼저</div><div class="xh-s" style="color:var(--t)">12월 3일 결제 38,000원의 영수증입니다.</div><div class="xh-sep"></div><div class="xh-xs">바닥글 · 문의 help@example.com · 수신 거부 안내</div></div></div>` },

  { key: '도움말·변경 공지 Help and release notes', name: '도움말·변경 공지', en: 'Help and release notes', frame: 'br',
    desc: '도움말은 개요, 조작 순서, 사양, 문제 해결, 용어 다섯 유형으로 나누고, 변경 공지는 할 수 있게 된 일과 못 하게 된 일로 쓴다.',
    prompt: '「도움말 문서를 개요·조작 순서·사양·문제 해결·용어 다섯 탭으로 나누고, 변경 공지는 「이제 할 수 있어요」와 「더 이상 할 수 없어요」 두 묶음으로 날짜와 함께 써 줘.」 기능 이름이 아니라 사용자가 하는 일 중심으로 쓴다.',
    html: `<div class="xh-p"><div class="xh-row xh-wrap"><span class="xh-chip">개요</span><span class="xh-chip xh-on">조작 순서</span><span class="xh-chip">사양</span><span class="xh-chip">문제 해결</span><span class="xh-chip">용어</span></div>
<div class="xh-box xh-s"><b>변경 공지 · 2026.12.03</b><div class="xh-row" style="align-items:flex-start"><span class="xh-bd xh-g">이제 가능</span><span class="xh-s" style="color:var(--t)">여러 파일을 한 번에 올릴 수 있어요.</span></div><div class="xh-row" style="align-items:flex-start"><span class="xh-bd xh-r">종료됨</span><span class="xh-s" style="color:var(--t)">옛 보고서 양식은 더 이상 쓸 수 없어요.</span></div></div>
<div class="xh-note">공지 = 할 수 있게 된 일 + 못 하게 된 일 (기능 이름 자랑 X)</div></div>` },

  { key: '쉬운 읽기판 Easy Read', name: '쉬운 읽기판', en: 'Easy Read', frame: 'br',
    desc: '꼭 전해야 하는 안내를 짧은 문장으로 바꾸고, 문장마다 그림 하나를 붙여 누구나 쉽게 읽게 만든 판이다.',
    prompt: '「이사 신고 안내를 쉬운 읽기판으로 만들어 줘: 한 문장은 15자 안팎, 문장마다 왼쪽에 그림 하나, 어려운 낱말은 쓰지 않고 한 줄에 한 가지 정보만.」 원문 판과 쉬운 읽기판을 전환하는 링크를 맨 위에 둔다.',
    html: `<div class="xh-p" style="gap:6px"><div class="xh-row xh-sp"><b>이사했어요</b><span class="xh-btn xh-sm xh-t">일반 글로 보기</span></div>
<div class="xh-row"><div class="xh-fade" style="width:46px;height:38px;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none">🏠</div><span style="font-size:13px">이사를 하면 신고해요.</span></div>
<div class="xh-row"><div class="xh-fade" style="width:46px;height:38px;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none">🗓</div><span style="font-size:13px">이사한 날부터 14일 안에 해요.</span></div>
<div class="xh-row"><div class="xh-fade" style="width:46px;height:38px;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none">🪪</div><span style="font-size:13px">신분증을 가져가요.</span></div></div>` },

  { key: '현지화·방향 Localization and RTL', name: '현지화·방향', en: 'Localization and RTL', frame: 'br',
    desc: '번역하면 글자가 길어지니 여유 있는 폭을 두고, 날짜·숫자 형식을 언어에 맞추며, 오른쪽에서 왼쪽으로 읽는 언어는 배치와 방향 아이콘을 거울처럼 뒤집는다.',
    prompt: '「버튼은 고정 폭 대신 글자 길이에 따라 늘어나게(독일어 「Speichern und fortfahren」도 잘리지 않게), 아랍어처럼 오른쪽→왼쪽 언어에서는 메뉴·정렬·‹ › 화살표를 좌우 반전해 줘.」 시계·재생처럼 방향 의미가 없는 아이콘은 뒤집지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-box"><span class="xh-lab">왼→오 (한국어 · 독일어)</span><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">저장하고 계속 →</span><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">Speichern und fortfahren →</span><div class="xh-row"><span class="xh-btn xh-sm">‹ 이전</span><span class="xh-btn xh-sm">다음 ›</span></div><span class="xh-xs">날짜 2026.12.03</span></div>
<div class="xh-box xh-rtl"><span class="xh-lab">오→왼 (아랍어) · 반전</span><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">حفظ ومتابعة ←</span><div class="xh-row"><span class="xh-btn xh-sm">السابق ›</span><span class="xh-btn xh-sm">‹ التالي</span></div><span class="xh-xs">3 / 12 / 2026</span></div>
</div><div class="xh-note">글자가 길어져도 안 잘림 · 방향 아이콘만 뒤집고 시계 아이콘은 그대로</div></div>` },
  { key: '상태 레이어·누를 수 있음 State layer and affordance', name: '상태 레이어·누를 수 있음', en: 'State layer and affordance', frame: 'br',
    desc: '마우스를 올림, 포커스, 누름, 끌기, 선택 상태를 원래 색 위에 반투명한 덧칠로 보여 준다. 모양과 커서로 누를 수 있다는 것도 알린다.',
    prompt: '「버튼의 기본·올림(hover)·포커스·누름·선택을 같은 색 위에 투명도 8%·12%·12%·16% 덧칠 레이어로 표현하고, 포커스에는 2px 링도 더해 줘.」 누를 수 있는 것은 포인터 커서와 테두리·밑줄로 알리고, 누를 수 없는 글자와 같은 모양으로 두지 않는다.',
    html: `<div class="xh-p"><div class="xh-g3" style="flex:none">
<div class="xh-col" style="align-items:center"><span class="xh-btn">보내기</span><span class="xh-xs">기본</span></div>
<div class="xh-col" style="align-items:center"><span class="xh-btn" style="background:#eef1f5">보내기</span><span class="xh-xs">올림 +8%</span></div>
<div class="xh-col" style="align-items:center"><span class="xh-btn xh-ring">보내기</span><span class="xh-xs">포커스 링</span></div>
<div class="xh-col" style="align-items:center"><span class="xh-btn" style="background:#dfe4ea">보내기</span><span class="xh-xs">누름 +12%</span></div>
<div class="xh-col" style="align-items:center"><span class="xh-btn" style="background:#e8f0ff;border-color:var(--a);color:var(--a)">보내기</span><span class="xh-xs">선택</span></div>
<div class="xh-col" style="align-items:center"><span class="xh-btn" style="opacity:.45">보내기</span><span class="xh-xs">비활성</span></div></div>
<div class="xh-sep"></div><div class="xh-g2"><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 누를 수 있어 보임</span><span class="xh-btn xh-sm" style="align-self:flex-start">자세히 ›</span><u style="color:var(--a)">약관 보기</u></div><div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 글자와 구분 안 됨</span><span class="xh-s">자세히 · 약관 보기</span></div></div></div>` },

  { key: '제스처·외부 입력 대체 Gestures and external inputs', name: '제스처·외부 입력 대체', en: 'Gestures and external inputs', frame: 'ph',
    desc: '밀기 같은 제스처로 되는 기능에는 눈에 보이는 버튼 대체 수단도 둔다. 마우스나 키보드를 붙이면 우클릭 메뉴, 올려 보기, 단축키로도 반응한다.',
    prompt: '「목록 항목을 왼쪽으로 밀면 삭제가 나타나고, 같은 기능을 항목 오른쪽 「⋮」 버튼 → 「삭제」 메뉴로도 쓸 수 있게 해 줘.」 마우스가 연결되면 우클릭으로 같은 메뉴가 열리고 Delete 키로도 지워진다. 제스처만으로 되는 기능은 만들지 않는다.',
    html: `<div class="k-appbar"><b>받은 메시지</b></div><div class="k-body" style="gap:6px">
<div style="position:relative;overflow:hidden;border-radius:10px"><div class="k-row" style="display:flex;align-items:center;padding:0 10px;gap:8px;width:84%;position:relative;z-index:1"><span class="xh-fl">① 밀어서 삭제</span></div><div style="position:absolute;right:0;top:0;bottom:0;width:20%;background:#d9381e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px">삭제</div></div>
<div class="k-row" style="display:flex;align-items:center;padding:0 10px;gap:8px"><span class="xh-fl">② 버튼으로도 가능</span><button type="button" data-act="toggle" class="xh-btn xh-sm">⋮</button></div>
<div class="xh-menu" style="align-self:flex-end;width:90px"><span>열기</span><span style="color:#d9381e">삭제</span></div>
<div class="xh-note">마우스 연결 시 우클릭 메뉴 · 올려 보기 · Delete 키</div></div>` },

  { key: '단축키 Keyboard shortcuts', name: '단축키', en: 'Keyboard shortcuts', frame: 'br',
    desc: '숙련자를 위한 단축키를 정하고, 「?」 를 누르면 목록 창으로 알려 주며, 글자 하나로 되는 단축키는 끌 수 있게 한다.',
    prompt: '「? 키를 누르면 가운데 창에 「단축키」 목록(새 작업 N · 검색 / · 저장 Ctrl+S)을 보여 주고, 하단에 「한 글자 단축키 사용」 스위치를 둬서 끄면 N·/ 같은 단축키가 동작하지 않게 해 줘.」 입력창에 글자를 칠 때는 단축키가 동작하지 않게 한다.',
    html: `<div class="xh-p"><div class="xh-row xh-sp"><b>작업 목록</b><span class="xh-xs">도움말: <span class="xh-kbd">?</span></span></div><div class="k-line w80"></div><div class="k-line w60"></div></div>
<div class="xh-cov"></div><div class="xh-modal" style="width:86%"><b>단축키</b>
<div class="xh-row xh-sp xh-s"><span>새 작업</span><span class="xh-kbd">N</span></div><div class="xh-row xh-sp xh-s"><span>검색</span><span class="xh-kbd">/</span></div><div class="xh-row xh-sp xh-s"><span>저장</span><span><span class="xh-kbd">Ctrl</span> + <span class="xh-kbd">S</span></span></div>
<div class="xh-sep"></div><div class="xh-row xh-sp xh-s"><span>한 글자 단축키 사용</span><span class="xh-sw xh-on"></span></div></div>` },

  { key: '포커스 다루기 Focus management', name: '포커스 다루기', en: 'Focus management', frame: 'br',
    desc: '키보드로 움직일 때만 포커스 링을 보이고, 라디오·탭·도구 모음처럼 묶인 것은 Tab 으로 한 번만 멈추고 안에서는 화살표로 옮긴다.',
    prompt: '「마우스로 누르면 포커스 링이 안 보이고 Tab 키로 이동할 때만 2px 링이 나타나게(:focus-visible), 배송 방법 라디오 묶음은 Tab 으로 한 번만 들어가고 ↑↓ 화살표로 항목을 옮기게 해 줘.」 링을 아예 지우지 않는다.',
    html: `<div class="xh-p"><b>배송 방법</b><div class="xh-g2"><div class="xh-box"><span class="xh-lab">라디오 묶음 = Tab 정지점 1개</span>
<div class="xh-row"><span class="xh-dot n"></span>일반 배송</div><div class="xh-row xh-ring" style="border-radius:4px"><span class="xh-dot"></span>빠른 배송<span class="xh-kbd" style="margin-left:auto">↓</span></div><div class="xh-row"><span class="xh-dot n"></span>방문 수령</div></div>
<div class="xh-col"><div class="xh-box xh-ok"><span class="xh-lab xh-ok">키보드 이동 · 링 보임</span><span class="xh-btn xh-sm xh-ring" style="align-self:flex-start">다음</span></div><div class="xh-box xh-s"><span class="xh-lab">마우스 클릭 · 링 없음</span><span class="xh-btn xh-sm xh-p" style="align-self:flex-start">다음</span></div></div></div>
<div class="xh-row xh-s"><span class="xh-kbd">Tab</span>묶음 안팎 이동 <span class="xh-kbd">↑↓</span>묶음 안에서 이동</div></div>` },

  { key: '가림 표시 Obfuscation', name: '가림 표시', en: 'Obfuscation', frame: 'br',
    desc: '토큰이나 비밀번호 같은 비밀 값은 처음부터 가려 두고, 보기와 복사 버튼을 따로 둔다.',
    prompt: '「API 토큰 칸은 기본으로 「••••••••••••」로 가리고, 오른쪽에 「보기」 버튼(누르는 동안만 또는 토글)과 「복사」 버튼을 따로 둬 줘.」 복사하면 「복사했어요」 토스트를 알리고, 화면에 평문으로 계속 남겨 두지 않는다.',
    html: `<div class="xh-p"><b>API 토큰</b><div class="xh-g2"><div class="xh-col"><span class="xh-lab">기본 · 가림</span><div class="xh-row"><div class="xh-in xh-fl xh-mono">••••••••••••</div><span class="xh-btn xh-sm">보기</span><span class="xh-btn xh-sm">복사</span></div></div>
<div class="xh-col"><span class="xh-lab">보기를 누른 동안</span><div class="xh-row"><div class="xh-in xh-fl xh-mono xh-f" style="font-size:10px">tk_8f2a91c7b0</div><span class="xh-btn xh-sm xh-p">숨김</span><span class="xh-btn xh-sm">복사</span></div></div></div>
<div class="xh-pill" style="align-self:flex-start">복사했어요</div>
<div class="xh-note xh-w">보기와 복사는 따로 · 복사는 보지 않고도 가능</div></div>` },

  { key: '배경 위 고정색 Static color', name: '배경 위 고정색', en: 'Static color', frame: 'br',
    desc: '사진이나 색 배경 위에 얹는 버튼은 라이트·다크 테마와 상관없이 항상 흰색 또는 검정으로 고정해 읽히게 한다.',
    prompt: '「히어로 사진 위의 「자세히 보기」 버튼은 테마가 라이트든 다크든 항상 흰 바탕+검은 글자(또는 밝은 사진 위에는 검은 바탕+흰 글자)로 고정하고 테마 색을 따라가지 않게 해 줘.」 사진 위에 투명 버튼을 얹지 않는다.',
    html: `<div class="xh-p"><div class="xh-g2">
<div class="xh-col"><div class="xh-hero"><span class="xh-btn xh-sm" style="background:#fff;border-color:#fff;color:#111">자세히 보기</span></div><span class="xh-xs">어두운 사진 · 흰 고정</span></div>
<div class="xh-col"><div class="xh-hero" style="background:linear-gradient(120deg,#f6ecc7,#fff3d6)"><span class="xh-btn xh-sm" style="background:#111;border-color:#111;color:#fff">자세히 보기</span></div><span class="xh-xs">밝은 사진 · 검정 고정</span></div>
</div><div class="xh-g2"><div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 테마색을 따름</span><span class="xh-s">다크 테마에서 글자가 사진에 묻힘</span></div><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 테마와 무관</span><span class="xh-s">어느 테마에서도 같은 모양</span></div></div></div>` },

  { key: '재질·등장 순서 Materials and choreography', name: '재질·등장 순서', en: 'Materials and choreography', frame: 'br',
    desc: '오래 떠 있는 창, 잠깐 뜨는 표면, 모달 뒤 배경은 서로 다른 재질로 구분한다. 여러 요소가 나타날 때는 중요도 순서대로 시간차를 둔다.',
    prompt: '「앱 창은 불투명, 잠깐 뜨는 메뉴는 반투명 유리(블러 6px), 모달 뒤 배경은 어두운 막(35%)으로 구분하고, 카드 3개는 위계 순서대로 0.5초 간격으로 아래에서 위로 나타나게 해 줘.」 「동작 줄이기」 설정에서는 순서 없이 바로 보여 준다.',
    html: `<div class="xh-p"><div class="xh-g2"><div class="xh-col"><span class="xh-lab">재질 3종</span>
<div class="xh-box"><span class="xh-xs">① 오래 뜬 창 · 불투명</span><div class="k-line w60"></div></div>
<div style="background:linear-gradient(120deg,#cfe0ff,#e9d9ff);border-radius:8px;padding:8px"><div class="xh-glass" style="padding:5px 8px"><span class="xh-xs" style="color:var(--t)">② 잠깐 뜨는 표면 · 유리</span></div></div>
<div style="background:#4a4f58;border-radius:8px;padding:8px"><span class="xh-xs" style="color:#fff">③ 모달 뒤 · 어두운 막</span></div></div>
<div class="xh-col"><span class="xh-lab">등장 순서 (반복 재생)</span><div class="xh-box xh-a xh-stg xh-d1"><b>1 제목</b></div><div class="xh-box xh-stg xh-d2"><span class="xh-s">2 주요 내용</span></div><div class="xh-box xh-s xh-stg xh-d3"><span class="xh-xs">3 보조 정보</span></div></div></div></div>` },

  { key: '앱 관례 App conventions', name: '앱 관례', en: 'App conventions', frame: 'ph',
    desc: '네이티브 앱이 따르는 관례들이다. 자동 저장과 버전 기록, 화면 크기가 바뀌어도 상태 유지, 정해진 메뉴의 인쇄, 일을 마친 직후의 리뷰 요청, 공동 편집자 아바타.',
    prompt: '「문서 앱 상단에 「자동 저장됨 · 방금」과 「버전 기록」 링크, 오른쪽에 공동 편집자 아바타 3개를 두고, 인쇄는 「⋯ 메뉴 > 인쇄」에만 두며, 리뷰 요청은 작업을 마친 직후에 한 번, 월 1회까지만 띄워 줘.」 화면을 돌려도 입력한 내용과 스크롤 위치를 유지한다.',
    html: `<div class="k-appbar"><span class="ic">‹</span><b style="font-size:12px">주간 보고</b><span class="ic">⋯</span></div>
<div class="k-body" style="gap:7px"><div class="xh-row xh-sp"><span class="xh-row"><span class="xh-dot g"></span><span class="xh-xs">자동 저장됨 · 방금</span></span><span class="xh-row"><span class="xh-av">김</span><span class="xh-av xh-m">이</span><span class="xh-av xh-m xh-ai">박</span></span></div>
<span class="xh-btn xh-sm xh-t" style="align-self:flex-start">버전 기록 (12)</span>
<div class="k-line w80"></div><div class="k-line w60"></div><div class="k-line w70"></div>
<div class="xh-menu" style="align-self:flex-end;width:100px"><span>공유</span><span class="xh-on">인쇄</span><span>복제</span></div>
<div class="xh-note xh-g" style="margin-top:auto;margin-bottom:12px">작업 완료 직후 · 리뷰 부탁 (월 1회)</div></div>` },

  { key: '설정 자리 Settings placement', name: '설정 자리', en: 'Settings placement', frame: 'ph',
    desc: '자주 바꾸는 것은 화면 안에 바로 두고, 거의 바꾸지 않는 것만 설정 화면으로 보낸다. 설정에 다 넣으면 매번 깊이 들어가야 한다.',
    prompt: '「목록 화면 위에 자주 바꾸는 정렬·필터 칩을 바로 두고, 언어·계정·알림 기본값처럼 거의 안 바꾸는 항목만 오른쪽 위 ⚙ 설정 화면 목록에 모아 줘.」 설정 화면에는 정렬·필터를 넣지 않는다.',
    html: `<div class="k-appbar"><b>내 주문</b><span class="ic">⚙</span></div>
<div class="k-body" style="gap:7px"><span class="xh-lab xh-a">자주 바꿈 → 화면 안</span><div class="xh-row xh-wrap"><button type="button" class="xh-chip xh-on" data-act="pick">최신순</button><button type="button" class="xh-chip" data-act="pick">금액순</button><button type="button" class="xh-chip" data-act="pick">배송 중만</button></div>
<div class="k-row" style="height:34px"></div><div class="k-row" style="height:34px"></div>
<div class="xh-sep"></div><span class="xh-lab">거의 안 바꿈 → ⚙ 설정</span>
<div class="xh-box xh-s"><span class="xh-s">언어 · 계정 · 알림 기본값 · 로그아웃</span></div></div>` },

  { key: '접힌 내용 남기기 Collapsed content in HTML', name: '접힌 내용 남기기', en: 'Collapsed content in HTML', frame: 'br',
    desc: '아코디언이나 탭에서 닫혀 있는 내용도 페이지 소스에는 들어 있게 만든다. 눈에는 안 보여도 검색 엔진과 스크린리더가 읽을 수 있다.',
    prompt: '「자주 묻는 질문 아코디언의 닫힌 답변도 페이지가 처음 만들어질 때 HTML 에 모두 넣고 CSS 로만 접어 줘(열 때 서버에서 가져오지 않기).」 검색으로 들어와야 하는 쪽의 탭 내용도 같은 방식으로 한다.',
    html: `<div class="xh-p"><div class="xh-g2"><div class="xh-col"><span class="xh-lab">화면에서 보이는 모습</span>
<div class="xh-box" style="flex-direction:row;justify-content:space-between"><span>환불은 언제 되나요?</span><span>▾</span></div><div class="xh-box" style="flex-direction:row;justify-content:space-between"><span>배송 조회는요?</span><span>▾</span></div><span class="xh-xs">답변은 닫혀 있음</span></div>
<div class="xh-col"><div class="xh-box xh-ok"><span class="xh-lab xh-ok">○ 페이지 소스</span><span class="xh-mono" style="font-size:10px">&lt;details&gt;<br>&nbsp;&lt;summary&gt;환불은…&lt;/summary&gt;<br>&nbsp;3~5일 안에 처리됩니다<br>&lt;/details&gt;</span><span class="xh-xs">닫혀도 본문이 소스에 있음</span></div>
<div class="xh-box xh-no"><span class="xh-lab xh-no">✕ 열 때 불러옴</span><span class="xh-mono" style="font-size:10px">&lt;div id="answer"&gt;&lt;/div&gt;</span><span class="xh-xs">소스가 비어 검색에 안 잡힘</span></div></div></div></div>` }
);
