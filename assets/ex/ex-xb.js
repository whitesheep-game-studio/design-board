/* 사전 예시 카드 — §5 입력하는 것 · §6 누르는 것 · §7 이동·구조 · §9 화면 배치 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '라벨 Label', name: '라벨', en: 'Label', frame: 'br',
    desc: '입력 칸 위(또는 옆)에 늘 남아 있는 이름표. 글자를 쳐도 사라지지 않아서 무슨 칸인지 계속 알 수 있다.',
    prompt: '입력 칸마다 칸 위에 라벨(굵은 12px 글자)을 고정해 두세요. 「이름」「휴대폰 번호」처럼 짧게, 플레이스홀더를 라벨 대신 쓰지 말고 라벨은 입력해도 사라지지 않게.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-c"><span class="xb-tg xb-bad">✕ 라벨 없이</span><div class="xb-in"><span class="xb-ph">이름</span></div><div class="xb-in"><span>김하나</span></div><span class="xb-hint">치고 나면 무슨 칸인지 알 수 없음</span></div>
<div class="xb-c"><span class="xb-tg xb-good">○ 라벨 유지</span><span class="xb-lb">이름</span><div class="xb-in"><span class="xb-ph">예) 홍길동</span></div><span class="xb-lb">이름</span><div class="xb-in"><span>김하나</span></div><span class="xb-hint">친 뒤에도 이름표가 남음</span></div>
</div></div>` },

  { key: '플레이스홀더 Placeholder', name: '플레이스홀더', en: 'Placeholder', frame: 'br',
    desc: '빈 칸 안에 흐리게 깔린 예시 글자. 글자를 치기 시작하면 사라지므로 형식 힌트 정도로만 쓴다.',
    prompt: '입력 칸 안에 플레이스홀더로 형식 예시만 넣으세요(「010-0000-0000」, 옅은 회색 #9aa3ab). 칸 이름과 필수 설명은 라벨·안내 문구에 두고, 입력을 시작하면 플레이스홀더는 사라지게.',
    html: `<div class="xb-p">
<div class="xb-c"><span class="xb-lb">휴대폰 번호</span><div class="xb-r"><div class="xb-in xb-grow"><span class="xb-ph">010-0000-0000</span></div><span class="xb-mk">← 흐린 예시 글자</span></div></div>
<div class="xb-c"><span class="xb-lb">휴대폰 번호</span><div class="xb-r"><div class="xb-in xb-grow xb-foc"><span>010-1234-5678</span><i class="xb-caret"></i></div><span class="xb-mk">치면 사라짐</span></div></div>
<div class="xb-box"><b>알아 두기</b><span>예시는 형식만 알려 줄 뿐 이름표가 아니에요. 설명이 필요하면 칸 아래 안내 문구로.</span></div>
</div>` },

  { key: '안내 문구 Helper text', name: '안내 문구', en: 'Helper text', frame: 'br',
    desc: '입력 칸 바로 아래에 붙는 회색 도움말. 어떤 값을 넣어야 하는지 미리 알려 주고, 틀렸을 때는 같은 자리에 빨간 오류 문구로 바뀐다.',
    prompt: '비밀번호 입력 칸 아래에 회색 11px 안내 문구 「영문·숫자를 섞어 8자 이상」을 두세요. 조건을 어기면 칸 테두리와 문구를 빨강으로 바꿔 「8자 이상 입력해 주세요」로 교체하세요.',
    html: `<div class="xb-p">
<div class="xb-c"><span class="xb-lb">비밀번호</span><div class="xb-in"><span>••••••</span></div><span class="xb-hint">영문·숫자를 섞어 8자 이상</span><span class="xb-mk xb-self">안내 문구 — 회색</span></div>
<div class="xb-c"><span class="xb-lb">비밀번호</span><div class="xb-in xb-bad2"><span>••••••</span></div><span class="xb-hint xb-er">✕ 8자 이상 입력해 주세요</span><span class="xb-mk xb-self">오류 문구 — 빨강</span></div>
</div>` },

  { key: '플로팅 라벨 Floating label', name: '플로팅 라벨', en: 'Floating label', frame: 'ph',
    desc: '처음엔 칸 안에 큰 글씨로 있다가, 칸을 누르거나 글자를 치면 작아져서 칸 위쪽으로 올라가는 라벨. 위로 올라간 뒤에도 사라지지 않는다.',
    prompt: '입력 칸 높이 48px, 라벨은 처음 칸 안 가운데(13px 회색)에 두고 포커스·입력 시 0.2초 동안 칸 위쪽 10px 포인트 색으로 올라가게 하세요. 라벨은 값이 있는 동안 계속 보이게.',
    html: `<div class="xb-pp"><b class="xb-tt">배송지 입력</b>
<button type="button" class="xb-fl xb-up" data-act="toggle"><em>이메일</em><b>ha@example.com</b></button>
<button type="button" class="xb-fl" data-act="toggle"><em>받는 분 이름</em><b>김하나</b></button>
<button type="button" class="xb-fl" data-act="toggle"><em>연락처</em><b>010-1234-5678</b></button>
<span class="xb-hint">칸을 눌러 라벨이 올라가는 모습을 보세요. 맨 위 칸은 이미 값이 있어 올라간 상태.</span></div>` },

  { key: '글자 수 카운터 Character counter', name: '글자 수 카운터', en: 'Character counter', frame: 'br',
    desc: '「32/100」처럼 지금 몇 자를 썼고 최대 몇 자까지 쓸 수 있는지 칸 한쪽에 보여 준다. 한도에 가까워지면 색으로 알린다.',
    prompt: '요청사항 입력 칸 오른쪽 아래에 글자 수 카운터 「32/100」(11px 회색)을 두세요. 90자부터 주황, 100자에서 빨강으로 바꾸고 초과 입력은 막거나 오류 문구를 보여 주세요.',
    html: `<div class="xb-p">
<div class="xb-c"><span class="xb-lb">배송 요청사항</span><div class="xb-ta"><span>배송 전에 연락 주세요. 부재 시 경비실에 맡겨 주세요.</span></div><div class="xb-r xb-sp"><span class="xb-hint">선택 입력</span><span class="xb-cnt">32/100</span></div></div>
<div class="xb-c"><div class="xb-ta xb-warn"><span>…문 앞에 두지 말고 꼭 직접 전달해 주세요. 파손 주의 상품이라 조심히 부탁드립니다. 감사합니다.</span></div><div class="xb-r xb-sp"><span class="xb-hint xb-er">한도 100자를 넘었어요</span><span class="xb-cnt xb-er">104/100</span></div></div>
</div>` },

  { key: '지우기 버튼 Clear button', name: '지우기 버튼', en: 'Clear button', frame: 'br',
    desc: '입력한 글자가 있을 때만 칸 오른쪽 끝에 나타나는 ✕. 한 번 누르면 칸을 통째로 비우고 다시 입력할 수 있게 한다.',
    prompt: '검색·주소 입력 칸 오른쪽 끝에 지우기 버튼(원형 ✕, 터치 영역 32px)을 두세요. 글자가 있을 때만 보이고, 누르면 칸을 비운 뒤 포커스를 칸에 돌려주세요.',
    html: `<div class="xb-p">
<div class="xb-c"><span class="xb-lb">주소 검색</span><div class="xb-r"><div class="xb-in xb-grow xb-foc"><span>서울 강남구 테헤란로</span><i class="xb-x">✕</i></div><span class="xb-mk">← 한 번에 비움</span></div></div>
<div class="xb-c"><span class="xb-lb">비운 뒤</span><div class="xb-r"><div class="xb-in xb-grow xb-foc"><span class="xb-ph">주소를 검색하세요</span><i class="xb-caret"></i></div><span class="xb-mk">비면 ✕ 숨김</span></div></div>
</div>` },

  { key: '비밀번호 보기 Show password', name: '비밀번호 보기', en: 'Show password', frame: 'br',
    desc: '칸 끝의 눈 아이콘을 누르면 가려진 글자(●●●)를 잠깐 보여 주고, 다시 누르면 가린다. 오타를 직접 확인할 수 있다.',
    prompt: '비밀번호 칸 오른쪽 끝에 눈 아이콘 버튼(aria-label 「비밀번호 보기」)을 두세요. 누르면 type을 password→text로 바꿔 글자를 보여 주고 아이콘을 사선 눈으로, 다시 누르면 가리세요.',
    html: `<div class="xb-p">
<div class="xb-c"><span class="xb-lb">비밀번호 (가려짐)</span><div class="xb-in"><span class="xb-grow">••••••••••</span><i class="xb-eye"></i></div><span class="xb-hint">눈 아이콘을 누르면 글자가 보여요</span></div>
<div class="xb-c"><span class="xb-lb">비밀번호 (보임)</span><div class="xb-in xb-foc"><span class="xb-grow">sun2024!ok</span><i class="xb-eye xb-off"></i></div><span class="xb-hint">사선 눈 = 지금 보이는 중. 다시 누르면 가림</span></div>
</div>` },

  { key: '강도 표시기 Strength meter', name: '강도 표시기', en: 'Strength meter', frame: 'br',
    desc: '비밀번호를 칠수록 막대가 한 칸씩 차오르며 얼마나 튼튼한지 알려 준다. 색뿐 아니라 「약함·보통·강함」 글자도 함께 쓴다.',
    prompt: '비밀번호 칸 아래에 4칸 강도 막대를 두세요. 길이·문자 종류에 따라 1칸 빨강「약함」, 2~3칸 주황「보통」, 4칸 초록「강함」으로 채우고, 색만 쓰지 말고 글자 라벨도 함께 보여 주세요.',
    html: `<div class="xb-p">
<div class="xb-c"><div class="xb-in"><span>abc</span></div><div class="xb-r"><span class="xb-sgs"><i class="xb-sg xb-m1"></i><i class="xb-sg"></i><i class="xb-sg"></i><i class="xb-sg"></i></span><b class="xb-st xb-s1">약함</b></div></div>
<div class="xb-c"><div class="xb-in"><span>abc12345</span></div><div class="xb-r"><span class="xb-sgs"><i class="xb-sg xb-m2"></i><i class="xb-sg xb-m2"></i><i class="xb-sg xb-m2"></i><i class="xb-sg"></i></span><b class="xb-st xb-s2">보통</b></div></div>
<div class="xb-c"><div class="xb-in"><span>Abc!2345xyz#</span></div><div class="xb-r"><span class="xb-sgs"><i class="xb-sg xb-m3"></i><i class="xb-sg xb-m3"></i><i class="xb-sg xb-m3"></i><i class="xb-sg xb-m3"></i></span><b class="xb-st xb-s3">강함</b></div></div>
</div>` },

  { key: '키패드 종류 Input mode', name: '키패드 종류', en: 'Input mode', frame: 'ph',
    desc: '칸에 맞는 자판이 자동으로 뜨게 하는 설정. 휴대폰 번호는 숫자 자판, 이메일은 @ 키가 있는 자판이 올라와서 입력이 빠르다.',
    prompt: '휴대폰 번호 입력 칸은 inputmode 를 「tel」로 지정해 숫자·전화 자판이 뜨게 하세요. 이메일은 「email」, 금액은 「numeric」, 주소(URL)는 「url」로 칸마다 다르게 지정하세요.',
    html: `<div class="xb-pp"><div class="xb-c"><span class="xb-lb">휴대폰 번호</span><div class="xb-in xb-foc"><span>010-12</span><i class="xb-caret"></i></div></div>
<div class="xb-legend"><span><b>숫자·전화</b> 0~9 키</span><span><b>이메일</b> @ . 키</span><span><b>주소</b> / .com 키</span></div>
<div class="xb-keys"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i><i>＋＊#</i><i>0</i><i>⌫</i></div></div>` },

  { key: '마스크 입력 Masked input', name: '마스크 입력', en: 'Masked input', frame: 'br',
    desc: '번호 칸에 숫자만 쳐도 하이픈·띄어쓰기를 자동으로 넣어 주거나, 민감한 번호 일부를 *로 가려 보여 주는 입력 방식.',
    prompt: '사업자등록번호 칸은 숫자만 입력해도 「123-45-67890」 형식으로 자동 맞추세요. 계좌번호 등 개인정보는 조회 화면에서 가운데를 「*」로 가려 보여 주고, 눈 아이콘으로만 전체 보기.',
    html: `<div class="xb-p">
<div class="xb-box"><b>① 자동 형식 맞춤</b>
<div class="xb-r xb-rw"><span class="xb-hint">쳐 넣은 글자</span><span class="xb-mono">1234567890</span><span class="xb-arr">→</span><div class="xb-in xb-foc"><span class="xb-mono">123-45-67890</span></div></div></div>
<div class="xb-box"><b>② 일부 가리기</b>
<div class="xb-r xb-rw"><span class="xb-hint">계좌번호</span><div class="xb-in"><span class="xb-mono">110-***-**4821</span><i class="xb-eye"></i></div></div><span class="xb-hint">전체 보기는 눈 아이콘을 눌렀을 때만</span></div>
</div>` },

  { key: '태그 입력 Tag input', name: '태그 입력', en: 'Tag input', frame: 'br',
    desc: '단어를 치고 Enter 나 쉼표를 누르면 칩으로 붙고, 칩의 ✕ 를 누르면 떼어 내는 입력 칸. 키워드·수신자 여러 개를 모을 때 쓴다.',
    prompt: '관심 키워드 칸을 태그 입력으로 만드세요. 글자를 치고 Enter 또는 쉼표를 누르면 칩으로 바뀌고, 칩의 ✕ 나 Backspace 로 삭제. 최대 10개이며 「3/10」으로 개수를 보여 주세요.',
    html: `<div class="xb-p"><div class="xb-c"><span class="xb-lb">관심 키워드</span>
<div class="xb-tagbox"><span class="xb-chip">디자인<i>✕</i></span><span class="xb-chip">접근성<i>✕</i></span><span class="xb-chip">UX<i>✕</i></span><span class="xb-ph">입력 후 Enter</span><i class="xb-caret"></i></div>
<div class="xb-r xb-sp"><span class="xb-hint">Enter·쉼표로 추가, ✕ 로 삭제</span><span class="xb-cnt">3/10</span></div></div>
<div class="xb-r"><span class="xb-mk">칩 = 이미 확정된 단어</span></div></div>` },

  { key: '추천 검색어 Suggested searches', name: '추천 검색어', en: 'Suggested searches', frame: 'br',
    desc: '검색창을 누르기만 하고 아직 아무것도 치지 않았을 때 보여 주는 단어 모음. 최근 검색어와 인기 검색어로 첫 입력을 덜어 준다.',
    prompt: '검색창에 포커스가 오고 입력이 비어 있을 때만 아래에 패널을 펼치세요: 「최근 검색어」칩 3개(각 ✕), 「인기 검색어」1~5위 목록. 글자를 치기 시작하면 패널을 자동완성 목록으로 교체.',
    html: `<div class="xb-p"><div class="xb-in xb-foc"><span class="xb-mg">⌕</span><i class="xb-caret"></i><span class="xb-ph">검색어를 입력하세요</span></div>
<div class="xb-box"><b>최근 검색어</b><div class="xb-r xb-rw"><span class="xb-chip">연차 신청<i>✕</i></span><span class="xb-chip">재직증명서<i>✕</i></span><span class="xb-chip">출장비<i>✕</i></span></div></div>
<div class="xb-box"><b>인기 검색어</b><div class="xb-rank"><span><em>1</em>연말정산</span><span><em>2</em>복지 포인트</span><span><em>3</em>회의실 예약</span><span><em>4</em>급여 명세서</span></div></div>
<span class="xb-mk xb-self">아직 치기 전 — 자동완성은 치는 동안</span></div>` },

  { key: '검색어 강조 Highlight', name: '검색어 강조', en: 'Highlight', frame: 'br',
    desc: '검색 결과 안에서 내가 친 글자만 진하게(또는 옅은 바탕색으로) 표시해, 왜 이 결과가 나왔는지 눈으로 바로 찾게 한다.',
    prompt: '검색 결과 제목과 요약에서 검색어 「연차」와 일치하는 글자만 굵게 + 연한 노란 바탕으로 강조하세요. 결과 위에 「연차」 검색 결과 3건 건수도 함께 표시.',
    html: `<div class="xb-p"><div class="xb-in"><span class="xb-mg">⌕</span><span>연차</span><i class="xb-x">✕</i></div>
<span class="xb-hint">‘연차’ 검색 결과 3건</span>
<div class="xb-res"><b><u class="xb-hl">연차</u> 휴가 신청 방법</b><span><u class="xb-hl">연차</u>는 입사 1년이 지나면 발생하며 사용 3일 전에 신청…</span></div>
<div class="xb-res"><b>반차와 <u class="xb-hl">연차</u>의 차이</b><span>반차는 0.5일로 계산되고 <u class="xb-hl">연차</u> 잔여일수에서 차감돼요.</span></div>
<div class="xb-res"><b><u class="xb-hl">연차</u> 잔여일수 조회</b><span>마이페이지에서 올해 남은 <u class="xb-hl">연차</u>를 확인…</span></div></div>` },

  { key: '연관 검색어 Related searches', name: '연관 검색어', en: 'Related searches', frame: 'br',
    desc: '검색 결과가 없을 때 막다른 길로 두지 않고, 비슷한 단어를 칩으로 건네 다시 찾아보게 하는 장치.',
    prompt: '검색 결과가 0건이면 「‘연자 휴가’에 대한 결과가 없어요」 안내와 함께 「이런 검색어는 어때요?」 아래 칩 3개(연차 휴가·휴가 신청·병가)를 보여 주세요. 칩을 누르면 바로 그 단어로 재검색.',
    html: `<div class="xb-p"><div class="xb-in"><span class="xb-mg">⌕</span><span>연자 휴가</span><i class="xb-x">✕</i></div>
<div class="xb-empty"><i class="xb-o">∅</i><b>‘연자 휴가’에 대한 결과가 없어요</b><span class="xb-hint">철자를 확인하거나 더 짧은 단어로 찾아보세요</span></div>
<div class="xb-box"><b>이런 검색어는 어때요?</b><div class="xb-r xb-rw"><span class="xb-chip xb-sug">연차 휴가</span><span class="xb-chip xb-sug">휴가 신청</span><span class="xb-chip xb-sug">병가</span></div></div></div>` },

  { key: '보조 버튼 Secondary', name: '보조 버튼', en: 'Secondary button', frame: 'br',
    desc: '테두리만 있는 버튼. 주 버튼(꽉 찬 색)보다 한 단계 덜 중요한 동작에 써서, 눈이 먼저 갈 곳을 하나로 정해 준다.',
    prompt: '신청서 하단에 버튼 두 개: 「신청하기」는 포인트 색으로 꽉 채운 주 버튼, 「임시저장」은 흰 바탕에 1px 회색 테두리의 보조 버튼. 높이 34px 동일, 주 버튼은 오른쪽, 한 화면에 주 버튼은 하나만.',
    html: `<div class="xb-p"><b class="xb-tt">휴가 신청서</b><div class="xb-c"><div class="xb-in"><span>연차 · 12월 24일 (1일)</span></div><div class="xb-in"><span class="xb-ph">사유를 입력하세요</span></div></div>
<div class="xb-r xb-end"><span class="xb-b">임시저장</span><span class="xb-b xb-bp">신청하기</span></div>
<div class="xb-lvl"><span><span class="xb-b xb-bp xb-sm">주</span> 꽉 찬 색</span><span><span class="xb-b xb-sm">보조</span> 테두리만</span><span><span class="xb-b xb-bt xb-sm">텍스트</span> 글자만</span></div></div>` },

  { key: '위험 버튼 Danger', name: '위험 버튼', en: 'Danger button', frame: 'br',
    desc: '삭제·탈퇴처럼 되돌리기 어려운 동작에 쓰는 빨간 버튼. 한 번에 실행하지 않고 확인 창을 한 번 더 거친다.',
    prompt: '「삭제」 버튼은 빨강(#de3412) 계열로 만들고, 누르면 「정말 삭제할까요? 삭제하면 되돌릴 수 없어요」 확인 창을 띄우세요. 확인 창의 「취소」는 보조, 「삭제」는 빨강 버튼이며 기본 포커스는 취소.',
    html: `<div class="xb-p"><div class="xb-fileRow"><span class="xb-ic">▤</span><b class="xb-grow">분기 보고서.xlsx</b><span class="xb-b xb-bd xb-sm">삭제</span></div>
<span class="xb-arr xb-dn">▼ 누르면 한 번 더 확인</span>
<div class="xb-dlg"><b>정말 삭제할까요?</b><span class="xb-hint">삭제하면 되돌릴 수 없어요.</span><div class="xb-r xb-end"><span class="xb-b xb-sm xb-foc2">취소</span><span class="xb-b xb-bd xb-sm">삭제</span></div></div></div>` },

  { key: '버튼 vs 링크', name: '버튼 vs 링크', en: 'Button vs Link', frame: 'br',
    desc: '버튼은 그 자리에서 무언가를 실행하고, 링크는 다른 곳으로 이동한다. 모양과 하는 일을 맞춰야 헷갈리지 않는다.',
    prompt: '「제출」처럼 처리하는 동작은 button 요소(채운 모양)로, 「이용약관 보기」처럼 다른 페이지로 가는 동작은 a 링크(밑줄 파랑 글자)로 만드세요. 이동하는데 버튼 모양, 실행하는데 밑줄 글자는 쓰지 마세요.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-box xb-c"><span class="xb-tg xb-good">버튼 = 실행</span><span class="xb-b xb-bp">신청서 제출</span><span class="xb-hint">→ 같은 화면에서 처리됨</span></div>
<div class="xb-box xb-c"><span class="xb-tg xb-good">링크 = 이동</span><u class="xb-lk">이용약관 보기 ›</u><span class="xb-hint">→ 다른 화면으로 넘어감</span></div>
</div>
<div class="xb-box"><span class="xb-no">✕ 이렇게 말고</span><span class="xb-hint">이동인데 버튼 모양, 실행인데 밑줄 글자면 무슨 일이 생길지 헷갈려요.</span></div></div>` },

  { key: '아이콘 버튼 Icon button', name: '아이콘 버튼', en: 'Icon button', frame: 'br',
    desc: '글자 없이 아이콘만 있는 버튼. 모양만으로는 뜻이 안 전해지므로 화면 낭독용 이름과 마우스를 올리면 뜨는 툴팁을 꼭 붙인다.',
    prompt: '표 행 끝에 아이콘 버튼 3개(수정·복사·더보기, 각 터치 영역 36px)를 두세요. 각각 aria-label(「수정」 등)을 달고 마우스 올림·포커스 시 아래에 툴팁을 띄우세요.',
    html: `<div class="xb-p"><div class="xb-fileRow"><span class="xb-ic">▤</span><b>회의록 12월</b></div>
<div class="xb-tools"><span class="xb-ibtn xb-hov">✎<em class="xb-tip">수정</em></span><span class="xb-ibtn">⧉</span><span class="xb-ibtn">⤓</span><span class="xb-ibtn">⋮</span></div>
<div class="xb-r xb-top"><div class="xb-box xb-grow"><b>필수</b><span class="xb-hint">읽기 이름(aria-label) + 툴팁</span></div><div class="xb-c xb-mid"><span class="xb-fab">＋</span><span class="xb-hint">FAB: 떠 있는 큰 주 버튼</span></div></div></div>` },

  { key: '분할 버튼 Split button', name: '분할 버튼', en: 'Split button', frame: 'br',
    desc: '왼쪽은 바로 실행되는 주 동작, 오른쪽 ▾ 는 같은 계열의 변형 동작을 펼치는 버튼. 드롭다운 메뉴와 달리 주 동작이 있다.',
    prompt: '「저장」 분할 버튼: 왼쪽 「저장」은 바로 저장, 오른쪽 ▾ 는 메뉴(「저장 후 새로 작성」「저장 후 목록으로」「임시 저장」)를 펼치세요. 둘 사이에 흰 세로 구분선 1px.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-c"><span class="xb-tg xb-good">분할 버튼</span><span class="xb-split"><span class="xb-b xb-bp">저장</span><span class="xb-b xb-bp xb-car">▾</span></span>
<div class="xb-menu"><span>저장 후 새로 작성</span><span>저장 후 목록으로</span><span>임시 저장</span></div><span class="xb-hint">왼쪽 = 바로 저장</span></div>
<div class="xb-c"><span class="xb-tg xb-bad">비교: 드롭다운</span><span class="xb-b">더 보기 ▾</span><div class="xb-menu"><span>이름 바꾸기</span><span>복사</span></div><span class="xb-hint">누를 곳이 메뉴뿐, 주 동작 없음</span></div></div></div>` },

  { key: '좋아요 Like', name: '좋아요', en: 'Like', frame: 'br',
    desc: '남이 쓴 글이나 댓글에 「마음에 들어요」를 남기는 하트. 눌러서 채워지고 숫자가 하나 늘며, 다시 누르면 취소된다.',
    prompt: '게시글 하단에 좋아요 버튼(♡ 24)을 두세요. 누르면 하트가 빨갛게 채워지고 숫자가 25로 늘며 aria-pressed=true, 다시 누르면 원래대로. 눌린 상태는 색만 말고 채운 모양으로도 구분.',
    html: `<div class="xb-p"><div class="xb-post"><div class="xb-r"><i class="xb-av"></i><b>도시락러</b><span class="xb-hint">2시간 전</span></div><b>퇴근길 도시락 후기</b><div class="k-line w80"></div><div class="k-line w60"></div></div>
<div class="xb-r xb-rw"><span class="xb-pill">♡ 24</span><span class="xb-arr">→ 누르면</span><span class="xb-pill xb-lked">♥ 25</span><span class="xb-hint">다시 누르면 취소</span></div>
<span class="xb-hint">남의 글에 마음 표시 — 나중에 살 것 모으기가 아님</span></div>` },

  { key: '찜 Wishlist', name: '찜', en: 'Wishlist', frame: 'br',
    desc: '사고 싶은 상품을 하트로 모아 두는 기능. 바로 사지는 않고 나중에 비교하거나 가격이 내리면 다시 보려고 담는다.',
    prompt: '상품 카드 이미지 오른쪽 위에 찜 하트 버튼(원형 흰 바탕 32px)을 두세요. 누르면 하트가 채워지고 「찜 목록에 담았어요」 토스트가 뜨며, 하단 「장바구니 담기」 버튼과는 따로 둡니다.',
    html: `<div class="xb-p xb-r xb-top"><div class="xb-prod"><div class="xb-img"><span class="xb-heart xb-lked2">♥</span></div><b>무선 청소기</b><span class="xb-hint">129,000원</span><span class="xb-b xb-sm xb-wide">장바구니 담기</span></div>
<div class="xb-c xb-grow"><span class="xb-toast">찜 목록에 담았어요</span><div class="xb-box"><b>찜 ♡</b><span class="xb-hint">나중에 살 것 모아 보기</span></div><div class="xb-box"><b>장바구니</b><span class="xb-hint">곧 살 것</span></div></div></div>` },

  { key: '북마크 Bookmark (저장)', name: '북마크', en: 'Bookmark (Save)', frame: 'br',
    desc: '읽을 만한 글·영상을 나중에 다시 보려고 저장해 두는 표시. 저장하면 내 보관함에 모이고 표시가 채워진다.',
    prompt: '글 목록 각 행 오른쪽에 북마크 아이콘 버튼을 두세요. 누르면 윤곽→포인트 색 채움으로 바뀌고 aria-pressed 를 켜며, 「마이 > 저장한 글」에서 모아 볼 수 있게 안내하세요.',
    html: `<div class="xb-p"><div class="xb-item"><div class="xb-c xb-grow"><b>접근성 체크리스트 10가지</b><span class="xb-hint">디자인 · 읽는 데 5분</span></div><i class="xb-bm"></i></div>
<div class="xb-item"><div class="xb-c xb-grow"><b>입력 폼 오류 문구 쓰는 법</b><span class="xb-hint">UX 라이팅 · 읽는 데 3분</span></div><i class="xb-bm xb-bmon"></i></div>
<div class="xb-r xb-rw"><i class="xb-bm"></i><span class="xb-hint">저장 전</span><i class="xb-bm xb-bmon"></i><span class="xb-hint">저장됨</span></div>
<span class="xb-mk">나중에 다시 볼 콘텐츠 → 마이 &gt; 저장한 글</span></div>` },

  { key: '막힌 버튼 + 이유', name: '막힌 버튼 + 이유', en: 'Disabled button with reason', frame: 'br',
    desc: '지금은 누를 수 없는 버튼에 왜 막혔는지 이유를 옆에 적어 주는 방식. 회색 버튼만 두면 사용자가 무엇을 해야 할지 알 수 없다.',
    prompt: '「가입하기」 버튼이 비활성일 때 버튼 아래에 이유를 한 줄로 보여 주세요(「필수 약관에 모두 동의하면 누를 수 있어요」). 조건을 채우면 이유 문구를 지우고 버튼을 활성화.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-c"><span class="xb-tg xb-bad">✕ 이유 없이</span><span class="xb-b xb-bx">가입하기</span><span class="xb-hint">왜 안 눌리는지 알 수 없음</span></div>
<div class="xb-c"><span class="xb-tg xb-good">○ 이유 표시</span><div class="xb-r"><span class="xb-cb"></span><span class="xb-hint">약관 동의</span></div><span class="xb-b xb-bx">가입하기</span><span class="xb-why">ⓘ 필수 약관에 동의하면 누를 수 있어요</span></div></div></div>` },

  { key: '햄버거 메뉴', name: '햄버거 메뉴', en: 'Hamburger menu', frame: 'br',
    desc: '줄 세 개(☰) 아이콘을 누르면 메뉴 서랍(드로어)이 옆에서 열리는 방식. 좁은 화면에서 많은 메뉴를 숨겨 둘 때 쓴다.',
    prompt: '헤더 왼쪽에 햄버거 아이콘 버튼(☰, aria-label 「메뉴 열기」, 44px). 누르면 폭 240px 드로어가 왼쪽에서 밀려 나오고 뒤는 반투명 어둡게, 바깥을 누르거나 ✕ 로 닫기. 점 세 개(⋮)는 「더 보기」로 따로 둡니다.',
    html: `<div class="xb-hdr"><i class="xb-hb"></i><b>우리 서비스</b><span class="xb-grow"></span><span class="xb-dots">⋮</span></div>
<div class="xb-bodyDim"><div class="k-line w60"></div><div class="k-line w80"></div></div>
<div class="xb-drawer"><b>메뉴</b><span class="xb-cur">홈</span><span>신청 내역</span><span>알림</span><span>설정</span></div>
<span class="xb-mk xb-m-a">☰ 서랍 열기</span><span class="xb-mk xb-m-b">⋮ = 더 보기</span>` },

  { key: '상세검색 Filter panel', name: '상세검색', en: 'Filter panel', frame: 'br',
    desc: '조건을 여러 개 골라 결과를 좁히는 영역. 적용된 조건은 칩으로 보이고, 펼친 폼에서 바꾸며, 결과 건수를 바로 확인한다.',
    prompt: '목록 위에 상세검색 영역: 적용 조건 칩(기간: 이번 달 ✕, 상태: 진행 중 ✕)과 「상세검색 ▴」 토글, 펼치면 기간·상태·담당 부서 선택 칸과 「초기화」「적용」 버튼, 결과 「총 128건」을 표시하세요.',
    html: `<div class="xb-p xb-tight"><div class="xb-r xb-rw"><span class="xb-chip xb-on2">기간: 이번 달<i>✕</i></span><span class="xb-chip xb-on2">상태: 진행 중<i>✕</i></span><span class="xb-grow"></span><span class="xb-b xb-sm">상세검색 ▴</span></div>
<div class="xb-box xb-form"><div class="xb-fg"><span class="xb-lb">기간</span><div class="xb-in xb-sel"><span>이번 달</span><i>▾</i></div></div><div class="xb-fg"><span class="xb-lb">상태</span><div class="xb-in xb-sel"><span>진행 중</span><i>▾</i></div></div><div class="xb-fg"><span class="xb-lb">담당 부서</span><div class="xb-in xb-sel"><span class="xb-ph">전체</span><i>▾</i></div></div>
<div class="xb-r xb-end xb-fg"><span class="xb-b xb-sm">초기화</span><span class="xb-b xb-bp xb-sm">적용</span></div></div>
<div class="xb-r xb-sp"><b>총 128건</b><span class="xb-hint">걸러 낸 결과 · 정렬은 순서만 바꿈</span></div></div>` },

  { key: '더보기 Show more', name: '더보기', en: 'Show more', frame: 'br',
    desc: '긴 글이나 긴 목록의 앞부분만 보여 주고 「더보기」를 누르면 이어서 펼치는 방식. 한 번에 다 보여 주지 않아 화면이 짧게 유지된다.',
    prompt: '긴 설명은 3줄까지만 보여 주고 끝에 「…더보기」 링크를 붙이세요. 목록은 5건씩 보이고 하단에 「더보기 (3/15)」 보조 버튼을 두어, 누르면 5건을 이어 붙이고 포커스는 새로 나온 첫 항목으로.',
    html: `<div class="xb-p"><div class="xb-c"><b>상품 설명</b><span class="xb-clamp">가볍고 조용한 무선 청소기입니다. 한 번 충전으로 50분 사용하고 필터는 물로 씻어 다시 쓸 수 있어요. 침구용 브러시와 틈새 노즐이 함께 들어 있으며…<u class="xb-lk">더보기</u></span></div>
<div class="xb-rows"><span>배송은 얼마나 걸리나요?</span><span>필터는 어떻게 씻나요?</span><span>보증 기간은 얼마인가요?</span></div>
<span class="xb-b xb-wide2">더보기 ▾ (3/15)</span></div>` },

  { key: '무한 스크롤 Infinite scroll', name: '무한 스크롤', en: 'Infinite scroll', frame: 'ph',
    desc: '목록 끝에 닿으면 자동으로 다음 항목을 이어서 불러오는 방식. 버튼을 누를 필요가 없고 아래로 계속 내려가며 볼 수 있다.',
    prompt: '목록 맨 아래 마지막 항목이 보이면(IntersectionObserver) 자동으로 다음 10건을 불러오고, 불러오는 동안 하단에 스피너 「불러오는 중」을 보여 주세요. 더 없으면 「마지막이에요」, 실패하면 「다시 시도」 버튼.',
    html: `<div class="xb-pp xb-ptight"><b class="xb-tt">새 소식</b>
<div class="xb-feed"><div class="xb-card2"><i class="xb-th"></i><div class="xb-c"><b>주말 마켓 안내</b><span class="xb-hint">어제</span></div></div>
<div class="xb-card2"><i class="xb-th"></i><div class="xb-c"><b>새 기능 업데이트</b><span class="xb-hint">2일 전</span></div></div>
<div class="xb-card2"><i class="xb-th"></i><div class="xb-c"><b>이용 약관 변경</b><span class="xb-hint">3일 전</span></div></div>
<div class="xb-card2 xb-fade"><i class="xb-th"></i><div class="xb-c"><b>고객센터 휴무</b><span class="xb-hint">4일 전</span></div></div></div>
<div class="xb-load"><i class="xb-spin"></i><span>불러오는 중…</span></div><span class="xb-mk xb-self">끝에 닿으면 자동으로 ↓</span><i class="xb-sbar"></i></div>` },

  { key: '가상 스크롤 Virtual scroll', name: '가상 스크롤', en: 'Virtual scroll', frame: 'br',
    desc: '행이 수만 개여도 지금 화면에 보이는 몇 줄만 실제로 그리고, 스크롤하는 만큼 위치를 바꿔 끼우는 기법. 화면이 느려지지 않는다.',
    prompt: '10,000행 표는 가상 스크롤로 만드세요: 화면에 보이는 행 + 위아래 여유 5행만 렌더링하고 나머지는 빈 공간(높이만 계산)으로 두며, 행 높이는 36px 고정, 스크롤바 길이는 전체 행 수에 맞추세요.',
    html: `<div class="xb-p xb-r xb-top"><div class="xb-c xb-grow"><span class="xb-ghost">▲ 위쪽 4,020행 — 그리지 않음</span>
<div class="xb-vt"><span><em>4,021</em>김하나 · 영업부</span><span><em>4,022</em>이도윤 · 개발팀</span><span><em>4,023</em>박서준 · 인사팀</span><span><em>4,024</em>최지우 · 재무팀</span><span><em>4,025</em>정민아 · 디자인</span></div>
<span class="xb-ghost">▼ 아래쪽 5,975행 — 그리지 않음</span></div>
<div class="xb-track"><i class="xb-thumb"></i></div></div>
<span class="xb-mk xb-self2">전체 10,000행 중 화면에 그린 행은 5개</span>` },

  { key: '스티키 헤더 Sticky header', name: '스티키 헤더', en: 'Sticky header', frame: 'br',
    desc: '화면을 아래로 내려도 위쪽에 계속 붙어 있는 머리 영역. 제목이나 표 머리가 따라와서 지금 어디를 보는지 잊지 않게 한다.',
    prompt: '주문 내역 표의 머리 행과 상단 헤더를 position: sticky; top: 0 으로 고정하세요. 스크롤하면 헤더 아래에 그림자를 보여 주고, 헤더 높이만큼 앵커 이동 시 위 여백(scroll-margin-top)을 두세요.',
    html: `<div class="xb-sticky"><div class="xb-stk-h"><b>주문 내역</b><span class="xb-hint">2026년 11월</span></div><div class="xb-stk-th"><span>주문번호</span><span>상품</span><span>금액</span></div></div>
<div class="xb-stk-body"><span class="xb-cut">…위로 지나간 행 (헤더 뒤로 숨음)</span><span class="xb-rw3"><em>20411</em><em>보온병</em><em>18,000</em></span><span class="xb-rw3"><em>20412</em><em>독서대</em><em>25,000</em></span><span class="xb-rw3"><em>20413</em><em>텀블러</em><em>12,500</em></span><span class="xb-rw3"><em>20414</em><em>수첩</em><em>6,000</em></span><span class="xb-rw3"><em>20415</em><em>필통</em><em>9,000</em></span></div>
<span class="xb-mk xb-m-c">↑ 내려도 붙어 있음</span><i class="xb-sbar2"></i>` },

  { key: '딥 링크 Deep link', name: '딥 링크', en: 'Deep link', frame: 'ph',
    desc: '메시지나 알림의 링크를 누르면 앱 첫 화면이 아니라 그 내용이 있는 화면으로 곧장 열리게 하는 링크. 앱이 없으면 설치 안내로 보낸다.',
    prompt: '배송 알림 링크를 딥 링크로 만드세요. 누르면 앱 홈을 거치지 않고 해당 주문 상세 화면이 바로 열리고, 뒤로 가기는 주문 목록으로 가야 합니다. 앱이 없으면 스토어 설치 화면으로 보내세요.',
    html: `<div class="xb-pp"><div class="xb-bubble"><span class="xb-hint">메시지</span><b>배송이 시작됐어요</b><u class="xb-lk">주문 #2041 보기 ›</u></div>
<span class="xb-arr xb-center">▼ 링크를 누르면</span>
<div class="xb-cols xb-mini"><div class="xb-c"><span class="xb-tg xb-bad">✕ 앱 첫 화면</span><div class="xb-msc"><b>홈</b><i class="xb-b1"></i><i class="xb-b1"></i><i class="xb-b1"></i></div><span class="xb-hint">직접 찾아 들어가야 함</span></div>
<div class="xb-c"><span class="xb-tg xb-good">○ 딥 링크</span><div class="xb-msc xb-hl2"><b>주문 #2041</b><i class="xb-b1 xb-b2"></i><span class="xb-hint">배송 중</span></div><span class="xb-hint">바로 그 화면</span></div></div></div>` },

  { key: '히어로 Hero section', name: '히어로', en: 'Hero section', frame: 'br',
    desc: '페이지 맨 위에서 가장 먼저 눈에 들어오는 큰 영역. 큰 제목, 한 줄 설명, 주 버튼 하나, 그림으로 이 서비스가 무엇인지 알린다.',
    prompt: '랜딩 첫 화면에 히어로 영역: 왼쪽에 큰 제목(28px 굵게) 「일정 관리, 한 곳에서 끝내세요」, 한 줄 설명, 주 버튼 「무료로 시작」과 보조 「둘러보기」, 오른쪽에 큰 그림. 높이는 화면의 70% 정도, 버튼은 한 줄에 주 버튼 하나만.',
    html: `<div class="xb-hdr"><b>일정노트</b><span class="xb-grow"></span><span class="xb-hint">기능</span><span class="xb-hint">요금</span><span class="xb-hint">로그인</span></div>
<div class="xb-hero"><div class="xb-hero-t"><span class="xb-eb">새로 나왔어요</span><b class="xb-h1">일정 관리,<br>한 곳에서 끝내세요 <i class="xb-n">1</i></b><span class="xb-hint">팀 일정·할 일·메모를 한 화면에 <i class="xb-n">2</i></span><div class="xb-r xb-rw"><span class="xb-b xb-bp xb-sm">무료로 시작</span><i class="xb-n">3</i><span class="xb-b xb-sm">둘러보기</span></div></div><div class="xb-hero-art"><i class="xb-n xb-n4">4</i><i class="xb-blob"></i></div></div>
<div class="xb-leg"><span>① 큰 제목</span><span>② 한 줄 설명</span><span>③ 주 버튼 하나</span><span>④ 그림</span></div>` },

  { key: '벤토 그리드 Bento grid', name: '벤토 그리드', en: 'Bento grid', frame: 'br',
    desc: '크기가 서로 다른 상자를 도시락 칸처럼 빈틈없이 짜 맞춘 격자. 중요한 내용은 큰 칸, 덜 중요한 내용은 작은 칸에 둔다.',
    prompt: '4열 격자에 칸 크기를 다르게 배치하세요: 「오늘 일정」은 2×2 큰 칸, 「진행률」은 세로 2칸, 「이번 주 목표」는 가로 2칸, 나머지는 1×1. 칸 간격 8px, 모서리 12px 둥글게, 빈 칸 없이 꽉 채우세요.',
    html: `<div class="xb-p"><div class="xb-bento"><div class="xb-bt xb-big xb-bg1"><b>오늘 일정</b><em>5건</em><span class="xb-hint">10:00 팀 회의 외</span></div><div class="xb-bt xb-bg2"><b>메모</b><em>12</em></div><div class="xb-bt xb-tall xb-bg3"><b>진행률</b><em>72%</em><i class="xb-bar"><i style="width:72%"></i></i></div><div class="xb-bt xb-bg4"><b>알림</b><em>3</em></div><div class="xb-bt xb-wd xb-bg2"><b>이번 주 목표</b><span class="xb-hint">4 / 6 완료</span></div><div class="xb-bt xb-bg4"><b>팀</b><em>8</em></div><div class="xb-bt xb-bg1"><b>파일</b><em>34</em></div></div></div>` },

  { key: '카드 그리드 Card grid', name: '카드 그리드', en: 'Card grid', frame: 'br',
    desc: '같은 크기의 카드를 같은 간격으로 N열에 나열한 배치. 상품·글 목록처럼 비슷한 것을 훑어볼 때 쓴다.',
    prompt: '상품 카드를 3열 그리드로 배치하세요(열 간격·행 간격 12px, 카드 높이 모두 같게). 카드 안은 이미지, 상품명, 가격 순서. 폭이 640px 이하이면 2열, 400px 이하이면 1열로 바꾸세요.',
    html: `<div class="xb-p"><div class="xb-r xb-sp"><b>인기 상품</b><span class="xb-mk">3열 · 간격 12px</span></div><div class="xb-cg"><div class="xb-pc"><i class="xb-pi"></i><b>보온병</b><span class="xb-hint">18,000원</span></div><div class="xb-pc"><i class="xb-pi"></i><b>독서대</b><span class="xb-hint">25,000원</span></div><div class="xb-pc"><i class="xb-pi"></i><b>텀블러</b><span class="xb-hint">12,500원</span></div><div class="xb-pc"><i class="xb-pi"></i><b>수첩</b><span class="xb-hint">6,000원</span></div><div class="xb-pc"><i class="xb-pi"></i><b>필통</b><span class="xb-hint">9,000원</span></div><div class="xb-pc"><i class="xb-pi"></i><b>책갈피</b><span class="xb-hint">3,000원</span></div></div></div>` },

  { key: '메이슨리 Masonry', name: '메이슨리', en: 'Masonry', frame: 'br',
    desc: '높이가 제각각인 사진·카드를 열마다 위에서부터 차곡차곡 쌓아 벽돌처럼 채우는 배치. 사진 모음에 자주 쓴다.',
    prompt: '사진 갤러리를 3열 메이슨리로 만드세요. 열 폭은 같고 이미지는 원래 비율대로 높이가 다르게, 새 사진은 가장 짧은 열 맨 아래에 붙이며 사진 간격은 8px로 하세요.',
    html: `<div class="xb-p"><div class="xb-r xb-sp"><b>사진 모음</b><span class="xb-mk">열 폭 같음 · 높이 제각각</span></div>
<div class="xb-ms"><div class="xb-col"><i class="xb-t1" style="height:70px"></i><i class="xb-t2" style="height:46px"></i><i class="xb-t3" style="height:64px"></i></div><div class="xb-col"><i class="xb-t3" style="height:44px"></i><i class="xb-t1" style="height:86px"></i><i class="xb-t2" style="height:50px"></i></div><div class="xb-col"><i class="xb-t2" style="height:58px"></i><i class="xb-t3" style="height:50px"></i><i class="xb-t1" style="height:74px"></i></div></div></div>` },

  { key: '스플릿 Split screen', name: '스플릿', en: 'Split screen', frame: 'br',
    desc: '화면을 좌우 반반으로 나눠 한쪽엔 그림이나 소개, 다른 쪽엔 폼을 두는 배치. 로그인·가입 화면에 흔하다.',
    prompt: '로그인 화면을 좌우 50:50 스플릿으로 만드세요. 왼쪽은 배경 그림과 소개 문구, 오른쪽은 이메일·비밀번호 폼과 「로그인」 주 버튼. 폭 768px 이하에서는 그림을 위로 올리거나 숨겨 폼만 보이게.',
    html: `<div class="xb-sp2"><div class="xb-sp-l"><b>함께 시작해요</b><span>팀 일정을 한눈에 모아 보세요</span><i class="xb-dotrow"><i></i><i></i><i></i></i></div>
<div class="xb-sp-r"><b>로그인</b><div class="xb-in"><span class="xb-ph">이메일</span></div><div class="xb-in"><span class="xb-ph">비밀번호</span></div><span class="xb-b xb-bp xb-wide">로그인</span><span class="xb-hint">계정이 없나요? 가입하기</span></div><span class="xb-mid2">50 : 50</span></div>` },

  { key: '사이드바 레이아웃', name: '사이드바 레이아웃', en: 'Sidebar layout', frame: 'br',
    desc: '왼쪽에 고정 폭 메뉴, 오른쪽에 넓은 본문을 두는 배치. 메뉴가 많고 화면을 오래 쓰는 관리 화면에 알맞다.',
    prompt: '관리 화면을 사이드바 레이아웃으로: 왼쪽 메뉴 폭 200px 고정(현재 메뉴 강조), 오른쪽은 나머지 폭을 차지하는 본문. 사이드바는 스크롤해도 고정하고, 폭 768px 이하에서는 햄버거로 접으세요.',
    html: `<div class="xb-lay"><nav class="xb-sb"><b>관리자</b><span class="xb-cur">대시보드</span><span>신청 관리</span><span>사용자</span><span>설정</span><em class="xb-mk xb-sbm">고정 폭</em></nav>
<div class="xb-main"><b>대시보드</b><div class="xb-r"><div class="xb-kp"><em>128</em><span class="xb-hint">신청</span></div><div class="xb-kp"><em>37</em><span class="xb-hint">대기</span></div></div><div class="k-line w80"></div><div class="k-line w60"></div><div class="k-line w70"></div><span class="xb-mk xb-self">나머지 폭 = 본문</span></div></div>` },

  { key: '마스터-디테일 Master-detail', name: '마스터-디테일', en: 'Master-detail', frame: 'br',
    desc: '왼쪽 목록에서 항목을 고르면 오른쪽에 그 상세가 나타나는 화면. 모바일에서는 나란히 두지 않고 목록을 누르면 상세 화면으로 넘어간다.',
    prompt: '메일 화면을 마스터-디테일로: 왼쪽 폭 120px 목록(선택 행 포인트 색 배경), 오른쪽 상세. 폭 640px 이하에서는 목록만 보이고 항목을 누르면 상세 전체 화면으로 이동하며 뒤로 가기 버튼을 두세요.',
    html: `<div class="xb-md"><div class="xb-ml"><b>받은 편지함</b><span class="xb-cur2">회의 일정 안내<em>오전 9:30</em></span><span>11월 정산 요청<em>어제</em></span><span>복지 포인트<em>11/28</em></span></div>
<div class="xb-mdt"><b>회의 일정 안내</b><span class="xb-hint">운영팀 · 오전 9:30</span><div class="k-line w80"></div><div class="k-line w70"></div><div class="k-line w50"></div></div></div>
<div class="xb-flow"><span class="xb-tg xb-good">웹: 나란히</span><span class="xb-tg xb-bad">모바일: 목록 → 상세로 이동</span><span class="xb-tiny"><i></i><em>→</em><i class="xb-t2b"></i></span></div>` },

  { key: '대시보드 Dashboard', name: '대시보드', en: 'Dashboard', frame: 'br',
    desc: '숫자 카드와 차트를 한 화면에 모아 현재 상황을 한눈에 보여 주는 화면. 가장 중요한 숫자를 맨 위에 둔다.',
    prompt: '운영 대시보드: 맨 위 숫자 카드 3개(신규 가입·처리 대기·만족도, 증감 ▲▼ 표시), 아래 주간 막대 차트(제목·요일 축·값 라벨), 기간 선택은 우상단 한 곳. 카드마다 숫자 28px, 라벨 12px.',
    html: `<div class="xb-p xb-tight"><div class="xb-r xb-sp"><b>운영 현황</b><span class="xb-b xb-sm">최근 7일 ▾</span></div>
<div class="xb-kpis"><div class="xb-kp"><span class="xb-hint">신규 가입</span><em>1,284</em><i class="xb-up2">▲ 12%</i></div><div class="xb-kp"><span class="xb-hint">처리 대기</span><em>37</em><i class="xb-dn2">▼ 5건</i></div><div class="xb-kp"><span class="xb-hint">만족도</span><em>4.6</em><i class="xb-up2">▲ 0.2</i></div></div>
<div class="xb-box"><b>요일별 접수</b><div class="xb-bars"><span><i style="height:30%"></i>월</span><span><i style="height:55%"></i>화</span><span><i style="height:45%"></i>수</span><span><i style="height:80%" class="xb-hi"></i>목</span><span><i style="height:60%"></i>금</span><span><i style="height:25%"></i>토</span><span><i style="height:20%"></i>일</span></div></div></div>` },

  { key: '매거진 Magazine', name: '매거진', en: 'Magazine layout', frame: 'br',
    desc: '잡지 지면처럼 큰 사진과 제목을 앞세우고, 글을 여러 단으로 나눠 읽기 좋게 놓는 배치. 읽을거리가 많은 화면에 쓴다.',
    prompt: '콘텐츠 첫 화면을 매거진형으로: 왼쪽 2/3에 큰 대표 사진 + 제목 오버레이, 오른쪽 1/3에 작은 기사 2개, 아래는 2단으로 나눈 본문. 단 사이 간격 16px, 제목은 굵은 세리프 느낌의 큰 글씨.',
    html: `<div class="xb-p xb-tight"><div class="xb-mag"><div class="xb-mag-hero"><span class="xb-eb2">특집</span><b>골목을 걷는 겨울 여행</b></div><div class="xb-mag-side"><div class="xb-mini2"><i></i><b>따뜻한 국물 맛집</b></div><div class="xb-mini2"><i></i><b>여행 짐 싸기 팁</b></div></div></div>
<div class="xb-cols xb-txt2"><div><div class="k-line w80"></div><div class="k-line"></div><div class="k-line w70"></div><div class="k-line"></div></div><div><div class="k-line"></div><div class="k-line w60"></div><div class="k-line"></div><div class="k-line w80"></div></div></div><span class="xb-mk xb-self">큰 사진 + 단 나눔 글</span></div>` },

  { key: 'Z 패턴 / F 패턴', name: 'Z 패턴 / F 패턴', en: 'Z-pattern / F-pattern', frame: 'br',
    desc: '사람이 화면을 훑는 눈길 순서에 맞춘 배치. 랜딩 페이지는 Z자(왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래)로, 글 목록은 F자로 읽힌다.',
    prompt: '랜딩 페이지는 Z 패턴으로: 왼쪽 위 로고 → 오른쪽 위 메뉴 → 가운데 큰 그림과 제목 → 오른쪽 아래 주 버튼 순서가 되게 배치하세요. 글 목록은 F 패턴으로 위 두 줄은 길게, 아래로 갈수록 왼쪽 정렬 짧은 줄.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-c xb-zf"><span class="xb-tg xb-good">Z 패턴 · 랜딩</span>
<svg viewBox="0 0 120 130" width="100%" height="104" role="img" aria-label="Z 패턴 와이어프레임"><rect x="1" y="1" width="118" height="128" rx="4" fill="#fff" stroke="#dfe2e6"/><rect x="8" y="8" width="24" height="8" rx="2" fill="#256ef4"/><rect x="68" y="9" width="12" height="6" rx="2" fill="#cfd4d9"/><rect x="85" y="9" width="12" height="6" rx="2" fill="#cfd4d9"/><rect x="102" y="9" width="10" height="6" rx="2" fill="#cfd4d9"/><rect x="8" y="30" width="104" height="48" rx="3" fill="#eef1f7"/><rect x="8" y="88" width="48" height="6" rx="2" fill="#cfd4d9"/><rect x="8" y="98" width="34" height="6" rx="2" fill="#cfd4d9"/><rect x="76" y="106" width="36" height="16" rx="4" fill="#256ef4"/><polyline points="20,12 106,12 14,92 100,114" fill="none" stroke="#de3412" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="100,114 92,113 95,108" fill="#de3412"/></svg></div>
<div class="xb-c xb-zf"><span class="xb-tg xb-good">F 패턴 · 글 목록</span>
<svg viewBox="0 0 120 130" width="100%" height="104" role="img" aria-label="F 패턴 와이어프레임"><rect x="1" y="1" width="118" height="128" rx="4" fill="#fff" stroke="#dfe2e6"/><rect x="8" y="10" width="104" height="7" rx="2" fill="#cfd4d9"/><rect x="8" y="26" width="80" height="7" rx="2" fill="#cfd4d9"/><rect x="8" y="46" width="52" height="5" rx="2" fill="#e3e6ea"/><rect x="8" y="58" width="30" height="5" rx="2" fill="#e3e6ea"/><rect x="8" y="70" width="44" height="5" rx="2" fill="#e3e6ea"/><rect x="8" y="82" width="26" height="5" rx="2" fill="#e3e6ea"/><rect x="8" y="94" width="38" height="5" rx="2" fill="#e3e6ea"/><rect x="8" y="106" width="22" height="5" rx="2" fill="#e3e6ea"/><polyline points="8,13 110,13" fill="none" stroke="#de3412" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="8,29 86,29" fill="none" stroke="#de3412" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="10,29 10,118" fill="none" stroke="#de3412" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="10,120 7,113 13,113" fill="#de3412"/></svg></div></div>
<span class="xb-hint">빨간 점선 = 눈이 지나가는 길. 중요한 것은 이 길 위에 둡니다.</span></div>` },

  { key: '풀블리드 Full bleed', name: '풀블리드', en: 'Full bleed', frame: 'br',
    desc: '그림이나 색 면이 여백 없이 화면 좌우 끝까지 꽉 차게 놓이는 배치. 시원하고 몰입감 있지만 글자는 안전한 안쪽에 둔다.',
    prompt: '기사 상단 대표 이미지를 풀블리드로: 좌우 여백 없이 화면 폭 100%로 채우고(비율 16:9), 제목 글자는 좌우 16px 안쪽에 두세요. 본문 글은 여백을 유지하고 이미지만 가장자리까지 가게.',
    html: `<div class="xb-p"><div class="xb-cols">
<div class="xb-c"><span class="xb-tg xb-bad">✕ 여백 안의 그림</span><div class="xb-pg"><div class="xb-pg-in"><i class="xb-fb xb-fb-in"></i></div><b>여행 후기</b><div class="k-line w80"></div><div class="k-line w60"></div></div></div>
<div class="xb-c"><span class="xb-tg xb-good">○ 풀블리드</span><div class="xb-pg"><i class="xb-fb xb-fb-full"><em class="xb-edge xb-el">◂</em><em class="xb-edge xb-er2">▸</em></i><div class="xb-pg-in"><b>여행 후기</b><div class="k-line w80"></div><div class="k-line w60"></div></div></div></div></div>
<span class="xb-hint">그림만 가장자리까지, 글은 안쪽 여백을 지켜요.</span></div>` },

  { key: '세이프 에어리어 Safe area', name: '세이프 에어리어', en: 'Safe area', frame: 'ph',
    desc: '노치·상태 막대·홈 인디케이터처럼 화면이 가려지는 가장자리를 피해, 글자와 버튼이 안전하게 보이는 안쪽 영역.',
    prompt: '화면 상단·하단 안전 영역(safe-area-inset-top/bottom)만큼 안쪽에 제목과 버튼을 배치하세요. 배경 그림은 가장자리까지 채우되, 「공유하기」 버튼은 홈 인디케이터 위 16px에 두고 가려지지 않게 하세요.',
    html: `<div class="xb-sa-bg"></div>
<div class="xb-sa-top"><span>상태 막대 · 노치</span></div>
<div class="xb-sa-in"><b>여행 앨범</b><span>제주 · 12월 1일</span><span class="xb-grow"></span><span class="xb-sa-btn">공유하기</span></div>
<div class="xb-sa-bot"><span>홈 인디케이터</span></div>
<span class="xb-sa-lb">안전 영역</span>` },

  { key: '반응형 Responsive / 브레이크포인트', name: '반응형 / 브레이크포인트', en: 'Responsive / Breakpoint', frame: 'br',
    desc: '화면 폭이 달라지면 같은 내용을 다른 모양으로 다시 배치하는 방식. 배치가 바뀌는 기준 폭이 브레이크포인트다.',
    prompt: '카드 목록을 반응형으로: 폭 1024px 이상 3열, 641~1023px 2열, 640px 이하 1열. 브레이크포인트는 CSS 미디어 쿼리(max-width: 640px 등)로 지정하고 카드 간격은 16px 그대로.',
    html: `<div class="xb-p"><div class="xb-rsp"><div class="xb-c xb-mid"><div class="xb-dv xb-d3"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>3열</b><span class="xb-hint">≥1024px</span></div>
<div class="xb-c xb-mid"><div class="xb-dv xb-d2"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>2열</b><span class="xb-hint">641~1023</span></div>
<div class="xb-c xb-mid"><div class="xb-dv xb-d1"><i></i><i></i><i></i></div><b>1열</b><span class="xb-hint">≤640px</span></div></div>
<div class="xb-ruler"><span>넓은 화면</span><i></i><span>좁은 화면</span></div><span class="xb-hint">기준 폭(브레이크포인트)에서 배치가 바뀜</span></div>` }
);
