/* Super Scout Study Guides: filters, search and saved progress.
   Progress is stored only in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  'use strict';

  // ---- Home page: filter chips and search ----
  var chips = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-card]');
  var search = document.getElementById('badge-search');
  var empty = document.getElementById('no-results'), count = document.getElementById('badge-count'), clear = document.getElementById('badge-clear');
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
    if (empty) empty.hidden = shown > 0;
    // guides that are only planned have no link, so they don't count
    var links = 0, total = 0;
    cards.forEach(function (card) { if (card.querySelector('.card-link')) { total++; if (!card.hidden) links++; } });
    var any = !!q || current !== 'all';
    if (count) count.textContent = any ? links + ' of ' + total + ' guides' : 'All ' + total + ' guides';
    if (clear) clear.hidden = !any;
  }

  if (clear) clear.addEventListener('click', function () { search.value = ''; chips[0].click(); search.focus({ preventScroll: true }); });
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

  // Investigate boxes: what a Scout types in a fill-in table stays in this browser
  document.querySelectorAll('input[data-dig]').forEach(function (inp) {
    var k = storeKey('dig:' + inp.getAttribute('data-dig'));
    try { inp.value = localStorage.getItem(k) || ''; } catch (e) {}
    inp.addEventListener('input', function () { try { inp.value ? localStorage.setItem(k, inp.value) : localStorage.removeItem(k); } catch (e) {} });
  });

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

/* Contents: say which requirement is on screen, and on phones close the list after a choice */
(function () {
  'use strict';
  var toc = document.querySelector('.toc');
  if (!toc) return;
  var box = toc.querySelector('details'), now = toc.querySelector('[data-toc-now]'), first = now.textContent;
  var phone = window.matchMedia('(max-width:979px)'), at = null, waiting = false;
  var links = [].map.call(toc.querySelectorAll('a[href^="#"]'), function (a) { return { a: a, to: document.getElementById(a.getAttribute('href').slice(1)) }; }).filter(function (x) { return x.to; });

  function look() {
    waiting = false;
    var hit = null;
    links.forEach(function (x) { if (x.to.getBoundingClientRect().top < 140) hit = x; });
    if (hit === at) return;
    if (at) at.a.removeAttribute('aria-current');
    at = hit;
    if (at) at.a.setAttribute('aria-current', 'true');
    now.textContent = at ? [].map.call(at.a.children.length ? at.a.children : [at.a], function (e) { return e.textContent; }).join('. ') : first;
  }
  function soon() { if (!waiting) { waiting = true; requestAnimationFrame(look); } }
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon);
  look();

  phone.addEventListener('change', function () { box.open = !phone.matches; });
  toc.addEventListener('click', function (e) { if (phone.matches && e.target.closest('a')) box.open = false; });
  document.addEventListener('click', function (e) { if (phone.matches && box.open && !toc.contains(e.target)) box.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && phone.matches && box.open) { box.open = false; box.querySelector('summary').focus(); } });
})();
