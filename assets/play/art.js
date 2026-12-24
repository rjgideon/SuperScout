/* Shared drawings and icons for the care simulations. Flat, mild and friendly on purpose. */
(function () {
  'use strict';
  var A = SS.art = {};
  A.skins = ['#F2C9A5', '#C98F62', '#8A5A3B', '#E0AC7E', '#A9714B', '#6B4329'];
  function dark(hex, f) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(hex.substr(i, 2), 16) * (f || 0.72)).toString(16)).slice(-2); }).join(''); }
  A.dark = dark;
  function wrap(inner, bg) { return '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="280" fill="' + (bg || '#E3F0EA') + '"/>' + inner + '</svg>'; }
  A.wrap = wrap;
  /* body part from thick rounded strokes: outlines first, then fill, so the joints blend */
  function limb(parts, skin) {
    var o = dark(skin), a = '', b = '';
    parts.forEach(function (p) { a += '<path d="' + p[0] + '" stroke="' + o + '" stroke-width="' + (p[1] + 5) + '"/>'; b += '<path d="' + p[0] + '" stroke="' + skin + '" stroke-width="' + p[1] + '"/>'; });
    return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + a + b + '</g>';
  }
  var FORE = 'M-30 104C40 102 105 108 148 115C172 119 188 125 212 129L212 171C188 174 172 180 148 185C105 192 40 197 -30 196z';
  /* forearm and the back of the hand, thumb up; the wrist is near 206,150 */
  A.arm = function (skin) { return '<rect x="-10" y="92" width="60" height="122" rx="10" fill="#4A6B8A"/><path d="' + FORE + '" fill="' + skin + '" stroke="' + dark(skin) + '" stroke-width="5"/><g transform="translate(210 150) rotate(90) scale(.62)">' + A.hand(skin, { side: 'back', spread: 0.45, k: 0.62 }) + '</g><path d="' + FORE + '" fill="' + skin + '"/><path d="M-10 92h52q10 60 0 122h-52z" fill="#5B7FA3" stroke="#3B5873" stroke-width="3"/>'; };
  A.knee = function (skin) { return limb([['M-30 96 L196 112', 100], ['M200 112 L214 320', 84]], skin) + '<path d="M-10 40L92 48q12 54 0 112L-10 152z" fill="#7A8F5A" stroke="#56683B" stroke-width="3"/><path d="M176 92q22-16 46 0M170 136q26 18 54-2" fill="none" stroke="' + dark(skin) + '" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>'; };
  A.foot = function (skin) {
    var d = dark(skin);
    return '<path d="M91 -10L93 118Q92 150 84 174Q74 204 82 226Q90 247 118 247Q146 247 166 240Q196 232 226 240Q256 248 284 247Q307 246 309 231Q310 216 296 208Q272 199 246 190Q212 178 188 162Q168 146 166 112L168 -10z" fill="' + skin + '" stroke="' + d + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<g fill="none" stroke="' + d + '" stroke-width="2.5" stroke-linecap="round" opacity=".6"><path d="M118 156q-9 12 1 24q12 4 17 -8M270 226q14 -2 22 6M272 204q5 5 5 11"/></g>' + A.nail(296, 215, 112, 11, 14, skin) + '<rect y="250" width="360" height="30" fill="#B9A27A"/>';
  };
  A.sole = function (skin) {
    skin = A.palmside(skin); var d = dark(skin), e = ' fill="' + skin + '" stroke="' + d + '" stroke-width="5"', body = 'M126 104Q124 86 144 82Q190 72 236 90Q248 100 243 124Q236 158 228 190Q224 218 220 236Q210 262 180 262Q150 262 141 238Q136 222 146 198Q152 180 142 158Q130 134 126 104z';
    return '<path d="' + body + '"' + e + '/>' + [[146, 62, 19, 25, -4], [180, 52, 12.5, 18, 2], [205, 57, 11.5, 16.5, 8], [226, 67, 10.5, 15, 14], [243, 82, 9.5, 13.5, 22]].map(function (t) { return '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + t[3] + '" transform="rotate(' + t[4] + ' ' + t[0] + ' ' + t[1] + ')"' + e + '/>'; }).join('') +
      '<path d="' + body + '" fill="' + skin + '"/><g fill="none" stroke="' + d + '" stroke-width="2.5" stroke-linecap="round" opacity=".4"><path d="M140 88Q190 74 236 96M142 132Q180 150 230 136M160 236Q180 244 202 236"/></g>';
  };
  /* open palm, fingers up. A.tips are the fingertips (index, middle, ring, little) for marks and bandages */
  A.palm = function (skin, tips) { return '<g transform="translate(178 276)">' + A.hand(skin, { arm: 30, tips: tips }) + '</g>'; };
  A.tips = [[126, 72, -8], [163, 52, -2], [200, 62, 4], [234, 99, 12]];
  // ---- hands ----
  /* One natural hand for the whole site. It points up, with the wrist at 0,0 and the longest fingertip near 0,-232, thumb on the left.
     A palm with the thumb on the left is the same shape as the back of the other hand, so one outline does both.
     A.hand(skin, o): side 'palm|back', spread (0 together, 1 wide), pose 'open|vee|two|fist|grip' (all but open are seen from the back, with the thumb and the other fingers folded away; grip curls over something), glove (a color), plain (no lines or nails, for small sizes), tips (a color for sore or frozen fingertips), arm (length of forearm to draw), k (the scale it will be shown at, so its outline matches the picture around it) */
  function spline(p) {
    var n = p.length, d = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1), i, a, b, c, e;
    for (i = 0; i < n; i++) { a = p[(i + n - 1) % n]; b = p[i]; c = p[(i + 1) % n]; e = p[(i + 2) % n]; d += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(' '); }
    return d + 'z';
  }
  /* share of the length, half width: a little wider at each joint, round at the tip */
  var SHAPE = [[-0.24, 0.5], [0.02, 0.505], [0.22, 0.485], [0.43, 0.495], [0.6, 0.46], [0.75, 0.455], [0.88, 0.405], [0.965, 0.27]];
  /* base x, base y, lean, length, width, bend */
  var FINGERS = [[-38, -122, -9, 88, 25.5, 3], [-11, -129, -2.5, 101, 26.5, 1.5], [16, -126, 4.5, 94, 25.5, -1.5], [41, -112, 12, 73, 22.5, -4]];
  function finger(f, lean, len) {
    var t = (f[2] * lean) * Math.PI / 180, L = f[3] * len, u = [Math.sin(t), -Math.cos(t)], v = [Math.cos(t), Math.sin(t)];
    function at(s, w) { var k = f[5] * 4 * s * (s - 1) * (s > 0 ? 1 : 0) * len; return [f[0] + u[0] * L * s + v[0] * (w * f[4] + k), f[1] + u[1] * L * s + v[1] * (w * f[4] + k)]; }
    return { at: at, w: f[4], L: L, a: f[2] * lean, tip: spline([[0.72, -0.44], [0.8, -0.44], [0.88, -0.405], [0.965, -0.27], [1, 0], [0.965, 0.27], [0.88, 0.405], [0.8, 0.44], [0.72, 0.44], [0.69, 0]].map(function (q) { return at(q[0], q[1]); })), d: spline(SHAPE.map(function (q) { return at(q[0], -q[1]); }).concat([at(1, 0)], SHAPE.slice().reverse().map(function (q) { return at(q[0], q[1]); }))) };
  }
  function cross(F, s, w, sag) { var a = F.at(s, -w), b = F.at(s, w), m = F.at(s + sag, 0); return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'Q' + m[0].toFixed(1) + ' ' + m[1].toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
  /* a soft rounded nail that sits inside the fingertip */
  function nail(x, y, a, w, h, skin) {
    var c = mix(skin, '#FFE9E2', lum(skin) > 0.6 ? 0.55 : 0.42), r = w / 2;
    return '<path transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(1) + ')" d="M' + -r + ' ' + (-h * 0.1) + 'Q' + -r + ' ' + -h * 0.52 + ' 0 ' + -h * 0.55 + 'Q' + r + ' ' + -h * 0.52 + ' ' + r + ' ' + (-h * 0.1) + 'Q' + r * 1.02 + ' ' + h * 0.46 + ' 0 ' + h * 0.48 + 'Q' + -r * 1.02 + ' ' + h * 0.46 + ' ' + -r + ' ' + (-h * 0.1) + 'z" fill="' + c + '" stroke="' + mix(skin, dark(skin), 0.55) + '" stroke-width="1.2"/>';
  }
  A.nail = nail;
  A.hand = function (skin, o) {
    o = o || {}; var tuck = !!o.pose && o.pose !== 'open', shut = o.pose === 'fist' || o.pose === 'grip', back = tuck || o.side === 'back', s = o.glove || (back ? skin : A.palmside(skin)), d = dark(s), sp = o.spread == null ? 1 : o.spread, arm = o.arm || 0, bare = o.plain || o.glove, z = 1 / (o.k || 1);
        var F = FINGERS.map(function (f, i) { var lean = o.pose === 'vee' ? [1.9, -5, 1, 1][i] : tuck ? [0.3, 0.6, 1, 1][i] : 0.35 + 0.65 * sp; return finger(f, shut ? 0.4 : lean, o.pose === 'grip' ? 0.5 : shut || (tuck && i > 1) ? 0.27 : 1); });
    var out = sp;
    var palm = 'M-33 ' + arm + 'L-33 4Q-34 -14 -44 -34Q-56 -60 -54 -88Q-53 -112 -50 -126Q-38 -136 -24 -132Q-10 -142 3 -134Q17 -140 29 -128Q42 -128 52 -114Q58 -92 55 -66Q52 -32 38 -10Q34 -2 34 6L34 ' + arm + 'z';
    var q = 1 - out, T = tuck ? spline([[-32, -14], [-50, -44], [-60, -72], [-58, -92], [-48, -104], [-34, -90], [-26, -40]])
      : spline([[-30, -6], [-46, -32], [-62, -58 - 6 * q], [-79 + q, -80 - 11 * q], [-93 + 4 * q, -99 - 14 * q], [-106 + 9 * q, -117 - 15 * q], [-110 + 13 * q, -128 - 13 * q], [-104 + 15 * q, -137 - 12 * q], [-94 + 14 * q, -134 - 13 * q], [-79 + 11 * q, -119 - 13 * q], [-68 + 9 * q, -107 - 12 * q], [-54 + 4 * q, -97 - 9 * q], [-44, -88], [-26, -60]]);
    var line = '<g fill="none" stroke="' + d + '" stroke-linecap="round" stroke-width="' + Math.min(2 * z, 3) + '" opacity=".5">', edge = ' stroke="' + d + '" stroke-width="' + 5 * z + '" stroke-linejoin="round"';
    var thin = ' stroke="' + d + '" stroke-width="' + 1.6 * z + '"', g = [palm, T].concat(F.map(function (f) { return f.d; })).map(function (p) { return '<path d="' + p + '"' + edge + '/>'; }).join('');
    F.forEach(function (f) { g += '<path d="' + f.d + '"' + thin + '/>'; });
    g += '<path d="' + palm + '"/><path d="' + T + '"/>';
    if (o.tips) F.forEach(function (f) { g += '<path d="' + f.tip + '" fill="' + o.tips + '"/>'; });
    if (!bare) {
      g += '<path d="M-31 -2Q-46 -30 -58 -52Q-50 -84 -28 -74Q-6 -58 -16 -22Q-20 -6 -31 -2z" fill="' + d + '" opacity="' + (back ? 0 : 0.1) + '"/>' + line;
      if (back) {
        F.forEach(function (f, i) { if (!tuck || (i < 2 && !shut)) g += '<path d="' + cross(f, 0.4, 0.2, 0.02) + cross(f, 0.46, 0.24, -0.02) + cross(f, 0.72, 0.16, 0.012) + '"/><path d="' + cross(f, -0.13 - (i === 3 ? 0.04 : 0), 0.26, 0.07) + '" opacity=".7"/>'; });
        g += '<path d="M-52 -92Q-46 -78 -48 -64"/></g>';
        F.forEach(function (f, i) { var p = f.at(0.875, 0); if (!tuck || (i < 2 && !shut)) g += nail(p[0], p[1], f.a, f.w * 0.5, f.w * 0.62, s); });
        if (!tuck) g += nail(-99.5 + 13 * q, -124.5 - 13 * q, -38 + 8 * q, 13.5, 17, s);
      } else {
        F.forEach(function (f) { g += '<path d="' + cross(f, 0.05, 0.36, -0.03) + cross(f, 0.43, 0.36, -0.025) + cross(f, 0.73, 0.32, -0.02) + '"/>'; });
        g += '<path d="M-48 -88Q-14 -92 6 -72Q18 -58 40 -56"/><path d="M52 -92Q22 -84 4 -100Q-6 -110 -10 -122"/><path d="M-47 -86Q-18 -78 -14 -46Q-13 -22 -22 -6"/><path d="M' + (-92 + 5 * q) + ' ' + (-98.5 - 14 * q) + 'q7 -2 9.5 -9.5M-26 4Q0 10 27 3" opacity=".7"/></g>';
      }
    }
    return '<g fill="' + s + '">' + g + '</g>';
  };
  /* The same hand put into a picture: wrist at x,y, fingers toward deg (0 up, 90 right), at scale k */
  A.handAt = function (skin, x, y, deg, k, o) { o = Object.assign({ k: k * 5 / 2 / ((o && o.line) || 2.5) }, o); return '<g transform="translate(' + x + ' ' + y + ') rotate(' + deg + ') scale(' + (o.flip ? -k : k) + ' ' + k + ')">' + A.hand(skin, o) + '</g>'; };
  /* A forearm from the elbow to the wrist with a hand on the end, for people in scenes.
     o: w (width at the wrist), turn (degrees the hand bends from the forearm), flip (thumb on the other side), line (outline width), over (only the hand, to lay it on top of another arm), and everything A.hand takes */
  A.reach = function (skin, x1, y1, x2, y2, o) {
    o = Object.assign({ plain: true, spread: 0.2, side: 'back' }, o); var w = o.w || 16, k = w / 64, a = Math.atan2(y2 - y1, x2 - x1), n = [-Math.sin(a), Math.cos(a)], line = o.line || 2.5, s = o.side === 'palm' ? A.palmside(skin) : skin;
    o.k = k * 5 / (2 * line);
    function q(x, y, h) { return (x + n[0] * h).toFixed(1) + ' ' + (y + n[1] * h).toFixed(1); }
    var h = w / 2, H = h * 1.35, f = 'M' + q(x1, y1, H) + 'L' + q(x2, y2, h) + 'L' + q(x2, y2, -h) + 'L' + q(x1, y1, -H) + 'A' + H.toFixed(1) + ' ' + H.toFixed(1) + ' 0 0 0 ' + q(x1, y1, H) + 'z';
    var c = Math.cos(a), S = Math.sin(a), patch = 'M' + q(x2 - c * 14, y2 - S * 14, h) + 'L' + q(x2 + c * 3, y2 + S * 3, h - 0.5) + 'L' + q(x2 + c * 3, y2 + S * 3, 0.5 - h) + 'L' + q(x2 - c * 14, y2 - S * 14, -h) + 'z';
    return (o.over ? '' : '<path d="' + f + '" fill="' + skin + '" stroke="' + dark(skin) + '" stroke-width="' + 2 * line + '" stroke-linejoin="round"/>') + '<g transform="translate(' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ') rotate(' + (a * 180 / Math.PI + 90 + (o.turn || 0)).toFixed(1) + ') scale(' + (o.flip ? -k : k).toFixed(3) + ' ' + k.toFixed(3) + ')">' + A.hand(skin, o) + '</g><path d="' + (o.over ? patch : f + patch) + '" fill="' + skin + '"/>';
  };
  /* Two hands pushing on a chest, seen from the side: heel of one hand down, the other on top, fingers laced and held up, arms straight.
     x,y is the spot under the heel of the hand */
  A.press = function (skin, x, y, k) {
    var d = dark(skin), e = ' fill="' + skin + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><path d="M14 -34L62 -152L86 -144L34 -20z"' + e + '/>' +
      '<path d="M-22 -4Q-26 -14 -20 -24L-6 -36Q8 -40 20 -30Q34 -22 40 -18L62 -20Q70 -20 70 -14Q70 -9 62 -8L40 -4Q20 2 -10 0Q-18 0 -22 -4z"' + e + '/>' +
      '<path d="M-44 -152L-20 -152L-2 -60Q0 -48 10 -44Q26 -38 36 -30L58 -34Q67 -35 68 -29Q68 -24 60 -22L36 -17Q14 -12 -4 -18Q-20 -24 -23 -40z"' + e + '/>' +
      '<g fill="none" stroke="' + d + '" stroke-width="2" stroke-linecap="round" opacity=".6"><path d="M38 -30q3 6 0 12M38 -17q3 6 1 12M-16 -52q6 4 12 1M50 -32q2 4 1 8M52 -19q2 4 1 9"/></g></g>';
  };
  // ---- people ----
  /* mix two colors, t = share of the second one */
  function mix(a, b, t) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16)).slice(-2); }).join(''); }
  function lum(c) { return (parseInt(c.substr(1, 2), 16) * 0.3 + parseInt(c.substr(3, 2), 16) * 0.59 + parseInt(c.substr(5, 2), 16) * 0.11) / 255; }
  A.mix = mix;
  /* How a sign looks on this person's own skin: sore skin is pink or red on light skin and a darker, purplish brown on dark skin.
     Skin short of blood turns gray or ashen from its own color, never one gray for everybody. */
  A.sore = function (skin) { return lum(skin) > 0.66 ? '#E0503A' : lum(skin) > 0.52 ? '#B23A2C' : '#5E1F26'; };
  A.ashen = function (skin) { return mix(skin, '#AEB0AC', lum(skin) > 0.66 ? 0.62 : 0.44); };
  A.palmside = function (skin) { return lum(skin) < 0.6 ? mix(skin, '#F0C6A6', 0.5) : skin; };
  /* Hair and head coverings, drawn around a face centered at 180,122. "b" goes behind the head, "f" in front.
     Styles: short, fade, coils, curls, long, braids, locs, puffs, bun, bald, hijab, patka */
  function dots(list, r, f, s) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2.5"' : '') + '/>'; }).join(''); }
  function strands(ds, w, f) { var o = dark(f, 0.6); return '<g fill="none" stroke-linecap="round">' + ds.map(function (d) { return '<path d="' + d + '" stroke="' + o + '" stroke-width="' + (w + 4) + '"/><path d="' + d + '" stroke="' + f + '" stroke-width="' + w + '"/>'; }).join('') + '</g>'; }
  var CAP = 'M117 108q-7-64 63-66t63 66q-10-30-34-36-29-8-58 0-24 6-34 36z';
  A.hair = function (style, c, cloth) {
    var o = dark(c, 0.6), k = cloth || '#2F6FA8', kd = dark(k), cap = '<path d="' + CAP + '" fill="' + c + '"/>', b = '', f = '';
    if (style === 'fade') f = '<path d="M120 92q4-46 60-47t60 47q-8-18-24-22-36-8-72 0-16 4-24 22z" fill="' + c + '"/><path d="M118 112q-2-14 2-22M242 112q2-14-2-22" stroke="' + c + '" stroke-width="5" opacity=".45" fill="none"/>';
    else if (style === 'coils') { b = dots([[112, 92], [108, 66], [128, 42], [156, 28], [186, 24], [216, 32], [240, 50], [252, 74], [248, 98]], 24, c) + '<ellipse cx="180" cy="80" rx="72" ry="56" fill="' + c + '"/>'; f = dots([[126, 92, 13], [138, 72, 15], [158, 60, 15], [180, 56, 15], [202, 60, 15], [222, 72, 15], [234, 92, 13]], 14, c); }
    else if (style === 'curls') { b = dots([[110, 150], [106, 126], [108, 100], [252, 100], [254, 126], [250, 150], [116, 172], [244, 172]], 18, c); f = dots([[120, 92, 15], [130, 70, 17], [152, 54, 18], [180, 48, 18], [208, 54, 18], [230, 70, 17], [240, 92, 15], [166, 66, 12], [194, 66, 12]], 16, c) + '<path d="M132 74q8-8 14-4M174 52q8-8 14 0M212 66q8-6 14 2" stroke="' + o + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }
    else if (style === 'long') { b = '<path d="M108 120q-4-84 72-86t72 86l12 100q-84 26-168 0z" fill="' + c + '"/>'; f = '<path d="M115 122q-8-76 65-80t65 80q-4-34-28-52-20-14-37-22-14 10-36 24-25 16-29 50z" fill="' + c + '"/>'; }
    else if (style === 'braids') { f = cap + '<path d="M150 74q2-14 14-28M180 70V44M210 74q-2-14-14-28" stroke="' + o + '" stroke-width="2.5" fill="none"/>'; b = [112, 248].map(function (x) { return [142, 160, 178, 196, 214].map(function (y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="11" fill="' + c + '" stroke="' + o + '" stroke-width="2.5"/>'; }).join('') + '<rect x="' + (x - 7) + '" y="222" width="14" height="7" rx="3" fill="' + k + '"/>'; }).join(''); }
    else if (style === 'locs') { b = strands(['M122 78Q96 110 104 176', 'M116 90Q108 130 118 190', 'M238 78Q264 110 256 176', 'M244 90Q252 130 242 190'], 13, c); f = cap + strands(['M136 66Q120 78 116 104', 'M154 54Q136 60 128 82', 'M224 66Q240 78 244 104', 'M206 54Q224 60 232 82', 'M180 50Q168 54 162 70', 'M182 50Q194 54 198 70'], 10, c); }
    else if (style === 'puffs') { b = [[112, 54], [248, 54]].map(function (p) { return dots([[p[0], p[1], 27], [p[0] - 18, p[1] + 10, 14], [p[0] + 18, p[1] - 8, 14], [p[0] - 10, p[1] - 18, 14], [p[0] + 10, p[1] + 18, 14]], 14, c); }).join(''); f = cap + '<path d="M180 46v24" stroke="' + o + '" stroke-width="2.5"/>'; }
    else if (style === 'bun') { b = '<circle cx="180" cy="34" r="24" fill="' + c + '" stroke="' + o + '" stroke-width="2.5"/>'; f = cap; }
    else if (style === 'bald') f = '<path d="M117 122q-3-18 2-32 6 12 3 32zM243 122q3-18-2-32-6 12-3 32z" fill="' + c + '"/>';
    else if (style === 'hijab') { b = '<path d="M100 214q8-40 6-92 0-88 74-90t74 90q-2 52 6 92-80 34-160 0z" fill="' + k + '" stroke="' + kd + '" stroke-width="3"/>'; f = '<path d="M146 190q34 22 68 0l14 30q-46 24-96 0z" fill="' + k + '"/><path fill-rule="evenodd" d="M104 126q-2-92 76-94t76 94q0 52-30 78-46 26-92 0-30-26-30-78zM127 126q0 34 18 52 35 26 70 0 18-18 18-52 0-52-53-54t-53 54z" fill="' + k + '"/><path d="M134 200q50 30 96-6M128 214q56 30 108-8" stroke="' + kd + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M127 126q0 34 18 52 35 26 70 0 18-18 18-52 0-52-53-54t-53 54z" fill="none" stroke="' + kd + '" stroke-width="2.5"/>'; }
    else if (style === 'patka') { b = '<circle cx="180" cy="32" r="17" fill="' + k + '" stroke="' + kd + '" stroke-width="3"/>'; f = '<path d="M112 116q-8-76 68-78t68 78q-8-26-28-36-40-16-80 0-20 10-28 36z" fill="' + k + '" stroke="' + kd + '" stroke-width="3" stroke-linejoin="round"/><path d="M126 92q22-32 54-34M234 92q-22-32-54-34M146 72q16-16 34-18M214 72q-16-16-34-18" stroke="' + kd + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }
    else f = '<path d="M116 110q-6-66 64-68t66 66q-14-34-46-38-52 2-84 40z" fill="' + c + '"/>';
    return { b: b, f: f };
  };
  /* Head only, centered at 180,122.
     o: {skin, hair, style, cloth, mood:'ok|worry|pain|faint|panic', droop, red (hot, sore skin), pale (short of blood), glasses, aid (hearing aid)} */
  A.head = function (o) {
    var s = o.pale ? A.ashen(o.skin) : o.skin, d = dark(s), hr = o.hair || '#3A2A20', m = o.mood || 'worry', H = A.hair(o.style, hr, o.cloth), lip = o.pale ? '#6F6473' : lum(s) < 0.45 ? '#4E1A16' : '#7A2E22', cov = o.style === 'hijab';
    var brows = o.style === 'bald' || lum(hr) > 0.6 ? dark(hr, 0.65) : hr;
    var eyes = m === 'faint' ? '<path d="M146 122q8 6 16 0M198 122q8 6 16 0" stroke="#2A2A2A" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
      : '<g fill="#fff" stroke="#2A2A2A" stroke-width="1.5"><ellipse cx="154" cy="122" rx="10" ry="' + (m === 'panic' ? 10 : 7) + '"/><ellipse cx="206" cy="122" rx="10" ry="' + (m === 'panic' ? 10 : 7) + '"/></g><circle cx="155" cy="123" r="4" fill="#2A2A2A"/><circle cx="207" cy="123" r="4" fill="#2A2A2A"/>';
    var brow = m === 'ok' ? '<path d="M142 107q12-6 24 0M194 107q12-6 24 0"' : '<path d="M142 110q12-9 24-6M194 104q12-3 24 6"';
    var mouth = o.droop ? '<path d="M158 168q16 0 24-2 14-2 20 10"' : m === 'ok' ? '<path d="M158 162q22 18 44 0"' : m === 'panic' ? '<path d="M168 162q12-8 24 0 4 16-12 16-16 0-12-16z"' : m === 'faint' ? '<path d="M164 170h30"' : '<path d="M160 172q20-14 40 0"';
    return H.b + (o.neck || '') +
      '<ellipse cx="180" cy="122" rx="64" ry="74" fill="' + s + '" stroke="' + d + '" stroke-width="3"/>' +
      (cov ? '' : '<ellipse cx="115" cy="126" rx="10" ry="15" fill="' + s + '" stroke="' + d + '" stroke-width="3"/><ellipse cx="245" cy="126" rx="10" ry="15" fill="' + s + '" stroke="' + d + '" stroke-width="3"/>') +
      (o.red ? '<g fill="' + A.sore(s) + '" opacity="' + (lum(s) > 0.66 ? 0.42 : 0.36) + '"><ellipse cx="140" cy="146" rx="20" ry="13"/><ellipse cx="220" cy="146" rx="20" ry="13"/><ellipse cx="180" cy="86" rx="40" ry="12"/><ellipse cx="180" cy="140" rx="9" ry="12"/></g>' : '') +
      H.f + (o.aid && !cov ? '<path d="M249 108q15 3 12 24-2 8-9 9" fill="none" stroke="#2F6FA8" stroke-width="6" stroke-linecap="round"/><path d="M250 110q-6 6-4 16" fill="none" stroke="#BFE0F5" stroke-width="3" stroke-linecap="round"/><circle cx="246" cy="128" r="4" fill="#2F6FA8"/>' : '') +
      eyes + brow + ' stroke="' + brows + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M180 128q-8 16 2 20" stroke="' + d + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + mouth + ' stroke="' + lip + '" stroke-width="4" fill="' + (m === 'panic' ? lip : 'none') + '" stroke-linecap="round"/>' +
      (o.glasses ? '<g fill="none" stroke="#33404A" stroke-width="3.5"><rect x="136" y="108" width="36" height="28" rx="11"/><rect x="188" y="108" width="36" height="28" rx="11"/><path d="M172 118q8-5 16 0M136 118l-18-3M224 118l18-3"/></g>' : '');
  };
  /* A small head for scenes with whole people: x, y is the middle of the face and r its half height */
  A.face = function (x, y, r, o) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (r / 74).toFixed(4) + ') translate(-180 -122)">' + A.head(o) + '</g>'; };
  /* Head and shoulders. Takes everything A.head takes, plus {shirt, tilt, extra (under the face), over} */
  A.bust = function (o) {
    var s = o.pale ? A.ashen(o.skin) : o.skin, d = dark(s), sh = o.shirt || '#B4531A', p = {}, k;
    for (k in o) p[k] = o[k];
    p.neck = '<path d="M70 300q0-84 84-92h52q84 8 84 92z" fill="' + sh + '" stroke="' + dark(sh) + '" stroke-width="3"/><path d="M156 176v38q24 18 48 0v-38z" fill="' + s + '" stroke="' + d + '" stroke-width="3"/>' + (o.extra || '');
    /* braids and long hair fall in front of the shirt */
    return '<g' + (o.tilt ? ' transform="rotate(' + o.tilt + ' 180 200)"' : '') + '>' + (o.style === 'braids' || o.style === 'locs' ? p.neck + A.head(Object.assign({}, p, { neck: '' })) : A.head(p)) + (o.over || '') + '</g>';
  };
  /* The people you meet in the games: a mix of skin tones, hair, head coverings, glasses and hearing aids. */
  A.people = [
    { skin: '#8A5A3B', hair: '#1E1510', style: 'coils' }, { skin: '#F2C9A5', hair: '#B5702A', style: 'long' }, { skin: '#C98F62', hair: '#2A1A10', style: 'hijab', cloth: '#2F6FA8' },
    { skin: '#E0AC7E', hair: '#1E1510', style: 'short', glasses: true }, { skin: '#6B4329', hair: '#1E1510', style: 'braids', cloth: '#F2B632' }, { skin: '#A9714B', hair: '#1E1510', style: 'patka', cloth: '#B4531A' },
    { skin: '#F2C9A5', hair: '#5A3A1E', style: 'curls', aid: true }, { skin: '#8A5A3B', hair: '#1E1510', style: 'locs' }, { skin: '#C98F62', hair: '#3A2A20', style: 'fade' }, { skin: '#6B4329', hair: '#1E1510', style: 'puffs', glasses: true }
  ];
  /* The same hair on a small round head: cx, cy is the middle of the face and r its radius.
     Put .b before the body and .f right after the plain face. A.styleFor picks a style, so one person always looks the same. */
  A.hairOn = function (cx, cy, r, style, c, cloth) {
    var H = A.hair(style, c, cloth), k = Math.round(r / 63 * 1000) / 1000;
    function put(x) { return x ? '<g transform="translate(' + Math.round((cx - 180 * k) * 100) / 100 + ' ' + Math.round((cy - 119 * k) * 100) / 100 + ') scale(' + k + ')">' + x + '</g>' : ''; }
    return { b: put(H.b), f: put(H.f) };
  };
  A.styleFor = function (skin, n, hair) {
    var L = hair && lum(hair) > 0.52 && lum(hair) < 0.8 && !/^#(B5702A|B98A4A)$/i.test(hair) ? ['bun', 'short', 'curls'] : lum(skin) > 0.72 ? ['long', 'short', 'bun', 'curls'] : lum(skin) > 0.52 ? ['hijab', 'short', 'long', 'curls', 'bun', 'patka'] : ['coils', 'braids', 'fade', 'locs', 'puffs', 'short'];
    return L[n % L.length];
  };
  A.who = function (i, o) { return Object.assign({}, A.people[i % A.people.length], o); };
  /* A whole small person for cards, 150 x 170: standing, or seated in a wheelchair.
     o: {who (someone from A.people), shirt, pants, sleeves, arms, legs (paths), head (transform), chair, x (anything drawn in front)} */
  A.figure = function (o) {
    var p = o.who || A.people[0], sh = o.shirt || '#1E7145', legs = o.legs || (o.chair ? 'M68 112l-4 20v20M82 112l4 20v20' : 'M68 110v42M82 110v42');
    return (o.chair ? '<g fill="none" stroke="#33404A" stroke-width="5" stroke-linecap="round"><path d="M50 66h-8M100 66h8M52 116h46M54 158h42" /><ellipse cx="42" cy="130" rx="8" ry="27" fill="#C9D3DA"/><ellipse cx="108" cy="130" rx="8" ry="27" fill="#C9D3DA"/></g>' : '') +
      '<path d="' + legs + '" stroke="' + (o.pants || '#17406B') + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '<path d="M69 50h12v12H69z" fill="' + dark(p.skin, 0.86) + '"/><path d="M56 60q19-10 38 0l-4 54H60z" fill="' + sh + '"/>' +
      '<path d="' + (o.arms || 'M58 66L49 92 51 116M92 66L101 92 99 116') + '" stroke="' + p.skin + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      (o.sleeves ? '<path d="' + (o.arms || 'M58 66L49 92 51 116M92 66L101 92 99 116') + '" stroke="' + sh + '" stroke-width="12" stroke-dasharray="' + (o.sleeves === true ? 42 : o.sleeves) + ' 400" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' : '') +
      '<g transform="' + (o.head || '') + '">' + A.face(75, 36, 20, p) + '</g>' + (o.x || '');
  };
  /* person lying on their back, seen from the side. o:{skin,hair,style:'short|coils|long|bald',shirt,feetUp,blanket} */
  A.lying = function (o) {
    var s = o.pale ? A.ashen(o.skin) : o.skin, d = dark(s), sh = o.shirt || '#4A6B8A', hr = o.hair || '#3A2A20', up = o.feetUp ? -34 : 0;
    return '<rect y="196" width="360" height="84" fill="#9DBF8A"/><path d="M0 196h360" stroke="#7FA36C" stroke-width="3"/>' +
      (o.feetUp ? '<rect x="292" y="166" width="58" height="34" rx="8" fill="#B4531A" stroke="#7D3A12" stroke-width="3"/>' : '') +
      '<g stroke-linecap="round" fill="none"><path d="M206 184L262 ' + (184 + up * 0.5) + 'L322 ' + (186 + up) + '" stroke="#3E4A3A" stroke-width="34"/><path d="M206 184L262 ' + (184 + up * 0.5) + 'L322 ' + (186 + up) + '" stroke="#5B6B54" stroke-width="29"/></g><path d="M326 ' + (166 + up) + 'v-14q12 0 16 10l2 26h-18z" fill="#3A2A20"/>' +
      '<rect x="106" y="150" width="112" height="52" rx="22" fill="' + sh + '" stroke="' + dark(sh) + '" stroke-width="3"/>' +
      '<path d="M130 172L190 184" stroke="' + d + '" stroke-width="21" stroke-linecap="round"/><path d="M130 172L190 184" stroke="' + s + '" stroke-width="16" stroke-linecap="round"/><path d="M122 166l34 9" stroke="' + sh + '" stroke-width="24" stroke-linecap="round"/>' +
      (o.style === 'long' ? '<path d="M74 138q-40 2-34 40-2 16-14 20h62z" fill="' + hr + '"/>' : o.style === 'coils' ? dots([[70, 138], [52, 146], [42, 162], [40, 178], [48, 192]], 15, hr) : '') +
      '<circle cx="78" cy="170" r="31" fill="' + s + '" stroke="' + d + '" stroke-width="3"/>' + (o.style === 'bald' ? '<path d="M56 190q-8-10-4-22 10 8 14 26z" fill="' + hr + '"/>' : '<path d="M50 184q-10-34 20-46-16 26 2 60-14 0-22-14z" fill="' + hr + '"/>') +
      '<path d="M86 146q6 5 12 1" stroke="#2A2A2A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M106 164l6 6-7 3" stroke="' + d + '" stroke-width="3" fill="none"/><path d="M96 184q5 3 9 0" stroke="#7A2E22" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      (o.blanket ? '<path d="M112 146q50-16 110 6t116 ' + (10 + up) + 'v52H112z" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/><path d="M116 172q100-14 220 4M116 188q100-10 220 6" stroke="#F0B8A8" stroke-width="4" fill="none"/>' : '') + (o.over || '');
  };
  // ---- overlays ----
  A.gauze = function (x, y, w, h, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="4" fill="#fff" stroke="#A9B4BC" stroke-width="2"/><path d="M' + -w / 2 + ' ' + -h / 6 + 'h' + w + 'M' + -w / 2 + ' ' + h / 6 + 'h' + w + 'M' + -w / 6 + ' ' + -h / 2 + 'v' + h + 'M' + w / 6 + ' ' + -h / 2 + 'v' + h + '" stroke="#D7DEE3" stroke-width="1.5"/></g>'; };
  A.strip = function (x, y, w, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="' + -w / 2 + '" y="-15" width="' + w + '" height="30" rx="15" fill="#E8B98C" stroke="#B4834F" stroke-width="2.5"/><rect x="' + -w / 5 + '" y="-15" width="' + w * 0.4 + '" height="30" fill="#F4D7B8" stroke="#B4834F" stroke-width="1.5"/><g fill="#B4834F"><circle cx="' + -w * 0.34 + '" cy="-5" r="1.6"/><circle cx="' + -w * 0.34 + '" cy="5" r="1.6"/><circle cx="' + w * 0.34 + '" cy="-5" r="1.6"/><circle cx="' + w * 0.34 + '" cy="5" r="1.6"/></g></g>'; };
  A.water = function (x, y, h) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-26 ' + -h + 'h30q14 0 14 14v8h-20v-6h-24z" fill="#9AA7B1" stroke="#66747F" stroke-width="2.5"/><path d="M-1 ' + (22 - h) + 'C-4 -20-3-10-8 6M8 ' + (22 - h) + 'C8-20 8-8 8 8M17 ' + (22 - h) + 'C18-18 20-8 24 6" stroke="#5AA7DD" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-22 12q8-8 16 0t16 0 16 0 14 0" stroke="#5AA7DD" stroke-width="4" fill="none" stroke-linecap="round"/></g>'; };
  A.scrape = function (x, y, clean, skin) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse rx="25" ry="17" fill="' + (skin ? A.sore(skin) : '#E5836B') + '" opacity=".5"/><path d="M-17-6l28-4M-19 1l36-3M-15 8l28-1" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/>' + (clean ? '' : '<g fill="#6B5636"><circle cx="-9" cy="-9" r="2.5"/><circle cx="8" cy="5" r="2.5"/><circle cx="15" cy="-6" r="2"/><circle cx="-14" cy="6" r="2"/></g><path d="M4 12q-2 10 2 16" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/>') + '</g>'; };
  A.cut = function (x, y, r, flow) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><path d="M-22 0q22-10 44 0-22 10-44 0z" fill="#B02A20"/>' + (flow ? '<path d="M-8 4q-2 14 0 ' + (flow * 14) + 'M8 4q4 12 2 ' + (flow * 18) + '" stroke="#C0392B" stroke-width="6" fill="none" stroke-linecap="round"/>' : '') + '</g>'; };
  A.burn = function (x, y, rx, ry, blister, skin) { var c = skin ? A.sore(skin) : '#E0503A'; return '<g transform="translate(' + x + ' ' + y + ')"><ellipse rx="' + rx + '" ry="' + ry + '" fill="' + c + '" opacity=".5"/><ellipse rx="' + rx * 0.6 + '" ry="' + ry * 0.6 + '" fill="' + c + '" opacity=".45"/>' + (blister ? '<g fill="#F6D9B8" stroke="#D08A62" stroke-width="2"><ellipse cx="-10" cy="-3" rx="11" ry="8"/><ellipse cx="12" cy="4" rx="8" ry="6"/></g>' : '') + '</g>'; };
  A.cold = function (x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="-36" y="-22" width="72" height="44" rx="10" fill="#F4EFE4" stroke="#B8AB8D" stroke-width="2.5"/><rect x="-24" y="-13" width="48" height="26" rx="6" fill="#7DB9E8" stroke="#3E7FB1" stroke-width="2"/><path d="M0-9v18M-8-5l16 10M8-5L-8 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>'; };
  A.badges = function (list) { list = list.filter(Boolean); return '<g transform="translate(10 ' + (276 - 30 * list.length) + ')">' + list.map(function (t, i) { return '<g transform="translate(0 ' + i * 30 + ')"><rect width="' + (t.length * 8 + 36) + '" height="25" rx="12.5" fill="#1E7145"/><path d="M10 13l4 4 7-8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="27" y="17" font-family="Source Sans 3,Arial,sans-serif" font-size="14" font-weight="700" fill="#fff">' + t + '</text></g>'; }).join('') + '</g>'; };

  // ---- tool icons, 48 x 48 ----
  function ic(s) { return '<svg viewBox="0 0 48 48" fill="none" stroke="#223" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + s + '</svg>'; }
  var T = SS.tools = {};
  function tool(id, label, art, no) { T[id] = { label: label, icon: ic(art), no: no }; }
  tool('gloves', 'Put on gloves', '<path d="M14 42V26l-4-7 4-3 4 5V9h4v10-13h4v13-11h4v12-8h4v18l-3 12z" fill="#8FC7E8"/>', 'Gloves are for touching blood or other body fluids. This case doesn\u2019t need them first.');
  tool('gauze', 'Press with clean gauze', '<rect x="8" y="10" width="32" height="28" rx="3" fill="#fff"/><path d="M8 19h32M8 29h32M18 10v28M30 10v28" stroke="#9AA"/>', 'There\u2019s no bleeding to stop here.');
  tool('water', 'Cool running water', '<path d="M8 12h20q8 0 8 8v4h-8v-4H8z" fill="#B7C3CB"/><path d="M30 30v8M34 28v12M26 28v10" stroke="#3E8FCB" stroke-width="3.5"/>');
  tool('rinse', 'Rinse with clean water', '<path d="M8 12h20q8 0 8 8v4h-8v-4H8z" fill="#B7C3CB"/><path d="M30 30v8M34 28v12M26 28v10" stroke="#3E8FCB" stroke-width="3.5"/>');
  tool('soap', 'Wash skin with soap', '<rect x="8" y="22" width="26" height="16" rx="6" fill="#F6C9D8"/><circle cx="34" cy="16" r="5" fill="#DDF1FB"/><circle cx="26" cy="11" r="3.5" fill="#DDF1FB"/><circle cx="40" cy="26" r="3" fill="#DDF1FB"/>');
  tool('ointment', 'Antibiotic ointment', '<path d="M10 34L28 12l10 9-20 21z" fill="#F4E9A8"/><path d="M28 12l5-5 10 9-5 5z" fill="#D9952A"/><path d="M18 24l8 8"/>', 'Save ointment for a small wound after it is clean.');
  tool('bandage', 'Cover with a bandage', '<rect x="4" y="16" width="40" height="16" rx="8" fill="#E8B98C" transform="rotate(-28 24 24)"/><rect x="17" y="16" width="14" height="16" fill="#F7E1CA" transform="rotate(-28 24 24)"/>');
  tool('dressing', 'Loose, dry dressing', '<path d="M7 16q17-8 34 0v18q-17 6-34 0z" fill="#fff"/><path d="M13 20v11M20 18v14M28 18v14M35 20v11" stroke="#AAB"/>');
  tool('butter', 'Rub on butter', '<path d="M6 30l8-10h26v14H14z" fill="#FBE27A"/><path d="M6 30h26l8-10M32 30v4"/>', 'Butter holds the heat in and can carry germs. It\u2019s an old myth.');
  tool('ice', 'Ice straight on skin', '<path d="M12 16l12-6 12 6v16l-12 7-12-7z" fill="#CBE8FA"/><path d="M12 16l12 7 12-7M24 23v16"/>', 'Ice right on the skin can damage it.');
  tool('cold', 'Cold pack in a cloth', '<rect x="7" y="13" width="34" height="23" rx="6" fill="#F4EFE4"/><rect x="13" y="18" width="22" height="13" rx="3" fill="#7DB9E8"/><path d="M24 20v9M20 22l8 5M28 22l-8 5" stroke="#fff"/>');
  tool('peroxide', 'Hydrogen peroxide', '<path d="M16 18h16v22H16zM20 18v-8h8v8" fill="#8A5A3B"/><path d="M19 25h10v8H19z" fill="#fff"/><path d="M21 29h6" stroke-width="2"/>', 'Peroxide and iodine can irritate the wound. Clean running water works better.');
  tool('tweezers', 'Fine-tipped tweezers', '<path d="M24 6q-10 14-6 24l5 12 1-10M24 6q10 14 6 24l-5 12-1-10" fill="#C9D3DA"/>');
  tool('match', 'Hot match', '<path d="M10 40l18-20" stroke="#B98A4E" stroke-width="4"/><path d="M30 20q-8-6 2-14 0 6 5 8 3 6-7 6z" fill="#F2A33A"/>', 'Heat doesn\u2019t help here, and it can burn the person.');
  tool('jelly', 'Petroleum jelly', '<path d="M10 20h28v18q-14 5-28 0z" fill="#CFE3F2"/><rect x="8" y="12" width="32" height="9" rx="3" fill="#3E7FB1"/>', 'Smothering it with jelly doesn\u2019t help and wastes time.');
  tool('phone', 'Call 911', '<rect x="13" y="5" width="22" height="38" rx="4" fill="#2C3A44"/><rect x="16" y="10" width="16" height="24" fill="#C8453A"/><text x="24" y="26" font-size="9.5" font-weight="700" fill="#fff" stroke="none" text-anchor="middle" font-family="Arial">911</text><circle cx="24" cy="38.5" r="1.5" fill="#fff" stroke="none"/>', 'This one doesn\u2019t need 911 yet. Tell an adult, and call if it gets worse.');
  tool('poison', 'Call Poison Help', '<rect x="13" y="5" width="22" height="38" rx="4" fill="#2C3A44"/><rect x="16" y="10" width="16" height="24" fill="#3B8A5A"/><path d="M20 14h8v3l3 5v9H17v-9l3-5z" fill="#fff" stroke-width="1.6"/><circle cx="24" cy="38.5" r="1.5" fill="#fff" stroke="none"/>');
  tool('adult', 'Get medical care', '<rect x="8" y="14" width="32" height="25" rx="4" fill="#fff"/><path d="M18 14v-5h12v5" /><path d="M24 20v13M17.5 26.500h13" stroke="#C8453A" stroke-width="5"/>');
  tool('moleskin', 'Moleskin with a hole', '<rect x="8" y="10" width="32" height="28" rx="8" fill="#E8C9A8"/><ellipse cx="24" cy="24" rx="8" ry="7" fill="#fff"/>');
  tool('pop', 'Pop it', '<path d="M8 40l22-22M28 14l6 6" stroke-width="3"/><circle cx="35" cy="12" r="4" fill="#E8B98C"/>', 'Unbroken skin keeps germs out. Leave it alone.');
  tool('rub', 'Rub it hard', '<path d="M12 30q6-14 14-10l10 6q4 4-2 6l-8-1M8 38h26" fill="#F2C9A5"/><path d="M10 14q6-6 12 0t12 0" stroke="#C8453A"/>', 'Rubbing makes the damage worse.');
  tool('wetcloth', 'Wet cloths and fanning', '<path d="M8 14h24q6 12 0 24H8q5-12 0-24z" fill="#9CCBEA"/><path d="M37 14q5 5 0 10M42 18q3 3 0 6" stroke="#3E8FCB"/>');
  tool('shade', 'Move to a cool, shady spot', '<path d="M6 24q18-28 36 0z" fill="#3F7F5B"/><path d="M24 24v16"/><circle cx="39" cy="9" r="4" fill="#F2B632"/>');
  tool('sips', 'Small sips of a cool drink', '<path d="M14 14h20l-3 26H17z" fill="#BFE0F5"/><path d="M26 14l5-9h5" /><path d="M16 24h16" stroke="#3E8FCB"/>');
  tool('chug', 'Chug a big bottle fast', '<path d="M18 16h12v26H18zM20 16V8h8v8" fill="#8CC5EC"/><path d="M36 12l5 5M36 22l5-5" stroke="#C8453A"/>', 'Drinking fast can make someone throw up. Slow, small sips stay down.');
  tool('salt', 'Salt tablets', '<circle cx="16" cy="28" r="8" fill="#fff"/><circle cx="32" cy="22" r="8" fill="#fff"/><path d="M12 24l8 8M28 18l8 8" stroke="#AAB"/>', 'Salt tablets don\u2019t treat heat illness and can make it worse.');
  tool('icebath', 'Cool them in cold water', '<path d="M5 24h38l-4 16H9z" fill="#9CCBEA"/><path d="M5 24h38" stroke-width="3"/><path d="M14 18l4-4 4 4-4 4zM28 17l3-3 3 3-3 3z" fill="#fff"/>');
  tool('dry', 'Take off wet clothes', '<path d="M14 8l10 5 10-5 8 8-6 6v18H12V22l-6-6z" fill="#F2B632"/>');
  tool('blanket', 'Wrap in a blanket', '<path d="M6 14q18-8 36 0v24q-18 5-36 0z" fill="#C8453A"/><path d="M6 22q18-7 36 0M6 30q18-6 36 0" stroke="#F6C9BC"/>');
  tool('warmdrink', 'Sips of warm broth', '<path d="M8 20h26v12q0 8-8 8h-10q-8 0-8-8zM34 23h4q4 0 4 4t-4 5h-4" fill="#E9A15B"/><path d="M16 14q-3-3 0-6M24 14q-3-3 0-6"/>');
  tool('hotwater', 'Soak in very hot water', '<path d="M6 24h36l-4 16H10z" fill="#F0826A"/><path d="M16 18q-4-4 0-9M25 18q-4-4 0-9M34 18q-4-4 0-9" stroke="#C8453A"/>', 'Numb skin can\u2019t feel a burn. Very hot water can hurt it badly.');
  tool('lukewarm', 'Soak in warm water', '<path d="M6 24h36l-4 16H10z" fill="#9CCBEA"/><path d="M24 8v11" stroke="#C8453A" stroke-width="4"/><circle cx="24" cy="19" r="3.5" fill="#C8453A" stroke="none"/><text x="24" y="36" font-size="9" font-weight="700" fill="#223" stroke="none" text-anchor="middle" font-family="Arial">100\u00b0F</text>');
  tool('rings', 'Take off rings and watch', '<circle cx="24" cy="28" r="11" stroke="#D9952A" stroke-width="4.5"/><path d="M19 14l5-6 5 6-5 5z" fill="#9CD4EA"/>');
  tool('still', 'Keep them calm and still', '<circle cx="24" cy="12" r="6" fill="#C98F62"/><path d="M12 40v-8q0-10 12-10t12 10v8z" fill="#4A6B8A"/><path d="M5 20q-3 5 0 10M43 20q3 5 0 10" stroke="#3B8A5A"/>');
  tool('suck', 'Cut it and suck it out', '<path d="M8 34L30 10l6 6L14 36z" fill="#C9D3DA"/><path d="M30 34l10 8M40 34l-10 8" stroke="#C8453A" stroke-width="4"/>', 'Cutting and sucking don\u2019t remove venom. They add a wound and germs.');
  tool('tourniquet', 'Tourniquet', '<path d="M8 16h32v14H8z" fill="#2C3A44"/><path d="M16 8l16 6" stroke="#8A96A0" stroke-width="5"/><path d="M8 23h32" stroke="#8A96A0"/>', 'A tourniquet is only for life-threatening bleeding on an arm or leg.');
  tool('leanfwd', 'Sit up, lean forward', '<circle cx="31" cy="12" r="6" fill="#6B4329"/><path d="M26 19q-10 6-10 20h18" stroke-width="7" stroke="#4A6B8A"/><path d="M38 20l4 5-6 1" stroke="#3B8A5A"/>');
  tool('leanback', 'Tilt the head back', '<circle cx="17" cy="12" r="6" fill="#E0AC7E"/><path d="M20 19q8 8 8 20H14" stroke-width="7" stroke="#4A6B8A"/><path d="M10 6L5 11l6 2" stroke="#C8453A"/>', 'Tilting back sends blood down the throat, which can cause choking or an upset stomach.');
  tool('pinch', 'Pinch the soft nose', '<path d="M22 6q-4 16-10 22 2 8 12 8t12-8Q30 22 26 6" fill="#A9714B"/><path d="M6 24l7 4M42 24l-7 4" stroke="#C8453A" stroke-width="5"/>');
  tool('backblows', '5 back blows', '<circle cx="28" cy="11" r="6" fill="#8A5A3B"/><path d="M26 18q-9 5-9 21" stroke="#4A6B8A" stroke-width="8"/><path d="M4 20l9 2M8 14l6 5" stroke="#C8453A" stroke-width="3"/><text x="36" y="38" font-size="15" font-weight="700" fill="#223" stroke="none" text-anchor="middle" font-family="Arial">5</text>');
  tool('thrusts', '5 abdominal thrusts', '<circle cx="18" cy="10" r="5.5" fill="#F2C9A5"/><path d="M18 17v22" stroke="#4A6B8A" stroke-width="10"/><path d="M36 28H24M28 24l-5 4 5 4" stroke="#C8453A" stroke-width="3"/><text x="37" y="20" font-size="15" font-weight="700" fill="#223" stroke="none" text-anchor="middle" font-family="Arial">5</text>');
  tool('drinkwater', 'Give a glass of water', '<path d="M14 12h20l-3 28H17z" fill="#BFE0F5"/><path d="M15 20h18" stroke="#3E8FCB"/>', 'Not now. It could go down the wrong way.');
  tool('asks', 'Ask: \u201cAre you choking?\u201d', '<path d="M6 8h36v22H22l-8 9v-9H6z" fill="#fff"/><path d="M20 15q4-5 8 0 1 3-4 5v2M24 26v.500" stroke-width="3"/>');
  tool('eyewash', 'Flush the eye with water', '<path d="M5 30q19-20 38 0-19 14-38 0z" fill="#fff"/><circle cx="24" cy="30" r="6" fill="#4A6B8A"/><path d="M24 6v9M17 8v7M31 8v7" stroke="#3E8FCB" stroke-width="3.5"/>');
  tool('pullout', 'Pull it out', '<path d="M12 40L34 12" stroke-width="4"/><path d="M34 12l-9 1M34 12l1 9" stroke="#C8453A" stroke-width="3"/>', 'Pulling can do more damage. Leave deep or stuck objects for a professional.');
  tool('pad', 'Pad around it, don\u2019t press', '<circle cx="24" cy="24" r="15" stroke="#E8DCC6" stroke-width="9"/><circle cx="24" cy="24" r="19.5"/><circle cx="24" cy="24" r="10.5"/>');
  tool('epi', 'Their epinephrine', '<rect x="8" y="17" width="28" height="13" rx="4" fill="#F2B632"/><path d="M36 23h6" stroke="#C8453A" stroke-width="4"/><rect x="4" y="19" width="5" height="9" fill="#4A6B8A"/>', 'Epinephrine is for a severe allergic reaction, and only the person\u2019s own prescription.');
  tool('wait', 'Wait and see', '<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 15v10l7 5"/>', 'Waiting costs time the person may not have.');
  tool('liedown', 'Help them lie flat', '<circle cx="9" cy="26" r="5" fill="#C98F62"/><path d="M16 28h26" stroke="#4A6B8A" stroke-width="9"/><path d="M4 38h40"/>');
  tool('walkoff', 'Tell them to walk it off', '<circle cx="24" cy="9" r="5" fill="#6B4329"/><path d="M24 15v13l-7 12M24 28l8 11M24 19l-8 6M24 19l9 5"/>', 'Moving makes this worse.');
  tool('breathe', 'Coach slow breaths', '<circle cx="15" cy="20" r="9" fill="#E0AC7E"/><path d="M27 18h12q4 0 4-4M27 24h15M27 30h9q4 0 4 4" stroke="#3E8FCB" stroke-width="3"/>');
  tool('bag', 'Breathe into a paper bag', '<path d="M12 14l24-3v28H12z" fill="#C9A26B"/><path d="M12 14l6 5 6-6 6 5 6-7"/>', 'Rebreathing air from a bag can be dangerous if the real cause is asthma or a heart problem. Slow breathing is safer.');
  tool('cpr', 'Start CPR', '<path d="M24 41C6 29 4 18 12 12q7-4 12 4 5-8 12-4 8 6-12 29z" fill="#C8453A"/><path d="M8 25h9l3-6 5 12 3-6h12" stroke="#fff"/>', 'CPR is for someone who isn\u2019t responding and isn\u2019t breathing normally.');
  tool('aed', 'Use the AED', '<rect x="7" y="11" width="34" height="27" rx="5" fill="#3B8A5A"/><path d="M26 14l-8 12h6l-2 9 9-13h-6z" fill="#fff" stroke="none"/>', 'The AED is for someone whose heart may have stopped.');
  tool('check', 'Tap, shout, check breathing', '<path d="M12 30V16q0-3 3-3t3 3v8-14q0-3 3-3t3 3v14-10q0-3 3-3t3 3v16q0 12-10 12-6 0-12-10z" fill="#A9714B"/><path d="M36 10q5 5 0 10M41 7q7 8 0 16" stroke="#C8453A"/>');
  tool('scene', 'Check that the scene is safe', '<path d="M4 25q20-24 40 0-20 20-40 0z" fill="#fff"/><circle cx="24" cy="25" r="7" fill="#3B8A5A"/>');
  tool('press', 'Press hard and don\u2019t let up', '<rect x="9" y="28" width="30" height="11" rx="3" fill="#fff"/><path d="M16 26V12q0-3 3-3t3 3v-2q0-3 3-3t3 3v2q0-3 3-3t2 3v14z" fill="#8A5A3B"/><path d="M6 14v10M42 14v10" stroke="#C8453A" stroke-width="3"/>');
  tool('peek', 'Lift the cloth to look', '<path d="M8 36h32M10 30q16-24 30-14" /><path d="M30 10l10 5-7 8" stroke="#C8453A"/>', 'Every peek pulls the clot apart and the bleeding starts again.');
  tool('vomit', 'Make them throw up', '<circle cx="17" cy="15" r="8" fill="#F2C9A5"/><path d="M24 20q10 2 10 20M22 22q4 6 2 18" stroke="#7FA36C" stroke-width="4"/>', 'Some poisons burn again on the way up. Only do this if Poison Help tells you to.');
  tool('info', 'Find the container', '<path d="M15 14h18v26H15zM19 14V8h10v6" fill="#fff"/><path d="M15 21h18v11H15z" fill="#C8453A"/><path d="M20 26h8" stroke="#fff"/>');
  tool('time', 'Note the time it started', '<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 15v10l7 5"/><path d="M10 8l5-4M38 8l-5-4"/>');
  tool('recovery', 'Roll onto their side', '<circle cx="10" cy="25" r="5" fill="#C98F62"/><path d="M17 28h12l12 6M29 28l6-7" stroke="#4A6B8A" stroke-width="8"/>', 'The recovery position is for someone who is unresponsive but breathing, or who may vomit.');
  tool('wrapankle', 'Wrap with elastic bandage', '<path d="M20 5v24q0 4 4 5l14 4" stroke="#6B4329" stroke-width="13"/><path d="M13 16h14M13 23h14M15 31l13-5M22 38l6-10M30 41l4-11" stroke="#B4834F" stroke-width="3.5"/>');
  tool('raise', 'Raise it on a pack', '<rect x="25" y="22" width="17" height="18" rx="4" fill="#B4531A"/><path d="M4 38l24-18h12" stroke="#4A6B8A" stroke-width="7"/>');
  tool('rest', 'Stop and rest', '<path d="M6 30h32v8H6z" fill="#B98A4E"/><circle cx="17" cy="11" r="5" fill="#E0AC7E"/><path d="M17 17v11h14v10" stroke="#4A6B8A" stroke-width="6"/>');
  tool('freshair', 'Get them to fresh air', '<path d="M8 40V12h16v28z" fill="#B98A4E"/><path d="M28 18h8q5 0 5-5M28 25h14M28 32h8q5 0 5 5" stroke="#3E8FCB" stroke-width="3"/>');
  tool('poweroff', 'Shut off the power', '<rect x="12" y="6" width="24" height="36" rx="3" fill="#E1E6EA"/><rect x="18" y="22" width="12" height="14" rx="2" fill="#C8453A"/><text x="24" y="17" font-size="8.5" font-weight="700" fill="#223" stroke="none" text-anchor="middle" font-family="Arial">OFF</text>');
  tool('grab', 'Grab the person', '<path d="M6 24h14q4-8 8-2l12 4q4 2 0 4l-16 4H6z" fill="#A9714B"/><path d="M30 6l-4 8h6l-4 8" stroke="#F2A33A" stroke-width="3"/>', 'Stop! The current can flow into you too. Now there would be two victims.');
  tool('darkroom', 'Rest in a dark room', '<rect x="7" y="8" width="34" height="32" rx="3" fill="#33404A"/><path d="M29 15a10 10 0 1 0 5 15 9 9 0 0 1-5-15z" fill="#F2D27A"/>');
  tool('contacts', 'Take out contact lenses', '<path d="M5 26q19-18 38 0-19 14-38 0z" fill="#fff"/><circle cx="24" cy="26" r="8" fill="#BFE0F5"/><path d="M36 14l5-6" stroke="#3B8A5A" stroke-width="3"/>');
  tool('aloe', 'Aloe or plain lotion', '<path d="M24 42Q8 30 12 8q10 10 12 34Q26 18 38 8q2 24-14 34z" fill="#7DBE5C"/>');
  tool('moresun', 'Get back in the sun', '<circle cx="24" cy="24" r="9" fill="#F2B632"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>', 'More sun means a deeper burn. Cover up and stay out of it until the skin heals.');
  tool('nailpull', 'Clean fingernail or tweezers', '<path d="M8 38L26 20q6-6 10-2 4 5-2 10L16 44z" fill="#8A5A3B"/><path d="M31 18l6-7" stroke-width="3"/><circle cx="39" cy="9" r="2" fill="#223"/>');
  tool('squeeze', 'Wait until tomorrow', '<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 15v10l-7 5"/>', 'Don\u2019t wait on this one.');
  tool('keepcalm', 'Stay with them, reassure', '<circle cx="16" cy="14" r="6" fill="#F2C9A5"/><circle cx="33" cy="14" r="6" fill="#8A5A3B"/><path d="M6 40q0-16 10-16 6 0 8 6 3-6 9-6 9 0 9 16z" fill="#4A6B8A"/>');
})();
