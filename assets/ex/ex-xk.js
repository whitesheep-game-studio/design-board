/* 사전 예시 카드 — 19-8 화면 배치 · 19-9 화면 상태 · 19-10 움직임 · 19-11 아이콘·제스처·OS 화면 · 19-12 모양·스타일 · 19-13 전문 도구·AI 화면 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '비율 상자 Aspect ratio box', name: '비율 상자', en: 'Aspect ratio box', frame: 'br',
    desc: '폭이 넓어지거나 좁아져도 가로세로 비율을 그대로 지키는 틀이다. 사진·영상 자리가 찌그러지거나 들쭉날쭉해지는 것을 막는다.',
    prompt: '썸네일 칸을 「비율 상자」로 만들어 줘: 폭은 칸 너비를 따라가고 높이는 16:9 로 자동 계산(aspect-ratio: 16 / 9), 이미지는 꽉 채우되 잘라서(cover) 보여 줘. 높이를 px 로 따로 고정하지 마.',
    html: `<div class="xk-p"><div class="xk-row" style="align-items:flex-end;gap:14px"><div class="xk-rb" style="width:46%"><i>16:9</i></div><div class="xk-rb" style="width:24%"><i>16:9</i></div><span class="xk-sm">폭이 달라져도<br>모양은 그대로</span></div><div class="xk-row" style="align-items:flex-end;gap:14px"><div class="xk-rb sq" style="width:56px"><i>1:1</i></div><div class="xk-rb xk-m-r43" style="width:72px"><i>4:3</i></div><div class="xk-rb xk-m-r23" style="width:40px"><i>2:3</i></div></div><span class="xk-tag">aspect-ratio: 16 / 9 — 높이는 폭에서 계산</span></div>` },

  { key: '묶음 상자 Group box', name: '묶음 상자', en: 'Group box', frame: 'br',
    desc: '관련된 설정을 제목 달린 테두리 상자 하나로 묶어 구획을 나눈다. 눌러서 들어가는 카드와 달리 그냥 구분용 틀이다.',
    prompt: '설정 화면에서 관련 항목을 「묶음 상자」 두 개로 나눠 줘: 연한 회색 배경 + 1px 테두리, 제목은 상자 윗선에 걸치게(알림 받기 / 배송지), 상자 사이 간격 16px. 상자 전체가 눌리게 하지는 마.',
    html: `<div class="xk-p" style="gap:16px;padding-top:18px"><div class="xk-gb"><b class="xk-gt">알림 받기</b><div class="xk-row xk-bt"><span>이메일</span><span class="xk-sw on"></span></div><div class="xk-row xk-bt"><span>문자 메시지</span><span class="xk-sw"></span></div></div><div class="xk-gb"><b class="xk-gt">배송지</b><div class="xk-in">서울시 중구 세종대로 110</div><div class="xk-in">상세 주소 (동·호수)</div></div><span class="xk-tag">구획용 · 카드는 독립 항목, 이건 묶음</span></div>` },

  { key: '설정 묶음 카드 Settings section', name: '설정 묶음 카드', en: 'Settings section', frame: 'br',
    desc: '제목·설명·입력칸과 맨 아래 저장 줄을 카드 하나로 묶은 설정 단위다. 지우기처럼 위험한 설정은 빨간 테두리로 따로 둔다.',
    prompt: '설정 한 덩어리를 카드로 만들어 줘: 위쪽에 제목·설명·입력칸, 아래에 옅은 회색 저장 줄(왼쪽 안내 문구, 오른쪽 「저장」). 값이 바뀌기 전에는 저장 버튼 비활성. 삭제 같은 위험 설정은 별도 카드로 빨간 테두리·빨간 「삭제」 버튼.',
    html: `<div class="xk-p" style="background:var(--s)"><div class="xk-sc"><div class="xk-sc-b"><b>프로젝트 이름</b><span class="xk-sm">팀원에게 보이는 이름이에요. 32자까지.</span><div class="xk-in" style="color:var(--t)">가을 캠페인</div></div><div class="xk-sc-f"><span class="xk-sm">변경 후 저장을 눌러요</span><span class="xk-btn p">저장</span></div></div><div class="xk-sc xk-m-dg"><div class="xk-sc-b"><b>프로젝트 삭제</b><span class="xk-sm">삭제하면 모든 자료가 사라지고 되돌릴 수 없어요.</span></div><div class="xk-sc-f"><span class="xk-sm" style="color:#c62828">위험 동작</span><span class="xk-btn d">삭제</span></div></div></div>` },

  { key: '구성형 대시보드 판 Configurable dashboard', name: '구성형 대시보드 판', en: 'Configurable dashboard', frame: 'br',
    desc: '사용자가 위젯을 끌어 자리를 바꾸고 모서리를 끌어 크기를 바꾸는 대시보드다. 놓을 자리는 점선으로 미리 보여 준다.',
    prompt: '대시보드를 편집 모드로 바꿀 수 있게 해 줘: 위젯 머리의 ⠿ 손잡이로 끌어 옮기면 놓을 자리에 점선 칸이 뜨고, 오른쪽 아래 ◢ 로 크기 조절. 키보드는 손잡이에서 Space 로 집고 방향키로 이동, Space 로 놓기. 「위젯 추가」 목록도 둬.',
    html: `<div class="xk-p"><div class="xk-row xk-bt"><span class="xk-btn">＋ 위젯 추가 ▾</span><span class="xk-tag xk-m-a">편집 중</span></div><div class="xk-dg"><div class="xk-wg xk-m-s2"><span class="xk-m-t">⠿ 주간 매출</span><div class="xk-bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:85%"></i><i style="height:70%"></i><i style="height:95%"></i></div></div><div class="xk-wg"><span class="xk-m-t">⠿ 방문자</span><span class="n">1,284</span></div><div class="xk-wg xk-m-drop"></div><div class="xk-wg xk-m-drag"><span class="xk-m-t">⠿ 알림</span><span class="n">3건</span></div><div class="xk-wg xk-m-s2" style="grid-column:2 / span 2;grid-row:2"><span class="xk-m-t">⠿ 최근 활동</span><div class="xk-ln" style="width:80%"></div><div class="xk-ln" style="width:55%"></div><span class="xk-rz">◢</span></div></div><span class="xk-sm">⠿ 끌어 옮기기 · ◢ 크기 바꾸기 · 점선 = 놓일 자리</span></div>` },

  { key: '섹션 띠 Section band', name: '섹션 띠', en: 'Section band', frame: 'br',
    desc: '한 쪽을 배경색이 다른 가로 띠로 나눠 큰 구획을 만든다. 옅은 색, 주색, 어두운 반전 띠가 있다.',
    prompt: '랜딩 페이지를 가로 「섹션 띠」 4개로 나눠 줘: 기본(흰색) → 옅은 파랑 → 주색 → 반전(어두운 남색). 띠마다 위아래 여백 48px, 안쪽 내용은 같은 최대 폭에 맞추고, 주색·반전 띠의 글자는 흰색(대비 4.5:1 이상).',
    html: `<div class="xk-band" style="padding-top:8px"><b>서비스 소개</b><span class="xk-sm">기본 바탕</span><span class="xk-tag">기본</span></div><div class="xk-band xk-m-lt"><b>이용 방법</b><span class="xk-sm">세 단계로 끝나요</span><span class="xk-tag">옅은</span></div><div class="xk-band pr"><b>지금 시작하세요</b><span class="xk-btn" style="color:var(--a)">무료로 시작</span><span class="xk-tag">주색</span></div><div class="xk-band xk-m-iv"><b>문의</b><span style="font-size:11px;opacity:.8">평일 09:00–18:00</span><span class="xk-tag">반전</span></div>` },

  { key: '콘텐츠 블록 Content block', name: '콘텐츠 블록', en: 'Content block', frame: 'br',
    desc: '제목, 짧은 글, 링크 목록을 테두리 없이 모은 소개 묶음이다. 상자도 없고 통째로 눌리지도 않는다.',
    prompt: '안내 영역을 「콘텐츠 블록」 두 개로 나란히 만들어 줘: 테두리·배경 없이 제목(굵게) + 두 줄 설명 + 밑줄 링크 3개. 블록 전체를 링크로 만들지 말고 각 링크만 누르게.',
    html: `<div class="xk-p" style="gap:12px"><b style="font-size:15px">민원 안내</b><div class="xk-row" style="align-items:flex-start;gap:18px"><div class="xk-cb"><b>신청하기</b><p>집에서 온라인으로 접수할 수 있어요.</p><span class="xk-lnk">› 증명서 발급</span><span class="xk-lnk">› 전입신고</span><span class="xk-lnk">› 수수료 안내</span></div><div class="xk-cb"><b>확인하기</b><p>접수한 민원의 처리 상태를 봐요.</p><span class="xk-lnk">› 처리 현황</span><span class="xk-lnk">› 결과 받기</span><span class="xk-lnk">› 자주 묻는 질문</span></div></div><span class="xk-tag">테두리 없음 · 카드는 상자·누르는 단위</span></div>` },

  { key: '글+미디어 블록 Text and media', name: '글+미디어 블록', en: 'Text and media', frame: 'br',
    desc: '한쪽에는 사진이나 영상, 다른 쪽에는 제목·글·버튼을 나란히 둔 본문 속 블록이다. 좌우를 번갈아 두면 읽는 흐름이 살아난다.',
    prompt: '소개 글을 「글+미디어 블록」으로 만들어 줘: 왼쪽 사진(폭 44%) + 오른쪽 제목·두 줄 설명·버튼. 다음 블록은 좌우를 바꿔서(미디어 오른쪽), 좁은 화면에서는 사진이 위·글이 아래로 쌓이게.',
    html: `<div class="xk-p" style="gap:14px"><div class="xk-tm"><div class="xk-img" style="height:84px"></div><div class="xk-col xk-g"><span class="xk-tag xk-m-a">미디어 좌</span><b>현장에서 바로 확인</b><span class="xk-sm">사진 한 장으로 상태를 공유해요.</span><span class="xk-btn p" style="align-self:flex-start;height:24px">자세히</span></div></div><div class="xk-tm xk-m-rv"><div class="xk-img" style="height:84px"></div><div class="xk-col xk-g"><span class="xk-tag xk-m-a">미디어 우</span><b>팀과 함께 정리</b><span class="xk-sm">댓글로 의견을 모아요.</span><span class="xk-btn" style="align-self:flex-start;height:24px">살펴보기</span></div></div></div>` },

  { key: '히어로 검색 Hero search', name: '히어로 검색', en: 'Hero search', frame: 'br',
    desc: '첫 화면의 큰 띠 안에 검색창을 크게 놓은 배치다. 방문자가 가장 먼저 찾는 일을 곧바로 시작하게 한다.',
    prompt: '첫 화면 맨 위 히어로 띠에 검색창을 크게 넣어 줘: 제목 「무엇을 도와드릴까요?」, 폭 꽉 찬 둥근 검색창(높이 38px, 안에 「검색」 버튼), 아래에 인기 검색어 칩 3개. 띠 배경은 옅은 파랑 그라데이션.',
    html: `<div class="xk-hd"><b>모아민원</b><span>안내</span><span>신청</span><span style="margin-left:auto">로그인</span></div><div class="xk-hero"><b style="font-size:15px">무엇을 도와드릴까요?</b><div class="xk-in"><i style="font-style:normal">⌕ 증명서, 신고, 수수료…</i><span>검색</span></div><div class="xk-chips"><i>증명서 발급</i><i>전입신고</i><i>수수료</i></div></div><div class="xk-p"><div class="xk-ln" style="width:70%"></div><div class="xk-ln" style="width:50%"></div></div>` },

  { key: '브랜드 띠 Brand band', name: '브랜드 띠', en: 'Brand band', frame: 'br',
    desc: '쪽 맨 위에 두는 장식용 배경 띠다. 정보가 들어 있지 않고 분위기만 만든다. 내용이 있는 히어로와는 다르다.',
    prompt: '페이지 맨 위에 높이 46px 의 「브랜드 띠」를 깔아 줘: 주색 사선 줄무늬 패턴만 있고 글자·링크는 넣지 않아. 스크린리더가 읽지 않게 aria-hidden, 그 아래에 헤더와 히어로(내용)를 이어 붙여.',
    html: `<div class="xk-pat"></div><div class="xk-hd"><b>모아센터</b><span>소개</span><span>소식</span><span style="margin-left:auto">문의</span></div><div class="xk-p" style="gap:10px"><span class="xk-tag xk-m-no">띠 = 장식</span><b style="font-size:15px">올해의 새 소식</b><span class="xk-sm">히어로는 이렇게 내용(제목·글·버튼)을 가진 영역이에요.</span><span class="xk-btn p" style="align-self:flex-start">소식 보기</span></div>` },

  { key: '고정 요소 Affix (Sticky)', name: '고정 요소', en: 'Affix (Sticky)', frame: 'br',
    desc: '스크롤을 내려도 화면 위나 아래에 붙어 따라오는 블록이다. 마감 안내나 합계·결제 줄처럼 늘 보여야 할 것에 쓴다.',
    prompt: '긴 목록 페이지에서 위쪽에 마감 안내 줄, 아래쪽에 합계·결제 줄을 「고정 요소」로 붙여 줘(position: sticky; top: 0 / bottom: 0). 고정 줄이 본문 마지막 줄을 가리지 않게 본문 아래 여백을 줘.',
    html: `<div class="xk-sticky xk-m-top"><span>📌 신청 마감까지 3일</span><span class="xk-btn p" style="height:22px">신청하기</span></div><div class="xk-aff-mid"><div class="xk-aff-in"><div class="xk-b"><b>항목 1</b><div class="xk-ln" style="width:70%;margin-top:6px"></div></div><div class="xk-b"><b>항목 2</b><div class="xk-ln" style="width:55%;margin-top:6px"></div></div><div class="xk-b"><b>항목 3</b><div class="xk-ln" style="width:65%;margin-top:6px"></div></div><div class="xk-b"><b>항목 4</b><div class="xk-ln" style="width:45%;margin-top:6px"></div></div><div class="xk-b"><b>항목 5</b><div class="xk-ln" style="width:60%;margin-top:6px"></div></div></div><span class="xk-rail"></span></div><div class="xk-sticky xk-m-bot"><span>📌 합계 <b>24,000원</b></span><span class="xk-btn p" style="height:22px">결제</span></div>` },

  { key: '스크롤 영역 Scroll area', name: '스크롤 영역', en: 'Scroll area', frame: 'br',
    desc: '화면 전체가 아니라 상자 안의 일부만 따로 스크롤되게 한 영역이다. 세로·가로·양쪽이 있고 스크롤 막대로 더 있음을 알린다.',
    prompt: '약관 본문 칸을 「스크롤 영역」으로 만들어 줘: 높이 112px 고정, 안쪽만 세로 스크롤(overflow-y: auto), 스크롤 막대 항상 보이게. 넓은 표는 별도 영역에서 가로 스크롤하고, 키보드로도 tabindex=0 으로 스크롤되게.',
    html: `<div class="xk-p"><b>이용약관</b><div class="xk-sa"><div class="xk-sa-in"><span>제1조 (목적)</span><span>제2조 (정의)</span><span>제3조 (약관의 효력)</span><span>제4조 (회원 가입)</span><span>제5조 (개인정보)</span><span>제6조 (해지)</span></div><span class="xk-rail"></span></div><span class="xk-sm">↕ 이 상자 안만 스크롤돼요 (바깥 화면은 그대로)</span><div class="xk-hs"><div class="xk-hs-in"><i>1월</i><i>2월</i><i>3월</i><i>4월</i><i>5월</i><i>6월</i></div></div><span class="xk-sm">↔ 가로 스크롤 영역</span></div>` },

  { key: '랜드마크 Landmarks', name: '랜드마크', en: 'Landmarks', frame: 'br',
    desc: '화면을 머리·메뉴·본문·보조·바닥 같은 구역으로 나누고 이름을 붙인다. 화면낭독기 사용자가 원하는 구역으로 건너뛸 수 있다.',
    prompt: '페이지를 랜드마크로 나눠 줘: header(role banner) 안에 검색(role search), nav(navigation), main(하나만), aside(complementary), footer(contentinfo). 같은 종류가 둘 이상이면 aria-label 로 구분(예: 「주 메뉴」, 「보조 메뉴」).',
    html: `<div class="xk-lmw"><div class="xk-lm xk-m-bn" style="display:flex;justify-content:space-between"><em>banner</em><span>로고 · 제목</span><span class="xk-lm xk-m-sr" style="padding:2px 6px;border-width:1px"><em style="top:-7px">search</em>⌕ 검색</span></div><div class="xk-lmr"><div class="xk-lm xk-m-nv" style="width:58px"><em>navigation</em>메뉴<br>메뉴<br>메뉴</div><div class="xk-lm xk-m-mn xk-g"><em>main</em><div class="xk-ln" style="width:80%;margin-top:4px"></div><div class="xk-ln" style="width:60%;margin-top:6px"></div><div class="xk-ln" style="width:70%;margin-top:6px"></div></div><div class="xk-lm xk-m-cp" style="width:62px"><em>complementary</em>관련<br>글</div></div><div class="xk-lm xk-m-ci"><em>contentinfo</em>저작권 · 연락처</div></div>` },

  { key: '오래된 데이터 경고 Stale data warning', name: '오래된 데이터 경고', en: 'Stale data warning', frame: 'br',
    desc: '지금 보이는 값이 최신이 아닐 수 있음을 알리고 새로고침을 권한다. 연결은 되어 있고 값만 낡았을 때 쓴다.',
    prompt: '대시보드 위에 「오래된 데이터 경고」 띠를 넣어 줘: 마지막 갱신이 10분을 넘으면 노란 띠 「이 데이터는 12분 전 기준이에요」 + 「새로고침」 버튼, 숫자는 옅게 보여 주고 기준 시각을 같이 적어. 새로고침 중에는 버튼에 로딩 표시.',
    html: `<div class="xk-p"><div class="xk-stale">⚠ <span class="xk-g">이 데이터는 <b>12분 전</b> 기준이라 지금과 다를 수 있어요.</span><span class="xk-btn" style="height:24px">↻ 새로고침</span></div><div class="xk-kpi"><div><small>오늘 주문</small><b>128건</b><small>기준 14:02</small></div><div><small>매출</small><b>₩2.4M</b><small>기준 14:02</small></div></div><div class="xk-ln" style="width:90%"></div><div class="xk-ln" style="width:65%"></div><span class="xk-tag">연결은 됨 · 값만 낡음 (오프라인과 다름)</span></div>` },
  { key: '점검·없는 쪽 Maintenance / 404', name: '점검·없는 쪽', en: 'Maintenance / 404', frame: 'br',
    desc: '서비스 점검 중이거나 주소가 틀렸을 때 화면 전체를 대신하는 안내 쪽이다. 화면 일부에 뜨는 오류 상태와 다르다.',
    prompt: '없는 주소는 「404 쪽」, 점검 시간에는 「점검 중 쪽」으로 화면 전체를 대신해 줘: 큰 숫자/아이콘 + 한 줄 설명 + 갈 곳 버튼(「홈으로」). 점검 쪽에는 끝나는 시각과 문의처를 적고, 상태 코드는 404 / 503 으로 내려 줘.',
    html: `<div class="xk-err"><span class="xk-big">404</span><div class="xk-col"><b>페이지를 찾을 수 없어요</b><span class="xk-sm">주소가 바뀌었거나 삭제됐을 수 있어요.</span><span class="xk-btn p" style="align-self:flex-start;height:24px">홈으로</span></div></div><div class="xk-err"><span class="xk-big" style="font-size:30px">🛠</span><div class="xk-col"><b>지금은 점검 중이에요</b><span class="xk-sm">오늘 02:00 – 05:00 · 끝나면 다시 이용할 수 있어요.</span><span class="xk-lnk">고객센터 문의</span></div></div>` },

  { key: '기능 잠금 안내 Feature wall', name: '기능 잠금 안내', en: 'Feature wall', frame: 'br',
    desc: '유료이거나 아직 켜지 않은 기능 자리에 소개와 시작 버튼을 보여 준다. 데이터가 없어서 비어 있는 상태가 아니라 기능이 잠긴 상태다.',
    prompt: '자동 리포트 기능이 잠겨 있으면 그 자리에 「기능 잠금 안내」 카드를 가운데 띄워 줘: 자물쇠 아이콘, 「자동 리포트는 프로 요금제에서 쓸 수 있어요」, 장점 한 줄, 「프로 시작하기」 버튼 + 「나중에」 링크. 뒤에는 흐린 미리보기를 깔아 줘.',
    html: `<div class="xk-fwbg"><i style="height:35%"></i><i style="height:60%"></i><i style="height:45%"></i><i style="height:80%"></i><i style="height:55%"></i><i style="height:90%"></i><i style="height:70%"></i></div><div class="xk-fwcard"><span class="xk-lock">🔒</span><b>자동 리포트</b><span class="xk-sm">매주 월요일 아침, 지난주 성과를 메일로 받아 보세요. 프로 요금제 기능이에요.</span><span class="xk-btn p">프로 시작하기</span><span class="xk-lnk">나중에</span></div>` },

  { key: '로그인 화면 Login page', name: '로그인 화면', en: 'Login page', frame: 'br',
    desc: '아이디·비밀번호 입력, 간편 로그인, 하단 도움 링크를 한 화면 틀에 모은 것이다. 처음 온 사람도 어디서 시작할지 바로 보인다.',
    prompt: '가운데 정렬 로그인 화면을 만들어 줘: 서비스 이름, 이메일·비밀번호 입력칸, 주 버튼 「로그인」, 「또는」 구분선, 간편 로그인 버튼 1개, 맨 아래 「비밀번호 찾기 · 회원가입」 링크. 오류는 입력칸 아래에 짧게, 비밀번호 보기 토글 포함.',
    html: `<div class="xk-lg"><b style="text-align:center;font-size:15px;color:var(--a)">모아</b><div class="xk-in">이메일</div><div class="xk-in xk-bt"><span>비밀번호</span><span>👁</span></div><span class="xk-btn p">로그인</span><div class="xk-or">또는</div><span class="xk-btn">간편 계정으로 계속</span><div class="xk-row xk-bt" style="font-size:11px"><span class="xk-lnk">비밀번호 찾기</span><span class="xk-lnk">회원가입</span></div></div>` },

  { key: '스크롤 그림자 Scroll shadow', name: '스크롤 그림자', en: 'Scroll shadow', frame: 'br',
    desc: '스크롤하면 더 볼 내용이 있을 때 그쪽 가장자리를 흐리게 덮어 알려 준다. 끝에 닿으면 그림자도 사라진다.',
    prompt: '스크롤 되는 목록 상자에 「스크롤 그림자」를 넣어 줘: 아래에 더 있으면 아래 가장자리에 28px 어두운 그라데이션, 위로 스크롤했으면 위쪽에도, 맨 끝에 닿으면 해당 그림자 제거. 가로 칩 목록은 오른쪽 가장자리를 흰색으로 흐리게.',
    html: `<div class="xk-p"><b>알림 목록</b><div class="xk-shw"><div class="xk-shw-in"><span>새 댓글이 달렸어요</span><span>주문이 접수됐어요</span><span>쿠폰이 곧 끝나요</span><span>배송이 시작됐어요</span><span>리뷰를 남겨 주세요</span></div><i class="xk-shb"></i></div><span class="xk-sm">↓ 아래 그림자 = 더 있음</span><div class="xk-chiprow"><i>전체</i><i>알림</i><i>댓글</i><i>주문</i><i>쿠폰</i><i>배송</i><span class="xk-shr"></span></div><span class="xk-sm">→ 오른쪽 흐림 = 더 있음</span></div>` },

  { key: '로티 재생 Lottie', name: '로티 재생', en: 'Lottie', frame: 'br',
    desc: '로티 애니메이션 파일(JSON)을 화면에서 재생하고 멈추는 부품이다. 완료 표시나 안내 그림에 움직임을 줄 때 쓴다.',
    prompt: '결제 완료 화면에 로티 애니메이션(success.json)을 160px 크기로 한 번만 재생해 줘. 재생·일시정지 버튼과 진행 막대를 두고, 사용자가 「움직임 줄이기」를 켜 두었으면 자동 재생하지 말고 마지막 프레임만 보여 줘.',
    html: `<div class="xk-lt"><div class="xk-lt-c"><i class="xk-lt-k"></i></div></div><div class="xk-ctl"><span class="xk-m-pb">❚❚</span><span class="xk-prog"><i></i></span><span class="xk-sm">success.json</span></div><div class="xk-p" style="flex:none;padding-top:0"><span class="xk-tag">부품 = 재생기 · 움직임 규칙은 따로</span></div>` },

  { key: '끌어 옮기기 Drag move', name: '끌어 옮기기', en: 'Drag move', frame: 'br',
    desc: '요소를 마우스로 잡고 끌어 원하는 위치에 놓는다. 움직일 수 있는 범위를 점선으로 제한하거나 손잡이로만 끌리게 할 수 있다.',
    prompt: '메모 카드를 마우스로 끌어 옮길 수 있게 해 줘: 왼쪽 ⠿ 손잡이를 잡을 때만 끌리고, 점선 범위(회색 판) 밖으로는 못 나가게 막아. 끌 때는 그림자를 키우고 원래 자리에 점선 자국을 남겨. 키보드는 방향키로 8px 씩.',
    html: `<div class="xk-stage"><div class="xk-zone"><span>움직일 수 있는 범위</span></div><div class="xk-ghost">⠿ 메모</div><div class="xk-chip"><i>⠿</i>회의 메모 ✥</div></div><div class="xk-p" style="flex:none;padding-top:6px"><span class="xk-sm">⠿ 손잡이를 잡고 끌어요 · 점선 안에서만 움직여요 (목록 순서 바꾸기와 다름)</span></div>` },

  { key: '홈 화면 빠른 동작 Home Screen quick actions', name: '홈 화면 빠른 동작', en: 'Home Screen quick actions', frame: 'ph',
    desc: '홈 화면의 앱 아이콘을 길게 누르면 자주 쓰는 동작 목록이 뜬다. 앱을 열지 않고 바로 원하는 기능으로 간다.',
    prompt: '메모 앱 아이콘을 길게 누르면 빠른 동작 메뉴 3개가 아이콘 아래에 뜨게 해 줘: 「＋ 새 메모」, 「사진으로 메모」, 「즐겨찾기 메모」. 나머지 아이콘은 흐리게, 위험한 동작은 맨 아래 빨간 글자. 앱 안 컨텍스트 메뉴와 섞지 마.',
    html: `<div class="xk-hm"><div class="xk-ap on"><i></i>메모</div><div class="xk-ap dim"><i></i>사진</div><div class="xk-ap dim"><i></i>일정</div><div class="xk-ap dim"><i></i>지도</div><div class="xk-ap dim"><i></i>메일</div><div class="xk-ap dim"><i></i>음악</div><div class="xk-ap dim"><i></i>날씨</div><div class="xk-ap dim"><i></i>시계</div><div class="xk-ap dim"><i></i>책</div><div class="xk-ap dim"><i></i>건강</div><div class="xk-ap dim"><i></i>지갑</div><div class="xk-ap dim"><i></i>설정</div><div class="xk-qa"><span>새 메모<b>＋</b></span><span>사진으로 메모<b>◉</b></span><span>즐겨찾기 메모<b>☆</b></span><span class="xk-m-rd">앱 지우기<b>⌫</b></span></div></div>` },

  { key: '앱 단축어 App Shortcuts', name: '앱 단축어', en: 'App Shortcuts', frame: 'ph',
    desc: '앱을 열지 않고 음성 비서나 검색창에서 앱의 기능을 곧바로 실행하는 진입점이다. 말하거나 검색하면 해당 기능이 목록에 뜬다.',
    prompt: '가계부 앱의 「지출 기록하기」를 앱 단축어로 제공해 줘: 음성 비서에 「가계부에 점심 12,000원 추가해 줘」라고 하면 바로 실행되고, 검색창에 「가계부」를 치면 단축어 목록 맨 위에 나오게. 금액·항목은 말에서 뽑아 채워 줘.',
    html: `<div class="xk-vc">“가계부에 점심 12,000원 추가해 줘”</div><div class="xk-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="xk-col" style="padding:6px 12px"><span class="xk-sm">단축어 · 가계부</span></div><div class="xk-sl"><div><i class="xk-ai"></i><b class="xk-g">지출 기록하기</b><span class="xk-arrow">실행 ▸</span></div><div><i class="xk-ai"></i><span class="xk-g">이번 달 합계 보기</span><span class="xk-arrow">▸</span></div><div><i class="xk-ai"></i><span class="xk-g">예산 남은 금액</span><span class="xk-arrow">▸</span></div></div><div class="xk-p" style="flex:none"><span class="xk-tag xk-m-a">앱 밖에서 음성·검색으로 바로 실행</span></div>` },

  { key: '결과 스니펫 Snippet', name: '결과 스니펫', en: 'Snippet', frame: 'ph',
    desc: '단축어를 실행한 직후 결과를 보여 주는 작은 카드다. 실행 직후 한 번 뜨고 닫히며, 늘 떠 있는 위젯과 다르다.',
    prompt: '「지출 기록하기」 단축어가 끝나면 화면 가운데에 결과 스니펫을 띄워 줘: 아이콘, 「지출을 기록했어요」, 「점심 · 12,000원」, 이번 달 예산 사용 막대, 「완료」 버튼. 앱은 열지 않고, 3초 뒤나 「완료」에 닫혀.',
    html: `<div class="xk-snbg"></div><div class="xk-sn"><div class="xk-row"><i class="xk-ai"></i><b>가계부</b></div><b style="font-size:14px">지출을 기록했어요</b><span>점심 · <b>12,000원</b></span><div class="xk-meter"><i></i></div><span class="xk-sm">이번 달 예산 64% 사용 · 321,000원 남음</span><span class="xk-btn p" style="justify-content:center">완료</span></div>` },

  { key: '제어 센터 컨트롤 Control', name: '제어 센터 컨트롤', en: 'Control', frame: 'ph',
    desc: '제어 센터나 잠금 화면에 놓는 앱 버튼이다. 한 번 누르면 켜고 끄거나 한 가지 동작을 바로 한다. 위젯보다 단순하다.',
    prompt: '제어 센터와 잠금 화면에 놓을 수 있는 앱 컨트롤 2개를 만들어 줘: 「지출 추가」(누르면 입력 화면으로), 「집중 모드」(켬/끔 토글, 켜지면 파란 채움). 아이콘 하나와 이름만, 설명 문장은 넣지 마.',
    html: `<div class="xk-ccp"><button type="button" class="xk-cc"><i>◉</i>무선</button><button type="button" class="xk-cc"><i>✱</i>블루투스</button><button type="button" class="xk-cc"><i>☾</i>방해금지</button><button type="button" class="xk-cc"><i>☀</i>손전등</button><button type="button" class="xk-cc app"><i>＋</i>지출 추가</button><button type="button" class="xk-cc app on" data-act="toggle"><i>◎</i>집중 모드</button><button type="button" class="xk-cc app" data-act="toggle"><i>⏱</i>타이머</button><button type="button" class="xk-cc"><i>♪</i>소리</button></div><div class="xk-lkm">9:41<small>잠금 화면</small><span class="xk-lkb" style="left:18px">＋</span><span class="xk-lkb" style="right:18px">◎</span></div><div class="xk-p" style="flex:none;padding:6px 12px"><span class="xk-sm">파란 칸 = 앱이 놓은 컨트롤 (눌러 보세요)</span></div>` },

  { key: '상태 표시줄 Status bar', name: '상태 표시줄', en: 'Status bar', frame: 'ph',
    desc: '화면 맨 위의 시각·전파·배터리 줄이다. 뒤 배경이 어두우면 밝은 글자, 밝으면 어두운 글자로 맞추고, 전체 화면 콘텐츠에서는 숨기기도 한다.',
    prompt: '상태 표시줄 글자색을 화면 배경에 맞춰 줘: 파란 히어로 위에서는 밝은(흰) 글자, 흰 배경에서는 어두운 글자, 영상·사진 전체 화면에서는 숨김. 앱 바는 상태 표시줄 영역 아래부터 시작해서 겹치지 않게.',
    html: `<div class="xk-sbs"><div class="xk-st xk-m-dk"><div class="xk-sb"><span>9:41</span><span>▂▄▆ <i class="xk-bat"></i></span></div><span class="xk-note"><b>어두운 배경 → 밝은 글자</b></span><span class="xk-note">히어로가 파랄 때</span></div><div class="xk-st xk-m-lt"><div class="xk-sb"><span>9:41</span><span>▂▄▆ <i class="xk-bat"></i></span></div><span class="xk-note"><b>밝은 배경 → 어두운 글자</b></span><span class="xk-note xk-sm">목록·설정 화면</span></div><div class="xk-st xk-m-ph2"><span class="xk-note" style="padding-top:8px"><b>숨김</b> — 사진·영상 전체 화면</span><span class="xk-note">탭하면 잠깐 나타나요</span></div></div>` },

  { key: '독 메뉴 Dock menu', name: '독 메뉴', en: 'Dock menu', frame: 'br',
    desc: '화면 아래 독의 앱 아이콘을 우클릭하면 뜨는 바로가기 메뉴다. 앱 안에서 쓰는 컨텍스트 메뉴와 모양은 같고 위치가 독이다.',
    prompt: '데스크톱 앱의 독 아이콘을 우클릭하면 메뉴가 아이콘 위에 열리게 해 줘: 「새 창」, 「최근 항목 ▸」, 구분선, 「옵션 ▸」, 「종료」. 가장 자주 쓰는 동작을 맨 위에 두고, 키보드 단축키는 쓰지 않아도 동작하게.',
    html: `<div class="xk-dkw"><div class="xk-dkm"><span>새 창<b>⌘N</b></span><span class="hv">최근 항목<b>▸</b></span><hr><span>옵션<b>▸</b></span><span>종료</span></div><div class="xk-dock"><i></i><i></i><i class="xk-m-sel" style="outline:2px solid var(--a)"></i><i></i><i></i></div><span class="xk-sm">독 아이콘 우클릭 → 앱 바로가기</span></div>` },

  { key: '웹 뷰 Web view', name: '웹 뷰', en: 'Web view', frame: 'ph',
    desc: '앱 화면 안에 웹 쪽을 끼워 넣어 보여 주는 영역이다. 위의 앱 바와 아래 탭은 앱이 그리고 가운데만 웹이다.',
    prompt: '이벤트 상세는 앱 안에 웹 뷰로 띄워 줘: 앱 바(‹ 뒤로 + 제목)와 하단 탭은 네이티브 그대로, 가운데만 웹 뷰. 불러오는 동안 로딩 표시, 실패하면 「다시 시도」, 앱 밖 링크는 기본 브라우저로 열어.',
    html: `<div style="height:40px;display:flex;align-items:center;gap:8px;padding:0 10px;border-bottom:1px solid var(--l);flex:none"><span style="font-size:17px">‹</span><b class="xk-g" style="text-align:center">이벤트</b><span>⋯</span></div><div class="xk-wv"><span class="xk-tag xk-m-a">웹 뷰</span><div class="xk-img" style="height:70px"></div><b>가을 감사 이벤트</b><div class="xk-ln" style="width:90%"></div><div class="xk-ln" style="width:65%"></div><span class="xk-btn p" style="align-self:flex-start">참여하기</span></div><div class="xk-tabs"><span class="on">⌂홈</span><span>⌕검색</span><span>☺마이</span></div>` },

  { key: '컴플리케이션 Complication', name: '컴플리케이션', en: 'Complication', frame: 'br',
    desc: '시계 화면 곳곳에 붙는 작은 정보 조각이다. 원형·모서리·인라인·사각처럼 놓이는 자리마다 모양이 정해져 있고, 누르면 앱이 열린다.',
    prompt: '시계 앱에 컴플리케이션 4종을 제공해 줘: 원형(기온 24°), 모서리(심박 72), 인라인 한 줄(다음 일정 14:00 회의), 사각(걸음 6,420 + 진행 막대). 글자는 최소로, 눌렀을 때 해당 앱 화면으로 이동.',
    html: `<div class="xk-wtw"><div class="xk-wt"><span class="xk-m-c1">24°</span><span class="xk-m-c2">♥72</span><div class="xk-m-tm">10:09</div><div class="xk-m-c3">14:00 회의</div><div class="xk-m-c4"><b>걸음 6,420</b><div class="xk-prog"><i style="animation:none;width:64%"></i></div></div></div><div class="xk-lgd"><span><b>1</b>원형 · 왼쪽 위 24°</span><span><b>2</b>모서리 · 오른쪽 위 ♥72</span><span><b>3</b>인라인 · 시각 아래 한 줄</span><span><b>4</b>사각 · 아래 칸</span></div></div>` },
  { key: '시계 화면 Watch face', name: '시계 화면', en: 'Watch face', frame: 'br',
    desc: '앱이 시계 화면의 구성(시각 모양과 놓일 정보)을 직접 만들어 다른 사람에게 공유할 수 있게 한 것이다. 받는 사람은 한 번에 시계에 추가한다.',
    prompt: '운동 앱에서 시계 화면 3종(운동 링형·일정형·단순형)을 만들고, 「시계에 추가」 버튼과 「공유하기」를 달아 줘. 시계 화면 미리보기는 실제 모양 그대로, 추가하면 이미 있는 화면 목록 맨 앞에 들어가게.',
    html: `<div class="xk-wfs"><div class="xk-wf"><b>10:09</b><span class="xk-m-rg"></span><span>운동 링형</span></div><div class="xk-wf"><b>10:09</b><span class="xk-m-l"></span><span class="xk-m-l" style="width:40px"></span><span>일정형</span></div><div class="xk-wf"><b style="font-size:26px">10</b><b style="font-size:26px;margin-top:-6px">09</b><span>단순형</span></div></div><div class="xk-share"><span>앱이 만든 시계 화면 구성</span><span class="xk-btn p" style="height:24px">시계에 추가</span><span class="xk-lnk">공유 ↗</span></div>` },

  { key: '활동 링 Activity ring', name: '활동 링', en: 'Activity ring', frame: 'ph',
    desc: '움직이기·운동·서기 하루 목표를 서로 다른 색의 겹친 세 원으로 보여 준다. 원이 한 바퀴 다 차면 그 목표를 이룬 것이다.',
    prompt: '오늘의 활동을 겹친 링 3개로 보여 줘: 바깥 빨강(움직이기 82%), 가운데 초록(운동 60%), 안쪽 하늘색(서기 100%). 링 두께 14px, 둘레는 둥글게, 아래에 색과 이름·수치 범례. 진행률은 색만이 아니라 숫자로도 알려 줘.',
    html: `<div class="xk-rings"><div class="xk-rg xk-m-r1"></div><div class="xk-rg xk-m-r2"></div><div class="xk-rg xk-m-r3"></div></div><div class="xk-rleg"><span><i style="background:#ff2d55"></i>움직이기<em>410 / 500 kcal</em></span><span><i style="background:#34c759"></i>운동<em>18 / 30분</em></span><span><i style="background:#1ec8e8"></i>서기<em>12 / 12시간</em></span></div><div class="xk-p" style="flex:none"><span class="xk-tag">세 목표 한눈에 · 원형 진행(작업 진행)과 다름</span></div>` },

  { key: '록업 Lockup', name: '록업', en: 'Lockup', frame: 'br',
    desc: 'TV 화면에서 이미지와 글자를 한 덩어리로 묶은 항목이다. 리모컨 포커스가 오면 덩어리째 커지고 떠오른다. 카드와 닮았지만 포커스가 전제다.',
    prompt: '영화 목록을 록업 3개로 보여 줘: 포스터 이미지 + 제목을 한 덩어리로, 리모컨 포커스가 있는 항목은 1.2배 커지고 흰 테두리·그림자, 나머지는 살짝 흐리게. 포커스 이동은 방향키로, 마우스 올림 효과는 만들지 마.',
    html: `<div class="xk-tv"><div class="xk-lks"><div class="xk-lk"><div class="xk-img"></div><span>가을 다큐</span></div><div class="xk-lk f"><div class="xk-img"></div><b>바다 이야기</b><span>2025 · 가족</span></div><div class="xk-lk"><div class="xk-img"></div><span>작은 마을</span></div></div><span class="xk-tag xk-m-a">◀ ▶ 리모컨 포커스 = 커지고 떠오름</span></div>` },

  { key: '상단 선반 Top Shelf', name: '상단 선반', en: 'Top Shelf', frame: 'br',
    desc: 'TV 홈 화면 맨 윗줄에 앱의 대표 콘텐츠를 크게 보여 주는 자리다. 앱 아이콘에 포커스를 두면 그 앱의 콘텐츠가 위에 펼쳐진다.',
    prompt: 'TV 앱 아이콘에 포커스가 오면 홈 맨 윗줄에 상단 선반을 띄워 줘: 가로로 넓은 이미지 + 제목·한 줄 설명, 오른쪽 아래에 재생 안내. 아래 줄은 앱 아이콘들이고 포커스된 아이콘만 커지게.',
    html: `<div class="xk-tv"><div class="xk-shelf"><b>오늘의 추천 · 가을 다큐</b><span>▶ 눌러서 이어 보기 · 38분 남음</span></div><span class="xk-tag">상단 선반 = 앱 콘텐츠</span><div class="xk-apps"><i class="f"></i><i></i><i></i><i></i><i></i><i></i></div></div>` },

  { key: '오너먼트 Ornament', name: '오너먼트', en: 'Ornament', frame: 'br',
    desc: '공간 컴퓨팅 창의 가장자리 밖에 둥둥 떠서 붙어 있는 컨트롤 묶음이다. 툴바와 비슷하지만 창 안이 아니라 창 밖 공간에 있다.',
    prompt: '사진 창 아래쪽 가장자리 바로 밖에 오너먼트를 붙여 줘: 알약 모양, 아이콘 4개(공유·즐겨찾기·편집·삭제). 창 안 내용을 가리지 않고, 시선이 가면 살짝 커져 강조. 창을 옮기면 같이 따라가.',
    html: `<div class="xk-vos"><div class="xk-vw"><b>여행 사진</b><div class="xk-img" style="height:74px"></div><div class="xk-ln" style="width:60%"></div></div><div class="xk-orn"><span>↗</span><span>☆</span><span>✎</span><span>⌫</span></div><span class="xk-ornlb">▲ 창 밖에 떠서 붙은 컨트롤</span></div>` },

  { key: '응시 스크롤 Look to scroll', name: '응시 스크롤', en: 'Look to scroll', frame: 'br',
    desc: '눈길을 창의 가장자리에 두면 그쪽으로 저절로 스크롤된다. 손을 쓰지 않아도 긴 목록을 넘겨 볼 수 있다.',
    prompt: '공간 컴퓨팅 목록 창에서 시선이 아래 가장자리 36px 영역에 0.5초 이상 머물면 천천히 아래로 스크롤해 줘. 끝에 닿으면 멈추고, 가장자리에는 살짝 파란 빛으로 스크롤 영역을 알려 줘. 설정에서 끌 수 있게.',
    html: `<div class="xk-eyes"><div class="xk-ew"><div class="xk-ew-in"><span>지난 주 보고서</span><span>회의 메모</span><span>여행 계획</span><span>구매 목록</span><span>독서 노트</span><span>운동 기록</span><span>사진 정리</span></div><div class="xk-edge"></div></div><span class="xk-eye">◉</span></div><div class="xk-p" style="flex:none;padding:4px 14px 6px"><span class="xk-sm">◉ 시선을 아래 가장자리에 두면 ↓ 스크롤돼요</span></div>` },

  { key: '앱 스토어 배지 App store badge', name: '앱 스토어 배지', en: 'App store badge', frame: 'br',
    desc: '앱을 내려받는 곳으로 안내하는 공식 배지 버튼이다. 배포처가 준 이미지를 그대로 쓰고 늘리거나 색을 바꾸지 않는다.',
    prompt: '랜딩 페이지 아래에 앱 내려받기 배지를 넣어 줘: 배포처가 제공한 공식 배지 이미지를 그대로(높이 40px, 늘리거나 색 바꾸기 금지), 주변에 배지 높이의 절반 이상 여백. alt 는 「앱 스토어에서 내려받기」.',
    html: `<div class="xk-p" style="gap:10px"><div class="xk-row"><span class="xk-bd"><i>◆</i><span>다음에서 다운로드<b>앱 스토어</b></span></span><span class="xk-tag ok">○ 공식 그대로</span></div><div class="xk-row" style="padding-left:6px"><span class="xk-bd xk-m-st"><i>◆</i><span>다음에서 다운로드<b>앱 스토어</b></span></span><span class="xk-tag xk-m-no" style="margin-left:38px">✕ 늘리기</span></div><div class="xk-row"><span class="xk-bd xk-m-bl"><i>◆</i><span>다음에서 다운로드<b>앱 스토어</b></span></span><span class="xk-tag xk-m-no">✕ 색 바꾸기</span></div><span class="xk-sm">배지는 안내 버튼 · 주변 여백도 규칙의 일부예요</span></div>` },

  { key: '로고 Logo', name: '로고', en: 'Logo', frame: 'br',
    desc: '브랜드 표식을 정해진 크기·색·여백 규칙대로 쓰는 것이다. 기호와 글자를 합친 조합형, 검정·흰색 판을 배경에 맞춰 고른다.',
    prompt: '헤더에 로고(기호+글자 조합)를 높이 24px 로 넣어 줘: 밝은 배경엔 검정 판, 어두운 배경엔 흰색 판, 주변에 기호 지름만큼 여백, 비율을 늘리거나 색을 바꾸지 마. 링크는 홈으로, alt 는 서비스 이름.',
    html: `<div class="xk-p" style="gap:8px"><div class="xk-clr"><span class="xk-lgl" style="font-size:17px"><i class="xk-lgs"></i>모아</span></div><div class="xk-row"><div class="xk-chipbox"><span class="xk-lgl xk-m-bk"><i class="xk-lgs"></i>모아</span></div><div class="xk-chipbox xk-m-dk"><span class="xk-lgl xk-m-wh"><i class="xk-lgs"></i>모아</span></div><div class="xk-chipbox" style="flex:none;width:44px"><i class="xk-lgs"></i></div></div><div class="xk-row xk-bt"><span class="xk-tag">조합 · 검정 · 흰색 · 기호만</span><span class="xk-tag xk-m-no">✕ 늘리기·색 바꾸기</span></div><span class="xk-sm">점선 = 지켜야 할 여백(x)</span></div>` },

  { key: '아이콘 Icon', name: '아이콘', en: 'Icon', frame: 'br',
    desc: '정해진 아이콘 세트를 크기 단계와 색으로 쓰는 부품이다. 장식이면 읽지 않게 숨기고, 뜻을 담으면 대체 글을 붙인다.',
    prompt: '아이콘을 부품으로 만들어 줘: 크기는 16·20·24·32 네 단계만, 색은 글자색을 따라가게(currentColor). 글자 옆 아이콘은 글자 크기에 맞추고, 글자가 같이 있으면 aria-hidden, 아이콘만 있는 버튼은 aria-label 로 「삭제」.',
    html: `<div class="xk-p"><div class="xk-szs"><div><span class="xk-gl" style="font-size:16px">⚙</span>16</div><div><span class="xk-gl" style="font-size:20px">⚙</span>20</div><div><span class="xk-gl" style="font-size:24px">⚙</span>24</div><div><span class="xk-gl" style="font-size:32px">⚙</span>32</div><span class="xk-sm" style="padding-bottom:12px">크기 단계</span></div><div class="xk-row"><span style="font-size:14px">⚙ 설정으로 이동</span><span class="xk-sm">← 글자 크기에 맞춤</span></div><div class="xk-row"><span class="xk-btn">✓ 저장</span><span class="xk-tag">장식 → 숨김</span></div><div class="xk-row"><span class="xk-ib">⌫</span><span class="xk-tag xk-m-a">뜻 있음 → 대체 글 「삭제」</span></div><div class="xk-row"><span class="xk-ib" style="background:var(--a);border-color:var(--a);color:#fff">★</span><span class="xk-sm">반전: 배경색 위에서 흰색으로</span></div></div>` },

  { key: '글자 스타일 Text (Prose)', name: '글자 스타일', en: 'Text (Prose)', frame: 'br',
    desc: '본문·캡션·강조 글을 정해진 몇 단계로만 쓰고, 긴 글에는 줄 길이와 줄 간격을 한꺼번에 맞춘다. 읽기 편한 줄 길이는 한 줄 40자 안팎이다.',
    prompt: '글 스타일 단계를 정해 줘: 제목 20/굵게, 소제목 15, 본문 13(줄 간격 1.7), 캡션 11(옅은 색), 강조는 굵기만. 긴 글 블록은 최대 폭을 한 줄 40자 정도(약 34em)로 제한하고 문단 간격 12px.',
    html: `<div class="xk-p" style="gap:7px"><div class="xk-ts"><div><small>제목</small><b style="font-size:20px">가을 소식</b></div><div><small>소제목</small><span style="font-size:15px;font-weight:700">새로 달라진 점</span></div><div><small>본문</small><span style="font-size:13px">오늘부터 신청 방법이 쉬워졌어요.</span></div><div><small>캡션</small><span style="font-size:11px;color:var(--t2)">2026.12.03 · 3분 읽기</span></div><div><small>강조</small><span style="font-size:13px">마감은 <b>12월 20일</b>이에요.</span></div></div><div class="xk-meas">한 줄 약 40자</div><div class="xk-prose">신청서는 한 번만 쓰면 돼요. 이전에 낸 정보는 자동으로 채워지고, 바뀐 곳만 고치면 됩니다.</div></div>` },

  { key: '워터마크 Watermark', name: '워터마크', en: 'Watermark', frame: 'br',
    desc: '화면 위에 사용자 이름이나 로고를 흐리게 여러 번 반복해 깐다. 캡처해서 퍼뜨릴 때 누가 유출했는지 알 수 있어 유출을 억제한다.',
    prompt: '내부 문서 화면 전체에 워터마크를 깔아 줘: 「김하늘 · 내부용」 글자를 -24도로 기울여 일정 간격으로 반복, 불투명도 13%. 클릭·선택은 통과시키고(pointer-events: none), 글자 읽는 데 방해되지 않게. 개발자도구로 지워도 다시 생기게.',
    html: `<div class="xk-doc"><b>2026년 4분기 계획 (내부)</b><div class="xk-ln" style="width:80%"></div><div class="xk-ln" style="width:92%"></div><div class="xk-ln" style="width:60%"></div><div class="xk-ln" style="width:85%"></div><div class="xk-ln" style="width:70%"></div><div class="xk-ln" style="width:88%"></div><div class="xk-wm"><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i><i>김하늘 · 내부용</i></div></div>` },

  { key: '장식 그래픽 Decorative graphics', name: '장식 그래픽', en: 'Decorative graphics', frame: 'br',
    desc: '손으로 그린 듯한 선·점·잎 같은 장식으로 브랜드 느낌을 낸다. 내용을 전달하는 그림이 아니라서 스크린리더는 건너뛴다.',
    prompt: '소개 영역에 장식 그래픽을 곁들여 줘: 제목 아래 물결 밑줄, 모서리에 잎 모양·점 무늬·곡선 몇 개. 모두 aria-hidden 에 pointer-events: none, 글자와 겹치지 않게 가장자리에만 두고, 지워도 내용이 그대로 읽히게.',
    html: `<div class="xk-dec"><i class="sq"></i><i class="xk-m-lf"></i><i class="xk-m-dt"></i><i class="xk-m-sw"></i><h4>함께 만드는 동네</h4><span class="xk-sm">이웃과 나누고 배우는 공간</span><span class="xk-btn p">참여하기</span><span class="xk-tag">장식 · 읽지 않음 (일러스트는 내용 전달)</span></div>` },

  { key: '기기 틀 Device frame', name: '기기 틀', en: 'Device frame', frame: 'br',
    desc: '스크린샷을 브라우저나 휴대폰 모양 틀에 넣어 실제 화면처럼 보여 주는 장식이다. 틀은 꾸밈일 뿐이고 이미지의 설명은 따로 둔다.',
    prompt: '기능 소개 섹션에 스크린샷을 기기 틀에 넣어 보여 줘: 데스크톱 화면은 브라우저 틀(상단 점 3개·주소줄), 모바일 화면은 폰 틀(둥근 모서리·검은 테두리)로 겹쳐 놓고, 틀은 CSS 로 그리고 스크린샷에는 alt 로 어떤 화면인지 설명을 넣어 줘.',
    html: `<div class="xk-frames"><div class="xk-bw"><u>●  ●  ●   주소줄</u><div><div class="xk-ln" style="width:50%;background:#cfd8ee"></div><div class="xk-img" style="height:26px"></div><div class="xk-ln" style="width:80%"></div><div class="xk-ln" style="width:60%"></div></div></div><div class="xk-pf"><div class="xk-img" style="height:34px"></div><div class="xk-ln" style="width:80%"></div><div class="xk-ln" style="width:60%"></div><div class="xk-ln" style="width:70%"></div></div></div><div class="xk-p" style="flex:none;padding:2px 14px 8px"><span class="xk-sm">틀 = 장식 · 이미지는 alt 로 설명 (이미지·캡션과 다름)</span></div>` },

  { key: '화면낭독 전용 글 Visually hidden', name: '화면낭독 전용 글', en: 'Visually hidden', frame: 'br',
    desc: '눈에는 안 보이고 화면낭독기만 읽어 주는 글이다. 아이콘만 있는 버튼 같은 곳에 뜻을 알려 줄 때 쓴다. display:none 은 낭독도 안 된다.',
    prompt: '아이콘만 있는 삭제 버튼 안에 「게시글 삭제」 글을 visually-hidden 으로 넣어 줘(position: absolute; 1px 크기, clip, overflow: hidden). display:none·visibility:hidden·hidden 속성은 쓰지 마. 눈으로는 아이콘만 보여야 해.',
    html: `<div class="xk-p"><div class="xk-vh"><div class="xk-vhb"><span class="xk-ib">⌫</span><span class="xk-vhg">숨은 글: 게시글 삭제</span></div></div><div class="xk-b" style="margin-top:14px;font-size:11px">🔊 화면낭독기: “게시글 삭제, 버튼”</div><table class="xk-tb"><tr><th>숨기는 방법</th><th>눈</th><th>낭독</th></tr><tr><td>화면낭독 전용 글</td><td>✕</td><td>○</td></tr><tr><td>display: none</td><td>✕</td><td>✕</td></tr><tr><td>일반 글</td><td>○</td><td>○</td></tr></table></div>` },

  { key: '전역 설정 Config provider', name: '전역 설정', en: 'Config provider', frame: 'br',
    desc: '언어·날짜 형식·기본 크기 같은 기본값을 가장 바깥에서 한 번 정하면 그 안의 모든 부품이 따라간다. 화면에 보이는 요소는 아니다.',
    prompt: '앱 맨 바깥을 전역 설정 컴포넌트로 감싸 줘: 언어 ko, 날짜 형식 YYYY.MM.DD, 부품 기본 크기 「중간」을 한 번만 지정하고, 안쪽 달력·버튼·표는 따로 설정하지 않아도 같은 값을 쓰게. 특정 부품에서만 필요하면 그 부품에서 덮어쓰기.',
    html: `<div class="xk-p" style="padding-top:16px"><div class="xk-cp"><em>전역 설정</em><span style="font-size:11px">언어 <b>ko</b> · 날짜 <b>YYYY.MM.DD</b> · 크기 <b>중간</b></span><div class="xk-arrow" style="text-align:center">▼ 안쪽 전부에 적용 ▼</div><div class="xk-cpk"><div><b>달력</b><span>2026.12.03</span></div><div><b>버튼</b><span class="xk-btn p" style="height:22px">확인</span></div><div><b>표</b><span>데이터 없음</span></div></div></div><span class="xk-tag xk-m-no">✕ 부품마다 따로 설정하지 않아요</span></div>` },
  { key: '코드 편집기 Code editor', name: '코드 편집기', en: 'Code editor', frame: 'br',
    desc: '화면 안에서 코드를 직접 고치는 입력 칸이다. 줄 번호와 색 강조가 있고 오류가 있는 줄을 표시한다. 읽기만 하는 코드 블록과 달리 편집된다.',
    prompt: '설정 화면에 코드 편집기를 넣어 줘: 위에 언어 선택(JavaScript ▾)과 오류 개수, 왼쪽 줄 번호, 키워드·문자열·숫자 색 강조, 문법 오류가 있는 줄은 빨간 물결 밑줄과 줄 번호 강조, 아래에 오류 설명 한 줄. 읽기 전용 모드도 지원.',
    html: `<div class="xk-tool"><span class="xk-sel">JavaScript ▾</span><span class="xk-sm">오류 1</span><span class="xk-tgl xk-sm">읽기 전용 ☐</span></div><div class="xk-code"><div class="xk-cl"><b>1</b><span><span class="xk-k">function</span> total(items) {</span></div><div class="xk-cl"><b>2</b><span>  <span class="xk-k">let</span> sum = <span class="xk-n">0</span></span></div><div class="xk-cl"><b>3</b><span>  <span class="xk-k">for</span> (<span class="xk-k">const</span> i <span class="xk-k">of</span> items) sum += i.price</span></div><div class="xk-cl xk-m-er"><b>4</b><span>  <span class="xk-k">return</span> <span class="xk-ew2">sum +</span></span></div><div class="xk-cl"><b>5</b><span>}</span></div><div class="xk-cl"><b>6</b><span><span class="xk-c">// 합계를 돌려줘요</span></span></div></div><div class="xk-prob">⚠ 4행: 식이 끝나지 않았어요</div>` },

  { key: '로그 보기 Log viewer', name: '로그 보기', en: 'Log viewer', frame: 'br',
    desc: '길게 쌓이는 로그를 줄 번호와 검색으로 읽는 화면이다. 일치하는 줄을 표시하고 켜 두면 새 줄을 실시간으로 따라간다.',
    prompt: '서버 로그 화면을 만들어 줘: 한 줄에 줄 번호·시각·수준(INFO 파랑/WARN 주황/ERROR 빨강)·메시지, 위에 검색칸(일치 개수·이전/다음)과 「실시간 따라가기」 토글. 일치하는 글자는 노란 강조, 긴 줄은 줄바꿈 없이 가로 스크롤.',
    html: `<div class="xk-tool"><span class="xk-in" style="height:22px;width:92px;color:var(--t)">⌕ 결제</span><span class="xk-sm">2 / 3 ↑ ↓</span><span class="xk-tgl">실시간 따라가기 <span class="xk-sw on"></span></span></div><div class="xk-log"><div class="xk-ll"><b>41</b><span class="xk-m-tm">10:02:11</span><span class="xk-m-lv xk-m-i">INFO</span><span>서버 시작 완료</span></div><div class="xk-ll"><b>42</b><span class="xk-m-tm">10:02:15</span><span class="xk-m-lv xk-m-i">INFO</span><span>로그인 성공 user=a12</span></div><div class="xk-ll xk-m-m"><b>43</b><span class="xk-m-tm">10:02:19</span><span class="xk-m-lv xk-m-w">WARN</span><span><mark>결제</mark> 응답 지연 2.4초</span></div><div class="xk-ll"><b>44</b><span class="xk-m-tm">10:02:23</span><span class="xk-m-lv xk-m-i">INFO</span><span>상품 목록 조회</span></div><div class="xk-ll xk-m-m"><b>45</b><span class="xk-m-tm">10:02:27</span><span class="xk-m-lv xk-m-e">ERROR</span><span><mark>결제</mark> 승인 실패 code=E402</span></div><div class="xk-ll"><b>46</b><span class="xk-m-tm">10:02:31</span><span class="xk-m-lv xk-m-i">INFO</span><span>재시도 1/3</span></div><div class="xk-ll xk-m-m"><b>47</b><span class="xk-m-tm">10:02:35</span><span class="xk-m-lv xk-m-i">INFO</span><span><mark>결제</mark> 승인 완료</span></div><div class="xk-ll"><b>48</b><span class="xk-m-tm">10:02:36</span><span class="xk-m-lv xk-m-i">INFO</span><span>↓ 새 줄을 따라가는 중</span></div></div>` },

  { key: 'JSON 보기 JSON viewer', name: 'JSON 보기', en: 'JSON viewer', frame: 'br',
    desc: 'JSON 데이터를 들여쓰기와 접기·펼치기로 읽기 쉽게 보여 준다. 코드 블록과 달리 가지(노드)를 눌러 접을 수 있다.',
    prompt: 'API 응답을 JSON 보기로 보여 줘: 키는 보라, 문자열은 초록, 숫자는 주황, 불리언은 파랑, 가지 앞 ▾/▸ 로 접고 펴기(접으면 「{…} 3개」), 깊이를 알 수 있는 세로 점선, 위에 검색칸과 「모두 접기」 버튼.',
    html: `<div class="xk-tool"><span class="xk-in" style="height:22px;width:100px">⌕ 키·값 검색</span><span class="xk-btn" style="height:22px;margin-left:auto">모두 접기</span></div><div class="xk-js"><span class="xk-jl">{</span><div class="xk-jd"><span class="xk-jl"><span class="xk-m-t">▾</span><span class="xk-jk">"user"</span>: {</span><div class="xk-jd"><span class="xk-jl"><span class="xk-jk">"name"</span>: <span class="xk-s">"김하늘"</span>,</span><span class="xk-jl"><span class="xk-jk">"age"</span>: <span class="xk-n">29</span>,</span><span class="xk-jl"><span class="xk-jk">"admin"</span>: <span class="xk-jb">false</span>,</span><span class="xk-jl"><span class="xk-m-t">▸</span><span class="xk-jk">"tags"</span>: [ <span class="xk-jc">… 3개</span> ]</span></div><span class="xk-jl">},</span><span class="xk-jl"><span class="xk-m-t">▸</span><span class="xk-jk">"orders"</span>: [ <span class="xk-jc">… 12개</span> ]</span></div><span class="xk-jl">}</span></div>` },

  { key: '글 차이 비교 Text diff', name: '글 차이 비교', en: 'Text diff', frame: 'br',
    desc: '두 글의 달라진 부분을 색으로 비교한다. 지워진 줄은 빨강, 새로 생긴 줄은 초록, 줄 안에서 바뀐 낱말은 더 진하게 표시한다.',
    prompt: '문서 수정 전·후를 글 차이 비교로 보여 줘: 위에 「+2 −1」 요약, 줄마다 앞에 +/− 표시, 추가는 초록 배경·삭제는 빨강 배경, 줄 안에서 바뀐 낱말은 진한 색. 색만으로 구분하지 않게 +/− 기호를 꼭 같이.',
    html: `<div class="xk-tool"><b>이용약관 v2 ↔ v3</b><span class="xk-tag ok">+2</span><span class="xk-tag xk-m-no">−1</span><span class="xk-sm" style="margin-left:auto">한 줄씩 ▾</span></div><div class="xk-df"><div class="xk-dl"><i> </i><span>제5조 (환불)</span></div><div class="xk-dl xk-m-rm"><i>−</i><span>환불은 구매 후 <del>7일</del> 이내에 <del>전화로</del> 신청할 수 있습니다.</span></div><div class="xk-dl ad"><i>+</i><span>환불은 구매 후 <ins>14일</ins> 이내에 <ins>앱에서</ins> 신청할 수 있습니다.</span></div><div class="xk-dl ad"><i>+</i><span><ins>사용한 상품은 환불되지 않습니다.</ins></span></div><div class="xk-dl"><i> </i><span>제6조 (회원 탈퇴)</span></div><div class="xk-dl"><i> </i><span>탈퇴는 언제든 설정에서 할 수 있습니다.</span></div></div>` },

  { key: '마크다운 표시 Markdown render', name: '마크다운 표시', en: 'Markdown render', frame: 'br',
    desc: '마크다운으로 쓴 글을 제목·굵은 글씨·목록·코드 같은 화면 요소로 바꿔 보여 준다. 글을 쓰는 입력 칸이 아니라 결과를 보여 주는 쪽이다.',
    prompt: '챗봇 답변처럼 마크다운 글을 표시 전용으로 렌더링해 줘: # 제목, **굵게**, - 목록, `코드`, > 인용을 각각 제목·굵은 글씨·점 목록·회색 코드 칩·왼쪽 선 인용으로. 링크는 새 창, 스크립트·원시 HTML 은 걸러서 안전하게.',
    html: `<div class="xk-md"><div class="xk-mdraw"># 안내
**마감**은 12/20
- 신청서
- 증빙 서류
&gt; 늦으면 못 받아요
'run' 으로 확인</div><div class="xk-mdout"><h4>안내</h4><span><b>마감</b>은 12/20</span><ul><li>신청서</li><li>증빙 서류</li></ul><blockquote>늦으면 못 받아요</blockquote><span><code>run</code> 으로 확인</span></div></div>` },

  { key: '첨부 파일 카드 Attachment card', name: '첨부 파일 카드', en: 'Attachment card', frame: 'br',
    desc: '채팅이나 입력창에 올린 파일을 작은 카드로 보여 준다. 올리는 중에는 진행 막대, 실패하면 빨간 테두리와 다시 시도를 보여 준다.',
    prompt: '메시지 입력창 위에 첨부 파일 카드를 쌓아 줘: 파일 종류 아이콘 + 이름 + 크기 + ✕ 제거. 올리는 중 카드는 아래에 진행 막대(64%)와 「올리는 중」, 실패 카드는 빨간 테두리·「업로드 실패」 + 「다시 시도」 링크.',
    html: `<div class="xk-p" style="gap:6px;justify-content:flex-end"><div class="xk-att"><span class="xk-m-fi">PDF</span><div class="xk-col" style="gap:0"><b>계획서.pdf</b><small>1.2MB</small></div><span class="x">✕</span></div><div class="xk-att xk-m-up"><span class="xk-m-fi xk-m-im">PNG</span><div class="xk-col" style="gap:0"><b>현장사진.png</b><small>올리는 중 64%</small></div><span class="x">✕</span><i class="bar"></i></div><div class="xk-att xk-m-fail"><span class="xk-m-fi xk-m-xl">XLS</span><div class="xk-col" style="gap:0"><b>매출표.xlsx</b><small>업로드 실패</small></div><span class="re">다시 시도</span></div><div class="xk-comp"><span class="xk-g">메시지를 입력하세요</span><span class="xk-arrow">보내기 ▸</span></div></div>` },

  { key: 'AI 스타일 변형 AI presence style', name: 'AI 스타일 변형', en: 'AI presence style', frame: 'br',
    desc: '새 부품을 만드는 게 아니라 기존 입력칸·버튼·카드에 AI 전용 테두리와 배경을 입히는 공통 변형이다. 켜면 AI가 만든 것임을 알아볼 수 있다.',
    prompt: '입력칸·버튼·카드에 「AI 스타일」 변형 옵션을 추가해 줘: 켜면 보라→분홍 그라데이션 1px 테두리 + 아주 옅은 보라 배경, 버튼은 그라데이션 채움, 앞에 ✦ 표시. 끄면 원래 모양 그대로. 색 말고도 ✦ 아이콘으로 AI 임을 알려 줘.',
    html: `<div class="xk-p"><div class="xk-row xk-bt"><b>AI 스타일</b><span class="xk-sm">같은 부품, 옷만 다름</span></div><div class="xk-avg"><h5>꺼짐</h5><h5><span class="xk-spk">✦</span> 켜짐</h5><div class="xk-av n">질문 입력</div><div class="xk-av xk-m-y"><span class="xk-spk">✦</span>질문 입력</div><div class="xk-av n bt">보내기</div><div class="xk-av xk-m-y bt">✦ 보내기</div><div class="xk-av n xk-m-cd"><b>요약</b><span class="xk-sm">회의 내용을 정리해요</span></div><div class="xk-av xk-m-y xk-m-cd"><b><span class="xk-spk">✦</span> AI 요약</b><span class="xk-sm">회의 내용을 정리해요</span></div></div></div>` },

  { key: '생성 테두리 Generative border', name: '생성 테두리', en: 'Generative border', frame: 'br',
    desc: 'AI가 일하는 영역의 테두리를 따라 빛줄기가 빙글 도는 강조다. 일하는 동안이나 올렸을 때만 쓰고, 포커스 링이나 오류 테두리를 대신하면 안 된다.',
    prompt: '답변을 만드는 동안 입력 영역 테두리에 생성 테두리를 돌려 줘: 보라→분홍 빛줄기가 3초에 한 바퀴, 두께 2px. 끝나면 사라지게. 「움직임 줄이기」 설정이면 회전 없이 고정, 키보드 포커스 링과 오류 빨간 테두리는 그대로 따로 보여 줘.',
    html: `<div class="xk-p" style="gap:9px"><div class="xk-gw"><div class="xk-gi"><b><span class="xk-spk">✦</span> 답변을 만드는 중…</b><span class="xk-sm">빛줄기가 테두리를 따라 돌아요</span></div></div><div class="xk-gw xk-m-st"><div class="xk-gi"><b>올렸을 때만</b><span class="xk-sm">마우스·포커스가 올라오면 켜지는 형태</span></div></div><div class="xk-er-in"><span>이메일 형식이 아니에요</span><span class="xk-tag xk-m-no">오류는 빨강 · 대신 쓰지 않기</span></div></div>` },

  { key: 'AI 작성 도우미 AI writing assistant', name: 'AI 작성 도우미', en: 'AI writing assistant', frame: 'br',
    desc: '입력칸 안에서 다듬기·요약 같은 작업을 고르고, 제안된 여러 버전을 넘겨 보며 적용한다. 대화로 묻는 것이 아니라 칸의 글을 고치는 도구다.',
    prompt: '문의 내용 입력칸 오른쪽 아래에 ✦ 버튼을 달아 줘: 누르면 「다듬기·요약·더 짧게·더 정중하게」 칩이 뜨고, 고르면 아래에 제안 상자(버전 1/3 ‹ ›, 「적용」·「버리기」)를 보여 줘. 적용 전에는 원문을 건드리지 말고 되돌리기 가능.',
    html: `<div class="xk-p" style="gap:7px"><b>문의 내용</b><div class="xk-ta">배송이 너무 늦어서 연락드립니다 언제쯤 받을수 있는지 알려주세요<span class="xk-m-sp">✦</span></div><div class="xk-opts"><i class="on">다듬기</i><i>요약</i><i>더 짧게</i><i>더 정중하게</i></div><div class="xk-sug"><div class="xk-m-vr"><span>✦ 제안</span><span>‹ 2 / 3 ›</span></div><span>배송이 지연되고 있어 문의드립니다. 수령 예정일을 알려 주시면 감사하겠습니다.</span><div class="xk-row"><span class="xk-btn p" style="height:24px">적용</span><span class="xk-btn" style="height:24px">버리기</span></div></div></div>` },

  { key: 'AI 작업 사이드바 AI sidebar', name: 'AI 작업 사이드바', en: 'AI sidebar', frame: 'br',
    desc: 'AI와 대화하는 옆에 참조 자료·코드·파일을 여는 전용 패널이다. 답변에 달린 출처 번호를 누르면 오른쪽에 근거가 열린다.',
    prompt: '화면 오른쪽에 AI 작업 사이드바를 열어 줘: 왼쪽은 대화(내 질문·AI 답변, 답변 끝에 출처 [1][2]), 오른쪽 패널은 「참조·코드·파일」 탭으로, 출처를 누르면 참조 탭에 해당 문서 카드가 열려. 패널 폭은 끌어서 조절, 닫으면 대화만 남게.',
    html: `<div class="xk-md"><div class="xk-chat"><div class="xk-bub xk-m-u">환불 기한이 어떻게 돼요?</div><div class="xk-bub xk-m-a">구매 후 14일 이내에 앱에서 신청할 수 있어요 <span class="xk-cite">1</span> 사용한 상품은 제외예요 <span class="xk-cite">2</span></div><div class="xk-comp" style="margin-top:auto;font-size:10.5px">질문하기…</div></div><div class="xk-side"><div class="xk-m-tabs"><span class="on">참조 2</span><span>코드</span><span>파일</span></div><div class="xk-m-sbd"><div class="xk-refc" style="border-width:2px"><b><span class="xk-cite">1</span> 환불 규정</b><span class="xk-sm">구매 후 14일 이내 신청…</span></div><div class="xk-refc"><b><span class="xk-cite">2</span> 이용약관 5조</b><span class="xk-sm">사용한 상품은 환불 불가…</span></div></div></div></div>` }
);
