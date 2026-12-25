// needs: art.js
/* Plants a Scout should know by sight. Leaflets are drawn with uneven edges, veins, light and shade, and each plant sits where it grows. */
(function (A) {
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function f(v) { return v.toFixed(1); }
  /* one leaflet, stalk end at 0,0, tip up. o: L length, W half width, kind, col, bend, shine, under (pale underside), seed */
  function leaflet(o) {
    var L = o.L, W = o.W, k = o.kind, bend = o.bend || 0, R = rnd((o.seed || 1) * 7919 + 13), N = 32, d = o.col, lt = A.mix(d, "#E9F2A8", 0.34), dk = A.mix(d, "#0E2A12", 0.42), edge = A.mix(d, "#0E2A12", 0.62);
    function mid(t) { return [bend * L * t * (1 - t) * 4 * 0.12 + bend * L * t * t * 0.1, -L * t]; }
    function hump(t, c, w) { var q = (t - c) / w; return Math.exp(-q * q); }
    /* s is -1 for the left edge, 1 for the right edge; out is the side with the thumb of the mitten */
    function half(t, s) {
      var w, out = o.out === s;
      if (k === "ivy") { w = Math.pow(t, 0.5) * Math.pow(1 - t, 0.82) * 1.72; w += 0.05 * Math.sin(t * 19 + s) * (1 - t) * Math.min(1, t * 5); if (out) { w *= 1.1; w += 0.2 * hump(t, 0.36, 0.1) - 0.2 * hump(t, 0.55, 0.07); } else if (o.out) w *= 0.84; else w += 0.12 * hump(t, 0.5, 0.07) - 0.12 * hump(t, 0.62, 0.05); }
      else if (k === "oak") { w = Math.pow(t, 0.62) * Math.pow(1 - t, 0.5) * 1.5; w += 0.17 * Math.min(1, t * 4) * Math.cos((t * 3.1 - 0.06 * s - 0.16) * 2 * Math.PI) * (1 - t * 0.35) * Math.min(1, (1 - t) * 7); }
      else if (k === "sumac") w = Math.pow(t, 0.62) * Math.pow(1 - t, 0.86) * 1.82;
      else { /* saw toothed: creeper and staghorn */
        w = k === "creeper" ? Math.pow(t, 0.92) * Math.pow(1 - t, 1.05) * 3.85 : Math.pow(t, 0.42) * Math.pow(1 - t, 0.95) * 1.62;
        var n = k === "creeper" ? 9 : 13, fr = (t * n) % 1, from = k === "creeper" ? 0.4 : 0.06; if (t > from && t < 0.93) w += (k === "creeper" ? 0.13 : 0.2) * (fr - 0.45);
      }
      return Math.max(0, w) * W;
    }
    var i, t, m, l = [], r = [], NN = k === "stag" ? 52 : k === "creeper" ? 63 : N; for (i = 0; i <= NN; i++) { t = i / NN; m = mid(t); l.push([m[0] - half(t, -1), m[1]]); r.push([m[0] + half(t, 1), m[1]]); }
    function line(p) { return p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L"); }
    var rib = []; for (i = 0; i <= 12; i++) rib.push(mid(i / 12 * 0.97));
    var outl = "M" + line(l) + "L" + line(r.slice().reverse()) + "z", dark = "M" + line(rib) + "L" + line(r.slice().reverse()) + "z";
    if (o.under) { d = A.mix(d, "#E6EDC9", 0.55); lt = A.mix(d, "#FFFFFF", 0.3); dk = A.mix(d, "#4A6B3A", 0.35); edge = A.mix(d, "#2E4A20", 0.6); }
    var g = A.id(), s = '<linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="' + f(-W) + '" y1="' + f(-L * 0.9) + '" x2="' + f(W * 0.9) + '" y2="0"><stop offset="0" stop-color="' + lt + '"/><stop offset=".5" stop-color="' + d + '"/><stop offset="1" stop-color="' + dk + '"/></linearGradient>';
    s += '<path d="' + outl + '" fill="url(#' + g + ')" stroke="' + edge + '" stroke-width="' + (o.line || 1.5) + '" stroke-linejoin="round"/><path d="' + dark + '" fill="#0B2A10" opacity="' + (o.under ? 0.07 : 0.17) + '"/>';
    var n = o.veins || (k === "stag" ? 9 : k === "oak" ? 5 : 7), v = "", sh = "", c = o.rib || A.mix(d, "#F4F7C4", o.under ? 0.2 : 0.55);
    for (i = 0; i < n; i++) [-1, 1].forEach(function (z) {
      var t0 = 0.07 + (i + (z > 0 ? 0.35 : 0)) / n * 0.8, t1 = Math.min(0.97, t0 + (k === "sumac" ? 0.12 : 0.16)), a = mid(t0), b = mid(t1), h = half(t1, z) * 0.9, e = [b[0] + z * h, b[1]], q = [a[0] + z * h * 0.55, a[1] - (a[1] - b[1]) * 0.28];
      v += "M" + f(a[0]) + " " + f(a[1]) + "Q" + f(q[0]) + " " + f(q[1]) + " " + f(e[0]) + " " + f(e[1]);
      if (o.shine && i < n - 1 && R() < 0.72) { var h2 = half(Math.min(0.95, t1 + 0.04), z), y = (a[1] + b[1]) / 2 - L * 0.055; sh += "M" + f(a[0] + z * h2 * 0.24) + " " + f(y + L * 0.012) + "Q" + f(a[0] + z * h2 * 0.5) + " " + f(y - L * 0.025) + " " + f(a[0] + z * h2 * 0.74) + " " + f(y - L * 0.05); }
    });
    s += '<path d="' + v + '" fill="none" stroke="' + dk + '" stroke-width="2" opacity=".35" transform="translate(.8 1)"/><path d="' + v + '" fill="none" stroke="' + c + '" stroke-width="1.1" opacity=".85" stroke-linecap="round"/><path d="M' + line(rib) + '" fill="none" stroke="' + c + '" stroke-width="' + (o.L > 60 ? 2.4 : 1.7) + '" stroke-linecap="round"/>';
    if (sh) s += '<path d="' + sh + '" fill="none" stroke="#fff" stroke-width="' + f(L * 0.045) + '" stroke-linecap="round" opacity=".27"/>';
    if (o.fuzz) { var z = ""; for (i = 0; i < 46; i++) { t = 0.08 + R() * 0.84; var side = R() < 0.5 ? -1 : 1, p = mid(t), x = p[0] + side * half(t, side) * R() * 0.9; z += "M" + f(x) + " " + f(p[1]) + "l" + f(side * 2.2) + " -3.4"; } s += '<path d="' + z + '" stroke="#FFFFFF" stroke-width=".9" opacity=".8" stroke-linecap="round"/>'; }
    return s;
  }
  function at(x, y, deg, o) { var body = leaflet(o); return (o.shadow === false ? "" : '<g transform="translate(' + (x + 4) + " " + (y + 7) + ") rotate(" + deg + ')" opacity=".2"><path d="M0 0Q' + f(-o.W * 1.3) + " " + f(-o.L * 0.45) + " 0 " + f(-o.L) + "Q" + f(o.W * 1.3) + " " + f(-o.L * 0.45) + ' 0 0z" fill="#101A0C"/></g>') + '<g transform="translate(' + x + " " + y + ") rotate(" + deg + ')">' + body + "</g>"; }
  A.leaflet = at;
  function stalk(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + A.mix(c, "#1A0E08", 0.55) + '" stroke-width="' + (w + 1.8) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + f(w * 0.28) + '" stroke-linecap="round" opacity=".35" transform="translate(' + f(-w * 0.2) + " " + f(-w * 0.2) + ')"/>'; }
  /* three leaflets on one stalk: x,y is where they meet, deg the way the middle one points, k the size */
  A.three = function (kind, x, y, deg, k, o) {
    o = o || {}; var ivy = kind === "ivy", red = ivy ? "#A8432E" : "#8C6A3E", s = o.seed || 1, L = 104, side = ivy ? 74 : 66, mid = ivy ? 26 : 13;
    function lf(px, py, a, q) { return at(px, py, a, Object.assign({ kind: kind, col: o.col || (ivy ? "#3F8B3C" : "#5E8F3F"), shine: ivy, under: o.under, fuzz: o.under }, q)); }
    var g = lf(-2, -2, -side, { L: L * 0.86, W: ivy ? 38 : 32, out: -1, seed: s, bend: -0.6 }) + lf(2, -2, side, { L: L * 0.86, W: ivy ? 38 : 32, out: 1, seed: s + 1, bend: 0.6, col: o.col2 || (ivy ? "#387F38" : "#55853A") });
    g += stalk("M0 0V" + -mid, red, 3) + lf(0, -mid, 0, { L: L * (ivy ? 1.04 : 1), W: ivy ? 42 : 37, seed: s + 2, bend: o.bend || 0.2, col: o.col3 || (ivy ? "#469542" : "#679A45") }) + '<circle r="3.4" fill="' + red + '"/>';
    return '<g transform="translate(' + x + " " + y + ") rotate(" + deg + ") scale(" + k + ')">' + g + "</g>";
  };
  function bark(x, w, h, seed, a, b) {
    var g = A.id(), R = rnd(seed), s = '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + A.mix(a, "#1C120B", 0.45) + '"/><stop offset=".32" stop-color="' + b + '"/><stop offset=".68" stop-color="' + a + '"/><stop offset="1" stop-color="' + A.mix(a, "#1C120B", 0.6) + '"/></linearGradient><path d="M' + x + " -4Q" + (x + 7) + " " + h / 2 + " " + (x - 9) + " " + (h + 4) + "H" + (x + w + 11) + "Q" + (x + w - 6) + " " + h / 2 + " " + (x + w) + ' -4z" fill="url(#' + g + ')"/>', d = "", e = "";
    for (var i = 0; i < w / 5; i++) { var px = x + 6 + R() * (w - 12), y = -10 + R() * 20; while (y < h) { var l = 22 + R() * 44, q = (R() - 0.5) * 9; d += "M" + f(px) + " " + f(y) + "q" + f(q) + " " + f(l / 2) + " " + f(q * 0.3) + " " + f(l); e += "M" + f(px + 2.6) + " " + f(y + 3) + "q" + f(q) + " " + f(l / 2) + " " + f(q * 0.3) + " " + f(l - 6); y += l + 5 + R() * 14; } }
    return s + '<path d="' + d + '" fill="none" stroke="#2C1D12" stroke-width="2.6" opacity=".5" stroke-linecap="round"/><path d="' + e + '" fill="none" stroke="#F3E2C2" stroke-width="1.3" opacity=".3" stroke-linecap="round"/>';
  }
  /* soft out-of-focus leaves and light behind the plant */
  function woods(seed, a, b, dots) { var g = A.id(), R = rnd(seed), s = '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient><rect width="360" height="270" fill="url(#' + g + ')"/>'; for (var i = 0; i < 34; i++) s += '<circle cx="' + f(R() * 360) + '" cy="' + f(R() * 270) + '" r="' + f(9 + R() * 24) + '" fill="' + dots[i % dots.length] + '" opacity="' + (0.08 + R() * 0.12).toFixed(2) + '"/>'; return s; }
  function berries(x, y, n, o) { var R = rnd(o.seed || 5), s = "", st = "", b = ""; for (var i = 0; i < n; i++) { var py = y + 14 + i * o.gap, px = x + (i % 2 ? 1 : -1) * (5 + R() * o.w) * (1 - i / n * 0.45); st += "M" + f(x + (i * 0.6)) + " " + f(py - 11) + "Q" + f((x + px) / 2) + " " + f(py - 9) + " " + f(px) + " " + f(py - 3); b += '<g transform="translate(' + f(px) + " " + f(py) + ')"><circle r="' + o.r + '" fill="' + o.col + '" stroke="' + o.edge + '" stroke-width="1.3"/><circle cx="' + f(-o.r * 0.3) + '" cy="' + f(-o.r * 0.35) + '" r="' + f(o.r * 0.32) + '" fill="#fff" opacity=".9"/></g>'; } st += "M" + x + " " + y + "L" + f(x + n * 0.6) + " " + f(y + 4 + n * o.gap); return '<path d="' + st + '" fill="none" stroke="' + o.stem + '" stroke-width="1.8" stroke-linecap="round"/>' + b; }
  /* leaflets in pairs along one stalk that runs from x,y toward deg and curves by sag */
  function feather(kind, x, y, deg, len, pairs, o) {
    var a = deg * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), sag = o.sag || 0, P = [], s = "", i;
    function pt(t) { return [x + ux * len * t, y + uy * len * t + sag * t * t]; }
    function dir(t) { return Math.atan2(ux * len, -(uy * len + 2 * sag * t)) * 180 / Math.PI; }
    for (i = 0; i <= 14; i++) P.push(pt(i / 14)); var line = "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join("L"), front = "";
    for (i = 0; i < pairs; i++) { var t = o.from + (0.94 - o.from) * i / (pairs - 1), p = pt(t), D = dir(t), z = Math.sin(Math.PI * (0.22 + 0.62 * i / (pairs - 1))) * (o.taper || 1), lean = o.lean - 10 * i / pairs;
      s += at(p[0], p[1], D - lean, { kind: kind, L: o.L * z, W: o.W * z, col: o.cols[i % o.cols.length], shine: o.shine, seed: i * 3 + 1, bend: -0.5, rib: o.rib }) + at(p[0], p[1], D + lean, { kind: kind, L: o.L * z, W: o.W * z, col: o.cols[(i + 1) % o.cols.length], shine: o.shine, seed: i * 3 + 2, bend: 0.5, rib: o.rib }); }
    var tip = pt(1); s += at(tip[0], tip[1], dir(1), { kind: kind, L: o.L * 0.86, W: o.W * 0.86, col: o.cols[0], shine: o.shine, seed: 40, rib: o.rib });
    s += stalk(line, o.stalk, o.w || 4); if (o.hairs) { var R = rnd(77), h = ""; for (i = 0; i < 70; i++) { var q = pt(i / 70); h += "M" + f(q[0]) + " " + f(q[1]) + "l" + f((R() - 0.5) * 6) + " " + f((i % 2 ? 1 : -1) * (4 + R() * 3)); } s += '<path d="' + h + '" stroke="' + o.hairs + '" stroke-width="1" opacity=".75"/>'; }
    return s;
  }
  var ART = {
    ivy: function () {
      var s = woods(11, "#CFE3B4", "#8FB276", ["#F5F3C9", "#5E8F54", "#B7D48C", "#3F6E43"]) + bark(92, 176, 270, 21, "#8A7258", "#B09A7C"), R = rnd(9), v = "M226 276C214 226 236 196 222 156C208 118 228 74 214 -6", h = "", i;
      for (i = 0; i < 120; i++) { var t = i / 119, y = 272 - t * 276, x = 222 + 7 * Math.sin(t * 9 + 2.2) - 4 * t; h += "M" + f(x) + " " + f(y) + "l" + f((i % 2 ? -1 : 1) * (7 + (i * 7 % 10))) + " " + f((i * 3 % 9) - 3); }
      s += '<path d="' + h + '" stroke="#4A2D1A" stroke-width="1.3" opacity=".85" stroke-linecap="round"/>' + stalk(v, "#7A4E30", 9);
      s += stalk("M221 60Q250 62 270 50", "#A8432E", 2.6) + A.three("ivy", 270, 50, 62, 0.42, { seed: 21, col: "#4E9A48" }) + stalk("M228 236Q258 238 280 222", "#A8432E", 3) + A.three("ivy", 280, 222, 66, 0.5, { seed: 31 });
      return s + stalk("M226 208Q184 200 150 160", "#A8432E", 4) + A.three("ivy", 146, 156, -14, 1.02, { seed: 3 });
    },
    oak: function () {
      var s = woods(5, "#EFE6C4", "#C9B98A", ["#FFF6D8", "#9BAA6A", "#D9C58F", "#7E9560"]), R = rnd(4), n = "", i; s += '<path d="M0 214Q90 200 180 212T360 206V270H0z" fill="#D8BE8A"/>'; for (i = 0; i < 60; i++) n += "M" + f(R() * 360) + " " + f(218 + R() * 50) + "l" + f((R() - 0.5) * 26) + " " + f((R() - 0.5) * 10); s += '<path d="' + n + '" stroke="#8E5F34" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>';
      s += stalk("M196 274C190 232 204 204 196 168C190 136 204 104 216 70", "#8A6238", 7) + stalk("M198 184Q240 176 262 158", "#9A7444", 4) + stalk("M200 128Q176 128 152 146", "#9A7444", 3.6) + stalk("M214 76Q230 66 238 62", "#9A7444", 3);
      s += A.three("oak", 238, 62, 46, 0.5, { seed: 9 }) + berries(206, 196, 7, { seed: 3, gap: 7, w: 9, r: 5, col: "#EADFB6", edge: "#8C7440", stem: "#7A5333" });
      return s + A.three("oak", 262, 160, 62, 0.72, { seed: 14, under: true, col: "#6E9A55" }) + A.three("oak", 146, 150, -16, 1.04, { seed: 2 });
    },
    sumac: function () {
      var s = woods(8, "#D5E6D0", "#8DB6A8", ["#F1F7DA", "#4F8166", "#A9CBA4", "#6E9A86"]), i, g = ""; s += '<path d="M0 196Q90 188 180 196T360 192V270H0z" fill="#6E9CA0"/><path d="M0 196Q90 188 180 196T360 192V204Q270 200 180 206T0 206z" fill="#4E7A5A" opacity=".55"/><path d="M14 224h60M120 238h74M236 222h52M288 248h60M40 256h48" stroke="#D9EEF0" stroke-width="2.4" opacity=".75" stroke-linecap="round"/>';
      [[18, 210, 92], [30, 214, 74], [330, 206, 104], [344, 212, 82], [318, 214, 66]].forEach(function (c, j) { g += '<path d="M' + c[0] + " " + c[1] + "q" + (j % 2 ? 5 : -5) + " " + -c[2] / 2 + " 0 " + -c[2] + '" stroke="#4E7A4A" stroke-width="3" fill="none"/>' + (j % 2 ? "" : '<rect x="' + (c[0] - 4) + '" y="' + (c[1] - c[2] - 4) + '" width="8" height="26" rx="4" fill="#7A4A26"/>'); }); s += g;
      s += stalk("M64 276C76 220 72 170 92 132", "#8A7A66", 9) + berries(98, 150, 12, { seed: 8, gap: 7, w: 15, r: 5.6, col: "#F6F4E4", edge: "#8A8A6E", stem: "#8E2B1C" });
      return s + feather("sumac", 92, 134, 72, 188, 5, { sag: 44, from: 0.2, L: 86, W: 23, lean: 62, cols: ["#3F8B45", "#4A9A4C", "#38803F"], shine: 1, rib: "#E9B79C", stalk: "#C23A28", w: 5 });
    },
    stag: function () {
      var s = woods(14, "#CFE6F2", "#F2E6B8", ["#FFFFFF", "#F6EFC6"]) + '<path d="M0 196Q110 150 230 176T360 160V270H0z" fill="#C9BE72"/><path d="M0 226Q120 200 360 214V270H0z" fill="#B5A65C"/><path d="M196 270Q250 226 360 214V236Q300 244 276 270z" fill="#A9A49A"/><path d="M250 262Q286 234 352 226" stroke="#F6EBD0" stroke-width="2.4" stroke-dasharray="12 9" fill="none"/>', R = rnd(6), h = "", b = "", i;
      s += stalk("M118 276C124 226 116 186 124 118", "#8E5A3C", 12); for (i = 0; i < 90; i++) { var y = 122 + i * 1.7, z = i % 2 ? -1 : 1; h += "M" + f(120 + z * 6) + " " + f(y) + "l" + f(z * (4 + R() * 4)) + " " + f((R() - 0.5) * 4); } s += '<path d="' + h + '" stroke="#C79A78" stroke-width="1.1"/>';
      s += feather("stag", 118, 176, -78, 150, 7, { sag: 50, from: 0.16, L: 52, W: 11, lean: 66, cols: ["#4F8E45", "#5B9C4C"], stalk: "#A8553C", w: 3.4, hairs: "#C79A78" });
      s += feather("stag", 122, 140, 76, 226, 9, { sag: 62, from: 0.13, L: 78, W: 15, lean: 64, cols: ["#4F8E45", "#5C9F4D", "#478340"], stalk: "#A8553C", w: 4.6, hairs: "#D9B08E" });
      for (i = 0; i < 190; i++) { var t = (i * 37 % 190) / 190, w = 21 * Math.pow(Math.sin(Math.PI * (0.12 + 0.8 * (1 - t))), 0.8); b += '<circle cx="' + f(124 + (R() - 0.5) * 2 * w) + '" cy="' + f(122 - t * 94) + '" r="' + f(3.4 + R() * 1.6) + '" fill="' + ["#B3202A", "#D13A3A", "#8E1722", "#C22C30"][i % 4] + '"/>'; }
      return s + '<path d="M124 22Q152 52 146 92Q142 122 124 126Q106 122 102 92Q98 52 124 22z" fill="#8E1722"/>' + b;
    },
    creeper: function () {
      var s = woods(17, "#D9E8B8", "#9DBD80", ["#F7F3CC", "#6A9A5C", "#C2DA98"]), i, g = ""; [[-6, 74], [76, 74], [158, 74], [240, 74], [322, 74]].forEach(function (p, j) { g += '<rect x="' + p[0] + '" y="18" width="' + p[1] + '" height="262" fill="' + ["#B08A5C", "#A67F52", "#B8925F", "#A98457", "#B08A5C"][j] + '" stroke="#5E4022" stroke-width="2"/><path d="M' + (p[0] + 18) + " 22q6 120 -2 250M" + (p[0] + 44) + " 22q-8 90 4 250M" + (p[0] + 60) + ' 60q4 80 -2 200" stroke="#6E4B28" stroke-width="1.6" opacity=".45" fill="none"/>'; }); s += g;
      s += stalk("M-6 238C60 216 96 232 150 206C206 178 250 60 368 38", "#8C5A3A", 6);
      function tendril(x, y, z) { return '<path d="M' + x + " " + y + "q" + 14 * z + " 6 " + 22 * z + " 18M" + (x + 10 * z) + " " + (y + 5) + "q" + 10 * z + " -2 " + 18 * z + " 4M" + (x + 15 * z) + " " + (y + 10) + "q0 8 " + 3 * z + ' 16" stroke="#8A4A34" stroke-width="2" fill="none" stroke-linecap="round"/>' + [[22 * z, 18], [28 * z, 9], [18 * z, 26]].map(function (d) { return '<circle cx="' + (x + d[0]) + '" cy="' + (y + d[1]) + '" r="3.4" fill="#A85A42" stroke="#5E2A1C" stroke-width="1"/>'; }).join(""); }
      s += tendril(66, 224, -1) + tendril(286, 74, 1);
      function five(x, y, deg, k, seed) { var o = ""; [[-112, 0.72], [112, 0.72], [-57, 0.92], [57, 0.92], [0, 1]].forEach(function (a, j) { o += at(0, 0, a[0], { kind: "creeper", L: 98 * a[1], W: 25 * a[1], col: ["#37803F", "#327A3C", "#3F8C46", "#3A8542", "#479A4E"][j], seed: seed + j, bend: a[0] / 160 }); }); return '<g transform="translate(' + x + " " + y + ") rotate(" + deg + ") scale(" + k + ')">' + o + '<circle r="3.6" fill="#B0523A"/></g>'; }
      s += stalk("M258 92Q282 116 296 146", "#B0523A", 3) + five(296, 148, 150, 0.56, 9) + '<g>' + stalk("M330 50Q322 74 316 92", "#C24A3A", 2.4) + [[306, 92], [318, 98], [328, 90], [310, 104], [324, 106]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.4" fill="#2C3A66" stroke="#141C36" stroke-width="1.2"/><circle cx="' + (p[0] - 1.6) + '" cy="' + (p[1] - 1.8) + '" r="1.5" fill="#AFC0E6"/>'; }).join("") + "</g>";
      return s + stalk("M150 206Q146 180 142 152", "#B0523A", 4) + five(140, 146, -6, 1.06, 2);
    }
  };
  A.plantScene = function (kind) { return ART[kind](); };
  A.plant = function (kind) { var c = A.id(); return '<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" style="max-width:460px;margin:0 auto;border-radius:10px"><clipPath id="' + c + '"><rect width="360" height="270" rx="10"/></clipPath><g clip-path="url(#' + c + ')">' + ART[kind]() + "</g></svg>"; };
})(window.SS.art);
