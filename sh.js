/* الشيتات المشتركة — ملف واحد مستقل: التنسيقات + الكود */

(function(){
  if (document.getElementById('sh-style')) return;
  var st = document.createElement('style');
  st.id = 'sh-style';
  st.textContent = `/* الشيتات المشتركة — styles. Uses the app's palette variables. */
.sh-root {
  position: fixed; inset: 0; z-index: 9200; display: none;
  overflow-y: auto; -webkit-overflow-scrolling: touch;
  background: var(--ds-page, #f6f4f1); color: var(--ds-ink, #1f252d);
  font-family: inherit;
}
.sh-root.sh-on { display: block; }
.sh-inner { overflow-x: hidden; max-width: 720px; margin: 0 auto; padding: 14px 14px 40px; padding-top: max(14px, env(safe-area-inset-top)); }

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
.sh-actions2 { display: grid; gap: 8px; margin-top: 14px; }
.sh-btn { min-height: 46px; font: inherit; font-size: 16px; background: #0a2a43; color: #fff; border: 0; border-radius: 10px; padding: 0 16px; }
.sh-btn.sm { min-height: 42px; font-size: 14px; padding: 0 12px; }
.sh-btn.ghost { background: #fff; color: var(--ds-ink, #1f252d); border: 1px solid var(--ds-hairline, #dcd8d2); }

.sh-list { display: grid; gap: 8px; }
.sh-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 56px; font: inherit; font-size: 16px; text-align: right; background: #fff; color: var(--ds-ink, #1f252d); border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 14px; padding: 10px 14px; }
.sh-itemname { font-weight: 700; }
.sh-chev { color: var(--ds-ink-2, #5d6672); font-size: 20px; }

.sh-tools { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 8px; }
.sh-tools .sh-btn { flex: 0 0 auto; }

.sh-wrap { background: #fff; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 14px; overflow: auto; max-height: 62vh; -webkit-overflow-scrolling: touch; }
.sh-tbl { border-collapse: separate; border-spacing: 0; width: max-content; min-width: 100%; font-size: 14px; }
.sh-tbl th, .sh-tbl td { padding: 8px 8px; border-bottom: 1px solid #eee9e3; text-align: center; white-space: nowrap; background: #fff; }
.sh-tbl thead th { position: sticky; top: 0; z-index: 3; background: #f1ede7; font-weight: 700; font-size: 13px; color: #3b4450; }
.sh-tbl .sh-stick { position: sticky; right: 0; z-index: 2; background: #fbfaf8; box-shadow: -1px 0 0 var(--ds-hairline, #dcd8d2) inset; }
.sh-tbl thead .sh-stick { z-index: 4; background: #ece7e0; }
.sh-tbl tr.sh-grp td { background: #eef2f5; font-weight: 700; color: #0a2a43; text-align: right; padding: 7px 10px; }
.sh-grptxt { display: inline-block; min-width: 40px; }
.sh-cell { display: inline-block; min-width: 28px; min-height: 22px; line-height: 22px; padding: 1px 4px; border-radius: 6px; cursor: pointer; }
.sh-dash { color: #c3c8ce; }
.sh-st { font-weight: 700; font-size: 13px; border-radius: 6px; display: inline-block; padding: 3px 9px; }
.sh-st.ok { background: #e3f6ee; color: #0a8f6a; }
.sh-st.mid { background: #fff3d6; color: #7a5200; }
.sh-st.bad { background: #fdecea; color: #c0392b; }
.sh-st.info { background: #e6f0fa; color: #0b73b8; }
.sh-st.mut { background: #eef0f2; color: #5d6672; }

.sh-input { width: 100%; min-width: 84px; min-height: 34px; font: inherit; font-size: 14px; border: 1px solid #00c2d9; border-radius: 8px; padding: 4px 8px; background: #fff; color: var(--ds-ink, #1f252d); box-sizing: border-box; }

.sh-form { margin-top: 12px; }
.sh-lab { display: block; color: var(--ds-ink-2, #5d6672); font-size: 13px; margin: 10px 0 4px; }
.sh-lab input { box-sizing: border-box; width: 100%; min-height: 46px; font: inherit; font-size: 16px; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 10px; padding: 6px 10px; margin-top: 4px; background: #fff; color: inherit; }
.sh-cols { display: grid; gap: 8px; }
.sh-colbox { border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 12px; padding: 8px; background: #fff; box-sizing: border-box; overflow: hidden; }
.sh-colrow { display: flex; gap: 6px; align-items: center; box-sizing: border-box; }
.sh-colrow input { flex: 1 1 auto; width: 0; min-width: 0; min-height: 44px; font: inherit; font-size: 15px; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 10px; padding: 6px 10px; background: #fff; color: inherit; }
.sh-colrow select { flex: 0 0 auto; min-height: 44px; font: inherit; font-size: 14px; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 10px; padding: 4px 8px; background: #fff; color: inherit; }
.sh-x { flex: 0 0 auto; width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--ds-hairline, #dcd8d2); background: #fff; color: #c0392b; font: inherit; font-size: 15px; }
.sh-chs { margin-top: 8px; display: grid; gap: 6px; }
.sh-chrow { display: flex; gap: 6px; align-items: center; box-sizing: border-box; }
.sh-chrow input { flex: 1 1 auto; width: 0; min-width: 0; min-height: 42px; font: inherit; font-size: 15px; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 10px; padding: 6px 10px; background: #fff; color: inherit; }
.sh-chrow select { flex: 0 0 92px; min-height: 42px; font: inherit; font-size: 14px; border: 1px solid var(--ds-hairline, #dcd8d2); border-radius: 10px; padding: 4px 6px; background: #fff; color: inherit; }
`;
  (document.head || document.documentElement).appendChild(st);
})();
/* الشيتات المشتركة (shared sheets) — additive module.
   Self-contained overlay; never touches attendance data. */
