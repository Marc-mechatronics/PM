/* NileFresh · presentation controller */
(function () {
  const BRAND = '#2CBFB7';                // Nile Teal: same value as --brand in style.css
  const COLORS = Array(12).fill(BRAND);    // one brand colour for every presenter
  const S = window.SLIDES, T = window.TEAM, C = window.COURSE, SEC = window.SECTIONS;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  let cur = -1;

  $('courseLine').textContent = `NileFresh · ${C.team}`;
  $('uniName').textContent = C.university; $('uniSub').textContent = `${C.subject} · ${C.doctor}`;
  const LOGO = window.UNI_LOGO || '';
  if (LOGO) $('uniLogoSlot').innerHTML = `<img class="uni-logo" alt="${C.university}" src="${LOGO}">`;
  /* still mode (#N,still): no animations, used to export the PDF / video frames */
  const STILL = /still/.test(location.href);
  if (STILL) document.body.classList.add('still');
  if (/nogl/.test(location.href)) Object.assign(window.SCENE, { init() {}, goTo() {}, setLabels() {}, setViewOffset() {}, setQuality() {} });

  /* progress bar */
  const prog = $('progress');
  const segs = T.map((m, i) => {
    const d = document.createElement('div'); d.className = 'seg'; d.style.setProperty('--c', COLORS[i]);
    d.innerHTML = `<div class="bar"><i></i></div><div class="nm"><b>${i + 1}<em class="nmn"> · ${m.name}</em></b><span>${SEC[i]}</span></div>`;
    d.onclick = () => go(S.findIndex((s) => s.p === i));
    prog.appendChild(d); return d;
  });

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const codeOf = (m) => (m.code ? `Code ${esc(m.code)}` : '');

  function heroHTML(s) {
    if (s.closing) {
      return `<div class="h-in">${LOGO ? `<img class="h-logo" alt="" src="${LOGO}">` : ''}<div class="uni">${C.university} · ${C.subject}</div>
        <h1>Thank you</h1><h2>Questions?</h2>
        <div class="tgrid">${T.map((m, i) => `<div style="--c:${COLORS[i]}"><em>${i + 1} · ${SEC[i]}</em><b>${esc(m.name)}</b><small>${codeOf(m) || '&nbsp;'}</small></div>`).join('')}</div>
        <div class="meta">${C.team} · supervised by <b>${C.doctor}</b></div></div>`;
    }
    return `<div class="h-in">${LOGO ? `<img class="h-logo" alt="" src="${LOGO}">` : ''}<div class="uni">${C.university} · ${C.subject} · ${C.doctor}</div>
      <h1>NileFresh</h1><h2>Automated Food &amp; Beverage Manufacturing Plant</h2>
      <div class="scope"><b>Project Scope</b> · ${C.team}</div>
      <div class="meta">UHT milk &amp; fruit juice in Tetra Pak cartons · 10th of Ramadan City, Egypt</div>
      <div class="team">${T.map((m, i) => `<span><i style="color:${COLORS[i]}">${i + 1}</i>${esc(m.name)}${m.code ? `<small>${esc(m.code)}</small>` : ''}</span>`).join('')}</div>
      <div class="hint">Press → to begin</div></div>`;
  }

  function countUp(el) {
    const target = parseFloat(el.dataset.count); const dec = (el.textContent.split('.')[1] || '').length;
    const t0 = performance.now(), D = 1400;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* Grow the text until it fills the panel, then back off until nothing overflows. */
  function fitPanel() {
    const wrap = $('zw'), body = $('pBody'), panel = $('panel');
    if (!wrap) return;
    const apply = (k) => { wrap.style.setProperty('--k', k); panel.style.setProperty('--tz', Math.min(1.3, Math.max(.7, k))); };
    const over = () => {
      const br = body.getBoundingClientRect();
      if (wrap.offsetHeight > body.clientHeight + 1) return true;
      for (const el of wrap.querySelectorAll('table, .tasks, .relay, .proc, .permits, .laws, .areas, .charter, .startend, .calc, .clock, .chain')) { if (el.getBoundingClientRect().right > br.right + 1) return true; }
      for (const el of wrap.querySelectorAll('.needs > div, .facts > div, .goals > div, .dist > div, .charter > div, .stake > div, .util > div, .zones > div, .permits > div, .relay > div')) { if (el.scrollWidth > el.clientWidth + 1) return true; }
      return false;
    };
    // measure with the FINAL numbers, not the half-counted ones
    const counters = [...wrap.querySelectorAll('[data-final]')], shown = counters.map((el) => el.textContent);
    counters.forEach((el) => { el.textContent = el.dataset.final; });
    let k = 1.7; apply(k);
    while (over() && k > 0.4) { k = Math.round((k - 0.04) * 100) / 100; apply(k); }
    counters.forEach((el, i) => { el.textContent = shown[i]; });
    panel.dataset.k = k;
  }

  function updateOffset() {
    const s = S[cur], panel = $('panel');
    if (s.hero || document.body.classList.contains('ui-hidden')) { SCENE.setViewOffset(0); return; }
    const rect = panel.getBoundingClientRect();
    SCENE.setViewOffset(Math.max(0, rect.right) / 2);
  }

  function go(i, instant) {
    i = Math.max(0, Math.min(S.length - 1, i));
    if (i === cur) return;
    const prev = cur >= 0 ? S[cur] : null;
    cur = i; const s = S[i];
    const ac = BRAND;
    root.style.setProperty('--ac', ac); root.style.setProperty('--ac2', ac + '2e');
    $('counter').textContent = `${i + 1} / ${S.length}`;
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { /* not allowed inside an embedded iframe (e.g. Streamlit): fine */ }

    const hero = $('hero'), panel = $('panel');
    if (s.hero) {
      hero.innerHTML = heroHTML(s); hero.classList.add('on'); hero.classList.toggle('closing', !!s.closing);
      panel.classList.add('hidden');
    } else {
      hero.classList.remove('on');
      panel.classList.remove('hidden');
      panel.classList.toggle('wide', !!s.wide);
      const m = T[s.p];
      $('pNum').textContent = s.p + 1; $('pName').textContent = m.name; $('pCode').textContent = codeOf(m);
      $('pKicker').textContent = s.kicker || '';
      $('pTitle').innerHTML = s.title;
      $('pBody').innerHTML = '<div id="zw">' + s.body + '</div>';
      // restart animations
      [$('pTitle'), panel.querySelector('.p-head')].forEach((el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
      $('pBody').querySelectorAll('.chain span').forEach((el, k) => el.style.setProperty('--i', k));
      requestAnimationFrame(() => { fitPanel(); setTimeout(fitPanel, 750); });
      $('pBody').querySelectorAll('[data-count]').forEach((el) => { el.dataset.final = el.textContent; });
      if (!STILL) $('pBody').querySelectorAll('[data-count]').forEach(countUp);
      const hrs = $('hrs'); if (hrs && !STILL) { const t0 = performance.now(); const tick = (now) => { const k = Math.min(1, (now - t0 - 400) / 3000); hrs.textContent = Math.max(0, Math.round(72 * Math.max(0, k))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
      // handoff card when a new presenter starts (going forward)
      if (!instant && prev && prev.p !== s.p && S.indexOf(prev) < i) handoff(s.p);
    }
    $('notesText').textContent = s.notes || '';

    // progress
    segs.forEach((d, k) => {
      const idx = S.map((x, j) => [x, j]).filter(([x]) => x.p === k).map(([, j]) => j);
      const done = idx.filter((j) => j <= i).length;
      d.querySelector('i').style.width = (idx.length ? (done / idx.length) * 100 : 0) + '%';
      d.classList.toggle('cur', k === s.p);
    });

    SCENE.goTo(s, instant);
    SCENE.setLabels(s.labels);
    setTimeout(updateOffset, 30); setTimeout(updateOffset, 760);
  }

  function handoff(p) {
    const m = T[p], h = $('handoff');
    $('hoNum').textContent = String(p + 1).padStart(2, '0');
    $('hoSec').textContent = SEC[p]; $('hoName').textContent = m.name; $('hoCode').textContent = codeOf(m);
    h.classList.remove('on'); void h.offsetWidth; h.classList.add('on');
  }

  const next = () => go(cur + 1), prev = () => go(cur - 1);
  $('next').onclick = next; $('prev').onclick = prev;
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(S.length - 1);
    else if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); }
    else if (k === 'h' || k === 'H') { document.body.classList.toggle('ui-hidden'); updateOffset(); }
    else if (k === 'p' || k === 'P') SCENE.setQuality && SCENE.setQuality('cycle');
    else if (k === 'l' || k === 'L') document.body.classList.toggle('nolabels');
    else if (k === 'n' || k === 'N') document.body.classList.toggle('shownotes');
    else if (k === '?' || k === '/') document.body.classList.toggle('showhelp');
    else if (/^[1-7]$/.test(k)) go(S.findIndex((s) => s.p === +k - 1));
    else if (k === '0') go(0);
  });
  window.addEventListener('resize', () => { if (cur >= 0 && !S[cur].hero) fitPanel(); updateOffset(); });

  /* boot */
  // Never leave the loading screen stuck: if the 3D cannot start (no WebGL, blocked iframe...), the slides still work.
  try { SCENE.init($('stage'), $('labels')); }
  catch (e) {
    console.error('3D scene failed to start:', e);
    Object.assign(window.SCENE, { goTo() {}, setLabels() {}, setViewOffset() {}, setQuality() {} });
  }
  const start = Math.max(0, Math.min(S.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  try { go(start, true); } catch (e) { console.error(e); }
  if (/nogl|still/.test(location.href)) $('loading').style.display = 'none';
  setTimeout(() => $('loading').classList.add('done'), 600);
})();
