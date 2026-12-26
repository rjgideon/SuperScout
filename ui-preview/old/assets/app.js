/* Super Scout Study Guides: filters, search and saved progress.
   Progress is stored only in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  'use strict';

  // ---- Home page: filter chips and search ----
  var chips = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-card]');
  var search = document.getElementById('badge-search');
  var empty = document.getElementById('no-results');
  var current = 'all';

  function applyFilters() {
    var q = search ? search.value.trim().toLowerCase() : '';
    var shown = 0;
    cards.forEach(function (card) {
      var tags = (card.getAttribute('data-tags') || '').split(' ');
      var name = (card.getAttribute('data-name') || '').toLowerCase();
      var ok = (current === 'all' || tags.indexOf(current) !== -1) && (!q || name.indexOf(q) !== -1);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : 'block';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      current = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      applyFilters();
    });
  });
  if (search) {
    search.addEventListener('input', applyFilters);
    var form = search.closest('form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); applyFilters(); });
  }

  // ---- Guide pages: saved progress ----
  var page = document.body.getAttribute('data-guide');
  if (!page) return;
  var boxes = document.querySelectorAll('input[data-track]');
  var keys = [];
  boxes.forEach(function (b) {
    var k = b.getAttribute('data-track');
    if (keys.indexOf(k) === -1) keys.push(k);
  });

  function storeKey(k) { return 'superscout:' + page + ':' + k; }
  function read(k) { try { return localStorage.getItem(storeKey(k)) === '1'; } catch (e) { return false; } }
  function write(k, v) { try { v ? localStorage.setItem(storeKey(k), '1') : localStorage.removeItem(storeKey(k)); } catch (e) {} }

  function render() {
    var done = 0;
    keys.forEach(function (k) {
      var on = read(k);
      if (on) done++;
      document.querySelectorAll('input[data-track="' + k + '"]').forEach(function (b) { b.checked = on; });
      var part = document.getElementById('part-' + k);
      if (part) part.classList.toggle('is-done', on);
    });
    var pct = keys.length ? Math.round(done / keys.length * 100) : 0;
    document.querySelectorAll('[data-progress-text]').forEach(function (el) {
      el.textContent = done + ' of ' + keys.length + ' done';
    });
    document.querySelectorAll('[data-progress-bar]').forEach(function (el) { el.style.width = pct + '%'; });
  }

  boxes.forEach(function (b) {
    b.addEventListener('change', function () { write(b.getAttribute('data-track'), b.checked); render(); });
  });

  var reset = document.getElementById('reset-progress');
  if (reset) {
    var armed = false, label = reset.textContent;
    reset.addEventListener('click', function () {
      if (!armed) { armed = true; reset.textContent = 'Click again to clear all checkmarks'; return; }
      keys.forEach(function (k) { write(k, false); });
      armed = false; reset.textContent = label; render();
    });
    reset.addEventListener('blur', function () { armed = false; reset.textContent = label; });
  }

  render();
})();

/* Open the requirement that holds a link's target, then bring the target into view */
(function () {
  'use strict';
  function openFromHash() {
    var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    for (var p = el.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
    setTimeout(function () { el.scrollIntoView(); }, 60);
  }
  window.addEventListener('hashchange', openFromHash);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) openFromHash();
  });
  openFromHash();
})();

/* Detail behind a tap (@more in the guides): one button opens it all, and printing always includes it */
(function () {
  'use strict';
  var all = document.querySelectorAll('details.more'), btn = document.getElementById('more-all'), shut = null;
  if (!all.length) return;
  function set(open) { all.forEach(function (d) { d.open = open; }); }
  if (btn) {
    var label = btn.textContent, on = false;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      on = !on; set(on); btn.textContent = on ? 'Hide the extra detail' : label;
    });
  }
  window.addEventListener('beforeprint', function () {
    if (shut) return;
    shut = [].filter.call(all, function (d) { return !d.open; });
    set(true);
  });
  window.addEventListener('afterprint', function () {
    (shut || []).forEach(function (d) { d.open = false; });
    shut = null;
  });
})();