(function () {
  'use strict';
  var SUPA = 'https://tzpoqqhvwqrbyhnyfvty.supabase.co';
  var KEY = 'sb_publishable_9r_LE-xxxaNSRzU-6jYkLg_PCNwvyFH';
  var TOK = 'sb.tok.v1';

  /* ---------- session ---------- */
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
  function uid() { return 'r' + Math.random().toString(36).slice(2, 10); }

  /* ---------- state ---------- */
  var S = {
    open: false, me: null, sheets: [], sheet: null, cols: [], rows: [],
    err: '', busy: false, poll: null, draft: null, view: 'list'
  };
  var root = null, bodyEl = null, lastSig = '';

  function isAdmin() { return !!(S.me && String(S.me.role || '') === 'admin'); }
  function meName() { return S.me ? (S.me.name || '') : ''; }

  /* ---------- data ---------- */
  async function ensureMe() { if (!S.me) S.me = await rpc('whoami'); return S.me; }

  async function loadSheets() {
    S.sheets = await api('/rest/v1/sh_sheets?select=id,name,archived&archived=eq.false&order=name.asc');
    S.sheets = S.sheets || [];
  }
  async function loadCols(sheetId) {
    S.cols = await api('/rest/v1/sh_cols?select=id,pos,name,kind,choices,width&sheet_id=eq.' + sheetId + '&order=pos.asc');
    S.cols = S.cols || [];
  }
  async function loadRows(sheetId) {
    S.rows = await api('/rest/v1/sh_rows?select=id,pos,grp,data,updated_at&sheet_id=eq.' + sheetId + '&order=pos.asc&order=id.asc');
    S.rows = S.rows || [];
  }
  function rowSig() {
    var t = 0;
    for (var i = 0; i < S.rows.length; i++) {
      var u = S.rows[i].updated_at ? Date.parse(S.rows[i].updated_at) : 0;
      if (u > t) t = u;
    }
    return S.rows.length + ':' + t;
  }

  /* ---------- render: shell ---------- */
  function ensureRoot() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'sh-root';
    root.setAttribute('dir', 'rtl');
    bodyEl = document.createElement('div');
    bodyEl.className = 'sh-inner';
    root.appendChild(bodyEl);
    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    root.addEventListener('keydown', onKey);
    document.body.appendChild(root);
  }

  function open() {
    ensureRoot();
    S.open = true;
    root.classList.add('sh-on');
    S.view = 'list'; S.sheet = null; S.cols = []; S.rows = [];
    render();
    guard(async function () {
      await ensureMe();
      await loadSheets();
      render();
    });
  }
  function close() {
    S.open = false;
    if (root) root.classList.remove('sh-on');
    stopPoll();
  }
  function stopPoll() { if (S.poll) { clearInterval(S.poll); S.poll = null; } }

  function guard(fn) {
    S.busy = true; S.err = '';
    return fn().catch(function (e) { S.err = (e && e.message) || 'حصل خطأ'; })
      .then(function () { S.busy = false; render(); });
  }

  /* ---------- render ---------- */
  function render() {
    if (!S.open || !bodyEl) return;
    var h = '';
    h += '<div class="sh-head">' +
      '<div class="sh-headrow">' +
      '<button type="button" class="sh-back" data-act="close">✕</button>' +
      '<div class="sh-title">الشيتات</div>' +
      '</div>' +
      (S.view === 'table' && S.sheet ? '<div class="sh-sub">' + esc(S.sheet.name) + '</div>' : '<div class="sh-sub">شيتات مشتركة بين الفريق</div>') +
      '<div class="sh-beam"></div></div>';

    if (S.err) h += '<p class="sh-err" role="alert">' + esc(S.err) + '</p>';

    if (S.view === 'list') h += viewList();
    else if (S.view === 'table') h += viewTable();
    else if (S.view === 'new') h += viewNew();

    bodyEl.innerHTML = h;
  }

  function viewList() {
    var h = '<div class="sh-actions">' + (isAdmin() ? '<button type="button" class="sh-btn" data-act="new">+ شيت جديد</button>' : '') + '</div>';
    if (!S.sheets.length) {
      h += '<p class="sh-empty">مفيش شيتات لسه.' + (isAdmin() ? ' دوس «+ شيت جديد» وابدأ.' : '') + '</p>';
      return h;
    }
    h += '<div class="sh-list">';
    S.sheets.forEach(function (s) {
      h += '<button type="button" class="sh-item" data-act="open" data-id="' + esc(s.id) + '">' +
        '<span class="sh-itemname">' + esc(s.name) + '</span><span class="sh-chev">‹</span></button>';
    });
    h += '</div>';
    return h;
  }

  function viewTable() {
    var cols = S.cols;
    var h = '';
    if (!cols.length) return '<p class="sh-empty">الشيت ده مفيش فيه أعمدة.</p>';

    h += '<div class="sh-tools">';
    h += '<button type="button" class="sh-btn sm" data-act="addrow">+ صف</button>';
    h += '<button type="button" class="sh-btn sm ghost" data-act="addgrp">+ مجموعة</button>';
    h += '<button type="button" class="sh-btn sm ghost" data-act="csv">تصدير</button>';
    if (isAdmin()) h += '<button type="button" class="sh-btn sm ghost" data-act="cols">الأعمدة</button>';
    h += '</div>';

    h += '<div class="sh-wrap"><table class="sh-tbl"><thead><tr>';
    cols.forEach(function (c, i) {
      h += '<th' + (i === 0 ? ' class="sh-stick"' : '') + ' style="min-width:' + (c.width || 110) + 'px">' + esc(c.name) + '</th>';
    });
    h += '</tr></thead><tbody>';

    var prevGrp = null, first = true;
    S.rows.forEach(function (r, idx) {
      var g = r.grp == null ? '' : String(r.grp);
      if (first || g !== prevGrp) {
        h += '<tr class="sh-grp"><td colspan="' + cols.length + '">' +
          '<span class="sh-grptxt" data-act="editgrp" data-row="' + idx + '">' + (esc(g) || '— بدون مجموعة —') + '</span></td></tr>';
        prevGrp = g; first = false;
      }
      h += '<tr>';
      cols.forEach(function (c, i) {
        var v = (r.data && r.data[c.id] != null) ? r.data[c.id] : '';
        h += '<td' + (i === 0 ? ' class="sh-stick"' : '') + '><span class="sh-cell" data-act="edit" data-row="' + idx + '" data-col="' + esc(c.id) + '">' + cellHTML(c, v) + '</span></td>';
      });
      h += '</tr>';
    });
    if (!S.rows.length) h += '<tr><td colspan="' + cols.length + '" class="sh-empty">مفيش صفوف. دوس «+ صف».</td></tr>';
    h += '</tbody></table></div>';
    h += '<p class="sh-hint">اسحب يمين وشمال تشوف باقي الأعمدة · دوس على أي خلية تعدّلها</p>';
    return h;
  }

  function cellHTML(c, v) {
    if (c.kind === 'choice' && v !== '') {
      var list = c.choices || [];
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].v) === String(v)) return '<span class="sh-st ' + (list[i].c || 'ok') + '">' + esc(v) + '</span>';
      }
      return esc(v);
    }
    if (v === '' || v == null) return '<span class="sh-dash">—</span>';
    return esc(v);
  }

  var PALETTE = [['ok','أخضر'],['mid','أصفر'],['bad','أحمر'],['info','أزرق'],['mut','رمادي']];
  function colorOptions(sel) {
    return PALETTE.map(function (p) {
      return '<option value="' + p[0] + '"' + (p[0] === sel ? ' selected' : '') + '>' + p[1] + '</option>';
    }).join('');
  }

  function viewNew() {
    var d = S.draft;
    var h = '<div class="sh-form">';
    h += '<label class="sh-lab">اسم الشيت<input type="text" id="shName" value="' + esc(d.name) + '" placeholder="مثال: حصر كابينة 5-1"></label>';
    h += '<div class="sh-lab">الأعمدة</div><div class="sh-cols">';
    d.cols.forEach(function (c, i) {
      h += '<div class="sh-colbox">';
      h += '<div class="sh-colrow">' +
        '<input type="text" data-cname="' + i + '" value="' + esc(c.name) + '" placeholder="اسم العمود">' +
        '<select data-ckind="' + i + '">' +
        '<option value="text"' + (c.kind === 'text' ? ' selected' : '') + '>نص</option>' +
        '<option value="number"' + (c.kind === 'number' ? ' selected' : '') + '>رقم</option>' +
        '<option value="date"' + (c.kind === 'date' ? ' selected' : '') + '>تاريخ</option>' +
        '<option value="choice"' + (c.kind === 'choice' ? ' selected' : '') + '>اختيار بألوان</option>' +
        '</select>' +
        '<button type="button" class="sh-x" data-act="delcol" data-i="' + i + '">✕</button>' +
        '</div>';
      if (c.kind === 'choice') {
        h += '<div class="sh-chs">';
        (c.choices || []).forEach(function (ch, j) {
          h += '<div class="sh-chrow">' +
            '<input type="text" data-chv="' + i + '-' + j + '" value="' + esc(ch.v) + '" placeholder="الاختيار (مثال: تمام)">' +
            '<select data-chc="' + i + '-' + j + '">' + colorOptions(ch.c || 'ok') + '</select>' +
            '<button type="button" class="sh-x" data-act="delchoice" data-i="' + i + '" data-j="' + j + '">✕</button>' +
            '</div>';
        });
        h += '<button type="button" class="sh-btn sm ghost" data-act="addchoice" data-i="' + i + '">+ اختيار</button>';
        h += '</div>';
      }
      h += '</div>';
    });
    h += '</div>';
    h += '<button type="button" class="sh-btn sm ghost" data-act="addcol">+ عمود</button>';
    h += '<div class="sh-actions2">' +
      '<button type="button" class="sh-btn" data-act="create">إنشاء الشيت</button>' +
      '<button type="button" class="sh-btn ghost" data-act="cancelnew">إلغاء</button>' +
      '</div></div>';
    return h;
  }

  /* ---------- actions ---------- */
  function onClick(ev) {
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'close') { if (S.view === 'table') { S.view = 'list'; S.sheet = null; stopPoll(); render(); } else if (S.view === 'new') { S.view = 'list'; render(); } else close(); return; }
    if (act === 'open') { var id = t.getAttribute('data-id'); guard(async function () { await openSheet(id); }); return; }
    if (act === 'new') { S.draft = { name: '', cols: [{ name: 'البند', kind: 'text', choices: [] }, { name: 'ملاحظات', kind: 'text', choices: [] }] }; S.view = 'new'; render(); return; }
    if (act === 'cancelnew') { S.view = 'list'; render(); return; }
    if (act === 'addcol') { syncDraft(); S.draft.cols.push({ name: '', kind: 'text', choices: [] }); render(); return; }
    if (act === 'addchoice') { syncDraft(); var ci = Number(t.getAttribute('data-i')); S.draft.cols[ci].choices = (S.draft.cols[ci].choices || []).concat([{ v: '', c: ['ok','mid','bad','info','mut'][((S.draft.cols[ci].choices||[]).length) % 5] }]); render(); return; }
    if (act === 'delchoice') { syncDraft(); var di = Number(t.getAttribute('data-i')), dj = Number(t.getAttribute('data-j')); S.draft.cols[di].choices.splice(dj, 1); render(); return; }
    if (act === 'delcol') { syncDraft(); S.draft.cols.splice(Number(t.getAttribute('data-i')), 1); render(); return; }
    if (act === 'create') { syncDraft(); guard(createSheet); return; }
    if (act === 'addrow') { guard(addRow); return; }
    if (act === 'addgrp') { guard(addGroup); return; }
    if (act === 'csv') { exportCsv(); return; }
    if (act === 'cols') { S.err = 'تعديل الأعمدة بعد الإنشاء هيتضاف قريب.'; render(); return; }
    if (act === 'edit') { startEdit(t); return; }
    if (act === 'editgrp') { startGrpEdit(t); return; }
  }

  function syncDraft() {
    if (!S.draft) return;
    var n = document.getElementById('shName');
    if (n) S.draft.name = n.value;
    S.draft.cols.forEach(function (c, i) {
      var nm = document.querySelector('[data-cname="' + i + '"]');
      var kd = document.querySelector('[data-ckind="' + i + '"]');
      if (nm) c.name = nm.value;
      if (kd) c.kind = kd.value;
      if (c.kind === 'choice') {
        var vals = document.querySelectorAll('[data-chv^="' + i + '-"]');
        var list = [];
        for (var k = 0; k < vals.length; k++) {
          var key = vals[k].getAttribute('data-chv');
          var cs = document.querySelector('[data-chc="' + key + '"]');
          var v = vals[k].value.trim();
          if (!v) continue;
          list.push({ v: v, c: cs ? cs.value : 'ok' });
        }
        c.choices = list;
      }
    });
  }

  function onChange(ev) {
    var el = ev.target;
    if (el.matches('[data-ckind]')) { syncDraft(); render(); return; }
  }

  async function createSheet() {
    var d = S.draft;
    if (!d.name.trim()) throw new Error('اكتب اسم الشيت');
    var cols = d.cols.filter(function (c) { return c.name.trim(); });
    if (!cols.length) throw new Error('لازم عمود واحد على الأقل');
    var made = await api('/rest/v1/sh_sheets', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify([{ name: d.name.trim(), created_by: meName() }])
    });
    var sid = made[0].id;
    var payload = cols.map(function (c, i) {
      return { sheet_id: sid, pos: i, name: c.name.trim(), kind: c.kind, choices: c.choices || [], width: 120 };
    });
    await api('/rest/v1/sh_cols', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(payload) });
    S.view = 'list'; S.draft = null;
    await loadSheets();
    await openSheet(sid);
  }

  async function openSheet(id) {
    S.sheet = S.sheets.filter(function (s) { return String(s.id) === String(id); })[0] || { id: id, name: '' };
    await loadCols(id);
    await loadRows(id);
    S.view = 'table';
    lastSig = rowSig();
    startPoll();
  }

  function startPoll() {
    stopPoll();
    S.poll = setInterval(function () {
      if (!S.open || S.view !== 'table' || !S.sheet) return;
      loadRows(S.sheet.id).then(function () {
        if (rowSig() !== lastSig) { lastSig = rowSig(); render(); }
      }).catch(function () {});
    }, 4000);
  }

  async function addRow() {
    if (!S.sheet) return;
    var last = S.rows.length ? S.rows[S.rows.length - 1] : null;
    var pos = S.rows.length ? (Number(S.rows[S.rows.length - 1].pos) + 1) : 0;
    var grp = last ? (last.grp || '') : '';
    var rec = { sheet_id: S.sheet.id, pos: pos, grp: grp, data: {}, updated_by: meName() };
    var made = await api('/rest/v1/sh_rows', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify([rec])
    });
    S.rows.push(made[0]);
    lastSig = rowSig();
  }

  async function addGroup() {
    if (!S.sheet) return;
    var label = window.prompt('اسم المجموعة (مثال: مانجول 1)', '');
    if (label == null) return;
    var pos = S.rows.length ? (Number(S.rows[S.rows.length - 1].pos) + 1) : 0;
    var rec = { sheet_id: S.sheet.id, pos: pos, grp: label.trim(), data: {}, updated_by: meName() };
    var made = await api('/rest/v1/sh_rows', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify([rec])
    });
    S.rows.push(made[0]);
    lastSig = rowSig();
  }

  async function saveCell(rowIdx, colId, value) {
    var r = S.rows[rowIdx]; if (!r) return;
    var data = Object.assign({}, r.data || {});
    if (value === '') delete data[colId]; else data[colId] = value;
    var made = await api('/rest/v1/sh_rows?id=eq.' + r.id, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ data: data, updated_at: new Date().toISOString(), updated_by: meName() })
    });
    if (made && made[0]) S.rows[rowIdx] = made[0];
    lastSig = rowSig();
  }

  async function saveGrp(rowIdx, value) {
    var r = S.rows[rowIdx]; if (!r) return;
    var made = await api('/rest/v1/sh_rows?id=eq.' + r.id, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ grp: value, updated_at: new Date().toISOString(), updated_by: meName() })
    });
    if (made && made[0]) S.rows[rowIdx] = made[0];
    lastSig = rowSig();
  }

  function startEdit(el) {
    var rowIdx = Number(el.getAttribute('data-row'));
    var colId = el.getAttribute('data-col');
    var col = S.cols.filter(function (c) { return String(c.id) === String(colId); })[0];
    var r = S.rows[rowIdx];
    if (!col || !r) return;
    var cur = (r.data && r.data[colId] != null) ? String(r.data[colId]) : '';
    var input;
    if (col.kind === 'choice' && (col.choices || []).length) {
      input = document.createElement('select');
      var o0 = document.createElement('option'); o0.value = ''; o0.textContent = '—'; input.appendChild(o0);
      (col.choices || []).forEach(function (ch) {
        var o = document.createElement('option'); o.value = ch.v; o.textContent = ch.v;
        if (ch.v === cur) o.selected = true; input.appendChild(o);
      });
    } else {
      input = document.createElement('input');
      input.type = col.kind === 'number' ? 'number' : col.kind === 'date' ? 'date' : 'text';
      input.value = cur;
    }
    input.className = 'sh-input';
    input.setAttribute('data-row', rowIdx);
    input.setAttribute('data-col', colId);
    el.innerHTML = '';
    el.appendChild(input);
    input.focus();
    if (input.select && input.type !== 'date') { try { input.select(); } catch (e) {} }
    var done = false;
    function commit() {
      if (done) return; done = true;
      var v = input.value;
      if (v === cur) { render(); return; }
      guard(function () { return saveCell(rowIdx, colId, v); });
    }
    input.addEventListener('blur', commit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape') { done = true; render(); }
    });
    input.addEventListener('change', function () { if (input.tagName === 'SELECT' || input.type === 'date') { input.blur(); } });
  }

  function startGrpEdit(el) {
    var rowIdx = Number(el.getAttribute('data-row'));
    var r = S.rows[rowIdx]; if (!r) return;
    var cur = r.grp || '';
    var input = document.createElement('input');
    input.className = 'sh-input';
    input.value = cur;
    input.placeholder = 'اسم المجموعة';
    el.innerHTML = '';
    el.appendChild(input);
    input.focus();
    var done = false;
    function commit() {
      if (done) return; done = true;
      var v = input.value;
      if (v === cur) { render(); return; }
      guard(function () { return saveGrp(rowIdx, v); });
    }
    input.addEventListener('blur', commit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape') { done = true; render(); }
    });
  }

  function onKey(ev) {
    if (ev.key === 'Escape' && S.view === 'list' && S.open) close();
  }

  function exportCsv() {
    var cols = S.cols, rows = S.rows;
    var lines = [];
    lines.push(['المجموعة'].concat(cols.map(function (c) { return c.name; })));
    var prev = null;
    rows.forEach(function (r) {
      var g = r.grp || '';
      var firstOfGrp = g !== prev; prev = g;
      var line = [firstOfGrp ? g : ''];
      cols.forEach(function (c) { line.push(r.data && r.data[c.id] != null ? String(r.data[c.id]) : ''); });
      lines.push(line);
    });
    var csv = lines.map(function (l) {
      return l.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (S.sheet ? S.sheet.name : 'sheet') + '.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  /* ---------- tab injection ---------- */
  function mountTab() {
    var nav = document.querySelector('nav.df-tabs');
    if (!nav) return;
    if (nav.querySelector('[data-sh-tab]')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-sh-tab', '1');
    b.textContent = 'الشيتات';
    b.addEventListener('click', function () { open(); });
    nav.appendChild(b);
  }
  var mo = new MutationObserver(function () { mountTab(); });
  if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', function () { mo.observe(document.body, { childList: true, subtree: true }); });
  setInterval(mountTab, 1200);
  mountTab();

  window.ShShared = { open: open };
})();
