/* الشيتات المشتركة — ملف واحد مستقل */

(function(){
  if (document.getElementById('sh-style')) return;
  var st = document.createElement('style');
  st.id = 'sh-style';
  st.textContent = `/* الشيتات المشتركة — جدول زي الإكسل */
.sh-root { position: fixed; inset: 0; z-index: 9200; display: none; overflow-y: auto; -webkit-overflow-scrolling: touch;
  background: var(--ds-page, #f6f4f1); color: var(--ds-ink, #1f252d); font-family: inherit; }
.sh-root.sh-on { display: block; }
.sh-inner { max-width: 100%; margin: 0 auto; padding: 14px 10px 40px; padding-top: max(14px, env(safe-area-inset-top)); box-sizing: border-box; }
.sh-head { position: relative; background: #022133; color: #fff; border-radius: 16px; padding: 12px 14px 20px; overflow: hidden; }
.sh-headrow { display: flex; align-items: center; gap: 10px; }
.sh-back { width: 38px; height: 38px; border-radius: 10px; border: 1px solid #ffffff33; background: #ffffff14; color: #fff; font: inherit; font-size: 17px; line-height: 1; }
.sh-title { font-size: 18px; font-weight: 700; }
.sh-sub { margin-top: 6px; color: #8fe9ff; font-size: 13px; }
.sh-beam { position: absolute; inset-inline: 0; bottom: 0; height: 3px; background: linear-gradient(90deg,#0000,#00e5ff,#3dffa8,#0000); box-shadow: 0 0 12px #00e5ff; }
.sh-err { margin: 10px 0 0; padding: 8px 10px; border-radius: 10px; background: #fdecea; color: #c0392b; font-size: 14px; }
.sh-empty { color: var(--ds-ink-2, #5d6672); font-size: 14px; text-align: center; padding: 14px 6px; margin: 0; }
.sh-hint { color: var(--ds-ink-2, #5d6672); font-size: 12px; text-align: center; margin: 8px 0 0; }
.sh-actions { margin: 12px 0 10px; }
.sh-btn { min-height: 46px; font: inherit; font-size: 16px; background: #0a2a43; color: #fff; border: 0; border-radius: 10px; padding: 0 16px; }
.sh-btn.sm { min-height: 42px; font-size: 14px; padding: 0 12px; }
.sh-btn.ghost { background: #fff; color: var(--ds-ink, #1f252d); border: 1px solid var(--ds-hairline, #dcd8d2); }
.sh-list { display: grid; gap: 8px; }
.sh-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 56px; font: inherit; font-size: 16px; text-align: right; background: #fff; color: var(--ds-ink, #1f252d); border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 14px; padding: 10px 14px; }
.sh-itemname { font-weight: 700; }
.sh-chev { color: var(--ds-ink-2, #5d6672); font-size: 20px; }
.sh-tools { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 8px; }
.sh-wrap { background: #fff; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 12px; overflow: auto; max-height: 68vh; -webkit-overflow-scrolling: touch; }
.sh-tbl { border-collapse: separate; border-spacing: 0; width: max-content; min-width: 100%; font-size: 14px; }
.sh-tbl th, .sh-tbl td { padding: 0; border-bottom: 1px solid #b3aa9d; border-left: 1px solid #b3aa9d; background: #fff; text-align: center; vertical-align: middle; }
.sh-tbl thead th { position: sticky; top: 0; z-index: 3; background: #ddd6cb; font-size: 12px; color: #2b333d; height: 28px; text-align: center; font-weight: 700; }
.sh-rn { position: sticky; right: 0; z-index: 2; background: #e9e3da; color: #2b333d; font-size: 12px; min-width: 36px; width: 36px; text-align: center; font-weight: 700; border-left: 2px solid #cfc8be !important; }
.sh-tbl thead .sh-rn { z-index: 4; }
.sh-cv { display: inline-block; min-width: 46px; min-height: 22px; line-height: 24px; padding: 8px 6px; white-space: nowrap; cursor: text; box-sizing: border-box; }
.sh-hrow td { background: #f6f1e9; border-bottom: 2px solid #b9b1a5; }
.sh-hrow .sh-cv { font-weight: 700; }
.sh-input { width: 100%; min-width: 64px; border: 2px solid #00c2d9; border-radius: 4px; padding: 4px 6px; font: inherit; font-size: 14px; box-sizing: border-box; background: #fff; color: var(--ds-ink, #1f252d); outline: none; }
.sh-sel { background: #00c2d9 !important; color: #fff; border-radius: 4px; }
.sh-tools2 { display: flex; gap: 6px; flex-wrap: wrap; margin: 0 0 8px; }
.sh-tools2 .sh-btn { min-height: 36px; font-size: 13px; }

.sh-ver { font-size: 11px; font-weight: 400; opacity: .55; }

.sh-del { color: #c0392b !important; border-color: #e3b4ae !important; }
`;
  (document.head || document.documentElement).appendChild(st);
})();
/* الشيتات المشتركة — جدول زي الإكسل (نسخة 4: دمج خانات + استيراد + ألوان) */
(function () {
  'use strict';
  var SUPA = 'https://tzpoqqhvwqrbyhnyfvty.supabase.co';
  var KEY = 'sb_publishable_9r_LE-xxxaNSRzU-6jYkLg_PCNwvyFH';
  var TOK = 'sb.tok.v1';

  function tok() { try { return JSON.parse(localStorage.getItem(TOK) || 'null'); } catch (e) { return null; } }
  function setTok(t) { try { t ? localStorage.setItem(TOK, JSON.stringify(t)) : localStorage.removeItem(TOK); } catch (e) {} }
  async function refreshTok() {
    var t = tok(); if (!t || !t.refresh) throw new Error('لازم تسجل دخول من جديد');
    var r = await fetch(SUPA + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: t.refresh })
    });
    var j = await r.json().catch(function () { return null; });
    if (!r.ok || !j || !j.access_token) throw new Error('انتهت الجلسة، سجل خروج ودخول تاني');
    var n = { access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
    setTok(n); return n;
  }
  function errText(j) {
    if (!j) return 'حصل خطأ';
    return j.message || j.error_description || j.error || j.msg || j.hint || 'حصل خطأ';
  }
  async function api(path, opts, retried) {
    opts = opts || {};
    var t = tok();
    if (!t) throw new Error('لازم تسجل دخول');
    if (t.exp && t.exp - 90000 < Date.now()) { try { t = await refreshTok(); } catch (e) {} }
    var h = { apikey: KEY, Authorization: 'Bearer ' + (t.access || KEY) };
    var o = Object.assign({}, opts, { headers: Object.assign(h, opts.headers || {}) });
    var r = await fetch(SUPA + path, o);
    if (r.status === 401 && !retried) { try { await refreshTok(); } catch (e) {} return api(path, opts, true); }
    var txt = await r.text();
    var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = { message: txt }; }
    if (!r.ok) throw new Error(errText(j));
    return j;
  }
  function rpc(name, body) {
    return api('/rest/v1/rpc/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var S = { open: false, me: null, sheets: [], sheet: null, cells: {}, err: '', poll: null, sig: '',
            mergeMode: false, mStart: null, fileEl: null };
  var root = null, bodyEl = null;

  function meName() { return S.me ? (S.me.name || '') : ''; }
  function key(r, c) { return r + ':' + c; }
  function cellAt(r, c) { return S.cells[key(r, c)] || ''; }
  function mergesRaw() {
    var raw = (S.sheet && S.sheet.merges) || [];
    return Array.isArray(raw) ? raw : ((raw && raw.m) || []);
  }
  function merges() {
    var list = mergesRaw().filter(function (m) { return m && !m._colors && (m.r !== undefined || m.c !== undefined); });
    return list.map(function (m) {
      return {
        r: Number(m.r) || 0, c: Number(m.c) || 0,
        rs: Number(m.rs) || 1, cs: Number(m.cs) || Number(m.span) || 1
      };
    });
  }
  function colors() {
    var out = {};
    mergesRaw().forEach(function (m) { if (m && m._colors) out = m._colors; });
    return out || {};
  }
  var THEME = ['FFFFFF', '000000', 'E7E6E6', '44546A', '4472C4', 'ED7D31', 'A5A5A5', 'FFC000', '5B9BD5', '70AD47'];
  function normHex(v) {
    if (!v) return '';
    var s = String(v).replace('#', '').toUpperCase();
    if (s.length === 8) s = s.slice(2);
    if (s.length !== 6 || /[^0-9A-F]/.test(s)) return '';
    return '#' + s;
  }
  function blendHex(hex, tint) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (tint > 0) { r = r + (255 - r) * tint; g = g + (255 - g) * tint; b = b + (255 - b) * tint; }
    else if (tint < 0) { r = r * (1 + tint); g = g * (1 + tint); b = b * (1 + tint); }
    return '#' + [r, g, b].map(function (x) { return ('0' + Math.round(x).toString(16)).slice(-2); }).join('').toUpperCase();
  }
  function hexColor(fc) {
    if (!fc) return '';
    var h = normHex(fc.rgb);
    if (!h && typeof fc.theme === 'number') {
      h = normHex(THEME[fc.theme] || '');
      if (h && typeof fc.tint === 'number' && fc.tint) h = blendHex(h, fc.tint);
    }
    return h;
  }
  function colLetter(i) {
    var s = ''; i = i + 1;
    while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
    return s;
  }

  async function ensureMe() { if (!S.me) S.me = await rpc('whoami'); return S.me; }
  async function loadSheets() {
    S.sheets = (await api('/rest/v1/sh_sheets?select=id,name,ncols,nrows,merges,archived&archived=eq.false&order=created_at.asc')) || [];
  }
  async function loadCells(id) {
    var rows = (await api('/rest/v1/sh_cells?select=r,c,v&sheet_id=eq.' + id)) || [];
    var map = {}, sig = [];
    rows.forEach(function (x) { map[key(x.r, x.c)] = x.v; sig.push(x.r + ',' + x.c + '=' + x.v); });
    sig.sort();
    return { map: map, sig: sig.join('|') };
  }

  function ensureRoot() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'sh-root';
    root.setAttribute('dir', 'rtl');
    bodyEl = document.createElement('div');
    bodyEl.className = 'sh-inner';
    root.appendChild(bodyEl);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    S.fileEl = document.createElement('input');
    S.fileEl.type = 'file';
    S.fileEl.accept = '.csv,.xlsx,.xls,text/csv';
    S.fileEl.style.display = 'none';
    S.fileEl.addEventListener('change', onFile);
    root.appendChild(S.fileEl);
    document.body.appendChild(root);
  }

  function open() {
    ensureRoot();
    S.open = true; root.classList.add('sh-on');
    S.sheet = null; S.mergeMode = false; S.mStart = null;
    render();
    guard(async function () { await ensureMe(); await loadSheets(); });
  }
  function close() { S.open = false; if (root) root.classList.remove('sh-on'); stopPoll(); }
  function stopPoll() { if (S.poll) { clearInterval(S.poll); S.poll = null; } }
  function guard(fn) {
    S.err = '';
    return fn().catch(function (e) { S.err = (e && e.message) || 'حصل خطأ'; }).then(function () { render(); });
  }

  function render() {
    if (!S.open || !bodyEl) return;
    var h = '<div class="sh-head"><div class="sh-headrow">' +
      '<button type="button" class="sh-back" data-act="close">✕</button>' +
      '<div class="sh-title">الشيتات <span class="sh-ver">v15</span></div></div>' +
      '<div class="sh-sub">' + (S.sheet ? esc(S.sheet.name) : 'شيتات مشتركة بين الفريق') + '</div>' +
      '<div class="sh-beam"></div></div>';
    if (S.err) h += '<p class="sh-err" role="alert">' + esc(S.err) + '</p>';
    h += S.sheet ? viewGrid() : viewList();
    bodyEl.innerHTML = h;
  }

  function viewList() {
    var h = '<div class="sh-actions"><button type="button" class="sh-btn" data-act="new">+ شيت جديد</button></div>';
    if (!S.sheets.length) return h + '<p class="sh-empty">مفيش شيتات لسه. دوس «+ شيت جديد» وابدأ.</p>';
    h += '<div class="sh-list">';
    S.sheets.forEach(function (s) {
      h += '<button type="button" class="sh-item" data-act="open" data-id="' + esc(s.id) + '">' +
        '<span class="sh-itemname">' + esc(s.name) + '</span><span class="sh-chev">‹</span></button>';
    });
    return h + '</div>';
  }

  function viewGrid() {
    var sh = S.sheet, nc = Number(sh.ncols) || 5, nr = Number(sh.nrows) || 30;
    var h = '<div class="sh-tools">' +
      '<button type="button" class="sh-btn sm" data-act="addrows">+ 10 صفوف</button>' +
      '<button type="button" class="sh-btn sm ghost" data-act="addcol">+ عمود</button>' +
      '<button type="button" class="sh-btn sm ' + (S.mergeMode ? '' : 'ghost') + '" data-act="merge">دمج الخانات</button>' +
      '</div>';
    h += '<div class="sh-tools2">' +
      '<button type="button" class="sh-btn sm ghost" data-act="import">استيراد ملف</button>' +
      '<button type="button" class="sh-btn sm ghost" data-act="csv">تصدير</button>' +
      '<button type="button" class="sh-btn sm ghost" data-act="flip">قلب الأعمدة</button>' +
      '<button type="button" class="sh-btn sm ghost sh-del" data-act="delsheet">مسح الشيت</button>' +
      '</div>';

    var mAt = {}, covered = {}, cMap = colors();
    merges().forEach(function (m) {
      mAt[key(m.r, m.c)] = m;
      for (var i = 0; i < m.rs; i++) {
        for (var j = 0; j < m.cs; j++) {
          if (i === 0 && j === 0) continue;
          covered[key(m.r + i, m.c + j)] = 1;
        }
      }
    });

    h += '<div class="sh-wrap"><table class="sh-tbl"><thead><tr><th class="sh-rn"></th>';
    for (var c = 0; c < nc; c++) h += '<th class="sh-ch">' + colLetter(c) + '</th>';
    h += '</tr></thead><tbody>';
    for (var r = 0; r < nr; r++) {
      h += '<tr' + (r === 0 ? ' class="sh-hrow"' : '') + '><th class="sh-rn">' + (r + 1) + '</th>';
      for (var c2 = 0; c2 < nc; c2++) {
        if (covered[key(r, c2)]) continue;
        var mg = mAt[key(r, c2)];
        var rs = mg ? mg.rs : 1, cs = mg ? mg.cs : 1;
        var v = cellAt(r, c2);
        var sel = (S.mStart && S.mStart.r === r && S.mStart.c === c2) ? ' sh-sel' : '';
        var bg = cMap[r + ':' + c2] || '';
        h += '<td' + (cs > 1 ? ' colspan="' + cs + '"' : '') + (rs > 1 ? ' rowspan="' + rs + '"' : '') +
          (bg ? ' style="background:' + bg + '"' : '') + '>' +
          '<span class="sh-cv' + (v ? '' : ' sh-nil') + sel + '" data-act="edit" data-r="' + r + '" data-c="' + c2 + '">' +
          (v ? esc(v) : '') + '</span></td>';
      }
      h += '</tr>';
    }
    h += '</tbody></table></div>';
    h += '<p class="sh-hint">' + (S.mergeMode
      ? 'وضع الدمج: دوس على أول خانة وآخر خانة (أي مكان) عشان تدمجهم · دوس على خانة مدموجة عشان تفكها · دوس «دمج» تاني عشان تخرج'
      : 'دوس على أي خانة واكتب · اسحب يمين وشمال تشوف باقي الأعمدة') + '</p>';
    return h;
  }

  function onClick(ev) {
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'close') { if (S.sheet) { S.sheet = null; stopPoll(); S.mergeMode = false; S.mStart = null; render(); } else close(); return; }
    if (act === 'new') { var nm = window.prompt('اسم الشيت', ''); if (nm == null || !nm.trim()) return; guard(function () { return createSheet(nm.trim()); }); return; }
    if (act === 'open') { var id = t.getAttribute('data-id'); guard(function () { return openSheet(id); }); return; }
    if (act === 'addrows') { guard(addRows); return; }
    if (act === 'addcol') { guard(addCol); return; }
    if (act === 'csv') { exportCsv(); return; }
    if (act === 'merge') { S.mergeMode = !S.mergeMode; S.mStart = null; render(); return; }
    if (act === 'import') { if (S.fileEl) S.fileEl.click(); return; }
    if (act === 'delsheet') {
      if (window.confirm('هيتشال الشيت «' + (S.sheet.name || '') + '» من القائمة. البيانات بتتحفظ ولو عايزه يرجع قوللي. نكمل؟')) {
        guard(async function () {
          await api('/rest/v1/sh_sheets?id=eq.' + S.sheet.id, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
            body: JSON.stringify({ archived: true })
          });
          S.sheet = null; stopPoll(); S.mergeMode = false; S.mStart = null;
          await loadSheets();
        });
      }
      return;
    }
    if (act === 'flip') { if (window.confirm('هيتم قلب ترتيب الأعمدة (اليمين يبقى شمال والعكس). نكمل؟')) guard(flipCols); return; }
    if (act === 'edit') { onCellTap(t); return; }
  }

  function onCellTap(el) {
    var r = Number(el.getAttribute('data-r')), c = Number(el.getAttribute('data-c'));
    if (!S.mergeMode) { startEdit(el, r, c); return; }
    var ex = null;
    merges().forEach(function (m) { if (m.r === r && m.c === c) ex = m; });
    if (ex) {
      guard(function () {
        return setMerges(merges().filter(function (m) { return !(m.r === ex.r && m.c === ex.c); }));
      });
      return;
    }
    if (!S.mStart) { S.mStart = { r: r, c: c }; render(); return; }
    var r1 = Math.min(S.mStart.r, r), r2 = Math.max(S.mStart.r, r);
    var c1 = Math.min(S.mStart.c, c), c2 = Math.max(S.mStart.c, c);
    S.mStart = null;
    if (r1 === r2 && c1 === c2) { render(); return; }
    guard(function () { return doMerge(r1, c1, r2, c2); });
  }

  async function doMerge(r1, c1, r2, c2) {
    var rs = r2 - r1 + 1, cs = c2 - c1 + 1;
    var keep = null;
    for (var i = r1; i <= r2; i++) {
      for (var j = c1; j <= c2; j++) {
        var kk = key(i, j);
        if (S.cells[kk] !== undefined && String(S.cells[kk]).trim() !== '') {
          if (keep === null) keep = S.cells[kk];
          else {
            await api('/rest/v1/sh_cells?sheet_id=eq.' + S.sheet.id + '&r=eq.' + i + '&c=eq.' + j, { method: 'DELETE' });
            delete S.cells[kk];
          }
        }
      }
    }
    if (keep !== null && keep !== cellAt(r1, c1)) {
      S.cells[key(r1, c1)] = keep;
      await saveCell(r1, c1, keep);
    }
    var list = merges().filter(function (m) {
      return !(m.r <= r2 && m.r + m.rs - 1 >= r1 && m.c <= c2 && m.c + m.cs - 1 >= c1);
    });
    list.push({ r: r1, c: c1, rs: rs, cs: cs });
    await setMerges(list);
  }

  async function saveMeta(list, cmap) {
    var arr = (list || []).slice();
    if (cmap && Object.keys(cmap).length) arr.push({ _colors: cmap });
    var made = await api('/rest/v1/sh_sheets?id=eq.' + S.sheet.id, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ merges: arr })
    });
    if (made && made[0]) S.sheet = made[0];
  }

  async function setMerges(list) {
    return saveMeta(list, colors());
  }

  function reconcileMerges(cellMap, list) {
    list.forEach(function (m) {
      var keep = null;
      for (var i = m.r; i < m.r + m.rs; i++) {
        for (var j = m.c; j < m.c + m.cs; j++) {
          var kk = i + ':' + j;
          if (cellMap[kk] !== undefined) {
            if (keep === null) keep = cellMap[kk];
            else delete cellMap[kk];
          }
        }
      }
      if (keep !== null) cellMap[m.r + ':' + m.c] = keep;
    });
    return cellMap;
  }

  async function createSheet(name) {
    var made = await api('/rest/v1/sh_sheets', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify([{ name: name, ncols: 5, nrows: 30, created_by: meName() }])
    });
    await loadSheets();
    await openSheet(made[0].id);
  }

  async function openSheet(id) {
    S.sheet = S.sheets.filter(function (s) { return String(s.id) === String(id); })[0] || null;
    var res = await loadCells(id);
    S.cells = res.map; S.sig = res.sig;
    S.needScroll = true;
    render();
    startPoll();
  }

  function startPoll() {
    stopPoll();
    var tick = 0;
    S.poll = setInterval(function () {
      if (!S.open || !S.sheet) return;
      var a = document.activeElement;
      if (a && a.classList && a.classList.contains('sh-input')) return;
      var id = S.sheet.id;
      loadCells(id).then(function (res) {
        if (res.sig !== S.sig) { S.cells = res.map; S.sig = res.sig; render(); }
      }).catch(function () {});
      tick++;
      if (tick % 4 === 0) {
        api('/rest/v1/sh_sheets?select=id,ncols,nrows,merges&id=eq.' + id).then(function (rows) {
          var row = rows && rows[0];
          if (!row || !S.sheet || String(S.sheet.id) !== String(id)) return;
          var before = JSON.stringify(S.sheet.merges || null) + '|' + S.sheet.ncols + 'x' + S.sheet.nrows;
          var after = JSON.stringify(row.merges || null) + '|' + row.ncols + 'x' + row.nrows;
          if (before !== after) { S.sheet = Object.assign({}, S.sheet, row); render(); }
        }).catch(function () {});
      }
    }, 4000);
  }

  async function patchSheet(body) {
    var made = await api('/rest/v1/sh_sheets?id=eq.' + S.sheet.id, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(body)
    });
    if (made && made[0]) S.sheet = made[0];
  }
  function addRows() { return patchSheet({ nrows: Math.min((Number(S.sheet.nrows) || 30) + 10, 300) }); }
  function addCol() { return patchSheet({ ncols: Math.min((Number(S.sheet.ncols) || 5) + 1, 30) }); }

  async function saveCell(r, c, v) {
    if (v === '') {
      await api('/rest/v1/sh_cells?sheet_id=eq.' + S.sheet.id + '&r=eq.' + r + '&c=eq.' + c, { method: 'DELETE' });
    } else {
      await api('/rest/v1/sh_cells?on_conflict=sheet_id,r,c', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify([{ sheet_id: S.sheet.id, r: r, c: c, v: v, updated_at: new Date().toISOString() }])
      });
    }
  }

  function startEdit(el, r, c) {
    var cur = cellAt(r, c);
    var input = document.createElement('input');
    input.className = 'sh-input';
    input.type = 'text';
    input.value = cur;
    el.textContent = '';
    el.classList.remove('sh-nil');
    el.appendChild(input);
    input.focus();
    try { input.setSelectionRange(cur.length, cur.length); } catch (e) {}
    var done = false;
    function commit() {
      if (done) return; done = true;
      var v = input.value;
      if (v === cur) { render(); return; }
      S.cells[key(r, c)] = v;
      guard(function () { return saveCell(r, c, v); });
    }
    input.addEventListener('blur', commit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape') { done = true; render(); }
    });
  }

  function onKey(ev) { if (ev.key === 'Escape' && !S.sheet && S.open) close(); }

  function parseCsv(text) {
    var rows = [], row = [], cur = '', q = false;
    text = text.replace(/^\ufeff/, '');
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += ch;
      } else {
        if (ch === '"') q = true;
        else if (ch === ',') { row.push(cur); cur = ''; }
        else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
        else if (ch !== '\r') cur += ch;
      }
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (x) { return x.some(function (y) { return String(y).trim() !== ''; }); });
  }

  function loadSheetJs() {
    return new Promise(function (res, rej) {
      if (window.XLSX) return res(window.XLSX);
      var s = document.createElement('script');
      s.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
      s.onload = function () { window.XLSX ? res(window.XLSX) : rej(new Error('مكتبة إكسل مش اتحملت')); };
      s.onerror = function () { rej(new Error('مكتبة إكسل مش اتحملت — حوّل الملف لـ CSV وجرب تاني')); };
      document.head.appendChild(s);
    });
  }

  async function onFile() {
    var f = S.fileEl.files && S.fileEl.files[0];
    S.fileEl.value = '';
    if (!f) return;
    guard(async function () {
      var grid;
      var newMerges = [];
      var rawColors = {};
      if (/\.(xlsx|xls)$/i.test(f.name)) {
        var XLSX = await loadSheetJs();
        var buf = await f.arrayBuffer();
        var wb = XLSX.read(buf, { type: 'array', cellStyles: true });
        var ws = wb.Sheets[wb.SheetNames[0]];
        grid = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
        (ws['!merges'] || []).forEach(function (m) {
          var rs = m.e.r - m.s.r + 1, cs = m.e.c - m.s.c + 1;
          if (rs > 1 || cs > 1) newMerges.push({ r: m.s.r, c: m.s.c, rs: rs, cs: cs });
        });
        Object.keys(ws).forEach(function (k) {
          if (k.charAt(0) === '!') return;
          var cell = ws[k];
          var hex = hexColor(cell && cell.s && cell.s.fgColor);
          if (!hex || hex === '#FFFFFF') return;
          var addr = XLSX.utils.decode_cell(k);
          rawColors[addr.r + ':' + addr.c] = hex;
        });
      } else {
        var txt = await f.text();
        grid = parseCsv(txt);
      }
      grid = (grid || []).map(function (row) {
        return (row || []).map(function (v) { return v == null ? '' : String(v); });
      });
      if (!grid.length) throw new Error('الملف فاضي');
      grid = grid.map(function (row) {
        var last = -1;
        row.forEach(function (v, i) { if (String(v).trim() !== '') last = i; });
        return row.slice(0, last + 1);
      });
      var maxC = 0, maxR = grid.length;
      grid.forEach(function (row) { if (row.length > maxC) maxC = row.length; });
      if (!window.confirm('هيتم استبدال محتوى الشيت بالملف (' + maxR + ' صف × ' + maxC + ' عمود). نكمل؟')) return;
      await patchSheet({ ncols: Math.max(5, maxC), nrows: Math.max(30, maxR + 5) });
      await api('/rest/v1/sh_cells?sheet_id=eq.' + S.sheet.id, { method: 'DELETE' });
      var cellMap = {};
      grid.forEach(function (row, r) {
        row.forEach(function (v, c) {
          if (String(v).trim() !== '') cellMap[r + ':' + (maxC - 1 - c)] = String(v);
        });
      });
      newMerges = newMerges.map(function (m) {
        return { r: m.r, c: maxC - (m.c + m.cs), rs: m.rs, cs: m.cs };
      }).filter(function (m) { return m.c >= 0; });
      var newColors = {};
      Object.keys(rawColors).forEach(function (k) {
        var p = k.split(':');
        var nc2 = maxC - 1 - Number(p[1]);
        if (nc2 >= 0) newColors[Number(p[0]) + ':' + nc2] = rawColors[k];
      });
      reconcileMerges(cellMap, newMerges);
      var payload = Object.keys(cellMap).map(function (k) {
        var p = k.split(':');
        return { sheet_id: S.sheet.id, r: Number(p[0]), c: Number(p[1]), v: cellMap[k] };
      });
      for (var i = 0; i < payload.length; i += 400) {
        await api('/rest/v1/sh_cells?on_conflict=sheet_id,r,c', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify(payload.slice(i, i + 400))
        });
      }
      await saveMeta(newMerges, newColors);
      var res = await loadCells(S.sheet.id);
      S.cells = res.map; S.sig = res.sig;
    });
  }

  function usedCols() {
    var lo = null, hi = null;
    Object.keys(S.cells).forEach(function (k) {
      if (!String(S.cells[k]).trim()) return;
      var c = Number(k.split(':')[1]);
      if (lo === null || c < lo) lo = c;
      if (hi === null || c > hi) hi = c;
    });
    if (lo === null) return { lo: 0, hi: (Number(S.sheet.ncols) || 5) - 1 };
    return { lo: lo, hi: hi };
  }

  async function flipCols() {
    var u = usedCols();
    var newCells = {};
    Object.keys(S.cells).forEach(function (k) {
      var p = k.split(':'), r = Number(p[0]), c = Number(p[1]);
      var nc2 = (c >= u.lo && c <= u.hi) ? (u.lo + u.hi - c) : c;
      newCells[r + ':' + nc2] = S.cells[k];
    });
    var newMg = merges().map(function (m) {
      var c = m.c, cs = m.cs;
      var nc2 = (c >= u.lo && c + cs - 1 <= u.hi) ? (u.lo + u.hi - (c + cs - 1)) : c;
      return { r: m.r, c: nc2, rs: m.rs, cs: cs };
    });
    reconcileMerges(newCells, newMg);
    var payload = Object.keys(newCells).map(function (k) {
      var p = k.split(':');
      return { sheet_id: S.sheet.id, r: Number(p[0]), c: Number(p[1]), v: newCells[k] };
    });
    await api('/rest/v1/sh_cells?sheet_id=eq.' + S.sheet.id, { method: 'DELETE' });
    for (var i = 0; i < payload.length; i += 400) {
      await api('/rest/v1/sh_cells?on_conflict=sheet_id,r,c', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(payload.slice(i, i + 400))
      });
    }
    var oldC = colors(), newC = {};
    Object.keys(oldC).forEach(function (k) {
      var p = k.split(':'), r = Number(p[0]), c = Number(p[1]);
      var nc3 = (c >= u.lo && c <= u.hi) ? (u.lo + u.hi - c) : c;
      newC[r + ':' + nc3] = oldC[k];
    });
    await saveMeta(newMg, newC);
    var res = await loadCells(S.sheet.id);
    S.cells = res.map; S.sig = res.sig;
  }

  function exportCsv() {
    var nc = Number(S.sheet.ncols) || 5, nr = Number(S.sheet.nrows) || 30;
    var last = 0;
    for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) if (cellAt(r, c)) { if (r > last) last = r; }
    var lines = [];
    for (var i = 0; i <= last; i++) {
      var line = [];
      for (var j = 0; j < nc; j++) line.push(cellAt(i, j));
      lines.push(line);
    }
    var csv = lines.map(function (l) { return l.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (S.sheet ? S.sheet.name : 'sheet') + '.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function mountTab() {
    var nav = document.querySelector('nav.df-tabs');
    if (!nav || nav.querySelector('[data-sh-tab]')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-sh-tab', '1');
    b.textContent = 'الشيتات';
    b.addEventListener('click', function () { open(); });
    nav.appendChild(b);
  }
  var mo = new MutationObserver(mountTab);
  if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', function () { mo.observe(document.body, { childList: true, subtree: true }); });
  setInterval(mountTab, 1200);
  mountTab();

  window.ShShared = { open: open };
})();
