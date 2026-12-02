(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TABS = ['dictionary', 'prompting', 'kit', 'tokens', 'sources'];
  const loaded = {};

  /* ---------- 밝기 ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem('db-theme'); if (t) root.dataset.theme = t; } catch (e) {}
  $('.theme').addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('db-theme', root.dataset.theme); } catch (e) {}
  });

  /* ---------- 복사 ---------- */
  const note = $('#copied');
  let noteTimer;
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    note.textContent = text.length <= 40 ? `복사했어요 · ${text}` : '복사했어요'; note.classList.add('show');
    clearTimeout(noteTimer); noteTimer = setTimeout(() => note.classList.remove('show'), 1800);
  }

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
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn copy-pre'; b.textContent = '복사';
      b.addEventListener('click', () => copy(pre.innerText.replace(/\n?복사$/, '')));
      pre.append(b);
    });
    $$('a[href^="#"]', el).forEach(a => {
      const t = a.getAttribute('href').slice(1);
      if (!TABS.includes(t)) a.addEventListener('click', ev => { ev.preventDefault(); const h = document.getElementById(slug(t, name)); h && h.scrollIntoView(); });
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
    if (name === 'dictionary') sectionize(el);
    loaded[name] = true;
  }

  /* ---------- 사전: 구역 나누기·찾기 ---------- */
  let secs = [];
  function sectionize(el) {
    const kids = [...el.children]; let cur = null; const intro = [];
    kids.forEach(k => {
      if (k.tagName === 'H2') { cur = document.createElement('section'); cur.className = 'sec'; k.before(cur); }
      if (cur) cur.append(k); else intro.push(k);
    });
    secs = $$('.sec', el);
    $('#count').textContent = `${$$('tbody tr', el).length}개 항목`;
  }
  let pf = '';
  const norm = s => s.toLowerCase().replace(/\s+/g, '');
  function unmark(el) { $$('mark', el).forEach(m => m.replaceWith(m.textContent)); el.normalize(); }
  function markText(el, q) {
    if (!q) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walker.nextNode()) { const n = walker.currentNode; const i = n.data.toLowerCase().indexOf(q); if (i >= 0) hits.push([n, i]); }
    hits.forEach(([n, i]) => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + q.length); const m = document.createElement('mark'); r.surroundContents(m); });
  }
  function filter() {
    const doc = $('#doc-dictionary'); if (!loaded.dictionary) return;
    const raw = $('#q').value.trim(); const q = raw.toLowerCase(); const nq = norm(raw);
    const active = !!(nq || pf);
    unmark(doc);
    $$(':scope > :not(.sec):not(h1)', doc).forEach(n => n.classList.toggle('hide', active));
    let total = 0;
    secs.forEach(sec => {
      let vis = 0;
      $$(':scope > *', sec).forEach(node => {
        if (node.tagName === 'H2') return;
        if (node.classList.contains('table-wrap')) {
          const t = $('table', node); const pIdx = t.dataset.pf;
          let rows = 0;
          $$('tbody tr', t).forEach(tr => {
            const okQ = !nq || norm(tr.textContent).includes(nq);
            const okP = !pf || (pIdx !== undefined && tr.children[pIdx].textContent.includes(pf));
            const ok = okQ && okP; tr.classList.toggle('hide', !ok); if (ok) rows++;
          });
          node.classList.toggle('hide', active && !rows); vis += rows; total += rows;
        } else {
          const ok = !active || (!pf && nq && norm(node.textContent).includes(nq));
          node.classList.toggle('hide', !ok); if (active && ok) vis++;
        }
      });
      sec.classList.toggle('hide', active && !vis);
    });
    if (q) markText(doc, q);
    $('#count').textContent = active ? (total ? `${total}개 찾음` : '찾는 이름이 없어요. 영어 이름이나 비슷한 말로 찾아보세요.') : `${$$('tbody tr', doc).length}개 항목`;
    buildToc('dictionary');
  }
  let ft; $('#q').addEventListener('input', () => { clearTimeout(ft); ft = setTimeout(filter, 120); });
  $$('.chips .chip').forEach(c => c.addEventListener('click', () => {
    $$('.chips .chip').forEach(x => x.classList.toggle('on', x === c)); pf = c.dataset.pf; filter();
  }));

  /* ---------- 목차 ---------- */
  function buildToc(name) {
    const toc = $('#toc'); toc.innerHTML = ''; tocItems = []; spyOn = null;
    const pane = $('#tab-' + name);
    $$('h2, h3', pane).filter(h => !h.closest('.hide')).forEach(h => {
      const label = (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild.data : h.textContent);
      const a = document.createElement('a'); a.href = '#'; a.textContent = label.replace(/^\d+(-\d+)?\.\s*/, '');
      if (h.tagName === 'H3') a.className = 'lv3';
      a.addEventListener('click', ev => { ev.preventDefault(); h.scrollIntoView(); });
      toc.append(a); tocItems.push({ h, a });
    });
    spy();
  }

  /* ---------- 스크롤 위치에 맞춰 목차 강조 ---------- */
  let tocItems = [], spyTick = false, spyOn = null;
  function spy() {
    spyTick = false;
    const line = 120; // 고정 헤더 아래 기준선
    let cur = null;
    for (const it of tocItems) {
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

  /* ---------- 모바일 킷 ---------- */
  function buildKit() {
    const box = $('#kit');
    const sets = [['kit-mobile', '모바일 킷', window.KIT, 'ph'], ['kit-web', '웹 킷 (KRDS 기준)', window.KIT_WEB, 'br'], ['kit-dads', '웹 킷 — DADS에서 더한 것', window.KIT_DADS || [], 'br'], ['kit-more', '웹 킷 — 여러 디자인 시스템에서 더한 것', window.KIT_MORE || [], 'br']];
    sets.forEach(([id, title, data, frame]) => {
    const top = document.createElement('h2'); top.className = 'kg kset'; top.id = id; top.textContent = title; box.append(top);
    data.forEach(g => {
      const h = document.createElement('h3'); h.className = 'kg'; h.textContent = g.group; box.append(h);
      const grid = document.createElement('div'); grid.className = 'kit-grid'; box.append(grid);
      g.items.forEach(it => {
        const c = document.createElement('article'); c.className = 'kcard' + (frame === 'br' ? ' web' : '');
        c.innerHTML = `<h4>${it.name}${it.src ? `<span class="src">${it.src}</span>` : ''}<small>${it.en}</small></h4>
          <div class="${frame}" aria-label="${it.name} 예시"><div class="scr">${it.html}</div></div>
          <p class="d">${it.desc}</p>${(() => { const v = (window.KIT_VARS || {})[it.name]; return v && v.length ? `<p class="vars"><b>배리에이션</b>${v.map(x => `<span>${x}</span>`).join('')}</p>` : ''; })()}
          <div class="pr"><b>지시 예</b><span>${it.prompt}</span><button type="button" class="btn">복사</button></div>`;
        $('.pr .btn', c).addEventListener('click', () => copy(it.prompt));
        grid.append(c);
      });
    });
    });
    $$('.kit-intro a[href^="#kit-"]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView(); }));
    box.addEventListener('click', ev => {
      const t = ev.target.closest('[data-act]'); if (!t) return;
      const ph = t.closest('.ph'); const act = t.dataset.act;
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
    $$('[data-act="dec"]', box).forEach(b => { b.disabled = true; });
    loaded.kit = true;
  }

  /* ---------- 탭 ---------- */
  async function show() {
    const h0 = location.hash.slice(1) === 'mobile-kit' ? 'kit' : location.hash.slice(1);
    const name = TABS.includes(h0) ? h0 : 'dictionary';
    $$('.pane').forEach(p => { p.hidden = p.dataset.pane !== name; });
    $$('.tabs a').forEach(a => { if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!loaded[name]) {
      if (name === 'dictionary') await loadDoc('dictionary', 'dictionary.md');
      if (name === 'prompting') await loadDoc('prompting', 'prompting.md');
      if (name === 'sources') await loadDoc('sources', 'sources.md');
      if (name === 'kit') buildKit();
      if (name === 'tokens') {
        window.buildTokens($('#tokens'), copy); loaded.tokens = true;
        $$('#tab-tokens .kit-intro a[href^="#tk-"]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView(); }));
      }
    }
    buildToc(name);
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', show);
  show();
})();
