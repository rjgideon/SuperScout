/* The Activities page: search, time, topic and (on the UK page) section filters, and stars.
   Filters live in the page address after the #, so Back and shared links keep them. Nothing is saved or sent. */
(function () {
  'use strict';
  var h = SS.h, $ = function (id) { return document.getElementById(id); };
  var all = JSON.parse($('act-data').textContent), data = all.activities, ids = Object.keys(data);
  var search = $('act-search'), select = $('act-topic'), out = $('act-results'), count = $('act-count'), clear = $('act-clear');
  var KEYS = ['section', 'topic', 'time', 'q'], on = blank(), names = {};
  var spell = all.spell || {}; /* the UK page: American spellings a visitor types, and the British ones its guides use */
  function blank() { return { q: '', time: '', topic: '', section: '' }; }
  function copy(f) { var c = blank(); KEYS.forEach(function (k) { c[k] = f[k]; }); return c; }
  [].forEach.call(select.options, function (o) { names[o.value] = o.textContent; });

  // ---- stars ----
  function stars(el) { var n = SS.best(el.getAttribute('data-stars')); el.innerHTML = SS.starRow(n); el.setAttribute('role', 'img'); el.setAttribute('aria-label', n + ' of 3 stars'); }
  function allStars() {
    document.querySelectorAll('[data-stars]').forEach(stars);
    document.querySelector('[data-star-total]').textContent = ids.reduce(function (a, id) { return a + SS.best(id); }, 0) + ' of ' + ids.length * 3 + ' stars';
  }

  // ---- matching ----
  /* the same cleanup as plain() in tools/catalog.py */
  function words(s) { return s.toLowerCase().replace(/[\u2019']/g, '').match(/[a-z0-9]+/g) || []; }
  /* what can be searched, best first: title, topics, what is inside, then guides and words it uses a lot */
  ids.forEach(function (id) {
    var a = data[id], text = '';
    a.find = [a.t, a.p.map(function (p) { return all.topics[p]; }).join(' '), a.w, [a.k, a.o].concat(a.g.map(function (g) { return g[1]; })).join(' ')].map(function (s) { return (text += ' ' + words(s).join(' ')) + ' '; });
  });
  /* knots finds knot, swimming finds swim, and a short word that exists as it is (ice, AI) doesn't find longer ones */
  function stem(t) {
    if (t.length < 4) return ids.some(function (id) { return data[id].find[3].indexOf(' ' + t + ' ') >= 0; }) ? t + ' ' : t;
    var s = t.replace(/([^s])s$/, '$1'), g = s.replace(/ing$/, '').replace(/([bdgmnprt])\1$/, '$1');
    return s !== t || g.length < 3 || !/[aeiouy]/.test(g) ? s : s.length > 5 ? g.replace(/e$/, '') : g;
  }
  /* which of the four places all the words are found in: 0 is the title, -1 is nowhere */
  function rank(a, terms) {
    for (var i = 0; i < 4; i++) if (terms.every(function (t) { return a.find[i].indexOf(' ' + t) >= 0; })) return i;
    return -1;
  }
  function find(f) {
    var terms = words(f.q).map(function (w) { return stem(spell[w] || w); }), t = f.time.split('-'), at = {};
    return ids.filter(function (id) {
      var a = data[id];
      return (!f.section || (a.s || []).indexOf(f.section) >= 0) && (!f.topic || a.p.indexOf(f.topic) >= 0) && (!f.time || (a.m >= +t[0] && a.m <= +t[1])) && (at[id] = rank(a, terms)) >= 0;
    }).sort(function (x, y) { return at[x] - at[y] || data[x].m - data[y].m || ids.indexOf(x) - ids.indexOf(y); });
  }

  // ---- showing ----
  function many(n) { return n + (n === 1 ? ' activity' : ' activities'); }
  function row(id) {
    var a = data[id], s = h('span.act-stars', { 'data-stars': id }); stars(s);
    return h('li', h('a', { href: a.g[0][0] + '#play-' + id }, a.t), h('span.act-kind', 'About ' + a.m + ' min \u00b7 ' + a.k + ' \u00b7 ' + a.g.map(function (g) { return g[1]; }).join(', ')), s);
  }
  /* nothing matched: offer to drop one filter, and say what that would find */
  function none() {
    var ways = [['section', 'in all sections'], ['time', 'at any length'], ['topic', 'in all topics'], ['q', 'without the search words']].map(function (w) {
      var f = copy(on); if (!f[w[0]]) return null; f[w[0]] = '';
      var n = find(f).length;
      return n && (f.q || f.time || f.topic || f.section) ? SS.btn('Show ' + many(n) + ' ' + w[1], function () { set(f); search.focus({ preventScroll: true }); }, 'btn-outline') : null;
    }).filter(Boolean);
    return h('div.find-none', h('p', ways.length ? 'Nothing here fits all of that. Try one of these:' : 'No activity uses those words. Try a shorter or simpler word, or pick a topic instead.'), ways.length ? h('p.meta', ways) : null);
  }
  function draw() {
    var any = !!(words(on.q).length || on.time || on.topic || on.section), got = any ? find(on) : ids;
    document.querySelectorAll('[data-time]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-time') === on.time)); });
    document.querySelectorAll('[data-topic]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-topic') === on.topic)); });
    document.querySelectorAll('[data-section]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-section') === on.section)); });
    select.value = on.topic;
    count.textContent = any ? (got.length ? many(got.length) + (got.length === 1 ? ' fits' : ' fit') : 'No activities fit') : 'All ' + many(ids.length) + ', by guide';
    clear.hidden = !any; out.hidden = !any; SS.clear(out);
    if (any) out.appendChild(got.length ? h('div.act', h('ul', got.map(row))) : none());
    document.querySelectorAll('.by-guide').forEach(function (s) { s.hidden = any; });
  }
  function set(f, typed) {
    on = f; if (!typed) search.value = on.q; draw();
    var hash = KEYS.filter(function (k) { return on[k]; }).map(function (k) { return k + '=' + encodeURIComponent(on[k]); }).join('&');
    history.replaceState(null, '', location.pathname + location.search + (hash ? '#' + hash : ''));
  }
  function change(k, v, typed) { var f = copy(on); f[k] = v; set(f, typed); }
  function fromAddress() {
    var f = blank();
    location.hash.slice(1).split('&').forEach(function (p) { var i = p.indexOf('='), k = p.slice(0, i); if (i > 0 && k in f) { try { f[k] = decodeURIComponent(p.slice(i + 1)); } catch (e) {} } });
    if (!(f.topic in names)) f.topic = '';
    if (!document.querySelector('[data-time="' + f.time.replace(/[^\d-]/g, '') + '"]')) f.time = '';
    if (!document.querySelector('[data-section="' + f.section.replace(/[^a-z]/g, '') + '"]')) f.section = '';
    on = f; search.value = f.q; draw();
  }

  document.querySelectorAll('[data-time],[data-topic],[data-section]').forEach(function (b) {
    var k = b.hasAttribute('data-time') ? 'time' : b.hasAttribute('data-section') ? 'section' : 'topic';
    b.addEventListener('click', function () { change(k, b.getAttribute('data-' + k)); });
  });
  select.addEventListener('change', function () { change('topic', select.value); });
  search.addEventListener('input', function () { change('q', search.value.trim(), true); });
  search.form.addEventListener('submit', function (e) { e.preventDefault(); search.blur(); SS.show(count); });
  clear.addEventListener('click', function () { set(blank()); search.focus({ preventScroll: true }); });
  window.addEventListener('hashchange', fromAddress);
  window.addEventListener('pageshow', function (e) { if (e.persisted) allStars(); });
  $('find').hidden = false;
  allStars(); fromAddress();
})();
