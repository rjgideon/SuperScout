/* Super Scout play engine: small, accessible learning games.
   Pages hold <section data-play="id"></section>. Files in assets/play/ register games with SS.add(id, game).
   Everything works with mouse, touch and keyboard. Best scores stay in this browser only. */
(function () {
  'use strict';
  var SS = window.SS = { games: {}, order: [] };

  // ---------- helpers ----------
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  SS.reduce = reduce;
  /* h('div.cls#id', {attrs, onclick}, children...) */
  function h(tag, attrs) {
    var m = tag.split('.'), el = document.createElement(m[0] || 'div');
    if (m.length > 1) el.className = m.slice(1).join(' ');
    var kids = [].slice.call(arguments, 2);
    if (attrs != null && (typeof attrs === 'string' || typeof attrs === 'number' || attrs.nodeType || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    for (var k in (attrs || {})) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    (function put(list) {
      list.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) put(c);
        else el.appendChild(c.nodeType ? c : document.createTextNode(c));
      });
    })(kids);
    return el;
  }
  SS.h = h;
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  SS.clear = clear;
  SS.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  /* bring something new into view if the tap that made it left it off the screen */
  SS.show = function (el) {
    setTimeout(function () {
      if (!el || !document.contains(el) || !el.scrollIntoView) return;
      var r = el.getBoundingClientRect(), H = window.innerHeight || 800, bar = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (r.top < Math.max(0, bar - 16) || r.top > H * 0.72 || (r.bottom > H && r.top > H * 0.4)) el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }, 60);
  };
  SS.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  SS.btn = function (label, fn, cls) { return h('button.btn.btn-small' + (cls ? '.' + cls : ''), { type: 'button', onclick: fn }, label); };
  SS.svg = function (html, cls) { return h('div.pl-art' + (cls ? '.' + cls : ''), { html: html }); };
  /* labelled slider: SS.slider('Speed', min, max, step, value, fmt, oninput) */
  SS.slider = function (label, min, max, step, val, fmt, cb) {
    var out = h('output.pl-out', fmt(val));
    var inp = h('input', { type: 'range', min: min, max: max, step: step, value: val, 'aria-label': label });
    inp.addEventListener('input', function () { var v = parseFloat(inp.value); out.textContent = fmt(v); inp.setAttribute('aria-valuetext', fmt(v)); cb(v); });
    inp.setAttribute('aria-valuetext', fmt(val));
    var el = h('label.pl-slider', h('span.pl-slabel', label), out, inp);
    el.input = inp;
    el.set = function (v) { inp.value = v; out.textContent = fmt(v); inp.setAttribute('aria-valuetext', fmt(v)); };
    return el;
  };

  /* Drag with mouse, pen or touch. A short press without movement still counts as a click.
     opts: ghost(el)->node, targets()->[els], over(target|null), drop(target) */
  SS.drag = function (el, opts) {
    var grab = opts.handle || el;
    grab.classList.add('pl-drag');
    grab.addEventListener('pointerdown', function (e) {
      if (e.button || el.disabled || (opts.can && !opts.can())) return;
      var sx = e.clientX, sy = e.clientY, ghost = null, cur = null, moved = false;
      function hit(x, y) {
        var t = null;
        opts.targets().forEach(function (n) {
          var r = n.getBoundingClientRect();
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) t = n;
        });
        return t;
      }
      function move(ev) {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 7) return;
        if (!moved) {
          moved = true;
          var r = el.getBoundingClientRect();
          ghost = h('div.pl-ghost');
          var c = el.cloneNode(true); c.removeAttribute('id'); ghost.appendChild(c);
          ghost.style.width = r.width + 'px';
          document.body.appendChild(ghost);
          el.classList.add('is-dragging');
        }
        ev.preventDefault();
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        var t = hit(ev.clientX, ev.clientY);
        if (t !== cur) {
          if (cur) cur.classList.remove('is-over');
          if (t) t.classList.add('is-over');
          cur = t;
        }
      }
      function end(ev) {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        if (ghost) ghost.remove();
        if (cur) cur.classList.remove('is-over');
        el.classList.remove('is-dragging');
        if (moved) {
          // swallow the click that follows a drag
          var stop = function (c) { c.stopPropagation(); c.preventDefault(); };
          el.addEventListener('click', stop, { capture: true, once: true });
          setTimeout(function () { el.removeEventListener('click', stop, { capture: true }); }, 60);
          if (cur && ev.type === 'pointerup') opts.drop(cur);
        }
      }
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
    });
  };

  // ---------- stars ----------
  function key(id) { return 'superscout:play:' + id; }
  SS.best = function (id) { try { return parseInt(localStorage.getItem(key(id)), 10) || 0; } catch (e) { return 0; } };
  function save(id, n) { try { if (n > SS.best(id)) localStorage.setItem(key(id), n); } catch (e) {} }
  function starRow(n) {
    var s = '';
    for (var i = 0; i < 3; i++) s += '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="' + (i < n ? '#F2B632' : 'none') + '" stroke="' + (i < n ? '#B9801A' : 'currentColor') + '" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    return s;
  }
  SS.starRow = starRow;
  function toStars(score, max) { var p = max ? score / max : 1; return p >= 0.9 ? 3 : p >= 0.65 ? 2 : 1; }

  // ---------- mounting ----------
  SS.add = function (id, game) { game.id = id; SS.games[id] = game; SS.order.push(id); if (started) later(); };
  // Game files load after this one, so mount again whenever a late game arrives (mounting twice is harmless)
  var started = false, wait = null;
  function later() { if (!wait) wait = setTimeout(function () { wait = null; SS.mountAll(); }, 0); }

  function mount(host) {
    var id = host.getAttribute('data-play'), g = SS.games[id];
    if (!g || host.getAttribute('data-ready')) return;
    host.setAttribute('data-ready', '1');
    host.classList.add('play');
    if (!host.id) host.id = 'play-' + id;
    var stars = h('span.pl-stars', { html: starRow(SS.best(id)), role: 'img' });
    function label() { stars.setAttribute('aria-label', 'Best score: ' + SS.best(id) + ' of 3 stars'); stars.innerHTML = starRow(SS.best(id)); }
    label();
    var body = h('div.pl-body');
    host.setAttribute('aria-label', g.title);
    clear(host);
    host.appendChild(h('div.pl-head',
      h('div', h('h3.pl-title', g.title), h('p.pl-kind', g.kind || 'Try it')),
      g.free ? null : stars));
    if (g.intro) host.appendChild(h('p.pl-intro', { html: g.intro }));
    host.appendChild(body);
    // when a tap swaps a long screen for a short one, bring the new screen back into view (mostly phones)
    body.addEventListener('click', function () {
      var was = body.offsetHeight;
      setTimeout(function () {
        var r = body.getBoundingClientRect();
        if (r.top < 0 && (r.bottom < 200 || was - r.height > 150)) body.scrollIntoView({ block: 'start' });
      }, 30);
    }, true);
    if (g.note) host.appendChild(h('p.pl-note', { html: g.note }));
    var api = {
      id: id, body: body,
      restart: function () { clear(body); g.mount(body, api); },
      /* end screen: score out of max, optional extra node or text, optional headline */
      finish: function (score, max, extra, headline, plain) {
        var n = toStars(score, max);
        save(id, n); label();
        document.dispatchEvent(new CustomEvent('ss-stars'));
        var again = SS.btn('Play again', api.restart);
        var box = h('div.pl-end', { role: 'status' },
          h('div.pl-endstars', { html: starRow(n) }),
          h('p.pl-endhead', headline || (n === 3 ? 'Excellent! You know this.' : n === 2 ? 'Good work. One more round could get you three stars.' : 'Good start. Read the tips and try again.')),
          max > 1 && !plain ? h('p', score + ' of ' + max + ' right the first time.') : null,
          typeof extra === 'string' ? h('div', { html: extra }) : extra || null,
          h('p.pl-actions', again));
        body.appendChild(box);
        again.focus({ preventScroll: true });
        SS.show(box);
        return box;
      },
      star: function (n) { save(id, n); label(); document.dispatchEvent(new CustomEvent('ss-stars')); }
    };
    g.api = api;
    g.mount(body, api);
  }
  /* Painted backdrops: the flat skies, water, ground and walls in the activity pictures become soft gradients, chosen by their fill color.
     The drawings themselves stay plain, and a browser that can't do it shows the flat color. */
  function paint() {
    if (document.getElementById('pl-paint')) return;
    var defs = '', css = '', n = 0;
    function mix(c, d, t) { return '#' + [1, 3, 5].map(function (i) { var v = Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - t) + parseInt(d.slice(i, i + 2), 16) * t); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
    function add(list, stops) { list.split(' ').forEach(function (c) {
      var id = 'pl-bg' + n++, st = stops(c); defs += '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + st.map(function (x, i) { return '<stop offset="' + (i / (st.length - 1)) + '" stop-color="' + x + '"/>'; }).join('') + '</linearGradient>';
      css += '.pl-body svg rect[fill="' + c + '" i],.pl-body svg path[fill="' + c + '" i]{fill:url(#' + id + ') ' + c + '}'; }); }
    add('#DCEBF5 #CDE7F5 #CFE6F2 #BFE0F5 #E4F1F9', function () { return ['#B4D8EC', '#E3EFEC', '#FBEFD2']; });
    add('#5B9BC8 #8CC3E2 #6DB3D3', function (c) { return [mix(c, '#FFFFFF', .16), mix(c, '#1F5A86', .2)]; });
    add('#E9E3D3 #EFE8DA #FFF7E3 #F4EFE0', function (c) { return [mix(c, '#FFF6DF', .6), mix(c, '#D9BE86', .4)]; });
    add('#8FBB74 #BFD8B8 #B9CF9A #8DBB6C #CFE0A0 #8FAE74 #8DB08A #A9C79C #6D8F68 #8FB86F #6F9A55 #B9D3BE #6E9E63 #7F9A92 #C9B48A #D9C7A3 #C9B99A #D9BE8E #6B5A41 #A88A5E #EBD6A4 #EBDCB2', function (c) { return [mix(c, '#FFF0C0', .22), mix(c, '#3F4A20', .16)]; });
    var box = document.createElement('div'); box.id = 'pl-paint'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    box.innerHTML = '<svg width="0" height="0" focusable="false"><defs>' + defs + '</defs></svg>'; document.body.appendChild(box);
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  }
  SS.mountAll = function (root) { if (document.body) paint(); [].forEach.call((root || document).querySelectorAll('[data-play]'), mount); };
  function start() { started = true; SS.mountAll(); }
  if (document.readyState === 'complete') setTimeout(start, 0);
  else {
    document.addEventListener('DOMContentLoaded', start);
    window.addEventListener('load', function () {
      start();
      // a link straight to an activity: the page grew while it loaded, so line it up again
      var t = /^#play-/.test(location.hash) && document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView({ block: 'start' });
    });
  }

  function dots(n) {
    var el = h('div.pl-dots', { 'aria-hidden': 'true' });
    for (var i = 0; i < n; i++) el.appendChild(h('span'));
    el.mark = function (i, ok) { el.children[i].className = ok ? 'ok' : 'no'; };
    el.now = function (i) { [].forEach.call(el.children, function (c, j) { c.classList.toggle('now', j === i); }); };
    return el;
  }
  SS.dots = dots;
  function feedback() {
    var el = h('div.pl-fb', { 'aria-live': 'polite' });
    el.say = function (ok, html) {
      el.className = 'pl-fb ' + (ok === true ? 'good' : ok === false ? 'bad' : 'info');
      el.innerHTML = (ok === true ? '<strong>Yes!</strong> ' : ok === false ? '<strong>Not quite.</strong> ' : '') + html;
    };
    el.reset = function () { el.className = 'pl-fb'; el.innerHTML = ''; };
    return el;
  }
  SS.feedback = feedback;

  // ---------- engine: sort cards into bins ----------
  /* {title,intro,bins:[{id,label,hint}],cards:[{t,bin:'id'|['id'],why}],take:n} */
  SS.sort = function (o) {
    o.kind = o.kind || 'Sort it';
    o.mount = function (body, api) {
      var deck = SS.shuffle(o.cards).slice(0, o.take || 99), i = 0, score = 0, locked = false, missed = [];
      var d = dots(deck.length), card = h('div.pl-card', { tabindex: '-1' }), fb = feedback();
      var nextB = SS.btn('Next card', function () { i++; show(); });
      nextB.hidden = true;
      var bins = h('div.pl-bins.n' + o.bins.length, o.bins.map(function (b, n) {
        var el = h('button.pl-bin', { type: 'button', 'data-bin': b.id, onclick: function () { choose(b.id, el); } },
          h('span.pl-key', { 'aria-hidden': 'true' }, String(n + 1)), h('strong', b.label), b.hint ? h('span.pl-binhint', b.hint) : null);
        return el;
      }));
      function els() { return [].slice.call(bins.children); }
      function show() {
        if (i >= deck.length) {
          clear(body);
          var rev = missed.length ? h('div', h('p', h('strong', 'Worth another look')), h('ul', missed.map(function (m) { return h('li', { html: '<strong>' + m.t + '</strong> ' + m.why }); }))) : null;
          api.finish(score, deck.length, rev); return;
        }
        locked = false; fb.reset(); nextB.hidden = true; d.now(i);
        card.innerHTML = '<span>' + deck[i].t + '</span>'; card.className = 'pl-card pl-drag';
        els().forEach(function (b) { b.disabled = false; b.classList.remove('right', 'wrong'); });
        if (i) els()[0].focus({ preventScroll: true });
      }
      function choose(id, el) {
        if (locked) return;
        locked = true;
        var c = deck[i], want = [].concat(c.bin), ok = want.indexOf(id) >= 0;
        if (ok) score++; else missed.push(c);
        d.mark(i, ok);
        els().forEach(function (b) { b.disabled = true; if (want.indexOf(b.getAttribute('data-bin')) >= 0) b.classList.add('right'); });
        if (!ok) el.classList.add('wrong');
        card.classList.add(ok ? 'ok' : 'no');
        fb.say(ok, c.why);
        nextB.textContent = i === deck.length - 1 ? 'See how you did' : 'Next card';
        nextB.hidden = false; nextB.focus({ preventScroll: true });
      }
      SS.drag(card, { can: function () { return !locked; }, targets: els, drop: function (t) { choose(t.getAttribute('data-bin'), t); } });
      body.onkeydown = function (e) { var n = parseInt(e.key, 10); if (!locked && n >= 1 && n <= o.bins.length) { e.preventDefault(); choose(o.bins[n - 1].id, bins.children[n - 1]); } };
      body.appendChild(d); body.appendChild(card);
      body.appendChild(h('p.pl-how', 'Drag the card, or tap a box.'));
      body.appendChild(bins); body.appendChild(fb); body.appendChild(h('p.pl-actions', nextB));
      show();
    };
    return o;
  };

  // ---------- engine: put steps in order ----------
  /* {title,intro,steps:[{t,why}] in the right order} */
  SS.sequence = function (o) {
    o.kind = o.kind || 'Put it in order';
    o.mount = function (body, api) {
      var n = o.steps.length, order, tries = 0;
      do { order = SS.shuffle(o.steps.map(function (_, i) { return i; })); } while (n > 2 && order.every(function (v, i) { return v === i; }));
      var list = h('ol.pl-seq'), fb = feedback();
      var check = SS.btn('Check my order', function () {
        tries++;
        var good = 0;
        [].forEach.call(list.children, function (li, i) {
          var ok = order[i] === i; if (ok) good++;
          li.classList.toggle('ok', ok); li.classList.toggle('no', !ok);
        });
        if (good === n) {
          var pts = Math.max(0, 4 - tries);
          clear(body);
          api.finish(pts >= 3 ? 10 : pts === 2 ? 7 : 1, 10, h('ol.pl-recap', o.steps.map(function (s) { return h('li', { html: '<strong>' + s.t + '</strong>' + (s.why ? ' ' + s.why : '') }); })), tries === 1 ? 'Right on the first check!' : 'You got it in ' + tries + ' checks.', true);
        } else fb.say(null, good + ' of ' + n + ' are in the right spot. Move the ones without a check mark, then check again.');
      });
      function move(from, to, focus) {
        if (to < 0 || to >= n) return;
        order.splice(to, 0, order.splice(from, 1)[0]); draw();
        if (focus) { var b = list.children[to].querySelector(focus); if (b.disabled) b = list.children[to].querySelector('button:not([disabled])'); b.focus(); }
      }
      function draw() {
        clear(list);
        order.forEach(function (s, i) {
          var grip = h('span.pl-grip', { 'aria-hidden': 'true' }), li = h('li.pl-row', grip,
            h('span.pl-rowt', { html: o.steps[s].t }),
            h('span.pl-moves',
              h('button.up', { type: 'button', 'aria-label': 'Move up', disabled: i === 0, onclick: function () { move(i, i - 1, '.up'); } }),
              h('button.down', { type: 'button', 'aria-label': 'Move down', disabled: i === n - 1, onclick: function () { move(i, i + 1, '.down'); } })));
          SS.drag(li, {
            handle: grip,
            targets: function () { return [].slice.call(list.children); },
            drop: function (t) { move(i, [].indexOf.call(list.children, t)); }
          });
          list.appendChild(li);
        });
      }
      draw();
      body.appendChild(h('p.pl-how', 'Use the arrows, or drag a step by its dots to the spot where it belongs.'));
      body.appendChild(list); body.appendChild(fb); body.appendChild(h('p.pl-actions', check));
    };
    return o;
  };

  // ---------- engine: matching pairs ----------
  /* {title,intro,left:'Heading',right:'Heading',pairs:[[a,b,why]],take:n}  a may hold SVG */
  SS.match = function (o) {
    o.kind = o.kind || 'Match it';
    o.mount = function (body, api) {
      var pairs = SS.shuffle(o.pairs).slice(0, o.take || 6), pick = null, done = 0, miss = 0, bad = {};
      var fb = feedback();
      function col(side, cls) {
        return h('div.pl-col.' + cls, h('p.pl-colh', side ? o.right || 'Meaning' : o.left || 'Term'), SS.shuffle(pairs.map(function (_, i) { return i; })).map(function (i) {
          var b = h('button.pl-tile', { type: 'button', 'data-i': i, 'data-side': side, 'aria-pressed': 'false', html: pairs[i][side], onclick: function () { tap(b); } });
          SS.drag(b, { targets: function () { return [].filter.call(grid.querySelectorAll('.pl-tile:not(:disabled)'), function (x) { return x.getAttribute('data-side') !== String(side); }); }, drop: function (t) { pick = b; tap(t); } });
          return b;
        }));
      }
      var grid = h('div.pl-match', col(0, 'l'), col(1, 'r'));
      function unpick() { if (pick) { pick.classList.remove('picked'); pick.setAttribute('aria-pressed', 'false'); } pick = null; }
      function tap(b) {
        if (!pick || pick.getAttribute('data-side') === b.getAttribute('data-side')) {
          var same = pick === b; unpick(); if (same) return;
          pick = b; b.classList.add('picked'); b.setAttribute('aria-pressed', 'true'); return;
        }
        var a = pick, i = +a.getAttribute('data-i'), j = +b.getAttribute('data-i'); unpick();
        if (i === j || pairs[i][0] === pairs[j][0] || pairs[i][1] === pairs[j][1]) {
          done++; [a, b].forEach(function (x) { x.disabled = true; x.classList.add('ok'); x.style.order = done - pairs.length; });
          fb.say(true, pairs[i][2] || 'That is a match.');
          if (done === pairs.length) {
            var right = pairs.length - Object.keys(bad).length;
            clear(body);
            api.finish(right, pairs.length, h('ul.pl-recap', pairs.map(function (p) { return h('li', { html: '<strong>' + p[0] + '</strong> ' + p[1] }); })));
          }
        } else {
          miss++; bad[+a.getAttribute('data-i')] = 1;
          [a, b].forEach(function (x) { x.classList.add('shake'); setTimeout(function () { x.classList.remove('shake'); }, 450); });
          fb.say(false, 'Those two don\u2019t go together. Try another pair.');
        }
      }
      body.appendChild(h('p.pl-how', 'Tap one on each side, or drag one onto its match.'));
      body.appendChild(grid); body.appendChild(fb);
    };
    return o;
  };

  // ---------- engine: rebuild a text from word tiles ----------
  /* {title,intro,lines:['On my [honor] I will ...'],extra:['decoy']} words in [brackets] are gaps */
  SS.words = function (o) {
    o.kind = o.kind || 'Fill the gaps';
    o.mount = function (body, api) {
      var gaps = [], at = 0, miss = 0, fb = feedback();
      var text = h('div.pl-text', o.lines.map(function (ln) {
        return h('p', ln.split(/(\[[^\]]+\])/).map(function (s) {
          if (s[0] !== '[') return s;
          var g = h('span.pl-gap', '\u00a0'); g.word = s.slice(1, -1); gaps.push(g); return g;
        }));
      }));
      var bank = h('div.pl-bank', SS.shuffle(gaps.map(function (g) { return g.word; }).concat(o.extra || [])).map(function (w) {
        var b = h('button.pl-chip', { type: 'button', onclick: function () {
          if (gaps[at].word === w) {
            gaps[at].textContent = w; gaps[at].classList.add('ok'); gaps[at].classList.remove('now'); b.remove(); at++;
            if (at === gaps.length) { bank.remove(); fb.reset(); api.finish(Math.max(0, gaps.length - miss), gaps.length, null); }
            else { gaps[at].classList.add('now'); fb.reset(); var f = bank.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
          } else { miss++; b.classList.add('shake'); setTimeout(function () { b.classList.remove('shake'); }, 450); fb.say(false, 'Read the line out loud and listen for what comes next.'); }
        } }, w);
        return b;
      }));
      gaps[0].classList.add('now');
      body.appendChild(h('p.pl-how', 'Tap the word that belongs in the highlighted gap.'));
      body.appendChild(text); body.appendChild(bank); body.appendChild(fb);
    };
    return o;
  };

  // ---------- engine: find things in a picture ----------
  /* {title,intro,art:svgString,w,h,spots:[{x,y,r,name,why,ok:true|false}]}  ok:true = a problem to find */
  SS.spot = function (o) {
    o.kind = o.kind || 'Spot it';
    o.mount = function (body, api) {
      var want = o.spots.filter(function (s) { return s.ok; }).length, got = 0, wrong = 0, fb = feedback();
      var count = h('p.pl-count', { 'aria-live': 'polite' }), list = h('ul.pl-found');
      function tally() { count.textContent = 'Found ' + got + ' of ' + want; }
      var layer = h('div.pl-scene', SS.svg(o.art));
      o.spots.forEach(function (s) {
        var b = h('button.pl-hot', { type: 'button', 'aria-label': s.name, style: { left: (s.x - s.r) / o.w * 100 + '%', top: (s.y - s.r) / o.h * 100 + '%', width: s.r * 2 / o.w * 100 + '%', height: s.r * 2 / o.h * 100 + '%' }, onclick: function () {
          if (b.classList.contains('hit') || b.classList.contains('fine')) { fb.say(null, '<strong>' + s.name + ':</strong> ' + s.why); return; }
          if (s.ok) {
            got++; b.classList.add('hit'); fb.say(true, '<strong>' + s.name + '.</strong> ' + s.why);
            list.appendChild(h('li', { html: '<strong>' + s.name + ':</strong> ' + s.why })); tally();
            if (got === want) { api.finish(Math.max(0, want - wrong), want, null, 'You found them all.'); [].forEach.call(layer.querySelectorAll('button'), function (x) { x.disabled = true; }); }
          } else { wrong++; b.classList.add('fine'); fb.say(null, '<strong>' + s.name + ' is fine.</strong> ' + s.why); }
        } });
        layer.appendChild(b);
      });
      tally();
      body.appendChild(count); body.appendChild(layer); body.appendChild(fb); body.appendChild(list);
      body.appendChild(h('p.pl-actions', SS.btn('Give me a hint', function () {
        var left = o.spots.filter(function (s, i) { return s.ok && !layer.querySelectorAll('.pl-hot')[i].classList.contains('hit'); })[0];
        if (left) { var el = layer.querySelectorAll('.pl-hot')[o.spots.indexOf(left)]; el.classList.add('hint'); setTimeout(function () { el.classList.remove('hint'); }, 1800); }
      }, 'btn-outline')));
    };
    return o;
  };

  // ---------- engine: choose-your-path story ----------
  /* {title,intro,meters:[{id,label,start}],start:'a',nodes:{a:{art,text,choices:[{t,to,fb,ok,set:{id:+/-n}}]},end:{end:true,win:true,text}}} */
  SS.story = function (o) {
    o.kind = o.kind || 'Choose your path';
    o.mount = function (body, api) {
      var good = 0, all = 0, m = {}, log = [];
      (o.meters || []).forEach(function (x) { m[x.id] = x.start == null ? 80 : x.start; });
      var bars = h('div.pl-meters'), stage = h('div.pl-stage', { tabindex: '-1' });
      function draw() {
        clear(bars);
        (o.meters || []).forEach(function (x) {
          var v = SS.clamp(m[x.id], 0, 100);
          bars.appendChild(h('div.pl-meter', h('span', x.label), h('div.pl-mbar', { role: 'img', 'aria-label': x.label + ' ' + v + ' out of 100' }, h('i', { style: { width: v + '%' }, 'class': v < 35 ? 'low' : '' }))));
        });
      }
      function go(id) {
        var n = o.nodes[id]; clear(stage);
        if (n.art) stage.appendChild(SS.svg(n.art));
        if (n.head) stage.appendChild(h('p.pl-nodeh', n.head));
        stage.appendChild(h('p.pl-story', { html: n.text }));
        if (n.end) {
          api.finish(good, all, log.length ? h('details.pl-log', h('summary', 'Look back at your choices'), h('ul', log.map(function (l) { return h('li', { html: l }); }))) : null, n.headline || (n.win ? 'You made it.' : 'That one went wrong. Try a different path.'));
          return;
        }
        var fb = feedback(), box = h('div.pl-choices', SS.shuffle(n.choices).map(function (c) {
          var b = h('button.pl-choice', { type: 'button', onclick: function () {
            if (box.done) return;
            if (!b.tried) {
              b.tried = true;
              for (var k in (c.set || {})) m[k] = SS.clamp(m[k] + c.set[k], 0, 100);
              draw();
            }
            if (!box.first) { box.first = true; all++; if (c.ok) good++; log.push((c.ok ? 'Good call: ' : 'Rethink: ') + '<strong>' + c.t + '</strong> ' + c.fb); }
            b.classList.add(c.ok ? 'ok' : 'no'); fb.say(c.ok ? true : false, c.fb);
            if (c.to) { box.done = true; [].forEach.call(box.children, function (x) { x.disabled = true; }); var nb = SS.btn('Continue', function () { go(c.to); stage.focus({ preventScroll: true }); }); stage.appendChild(h('p.pl-actions', nb)); nb.focus({ preventScroll: true }); }
          } }, c.t);
          return b;
        }));
        stage.appendChild(box); stage.appendChild(fb);
      }
      draw(); if (o.meters) body.appendChild(bars); body.appendChild(stage); go(o.start || 'start');
    };
    return o;
  };

  // ---------- engine: hands-on care simulation ----------
  /* {title,intro,tools:{id:{label,icon}},scenes:[{id,name,title,story,art(done)->svg,tools:[ids],
      steps:[{need:'tool'|['a','b'],ask,say}],no:{tool:'why not'},early:{tool:'why later'},after,src}]} */
  SS.sim = function (o) {
    o.kind = o.kind || 'Simulation';
    o.mount = function (body, api) {
      var results = {}, tabs = h('div.pl-tabs', { role: 'group', 'aria-label': 'Choose a case' }), stage = h('div');
      var warn = h('p.pl-safety', { html: o.safety || 'Practice only. This doesn\u2019t replace hands-on first aid training. In a real emergency, call <strong>911</strong> and get an adult.' });
      function paintTabs(cur) {
        clear(tabs);
        o.scenes.forEach(function (s, i) {
          tabs.appendChild(h('button.pl-tab' + (results[i] ? '.done' : ''), { type: 'button', 'aria-pressed': i === cur ? 'true' : 'false', onclick: function () { run(i); } }, (results[i] ? '\u2713 ' : '') + s.name));
        });
      }
      function run(i) {
        paintTabs(i); clear(stage);
        var s = o.scenes[i], at = 0, slips = 0, hurt = 0, done = {}, got = {};
        var art = h('div.pl-patient', { 'aria-hidden': 'true' }), fb = feedback(), ask = h('p.pl-ask');
        var steps = h('ol.pl-steps', { 'aria-label': 'Steps done' });
        var bar = h('i'), barBox = h('div.pl-meter', h('span', 'Care quality'), h('div.pl-mbar', { role: 'img' }, bar));
        function meter() { var v = Math.max(5, 100 - hurt * 14); bar.style.width = v + '%'; bar.className = v < 40 ? 'low' : ''; bar.parentNode.setAttribute('aria-label', 'Care quality ' + v + ' percent'); }
        function draw() { art.innerHTML = s.art(done, at); }
        function needs() { return [].concat(s.steps[at].need).filter(function (n) { return !got[n]; }); }
        function prompt() { ask.textContent = s.steps[at].ask || 'What do you do next?'; }
        function use(id, btn) {
          if (at >= s.steps.length) return;
          var st = s.steps[at], T = o.tools[id];
          if (needs().indexOf(id) >= 0) {
            got[id] = done[id] = true; btn.classList.add('used');
            art.classList.remove('oops'); art.classList.add('nice'); setTimeout(function () { art.classList.remove('nice'); }, 500);
            if (needs().length) { draw(); fb.say(true, 'Good. ' + (st.mid || 'There is one more thing to do at this step.')); return; }
            steps.appendChild(h('li', { html: '<strong>' + (st.name || T.label) + '.</strong> ' + st.say }));
            fb.say(true, st.say); at++; got = {}; draw();
            if (at < s.steps.length) prompt(); else finish();
            return;
          }
          slips++;
          var later = s.steps.slice(at + 1).some(function (x) { return [].concat(x.need).indexOf(id) >= 0; });
          var why = (s.no || {})[id];
          if (later && !why) fb.say(null, '<strong>Right idea, but not yet.</strong> ' + ((s.early || {})[id] || 'Something else comes first.'));
          else if (done[id] && !why) { slips--; fb.say(null, 'You already did that. What comes next?'); }
          else { hurt++; meter(); art.classList.add('oops'); setTimeout(function () { art.classList.remove('oops'); }, 500); fb.say(false, why || (T.no || 'That won\u2019t help with this problem.')); }
        }
        function finish() {
          var total = s.steps.reduce(function (a, x) { return a + [].concat(x.need).length; }, 0);
          results[i] = { ok: Math.max(0, total - slips), of: total };
          paintTabs(i); ask.textContent = 'Case closed.'; tray.remove(); hint.remove();
          stage.appendChild(h('div.pl-end', { role: 'status' },
            h('p.pl-endhead', slips === 0 ? 'Perfect care, no wrong moves.' : slips < 3 ? 'Well done. ' + slips + ' slip' + (slips > 1 ? 's' : '') + ' along the way.' : 'You got there. Try it again and see if you can do it with fewer slips.'),
            s.after ? h('p', { html: s.after }) : null,
            s.src ? h('p.pl-src', { html: 'Checked against: ' + s.src }) : null,
            h('p.pl-actions', SS.btn('Do this case again', function () { run(i); }, 'btn-outline'), nextOpen(i))));
          var ids = Object.keys(results), ok = 0, of = 0;
          ids.forEach(function (k) { ok += results[k].ok; of += results[k].of; });
          var part = ids.length / o.scenes.length;
          api.star(part < 0.5 ? 1 : part < 1 ? Math.min(2, toStars(ok, of)) : toStars(ok, of));
        }
        function nextOpen(i) {
          for (var k = 1; k < o.scenes.length; k++) { var j = (i + k) % o.scenes.length; if (!results[j]) return SS.btn('Next case: ' + o.scenes[j].name, function () { run(j); }); }
          return o.scenes.length > 1 ? h('strong', 'All cases done!') : null;
        }
        var tray = h('div.pl-tray', { 'aria-label': 'Things you can use' }, SS.shuffle(s.tools).map(function (id) {
          var T = o.tools[id], b = h('button.pl-tool', { type: 'button', 'data-t': id, onclick: function () { use(id, b); } }, h('span.pl-ico', { html: T.icon, 'aria-hidden': 'true' }), h('span', T.label));
          SS.drag(b, { targets: function () { return [art]; }, drop: function () { use(id, b); } });
          return b;
        }));
        var hint = h('button.pl-hintb', { type: 'button', onclick: function () { slips++; var n = needs()[0]; [].forEach.call(tray.children, function (b) { if (b.getAttribute('data-t') === n) { b.classList.add('hint'); setTimeout(function () { b.classList.remove('hint'); }, 1800); } }); fb.say(null, 'Look for: <strong>' + o.tools[n].label + '</strong>.'); } }, 'Need a hint?');
        draw(); meter(); prompt();
        stage.appendChild(h('div.pl-sim',
          h('div.pl-simart', art, barBox),
          h('div.pl-simtext', h('p.pl-nodeh', s.title || s.name), h('p', { html: s.story }), steps, ask, fb)));
        stage.appendChild(h('p.pl-how', 'Drag something onto the picture, or tap it.')); stage.appendChild(tray); stage.appendChild(hint);
      }
      if (o.scenes.length > 1) body.appendChild(tabs);
      body.appendChild(stage); body.appendChild(warn); run(0);
    };
    return o;
  };

  // ---------- engine: quick quiz ----------
  /* {title,intro,qs:[{q,art,a:[..first is right..],why}],take:n} */
  SS.quiz = function (o) {
    o.kind = o.kind || 'Quick quiz';
    o.mount = function (body, api) {
      var qs = SS.shuffle(o.qs).slice(0, o.take || 99), i = 0, score = 0, d = dots(qs.length), stage = h('div');
      function show() {
        clear(stage); if (i >= qs.length) { clear(body); api.finish(score, qs.length); return; }
        d.now(i);
        var q = qs[i], fb = feedback(), box = h('div.pl-choices', SS.shuffle(q.a.map(function (_, k) { return k; })).map(function (k) {
          var b = h('button.pl-choice', { type: 'button', html: q.a[k], onclick: function () {
            [].forEach.call(box.children, function (x) { x.disabled = true; if (x.k === 0) x.classList.add('ok'); });
            if (k) b.classList.add('no'); else score++;
            d.mark(i, !k); fb.say(!k, q.why);
            var n = SS.btn(i === qs.length - 1 ? 'See how you did' : 'Next', function () { i++; show(); }); stage.appendChild(h('p.pl-actions', n)); n.focus({ preventScroll: true });
          } });
          b.k = k; return b;
        }));
        if (q.art) stage.appendChild(SS.svg(q.art, 'pl-qart'));
        stage.appendChild(h('p.pl-q', { html: q.q })); stage.appendChild(box); stage.appendChild(fb);
      }
      body.appendChild(d); body.appendChild(stage); show();
    };
    return o;
  };

  /* custom game: {title,kind,intro,mount(body,api)} */
  SS.custom = function (o) { return o; };
})();
