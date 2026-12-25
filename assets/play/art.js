/* Shared drawings and icons for the care simulations. Flat, mild and friendly on purpose. */
(function () {
  'use strict';
  var A = SS.art = {};
  A.skins = ['#F2C9A5', '#C98F62', '#8A5A3B', '#E0AC7E', '#A9714B', '#6B4329'];
  function dark(hex, f) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(hex.substr(i, 2), 16) * (f || 0.72)).toString(16)).slice(-2); }).join(''); }
  A.dark = dark;
  var wraps = 0;
  function wrap(inner, bg) { var i = 'saw' + (++wraps).toString(36); return '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">' + (bg ? '<rect width="360" height="280" fill="' + bg + '"/>' : '<defs><linearGradient id="' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE5E6"/><stop offset=".7" stop-color="#F7EEDA"/><stop offset="1" stop-color="#F0E0C0"/></linearGradient></defs><rect width="360" height="280" fill="url(#' + i + ')"/>') + inner + '</svg>'; }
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
  /* The hand for the Scout sign and salute: three middle fingers up and together, the thumb covering the nail of the little finger. */
  function scoutHand(skin, o) {
    var back = o.side === 'back', s = back ? skin : A.palmside(skin), d = dark(s), z = 1 / (o.k || 1), arm = o.arm || 0, F = FINGERS.slice(0, 3).map(function (f, i) { return finger(f, [-0.33, 0, -0.55][i], 1); });
    var palm = 'M-33 ' + arm + 'L-33 4Q-34 -14 -44 -34Q-54 -58 -53 -88Q-53 -112 -50 -126Q-38 -136 -24 -132Q-10 -142 3 -134Q17 -140 29 -128Q' + (back ? '48 -128 55 -110' : '40 -126 50 -112') + 'Q58 -92 55 -66Q52 -32 38 -10Q34 -2 34 6L34 ' + arm + 'z';
    var pinky = spline([[30, -112], [36, -124], [48, -124], [56, -110], [54, -92], [46, -76], [36, -62], [25, -58], [18, -66], [20, -80], [26, -96]]);
    var thumb = spline([[-33, 4], [-46, -26], [-56, -54], [-44, -76], [-24, -84], [0, -88], [22, -92], [36, -92], [43, -82], [39, -70], [24, -65], [4, -62], [-9, -52], [-14, -36], [-17, -14], [-20, 4]]);
    var edge = ' stroke="' + d + '" stroke-width="' + 5 * z + '" stroke-linejoin="round"', thin = ' stroke="' + d + '" stroke-width="' + 2 * z + '"', g = [palm].concat(back ? ['M-33 0Q-46 -20 -58 -46Q-62 -66 -52 -84L-30 -40z'] : []).concat(F.map(function (f) { return f.d; })).map(function (p) { return '<path d="' + p + '"' + edge + '/>'; }).join('');
    F.forEach(function (f) { g += '<path d="' + f.d + '"' + thin + '/>'; });
    if (back) g += '<path d="M-33 0Q-46 -20 -58 -46Q-62 -66 -52 -84L-30 -40z"/>';
    g += '<path d="' + palm + '"/>';
    var line = '<g fill="none" stroke="' + d + '" stroke-linecap="round" stroke-width="' + Math.min(2 * z, 3) + '" opacity=".5">';
    if (back) {
      if (!o.plain) { g += line; F.forEach(function (f) { g += '<path d="' + cross(f, 0.4, 0.2, 0.02) + cross(f, 0.46, 0.24, -0.02) + cross(f, 0.72, 0.16, 0.012) + '"/><path d="' + cross(f, -0.13, 0.26, 0.07) + '" opacity=".7"/>'; }); g += '<path d="M34 -118Q44 -122 51 -110"/><path d="M-46 -92Q-42 -74 -46 -58"/></g>'; F.forEach(function (f) { var p = f.at(0.875, 0); g += nail(p[0], p[1], f.a, f.w * 0.5, f.w * 0.62, s); }); }
      return '<g fill="' + s + '">' + g + '</g>';
    }
    if (!o.plain) { g += line; F.forEach(function (f) { g += '<path d="' + cross(f, 0.05, 0.36, -0.03) + cross(f, 0.43, 0.36, -0.025) + cross(f, 0.73, 0.32, -0.02) + '"/>'; }); g += '<path d="M-46 -98Q-14 -104 14 -100"/><path d="M-20 -14Q-10 -34 6 -48" opacity=".7"/><path d="M-26 4Q0 10 27 3" opacity=".7"/></g>'; }
    g += '<path d="' + pinky + '"' + edge + '/><path d="' + pinky + '"/>';
    g += '<path d="' + thumb + '"' + edge + '/><path d="' + thumb + '"/><path d="M-31 -10L-31 12L-10 12L-14 -14z"/>';
    if (!o.plain) g += line + '<path d="M-14 -84Q-10 -74 -12 -62M42 -120Q48 -112 46 -102"/></g>' + nail(28, -80.5, 86, 13.5, 17, s);
    return '<g fill="' + s + '">' + g + '</g>';
  }
  A.hand = function (skin, o) {
    if (o && o.pose === 'scout') return scoutHand(skin, o);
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
  A.mix = mix; A.lum = lum;
  /* How a sign looks on this person's own skin: sore skin is pink or red on light skin and a darker, purplish brown on dark skin.
     Skin short of blood turns gray or ashen from its own color, never one gray for everybody. */
  A.sore = function (skin) { return lum(skin) > 0.66 ? '#E0503A' : lum(skin) > 0.52 ? '#B23A2C' : '#5E1F26'; };
  A.ashen = function (skin) { return mix(skin, '#AEB0AC', lum(skin) > 0.66 ? 0.62 : 0.44); };
  A.palmside = function (skin) { return lum(skin) < 0.6 ? mix(skin, '#F0C6A6', 0.5) : skin; };
  // ---- small helpers for shading ----
  var uid = 0;
  /* a fresh id, so two pictures on one page never share a gradient */
  function newId() { return 'sa' + (++uid).toString(36); }
  A.id = newId;
  function n1(v) { return Math.round(v * 10) / 10; }
  /* gradients: stops are [offset, color, opacity]. Returns {def, url} */
  function grad(kind, at, stops) { var i = newId(); return { def: '<' + kind + 'Gradient id="' + i + '" ' + at + '>' + stops.map(function (p) { return '<stop offset="' + p[0] + '" stop-color="' + p[1] + '"' + (p[2] == null ? '' : ' stop-opacity="' + p[2] + '"') + '/>'; }).join('') + '</' + kind + 'Gradient>', url: 'url(#' + i + ')' }; }
  A.grad = grad;
  /* the warm light, the shadow, the line and the blush that go with a skin tone */
  function tones(s) { var L = lum(s), c = L > 0.66 ? 0 : L > 0.5 ? 1 : 2; return { s: s, hi: mix(s, '#FFE6C4', [0.5, 0.34, 0.24][c]), lo: mix(s, ['#B4542E', '#6E2A14', '#260C08'][c], [0.36, 0.38, 0.42][c]), line: mix(s, ['#6B2A14', '#3E160A', '#170705'][c], [0.62, 0.62, 0.66][c]), blush: mix(s, '#D9402A', [0.55, 0.45, 0.36][c]) }; }
  A.tones = tones;
  // ---- people ----
  /* Storybook people: round heads, dot eyes, one soft curve for each arm and leg. A.doll draws a whole person, A.bust head and shoulders,
     A.head a face alone, A.face a small one, A.lying someone lying down, A.pad a mitten hand. For a grip that matters use A.hand up close instead. */
  function P(d, f, s, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x || '') + '/>'; }
  function G(x, y, s, inner, r) { var sc = Array.isArray(s) ? s[0] + ' ' + s[1] : s; return '<g transform="translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (sc !== 1 ? ' scale(' + sc + ')' : '') + '">' + inner + '</g>'; }
  function light(c, t) { return mix(c, '#FFF3D6', t); }
  function op(v) { return ' opacity="' + v + '"'; }
  function r1(v) { return Math.round(v * 10) / 10; }

 const INK='#2E1D14';
 const skinShade=s=>mix(s,lum(s)<.4?'#2A0F0A':'#B4532F',lum(s)<.4?.34:.3);
 const soft=c=>mix(c,'#3A1F2E',.24);           // the one shadow tone
 const line=c=>mix(c,'#2A1712',.5);
 // a tube: S to E to H with a rounded bend
 function curve(S,E,H,t){t=t==null?.5:t;const a=[S[0]+(E[0]-S[0])*t,S[1]+(E[1]-S[1])*t],b=[H[0]+(E[0]-H[0])*t,H[1]+(E[1]-H[1])*t];return {d:`M${r1(S[0])} ${r1(S[1])}L${r1(a[0])} ${r1(a[1])}Q${r1(E[0])} ${r1(E[1])} ${r1(b[0])} ${r1(b[1])}L${r1(H[0])} ${r1(H[1])}`,a,b}}
 function part(S,E,H,f){ // the first f of the way along, as its own path
  const c=curve(S,E,H,.45),pts=[];const q=(p0,p1,p2,t)=>[(1-t)*(1-t)*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1]];
  for(let i=0;i<=4;i++)pts.push([S[0]+(c.a[0]-S[0])*i/4,S[1]+(c.a[1]-S[1])*i/4]);for(let i=1;i<=6;i++)pts.push(q(c.a,E,c.b,i/6));for(let i=1;i<=4;i++)pts.push([c.b[0]+(H[0]-c.b[0])*i/4,c.b[1]+(H[1]-c.b[1])*i/4]);
  let L=0;const ls=[0];for(let i=1;i<pts.length;i++){L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ls.push(L)}const goal=L*f;let d=`M${r1(pts[0][0])} ${r1(pts[0][1])}`,i=1;for(;i<pts.length&&ls[i]<goal;i++)d+=`L${r1(pts[i][0])} ${r1(pts[i][1])}`;let e=pts[Math.min(i,pts.length-1)],p=pts[i-1];if(i<pts.length){const u=(goal-ls[i-1])/(ls[i]-ls[i-1]||1);e=[p[0]+(e[0]-p[0])*u,p[1]+(e[1]-p[1])*u]}return {d:d+`L${r1(e[0])} ${r1(e[1])}`,e,dir:[e[0]-p[0],e[1]-p[1]],full:c.d}}
 function tube(d,c,w,lod,flat,od){const cap=flat?' style="stroke-linecap:butt"':'';return (lod?P(od||d,'none',line(c),w+2,cap):'')+P(d,'none',soft(c),w,cap)+`<g transform="translate(${r1(-w*.07)} ${r1(-w*.07)})">`+P(d,'none',c,w*.8,cap)+'</g>'}
 const away=(S,E,H,f)=>part(H,E,S,1-(f||.24)).d;
 A.tube=tube;A.sleeve=function(S,E,H,sk,c,lod,long){const od=away(S,E,H,.2),C=curve(S,E,H,.45);if(long)return tube(C.d,c,12.500,lod,0,od);const z=part(S,E,H,.42);return tube(C.d,sk,9.500,lod)+(lod?P(`M${r1(z.e[0])} ${r1(z.e[1])}h.01`,'none',line(c),15.500):'')+tube(z.d,c,13.500,0)+(lod?sideLines(S,E,H,.42,c):'')};
 // the two long edges of a short sleeve
 function sideLines(S,E,H,f,c){const z=part(S,E,H,f),p=z.d.slice(1).split('L').map(q=>q.split(' ').map(Number)),n=p.length,L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;if(i>=n*.35){L.push([q[0]-dy/l*7.200,q[1]+dx/l*7.200]);R.push([q[0]+dy/l*7.200,q[1]-dx/l*7.200])}});return [L,R].map(a=>a.length>1?P('M'+a.map(q=>r1(q[0])+' '+r1(q[1])).join('L'),'none',line(c),1.100):'').join('')}
 // ---------- hair, for a head 60 wide centered on 0,0 ----------
 function bumps(R,r,a0,a1,n,cx,cy){let s='';for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;s+=`M${r1((cx||0)+Math.cos(a)*R-r)} ${r1((cy||0)-Math.sin(a)*R)}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0z`}return s}
 const CAP={short:'M-31 0C-35 -26 -20 -38 2 -38C24 -38 35 -24 31 0C30 -7 28 -12 25 -16C14 -13 3 -16 -5 -23C-11 -16 -20 -13 -25 -12C-28 -8 -30 -5 -31 0z',fade:'M-30 -6C-32 -28 -18 -36 0 -36S32 -28 30 -6C28 -13 25 -18 21 -20C8 -23 -8 -23 -21 -20C-25 -18 -28 -13 -30 -6z',part:'M-32 6C-36 -22 -22 -38 0 -38S36 -22 32 6C30 -4 27 -12 22 -17C12 -18 4 -23 0 -30C-4 -23 -12 -18 -22 -17C-27 -12 -30 -4 -32 6z',sweep:'M-32 8C-37 -22 -22 -38 0 -38S37 -22 32 8C29 0 27 -8 24 -14C12 -12 0 -17 -7 -26C-11 -17 -19 -11 -25 -8C-27 -2 -29 3 -32 8z',smooth:'M-31 0C-34 -26 -20 -37 0 -37S34 -26 31 0C28 -13 16 -20 0 -20S-28 -13 -31 0z'};
 const SIDE='M20 -25C12 -38 -10 -41 -23 -30C-36 -18 -36 8 -27 21C-20 24 -13 19 -12 10C-11 2 -8 -5 -2 -10C8 -11 16 -16 21 -16C25 -18 24 -22 20 -25z';
 function hair(o,view,lod){const st=o.style||'short',c=o.hair||'#3A2A20',cl=o.cloth||'#2F6FA8',ln=lod?line(c):null,hi=mix(c,lum(c)>.45?'#FFF3D6':'#C98A55',.35),Q=(d,x)=>P(d,x||c,lod?line(x||c):null,lod?1.1:0),B=d=>(lod?P(d,ln,ln,2.200):'')+P(d,c),S=(d,w)=>lod?P(d,'none',hi,w||1.6,op(.65)):'';let b='',f='',nape='';
  const side=view==='side',bk=view==='back';
  if(st==='hijab'){const dk=soft(cl);
   if(bk)f=Q('M0 -37C24 -37 36 -20 35 4C35 22 31 34 36 45C20 55 -20 55 -36 45C-31 34 -35 22 -35 4C-36 -20 -24 -37 0 -37z',cl)+P('M-18 -20C-22 4 -18 30 -24 46M12 -26C20 4 14 30 20 48','none',dk,2,op(.6));
   else if(side){f=P('M14 -31C2 -40 -22 -36 -31 -18C-37 0 -34 18 -36 40C-22 52 8 52 24 40C22 32 18 29 13 27C2 20 -3 8 -2 -4C0 -16 6 -24 18 -28z',cl,lod?line(cl):null,1.1)+P('M13 27C-2 24 -14 12 -16 -4M20 36C2 38 -14 32 -24 18','none',dk,2,op(.7))}
   else {f=`<path fill-rule="evenodd" d="M0 -37C24 -37 36 -20 35 4C35 20 31 32 34 42C20 52 -20 52 -34 42C-31 32 -35 20 -35 4C-36 -20 -24 -37 0 -37zM0 -24C-16 -24 -24.500 -12 -24.500 2C-24.500 17 -14 26 0 26S24.500 17 24.500 2C24.500 -12 16 -24 0 -24z" fill="${cl}"${lod?` stroke="${line(cl)}" stroke-width="1.1"`:''}/>`+P('M-30 12C-22 30 -4 38 20 34M-28 28C-16 42 6 46 26 38M28 -8C32 6 30 20 24 28','none',dk,2,op(.7))+(lod?P('M-26 -14C-20 -26 -8 -32 4 -32','none',light(cl,.4),2,op(.6)):'')}
   return {b,f}}
  if(st==='patka'){const k=`<circle cx="${side?-4:0}" cy="-41" r="7.500" fill="${cl}"${lod?` stroke="${line(cl)}" stroke-width="1.1"`:''}/>`;f=(bk?Q('M-31 6C-36 -24 -20 -38 0 -38S36 -24 31 6C28 22 14 28 0 28S-28 22 -31 6z',cl):side?Q('M25 -17C18 -38 -12 -42 -25 -29C-36 -17 -35 4 -28 14C-18 12 -12 2 -4 -6C6 -14 16 -17 25 -17z',cl):Q('M-31 -2C-35 -27 -19 -39 0 -39S35 -27 31 -2C22 -17 10 -20 0 -20S-22 -17 -31 -2z',cl))+k+(lod&&!bk?P(side?'M12 -32C-6 -34 -20 -22 -24 -4M20 -24C2 -26 -10 -16 -16 -2':'M0 -36C-10 -34 -20 -26 -25 -13M0 -36C10 -34 20 -26 25 -13','none',soft(cl),1.8,op(.8)):'');return {b,f}}
  if(st==='bald'){return {b:'',f:lod?P(side?'M-10 -28Q2 -32 12 -27':'M-12 -27Q-2 -31 8 -28','none','#fff',3,op(.35)):''}}
  /* hats and hoods from the side (z) or from behind */
  function lid(st,z){
   if(st==='beanie')return `<circle cx="${z?-8:0}" cy="-42" r="6.500" fill="${light(cl,.45)}"${lod?` stroke="${line(cl)}" stroke-width="1.1"`:''}/>`+Q(z?'M27 -16C24 -38 -8 -44 -25 -29C-33 -21 -35 -10 -32 0C-16 -6 6 -14 27 -16z':'M-32 -4C-35 -30 -18 -40 0 -40S35 -30 32 -4z',cl)+Q(z?'M28 -22C8 -20 -16 -14 -34 -5L-32 6C-14 -3 8 -10 29 -12z':'M-34 -14Q0 -8 34 -14L33 -2Q0 4 -33 -2z',light(cl,.3));
   if(st==='hat')return Q(z?'M23 -17C22 -36 6 -42 -8 -40C-24 -37 -30 -24 -29 -10z':'M-26 -14C-26 -34 -14 -42 0 -41S26 -34 26 -14z',cl)+Q(z?'M46 -19C30 -23 10 -21 -8 -17C-26 -13 -40 -8 -45 -2C-30 -3 -16 -6 0 -9C18 -12 34 -14 46 -19z':'M-44 -11C-34 -17 -20 -18 0 -18S34 -17 44 -11C32 -5 16 -5 0 -5S-32 -5 -44 -11z',light(cl,.12));
   if(st==='cap')return Q(z?'M24 -17C21 -38 -8 -44 -25 -29C-33 -21 -34 -10 -32 -2C-16 -9 6 -15 24 -17z':'M-32 -6C-34 -30 -18 -40 0 -40S34 -30 32 -6C20 -2 -20 -2 -32 -6z',cl)+(z?Q('M14 -19C26 -22 38 -20 45 -14C36 -12 24 -12 14 -13z',soft(cl)):'');
   if(st==='hood')return z?P('M16 -32C2 -42 -24 -38 -33 -18C-40 0 -37 18 -38 34C-26 44 6 44 22 36C20 30 16 27 11 25C0 18 -4 8 -3 -4C-2 -16 6 -24 20 -27z',cl,lod?line(cl):null,1.1):Q('M0 -40C26 -40 38 -20 36 6C36 26 28 40 0 42C-28 40 -36 26 -36 6C-38 -20 -26 -40 0 -40z',cl);
   return ''}
  if(st==='long')b=side?Q('M-6 -34C-30 -34 -38 -8 -36 14C-35 32 -34 42 -28 47C-14 50 -4 44 -4 30L-4 0z'):Q('M-33 -6C-37 12 -37 32 -31 45C-16 51 16 51 31 45C37 32 37 12 33 -6z');
  if(st==='braids'){const br=(x,s)=>[12,23,34,44].map((y,i)=>`<ellipse cx="${x+s*i*1.2}" cy="${y}" rx="${7-i*.6}" ry="6.500" fill="${c}"${lod?` stroke="${ln}" stroke-width="1"`:''}/>`).join('')+P(`M${x+s*3.500-4} 50h8`,'none',cl==='#2F6FA8'?'#F2B632':cl,3.500);nape=side?br(-24,-1):br(-33,-1)+br(33,1)}
  if(st==='locs')nape=(side?[-31,-24,-17]:[-33,-26,26,33]).map((x,i)=>P(`M${x} -8Q${x*1.08} 16 ${x*1.02} ${i%2?34:40}`,'none',lod?ln:c,9.500)+P(`M${x} -8Q${x*1.08} 16 ${x*1.02} ${i%2?34:40}`,'none',c,7.500)).join('');
  if(st==='puffs')b=(side?[[-15,-32]]:[[-26,-31],[26,-31]]).map(q=>B(bumps(8,8.500,0,315,7,q[0],q[1])+`M${q[0]-9} ${q[1]}a9 9 0 1 1 18 0a9 9 0 1 1 -18 0z`)).join('');
  if(st==='bun')b=`<circle cx="${side?-24:0}" cy="${side?-33:-41}" r="11.500" fill="${c}"${lod?` stroke="${ln}" stroke-width="1.1"`:''}/>`;
  if(bk){f=st==='coils'||st==='curls'?B(bumps(27,9,0,345,16)+'M-28 0a28 28 0 1 1 56 0a28 28 0 1 1 -56 0z'):Q('M-31 2C-36 -24 -20 -38 0 -38S36 -24 31 2C30 20 16 28 0 28S-30 20 -31 2z');if(st==='fade')f=Q('M-30 -4C-32 -28 -18 -36 0 -36S32 -28 30 -4C20 4 -20 4 -30 -4z');if(/^(cap|beanie|hood|hat)$/.test(st))return {b,f:f+lid(st,false)};return {b,f:f+nape+(lod?P('M-14 -30C-18 -10 -16 6 -12 20M4 -33C6 -10 6 6 2 24M18 -26C22 -8 20 6 16 18','none',hi,1.4,op(.4)):'')}}
  if(side){if(st==='coils'||st==='curls'){const r=st==='coils'?8:9.500;f=B(bumps(27,r,60,215,8,-3,-6))+B('M18 -24C6 -36 -14 -36 -25 -24C-34 -10 -32 10 -25 20C-16 20 -13 12 -11 4C-8 -6 2 -12 12 -14z')+S('M-24 -20q2-5 7-4M-8 -31q3-4 7-2M-27 -2q2-5 7-4M-14 -14q3-4 7-2M4 -24q3-4 7-2',1.5)}
   else if(st==='fade')f=P('M18 -22C-2 -22 -20 -16 -28.500 0C-28.500 8 -26 15 -22 18C-17 16 -14 8 -11 0C-6 -8 4 -14 20 -16z',c,null,0,op(.4))+Q('M22 -17C22 -32 -8 -44 -24 -29C-29 -23 -31 -18 -32 -11C-18 -20 2 -22 22 -17z');
   else f=Q(SIDE)+S('M12 -29C-6 -34 -22 -24 -27 -6M10 -21C-6 -22 -16 -12 -20 4');const top=lid(st,true);if(st==='hood')f='';return {b,f:f+top,nape}}
  if(st==='coils'||st==='curls'){const cu=st==='curls';f=B(bumps(27,cu?9:8,cu?200:187,cu?-20:-7,cu?12:12)+(cu?'M-30 4C-34 -26 -18 -34 0 -34S34 -26 30 4C28 -6 26 -12 20 -15C8 -20 -8 -20 -20 -15C-26 -12 -28 -6 -30 4z':'M-30 -4C-32 -26 -18 -34 0 -34S32 -26 30 -4C27 -14 14 -20 0 -20S-27 -14 -30 -4z')+bumps(cu?17:18,cu?6:5,150,30,5,0,-4))+S('M-27 -14q2-5 7-4M-18 -27q3-4 7-3M-4 -33q3-4 7-2M10 -30q3-4 7-1M21 -20q3-3 6 1M-9 -22q3-4 7-2M5 -23q3-4 7-1',1.5)}
  else {f=Q(CAP[{short:'short',fade:'fade',long:'sweep',braids:'part',locs:'part',puffs:'part',bun:'smooth',cap:'short',hat:'short',beanie:'short',hood:'short'}[st]||'short'])+(st==='fade'?'':S(st==='short'?'M-22 -24C-14 -33 0 -35 12 -32M-2 -26C6 -21 16 -20 24 -21':'M-24 -16C-20 -28 -10 -33 -3 -33M24 -16C20 -28 12 -33 6 -33'))}
  if(st==='cap')f=Q('M-32 -8C-34 -30 -18 -40 0 -40S34 -30 32 -8C20 -14 -20 -14 -32 -8z',cl)+Q('M-24 -11C-12 -18 12 -18 24 -11C16 -5 -16 -5 -24 -11z',soft(cl));
  if(st==='beanie')f=`<circle cx="${side?-6:0}" cy="-42" r="6.500" fill="${light(cl,.45)}"${lod?` stroke="${line(cl)}" stroke-width="1.1"`:''}/>`+Q('M-31 -8C-34 -30 -18 -40 0 -40S34 -30 31 -8z',cl)+Q('M-33 -17Q0 -25 33 -17L33 -6Q0 -14 -33 -6z',light(cl,.3))+(lod?P('M-22 -18v10M-11 -20v10M0 -20.500v10M11 -20v10M22 -18v10','none',soft(cl),1.500,op(.6)):'');
  if(st==='hood'){b=Q('M0 -38C26 -38 38 -20 36 4C36 24 26 40 0 42C-26 40 -36 24 -36 4C-38 -20 -26 -38 0 -38z',cl);f+=`<path fill-rule="evenodd" d="M0 -38C26 -38 38 -20 36 4C36 24 26 38 0 40C-26 38 -36 24 -36 4C-38 -20 -26 -38 0 -38zM0 -27C-19 -27 -28 -14 -27.500 2C-27 17 -15 28 0 28S27 17 27.500 2C28 -14 19 -27 0 -27z" fill="${cl}"${lod?` stroke="${line(cl)}" stroke-width="1.1"`:''}/>`}
  if(st==='hat')f=Q('M-25 -14C-26 -34 -14 -42 0 -41S26 -34 25 -14z',cl)+P('M-25 -20Q0 -13 25 -20L25.500 -14Q0 -8 -25.500 -14z',soft(cl))+Q('M-44 -12C-34 -18 -20 -19 0 -19S34 -18 44 -12C32 -7 16 -8 0 -8S-32 -7 -44 -12z',cl);
  return {b,f,nape}}
 // ---------- head ----------
 A.dollHead=function(x,y,k,o,view){const lod=o.lod==null?1:o.lod,s=o.pale?A.ashen(o.skin):o.skin,sh=skinShade(s),ln=lod?mix(s,'#3A1710',.5):null,side=view==='side',bk=view==='back',m=o.mood||'ok',cov=o.style==='hijab'||(o.style==='hood'&&view!=='side'),H=hair(o,view,lod),t=side?0:Math.max(-1,Math.min(1,o.turn||0)),dx=t*8,dark=lum(s)<.42;
  const ny=o.big?10:5;const brow=lum(o.hair||'#3A2A20')>.5&&o.style!=='bald'?mix(o.hair,'#5A3A20',.45):mix(o.hair||'#3A2A20','#1A0D08',.3),lip=dark?'#5A1F1A':'#8E3A30';
  let F='M-29 -3C-30 -23 -17 -32 0 -32S30 -23 29 -3C29 15 17 27 0 27S-29 15 -29 -3z',out=H.b||'';
  const ear=(X)=>cov?'':`<ellipse cx="${X}" cy="3" rx="5.500" ry="6.500" fill="${s}"${lod?` stroke="${ln}" stroke-width="1.1"`:''}/>`+P(`M${X-1.500} 1q3 1 1.500 4.500`,'none',sh,1.6);
  if(!side)out+=(H.nape&&!bk&&o.style==='locs'?'':'')+(t>.7?'':ear(29.500+Math.min(0,-t*3)))+(t<-.7?'':ear(-29.500+Math.max(0,-t*3)));
  out+=P(F,s,ln,lod?1.2:0);
  if(!bk)out+=P('M22 -20C31 -6 28 14 12 24C22 22 29 12 29 -3C29 -10 27 -16 22 -20z',sh,null,0,op(.5));
  if(side)out+=`<ellipse cx="29.500" cy="4" rx="4" ry="3.500" fill="${s}"${lod?` stroke="${ln}" stroke-width="1.1"`:''}/><ellipse cx="26" cy="4" rx="4" ry="4.500" fill="${s}"/>`;
  if(!bk){const blush=dark?'#C4553F':'#EE8A6E',e=side?[[15,-1]]:[[-11+dx,-1],[11+dx,-1]],ck=side?[[11,10]]:[[-17+dx*.8,9.500],[17+dx*.8,9.500]],mx=side?19:dx,my=o.big&&!side?14.5:12,lk=o.look||[t*.6,0];
   out+=ck.map(q=>`<ellipse cx="${r1(q[0])}" cy="${q[1]}" rx="6" ry="4.500" fill="${o.red?'#D8432E':blush}" opacity="${o.red?.6:o.pale?0:dark?.42:.5}"/>`).join('');
   if(o.freckles)out+=P(ck.map(q=>`M${r1(q[0]-3)} ${q[1]-3}h.01M${r1(q[0]+1)} ${q[1]-4}h.01M${r1(q[0]+3)} ${q[1]-1}h.01`).join(''),'none',mix(s,'#8A3E12',.6),1.5);
   const shut=m==='faint'||m==='sleepy'||(m==='grin'&&o.squint),wide=m==='panic'?1.2:0;
   out+=e.map((q,i)=>{const X=q[0]+lk[0]*1.500,Y=q[1]+(lk[1]||0)*1.500;return shut?P(`M${r1(X-4)} ${Y+(m==='grin'?1.5:0)}q4 ${m==='grin'?-4.500:3.500} 8 0`,'none',INK,2.2):`<ellipse cx="${r1(X)}" cy="${r1(Y)}" rx="${lod?3.200+wide*.5:2.900+wide*.5}" ry="${lod?4.300+wide:3.700+wide}" fill="${INK}"/><circle cx="${r1(X-1)}" cy="${r1(Y-1.500)}" r="${lod?1.300:1}" fill="#fff"/>`}).join('');
   const by={ok:[-10,0],grin:[-11.500,0],calm:[-9.500,0],think:[-11.5,-.4],worry:[-10.500,-2.600],pain:[-9,-2.800],panic:[-13.500,-1.500],faint:[-8.500,-.6],sleepy:[-9,0],talk:[-11,0]}[m]||[-10,0];
   if(o.old&&!side)out+=P(`M${r1(dx-9)} -20q9 -3 18 0M${r1(dx-23)} 1l-3 -1M${r1(dx-23)} 4l-3 1M${r1(dx+23)} 1l3 -1M${r1(dx+23)} 4l3 1M${r1(dx-9)} 8q-2 2 -2 5M${r1(dx+9)} 8q2 2 2 5`,'none',sh,1.300);out+=e.map((q,i)=>{const sd=side?1:i?1:-1,X=q[0];return P(`M${r1(X-sd*4.500)} ${r1(by[0]+by[1])}Q${r1(X)} ${r1(by[0]-2.600)} ${r1(X+sd*4.500)} ${r1(by[0]-by[1]*.6+.4)}`,'none',brow,lod?2.200:1.800)}).join('');
   if(!side)out+=P(`M${r1(dx*1.250-1.800)} ${ny}q1.800 1.700 3.600 0`,'none',sh,1.900);
   out+=o.droop?P(`M${r1(mx-7)} ${my}Q${r1(mx)} ${my+1.5} ${r1(mx+3)} ${my+3}Q${r1(mx+8)} ${my+5} ${r1(mx+9)} ${my+8}`,'none',lip,2.600):m==='grin'?P(side?`M13 10Q20 13 26 10Q25 19 19 19Q14 18 13 10z`:`M${r1(mx-8)} ${my-1}Q${r1(mx)} ${my+2} ${r1(mx+8)} ${my-1}Q${r1(mx+7)} ${my+9} ${r1(mx)} ${my+9}Q${r1(mx-7)} ${my+9} ${r1(mx-8)} ${my-1}z`,'#7A241E',lod?lip:null,1)+P(side?'M14 11.500Q20 14 25.500 11.500L25 13.500Q20 15.500 14.500 13.500z':`M${r1(mx-6.800)} ${my+.6}Q${r1(mx)} ${my+3} ${r1(mx+6.800)} ${my+.6}L${r1(mx+6)} ${my+3}Q${r1(mx)} ${my+5} ${r1(mx-6)} ${my+3}z`,'#fff')
    :m==='panic'?`<ellipse cx="${r1(mx)}" cy="${my+4}" rx="4.200" ry="5" fill="#7A241E"/>`:m==='talk'?`<ellipse cx="${r1(mx)}" cy="${my+2}" rx="4" ry="3" fill="#7A241E"/>`
    :P(m==='worry'||m==='pain'?`M${r1(mx-5)} ${my+4.500}Q${r1(mx)} ${my} ${r1(mx+5)} ${my+4.500}`:m==='faint'||m==='sleepy'||m==='think'?`M${r1(mx-4)} ${my+2}h8`:`M${r1(mx-6)} ${my}Q${r1(mx)} ${my+5.500} ${r1(mx+6)} ${my}`,'none',lip,2.200)}
  out+=(H.nape&&o.style==='braids'?H.nape:'')+(H.nape&&o.style==='locs'?H.nape:'')+(t&&H.f&&!cov?`<g transform="translate(${r1(-t*1.500)} 0)">${H.f}</g>`:H.f);
  if(side&&!cov)out+=ear(-5);
  if(!bk&&o.glasses)out+=(side?[[15,-1]]:[[-11+dx,-1],[11+dx,-1]]).map(q=>`<circle cx="${r1(q[0])}" cy="-1" r="7.800" fill="#DDF0F7" fill-opacity=".28" stroke="#3A2C24" stroke-width="1.700"/>`).join('')+P(side?'M7 -2L-5 -1M23 -2h4':`M${r1(dx-3.200)} -2q3.200 -2 6.400 0M${r1(dx-18.800)} -2L-29 -2M${r1(dx+18.800)} -2L29 -2`,'none','#3A2C24',1.700);
  if(o.aid&&!cov)out+=P(side?'M-8 -5q-6 3-3 11':'M31 -4q7 2 4 11','none','#2F6FA8',3);
  if(o.helmet){const hc=o.helmet;out+=P(side?'M31 -13C30 -36 -2 -46 -22 -35C-36 -26 -36 -10 -32 -3C-14 -8 10 -14 31 -13z':'M-33 -8C-35 -32 -18 -43 0 -43S35 -32 33 -8C22 -17 -22 -17 -33 -8z',hc,line(hc),1.2)+P(side?'M-24 -14C-18 -28 0 -34 14 -32M-10 -12C-4 -20 8 -24 20 -22':'M-14 -18C-14 -28 -10 -36 -6 -40M14 -18C14 -28 10 -36 6 -40M0 -18V-41','none',line(hc),3.200)+P(side?'M-14 -5L-6 12L12 26':'M-30 -4C-28 14 -16 26 0 28C16 26 28 14 30 -4','none','#3A2C24',1.900)}
  if(o.swim){const hc=o.swim;out+=P(side?'M27 -14C20 -38 -12 -42 -25 -29C-36 -17 -34 0 -28 10C-14 2 4 -12 27 -14z':'M-31 -4C-34 -28 -18 -38 0 -38S34 -28 31 -4C20 -16 -20 -16 -31 -4z',hc,line(hc),1.2)}
  return G(x,y,k,out)};
 // ---------- the whole person ----------
 const POSES={wave:{hands:[[-27,-72],[47,-150]],elbow:[1,1]},hips:{hands:[[-17,-76],[17,-76]],elbow:[1,-1]},shrug:{hands:[[-38,-98],[38,-98]],elbow:[-1,1]},ask:{hands:[[-26,-74],[38,-96]],elbow:[1,1]},back:{hands:[[-8,-72],[8,-72]],elbow:[1,-1],behind:[true,true]},thumb:{hands:[[-26,-72],[41,-100]],elbow:[1,1],hold:['open','thumb']},strap:{hands:[[-26,-74],[17,-90]],elbow:[1,-1],hold:['open','fist']},cheer:{hands:[[-46,-150],[46,-150]],elbow:[-1,1]}};
 A.doll=function(x,y,o){o=Object.assign({},o);const lod=o.lod==null?1:o.lod;if(o.style==='hijab'){o.sleeve='long';if(o.legs!=='none')o.legs='long'}const side=o.view==='side',bk=o.view==='back',s=o.pale?A.ashen(o.skin):o.skin,sh=o.shirt||'#7A8F5A',pn=o.pants||'#5B6B7A',ps=POSES[o.pose]||{};['hands','elbow','hold','behind'].forEach(k=>{if(!o[k]&&ps[k])o[k]=ps[k]});
  const wt=side||o.hip||o.weight===0?0:o.weight||1,hip=o.hip||[wt*2.500,-68],nk=o.neck||[side?(o.hip?hip[0]+2:3):o.hip?hip[0]:-wt*.5,hip[1]-58],ang=Math.atan2(nk[0]-hip[0],hip[1]-nk[1]),ca=Math.cos(ang),sa=Math.sin(ang),len=Math.hypot(nk[0]-hip[0],nk[1]-hip[1]),top=-len;const tor=(px,py)=>[hip[0]+px*ca-py*sa,hip[1]+px*sa+py*ca];
  const Sh=[tor(side?1:-16,top+11),tor(side?-1:16,top+11)],Hp=[tor(side?1:-8,-1),tor(side?-1:8,-1)],feet=o.feet||(side?[[-6,0],[7,0]]:wt>0?[[-14,1],[9,0]]:wt<0?[[-9,0],[14,1]]:[[-10,0],[10,0]]),hands=o.hands||(side?[[15,-76],[3,-70]]:[[-27,-74],[27,-74]]),eb=o.elbow||(side?[1,1]:[1,-1]),kn=o.knee||(side?[-1,-1]:[1,-1]),hold=o.hold||[],beh=o.behind||(side?[true,false]:[false,false]);
  const TH=o.thigh||30,SN=o.shin||29,UA=27*(o.arm||1),FA=26*(o.arm||1);
  function shoe(N,i){const kind=o.foot||'shoe';if(kind==='none')return '';const c=kind==='bare'?s:o.shoe||(kind==='boot'?'#7A4A2A':'#8A4B2E'),f=feet[i],sd=side||o.sideFeet||f[2]!=null,ln=lod?line(c):null;let g;
   if(kind==='bare')g=sd?P('M-6 -7C-8 2 -7 6 -3 6H13C17 6 17 1 12 -1C6 -3 6 -5 6 -8z',c,ln,1.1):P('M-6 -6C-8 2 -8 7 0 7S8 2 6 -6z',c,ln,1.1);
   else g=sd?P('M-8 -8C-10 0 -9 6 -6 6H15C20 6 19 -1 12 -3C8 -4 8 -6 7.500 -9z',c,ln,1.1)+P('M-8.500 4.500H17.500','none',kind==='boot'?'#3A2A20':'#F6EBD6',3)+(lod?P('M4 -5l5-2M8 -3l4-3','none','#F6EBD6',1.500):''):P('M-7.500 -7C-10 1 -9.500 6 -6 6H6C9.500 6 10 1 7.500 -7z',c,ln,1.1)+P('M-7.500 5H7.500','none',kind==='boot'?'#3A2A20':'#F6EBD6',3)+(lod&&!bk?P('M-3.500 -3.500h7M-4 -.5h8','none','#F6EBD6',1.400):'');
   return G(N[0],N[1]+2,sd&&!side&&o.sideFeet===-1?[-1,1]:1,g,sd?f[2]||0:0)}
  function leg(i){const f=feet[i],j=A.joint(Hp[i],[f[0],f[1]-8],TH,SN,kn[i]),K=j.mid,N=j.end,long=o.legs!=='short'&&o.legs!=='suit',far=side&&i===0,c=far?soft(pn):pn,sk=far?mix(s,skinShade(s),.6):s,C=curve(Hp[i],K,N,.45);let r='';
   if(long)r=tube(part(Hp[i],K,N,.93).d,c,15,lod);else{r=tube(C.d,sk,10.500,lod);if(o.sock){const q=part(N,K,Hp[i],.24);r+=tube(q.d,o.sock,12,lod)}const q=part(Hp[i],K,N,o.legs==='suit'?.2:.42);r+=tube(q.d,c,17,lod)}
   return r+shoe(N,i)}
  function hand(W,i,E,sk){const hd=hold[i],a=Math.atan2(W[1]-E[1],W[0]-E[0])*180/Math.PI+90+((o.handDeg||[])[i]||0);if(hd==='none')return '';if(typeof hd==='function')return hd(W,a,sk);return A.pad(W[0],W[1],a,1,sk,hd,i===1,lod)}
  function arm(i){if(o.skipArm&&o.skipArm[i])return '';const j=A.joint(Sh[i],hands[i],UA,FA,eb[i]),E=j.mid,W=j.end,far=side&&i===0,c=far?soft(sh):sh,sk=far?mix(s,skinShade(s),.6):s,C=curve(Sh[i],E,W,.45);
   const h=hand(W,i,E,sk);const od=away(Sh[i],E,W,.26);if(o.sleeve==='long')return h+tube(C.d,c,12.500,lod,0,od);const z=part(Sh[i],E,W,.42);return h+tube(C.d,sk,9.500,lod)+(o.sleeve==='none'?'':(lod?P(`M${r1(z.e[0])} ${r1(z.e[1])}h.01`,'none',line(c),15.500):'')+tube(z.d,c,13.500,0)+(lod?sideLines(Sh[i],E,W,.42,c):''))}
  // body: one soft shape
  const tk=o.legs==='suit',ln=lod?line(sh):null;let td;
  if(side)td=`M-4 ${r1(top)}C-13 ${r1(top+4)} -16 ${r1(top+20)} -15 -6C-15 5 -12 8 0 8S15 5 15 -6C16 ${r1(top+24)} 14 ${r1(top+6)} 6 ${r1(top)}z`;
  else td=`M-8 ${r1(top)}C-17 ${r1(top+1)} -21 ${r1(top+6)} -21 ${r1(top+14)}C-20 ${r1(top+30)} -21 -10 -21 -2C-21 6 -18 8 0 8S21 6 21 -2C21 -10 20 ${r1(top+30)} 21 ${r1(top+14)}C21 ${r1(top+6)} 17 ${r1(top+1)} 8 ${r1(top)}z`;
  let body=P(td,sh,ln,lod?1.300:0)+(side?P(`M6 7C13 ${r1(top+44)} 13 ${r1(top+20)} 5 ${r1(top)}C14 ${r1(top+6)} 16 ${r1(top+24)} 15 -6C15 3 12 7 6 7z`,soft(sh),null,0,op(.55)):P(`M10 7.500C16 ${r1(top+44)} 15 ${r1(top+18)} 11 ${r1(top)}C18 ${r1(top+2)} 21 ${r1(top+7)} 21 ${r1(top+14)}C20 ${r1(top+30)} 21 -10 21 -2C21 5 18 7 10 7.500z`,soft(sh),null,0,op(.55)));
  if(lod&&!bk&&!o.vest&&!side&&o.style!=='hijab'){body+=o.tee?P(`M-8 ${r1(top)}Q0 ${r1(top+8)} 8 ${r1(top)}`,'none',soft(sh),2.500):P(`M0 ${r1(top+9)}V7`,'none',soft(sh),1.400)+P(`M0 ${r1(top+18)}h.01M0 ${r1(top+30)}h.01M0 ${r1(top+42)}h.01`,'none','#FFF4DC',2.800)+P(`M-9 ${r1(top-1)}L-11 ${r1(top+7)}L-3 ${r1(top+10)}L0 ${r1(top+5)}L3 ${r1(top+10)}L11 ${r1(top+7)}L9 ${r1(top-1)}Q0 ${r1(top+6)} -9 ${r1(top-1)}z`,light(sh,.3),ln,1);if(o.pocket!==false&&!o.tee)body+=P(`M7 ${r1(top+21)}h8v6q-4 3 -8 0z`,'none',soft(sh),1.400)}
  if(o.belt)body+=P(side?'M-15 0C-8 4 8 4 15 0':'M-21 0C-10 4 10 4 21 0','none',o.belt===true?'#7A5333':o.belt,4.500);
  if(o.vest){const v=o.vest;body+=(side?P(`M-6 ${r1(top+2)}C-17 ${r1(top+8)} -18 ${r1(top+24)} -17 -2H17C18 ${r1(top+24)} 16 ${r1(top+8)} 8 ${r1(top+2)}z`,v,line(v),1.200)+P('M-17 -12H17M-17 -26H17','none',line(v),2.600):P(`M-9 ${r1(top)}C-18 ${r1(top+3)} -23 ${r1(top+12)} -22 -2H22C23 ${r1(top+12)} 18 ${r1(top+3)} 9 ${r1(top)}C5 ${r1(top+10)} -5 ${r1(top+10)} -9 ${r1(top)}z`,v,line(v),1.200)+P(`M0 ${r1(top+9)}V-2`,'none',line(v),1.500)+P('M-22 -12H22M-22 -27H22','none',line(v),2.600)+P('M-3 -14h6v4h-6zM-3 -29h6v4h-6z','#2B2F2D')+P(`M-17 ${r1(top+10)}V-32`,'none','#fff',2.500,op(.4)))}
  if(o.scarf){const q=o.scarf,l=lod?line(q):null;body+=side?P(`M-6 ${r1(top)}C2 ${r1(top+8)} 8 ${r1(top+8)} 12 ${r1(top+5)}L14 ${r1(top+24)}L7 ${r1(top+22)}L5 ${r1(top+11)}C0 ${r1(top+10)} -8 ${r1(top+8)} -9 ${r1(top+3)}z`,q,l,1):bk?P(`M-11 ${r1(top)}Q0 ${r1(top+5)} 11 ${r1(top)}L0 ${r1(top+20)}z`,q,l,1):P(`M-10 ${r1(top-1)}Q0 ${r1(top+8)} 10 ${r1(top-1)}L12 ${r1(top+6)}Q6 ${r1(top+11)} 3 ${r1(top+11)}L6 ${r1(top+28)}L0 ${r1(top+24)}L-6 ${r1(top+28)}L-3 ${r1(top+11)}Q-6 ${r1(top+11)} -12 ${r1(top+6)}z`,q,l,1)+`<rect x="-3.500" y="${r1(top+8)}" width="7" height="5" rx="2.500" fill="#C98A45"/>`}
  let pB='',pF='';if(o.pack){const p=o.pack,l=lod?line(p):null;if(side)pB=`<rect x="-38" y="${r1(top+2)}" width="27" height="${r1(len-2)}" rx="9" fill="${p}"${lod?` stroke="${l}" stroke-width="1.2"`:''}/>`+P(`M-37 ${r1(top+16)}H-12`,'none',soft(p),2)+`<rect x="-36" y="-26" width="18" height="17" rx="4" fill="${light(p,.2)}"/><rect x="-40" y="-2" width="29" height="10" rx="5" fill="#3E7CB1"${lod?' stroke="#1F3E58" stroke-width="1.100"':''}/>`,pF=P(`M-2 ${r1(top+2)}C8 ${r1(top+14)} 6 ${r1(top+30)} -10 ${r1(top+38)}`,'none',soft(p),4);
   else{const q=`<rect x="-24" y="${r1(top+1)}" width="48" height="${r1(len+1)}" rx="12" fill="${p}"${lod?` stroke="${l}" stroke-width="1.2"`:''}/>`;pB=bk?q+P(`M-24 ${r1(top+18)}Q0 ${r1(top+24)} 24 ${r1(top+18)}`,'none',soft(p),2)+`<rect x="-14" y="-28" width="28" height="19" rx="5" fill="${light(p,.2)}"/>`+P(`M-9 ${r1(top+12)}v12M9 ${r1(top+12)}v12`,'none',soft(p),2.500)+'<rect x="-25" y="1" width="50" height="11" rx="5.500" fill="#3E7CB1"/>':q;pF=[-1,1].map(z=>P(`M${z*11} ${r1(top)}Q${z*16} ${r1(top+16)} ${z*19} ${r1(top+34)}`,'none',soft(p),4.500)).join('')}}
  const rot=ang*180/Math.PI,torG=q=>q?G(hip[0],hip[1],1,q,rot):'',hd=o.head||[0,0,side?2:wt*3],hc=[nk[0]+sa*20+(side?4:0)+(hd[0]||0),nk[1]-ca*21+(hd[1]||0)],K=o.headK||.98;
  const neck=P(`M${r1(nk[0])} ${r1(nk[1]+5)}L${r1(nk[0]+(hc[0]-nk[0])*.5)} ${r1(nk[1]+(hc[1]-nk[1])*.5)}`,'none',mix(s,skinShade(s),.75),11);
  const face=`<g transform="translate(${r1(hc[0])} ${r1(hc[1])})${hd[2]?` rotate(${hd[2]})`:''}">`+A.dollHead(0,0,K,Object.assign({},o,{lod}),o.view)+'</g>';
  const hips=side?P('M-13 -8C-14 6 -11 9 0 9S14 6 13 -8z',pn):P('M-18 -8C-19 7 -16 9 0 9S19 7 18 -8z',pn);
  const lng=/^(long)$/.test(o.style)&&!bk;let out=(o.back||'')+(bk?'':torG(pB));const hb=lng?`<g transform="translate(${r1(hc[0])} ${r1(hc[1])})${hd[2]?` rotate(${hd[2]})`:''}">`+G(0,0,K,hair(o,o.view,lod).b)+'</g>':'';out+=hb;
  if(beh[0])out+=arm(0);if(beh[1])out+=arm(1);out+=(o.legs==='none'?'':leg(0)+leg(1)+torG(hips))+neck+torG(body+(o.mid||''))+(bk?'':torG(pF));
  const late=lng?face.replace(hair(o,o.view,lod).b,''):face;if(!beh[0])out+=arm(0);if(!beh[1])out+=arm(1);if(bk)out+=torG(pB);out+=late+(o.over||'');
  return `<g transform="translate(${r1(x)} ${r1(y)})${o.rot?` rotate(${o.rot})`:''}${o.flip||(o.k&&o.k!==1)?` scale(${(o.flip?-1:1)*(o.k||1)} ${o.k||1})`:''}">${out}</g>`};
 // a mitten hand: wrist at x,y, fingers up before the turn
 A.pad=function(x,y,deg,k,s,pose,flip,lod){const l=lod?mix(s,'#3A1710',.5):null,w=lod?1.1:0,sh=skinShade(s);let g;
  if(pose==='fist')g=P('M-5.500 1C-7 -3 -7 -9 -2 -10.500C4 -11.500 7 -8 6.500 -3C6 0 5 2 0 2S-5 2 -5.500 1z',s,l,w)+P('M-4 -4Q0 -6 3 -4','none',sh,1.700);
  else if(pose==='point')g=P('M-5 1C-7 -3 -6 -8 -3 -9L-2.500 -15C-2.300 -18 1.800 -18 2 -15L2.500 -9C6 -8 7 -3 5.500 0C4 2.500 -3 2.500 -5 1z',s,l,w);
  else if(pose==='thumb')g=P('M-5 1C-7 -4 -6 -10 -1 -10.500C5 -11 7 -7 6 -2C5 2 -4 2.500 -5 1z',s,l,w)+P('M-3 -8L-9.500 -8.500','none',l||s,lod?6.500:5.500)+P('M-3 -8L-9.500 -8.500','none',s,4.800);
  else g=P('M4 -3L8.500 -7.500','none',l||s,lod?6.200:5)+P('M-5 1C-7 -5 -6 -13 0 -13.500S6.500 -6 5 1C3 3 -3 3 -5 1z',s,l,w)+P('M3.500 -2.500L8.500 -7.500','none',s,4.600);
  return G(x,y,[flip?k:-k,k],g,deg)};

 // two bones between a and b that bend to one side: returns the bend and the end it can reach
  function joint(a, b, l1, l2, side) { var dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy) || 0.01, d = Math.min(q, l1 + l2 - 0.01), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), z = Math.sqrt(Math.max(0, l1 * l1 - k * k)), ux = dx / q, uy = dy / q; return { mid: [a[0] + ux * k - uy * z * side, a[1] + uy * k + ux * z * side], end: [a[0] + ux * d, a[1] + uy * d] }; }
 A.joint = joint;
 A.mitt = (x, y, deg, k, s, pose, flip) => A.pad(x, y, deg, k, s, pose, flip, 1);
 A.side = (x, y, r, o) => A.dollHead(x, y, r / 32, o, 'side');
 A.nape = (x, y, r, o) => A.dollHead(x, y, r / 32, o, 'back');
 A.face = (x, y, r, o) => A.dollHead(x, y, r1(r / 32 * 100) / 100, o);
 /* Head and shoulders at any size: the middle of the face at x, y, shoulders 107 * k each way, cut off flat 180 * k below. */
 A.mug = (x, y, k, o) => G(x, y, k, G(-180, -124, 1, A.bust(o)));
 /* A mood from a number: below 0 worried, 0 thinking, above 0 pleased. */
 A.feel = m => m > 0 ? 'ok' : m < 0 ? 'worry' : 'think';
 /* Someone in a wheelchair, feet near x, y, same size as A.doll(x, y, {k}). */
 A.seated = (x, y, k, o) => G(x, y, r1(k / 0.79 * 1000) / 1000, G(-75, -158, 1, A.figure(Object.assign({ chair: 1 }, o))));
 /* An old age look for gray hair, and the option names the older games use. */
 A.asked = o => Object.assign({ skin: o.s, hair: o.h, shirt: o.c, style: o.t, old: lum(o.h || '#000000') > .45 && !/^#(B5702A|B98A4A|F2B632|C)/i.test(o.h || '') }, o.cloth || o.k ? { cloth: o.cloth || o.k } : {});
 /* A big face: eyes at 154 and 206, 122, nose at 180, 146, mouth near 157, chin at 183. mood ok|grin|calm|think|worry|pain|faint|panic */
 A.head = o => (o.neck || '') + A.dollHead(180, 124, 2.17, Object.assign({ big: 1 }, o, { mood: o.mood || 'worry' }));
 /* Head and shoulders, 360 x 280. Takes what A.head takes, plus {shirt, scarf, tee, tilt, extra (under the face), over} */
 A.bust = function (o) {
  const sh = o.shirt || '#B4531A', ln = line(sh), s = o.pale ? A.ashen(o.skin) : o.skin, back = o.style === 'long' ? G(180, 124, 2.17, hair(o, 'front', 1).b) : '';
  let b = P('M180 168V212', 'none', mix(s, '#3A1710', .5), 30) + P('M180 168V212', 'none', mix(s, skinShade(s), .7), 27) + P('M156 206C120 212 92 220 82 244C76 262 74 282 73 304H287C286 282 284 262 278 244C268 220 240 212 204 206Q180 226 156 206z', sh, ln, 2.6) + P('M228 304C236 270 234 236 214 208C250 214 270 224 278 244C284 262 286 282 287 304z', soft(sh), null, 0, op(.5)) + P('M106 304C105 286 107 272 112 262M254 304C255 286 253 272 248 262', 'none', soft(sh), 3.4);
  if (o.style !== 'hijab') b += o.tee ? P('M155 207Q180 234 205 207', 'none', soft(sh), 6) : P('M180 232V304', 'none', soft(sh), 3) + P('M180 250h.01M180 278h.01', 'none', '#FFF4DC', 7) + P('M156 202L148 224L170 236L180 222L190 236L212 224L204 202Q180 226 156 202z', light(sh, .3), ln, 2.2);
  if (o.scarf) b += P('M150 204Q180 230 210 204L222 218Q206 236 188 236L198 288L180 278L162 288L172 236Q154 236 138 218z', o.scarf, line(o.scarf), 2.2) + '<rect x="171" y="228" width="18" height="13" rx="6" fill="#C98A45"/>';
  const face = A.head(Object.assign({}, o, { neck: '' }));
  return `<g${o.tilt ? ` transform="rotate(${o.tilt} 180 210)"` : ''}>` + back + b + (o.extra || '') + (back ? face.replace(hair(o, 'front', 1).b, '') : face) + (o.over || '') + '</g>'; };
  /* The people you meet in the games: a mix of skin tones, hair, head coverings, glasses and hearing aids. */
  A.people = [
    { skin: '#8A5A3B', hair: '#1E1510', style: 'coils' }, { skin: '#F2C9A5', hair: '#B5702A', style: 'long' }, { skin: '#C98F62', hair: '#2A1A10', style: 'hijab', cloth: '#2F6FA8' },
    { skin: '#E0AC7E', hair: '#1E1510', style: 'short', glasses: true }, { skin: '#6B4329', hair: '#1E1510', style: 'braids', cloth: '#F2B632' }, { skin: '#A9714B', hair: '#1E1510', style: 'patka', cloth: '#B4531A' },
    { skin: '#F2C9A5', hair: '#5A3A1E', style: 'curls', aid: true }, { skin: '#8A5A3B', hair: '#1E1510', style: 'locs' }, { skin: '#C98F62', hair: '#3A2A20', style: 'fade' }, { skin: '#6B4329', hair: '#1E1510', style: 'puffs', glasses: true }
  ];
  A.styleFor = function (skin, n, hair) {
    var L = hair && lum(hair) > 0.52 && lum(hair) < 0.8 && !/^#(B5702A|B98A4A)$/i.test(hair) ? ['bun', 'short', 'curls'] : lum(skin) > 0.72 ? ['long', 'short', 'bun', 'curls'] : lum(skin) > 0.52 ? ['hijab', 'short', 'long', 'curls', 'bun', 'patka'] : ['coils', 'braids', 'fade', 'locs', 'puffs', 'short'];
    return L[n % L.length];
  };
  A.who = function (i, o) { return Object.assign({}, A.people[i % A.people.length], o); };
  /* A whole small person for cards, 150 x 170: standing, or seated in a wheelchair (chair). Takes what A.doll takes, plus who (someone from A.people)
     and x (anything drawn in front). Card points are 75 + x * 0.79, 158 + y * 0.79 of the points A.doll uses. */
  A.figure = function (o) {
    var p = Object.assign({ shirt: '#1E7145', pants: '#17406B', weight: o.chair ? 0 : 1 }, o.who || A.people[0], o), ch = '';
    if (o.chair) { p.hip = [0, -58]; p.neck = [0, -114]; p.feet = [[-9, -4], [9, -4]]; p.thigh = 20; p.shin = 33;
      ch = '<g fill="none" stroke-linecap="round"><path d="M53 74h-9M97 74h9" stroke="#33404A" stroke-width="6"/><path d="M54 78v36h42V78z" fill="#4A5B68" stroke="#26323A" stroke-width="2"/><ellipse cx="42" cy="128" rx="8" ry="28" fill="#C9D3DA" stroke="#33404A" stroke-width="5"/><ellipse cx="108" cy="128" rx="8" ry="28" fill="#C9D3DA" stroke="#33404A" stroke-width="5"/><path d="M56 156h38" stroke="#33404A" stroke-width="5"/></g>'; }
    return ch + A.doll(75, 158, Object.assign(p, { k: 0.79 })) + (o.x || '');
  };
  /* Someone lying on their back, seen from the side, 360 x 280. The face is near 78, 168 and the chest near 156, 150.
     o: {skin, hair, style, shirt, pants, pale, mood, feetUp, blanket, over, behind, rescuer (someone giving CPR)} */
  A.lying = function (o) {
    var up = o.feetUp, cp = o.rescuer ? A.cpr(o.rescuer) : { behind: '', over: '' };
    return A.lying.ground() + (o.behind || '') + cp.behind +
      (up ? '<rect x="270" y="150" width="66" height="50" rx="12" fill="#D9722E" stroke="#6E3414" stroke-width="2.4"/><path d="M272 166h62M296 150v-5q8-6 16 0v5" fill="none" stroke="#6E3414" stroke-width="3"/>' : '') +
      A.doll(326, 178, Object.assign({ mood: 'faint', pants: '#5B6B54', shirt: '#4A6B8A', view: 'side', rot: -90, k: 1.7, hip: [0, -68], neck: [1, -126], head: [-1, 0, -4], feet: up ? [[17, -2], [21, -3]] : [[-1, 0], [2, 0]], hands: [[6, -72], [9, -78]] }, o, { over: '' })) +
      (o.blanket ? P('M108 150Q128 134 200 138T330 ' + (up ? 130 : 150) + 'Q346 170 338 200Q220 210 104 202Q98 172 108 150z', '#C8453A', '#7A2A22', 2.4) + P('M112 166Q200 152 338 ' + (up ? 156 : 170) + 'M108 184Q210 176 340 188', 'none', '#F0B8A8', 4.5, op(0.9)) : '') + cp.over + (o.over || '');
  };
  A.lying.ground = function () {
    var g = grad('linear', 'x1="0" y1="0" x2="0" y2="1"', [[0, '#B9C486'], [1, '#8FA05A']]);
    return '<defs>' + g.def + '</defs><path d="M0 194Q180 184 360 194V280H0z" fill="' + g.url + '"/>' + P('M24 236q4-12 1-20M30 236q2-9 7-14M318 250q4-12 1-20M324 250q2-9 7-14M150 262q3-9 0-15M156 262q2-7 6-11M70 266h16M220 244h18M270 270h14', 'none', '#6E8042', 2.4, op(0.7)) + '<ellipse cx="190" cy="204" rx="160" ry="9" fill="#3A2C14" opacity=".22"/>';
  };
  /* The recovery position, 360 x 280: on their side with the face toward us, lower arm out in front, top hand under the cheek, top knee bent */
  A.recovery = function (o) {
    return A.lying.ground() + A.doll(322, 172, Object.assign({ mood: 'faint', pants: '#5B6B54', shirt: '#4A6B8A', weight: 0, rot: -90, k: 1.62, hip: [0, -68], neck: [0, -126], head: [3, 1, 6], feet: [[-2, 0, 0], [-24, -20, 0]], knee: [1, 1], hands: [[-46, -106], [-25, -121]], elbow: [1, -1], hold: ['open', 'open'], handDeg: [0, 40] }, o, { over: '' })) + (o.over || '');
  };
  /* Ready-made ways to be, all in the scale of A.doll, facing right unless flip is set. x, y is the ground under the hips.
     sitting: on the ground with knees up. perched: on a seat s high. kneeling. down: flat on the back, head to the left. crawling. reaching: flat on the tummy, arms ahead */
  function pose(d) { return function (x, y, k, o) { return A.doll(x, y, Object.assign({ view: 'side', k: k, weight: 0 }, d, o)); }; }
  A.sitting = pose({ hip: [0, -13], neck: [-5, -70], feet: [[42, 0], [48, 0]], hands: [[24, -30], [28, -27]], head: [2, 0, 4] });
  A.perched = function (x, y, k, o) { var s = (o && o.seat) || 36; return pose({ hip: [0, -s - 8], neck: [-1, -s - 65], feet: [[27, 0], [33, 0]], hands: [[22, -s - 14], [26, -s - 11]] })(x, y, k, o); };
  A.kneeling = pose({ hip: [-6, -34], neck: [2, -91], feet: [[-28, 0, 40], [-24, 0, 40]], knee: [-1, -1], hands: [[36, -52], [40, -46]], head: [4, 2, 14] });
  A.crawling = pose({ hip: [-22, -36], neck: [28, -60], feet: [[-50, 0, 40], [-38, 0, 40]], knee: [-1, -1], hands: [[40, -6], [52, -6]], elbow: [1, 1], head: [16, 12, -24] });
  A.down = pose({ rot: -90, mood: 'faint', hip: [0, -68], neck: [1, -126], head: [-1, 0, -4], feet: [[-1, 0], [2, 0]], hands: [[8, -76], [10, -80]] });
  A.reaching = pose({ rot: 90, hip: [0, -68], neck: [-3, -126], head: [-20, 4, -62], feet: [[-1, 0, 50], [2, 0, 50]], hands: [[14, -172], [17, -166]], elbow: [1, 1] });
  /* Walking assist: the hurt person's arm goes over the helper's shoulders, the helper's other arm wraps behind the back to the far side of the waist.
     x, y is the ground between them; the hurt person is on the left. o.step lifts the hurt foot, o.apart (0 to 2) leaves out the wrap or the arms */
  A.assist = function (x, y, k, hurt, help, o) {
    o = o || {}; var hs = hurt.shirt || '#C8453A', ps = help.shirt || '#2F6FA8', hk = hurt.skin, pk = help.skin, hl = hurt.style === 'hijab', pl = help.style === 'hijab', a = '', b = '', c = '';
    if (!o.noWrap) { a = A.sleeve([14, -114], [-18, -96], [-52, -82], pk, ps, 1, true); b = A.tube('M-46 -92Q-57 -86 -49 -77', ps, 12, 1) + A.pad(-46, -76, 84, 1.05, pk, 'open', false, 1); }
    c = A.sleeve([-16, -116], [20, -127], [58, -116], hk, hs, 1, true);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + a + A.doll(-31, 0, Object.assign({ weight: 0, tee: 1 }, hurt, { skipArm: [0, 1], hands: hurt.hands || [[-40, -72], [0, 0]], feet: [[-12, 0], [8, -15, 12]], knee: [1, -1], head: [2, 0, 5] })) + b + c +
      A.doll(31, 0, Object.assign({ weight: 0, tee: 1 }, help, { skipArm: [1, 1], head: [1, 0, -3] })) + A.tube('M50 -117Q53 -106 45 -96', hl ? hs : hk, hl ? 12 : 10, 1) + A.pad(45, -97, 200, 1, hk, 'open', false, 1) + (function () { var j = A.joint([47, -115], [47, -93], 27, 26, -1); return A.sleeve([47, -114], [66, -90], [50, -89], pk, ps, 1, pl) + A.pad(52, -90, -64, 1, pk, 'fist', true, 1); })() + '</g>';
  };
  /* a helper's hands keeping the head of someone lying down still, one on each side, 360 x 280 */
  A.headHeld = function (s) { return A.tube('M-20 152Q-4 134 20 122', s, 17, 1) + A.pad(20, 122, 62, 1.9, s, 'open', true, 1) + A.tube('M-20 232Q10 226 40 206', s, 18, 1) + A.pad(40, 206, 54, 2.1, s, 'open', false, 1); };
  /* CPR on someone lying down: the helper kneels behind with straight arms and shoulders over the hands, heel of one hand on the lower half of the breastbone */
  A.cpr = function (p, x, y) {
    x = x || 152; y = y || 154; var s = p.skin, sh = p.shirt || '#2F6FA8', c = p.glove || s;
    return { behind: A.doll(x, y + 62, Object.assign({}, p, { shirt: sh, mood: 'think', look: [0, 1], weight: 0, k: 1.32, hip: [0, -60], neck: [0, -112], head: [0, 4, 0], legs: 'none', skipArm: [true, true], over: '' })),
      over: G(x, y, 1, A.sleeve([-23, -62], [-14, -34], [-5, -13], s, sh, 1, p.style === 'hijab').replace(/stroke-width="(9.5|11.5|12.5|13.5|14.5|15.5)"/g, function (m, w) { return 'stroke-width="' + r1(w * 1.3) + '"'; }) + A.sleeve([23, -62], [14, -34], [5, -13], s, sh, 1, p.style === 'hijab').replace(/stroke-width="(9.5|11.5|12.5|13.5|14.5|15.5)"/g, function (m, w) { return 'stroke-width="' + r1(w * 1.3) + '"'; }) +
        P('M-15 -5C-17 -13 -10 -17 0 -17S17 -13 15 -5C14 1 8 3 0 3S-14 1 -15 -5z', c, mix(c, '#3A1710', 0.5), 1.8) + P('M-13 -10C-14 -18 -7 -21 1 -21S15 -17 13 -10C12 -5 7 -4 0 -4S-12 -5 -13 -10z', c, mix(c, '#3A1710', 0.5), 1.8) + P('M-6 -5v-6M0 -4.500v-7M6 -5v-6', 'none', mix(c, '#3A1710', 0.5), 1.6)) };
  };
  /* thumb and finger pinching the soft part of the nose, the arm coming up from the lower right. x,y is the pinch */
  A.pinch = function (s, x, y) {
    var l = mix(s, '#3A1710', 0.5); function t(d, w) { return P(d, 'none', l, w + 4) + P(d, 'none', s, w); }
    return G(x, y, 1, t('M88 146L52 66', 30) + t('M46 50Q34 14 10 2', 15) + P('M30 74C20 56 26 36 44 32S72 44 70 62 44 92 30 74z', s, l, 2.4) + t('M34 66Q4 40 -9 4', 15) + P('M30 74C22 62 26 46 38 40', 'none', s, 13) + P('M46 48q10 0 14 8M44 58q8 0 12 8', 'none', l, 1.8, op(0.6)));
  };
  /* backdrops for 360 x 280 pictures: sun, shade, rain, snow, tent, smoke, air */
  A.backdrop = function (kind) {
    var c = { sun: ['#A9D3E4', '#FCE9B0', '#F2C978'], shade: ['#7FA58A', '#C9DBB0', '#A9BC78'], rain: ['#6F8696', '#A9BCC9', '#8FA3A8'], snow: ['#9FB9CC', '#DCE9F2', '#F6F4EC'], tent: ['#D9A85C', '#F0D9A8', '#C9A06A'], smoke: ['#5E6468', '#8E969C', '#B0A898'], air: ['#8FC1DC', '#DCEBF5', '#F7EEDA'] }[kind], g = grad('linear', 'x1="0" y1="0" x2="0" y2="1"', [[0, c[0]], [0.62, c[1]], [1, c[2]]]), s = '<defs>' + g.def + '</defs><rect width="360" height="280" fill="' + g.url + '"/>', i;
    function pines(col, y, h) { var d = ''; for (i = 0; i < 13; i++) { var x = i * 30 + (i * 13) % 11 - 6, H = h * (0.6 + (i * 37 % 10) / 22); d += 'M' + r1(x) + ' ' + r1(y - H) + 'l' + r1(H * 0.13) + ' ' + r1(H * 0.36) + 'h' + r1(-H * 0.05) + 'l' + r1(H * 0.12) + ' ' + r1(H * 0.32) + 'h' + r1(-H * 0.05) + 'l' + r1(H * 0.12) + ' ' + r1(H * 0.32) + 'H' + r1(x - H * 0.27) + 'l' + r1(H * 0.12) + ' ' + r1(-H * 0.32) + 'h' + r1(-H * 0.05) + 'l' + r1(H * 0.12) + ' ' + r1(-H * 0.32) + 'h' + r1(-H * 0.05) + 'z'; } return P(d, col); }
    if (kind === 'sun') { var q = grad('radial', '', [[0, '#FFE27A', 0.95], [0.35, '#FFE27A', 0.4], [1, '#FFE27A', 0]]); s += '<defs>' + q.def + '</defs><circle cx="312" cy="44" r="92" fill="' + q.url + '"/><circle cx="312" cy="44" r="25" fill="#FFD24A"/>' + P('M0 214C80 190 150 206 220 196S320 190 360 200V280H0z', '#D9B46A') + P('M0 236C90 218 200 240 360 222V280H0z', '#C9A055'); }
    if (kind === 'air') s += '<circle cx="312" cy="46" r="22" fill="#FFD766"/>' + P('M0 216C80 192 160 208 230 198S320 194 360 204V280H0z', '#A9BC78') + pines('#6E9470', 216, 44) + P('M0 232C90 216 200 236 360 222V280H0z', '#94A257');
    if (kind === 'shade') { var a = '', b = ''; for (i = 0; i < 19; i++) { var X = i * 21 - 8, Y = 8 + (i * 23) % 26, R = 24 + (i * 7) % 12; a += 'M' + (X - R) + ' ' + Y + 'a' + R + ' ' + R + ' 0 1 1 ' + 2 * R + ' 0a' + R + ' ' + R + ' 0 1 1 ' + -2 * R + ' 0z'; b += 'M' + (X - 8) + ' ' + (Y + 10) + 'q6-7 12 0M' + (X + 2) + ' ' + (Y - 2) + 'q5-6 10 0'; } s += pines('#6E9A72', 210, 70) + P('M0 206C90 192 230 212 360 198V280H0z', '#8FA45C') + P('M18 280C28 200 26 90 20 0H52C48 90 50 200 64 280z', '#8A5F3A', '#4E3115', 2) + P('M34 40V120M42 130V220M32 180V250', 'none', '#5C3D25', 2.4, op(0.6)) + P(a, '#4E8250') + P(b, 'none', '#8FBF77', 2.6, op(0.8)); }
    if (kind === 'rain') { var d = ''; for (i = 0; i < 46; i++) d += 'M' + r1(i * 0.7549 % 1 * 372) + ' ' + r1(i * 0.5698 % 1 * 262) + 'l-6 17'; s += pines('#5E7A78', 214, 76) + P('M0 212C100 198 240 218 360 204V280H0z', '#6E8478') + P(d, 'none', '#E4EEF3', 2, op(0.6)); }
    if (kind === 'snow') { var f = ''; for (i = 0; i < 40; i++) f += 'M' + r1(i * 0.7549 % 1 * 360) + ' ' + r1(i * 0.5698 % 1 * 270) + 'h.01'; s += pines('#8FA9AE', 206, 70) + P('M0 204C90 184 220 210 360 192V280H0z', '#FFFFFF') + P('M0 232C120 214 230 238 360 222V280H0z', '#E4EDF3') + P(f, 'none', '#FFFFFF', 6, op(0.9)); }
    if (kind === 'tent') s += P('M180 -30L-60 280H420z', '#F3DDAE', null, 0, op(0.7)) + P('M180 -20L20 280M180 -20L100 280M180 -20L260 280M180 -20L340 280', 'none', '#B98A4E', 2.4, op(0.55)) + P('M180 -20V26', 'none', '#6B4527', 3) + '<circle cx="180" cy="34" r="9" fill="#FFE27A" stroke="#6B4527" stroke-width="2.4"/>';
    if (kind === 'smoke') s += P('M-10 60C40 30 80 80 140 50S240 20 300 60 380 40 380 40V-10H-10zM-10 230C50 200 100 250 170 222S290 200 370 240V290H-10z', '#4A4F53', null, 0, op(0.5)) + P('M20 90q26 20 52 2t50 4M230 110q26 20 52 2t50 4M40 190q24 16 48 2M250 200q24 16 48 2', 'none', '#C9CED2', 5, op(0.5));
    return s;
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
/* Ropes. A rope is one smooth line through points; draw it piece by piece, lowest piece first, so overs and unders are real. */
(function (A) {
  A.ropeLine = function (p, a, b, ext) {
    var out = [], N = 14, e = ext || [0, 0];
    function piece(i, k) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2, t = k / N, L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      function tan(u, v) { var d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / d * L * 0.9, (v[1] - u[1]) / d * L * 0.9]; }
      var m1 = tan(p0, p2), m2 = tan(p1, p3), t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(function (q) { return ((2 * t3 - 3 * t2 + 1) * p1[q] + (t3 - 2 * t2 + t) * m1[q] + (-2 * t3 + 3 * t2) * p2[q] + (t3 - t2) * m2[q]).toFixed(1); }).join(" "));
    }
    if (e[0] && a > 0) piece(a - 1, N - 1);
    for (var i = a; i < b; i++) for (var k = i > a ? 1 : 0; k <= N; k++) piece(i, k);
    if (e[1] && b < p.length - 1) piece(b, 1);
    return "M" + out.join("L");
  };
  A.rope = function (d, col, w) {
    return '<g fill="none" stroke-linejoin="round" stroke-linecap="butt"><path d="' + d + '" stroke="#2B2F33" stroke-width="' + (w + 4) + '"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '"/></g>';
  };
  /* the whipped tip of a rope, so nobody has to guess which part is the end */
  A.ropeTip = function (x, y, deg, w) { return '<g transform="translate(' + x + " " + y + ") rotate(" + deg + ')"><rect x="-13" y="' + (-w / 2 - 2) + '" width="15" height="' + (w + 4) + '" rx="4" fill="#FFF6DF" stroke="#2B2F33" stroke-width="2"/><path d="M-8.500 ' + -w / 2 + "V" + w / 2 + "M-3.500 " + -w / 2 + "V" + w / 2 + '" stroke="#2B2F33" stroke-width="1.3"/></g>'; };
  /* Two ropes tied with two crossings, in a 520 by 210 space. first and second are "R" (right over left) or "L" (left over right).
     The bottom three crossings come from the first move and the top three from the second.
     Different moves make a square knot, the same move twice makes a granny. */
  A.twoCrossings = function (first, second, o) {
    o = o || {}; var R = o.red || "#C8453A", B = o.blue || "#2F6FA8", w = o.w || 15, granny = first === second, half = !second;
    var red = half ? [[-10, 158], [96, 158], [168, 128], [214, 100], [260, 128], [306, 156], [352, 128], [398, 92], [430, 58], [446, 18]]
      : [[-10, 125], [110, 125], [200, 124], [260, 145], [318, 166], [356, 150], [368, 105], [356, 60], [318, 44], [260, 65]].concat(granny ? [[216, 84], [182, 78], [154, 50], [140, 14]] : [[200, 86], [110, 86], [22, 86]]);
    var blue = red.map(function (p) { return [520 - p[0], p[1]]; }), n = red.length - 1;
    var cut = half ? [[0, 3], [3, 5], [5, n]] : [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10], [10, n]];
    var b = first === "R" ? [0, 2, 0] : [2, 0, 2], t = second === "R" ? [2, 0, 2] : [0, 2, 0], z = half ? b : b.concat(t), lo = "", hi = "", mid = "";
    cut.forEach(function (c, i) {
      var e = [i, i < cut.length - 1], s = A.rope(A.ropeLine(red, c[0], c[1], e), R, w); if (z[i]) hi += s; else lo += s;
      mid += A.rope(A.ropeLine(blue, c[0], c[1], e), B, w);
    });
    function tip(p) { var a = p[n - 1], q = p[n]; return A.ropeTip(q[0], q[1], (Math.atan2(q[1] - a[1], q[0] - a[0]) * 180 / Math.PI).toFixed(1), w); }
    return lo + mid + hi + tip(red) + tip(blue);
  };
})(window.SS.art);
