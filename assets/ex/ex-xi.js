/* 사전 예시 카드 — 19. 새로 더한 컴포넌트 (겹쳐 뜨는 것 · 알리는 것 · 고르는 것 · 입력하는 것 · 누르는 것) */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '큰 작업 시트 Tearsheet', name: '큰 작업 시트', en: 'Tearsheet', frame: 'br',
    desc: '화면 대부분을 덮고 올라오는 큰 작업 창. 위쪽에 뒤 화면이 살짝 보여서 「지금 이 작업 중」이라는 맥락이 남고, 안에서 여러 단계를 이어 간다.',
    prompt: '「새 프로젝트 만들기」를 큰 작업 시트로: 화면 폭 거의 전체, 위쪽 24px만 남기고 아래에서 올라옴, 뒤 화면은 딤. 왼쪽에 단계(기본 정보·멤버·검토), 오른쪽에 입력칸, 아래에 「이전」「다음」 버튼 고정. Esc 로 닫기. 작은 모달로 만들지 않기.',
    html: `<div class="xi-pg"><div class="k-line" style="width:40%"></div><div class="k-line" style="width:70%"></div></div><div class="xi-ov"></div><span class="xi-cap" style="right:20px;top:3px">뒤 화면이 보임</span><div class="xi-sheet"><div class="xi-hd"><span>새 프로젝트 만들기</span><i>✕</i></div><div class="xi-sbody"><ol class="xi-steps"><li class="done">✓ 기본 정보</li><li class="on">2 멤버</li><li>3 검토</li></ol><div class="xi-col" style="flex:1"><span class="xi-lb">멤버 추가</span><span class="xi-in">이름 또는 이메일 <i>＋</i></span><span class="xi-row">김하늘 · 기획</span><span class="xi-row">박도윤 · 개발</span></div></div><div class="xi-ft"><button type="button" class="w-btn sm">이전</button><button type="button" class="w-btn sm primary">다음</button></div></div>` },

  { key: '설정 대화상자 Settings dialog', name: '설정 대화상자', en: 'Settings dialog', frame: 'br',
    desc: '왼쪽에 설정 종류 목록, 오른쪽에 그 종류의 설정이 나오는 큰 창. 설정이 많을 때 한 창에서 여러 갈래를 오간다.',
    prompt: '프로필 메뉴의 「설정」을 누르면 중앙에 설정 대화상자(너비 560px): 왼쪽 목록(계정·모양·알림), 선택 항목은 파란 글씨와 왼쪽 막대, 오른쪽에 스위치 설정 행들. 변경은 바로 저장하고 아래 「닫기」만 둔다.',
    html: `<div class="xi-pg"><div class="k-line" style="width:50%"></div><div class="k-line" style="width:80%"></div></div><div class="xi-ov"></div><div class="xi-dlg xi-c" style="width:92%;height:84%"><div class="xi-hd"><span>설정</span><i>✕</i></div><div class="xi-split"><div class="xi-nav"><span>계정</span><span>모양</span><span class="on">알림</span><span>연결된 앱</span></div><div class="xi-bd" style="gap:9px"><b style="font-size:12.5px">알림</b><div class="xi-set"><span>이메일로 받기<small>주간 요약</small></span><u class="xi-sw on"></u></div><div class="xi-set"><span>앱 푸시<small>댓글·멘션</small></span><u class="xi-sw on"></u></div><div class="xi-set"><span>방해 금지 시간<small>22:00 ~ 07:00</small></span><u class="xi-sw"></u></div></div></div></div>` },

  { key: '보기 설정 창 View settings dialog', name: '보기 설정 창', en: 'View settings dialog', frame: 'br',
    desc: '표를 어떻게 보여 줄지(정렬·필터·묶음)를 탭으로 나눠 한 창에서 한꺼번에 바꾸고 「적용」으로 반영한다.',
    prompt: '표 위 톱니 버튼을 누르면 「보기 설정」 창: 탭 3개(정렬·필터·묶음), 정렬 탭에는 「열 선택 + 오름/내림」 행을 추가할 수 있음. 아래 왼쪽 「초기화」, 오른쪽 「취소」「적용」. 적용 전에는 표가 바뀌지 않음.',
    html: `<div class="xi-pg"><table class="w-table"><tr><th>주문번호</th><th>고객</th><th class="n">금액</th></tr><tr><td>A-102</td><td>한솔상사</td><td class="n">120,000</td></tr><tr><td>A-103</td><td>누리상회</td><td class="n">85,000</td></tr></table></div><div class="xi-ov"></div><div class="xi-dlg xi-c" style="width:86%"><div class="xi-hd"><span>보기 설정</span><i>✕</i></div><div class="w-tabs sm"><span>정렬</span><span class="on">필터</span><span>묶음</span></div><div class="xi-bd"><div class="xi-fr"><span class="xi-in">금액 ▾</span><span class="xi-in">이상 ▾</span><span class="xi-in">100,000</span></div><div class="xi-fr"><span class="xi-in">고객 ▾</span><span class="xi-in">포함 ▾</span><span class="xi-in">상</span></div><span class="w-link">＋ 조건 추가</span></div><div class="xi-ft" style="justify-content:space-between"><button type="button" class="w-btn sm text">초기화</button><span class="row"><button type="button" class="w-btn sm">취소</button><button type="button" class="w-btn sm primary">적용</button></span></div></div>` },

  { key: '값 도움 창 Value help dialog', name: '값 도움 창', en: 'Value help dialog', frame: 'br',
    desc: '거래처·계정 같은 코드값이 너무 많을 때, 조건으로 검색해서 표에서 골라 입력칸에 넣어 주는 큰 선택 창.',
    prompt: '「거래처」 입력칸 오른쪽 돋보기를 누르면 값 도움 창: 위에 검색 조건(코드·이름)과 「검색」, 아래 결과 표(체크박스 + 코드 + 이름), 맨 아래 「2건 선택」과 「확인」「취소」. 다중 선택 가능, 확인하면 입력칸에 채우고 닫음.',
    html: `<div class="xi-pg"><span class="xi-lb">거래처</span><span class="xi-in" style="width:60%">&nbsp;<i>🔍</i></span></div><div class="xi-ov"></div><div class="xi-dlg xi-c" style="width:94%;height:92%"><div class="xi-hd"><span>거래처 선택</span><i>✕</i></div><div class="xi-bd"><div class="xi-fr"><span class="xi-in">코드</span><span class="xi-in">이름 : 한</span><button type="button" class="w-btn sm primary">검색</button></div><table class="w-table"><tr><th></th><th>코드</th><th>거래처명</th></tr><tr><td>☑</td><td>C-0012</td><td>한솔상사</td></tr><tr><td>☑</td><td>C-0034</td><td>한빛물산</td></tr><tr><td>☐</td><td>C-0107</td><td>한결유통</td></tr></table></div><div class="xi-ft" style="justify-content:space-between"><span class="w-p">2건 선택</span><span class="row"><button type="button" class="w-btn sm">취소</button><button type="button" class="w-btn sm primary">확인</button></span></div></div>` },

  { key: '정보 창 About modal', name: '정보 창', en: 'About modal', frame: 'br',
    desc: '앱 안에서 「이 제품이 무엇인지」를 알려 주는 작은 창. 이름·버전·저작권을 보이고, 탭으로 법적 고지와 라이선스를 둔다.',
    prompt: '도움말 메뉴의 「정보」를 누르면 중앙에 작은 모달: 로고 자리, 제품명 「한결 회계」, 버전 3.4.1, 저작권 한 줄, 아래 탭 「정보 / 법적 고지」. 탭 안에서 오픈소스 라이선스 목록 스크롤. 닫기 버튼 하나.',
    html: `<div class="xi-pg"><div class="k-line" style="width:60%"></div><div class="k-line" style="width:35%"></div></div><div class="xi-ov"></div><div class="xi-dlg xi-c" style="width:240px"><div class="xi-hd"><span>정보</span><i>✕</i></div><div class="xi-bd" style="align-items:center;text-align:center;gap:4px"><span class="xi-logo">한</span><b style="font-size:13.5px">한결 회계</b><span class="w-p">버전 3.4.1 (2026.11)</span><span class="w-p" style="font-size:10.5px">© 2026 한결소프트. 모든 권리 보유.</span></div><div class="w-tabs sm" style="justify-content:center"><span class="on">정보</span><span>법적 고지</span></div><div class="xi-ft"><button type="button" class="w-btn sm">닫기</button></div></div>` },

  { key: "새 소식 팝오버 What's new popover", name: '새 소식 팝오버', en: "What's new popover", frame: 'br',
    desc: '메뉴 바로 옆에 카드로 떠서 「이번 업데이트에 이런 게 생겼어요」를 알리는 제품 공지. 이미지와 「더 보기」 링크가 붙는다.',
    prompt: '왼쪽 메뉴의 「새 소식」 항목 오른쪽에 팝오버 카드(너비 200px): 이미지 자리, 제목 「일정 공유가 쉬워졌어요」, 두 줄 설명, 「더 보기 →」 링크, 오른쪽 위 ✕. 메뉴 항목에 새 소식 점 표시, 한 번 닫으면 다시 안 띄움.',
    html: `<div class="w-split"><div class="w-side" style="width:110px"><b>메뉴</b><span>홈</span><span>일정</span><span class="on">새 소식 <em class="xi-dot"></em></span><span>설정</span></div><div class="xi-pg"><div class="k-line" style="width:50%"></div><div class="k-line" style="width:80%"></div></div></div><div class="xi-pop" style="left:116px;top:76px;width:190px"><span class="xi-arrow-l"></span><i class="xi-x">✕</i><div class="xi-img" style="height:56px"></div><b>일정 공유가 쉬워졌어요</b><span class="w-p" style="font-size:11px">링크 하나로 팀원에게 일정을 보내 보세요.</span><span class="w-link">더 보기 →</span></div>` },

  { key: '알림 서랍 Notification drawer', name: '알림 서랍', en: 'Notification drawer', frame: 'br',
    desc: '머리글의 종 아이콘을 누르면 오른쪽에서 열리는, 알림을 모아 보는 패널. 날짜별로 묶고 「모두 읽음」으로 한 번에 정리한다.',
    prompt: '헤더 오른쪽 종 아이콘(빨간 숫자 3)을 누르면 오른쪽에서 너비 240px 서랍이 열림: 위에 「알림」과 「모두 읽음」, 「오늘」「어제」로 묶은 목록, 안 읽은 항목은 파란 점과 연한 파랑 바탕. Esc 로 닫고 종 아이콘으로 포커스 복귀.',
    html: `<div class="w-header" style="height:36px"><span class="logo">●</span><span class="w-util">🔔 <em class="xi-cnt">3</em></span></div><div class="xi-pg"><div class="k-line" style="width:50%"></div><div class="k-line" style="width:80%"></div></div><div class="xi-ov" style="top:36px"></div><div class="xi-drawer"><div class="xi-hd"><span>알림</span><span class="w-link" style="font-weight:400">모두 읽음</span></div><div class="xi-grp">오늘</div><div class="xi-nt on"><em class="xi-dot"></em><span>박도윤님이 댓글을 남겼어요<small>10분 전</small></span></div><div class="xi-nt on"><em class="xi-dot"></em><span>결재 요청이 도착했어요<small>1시간 전</small></span></div><div class="xi-grp">어제</div><div class="xi-nt"><em class="xi-dot off"></em><span>정산이 완료되었어요<small>어제 17:20</small></span></div></div>` },

  { key: '단축키 목록 창 Hotkeys dialog', name: '단축키 목록 창', en: 'Hotkeys dialog', frame: 'br',
    desc: '? 키를 누르면 뜨는, 쓸 수 있는 단축키 전체 표. 어디서나 되는 것과 이 화면에서만 되는 것을 묶어서 보여 준다.',
    prompt: '화면 어디서든 ? 키를 누르면 「단축키」 창: 「전역」 묶음(검색 /, 새로 만들기 N)과 「이 화면」 묶음(다음 항목 J, 이전 항목 K)을 두 열로, 각 행은 설명 + 키캡. Esc 로 닫기. 입력칸에 글자를 칠 때는 열리지 않음.',
    html: `<div class="xi-pg"><div class="k-line" style="width:50%"></div><div class="k-line" style="width:80%"></div></div><div class="xi-ov"></div><div class="xi-dlg xi-c" style="width:94%"><div class="xi-hd"><span>단축키</span><i>✕</i></div><div class="xi-bd" style="flex-direction:row;gap:14px"><div class="xi-col" style="flex:1"><b class="xi-grp" style="padding:0">전역</b><div class="xi-kr"><span>검색</span><kbd class="xi-kbd">/</kbd></div><div class="xi-kr"><span>새로 만들기</span><kbd class="xi-kbd">N</kbd></div><div class="xi-kr"><span>단축키 보기</span><kbd class="xi-kbd">?</kbd></div></div><div class="xi-col" style="flex:1"><b class="xi-grp" style="padding:0">이 화면</b><div class="xi-kr"><span>다음 항목</span><kbd class="xi-kbd">J</kbd></div><div class="xi-kr"><span>이전 항목</span><kbd class="xi-kbd">K</kbd></div><div class="xi-kr"><span>전체 선택</span><span><kbd class="xi-kbd">Ctrl</kbd> <kbd class="xi-kbd">A</kbd></span></div></div></div></div>` },

  { key: '이미지 크게 보기 Image viewer (Lightbox)', name: '이미지 크게 보기', en: 'Image viewer (Lightbox)', frame: 'br',
    desc: '목록의 작은 사진을 누르면 화면 위로 덮어 크게 키워 보여 주는 보기. 좌우로 넘기고, 확대·회전 도구가 붙는다.',
    prompt: '사진 썸네일을 누르면 어두운 덮개 위에 사진을 크게: 가운데 이미지, 좌우 ‹ › 넘김, 위 오른쪽 ✕, 아래 가운데 「3 / 12」와 회전·확대·축소 도구 막대. ← → 로 넘기고 Esc 로 닫음, 닫으면 눌렀던 썸네일로 포커스 복귀.',
    html: `<div class="xi-pg" style="flex-direction:row;gap:6px"><div class="xi-img" style="width:56px;height:44px"></div><div class="xi-img" style="width:56px;height:44px"></div><div class="xi-img" style="width:56px;height:44px"></div></div><div class="xi-ov" style="background:rgba(10,12,16,.88)"></div><i class="xi-x xi-light" style="position:absolute;right:12px;top:8px;z-index:4">✕</i><span class="xi-nv" style="left:10px">‹</span><span class="xi-nv" style="right:10px">›</span><div class="xi-big"><div class="xi-img" style="width:100%;height:100%"></div></div><div class="xi-tools"><span>3 / 12</span><span>↻</span><span>＋</span><span>－</span></div>` },

  { key: '파일 미리보기 File viewer', name: '파일 미리보기', en: 'File viewer', frame: 'br',
    desc: 'PDF 같은 파일을 내려받지 않고 화면 안에서 바로 열어 본다. 쪽 이동과 문서 안 검색 도구가 위에 붙는다.',
    prompt: '첨부 파일 「견적서.pdf」를 누르면 미리보기 창: 위에 파일명, 쪽 번호(1 / 3)와 이전·다음, 문서 안 검색칸, 오른쪽 「내려받기」. 본문은 쪽 모양 흰 종이, 검색어는 노란 표시. 내려받지 않고도 읽을 수 있게.',
    html: `<div class="xi-dlg" style="inset:8px;width:auto;border:1px solid var(--l)"><div class="xi-hd"><span>📄 견적서.pdf</span><span class="row"><button type="button" class="w-btn sm">내려받기</button><i>✕</i></span></div><div class="xi-fr" style="padding:6px 12px;background:#f4f5f6;border-bottom:1px solid var(--l)"><span>‹ 1 / 3 ›</span><span class="xi-in" style="flex:1">🔍 합계</span><span class="w-p">1/2</span></div><div class="xi-paper"><b>견 적 서</b><span class="k-line" style="width:70%"></span><span class="k-line" style="width:90%"></span><span>총 <mark class="xi-mk">합계</mark> 금액 1,240,000원</span><span class="k-line" style="width:60%"></span></div></div>` },

  { key: '바코드 스캐너 Barcode scanner', name: '바코드 스캐너', en: 'Barcode scanner', frame: 'ph',
    desc: '휴대폰 카메라로 바코드나 QR 을 읽는 화면. 네모 칸 안에 맞추면 읽히고, 성공과 실패를 짧은 글로 알려 준다.',
    prompt: '「상품 조회」 화면에서 스캐너 열기: 카메라 화면 위에 정사각 안내 틀(네 모서리만 굵게)과 가로 스캔 선, 위에 「바코드를 사각형 안에 맞춰 주세요」, 아래 「손전등」「직접 입력」 버튼. 읽으면 진동과 함께 「인식했어요」, 실패하면 「다시 시도」 안내.',
    html: `<div class="xi-cam"><div class="xi-cam-top"><span>✕</span><b>상품 조회</b><span>⚡</span></div><p class="xi-cam-tx">바코드를 사각형 안에 맞춰 주세요</p><div class="xi-fr4"><i></i><i></i><i></i><i></i><div class="xi-bars"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><u class="xi-scan"></u></div><div class="xi-cam-btm"><span class="xi-pill">⚡ 손전등</span><span class="xi-pill">⌨ 직접 입력</span></div></div>` },

  { key: '편집 메뉴 Edit menu', name: '편집 메뉴', en: 'Edit menu', frame: 'ph',
    desc: '글자를 꾹 눌러 고르면 선택 영역 위에 뜨는 「잘라내기 · 복사 · 붙여넣기」 말풍선 줄. 칸이 좁으면 › 로 다음 줄을 넘긴다.',
    prompt: '메모 본문에서 단어를 길게 눌러 선택하면 선택 영역 바로 위에 어두운 말풍선 메뉴(잘라내기·복사·붙여넣기·›): 선택 영역 양 끝에 둥근 손잡이, 말풍선 꼬리는 선택 영역을 가리킴. 화면 위쪽이 모자라면 아래로 뒤집어 표시.',
    html: `<div class="k-appbar"><span class="ic">‹</span><b>메모</b><span class="ic">✓</span></div><div class="xi-memo"><div class="xi-em"><span>잘라내기</span><span>복사</span><span>붙여넣기</span><span>›</span><i></i></div><p>내일 오전 회의 전에 <span class="xi-sel"><s class="xi-h xi-l"></s>견적서 초안<s class="xi-h r"></s></span>을 팀원에게 보내고 일정을 다시 확인한다.</p></div>` },

  { key: '보조 창 Panel (utility window)', name: '보조 창', en: 'Panel (utility window)', frame: 'br',
    desc: '본 창 위에 작게 떠 있는 도구 창(찾기·검사기). 시트와 달리 화면을 막지 않아서, 떠 있는 채로 뒤 문서를 계속 고칠 수 있다.',
    prompt: '문서 편집 창 오른쪽 위에 작은 「찾기」 보조 창(너비 150px)이 떠 있음: 얇은 제목 줄, 검색칸, 「이전」「다음」. 뒤 문서는 딤 없이 그대로 편집 가능하고, 본 창을 누르면 보조 창 제목은 옅어짐. 시트처럼 막지 않기.',
    html: `<div class="xi-pg"><b class="w-h">회의록</b><div class="k-line" style="width:90%"></div><div class="k-line" style="width:75%"></div><div class="k-line" style="width:85%"></div><div class="k-line" style="width:40%"></div></div><div class="xi-util"><div class="xi-ut">찾기 <i>✕</i></div><div class="xi-bd" style="padding:8px"><span class="xi-in">회의</span><div class="row"><button type="button" class="w-btn sm">이전</button><button type="button" class="w-btn sm">다음</button></div></div></div><span class="xi-cap" style="left:14px;bottom:12px">뒤 문서도 계속 눌러 고칠 수 있음</span>` },

  { key: '창 Window', name: '창', en: 'Window', frame: 'br',
    desc: '데스크톱 앱의 독립된 창. 크기를 바꾸고 여러 개를 겹쳐 띄우며, 지금 쓰는 창은 제목 줄이 진하고 나머지는 옅다.',
    prompt: '데스크톱 앱에서 창 두 개를 겹쳐 띄움: 앞 창(활성)은 진한 제목 줄·그림자, 뒤 창(비활성)은 옅은 제목 줄. 제목 줄 오른쪽에 최소화·최대화·닫기, 오른쪽 아래 모서리를 끌어 크기 변경. 창을 누르면 맨 앞으로.',
    html: `<div class="xi-win xi-back" style="left:12px;top:12px;width:62%;height:130px"><div class="xi-wt"><span>보고서.doc</span><span>— ▢ ✕</span></div><div class="xi-bd"><div class="k-line" style="width:80%"></div><div class="k-line" style="width:60%"></div></div></div><div class="xi-win xi-front" style="left:34%;top:60px;width:62%;height:150px"><div class="xi-wt"><span>계산표.xls</span><span>— ▢ ✕</span></div><div class="xi-bd"><div class="k-line" style="width:70%"></div><div class="k-line" style="width:85%"></div><div class="k-line" style="width:50%"></div></div><i class="xi-rs">◢</i></div><span class="xi-cap" style="right:8px;top:36px">비활성 창</span><span class="xi-cap" style="left:14px;bottom:8px">활성 창 · 모서리를 끌어 크기 변경</span>` },

  { key: '포커스 가두기 Focus trap', name: '포커스 가두기', en: 'Focus trap', frame: 'br',
    desc: '대화상자가 열려 있는 동안 Tab 키가 그 안에서만 돌게 하는 규칙. 마지막 칸에서 Tab 을 누르면 뒤 화면이 아니라 첫 칸으로 돌아온다.',
    prompt: '삭제 확인 대화상자가 열리면 첫 포커스는 「취소」 버튼. Tab 은 취소 → 삭제 → 닫기(✕) → 다시 취소로 순환하고 Shift+Tab 은 반대로. 뒤 화면 링크·버튼으로는 포커스가 나가지 않음. 닫으면 열었던 버튼으로 포커스 복귀.',
    html: `<div class="xi-pg"><span class="w-link">뒤 화면 링크</span><button type="button" class="w-btn sm">뒤 화면 버튼</button></div><div class="xi-ov"></div><span class="xi-cap" style="left:10px;top:60px;background:#fde8e4;border-color:#f2b3a8;color:#b3261e">✕ 여기로는 못 나감</span><div class="xi-dlg xi-c" style="width:230px;top:55%"><div class="xi-hd"><span>삭제할까요?</span><i class="xi-fo">✕</i></div><div class="xi-bd"><span class="w-p">삭제하면 되돌릴 수 없어요.</span></div><div class="xi-ft"><button type="button" class="w-btn sm xi-fo on">취소</button><button type="button" class="w-btn sm danger xi-fo">삭제</button></div></div><div class="xi-loop"><span>① 취소</span><span>→ ② 삭제</span><span>→ ③ ✕</span><span>↺ ①</span></div>` },

  { key: '경고 문구 Warning text', name: '경고 문구', en: 'Warning text', frame: 'br',
    desc: '본문 한가운데에서 느낌표 아이콘과 굵은 글씨로 「이건 꼭 알아야 한다」를 짚는 문구. 상자가 없어 흐름을 끊지 않는다.',
    prompt: '신청 안내 본문 중간에 경고 문구: 왼쪽에 둥근 느낌표 아이콘, 오른쪽에 굵은 글씨 「제출한 뒤에는 내용을 고칠 수 없습니다.」. 배경 상자 없이 본문과 같은 폭, 아이콘은 읽기 이름 「경고」.',
    html: `<div class="w-main"><b class="w-h">증명서 발급 신청</b><p class="w-p">신청서를 제출하면 담당자가 3일 안에 확인합니다. 수수료는 발급 후 결제합니다.</p><div class="xi-wt2"><span class="xi-ex">!</span><b>제출한 뒤에는 내용을 고칠 수 없습니다.</b></div><p class="w-p">내용을 꼭 확인한 뒤 아래 버튼을 눌러 주세요.</p><button type="button" class="w-btn primary">제출하기</button><span class="xi-cap" style="right:12px;bottom:12px">상자 없이 본문 속에</span></div>` },

  { key: '완료 패널 Confirmation panel', name: '완료 패널', en: 'Confirmation panel', frame: 'br',
    desc: '신청이 끝났을 때 큰 색 상자로 「접수됐어요」와 접수번호를 보여 준다. 다음에 무엇을 하면 되는지 아래에 이어 적는다.',
    prompt: '신청 마지막 화면에 완료 패널: 큰 초록 상자, 가운데 굵은 흰 글씨 「신청이 접수되었습니다」, 아래 「접수번호 2026-0341」. 상자 밖 아래에 「다음에 할 일」 안내 두 줄과 「홈으로」 버튼.',
    html: `<div class="w-main" style="gap:8px"><div class="xi-conf"><b>신청이 접수되었습니다</b><span>접수번호 <strong>2026-0341</strong></span></div><b class="w-sub">다음에 할 일</b><ul class="w-list"><li>접수 확인 메일이 발송됩니다.</li><li>처리 결과는 3일 안에 알려 드립니다.</li></ul><button type="button" class="w-btn">홈으로</button></div>` },

  { key: '서비스 단계 표시 Phase banner', name: '서비스 단계 표시', en: 'Phase banner', frame: 'br',
    desc: '머리글 바로 아래의 얇은 띠로 「이 서비스는 아직 베타예요」를 알리고 의견 보내기 링크를 붙인다.',
    prompt: '머리글 바로 아래에 얇은 단계 표시 띠: 「베타」 태그 + 「새로 만든 서비스입니다. 여러분의 의견으로 개선합니다. 의견 보내기」(링크). 높이 32px, 아래 구분선, 알파는 「알파」 태그로 바꿔 씀.',
    html: `<div class="w-header" style="height:40px"><span class="logo">● 민원24</span><nav><span class="on">홈</span><span>신청</span></nav></div><div class="xi-phase"><span class="w-tag blue">베타</span><span>새로 만든 서비스입니다. 의견으로 더 좋아집니다. <u class="w-link">의견 보내기</u></span></div><div class="w-main"><b class="w-h">신청 현황</b><div class="k-line" style="width:70%"></div><div class="k-line" style="width:50%"></div></div>` },

  { key: '체험판 상태 줄 Trial bar', name: '체험판 상태 줄', en: 'Trial bar', frame: 'br',
    desc: '무료 체험 중인 계정에 맨 위로 「체험 14일 중 3일 남음」과 업그레이드 버튼을 늘 보여 주는 상태 줄.',
    prompt: '화면 맨 위에 체험판 상태 줄(높이 36px, 연한 노랑): 「무료 체험 3일 남음」과 얇은 진행 막대, 오른쪽 「요금제 보기」 버튼. 이전에 닫을 수 없고 체험이 끝나면 빨강으로 바뀜. 공지 배너와 다른 계정 상태.',
    html: `<div class="xi-trial"><span><b>무료 체험</b> 3일 남음</span><u class="xi-pb"><i style="width:80%"></i></u><button type="button" class="w-btn sm primary">요금제 보기</button></div><div class="w-header" style="height:40px"><span class="logo">● 모아</span><nav><span class="on">프로젝트</span><span>팀</span></nav></div><div class="w-main"><b class="w-h">프로젝트</b><div class="k-row"></div><div class="k-row"></div></div>` },

  { key: '미터 Meter', name: '미터', en: 'Meter', frame: 'br',
    desc: '저장 공간처럼 「지금 얼마나 찼는지」를 막대로 보여 준다. 색으로 정보·긍정·주의·부정 단계를 알리고, 끝이 정해진 양이라는 점이 진행 바와 다르다.',
    prompt: '저장 공간 사용량을 미터로: 「42GB / 100GB」 라벨과 가로 막대(높이 8px). 70% 미만 파랑, 70~90% 주황, 90% 이상 빨강으로 바뀜. 읽기 이름은 「저장 공간 42퍼센트 사용」. 작업 진행 바와 섞어 쓰지 않기.',
    html: `<div class="w-main" style="gap:8px"><b class="w-h">저장 공간</b><div class="xi-mt"><span>정보 <small>42GB / 100GB</small></span><u><i style="width:42%;background:#256ef4"></i></u></div><div class="xi-mt"><span>긍정 <small>12GB / 100GB</small></span><u><i style="width:12%;background:#228738"></i></u></div><div class="xi-mt"><span>주의 <small>82GB / 100GB</small></span><u><i style="width:82%;background:#e08a00"></i></u></div><div class="xi-mt"><span>부정 <small>97GB / 100GB</small></span><u><i style="width:97%;background:#de3412"></i></u></div><span class="w-p" style="font-size:11px">진행 바 = 얼마나 진행됐나 / 미터 = 지금 얼마나 찼나</span></div>` },

  { key: '남은 시간 Countdown', name: '남은 시간', en: 'Countdown', frame: 'ph',
    desc: '마감까지 남은 시간을 줄어드는 막대와 숫자로 보여 준다. 막대가 점점 짧아져서 시간이 얼마 안 남았는지 한눈에 알 수 있다.',
    prompt: '인증 번호 입력 화면에 남은 시간: 숫자 「남은 시간 02:59」와 그 아래 가로 막대가 1초마다 줄어듦(끝 30초 전부터 빨강). 0이 되면 「다시 받기」 버튼 활성. 움직임 줄이기 설정이면 숫자만 갱신.',
    html: `<div class="k-appbar"><span class="ic">‹</span><b>인증 번호 입력</b></div><div class="k-body center" style="gap:12px"><p class="w-p" style="margin:0;font-size:12.5px">문자로 받은 6자리를 입력해 주세요</p><div class="xi-otp"><i>4</i><i>8</i><i>1</i><i></i><i></i><i></i></div><b class="xi-cd-n">남은 시간 02:59</b><u class="xi-cd"><i></i></u><button type="button" class="k-btn" disabled style="opacity:.5">다시 받기</button></div>` },

  { key: '라이브 영역 Live region', name: '라이브 영역', en: 'Live region', frame: 'br',
    desc: '화면에는 안 보여도, 내용이 바뀌면 화면낭독기가 자동으로 읽어 주는 영역. 눈으로 못 보는 사람에게도 「저장했습니다」 같은 변화가 전해진다.',
    prompt: '「저장」 버튼을 누르면 보이지 않는 알림 영역(aria-live=polite)의 글을 「저장했습니다」로 바꿈: 화면낭독기가 하던 말을 끝낸 뒤 읽음. 오류처럼 급한 것은 assertive 로 바로 끊고 읽게. 이 영역은 화면에서 숨기되 DOM 에는 항상 존재.',
    html: `<div class="w-main"><span class="xi-lb">메모</span><span class="xi-in" style="height:34px">회의 준비물 정리</span><button type="button" class="w-btn primary">저장</button><div class="xi-lv"><span class="xi-lvbox">role=status<br>aria-live="polite"</span><span class="xi-say">🔊 “저장했습니다”</span></div><div class="row"><span class="w-tag ok">polite : 말 끝난 뒤</span><span class="w-tag" style="background:#fde8e4;color:#b3261e">assertive : 바로 끊고</span></div></div>` },

  { key: '티커 News ticker', name: '티커', en: 'News ticker', frame: 'br',
    desc: '짧은 소식이나 문구를 한 줄 안에서 자동으로 넘기거나 흘려 보낸다. 건수와 넘기기 버튼이 붙는 뉴스형과, 계속 흐르는 문구형이 있다.',
    prompt: '머리글 아래 한 줄 티커: 왼쪽 「공지」 태그, 가운데 「12월 정기 점검 안내」 (5초마다 다음 소식), 오른쪽 「2 / 5」와 ‹ › 와 일시정지 버튼. 마우스를 올리거나 포커스가 가면 멈춤. 흐르는 문구형은 정지 버튼 필수.',
    html: `<div class="w-header" style="height:36px"><span class="logo">● 한울</span><nav><span class="on">홈</span><span>소식</span></nav></div><div class="xi-tk"><span class="w-tag blue">공지</span><b>12월 정기 점검 안내 (12/8 02:00)</b><span class="xi-tkc">2 / 5 &nbsp; ‹ › ⏸</span></div><div class="xi-mq"><span>오늘만 무료 배송 · 신규 가입 쿠폰 지급 · 겨울 세일 시작 · 오늘만 무료 배송 · 신규 가입 쿠폰 지급 ·</span></div><div class="w-main"><span class="w-p">위 : 뉴스형(한 건씩 넘김) / 아래 : 문구형(계속 흐름, 멈춤 버튼 필요)</span></div>` },

  { key: '시간대 선택 Timezone picker', name: '시간대 선택', en: 'Timezone picker', frame: 'br',
    desc: '세계 시간대를 도시나 나라 이름으로 검색해 고른다. 시차(UTC+9)를 같이 보여 줘서 지금 몇 시인지 가늠할 수 있다.',
    prompt: '「회의 시간대」 입력칸을 누르면 검색 목록: 칸에 「서울」을 치면 「서울 (UTC+9)」 등 도시 이름 + 시차를 보여 주고 선택 항목은 체크. 선택하면 칸에 「서울 · UTC+9」로 표시. 언어 설정과는 별개.',
    html: `<div class="w-main"><span class="xi-lb">회의 시간대</span><span class="xi-in" style="width:230px">🔍 서 <i>▾</i></span><div class="xi-list" style="width:230px"><span class="on">✓ 서울 <small>UTC+9</small></span><span>시드니 <small>UTC+11</small></span><span>싱가포르 <small>UTC+8</small></span><span>상파울루 <small>UTC−3</small></span></div><span class="xi-cap" style="left:18px;bottom:12px">시차를 함께 표시</span></div>` },

  { key: '상대 기간 선택 Relative time range', name: '상대 기간 선택', en: 'Relative time range', frame: 'br',
    desc: '「지난 15분」처럼 지금을 기준으로 기간을 고른다. 로그나 그래프에서 날짜를 일일이 안 넣고 빠르게 고르고, 자동 새로고침도 붙인다.',
    prompt: '그래프 위 「지난 15분 ▾」 버튼: 누르면 빠른 선택 목록(지난 5분·15분·1시간·24시간)과 「직접 입력」. 오른쪽에 ‹ › 로 기간 앞뒤 이동, ⟳ 와 새로고침 간격 「30초 ▾」. 기간은 절대 날짜 두 칸이 아닌 상대값.',
    html: `<div class="w-main"><div class="row"><span class="xi-in" style="width:112px">🕒 지난 15분 <i>▾</i></span><span class="xi-btn">‹</span><span class="xi-btn">›</span><span class="xi-btn">⟳</span><span class="xi-in" style="width:76px">30초 <i>▾</i></span></div><div class="xi-list" style="width:150px"><span>지난 5분</span><span class="on">✓ 지난 15분</span><span>지난 1시간</span><span>지난 24시간</span><span class="w-link">직접 입력…</span></div><span class="xi-cap" style="left:18px;bottom:12px">지금 기준으로 고름</span></div>` },

  { key: '리스트박스 Listbox', name: '리스트박스', en: 'Listbox', frame: 'br',
    desc: '접히지 않고 늘 펼쳐져 있는 목록 상자에서 하나나 여러 개를 고른다. 위아래 화살표로 옮기고, Tab 으로는 상자 전체가 한 번만 멈춘다.',
    prompt: '「참석자」는 리스트박스: 높이 140px 펼쳐진 상자에 이름 6개, 선택 항목은 연한 파랑 + 체크, Ctrl/Shift 클릭이나 Space 로 여러 개 선택. ↑↓ 로 이동, Tab 은 상자 밖으로. 접히는 셀렉트나 체크박스 묶음으로 만들지 않기.',
    html: `<div class="w-main"><span class="xi-lb">참석자 <small>2명 선택</small></span><div class="xi-lbx"><b class="xi-grp">기획팀</b><span class="on">✓ 김하늘</span><span>이도현</span><b class="xi-grp">개발팀</b><span class="on">✓ 박도윤</span><span class="xi-foc">정서윤</span><span>최민재</span></div><span class="xi-cap" style="left:18px;bottom:12px">늘 펼쳐져 있음</span></div>` },

  { key: '색 견본 Swatch picker', name: '색 견본', en: 'Swatch picker', frame: 'br',
    desc: '미리 정해 둔 색 칸들 중에서 하나를 고른다. 아무 색이나 만드는 색 선택과 달리 고를 수 있는 색이 제한돼 있다.',
    prompt: '「라벨 색」은 색 견본: 미리 정한 8색을 동그란 칸 한 줄로 늘어놓고, 선택한 칸은 굵은 테두리 + 체크. 칸마다 읽기 이름은 「파랑」「초록」 같은 색 이름, 화살표 키로 이동. 아래 줄은 모양을 네모로 바꾼 변형.',
    html: `<div class="w-main"><span class="xi-lb">라벨 색 <small>파랑</small></span><div class="row" style="gap:7px"><i class="xi-sw2 on" style="background:#256ef4">✓</i><i class="xi-sw2" style="background:#228738"></i><i class="xi-sw2" style="background:#e08a00"></i><i class="xi-sw2" style="background:#de3412"></i><i class="xi-sw2" style="background:#6b3fd1"></i><i class="xi-sw2" style="background:#0f9aa8"></i><i class="xi-sw2" style="background:#58616a"></i></div><span class="xi-lb" style="margin-top:6px">네모 변형</span><div class="row" style="gap:6px"><i class="xi-sw2 sq" style="background:#256ef4"></i><i class="xi-sw2 sq on" style="background:#228738">✓</i><i class="xi-sw2 sq" style="background:#e08a00"></i><i class="xi-sw2 sq" style="background:#de3412"></i></div><span class="w-p" style="font-size:11px">정해진 색만 고름 · 아무 색이나 만들려면 「색 선택」</span></div>` },

  { key: '다이얼 Dial', name: '다이얼', en: 'Dial', frame: 'br',
    desc: '둥근 손잡이를 돌려 값을 정한다. 오디오 장비의 볼륨 손잡이처럼, 바늘이 가리키는 곳이 값이고 막대 슬라이더를 둥글게 만든 모양이다.',
    prompt: '「볼륨」은 다이얼: 지름 90px 원형 손잡이, 바늘이 가리키는 눈금이 값(72). 끌어서 돌리거나 ↑↓ 로 1씩, PageUp/Down 으로 10씩 변경. 아래에 현재 값 숫자 표시, 읽기 이름은 「볼륨 72」.',
    html: `<div class="w-main" style="align-items:center;justify-content:center;gap:6px"><div class="xi-dial"><u class="xi-tick xi-t0"></u><u class="xi-tick xi-t1"></u><u class="xi-tick xi-t2"></u><u class="xi-tick xi-t3"></u><u class="xi-tick xi-t4"></u><div class="xi-knob"><i></i></div></div><b style="font-size:16px">72</b><span class="w-p">볼륨 · 끌어서 돌리기 / ↑↓ 키</span></div>` },

  { key: '멘션 입력 Mentions', name: '멘션 입력', en: 'Mentions', frame: 'br',
    desc: '글을 쓰다가 @ 를 치면 사람이나 항목 후보가 떠서, 글 중간에 골라 끼워 넣는다. 칸 전체 값을 고르는 자동완성과 다르다.',
    prompt: '댓글 입력칸에서 「@김」을 치면 커서 아래에 후보 목록(김하늘·김도윤 등, 이름 + 팀): ↑↓ 로 이동, Enter 로 선택하면 글 속에 파란 「@김하늘」 덩어리로 들어감. 글 중간 어디서든 쓸 수 있고 Esc 로 목록만 닫음.',
    html: `<div class="w-main"><span class="xi-lb">댓글</span><div class="xi-ta">자료 확인 부탁드려요 <em class="xi-mn">@김하늘</em> 그리고 <span class="xi-ty">@김</span><u class="xi-caret"></u></div><div class="xi-list" style="width:190px;margin-left:96px"><span class="on">김하늘 <small>기획팀</small></span><span>김도윤 <small>개발팀</small></span><span>김서연 <small>디자인팀</small></span></div><span class="xi-cap" style="left:14px;bottom:10px">글 중간에 끼워 넣음</span></div>` },

  { key: '상태 바꾸기 버튼 Status selector', name: '상태 바꾸기 버튼', en: 'Status selector', frame: 'br',
    desc: '지금 상태를 알약 모양으로 보여 주면서, 눌러서 바로 다른 상태로 바꿀 수 있는 버튼. 보기만 되는 상태 배지와 다르다.',
    prompt: '작업 상세 위쪽에 상태 버튼 「● 진행 중 ▾」(파란 알약): 누르면 아래로 목록(대기·진행 중·완료)이 열리고 고르면 색과 글자가 바로 바뀜. 완료는 초록, 대기는 회색. 보기만 하는 배지는 ▾ 없이 따로.',
    html: `<div class="w-main"><b class="w-h">견적서 작성</b><div class="row"><span class="xi-st xi-ing">● 진행 중 ▾</span><span class="w-p" style="font-size:11px">← 눌러서 바꿈</span></div><div class="xi-list" style="width:130px"><span>○ 대기</span><span class="on">● 진행 중</span><span>✓ 완료</span></div><div class="row" style="margin-top:4px"><span class="w-tag ok">완료</span><span class="w-p" style="font-size:11px">← 상태 배지는 보기만</span></div></div>` },

  { key: '검색 범위 막대 Scope bar', name: '검색 범위 막대', en: 'Scope bar', frame: 'ph',
    desc: '검색창 아래에 놓인 가로 선택 막대로, 검색 결과를 「전체·메일·파일·사진」 같은 범주 하나로 좁힌다. 여러 조건을 겹치는 필터 칩과 다르다.',
    prompt: '검색 화면 검색창 바로 아래에 범위 막대(세그먼트): 「전체·메일·파일·사진」, 선택 칸은 흰 알약. 범위를 바꾸면 아래 결과 목록이 즉시 그 범주로 바뀜. 한 번에 하나만 선택, 스크롤해도 검색창과 함께 위에 고정.',
    html: `<div class="k-body" style="gap:8px"><div class="k-search">⌕ 견적서</div><div class="k-seg" data-group="scope"><button type="button" class="on" data-act="pick">전체</button><button type="button" data-act="pick">메일</button><button type="button" data-act="pick">파일</button><button type="button" data-act="pick">사진</button></div><div class="k-list"><div class="xi-res"><b>견적서_최종.pdf</b><small>파일 · 어제</small></div><div class="xi-res"><b>Re: 견적서 보내 드립니다</b><small>메일 · 월요일</small></div><div class="xi-res"><b>견적서 캡처.png</b><small>사진 · 11월 3일</small></div></div></div>` },

  { key: '선택 입력 껍데기 Select input', name: '선택 입력 껍데기', en: 'Select input', frame: 'br',
    desc: '겉모양은 입력칸인데, 누르면 목록이 아니라 원하는 아무 패널(트리·표·달력 등)이 열리는 껍데기. 고른 값은 태그로 칸 안에 들어가고 넘치면 접는다.',
    prompt: '「담당자」 입력칸은 선택 입력 껍데기: 칸 안에 고른 사람이 태그(김하늘 ✕, 박도윤 ✕, +3)로 쌓이고, 칸을 누르면 아래에 우리가 정한 패널(부서 트리 + 검색)이 열림. 태그가 넘치면 「+3」으로 접기, 패널 모양은 자유.',
    html: `<div class="w-main"><span class="xi-lb">담당자</span><div class="xi-in" style="width:250px;gap:4px"><span class="row" style="gap:4px;flex-wrap:nowrap"><em class="xi-tg">김하늘 ✕</em><em class="xi-tg">박도윤 ✕</em><em class="xi-tg">+3</em></span><i>▾</i></div><div class="xi-dlg" style="position:static;width:250px;flex-direction:row;box-shadow:0 4px 12px rgba(0,0,0,.14)"><div class="xi-nav" style="width:92px"><span class="on">부서별</span><span>직책별</span></div><div class="xi-bd"><span>▾ 경영지원</span><span class="xi-row on" style="margin-left:10px">☑ 김하늘</span><span class="xi-row" style="margin-left:10px">☐ 이도현</span></div></div><span class="xi-cap" style="right:12px;bottom:12px">패널은 마음대로</span></div>` },

  { key: '테마 전환 Theme switcher', name: '테마 전환', en: 'Theme switcher', frame: 'br',
    desc: '화면을 밝게 쓸지 어둡게 쓸지 운영체제 설정을 따를지 고르는 작은 세 칸 막대. 다크 모드 자체가 아니라 그것을 켜는 조작 부품이다.',
    prompt: '설정 화면 「화면 모양」 항목에 세 칸 세그먼트: 「☀ 밝게 / ☾ 어둡게 / ▣ 시스템」, 선택 칸은 파란 바탕. 누르면 즉시 전체 화면 색이 바뀌고 선택값은 기억. 「시스템」은 기기 설정이 바뀌면 따라서 바뀜.',
    html: `<div class="w-main"><b class="w-h">화면 모양</b><div class="xi-seg"><span>☀ 밝게</span><span class="on">☾ 어둡게</span><span>▣ 시스템</span></div><div class="row" style="gap:10px;margin-top:4px"><div class="xi-mini"><u></u><i></i><i></i><small>밝게</small></div><div class="xi-mini xi-dk"><u></u><i></i><i></i><small>어둡게</small></div></div><span class="w-p" style="font-size:11px">고르면 화면 전체 색이 바로 바뀜</span></div>` },

  { key: '숫자 입력 Number input', name: '숫자 입력', en: 'Number input', frame: 'br',
    desc: '숫자만 받고 천 단위 쉼표와 소수 자리를 알아서 맞춰 주는 입력칸. ± 버튼으로만 늘리는 스테퍼와 달리 직접 쳐 넣는 것이 중심이다.',
    prompt: '「금액」 칸은 숫자 입력: 오른쪽 정렬, 숫자만 받고 칠 때마다 천 단위 쉼표(1234500 → 1,234,500), 오른쪽 안에 단위 「원」. 「소수」 칸은 2자리까지 고정. 글자를 치면 거부하고 안내문은 칸 아래에.',
    html: `<div class="w-main"><span class="xi-lb">금액 <small>쉼표 자동</small></span><div class="xi-in" style="width:220px"><span class="w-p" style="font-size:11px">1234500 → </span><b>1,234,500</b><i>원</i></div><span class="xi-lb">수량 <small>정수</small></span><div class="xi-in" style="width:220px"><span></span><b>12</b><i>개</i></div><span class="xi-lb">비율 <small>소수 2자리</small></span><div class="xi-in" style="width:220px"><span></span><b>3.14</b><i>%</i></div><span class="xi-cap" style="right:12px;bottom:12px">오른쪽 정렬</span></div>` },

  { key: '범위 입력 Range input', name: '범위 입력', en: 'Range input', frame: 'br',
    desc: '시작값과 끝값을 한 덩어리 칸에 나란히 넣는다. 금액 범위처럼 「얼마 이상 ~ 얼마 이하」를 한 번에 입력한다.',
    prompt: '검색 조건의 「금액」은 범위 입력: 한 테두리 안에 「10,000」 ~ 「50,000」 두 칸이 나란히, 가운데 물결표와 오른쪽 「원」. 시작이 끝보다 크면 두 칸 모두 빨간 테두리와 「시작은 끝보다 작아야 해요」. 날짜 범위는 기간 선택을 쓴다.',
    html: `<div class="w-main"><span class="xi-lb">금액 범위</span><div class="xi-rg"><span>10,000</span><em>~</em><span>50,000</span><i>원</i></div><span class="xi-lb" style="margin-top:6px">오류 예시</span><div class="xi-rg xi-bad"><span>80,000</span><em>~</em><span>50,000</span><i>원</i></div><span class="xi-er">시작은 끝보다 작아야 해요</span><span class="w-p" style="font-size:11px">날짜 범위는 「기간 선택」, 이건 숫자용</span></div>` },

  { key: '시간 길이 입력 Duration input', name: '시간 길이 입력', en: 'Duration input', frame: 'br',
    desc: '「3시간 20분」처럼 얼마나 걸렸는지 길이를 넣는다. 몇 시인지 고르는 시간 선택과 달리 시계 위의 한 점이 아니라 시간의 양이다.',
    prompt: '작업 기록의 「소요 시간」은 시간 길이 입력: 「[3] 시간 [20] 분」 두 칸, 분은 0~59로 제한(60 이상을 치면 시간으로 올림). 아래에 「총 3시간 20분」 확인 문구. 시각을 고르는 시간 선택과 섞지 않기.',
    html: `<div class="w-main"><span class="xi-lb">소요 시간</span><div class="row" style="gap:6px"><span class="xi-in" style="width:56px;justify-content:flex-end">3</span><span>시간</span><span class="xi-in" style="width:56px;justify-content:flex-end">20</span><span>분</span></div><span class="w-p">총 <b>3시간 20분</b> 걸렸어요</span><div class="xi-cmp"><div><small>시간 길이 (이 부품)</small><b>3시간 20분</b></div><div><small>시각 선택 (다른 부품)</small><b>오후 3:20</b></div></div></div>` },

  { key: '전화번호 입력 Phone input', name: '전화번호 입력', en: 'Phone input', frame: 'br',
    desc: '나라 번호 선택과 번호 입력을 한 칸에 합쳤다. 나라를 고르면 번호 앞이 바뀌고, 나라 이름으로 검색해서 고를 수 있다.',
    prompt: '「연락처」는 전화번호 입력: 왼쪽에 나라 선택(KR +82 ▾), 오른쪽에 번호 칸이 이어진 한 칸. 나라 칸을 누르면 검색칸이 있는 나라 목록이 열리고, 기본은 한국. 번호는 칠 때 010-1234-5678 모양으로 끊어 줌.',
    html: `<div class="w-main"><span class="xi-lb">연락처</span><div class="xi-ph"><span class="xi-cc">KR +82 ▾</span><span>010-1234-5678</span></div><div class="xi-list" style="width:230px"><span class="xi-in" style="margin:2px;border-color:#dfe2e6">🔍 나라 이름 검색</span><span class="on">KR 대한민국 <small>+82</small></span><span>US 미국 <small>+1</small></span><span>JP 일본 <small>+81</small></span></div></div>` },

  { key: '카드번호 입력 Payment card input', name: '카드번호 입력', en: 'Payment card input', frame: 'br',
    desc: '카드 번호를 네 자리씩 끊어 보여 주고, 앞자리를 보고 카드 종류를 알아서 알려 준다. 만료일과 보안 코드 칸이 이어진다.',
    prompt: '결제 화면 카드 입력: 「카드 번호」는 숫자만 받아 4자리마다 한 칸 띄우고(1234 5678 …), 칸 오른쪽에 알아낸 카드 종류 표시. 아래에 「MM/YY」와 「보안 코드」. 번호가 틀리면 칸 아래 빨간 안내, 자동완성 허용.',
    html: `<div class="w-main"><span class="xi-lb">카드 번호</span><div class="xi-in" style="width:250px"><b style="letter-spacing:1px">4512 8800 1234 5678</b><em class="xi-cb">카드 A</em></div><div class="row" style="gap:10px"><div class="xi-col"><span class="xi-lb">만료일</span><span class="xi-in" style="width:96px">MM/YY</span></div><div class="xi-col"><span class="xi-lb">보안 코드</span><span class="xi-in" style="width:96px">●●● <i>?</i></span></div></div><span class="xi-cap" style="right:12px;bottom:12px">앞자리로 카드 종류를 알아냄</span></div>` },

  { key: '이름 입력 Name field', name: '이름 입력', en: 'Name field', frame: 'br',
    desc: '성과 이름을 두 칸으로 나눠 받는다. 한 칸에 받으면 어디까지가 성인지 알 수 없어서, 정렬·호칭에 쓰려면 나눠 받는 편이 확실하다.',
    prompt: '회원가입 「이름」은 두 칸으로: 왼쪽 「성」(폭 좁게), 오른쪽 「이름」, 두 라벨 모두 위에 붙임. 이름이 외자거나 성이 두 글자여도 입력 가능, 이 문서에서는 합쳐서 「김 민수」로 표시. 자동완성 이름은 family-name / given-name.',
    html: `<div class="w-main"><div class="xi-vs"><span class="bd">✕ 이렇게 말고</span><div class="xi-in" style="width:100%"><span>김민수</span></div><small class="w-p">성·이름을 구분할 수 없음</small></div><div class="xi-vs"><span class="xi-gd">○ 이렇게</span><div class="row" style="gap:6px;flex-wrap:nowrap"><div class="xi-col" style="width:70px"><span class="xi-lb">성</span><span class="xi-in">김</span></div><div class="xi-col" style="flex:1"><span class="xi-lb">이름</span><span class="xi-in">민수</span></div></div></div></div>` },

  { key: '연호 날짜 입력 Japanese era date', name: '연호 날짜 입력', en: 'Japanese era date', frame: 'br',
    desc: '일본에서 쓰는 연호(레이와 등)로 날짜를 넣고, 서기 날짜로 바꿔서 같이 보여 주는 입력. 서류가 연호로 적혀 있을 때 옮겨 적기 쉽다.',
    prompt: '일본 서류의 「발급일」은 연호 날짜 입력: 연호 선택(레이와 ▾), 연도 숫자, 월, 일 칸. 입력하면 바로 아래에 「서기 2024-05-12」로 바꿔 보여 줌. 연호의 첫해는 「원년」으로 표시, 없는 날짜는 오류.',
    html: `<div class="w-main"><span class="xi-lb">발급일 <small>연호로 입력</small></span><div class="row" style="gap:5px;flex-wrap:nowrap"><span class="xi-in" style="width:76px">레이와 <i>▾</i></span><span class="xi-in" style="width:44px;justify-content:flex-end">6</span><span>년</span><span class="xi-in" style="width:38px;justify-content:flex-end">5</span><span>월</span><span class="xi-in" style="width:38px;justify-content:flex-end">12</span><span>일</span></div><div class="xi-conv">↳ 서기 <b>2024-05-12</b></div><span class="w-p" style="font-size:11px">연호 ⇄ 서기 바꿔서 확인</span></div>` },

  { key: '읽기 전용 필드 Read-only field', name: '읽기 전용 필드', en: 'Read-only field', frame: 'br',
    desc: '폼 안에서 값은 보이지만 고칠 수 없게 한 칸. 흐리게 만드는 비활성 칸과 달리 값이 또렷하게 읽히고 복사할 수 있다.',
    prompt: '주문 상세 폼에서 「주문 번호」는 읽기 전용: 테두리 없이 배경만 연한 회색, 글자는 진하게(흐리지 않음), 드래그 복사 가능, 오른쪽에 「복사」 버튼. 비활성 칸은 흐린 글씨 + 포커스 불가로 구분.',
    html: `<div class="w-main"><div class="xi-vs"><span class="xi-gd">○ 읽기 전용</span><div class="xi-ro"><span>주문 번호</span><b>ORD-2026-1104</b><u>복사</u></div></div><div class="xi-vs"><span class="bd">비활성(흐림)</span><div class="xi-ro xi-dis"><span>주문 번호</span><b>ORD-2026-1104</b></div></div><span class="xi-lb">배송 메모 <small>수정 가능</small></span><span class="xi-in">문 앞에 놓아 주세요</span></div>` },

  { key: '폼 배치 Form layout', name: '폼 배치', en: 'Form layout', frame: 'br',
    desc: '입력칸과 라벨을 어떻게 늘어놓을지 정하는 틀. 라벨을 위에 두거나 왼쪽에 두고, 화면이 넓으면 열 수를 늘린다.',
    prompt: '폼 배치 규칙: 모바일은 라벨 위·한 열, 폭 720px 이상이면 두 열, 짧은 폼은 라벨 왼쪽(라벨 폭 96px 고정). 보기 모드와 편집 모드가 같은 배치를 쓰고, 한 줄 안내 입력은 인라인으로.',
    html: `<div class="w-main"><div class="xi-fl"><div class="xi-lo"><b>라벨 위</b><i class="xi-l"></i><i></i><i class="xi-l"></i><i></i></div><div class="xi-lo"><b>라벨 왼쪽</b><div class="r"><i class="xi-l"></i><i></i></div><div class="r"><i class="xi-l"></i><i></i></div><div class="r"><i class="xi-l"></i><i></i></div></div><div class="xi-lo"><b>두 열</b><div class="r"><i></i><i></i></div><div class="r"><i></i><i></i></div></div></div><span class="w-p" style="font-size:11px">입력 부품이 아니라 줄·열을 맞추는 규칙</span></div>` },

  { key: '반복 입력 행 Attribute editor (Repeater)', name: '반복 입력 행', en: 'Attribute editor (Repeater)', frame: 'br',
    desc: '같은 칸 묶음(이름·값 등)을 한 행씩 추가하고 지울 수 있게 한 입력. 개수 제한과 행마다 오류 표시가 붙는다.',
    prompt: '「환경 변수」는 반복 입력 행: 각 행에 「이름」「값」 두 칸과 오른쪽 ✕ 삭제, 아래 「＋ 행 추가」, 오른쪽 위에 「2 / 5」. 5개가 되면 추가 버튼 비활성. 행마다 오류(예: 이름 비어 있음)를 그 행 아래에 표시.',
    html: `<div class="w-main"><div class="row between"><span class="xi-lb">환경 변수</span><span class="w-p">2 / 5</span></div><div class="xi-fr"><span class="xi-in" style="flex:1">API_URL</span><span class="xi-in" style="flex:1">https://…</span><i class="xi-x">✕</i></div><div class="xi-fr"><span class="xi-in xi-bad" style="flex:1">&nbsp;</span><span class="xi-in" style="flex:1">1000</span><i class="xi-x">✕</i></div><span class="xi-er">이름을 입력해 주세요</span><button type="button" class="w-btn sm">＋ 행 추가</button></div>` },

  { key: '저장된 보기 Saved views (Variant management)', name: '저장된 보기', en: 'Saved views (Variant management)', frame: 'br',
    desc: '필터와 열 설정을 이름 붙여 저장해 두고 다시 불러온다. 설정을 바꾸면 이름 뒤에 *가 붙어 「저장 안 됨」을 알려 준다.',
    prompt: '표 위 「보기: 내 미결 건 * ▾」: 누르면 목록(기본 보기 ★, 내 미결 건, 이번 달 마감)과 「다른 이름으로 저장」. 필터를 바꾸면 이름 뒤에 *가 붙고 「저장」이 활성화. 기본 보기는 지우지 못하고, 공유 보기는 자물쇠 표시.',
    html: `<div class="w-main"><div class="row"><span class="xi-in" style="width:148px">보기: 내 미결 건<b style="color:#de3412">*</b> <i>▾</i></span><button type="button" class="w-btn sm primary">저장</button></div><div class="xi-list" style="width:200px"><span>★ 기본 보기</span><span class="on">✓ 내 미결 건 *</span><span>이번 달 마감 <small>🔒 공유</small></span><span class="w-link">다른 이름으로 저장…</span></div><span class="xi-cap" style="right:12px;bottom:12px">* = 바꿨지만 저장 안 됨</span></div>` },

  { key: '서식 편집기 Rich text editor', name: '서식 편집기', en: 'Rich text editor', frame: 'br',
    desc: '굵게·기울임·목록 같은 서식 도구가 달린 글쓰기 칸. 보이는 그대로 편집한다. 서식이 없는 텍스트 영역과 다르다.',
    prompt: '공지 본문은 서식 편집기: 위에 도구 막대(B·I·U, 글머리 기호, 번호 목록, 링크), 본문은 쓴 대로 굵게·목록이 바로 보임. 도구 단추는 눌림 상태 표시, 오른쪽 「미리보기」 전환. 단축키 Ctrl+B 지원.',
    html: `<div class="w-main"><span class="xi-lb">공지 본문</span><div class="xi-ed"><div class="xi-tb"><b class="on">B</b><i>I</i><u>U</u><span>•</span><span>1.</span><span>🔗</span><em>미리보기</em></div><div class="xi-eb"><p><b>휴무 안내</b></p><p>연말에는 다음과 같이 쉽니다.</p><ul><li>12월 31일 (수)</li><li>1월 1일 (목)</li></ul></div></div></div>` },

  { key: '마크다운 편집기 Markdown editor', name: '마크다운 편집기', en: 'Markdown editor', frame: 'br',
    desc: '기호로 서식을 적고(# 제목, **굵게**) 미리보기로 바꿔 결과를 본다. 보이는 대로 고치는 서식 편집기와 달리 글자 자체를 쓴다.',
    prompt: '문서 작성칸은 마크다운 편집기: 탭 「쓰기 / 미리보기」, 쓰기 탭은 고정폭 글꼴로 「# 회의록 / **결정** 두 가지」, 미리보기 탭은 큰 제목과 굵은 글씨로 변환. 아래 오른쪽 모서리 끌어 높이 조절.',
    html: `<div class="w-main"><div class="xi-md"><div class="w-tabs sm"><span class="on">쓰기</span><span>미리보기</span></div><div class="xi-mc"><pre># 회의록\n\n**결정** 두 가지\n- 일정 앞당김\n- 예산 유지</pre><div class="pv"><b class="xi-mh">회의록</b><span><b>결정</b> 두 가지</span><span>• 일정 앞당김</span><span>• 예산 유지</span></div></div></div><span class="w-p" style="font-size:11px">왼쪽: 기호를 직접 씀 → 오른쪽: 미리보기 결과</span></div>` },

  { key: '이미지 자르기 Image cropper', name: '이미지 자르기', en: 'Image cropper', frame: 'br',
    desc: '사진 위에 상자를 올려 남길 부분을 정한다. 바깥은 어둡게 가려지고, 모서리를 끌어 크기를, 안쪽을 끌어 위치를 바꾼다.',
    prompt: '프로필 사진 올리기에서 자르기: 사진 위에 정사각 자르기 상자(비율 1:1 고정), 바깥은 반투명 어둡게, 네 모서리 손잡이, 3×3 안내선. 아래에 비율 칩(1:1·4:3·16:9), 확대 슬라이더, 오른쪽 미리보기 원. 「적용」으로 자름.',
    html: `<div class="xi-cr"><div class="xi-crp"><div class="xi-img" style="position:absolute;inset:0"></div><div class="xi-crb"><i class="xi-k1"></i><i class="xi-k2"></i><i class="xi-k3"></i><i class="xi-k4"></i><s class="xi-g1"></s><s class="xi-g2"></s><s class="xi-g3"></s><s class="xi-g4"></s></div></div><div class="xi-crs"><div class="xi-prev"></div><span class="w-p" style="font-size:11px">미리보기</span><span class="w-chip on">1:1</span><span class="w-chip">4:3</span><span class="w-chip">16:9</span><button type="button" class="w-btn sm primary" style="margin-left:auto">적용</button></div></div>` },

  { key: '이미지 칸 Image well', name: '이미지 칸', en: 'Image well', frame: 'br',
    desc: '이미지를 끌어다 놓거나 붙여 넣으면 그 자리에 한 장 미리보기로 보이는 네모 칸. 여러 파일 목록을 만드는 파일 첨부와 다르다.',
    prompt: '「앱 아이콘」은 이미지 칸(120×120): 비어 있으면 점선 테두리와 「여기에 끌어 놓기」, 이미지를 끌어 가져오면 점선이 파랑으로 바뀌고 놓으면 미리보기. 채워진 뒤에는 오른쪽 위 ✕ 로 비움, 붙여 넣기(Ctrl+V)도 허용.',
    html: `<div class="w-main"><div class="row" style="gap:16px;align-items:flex-start"><div class="xi-col" style="align-items:center;gap:4px"><span class="xi-well">🖼<small>여기에 끌어 놓기</small></span><small class="w-p">비어 있음</small></div><div class="xi-col" style="align-items:center;gap:4px"><span class="xi-well xi-drag">🖼<small>놓으면 채워짐</small></span><small class="w-p">끌고 오는 중</small></div><div class="xi-col" style="align-items:center;gap:4px"><span class="xi-well full"><i class="xi-x">✕</i></span><small class="w-p">채워짐</small></div></div></div>` },

  { key: '뉴스레터 구독 Newsletter signup', name: '뉴스레터 구독', en: 'Newsletter signup', frame: 'br',
    desc: '이메일 칸 하나와 구독 버튼을 한 덩어리로 묶은 띠. 그냥 칸과 버튼을 따로 두는 것보다, 목적(구독)이 하나로 보이게 한다.',
    prompt: '페이지 하단에 구독 띠: 제목 「새 소식을 메일로 받아 보세요」, 이메일 칸과 「구독하기」 버튼을 한 줄로 붙임(모바일은 세로), 아래 작은 글씨로 「언제든 구독 취소」와 개인정보 안내 링크. 성공하면 같은 자리에 「구독해 주셔서 감사합니다」.',
    html: `<div class="w-main"><div class="k-line" style="width:60%"></div><div class="k-line" style="width:85%"></div><div class="xi-nl"><b>새 소식을 메일로 받아 보세요</b><span class="w-p" style="font-size:11px">한 달에 한 번, 유용한 소식만 보내 드려요.</span><div class="xi-join"><span>이메일 주소</span><u>구독하기</u></div><small>언제든 구독을 취소할 수 있어요 · <u>개인정보 안내</u></small></div></div>` },

  { key: '설명 붙은 버튼 Compound button', name: '설명 붙은 버튼', en: 'Compound button', frame: 'br',
    desc: '큰 버튼 안에 제목 한 줄 아래에 설명 한 줄이 붙은 버튼. 선택지마다 무슨 일이 일어나는지를 버튼 위에서 바로 알려 준다.',
    prompt: '새로 만들기 선택에 설명 붙은 버튼 세 개를 세로로: 「빈 문서 / 아무것도 없이 시작해요」(주 버튼 색), 「서식에서 시작 / 미리 만든 틀을 골라요」(테두리), 「파일 가져오기 / 있는 파일을 불러와요」. 높이 56px, 제목 굵게·설명 옅게, 전체가 한 번에 눌림.',
    html: `<div class="w-main" style="gap:8px"><span class="xi-cb2 xi-pri"><b>빈 문서</b><small>아무것도 없이 시작해요</small></span><span class="xi-cb2"><b>서식에서 시작</b><small>미리 만든 틀을 골라요</small></span><span class="xi-cb2 xi-quiet"><b>파일 가져오기</b><small>있는 파일을 불러와요</small></span></div>` },

  { key: '공유 버튼 묶음 Share buttons', name: '공유 버튼 묶음', en: 'Share buttons', frame: 'br',
    desc: '지금 보는 페이지를 메일·메신저·링크 복사 등으로 퍼뜨리는 버튼 줄. 쿠키를 거부한 경우 외부 연결 버튼은 눌리지 않게 막는다.',
    prompt: '기사 하단 「공유하기」 버튼 줄: 「메일」「메신저」「링크 복사」「인쇄」 아이콘 버튼 4개. 「링크 복사」를 누르면 「복사했어요」 안내. 쿠키 동의를 거부한 경우 외부 연결 버튼은 비활성 + 이유 안내. 기기 공유 시트와 별개.',
    html: `<div class="w-main"><b class="w-h">겨울철 전기 요금 줄이는 방법</b><div class="k-line" style="width:90%"></div><div class="k-line" style="width:70%"></div><b class="w-sub" style="margin-top:4px">공유하기</b><div class="row" style="gap:6px"><span class="xi-sh">✉ 메일</span><span class="xi-sh">💬 메신저</span><span class="xi-sh on">🔗 링크 복사</span><span class="xi-sh">🖨 인쇄</span></div><span class="xi-cap" style="right:12px;bottom:10px">복사했어요 ✓</span><span class="w-p" style="font-size:11px">쿠키 거부 시 외부 연결 버튼은 막힘</span></div>` },

  { key: '페이지 도구 목록 Utility list', name: '페이지 도구 목록', en: 'Utility list', frame: 'br',
    desc: '공유·인쇄·링크 복사처럼 이 페이지에 대해 할 수 있는 동작을 모아 둔 목록. 가로 한 줄이나 세로 목록으로 놓는다.',
    prompt: '문서 상세 오른쪽 위에 페이지 도구 목록: 「공유」「인쇄」「링크 복사」「저장」 네 동작을 아이콘 + 글씨로 가로 한 줄에 놓음(좁은 화면에서는 세로 목록). 머리글의 로그인 같은 유틸리티 메뉴와는 따로 둔다.',
    html: `<div class="w-header" style="height:36px"><span class="logo">● 자료실</span><span class="w-util">로그인 · 도움말</span></div><div class="w-main"><b class="w-h">2026년 업무 안내서</b><div class="xi-ul xi-hz"><span>↗ 공유</span><span>🖨 인쇄</span><span>🔗 링크 복사</span><span>⬇ 저장</span></div><div class="k-line" style="width:85%"></div><div class="k-line" style="width:60%"></div><b class="w-sub" style="margin-top:4px">세로 형</b><div class="xi-ul xi-vt"><span>↗ 공유</span><span>🖨 인쇄</span><span>🔗 링크 복사</span></div><span class="xi-cap" style="right:12px;top:46px">머리글 링크와는 다름</span></div>` }
);
