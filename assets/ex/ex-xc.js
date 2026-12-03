/* 사전 예시 카드 — §8 데이터 보여주기, §10 화면 상태 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '리스트 List', name: '리스트', en: 'List', frame: 'ph',
    desc: '같은 모양의 줄을 위에서 아래로 쭉 쌓은 목록. 한 줄에 아이콘·제목·부가 설명·오른쪽 값이 가지런히 놓인다.',
    prompt: '「최근 거래」 화면에 리스트: 한 줄 높이 52px, 왼쪽 원형 아이콘 32px, 가운데 제목+보조 글자 한 줄, 오른쪽 금액. 줄 사이 1px 구분선, 줄 전체가 눌림 영역. 격자(바둑판) 배치로는 바꾸지 않는다.',
    html: `<div class="xc-bar">최근 거래</div>
<div class="xc-li"><span class="xc-ic">☕</span><span class="xc-tx"><b>카페 모리</b><span>오늘 09:12 · 카드</span></span><span class="xc-end xc-b">-4,500원</span></div>
<div class="xc-li"><span class="xc-ic">🚌</span><span class="xc-tx"><b>교통카드 충전</b><span>어제 18:40 · 계좌</span></span><span class="xc-end xc-b">-20,000원</span></div>
<div class="xc-li"><span class="xc-ic">₩</span><span class="xc-tx"><b>월급</b><span>12.01 · 입금</span></span><span class="xc-end xc-b xc-a">+2,800,000원</span></div>
<div class="xc-cmp"><div class="xc-cell"><div class="xc-hd">리스트 = 줄</div><div class="xc-mini-li"><i></i><i></i><i></i></div></div><div class="xc-cell"><div class="xc-hd">그리드 = 바둑판</div><div class="xc-mini-gr"><i></i><i></i><i></i><i></i></div></div></div>` },

  { key: '데이터 그리드 Data grid', name: '데이터 그리드', en: 'Data grid', frame: 'br',
    desc: '행과 열로 많은 숫자를 비교하는 표. 머리글과 첫 열은 고정하고, 아래에 합계 줄을 두며, 열이 넓으면 옆으로 민다.',
    prompt: '「매출 전표」 표를 데이터 그리드로: 머리글 행 고정, 첫 열(전표번호) 고정, 금액 열은 오른쪽 정렬, 머리글 클릭 시 정렬(▲▼), 맨 아래 합계 행 고정, 폭이 넘치면 표 안에서만 가로 스크롤. 페이지 전체가 옆으로 밀리게 하지 않는다.',
    html: `<div class="xc-pad xc-tight"><div class="xc-row"><span class="xc-b">매출 전표</span><span class="xc-mut">12월 · 5건</span></div>
<div class="xc-scrl"><table class="xc-tb"><thead><tr><th class="xc-fixc">전표번호</th><th>일자 ▲</th><th>거래처</th><th class="xc-n">공급가액</th><th class="xc-n">세액</th><th class="xc-n">합계</th><th>상태</th></tr></thead>
<tbody><tr><td class="xc-fixc">S-0412</td><td>12.01</td><td>한빛상사</td><td class="xc-n">1,200,000</td><td class="xc-n">120,000</td><td class="xc-n">1,320,000</td><td>승인</td></tr>
<tr><td class="xc-fixc">S-0413</td><td>12.02</td><td>다온물산</td><td class="xc-n">450,000</td><td class="xc-n">45,000</td><td class="xc-n">495,000</td><td>승인</td></tr>
<tr><td class="xc-fixc">S-0414</td><td>12.02</td><td>새봄식품</td><td class="xc-n">980,000</td><td class="xc-n">98,000</td><td class="xc-n">1,078,000</td><td>작성중</td></tr>
<tr><td class="xc-fixc">S-0415</td><td>12.03</td><td>미르전자</td><td class="xc-n">2,300,000</td><td class="xc-n">230,000</td><td class="xc-n">2,530,000</td><td>승인</td></tr></tbody>
<tfoot><tr><td class="xc-fixc">합계</td><td></td><td></td><td class="xc-n">4,930,000</td><td class="xc-n">493,000</td><td class="xc-n">5,423,000</td><td></td></tr></tfoot></table></div>
<div class="xc-row"><span class="xc-note">머리글·첫 열·합계는 고정, 가운데만 옆으로 스크롤 →</span></div></div>` },

  { key: '트리 그리드 Tree grid', name: '트리 그리드', en: 'Tree grid', frame: 'br',
    desc: '표 형태인데 첫 칸이 계층 구조다. 들여쓰기와 ▸▾ 로 하위 항목을 접고 펼치며, 나머지 칸에는 합산 숫자가 나란히 보인다.',
    prompt: '「계정과목별 예산」 표를 트리 그리드로: 첫 칸에 ▸/▾ 토글과 단계별 14px 들여쓰기, 상위 행은 굵게 하위 합계를 표시, 토글 또는 행 클릭으로 접기·펼치기, 키보드 ←→ 로 접기·펼치기.',
    html: `<div class="xc-pad xc-tight"><div class="xc-scrl"><table class="xc-tb xc-tr"><thead><tr><th>항목</th><th class="xc-n">예산</th><th class="xc-n">집행</th></tr></thead><tbody>
<tr><td class="xc-b"><span class="xc-tg">▾</span>인건비</td><td class="xc-n xc-b">8,000</td><td class="xc-n xc-b">6,500</td></tr>
<tr><td class="xc-ind2"><span class="xc-tg"></span>급여</td><td class="xc-n">6,000</td><td class="xc-n">5,000</td></tr>
<tr><td class="xc-ind2"><span class="xc-tg"></span>복리후생</td><td class="xc-n">2,000</td><td class="xc-n">1,500</td></tr>
<tr><td class="xc-b"><span class="xc-tg">▾</span>운영비</td><td class="xc-n xc-b">3,500</td><td class="xc-n xc-b">2,100</td></tr>
<tr><td class="xc-ind2"><span class="xc-tg">▸</span>임차료</td><td class="xc-n">2,000</td><td class="xc-n">1,400</td></tr>
<tr><td class="xc-ind3"><span class="xc-tg"></span>본사</td><td class="xc-n">1,200</td><td class="xc-n">900</td></tr>
<tr><td class="xc-b"><span class="xc-tg">▸</span>마케팅비</td><td class="xc-n xc-b">1,500</td><td class="xc-n xc-b">700</td></tr></tbody></table></div>
<span class="xc-note xc-up">▸ 접힘 / ▾ 펼침 · 단계마다 들여쓰기 (단위: 천원)</span></div>` },

  { key: '카드 Card', name: '카드', en: 'Card', frame: 'ph',
    desc: '사진·제목·설명·버튼을 테두리와 그림자로 한 덩어리로 묶은 것. 덩어리 하나가 하나의 대상(상품·글·사람)을 뜻한다.',
    prompt: '상품 목록에 카드: 위 이미지(높이 70px), 아래 제목·가격·한 줄 설명, 모서리 12px, 옅은 그림자, 카드 전체가 하나의 눌림 영역. 카드 안에서 버튼은 하나만 둔다.',
    html: `<div class="xc-bar">공방 클래스</div><div class="xc-pad">
<div class="xc-card"><div class="xc-img">◧</div><div class="xc-bd"><b>도자기 원데이 클래스</b><span>토요일 14:00 · 2시간</span></div><div class="xc-bd" style="display:flex;justify-content:space-between;align-items:center;padding-top:0"><b class="xc-a">35,000원</b><span class="xc-btn xc-sm">신청</span></div></div>
<div class="xc-card"><div class="xc-bd"><b>가죽 지갑 만들기</b><span>일요일 10:00 · 3시간</span></div></div>
<span class="xc-note">줄(리스트)과 달리 덩어리마다 테두리·그림자</span></div>` },

  { key: '오버레이 카드 Overlay card', name: '오버레이 카드', en: 'Overlay card', frame: 'ph',
    desc: '사진 한 장을 카드 전체 배경으로 깔고 글자를 그 위에 얹은 카드. 읽히도록 사진 아래쪽에 어두운 그라데이션을 깐다.',
    prompt: '추천 코너에 오버레이 카드: 배경 이미지 꽉 채움(높이 120px), 아래 60%에 검정 투명 그라데이션, 흰 제목 13px 굵게 + 보조 글자 한 줄, 왼쪽 위 작은 라벨. 글자는 사진 위에서도 대비 4.5:1 이상.',
    html: `<div class="xc-bar">이번 주 추천</div><div class="xc-pad">
<div class="xc-ov"><span class="xc-pill">NEW</span><div class="xc-cap"><b>겨울 제주 3박 4일</b><span>항공+숙소 · 1인 389,000원~</span></div></div>
<div class="xc-ov xc-warm"><span class="xc-pill">인기</span><div class="xc-cap"><b>따뜻한 온천 여행</b><span>주말 한정 특가</span></div></div>
<span class="xc-note">사진 위 글자 + 아래쪽 어두운 그라데이션</span></div>` },

  { key: '펼침 카드 Expandable card', name: '펼침 카드', en: 'Expandable card', frame: 'ph',
    desc: '제목 줄만 보이다가 누르면 아래로 상세 내용이 쭉 열리는 카드. 다시 누르면 접힌다.',
    prompt: '자주 묻는 질문 카드를 펼침 카드로: 제목 줄 전체가 버튼, 오른쪽 ⌄ 화살표(열리면 180° 회전), 열릴 때 높이 0.3초 전환, 열린 카드는 테두리를 강조색으로. aria-expanded 를 같이 바꾼다.',
    html: `<div class="xc-bar">환불 안내</div><div class="xc-pad">
<button type="button" class="xc-ex on" data-act="toggle"><span class="xc-top"><b>환불은 언제 되나요?</b><i>⌄</i></span><span class="xc-more">결제 취소 후 영업일 기준 3~5일 안에 처음 결제한 수단으로 돌아갑니다.</span></button>
<button type="button" class="xc-ex" data-act="toggle"><span class="xc-top"><b>부분 취소도 되나요?</b><i>⌄</i></span><span class="xc-more">주문 상세에서 상품별로 선택해 취소할 수 있습니다. 배송 시작 후에는 반품으로 진행됩니다.</span></button>
<button type="button" class="xc-ex" data-act="toggle"><span class="xc-top"><b>영수증은 어디서 받나요?</b><i>⌄</i></span><span class="xc-more">마이페이지의 결제 내역에서 내려받습니다.</span></button>
<span class="xc-mut">제목 줄을 눌러 보세요</span></div>` },

  { key: '스와이프 카드 Swipe card', name: '스와이프 카드', en: 'Swipe card', frame: 'ph',
    desc: '카드가 한 장씩 가운데에 놓이고, 손가락으로 좌우로 밀면 다음 카드가 넘어온다. 옆 카드가 살짝 보여 넘길 수 있음을 알려 준다.',
    prompt: '혜택 안내를 스와이프 카드 묶음으로: 카드 폭 132px, 현재 카드 가운데·양옆 카드는 작게 일부 노출, 아래에 현재 위치 점 표시, 밀면 스냅. 화살표 버튼도 함께 두어 밀기 못 하는 사용자를 돕는다.',
    html: `<div class="xc-bar">이달의 혜택 <span class="xc-sp"></span><small>2 / 4</small></div><div class="xc-pad"><div class="xc-swp">
<div class="xc-sc xc-s0"><b>신규 가입</b><span>첫 달 무료</span></div>
<div class="xc-sc xc-s1"><b>친구 초대</b><span>초대마다 포인트 3,000P 적립</span><br><span class="xc-btn xc-sm" style="margin-top:12px">자세히</span></div>
<div class="xc-sc xc-s2"><b>생일 쿠폰</b><span>10% 할인</span></div>
<span class="xc-hand">👈</span></div>
<div class="xc-dots"><i></i><i class="xc-on"></i><i></i><i></i></div>
<span class="xc-note">좌우로 밀면 다음 카드. 옆 카드가 살짝 보임</span></div>` },

  { key: '뒤집는 카드 Flip card', name: '뒤집는 카드', en: 'Flip card', frame: 'ph',
    desc: '카드를 누르면 뒤집혀서 뒷면 내용이 나오는 카드. 앞면은 질문·제목, 뒷면은 답·상세를 둔다. 단어 암기나 간단한 퀴즈에 어울린다.',
    prompt: '단어 암기 화면에 뒤집는 카드: 앞면에 영어 단어, 뒷면에 뜻과 예문, 누르면 Y축으로 0.5초 회전. 뒷면에서 한 번 더 누르면 앞면으로. 모션 줄이기 설정이면 회전 대신 즉시 전환.',
    html: `<div class="xc-bar">오늘의 단어 <span class="xc-sp"></span><small>3 / 10</small></div><div class="xc-pad">
<button type="button" class="xc-flip on" data-act="toggle"><span class="xc-in"><span class="xc-f">reliable<small>눌러서 뜻 보기</small></span><span class="xc-bk"><b>믿을 수 있는</b><small>He is a reliable partner.</small></span></span></button>
<button type="button" class="xc-flip" data-act="toggle"><span class="xc-in"><span class="xc-f">deadline<small>눌러서 뜻 보기</small></span><span class="xc-bk"><b>마감 기한</b><small>The deadline is Friday.</small></span></span></button>
<span class="xc-mut">카드를 눌러 앞뒤를 바꿔 보세요</span></div>` },

  { key: '가로 스크롤 목록 Horizontal scroll', name: '가로 스크롤 목록', en: 'Horizontal scroll list', frame: 'ph',
    desc: '카드를 한 줄로 늘어놓고 옆으로 밀어 보는 목록. 오른쪽 카드가 반쯤 잘려 보이면 더 있다는 뜻이다.',
    prompt: '홈의 「이어서 보기」를 가로 스크롤 목록으로: 카드 폭 96px, 간격 8px, 왼쪽 여백 16px, 마지막 카드 오른쪽이 화면 밖으로 살짝 잘려 보이게, 스크롤 스냅, 스크롤바 숨김. 세로 스크롤과 겹치지 않게 한 줄만.',
    html: `<div class="xc-bar">홈</div><div class="xc-pad" style="padding-left:0;padding-right:0">
<div class="xc-row" style="padding:0 12px"><b>이어서 보기</b><span class="xc-sp" style="flex:1"></span><span class="xc-mut">전체 ›</span></div>
<div class="xc-hs"><div class="xc-hc"><div class="xc-img"></div><div><b>디자인 기초</b>12강 중 4강</div></div><div class="xc-hc"><div class="xc-img"></div><div><b>엑셀 활용</b>8강 중 1강</div></div><div class="xc-hc"><div class="xc-img"></div><div><b>회계 입문</b>20강 중 9강</div></div><div class="xc-hc"><div class="xc-img"></div><div><b>글쓰기</b>6강 중 2강</div></div><span class="xc-peek"></span></div>
<div class="xc-arrow">옆으로 밀기 →</div>
<div class="xc-row" style="padding:0 12px"><b>새로 올라온 강의</b></div><div class="xc-hs"><div class="xc-hc"><div class="xc-img"></div><div><b>사진 촬영</b>신규</div></div><div class="xc-hc"><div class="xc-img"></div><div><b>영상 편집</b>신규</div></div><div class="xc-hc"><div class="xc-img"></div><div><b>작곡</b>신규</div></div><span class="xc-peek"></span></div></div>` },

  { key: '썸네일 Thumbnail', name: '썸네일', en: 'Thumbnail', frame: 'br',
    desc: '문서·영상·사진을 작게 줄인 미리보기 그림. 파일 이름만 보는 것보다 내용을 바로 알아보게 해 준다. 사람 얼굴 원(아바타)과는 다르다.',
    prompt: '파일 목록 각 줄 왼쪽에 썸네일: 문서는 첫 페이지 축소 이미지 56×72px, 영상은 16:9 84×52px 에 ▶ 와 재생시간, 이미지 로딩 전에는 회색 자리표시. 썸네일 대신 사람 이미지는 아바타를 쓴다.',
    html: `<div class="xc-bar">자료실 <small>3개 파일</small></div>
<div class="xc-li"><span class="xc-th"><i class="xc-h"></i><i></i><i></i><i class="xc-blk"></i><i></i></span><span class="xc-tx"><b>12월 매출 보고서.pdf</b><span>문서 · 1.2MB · 첫 페이지 축소</span></span></div>
<div class="xc-li"><span class="xc-th xc-vid"><em>03:21</em></span><span class="xc-tx"><b>신입 교육 영상.mp4</b><span>영상 · 재생시간 표시</span></span></div>
<div class="xc-li"><span class="xc-th"><i></i><i></i><i></i></span><span class="xc-tx"><b>이름만 보이는 파일.txt</b><span>썸네일 없으면 아이콘으로 대체</span></span></div>
<div class="xc-pad"><span class="xc-note">축소 그림 = 썸네일, 사람 원 = 아바타</span></div>` },

  { key: '아바타 Avatar', name: '아바타', en: 'Avatar', frame: 'br',
    desc: '사람이나 조직을 나타내는 작은 동그라미. 사진이 있으면 사진, 없으면 이름 첫 글자(이니셜)와 색을 쓴다.',
    prompt: '댓글·참여자 목록에 아바타 34px 원형: 사진 있으면 사진, 없으면 이름 첫 글자를 흰색 굵게 + 사람마다 고정된 배경색. 접속 중은 오른쪽 아래 초록 점, 여러 명은 -9px 겹쳐 쌓고 마지막에 「+3」.',
    html: `<div class="xc-bar">프로젝트 참여자</div><div class="xc-pad">
<div class="xc-row"><span class="xc-av xc-photo xc-on"></span><span class="xc-av xc-c1">김</span><span class="xc-av xc-c2 xc-on">이</span><span class="xc-av xc-c3">박</span><span class="xc-av xc-c4 xc-sm">최</span></div>
<span class="xc-note xc-up">사진 / 이니셜 + 색 / 접속 중 초록 점 / 작은 크기</span>
<div class="xc-row"><span class="xc-mut">겹쳐 쌓기</span><span class="xc-stack"><span class="xc-av xc-c1 xc-sm">김</span><span class="xc-av xc-c2 xc-sm">이</span><span class="xc-av xc-c3 xc-sm">박</span><span class="xc-av xc-sm" style="background:#8a929e">+3</span></span></div>
<div class="xc-li" style="padding-left:0"><span class="xc-av xc-c2">이</span><span class="xc-tx"><b>이도윤</b><span>디자인팀 · 방금 댓글</span></span></div></div>` },

  { key: '상태 배지 Status badge', name: '상태 배지', en: 'Status badge', frame: 'br',
    desc: '문서나 신청이 지금 어느 단계인지 짧은 글자와 색으로 알려 주는 작은 알약. 사람이 붙이는 태그와 달리 시스템이 정한 상태다.',
    prompt: '결재 목록 각 줄 오른쪽에 상태 배지: 작성중=회색, 승인대기=주황, 승인=초록, 반려=빨강. 색만이 아니라 글자도 항상 함께 표시, 한 단어 4글자 이내, 눌러도 동작 없음.',
    html: `<div class="xc-bar">내 결재 문서</div>
<div class="xc-li"><span class="xc-tx"><b>출장비 정산</b><span>12.01 기안</span></span><span class="xc-bg xc-draft">작성중</span></div>
<div class="xc-li"><span class="xc-tx"><b>비품 구매 요청</b><span>12.02 기안</span></span><span class="xc-bg xc-wait">승인대기</span></div>
<div class="xc-li"><span class="xc-tx"><b>휴가 신청</b><span>11.28 기안</span></span><span class="xc-bg xc-appr">승인</span></div>
<div class="xc-li"><span class="xc-tx"><b>교육비 지원</b><span>11.25 기안</span></span><span class="xc-bg xc-rej">반려</span></div>
<div class="xc-pad"><div class="xc-row"><span class="xc-mut">태그는 사용자가 붙임</span><span class="xc-tagu">#중요 <u>×</u></span></div></div>` },

  { key: '요약 목록 Key-value', name: '요약 목록', en: 'Key-value list', frame: 'ph',
    desc: '「이름 · 값」을 한 줄씩 짝지어 보여 주는 짧은 결과 목록. 결제 확인, 신청 내용 확인처럼 값을 빠르게 훑을 때 쓴다.',
    prompt: '신청 완료 화면에 요약 목록: 왼쪽 라벨(회색, 78px 고정) · 오른쪽 값(굵게, 오른쪽 정렬), 줄 사이 1px 선. 항목은 6개 이내, 긴 값은 두 줄로 줄바꿈.',
    html: `<div class="xc-bar">신청 내용 확인</div><div class="xc-pad">
<dl class="xc-kv"><dt>신청자</dt><dd>김하늘</dd><dt>상품</dt><dd>스터디룸 4인</dd><dt>이용일</dt><dd>12.14(토) 14:00~16:00</dd><dt>인원</dt><dd>4명</dd><dt>결제금액</dt><dd class="xc-a">24,000원</dd><dt>결제수단</dt><dd>카드 ****1234</dd></dl>
<button type="button" class="xc-btn xc-w">확인</button></div>` },

  { key: 'KPI 타일 / 숫자 카드', name: 'KPI 타일', en: 'KPI tile · Stat card', frame: 'br',
    desc: '가장 중요한 숫자를 크게, 단위와 설명은 작게, 지난 기간 대비 증감은 색과 화살표로 보여 주는 요약 카드.',
    prompt: '대시보드 맨 위에 KPI 타일 3개 가로 배치: 라벨(작게) → 큰 숫자 22px 굵게 + 단위 → 전월 대비 ▲▼ 증감률(오르면 초록·내리면 빨강, 글자도 함께). 숫자 3자리마다 쉼표, 타일 높이 동일.',
    html: `<div class="xc-bar">12월 현황 <span class="xc-sp"></span><small>전월 대비</small></div>
<div class="xc-kpis"><div class="xc-kpi"><div class="xc-lbl">매출</div><div class="xc-num">1,284<small>만원</small></div><div class="xc-dl xc-up">▲ 12.4%</div></div>
<div class="xc-kpi"><div class="xc-lbl">신규 고객</div><div class="xc-num">93<small>명</small></div><div class="xc-dl xc-up">▲ 5.1%</div></div>
<div class="xc-kpi"><div class="xc-lbl">환불률</div><div class="xc-num">2.8<small>%</small></div><div class="xc-dl xc-dn">▼ 0.3%p</div></div></div>
<div class="xc-pad"><span class="xc-note xc-up">큰 숫자 + 단위 + 증감. 설명은 작게</span></div>` },

  { key: '도넛 차트 Donut', name: '도넛 차트', en: 'Donut chart', frame: 'br',
    desc: '전체를 100% 로 보고 각 부분이 차지하는 비율을 가운데가 뚫린 원으로 나눠 보여 준다. 가운데 구멍에 합계나 핵심 숫자를 적는다.',
    prompt: '지출 구성비를 도넛 차트로: 4조각 이내, 12시 방향부터 큰 조각 순서, 가운데에 총액, 옆에 범례(색 네모 + 이름 + 퍼센트). 조각이 5개 넘으면 「기타」로 묶는다.',
    html: `<div class="xc-bar">이번 달 지출 구성</div><div class="xc-chartw">
<svg width="104" height="104" viewBox="0 0 100 100"><g transform="rotate(-90 50 50)" fill="none" stroke-width="16"><circle cx="50" cy="50" r="34" stroke="#e8ecf3"/><circle cx="50" cy="50" r="34" stroke="#2f6bff" stroke-dasharray="96.1 213.6"/><circle cx="50" cy="50" r="34" stroke="#d97a1a" stroke-dasharray="64.1 213.6" stroke-dashoffset="-96.1"/><circle cx="50" cy="50" r="34" stroke="#1f8f55" stroke-dasharray="53.4 213.6" stroke-dashoffset="-160.2"/></g><text x="50" y="47" text-anchor="middle" font-size="8" fill="#58616a">총 지출</text><text x="50" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#1e2124">128만</text></svg>
<div class="xc-leg"><span><i style="background:#2f6bff"></i>식비 45%</span><span><i style="background:#d97a1a"></i>교통 30%</span><span><i style="background:#1f8f55"></i>여가 25%</span></div></div>
<div class="xc-pad"><span class="xc-note xc-up">가운데 구멍 = 합계 · 조각 합은 100%</span></div>` },

  { key: '막대 차트 Bar', name: '막대 차트', en: 'Bar chart', frame: 'br',
    desc: '항목마다 막대 길이로 크기를 비교한다. 같은 항목에 두 해(계열)를 나란히 놓으면 변화도 한눈에 보인다.',
    prompt: '월별 매출을 막대 차트로: 막대 두 계열(올해=진한 파랑, 작년=옅은 파랑) 나란히, 세로축은 0에서 시작, 가장 높은 막대 위에 값 표시, 아래 가로 라벨, 우상단 범례. 3D·그림자 효과는 쓰지 않는다.',
    html: `<div class="xc-bar">월별 매출 <span class="xc-sp"></span><small><span class="xc-a">■</span> 올해 <span style="color:#9fb8f5">■</span> 작년</small></div>
<div class="xc-pad" style="padding-top:22px"><div class="xc-bars">
<div class="xc-g2"><i class="xc-p2" style="height:40%"></i><i style="height:50%"></i></div>
<div class="xc-g2"><i class="xc-p2" style="height:48%"></i><i style="height:62%"></i></div>
<div class="xc-g2"><i class="xc-p2" style="height:52%"></i><i style="height:58%"></i></div>
<div class="xc-g2"><i class="xc-p2" style="height:60%"></i><i class="xc-hl" style="height:90%"><em>980</em></i></div></div>
<div class="xc-xl"><span>9월</span><span>10월</span><span>11월</span><span>12월</span></div>
<span class="xc-note">0 에서 시작하는 축 · 가장 큰 값만 숫자 표시</span></div>` },

  { key: '스파크라인 Sparkline', name: '스파크라인', en: 'Sparkline', frame: 'br',
    desc: '숫자 바로 옆에 붙이는 아주 작은 추세선. 축·눈금 없이 오르내림의 흐름만 보여 준다.',
    prompt: '지표 목록의 각 줄에 스파크라인: 지표 이름, 현재 값, 최근 30일 추세선(폭 64px 높이 22px, 축 없음, 마지막 점만 동그라미). 오르면 초록·내리면 빨강, 눌러서 상세 차트로 이동.',
    html: `<div class="xc-bar">서비스 지표 <small>최근 30일</small></div>
<div class="xc-spk"><div class="xc-nm"><b>방문자</b><span>일 평균</span></div><svg width="64" height="22" viewBox="0 0 64 22" fill="none"><polyline points="0,18 8,15 16,16 24,10 32,12 40,7 48,8 56,4 62,3" stroke="#1f8f55" stroke-width="1.8" stroke-linejoin="round"/><circle cx="62" cy="3" r="2.4" fill="#1f8f55"/></svg><span class="xc-val">12,840</span></div>
<div class="xc-spk"><div class="xc-nm"><b>가입 전환율</b><span>방문 대비</span></div><svg width="64" height="22" viewBox="0 0 64 22" fill="none"><polyline points="0,4 8,6 16,5 24,10 32,9 40,14 48,13 56,17 62,19" stroke="#d1344a" stroke-width="1.8" stroke-linejoin="round"/><circle cx="62" cy="19" r="2.4" fill="#d1344a"/></svg><span class="xc-val">3.2%</span></div>
<div class="xc-spk"><div class="xc-nm"><b>평균 응답시간</b><span>초</span></div><svg width="64" height="22" viewBox="0 0 64 22" fill="none"><polyline points="0,12 8,11 16,13 24,12 32,11 40,12 48,12 56,11 62,12" stroke="#58616a" stroke-width="1.8" stroke-linejoin="round"/><circle cx="62" cy="12" r="2.4" fill="#58616a"/></svg><span class="xc-val">1.4</span></div>
<div class="xc-pad"><span class="xc-note xc-up">숫자 옆 작은 선 · 정확한 값보다 흐름</span></div>` },

  { key: '게이지 Gauge', name: '게이지', en: 'Gauge', frame: 'br',
    desc: '반원 계기판에 바늘로 현재 값이 어느 구간(좋음·주의·위험)에 있는지 알려 준다. 목표 대비 달성률처럼 최소·최대가 정해진 값에 어울린다.',
    prompt: '서버 사용률을 게이지로: 반원 3구간(0~60 초록, 60~85 노랑, 85~100 빨강), 바늘이 현재 값을 가리키고 아래에 큰 숫자 「72%」와 상태 글자 「주의」. 색만 쓰지 말고 숫자·글자도 함께.',
    html: `<div class="xc-bar">서버 사용률</div><div class="xc-pad" style="align-items:center;padding-top:16px"><div class="xc-gauge"><svg viewBox="0 0 190 104" fill="none" stroke-width="14"><path d="M 15 95 A 80 80 0 0 1 55 25.7" stroke="#1f8f55"/><path d="M 55 25.7 A 80 80 0 0 1 135 25.7" stroke="#e2a31b"/><path d="M 135 25.7 A 80 80 0 0 1 175 95" stroke="#d1344a"/></svg><span class="xc-needle"></span><span class="xc-hub"></span></div>
<div style="text-align:center;line-height:1.2"><div style="font-size:24px;font-weight:800">72%</div><span class="xc-bg xc-wait">주의</span></div>
<span class="xc-mut">0 ········ 60 ····· 85 ·· 100</span></div>` },

  { key: '히트맵 Heatmap', name: '히트맵', en: 'Heatmap', frame: 'br',
    desc: '표의 칸마다 값이 클수록 색을 진하게 칠해, 어디에 몰려 있는지 한눈에 보게 하는 그림. 요일×시간대 같은 두 축의 분포에 쓴다.',
    prompt: '요일×시간대 방문량을 히트맵으로: 가로 요일 7칸, 세로 시간대 4줄, 값이 클수록 진한 한 가지 색(5단계), 아래에 「적음 ~ 많음」 범례, 칸을 누르면 정확한 숫자 툴팁.',
    html: `<div class="xc-bar">방문 많은 시간 <small>최근 4주</small></div><div class="xc-pad xc-tight" style="padding-left:0;padding-right:0">
<div class="xc-hm"><span></span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span><span>일</span>
<span class="xc-rl">오전</span><i class="xc-l1"></i><i class="xc-l1"></i><i class="xc-l2"></i><i class="xc-l1"></i><i></i><i></i><i></i>
<span class="xc-rl">점심</span><i class="xc-l3"></i><i class="xc-l2"></i><i class="xc-l3"></i><i class="xc-l4"></i><i class="xc-l3"></i><i class="xc-l1"></i><i></i>
<span class="xc-rl">오후</span><i class="xc-l2"></i><i class="xc-l2"></i><i class="xc-l1"></i><i class="xc-l2"></i><i class="xc-l2"></i><i class="xc-l2"></i><i class="xc-l1"></i>
<span class="xc-rl">저녁</span><i class="xc-l1"></i><i></i><i class="xc-l1"></i><i class="xc-l1"></i><i class="xc-l3"></i><i class="xc-l4"></i><i class="xc-l3"></i></div>
<div class="xc-scale">적음 <i></i><i class="xc-l1" style="background:#c3d5ff"></i><i style="background:#8fb0fb"></i><i style="background:#4f82f3"></i><i style="background:#1d4fc7"></i> 많음</div></div>` },

  { key: '간트 Gantt', name: '간트 차트', en: 'Gantt chart', frame: 'br',
    desc: '일을 가로 막대로 그려서 언제 시작해 언제 끝나는지, 일정이 서로 어떻게 겹치는지 보여 준다. 세로 빨간 선이 오늘이다.',
    prompt: '프로젝트 일정을 간트로: 왼쪽에 작업 이름, 오른쪽에 날짜 눈금과 시작~종료 막대(완료=초록, 진행=파랑, 지연=주황), 오늘 날짜에 빨간 세로선과 「오늘」 라벨. 막대 끝을 끌어 기간을 바꿀 수 있다.',
    html: `<div class="xc-bar">신제품 출시 일정 <small>12월</small></div><div style="position:relative;flex:1"><div class="xc-gt"><div class="xc-h"></div><div class="xc-h" style="grid-column:2 / span 10">1주 · 2주 · 3주 · 4주 ····· 5주</div>
<div class="xc-nm">기획</div><div class="xc-ln"><i class="xc-ok" style="left:0;width:25%"></i></div>
<div class="xc-nm">디자인</div><div class="xc-ln"><i class="xc-ok" style="left:15%;width:30%"></i></div>
<div class="xc-nm">개발</div><div class="xc-ln"><i style="left:35%;width:45%"></i></div>
<div class="xc-nm">테스트</div><div class="xc-ln"><i class="xc-w" style="left:60%;width:25%"></i></div>
<div class="xc-nm">출시</div><div class="xc-ln"><i style="left:88%;width:10%;background:#8a5cf6"></i></div></div><span class="xc-today"></span></div>
<div class="xc-pad"><span class="xc-note">막대 = 기간 · 빨간 선 = 오늘</span></div>` },

  { key: '칸반 Kanban', name: '칸반 보드', en: 'Kanban board', frame: 'br',
    desc: '「할 일 · 진행 중 · 완료」처럼 단계별 열에 카드를 세우고, 카드를 끌어서 다음 열로 옮겨 진행 상황을 바꾼다.',
    prompt: '업무 보드를 칸반으로: 열 3개(할 일·진행 중·완료)에 카드 세로 배치, 열 제목 옆에 개수, 카드를 끌면 살짝 기울고 그림자, 놓을 자리에 점선 칸 표시, 키보드로도 열 이동 가능.',
    html: `<div class="xc-bar">이번 주 업무</div><div class="xc-kb">
<div class="xc-col"><h5>할 일 <em>2</em></h5><div class="xc-tk">회의록 정리</div><div class="xc-tk">견적서 발송</div></div>
<div class="xc-col"><h5>진행 중 <em>2</em></h5><div class="xc-tk">디자인 시안</div><div class="xc-gh"></div></div>
<div class="xc-col"><h5>완료 <em>1</em></h5><div class="xc-tk xc-drag">계약서 검토 ↗</div></div></div>
<div class="xc-pad"><span class="xc-note">카드를 끌어 옆 열로 옮기면 상태가 바뀜</span></div>` },

  { key: '일정 달력 Calendar', name: '일정 달력', en: 'Calendar view', frame: 'br',
    desc: '날짜 칸 안에 일정을 보여 주는 달력. 월·주·일 보기로 바꿔 볼 수 있다. 날짜 하나를 고르는 데이트 피커와는 목적이 다르다.',
    prompt: '팀 일정을 달력 화면으로: 위에 월/주/일 전환 탭과 이전·다음 버튼, 월 보기는 날짜 칸마다 일정 막대 최대 2개 + 「+2」, 오늘은 파란 원, 일정 클릭 시 상세. 날짜 선택만 하는 입력창이 아니다.',
    html: `<div class="xc-bar">2026년 12월 <span class="xc-sp"></span><span class="xc-tabs"><span class="xc-on">월</span><span>주</span><span>일</span></span></div>
<div class="xc-cal"><div class="xc-wd">월</div><div class="xc-wd">화</div><div class="xc-wd">수</div><div class="xc-wd">목</div><div class="xc-wd">금</div><div class="xc-wd">토</div><div class="xc-wd">일</div>
<div class="xc-d"><b>1</b></div><div class="xc-d"><b>2</b><span class="xc-ev">주간회의</span></div><div class="xc-d xc-td"><b>3</b><span class="xc-ev xc-o">고객 미팅</span></div><div class="xc-d"><b>4</b></div><div class="xc-d"><b>5</b><span class="xc-ev xc-gr">워크숍</span><span class="xc-ev xc-gr">워크숍</span></div><div class="xc-d"><b>6</b></div><div class="xc-d"><b>7</b></div>
<div class="xc-d"><b>8</b></div><div class="xc-d"><b>9</b><span class="xc-ev">1:1 면담</span></div><div class="xc-d"><b>10</b></div><div class="xc-d"><b>11</b><span class="xc-ev xc-o">마감</span></div><div class="xc-d"><b>12</b></div><div class="xc-d"><b>13</b></div><div class="xc-d"><b>14</b></div></div>` },

  { key: '취소선 가격 Strikethrough price', name: '취소선 가격', en: 'Strikethrough price', frame: 'br',
    desc: '원래 가격에 줄을 긋고 그 옆에 할인된 가격을 크게 보여 준다. 처음 본 큰 숫자를 기준으로 삼는 앵커링 효과로 할인 폭이 더 크게 느껴진다.',
    prompt: '상품 상세의 가격 영역: 원가는 회색 취소선 13px, 그 옆에 빨간 할인율 16px 굵게, 아래 또는 옆에 할인가를 20px 굵게 가장 크게. 취소선만 쓰지 말고 「정가」 같은 글자도 스크린리더용으로 넣는다.',
    html: `<div class="xc-bar">상품 상세</div><div class="xc-pad"><div class="xc-card"><div class="xc-img" style="height:60px">◧</div><div class="xc-bd"><b>무선 청소기 S3</b>
<div class="xc-price" style="margin-top:4px"><s>299,000원</s><span class="xc-rate">35%</span></div><div class="xc-price"><span class="xc-now">194,000원</span></div></div></div>
<div class="xc-row"><span class="xc-lab xc-no">✕ 할인가만</span><span class="xc-mut">194,000원 (얼마나 싼지 모름)</span></div>
<div class="xc-row"><span class="xc-lab xc-ok">○ 정가 + 할인가</span><span class="xc-mut">기준이 있어 차이가 보임</span></div></div>` },

  { key: '기본 Default', name: '기본 상태', en: 'Default state', frame: 'ph',
    desc: '데이터가 정상으로 불러와졌고 사용자가 아직 아무것도 하지 않은 평소 화면. 다른 모든 상태(로딩·오류·빈 화면)는 이 화면을 기준으로 비교한다.',
    prompt: '「내 일정」 목록 화면의 기본 상태를 먼저 설계: 상단 제목·검색창, 일정 4줄, 우상단 「추가」 버튼. 로딩·빈 상태·오류는 이 레이아웃 그대로 자리만 바꿔서 그린다.',
    html: `<div class="xc-bar">내 일정 <span class="xc-sp"></span><span class="xc-btn xc-sm xc-o">＋ 추가</span></div><div class="xc-pad xc-tight">
<div class="xc-inp">⌕ 일정 검색</div></div>
<div class="xc-li"><span class="xc-ic">1</span><span class="xc-tx"><b>팀 주간회의</b><span>월 10:00 · 회의실 A</span></span></div>
<div class="xc-li"><span class="xc-ic">2</span><span class="xc-tx"><b>고객 미팅</b><span>화 14:00 · 온라인</span></span></div>
<div class="xc-li"><span class="xc-ic">3</span><span class="xc-tx"><b>디자인 리뷰</b><span>수 16:00 · 회의실 B</span></span></div>
<div class="xc-li"><span class="xc-ic">4</span><span class="xc-tx"><b>월간 보고</b><span>금 11:00 · 대회의실</span></span></div>
<div class="xc-pad"><span class="xc-note">평소 모습 = 모든 상태의 기준 화면</span></div>` },

  { key: '조회 전 Idle', name: '조회 전', en: 'Idle (before search)', frame: 'br',
    desc: '조건을 입력하고 「조회」를 누르기 전의 빈 화면. 결과가 0건이라 비어 있는 것이 아니라 아직 조회하지 않았을 뿐이라는 것을 안내한다.',
    prompt: '거래 내역 조회 화면 첫 진입 상태: 위에 기간·구분 조건과 「조회」 버튼, 아래 결과 영역에는 표 대신 안내 문구 「조건을 고르고 조회를 눌러 주세요」와 최근 기간 바로가기. 「결과 없음」 문구는 쓰지 않는다.',
    html: `<div class="xc-bar">거래 내역 조회</div><div class="xc-pad xc-tight">
<div class="xc-row"><div class="xc-inp" style="flex:1">2026.11.01 ~ 12.03</div><div class="xc-inp" style="width:70px">전체 ⌄</div></div>
<div class="xc-row"><span class="xc-btn xc-sm">조회</span><span class="xc-btn xc-sm xc-gray">초기화</span></div></div>
<div class="xc-center"><div class="xc-big">⌕</div><h5>아직 조회하지 않았어요</h5><p>조건을 고르고 [조회]를 눌러 주세요.</p><div class="xc-row" style="justify-content:center"><span class="xc-tagu">이번 달</span><span class="xc-tagu">최근 3개월</span></div></div>` },

  { key: '로딩 Loading', name: '로딩', en: 'Loading', frame: 'ph',
    desc: '데이터를 가져오는 동안 보여 주는 화면. 실제 목록과 같은 자리에 회색 뼈대(스켈레톤)를 깔아 곧 어떤 모양이 나올지 알려 주고 화면이 덜컥 바뀌는 것을 막는다.',
    prompt: '목록 화면 로딩 상태: 제목 영역은 그대로 두고 목록 자리에 같은 높이의 스켈레톤 줄 4개(원형 아바타 + 두 줄 글자 모양)를 반짝이는 애니메이션으로 표시. 0.3초 안에 끝나면 보이지 않게 하고, 모션 줄이기 설정이면 정지.',
    html: `<div class="xc-bar">알림</div><div class="xc-prog"></div>
<div class="xc-lsk"><span class="xc-sk xc-circle" style="width:32px;height:32px"></span><span class="xc-col"><span class="xc-sk xc-l" style="width:70%"></span><span class="xc-sk xc-l" style="width:40%"></span></span></div>
<div class="xc-lsk"><span class="xc-sk xc-circle" style="width:32px;height:32px"></span><span class="xc-col"><span class="xc-sk xc-l" style="width:60%"></span><span class="xc-sk xc-l" style="width:50%"></span></span></div>
<div class="xc-lsk"><span class="xc-sk xc-circle" style="width:32px;height:32px"></span><span class="xc-col"><span class="xc-sk xc-l" style="width:78%"></span><span class="xc-sk xc-l" style="width:34%"></span></span></div>
<div class="xc-lsk"><span class="xc-sk xc-circle" style="width:32px;height:32px"></span><span class="xc-col"><span class="xc-sk xc-l" style="width:55%"></span><span class="xc-sk xc-l" style="width:45%"></span></span></div>
<div class="xc-pad"><span class="xc-note">실제 줄과 같은 모양의 회색 뼈대</span></div>` },

  { key: '재조회 Refreshing', name: '재조회', en: 'Refreshing', frame: 'ph',
    desc: '이미 보이는 내용을 새로 불러오는 중인 상태. 기존 목록은 지우지 않고 그대로 두고 연하게만 바꾸며, 위에 작은 진행 표시를 띄운다.',
    prompt: '당겨서 새로고침 또는 「새로고침」 버튼을 누른 상태: 기존 목록은 유지하고 투명도 55%, 맨 위에 얇은 진행 막대와 「최신 정보를 불러오는 중…」 한 줄. 목록을 스켈레톤으로 갈아끼우지 않는다.',
    html: `<div class="xc-bar">주문 내역 <span class="xc-sp"></span><span class="xc-spin xc-s"></span></div><div class="xc-prog"></div><div class="xc-banner xc-blue">최신 정보를 불러오는 중…</div>
<div class="xc-faded"><div class="xc-li"><span class="xc-ic">▣</span><span class="xc-tx"><b>무선 이어폰</b><span>배송중 · 12.02 주문</span></span></div>
<div class="xc-li"><span class="xc-ic">▣</span><span class="xc-tx"><b>노트 3권</b><span>배송완료 · 11.29 주문</span></span></div>
<div class="xc-li"><span class="xc-ic">▣</span><span class="xc-tx"><b>머그컵 세트</b><span>배송완료 · 11.25 주문</span></span></div>
<div class="xc-li"><span class="xc-ic">▣</span><span class="xc-tx"><b>책상 램프</b><span>배송완료 · 11.20 주문</span></span></div></div>
<div class="xc-pad"><span class="xc-note">기존 내용은 그대로 두고 연하게만</span></div>` },

  { key: '검색 결과 없음 No results', name: '검색 결과 없음', en: 'No results', frame: 'ph',
    desc: '검색은 했지만 조건에 맞는 항목이 하나도 없을 때의 화면. 검색어를 보여 주고, 다음에 해 볼 일(검색어 지우기·다른 단어)을 안내한다.',
    prompt: '검색 결과가 0건일 때: 검색창에 입력한 단어 유지, 아래 가운데에 돋보기 아이콘 + 「‘청구서 99’에 맞는 결과가 없어요」 + 「철자를 확인하거나 다른 단어로 검색해 보세요」 + [검색어 지우기] 버튼. 많이 찾는 검색어를 함께 보여 준다.',
    html: `<div class="xc-bar">검색</div><div class="xc-pad xc-tight"><div class="xc-inp xc-focus">⌕ 청구서 99 <span style="flex:1"></span>✕</div></div>
<div class="xc-center"><div class="xc-big">⌕</div><h5>‘청구서 99’에 맞는 결과가 없어요</h5><p>철자를 확인하거나 다른 단어로 검색해 보세요.</p><span class="xc-btn xc-sm xc-o">검색어 지우기</span>
<p style="margin-top:6px">많이 찾는 검색어</p><div class="xc-row" style="justify-content:center"><span class="xc-tagu">청구서</span><span class="xc-tagu">영수증</span><span class="xc-tagu">세금계산서</span></div></div>` },

  { key: '비운 직후 Cleared', name: '비운 직후', en: 'Cleared', frame: 'ph',
    desc: '사용자가 직접 목록을 모두 지운 직후의 빈 화면. 오류나 검색 실패가 아니라 방금 한 일의 결과이므로 「지웠어요」와 되돌리기를 보여 준다.',
    prompt: '알림 「모두 지우기」를 누른 직후: 목록 자리에 「알림을 모두 지웠어요」 + 가벼운 설명, 아래 토스트 「5개 삭제됨 · 되돌리기」를 5초 보이고 누르면 목록 복원. 처음부터 비어 있을 때의 안내 문구와는 다르게 쓴다.',
    html: `<div class="xc-bar">알림 <span class="xc-sp"></span><span class="xc-mut xc-dim">모두 지우기</span></div>
<div class="xc-center"><div class="xc-big xc-grn">✓</div><h5>알림을 모두 지웠어요</h5><p>새 알림이 오면 여기에 나타나요.</p></div>
<div class="xc-banner xc-gray" style="margin:0 12px 10px;border-radius:999px;padding:8px 14px"><span>5개 삭제됨</span><span class="xc-sp"></span><b class="xc-b" style="color:#9fc0ff">되돌리기</b></div>
<div class="xc-pad"><span class="xc-note">방금 사용자가 한 일의 결과 + 되돌리기</span></div>` },

  { key: '오류 Error', name: '오류', en: 'Error', frame: 'ph',
    desc: '불러오기나 저장이 실패했을 때의 화면. 무슨 일이 일어났는지 쉬운 말로 알리고, 사용자가 바로 해 볼 수 있는 행동(다시 시도)을 준다.',
    prompt: '목록을 불러오지 못했을 때: 가운데 빨간 원 느낌표 + 「목록을 불러오지 못했어요」 + 「잠시 후 다시 시도해 주세요」 + [다시 시도] 버튼 + 작은 글자로 오류 코드(문의용). 이미 입력한 내용은 지우지 않는다.',
    html: `<div class="xc-bar">주문 내역</div>
<div class="xc-center"><div class="xc-big xc-red">!</div><h5>목록을 불러오지 못했어요</h5><p>네트워크가 불안정하거나 서버에 문제가 생겼어요. 잠시 후 다시 시도해 주세요.</p><span class="xc-btn">다시 시도</span><span class="xc-mut">문의 시 오류 코드 E-5031 을 알려 주세요</span></div>
<div class="xc-pad"><div class="xc-row"><span class="xc-lab xc-no">✕ 이유 없는 빈 화면</span></div><div class="xc-row"><span class="xc-lab xc-ok">○ 이유 + 다시 시도</span></div></div>` },

  { key: '오프라인 Offline', name: '오프라인', en: 'Offline', frame: 'ph',
    desc: '인터넷이 끊긴 상태. 화면을 막지 말고 위에 오프라인임을 알리고, 저장해 둔 내용은 그대로 보여 주며 연결되면 자동으로 다시 맞춘다.',
    prompt: '네트워크 끊김 상태: 화면 맨 위에 회색 배너 「오프라인 · 연결되면 자동으로 전송돼요」, 저장해 둔 목록은 그대로 읽기 가능, 서버가 필요한 버튼(결제·전송)은 비활성 + 이유 안내. 연결 복구되면 배너가 사라지고 「다시 연결됐어요」 토스트.',
    html: `<div class="xc-banner xc-gray">⚠ 오프라인 · 연결되면 자동으로 전송돼요</div><div class="xc-bar">메모</div>
<div class="xc-li"><span class="xc-ic">✎</span><span class="xc-tx"><b>회의 준비물</b><span>저장된 메모 · 읽기 가능</span></span></div>
<div class="xc-li"><span class="xc-ic">✎</span><span class="xc-tx"><b>장보기 목록</b><span>전송 대기 중 ⟳</span></span></div>
<div class="xc-li"><span class="xc-ic">✎</span><span class="xc-tx"><b>여행 계획</b><span>저장된 메모 · 읽기 가능</span></span></div>
<div class="xc-pad"><span class="xc-btn xc-w xc-gray" style="opacity:.55">공유하기 (연결 필요)</span><span class="xc-note xc-up">막지 않고 알리기 · 서버 필요한 동작만 비활성</span></div>` },

  { key: '부분 성공 Partial', name: '부분 성공', en: 'Partial success', frame: 'ph',
    desc: '여러 건을 한꺼번에 처리했는데 일부만 성공한 경우. 몇 건이 되고 몇 건이 안 됐는지, 안 된 이유를 건별로 보여 주고 실패한 것만 다시 시도하게 한다.',
    prompt: '5건 일괄 업로드 결과 화면: 상단 요약 「5건 중 3건 성공 · 2건 실패」, 건별 줄에 ✓/✕ 와 파일명·실패 이유(용량 초과 등), 아래 [실패한 것만 다시 시도] 주 버튼과 [닫기]. 전체 성공·전체 실패 문구로 뭉뚱그리지 않는다.',
    html: `<div class="xc-bar">업로드 결과</div><div class="xc-banner xc-amb"><b>5건 중 3건 성공 · 2건 실패</b></div>
<div class="xc-res"><span class="xc-st xc-ok">✓</span><span class="xc-tx">견적서_1.pdf<span>업로드 완료</span></span></div>
<div class="xc-res"><span class="xc-st xc-ok">✓</span><span class="xc-tx">견적서_2.pdf<span>업로드 완료</span></span></div>
<div class="xc-res"><span class="xc-st xc-ng">✕</span><span class="xc-tx">현장사진.zip<span class="xc-r">용량 초과 (최대 20MB)</span></span></div>
<div class="xc-res"><span class="xc-st xc-ok">✓</span><span class="xc-tx">계약서.docx<span>업로드 완료</span></span></div>
<div class="xc-res"><span class="xc-st xc-ng">✕</span><span class="xc-tx">도면.dwg<span class="xc-r">지원하지 않는 형식</span></span></div>
<div class="xc-pad"><span class="xc-btn xc-w">실패한 것만 다시 시도</span></div>` },

  { key: '편집 중 Dirty', name: '편집 중 (저장 안 됨)', en: 'Dirty (unsaved changes)', frame: 'br',
    desc: '내용을 고쳤지만 아직 저장하지 않은 상태. 제목 옆 표시와 활성화된 저장 버튼으로 알리고, 저장 없이 나가려 하면 한 번 더 물어본다.',
    prompt: '프로필 수정 화면의 편집 중 상태: 바뀐 칸에 주황 점, 제목 옆 「● 저장 안 됨」, [저장]은 활성(변경 없을 땐 비활성), 저장 안 하고 뒤로 가면 「저장하지 않은 변경 사항이 있어요」 확인창 [계속 편집]/[나가기].',
    html: `<div class="xc-bar">프로필 수정 <span class="xc-sp"></span><span class="xc-r xc-b" style="font-size:11px"><span class="xc-dot"></span> 저장 안 됨</span></div><div class="xc-pad">
<div class="xc-form"><label>이름</label><div class="xc-inp">김하늘</div></div>
<div class="xc-form"><label>연락처 <span class="xc-dot"></span></label><div class="xc-inp xc-focus">010-2345-6789</div></div>
<div class="xc-form"><label>소개 <span class="xc-dot"></span></label><div class="xc-inp">안녕하세요, 디자인팀입니다.</div></div>
<div class="xc-row" style="justify-content:flex-end"><span class="xc-btn xc-sm xc-gray">취소</span><span class="xc-btn xc-sm">저장</span></div>
<span class="xc-note xc-up">바뀐 칸에 점 · 나갈 때 한 번 더 확인</span></div>` },

  { key: '권한 없음 Forbidden', name: '권한 없음', en: 'Forbidden', frame: 'br',
    desc: '로그인은 했지만 이 화면을 볼 권한이 없을 때. 주소가 틀린 「페이지 없음」과 구별해서, 왜 못 보는지와 누구에게 요청하면 되는지를 알려 준다.',
    prompt: '권한이 없는 화면에 접근했을 때: 자물쇠 아이콘 + 「이 화면을 볼 권한이 없어요」 + 「급여 관리는 인사팀 담당자만 볼 수 있어요」 + [권한 요청하기] 주 버튼 + [홈으로]. 내용이 일부 비치는 흐린 미리보기는 보여 주지 않는다.',
    html: `<div class="xc-bar">급여 관리</div>
<div class="xc-center"><div class="xc-big xc-amb xc-lock">▣</div><h5>이 화면을 볼 권한이 없어요</h5><p>급여 관리는 인사팀 담당자만 볼 수 있어요.<br>필요하면 관리자에게 권한을 요청해 주세요.</p><div class="xc-row" style="justify-content:center"><span class="xc-btn xc-sm">권한 요청하기</span><span class="xc-btn xc-sm xc-gray">홈으로</span></div><span class="xc-mut">없는 주소(페이지 없음)와는 다른 상태예요</span></div>` },

  { key: '완료 Success', name: '완료', en: 'Success', frame: 'ph',
    desc: '신청·결제·저장이 끝났음을 분명하게 알리는 화면. 큰 체크 표시로 결과를 알리고, 접수번호 같은 요약과 다음에 할 일 버튼을 함께 준다.',
    prompt: '신청이 끝났을 때 완료 화면: 가운데 초록 체크 원(살짝 튀어나오는 0.5초 애니메이션) + 「신청이 완료됐어요」 + 접수번호·처리 예정일 요약 + [내역 보기] 주 버튼 + [홈으로]. 자동으로 화면이 넘어가지 않는다.',
    html: `<div class="xc-bar">신청 완료</div>
<div class="xc-center" style="gap:8px"><div class="xc-check">✓</div><h5>신청이 완료됐어요</h5><p>접수 내용은 문자로도 보내 드려요.</p>
<dl class="xc-kv" style="width:100%;text-align:left"><dt>접수번호</dt><dd>2026-1203-0087</dd><dt>처리 예정</dt><dd>12.05(금) 이내</dd></dl></div>
<div class="xc-pad"><span class="xc-btn xc-w">내역 보기</span></div>` }
);
