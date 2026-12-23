/* Schematic workspace and symbol icons for the Electronics guide.
   - Fills any element with data-sym="name" with that schematic symbol (used in the symbols table).
   - Builds the drawing workspace inside #schematic-pad: place parts, wire pins together,
     label them, and save, download or print the drawing.
   Drawings are saved only in this browser (localStorage). Nothing is sent anywhere. */
(function (global) {
  'use strict';

  // ---- Symbol library: SVG markup in local coordinates, plus pin positions ----
  var SYM = {
    resistor: { name: 'Resistor', prefix: 'R', value: '1 kΩ', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-24L-20-8L-12 8L-4-8L4 8L12-8L20 8L24 0H40"/>' },
    capacitor: { name: 'Capacitor', prefix: 'C', value: '10 nF', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-5M-5-14V14M5-14V14M5 0H40"/>' },
    polcap: { name: 'Polarized (electrolytic) capacitor', prefix: 'C', value: '10 µF', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-5M-5-14V14M5 0H40M12-14Q4 0 12 14"/><path d="M-18-16H-12M-15-19V-13" stroke-width="2"/>' },
    battery: { name: 'Battery (long line is +)', prefix: 'B', value: '9 V', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-6M-6-16V16M6 0H40"/><path d="M6-8V8" stroke-width="6"/><path d="M-20-18H-14M-17-21V-15" stroke-width="2"/>' },
    led: { name: 'LED (light-emitting diode)', prefix: 'D', value: 'red', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-10M10 0H40M10-12V12"/><path d="M-10-12V12L10 0Z" fill="#fff"/><path d="M2-16L10-26M10-26L4-25M10-26L9-20M10-14L18-24M18-24L12-23M18-24L17-18" stroke-width="1.8"/>' },
    diode: { name: 'Diode', prefix: 'D', value: '1N4148', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-10M10 0H40M10-12V12"/><path d="M-10-12V12L10 0Z" fill="#fff"/>' },
    npn: { name: 'NPN transistor (B base, C collector, E emitter)', prefix: 'Q', value: '2N2222', pins: [[-40, 0], [20, -40], [20, 40]],
      svg: '<circle cx="6" cy="0" r="22" fill="none"/><path d="M-40 0H-6M-6-14V14M-6-6L20-22V-40M-6 6L20 22V40"/><path d="M20 22L10 21L15 14Z" fill="#1B1F1D" stroke-width="1"/>' },
    ic: { name: '8-pin integrated circuit (like a 555 timer)', prefix: 'U', value: '555', pins: [[-60, -30], [-60, -10], [-60, 10], [-60, 30], [60, 30], [60, 10], [60, -10], [60, -30]],
      svg: '<rect x="-40" y="-50" width="80" height="100" rx="3" fill="#fff"/><path d="M-8-50A8 8 0 0 0 8-50" fill="none"/><path d="M-60-30H-40M-60-10H-40M-60 10H-40M-60 30H-40M40-30H60M40-10H60M40 10H60M40 30H60"/>' +
        '<g font-size="10" stroke="none" fill="#3D4440" font-family="system-ui,sans-serif"><text x="-35" y="-26">1</text><text x="-35" y="-6">2</text><text x="-35" y="14">3</text><text x="-35" y="34">4</text><text x="29" y="34">5</text><text x="29" y="14">6</text><text x="29" y="-6">7</text><text x="29" y="-26">8</text></g>' },
    switch: { name: 'Switch', prefix: 'S', value: '', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-14M14 0H40M-14 0L12-14"/><circle cx="-14" cy="0" r="3" fill="#1B1F1D"/><circle cx="14" cy="0" r="3" fill="#1B1F1D"/>' },
    bulb: { name: 'Lamp (light bulb)', prefix: 'L', value: '', pins: [[-40, 0], [40, 0]],
      svg: '<path d="M-40 0H-16M16 0H40M-11-11L11 11M-11 11L11-11"/><circle r="16" fill="none"/>' },
    ground: { name: 'Ground', prefix: 'GND', value: '', pins: [[0, -20]], nolabel: true,
      svg: '<path d="M0-20V0M-14 0H14M-9 6H9M-4 12H4"/>' }
  };
  var STYLE = 'fill="none" stroke="#1B1F1D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';

  function iconSVG(key, w, h) {
    var s = SYM[key];
    var vb = key === 'ic' ? '-66 -56 132 112' : key === 'npn' ? '-46 -46 92 92' : key === 'ground' ? '-30 -26 60 44' : '-46 -30 92 60';
    return '<svg viewBox="' + vb + '" width="' + (w || 72) + '" height="' + (h || 48) + '" aria-hidden="true" focusable="false"><g ' + STYLE + '>' + s.svg + '</g></svg>';
  }
  global.SuperScoutSymbols = { SYM: SYM, iconSVG: iconSVG };

  if (typeof document === 'undefined') return;

  // ---- Icons in tables and text ----
  Array.prototype.forEach.call(document.querySelectorAll('[data-sym]'), function (el) {
    var k = el.getAttribute('data-sym');
    if (SYM[k]) { el.innerHTML = iconSVG(k, 64, k === 'ic' || k === 'npn' ? 56 : 42); el.setAttribute('title', SYM[k].name); }
  });

  var pad = document.getElementById('schematic-pad');
  if (!pad) return;

  var NS = 'http://www.w3.org/2000/svg', GRID = 20, W = 840, H = 520;
  var KEY = 'superscout:schematic';
  var data = load() || { parts: [], wires: [] };
  var sel = null, mode = 'move', wireStart = null;

  pad.innerHTML =
    '<div class="sp-tools" role="toolbar" aria-label="Schematic tools">' +
      '<button type="button" class="btn btn-small" data-mode="move" aria-pressed="true">Move parts</button>' +
      '<button type="button" class="btn btn-outline btn-small" data-mode="wire" aria-pressed="false">Draw wires</button>' +
      '<button type="button" class="btn btn-outline btn-small" id="sp-rotate" disabled>Rotate</button>' +
      '<button type="button" class="btn btn-outline btn-small" id="sp-delete" disabled>Delete</button>' +
    '</div>' +
    '<div class="sp-props" id="sp-props" hidden><label>Label <input id="sp-label" maxlength="8"></label><label>Value <input id="sp-value" maxlength="14"></label></div>' +
    '<p class="sp-hint" id="sp-hint"></p>' +
    '<div class="sp-board"><svg id="sp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Your schematic drawing"></svg></div>' +
    '<p class="cl-label"><strong>Parts</strong> (tap or drag a symbol onto the board; point at one to see its name)</p>' +
    '<div class="sp-palette" id="sp-palette"></div>' +
    '<div class="sp-check" id="sp-check" aria-live="polite"></div>' +
    '<p class="sp-actions"><button type="button" class="btn btn-outline btn-small" id="sp-example">Load the 555 blinker example</button> ' +
      '<button type="button" class="btn btn-outline btn-small" id="sp-download">Download picture</button> ' +
      '<button type="button" class="btn btn-outline btn-small" id="sp-print">Print</button> ' +
      '<button type="button" class="btn btn-outline btn-small" id="sp-clear">Clear the board</button></p>';
  var svg = pad.querySelector('#sp-svg'), hint = pad.querySelector('#sp-hint');

  // palette
  var palette = pad.querySelector('#sp-palette');
  Object.keys(SYM).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cl-part'; b.innerHTML = iconSVG(k);
    b.setAttribute('aria-label', 'Add ' + SYM[k].name); b.setAttribute('data-tip', SYM[k].name); b.title = SYM[k].name;
    b.addEventListener('click', function () { if (dragged) return; var f = freeSpot(k); addPart(k, f[0], f[1]); });
    b.addEventListener('pointerdown', function (e) { startPaletteDrag(e, k); });
    palette.appendChild(b);
  });

  Array.prototype.forEach.call(pad.querySelectorAll('[data-mode]'), function (b) {
    b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
  });
  pad.querySelector('#sp-rotate').addEventListener('click', rotateSel);
  pad.querySelector('#sp-delete').addEventListener('click', deleteSel);
  pad.querySelector('#sp-label').addEventListener('input', function (e) { if (sel && sel.t === 'part') { part(sel.id).label = e.target.value; save(); render(); } });
  pad.querySelector('#sp-value').addEventListener('input', function (e) { if (sel && sel.t === 'part') { part(sel.id).value = e.target.value; save(); render(); } });
  pad.querySelector('#sp-clear').addEventListener('click', function () {
    var b = this;
    if (b.dataset.armed) { data = { parts: [], wires: [] }; sel = null; save(); render(); b.textContent = 'Clear the board'; delete b.dataset.armed; }
    else { b.dataset.armed = '1'; b.textContent = 'Click again to clear everything'; }
  });
  pad.querySelector('#sp-example').addEventListener('click', loadExample);
  pad.querySelector('#sp-download').addEventListener('click', download);
  pad.querySelector('#sp-print').addEventListener('click', function () { document.body.classList.add('print-schematic'); window.print(); setTimeout(function () { document.body.classList.remove('print-schematic'); }, 500); });
  svg.addEventListener('pointerdown', function (e) { if (e.target === svg || e.target.classList.contains('sp-grid')) { sel = null; wireStart = null; render(); } });
  pad.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT') return;
    if ((e.key === 'Delete' || e.key === 'Backspace') && sel) { e.preventDefault(); deleteSel(); }
    if ((e.key === 'r' || e.key === 'R') && sel && sel.t === 'part') rotateSel();
  });

  function setMode(m) {
    mode = m; wireStart = null;
    Array.prototype.forEach.call(pad.querySelectorAll('[data-mode]'), function (b) {
      var on = b.getAttribute('data-mode') === m;
      b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.className = 'btn btn-small' + (on ? '' : ' btn-outline');
    });
    render();
  }

  // ---- data helpers ----
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function part(id) { for (var i = 0; i < data.parts.length; i++) if (data.parts[i].id === id) return data.parts[i]; return null; }
  function snap(v) { return Math.round(v / GRID) * GRID; }
  function nextLabel(k) {
    var pre = SYM[k].prefix, n = 1;
    if (SYM[k].nolabel) return '';
    while (data.parts.some(function (p) { return p.label === pre + n; })) n++;
    return pre + n;
  }
  // a tapped part goes to the open spot nearest the middle, never on top of another part
  function freeSpot(k) {
    var best = null, bd = 1e9, x, y;
    for (y = 60; y <= H - 60; y += 20) for (x = 80; x <= W - 80; x += 20) {
      var clear = data.parts.every(function (p) {
        var big = p.k === 'ic' || k === 'ic';
        return Math.abs(p.x - x) >= (big ? 140 : 120) || Math.abs(p.y - y) >= (big ? 120 : 100);
      });
      var d = Math.pow(x - W / 2, 2) + Math.pow(y - H / 2, 2);
      if (clear && d < bd) { bd = d; best = [x, y]; }
    }
    return best || [snap(W / 2) + 20 * (data.parts.length % 6), snap(H / 2) + 20 * (data.parts.length % 6)];
  }
  function addPart(k, x, y) {
    var p = { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), k: k, x: x, y: y, r: 0, label: nextLabel(k), value: SYM[k].value };
    data.parts.push(p); sel = { t: 'part', id: p.id }; save(); render();
    return p;
  }
  function pinPos(p, i) {
    var pin = SYM[p.k].pins[i], a = p.r * Math.PI / 180;
    return [p.x + Math.round(pin[0] * Math.cos(a) - pin[1] * Math.sin(a)), p.y + Math.round(pin[0] * Math.sin(a) + pin[1] * Math.cos(a))];
  }
  function rotateSel() { if (!sel || sel.t !== 'part') return; var p = part(sel.id); p.r = (p.r + 90) % 360; data.wires.forEach(function (w) { if (w.a[0] === p.id || w.b[0] === p.id) w.via = []; }); save(); render(); }
  function deleteSel() {
    if (!sel) return;
    if (sel.t === 'part') { data.parts = data.parts.filter(function (p) { return p.id !== sel.id; }); data.wires = data.wires.filter(function (w) { return w.a[0] !== sel.id && w.b[0] !== sel.id; }); }
    else data.wires.splice(sel.i, 1);
    sel = null; save(); render();
  }
  // A wire runs from pin to pin, through any bend points, with right-angle corners.
  function pathFor(w) {
    var pa = part(w.a[0]), pb = part(w.b[0]);
    var pts = [pinPos(pa, w.a[1])].concat(w.via || [], [pinPos(pb, w.b[1])]), out = [pts[0]];
    for (var i = 1; i < pts.length; i++) { var r = route(out[out.length - 1], pts[i]); out = out.concat(r.slice(1)); }
    return out;
  }
  function route(A, B) {
    if (A[0] === B[0] || A[1] === B[1]) return [A, B];
    return [A, [B[0], A[1]], B];
  }

  // ---- drawing ----
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function render() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var defs = el('defs', {}, svg), pat = el('pattern', { id: 'sp-dots', width: GRID, height: GRID, patternUnits: 'userSpaceOnUse' }, defs);
    el('circle', { cx: 1, cy: 1, r: 1, fill: '#C9C3B4' }, pat);
    el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sp-dots)', class: 'sp-grid' }, svg);
    // wires
    data.wires.forEach(function (w, i) {
      var pa = part(w.a[0]), pb = part(w.b[0]);
      if (!pa || !pb) return;
      var pts = pathFor(w).map(function (q) { return q.join(','); }).join(' ');
      var isSel = sel && sel.t === 'wire' && sel.i === i;
      var hit = el('polyline', { points: pts, fill: 'none', stroke: 'transparent', 'stroke-width': 14, class: 'sp-wire-hit' }, svg);
      el('polyline', { points: pts, fill: 'none', stroke: isSel ? '#B4531A' : '#1F4D3A', 'stroke-width': isSel ? 4 : 2.5, 'stroke-linejoin': 'round', 'pointer-events': 'none' }, svg);
      hit.addEventListener('pointerdown', function (e) { e.stopPropagation(); sel = { t: 'wire', i: i }; render(); });
    });
    // junction dots where 3 or more wire ends meet
    var ends = {};
    data.wires.forEach(function (w) { [w.a, w.b].forEach(function (end) { var p = part(end[0]); if (p) { var k = pinPos(p, end[1]).join(','); ends[k] = (ends[k] || 0) + 1; } }); });
    Object.keys(ends).forEach(function (k) { if (ends[k] >= 2) { var xy = k.split(','); el('circle', { cx: xy[0], cy: xy[1], r: 4, fill: '#1F4D3A', 'pointer-events': 'none' }, svg); } });
    // parts
    data.parts.forEach(function (p) {
      var isSel = sel && sel.t === 'part' && sel.id === p.id;
      var g = el('g', { transform: 'translate(' + p.x + ',' + p.y + ') rotate(' + p.r + ')', class: 'sp-part', tabindex: 0, role: 'button', 'aria-label': SYM[p.k].name + ' ' + (p.label || '') }, svg);
      var box = p.k === 'ic' ? [-62, -54, 124, 108] : p.k === 'npn' ? [-44, -44, 88, 88] : p.k === 'ground' ? [-20, -24, 40, 42] : [-42, -20, 84, 40];
      el('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 6, fill: isSel ? 'rgba(180,83,26,0.10)' : 'transparent', stroke: isSel ? '#B4531A' : 'none', 'stroke-dasharray': '4 3' }, g);
      var inner = el('g', {}, g); inner.innerHTML = '<g ' + STYLE + '>' + SYM[p.k].svg + '</g>';
      g.addEventListener('pointerdown', function (e) { if (mode === 'wire') return; e.stopPropagation(); sel = { t: 'part', id: p.id }; startMove(e, p); render(); });
      g.addEventListener('keydown', function (e) {
        var step = { ArrowLeft: [-GRID, 0], ArrowRight: [GRID, 0], ArrowUp: [0, -GRID], ArrowDown: [0, GRID] }[e.key];
        if (step) { e.preventDefault(); p.x = clamp(p.x + step[0], 0, W); p.y = clamp(p.y + step[1], 0, H); data.wires.forEach(function (w) { if (w.a[0] === p.id || w.b[0] === p.id) w.via = []; }); save(); render(); focusPart(p.id); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel = { t: 'part', id: p.id }; render(); focusPart(p.id); }
        else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); sel = { t: 'part', id: p.id }; deleteSel(); }
      });
      // labels stay upright
      var vertical = p.r % 180 !== 0, lx = p.x + (vertical ? 30 : 0), ly = p.y + (vertical ? -4 : -24);
      if (p.k === 'ic') { lx = p.x; ly = p.y - 62; }
      if (p.k === 'npn') { lx = p.x - 34; ly = p.y - 30; }
      var anchor = vertical && p.k !== 'ic' && p.k !== 'npn' ? 'start' : 'middle';
      if (p.label) { var t = el('text', { x: lx, y: ly, 'text-anchor': anchor, class: 'sp-lbl' }, svg); t.textContent = p.label; }
      if (p.value) { var v = el('text', { x: lx, y: ly + (p.k === 'ic' ? 0 : 0) + (vertical || p.k === 'npn' ? 16 : 0) + (!vertical && p.k !== 'npn' && p.k !== 'ic' ? 52 : 0) + (p.k === 'ic' ? 128 : 0), 'text-anchor': anchor, class: 'sp-val' }, svg); v.textContent = p.value; }
    });
    // pins (on top so they can be clicked in wire mode)
    data.parts.forEach(function (p) {
      SYM[p.k].pins.forEach(function (pin, i) {
        var xy = pinPos(p, i), start = wireStart && wireStart[0] === p.id && wireStart[1] === i;
        var c = el('circle', { cx: xy[0], cy: xy[1], r: mode === 'wire' ? 7 : 3.5, fill: start ? '#B4531A' : (mode === 'wire' ? '#FBEBD9' : '#1F4D3A'), stroke: mode === 'wire' ? '#B4531A' : 'none', 'stroke-width': 2, class: 'sp-pin' }, svg);
        if (mode === 'wire') {
          c.setAttribute('tabindex', 0); c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'Pin ' + (i + 1) + ' of ' + (p.label || SYM[p.k].name));
          var act = function (e) { e.stopPropagation(); e.preventDefault(); pinClick(p.id, i); };
          c.addEventListener('pointerdown', act);
          c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { act(e); focusPin(p.id, i); } });
        }
      });
    });
    // tools state
    var hasSel = !!sel;
    pad.querySelector('#sp-rotate').disabled = !(sel && sel.t === 'part');
    pad.querySelector('#sp-delete').disabled = !hasSel;
    var props = pad.querySelector('#sp-props');
    if (sel && sel.t === 'part' && !SYM[part(sel.id).k].nolabel) {
      props.hidden = false;
      var sp = part(sel.id), li = pad.querySelector('#sp-label'), vi = pad.querySelector('#sp-value');
      if (document.activeElement !== li) li.value = sp.label || '';
      if (document.activeElement !== vi) vi.value = sp.value || '';
    } else props.hidden = true;
    hint.textContent = mode === 'wire'
      ? (wireStart ? 'Now tap the pin you want to connect it to. Tap the same pin again to cancel.' : 'Tap one pin (the orange circles), then another, to draw a wire between them.')
      : (data.parts.length ? 'Drag parts to move them. Select a part to rotate it, delete it, or change its label and value.' : 'Add parts from the tray below, then switch to Draw wires to connect them.');
    check();
  }
  function focusPin(id, i) { var n = 0; data.parts.some(function (p) { if (p.id === id) return true; n += SYM[p.k].pins.length; return false; }); var c = svg.querySelectorAll('.sp-pin')[n + i]; if (c) c.focus(); }
  function focusPart(id) { var i = data.parts.findIndex(function (p) { return p.id === id; }); var gs = svg.querySelectorAll('.sp-part'); if (gs[i]) gs[i].focus(); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function pinClick(id, i) {
    if (!wireStart) { wireStart = [id, i]; render(); return; }
    if (wireStart[0] === id && wireStart[1] === i) { wireStart = null; render(); return; }
    var a = wireStart, b = [id, i];
    var dup = data.wires.some(function (w) { return (w.a + '' === a + '' && w.b + '' === b + '') || (w.a + '' === b + '' && w.b + '' === a + ''); });
    if (!dup) data.wires.push({ a: a, b: b });
    wireStart = null; save(); render();
  }

  // ---- requirement 2a self-check ----
  function check() {
    var has = function (ks) { return data.parts.some(function (p) { return ks.indexOf(p.k) !== -1; }); };
    var connected = data.parts.length > 0 && data.parts.every(function (p) { return data.wires.some(function (w) { return w.a[0] === p.id || w.b[0] === p.id; }); });
    var labeled = data.parts.length > 0 && data.parts.every(function (p) { return SYM[p.k].nolabel || (p.label && p.label.trim()); });
    var items = [
      [has(['resistor']), 'At least one resistor'],
      [has(['capacitor', 'polcap']), 'At least one capacitor'],
      [has(['npn', 'ic']), 'A transistor or an integrated circuit'],
      [labeled, 'Every part has a label (like R1 or C1)'],
      [connected, 'Every part is wired into the circuit']
    ];
    pad.querySelector('#sp-check').innerHTML = '<p><strong>Requirement 2a check</strong></p><ul>' + items.map(function (it) {
      return '<li class="' + (it[0] ? 'ok' : '') + '"><span aria-hidden="true">' + (it[0] ? '✓' : '○') + '</span> ' + it[1] + (it[0] ? '<span class="sr-only"> (done)</span>' : '<span class="sr-only"> (not yet)</span>') + '</li>';
    }).join('') + '</ul><p class="sp-note">This checks the parts and labels. Your counselor checks that the circuit itself makes sense, and 2b asks you to explain each part.</p>';
  }

  // ---- dragging ----
  var dragged = false;
  function toSvg(e) { var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
  function startMove(e, p) {
    var s = toSvg(e), ox = p.x - s.x, oy = p.y - s.y, moved = false;
    function mv(ev) { var q = toSvg(ev); var nx = clamp(snap(q.x + ox), 0, W), ny = clamp(snap(q.y + oy), 0, H); if (nx !== p.x || ny !== p.y) { p.x = nx; p.y = ny; moved = true; data.wires.forEach(function (w) { if (w.via && (w.a[0] === p.id || w.b[0] === p.id)) w.via = []; }); render(); } }
    function up() { window.removeEventListener('pointermove', mv); if (moved) save(); }
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true }); window.addEventListener('pointercancel', up, { once: true });
  }
  function startPaletteDrag(e, k) {
    var x0 = e.clientX, y0 = e.clientY, ghost = null;
    function mv(ev) {
      if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      if (!ghost) { ghost = document.createElement('div'); ghost.className = 'cl-ghost'; ghost.innerHTML = iconSVG(k); document.body.appendChild(ghost); }
      ev.preventDefault(); ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
    }
    function up(ev) {
      window.removeEventListener('pointermove', mv);
      if (!ghost) return;
      ghost.remove(); dragged = true; setTimeout(function () { dragged = false; }, 0);
      var r = svg.getBoundingClientRect();
      if (ev.type !== 'pointercancel' && ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) { var q = toSvg(ev); addPart(k, clamp(snap(q.x), 0, W), clamp(snap(q.y), 0, H)); }
    }
    function end(ev) { window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); up(ev); }
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }

  // ---- export ----
  function exportSVG() {
    var clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', NS); clone.setAttribute('width', W); clone.setAttribute('height', H);
    Array.prototype.forEach.call(clone.querySelectorAll('.sp-pin'), function (c) { c.parentNode.removeChild(c); });
    Array.prototype.forEach.call(clone.querySelectorAll('rect[stroke-dasharray]'), function (c) { c.parentNode.removeChild(c); });
    var bg = document.createElementNS(NS, 'rect'); bg.setAttribute('width', W); bg.setAttribute('height', H); bg.setAttribute('fill', '#fff');
    clone.insertBefore(bg, clone.firstChild);
    Array.prototype.forEach.call(clone.querySelectorAll('.sp-lbl,.sp-val'), function (t) { t.setAttribute('font-family', 'Arial, sans-serif'); t.setAttribute('font-size', t.classList.contains('sp-lbl') ? 15 : 13); t.setAttribute('fill', '#1B1F1D'); });
    return new XMLSerializer().serializeToString(clone);
  }
  function download() {
    var img = new Image(), url = URL.createObjectURL(new Blob([exportSVG()], { type: 'image/svg+xml' }));
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2;
      var ctx = c.getContext('2d'); ctx.scale(2, 2); ctx.drawImage(img, 0, 0); URL.revokeObjectURL(url);
      var a = document.createElement('a'); a.download = 'my-schematic.png'; a.href = c.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove();
    };
    img.src = url;
  }

  // ---- 555 LED blinker example (astable) ----
  function loadExample() {
    data = { parts: [], wires: [] }; sel = null;
    var P = function (k, x, y, r, label, value) { var p = addPart(k, x, y); p.r = r; p.label = label; p.value = value; return p.id; };
    var u1 = P('ic', 420, 260, 0, 'U1', '555');
    var b1 = P('battery', 100, 280, 90, 'B1', '9 V');
    var r1 = P('resistor', 600, 140, 90, 'R1', '1 kΩ');
    var r2 = P('resistor', 600, 300, 90, 'R2', '10 kΩ');
    var c1 = P('polcap', 600, 420, 90, 'C1', '47 µF');
    var r3 = P('resistor', 220, 340, 90, 'R3', '470 Ω');
    var d1 = P('led', 220, 420, 90, 'D1', 'red');
    var g1 = P('ground', 420, 500, 0, '', '');
    var g2 = P('ground', 300, 250, 0, '', '');
    // [from part, pin], [to part, pin], optional bend points
    var list = [
      [[b1, 0], [r1, 0], [[100, 60], [600, 60]]],                 // battery + to the top rail
      [[u1, 7], [r1, 0], [[540, 230], [540, 100]]],               // pin 8 power
      [[u1, 3], [u1, 7], [[340, 290], [340, 180], [500, 180], [500, 230]]], // pin 4 reset tied high
      [[r1, 1], [u1, 6], [[600, 250]]],                           // R1 to pin 7 discharge
      [[u1, 6], [r2, 0], [[600, 250]]],                           // pin 7 to R2
      [[r2, 1], [u1, 5], [[520, 340], [520, 270]]],               // R2 to pin 6 threshold
      [[u1, 1], [r2, 1], [[320, 250], [320, 380], [600, 380]]],   // pin 2 trigger joins pin 6 node
      [[r2, 1], [c1, 0], []],                                     // timing capacitor
      [[c1, 1], [g1, 0], [[600, 480]]],                           // C1 to ground
      [[u1, 0], [g2, 0], []],                                     // pin 1 ground
      [[u1, 2], [r3, 0], [[220, 270]]],                           // pin 3 output
      [[r3, 1], [d1, 0], []],
      [[d1, 1], [g1, 0], [[220, 480]]],
      [[b1, 1], [g1, 0], [[100, 480]]]                            // battery - to ground
    ];
    list.forEach(function (w) { data.wires.push({ a: w[0], b: w[1], via: w[2] }); });
    sel = null; save(); render();
  }

  render();
})(typeof window !== 'undefined' ? window : globalThis);
