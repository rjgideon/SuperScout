/* Painted places, plants and gear for scenes (the people are in art.js): warm light from the upper left, soft shadow, small brush marks.
   Loads after art.js. Everything returns SVG text. Numbers are in the units of the picture it is put into. */
(function () {
  'use strict';
  var A = SS.art, mix = A.mix, INK = '#2B1C14', WARM = '#FFE9BF';
  function r1(v) { return Math.round(v * 10) / 10; }
  /* the same "random" numbers every time, so a picture never changes between visits */
  function rng(seed) { var s = (seed || 1) * 16807 % 2147483647; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  A.rng = rng;
  function shade(c, t) { return mix(c, '#24140E', t); }
  function light(c, t) { return mix(c, WARM, t); }
  A.shade = shade; A.light = light;
  function G(x, y, s, inner, rot) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (rot ? ' rotate(' + r1(rot) + ')' : '') + (s === 1 || s == null ? '' : typeof s === 'number' ? ' scale(' + s + ')' : ' scale(' + s[0] + ' ' + s[1] + ')') + '">' + inner + '</g>'; }
  A.put = G;
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x || '') + '/>'; }
  function op(v) { return ' opacity="' + v + '"'; }
  A.path = P;
  function defs(l) { return '<defs>' + l.map(function (g) { return g.def; }).join('') + '</defs>'; }
  function vert(c1, c2, c3) { return A.grad('linear', 'x1="0" y1="0" x2="0" y2="1"', c3 ? [[0, c1], [0.55, c2], [1, c3]] : [[0, c1], [1, c2]]); }
  function diag(c1, c2, c3) { return A.grad('linear', 'x1="0" y1="0" x2="1" y2="1"', [[0, c1], [0.5, c2], [1, c3]]); }
  A.vert = vert; A.diag = diag; A.defs = defs;

  // ---------- brush marks ----------
  /* short strokes scattered in a box: colors take turns. dir is the slant in degrees */
  A.dabs = function (x, y, w, h, n, cols, len, wid, seed, dir, o) {
    var R = rng(seed), d = cols.map(function () { return ''; }), i, a, px, py, l;
    for (i = 0; i < n; i++) { px = x + R() * w; py = y + R() * h; a = ((dir || 0) + (R() - 0.5) * 30) * Math.PI / 180; l = len * (0.6 + R() * 0.7); d[i % cols.length] += 'M' + r1(px) + ' ' + r1(py) + 'l' + r1(Math.cos(a) * l) + ' ' + r1(Math.sin(a) * l); }
    return '<g fill="none" stroke-linecap="round" stroke-width="' + wid + '"' + (o ? op(o) : '') + '>' + d.map(function (q, k) { return '<path d="' + q + '" stroke="' + cols[k] + '"/>'; }).join('') + '</g>';
  };
  A.shadow = function (x, y, rx, ry, o) { var g = A.grad('radial', '', [[0, '#2A1A10', o || 0.42], [0.6, '#2A1A10', (o || 0.42) * 0.55], [1, '#2A1A10', 0]]); return defs([g]) + '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + g.url + '"/>'; };
  A.glow = function (x, y, r, c, o) { var g = A.grad('radial', '', [[0, c || '#FFE6A3', o || 0.9], [0.35, c || '#FFE6A3', (o || 0.9) * 0.45], [1, c || '#FFE6A3', 0]]); return defs([g]) + '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + g.url + '"/>'; };

  // ---------- sky and land ----------
  var SKY = { day: ['#8FC1DC', '#CBE3E6', '#FBEFD2'], gold: ['#8DB9CC', '#F1DDB4', '#FBD79A'], dusk: ['#4C5B8A', '#B98A9A', '#F6B87E'], night: ['#131F42', '#24386A', '#4C5E8C'], storm: ['#5E6E7C', '#8C99A0', '#C3C5BD'], snow: ['#9FB6C6', '#CFDCE2', '#F1EEE6'], room: ['#EBDDBF', '#F3E8CF', '#F6EDD8'] };
  A.sky = function (w, h, kind, o) {
    o = o || {}; var c = SKY[kind || 'day'], g = vert(c[0], c[1], c[2]), s = defs([g]) + '<rect width="' + w + '" height="' + h + '" fill="' + g.url + '"/>', R = rng(o.seed || 7), i;
    if (kind === 'night') { var d = ''; for (i = 0; i < w / 14; i++) d += 'M' + r1(R() * w) + ' ' + r1(R() * h * 0.8) + 'h.01'; s += P(d, 'none', '#FFF6DC', 2.2, op(0.85)); }
    if (o.sun) s += A.glow(o.sun[0], o.sun[1], (o.sun[2] || 22) * 4, kind === 'night' ? '#DDE6F7' : '#FFE08A', 0.8) + '<circle cx="' + o.sun[0] + '" cy="' + o.sun[1] + '" r="' + (o.sun[2] || 22) + '" fill="' + (kind === 'night' ? '#F6F1DD' : '#FFD766') + '"/>';
    (o.clouds || []).forEach(function (q) { s += A.cloud(q[0], q[1], q[2], q[3]); });
    return s;
  };
  /* a heaped cloud, w wide, flat at the bottom. kind: '' fair, 'dark' storm */
  A.cloud = function (x, y, w, kind) {
    var k = w / 200, dk = kind === 'dark', g = vert(dk ? '#D9DCDA' : '#FFFFFF', dk ? '#8E989F' : '#F6F0E4', dk ? '#4F5B66' : '#C9D3D8');
    var b = 'M12 74C-4 70 0 48 18 48C16 32 40 24 52 34C58 12 92 4 106 24C122 10 150 20 150 40C168 32 188 44 182 58C202 60 200 76 184 76C130 80 60 80 12 74z';
    return defs([g]) + G(x - w / 2, y - 60 * k, k, P(b, g.url) + P('M30 60C40 48 56 50 62 58M70 46C80 32 104 34 110 48M122 56C130 44 148 46 152 56', 'none', dk ? '#5D6872' : '#B7C4CB', 5, op(0.45)) + P('M26 46C28 38 40 32 50 38M60 30C68 16 92 12 102 26M116 28C126 20 142 24 146 36', 'none', '#FFFFFF', 5, op(dk ? 0.35 : 0.9)));
  };
  /* a line of hills or mountains across the picture. kind: hill, peak */
  A.hills = function (w, base, h, c, seed, kind) {
    var R = rng(seed), n = Math.max(3, Math.round(w / (kind === 'peak' ? 150 : 210))), d = 'M-10 ' + r1(base + 4), i, x, y, px = -10, py = base - h * 0.4, sh = '', snow = '', g = vert(light(c, 0.34), c);
    d += 'L-10 ' + r1(py);
    for (i = 1; i <= n + 1; i++) {
      x = (i - 0.2 - R() * 0.3) * w / n; y = base - h * (i % 2 ? 0.75 + R() * 0.25 : 0.3 + R() * 0.25);
      if (kind === 'peak') { var mx = (px + x) / 2; d += 'L' + r1(mx) + ' ' + r1((py + y) / 2 + (R() - 0.3) * h * 0.12) + 'L' + r1(x) + ' ' + r1(y); if (i % 2) { sh += 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(h * 0.1) + ' ' + r1(h * 0.24) + 'l' + r1(-h * 0.06) + ' ' + r1(h * 0.2) + 'l' + r1(h * 0.2) + ' ' + r1(h * 0.42) + 'h' + r1(h * 0.42) + 'z'; snow += 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(-h * 0.13) + ' ' + r1(h * 0.17) + 'l' + r1(h * 0.08) + ' ' + r1(-h * 0.03) + 'l' + r1(h * 0.05) + ' ' + r1(h * 0.08) + 'l' + r1(h * 0.06) + ' ' + r1(-h * 0.07) + 'l' + r1(h * 0.09) + ' ' + r1(h * 0.05) + 'z'; } }
      else d += 'C' + r1(px + (x - px) * 0.45) + ' ' + r1(py) + ' ' + r1(px + (x - px) * 0.55) + ' ' + r1(y) + ' ' + r1(x) + ' ' + r1(y);
      px = x; py = y;
    }
    d += 'L' + r1(w + 12) + ' ' + r1(base + 4) + 'z';
    return defs([g]) + P(d, g.url) + (sh ? P(sh, shade(c, 0.3), null, 0, op(0.4)) : '') + (snow ? P(snow, '#FFF8E8', null, 0, op(0.9)) : '');
  };
  /* the ground: a soft gradient, brush marks and tufts of grass */
  A.ground = function (w, y, h, c, seed, o) {
    o = o || {}; var g = vert(light(c, 0.3), c, shade(c, 0.2)), n = Math.round(w * h / (o.bare ? 900 : 620)), top = o.flat ? 'M0 ' + y + 'H' + w : 'M0 ' + r1(y + 5) + 'C' + r1(w * 0.25) + ' ' + r1(y - 5) + ' ' + r1(w * 0.45) + ' ' + r1(y + 7) + ' ' + r1(w * 0.65) + ' ' + r1(y + 1) + 'S' + r1(w * 0.9) + ' ' + r1(y - 3) + ' ' + w + ' ' + r1(y + 3);
    return defs([g]) + P(top + 'V' + (y + h) + 'H0z', g.url) + A.dabs(6, y + 8, w - 20, h - 12, n, [light(c, 0.42), shade(c, 0.22), mix(c, '#D9A441', 0.28)], 9, 2.4, (seed || 3) + 5, o.bare ? 2 : -4, 0.5) + (o.bare ? '' : A.grass(4, y + 10, w - 8, h - 12, Math.round(w * h / 2600) + 3, c, seed));
  };
  A.grass = function (x, y, w, h, n, c, seed) {
    var R = rng((seed || 1) + 11), a = '', b = '', i, px, py, k;
    for (i = 0; i < n; i++) { px = x + R() * w; py = y + R() * h; k = 0.6 + (py - y) / Math.max(h, 1) * 0.7; a += 'M' + r1(px) + ' ' + r1(py) + 'q' + r1(-1 * k) + ' ' + r1(-6 * k) + ' ' + r1(-5 * k) + ' ' + r1(-9 * k) + 'M' + r1(px + 2 * k) + ' ' + r1(py) + 'q0 ' + r1(-8 * k) + ' ' + r1(1 * k) + ' ' + r1(-12 * k); b += 'M' + r1(px + 4 * k) + ' ' + r1(py) + 'q' + r1(1 * k) + ' ' + r1(-6 * k) + ' ' + r1(5 * k) + ' ' + r1(-9 * k); }
    return P(a, 'none', shade(c, 0.32), 1.6) + P(b, 'none', light(c, 0.45), 1.6);
  };
  /* water from y down: gradient, long ripples and glints */
  A.lake = function (w, y, h, seed, c, o) {
    c = c || '#4F8FB0'; o = o || {}; var g = vert(light(c, 0.42), c, shade(c, 0.3)), R = rng(seed || 4), a = '', b = '', i, n = Math.round(w * h / 1500) + 3, px, py, l;
    for (i = 0; i < n; i++) { py = y + 6 + Math.pow(R(), 0.8) * (h - 8); px = R() * w; l = 8 + (py - y) / h * 34; if (i % 2) a += 'M' + r1(px) + ' ' + r1(py) + 'q' + r1(l / 4) + ' -3 ' + r1(l / 2) + ' 0t' + r1(l / 2) + ' 0'; else b += 'M' + r1(px) + ' ' + r1(py) + 'q' + r1(l / 4) + ' 3 ' + r1(l / 2) + ' 0t' + r1(l / 2) + ' 0'; }
    return defs([g]) + '<rect x="' + (o.x || 0) + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + g.url + '"/>' + G(o.x || 0, 0, 1, P(a, 'none', '#FFF3D2', 1.8, op(0.65)) + P(b, 'none', shade(c, 0.45), 1.8, op(0.4)));
  };

  // ---------- plants ----------
  /* an evergreen, h tall, standing on x,y */
  A.pine = function (x, y, h, c, seed) {
    c = c || '#3F6B4A'; var R = rng(seed || Math.round(x * 3 + y)), n = Math.max(4, Math.min(8, Math.round(h / 16))), s = '', i, dark = '', lite = '', k = h / 100;
    s += P('M-3 0L-1.500 -30H1.500L3 0q-3 2-6 0z', '#6B4A30', '#3E2918', 1) ;
    for (i = 0; i < n; i++) {
      var t = i / (n - 1), top = -100 + t * 62 - 4, bot = -76 + t * 66, wd = 9 + t * 25 + R() * 3, j, d = 'M0 ' + r1(top), m = 4 + Math.round(t * 2);
      d += 'Q' + r1(wd * 0.35) + ' ' + r1(bot - 9) + ' ' + r1(wd) + ' ' + r1(bot - 2 + R() * 3);
      for (j = 0; j < m; j++) { var x0 = wd - (j + 0.5) * 2 * wd / m, x1 = wd - (j + 1) * 2 * wd / m; d += 'Q' + r1(x0 + 1) + ' ' + r1(bot + 3 + R() * 2) + ' ' + r1(x0) + ' ' + r1(bot - 3) + 'Q' + r1((x0 + x1) / 2) + ' ' + r1(bot + 4) + ' ' + r1(x1) + ' ' + r1(bot - (j === m - 1 ? 2 : 1) + R() * 2); }
      d += 'Q' + r1(-wd * 0.35) + ' ' + r1(bot - 9) + ' 0 ' + r1(top) + 'z';
      s += P(d, i % 2 ? mix(c, '#1E3A2A', 0.12) : c, shade(c, 0.45), 1.1);
      dark += 'M' + r1(wd * 0.2) + ' ' + r1(bot - 5) + 'q' + r1(wd * 0.3) + ' 1 ' + r1(wd * 0.55) + ' 2.500'; lite += 'M' + r1(-wd * 0.15) + ' ' + r1(top + 9) + 'q' + r1(-wd * 0.2) + ' 8 ' + r1(-wd * 0.6) + ' ' + r1(bot - top - 13);
    }
    return G(x, y, k, s + P(dark, 'none', shade(c, 0.4), 2.2, op(0.55)) + P(lite, 'none', light(c, 0.42), 1.8, op(0.75)));
  };
  /* a broadleaf tree, h tall */
  A.tree = function (x, y, h, c, seed) {
    c = c || '#6B8A45'; var R = rng(seed || Math.round(x + y * 2)), k = h / 100, i, B = [[0, -66, 30], [-22, -56, 20], [22, -56, 21], [-12, -80, 20], [13, -80, 19], [0, -48, 20]], s = P('M-6 0C-4 -14 -4 -26 -5 -40L5 -40C4 -26 4 -14 7 0q-6 3-13 0z', '#7A5637', '#3E2918', 1.2) + P('M-1 -4C0 -16 0 -26 -1 -38M3 -8q-1-12 0-22', 'none', '#4E3520', 1.3) + P('M-3 -6q1-14 0-30', 'none', '#B98A5C', 1.2, op(0.7)) + P('M0 -30Q-10 -40-16 -52M1 -30Q12 -42 17 -54', 'none', '#6B4A30', 3.2), out = '', dk = '', lt = '', md = '';
    function lump(q, r) { var d = '', n = 9, a, j; for (j = 0; j <= n; j++) { a = j / n * Math.PI * 2; d += (j ? 'A' + r1(r * 0.36) + ' ' + r1(r * 0.36) + ' 0 0 1 ' : 'M') + r1(q[0] + Math.cos(a) * r) + ' ' + r1(q[1] + Math.sin(a) * r * 0.86); } return d + 'z'; }
    B.forEach(function (q) { out += lump(q, q[2]); });
    s += P(out, shade(c, 0.24), shade(c, 0.5), 2.2);
    B.forEach(function (q) { s += P(lump([q[0] - 2, q[1] - 2.500], q[2] * 0.86), c); });
    B.forEach(function (q) { s += P(lump([q[0] - q[2] * 0.24, q[1] - q[2] * 0.3], q[2] * 0.52), light(c, 0.24), null, 0, op(0.85)); });
    for (i = 0; i < 46; i++) { var q = B[i % 6], a = R() * 6.28, rr = Math.sqrt(R()) * q[2] * 0.88, px = q[0] + Math.cos(a) * rr, py = q[1] + Math.sin(a) * rr * 0.86, z = 'M' + r1(px) + ' ' + r1(py) + 'q2-2 4 0'; if (Math.cos(a) + Math.sin(a) > 0.4) dk += z; else if (i % 3) lt += z; else md += z; }
    return G(x, y, k, s + P(dk, 'none', shade(c, 0.42), 1.7, op(0.6)) + P(lt, 'none', light(c, 0.55), 1.7, op(0.85)) + P(md, 'none', '#D9A441', 1.6, op(0.5)));
  };
  A.bush = function (x, y, w, c, seed) { c = c || '#6B8A45'; var k = w / 60, R = rng(seed || Math.round(x)), d = 'M-28 0A9 9 0 0 1 -26 -14A10 10 0 0 1 -13 -22A11 11 0 0 1 4 -25A10 10 0 0 1 19 -18A9 9 0 0 1 28 -6Q29 -1 27 0z', a = '', b = '', i; for (i = 0; i < 14; i++) { var px = -22 + R() * 42, py = -4 - R() * 15; if (px > 4) a += 'M' + r1(px) + ' ' + r1(py) + 'q2-2 4 0'; else b += 'M' + r1(px) + ' ' + r1(py) + 'q2-2 4 0'; } return G(x, y, k, P(d, c, shade(c, 0.45), 1.6) + P('M6 0A12 12 0 0 0 20 -14Q28 -8 27 0z', shade(c, 0.3), null, 0, op(0.6)) + P(a, 'none', shade(c, 0.4), 1.6) + P(b, 'none', light(c, 0.5), 1.6)); };
  A.rock = function (x, y, w, c) { c = c || '#9C9184'; return G(x, y, w / 60, P('M-29 0C-30 -10 -24 -20 -14 -24L4 -27C16 -26 27 -16 30 0z', c, shade(c, 0.5), 1.8) + P('M4 -27C16 -26 27 -16 30 0H8C14 -8 12 -18 4 -27z', shade(c, 0.3), null, 0, op(0.7)) + P('M-22 -12C-18 -20 -10 -22 -4 -23M-12 -6l8-3M12 -14l6 3', 'none', light(c, 0.6), 1.8, op(0.8))); };
  /* a log lying on its side, from x1 to x2 */
  A.log = function (x1, x2, y, r) { var g = vert('#A97C50', '#7A5333', '#4E3320'), w = x2 - x1; return defs([g]) + P('M' + (x1) + ' ' + (y - r) + 'H' + (x2 - r * 0.5) + 'V' + (y + r) + 'H' + x1 + 'C' + (x1 - r * 0.9) + ' ' + (y + r) + ' ' + (x1 - r * 0.9) + ' ' + (y - r) + ' ' + x1 + ' ' + (y - r) + 'z', g.url, '#3B2415', 1.8) + A.dabs(x1 + 2, y - r * 0.6, w - r * 2 - 6, r * 1.2, Math.round(w / 9), ['#5C3D25', '#C39A6B'], 12, 1.5, x1 + 3, 0, 0.7) + '<ellipse cx="' + (x2 - r * 0.4) + '" cy="' + y + '" rx="' + r1(r * 0.62) + '" ry="' + r + '" fill="#DDB987" stroke="#3B2415" stroke-width="1.800"/><ellipse cx="' + (x2 - r * 0.4) + '" cy="' + y + '" rx="' + r1(r * 0.36) + '" ry="' + r1(r * 0.6) + '" fill="none" stroke="#A8794A" stroke-width="1.400"/><ellipse cx="' + (x2 - r * 0.4) + '" cy="' + y + '" rx="' + r1(r * 0.14) + '" ry="' + r1(r * 0.24) + '" fill="#A8794A"/>'; };

  /* one leaflet: base at x,y, pointing up before the turn. shape: ivy (one notch, like a mitten), ivytop, oak (rounded lobes), sumac and oval (smooth), toothed */
  var LEAF = {
    ivytop: ['M0 0C-15 -3 -32 -20 -34 -44C-34 -56 -30 -64 -26 -70L-21 -67C-16 -82 -8 -94 1 -104C7 -94 13 -84 18 -72L25 -75C32 -64 36 -54 34 -42C31 -18 14 -3 0 0z', 32],
    ivy: ['M0 0C-20 0 -40 -12 -44 -34C-46 -46 -42 -54 -36 -60L-27 -58C-26 -70 -16 -88 0 -104C8 -90 20 -74 22 -52C24 -30 14 -6 0 0z', 30],
    oak: ['M0 0C-10 -2 -21 -8 -21 -20C-33 -20 -38 -32 -31 -42C-41 -48 -38 -64 -26 -67C-28 -80 -16 -90 -7 -89C-4 -100 8 -100 10 -90C22 -90 30 -78 25 -67C38 -63 40 -48 31 -42C38 -32 32 -20 21 -20C20 -8 10 -2 0 0z', 26],
    sumac: ['M0 0C-14 -8 -24 -32 -20 -56C-16 -78 -7 -92 0 -106C7 -92 16 -78 20 -56C24 -32 14 -8 0 0z', 19],
    oval: ['M0 0C-20 -8 -32 -34 -26 -60C-20 -82 -8 -92 0 -100C8 -92 20 -82 26 -60C32 -34 20 -8 0 0z', 24],
    toothed: ['M0 0C-8 -3 -16 -8 -18 -16L-25 -18L-24 -28L-31 -32L-28 -42L-32 -50L-26 -58L-26 -68L-18 -74L-14 -86L-6 -92L0 -104L6 -92L14 -86L18 -74L26 -68L26 -58L32 -50L28 -42L31 -32L24 -28L25 -18L18 -16C16 -8 8 -3 0 0z', 26]
  };
  A.leaf = function (x, y, deg, len, shape, c, o) {
    o = o || {}; c = c || '#4F8A45'; var L = LEAF[shape] || LEAF.oval, w = L[1], g = diag(light(c, 0.3), c, shade(c, 0.3)), ln = shade(c, 0.5), v = '', i, cl = A.id(), rib = o.rib || light(c, 0.6);
    for (i = 0; i < 6; i++) { var vy = 14 + i * 13, vw = r1(w * 0.84 * Math.pow(Math.sin(Math.PI * Math.min(0.97, (vy + 9) / 104)), 0.7)); v += 'M0 ' + -vy + 'q' + r1(-vw * 0.45) + ' -3 ' + -vw + ' -10M0 ' + -vy + 'q' + r1(vw * 0.45) + ' -3 ' + vw + ' -10'; }
    return defs([g]) + G(x, y, o.flip ? [-len / 100, len / 100] : len / 100, P(L[0], g.url, ln, 2.4) + '<clipPath id="' + cl + '"><path d="' + L[0] + '"/></clipPath><g clip-path="url(#' + cl + ')">' + P(v, 'none', ln, 1.3, op(0.5)) + '</g>' + P('M0 3V-92', 'none', rib, 2.6) + P('M' + r1(-w * 0.75) + ' -48Q' + r1(-w * 0.55) + ' -66 ' + r1(-w * 0.18) + ' -78M' + r1(-w * 0.6) + ' -32q3 -8 9 -13', 'none', '#FFFDEB', 4, op(o.dull ? 0.18 : 0.5)), deg);
  };

  // ---------- camp ----------
  /* a far row of pines in one light shape: from x0 to x1 standing on y, h tall, n trees */
  A.treeline = function (x0, x1, y, h, n, c, seed) {
    c = c || '#4E7A50'; var R = rng(seed || 7), d = '', l = '', t = '', i; for (i = 0; i < n; i++) {
      var x = x0 + (x1 - x0) * (i + 0.2 + R() * 0.6) / n, H = h * (0.6 + R() * 0.5), w = H * 0.27, b = y + R() * 3, j, L = '', Q = '';
      for (j = 1; j <= 4; j++) { L += 'L' + r1(x - w * j / 4) + ' ' + r1(b - H + H * 0.94 * j / 4) + 'L' + r1(x - w * (j / 4 - 0.16)) + ' ' + r1(b - H + H * 0.92 * j / 4); Q = 'L' + r1(x + w * (j / 4 - 0.16)) + ' ' + r1(b - H + H * 0.92 * j / 4) + 'L' + r1(x + w * j / 4) + ' ' + r1(b - H + H * 0.94 * j / 4) + Q; }
      d += 'M' + r1(x) + ' ' + r1(b - H) + L + Q + 'z'; t += 'M' + r1(x) + ' ' + r1(b - H * 0.1) + 'V' + r1(b);
      for (j = 1; j <= 4; j++) l += 'M' + r1(x - w * 0.05) + ' ' + r1(b - H + H * 0.9 * (j - 0.65) / 4) + 'L' + r1(x - w * (j / 4 - 0.12)) + ' ' + r1(b - H + H * 0.9 * j / 4);
    }
    return P(t, 'none', '#5C3D25', 3) + P(d, c, shade(c, 0.35), 1.2) + P(l, 'none', light(c, 0.32), 1.6, op(0.65));
  };

  /* tents stand on x,y; k is the size. a: A-frame, dome, wall, tarp */
  A.tent = function (x, y, k, kind, c) {
    c = c || '#C8743A'; var g = diag(light(c, 0.45), c, shade(c, 0.25)), g2 = diag(c, shade(c, 0.22), shade(c, 0.42)), ln = shade(c, 0.55), s = '', rope = '#8A6B45';
    if (kind === 'dome') { s = P('M-62 0C-58 -44 -28 -62 2 -62C34 -62 58 -40 62 0C30 5 -30 5 -62 0z', g.url, ln, 2) + P('M14 -62C36 -58 58 -40 62 0C50 2 38 3 28 3.500C36 -22 32 -46 14 -62z', shade(c, 0.35), null, 0, op(0.45)) + P('M-54 -2C-44 -36 -20 -56 14 -61M50 -1C44 -34 20 -56 -12 -61', 'none', '#F2D9A0', 3) + P('M-54 -2C-44 -36 -20 -56 14 -61M50 -1C44 -34 20 -56 -12 -61', 'none', ln, 0.8) + P('M-24 3C-24 -22 -14 -40 -2 -42C10 -40 20 -22 20 3.500z', '#4A3524', ln, 1.8) + P('M-24 3C-24 -22 -14 -40 -2 -42C-14 -30 -14 -10 -20 3z', light(c, 0.35), ln, 1.4) + P('M-50 -14C-44 -34 -30 -48 -14 -54', 'none', WARM, 3, op(0.55)) + P('M-60 -2L-74 3M60 -2L74 3', 'none', rope, 1.6); }
    else if (kind === 'wall') { s = P('M-58 0V-38L0 -78L58 -38V0z', g.url, ln, 2) + P('M0 -78L58 -38V0H30V-36z', shade(c, 0.3), null, 0, op(0.32)) + P('M-66 -34L0 -80L66 -34L62 -29L0 -71L-62 -29z', light(c, 0.2), ln, 2, '') + P('M-16 0L0 -58L16 0z', '#4A3524', ln, 1.8) + P('M-16 0L0 -58Q-4 -26-28 0zM16 0L0 -58Q4 -26 28 0z', light(c, 0.3), ln, 1.5) + P('M-46 -30V-4M-38 -34V-4M40 -34V-4', 'none', ln, 1.4, op(0.35)) + P('M-64 -33L-80 2M64 -33L80 2', 'none', rope, 1.6) + P('M-82 -4l4 9M82 -4l-4 9', 'none', '#5C3D25', 3); }
    else if (kind === 'tarp') { s = P('M-52 4V-50M44 4V-66', 'none', '#6B4A30', 5) + P('M-53.500 2V-48M42.500 2V-64', 'none', '#B98A5C', 1.4) + P('M-74 -24L-44 -56C-10 -60 24 -66 62 -74L46 -34C10 -36 -40 -30 -74 -24z', g.url, ln, 2) + P('M-44 -56C-30 -46 -40 -34 -74 -24M-6 -60C2 -48 0 -42 -10 -33M30 -67C34 -54 28 -44 16 -35', 'none', ln, 1.6, op(0.4)) + P('M-38 -54C-14 -57 20 -62 50 -69', 'none', WARM, 2.6, op(0.6)) + P('M-74 -24L-88 4M46 -34L64 4M62 -74L84 2M-44 -56L-62 3', 'none', rope, 1.5); }
    else { s = P('M-14 -66L46 -58L70 0L26 4z', g2.url, ln, 2) + P('M-14 -66L-62 0L26 4z', g.url, ln, 2) + P('M-16 -58L-34 1.500L-4 3z', '#4A3524', ln, 1.6) + P('M-16 -58C-22 -34 -28 -16 -50 1L-34 1.500z', light(c, 0.35), ln, 1.4) + P('M-6 -58C2 -36 8 -18 12 2M8 -56L36 0M28 -58L54 0', 'none', ln, 1.4, op(0.35)) + P('M-20 -58L-50 -16', 'none', WARM, 2.6, op(0.6)) + P('M-14 -66L-44 -80L-70 2M46 -58L78 2', 'none', rope, 1.5) + P('M-73 -4l5 9M80 -4l-4 9', 'none', '#5C3D25', 2.6); }
    return defs([g, g2]) + A.shadow(x + 6 * k, y + 2 * k, 78 * k, 9 * k, 0.4) + G(x, y, k, s);
  };
  /* a campfire on x,y */
  A.fire = function (x, y, k, o) {
    o = o || {}; var st = '', i; for (i = 0; i < 7; i++) { var a = Math.PI * i / 6; st += A.rock(-Math.cos(a) * 30, 5 + Math.sin(a) * 6, 15, i % 2 ? '#8F857A' : '#A3988A'); }
    return (o.noglow ? '' : A.glow(x, y - 16 * k, 90 * k, '#FFB24A', 0.55)) + G(x, y, k, '<ellipse cx="0" cy="3" rx="28" ry="7" fill="#3A2A20"/>' + P('M-24 4L16 -8M24 4L-16 -8M-8 6L6 -10', 'none', '#3B2415', 7) + P('M-24 3L16 -9M24 3L-16 -9', 'none', '#8A5F3A', 4) + (o.out ? '' : P('M-15 0C-22 -16 -10 -24 -10 -38C-2 -32 0 -26 1 -20C4 -30 4 -42 0 -52C14 -42 22 -20 15 -4C10 4 -10 4 -15 0z', '#E8792B', '#B4531A', 1.2) + P('M-9 0C-13 -10 -5 -16 -5 -26C2 -20 3 -14 4 -10C7 -16 7 -22 6 -28C14 -18 14 -6 9 0C5 3 -5 3 -9 0z', '#F9B93C') + P('M-4 0C-6 -6 -1 -10 0 -16C5 -10 6 -4 4 0C2 2 -2 2 -4 0z', '#FFF0B0') + P('M-12 -50h.01M9 -62h.01M16 -44h.01M-4 -66h.01', 'none', '#FFB24A', 2.4)) + st);
  };
  /* a wooden dock: boards from x to x+w at height y, posts down to y2 */
  A.dock = function (x, y, w, y2, th) {
    th = th || 14; var g = vert('#D2A873', '#A87848'), i, s = '', n = Math.max(2, Math.round(w / 26)), pt = '';
    [0.12, 0.88].forEach(function (t) { var px = x + w * t; s += P('M' + r1(px - 5) + ' ' + y + 'V' + y2 + 'M' + r1(px + 5) + ' ' + y + 'V' + y2, 'none', '#3B2415', 1.5) + '<rect x="' + r1(px - 5) + '" y="' + y + '" width="10" height="' + (y2 - y) + '" fill="#7A5333"/>' + P('M' + r1(px - 2) + ' ' + (y + 6) + 'V' + (y2 - 3), 'none', '#B98A5C', 1.8, op(0.7)); });
    for (i = 1; i < n; i++) pt += 'M' + r1(x + w * i / n) + ' ' + y + 'v' + th;
    return defs([g]) + s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + th + '" rx="1.500" fill="' + g.url + '" stroke="#3B2415" stroke-width="1.800"/>' + P(pt, 'none', '#6B4527', 1.4) + P('M' + (x + 3) + ' ' + (y + 2.500) + 'H' + (x + w - 3), 'none', '#F3D9AC', 2, op(0.8));
  };
  A.boards = function (x, y, w, h, c, step) { c = c || '#C79A66'; step = step || 24; var d = '', i, j, R = rng(x + y + w); for (i = 1; i * step < h; i++) d += 'M' + x + ' ' + r1(y + i * step) + 'h' + w; for (i = 0; i * step < h; i++) for (j = 0; j < w / 150; j++) d += 'M' + r1(x + (j + R()) * 150) + ' ' + r1(y + i * step) + 'v' + r1(Math.min(step, h - i * step)); var g = vert(light(c, 0.2), shade(c, 0.12)); return defs([g]) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + g.url + '"/>' + P(d, 'none', shade(c, 0.4), 1.3, op(0.7)) + A.dabs(x + 4, y + 4, w - 40, h - 8, Math.round(w * h / 1600), [shade(c, 0.2), light(c, 0.4)], 26, 1.3, w, 0, 0.6); };
})();
