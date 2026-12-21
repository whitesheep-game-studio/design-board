/* 토큰 킷 — 색상·간격·서체·모양. 데이터는 tokens-data.js (window.TOKENS). 색 칸을 누르면 색 코드를 복사한다. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* 대비 계산 (WCAG 상대 휘도) */
  function rgb(hex) {
    const m = String(hex).trim().match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i); if (!m) return null;
    const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, m[2] ? parseInt(m[2], 16) / 255 : 1];
  }
  function lum(c) { return c.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); }
  function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function grade(r) { return r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA 큰 글자' : ''; }
  /* 색 칸: 흰 바탕 위 글자로 쓸 때 대비를 보여 준다 */
  function swatch(step, hex, cssVar, opts = {}) {
    const c = rgb(hex); let ink = '#000', info = '';
    if (c && c[3] === 1) {
      const onW = ratio(c, [255, 255, 255]), onB = ratio(c, [0, 0, 0]);
      ink = onW >= onB ? '#fff' : '#000';
      const g = grade(Math.max(onW, onB));
      info = `<span class="tk-ct" title="${ink === '#fff' ? '흰' : '검은'} 글자와 대비 ${Math.max(onW, onB).toFixed(2)}:1">${g || '—'}</span>`;
    }
    return `<button type="button" class="tk-sw${opts.wide ? ' wide' : ''}" data-copy="${esc(hex)}" data-var="${esc(cssVar)}" title="${esc(cssVar)} · 눌러서 ${esc(hex)} 복사">
      <span class="chip" style="background:${esc(hex)};color:${ink}">${info}</span>
      <span class="k">${esc(step)}</span><code>${esc(hex)}</code></button>`;
  }
  const varBtn = v => `<button type="button" class="tk-var" data-copy="${esc(v)}" title="변수 이름 복사">${esc(v)}</button>`;
  const h2 = (id, t) => `<h2 class="kg kset" id="${id}">${t}</h2>`;
  const h3 = t => `<h3 class="kg">${t}</h3>`;
  const p = t => `<p class="tk-note">${t}</p>`;
  const PAL_KO = { primary: '프라이머리', secondary: '세컨더리', gray: '그레이', point: '포인트(강조)', danger: '위험', warning: '경고', success: '성공', information: '정보', graphic: '그래픽', alpha: '투명', key: '키 컬러', blue: '파랑', 'light-blue': '하늘', cyan: '청록', green: '초록', lime: '연두', yellow: '노랑', orange: '주황', red: '빨강', magenta: '자홍', purple: '보라', 'solid-gray': '회색', 'opacity-gray': '투명 회색' };
  const SEM_KO = { surface: '표면', border: '테두리', divider: '구분선', text: '글자', icon: '아이콘', link: '링크', button: '버튼', background: '배경', element: '요소', action: '동작 상태', input: '입력', graphic: '그래픽', alpha: '투명' };

  function palettes(list, mode) {
    return list.map(pl => `<div class="tk-pal"><div class="tk-pal-h"><b>${PAL_KO[pl.name] || pl.name}</b><small>${esc(pl.name)}</small></div>
      <div class="tk-row">${pl.steps.map(s => swatch(s.k, mode === 'hc' && s.hc ? s.hc : s.hex, mode === 'hc' && s.hc ? s.v.replace('-light-', '-high-contrast-') : s.v)).join('')}</div></div>`).join('');
  }
  function bars(list, unit = 'px') {
    const max = Math.max(...list.map(x => +x.px || 0), 1);
    return `<div class="tk-bars">${list.map(x => `<div class="tk-bar"><span class="n">${esc(x.n)}</span><span class="b"><i style="width:${Math.max(2, (+x.px / max) * 100)}%"></i></span><span class="v">${esc(x.px)}${unit}</span>${varBtn(x.v)}</div>`).join('')}</div>`;
  }

  function krds(k) {
    let o = h2('tk-krds', 'KRDS — 범정부 UI/UX 디자인 시스템');
    o += p(`값은 KRDS 공식 저장소의 토큰 파일 그대로입니다. 단위 기준 <b>${k.unit}</b>(html 글자 크기 62.5%) — 아래 px 는 환산값입니다. 색 칸을 누르면 색 코드, 아래 회색 글자를 누르면 CSS 변수 이름을 복사합니다. 색 칸 안 표시는 흰·검은 글자 중 잘 읽히는 쪽과의 대비 등급(WCAG)입니다.`);
    o += h3('색상 — 원시 팔레트');
    o += `<div class="tk-mode" role="group" aria-label="KRDS 화면 모드"><button type="button" class="chip on" data-kmode="base">기본 모드</button><button type="button" class="chip" data-kmode="hc">선명한 화면 모드</button></div>`;
    o += p('선명한 화면 모드(고대비)에서 원시 팔레트는 일부만 바뀌고, 실제 차이는 아래 시맨틱 토큰에서 크게 납니다.');
    o += `<div class="tk-pals" id="tk-krds-pal">${palettes(k.palettes, 'base')}</div>`;
    o += h3('색상 — 시맨틱(역할) 토큰');
    o += p('화면 요소에는 원시 팔레트가 아니라 역할 이름을 씁니다. 왼쪽은 기본 모드, 오른쪽은 선명한 화면 모드 값입니다.');
    o += k.semantic.map(g => `<div class="tk-sem"><div class="tk-pal-h"><b>${SEM_KO[g.group] || g.group}</b><small>${esc(g.group)}</small></div><div class="tk-semgrid">${g.items.map(it => `<div class="tk-semrow"><span class="n">${esc(it.n)}</span>${swatch('기본', it.hex, it.v, { wide: 1 })}${it.hc ? swatch('선명', it.hc, it.v.replace('-light-', '-high-contrast-'), { wide: 1 }) : ''}</div>`).join('')}</div></div>`).join('');
    o += h3('간격 — 숫자 스케일');
    o += p('모든 간격·크기 토큰이 이 숫자 스케일을 가리킵니다.');
    o += bars(k.scale);
    o += h3('간격 — gap · padding');
    o += `<div class="tk-2col"><div><b class="tk-sub">gap (요소 사이)</b>${bars(k.gap)}</div><div><b class="tk-sub">padding (안쪽 여백)</b>${bars(k.padding)}</div></div>`;
    o += h3('간격 — 레이아웃 (PC / 모바일)');
    o += `<div class="tk-tablewrap"><table class="tk-table"><thead><tr><th>이름</th><th class="r">PC</th><th class="r">모바일</th><th>변수</th></tr></thead><tbody>${k.layout.map(x => `<tr><td>${esc(x.n)}</td><td class="r">${esc(x.pc)}px</td><td class="r">${esc(x.mo)}px</td><td>${varBtn(x.v)}</td></tr>`).join('')}</tbody></table></div>`;
    o += h3('서체');
    o += `<div class="tk-fam"><div><span>서체</span><b>${esc(k.family)}</b>${varBtn('--krds-typo-font-type')}</div><div><span>굵기</span><b>${k.weights.join(' · ')}</b></div></div>`;
    o += `<div class="tk-tablewrap"><table class="tk-table tk-type"><thead><tr><th>이름</th><th class="r">PC</th><th class="r">모바일</th><th>보기 (PC 크기)</th><th>변수</th></tr></thead><tbody>${k.fontSizes.map(x => `<tr><td>${esc(x.n)}</td><td class="r">${esc(x.pc)}px</td><td class="r">${esc(x.mo)}px</td><td><span class="tk-sample" style="font-size:${Math.min(+x.pc, 48)}px;font-weight:${/bold|heading|display|title/.test(x.n) ? 700 : 400}">가나다 Aa 123</span></td><td>${varBtn(x.v)}</td></tr>`).join('')}</tbody></table></div>`;
    o += h3('모서리 · 높이 · 테두리');
    o += `<div class="tk-radius">${k.radius.map(x => `<div class="tk-rad"><span class="box" style="border-radius:${Math.min(+x.px || 999, 40)}px"></span><b>${esc(x.n)}</b><small>${esc(x.px)}px</small>${varBtn(x.v)}</div>`).join('')}</div>`;
    o += `<div class="tk-2col"><div><b class="tk-sub">요소 높이 (size-height)</b>${bars(k.height)}</div><div><b class="tk-sub">테두리 두께</b>${bars(k.border)}</div></div>`;
    return o;
  }

  function dads(d) {
    let o = h2('tk-dads', 'DADS — 디지털청 디자인 시스템');
    o += p(`값은 디지털청의 Tailwind 테마 플러그인(MIT) 그대로입니다. 단위 기준 <b>${d.unit}</b> — 아래 px 는 환산값입니다. 변수 이름은 Tailwind v4 테마 변수(<code>--color-key-800</code> 등) 기준입니다.`);
    o += h3('색상 — 원시 팔레트');
    o += `<div class="tk-pals">${palettes(d.palettes)}</div>`;
    o += h3('색상 — 상태 · 포커스');
    o += `<div class="tk-row wrap">${d.status.map(s => swatch(s.n, s.hex, s.v, { wide: 1 })).join('')}</div>`;
    o += h3('간격');
    o += p(`DADS 는 간격을 토큰으로 고정하지 않고 <b>기준 단위 ${d.spacing.base}px 의 배수</b>로 3~5단계를 골라 쓰라고 안내합니다. 예시 규칙은 ${d.spacing.example.join(' · ')}px 세 단계입니다.`);
    o += bars(d.spacing.example.map((v, i) => ({ n: ['기준 ×1', '×3', '×8'][i] || '', px: v, v: `${v}px` })));
    o += h3('서체');
    o += `<div class="tk-fam"><div><span>본문</span><b>${esc(d.family)}</b>${varBtn('--font-sans')}</div><div><span>고정폭</span><b>${esc(d.mono)}</b>${varBtn('--font-mono')}</div><div><span>굵기</span><b>${d.weights.join(' · ')}</b></div></div>`;
    o += p('이름 읽는 법: <code>text-std-16N-170</code> = 표준(std) 16px · 보통(N, B 는 굵게) · 행간 1.7. dsp 는 큰 제목, dns 는 촘촘한 화면, oln 은 한 줄, mono 는 고정폭.');
    o += `<div class="tk-tablewrap"><table class="tk-table tk-type"><thead><tr><th>이름</th><th class="r">크기</th><th class="r">굵기</th><th class="r">행간</th><th class="r">자간</th><th>보기</th></tr></thead><tbody>${d.text.map(x => `<tr><td>${varBtn(x.n)}</td><td class="r">${esc(x.px)}px</td><td class="r">${esc(x.w)}</td><td class="r">${esc(x.lh)}</td><td class="r">${esc(x.ls)}</td><td><span class="tk-sample" style="font-size:${Math.min(+x.px, 48)}px;font-weight:${esc(x.w)};line-height:${esc(x.lh)};${/mono/.test(x.n) ? 'font-family:monospace' : ''}">가나다 Aa 123</span></td></tr>`).join('')}</tbody></table></div>`;
    o += h3('행간 · 모서리 · 그림자');
    o += `<div class="tk-row wrap">${d.leading.map(x => `<button type="button" class="tk-pill" data-copy="${esc(x.v)}" title="변수 이름 복사"><b>${esc(x.val)}</b><small>${esc(x.v)}</small></button>`).join('')}</div>`;
    o += `<div class="tk-radius">${d.radius.map(x => `<div class="tk-rad"><span class="box" style="border-radius:${Math.min(+x.px || 999, 40)}px"></span><b>${esc(x.n)}</b><small>${esc(x.px)}px</small>${varBtn(x.v)}</div>`).join('')}</div>`;
    o += `<div class="tk-shadows">${d.shadow.map(x => `<button type="button" class="tk-shadow" data-copy="${esc(x.val)}" title="그림자 값 복사" style="box-shadow:${esc(x.val)}"><b>${esc(x.v)}</b><small>${esc(x.val)}</small></button>`).join('')}</div>`;
    return o;
  }

  /* WSDS — 우리 디자인 시스템. 데이터는 tokens-wsds-data.js (design-system tokens/ 에서 생성) */
  const WSDS_GROUPS = [['배경·표면', /^(background|surface)\./], ['글자', /^text\./], ['아이콘', /^icon\./], ['링크', /^link\./], ['테두리·구분선', /^(border|divider)\./], ['입력', /^input\./], ['동작', /^action\./], ['상태', /^feedback\./], ['비활성·가림막·포커스', /^(disabled|overlay|focus)\./]];
  function wsdsColors(t) {
    const keys = Object.keys(t.c);
    return WSDS_GROUPS.map(([g, re]) => { const ks = keys.filter(k => re.test(k)); return ks.length ? `<div class="tk-pal"><div class="tk-pal-h"><b>${g}</b><small>${ks.length}</small></div><div class="tk-row wrap">${ks.map(k => swatch(k, t.c[k], 'semantic.color.' + k, { wide: 1 })).join('')}</div></div>` : ''; }).join('');
  }
  function wsds(w) {
    let o = h2('tk-wsds', `WSDS — 화이트쉽 디자인 시스템 <small>${esc(w.version)}</small>`);
    o += p('우리 앱이 실제로 쓰는 토큰입니다. 위 KRDS·DADS처럼 표면·글자·아이콘·링크·테두리·입력·상태로 나눈 <b>역할(semantic) 토큰</b>만 화면에 씁니다. 테마 8종이 같은 이름을 모두 채우고, 링크·글자 4.5:1, 아이콘·테두리 3:1 대비를 자동 검사합니다. 색 칸을 누르면 색 코드를 복사합니다.');
    o += h3('색상 — 역할 토큰');
    o += `<div class="tk-mode" role="group" aria-label="WSDS 테마">${w.themes.map((t, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-wtheme="${i}">${esc(t.name)}</button>`).join('')}</div>`;
    o += `<div class="tk-pals" id="tk-wsds-pal">${wsdsColors(w.themes[0])}</div>`;
    o += h3('간격 — gap · padding');
    o += `<div class="tk-2col"><div><b class="tk-sub">gap (요소 사이)</b>${bars(w.gap)}</div><div><b class="tk-sub">padding (안쪽 여백)</b>${bars(w.padding)}</div></div>`;
    o += h3('레이아웃 · 크기');
    o += `<div class="tk-tablewrap"><table class="tk-table"><thead><tr><th>이름</th><th class="r">값</th><th>토큰</th></tr></thead><tbody>${w.layout.map(x => `<tr><td>${esc(x.n)}</td><td class="r">${x.px}px</td><td>${varBtn(x.v)}</td></tr>`).join('')}</tbody></table></div>`;
    o += h3('아이콘 크기');
    o += `<div class="tk-2col"><div>${bars(w.icon)}</div><div>${p('기본 24. 글자 안 16, 촘촘한 목록 20, 빈 상태 32·40. 누름 영역은 아이콘 크기와 무관하게 48 이상.')}</div></div>`;
    o += h3('서체 단계');
    o += `<div class="tk-tablewrap"><table class="tk-table tk-type"><thead><tr><th>이름</th><th class="r">크기</th><th class="r">굵기</th><th class="r">행간</th><th>보기</th><th>토큰</th></tr></thead><tbody>${w.type.map(x => `<tr><td>${esc(x.n)}</td><td class="r">${x.px}</td><td class="r">${x.w}</td><td class="r">${x.lh}</td><td><span style="font-size:${x.px}px;font-weight:${x.w};line-height:${x.lh}">다람쥐 헌 쳇바퀴</span></td><td>${varBtn(x.v)}</td></tr>`).join('')}</tbody></table></div>`;
    if (w.counts) o += p(`지금 버전: 토큰 <b>${w.counts.tokens}</b>개 · 컴포넌트 명세 <b>${w.counts.components}</b>종. 이 섹션은 design-system 토큰 원본에서 <code>tools/build_wsds_data.py</code>로 다시 만듭니다.`);
    o += h3('모서리');
    o += `<div class="tk-radius">${w.radius.map(x => `<div class="tk-rad"><span class="box" style="border-radius:${Math.min(+x.px || 0, 40)}px"></span><b>${esc(x.n)}</b><small>${x.px}px</small>${varBtn(x.v)}</div>`).join('')}</div>`;
    if (w.material && w.material.length) {
      o += h3('머티리얼 — 반투명·흐림');
      o += p('기능 층(앱 바·탐색 막대·사이드바)과 콘텐츠 층의 반투명 정도입니다. 불투명 테마(E Ink·High Contrast·Terminal)와 OS의 투명도 줄이기에서는 값이 1·0이 되어 불투명해집니다.');
      o += `<div class="tk-tablewrap"><table class="tk-table"><thead><tr><th>토큰</th>${w.themes.map(t => `<th class="r">${esc(t.name)}</th>`).join('')}</tr></thead><tbody>${w.material.map(x => `<tr><td>${varBtn(x.v)}</td>${w.themes.map(t => `<td class="r">${esc(x.by[t.id])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return o;
  }

  window.buildTokens = function (box, copy) {
    const T = window.TOKENS; if (!T) { box.innerHTML = '<p>토큰 데이터를 불러오지 못했어요.</p>'; return; }
    box.innerHTML = (window.TOKENS_WSDS ? wsds(window.TOKENS_WSDS) : '') + krds(T.krds) + dads(T.dads);
    box.addEventListener('click', ev => {
      const m = ev.target.closest('[data-kmode]');
      if (m) {
        $$('[data-kmode]', box).forEach(b => b.classList.toggle('on', b === m));
        box.querySelector('#tk-krds-pal').innerHTML = palettes(T.krds.palettes, m.dataset.kmode);
        return;
      }
      const wt = ev.target.closest('[data-wtheme]');
      if (wt) {
        $$('[data-wtheme]', box).forEach(b => b.classList.toggle('on', b === wt));
        box.querySelector('#tk-wsds-pal').innerHTML = wsdsColors(window.TOKENS_WSDS.themes[+wt.dataset.wtheme]);
        return;
      }
      const c = ev.target.closest('[data-copy]'); if (c) copy(c.dataset.copy);
    });
  };
  function $$(s, r) { return Array.from(r.querySelectorAll(s)); }
})();
