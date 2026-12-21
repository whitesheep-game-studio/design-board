/* 아이콘 탭 — KRDS 시스템 아이콘(icons-data.js)과 DADS 아이콘(icons-dads-data.js)을 분류별 격자로 그린다. 누르면 SVG 복사. */
(function () {
  const KO = {
    'accessibility': '접근성', 'analytics': '통계', 'annotation': '도움말 말풍선', 'arrow-down': '아래 화살표', 'arrow-drop-down': '드롭다운 열기',
    'arrow-drop-up': '드롭다운 닫기', 'arrow-left': '이전(왼쪽)', 'arrow-right': '다음(오른쪽)', 'arrow-sort-both': '정렬', 'arrow-top': '위 화살표',
    'attach': '첨부', 'bookmarks': '북마크 목록', 'btn-more': '추가(더하기)', 'btn-shortcut': '바로가기 화살표', 'calendar': '달력', 'call': '전화',
    'certification_finanace': '금융인증서', 'certification_mobile': '모바일 신분증', 'certification_simple': '간편인증', 'certified': '공동인증서',
    'check_circle': '확인(채움)', 'close': '닫기', 'delete': '입력 지우기', 'document': '문서', 'document-check': '문서 확인', 'download': '내려받기',
    'dummy': '빈 자리(대체용)', 'ecg_heart': '건강', 'edit': '수정', 'ellipsis_horizontal': '더보기(가로)', 'ellipsis_vertical': '더보기(세로)',
    'emergency': '긴급', 'exclamation': '주의', 'expand_less': '접기(원형)', 'expand_more': '더 보기(원형)', 'face_sad': '불만족', 'face_smile': '만족',
    'facebook': '페이스북', 'filter': '필터', 'flag': '태극기', 'globe': '언어(지구본)', 'guide_check': '체크리스트', 'headphones': '고객센터',
    'heart': '좋아요', 'home': '홈', 'identity': '신분증', 'img': '이미지', 'inquiry': '문의', 'instagram': '인스타그램', 'join': '회원가입',
    'kakao_story': '카카오스토리', 'kakaotalk_channel': '카카오톡 채널', 'location_away': '주소 이전', 'login': '로그인',
    'login_id_password': '아이디·비밀번호 로그인', 'logout': '로그아웃', 'mail': '메일', 'map': '지도', 'menu': '메뉴', 'multi': '확대(돋보기)',
    'myinfo': '내 정보', 'naver_blog': '네이버 블로그', 'new_folder': '새 폴더', 'open-new-window': '새 창', 'panel_close': '패널 닫기',
    'panel_open': '패널 열기', 'pdf': 'PDF', 'play': '재생', 'popover_info': '정보', 'popover_help': '도움말', 'printer': '인쇄', 'reset': '새로고침',
    'round_check': '완료 체크', 'scrap': '스크랩', 'search': '검색', 'setting': '설정', 'share': '공유', 'stat-down': '감소', 'stat-up': '증가',
    'stop': '일시정지', 'nonmember': '비회원 인증', 'system-danger': '오류', 'system-info': '안내', 'system-success': '성공', 'system-warning': '경고',
    'time': '시간', 'top': '맨 위로', 'trophy': '수상', 'upload': '올리기', 'view_all': '전체 보기', 'view-mode': '보기 설정', 'visibility': '보기',
    'visibility_off': '숨기기', 'X_twitter': 'X(트위터)', 'youtube': '유튜브', 'curser': '마우스 포인터', 'token_palette': '색 토큰',
    'token_number': '숫자 토큰', 'token_padding': '안쪽 여백 토큰', 'token_gap': '간격 토큰', 'token_typo': '글자 토큰', 'token_radius': '모서리 토큰',
    'token_typo_box': '글자 상자 토큰', 'figma_library': '라이브러리', 'figma_filter': '조절', 'figma_open': '패널 펼침', 'figma-mode': '모드',
    'figma_spread': '퍼짐', 'figma_blur': '흐림', 'figma_shadow': '그림자', 'figma_transparency': '투명도', 'copy': '복사', 'component': '컴포넌트',
    'document_fill': '문서(채움)', 'atomic': '아토믹', 'elevation': '높이'
  };
  const GROUPS = [
    ['이동 · 화살표', /^(arrow-|btn-shortcut|expand_|panel_|top$|open-new-window|home|menu)/],
    ['동작', /^(btn-more|close|delete|edit|search|multi|filter|reset|download|upload|attach|copy|share|printer|setting|ellipsis_|view_all|scrap|bookmarks|heart|play|stop)$/],
    ['상태 · 알림', /^(system-|check_circle|round_check|exclamation|popover_|annotation|emergency|stat-|face_)/],
    ['사용자 · 인증', /^(login|logout|join|myinfo|nonmember|identity|location_away|certification_|certified)/],
    ['소통', /^(call|mail|inquiry|headphones)$/],
    ['문서 · 정보', /^(document|pdf|new_folder|img|calendar|time|map|analytics|guide_check|trophy|globe|accessibility|view-mode|visibility|ecg_heart|flag)/],
    ['소셜 로고', /^(facebook|instagram|kakao_story|kakaotalk_channel|naver_blog|X_twitter|youtube)$/],
    ['디자인 도구', /./]
  ];

  /* DADS (Material Symbols) — 이름은 디자인 데이터의 컴포넌트 이름, 변형은 굵기·채움 등 */
  const DKO = {
    'arrow_up': '위 화살표', 'arrow_down': '아래 화살표', 'arrow_left': '왼쪽 화살표', 'arrow_right': '오른쪽 화살표', 'add': '더하기', 'subtract': '빼기',
    'search': '검색', 'update': '새로고침', 'new_window': '새 창', 'download': '내려받기', 'menu': '메뉴', 'help': '도움말', 'attention': '주의',
    'complete': '완료', 'copy': '복사', 'history': '이력', 'notification': '알림', 'Avatar': '사용자', 'Error': '오류', 'visibility': '보기',
    'radiobutton': '라디오 버튼', 'checkbox': '체크박스', 'indeterminate_check_box': '일부 선택 체크박스', 'lock': '잠금', 'favorite': '즐겨찾기',
    'pdf': 'PDF', 'document': '문서', 'home': '홈', 'trash': '휴지통(삭제)', 'edit': '수정', 'location': '위치', 'arrow_forward': '앞으로',
    'language': '언어', 'check': '확인 표시', 'close': '닫기', 'more_vert': '더보기(세로)', 'more': '더보기(가로)', 'arrow_upward': '위로',
    'arrow_downward': '아래로', 'arrow_drop_down': '드롭다운 열기', 'arrow_drop_up': '드롭다운 닫기', 'cancel': '취소', 'warning': '경고',
    'information': '정보', 'dummy icon': '빈 자리(대체용)', 'drag_indicator': '끌어 옮기기', 'check_circle': '확인(원)', 'circle': '원',
    'mic': '마이크', 'image_arrow_up': '이미지 올리기', 'scanner': '스캔', 'print': '인쇄'
  };
  const DGROUPS = [
    ['이동 · 화살표', /^(arrow_|menu$|more|drag_indicator|new_window|home)/],
    ['상태 · 알림', /^(help|attention|complete|notification|Error|cancel|warning|information|check_circle)$/],
    ['선택 · 입력 컨트롤', /^(visibility|radiobutton|checkbox|indeterminate_check_box|circle|lock|favorite)$/],
    ['동작', /^(add|subtract|search|update|download|copy|trash|edit|close|check|print|scanner|mic|image_arrow_up|history)$/],
    ['문서 · 기타', /./]
  ];
  const VAR = { 'Fill=false': '외곽선', 'Fill=true': '채움', 'selected=false': '선택 안 함', 'selected=true': '선택', 'Checked=false': '기본', 'Checked=true': '선택',
    'visibility=false': '숨김', 'visibility=true': '보임', 'Size=Large': '큼', 'Size=Small': '작음' };
  const varKo = v => v.split(/,\s*/).map(p => { const w = p.match(/^Weight=(\d+)$/); return w ? '굵기 ' + w[1] : (VAR[p.replace(/=(True|False)$/, (m, b) => '=' + b.toLowerCase())] || p); }).join(' · ');

  const svgOf = (inner, px, vb = 24) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${typeof vb === 'string' ? vb : `0 0 ${vb} ${vb}`}" fill="none" aria-hidden="true">${inner}</svg>`;
  const grouped = (items, groups) => {
    const gs = groups.map(([t]) => ({ t, items: [] }));
    items.forEach(it => { gs[groups.findIndex(([, re]) => re.test(it.n))].items.push(it); });
    return gs.filter(g => g.items.length);
  };
  const card = it => `<li><button type="button" class="ic" data-i="${it.i}" data-k="${it.k}" title="${it.n}${it.v ? ' (' + it.v + ')' : ''} — 누르면 SVG 복사"><span class="ic-svg">${svgOf(it.s, 24, it.vb)}</span><span class="ic-ko">${it.ko}</span>${it.vk ? `<span class="ic-var">${it.vk}</span>` : ''}<code>${it.n}</code></button></li>`;
  const sec = g => `<section class="ic-sec"><h3>${g.t} <small>${g.items.length}</small></h3><ul class="ic-grid">${g.items.map(card).join('')}</ul></section>`;

  window.buildIcons = function (root, copy) {
    const all = [];
    const krds = (window.KRDS_ICONS || []).map(([n, s]) => { const it = { i: all.length, n, s, ko: KO[n] || n }; it.k = (it.ko + ' ' + n + ' krds').toLowerCase(); all.push(it); return it; });
    const dads = (window.DADS_ICONS || []).map(([n, v, s, vb]) => {
      const it = { i: all.length, n, v, s, vb: vb || 24, ko: DKO[n] || n, vk: varKo(v) };
      it.k = (it.ko + ' ' + n + ' ' + it.vk + ' dads material').toLowerCase(); all.push(it); return it;
    });
    const wsds = (window.WSDS_ICONS || []).flatMap(([g, list]) => list.map(([n, o, , ko]) => {
      const it = { i: all.length, n, g, s: `<path fill="currentColor" d="${o}"/>`, vb: '0 -960 960 960', ko: ko || n };
      it.k = ((ko || '') + ' ' + n.replace(/_/g, ' ') + ' ' + n + ' ' + g + ' wsds material').toLowerCase(); all.push(it); return it;
    }));
    const wsdsGroups = (window.WSDS_ICONS || []).map(([t]) => ({ t, items: wsds.filter(x => x.g === t) }));
    let size = 24;
    root.innerHTML = `
      <div class="tools ic-bar">
        <label class="search"><span aria-hidden="true">⌕</span><input id="ic-q" type="search" placeholder="이름·뜻으로 찾기 (예: 검색, close, 내려받기, 채움)" autocomplete="off" aria-label="아이콘 찾기"></label>
        <div class="chips" role="group" aria-label="아이콘 크기">${[16, 20, 24, 32, 40].map(s => `<button type="button" class="chip${s === 24 ? ' on' : ''}" data-s="${s}" aria-pressed="${s === 24}">${s}px</button>`).join('')}</div>
        <p class="count" id="ic-count" aria-live="polite"></p>
      </div>
      <p class="hint">아이콘을 누르면 고른 크기의 <b>SVG 코드</b>가 복사됩니다. 색은 글자색을 따르는 <code>currentColor</code> 라서 부모의 <code>color</code> 만 바꾸면 됩니다.</p>
      <h2 id="ic-wsds">WSDS 기본 아이콘 <small>${wsds.length}</small></h2>
      <p>우리 앱의 기본 아이콘 어휘입니다. Google <b>Material Symbols Outlined</b> 굵기 400(Apache License 2.0)에서 뜻별로 골랐고, 같은 뜻에는 늘 같은 아이콘을 씁니다. 크기는 16·20·24·32·40 다섯 단계, 채운 모양은 선택·켜진 상태에만 씁니다. KRDS 이름·SF Symbols 대응표와 규칙은 design-system <code>docs/04-patterns/iconography.md</code>에 있습니다.</p>
      ${wsdsGroups.map(sec).join('')}
      <h2 id="ic-krds">KRDS 시스템 아이콘 <small>${krds.length}</small></h2>
      <p>「KRDS v1.0.0」 피그마 스타일가이드의 아이콘 컴포넌트 전부입니다(정부 상징은 사용 제한이라 제외). 아래 이름은 피그마 컴포넌트 이름 그대로이고, 소셜 로고는 각 회사의 상표입니다.</p>
      ${grouped(krds, GROUPS).map(sec).join('')}
      <h2 id="ic-dads">DADS 아이콘 (Material Symbols) <small>${dads.length}</small></h2>
      <p>디지털청 디자인 데이터에 들어 있는 아이콘 컴포넌트 전부를 굵기·채움 변형까지 담았습니다. 원형은 Google <b>Material Symbols</b>(Apache License 2.0)이고, 이름은 디자인 데이터의 컴포넌트 이름입니다. 같은 이름을 Material Symbols 웹 글꼴에서 찾아 쓸 수도 있습니다(일부는 이름이 다름 — 예: attention → error, complete → check_circle).</p>
      ${grouped(dads, DGROUPS).map(sec).join('')}`;
    const count = () => { const v = root.querySelectorAll('li:not([hidden]) .ic').length; root.querySelector('#ic-count').textContent = v === all.length ? `${all.length}개 (WSDS ${wsds.length} · KRDS ${krds.length} · DADS ${dads.length})` : `${v}개 찾음 / ${all.length}개`; };
    root.addEventListener('click', e => {
      const b = e.target.closest('.ic'); if (b) { const it = all[+b.dataset.i]; copy(svgOf(it.s, size, it.vb).replace(' aria-hidden="true"', '')); return; }
      const c = e.target.closest('.chip[data-s]'); if (!c) return;
      size = +c.dataset.s;
      root.querySelectorAll('.chip[data-s]').forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      root.querySelectorAll('.ic-svg svg').forEach(s => { s.setAttribute('width', size); s.setAttribute('height', size); });
      root.style.setProperty('--ic', size + 'px');
    });
    root.querySelector('#ic-q').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      root.querySelectorAll('.ic').forEach(b => { b.parentElement.hidden = !!q && !b.dataset.k.includes(q); });
      root.querySelectorAll('.ic-sec').forEach(s => { s.hidden = !s.querySelector('li:not([hidden])'); });
      count();
    });
    count();
  };
})();
