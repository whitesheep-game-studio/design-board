/* 사전 예시 카드 — 12-7 디지털 취약계층 특화 구성 요소 */
(window.KIT_EX = window.KIT_EX || []).push(
  { key: '선명한 화면 모드 High contrast mode', name: '선명한 화면 모드', en: 'High contrast mode', frame: 'br',
    desc: '저시력 사용자나 어두운 곳에서 잘 보이도록 바탕은 어둡게, 글자는 밝게 하고 대비를 크게 높인 화면. 링크 밑줄·두꺼운 초점 테두리 같은 보조 단서를 더한다.',
    prompt: '헤더 유틸리티에 「선명한 화면」 스위치: 켜면 바탕 #131416·글자 #ffffff·링크 #8fb4ff(밑줄)·초점 테두리 3px 노랑(#ffd338), 모든 글자 대비 7:1 이상. 설정은 저장해 다음 방문에도 유지하고, 켜도 내용·기능이 빠지지 않게.',
    html: `<div class="xl-hc"><div class="xl-side"><span class="xl-tag">기본</span><b>민원 신청</b><p>필요한 서류를 확인하세요.</p><span class="xl-ln">자세히 보기</span><span class="xl-btn">신청하기</span></div><div class="xl-side xl-dark"><span class="xl-tag">선명한 화면</span><b>민원 신청</b><p>필요한 서류를 확인하세요.</p><span class="xl-ln">자세히 보기</span><span class="xl-btn xl-focus">신청하기</span></div></div><div class="xl-note">대비 4.5:1 → 7:1 이상 · 링크 밑줄 · 초점 테두리 굵게</div>` },
  { key: '숨긴 콘텐츠 Hidden content', name: '숨긴 콘텐츠', en: 'Hidden content (sr-only)', frame: 'br',
    desc: '눈으로 보는 사람에겐 그림·아이콘으로 충분하지만 화면낭독기 사용자에겐 설명이 필요할 때, 화면에서는 감추고 화면낭독기만 읽게 넣는 글.',
    prompt: '막대그래프 아래에 화면낭독기 전용 설명(sr-only 클래스: 1px 크기·clip 으로 숨김, display:none 금지)으로 「2026년 월별 신청 건수, 3월이 420건으로 가장 많음」을 넣고, 「새 창」 아이콘 링크에도 「(새 창)」을 숨긴 글로 붙여 줘.',
    html: `<div class="xl-sr"><b>월별 신청 건수</b><div class="xl-bars"><i style="height:45%"></i><i style="height:60%"></i><i class="xl-hi" style="height:95%"></i><i style="height:55%"></i></div><div class="xl-code"><span class="xl-k">&lt;p class="sr-only"&gt;</span>3월이 420건으로 가장 많음<span class="xl-k">&lt;/p&gt;</span></div><div class="xl-say"><span>🔊</span>화면낭독기: 「월별 신청 건수. 3월이 420건으로 가장 많음」</div><div class="xl-eye">👁 화면에는 그래프만 보임</div></div>` },
  { key: '접근 가능한 미디어 Accessible media', name: '접근 가능한 미디어', en: 'Accessible media', frame: 'br',
    desc: '영상·소리 콘텐츠에 자막, 대본, 음성 해설을 붙이고 재생 버튼을 키보드로 쓸 수 있게 만든 미디어 영역. 자동 재생하지 않는다.',
    prompt: '안내 영상 플레이어: 자동 재생 끔, 재생·음량·자막(CC)·음성 해설(AD)·전체 화면 버튼은 모두 키보드로 조작(이름 있는 button), 자막은 기본 켜짐, 영상 아래에 「대본 보기」 디스클로저로 전체 대본.',
    html: `<div class="xl-md"><div class="xl-video"><span class="xl-play">▶</span><span class="xl-cap">[안내 음성] 신청서는 3단계로 작성합니다.</span></div><div class="xl-ctl"><span class="xl-ic">▶</span><span class="xl-bar"><i></i></span><span class="xl-ch xl-on">CC 자막</span><span class="xl-ch">AD 해설</span><span class="xl-ic">⤢</span></div><div class="xl-tr">▸ 대본 보기 <small>(전체 글로 읽기)</small></div></div>` },
);
