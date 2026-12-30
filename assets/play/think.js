/* Super Scout thinking engines: pack it, decide it, place it, investigate it, look it up.
   Load with "// needs: think.js" on the first line of a game file. */
(function () {
  'use strict';
  var h = SS.h;
  function say(x, a, b) { return typeof x === 'function' ? x(a, b) : x; }
  function stars(n) { return n >= 3 ? 1 : n === 2 ? 0.7 : 0.3; }
  function signed(n) { return (n > 0 ? '+' : '\u2212') + Math.abs(n); }

  // ---------- engine: pack under limits, then find out what you needed ----------
  /* {title,intro,limits:[{id,label,max,unit}],items:[{id,t,hint,uses:{limitId:n},dud:'why it was a poor pick'}],
      go:'Head out',events:[{t,need:['id'|['id','id2'] any one of these, ...],ok,bad}]}  need: [] means it happens to everyone */
  SS.pack = function (o) {
    o.kind = o.kind || 'Plan it, then live with it';
    o.mount = function (body, api, keep) {
      var on = {}, runs = 0;
      (keep || []).forEach(function (k) { on[k] = true; });
      function used(l) { return Math.round(o.items.reduce(function (a, x) { return a + (on[x.id] ? (x.uses || {})[l.id] || 0 : 0); }, 0) * 10) / 10; }
      function amount(l, n) { return l.unit === '$' ? '$' + n : n + ' ' + l.unit; }
      function plan() {
        SS.clear(body);
        var bars = h('div.pl-meters'), msg = h('p.pl-how', { 'aria-live': 'polite' }), go = SS.btn(o.go || 'Head out', function () { runs++; live(); });
        function draw() {
          SS.clear(bars); var over = null, n = 0;
          o.limits.forEach(function (l) {
            var u = used(l), p = u / l.max * 100; if (u > l.max) over = l;
            bars.appendChild(h('div.pl-meter', h('span', l.label + ': ' + amount(l, u) + ' of ' + amount(l, l.max)), h('div.pl-mbar', { role: 'img', 'aria-label': l.label + ' ' + amount(l, u) + ' of ' + amount(l, l.max) }, h('i', { style: { width: Math.min(100, p) + '%' }, 'class': p > 100 ? 'low' : '' }))));
          });
          for (var k in on) if (on[k]) n++;
          go.disabled = !!over || !n;
          msg.textContent = over ? 'Too much ' + over.label.toLowerCase() + '. Take something out.' : n ? n + ' picked. Think about what could go wrong, then go.' : 'Tap what you want to bring.';
        }
        var shelf = h('div.pl-shelf', o.items.map(function (x) {
          var b = h('button.pl-item', { type: 'button', 'data-i': x.id, 'aria-pressed': on[x.id] ? 'true' : 'false', onclick: function () { on[x.id] = !on[x.id]; b.setAttribute('aria-pressed', on[x.id] ? 'true' : 'false'); draw(); } },
            h('strong', x.t), x.hint ? h('span', x.hint) : null,
            h('span.pl-cost', o.limits.map(function (l) { return (x.uses || {})[l.id] ? amount(l, x.uses[l.id]) : null; }).filter(Boolean).join(' \u00b7 ')));
          return b;
        }));
        body.appendChild(bars); body.appendChild(msg); body.appendChild(shelf); body.appendChild(h('p.pl-actions', go)); draw();
      }
      function live() {
        SS.clear(body);
        var i = 0, good = 0, real = 0, log = h('ol.pl-log2'), d = SS.dots(o.events.length), act = h('p.pl-actions');
        var next = SS.btn('What happens next?', step);
        body.appendChild(d); body.appendChild(log); body.appendChild(act); act.appendChild(next); step();
        function step() {
          var e = o.events[i], need = e.need || [], miss = need.filter(function (g) { return ![].concat(g).some(function (k) { return on[k]; }); }), ok = !miss.length;
          if (need.length) { real++; if (ok) good++; }
          d.mark(i, ok);
          log.appendChild(h('li.' + (ok ? 'ok' : 'no'), h('strong', { html: e.t }), h('span', { html: ' ' + (ok ? e.ok : e.bad) })));
          i++;
          if (i < o.events.length) { next.textContent = i === o.events.length - 1 ? 'Last one' : 'What happens next?'; next.focus({ preventScroll: true }); return; }
          act.remove();
          var duds = o.items.filter(function (x) { return on[x.id] && x.dud; });
          var kept = Object.keys(on).filter(function (k) { return on[k]; });
          api.finish(good, real, h('div',
            h('p', 'You were ready for ' + good + ' of ' + real + '.' + (good === real ? '' : ' Now that you know what can happen, what would you trade?')),
            duds.length ? h('ul', duds.map(function (x) { return h('li', { html: '<strong>' + x.t + ':</strong> ' + x.dud }); })) : null,
            h('p.pl-actions', SS.btn('Change my picks and go again', function () { SS.clear(body); o.mount(body, api, kept); }))),
          good === real ? 'Ready for anything.' : good / real >= 0.65 ? 'You made it, with some rough spots.' : 'That was a hard way to learn.', true);
        }
      }
      plan();
    };
    return o;
  };

  // ---------- engine: decisions with trade-offs, no single right answer ----------
  /* {title,intro,meters:[{id,label,start,unit,bar:false}],rounds:[{head,text|fn(m,f),art,when(m,f),choices:[{t,set:{id:+/-n},say|fn(m,f),flag:'x',need:{id:n}}]}],
      stop(m,f)->result early or null, end(m,f)->{stars:1-3,head,html}} */
  SS.decide = function (o) {
    o.kind = o.kind || 'You decide';
    o.mount = function (body, api) {
      var m = {}, f = {}, at = -1, log = [], bars = h('div.pl-meters'), stage = h('div.pl-stage', { tabindex: '-1' });
      o.meters.forEach(function (x) { m[x.id] = x.start; });
      function show(x) { return x.unit === '$' ? (m[x.id] < 0 ? '\u2212$' : '$') + Math.abs(m[x.id]) : m[x.id] + (x.unit ? ' ' + x.unit : ''); }
      function draw() {
        SS.clear(bars);
        o.meters.forEach(function (x) {
          var v = SS.clamp(m[x.id], 0, 100);
          bars.appendChild(x.bar === false ? h('div.pl-meter.num', h('span', x.label), h('b', show(x))) :
            h('div.pl-meter', h('span', x.label), h('div.pl-mbar', { role: 'img', 'aria-label': x.label + ' ' + v + ' out of 100' }, h('i', { style: { width: v + '%' }, 'class': v < 35 ? 'low' : '' }))));
        });
      }
      function done(r) {
        SS.clear(stage);
        api.finish(stars(r.stars), 1, h('div', h('div', { html: r.html || '' }), h('details.pl-log', h('summary', 'Look back at your choices'), h('ul', log.map(function (l) { return h('li', { html: l }); })))), r.head);
      }
      function next() {
        var r = at >= 0 && o.stop && o.stop(m, f); if (r) return done(r);
        do at++; while (at < o.rounds.length && o.rounds[at].when && !o.rounds[at].when(m, f));
        if (at >= o.rounds.length) return done(o.end(m, f));
        var n = o.rounds[at], fb = SS.feedback(), box; SS.clear(stage);
        if (n.art) stage.appendChild(SS.svg(say(n.art, m, f)));
        if (n.head) stage.appendChild(h('p.pl-nodeh', n.head));
        stage.appendChild(h('p.pl-story', { html: say(n.text, m, f) }));
        box = h('div.pl-choices', n.choices.map(function (c) {
          var cant = Object.keys(c.need || {}).some(function (k) { return m[k] < c.need[k]; });
          var b = h('button.pl-choice', { type: 'button', disabled: cant, onclick: function () {
            [].forEach.call(box.children, function (x) { x.disabled = true; }); b.classList.add('chosen');
            var ch = [];
            o.meters.forEach(function (x) {
              var v = (c.set || {})[x.id]; if (!v) return;
              m[x.id] = x.bar === false ? Math.round((m[x.id] + v) * 100) / 100 : SS.clamp(m[x.id] + v, 0, 100);
              ch.push('<span class="pl-delta ' + ((v > 0) !== !!x.low ? 'up' : 'dn') + '">' + x.label + ' ' + (x.unit === '$' ? (v > 0 ? '+$' : '\u2212$') + Math.abs(v) : signed(v)) + '</span>');
            });
            if (c.flag) f[c.flag] = true;
            draw(); var s = say(c.say, m, f); fb.say(null, s + (ch.length ? '<br>' + ch.join(' ') : '')); log.push('<strong>' + c.t + '</strong> ' + s);
            var nb = SS.btn('Continue', function () { next(); stage.focus({ preventScroll: true }); }); stage.appendChild(h('p.pl-actions', nb)); nb.focus({ preventScroll: true });
          } }, h('span', { html: c.t }), cant ? h('em.pl-cant', ' (you can\u2019t afford this now)') : null);
          return b;
        }));
        stage.appendChild(box); stage.appendChild(fb);
      }
      draw(); body.appendChild(bars); body.appendChild(stage); next();
    };
    return o;
  };

  // ---------- engine: put cards on a board, then test the plan ----------
  /* {title,intro,slots:[{id,label,hint,cap}],cards:[{id,t,hint,to:'slot'|['a','b'],why}],
      check(at)->[{ok,t}]  (at = {cardId: slotId or undefined}; leave check out to use each card's "to" and "why"),
      sol:{cardId:slotId} one answer that passes, used by the tests, after:html} */
  SS.place = function (o) {
    o.kind = o.kind || 'Build the plan';
    o.mount = function (body, api) {
      var at = {}, pick = null, tries = 0, first = null, fb = h('div', { 'aria-live': 'polite' }), tray = h('div.pl-tray2', { role: 'group', 'aria-label': 'Cards to place' }), board = h('div.pl-board');
      var check = o.check || function (a) { return o.cards.map(function (c) { var ok = [].concat(c.to).indexOf(a[c.id]) >= 0; return { ok: ok, t: '<strong>' + c.t + ':</strong> ' + (ok ? c.why || 'Good spot.' : a[c.id] ? c.no || 'Try another spot.' : 'Not placed yet.') }; }); };
      function drop(c, s) {
        if (s) { var sl = o.slots.filter(function (x) { return x.id === s; })[0], n = o.cards.filter(function (x) { return at[x.id] === s && x !== c; }); if (n.length >= (sl.cap || 99)) at[n[0].id] = undefined; }
        at[c.id] = s || undefined; pick = null; draw(); var el = body.querySelector('[data-c="' + c.id + '"]'); if (el) el.focus({ preventScroll: true });
        if (s && tray.querySelector('.pl-chip2') && tray.getBoundingClientRect().bottom < 60) SS.show(tray);
      }
      /* on a phone the empty spots can be far below the cards */
      function toBoard() { var s = [].filter.call(board.children, function (e) { return !e.querySelector('.pl-chip2'); })[0] || board.firstChild; if (s && s.getBoundingClientRect().top > (window.innerHeight || 800) - 90) SS.show(s); }
      function chip(c) {
        var b = h('button.pl-chip2', { type: 'button', 'data-c': c.id, 'aria-pressed': pick === c ? 'true' : 'false', onclick: function (e) { e.stopPropagation(); if (pick && pick !== c && at[c.id]) { drop(pick, at[c.id]); return; } pick = pick === c ? null : c; draw(); var x = body.querySelector('[data-c="' + c.id + '"]'); if (x) x.focus({ preventScroll: true }); if (pick) toBoard(); } }, h('strong', { html: c.t }), c.hint ? h('span', c.hint) : null);
        SS.drag(b, { targets: function () { return [].slice.call(board.querySelectorAll('.pl-slot')).concat([tray]); }, drop: function (t) { drop(c, t.getAttribute('data-s')); } });
        return b;
      }
      function draw() {
        SS.clear(tray); SS.clear(board);
        var left = o.cards.filter(function (c) { return !at[c.id]; });
        left.forEach(function (c) { tray.appendChild(chip(c)); });
        if (!left.length) tray.appendChild(h('span.pl-how', 'Every card is on the board.'));
        else if (pick && at[pick.id]) tray.appendChild(SS.btn('Put it back here', function () { drop(pick, null); }, 'btn-outline'));
        o.slots.forEach(function (s) {
          var here = o.cards.filter(function (c) { return at[c.id] === s.id; });
          board.appendChild(h('div.pl-slot' + (pick ? '.open' : ''), { 'data-s': s.id, onclick: function () { if (pick) drop(pick, s.id); } },
            h('div.pl-sloth', h('strong', { html: s.label }), s.hint ? h('span', s.hint) : null), here.map(chip),
            pick && at[pick.id] !== s.id ? h('button.pl-puthere', { type: 'button', 'data-put': s.id, 'aria-label': 'Put ' + pick.t.replace(/<[^>]+>/g, '') + ' in ' + s.label.replace(/<[^>]+>/g, ''), onclick: function (e) { e.stopPropagation(); drop(pick, s.id); } }, 'Put it here') : null));
        });
      }
      function test() {
        var empty = o.full ? o.slots.filter(function (s) { return !o.cards.some(function (c) { return at[c.id] === s.id; }); }) : [];
        if (!o.cards.some(function (c) { return at[c.id]; })) { SS.clear(fb); fb.appendChild(h('p.pl-count', 'Put some cards on the board first. This doesn\u2019t count as a try.')); return; }
        if (empty.length) { SS.clear(fb); fb.appendChild(h('p.pl-count', 'Still empty: ' + empty.map(function (s) { return s.label.replace(/<[^>]+>/g, ''); }).join(', ') + '. Fill ' + (empty.length === 1 ? 'it' : 'them') + ' first. This doesn\u2019t count as a try.')); return; }
        tries++;
        var r = check(at), good = r.filter(function (x) { return x.ok; }).length;
        if (first == null) first = good;
        SS.clear(fb);
        if (good < r.length) fb.appendChild(h('p.pl-count', good + ' of ' + r.length + ' check out so far. Fix ' + (r.length - good === 1 ? 'this one' : 'these') + ':'));
        fb.appendChild(h('ul.pl-checks', r.slice().sort(function (a, b) { return (a.ok ? 1 : 0) - (b.ok ? 1 : 0); }).map(function (x) { return h('li.' + (x.ok ? 'ok' : 'no'), { html: x.t }); })));
        if (good === r.length) {
          act.remove(); [].forEach.call(body.querySelectorAll('.pl-chip2'), function (b) { b.disabled = true; });
          api.finish(tries === 1 ? 1 : tries < 4 ? 0.7 : 0.3, 1, o.after || null, tries === 1 ? 'Your plan works the first time!' : 'Your plan works. It took ' + tries + ' tries.');
        } else SS.show(fb);
      }
      var act = h('p.pl-actions', SS.btn(o.go || 'Test my plan', test));
      body.appendChild(h('p.pl-how', 'Tap a card, then tap where it goes. Or drag it.'));
      body.appendChild(tray); body.appendChild(board); body.appendChild(act); body.appendChild(fb); draw();
    };
    return o;
  };

  // ---------- engine: investigate, then decide ----------
  /* {title,intro,verb:'Check',cases:[{name,story,art,checks:number allowed,clues:[{t,say,key:true}],
      stages:[{ask,answers:[{t,ok,why}]}],after,src}]}  key clues are the ones a careful person looks at */
  SS.detect = function (o) {
    o.kind = o.kind || 'Investigate';
    o.mount = function (body, api) {
      var i = 0, right = 0, of = 0, keyGot = 0, keyAll = 0, d = SS.dots(o.cases.length), stage = h('div.pl-stage', { tabindex: '-1' });
      function run() {
        SS.clear(stage); d.now(i);
        var c = o.cases[i], left = c.checks || c.clues.length, notes = h('ul.pl-notes', { 'aria-live': 'polite' }), count = h('p.pl-count'), okAll = true, zone = h('div'), seen = 0;
        function tally() { count.textContent = left ? 'You have time for ' + left + ' more ' + (left === 1 ? 'check' : 'checks') + '.' : 'Time to decide with what you know.'; }
        stage.appendChild(h('p.pl-nodeh', c.name)); if (c.art) stage.appendChild(SS.svg(c.art));
        stage.appendChild(h('p.pl-story', { html: c.story })); stage.appendChild(count);
        var box = h('div.pl-clues', SS.shuffle(c.clues).map(function (q) {
          var b = h('button.pl-chip', { type: 'button', 'data-key': q.key ? '1' : null, onclick: function () {
            if (!left || b.disabled) return; left--; seen++; b.disabled = true; b.classList.add('seen'); if (q.key) keyGot++;
            notes.appendChild(h('li', { html: '<strong>' + q.t + '</strong> ' + q.say })); tally();
            if (!left) [].forEach.call(box.children, function (x) { x.disabled = true; });
            ready.disabled = false;
          } }, q.t); return b;
        }));
        keyAll += c.clues.filter(function (q) { return q.key; }).length;
        var ready = SS.btn('I\u2019m ready to decide', function () { box.remove(); count.remove(); ready.parentNode.remove(); ask(0); }); ready.disabled = true;
        stage.appendChild(box); stage.appendChild(notes); stage.appendChild(h('p.pl-actions', ready)); stage.appendChild(zone); tally();
        function ask(k) {
          var s = c.stages[k], fb = SS.feedback(), firstTry = true, finished = false; of++;
          var ch = h('div.pl-choices', SS.shuffle(s.answers).map(function (a) {
            var b = h('button.pl-choice', { type: 'button', html: a.t, onclick: function () {
              if (finished) return;
              b.classList.add(a.ok ? 'ok' : 'no'); fb.say(!!a.ok, a.why);
              if (!a.ok) { firstTry = false; okAll = false; b.disabled = true; return; }
              finished = true; if (firstTry) right++;
              [].forEach.call(ch.children, function (x) { x.disabled = true; });
              var last = k === c.stages.length - 1;
              if (last) {
                d.mark(i, okAll);
                var missed = c.clues.filter(function (q) { return q.key && notes.textContent.indexOf(h('i', { html: q.say }).textContent) < 0; });
                if (missed.length) zone.appendChild(h('p.pl-how', { html: 'A check worth making next time: <strong>' + missed.map(function (q) { return q.t; }).join('</strong>, <strong>') + '</strong>.' }));
                if (c.after) zone.appendChild(h('p', { html: c.after }));
                if (c.src) zone.appendChild(h('p.pl-src', { html: 'Checked against: ' + c.src }));
              }
              var n = SS.btn(!last ? 'Next decision' : i === o.cases.length - 1 ? 'See how you did' : 'Next case', function () { if (!last) { ask(k + 1); return; } i++; if (i < o.cases.length) { run(); stage.focus({ preventScroll: true }); } else end(); });
              zone.appendChild(h('p.pl-actions', n)); n.focus({ preventScroll: true });
            } });
            return b;
          }));
          var old = zone.querySelector('.pl-actions'); if (old) old.remove();
          var q = h('p.pl-q', { html: s.ask }); zone.appendChild(q); zone.appendChild(ch); zone.appendChild(fb); if (k) SS.show(q);
        }
      }
      function end() {
        SS.clear(body);
        api.finish(right, of, h('p', 'You made ' + right + ' of ' + of + ' decisions right the first time, and looked at ' + keyGot + ' of the ' + keyAll + ' most useful clues.'), null, true);
      }
      body.appendChild(d); body.appendChild(stage); run();
    };
    return o;
  };

  // ---------- engine: look it up, then see your own timeline ----------
  /* {title,intro,take,cards:[{t:'the event, with no date',y:1997,hint:'In the 1990s.',why:'why it mattered',src:'<a href>...</a>'}]}
     The Scout has to research each year: search, read, then type it in. Two misses bring a hint, three bring the answer
     (and no credit). The finds end up on a timeline drawn from what they found. Used where a requirement says
     research, find out or create a timeline, so the page doesn't hand over the answer. */
  SS.hunt = function (o) {
    o.kind = o.kind || 'Look it up';
    o.mount = function (body, api) {
      var cards = SS.shuffle(o.cards).slice(0, o.take || 5), i = 0, clean = 0, found = [], d = SS.dots(cards.length), stage = h('div.pl-stage', { tabindex: '-1' });
      function run() {
        SS.clear(stage); d.now(i);
        var c = cards[i], miss = 0, fb = SS.feedback(), done = false;
        var inp = h('input', { type: 'text', inputmode: 'numeric', maxlength: 4, 'aria-label': 'Year', style: { width: '6em', font: 'inherit', fontSize: '22px', minHeight: '44px', padding: '0 10px', boxSizing: 'border-box', border: '2px solid var(--green)', borderRadius: '8px' } });
        var zone = h('div');
        function next() {
          var n = SS.btn(i === cards.length - 1 ? 'See your timeline' : 'Next find', function () { i++; if (i < cards.length) { run(); stage.focus({ preventScroll: true }); } else end(); });
          zone.appendChild(h('p.pl-actions', n)); n.focus({ preventScroll: true });
        }
        function solved(ok) {
          done = true; inp.disabled = true; check.disabled = true; d.mark(i, ok); if (ok) clean++; found.push(c);
          fb.say(ok ? true : null, (ok ? '' : 'It was <strong>' + c.y + '</strong>. ') + c.why);
          if (c.src) zone.appendChild(h('p.pl-src', { html: 'Check it yourself: ' + c.src }));
          next();
        }
        var check = SS.btn('Check my year', function () {
          if (done) return;
          var y = parseInt(inp.value, 10);
          if (!y) { fb.say(null, 'Type the year you found, like 1850.'); return; }
          if (y === c.y) { solved(miss < 2); return; }   // a near miss while researching still counts; needing the hint doesn't
          miss++;
          if (miss >= 3) { solved(false); return; }
          fb.say(false, (y < c.y ? 'Later than that. ' : 'Earlier than that. ') + (miss === 2 && c.hint ? 'Hint: ' + c.hint : 'Look again, and check a second source.'));
        });
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check.click(); } });
        stage.appendChild(h('p.pl-nodeh', 'Find ' + (i + 1) + ' of ' + cards.length));
        stage.appendChild(h('p.pl-story', { html: c.t }));
        stage.appendChild(h('p', h('strong', 'Look it up. What year was it? ')));
        stage.appendChild(h('p.pl-actions', inp, ' ', check));
        stage.appendChild(fb); stage.appendChild(zone);
        api._c = c; api._i = inp; api._k = check;
      }
      function end() {
        SS.clear(body);
        var list = found.slice().sort(function (a, b) { return a.y - b.y; }), lo = list[0].y, hi = list[list.length - 1].y, W = 640, x0 = 50, x1 = 590;
        var s = '<svg viewBox="0 0 ' + W + ' ' + (60 + list.length * 34) + '" role="img" aria-label="Your timeline"><path d="M' + x0 + ' 30H' + x1 + '" stroke="#1F4D3A" stroke-width="4"/>';
        list.forEach(function (c, k) {
          var x = hi === lo ? (x0 + x1) / 2 : x0 + (c.y - lo) / (hi - lo) * (x1 - x0), y = 64 + k * 34;
          s += '<path d="M' + x + ' 30V' + (y - 12) + '" stroke="#A9B8AF" stroke-width="2"/><circle cx="' + x + '" cy="30" r="8" fill="#F2C14E" stroke="#1F4D3A" stroke-width="2.5"/>' +
            '<text x="' + Math.min(Math.max(x, 60), W - 60) + '" y="' + y + '" font-size="15" text-anchor="' + (x < 150 ? 'start' : x > 490 ? 'end' : 'middle') + '" fill="#1B1F1D"><tspan font-weight="700">' + c.y + '</tspan> ' + (c.short || '') + '</text>';
        });
        api.finish(clean, cards.length, h('div', SS.svg(s + '</svg>'), h('p', o.after || 'Now pick the five that matter most to you, and say why each one changed things.')), clean === cards.length ? 'You found every one yourself.' : null);
      }
      body.appendChild(d); body.appendChild(stage); run();
    };
    return o;
  };
})();
