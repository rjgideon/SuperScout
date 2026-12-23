/* Circuit Lab: a drag-and-drop circuit builder for the Electronics guide.
   Scouts drag parts into the empty spots of a circuit, flip and switch them,
   and the page works out the current with Ohm's law to see whether it works.
   Everything runs in the browser; nothing is saved or sent anywhere. */
(function () {
  'use strict';
  var root = document.getElementById('circuit-lab');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';

  // ---- Parts ----
  // kind: battery (emf V, internal r), wire, switch, bulb, led, resistor (ohms)
  var PARTS = {
    'battery3': { kind: 'battery', V: 3, r: 0.5, label: '3 V battery', short: '3V' },
    'battery9': { kind: 'battery', V: 9, r: 1, label: '9 V battery', short: '9V' },
    'wire': { kind: 'wire', label: 'Wire', short: 'wire' },
    'switch': { kind: 'switch', label: 'Switch', short: 'switch' },
    'bulb': { kind: 'bulb', R: 30, label: 'Light bulb', short: 'bulb' },
    'led': { kind: 'led', label: 'LED', short: 'LED' },
    'r100': { kind: 'resistor', R: 100, label: '100 Ω resistor', short: '100Ω' },
    'r470': { kind: 'resistor', R: 470, label: '470 Ω resistor', short: '470Ω' },
    'r10k': { kind: 'resistor', R: 10000, label: '10 kΩ resistor', short: '10kΩ' }
  };

  // ---- Levels: nodes (x,y), slots = edges between nodes ----
  var LOOP4 = { nodes: [[60, 50], [400, 50], [400, 230], [60, 230]], slots: [[0, 1], [1, 2], [2, 3], [3, 0]] };
  var LOOP5 = { nodes: [[60, 50], [230, 50], [400, 50], [400, 230], [60, 230]], slots: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] };
  var LOOP6 = { nodes: [[60, 50], [230, 50], [400, 50], [400, 230], [230, 230], [60, 230]], slots: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] };
  // OR layout: two switches side by side between nodes 1 and 2 (upper and lower path)
  var ORLAY = { nodes: [[60, 140], [130, 140], [330, 140], [400, 140], [400, 270], [60, 270]],
    slots: [[1, 2, -60], [1, 2, 60], [2, 3], [3, 4], [4, 5], [5, 0], [0, 1]] };

  var LEVELS = [
    { title: 'Light the bulb', layout: LOOP4, parts: ['battery3', 'bulb', 'wire', 'wire'],
      goal: 'Drag a battery, a bulb and two wires into the four empty spots so the bulb lights.',
      check: function (s) { return s.lit('bulb') ? 'win' : null; },
      tip: 'A circuit must be a complete loop. Current flows out of one end of the battery, through the parts and back into the other end.' },
    { title: 'Add a switch', layout: LOOP4, parts: ['battery3', 'bulb', 'switch', 'wire'],
      goal: 'Build the loop with a switch, then click the switch to turn the bulb on and off.',
      check: function (s) { return s.has('switch') && s.truth(function (st) { return st.lit('bulb'); }, function (sw) { return sw[0]; }) ? 'win' : null; },
      tip: 'An open switch is a gap in the loop, so no current flows. Closing it completes the circuit.' },
    { title: 'Light an LED safely', layout: LOOP4, parts: ['battery9', 'led', 'r100', 'r470', 'wire'],
      goal: 'Light the LED from a 9 V battery without burning it out. Pick the right resistor, and click the LED to flip it if it stays dark.',
      check: function (s) { return s.lit('led') && !s.burned ? 'win' : null; },
      tip: 'An LED uses about 2 V and wants about 20 mA or less. With 9 V, the resistor drops about 7 V. By Ohm\u2019s law, R = V \u00f7 I = 7 V \u00f7 0.02 A = 350 \u03a9, so pick a resistor of at least that size.' },
    { title: 'Build an AND gate', layout: LOOP5, parts: ['battery9', 'switch', 'switch', 'led', 'r470'],
      goal: 'Make the LED light only when switch A AND switch B are both on.',
      check: function (s) { return s.count('switch') === 2 && s.truth(function (st) { return st.lit('led'); }, function (sw) { return sw[0] && sw[1]; }) ? 'win' : null; },
      tip: 'Switches in series (one after the other) give AND logic: current has to get through both.' },
    { title: 'Build an OR gate', layout: ORLAY, parts: ['battery9', 'switch', 'switch', 'led', 'r470', 'wire', 'wire'],
      goal: 'Make the LED light when switch A OR switch B (or both) is on. The two side-by-side spots are a parallel branch.',
      check: function (s) { return s.count('switch') === 2 && s.truth(function (st) { return st.lit('led'); }, function (sw) { return sw[0] || sw[1]; }) ? 'win' : null; },
      tip: 'Switches in parallel (side by side) give OR logic: current can take either path.' },
    { title: 'Free build', layout: LOOP6, parts: ['battery3', 'battery9', 'wire', 'wire', 'wire', 'switch', 'bulb', 'led', 'r100', 'r470', 'r10k'],
      goal: 'Try anything. Watch the meter: what happens to the current with a 10 k\u03a9 resistor? What happens with no resistor at all?',
      check: function () { return null; },
      tip: 'Ohm\u2019s law: current (amps) = voltage (volts) \u00f7 resistance (ohms).' }
  ];

  // ---- Solver: nodal analysis, each part is an EMF in series with a resistance ----
  function solve(layout, placed) {
    var n = layout.nodes.length;
    function run(ledOff) {
      var G = [], I = [];
      for (var i = 0; i < n; i++) { G.push(new Array(n).fill(0)); I.push(0); G[i][i] += 1e-9; }
      var elems = layout.slots.map(function (sl, k) {
        var p = placed[k], a = sl[0], b = sl[1], E = 0, R = 1e9;
        if (p) {
          var d = PARTS[p.id];
          if (p.flip) { var t = a; a = b; b = t; }
          if (d.kind === 'battery') { E = d.V; R = d.r; }
          else if (d.kind === 'wire') { R = 0.01; }
          else if (d.kind === 'switch') { R = p.on ? 0.01 : 1e9; }
          else if (d.kind === 'bulb' || d.kind === 'resistor') { R = d.R; }
          else if (d.kind === 'led') { if (!ledOff[k]) { E = -2; R = 10; } }
        }
        return { a: a, b: b, E: E, R: R };
      });
      elems.forEach(function (e) {
        var g = 1 / e.R;
        G[e.a][e.a] += g; G[e.b][e.b] += g; G[e.a][e.b] -= g; G[e.b][e.a] -= g;
        I[e.a] -= e.E * g; I[e.b] += e.E * g;
      });
      // ground node 0
      for (var j = 0; j < n; j++) { G[0][j] = 0; } G[0][0] = 1; I[0] = 0;
      var V = gauss(G, I);
      return elems.map(function (e) { return (V[e.a] + e.E - V[e.b]) / e.R; });
    }
    var ledOff = {}, cur;
    for (var pass = 0; pass < 6; pass++) {
      cur = run(ledOff);
      var changed = false;
      layout.slots.forEach(function (sl, k) {
        var p = placed[k];
        if (p && PARTS[p.id].kind === 'led' && !ledOff[k] && cur[k] < 0) { ledOff[k] = true; changed = true; }
      });
      if (!changed) break;
    }
    return cur;
  }
  function gauss(A, b) {
    var n = b.length, M = A.map(function (r, i) { return r.concat([b[i]]); });
    for (var c = 0; c < n; c++) {
      var piv = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
      var t = M[c]; M[c] = M[piv]; M[piv] = t;
      if (Math.abs(M[c][c]) < 1e-15) continue;
      for (var r2 = 0; r2 < n; r2++) {
        if (r2 === c) continue;
        var f = M[r2][c] / M[c][c];
        if (f) for (var k = c; k <= n; k++) M[r2][k] -= f * M[c][k];
      }
    }
    return M.map(function (r, i) { return Math.abs(r[i]) < 1e-15 ? 0 : r[n] / r[i]; });
  }

  function state(level, placed) {
    var cur = solve(level.layout, placed);
    var s = { cur: cur, burned: false, short: false, msgs: [] };
    var bat = 0;
    placed.forEach(function (p, k) {
      if (!p) return;
      var d = PARTS[p.id], a = Math.abs(cur[k]);
      if (d.kind === 'battery') { bat = Math.max(bat, a); if (a > 2) s.short = true; }
      if (d.kind === 'led' && cur[k] > 0.03) s.burned = true;
    });
    s.batteryCurrent = bat;
    s.lit = function (kind) {
      return placed.some(function (p, k) {
        if (!p || PARTS[p.id].kind !== kind) return false;
        if (kind === 'led') return cur[k] > 0.005 && cur[k] <= 0.03 && !s.short;
        return Math.abs(cur[k]) > 0.05 && !s.short;
      });
    };
    s.has = function (kind) { return s.count(kind) > 0; };
    s.count = function (kind) { return placed.filter(function (p) { return p && PARTS[p.id].kind === kind; }).length; };
    // truth: try every on/off combination of the switches and compare with the wanted result
    s.truth = function (out, want) {
      var idx = []; placed.forEach(function (p, k) { if (p && PARTS[p.id].kind === 'switch') idx.push(k); });
      for (var m = 0; m < (1 << idx.length); m++) {
        var trial = placed.map(function (p) { return p ? { id: p.id, flip: p.flip, on: p.on } : null; });
        var sw = idx.map(function (k, j) { var on = !!(m & (1 << j)); trial[k].on = on; return on; });
        var st = state(level, trial);
        if (!!out(st) !== !!want(sw) || st.burned || st.short) return false;
      }
      return true;
    };
    return s;
  }

  // ---- Drawing ----
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // g: rotated/flipped group for shapes; place(x, y) maps a local point to board coordinates;
  // lg: unrotated group for text so labels always read the right way up.
  function symbol(g, p, s, k, lg, place, vertical) {
    var d = PARTS[p.id], stroke = '#1B1F1D';
    function line(x1, y1, x2, y2, w) { el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke, 'stroke-width': w || 3, 'stroke-linecap': 'round' }, g); }
    function text(x, y, t, size) {
      var pt, anchor = 'middle';
      if (y >= 25) { var c0 = place(0, 0), right = c0[0] > 230; pt = vertical ? [right ? -34 : 34, 5] : [0, y]; if (vertical) anchor = right ? 'end' : 'start'; pt = [c0[0] + pt[0], c0[1] + pt[1]]; }
      else pt = place(x, y);
      var e = el('text', { x: pt[0], y: pt[1] + (y < 25 ? 5 : 0), 'text-anchor': anchor, 'font-size': size || 13, fill: '#3D4440', 'font-family': 'system-ui, sans-serif' }, lg);
      e.textContent = t;
    }
    if (d.kind === 'wire') { line(-40, 0, 40, 0); return; }
    if (d.kind === 'battery') {
      line(-40, 0, -6, 0); line(6, 0, 40, 0); line(-6, -9, -6, 9, 6); line(6, -16, 6, 16, 3); // long thin plate is +
      text(-14, -18, '\u2212', 16); text(14, -18, '+', 16); text(0, 32, d.short); return;
    }
    if (d.kind === 'switch') {
      line(-40, 0, -14, 0); line(14, 0, 40, 0);
      el('circle', { cx: -14, cy: 0, r: 3, fill: stroke }, g); el('circle', { cx: 14, cy: 0, r: 3, fill: stroke }, g);
      if (p.on) line(-14, 0, 14, 0); else line(-14, 0, 10, -16);
      text(0, 30, p.on ? 'on' : 'off'); return;
    }
    if (d.kind === 'resistor') {
      line(-40, 0, -20, 0); line(20, 0, 40, 0);
      el('polyline', { points: '-20,0 -16,-8 -9,8 -2,-8 5,8 12,-8 16,0 20,0', fill: 'none', stroke: stroke, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
      text(0, 28, d.short); return;
    }
    if (d.kind === 'bulb') {
      var on = Math.abs(s.cur[k]) > 0.05 && !s.short;
      line(-40, 0, -16, 0); line(16, 0, 40, 0);
      if (on) el('circle', { cx: 0, cy: 0, r: 26, fill: '#F2C14E', opacity: 0.45 }, g);
      el('circle', { cx: 0, cy: 0, r: 16, fill: on ? '#FFE08A' : '#fff', stroke: stroke, 'stroke-width': 3 }, g);
      line(-11, -11, 11, 11, 2); line(-11, 11, 11, -11, 2); return;
    }
    if (d.kind === 'led') {
      var ok = s.cur[k] > 0.005 && s.cur[k] <= 0.03 && !s.short, burnt = s.cur[k] > 0.03;
      line(-40, 0, -12, 0); line(12, 0, 40, 0);
      if (ok) el('circle', { cx: 0, cy: 0, r: 22, fill: '#E5484D', opacity: 0.35 }, g);
      el('polygon', { points: '-12,-12 -12,12 10,0', fill: ok ? '#E5484D' : (burnt ? '#555' : '#fff'), stroke: stroke, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
      line(12, -12, 12, 12);
      line(4, -16, 12, -26, 2); line(12, -16, 20, -26, 2);
      text(0, 32, burnt ? 'burned out' : 'LED');
    }
  }

  // A small SVG of a part's schematic symbol, used in the tray and while dragging
  function icon(p) {
    var sv = document.createElementNS(NS, 'svg');
    sv.setAttribute('viewBox', '-46 -34 92 72'); sv.setAttribute('width', '84'); sv.setAttribute('height', '64');
    sv.setAttribute('aria-hidden', 'true'); sv.setAttribute('focusable', 'false');
    var g = el('g', {}, sv);
    symbol(g, { id: p.id, flip: false, on: false }, { cur: [0], short: false }, 0, g, function (x, y) { return [x, y]; }, false);
    return sv;
  }

  // ---- UI ----
  var cur = 0, placed = [], pool = [], selected = null;
  root.innerHTML =
    '<div class="cl-head"><label for="cl-level"><strong>Challenge</strong></label> <select id="cl-level"></select></div>' +
    '<p class="cl-goal" id="cl-goal"></p>' +
    '<div class="cl-board"><svg id="cl-svg" viewBox="0 0 460 320" role="img" aria-label="Circuit board"></svg></div>' +
    '<p class="cl-meter" id="cl-meter" aria-live="polite"></p>' +
    '<p class="cl-status" id="cl-status" aria-live="polite"></p>' +
    '<p class="cl-label"><strong>Parts</strong> (drag one onto an empty spot, or tap a part and then tap a spot; point at a symbol to see its name)</p>' +
    '<div class="cl-tray" id="cl-tray"></div>' +
    '<p class="cl-help">Tap a switch to turn it on or off. Tap a battery or LED to flip it around. Drag a placed part back to the parts tray to remove it, or press Delete on a keyboard.</p>' +
    '<p><button type="button" class="btn btn-small" id="cl-next" hidden>Next challenge</button> <button type="button" class="btn btn-outline btn-small" id="cl-reset">Start this challenge over</button></p>' +
    '<p class="cl-tip" id="cl-tip"></p>';
  var svg = root.querySelector('#cl-svg'), tray = root.querySelector('#cl-tray');
  var sel = root.querySelector('#cl-level');
  LEVELS.forEach(function (L, i) { var o = document.createElement('option'); o.value = i; o.textContent = (i + 1) + '. ' + L.title; sel.appendChild(o); });
  sel.addEventListener('change', function () { load(+sel.value); });
  root.querySelector('#cl-reset').addEventListener('click', function () { load(cur); });
  root.querySelector('#cl-next').addEventListener('click', function () { load(cur + 1); root.querySelector('#cl-level').focus(); });

  function load(i) {
    cur = i; sel.value = i;
    var L = LEVELS[i];
    placed = L.layout.slots.map(function () { return null; });
    pool = L.parts.map(function (id, j) { return { id: id, uid: i + '-' + j, flip: false, on: false }; });
    selected = null;
    root.querySelector('#cl-goal').textContent = L.goal;
    root.querySelector('#cl-tip').textContent = '';
    render();
  }

  function slotGeom(L, k) {
    var sl = L.layout.slots[k], A = L.layout.nodes[sl[0]], B = L.layout.nodes[sl[1]], off = sl[2] || 0;
    var horiz = A[1] === B[1];
    var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + (horiz ? off : 0);
    return { A: A, B: B, mx: mx, my: my, horiz: horiz, off: off };
  }

  function render() {
    var L = LEVELS[cur], s = state(L, placed);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    L.layout.slots.forEach(function (sl, k) {
      var g = slotGeom(L, k), wire = { stroke: '#1F4D3A', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' };
      var half = 46;
      if (g.horiz) {
        var pts = g.off ? [[g.A[0], g.A[1]], [g.A[0], g.my], [g.mx - half, g.my]] : [[g.A[0], g.A[1]], [g.mx - half, g.my]];
        var pts2 = g.off ? [[g.mx + half, g.my], [g.B[0], g.my], [g.B[0], g.B[1]]] : [[g.mx + half, g.my], [g.B[0], g.B[1]]];
        el('polyline', Object.assign({ points: pts.join(' ') }, wire), svg);
        el('polyline', Object.assign({ points: pts2.join(' ') }, wire), svg);
      } else {
        var dir = g.B[1] > g.A[1] ? 1 : -1;
        el('line', Object.assign({ x1: g.A[0], y1: g.A[1], x2: g.mx, y2: g.my - dir * half }, wire), svg);
        el('line', Object.assign({ x1: g.mx, y1: g.my + dir * half, x2: g.B[0], y2: g.B[1] }, wire), svg);
      }
      var ang = g.horiz ? (g.B[0] < g.A[0] ? 180 : 0) : (g.B[1] > g.A[1] ? 90 : -90);
      var grp = el('g', { transform: 'translate(' + g.mx + ',' + g.my + ') rotate(' + ang + ')', 'data-slot': k, tabindex: 0, role: 'button', class: 'cl-slot' }, svg);
      var p = placed[k];
      el('rect', { x: -46, y: -30, width: 92, height: 60, rx: 8, fill: p ? 'transparent' : '#E7EFE9', stroke: p ? 'transparent' : '#1F4D3A', 'stroke-dasharray': p ? '' : '6 5', 'stroke-width': 2 }, grp);
      if (p) {
        var inner = el('g', { transform: p.flip ? 'scale(-1,1)' : '' }, grp);
        var lg = el('g', { 'pointer-events': 'none' }, svg);
        var rad = ang * Math.PI / 180, fx = p.flip ? -1 : 1;
        var place = function (x, y) { x *= fx; return [g.mx + x * Math.cos(rad) - y * Math.sin(rad), g.my + x * Math.sin(rad) + y * Math.cos(rad)]; };
        symbol(inner, p, s, k, lg, place, !g.horiz);
        grp.setAttribute('aria-label', PARTS[p.id].label + (PARTS[p.id].kind === 'switch' ? (p.on ? ', on' : ', off') : '') + '. Activate to change it.');
      } else {
        grp.setAttribute('aria-label', 'Empty spot ' + (k + 1) + '. Activate to place the selected part.');
      }
      grp.addEventListener('click', function () { slotClick(k); });
      grp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); slotClick(k); } if ((e.key === 'Delete' || e.key === 'Backspace') && placed[k]) { e.preventDefault(); unplace(k); refocus('slot', k); } });
      grp.addEventListener('pointerdown', function (e) { if (placed[k]) startDrag(e, { from: 'slot', k: k }); });
    });
    L.layout.nodes.forEach(function (nd) { el('circle', { cx: nd[0], cy: nd[1], r: 4, fill: '#1F4D3A' }, svg); });
    // tray
    tray.innerHTML = '';
    pool.forEach(function (p, j) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'cl-part' + (selected === j ? ' is-selected' : '');
      b.appendChild(icon(p));
      b.setAttribute('aria-label', PARTS[p.id].label);
      b.setAttribute('data-tip', PARTS[p.id].label);
      b.title = PARTS[p.id].label;
      b.setAttribute('aria-pressed', selected === j ? 'true' : 'false');
      b.addEventListener('click', function () { if (justDragged) return; selected = selected === j ? null : j; render(); refocus('tray', j); });
      b.addEventListener('pointerdown', function (e) { startDrag(e, { from: 'tray', j: j }); });
      tray.appendChild(b);
    });
    if (!pool.length) tray.innerHTML = '<span class="cl-empty">All parts are on the board.</span>';
    // meter and status
    var meter = root.querySelector('#cl-meter'), status = root.querySelector('#cl-status');
    var ma = s.batteryCurrent * 1000;
    meter.textContent = 'Current from the battery: ' + (ma < 0.01 ? '0' : ma >= 1000 ? (ma / 1000).toFixed(2) + ' A' : ma.toFixed(ma < 10 ? 2 : 1) + ' mA');
    var msg = '', cls = '';
    root.querySelector('#cl-next').hidden = true;
    if (s.short) { msg = 'Short circuit! Current is rushing straight through the wires with nothing to limit it. A real battery would get hot. Add a bulb or resistor.'; cls = 'bad'; }
    else if (s.burned) { msg = 'Too much current: the LED burned out. Add a bigger resistor.'; cls = 'bad'; }
    else {
      var result = L.check(s);
      root.querySelector('#cl-next').hidden = !(result === 'win' && cur < LEVELS.length - 1);
      if (result === 'win') { msg = 'You did it! Challenge complete.'; cls = 'good'; root.querySelector('#cl-tip').textContent = L.tip; }
      else if (placed.every(Boolean) && L.check !== LEVELS[LEVELS.length - 1].check) {
        var hasLed = s.has('led'), ledDark = hasLed && !s.lit('led') && s.batteryCurrent < 0.001;
        msg = ledDark ? 'Nothing is lit. Is the LED pointing the right way? Is every switch on?' : 'Not quite yet. Check the goal above and try changing a part or a switch.';
      }
    }
    status.textContent = msg; status.className = 'cl-status ' + cls;
  }

  function slotClick(k) {
    if (justDragged) return;
    var p = placed[k];
    if (p) {
      var kind = PARTS[p.id].kind;
      if (kind === 'switch') p.on = !p.on;
      else if (kind === 'battery' || kind === 'led') p.flip = !p.flip;
      render(); refocus('slot', k); return;
    }
    if (selected !== null) { placed[k] = pool.splice(selected, 1)[0]; selected = null; render(); refocus('slot', k); }
  }
  // render() rebuilds the board, so put the keyboard focus back where it was
  function refocus(where, i) {
    var t = where === 'slot' ? svg.querySelector('[data-slot="' + i + '"]') : tray.querySelectorAll('.cl-part')[i];
    if (t && t.focus) t.focus({ preventScroll: true });
  }
  function unplace(k) { var part = placed[k]; placed[k] = null; part.flip = false; part.on = false; pool.push(part); render(); }

  // drag and drop with pointer events (mouse, touch and pen)
  var drag = null, justDragged = false;
  function startDrag(e, src) {
    if (e.button && e.button !== 0) return;
    drag = { src: src, x: e.clientX, y: e.clientY, ghost: null, moved: false };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp, { once: true });
    window.addEventListener('pointercancel', onCancel, { once: true });
  }
  function onMove(e) {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      var p = drag.src.from === 'tray' ? pool[drag.src.j] : placed[drag.src.k];
      drag.ghost = document.createElement('div'); drag.ghost.className = 'cl-ghost'; drag.ghost.appendChild(icon(p));
      document.body.appendChild(drag.ghost);
    }
    e.preventDefault();
    drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
  }
  function onCancel() {
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
    if (drag && drag.ghost) drag.ghost.remove();
    drag = null;
  }
  function onUp(e) {
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointercancel', onCancel);
    if (!drag) return;
    var d = drag; drag = null;
    if (!d.moved) return;
    d.ghost.remove();
    justDragged = true; setTimeout(function () { justDragged = false; }, 0);
    var target = document.elementFromPoint(e.clientX, e.clientY);
    var slotEl = target && target.closest ? target.closest('[data-slot]') : null;
    var onTray = target && target.closest ? target.closest('#cl-tray') : null;
    var part = d.src.from === 'tray' ? pool[d.src.j] : placed[d.src.k];
    if (slotEl) {
      var k = +slotEl.getAttribute('data-slot');
      if (d.src.from === 'slot' && d.src.k === k) return;
      var existing = placed[k];
      if (d.src.from === 'tray') { pool.splice(d.src.j, 1); if (existing) pool.push(existing); }
      else { placed[d.src.k] = existing || null; }
      placed[k] = part; selected = null; render();
    } else if (onTray && d.src.from === 'slot') {
      unplace(d.src.k);
    }
  }

  load(0);
  // expose for testing
  root._lab = { LEVELS: LEVELS, state: state, PARTS: PARTS };
})();
