(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TABS = ['dictionary', 'prompting', 'heuristics', 'platforms', 'tokens', 'icons', 'sources'];
  const loaded = {};

  /* ---------- 밝기 ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem('db-theme'); if (t) root.dataset.theme = t; } catch (e) {}
  $('.theme').addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('db-theme', root.dataset.theme); } catch (e) {}
  });

  /* ---------- 화면 크기 조정 (KRDS: 5단계 + 초기화, 설정 기억) ---------- */
  const SIZES = ['0.9', '1', '1.1', '1.25', '1.5'];
  const setSize = (v, save) => {
    v = SIZES.includes(String(v)) ? String(v) : '1';
    root.style.zoom = v === '1' ? '' : v; root.style.setProperty('--z', v);
    $$('input[name="db-size"]').forEach(i => { i.checked = i.value === v; });
    if (save) { try { localStorage.setItem('db-size', v); } catch (e) {} }
    window.dispatchEvent(new Event('resize'));
  };
  let size0 = '1'; try { size0 = localStorage.getItem('db-size') || '1'; } catch (e) {}
  setSize(size0, false);
  $$('input[name="db-size"]').forEach(i => i.addEventListener('change', () => setSize(i.value, true)));
  $('#size-reset').addEventListener('click', () => setSize('1', true));

  /* ---------- 언어 변경 (한국어 원문 + 기계 번역 새 창) ---------- */
  const trHost = location.hostname.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
  const trUrl = tl => /github\.io$/.test(location.hostname)
    ? `https://${trHost}${location.pathname}?_x_tr_sl=ko&_x_tr_tl=${tl}&_x_tr_hl=${tl}${location.hash}`
    : `https://translate.google.com/?sl=ko&tl=${tl}&op=websites`;
  $$('#lang-pop a[data-tl]').forEach(a => {
    a.href = trUrl(a.dataset.tl);
    a.addEventListener('click', () => { a.href = trUrl(a.dataset.tl); });
  });

  /* ---------- 헤더 팝오버 열고 닫기 ---------- */
  const closePops = focusBtn => $$('.util-btn[aria-expanded="true"]').forEach(b => {
    b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls')).hidden = true; if (focusBtn) b.focus(); });
  $$('.util-btn').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    closePops(false);
    if (open) { b.setAttribute('aria-expanded', 'true'); const p = $('#' + b.getAttribute('aria-controls')); p.hidden = false;
      (p.querySelector('input:checked, a[aria-current]') || p.querySelector('input, a')).focus(); }
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.pop-wrap')) closePops(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('.util-btn[aria-expanded="true"]')) closePops(true); });

  /* ---------- 복사 ---------- */
  const note = $('#copied');
  let noteTimer;
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    note.textContent = text.length <= 40 ? `복사했어요 · ${text}` : '복사했어요'; note.classList.add('show');
    clearTimeout(noteTimer); noteTimer = setTimeout(() => note.classList.remove('show'), 1800);
  }

  // 복사 버튼은 글자 대신 아이콘(큰 글씨에서 본문을 가리지 않게). 누르면 잠깐 체크 표시로 바뀐다.
  const IC_COPY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>';
  const IC_DONE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function copyBtn(getText, cls) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-ic' + (cls ? ' ' + cls : '');
    b.setAttribute('aria-label', '복사'); b.title = '복사'; b.innerHTML = IC_COPY;
    b.addEventListener('click', () => {
      copy(getText()); b.innerHTML = IC_DONE; b.classList.add('done');
      clearTimeout(b._t); b._t = setTimeout(() => { b.innerHTML = IC_COPY; b.classList.remove('done'); }, 1500);
    });
    return b;
  }

  /* ---------- 예시 카드 (UI 킷) ---------- */
  const CARDS = {};
  [['m', window.KIT, 'ph', '모바일 예시'], ['w', window.KIT_WEB, 'br', '웹 예시'], ['d', window.KIT_DADS || [], 'br', '웹 예시 · DADS'], ['x', window.KIT_MORE || [], 'br', '웹 예시 · 여러 시스템']]
    .forEach(([p, data, frame, label]) => (data || []).forEach((g, gi) => g.items.forEach((it, ii) => { CARDS[p + gi + '-' + ii] = { it, frame, label }; })));
  const nk = s => s.replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
  const MAP = {}; Object.entries(window.KIT_MAP || {}).forEach(([k, v]) => { MAP[nk(k)] = v; });
  // 구성 요소별 접근성(assets/a11y.js): 사전 행 → 규칙 묶음
  const A11Y = {}; (window.A11Y || []).forEach(e => e.k.forEach(k => { (A11Y[nk(k)] = A11Y[nk(k)] || []).push(e); }));
  // 사전 전용 예시(assets/ex/*.js): 카드가 자기 사전 행 key 를 갖고 있다
  (window.KIT_EX || []).forEach((it, i) => {
    const id = 'e' + i; CARDS[id] = { it, frame: it.frame, label: it.frame === 'ph' ? '모바일 예시' : '웹 예시' };
    const k = nk(it.key); (MAP[k] = MAP[k] || []).push(id);
  });
  function makeCard(id) {
    const c = CARDS[id]; if (!c) return null; const it = c.it;
    const el = document.createElement('article'); el.className = 'kcard' + (c.frame === 'br' ? ' web' : '');
    const vars = (window.KIT_VARS || {})[it.name];
    el.innerHTML = `<h4>${it.name}${it.src ? `<span class="src">${it.src}</span>` : ''}<small>${c.label} · ${it.en}</small></h4>
      <div class="${c.frame}" aria-label="${it.name} 예시"><div class="scr"${/data-act="(sheet|toast)"/.test(it.html) ? '' : ' data-fit'}>${it.html}</div></div>
      <p class="d">${it.desc}</p>${vars && vars.length ? `<p class="vars"><b>배리에이션</b>${vars.map(x => `<span>${x}</span>`).join('')}</p>` : ''}
      <div class="pr"><b>지시 예</b><span>${it.prompt}</span></div>`;
    $('.pr', el).append(copyBtn(() => it.prompt));
    $$('[data-act="dec"]', el).forEach(b => { b.disabled = true; });
    return el;
  }
  // 예시 안 눌러 보기
  document.addEventListener('click', ev => {
    const t = ev.target.closest('[data-act]'); if (!t) return;
    const ph = t.closest('.ph'); const act = t.dataset.act; if (!ph) return;
    if (act === 'sheet') ph.classList.add('open');
    if (act === 'close') ph.classList.remove('open');
    if (act === 'toast') { ph.classList.add('toast'); clearTimeout(ph._t); ph._t = setTimeout(() => ph.classList.remove('toast'), 2000); }
    if (act === 'toggle') t.classList.toggle('on');
    if (act === 'pick') { $$('[data-act="pick"]', t.parentElement).forEach(b => b.classList.toggle('on', b === t)); }
    if (act === 'inc' || act === 'dec') {
      const o = $('output', ph); const v = Math.min(10, Math.max(1, +o.value + (act === 'inc' ? 1 : -1)));
      o.value = v; $('[data-act="dec"]', ph).disabled = v <= 1; $('[data-act="inc"]', ph).disabled = v >= 10;
    }
  });

  /* ---------- 마크다운 ---------- */
  const slug = (s, p) => p + '-' + s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  async function loadDoc(name, file) {
    const el = $('#doc-' + name);
    try {
      const res = await fetch(file, { cache: 'no-cache' });
      if (!res.ok) throw new Error(res.status);
      el.innerHTML = marked.parse(await res.text(), { gfm: true });
    } catch (e) {
      el.innerHTML = '<p class="loading">문서를 불러오지 못했어요. 새로고침해 주세요.</p>';
      return;
    }
    $$('h1,h2,h3', el).forEach(h => { h.id = slug(h.textContent, name); });
    $$('table', el).forEach(t => { const w = document.createElement('div'); w.className = 'table-wrap'; t.replaceWith(w); w.append(t); });
    $$('pre', el).forEach(pre => {
      pre.append(copyBtn(() => (pre.querySelector('code') || pre).innerText.replace(/\n$/, ''), 'copy-pre'));
    });
    $$('a[href^="#"]', el).forEach(a => {
      const t = a.getAttribute('href').slice(1);
      if (!TABS.includes(t)) a.addEventListener('click', ev => { ev.preventDefault(); goTo(document.getElementById(slug(t, name))); });
    });
    // 플랫폼 칸을 알약으로
    $$('table', el).forEach(t => {
      const idx = $$('th', t).findIndex(th => th.textContent.trim() === '플랫폼');
      if (idx < 0) return;
      t.dataset.pf = idx;
      $$('tbody tr', t).forEach(tr => {
        const td = tr.children[idx]; if (!td) return;
        const v = td.textContent.trim();
        td.innerHTML = `<span class="pf${/모바일|iOS|Android/.test(v) ? ' m' : ''}">${v}</span>`;
      });
    });
    if (name === 'dictionary') { sectionize(el); indexTerms(el); addExamples(el); addLinks(); }
    loaded[name] = true;
  }
  // 문서 안 링크: 숨은 구역이면 그 구역으로 바꾼 뒤 이동
  /* 고정 영역(헤더 + 지금 탭의 도구줄)의 바닥 — 제목 이동·목차 강조가 같은 기준을 쓴다 */
  const GAP = 12;
  function stickyBottom() {
    const top = $('.top'), tools = $('.pane:not([hidden]) .tools');
    let b = top ? top.getBoundingClientRect().bottom : 0;
    // 도구줄은 붙기 전(맨 위)에도 붙었을 때 높이로 계산한다
    if (tools) b = Math.max(b, (top ? top.getBoundingClientRect().height : 0) + tools.getBoundingClientRect().height);
    return b;
  }
  function scrollToHead(h) {
    if (!h) return;
    // 확대(zoom) 상태에서도 getBoundingClientRect 와 scrollBy 의 단위가 같다
    const go = () => { window.scrollBy(0, h.getBoundingClientRect().top - stickyBottom() - GAP); spyOn = null; spy(); };
    spyHold = h; clearTimeout(spyHoldT); spyHoldT = setTimeout(() => { spyHold = null; }, 400);
    go(); requestAnimationFrame(go); setTimeout(go, 80); // 예시 카드 축소 등으로 위치가 밀리면 한 번 더 맞춘다
  }
  let spyHold = null, spyHoldT;

  function goTo(h) {
    if (!h) return;
    const sec = h.closest('.sec');
    if (sec && sec.classList.contains('off')) { location.hash = 'dictionary/' + sec.dataset.n; setTimeout(() => scrollToHead(h), 30); return; }
    scrollToHead(h);
  }

  /* ---------- 사전: 큰 분류별 구역 ---------- */
  let secs = [], curSec = null;
  function sectionize(el) {
    const kids = [...el.children]; let cur = null;
    kids.forEach(k => {
      if (k.tagName === 'H2') {
        cur = document.createElement('section'); cur.className = 'sec'; k.before(cur);
        const m = k.textContent.match(/^(\d+)\./); cur.dataset.n = m ? m[1] : String($$('.sec', el).length);
        cur.dataset.title = k.textContent.replace(/^\d+\.\s*/, '');
      }
      if (cur) cur.append(k); else k.classList.add('intro');
    });
    secs = $$('.sec', el);
    // 구역 고르기 · 이전/다음
    const sel = $('#sec-sel');
    sel.innerHTML = secs.map(s => `<option value="${s.dataset.n}">${s.dataset.n}. ${s.dataset.title}</option>`).join('');
    sel.addEventListener('change', () => { location.hash = 'dictionary/' + sel.value + (pf ? '?pf=' + encodeURIComponent(pf) : ''); });
    secs.forEach((s, i) => {
      const nav = document.createElement('nav'); nav.className = 'sec-nav'; nav.setAttribute('aria-label', '구역 이동');
      const prev = secs[i - 1], next = secs[i + 1];
      nav.innerHTML = (prev ? `<a href="#dictionary/${prev.dataset.n}" class="prev">‹ ${prev.dataset.n}. ${prev.dataset.title}</a>` : '<span></span>')
        + (next ? `<a href="#dictionary/${next.dataset.n}" class="next">${next.dataset.n}. ${next.dataset.title} ›</a>` : '<span></span>');
      s.append(nav);
    });
    $('#count').textContent = `${rowsOf(el).length}개 항목`;
    const em = document.createElement('div'); em.className = 'dict-empty hide'; em.setAttribute('role', 'status'); el.prepend(em);
  }
  const rowsOf = el => $$('tbody tr', el).filter(tr => !tr.closest('.ex-row'));
  function showSec(n) {
    const doc = $('#doc-dictionary'); if (!secs.length) return;
    curSec = secs.find(s => s.dataset.n === n) || secs[0];
    $('#sec-sel').value = curSec.dataset.n;
    if (searching()) return;
    secs.forEach(s => s.classList.toggle('off', s !== curSec));
    $$('.intro', doc).forEach(n => n.classList.toggle('off', curSec !== secs[0]));
    if (autoOpen) openAll(curSec);
  }

  /* ---------- 사전 행 ↔ 예시·배리에이션 ---------- */
  let VARS = {};
  function addExamples(el) {
    // 20절(배리에이션) 표에서 이름별 배리에이션을 모은다
    const vsec = secs.find(s => /^배리에이션/.test(s.dataset.title));
    if (vsec) $$('tbody tr', vsec).forEach(tr => { const c = tr.children; VARS[nk(c[0].textContent)] = { v: c[1].innerHTML, alias: c[2] ? c[2].innerHTML : '', warn: c[3] ? c[3].innerHTML : '' }; });
    // 20절 표 자체도 축마다 줄을 나눠 읽기 쉽게
    if (vsec) $$('tbody tr', vsec).forEach(tr => {
      const c = tr.children; const vr = VARS[nk(c[0].textContent)];
      c[1].innerHTML = `<div class="ex-var in-table">${varHtml({ v: vr.v, alias: '', warn: '' }).replace(/^<h5>배리에이션<\/h5>/, '')}</div>`;
      if (c[2] && vr.alias.trim()) c[2].innerHTML = `<div class="ex-var in-table"><div class="vi">${chips(vr.alias)}</div></div>`;
      if (c[3] && vr.warn.trim()) c[3].innerHTML = `<div class="ex-var in-table"><ul>${vr.warn.split(/(?<=[.다])\s+/).filter(x => x.trim()).map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    });
    secs.forEach(sec => {
      if (sec === vsec) return;
      $$('tbody tr', sec).forEach(tr => {
        const cell = tr.children[0]; if (!cell) return;
        const key = nk(cell.textContent); const ids = MAP[key] || []; const vr = VARS[key];
        if (!ids.length && !vr) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ex-btn' + (ids.length ? '' : ' v');
        b.textContent = ids.length ? '예시' : '배리에이션'; b.setAttribute('aria-expanded', 'false');
        if (tr.dataset.name) b.setAttribute('aria-label', `${tr.dataset.name.replace(/\s*\(.*$/, '')} ${b.textContent}`);
        b._set = force => toggleEx(tr, b, ids, vr, force);
        b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; b._set(open); if (open) delete tr.dataset.shut; else tr.dataset.shut = '1'; });
        cell.append(b); tr.classList.add('has-ex');
      });
    });
  }
  function toggleEx(tr, b, ids, vr, force) {
    const open = force !== undefined ? force : b.getAttribute('aria-expanded') !== 'true';
    let ex = tr.nextElementSibling && tr.nextElementSibling.classList.contains('ex-row') ? tr.nextElementSibling : null;
    if (!open) { if (ex) ex.remove(); b.setAttribute('aria-expanded', 'false'); return; }
    if (ex) return;
    ex = document.createElement('tr'); ex.className = 'ex-row';
    const td = document.createElement('td'); td.colSpan = tr.children.length; ex.append(td);
    const box = document.createElement('div'); box.className = 'ex'; td.append(box);
    if (ids.length) { const g = document.createElement('div'); g.className = 'kit-grid ex-cards'; ids.forEach(id => { const c = makeCard(id); if (c) g.append(c); }); box.append(g); }
    if (vr) {
      const v = document.createElement('div'); v.className = 'ex-var';
      v.innerHTML = varHtml(vr);
      box.append(v);
    }
    const ax = A11Y[nk(tr.children[0].firstChild ? tr.children[0].textContent.replace(/(예시|배리에이션)$/, '') : '')];
    if (ax) {
      const a = document.createElement('div'); a.className = 'ex-var ex-a11y';
      a.innerHTML = `<h5>접근성 <small>KRDS 구성 요소별 접근성 가이드라인 요약 · 숫자는 WCAG 2.1 성공 기준</small></h5><ul>${ax.flatMap(e => e.r).map(([t, s]) => `<li>${t} <code>${s}</code></li>`).join('')}</ul>`;
      box.append(a);
    }
    tr.after(ex); b.setAttribute('aria-expanded', 'true');
    setTimeout(() => $$('.scr[data-fit]', ex).forEach(fit), 0);
  }
  // 사전 전용 예시가 틀보다 크면 틀에 맞게 줄인다(좁은 화면 포함)
  function fit(scr) {
    let box = scr.firstElementChild && scr.firstElementChild.classList.contains('fitbox') ? scr.firstElementChild : null;
    if (box) box.removeAttribute('style');
    if (!scr.offsetParent) return;
    if (!box && scr.scrollHeight <= scr.clientHeight + 2 && scr.scrollWidth <= scr.clientWidth + 2) return;
    if (!box) { box = document.createElement('div'); box.className = 'fitbox'; while (scr.firstChild) box.append(scr.firstChild); scr.append(box); }
    const pad = parseFloat(getComputedStyle(scr).paddingTop) || 0;
    const W = scr.clientWidth, H = scr.clientHeight - pad;
    // 원래 크기로 재 보고, 넓힌 폭에서 다시 재서 비율을 정한 뒤 transform 으로 줄인다
    let z = 1;
    box.style.position = 'relative'; // 겹쳐 뜨는 층(absolute)도 재기에 넣는다
    for (let i = 0; i < 3; i++) {
      box.style.width = (W / z) + 'px'; box.style.height = (H / z) + 'px';
      const sh = box.scrollHeight, sw = box.scrollWidth;
      const nz = Math.max(0.5, Math.min(1, H / sh, (W / z) / sw * z));
      if (Math.abs(nz - z) < 0.01) { z = nz; break; }
      z = nz;
    }
    // 마지막 확인: 그 크기에서 실제로 넘치면 더 줄인다(표처럼 폭 따라 커지는 내용 대비)
    for (let i = 0; i < 10; i++) {
      box.style.width = (W / z) + 'px'; box.style.height = (H / z) + 'px';
      const ow = box.scrollWidth / box.clientWidth, oh = box.scrollHeight / box.clientHeight;
      if (ow <= 1.005 && oh <= 1.005) break;
      z = Math.max(0.5, z / Math.max(ow, oh, 1.02));
      if (z === 0.5) { box.style.width = (W / z) + 'px'; box.style.height = (H / z) + 'px'; break; }
    }
    if (z >= 0.99) { box.removeAttribute('style'); return; }
    z = Math.max(0.5, z * 0.98); // 반올림 여유
    box.style.width = (W / z) + 'px';
    Object.assign(box.style, { position: 'absolute', left: '0', top: pad + 'px', height: (H / z) + 'px', transform: `scale(${z.toFixed(3)})`, transformOrigin: '0 0' });
    box.dataset.z = z.toFixed(3);
  }
  let fitT; addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(() => $$('.ex .scr[data-fit]').forEach(fit), 150); });
  // 배리에이션 글 → 축(종류·크기·상태…)마다 한 줄, 항목은 칩, 시스템 이름은 작게
  const chip = s => { const m = s.trim().match(/^(.*?)\(([^()]*)\)$/); return m ? `<span>${m[1]}<small>${m[2]}</small></span>` : `<span>${s.trim()}</span>`; };
  const chips = s => s.split(/\s·\s/).filter(x => x.trim()).map(chip).join('');
  function varHtml(vr) {
    const groups = vr.v.split(/\s\/\s(?=<strong>)/).map(g => {
      const m = g.trim().match(/^<strong>(.*?)<\/strong>\s*([\s\S]*)$/);
      return m ? `<div class="vg"><b>${m[1]}</b><div class="vi">${chips(m[2])}</div></div>` : `<div class="vg"><b></b><div class="vi">${chips(g)}</div></div>`;
    }).join('');
    let h = `<h5>배리에이션</h5><div class="vgs">${groups}</div>`;
    if (vr.alias.trim()) h += `<h5>다른 이름</h5><div class="vi">${chips(vr.alias)}</div>`;
    if (vr.warn.trim()) h += `<h5>주의</h5><ul>${vr.warn.split(/(?<=[.다])\s+/).filter(x => x.trim()).map(x => `<li>${x}</li>`).join('')}</ul>`;
    return h;
  }
  // 처음엔 예시를 접어 두고 이름만 보인다(긴 스크롤 방지). 「예시 모두 펼치기」를 고르면 기억한다. 직접 접은 행은 그대로 둔다.
  let autoOpen = false; try { autoOpen = localStorage.getItem('db-ex') === '1'; } catch (e) {}
  { const b = $('#ex-all'); b.setAttribute('aria-pressed', String(autoOpen)); b.textContent = autoOpen ? '예시 모두 접기' : '예시 모두 펼치기'; }
  // 용어마다 고정 링크 복사 버튼
  function addLinks() {
    NAMES.forEach(tr => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'term-link';
      const nm = tr.dataset.name.replace(/\s*\(.*$/, '');
      b.setAttribute('aria-label', `${nm} 링크 복사`); b.title = '이 용어 링크 복사'; b.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
      b.addEventListener('click', () => { const sec = tr.closest('.sec'); copy(location.href.split('#')[0] + '#dictionary/' + sec.dataset.n + '/' + tr.id.slice(2)); });
      tr.children[0].append(b);
    });
  }
  function openAll(scope) {
    $$('tr.has-ex', scope).forEach(tr => {
      const b = $('.ex-btn', tr); if (!b || b.classList.contains('v') || tr.dataset.shut || tr.classList.contains('hide')) return;
      if (b.getAttribute('aria-expanded') !== 'true') b._set(true);
    });
  }
  $('#ex-all').addEventListener('click', ev => {
    const btn = ev.currentTarget; const open = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(open)); btn.textContent = open ? '예시 모두 접기' : '예시 모두 펼치기';
    autoOpen = open; try { localStorage.setItem('db-ex', open ? '1' : '0'); } catch (e) {}
    const doc = $('#doc-dictionary');
    $$('tr.has-ex', doc).forEach(tr => { tr.removeAttribute('data-shut'); });
    if (open) openAll(searching() ? doc : curSec);
    else $$('.ex-btn[aria-expanded="true"]', doc).forEach(b => b._set(false));
    buildToc('dictionary');
  });

  /* ---------- 사전: 찾기 ---------- */
  let pf = '', userScope = null; // userScope: null = 자동(글자로 찾으면 모든 분류, 칩만 고르면 지금 분류)
  const norm = s => s.toLowerCase().replace(/\s+/g, '');
  const searching = () => !!(norm($('#q').value) || pf);
  const scopeAll = () => userScope !== null ? userScope : !!norm($('#q').value);
  // 한·영 이름 묶음: 「바텀시트 Bottom sheet」 → [바텀시트, bottomsheet]. 한쪽으로 찾으면 다른 쪽도 찾는다.
  let GROUPS = [], NAMES = [];
  function indexTerms(el) {
    const seen = {};
    rowsOf(el).forEach(tr => {
      const cell = tr.children[0]; if (!cell) return;
      const name = cell.textContent.replace(/\s+/g, ' ').trim(); if (!name) return;
      tr.dataset.name = name;
      const terms = new Set();
      (name.match(/[가-힣][가-힣0-9·]*(?:\s[가-힣][가-힣0-9·]*)*/g) || []).forEach(t => terms.add(norm(t)));
      (name.match(/[A-Za-z][A-Za-z0-9\-]*(?:\s[A-Za-z0-9][A-Za-z0-9\-]*)*/g) || []).forEach(t => terms.add(norm(t)));
      const list = [...terms].filter(t => t.length >= 2);
      if (list.length >= 2) GROUPS.push(list);
      const th = tr.closest('table').querySelector('thead th');
      if (!th || !/^이름/.test(th.textContent.trim())) return;
      NAMES.push(tr);
      let id = name.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'term';
      if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
      tr.id = 't-' + id;
    });
  }
  function expand(nq) {
    if (!nq) return [];
    const out = new Set();
    GROUPS.forEach(g => { if (g.some(t => t === nq || (nq.length >= 4 && t.includes(nq)))) g.forEach(t => out.add(t)); });
    out.delete(nq); return [...out];
  }
  function suggest(nq) {
    if (nq.length < 2) return [];
    const bi = []; for (let i = 0; i < nq.length - 1; i++) bi.push(nq.slice(i, i + 2));
    return NAMES.map(tr => { const n = norm(tr.dataset.name); return [tr.dataset.name, bi.filter(b => n.includes(b)).length]; })
      .filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0].replace(/\s*\(.*$/, ''))
      .filter((n, i, arr) => arr.indexOf(n) === i).slice(0, 4);
  }
  function unmark(el) { $$('mark', el).forEach(m => m.replaceWith(m.textContent)); el.normalize(); }
  function markText(el, q) {
    if (!q) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.ex-row, .sec-nav, .dict-empty') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const hits = [];
    while (walker.nextNode()) { const n = walker.currentNode; const i = n.data.toLowerCase().indexOf(q); if (i >= 0) hits.push([n, i]); }
    hits.forEach(([n, i]) => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + q.length); const m = document.createElement('mark'); r.surroundContents(m); });
  }
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function syncUrl() {
    if ($('#tab-dictionary').hidden || !curSec) return;
    const raw = $('#q').value.trim(), all = scopeAll(), p = new URLSearchParams();
    if (raw) p.set('q', raw); if (pf) p.set('pf', pf);
    if (searching() && userScope !== null) p.set('scope', all ? 'all' : 'sec');
    const qs = p.toString();
    const path = searching() && all ? 'dictionary' : 'dictionary/' + curSec.dataset.n;
    if (!qs && new RegExp('^#dictionary/' + curSec.dataset.n + '(/|$)').test(location.hash)) return; // 용어 링크(/이름)는 그대로
    const h = '#' + path + (qs ? '?' + qs : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function filter() {
    const doc = $('#doc-dictionary'); if (!loaded.dictionary) return;
    const raw = $('#q').value.trim(); const q = raw.toLowerCase(); const nq = norm(raw);
    const active = !!(nq || pf); const all = scopeAll();
    const alt = expand(nq);
    doc.classList.toggle('searching', active);
    unmark(doc);
    $$('.intro', doc).forEach(n => n.classList.toggle('hide', active));
    let total = 0;
    secs.forEach(sec => {
      const inScope = !active || all || sec === curSec;
      let vis = 0;
      $$(':scope > *', sec).forEach(node => {
        if (node.tagName === 'H2' || node.classList.contains('sec-nav')) return;
        if (node.classList.contains('table-wrap')) {
          const t = $('table', node); const pIdx = t.dataset.pf;
          let rows = 0;
          rowsOf(t).forEach(tr => {
            const text = norm([...tr.children].map(td => td.textContent).join(' ').replace(/(예시|배리에이션)$/, ''));
            const okQ = !nq || text.includes(nq) || alt.some(a => text.includes(a));
            const okP = !pf || (pIdx !== undefined && tr.children[pIdx].textContent.includes(pf));
            const ok = okQ && okP; tr.classList.toggle('hide', !ok); if (ok) rows++;
            const ex = tr.nextElementSibling; if (ex && ex.classList.contains('ex-row')) ex.classList.toggle('hide', !ok);
          });
          node.classList.toggle('hide', active && !rows); vis += rows; if (inScope) total += rows;
        } else {
          const ok = !active || (!pf && nq && (norm(node.textContent).includes(nq) || alt.some(a => norm(node.textContent).includes(a))));
          node.classList.toggle('hide', !ok); if (active && ok) vis++;
        }
      });
      sec.classList.toggle('hide', active && !vis);
      if (active) sec.classList.toggle('off', !inScope);
    });
    if (!active) showSec(curSec ? curSec.dataset.n : secs[0].dataset.n);
    else $$('.intro', doc).forEach(n => n.classList.add('hide'));
    if (q) markText(doc, q);
    if (active && (autoOpen ? total <= 40 : total <= 3)) openAll(doc); // 찾은 것이 적을 때만 펼침
    const where = all ? '모든 분류에서' : `「${curSec.dataset.n}. ${curSec.dataset.title}」 안에서`;
    $('#count').textContent = active ? (total ? `${total}개 찾음 · ${where}` : `찾는 이름이 없어요 · ${where}`) : `${rowsOf(doc).length}개 항목`;
    // 범위 바꾸기 · 필터 지우기
    const sb = $('#scope-btn'), fc = $('#f-clear');
    sb.hidden = !active; fc.hidden = !active;
    sb.textContent = all ? `「${curSec.dataset.n}. ${curSec.dataset.title}」에서만` : '모든 분류에서 찾기';
    sb.setAttribute('aria-pressed', String(all));
    // 결과 없음 화면
    const em = $('.dict-empty', doc); const none = active && !total;
    em.classList.toggle('hide', !none);
    if (none) {
      const sug = suggest(nq);
      em.innerHTML = `<p class="de-t">${raw ? `「${esc(raw)}」` : ''}${raw && pf ? ' · ' : ''}${pf ? `${esc(pf)} 플랫폼` : ''}에 맞는 이름이 없어요</p>
        <p class="de-d">${all ? '모든 분류에서 찾았습니다. 영어 이름(예: toast, bottom sheet)이나 비슷한 말로 다시 찾아보세요.' : '지금 분류 안에서만 찾았습니다. 범위를 넓혀 보세요.'}</p>
        ${sug.length ? `<p class="de-s"><span>비슷한 이름</span>${sug.map(n => `<button type="button" class="chip" data-sug="${esc(n)}">${esc(n)}</button>`).join('')}</p>` : ''}
        <p class="de-a">${all ? '' : '<button type="button" class="btn" data-de="all">모든 분류에서 찾기</button>'}<button type="button" class="btn" data-de="clear">필터 지우기</button><a class="btn" href="#prompting">지시문 작성법 보기</a></p>`;
    }
    syncUrl();
    buildToc('dictionary');
  }
  function setPf(v) { pf = v; $$('#tab-dictionary .chips .chip').forEach(x => { const on = x.dataset.pf === v; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }); }
  function clearFilters() { $('#q').value = ''; setPf(''); userScope = null; filter(); $('#q').focus(); }
  let ft; $('#q').addEventListener('input', () => { userScope = null; clearTimeout(ft); ft = setTimeout(filter, 120); });
  $$('#tab-dictionary .chips .chip').forEach(c => c.addEventListener('click', () => { setPf(c.dataset.pf); filter(); }));
  setPf('');
  $('#scope-btn').addEventListener('click', () => { userScope = !scopeAll(); filter(); });
  $('#f-clear').addEventListener('click', clearFilters);
  $('#doc-dictionary').addEventListener('click', ev => {
    const s = ev.target.closest('[data-sug]'); if (s) { $('#q').value = s.dataset.sug; userScope = null; filter(); return; }
    const d = ev.target.closest('[data-de]'); if (!d) return;
    if (d.dataset.de === 'clear') clearFilters();
    if (d.dataset.de === 'all') { userScope = true; filter(); }
  });

  /* ---------- 목차 ---------- */
  function buildToc(name) {
    const toc = $('#toc'); toc.innerHTML = ''; tocItems = []; spyOn = null;
    const pane = $('#tab-' + name);
    if (name === 'dictionary' && secs.length && !searching()) {
      // 사전: 모든 큰 분류 + 지금 분류의 하위 절
      secs.forEach(sec => {
        const a = document.createElement('a'); a.href = '#dictionary/' + sec.dataset.n; a.textContent = sec.dataset.title;
        if (sec === curSec) a.classList.add('cur');
        toc.append(a);
        if (sec === curSec) {
          const h2 = $('h2', sec); tocItems.push({ h: h2, a });
          $$('h3', sec).forEach(h => {
            const s = document.createElement('a'); s.href = '#'; s.className = 'lv3'; s.textContent = h.textContent.replace(/^\d+(-\d+)?\.\s*/, '');
            s.addEventListener('click', ev => { ev.preventDefault(); scrollToHead(h); });
            toc.append(s); tocItems.push({ h, a: s });
          });
        }
      });
      spy(); return;
    }
    $$('h2, h3', pane).filter(h => !h.closest('.hide, .off, .ex-row')).forEach(h => {
      const label = (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild.data : h.textContent);
      const a = document.createElement('a'); a.href = '#'; a.textContent = label.replace(/^\d+(-\d+)?\.\s*/, '');
      if (h.tagName === 'H3') a.className = 'lv3';
      a.addEventListener('click', ev => { ev.preventDefault(); scrollToHead(h); });
      toc.append(a); tocItems.push({ h, a });
    });
    spy();
  }

  /* ---------- 모바일 목차 (900px 이하: 버튼 → 아래에서 올라오는 목록) ---------- */
  const tocBox = $('#toc-box'), tocFab = $('.toc-fab'), tocDim = $('.toc-dim');
  function mtoc(open, focusBack) {
    tocBox.classList.toggle('open', open); tocDim.hidden = !open; document.body.classList.toggle('toc-lock', open);
    tocFab.setAttribute('aria-expanded', String(open));
    if (open) { tocBox.setAttribute('role', 'dialog'); tocBox.setAttribute('aria-modal', 'true');
      const cur = $('#toc a.on') || $('#toc a.cur') || $('#toc a');
      const q = $('.toc-q'), many = $$('#toc a').length >= 12; /* WSDS 목차: 항목 12개 이상이면 검색 */
      if (q) q.hidden = !many;
      if (cur) cur.scrollIntoView({ block: 'center' });
      if (many && q) q.querySelector('input').focus(); else if (cur) cur.focus(); }
    else { tocBox.removeAttribute('role'); tocBox.removeAttribute('aria-modal'); const qi = $('.toc-q input'); if (qi && qi.value) { qi.value = ''; $$('#toc a').forEach(x => { x.hidden = false; }); } if (focusBack) tocFab.focus(); }
  }
  tocFab.addEventListener('click', () => mtoc(!tocBox.classList.contains('open')));
  const tocQ = $('.toc-q input');
  if (tocQ) tocQ.addEventListener('input', () => { const q = tocQ.value.trim().toLowerCase(); $$('#toc a').forEach(x => { x.hidden = !!q && !x.textContent.toLowerCase().includes(q); }); });
  $('.toc-x').addEventListener('click', () => mtoc(false, true));
  tocDim.addEventListener('click', () => mtoc(false, true));
  // 항목을 누르면 먼저 닫고(스크롤 잠금 해제) 각 링크의 이동을 실행한다
  $('#toc').addEventListener('click', e => { if (e.target.closest('a') && tocBox.classList.contains('open')) mtoc(false); }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tocBox.classList.contains('open')) mtoc(false, true); });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) mtoc(false); });

  /* ---------- 스크롤 위치에 맞춰 목차 강조 ---------- */
  let tocItems = [], spyTick = false, spyOn = null;
  function spy() {
    spyTick = false;
    const line = stickyBottom() + GAP + 8; // 제목 이동 위치와 같은 기준선
    let cur = spyHold ? tocItems.find(it => it.h === spyHold) || null : null;
    if (!cur) for (const it of tocItems) {
      if (!it.h.offsetParent) continue; // 검색·필터로 숨은 제목
      if (it.h.getBoundingClientRect().top <= line) cur = it; else break;
    }
    if (!cur) cur = tocItems.find(it => it.h.offsetParent) || null;
    if (cur === spyOn) return;
    spyOn = cur;
    let parent = null;
    if (cur && cur.a.classList.contains('lv3')) {
      for (const it of tocItems) { if (it === cur) break; if (!it.a.classList.contains('lv3')) parent = it; }
    }
    tocItems.forEach(it => {
      it.a.classList.toggle('on', it === cur); it.a.classList.toggle('in', it === parent);
      if (it === cur) it.a.setAttribute('aria-current', 'location'); else it.a.removeAttribute('aria-current');
    });
    if (cur) { // 목차 상자 안에서만 따라 스크롤
      const box = $('.toc-in'), a = cur.a;
      const top = a.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop, bottom = top + a.offsetHeight;
      if (top < box.scrollTop + 24) box.scrollTop = top - 24;
      else if (bottom > box.scrollTop + box.clientHeight - 24) box.scrollTop = bottom - box.clientHeight + 24;
    }
  }
  window.addEventListener('scroll', () => { if (!spyTick) { spyTick = true; setTimeout(spy, 50); } }, { passive: true });
  window.addEventListener('resize', () => { spyOn = null; spy(); });

  /* ---------- 탭 ---------- */
  let lastSec = null;
  async function show() {
    const [hp, qs] = location.hash.slice(1).split('?');
    let [h0, sub, term] = hp.split('/');
    if (h0 === 'kit' || h0 === 'mobile-kit' || /^kit-/.test(h0)) { h0 = 'dictionary'; sub = undefined; history.replaceState(null, '', '#dictionary'); }
    const name = TABS.includes(h0) ? h0 : 'dictionary';
    $$('.pane').forEach(p => { p.hidden = p.dataset.pane !== name; });
    $$('.tabs a').forEach(a => { if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!loaded[name]) {
      if (name === 'dictionary') await loadDoc('dictionary', 'dictionary.md');
      if (name === 'prompting') await loadDoc('prompting', 'prompting.md');
      if (name === 'platforms') await loadDoc('platforms', 'platforms.md');
      if (name === 'heuristics') await loadDoc('heuristics', 'heuristics.md');
      if (name === 'sources') await loadDoc('sources', 'sources.md');
      if (name === 'icons') {
        window.buildIcons($('#icons'), copy); loaded.icons = true;
        await loadDoc('icons', 'icons.md');
        $$('#tab-icons .kit-intro a[href^="#ic-"]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); scrollToHead(document.getElementById(a.getAttribute('href').slice(1))); }));
      }
      if (name === 'tokens') {
        window.buildTokens($('#tokens'), copy); loaded.tokens = true;
        await loadDoc('naming', 'naming.md');
        $$('#tab-tokens .kit-intro a[href^="#tk-"]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); scrollToHead(document.getElementById(a.getAttribute('href').slice(1))); }));
      }
    }
    if (name === 'dictionary' && secs.length) {
      const n = sub || (curSec ? curSec.dataset.n : secs[0].dataset.n);
      if (term) { if (searching()) { $('#q').value = ''; setPf(''); userScope = null; showSec(n); filter(); } else showSec(n); } // 용어 링크는 필터 없이 연다
      else if (qs !== undefined) { // 주소에 찾기 상태가 있으면 그대로 되살린다(공유 링크)
        const st = new URLSearchParams(qs); $('#q').value = st.get('q') || ''; setPf(st.get('pf') || '');
        userScope = st.get('scope') === 'all' ? true : st.get('scope') === 'sec' ? false : null;
        showSec(n); filter();
      } else if (sub && searching()) { $('#q').value = ''; userScope = null; showSec(n); filter(); } // 분류를 옮기면 검색어만 지우고 칩은 유지
      else showSec(n);
      const changed = lastSec !== curSec; lastSec = curSec;
      buildToc(name);
      const tr = term && document.getElementById('t-' + decodeURIComponent(term));
      if (tr) { tr.classList.add('flash'); setTimeout(() => tr.classList.remove('flash'), 2000); window.scrollTo(0, 0); setTimeout(() => scrollToHead(tr), 50); return; }
      if (changed || !sub) window.scrollTo(0, 0);
      return;
    }
    buildToc(name);
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', show);
  show();
})();
