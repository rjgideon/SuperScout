/* Super Scout sheets. Everything typed on a sheet stays in this browser (localStorage).
   Nothing is sent anywhere: this file makes no network requests. */
(function () {
  'use strict';
  var PRE = 'ss-sheet:';

  // ---- list page: erase every sheet ----
  var all = document.getElementById('clear-all');
  if (all) {
    var mine = function () {
      var k = [];
      try { for (var i = 0; i < localStorage.length; i++) if (localStorage.key(i).indexOf(PRE) === 0) k.push(localStorage.key(i)); } catch (e) {}
      return k;
    };
    var out = document.getElementById('clear-all-status'), text = all.textContent, ready = false;
    var show = function () {
      var n = mine().length;
      out.textContent = n ? 'Saved on this device now: ' + n + (n === 1 ? ' sheet.' : ' sheets.') : 'No sheets are saved on this device.';
      all.disabled = !n;
      document.querySelectorAll('[data-sheet]').forEach(function (e) {
        var id = e.getAttribute('data-sheet');
        e.hidden = !mine().some(function (k) { return k.split(':')[1] === id; });
      });
    };
    all.addEventListener('click', function () {
      if (!ready) { ready = true; all.textContent = 'Press again to erase all saved sheets'; return; }
      mine().forEach(function (k) { localStorage.removeItem(k); });
      ready = false; all.textContent = text; show();
    });
    all.addEventListener('blur', function () { ready = false; all.textContent = text; });
    show();
    return;
  }

  var paper = document.querySelector('.paper');
  if (!paper) return;
  var id = paper.getAttribute('data-id'), title = paper.getAttribute('data-title');
  var status = document.getElementById('sheet-status'), pick = document.getElementById('sheet-copy');
  var data = {}, last = null, timer = null, canSave = true;

  function copy() { return pick ? pick.value : '1'; }
  function key(c) { return PRE + id + ':' + (c || copy()); }
  function fields() { return paper.querySelectorAll('[data-k]'); }
  function num(v) {
    var s = String(v == null ? '' : v).replace(/[$,\s]/g, '');
    var m = s.match(/^-?\d*\.?\d+/);
    return m ? parseFloat(m[0]) : NaN;
  }

  // ---- rows a Scout added ----
  function rowsOf(t) { return Array.prototype.slice.call(paper.querySelectorAll('tr[data-t="' + t + '"]')); }
  function addRow(t) {
    var list = rowsOf(t), tr = list[list.length - 1], n = list.length, copyRow = tr.cloneNode(true);
    copyRow.classList.add('extra');
    copyRow.querySelectorAll('[data-k]').forEach(function (e) {
      e.setAttribute('data-k', e.getAttribute('data-k').replace(/^([\w-]+)\.\d+\./, '$1.' + n + '.'));
      var a = e.getAttribute('aria-label');
      if (a) e.setAttribute('aria-label', a.replace(/row \d+/, 'row ' + (n + 1)));
      put(e, '');
    });
    var no = copyRow.querySelector('.n'); if (no) no.textContent = n + 1;
    tr.parentNode.insertBefore(copyRow, tr.nextSibling);
    return copyRow;
  }
  function setRows() {
    paper.querySelectorAll('tr.extra').forEach(function (e) { e.parentNode.removeChild(e); });
    var r = data._rows || {};
    Object.keys(r).forEach(function (t) {
      if (!rowsOf(t).length) return;
      for (var i = 0, n = Math.min(300, r[t] | 0); i < n; i++) addRow(t);
    });
    // a sheet can print fewer blank rows than it once did: rows that hold saved entries always come back
    var need = {};
    Object.keys(data).forEach(function (k) {
      var m = /^([\w-]+)\.(\d+)\./.exec(k), v = data[k];
      if (m && v !== '' && v !== false && v != null) need[m[1]] = Math.max(need[m[1]] || 0, +m[2] + 1);
    });
    Object.keys(need).forEach(function (t) {
      for (var n = rowsOf(t).length; n && n < Math.min(300, need[t]); n++) addRow(t);
    });
  }

  // ---- values in and out of the page ----
  function put(e, v) {
    if (e.type === 'checkbox') e.checked = v === true;
    else e.value = v == null || v === true ? '' : v;
    grow(e);
  }
  function grow(e) {
    if (e.tagName === 'TEXTAREA') e.parentNode.setAttribute('data-v', e.value);
    if (e.type === 'date') e.classList.toggle('none', !e.value);
  }
  function fill() {
    setRows();
    fields().forEach(function (e) { put(e, data[e.getAttribute('data-k')]); });
    calc();
  }

  // ---- totals. data-calc is a chain such as "food.*.cost / people"; * matches any row.
  //      "avg x" is an average of filled cells, "n x" counts ticks, "min30 x" counts cells of 30 or more ----
  function part(p) {
    var f = '', m = p.match(/^(avg|n|min30)\s+(.+)$/), sum = 0, count = 0, thirty = 0;
    if (m) { f = m[1]; p = m[2]; }
    if (/^\d/.test(p)) return parseFloat(p);
    var re = new RegExp('^' + p.replace(/\./g, '\\.').replace(/\*/g, '\\d+') + '$');
    Object.keys(data).forEach(function (k) {
      if (!re.test(k)) return;
      if (f === 'n') { if (data[k] === true) count++; return; }
      var v = num(data[k]);
      if (!isNaN(v)) { sum += v; count++; if (v >= 30) thirty++; }
    });
    if (f === 'n') return count;
    if (f === 'min30') return thirty;
    if (!count) return null;
    return f === 'avg' ? sum / count : sum;
  }
  function calc() {
    paper.querySelectorAll('[data-calc]').forEach(function (o) {
      var bits = o.getAttribute('data-calc').split(/ ([-+*/]) /), v = 0, some = false, gap = false, sign = 1;
      for (var i = 0; i < bits.length; i += 2) {
        // multiply and divide first, then add and subtract
        var x = part(bits[i]);
        while (bits[i + 1] === '/' || bits[i + 1] === '*') {
          var y = part(bits[i + 2]);
          x = x === null || y === null || (bits[i + 1] === '/' && !y) ? null : bits[i + 1] === '/' ? x / y : x * y;
          i += 2;
        }
        if (x !== null) { v += sign * x; some = true; } else gap = true;
        sign = bits[i + 1] === '-' ? -1 : 1;
      }
      if (gap && o.hasAttribute('data-all')) some = false;
      if (/^(n|min30) /.test(bits[0]) && !v) some = false;
      var money = o.hasAttribute('data-money');
      o.textContent = !some || !isFinite(v) ? '' :
        (money ? (v < -0.004 ? '-$' : '$') + Math.abs(v).toFixed(2) : String(Math.round(v * 100) / 100));
    });
    paper.querySelectorAll('[data-echo]').forEach(function (e) { e.textContent = data[e.getAttribute('data-echo')] || ''; });
    var start = data.start, d0 = start && /^\d{4}-\d\d-\d\d$/.test(start) ? start.split('-') : null;
    paper.querySelectorAll('[data-day]').forEach(function (e) {
      if (!d0) { e.textContent = ''; return; }
      var d = new Date(+d0[0], d0[1] - 1, +d0[2] + (+e.getAttribute('data-day')) - 1);
      e.textContent = (d.getMonth() + 1) + '/' + d.getDate();
    });
  }

  // ---- saving ----
  function say(t, undo) {
    status.textContent = t;
    if (undo) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = 'Undo';
      b.addEventListener('click', function () { data = undo; store(); fill(); say('Your entries are back.'); });
      status.appendChild(document.createTextNode(' ')); status.appendChild(b);
    }
  }
  function store() {
    try {
      if (Object.keys(data).length) localStorage.setItem(key(), JSON.stringify(data)); else localStorage.removeItem(key());
      canSave = true;
    } catch (e) { canSave = false; }
    marks();
    return canSave;
  }
  function saveSoon() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      timer = null;
      say(store() ? 'Saved in this browser at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.'
        : 'This browser is not letting the sheet save. Print it or save a backup file before you close the page.');
    }, 350);
  }
  function flush() { if (timer) { clearTimeout(timer); timer = null; store(); } }
  function read(c) { try { return JSON.parse(localStorage.getItem(key(c)) || '{}') || {}; } catch (e) { return {}; } }
  function marks() {
    if (!pick) return;
    Array.prototype.forEach.call(pick.options, function (o) {
      var has = false; try { has = !!localStorage.getItem(key(o.value)); } catch (e) {}
      o.textContent = o.getAttribute('data-n') + (has ? ' (started)' : '');
    });
  }
  function open() {
    data = read(); fill(); marks();
    var c = paper.querySelector('.copyname');
    if (c) c.textContent = pick.options[pick.selectedIndex].getAttribute('data-n');
    say(Object.keys(data).length ? 'Showing what you saved in this browser.' : 'Nothing typed yet. Your entries save by themselves in this browser.');
  }

  paper.addEventListener('input', function (ev) {
    var e = ev.target, k = e.getAttribute && e.getAttribute('data-k');
    if (!k) return;
    var v = e.type === 'checkbox' ? e.checked : e.value;
    if (v === '' || v === false) delete data[k]; else data[k] = v;
    grow(e); calc(); saveSoon();
  });
  paper.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-more]') : null;
    if (!b) return;
    var t = b.getAttribute('data-more'), tr = addRow(t);
    data._rows = data._rows || {}; data._rows[t] = (data._rows[t] || 0) + 1;
    saveSoon();
    var f = tr.querySelector('[data-k]'); if (f) f.focus();
  });
  if (pick) {
    pick.addEventListener('change', function () {
      try { sessionStorage.setItem(PRE + 'copy:' + id, pick.value); } catch (e) {}
      open();
    });
    pick.addEventListener('mousedown', flush); pick.addEventListener('focus', flush);
    try { var was = sessionStorage.getItem(PRE + 'copy:' + id); if (was && pick.querySelector('option[value="' + was + '"]')) pick.value = was; } catch (e) {}
  }
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
  window.addEventListener('storage', function (e) { if (e.key === key() && !timer) { data = read(); fill(); } });

  // ---- buttons ----
  function on(n, f) { var b = document.getElementById(n); if (b) b.addEventListener('click', f); return b; }
  function filled() { document.documentElement.classList.remove('blank'); }
  on('sheet-print', function () { flush(); filled(); window.print(); });
  on('sheet-blank', function () { flush(); document.documentElement.classList.add('blank'); window.print(); });
  // Some phones finish printing after they say so, so wait before going back to the filled-in version.
  window.addEventListener('afterprint', function () { setTimeout(filled, 1500); });
  document.addEventListener('keydown', filled);

  var clear = on('sheet-clear', function () {
    if (!clear.armed) { clear.armed = true; clear.textContent = 'Press again to erase this sheet'; return; }
    clearTimeout(timer); timer = null;
    var old = data; data = {}; store(); fill(); disarm();
    say('This sheet is empty and its saved copy is erased.', Object.keys(old).length ? old : null);
  });
  var clearText = clear.textContent;
  function disarm() { clear.armed = false; clear.textContent = clearText; }
  clear.addEventListener('blur', disarm);

  on('sheet-backup', function () {
    flush();
    var c = pick ? pick.options[pick.selectedIndex].getAttribute('data-n') : '';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ superscout: 1, sheet: id, copy: copy(), values: data }, null, 1)], { type: 'application/json' }));
    a.download = 'super-scout-' + id + (c ? '-' + c.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '') + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    say('Backup file made. Look in your downloads. It holds everything typed on this sheet.');
  });
  var file = document.getElementById('sheet-file');
  on('sheet-restore', function () { file.value = ''; file.click(); });
  function restore(text) {
    var b; try { b = JSON.parse(text); } catch (e) { b = null; }
    if (!b || b.superscout !== 1 || !b.values || typeof b.values !== 'object') { say('That file is not a Super Scout backup. Nothing changed.'); return; }
    if (b.sheet !== id) { say('That backup belongs to a different sheet. Nothing changed.'); return; }
    var clean = {};
    Object.keys(b.values).forEach(function (k) {
      var v = b.values[k];
      if (k === '_rows' && v && typeof v === 'object') { clean._rows = {}; Object.keys(v).forEach(function (t) { if (/^[\w-]+$/.test(t)) clean._rows[t] = Math.max(0, Math.min(300, v[t] | 0)); }); }
      else if (/^[\w.-]+$/.test(k) && (v === true || typeof v === 'string')) clean[k] = v;
    });
    var old = data; data = clean; store(); fill();
    say('Backup opened.', old);
  }
  if (file) file.addEventListener('change', function () {
    var f = file.files && file.files[0]; if (!f) return;
    var r = new FileReader(); r.onload = function () { restore(String(r.result)); }; r.readAsText(f);
  });

  window.SuperSheet = { restore: restore, get: function () { return data; } };
  open();
})();
