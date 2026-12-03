/* 사전 예시 카드 — 18-3 목록·표·일괄 동작, 18-4 검색·필터, 18-5 알림·오류·메시지, 18-6 페이지 유형, 18-7 탐색 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '쪽 나누기·더 표시 Pagination and load more', name: '쪽 나누기·더 표시', en: 'Pagination and load more', frame: 'br',
    desc: '데이터 표는 쪽 번호와 쪽당 개수로 나누고, 좁은 모바일 목록은 아래 「더 표시」 버튼으로 이어 붙인다. 고른 쪽당 개수는 다음에도 남는다.',
    prompt: '주문 표 아래 오른쪽에 「쪽당 25개 ▾ · 1 2 3 … 12」 쪽 나누기를 두고, 쪽당 개수(10·25·50·100)는 고르면 저장해 다음 방문에도 유지. 모바일 폭 목록은 쪽 번호 대신 하단 「더 표시(20개 더)」 버튼으로 이어 붙이고 무한 스크롤은 쓰지 않음.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h2">데스크톱 표</span><span class="xg-n">쪽당 개수 선택 유지</span></div>
<div><div class="xg-t xg-hd" style="--c:1.2fr 1fr .8fr"><span>주문번호</span><span>고객</span><span>금액</span></div><div class="xg-t" style="--c:1.2fr 1fr .8fr"><span>A-1041</span><span>한서아</span><span>32,000</span></div><div class="xg-t" style="--c:1.2fr 1fr .8fr"><span>A-1042</span><span>오민재</span><span>18,500</span></div></div>
<div class="xg-r"><span class="xg-b">쪽당 25개 ▾</span><span class="xg-sp xg-pg"><i>‹</i><i class="xg-on">1</i><i>2</i><i>3</i><i>…</i><i>12</i><i>›</i></span></div>
<div class="xg-2" style="margin-top:2px"><div class="xg-box xg-col"><span class="xg-h2">모바일 목록</span><div class="xg-t" style="--c:1fr auto"><span>A-1043 · 오서윤</span><span>9,900</span></div><div class="xg-t" style="--c:1fr auto"><span>A-1044 · 정하준</span><span>41,000</span></div><span class="xg-b xg-pri" style="text-align:center">더 표시 (20개 더)</span></div>
<div class="xg-col xg-m xg-sm" style="justify-content:center"><span>표 : 번호로 이동, 전체 쪽 수 보임</span><span>목록 : 이어 붙이고 현재 개수 표시</span><span class="xg-n xg-o">20개 중 40개 표시 중</span></div></div></div>` },

  { key: '표 개인화 Table personalization', name: '표 개인화', en: 'Table personalization', frame: 'br',
    desc: '열이 많은 업무 표에서 사용자가 보일 열, 순서, 정렬, 쪽당 개수를 직접 고르고 저장한다. 다음에 열어도 내 설정 그대로다.',
    prompt: '표 오른쪽 위 톱니 버튼을 누르면 「표 설정」 패널이 열리고 열별 체크박스(보이기/숨기기)와 ⠿ 손잡이(순서), 정렬 기준, 쪽당 개수를 고르게 해 줘. 하단 「적용」 「기본값으로」 버튼, 적용하면 저장되어 다음 접속에도 유지.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h">거래처 목록</span><span class="xg-b xg-sp xg-hl">⚙ 표 설정</span></div>
<div class="xg-r" style="align-items:flex-start;gap:8px"><div class="xg-fl"><div class="xg-t xg-hd" style="--c:1fr 1fr 1fr"><span>거래처</span><span>담당자</span><span>잔액</span></div><div class="xg-t"><span>한빛상사</span><span>이도윤</span><span>1,200,000</span></div><div class="xg-t"><span>가온물산</span><span>박지우</span><span>340,000</span></div><div class="xg-t"><span>누리유통</span><span>최서현</span><span>0</span></div></div>
<div class="xg-box xg-col" style="width:128px;flex:none;box-shadow:0 3px 10px rgba(0,0,0,.14)"><span class="xg-h2">표 설정</span><span><span class="xg-grip">⠿</span> <span class="xg-ck xg-on"></span> 거래처</span><span><span class="xg-grip">⠿</span> <span class="xg-ck xg-on"></span> 담당자</span><span><span class="xg-grip">⠿</span> <span class="xg-ck xg-on"></span> 잔액</span><span><span class="xg-grip">⠿</span> <span class="xg-ck"></span> <span class="xg-m">등록일</span></span><span class="xg-m xg-sm">정렬 : 잔액 ↓ · 쪽당 25개</span><div class="xg-r"><span class="xg-b xg-pri">적용</span><span class="xg-ln xg-sm">기본값</span></div></div></div></div>` },

  { key: '표 안 편집 Inline edit', name: '표 안 편집', en: 'Inline edit', frame: 'br',
    desc: '표의 칸을 더블클릭하면 그 자리에서 입력칸으로 바뀌어 바로 고친다. 화면을 옮기지 않고 한두 칸만 빠르게 고칠 때 쓴다.',
    prompt: '품목 표의 「수량」 칸을 더블클릭하면 그 칸만 입력칸으로 바뀌고 Enter 로 저장, Esc 로 취소. 편집 중 칸은 파란 테두리, 저장하면 칸에 짧게 ✓ 표시. 편집 가능한 칸은 마우스를 올리면 연필 아이콘으로 알려 줘.',
    html: `<div class="xg-p"><div class="xg-h">품목 목록</div>
<div><div class="xg-t xg-hd" style="--c:1.4fr .9fr 1fr"><span>품목</span><span>수량</span><span>단가</span></div>
<div class="xg-t" style="--c:1.4fr .9fr 1fr"><span>A4 복사용지</span><span>10 <span class="xg-m xg-sm">✎</span></span><span>4,500</span></div>
<div class="xg-t xg-sel" style="--c:1.4fr .9fr 1fr"><span>사무용 펜</span><span><span class="xg-in xg-fc" style="min-width:44px;padding:1px 6px">24|</span></span><span>800</span></div>
<div class="xg-t" style="--c:1.4fr .9fr 1fr"><span>스테이플러</span><span>3 <span class="xg-m xg-sm">✎</span></span><span>6,200</span></div></div>
<div class="xg-r"><span class="xg-n">더블클릭 → 그 칸만 입력칸</span><span class="xg-n xg-o">Enter 저장</span><span class="xg-n xg-x">Esc 취소</span></div>
<div class="xg-box xg-s xg-m xg-sm">고칠 칸이 많거나 여러 값이 서로 얽히면 표 안 편집 대신 상세 화면에서 고친다.</div></div>` },

  { key: '동작 자리·이름 Action placement', name: '동작 자리·이름', en: 'Action placement', frame: 'br',
    desc: '버튼이 어디 있는지만 봐도 무엇에 작용하는지 알게 한다. 쪽 전체 동작은 머리, 선택한 항목 동작은 표 위, 마무리는 바닥 오른쪽에 둔다.',
    prompt: '목록 화면에서 「새로 만들기」는 쪽 머리 오른쪽, 「삭제·내려받기」는 표 툴바(항목을 고르면 나타남), 폼 화면의 「취소 / 저장」은 바닥 오른쪽에 둬. 같은 동작은 어느 화면에서나 같은 이름·같은 자리로 하고 「저장/확인/등록」을 섞어 쓰지 않음.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h">청구서</span><span class="xg-b xg-pri xg-sp">+ 새로 만들기</span></div><span class="xg-n" style="align-self:flex-end">① 쪽 전체 동작 : 머리 오른쪽</span>
<div class="xg-r xg-s" style="padding:4px 8px;border-radius:6px"><span class="xg-ck xg-on"></span><span class="xg-sm">2건 선택</span><span class="xg-b xg-sp">내려받기</span><span class="xg-b">삭제</span></div><span class="xg-n" style="align-self:flex-start">② 선택 항목 동작 : 표 툴바</span>
<div><div class="xg-t"><span class="xg-ck xg-on"></span><span>청구서 0312</span><span>220,000</span></div><div class="xg-t"><span class="xg-ck xg-on"></span><span>청구서 0313</span><span>86,000</span></div></div>
<div class="xg-r" style="margin-top:auto;border-top:1px solid var(--l);padding-top:6px"><span class="xg-n">③ 마무리 : 바닥 오른쪽</span><span class="xg-b xg-sp">취소</span><span class="xg-b xg-pri">저장</span></div></div>` },

  { key: '행 동작 드러내기 Reveal on hover', name: '행 동작 드러내기', en: 'Reveal on hover', frame: 'br',
    desc: '행마다 버튼이 많으면 평소엔 감추고 마우스를 올린 행에만 보여 준다. 마우스가 없는 터치 기기에서는 늘 보이게 한다.',
    prompt: '목록 각 행의 「수정·복사·삭제」 아이콘 버튼은 평소 숨기고 그 행에 마우스를 올리거나 키보드 포커스가 갈 때만 오른쪽에 나타나게 해 줘. 터치 기기(hover 없음)에서는 항상 표시, 숨긴 동안에도 Tab 으로 닿아야 함.',
    html: `<div class="xg-p"><div class="xg-h">공지 목록</div>
<div><div class="xg-t xg-hd" style="--c:1fr auto"><span>제목</span><span style="width:84px">&nbsp;</span></div>
<div class="xg-t" style="--c:1fr auto"><span>연말 휴무 안내</span><span style="width:84px"></span></div>
<div class="xg-t xg-hv" style="--c:1fr auto"><span>시스템 점검 일정</span><span class="xg-r xg-gap4" style="width:84px;justify-content:flex-end"><span class="xg-b">✎</span><span class="xg-b">⧉</span><span class="xg-b">🗑</span></span></div>
<div class="xg-t" style="--c:1fr auto"><span>신규 요금제 공지</span><span style="width:84px"></span></div></div>
<div class="xg-r"><span class="xg-n">↑ 마우스를 올린 행에만 버튼이 나타남</span></div>
<div class="xg-2"><div class="xg-box xg-m xg-sm">마우스 기기<br>평소 숨김 → hover·포커스 때 표시</div><div class="xg-box xg-m xg-sm">터치 기기<br>hover 가 없으니 늘 표시 <span class="xg-b" style="padding:0 5px">⋯</span></div></div></div>` },

  { key: '상세 안 목록 Embedded list', name: '상세 안 목록', en: 'Embedded list', frame: 'br',
    desc: '상세 화면 속의 하위 목록은 처음 몇 개만 보여 주고 「모두 보기」로 전체 목록 화면에 연결한다. 상세 화면이 끝없이 길어지지 않는다.',
    prompt: '프로젝트 상세 화면의 「작업」 섹션에는 최근 5개만 미리 보여 주고 제목 옆에 전체 개수 「(23)」, 아래에 「모두 보기 →」 링크를 둬. 목록이 비면 「아직 작업이 없습니다」와 「작업 추가」 버튼.',
    html: `<div class="xg-p"><div class="xg-h">신규 홈페이지 구축</div><div class="xg-tabs"><span class="xg-on">개요</span><span>작업</span><span>파일</span></div>
<div class="xg-box xg-col"><div class="xg-r"><span class="xg-h2">작업 (23)</span><span class="xg-b xg-sp">+ 추가</span></div>
<div class="xg-t" style="--c:auto 1fr auto"><span class="xg-dot xg-dgn"></span><span>와이어프레임 검토</span><span class="xg-m">12/01</span></div>
<div class="xg-t" style="--c:auto 1fr auto"><span class="xg-dot xg-dbl"></span><span>디자인 시안 전달</span><span class="xg-m">12/03</span></div>
<div class="xg-t" style="--c:auto 1fr auto"><span class="xg-dot xg-dor"></span><span>문구 최종 확인</span><span class="xg-m">12/05</span></div>
<div class="xg-r"><span class="xg-m xg-sm">5개 중 3개 표시</span><span class="xg-ln xg-sp xg-hl">모두 보기 →</span></div></div>
<span class="xg-n">미리 보기는 개수 제한, 전체는 별도 목록 화면에서</span></div>` },

  { key: '상태 전환 Status transition', name: '상태 전환', en: 'Status transition', frame: 'br',
    desc: '승인·마감처럼 상태를 바꾸는 동작은 한 곳에 일관되게 둔다. 지금 상태를 배지로 보이고, 바꿀 수 있는 다음 상태만 버튼으로 준다.',
    prompt: '지출 결의 상세 머리에 현재 상태 배지 「승인 대기」와 오른쪽에 다음에 가능한 동작 「승인」「반려」만 버튼으로 둬. 목록 행에서도 같은 동작을 같은 이름으로 제공하되 한 화면에서 두 군데 모두에 두지는 않음. 바꾼 뒤에는 배지가 바뀌고 이력에 한 줄 추가.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h">지출 결의 #2041</span><span class="xg-pill xg-or">승인 대기</span><span class="xg-b xg-pri xg-sp">승인</span><span class="xg-b">반려</span></div>
<div class="xg-steps"><b class="xg-on">1</b>작성 ─ <b class="xg-on">2</b>승인 대기 ─ <b>3</b>승인 ─ <b>4</b>지급</div>
<div class="xg-box xg-col"><div class="xg-r"><span class="xg-m">금액</span><span class="xg-bold">452,000원</span></div><div class="xg-r"><span class="xg-m">요청자</span><span>영업팀 문가은</span></div></div>
<div class="xg-h2">상태 이력</div><div class="xg-col xg-m xg-sm"><span>12/02 14:10 작성 → 승인 대기 (문가은)</span><span>12/01 09:30 작성 (문가은)</span></div>
<div class="xg-n">현재 상태에서 갈 수 있는 동작만 보임 (지급 버튼은 아직 없음)</div></div>` },

  { key: '값 없음 표기 Empty value', name: '값 없음 표기', en: 'Empty value', frame: 'br',
    desc: '표나 설명 목록에서 값이 비어 있을 때 칸을 그냥 비우지 않고 정해진 표시(「-」)를 넣는다. 로딩 중인지 원래 없는 건지 헷갈리지 않게 한다.',
    prompt: '표와 상세 정보의 비어 있는 값은 모두 같은 「-」로 표시(칸을 비우거나 null·undefined 같은 글자를 노출하지 않음). 숫자 0 은 「0」으로 그대로 보이고, 불러오는 중에는 「-」 대신 로딩 표시를 사용.',
    html: `<div class="xg-p"><div class="xg-2"><div class="xg-col"><span class="xg-n xg-x">✕ 이렇게 말고</span><div class="xg-t xg-hd" style="--c:1fr 1fr 1fr"><span>이름</span><span>전화</span><span>메모</span></div><div class="xg-t" style="--c:1fr 1fr 1fr"><span>김하늘</span><span></span><span>VIP</span></div><div class="xg-t" style="--c:1fr 1fr 1fr"><span>윤소라</span><span>null</span><span></span></div><span class="xg-m xg-sm">빈칸·null — 오류인지 모름</span></div>
<div class="xg-col"><span class="xg-n xg-o">○ 이렇게</span><div class="xg-t xg-hd" style="--c:1fr 1fr 1fr"><span>이름</span><span>전화</span><span>메모</span></div><div class="xg-t" style="--c:1fr 1fr 1fr"><span>김하늘</span><span class="xg-m">-</span><span>VIP</span></div><div class="xg-t" style="--c:1fr 1fr 1fr"><span>윤소라</span><span class="xg-m">-</span><span class="xg-m">-</span></div><span class="xg-m xg-sm">값 없음은 늘 「-」</span></div></div>
<div class="xg-box xg-col"><span class="xg-h2">상세 정보</span><div class="xg-r"><span class="xg-m" style="width:56px">직급</span><span>과장</span></div><div class="xg-r"><span class="xg-m" style="width:56px">내선</span><span class="xg-m">-</span></div><div class="xg-r"><span class="xg-m" style="width:56px">잔여 연차</span><span>0일</span><span class="xg-n">0 은 값이므로 「0」</span></div></div></div>` },

  { key: '넘치는 내용 Overflow content', name: '넘치는 내용', en: 'Overflow content', frame: 'br',
    desc: '좁은 칸에서 긴 글은 말줄임(…)으로 줄이고 전체는 마우스를 올리면 보이게, 태그는 「+N」, 툴바 버튼은 「⋯ 더보기」 메뉴로 넘긴다.',
    prompt: '표의 긴 제목은 한 줄에서 「…」로 줄이고 마우스를 올리면 전체를 툴팁으로, 태그 칸은 두 개까지 보이고 나머지는 「+3」(누르면 목록), 툴바는 폭이 모자라면 오른쪽 버튼부터 「⋯」 넘침 메뉴로 접어 줘.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-b">새로 만들기</span><span class="xg-b">내보내기</span><span class="xg-b">인쇄</span><span class="xg-b xg-hl">⋯</span><div class="xg-menu" style="position:static;margin-left:auto;display:flex;flex-direction:column"><span>복사</span><span>보관함 이동</span></div></div>
<span class="xg-n" style="align-self:flex-start">버튼 : 모자라면 「⋯」 넘침 메뉴로</span>
<div><div class="xg-t xg-hd" style="--c:1.6fr 1fr"><span>제목</span><span>태그</span></div>
<div class="xg-t" style="--c:1.6fr 1fr"><span>2026년 4분기 협력사 정산 기준 변경 안내 및 제출 서류 목록</span><span class="xg-r xg-gap4"><span class="xg-pill xg-bl">정산</span><span class="xg-pill">공지</span><span class="xg-pill xg-or">+3</span></span></div>
<div class="xg-t" style="--c:1.6fr 1fr"><span>사무실 이전 안내</span><span class="xg-pill xg-bl">총무</span></div></div>
<div class="xg-r"><span class="xg-n">글 : 말줄임 + 올리면 전체</span><span class="xg-n">태그 : +N</span></div>
<div class="xg-box xg-s xg-sm" style="width:210px;background:#2a2f36;color:#fff;border:0">2026년 4분기 협력사 정산 기준 변경 안내 및 제출 서류 목록</div></div>` },

  { key: '상태·심각도 표시 Status and severity', name: '상태·심각도 표시', en: 'Status and severity', frame: 'br',
    desc: '상태를 색만으로 알리지 않고 색 + 아이콘 모양 + 글자를 함께 쓴다. 성공·진행·주의·오류 같은 단계표 하나를 표·알림·대시보드에 똑같이 쓴다.',
    prompt: '상태 열은 항상 「색 점/아이콘 + 글자」 쌍으로: ✓ 완료(초록), ↻ 진행 중(파랑), ▲ 주의(주황), ✕ 실패(빨강), 그 밖은 회색 ○ 대기. 색만 보면 구분 안 되는 사람도 읽을 수 있어야 하고, 알림·대시보드도 같은 단계표를 사용.',
    html: `<div class="xg-p"><div class="xg-h">배포 현황</div>
<div class="xg-box xg-col"><div class="xg-r"><span class="xg-pill xg-gn">✓ 완료</span><span class="xg-pill xg-bl">↻ 진행 중</span><span class="xg-pill xg-or">▲ 주의</span><span class="xg-pill xg-rd">✕ 실패</span><span class="xg-pill">○ 대기</span></div><span class="xg-m xg-sm">단계표 하나 : 색 + 모양 + 글자</span></div>
<div><div class="xg-t xg-hd" style="--c:1.2fr 1fr"><span>작업</span><span>상태</span></div>
<div class="xg-t" style="--c:1.2fr 1fr"><span>고객 DB 백업</span><span class="xg-pill xg-gn">✓ 완료</span></div>
<div class="xg-t" style="--c:1.2fr 1fr"><span>이미지 변환</span><span class="xg-pill xg-bl">↻ 진행 중</span></div>
<div class="xg-t" style="--c:1.2fr 1fr"><span>메일 발송</span><span class="xg-pill xg-rd">✕ 실패</span></div></div>
<div class="xg-ban xg-er"><b>✕</b>메일 발송에 실패했습니다. 같은 모양이 알림에도 쓰임</div>
<div class="xg-n xg-x">색만 다른 점 3개는 색각 이상 사용자가 구분하기 어려움</div></div>` },

  { key: '끌어 놓기 Drag and drop', name: '끌어 놓기', en: 'Drag and drop', frame: 'br',
    desc: '항목을 잡고 끌어 순서를 바꾸거나 다른 목록으로 옮긴다. 손잡이와 놓을 자리 강조로 알리고, 실패하면 원래 자리로 돌아가며, 키보드·버튼 대체 수단도 둔다.',
    prompt: '할 일 칸반에서 카드의 ⠿ 손잡이를 잡아 끌면 카드가 살짝 떠오르고, 놓을 수 있는 자리에 파란 점선 칸을 표시. 놓지 못하는 곳에서 놓으면 원래 자리로 돌아감. 키보드(Space→↑↓→Space)와 카드 메뉴의 「이동」도 제공.',
    html: `<div class="xg-p"><div class="xg-3" style="flex:1;align-items:start"><div class="xg-box xg-s xg-col"><span class="xg-h2">할 일</span><div class="xg-box xg-r"><span class="xg-grip">⠿</span>자료 조사</div><div class="xg-box xg-r"><span class="xg-grip">⠿</span>예산안</div></div>
<div class="xg-box xg-s xg-col"><span class="xg-h2">진행 중</span><div class="xg-drop"></div><div class="xg-box xg-r"><span class="xg-grip">⠿</span>시안 작업</div></div>
<div class="xg-box xg-s xg-col"><span class="xg-h2">완료</span><div class="xg-box xg-r"><span class="xg-grip">⠿</span>계약 검토</div></div></div>
<div class="xg-drag xg-r" style="position:absolute;left:46px;top:76px;padding:4px 8px;width:86px;z-index:3"><span class="xg-grip">⠿</span>디자인</div>
<div class="xg-r xg-rw"><span class="xg-n xg-o">놓을 곳 점선 강조</span><span class="xg-n">잡는 중 : 그림자·기울기</span><span class="xg-n xg-x">실패 시 원위치</span></div>
<div class="xg-box xg-s xg-m xg-sm">대체 : Space→↑↓→Space, 카드 메뉴 「이동 ▸ 진행 중」</div></div>` },

  { key: '삭제 확인 강도·실행 취소 Delete levels and undo', name: '삭제 확인 강도·실행 취소', en: 'Delete levels and undo', frame: 'br',
    desc: '삭제의 무게에 따라 확인을 달리한다. 되돌릴 수 있으면 바로 지우고 「되돌리기」, 중요하면 확인 창, 대량·치명적이면 이름을 직접 쳐야 지워진다.',
    prompt: '삭제를 세 단계로: ① 메모 한 개는 즉시 삭제 후 토스트 「삭제했습니다 · 되돌리기」(10초), ② 폴더는 「삭제할까요?」 확인 창, ③ 프로젝트 전체는 이름 「신규-홈페이지」를 직접 입력해야 빨간 삭제 버튼이 켜지게 해 줘.',
    html: `<div class="xg-p"><div class="xg-3" style="flex:1;align-items:stretch"><div class="xg-box xg-col"><span class="xg-pill xg-gn" style="align-self:flex-start">가벼움</span><span class="xg-h2">메모 1개</span><span class="xg-m xg-sm">바로 삭제</span><div class="xg-toast" style="position:static;transform:none;white-space:normal;border-radius:8px;padding:4px 7px;font-size:10.5px">삭제했습니다 <u>되돌리기</u></div></div>
<div class="xg-box xg-col"><span class="xg-pill xg-or" style="align-self:flex-start">보통</span><span class="xg-h2">폴더</span><div class="xg-box xg-col" style="box-shadow:0 2px 8px rgba(0,0,0,.14)"><span class="xg-sm xg-bold">폴더를 삭제할까요?</span><span class="xg-m xg-sm">안의 파일 8개도 삭제</span><div class="xg-r"><span class="xg-b xg-sm">취소</span><span class="xg-b xg-dg xg-sm">삭제</span></div></div></div>
<div class="xg-box xg-col"><span class="xg-pill xg-rd" style="align-self:flex-start">치명적</span><span class="xg-h2">프로젝트 전체</span><span class="xg-m xg-sm">이름을 입력</span><span class="xg-in xg-er xg-sm" style="min-width:0">신규-홈페이|</span><span class="xg-b xg-sm" style="background:#e9b5b5;color:#fff;border:0;text-align:center">영구 삭제</span></div></div>
<div class="xg-n" style="align-self:flex-start">되돌릴 수 있을수록 가볍게 · 못 되돌릴수록 무겁게</div></div>` },

  { key: '만들기·고치기 흐름 Resource management', name: '만들기·고치기 흐름', en: 'Resource management', frame: 'br',
    desc: '짧은 항목은 한 쪽 폼으로, 긴 항목은 마법사로 만든다. 저장하면 보기 화면으로 돌아와 「저장했습니다」 토스트를 보여 준다.',
    prompt: '항목이 4개 이하인 「거래처 등록」은 한 쪽 폼(바닥 오른쪽 취소·저장), 항목이 많은 「계약 등록」은 3단계 마법사. 저장하면 폼을 닫고 그 항목의 보기 화면으로 이동해 토스트 「거래처를 저장했습니다」, 상단에 「수정」 버튼이 보이게.',
    html: `<div class="xg-p"><div class="xg-3" style="flex:1;align-items:stretch"><div class="xg-box xg-col"><span class="xg-n">① 짧으면 한 쪽</span><span class="xg-h2">거래처 등록</span><span class="xg-in">상호</span><span class="xg-in">대표 연락처</span><div class="xg-r" style="margin-top:auto"><span class="xg-b xg-sm">취소</span><span class="xg-b xg-pri xg-sm">저장</span></div></div>
<div class="xg-box xg-col"><span class="xg-n">② 길면 마법사</span><span class="xg-h2">계약 등록</span><div class="xg-steps"><b class="xg-on">1</b>─<b>2</b>─<b>3</b></div><span class="xg-in">계약 종류</span><div class="xg-r" style="margin-top:auto"><span class="xg-b xg-sm">이전</span><span class="xg-b xg-pri xg-sm">다음</span></div></div>
<div class="xg-box xg-col" style="position:relative"><span class="xg-n xg-o">③ 저장 후 보기</span><span class="xg-r"><span class="xg-h2">한빛상사</span><span class="xg-b xg-sm xg-sp">수정</span></span><span class="xg-m xg-sm">연락처 02-000-0000</span><span class="xg-m xg-sm">등록 12/03</span><span class="xg-toast" style="bottom:4px;font-size:10px;padding:3px 8px">저장했습니다</span></div></div></div>` },

  { key: '조회 적용 방식 Apply vs live filter', name: '조회 적용 방식', en: 'Apply vs live filter', frame: 'br',
    desc: '조건을 다 고른 뒤 「조회」를 눌러야 바뀌는 방식과, 고르는 즉시 결과가 바뀌는 방식이 있다. 조건이 무겁거나 정해져 있으면 조회 버튼, 자주 바꾸면 즉시다.',
    prompt: '정산 조회는 기간·부서·상태를 고르고 「조회」 버튼을 눌러야 표가 바뀌게(무거운 조회), 상품 목록은 체크박스를 누르는 즉시 표가 바뀌게(가벼운 필터). 두 방식을 한 화면에 섞지 말고, 즉시 방식이면 「조회」 버튼을 두지 않음.',
    html: `<div class="xg-p"><div class="xg-2" style="flex:1"><div class="xg-box xg-col"><span class="xg-pill xg-bl" style="align-self:flex-start">조회 버튼 방식</span><span class="xg-in">기간 12/01~12/31</span><span class="xg-in">부서 영업팀 ▾</span><span class="xg-b xg-pri xg-hl" style="align-self:flex-start">조회</span><span class="xg-n">누르기 전엔 표 그대로</span><div class="xg-sk"></div><div class="xg-sk xg-w3"></div><span class="xg-m xg-sm">정산·보고서처럼 조회가 무거울 때</span></div>
<div class="xg-box xg-col"><span class="xg-pill xg-gn" style="align-self:flex-start">즉시 방식</span><span><span class="xg-ck xg-on"></span> 신상품</span><span><span class="xg-ck xg-on"></span> 할인 중</span><span><span class="xg-ck"></span> 품절 제외</span><span class="xg-n xg-o">고르는 즉시 표가 바뀜</span><div class="xg-t" style="--c:1fr auto"><span>면 티셔츠</span><span>19,000</span></div><div class="xg-t" style="--c:1fr auto"><span>캔버스 가방</span><span>34,000</span></div><span class="xg-m xg-sm">자주 바꾸며 훑어볼 때</span></div></div></div>` },

  { key: '조건 접기 Collapsed filters', name: '조건 접기', en: 'Collapsed filters', frame: 'br',
    desc: '조회 조건이 많으면 자주 쓰는 몇 개만 펼쳐 두고 나머지는 「더보기」 안에 접는다. 접힌 조건에 값이 있으면 개수로 알려 준다.',
    prompt: '조회 조건 줄에는 「기간」「상태」「키워드」만 펼쳐 두고 나머지(부서·담당자·금액 범위 등)는 「조건 더보기 ▾」를 눌러야 아래로 펼쳐지게. 접힌 상태에서도 값이 들어간 조건 수를 「(2)」로 표시하고 「초기화」 링크는 항상 보이게.',
    html: `<div class="xg-p"><div class="xg-box xg-col"><div class="xg-r xg-rw"><span class="xg-in">기간 12월</span><span class="xg-in">상태 전체 ▾</span><span class="xg-in" style="min-width:80px">키워드</span><span class="xg-b xg-pri">조회</span></div>
<div class="xg-r"><span class="xg-ln xg-hl">조건 더보기 (2) ▴</span><span class="xg-ln xg-sp xg-sm xg-m">초기화</span></div>
<div class="xg-2" style="border-top:1px dashed var(--l);padding-top:6px"><span class="xg-in">부서 영업팀</span><span class="xg-in">담당자 ▾</span><span class="xg-in">금액 10만 이상</span><span class="xg-in">등록자 ▾</span></div></div>
<div><div class="xg-t xg-hd" style="--c:1fr 1fr 1fr"><span>번호</span><span>부서</span><span>금액</span></div><div class="xg-t"><span>S-221</span><span>영업팀</span><span>180,000</span></div></div>
<div class="xg-r"><span class="xg-n">자주 쓰는 조건 3개만 늘 펼침</span><span class="xg-n xg-o">접힌 값 개수 표시</span></div></div>` },

  { key: '저장된 보기 Saved views', name: '저장된 보기', en: 'Saved views', frame: 'br',
    desc: '필터와 열 설정을 이름 붙여 저장해 두고 탭이나 메뉴로 다시 연다. 같은 조건을 매번 다시 고르지 않아도 된다.',
    prompt: '목록 위에 「전체」「내 담당」「이번 주 마감」 보기 탭을 두고, 필터·열을 바꾼 뒤 「현재 보기 저장」을 누르면 이름을 받아 새 탭으로 추가. 저장된 보기와 다르게 바꾸면 탭 옆에 「변경됨 · 저장」 표시, 보기 이름 변경·삭제는 탭 메뉴(⋯)에서.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h">업무 목록</span><span class="xg-b xg-sp">＋ 현재 보기 저장</span></div>
<div class="xg-tabs"><span>전체</span><span class="xg-on">내 담당 ⋯</span><span>이번 주 마감</span><span class="xg-m">▾</span></div>
<div class="xg-r"><span class="xg-pill xg-bl">담당 : 나 ✕</span><span class="xg-pill xg-bl">상태 : 진행 ✕</span><span class="xg-n">변경됨 · <u>저장</u></span></div>
<div><div class="xg-t xg-hd" style="--c:1.4fr 1fr .8fr"><span>업무</span><span>마감</span><span>상태</span></div><div class="xg-t" style="--c:1.4fr 1fr .8fr"><span>보고서 초안</span><span>12/05</span><span class="xg-pill xg-bl">진행</span></div><div class="xg-t" style="--c:1.4fr 1fr .8fr"><span>견적서 발송</span><span>12/07</span><span class="xg-pill xg-bl">진행</span></div></div>
<div class="xg-box xg-s xg-m xg-sm">탭 하나 = 이름 붙인 조건 + 열 설정 묶음. 눌러 열기만 하면 같은 화면이 다시 나옴.</div></div>` },

  { key: '필터 유지 Filter persistence', name: '필터 유지', en: 'Filter persistence', frame: 'br',
    desc: '필터·탭·쪽 번호를 주소(URL)에 담아 두어, 상세를 보고 돌아오거나 새로고침해도 같은 목록 상태가 남는다. 주소를 공유하면 같은 화면이 열린다.',
    prompt: '목록의 검색어·필터·탭·정렬·쪽 번호를 주소 쿼리(?status=open&page=3)에 반영하고, 상세 화면에서 「목록으로」나 브라우저 뒤로 가기를 눌러도 그 상태로 돌아오게. 새로고침·주소 복사 후 열기도 같은 결과, 「필터 초기화」는 제공.',
    html: `<div class="xg-p"><div class="xg-r xg-s" style="padding:3px 8px;border-radius:12px;font-size:10.5px"><span class="xg-m">🔒</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">app.example/orders<b style="color:var(--a)">?status=open&amp;tab=mine&amp;page=3</b></span></div>
<div class="xg-r xg-rw"><span class="xg-pill xg-bl">상태 : 진행</span><span class="xg-pill xg-bl">내 주문</span><span class="xg-pill">3쪽</span><span class="xg-ln xg-sm xg-sp">필터 초기화</span></div>
<div class="xg-r" style="align-items:stretch"><div class="xg-box xg-fl xg-col"><span class="xg-h2">① 목록 (3쪽)</span><div class="xg-t" style="--c:1fr auto"><span>A-2101</span><span class="xg-hl">열기</span></div><div class="xg-t" style="--c:1fr auto"><span>A-2102</span><span>열기</span></div></div><span class="xg-arrow" style="align-self:center">→</span><div class="xg-box xg-fl xg-col"><span class="xg-h2">② 상세</span><span class="xg-m xg-sm">A-2101</span><span class="xg-ln xg-sm" style="align-self:flex-start">← 목록으로</span></div><span class="xg-arrow" style="align-self:center">↩</span></div>
<div class="xg-n xg-o">돌아오면 같은 필터·3쪽 그대로</div></div>` },

  { key: '검색 결과 배치 Search results layout', name: '검색 결과 배치', en: 'Search results layout', frame: 'br',
    desc: '검색 결과 쪽은 위에 결과 수와 정렬, 왼쪽에 필터(모바일에서는 「필터」 버튼), 가운데에 결과 목록을 둔다. 어디서나 같은 배치라 익숙하다.',
    prompt: '검색 결과 쪽: 검색창 아래에 「‘연차’ 검색 결과 48건」과 오른쪽 「관련도순 ▾」, 왼쪽 열에 분류·기간 필터, 오른쪽에 결과 목록(제목 링크·요약·날짜). 폭이 좁으면 필터 열을 「필터」 버튼 뒤로 숨김.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-in xg-fc xg-fl">연차 ⌕</span></div>
<div class="xg-r"><span class="xg-h2">‘연차’ 검색 결과 48건</span><span class="xg-b xg-sp">관련도순 ▾</span></div>
<div class="xg-r" style="align-items:flex-start;flex:1;gap:10px"><div class="xg-col" style="width:84px;flex:none"><span class="xg-h2">필터</span><span><span class="xg-ck xg-on"></span> 규정</span><span><span class="xg-ck"></span> 양식</span><span><span class="xg-ck"></span> 공지</span><span class="xg-m xg-sm">기간 ▾</span></div>
<div class="xg-col xg-fl"><div class="xg-col xg-gap4"><span style="color:var(--a);text-decoration:underline">연차 사용 규정</span><span class="xg-m xg-sm">연차는 입사일 기준으로 발생하며 ...</span></div><div class="xg-col xg-gap4"><span style="color:var(--a);text-decoration:underline">연차 신청서 양식</span><span class="xg-m xg-sm">신청서를 내려받아 팀장 승인 후 ...</span></div></div></div>
<div class="xg-r"><span class="xg-n">위 : 수·정렬</span><span class="xg-n">왼쪽 : 필터 (모바일은 버튼)</span></div></div>` },

  { key: '전역·맥락 검색 Global vs in-context search', name: '전역·맥락 검색', en: 'Global vs in-context search', frame: 'br',
    desc: '사이트 전체를 찾는 검색(머리 위쪽)과 지금 보는 영역 안만 찾는 검색(그 목록 바로 위)을 따로 둔다. 범위가 다르다는 것이 위치와 안내 글로 드러난다.',
    prompt: '화면 맨 위 머리에는 「전체에서 검색」(문서·사람·프로젝트 전부), 「팀원」 목록 바로 위에는 자기 영역 전용 「팀원 이름 검색」을 따로 둬. 영역 검색 입력칸의 안내 글에 범위를 쓰고(‘팀원 안에서 찾기’), 두 검색이 같은 결과를 내는 것처럼 보이지 않게 함.',
    html: `<div class="xg-p" style="padding:0"><div class="xg-r" style="padding:6px 12px;border-bottom:1px solid var(--l)"><b style="color:var(--a)">워크</b><span class="xg-in xg-fl xg-m" style="background:var(--s)">⌕ 전체에서 검색 (문서·사람·프로젝트)</span></div>
<span class="xg-n" style="margin:0 12px;align-self:flex-start">① 전역 : 머리, 사이트 전체</span>
<div class="xg-r" style="flex:1;align-items:stretch;padding:0 12px 10px;gap:8px"><div class="xg-col" style="width:70px;flex:none;border-right:1px solid var(--l)"><span class="xg-m">홈</span><b style="color:var(--a)">팀원</b><span class="xg-m">문서</span></div>
<div class="xg-col xg-fl"><div class="xg-h2">팀원 (12)</div><span class="xg-in xg-fc xg-m">⌕ 팀원 안에서 찾기</span><span class="xg-n">② 맥락 : 목록 바로 위, 이 영역만</span><div class="xg-t" style="--c:1fr auto"><span>강나래</span><span class="xg-m">기획</span></div><div class="xg-t" style="--c:1fr auto"><span>류시온</span><span class="xg-m">개발</span></div></div></div></div>` },

  { key: '즉시 검색 Search as you type', name: '즉시 검색', en: 'Search as you type', frame: 'br',
    desc: '검색창 한 자리에서 치는 동안 아래에 결과·최근 검색·제안이 바로 나타난다. 엔터를 누르지 않아도 빨리 찾을 수 있다.',
    prompt: '빠른 찾기 입력칸을 누르면 비어 있을 때 「최근 검색」 3개, 「인」을 치는 동안에는 즉시 아래 패널에 일치 항목을 글자 강조와 함께 최대 6개 보여 줘. ↑↓ 로 이동, Enter 로 열기, Esc 로 닫기, 결과가 없으면 「일치하는 항목이 없습니다」.',
    html: `<div class="xg-p"><span class="xg-in xg-fc" style="width:200px">인사|<span class="xg-m"> ⌕</span></span>
<div class="xg-box xg-col" style="width:230px;box-shadow:0 4px 14px rgba(0,0,0,.14);padding:4px 0;gap:0"><div class="xg-r" style="padding:3px 10px;background:#ecf2fe"><span><b style="color:var(--a)">인사</b>규정</span><span class="xg-sp xg-m xg-sm">문서</span></div><div class="xg-r" style="padding:3px 10px"><span><b style="color:var(--a)">인사</b>팀 연락처</span><span class="xg-sp xg-m xg-sm">페이지</span></div><div class="xg-r" style="padding:3px 10px"><span>신규 <b style="color:var(--a)">인사</b> 발령</span><span class="xg-sp xg-m xg-sm">공지</span></div><div class="xg-r" style="padding:3px 10px;border-top:1px solid var(--l)"><span class="xg-m xg-sm">‘인사’ 전체 결과 보기 ↵</span></div></div>
<div class="xg-r"><span class="xg-n">치는 동안 바로 갱신</span><span class="xg-n xg-o">↑↓ 이동 · Enter 열기</span></div>
<div class="xg-box xg-s xg-m xg-sm" style="width:200px">입력 전에는 최근 검색 : 휴가 신청 · 법인카드 · 출장비</div></div>` },

  { key: '글자로 찾기 Type-ahead', name: '글자로 찾기', en: 'Type-ahead', frame: 'br',
    desc: '목록·메뉴·트리에 포커스를 둔 채 글자를 치면 그 글자로 시작하는 항목으로 바로 이동한다. 항목이 많아도 마우스 없이 빨리 간다.',
    prompt: '국가 선택 목록에서 키보드로 「ㅎ」「한」을 치면 이름이 그 글자로 시작하는 첫 항목(「한국」)으로 포커스가 이동하고 파란 강조. 1초 안에 이어 치면 글자가 누적되고, 일치 항목이 없으면 이동하지 않음. 입력칸이 보이지 않아도 동작.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h2">국가 선택</span><span class="xg-n">포커스를 둔 채 「한」 입력</span></div>
<div class="xg-box xg-col" style="width:210px;padding:3px 0;gap:0"><span style="padding:3px 12px">필리핀</span><span style="padding:3px 12px">포르투갈</span><span style="padding:3px 12px">프랑스</span><span style="padding:3px 12px;background:#ecf2fe;color:var(--a);box-shadow:inset 3px 0 var(--a)"><b>한</b>국</span><span style="padding:3px 12px"><b>한</b>가리</span><span style="padding:3px 12px">호주</span></div>
<div class="xg-r"><span class="xg-b" style="padding:0 7px">ㅎ</span><span class="xg-arrow">→</span><span class="xg-b" style="padding:0 7px">한</span><span class="xg-arrow">→</span><span class="xg-m">「한」으로 시작하는 첫 항목으로 이동</span></div>
<div class="xg-box xg-s xg-m xg-sm">메뉴·트리·목록에서 같은 규칙. 입력칸이 따로 보이지 않아도 됨.</div></div>` },

  { key: '조건식 화면 Rules builder', name: '조건식 화면', en: 'Rules builder', frame: 'br',
    desc: '「필드 · 연산자 · 값」을 한 줄씩 쌓아 조건을 만든다. 줄을 더하고 지우며 「모두 / 하나라도」 만족을 고른다.',
    prompt: '자동화 규칙의 「조건」은 한 줄에 필드(드롭다운)·연산자(이다/포함/이상)·값 입력, 줄 오른쪽에 ✕ 삭제, 아래 「＋ 조건 추가」. 위쪽에서 「다음 조건을 모두 ▾ / 하나라도」 만족 선택. 값이 빈 줄은 「저장」 때 칸에 오류 표시.',
    html: `<div class="xg-p"><div class="xg-h">자동 분류 규칙</div><div class="xg-r"><span class="xg-m">다음 조건을</span><span class="xg-b xg-hl">모두 ▾</span><span class="xg-m">만족하면</span></div>
<div class="xg-box xg-col"><div class="xg-r"><span class="xg-in">금액 ▾</span><span class="xg-in">이상 ▾</span><span class="xg-in xg-fl">100,000</span><span class="xg-m">✕</span></div><div class="xg-r"><span class="xg-in">부서 ▾</span><span class="xg-in">이다 ▾</span><span class="xg-in xg-fl">영업팀</span><span class="xg-m">✕</span></div><div class="xg-r"><span class="xg-in">제목 ▾</span><span class="xg-in">포함 ▾</span><span class="xg-in xg-er xg-fl">&nbsp;</span><span class="xg-m">✕</span></div><span class="xg-n xg-x">값을 입력해 주세요</span></div>
<span class="xg-ln" style="align-self:flex-start">＋ 조건 추가</span>
<div class="xg-r xg-s" style="padding:5px 8px;border-radius:6px"><span class="xg-m">그러면</span><span class="xg-in">라벨 붙이기 ▾</span><span class="xg-in">검토 필요 ▾</span></div>
<div class="xg-r" style="margin-top:auto"><span class="xg-b xg-sp">취소</span><span class="xg-b xg-pri">저장</span></div></div>` },

  { key: '지도 + 목록 Map with list', name: '지도 + 목록', en: 'Map with list', frame: 'br',
    desc: '위치 검색 결과를 지도와 목록으로 함께 보여 주고, 목록 보기로 바꿔도 같은 정보를 얻을 수 있게 한다. 지도를 못 보거나 불편한 사람도 쓴다.',
    prompt: '지점 찾기 결과를 왼쪽 목록(이름·거리·영업시간)과 오른쪽 지도(핀)로 나란히 보여 주고, 위쪽 「지도 | 목록」 전환 버튼으로 목록만 크게 볼 수 있게 해 줘. 목록 항목을 누르면 해당 핀이 강조되고, 지도 없이도 모든 정보가 목록에 있어야 함.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-in xg-fc xg-fl">서울 마포구 ⌕</span><span class="xg-r xg-gap4"><span class="xg-b xg-pri" style="padding:2px 8px">지도</span><span class="xg-b" style="padding:2px 8px">목록</span></span></div>
<div class="xg-r" style="flex:1;align-items:stretch;gap:8px;min-height:0"><div class="xg-col" style="width:118px;flex:none"><div class="xg-box xg-col xg-gap4" style="border-color:var(--a);background:#f4f8ff"><b>마포점</b><span class="xg-m xg-sm">0.4km · 09~21시</span></div><div class="xg-box xg-col xg-gap4"><b>합정점</b><span class="xg-m xg-sm">1.2km · 10~20시</span></div><div class="xg-box xg-col xg-gap4"><b>홍대점</b><span class="xg-m xg-sm">1.9km · 10~22시</span></div></div>
<div class="xg-map xg-fl"><i class="xg-pin" style="left:46%;top:38%;background:#256ef4"></i><i class="xg-pin" style="left:22%;top:62%"></i><i class="xg-pin" style="left:70%;top:24%"></i><span class="xg-n" style="position:absolute;left:6px;bottom:6px">핀 = 목록 항목</span></div></div></div>` },
  { key: '알림 형태 고르기 Messaging pattern', name: '알림 형태 고르기', en: 'Messaging pattern', frame: 'br',
    desc: '방금 한 행동의 결과는 누른 자리 가까이(인라인·토스트)로, 시스템 전체 상태는 쪽 위 배너로 알린다. 무엇을 어디에 띄울지 정하는 기준이다.',
    prompt: '「저장」 결과는 버튼 옆 인라인 문구나 아래 토스트(몇 초 뒤 사라짐), 「서버 점검 예정」 같은 시스템 상태는 화면 맨 위 배너(닫기 전까지 유지)로. 중요한 알림은 스크린 리더가 읽도록 role 을 지정하고 토스트만으로 중요 내용을 전하지 않음.',
    html: `<div class="xg-p" style="padding-top:0"><div class="xg-ban xg-wr" style="margin:0 -14px;border-radius:0"><b>▲</b>12/10 02:00 서버 점검이 있습니다 <span class="xg-sp xg-m">✕</span></div><span class="xg-n" style="align-self:flex-start">시스템 상태 → 쪽 위 배너</span>
<div class="xg-h">프로필 설정</div><div class="xg-r"><span class="xg-in">이름 : 한서아</span><span class="xg-b xg-pri">저장</span><span class="xg-pill xg-gn">✓ 저장했습니다</span></div><span class="xg-n xg-o" style="align-self:flex-start">행동 결과 → 누른 곳 가까이 (인라인)</span>
<div class="xg-r"><span class="xg-in xg-er">이메일 : abc@</span></div><span class="xg-n xg-x" style="align-self:flex-start">입력 오류 → 그 칸 아래에 문구</span>
<div class="xg-toast" style="bottom:8px;left:auto;right:12px;transform:none">사진을 올렸습니다</div><span class="xg-n" style="position:absolute;right:12px;bottom:34px">가벼운 완료 → 토스트</span></div>` },

  { key: '메시지 처리 Message handling', name: '메시지 처리', en: 'Message handling', frame: 'br',
    desc: '저장에 실패한 칸이 여럿이면 칸마다 오류 표시를 하고, 모아 보는 「메시지 N개」 목록을 눌러 해당 칸으로 이동하게 한다.',
    prompt: '저장 실패 시 틀린 칸마다 빨간 테두리와 문구를 표시하고, 쪽 아래에 「오류 3」 버튼을 둬. 누르면 메시지 목록 팝오버가 열리고 항목을 누르면 그 칸으로 스크롤·포커스. 오류가 1개면 팝오버 없이 칸 표시만, 서버 오류는 위쪽 메시지 상자.',
    html: `<div class="xg-p"><div class="xg-h">출장 신청</div><div class="xg-r"><span class="xg-m" style="width:46px">목적지</span><span class="xg-in xg-er xg-fl">&nbsp;</span></div><span class="xg-n xg-x" style="align-self:flex-start;margin-left:52px">필수 항목입니다</span>
<div class="xg-r"><span class="xg-m" style="width:46px">출발일</span><span class="xg-in xg-er xg-fl">2026-13-40</span></div><div class="xg-r"><span class="xg-m" style="width:46px">경비</span><span class="xg-in xg-er xg-fl">abc</span></div>
<div class="xg-box xg-col" style="position:absolute;right:12px;bottom:34px;width:150px;box-shadow:0 4px 12px rgba(0,0,0,.18);gap:3px"><span class="xg-h2">메시지 3개</span><span style="color:var(--a)">✕ 목적지를 입력해 주세요</span><span style="color:var(--a)">✕ 날짜 형식이 맞지 않습니다</span><span style="color:var(--a)">✕ 경비는 숫자만 가능합니다</span><span class="xg-m xg-sm">눌러서 해당 칸으로 ↑</span></div>
<div class="xg-r" style="margin-top:auto"><span class="xg-b xg-rd xg-hl" style="color:#a31f1f">⚠ 오류 3</span><span class="xg-b xg-sp">취소</span><span class="xg-b xg-pri">저장</span></div></div>` },

  { key: '오류 문구 3요소 Error message anatomy', name: '오류 문구 3요소', en: 'Error message anatomy', frame: 'br',
    desc: '오류 문구는 무슨 일인지, 왜 그런지, 어떻게 하면 되는지를 함께 담고 사용자를 탓하지 않는다.',
    prompt: '오류 문구를 「무슨 일 + 이유 + 해결 방법」 3요소로 쓰고 「잘못 입력했습니다」「오류가 발생했습니다」처럼 탓하거나 막연한 말은 피해 줘. 예 : 「비밀번호를 바꾸지 못했어요. 새 비밀번호가 이전과 같아요. 다른 비밀번호를 입력해 주세요.」',
    html: `<div class="xg-p"><div class="xg-2" style="flex:1"><div class="xg-box xg-x xg-col"><span class="xg-n xg-x">✕ 이렇게 말고</span><div class="xg-ban xg-er" style="flex-direction:column;align-items:flex-start"><b>오류가 발생했습니다.</b><span>잘못된 값을 입력하셨습니다. (E-4021)</span></div><span class="xg-m xg-sm">무엇이·왜·어떻게 모두 없고 사용자 탓</span></div>
<div class="xg-box xg-o xg-col"><span class="xg-n xg-o">○ 이렇게</span><div class="xg-ban xg-er" style="flex-direction:column;align-items:flex-start;gap:2px"><b>비밀번호를 바꾸지 못했어요.</b><span>새 비밀번호가 이전과 같아요.</span><span>다른 비밀번호를 입력해 주세요.</span></div><div class="xg-r xg-rw"><span class="xg-pill xg-bl">① 무슨 일</span><span class="xg-pill xg-bl">② 왜</span><span class="xg-pill xg-bl">③ 어떻게</span></div></div></div>
<div class="xg-box xg-s xg-m xg-sm">탓하지 않기 : 「입력하셨습니다」 → 「입력한 값을 확인하지 못했어요」</div></div>` },

  { key: '오류 종류 체계 Error taxonomy', name: '오류 종류 체계', en: 'Error taxonomy', frame: 'br',
    desc: '오류를 주 오류(위 배너), 부 오류(쪽 전체 안내), 검증 오류(입력칸), 상관없는 경고로 나누어 어디에 어떻게 보일지 정한다.',
    prompt: '오류를 4가지로 구분해 표시해 줘 : ① 주 오류(저장 실패 등)는 화면 위 빨간 배너, ② 부 오류(일부 영역 불러오기 실패)는 그 영역 안 안내, ③ 검증 오류는 해당 입력칸 아래 문구, ④ 업무와 무관한 경고(브라우저 지원 등)는 옅은 노란 띠로 따로. 한 화면에 같은 오류를 중복 표시하지 않음.',
    html: `<div class="xg-p"><div class="xg-ban xg-er"><b>✕</b>저장하지 못했습니다. 다시 시도해 주세요 <span class="xg-sp xg-n xg-x">① 주 오류 : 배너</span></div>
<div class="xg-r"><span class="xg-m" style="width:40px">금액</span><span class="xg-in xg-er xg-fl">-</span></div><span class="xg-n xg-x" style="align-self:flex-start;margin-left:46px">③ 검증 오류 : 칸 아래 · 금액을 입력해 주세요</span>
<div class="xg-box xg-col xg-ctr" style="flex:1;border-style:dashed"><span class="xg-h2">최근 거래</span><span class="xg-m xg-sm">불러오지 못했어요 · <u>다시 시도</u></span><span class="xg-n">② 부 오류 : 그 영역 안만</span></div>
<div class="xg-ban xg-wr"><b>▲</b>이 브라우저는 일부 기능이 제한돼요 <span class="xg-sp xg-n">④ 무관 경고</span></div></div>` },

  { key: '백그라운드 작업 Background jobs', name: '백그라운드 작업', en: 'Background jobs', frame: 'br',
    desc: '오래 걸리는 일은 시작했다고 알리고 화면을 막지 않은 채 돌리다가, 끝나면 알림을 주고 결과 목록·상세로 안내한다.',
    prompt: '「엑셀 내보내기」를 누르면 화면을 막지 않고 토스트 「내보내기를 시작했어요. 끝나면 알려 드릴게요」, 그 뒤 진행은 작업 목록에서 확인. 끝나면 알림 「내보내기가 끝났어요 · 내려받기」, 실패하면 이유와 「다시 시도」를 목록에 남김.',
    html: `<div class="xg-p"><div class="xg-r"><span class="xg-h">거래 내역</span><span class="xg-b xg-pri xg-sp">엑셀 내보내기</span><span class="xg-b" style="position:relative">🔔<i style="position:absolute;right:-2px;top:-3px;width:8px;height:8px;border-radius:50%;background:#d63a3a"></i></span></div>
<div class="xg-r xg-rw"><span class="xg-pill xg-bl">① 시작 알림</span><span class="xg-arrow">→</span><span class="xg-pill xg-bl">② 진행</span><span class="xg-arrow">→</span><span class="xg-pill xg-bl">③ 완료 알림</span><span class="xg-arrow">→</span><span class="xg-pill xg-bl">④ 결과</span></div>
<div class="xg-box xg-col"><span class="xg-h2">작업 목록</span><div class="xg-t" style="--c:1.1fr 1fr auto"><span>거래 내역 내보내기</span><span class="xg-bar"><i style="width:68%"></i></span><span class="xg-m">68%</span></div><div class="xg-t" style="--c:1.1fr 1fr auto"><span>고객 명단 내보내기</span><span class="xg-pill xg-gn">✓ 완료</span><span class="xg-ln xg-sm">내려받기</span></div><div class="xg-t" style="--c:1.1fr 1fr auto"><span>월 정산 집계</span><span class="xg-pill xg-rd">✕ 실패</span><span class="xg-ln xg-sm">다시 시도</span></div></div>
<div class="xg-toast" style="position:static;transform:none;align-self:flex-start">내보내기를 시작했어요. 끝나면 알려 드릴게요</div></div>` },

  { key: '확인 단계 Confirmation step', name: '확인 단계', en: 'Confirmation step', frame: 'br',
    desc: '되돌리기 어려운 조작에만 확인 창을 띄운다. 그 전에 설명을 붙이거나 덜 눈에 띄게 하는 방법을 먼저 검토하고, 확인 창은 마지막 수단이다.',
    prompt: '「계정 삭제」처럼 되돌릴 수 없는 조작에만 확인 창을 띄우고(제목 「계정을 삭제할까요?」, 결과 설명, 버튼은 「취소」「삭제」 — 「예/아니오」 금지), 단순 저장·이동에는 쓰지 않음. 확인 창을 쓰기 전에 되돌리기나 버튼을 덜 눈에 띄게 하는 방법부터 검토.',
    html: `<div class="xg-p"><div class="xg-h">계정 설정</div><div class="xg-r"><span>이름 변경</span><span class="xg-b xg-sp">저장</span><span class="xg-n xg-o">확인 창 없음 (되돌릴 수 있음)</span></div>
<div class="xg-r"><span>로그아웃</span><span class="xg-b xg-sp">로그아웃</span><span class="xg-n xg-o">확인 창 없음</span></div>
<div class="xg-r"><span>계정 삭제</span><span class="xg-b xg-sp" style="color:#a31f1f;border-color:#e0a0a0">계정 삭제</span><span class="xg-n xg-x">되돌릴 수 없음 → 확인</span></div>
<div class="xg-ov"></div><div class="xg-dlg"><b>계정을 삭제할까요?</b><span class="xg-m">거래 기록과 저장한 파일이 모두 삭제되고 되돌릴 수 없어요.</span><div class="xg-r" style="justify-content:flex-end"><span class="xg-b">취소</span><span class="xg-b xg-dg">삭제</span></div></div></div>` },

  { key: '모드 화면 Modal UI types', name: '모드 화면', en: 'Modal UI types', frame: 'br',
    desc: '다른 일을 막고 한 가지 일만 시키는 화면에는 작은 대화상자, 쪽 전체 모드, 쪽 일부 모드, 단계 모드가 있다. 제목과 나가기 방법은 늘 보인다.',
    prompt: '용도별로 고르게 해 줘 : 짧은 확인·입력은 가운데 대화상자, 긴 작성은 쪽 전체를 덮는 모드, 오른쪽 일부만 덮는 패널 모드, 여러 단계는 단계 모드. 모두 제목과 닫기(✕·Esc)가 항상 보이고 안에서 포커스가 맴돌며 닫으면 원래 자리로 돌아감.',
    html: `<div class="xg-p"><div class="xg-2" style="flex:1;grid-template-rows:1fr 1fr;gap:6px"><div class="xg-box xg-s xg-m xg-sm" style="position:relative;padding:0"><span class="xg-n" style="position:absolute;left:4px;top:3px">대화상자</span><div class="xg-box xg-col" style="position:absolute;left:30%;top:28%;width:55%;gap:2px;box-shadow:0 2px 8px rgba(0,0,0,.2);padding:4px 6px"><span class="xg-r"><b class="xg-sm">제목</b><span class="xg-sp">✕</span></span><span class="xg-b xg-pri xg-sm" style="align-self:flex-end;padding:0 6px">확인</span></div></div>
<div class="xg-box xg-s xg-m xg-sm" style="position:relative;padding:0"><span class="xg-n" style="position:absolute;left:4px;top:3px;z-index:2">쪽 전체</span><div class="xg-box" style="position:absolute;inset:16px 6px 6px;padding:3px 6px"><span class="xg-r"><b class="xg-sm">새 글 쓰기</b><span class="xg-sp">✕</span></span></div></div>
<div class="xg-box xg-s xg-m xg-sm" style="position:relative;padding:0"><span class="xg-n" style="position:absolute;left:4px;top:3px">일부(패널)</span><div class="xg-box" style="position:absolute;right:0;top:0;bottom:0;width:48%;padding:3px 6px;border-radius:0 8px 8px 0"><span class="xg-r"><b class="xg-sm">상세</b><span class="xg-sp">✕</span></span></div></div>
<div class="xg-box xg-s xg-m xg-sm" style="position:relative;padding:0"><span class="xg-n" style="position:absolute;left:4px;top:3px">단계</span><div class="xg-box xg-col" style="position:absolute;left:14%;top:26%;width:72%;gap:2px;padding:4px 6px"><span class="xg-steps"><b class="xg-on">1</b>─<b>2</b>─<b>3</b></span><span class="xg-r xg-sm"><span>이전</span><span class="xg-sp xg-b xg-pri" style="padding:0 6px">다음</span></span></div></div></div>
<div class="xg-n" style="align-self:flex-start">모두 제목 + 닫기가 늘 보임</div></div>` },

  { key: '기능 저하 Degraded experience', name: '기능 저하', en: 'Degraded experience', frame: 'br',
    desc: '일부 서비스가 멈춰도 쪽 전체를 막지 않고, 안 되는 영역에만 대체 문구를 보여 준다. 나머지 기능은 그대로 쓸 수 있다.',
    prompt: '대시보드에서 「환율」 위젯 서버가 응답하지 않으면 그 카드 안에만 「지금은 환율을 불러올 수 없어요 · 다시 시도」를 보이고 매출·주문 카드는 정상 표시. 쪽 전체 오류 화면으로 바꾸지 않으며, 다시 시도하면 그 카드만 새로 불러옴.',
    html: `<div class="xg-p"><div class="xg-h">대시보드</div><div class="xg-3" style="flex:1;align-items:stretch"><div class="xg-box xg-col"><span class="xg-m xg-sm">오늘 매출</span><span class="xg-h">₩2.4M</span><div class="xg-bar"><i style="width:72%"></i></div><span class="xg-pill xg-gn" style="align-self:flex-start">정상</span></div>
<div class="xg-box xg-col"><span class="xg-m xg-sm">신규 주문</span><span class="xg-h">38건</span><div class="xg-bar"><i style="width:45%"></i></div><span class="xg-pill xg-gn" style="align-self:flex-start">정상</span></div>
<div class="xg-box xg-col xg-ctr" style="border-style:dashed;background:#fffaf0;border-color:#f0c97a"><span class="xg-m xg-sm">환율</span><span class="xg-big" style="font-size:20px">▲</span><span class="xg-sm">지금은 불러올 수 없어요</span><span class="xg-ln xg-sm">다시 시도</span></div></div>
<div class="xg-n" style="align-self:flex-start">고장난 영역만 대체 문구, 나머지는 그대로 사용</div></div>` },

  { key: '기다림 단계 Wait UX', name: '기다림 단계', en: 'Wait UX', frame: 'br',
    desc: '기다리는 시간에 따라 표시를 바꾼다. 아주 짧으면 아무것도 안 띄우고, 조금 길면 스피너, 더 길면 진행 바·스켈레톤·안내 문구로 바꾼다.',
    prompt: '응답 시간대별로 : 0.3초 안은 표시 없음(깜빡임 방지로 0.3초 뒤에 띄우되 띄웠으면 최소 0.5초 유지), 1~3초는 스피너, 3초 이상은 「진행 바 + 무엇을 하는 중인지 문구」, 목록은 스켈레톤. 10초 넘으면 「오래 걸리고 있어요 · 취소」 제공.',
    html: `<div class="xg-p"><div class="xg-h2">시간이 길어질수록 표시가 바뀜</div><div class="xg-3" style="flex:1;align-items:stretch"><div class="xg-box xg-col xg-ctr"><span class="xg-pill xg-bl">0~1초</span><span class="xg-m xg-sm">잠깐 늦게 띄움</span><span class="xg-spin"></span><span class="xg-m xg-sm">스피너</span></div>
<div class="xg-box xg-col"><span class="xg-pill xg-bl" style="align-self:flex-start">1~3초</span><div class="xg-sk"></div><div class="xg-sk xg-w3"></div><div class="xg-sk xg-w2"></div><span class="xg-m xg-sm">스켈레톤</span></div>
<div class="xg-box xg-col"><span class="xg-pill xg-or" style="align-self:flex-start">3초~</span><div class="xg-bar"><i style="width:55%"></i></div><span class="xg-sm">자료를 정리하는 중…</span><span class="xg-ln xg-sm" style="align-self:flex-start">취소</span></div></div>
<div class="xg-r xg-rw"><span class="xg-n">짧으면 아예 안 띄움</span><span class="xg-n">한 번 띄우면 최소 시간 유지</span></div></div>` },

  { key: '쪽 단위 빈 상태 Page empty states', name: '쪽 단위 빈 상태', en: 'Page empty states', frame: 'br',
    desc: '쪽 전체가 비어 있을 때 이유에 따라 다르게 보여 준다. 처음 쓰는 경우, 정보 안내, 권한 없음, 불러오기 실패, 잠긴 기능은 각자 문구와 출구가 다르다.',
    prompt: '빈 상태를 이유별로 : 처음(「첫 프로젝트를 만들어 보세요」+ 만들기 버튼), 조건 결과 없음(「조건을 바꿔 보세요」), 권한 없음(「권한이 필요해요 · 요청하기」), 불러오기 실패(「다시 시도」), 잠긴 기능(이점 한 줄 + 「시작하기」). 같은 빈 그림 하나를 돌려쓰지 않음.',
    html: `<div class="xg-p"><div class="xg-3" style="flex:1;grid-template-rows:1fr 1fr;gap:6px"><div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">처음</span><span class="xg-sm xg-bold">첫 프로젝트를 만들어 보세요</span><span class="xg-b xg-pri xg-sm">만들기</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">결과 없음</span><span class="xg-sm xg-bold">조건에 맞는 항목이 없어요</span><span class="xg-ln xg-sm">조건 지우기</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">권한 없음</span><span class="xg-sm xg-bold">열람 권한이 필요해요</span><span class="xg-b xg-sm">권한 요청</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">불러오기 실패</span><span class="xg-sm xg-bold">목록을 불러오지 못했어요</span><span class="xg-b xg-sm">다시 시도</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">잠긴 기능</span><span class="xg-sm xg-bold">보고서로 한눈에 분석</span><span class="xg-b xg-pri xg-sm">시작하기</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-n">정보 안내</span><span class="xg-sm xg-bold">12/15부터 이용할 수 있어요</span><span class="xg-m xg-sm">출구는 안내 링크</span></div></div></div>` },

  { key: '권한·비활성·읽기 전용 Access and read-only', name: '권한·비활성·읽기 전용', en: 'Access and read-only', frame: 'br',
    desc: '권한이 없을 때는 숨기거나 막거나 이유를 보여 주고, 지금은 못 쓰는 항목은 흐리게, 읽기 전용은 값을 선택·복사만 할 수 있게 구분한다.',
    prompt: '역할별로 : 권한이 없는 「삭제」는 아예 숨기고, 권한은 있으나 조건이 안 맞는 「승인」은 흐리게 표시하며 마우스를 올리면 이유(「결재선이 필요해요」), 보기 전용 칸은 회색 바탕에 글자를 선택·복사할 수 있게 해 줘. 비활성과 읽기 전용을 같은 모양으로 쓰지 않음.',
    html: `<div class="xg-p"><div class="xg-h">구매 요청 #318</div><div class="xg-r"><span class="xg-b xg-pri" style="opacity:.4">승인</span><span class="xg-n">비활성 : 흐리게 + 이유 보임</span></div><div class="xg-box xg-s xg-sm" style="width:150px;background:#2a2f36;color:#fff;border:0;margin-top:-4px">결재선을 먼저 지정해 주세요</div>
<div class="xg-r"><span class="xg-n xg-x">삭제 버튼 : 권한 없음 → 숨김 (자리 없음)</span></div>
<div class="xg-col"><div class="xg-r"><span class="xg-m" style="width:50px">요청자</span><span class="xg-in xg-ro xg-fl" style="user-select:all">문가은</span></div><div class="xg-r"><span class="xg-m" style="width:50px">금액</span><span class="xg-in xg-ro xg-fl">452,000</span><span class="xg-n xg-o">읽기 전용 : 선택·복사 가능</span></div></div>
<div class="xg-box xg-s xg-m xg-sm">비활성 = 지금은 못 누름 · 읽기 전용 = 값은 읽고 복사만 · 숨김 = 권한 없음</div></div>` },

  { key: '새 기능 안내 Feature discovery', name: '새 기능 안내', en: 'Feature discovery', frame: 'br',
    desc: '새 기능은 화면을 막지 않는 말풍선으로 알린다. 막는 안내는 최소로 하고 다시 볼 입구를 남기며, 베타에는 배지와 의견 링크를 붙인다.',
    prompt: '새 「보고서」 메뉴에 파란 점과 말풍선 「새로 생겼어요. 매출을 한눈에 볼 수 있어요 · 알겠어요」(막지 않음, 한 번 보면 다시 안 뜸), 도움말 메뉴에 「새 기능 다시 보기」, 베타 기능에는 「베타」 배지와 「의견 보내기」 링크를 붙여 줘.',
    html: `<div class="xg-p" style="padding:0;flex-direction:row;gap:0"><div class="xg-col" style="width:84px;flex:none;border-right:1px solid var(--l);padding:12px 0;gap:0"><span style="padding:5px 12px" class="xg-m">홈</span><span style="padding:5px 12px" class="xg-m">주문</span><span style="padding:5px 12px;background:#ecf2fe;color:var(--a);font-weight:700;box-shadow:inset 3px 0 var(--a)">보고서 <i class="xg-dot xg-dbl"></i></span><span style="padding:5px 12px;margin-top:auto" class="xg-m">? 도움말</span></div>
<div class="xg-col xg-fl" style="padding:12px;position:relative"><div class="xg-box xg-col" style="position:absolute;left:4px;top:56px;width:150px;box-shadow:0 4px 12px rgba(0,0,0,.18);border-color:var(--a);gap:3px;z-index:2"><b class="xg-sm">새로 생겼어요</b><span class="xg-m xg-sm">매출을 한눈에 볼 수 있어요.</span><span class="xg-ln xg-sm" style="align-self:flex-end">알겠어요</span></div>
<div class="xg-r"><span class="xg-h">보고서</span><span class="xg-pill xg-or">베타</span><span class="xg-ln xg-sm xg-sp">의견 보내기</span></div><div class="xg-sk" style="margin-top:50px"></div><div class="xg-sk xg-w3"></div><span class="xg-n xg-o" style="align-self:flex-start;margin-top:auto">화면은 막지 않음 · 도움말에서 다시 볼 수 있음</span></div></div>` },

  { key: '도움말 단계 Help system', name: '도움말 단계', en: 'Help system', frame: 'br',
    desc: '라벨 옆 작은 정보 링크를 누르면 오른쪽 도움 패널이 열리고, 더 필요하면 문서로 이어진다. 용어 설명, 설정 도움, 참고 자료는 아이콘으로 구분한다.',
    prompt: '입력 항목 라벨 옆 「ⓘ 정보」를 누르면 화면 오른쪽에 도움 패널(제목·짧은 설명·「자세한 문서 보기 ↗」)이 열리고 폼은 그대로 사용 가능. 용어는 점선 밑줄 툴팁, 설정은 ⓘ, 참고 자료는 ▤ 로 모양을 나눠 구분.',
    html: `<div class="xg-p" style="flex-direction:row;gap:0;padding:0"><div class="xg-col xg-fl" style="padding:12px;gap:8px"><div class="xg-h">결제 설정</div><div class="xg-r"><span>정산 주기 <span class="xg-hl" style="color:var(--a)">ⓘ</span></span></div><span class="xg-in">월 1회 ▾</span><div class="xg-r"><span style="border-bottom:1px dotted #666">수수료율</span><span class="xg-m xg-sm">용어 : 점선 밑줄</span></div><span class="xg-in">3.3%</span><div class="xg-r"><span class="xg-ln xg-sm">▤ 가이드 PDF</span><span class="xg-m xg-sm">참고 자료</span></div></div>
<div class="xg-col" style="width:128px;flex:none;border-left:1px solid var(--l);padding:12px;background:#fafbfc"><span class="xg-r"><b>정산 주기</b><span class="xg-sp xg-m">✕</span></span><span class="xg-m xg-sm">매출을 정산해 입금하는 간격이에요. 바꾸면 다음 달부터 적용돼요.</span><span class="xg-ln xg-sm" style="align-self:flex-start">자세한 문서 ↗</span></div></div>` },

  { key: '알림 권한 묻기 Notification permission', name: '알림 권한 묻기', en: 'Notification permission', frame: 'ph',
    desc: '앱을 처음 켜자마자 알림 허용을 묻지 않고, 알림이 도움이 되는 순간(예: 주문 완료 직후)에 이유를 먼저 설명한 뒤 묻는다.',
    prompt: '앱 첫 실행 때는 알림 권한 팝업을 띄우지 말고, 주문을 마친 직후 「배송이 시작되면 알려 드릴까요?」 설명 시트를 먼저 보여 준 뒤 「알림 켜기」를 눌렀을 때만 시스템 권한 창을 띄워 줘. 「나중에」를 누르면 다시 묻지 않고 설정에서 켤 수 있다고 안내.',
    html: `<div class="xg-wph"><span class="xg-steps"><b class="xg-on">✓</b> 주문 완료</span><div class="xg-box xg-col xg-ctr" style="padding:14px"><span class="xg-ico xg-gn" style="width:40px;height:40px;font-size:20px">✓</span><b>주문이 완료됐어요</b><span class="xg-m xg-sm">12월 5일 도착 예정</span></div>
<div class="xg-ov" style="z-index:2"></div><div class="xg-box xg-col" style="position:absolute;left:0;right:0;bottom:0;z-index:3;border-radius:14px 14px 0 0;padding:14px 14px 20px;gap:6px"><b>배송이 시작되면 알려 드릴까요?</b><span class="xg-m xg-sm">출발·도착 소식만 보내고, 광고는 보내지 않아요.</span><button type="button" class="xg-b xg-pri" style="text-align:center;padding:6px" data-act="toast">알림 켜기</button><button type="button" class="xg-b" style="text-align:center;border:0" data-act="close">나중에</button></div><div class="k-toast">알림을 켰어요</div></div>` },

  { key: '모바일 비권장 띠 Mobile not supported', name: '모바일 비권장 띠', en: 'Mobile not supported', frame: 'br',
    desc: '모바일에서 쓰기 어려운 데스크톱 전용 화면에는 그 사실을 화면 위 띠로 알려, 사용자가 컴퓨터로 옮겨 가거나 일부만 쓰게 한다.',
    prompt: '데스크톱 전용 「세부 정산 편집」 화면은 좁은 화면에서 맨 위에 「이 화면은 컴퓨터에서 쓰는 걸 권장해요. 일부 기능이 제한될 수 있어요」 띠를 보이고 「링크 복사」「닫기」를 둬. 화면 자체는 막지 않고 보기·간단 수정은 가능하게 함.',
    html: `<div class="xg-p" style="padding:0;align-items:center"><div style="width:230px;border:1px solid #cdd1d5;border-radius:12px;margin-top:8px;overflow:hidden;background:#fff;flex:1;display:flex;flex-direction:column"><div class="xg-ban xg-wr" style="border-radius:0;flex-direction:column;align-items:flex-start;gap:2px"><span><b>▲</b> 이 화면은 컴퓨터에서 쓰는 걸 권장해요</span><span class="xg-m xg-sm">일부 기능이 제한될 수 있어요</span><span class="xg-r"><span class="xg-ln xg-sm">링크 복사</span><span class="xg-ln xg-sm">닫기</span></span></div>
<div class="xg-col" style="padding:8px 10px"><b>세부 정산 편집</b><div class="xg-t" style="--c:1fr auto"><span>12월 1주</span><span>1,240,000</span></div><div class="xg-t" style="--c:1fr auto"><span>12월 2주</span><span>980,000</span></div><span class="xg-m xg-sm">열이 많은 표는 가로로 밀어 보기</span></div></div></div>` },
  { key: '완료 쪽 Confirmation page', name: '완료 쪽', en: 'Confirmation page', frame: 'br',
    desc: '신청·결제·업무 처리가 끝난 뒤 보이는 쪽이다. 끝났다는 말, 참조번호, 다음에 일어날 일, 다음 할 일 버튼, 제출 내용 사본을 한자리에 담는다.',
    prompt: '신청을 마치면 완료 쪽으로 이동해 큰 제목 「신청이 접수됐어요」와 참조번호 「REQ-20261203-0042」, 「다음에 일어날 일」(담당자 확인 후 영업일 3일 안에 문자 안내), 「제출 내용 인쇄·저장」 링크, 주 버튼 「목록으로」를 보여 줘. 새로고침해도 중복 접수되지 않게 함.',
    html: `<div class="xg-p"><div class="xg-ban ok xg-col" style="gap:3px;padding:10px"><span class="xg-h">✓ 신청이 접수됐어요</span><span>참조번호 <b>REQ-20261203-0042</b></span></div>
<div class="xg-col"><span class="xg-h2">다음에 일어날 일</span><span class="xg-m">담당자가 확인한 뒤 영업일 3일 안에 문자로 알려 드려요.</span></div>
<div class="xg-box xg-col xg-s"><span class="xg-h2">제출한 내용</span><span class="xg-m xg-sm">신청 종류 : 휴직 · 기간 : 2026-01-05 ~ 03-31</span><span class="xg-ln xg-sm" style="align-self:flex-start">인쇄 · 저장</span></div>
<div class="xg-r" style="margin-top:auto"><span class="xg-b xg-pri">목록으로</span><span class="xg-ln">새 신청하기</span></div></div>` },

  { key: '결과 쪽 Result page', name: '결과 쪽', en: 'Result page', frame: 'br',
    desc: '처리 결과를 쪽 하나로 보여 주는 공통 틀이다. 아이콘, 제목, 설명, 주 버튼, 보조 버튼 순서이며 성공과 실패가 같은 틀을 쓴다.',
    prompt: '결과 쪽을 가운데 정렬 한 틀로 만들어 줘 : 큰 아이콘(성공 ✓ 초록 / 실패 ✕ 빨강), 제목, 한두 줄 설명, 주 버튼 하나, 보조 버튼(링크) 하나. 성공은 「확인」, 실패는 「다시 시도」가 주 버튼이고 같은 위치·크기를 사용.',
    html: `<div class="xg-p"><div class="xg-2" style="flex:1"><div class="xg-box xg-col xg-ctr"><span class="xg-ico xg-gn" style="width:40px;height:40px;font-size:22px">✓</span><b>결제가 끝났어요</b><span class="xg-m xg-sm">영수증을 메일로 보냈어요.</span><span class="xg-b xg-pri xg-sm">주문 확인</span><span class="xg-ln xg-sm">쇼핑 계속하기</span></div>
<div class="xg-box xg-col xg-ctr"><span class="xg-ico xg-rd" style="width:40px;height:40px;font-size:22px">✕</span><b>결제하지 못했어요</b><span class="xg-m xg-sm">카드 한도를 확인해 주세요.</span><span class="xg-b xg-pri xg-sm">다시 시도</span><span class="xg-ln xg-sm">다른 카드로 결제</span></div></div>
<div class="xg-r xg-rw" style="justify-content:center"><span class="xg-n">아이콘</span><span class="xg-arrow">→</span><span class="xg-n">제목</span><span class="xg-arrow">→</span><span class="xg-n">설명</span><span class="xg-arrow">→</span><span class="xg-n">주 버튼</span><span class="xg-arrow">→</span><span class="xg-n">보조</span></div></div>` },

  { key: '작업 전 안내 Before the task', name: '작업 전 안내', en: 'Before the task', frame: 'br',
    desc: '업무 흐름을 시작하기 전에 준비물과 걸리는 시간을 먼저 알려 준다. 중간에 서류를 찾으러 가거나 포기하는 일을 줄인다.',
    prompt: '「사업자 등록 신청」 시작 쪽에 제목, 「걸리는 시간 약 10분」, 「준비물」 체크 목록(사업자등록증 사본, 통장 사본, 대표자 신분 확인), 「저장하고 나중에 이어서 하기 가능」 안내와 「시작하기」 버튼을 둬. 준비물은 체크해도 시작에 영향 없음.',
    html: `<div class="xg-p"><div class="xg-h">사업자 등록 신청</div><div class="xg-r"><span class="xg-pill xg-bl">⏱ 약 10분</span><span class="xg-pill">총 4단계</span></div>
<div class="xg-box xg-col"><span class="xg-h2">시작하기 전에 준비하세요</span><span><span class="xg-ck xg-on"></span> 사업자등록증 사본</span><span><span class="xg-ck xg-on"></span> 통장 사본</span><span><span class="xg-ck"></span> 대표자 신분 확인 자료</span></div>
<div class="xg-ban"><b>ⓘ</b>중간에 저장하고 나중에 이어서 할 수 있어요</div>
<div class="xg-r" style="margin-top:auto"><span class="xg-b xg-pri">시작하기</span><span class="xg-ln">나중에 하기</span></div></div>` },

  { key: '상태별 오류 쪽 Error pages by status', name: '상태별 오류 쪽', en: 'Error pages by status', frame: 'br',
    desc: '오류 종류마다 문구와 출구를 다르게 한다. 404는 홈·검색, 401·403은 로그인·권한 요청, 500은 사용자 탓이 아님과 연락처를 알려 준다.',
    prompt: '404 쪽은 「페이지를 찾을 수 없어요」+「홈으로」「검색」(사과문 길게 쓰지 않음), 403 쪽은 「이 쪽을 볼 권한이 없어요」+「권한 요청」「다른 계정으로 로그인」, 500 쪽은 「문제가 생겼어요. 잘못이 아니에요. 입력한 내용은 저장됐어요」+ 연락처. 오류 번호는 작게.',
    html: `<div class="xg-p"><div class="xg-3" style="flex:1;align-items:stretch"><div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-big">404</span><b class="xg-sm">페이지를 찾을 수 없어요</b><span class="xg-b xg-pri xg-sm">홈으로</span><span class="xg-ln xg-sm">검색하기</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-big">403</span><b class="xg-sm">볼 권한이 없어요</b><span class="xg-b xg-pri xg-sm">권한 요청</span><span class="xg-ln xg-sm">다른 계정 로그인</span></div>
<div class="xg-box xg-col xg-ctr xg-gap4"><span class="xg-big">500</span><b class="xg-sm">문제가 생겼어요</b><span class="xg-m xg-sm">잘못이 아니에요. 입력한 내용은 저장됐어요.</span><span class="xg-ln xg-sm">문의 1588-0000</span></div></div>
<div class="xg-n" style="align-self:flex-start">오류마다 출구가 다름 : 홈·검색 / 로그인·권한 / 연락처</div></div>` },

  { key: '서비스 중단 503', name: '서비스 중단 503', en: 'Service unavailable', frame: 'br',
    desc: '점검이나 장애로 서비스를 잠시 못 쓸 때 보이는 쪽이다. 언제 다시 되는지와 그동안 쓸 수 있는 대체 수단을 알려 준다.',
    prompt: '점검 중 쪽에 「서비스를 잠시 쓸 수 없어요」, 「12월 10일 오전 6시에 다시 이용할 수 있어요」, 대체 수단(「급한 문의는 전화 1588-0000」, 「신청서 양식은 내려받아 메일 제출」)을 보여 줘. 원인을 길게 설명하지 않고 새로고침 안내는 한 줄.',
    html: `<div class="xg-p xg-ctr" style="gap:8px"><span class="xg-ico xg-or" style="width:40px;height:40px;font-size:22px">⚙</span><span class="xg-h">서비스를 잠시 쓸 수 없어요</span>
<div class="xg-box xg-col" style="width:230px"><span class="xg-m xg-sm">다시 이용 가능</span><b>12월 10일 오전 6시</b></div>
<div class="xg-box xg-col xg-s" style="width:230px;text-align:left"><span class="xg-h2">그동안 이렇게 하세요</span><span class="xg-sm">· 급한 문의 : 전화 1588-0000</span><span class="xg-sm">· 신청서 양식을 내려받아 메일로 제출</span></div>
<span class="xg-m xg-sm">시간이 지난 뒤 이 쪽을 새로고침해 주세요</span></div>` },

  { key: '로그인 쪽 Sign-in page', name: '로그인 쪽', en: 'Sign-in page', frame: 'br',
    desc: '통합 로그인 버튼과 아이디·비밀번호를 한 화면에 두거나, 아이디를 먼저 받고 다음 단계에서 비밀번호나 통합 인증으로 넘긴다.',
    prompt: '로그인 쪽을 두 방식으로 보여 줘 : ① 위에 「회사 계정으로 로그인」 버튼, 구분선 「또는」, 아래 아이디·비밀번호 한 화면, ② 아이디만 입력하고 「다음」을 누르면 다음 화면에서 비밀번호(또는 회사 인증으로 이동). 비밀번호 보이기 토글과 「비밀번호를 잊었어요」 링크.',
    html: `<div class="xg-p"><div class="xg-2" style="flex:1"><div class="xg-box xg-col"><span class="xg-n">① 한 화면</span><b>로그인</b><span class="xg-b xg-pri" style="text-align:center">회사 계정으로 로그인</span><span class="xg-m xg-sm" style="text-align:center">── 또는 ──</span><span class="xg-in">아이디</span><span class="xg-in">비밀번호 &nbsp;&nbsp;&nbsp;&nbsp;👁</span><span class="xg-b xg-pri" style="text-align:center">로그인</span><span class="xg-ln xg-sm" style="align-self:flex-start">비밀번호를 잊었어요</span></div>
<div class="xg-box xg-col"><span class="xg-n">② 아이디 먼저</span><b>로그인</b><span class="xg-in xg-fc">sun@company.kr</span><span class="xg-b xg-pri" style="text-align:center">다음</span><span class="xg-arrow" style="text-align:center">↓</span><span class="xg-box xg-s xg-sm xg-m">다음 단계 : 비밀번호 입력 또는 회사 인증으로 이동</span><span class="xg-ln xg-sm" style="align-self:flex-start">다른 계정으로</span></div></div></div>` },

  { key: '회사 고르기 Account selection', name: '회사 고르기', en: 'Account selection', frame: 'br',
    desc: '여러 회사에 속한 사용자가 로그인한 뒤 들어갈 회사를 하나 고르는 쪽이다. 마지막에 쓴 회사를 위에 두면 빠르다.',
    prompt: '로그인 직후 「어느 회사로 들어갈까요?」 화면에 소속 회사 카드 목록(회사명·내 역할·마지막 접속), 마지막으로 쓴 회사는 맨 위에 「최근」 표시. 한 곳에만 속하면 이 화면을 건너뛰고, 들어간 뒤 머리의 회사 이름에서 다시 바꿀 수 있게 함.',
    html: `<div class="xg-p xg-ctr" style="gap:8px"><span class="xg-h">어느 회사로 들어갈까요?</span><span class="xg-m xg-sm">김하늘 님은 3개 회사에 속해 있어요</span>
<div class="xg-col" style="width:250px;text-align:left"><div class="xg-box xg-r" style="border-color:var(--a);background:#f4f8ff"><span class="xg-ico xg-bl" style="border-radius:8px">한</span><span class="xg-col xg-fl" style="gap:0"><b>한빛상사</b><span class="xg-m xg-sm">관리자 · 오늘 접속</span></span><span class="xg-pill xg-bl">최근</span></div>
<div class="xg-box xg-r"><span class="xg-ico xg-or" style="border-radius:8px">누</span><span class="xg-col xg-fl" style="gap:0"><b>누리유통</b><span class="xg-m xg-sm">구성원 · 11/28 접속</span></span><span class="xg-m">›</span></div>
<div class="xg-box xg-r"><span class="xg-ico xg-gn" style="border-radius:8px">가</span><span class="xg-col xg-fl" style="gap:0"><b>가온물산</b><span class="xg-m xg-sm">구성원 · 10/02 접속</span></span><span class="xg-m">›</span></div></div>
<span class="xg-n">들어간 뒤에도 머리에서 회사 바꾸기 가능</span></div>` },

  { key: '쿠키 설정 쪽 Cookies page', name: '쿠키 설정 쪽', en: 'Cookies page', frame: 'br',
    desc: '사이트가 쓰는 쿠키를 종류별로 설명하고, 꼭 필요한 것 외에는 사용자가 허용·거부를 정하게 한다. 저장하면 선택이 기록된다.',
    prompt: '쿠키 설정 쪽에 종류 3가지(꼭 필요한 쿠키-항상 켜짐 잠금, 분석 쿠키, 광고 쿠키)를 각각 설명하고 스위치로 허용·거부를 고르게 해 줘. 분석·광고는 기본 꺼짐, 아래 「설정 저장」 버튼, 저장 후 「쿠키 설정을 저장했어요」 알림. 동의를 거부해도 서비스는 사용 가능.',
    html: `<div class="xg-p"><div class="xg-h">쿠키 설정</div><span class="xg-m xg-sm">사이트가 쓰는 쿠키 종류를 확인하고 허용 여부를 정하세요.</span>
<div class="xg-box xg-r"><span class="xg-col xg-fl" style="gap:0"><b>꼭 필요한 쿠키</b><span class="xg-m xg-sm">로그인 유지 · 보안</span></span><span class="xg-m xg-sm">항상 켜짐 🔒</span></div>
<div class="xg-box xg-r"><span class="xg-col xg-fl" style="gap:0"><b>분석 쿠키</b><span class="xg-m xg-sm">이용 현황을 통계로 집계</span></span><span class="xg-sw"></span><span class="xg-m xg-sm">꺼짐</span></div>
<div class="xg-box xg-r"><span class="xg-col xg-fl" style="gap:0"><b>광고 쿠키</b><span class="xg-m xg-sm">관심사에 맞는 광고 표시</span></span><span class="xg-sw"></span><span class="xg-m xg-sm">꺼짐</span></div>
<div class="xg-r" style="margin-top:auto"><span class="xg-b xg-pri">설정 저장</span><span class="xg-n xg-o">선택 기본값 : 꺼짐</span></div></div>` },

  { key: '연락처 쪽 Contact page', name: '연락처 쪽', en: 'Contact page', frame: 'br',
    desc: '문의 수단을 한곳에 모아 전화번호, 운영 시간, 통화 요금, 평균 대기 시간까지 미리 알려 준다. 전화하기 전에 판단할 수 있다.',
    prompt: '연락처 쪽에 수단별 카드 3개(전화·메일·채팅)를 두고, 전화 카드에는 번호, 운영 시간(평일 09:00~18:00, 점심 12~13시 제외), 요금(통화료 무료·시내 통화료만), 평균 대기 약 5분을 적어 줘. 공휴일 운영 여부도 한 줄.',
    html: `<div class="xg-p"><div class="xg-h">문의하기</div><div class="xg-box xg-col"><span class="xg-h2">☎ 전화</span><b style="font-size:15px">1588-0000</b><div class="xg-t" style="--c:70px 1fr;border:0;padding:1px 0"><span class="xg-m">운영 시간</span><span>평일 09:00~18:00 (12~13시 제외)</span></div><div class="xg-t" style="--c:70px 1fr;border:0;padding:1px 0"><span class="xg-m">요금</span><span>시내 통화료만 부과</span></div><div class="xg-t" style="--c:70px 1fr;border:0;padding:1px 0"><span class="xg-m">대기 시간</span><span>평균 약 5분</span></div><span class="xg-m xg-sm">공휴일은 운영하지 않아요</span></div>
<div class="xg-2"><div class="xg-box xg-col xg-gap4"><span class="xg-h2">✉ 메일</span><span class="xg-m xg-sm">help@example.kr<br>영업일 2일 안에 답변</span></div><div class="xg-box xg-col xg-gap4"><span class="xg-h2">💬 채팅</span><span class="xg-m xg-sm">평일 10~17시<br>평균 대기 1분</span></div></div></div>` },

  { key: '빠르게 나가기 Exit quickly', name: '빠르게 나가기', en: 'Exit quickly', frame: 'br',
    desc: '위험한 상황의 사람이 한 번만 눌러 바로 안전한 다른 사이트로 떠나게 하는 버튼이다. 방문 기록을 지우는 방법도 함께 안내한다.',
    prompt: '민감한 지원 서비스의 모든 쪽 위에 고정된 눈에 띄는 「빠르게 나가기 ✕」 버튼을 둬(스크롤해도 항상 보임, Esc 세 번도 동일). 누르면 현재 쪽을 바로 닫고 날씨 같은 일반 사이트로 이동하며, 쪽 아래에는 「방문 기록 지우는 방법」 안내를 둠.',
    html: `<div class="xg-p" style="padding:0"><div class="xg-r" style="padding:6px 12px;background:#fff6e5;border-bottom:1px solid #f0c97a"><span class="xg-sm xg-m">이 쪽을 빨리 떠나야 한다면</span><span class="xg-b xg-dg xg-sp xg-hl">빠르게 나가기 ✕</span></div>
<div class="xg-col" style="padding:10px 14px;gap:7px"><b class="xg-h">도움을 받을 수 있어요</b><span class="xg-m xg-sm">상담은 비밀이 지켜지고 24시간 연결돼요.</span><div class="xg-box xg-col"><span class="xg-h2">상담 전화 1366</span><span class="xg-m xg-sm">언제든 전화할 수 있어요</span></div>
<div class="xg-r"><span class="xg-n">버튼은 스크롤해도 고정</span><span class="xg-arrow">→</span><span class="xg-pill xg-bl">일반 사이트로 이동</span></div>
<div class="xg-box xg-s xg-m xg-sm">흔적이 남지 않게 방문 기록 지우는 방법을 보려면 여기 ›</div></div></div>` },

  { key: '실행 화면 Launch screen', name: '실행 화면', en: 'Launch screen', frame: 'ph',
    desc: '앱을 켤 때 첫 화면의 빈 틀처럼 그려 곧바로 이어지는 것처럼 보이게 한다. 광고나 로고만 길게 보이는 화면은 쓰지 않는다.',
    prompt: '앱 실행 화면은 로고나 광고 없이 첫 화면(홈)의 머리 줄·탭 막대 모양만 옅은 회색 틀로 먼저 그려, 데이터가 준비되면 같은 자리에 내용이 채워지게 해 줘. 문구·설명을 넣지 않고 불필요하게 오래 붙잡지 않음.',
    html: `<div class="xg-wph" style="gap:10px"><div class="xg-r"><div class="xg-sk" style="width:90px;height:14px"></div><div class="xg-sk" style="width:24px;height:24px;border-radius:50%;margin-left:auto"></div></div><div class="xg-sk" style="height:78px;border-radius:10px"></div><div class="xg-r"><div class="xg-sk" style="flex:1;height:50px;border-radius:8px"></div><div class="xg-sk" style="flex:1;height:50px;border-radius:8px"></div></div><div class="xg-sk xg-w3"></div><div class="xg-sk xg-w2"></div><div class="xg-sk xg-w3"></div>
<div class="xg-r" style="margin-top:auto;justify-content:space-around;border-top:1px solid var(--l);padding-top:8px"><div class="xg-sk" style="width:26px;height:26px;border-radius:50%"></div><div class="xg-sk" style="width:26px;height:26px;border-radius:50%"></div><div class="xg-sk" style="width:26px;height:26px;border-radius:50%"></div><div class="xg-sk" style="width:26px;height:26px;border-radius:50%"></div></div>
<span class="xg-n" style="align-self:center">첫 화면 틀과 같은 모양 · 로고·광고 없음</span></div>` },

  { key: '머리 요소 쌓기 Navigate a service', name: '머리 요소 쌓기', en: 'Navigate a service', frame: 'br',
    desc: '화면 위에 쌓는 요소는 범위가 넓은 것부터 위에 둔다. 전체 공통 띠, 서비스 공통 머리, 쪽별 이동 요소 순서이며 모든 쪽에서 같은 순서를 지킨다.',
    prompt: '화면 위쪽에 ① 전체 공통(언어·안내 띠), ② 서비스 공통(서비스 이름·주 메뉴·로그인), ③ 쪽별(경로 표시·쪽 제목) 순서로 쌓아 줘. 순서를 쪽마다 바꾸지 않고 현재 위치는 주 메뉴 강조와 경로로 표시.',
    html: `<div class="xg-p" style="padding:0;gap:0"><div class="xg-r" style="background:var(--s);padding:3px 14px;font-size:10.5px"><span class="xg-m">전체 공통 : 안내 띠</span><span class="xg-sp xg-m">한국어 ▾</span></div>
<div class="xg-r" style="padding:6px 14px;border-bottom:1px solid var(--l);gap:12px"><b style="color:var(--a)">마이서비스</b><span style="color:var(--a);font-weight:700;box-shadow:inset 0 -2px var(--a);padding:2px 0">신청</span><span class="xg-m">내역</span><span class="xg-m">안내</span><span class="xg-sp xg-m xg-sm">로그인</span></div>
<span class="xg-n" style="margin:4px 14px 0;align-self:flex-start">서비스 공통 : 이름 · 주 메뉴</span>
<div class="xg-col" style="padding:6px 14px;gap:4px"><span class="xg-m xg-sm">홈 › 신청 › <b>휴가 신청</b></span><span class="xg-n" style="align-self:flex-start">쪽별 : 경로 · 쪽 제목</span><b class="xg-h">휴가 신청</b><div class="xg-sk"></div><div class="xg-sk xg-w3"></div></div>
<div class="xg-r xg-rw" style="padding:0 14px"><span class="xg-pill xg-bl">① 넓은 범위</span><span class="xg-arrow">↓</span><span class="xg-pill xg-bl">② 서비스</span><span class="xg-arrow">↓</span><span class="xg-pill xg-bl">③ 쪽</span></div></div>` }
);
