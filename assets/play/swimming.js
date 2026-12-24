// needs: think.js art.js practice.js
/* Swimming merit badge activities: stroke lab, stroke detective, pace the 150, rip current, cold water, throwing a ring, dive check, lake set-up, water weight.
   The swimmers are drawn from joint positions, so every stroke fault in the lab is a real change in how the body moves. */
(function () {
  "use strict";
  var h = SS.h, INK = "#22303A";
  var F = 'font-family="Arial, sans-serif"';
  function r1(n) { return Math.round(n * 10) / 10; }
  function rad(d) { return d * Math.PI / 180; }
  function frac(p) { return p - Math.floor(p); }
  /* keyframes: [[phase, n, n, ...], ...] looping from the last back to the first */
  function key(K, p) {
    p = frac(p); var a = K[K.length - 1], b = K[0], pa = a[0] - 1, pb = b[0], i;
    for (i = 0; i < K.length; i++) { if (K[i][0] <= p) { a = K[i]; pa = a[0]; b = K[i + 1] || K[0]; pb = K[i + 1] ? b[0] : K[0][0] + 1; } }
    if (p < K[0][0]) { a = K[K.length - 1]; pa = a[0] - 1; b = K[0]; pb = b[0]; }
    var t = (p - pa) / Math.max(0.0001, pb - pa); t = t * t * (3 - 2 * t);
    return a.slice(1).map(function (v, j) { return v + (b[j + 1] - v) * t; });
  }

  // ---------- drawing a swimmer ----------
  function poly(pts, w, col, extra) { var d = "M" + pts.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join("L"); return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + '/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + "/>"; }
  function arm(s, e, hnd, col) { return poly([s, e, hnd], 11, col) + '<circle cx="' + r1(hnd[0]) + '" cy="' + r1(hnd[1]) + '" r="6.5" fill="' + col + '" stroke="' + INK + '" stroke-width="1.5"/>'; }
  function leg(a, k, n, t, col) { return poly([n, t], 7, col) + poly([a, k, n], 14, col); }
  /* face: degrees the face points (90 down, 0 forward to the right, -90 up); flip for swimmers on their back */
  function head(x, y, face, flip, c, mode) {
    var s = '<g transform="translate(' + r1(x) + " " + r1(y) + ")";
    if (mode === "front") return s + '"><circle r="14" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M4 -13.4A14 14 0 0 1 4 13.4Z" fill="' + c.cap + '" stroke="' + INK + '" stroke-width="1.5"/><g fill="#17406B"><ellipse cx="-1" cy="-5" rx="3" ry="3.8"/><ellipse cx="-1" cy="5" rx="3" ry="3.8"/></g><ellipse cx="-9" cy="0" rx="1.8" ry="3.2" fill="#7A2E22"/></g>';
    if (mode === "cap") return s + '"><circle r="14" fill="' + c.cap + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M-13 -5q5 5 0 10" fill="' + c.skin + '"/><path d="M-6 -12q8 12 0 24" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/></g>';
    return s + " rotate(" + face + ")" + (flip ? " scale(1 -1)" : "") + '"><path d="M12 -3l6 5-5 3z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.5"/><circle r="14" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M9.500 -10.300A14 14 0 0 0 -11.500 8Z" fill="' + c.cap + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M-9 1L6 -2" stroke="' + INK + '" stroke-width="2"/><ellipse cx="8.500" cy="-2" rx="4" ry="3.400" fill="#17406B"/><path d="M8 7.500l5 -.5" stroke="#7A2E22" stroke-width="2" stroke-linecap="round"/></g>';
  }
  function shade(hex) { var n = parseInt(hex.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return ("0" + Math.round(v * 0.8).toString(16)).slice(-2); }).join(""); }
  function pol(a, L) { return [Math.cos(rad(a)) * L, Math.sin(rad(a)) * L]; }

  var CRAWL = {
    good: [[0, 0, 4], [0.14, 14, 42], [0.28, 42, 92], [0.42, 105, 112], [0.54, 160, 150], [0.62, 182, 168], [0.74, 232, 128], [0.84, 285, 70], [0.93, 332, 28]],
    drop: [[0, 0, 4], [0.14, 40, 6], [0.28, 72, 18], [0.42, 118, 60], [0.54, 160, 130], [0.62, 182, 168], [0.74, 232, 128], [0.84, 285, 70], [0.93, 332, 28]],
    straight: [[0, 0, 0], [0.16, 45, 45], [0.32, 90, 90], [0.48, 135, 135], [0.62, 180, 180], [0.75, 235, 235], [0.88, 300, 300]]
  };
  var BACK = {
    good: [[0, 0, 0], [0.14, 42, 4], [0.28, 84, -8], [0.4, 112, 60], [0.52, 158, 150], [0.6, 180, 180], [0.74, 240, 240], [0.88, 305, 305]],
    bent: [[0, 0, 0], [0.14, 42, 4], [0.28, 84, -8], [0.4, 112, 60], [0.52, 158, 150], [0.6, 180, 180], [0.74, 236, 330], [0.88, 296, 395]],
    straight: [[0, 0, 0], [0.16, 45, 45], [0.32, 90, 90], [0.48, 140, 140], [0.6, 180, 180], [0.74, 240, 240], [0.88, 305, 305]]
  };
  function lerpAng(K, p) { var L = K.map(function (k) { return k.slice(); }), last = K[0].slice(); last[0] = 1; last[1] += 360; if (K[K.length - 1][2] > 250) last[2] += 360; L.push(last); p = frac(p); for (var i = 0; i < L.length - 1; i++) if (p >= L[i][0] && p <= L[i + 1][0]) { var t = (p - L[i][0]) / (L[i + 1][0] - L[i][0]); return [L[i][1] + (L[i + 1][1] - L[i][1]) * t, L[i][2] + (L[i + 1][2] - L[i][2]) * t]; } return [0, 0]; }

  /* side view: crawl and back crawl. o: {back, arms, kick, tilt, head, breath, pause} */
  function sideSwimmer(p, o, c) {
    var K = (o.back ? BACK : CRAWL)[o.arms || "good"], S = [72, 0], out = "", far = { skin: shade(c.skin) };
    function armAt(q, dx) { if (o.pause) q = frac(q) < 0.46 ? 0.6 + frac(q) / 0.46 : 0.6; var a = lerpAng(K, q), u = pol(a[0], 34), f = pol(a[1], 36), s = [S[0] + dx, S[1]]; return [s, [s[0] + u[0], s[1] + u[1]], [s[0] + u[0] + f[0], s[1] + u[1] + f[1]]]; }
    function legAt(q, dy) {
      var w = Math.sin(q * Math.PI * 2), A = 9, B = 14, base = 0;
      if (o.kick === "bike") { A = 34; B = 78; base = 14; } else if (o.kick === "split") { A = 27; B = 20; } else if (o.kick === "none") { A = 1; B = 3; base = 10; } else if (o.back) { A = 11; B = 18; }
      /* knee bends while the leg moves toward its power stroke: down for the crawl, up on the back */
      var th = base + A * w, bend = B * Math.max(0, Math.sin(q * Math.PI * 2 + (o.back ? 0.9 : 0.6))), a1 = 180 - th, a2 = o.back ? a1 - bend : a1 + bend, k = pol(a1, 40), n = pol(a2, 38), t = pol(a2 + (o.back ? 12 : -12) * (o.kick === "bike" ? 4 : 1), 14), hip = [0, dy];
      return [hip, [k[0], dy + k[1]], [k[0] + n[0], dy + k[1] + n[1]], [k[0] + n[0] + t[0], dy + k[1] + n[1] + t[1]]];
    }
    var beats = o.kick === "bike" ? 2 : o.kick === "split" ? 1 : 3, L1 = legAt(p * beats, 1), L2 = legAt(p * beats + 0.5, -1), A1 = armAt(p, 0), A2 = armAt(p + 0.5, -4);
    var hx = 97, hy = 1, face = 74, mode = "", q = frac(p);
    if (o.back) { face = -90; if (o.head === "chin") { face = -138; hx = 93; hy = -11; } if (o.head === "roll") { mode = Math.sin(p * Math.PI * 2) > 0 ? "front" : ""; } }
    else { if (o.head === "up") { face = 4; hy = -13; hx = 93; } if (o.head === "tuck") { face = 128; hy = 8; hx = 94; } if (q > 0.5 && q < 0.86) { if (o.breath === "roll") { mode = "front"; hy = -3; } if (o.breath === "lift") { face = 2; hy = -15; hx = 93; } } }
    out += leg(L2[0], L2[1], L2[2], L2[3], far.skin) + arm(A2[0], A2[1], A2[2], far.skin);
    out += poly([[72, 0], [90, hy * 0.6]], 11, c.skin) + leg(L1[0], L1[1], L1[2], L1[3], c.skin);
    out += poly([[4, 0], [70, 0]], 27, c.shirt) + '<path d="M4 -15.500H20V15.500H4A15.500 15.500 0 0 1 4 -15.500Z" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="1.5"/>' + poly([[2, L1[0][1]], [L1[1][0] * 0.55, L1[0][1] + (L1[1][1] - L1[0][1]) * 0.55]], 16, c.trunks);
    out += head(hx, hy, face, !!o.back, c, mode) + arm(A1[0], A1[1], A1[2], c.skin);
    return '<g transform="rotate(' + -(o.tilt || 2) + ' 72 0)">' + out + "</g>";
  }

  var LEG = {
    whip: [[0, -40, 10, -78, 7, -92, 6], [0.3, -40, 10, -78, 7, -92, 6], [0.42, -35, 14, -52, 12, -64, 11], [0.52, -31, 18, -35, 31, -33, 45], [0.6, -35, 17, -60, 37, -68, 48], [0.7, -39, 12, -76, 15, -90, 17], [0.76, -40, 10, -78, 7, -92, 6]],
    frog: [[0, -40, 10, -78, 7, -92, 6], [0.3, -40, 10, -78, 7, -92, 6], [0.42, -28, 34, -48, 14, -58, 10], [0.52, -20, 46, -42, 20, -50, 26], [0.6, -30, 40, -62, 44, -74, 46], [0.7, -38, 22, -74, 24, -88, 24], [0.76, -40, 10, -78, 7, -92, 6]]
  };
  /* sidestroke seen from above looks like a person in profile. top = the upper leg, which goes forward */
  var SCI = {
    top: [[0, -40, 0, -79, 0, -93, 1], [0.12, -40, 0, -79, 0, -93, 1], [0.34, -26, 28, -58, 16, -69, 24], [0.46, -24, 32, -50, 58, -60, 68], [0.6, -40, 1, -79, 1, -93, 2]],
    bot: [[0, -40, 0, -79, 0, -93, -1], [0.12, -40, 0, -79, 0, -93, -1], [0.34, -28, 25, -60, 12, -72, 18], [0.46, -39, -4, -70, -27, -84, -28], [0.6, -40, -1, -79, -1, -93, -2]]
  };
  var ARMS = {
    breast: [[0, 108, 12, 142, 5], [0.08, 108, 12, 142, 5], [0.2, 103, 32, 131, 48], [0.32, 90, 45, 112, 50], [0.42, 86, 40, 108, 18], [0.5, 92, 30, 116, 7], [0.62, 108, 12, 142, 5]],
    breastHip: [[0, 108, 12, 142, 5], [0.08, 108, 12, 142, 5], [0.2, 98, 40, 120, 60], [0.34, 58, 46, 38, 66], [0.44, 42, 30, 10, 26], [0.54, 70, 38, 78, 16], [0.66, 108, 12, 142, 5]],
    breastShort: [[0, 92, 30, 118, 14], [0.12, 92, 36, 116, 34], [0.26, 86, 42, 102, 32], [0.4, 88, 36, 108, 12], [0.6, 92, 30, 118, 14]],
    elem: [[0, 40, 24, 5, 19], [0.12, 40, 24, 5, 19], [0.28, 48, 42, 46, 20], [0.4, 60, 46, 74, 24], [0.5, 80, 50, 88, 85], [0.6, 58, 48, 42, 80], [0.7, 42, 32, 14, 36], [0.76, 40, 24, 5, 19]],
    elemHigh: [[0, 40, 24, 5, 19], [0.12, 40, 24, 5, 19], [0.3, 78, 50, 110, 58], [0.44, 106, 20, 140, 10], [0.56, 96, 44, 116, 72], [0.66, 52, 46, 32, 68], [0.76, 40, 24, 5, 19]],
    elemFlap: [[0, 40, 24, 5, 19], [0.12, 40, 24, 5, 19], [0.4, 44, 34, 18, 50], [0.6, 40, 26, 6, 24], [0.76, 40, 24, 5, 19]],
    lead: [[0, 110, -2, 146, -2], [0.12, 110, -2, 146, -2], [0.24, 103, 18, 106, 48], [0.36, 90, 24, 78, 30], [0.48, 96, 18, 118, 12], [0.6, 110, -2, 146, -2]],
    trail: [[0, 40, 5, 5, 6], [0.12, 40, 5, 5, 6], [0.26, 42, 20, 46, 26], [0.36, 48, 20, 72, 32], [0.48, 42, 22, 30, 40], [0.6, 40, 5, 5, 6]],
    leadHip: [[0, 110, -2, 146, -2], [0.12, 110, -2, 146, -2], [0.24, 100, 24, 96, 56], [0.36, 46, 28, 22, 40], [0.48, 70, 30, 92, 34], [0.6, 110, -2, 146, -2]],
    trailHip: [[0, 40, 5, 5, 6], [0.12, 70, 30, 96, 34], [0.24, 80, 36, 88, 62], [0.36, 46, 22, 14, 26], [0.6, 40, 5, 5, 6]],
    still: [[0, 40, 5, 5, 6], [0.5, 40, 5, 5, 6]]
  };
  /* no glide: skip the part of the cycle where everything is stretched out */
  function hurry(p, a, b) { return a + frac(p) * (b - a); }

  /* top view: breaststroke and elementary backstroke. o: {elem, arms, kick, head, low, rush, sync} */
  function topSwimmer(p, o, c) {
    var q = o.rush ? hurry(p, o.elem ? 0.14 : 0.08, 0.72) : p, lp = o.sync ? q + (o.elem ? 0.24 : 0.2) : q, out = "", K = ARMS[o.arms], a = key(K, q);
    var low = o.low ? ' opacity=".45"' : "";
    function legs(sg) {
      var L; if (o.kick === "flutter") { var w = Math.sin(p * 6 * Math.PI + (sg > 0 ? 0 : Math.PI)); L = [-40 - w * 1.5, 9, -78 - w * 5, 8, -91 - w * 6, 7]; }
      else if (o.kick === "sciss" && sg > 0) { L = key(LEG.whip, lp).map(function (v, i) { return i > 3 && i % 2 ? Math.min(v, 14) : v; }); if (Math.abs(L[4] - L[2]) < 9) L[4] = L[2] - 13; }
      else L = key(LEG[o.kick === "frog" ? "frog" : "whip"], lp);
      return leg([0, 9 * sg], [L[0], L[1] * sg], [L[2], L[3] * sg], [L[4], L[5] * sg], c.skin) + poly([[0, 9 * sg], [L[0] * 0.55, (9 + (L[1] - 9) * 0.55) * sg]], 15, c.trunks);
    }
    function arms(sg) { return arm([72, 15 * sg], [a[0], a[1] * sg], [a[2], a[3] * sg], c.skin); }
    out += "<g" + low + ">" + legs(1) + legs(-1) + "</g>";
    var body = '<path d="M-7 -14Q-12 0 -7 14L22 13Q46 14 70 21Q84 12 84 0Q84 -12 70 -21Q46 -14 22 -13Z" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="1.800"/><path d="M-7 -14Q-12 0 -7 14L15 13.200Q19 0 15 -13.200Z" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="1.500"/>';
    var neck = poly([[80, 0], [90, 0]], 10, c.skin);
    var up = !o.elem && (o.head === "high" || (frac(q) > 0.24 && frac(q) < 0.46));
    if (o.elem) out += arms(1) + arms(-1) + neck + body + head(100, 0, 0, false, c, "front") + (o.head === "sink" ? '<path d="M88 -18q14 10 26 0M86 18q14 -10 28 0" stroke="#fff" stroke-width="3" fill="none"/>' : "");
    else out += arms(1) + arms(-1) + neck + body + head(up ? 96 : 101, 0, 0, false, c, "cap") + (up ? '<path d="M112 -12q9 12 0 24" stroke="#fff" stroke-width="' + (o.head ? 6 : 3) + '" fill="none"/>' : "") + (o.head && up ? '<path d="M84 -26q-10 26 0 52" stroke="#fff" stroke-width="5" fill="none"/>' : "");
    return out;
  }
  /* sidestroke from above. o: {arms, kick, roll, low, rush, sync} */
  function sidestroke(p, o, c) {
    var q = o.rush ? hurry(p, 0.12, 0.62) : p, lp = o.sync ? q + 0.2 : q, far = shade(c.skin), out = "", l = key(ARMS[o.arms === "hip" ? "leadHip" : "lead"], q), t = key(ARMS[o.arms === "hip" ? "trailHip" : o.arms === "one" ? "still" : "trail"], q), T = key(SCI.top, lp), B = key(SCI.bot, lp);
    if (o.kick === "flutter") { var w = Math.sin(p * 6 * Math.PI) * 9; T = [-40, w * 0.4, -78, w, -91, w * 1.3]; B = [-40, -w * 0.4, -78, -w, -91, -w * 1.3]; }
    if (o.kick === "whip") { B = T = key(SCI.top, lp).map(function (v, i) { return i === 1 ? v * 0.8 : i === 3 ? v * 0.5 : i === 5 ? v * 0.5 : v; }); }
    out += arm([76, 0], [l[0], l[1]], [l[2], l[3]], far);
    out += "<g" + (o.low ? ' opacity=".45"' : "") + ">" + leg([0, 0], [B[0], B[1]], [B[2], B[3]], [B[4], B[5]], far) + leg([0, 0], [T[0], T[1]], [T[2], T[3]], [T[4], T[5]], c.skin) + "</g>";
    out += poly([[72, 0], [90, 0]], 11, c.skin);
    if (o.roll) out += '<path d="M-8 -14L22 -13Q46 -14 70 -21Q84 -12 84 0Q84 12 70 21Q46 14 22 13L-8 14Z" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="1.800"/><path d="M-8 -14L16 -13V13L-8 14Z" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="1.500"/>';
    else out += poly([[4, 0], [70, 0]], 26, c.shirt) + '<path d="M4 -15H20V15H4A15 15 0 0 1 4 -15Z" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="1.500"/>' + poly([[2, 0], [T[0] * 0.55, T[1] * 0.55]], 16, c.trunks);
    out += head(98, o.low ? -4 : 0, o.low ? 60 : 90, false, c, o.roll ? "cap" : "") + arm([70, 2], [t[0], t[1]], [t[2], t[3]], c.skin);
    return out;
  }
  function swimmer(st, p, o, c) { o = o || {}; if (st === "crawl") return sideSwimmer(p, o, c); if (st === "back") { o.back = true; return sideSwimmer(p, o, c); } if (st === "side") return sidestroke(p, o, c); o.elem = st === "elem"; o.arms = o.arms || (o.elem ? "elem" : "breast"); return topSwimmer(p, o, c); }
  var isSide = function (st) { return st === "crawl" || st === "back"; };
  /* a strip of water with a swimmer in it. x,y = hip position, w x hgt = size of the strip */
  function water(st, w, hgt, y, inner, x0, y0) {
    var s = '<g transform="translate(' + (x0 || 0) + " " + (y0 || 0) + ')">', i;
    if (isSide(st)) return s + '<rect width="' + w + '" height="' + hgt + '" fill="#E4F1F9"/><rect y="' + (y - 7) + '" width="' + w + '" height="' + (hgt - y + 7) + '" fill="#9CCBE4"/>' + inner + '<path d="M0 ' + (y - 7) + "H" + w + "V" + hgt + "H0Z" + '" fill="#4E97C4" opacity=".28"/><path d="M0 ' + (y - 7) + "H" + w + '" stroke="#fff" stroke-width="3"/></g>';
    s += '<rect width="' + w + '" height="' + hgt + '" fill="#8CC3E2"/>'; for (i = 0; i < 6; i++) s += '<path d="M' + (20 + i * w / 6) + " " + (16 + i * 53 % (hgt - 30)) + 'q9 -6 18 0t18 0" stroke="#C9E6F4" stroke-width="3" fill="none"/>';
    return s + inner + "</g>";
  }
  var P = [
    { skin: "#C98F62", cap: "#F2B632", shirt: "#1F6B45", trunks: "#17406B" }, { skin: "#8A5A3B", cap: "#FFFFFF", shirt: "#B4531A", trunks: "#22303A" },
    { skin: "#F2C9A5", cap: "#A6321C", shirt: "#3E7CB1", trunks: "#22303A" }, { skin: "#6B4329", cap: "#7DBE5C", shirt: "#7A4E8E", trunks: "#17406B" }, { skin: "#E0AC7E", cap: "#17406B", shirt: "#C8453A", trunks: "#22303A" }];
  SS.swimArt = { swimmer: swimmer, water: water, P: P, arm: arm, leg: leg, head: head, poly: poly };

  // ---------- Stroke lab ----------
  /* each part: [button text, art settings, speed lost, effort added, what the coach says]; the first one is good form */
  var LAB = {
    crawl: { name: "Front crawl", c: P[0], v: 62, e: 55, parts: {
      "Body": [["Level, eyes down and a little ahead", { tilt: 2 }], ["Chin up, looking at the far wall", { head: "up", tilt: 13 }, 14, 14, "When your head comes up, your hips and legs go down, and you push a wall of water."], ["Chin tucked, looking back at your feet", { head: "tuck", tilt: 5 }, 7, 6, "Tucking your chin buries your head. Let the water line sit just above your eyebrows."]],
      "Arms": [["Elbow stays high, forearm presses back", { arms: "good" }], ["Long straight arm, like a windmill", { arms: "straight" }, 9, 12, "A stiff arm spends half its power pushing you up and then down. Bend the elbow and press water toward your feet."], ["Elbow drops and the hand slides under", { arms: "drop" }, 13, 7, "A dropped elbow slips through the water. Keep the elbow above the hand so your whole forearm is a paddle."]],
      "Kick": [["Small steady flutter from the hips", { kick: "" }], ["Big kick from the knees, like cycling", { kick: "bike" }, 14, 18, "Your thighs are blocking the water. Kick from the hip with loose ankles, and let only the heels break the surface."], ["Legs split wide to keep balance", { kick: "split" }, 11, 9, "Wide legs are brakes. They usually split because the head is lifting, so practice kicking with your body in one line."]],
      "Breath": [["Blow out underwater, roll to sip air", { breath: "roll" }], ["Lift the head in front for a big breath", { breath: "lift" }, 9, 11, "Lifting sinks your hips on every breath. Roll with your body and keep one ear in the water."], ["Hold one breath for the whole length", { breath: "none" }, 4, 24, "Holding your breath leaves you gasping, and long breath holds in the water are dangerous. Blow out slowly, then breathe on a regular beat."]] } },
    back: { name: "Back crawl", c: P[1], v: 56, e: 50, parts: {
      "Body": [["Hips up, head still, ears in the water", { tilt: 2 }], ["Chin on chest, sitting in the water", { head: "chin", tilt: 17 }, 16, 14, "You’re sitting in a chair that isn’t there. Lay your head back until your ears are wet, and your hips will rise."], ["Head turns to watch each arm", { head: "roll", tilt: 5 }, 6, 5, "Your shoulders roll, but your head doesn’t. Pick a spot on the ceiling and keep your nose pointed at it."]],
      "Arms": [["Straight arm over, bent elbow in the pull", { arms: "good" }], ["Bent elbow over, hand flops in", { arms: "bent" }, 8, 7, "Bending the elbow in the air drops water in your face and shortens your reach. Lift a straight arm and let the little finger go in first."], ["Straight arm all the way around", { arms: "straight" }, 9, 10, "The recovery is fine, but a stiff arm underwater is weak. Bend your elbow, then push water toward your feet."]],
      "Kick": [["Steady flutter, toes just breaking up", { kick: "" }], ["Knees pop out, like riding a bike", { kick: "bike" }, 13, 14, "If you can see your knees, you’re pedaling. Kick up from the hip as if you’re punting a ball with the top of your foot."], ["Legs trail along with no kick", { kick: "none", tilt: 12 }, 12, 4, "Without a kick your legs sink. A light, steady flutter keeps them up."]],
      "Timing": [["One arm enters as the other finishes", { pause: false }], ["Both hands stop at the hips to rest", { pause: true }, 10, 5, "Every stop makes you start over. Keep your arms opposite each other, like the sails of a windmill."], ["Breath held until the wall comes", { pause: false }, 3, 20, "Your face is in the air, so use it. Breathe in as one arm comes over and out as the other does."]] } },
    side: { name: "Sidestroke", c: P[2], v: 45, e: 34, parts: {
      "Body": [["On your side, lower ear in the water", {}], ["Half rolled onto your stomach", { roll: true }, 9, 8, "Now your face is in the water and your scissors kick can’t open. Point your top shoulder straight up."], ["Head lifted up to look around", { low: true }, 10, 11, "A lifted head sinks your legs. Rest your ear on the water as if it were a pillow."]],
      "Arms": [["Hands meet at the chest, then part", { arms: "" }], ["Both arms pull together to the hips", { arms: "hip" }, 9, 9, "Then nothing moves you while both arms come back. Let the lead arm reach while the other one pushes."], ["Lead arm pulls, top arm stays still", { arms: "one" }, 8, 4, "The top arm gives you a free push. Slide it up to meet the other hand at your chest, then press it to your thigh."]],
      "Kick": [["Scissors: top leg front, lower leg back", { kick: "" }], ["Quick little flutter kicks", { kick: "flutter" }, 12, 10, "A flutter never gives you a rest. Open the scissors, snap them shut and ride the glide."], ["Both knees tuck and push together", { kick: "whip" }, 9, 7, "Two legs moving together won’t grab much water on your side. Step the top leg forward and the lower leg back."]],
      "Timing": [["Pull, kick, glide for 3 or 4 counts", {}], ["Pull, kick, pull, kick, no waiting", { rush: true }, 6, 16, "You skipped the best part. Stretch out and count to three before the next pull."], ["Kick while the lead arm is pulling", { sync: true }, 10, 8, "The kick should land while the lead arm reaches forward. Say it out loud: pull, kick, glide."]] } },
    breast: { name: "Breaststroke", c: P[3], v: 46, e: 42, parts: {
      "Body": [["Long and level, forehead leads", {}], ["Shoulders heave up for every breath", { head: "bob" }, 11, 14, "Up is not forward. Lift just enough for your mouth to clear, then put your face back in."], ["Head stays up the whole time", { head: "high", low: true }, 13, 12, "Your legs are sinking behind you. Put your face in between breaths and blow out slowly."]],
      "Arms": [["Out, in under the chin, then reach", { arms: "breast" }], ["Pull all the way back to the hips", { arms: "breastHip" }, 10, 8, "Now your arms have a long way back, and they push water the wrong way. Finish the pull in front of your chin."], ["Small circles that never stretch out", { arms: "breastShort" }, 9, 7, "Bent arms can’t glide. Shoot your hands forward until your elbows are straight."]],
      "Kick": [["Whip: knees hip-wide, toes turned out", { kick: "whip" }], ["One foot turned in, legs scissor", { kick: "sciss" }, 13, 8, "One foot is slicing instead of pushing. Turn both feet out and move both legs the same way."], ["Knees thrown wide, frog style", { kick: "frog" }, 9, 9, "Wide knees drag through the water, and Scouting teaches the whip kick. Keep your knees about as wide as your hips."]],
      "Timing": [["Pull, breathe, kick, then glide", {}], ["Pull and kick at the same moment", { sync: true }, 13, 10, "That’s the gas and the brake together. Kick when your arms are reaching forward."], ["No glide, straight into the next pull", { rush: true }, 5, 17, "This badge wants a restful breaststroke. Finish stretched out and let the kick carry you."]] } },
    elem: { name: "Elementary backstroke", c: P[4], v: 40, e: 26, parts: {
      "Body": [["Flat, forehead just above the chin", {}], ["Sitting up, hips low", { low: true }, 11, 11, "Push your belly toward the sky and your hips will float up."], ["Head thrown back, water on the face", { head: "sink" }, 5, 8, "Water runs up your nose. Tip your chin down a little so your forehead is slightly higher."]],
      "Arms": [["Up the sides, out, sweep to the thighs", { arms: "elem" }], ["Reach far overhead, then pull", { arms: "elemHigh" }, 7, 9, "Reaching overhead stops your glide. Slide your hands up only to your shoulders, then press them out and down."], ["Little flaps down by the hips", { arms: "elemFlap" }, 11, 3, "Small flaps, small push. Bring your hands up to your shoulders so you can sweep a big arc of water."]],
      "Kick": [["Whip: knees under the water, toes out", { kick: "whip" }], ["Frog kick, knees wide apart", { kick: "frog" }, 9, 7, "Scouting’s pamphlet says a frog kick won’t pass here. Keep your knees no wider than your hips and draw ovals with your feet."], ["Flutter kick the whole way", { kick: "flutter" }, 7, 12, "That’s back crawl’s kick. This stroke is a rest: one whip, then float."]],
      "Timing": [["Arms start up first, finish together, glide", {}], ["Kick first, then sweep the arms", { sync: true }, 8, 7, "One push cancels part of the other. Arms start up first, and arms and legs finish together."], ["Straight into the next stroke", { rush: true }, 5, 14, "Hold the glide for 3 or 4 counts. This is the stroke that lets you catch your breath."]] } }
  };
  var ORDER = ["crawl", "back", "side", "breast", "elem"];
  function labFrame(st, p, o) { var c = LAB[st].c, y = isSide(st) ? 92 : 98; return '<svg viewBox="0 0 400 196" role="img" aria-label="' + LAB[st].name + (isSide(st) ? ", seen from the side" : ", seen from above") + '">' + water(st, 400, 196, y, '<g transform="translate(164 ' + y + ') scale(1.24)">' + swimmer(st, p, o, c) + "</g>") + '<text x="10" y="186" ' + F + ' font-size="15" font-weight="700" fill="#0E2A47">' + (isSide(st) ? "Side view" : "View from above") + "</text></svg>"; }
  SS.add("sw-stroke", SS.custom({
    title: "Stroke lab", kind: "Simulation", intro: "Five swimmers, and each one has picked up some bad habits. Set the body, arms, kick and breathing or timing, watch what changes, then send them down a length. Fix all five in as few lengths as you can.",
    note: "The speed and effort numbers are made up for the game. A real stroke is learned in the water, with a coach watching.",
    mount: function (body, api) {
      var st = "crawl", set = {}, fixed = {}, lengths = 0, p = 0, live = !SS.reduce, last = 0, ord = {}, gone = false;
      ORDER.forEach(function (k) { set[k] = {}; ord[k] = {}; var names = Object.keys(LAB[k].parts); names.forEach(function (n) { set[k][n] = 0; ord[k][n] = SS.shuffle([0, 1, 2]); }); SS.shuffle(names).slice(0, 3).forEach(function (n) { set[k][n] = 1 + Math.floor(Math.random() * 2); }); });
      var tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose a swimmer" }), art = SS.svg(""), ctl = h("div"), fb = SS.feedback(), stat = h("div.pl-stat", { "aria-live": "polite" }), play = SS.btn(live ? "Pause" : "Play", function () { live = !live; play.textContent = live ? "Pause" : "Play"; if (live) tick(); }, "btn-outline"), step = SS.btn("Next frame", function () { live = false; play.textContent = "Play"; p += 0.0833; draw(); }, "btn-outline"), go = SS.btn("Swim a length", swim), acts = h("p.pl-actions", go, step, SS.reduce ? null : play);
      function opts() { var o = {}, L = LAB[st].parts; Object.keys(L).forEach(function (n) { var x = L[n][set[st][n]][1]; for (var k in x) if (k === "tilt") o.tilt = Math.max(o.tilt || 0, x.tilt); else if (x[k] || o[k] == null) o[k] = x[k]; }); return o; }
      function draw() { art.innerHTML = labFrame(st, p, opts()); }
      function tick(t) { if (!live || gone) return; if (last && !document.body.contains(art)) { gone = true; return; } t = t || 0; var d = last ? Math.min(60, t - last) : 0; last = t || 1; p += d / (isSide(st) ? 2400 : 3400); draw(); window.requestAnimationFrame(tick); }
      function score() { var L = LAB[st], v = L.v, e = L.e, bad = []; Object.keys(L.parts).forEach(function (n) { var x = L.parts[n][set[st][n]]; if (set[st][n]) { v -= x[2]; e += x[3]; bad.push([x[2] + x[3], n, x[4]]); } }); bad.sort(function (a, b) { return b[0] - a[0]; }); return { v: v, e: Math.min(100, e), bad: bad }; }
      function swim() {
        lengths++; var r = score(), L = LAB[st]; SS.clear(stat);
        [[Math.round(2400 / r.v) + " s", "for 25 yards"], [r.e + " / 100", "effort"], [lengths, "lengths swum"]].forEach(function (x) { stat.appendChild(h("div", h("b", String(x[0])), h("span", x[1]))); });
        if (r.bad.length) { fb.say(null, "<strong>Coach Amara:</strong> " + r.bad[0][2] + (r.bad.length > 1 ? " That’s the biggest one. There’s something else too, so keep looking." : " That’s the last thing between you and a strong " + L.name.toLowerCase() + ".")); }
        else { fixed[st] = 1; fb.say(true, "<strong>That’s a strong " + L.name.toLowerCase() + ".</strong> " + { crawl: "It’s your fastest stroke, and the most tiring.", back: "You can breathe the whole way, so settle into a rhythm.", side: "Look how far one kick carries you.", breast: "Every glide is a little rest.", elem: "This is the one to use when you need to recover." }[st]); }
        paint(); var left = ORDER.filter(function (k) { return !fixed[k]; });
        if (!left.length) { acts.remove(); ctl.remove(); gone = true; api.finish(lengths <= 10 ? 1 : lengths <= 16 ? 0.7 : 0.3, 1, h("p", "It took " + lengths + " lengths to fix five swimmers." + (lengths > 10 ? " For three stars, look hard at the picture before you swim: 10 lengths or fewer." : " You looked before you leaped.")), "Five strong strokes."); }
      }
      function paint() {
        SS.clear(tabs); ORDER.forEach(function (k) { tabs.appendChild(h("button.pl-tab" + (fixed[k] ? ".done" : ""), { type: "button", "data-s": k, "aria-pressed": k === st ? "true" : "false", onclick: function () { st = k; fb.reset(); SS.clear(stat); paint(); draw(); } }, (fixed[k] ? "✓ " : "") + LAB[k].name)); });
        SS.clear(ctl); Object.keys(LAB[st].parts).forEach(function (n) {
          ctl.appendChild(h("div", { role: "group", "aria-label": n, style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 5px", fontWeight: "700" } }, n), h("div.pl-choices", { style: { gap: "6px" } }, ord[st][n].map(function (i) {
            var on = set[st][n] === i; return h("button.pl-choice" + (on ? ".chosen" : ""), { type: "button", "data-p": n, "data-o": i, "aria-pressed": on ? "true" : "false", style: { minHeight: "44px", padding: "7px 12px" }, onclick: function () { set[st][n] = i; paint(); draw(); var b = ctl.querySelector('[data-p="' + n + '"][data-o="' + i + '"]'); if (b) b.focus({ preventScroll: true }); } }, (on ? "● " : "○ ") + LAB[st].parts[n][i][0]);
          }))));
        });
      }
      api._x = { set: set }; art.classList.add("pl-stick"); body.appendChild(tabs); body.appendChild(h("div.pl-panel", h("div.pl-loose", art, acts, stat, fb), ctl)); paint(); draw(); if (live) tick();
    },
    selftest: function (host, assert, api) {
      function q(s) { return host.querySelector(s); } function btn(t) { return [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === t; })[0]; }
      Object.keys(LAB).forEach(function (k) { Object.keys(LAB[k].parts).forEach(function (n) { LAB[k].parts[n].forEach(function (x) { for (var i = 0; i < 12; i++) assert(!/NaN|undefined/.test(labFrame(k, i / 12, JSON.parse(JSON.stringify(x[1])))), "art " + k + " " + n); }); }); });
      btn("Swim a length").click(); assert(!host.querySelector(".pl-end") && /Coach Amara/.test(host.textContent), "starts with faults");
      ORDER.forEach(function (k) { q('[data-s="' + k + '"]').click(); Object.keys(LAB[k].parts).forEach(function (n) { q('[data-p="' + n + '"][data-o="0"]').click(); }); btn("Swim a length").click(); });
      assert(q(".pl-end") && SS.best("sw-stroke") === 3, "stroke lab three stars");
    }
  }));

  // ---------- Stroke detective ----------
  function strip(st, frames, o, c, labels) { var s = '<svg viewBox="0 0 400 330" role="img" aria-label="Three moments of one swimmer, ' + (isSide(st) ? "seen from the side" : "seen from above") + '">'; frames.forEach(function (p, i) { var y = isSide(st) ? 48 : 54; s += water(st, 400, 106, y, '<g transform="translate(158 ' + y + ') scale(.98)">' + swimmer(st, p, JSON.parse(JSON.stringify(o)), c) + "</g>", 0, i * 112) + '<circle cx="18" cy="' + (i * 112 + 18) + '" r="13" fill="#17406B"/><text x="18" y="' + (i * 112 + 23) + '" text-anchor="middle" ' + F + ' font-size="15" font-weight="700" fill="#fff">' + (i + 1) + "</text>"; }); return s + "</svg>"; }
  SS.add("sw-coach", SS.detect({
    title: "Stroke detective", intro: "You’re helping the coach at the Saturday swim clinic. The swimmer feels one thing, but the cause is often somewhere else. Study the three frames, choose what to look at more closely, and find the real problem.",
    cases: [
      { name: "Case 1: Mateo’s sinking legs", art: strip("crawl", [0.05, 0.3, 0.72], { head: "up", tilt: 13 }, P[0]), checks: 2,
        story: "Mateo swims front crawl. “My kick is too weak. My legs drag, so I kick harder, and then I’m worn out by the other wall.”",
        clues: [{ t: "Head", say: "Eyes straight ahead at the wall. The water line is at the chin.", key: true }, { t: "Hips", say: "They ride about a foot under the surface.", key: true }, { t: "Kick", say: "It’s fast and starts at the hips. The ankles look loose." }, { t: "Hands", say: "They enter in line with the shoulders." }, { t: "Bubbles", say: "A steady stream between breaths." }],
        stages: [{ ask: "What’s really making Mateo’s legs sink?", answers: [{ t: "The lifted head tips the whole body", ok: true, why: "A body in water works like a seesaw. Head up, hips down." }, { t: "The kick isn’t strong enough yet", why: "The kick looked fine. Kicking harder only tires Mateo out while the head stays up." }, { t: "The arms are pulling much too slowly", why: "Slow arms cost speed, but they don’t tip the body like this." }] },
          { ask: "What should Mateo try first?", answers: [{ t: "Look down, with water at the eyebrows", ok: true, why: "Scouting’s pamphlet puts the water line just above the eyebrows. One change, and the hips come up." }, { t: "Do ten laps with a kickboard", why: "Most people hold a kickboard with the head up, which is the very thing Mateo needs to stop." }, { t: "Kick six times for every arm pull", why: "More kicking treats the symptom. Mateo will only get more tired." }] }] },
      { name: "Case 2: Ingrid’s breaststroke goes nowhere", art: strip("breast", [0.1, 0.3, 0.46], { sync: true }, P[2]), checks: 2,
        story: "Ingrid’s arms look strong, and so do the legs. But it’s lurch, stop, lurch, stop. It takes Ingrid 22 strokes to cross the pool.",
        clues: [{ t: "When the kick happens", say: "The legs whip while the arms are pulling.", key: true }, { t: "Body between strokes", say: "Never stretched out straight. Some part is always coming forward.", key: true }, { t: "Toes", say: "They turn out on both sides, the way they should." }, { t: "Hand path", say: "Out, in under the chin, then forward." }, { t: "Knees", say: "About as wide as the hips." }],
        stages: [{ ask: "What’s the main problem?", answers: [{ t: "The pull and kick happen together", ok: true, why: "While one half pushes, the other half is dragging forward. Then nothing is left to fill the gap." }, { t: "The knees are opening much too wide", why: "You can check frame 3: the knees stay about as wide as the hips." }, { t: "The pull is too short to do any good", why: "Finishing in front of the chin is right for breaststroke." }] },
          { ask: "Which cue helps most?", answers: [{ t: "“Pull, breathe, kick, and hold the glide”", ok: true, why: "The kick starts while the arms reach forward, and both finish stretched." }, { t: "“Move your arms and legs faster”", why: "Faster makes the timing worse. Fix the order first, then the speed." }, { t: "“Pull all the way down to your hips”", why: "That leaves the arms a long way to come back." }] }] },
      { name: "Case 3: Tomasz can’t find the scissors", art: strip("side", [0.08, 0.36, 0.47], { roll: true }, P[1]), checks: 2,
        story: "“My sidestroke kick won’t open,” says Tomasz, who also swallows water about every third stroke.",
        clues: [{ t: "Top shoulder", say: "It has fallen forward. The chest faces the bottom.", key: true }, { t: "Face", say: "The mouth goes under on each reach.", key: true }, { t: "Glide", say: "About two counts." }, { t: "Which leg goes forward", say: "The top leg, when there’s room for it." }, { t: "Lead hand", say: "It reaches straight ahead." }],
        stages: [{ ask: "What’s the cause?", answers: [{ t: "Tomasz has rolled over toward the stomach", ok: true, why: "Facing down, there’s no room to step the legs apart, and the face goes in." }, { t: "The legs are too stiff to bend enough", why: "They bend fine. They have nowhere to go." }, { t: "Tomasz is kicking with the wrong leg in front", why: "The top leg goes forward, and that’s what happens when there’s room." }] },
          { ask: "What do you tell Tomasz?", answers: [{ t: "“Top shoulder to the sky, ear on the water”", ok: true, why: "If the roll comes back, turn the face up a little so the back of the head gets wet." }, { t: "“Lift your head and you won’t swallow water”", why: "A lifted head sinks the legs and kills the glide." }, { t: "“Switch to a flutter kick and keep moving”", why: "It may keep Tomasz moving, but it isn’t sidestroke, and it’s no rest." }] }] },
      { name: "Case 4: Sefa’s tired rest stroke", art: strip("elem", [0.18, 0.38, 0.56], { rush: true, sync: false }, P[4]), checks: 2,
        story: "Sefa puts elementary backstroke last in the 150-yard swim so there’s time to recover. But they finish more out of breath than they started.",
        clues: [{ t: "Count the glide", say: "Zero. As soon as the hands touch the thighs, they start back up.", key: true }, { t: "Strokes in 25 yards", say: "Twenty-four. Another Scout the same size takes twelve.", key: true }, { t: "Kick", say: "Whip kick, knees under the surface." }, { t: "Forehead", say: "Slightly higher than the chin. The face stays dry." }, { t: "Arm sweep", say: "Wide, both arms together, finishing at the thighs." }],
        stages: [{ ask: "Why isn’t Sefa recovering?", answers: [{ t: "There’s no glide, so there’s no rest", ok: true, why: "The rest is the whole point of this stroke. Without it, it’s only slow, hard work." }, { t: "The kick isn’t strong enough to float on", why: "The kick is good. It’s being wasted." }, { t: "The arms ought to reach past the head", why: "They stop at the shoulders on purpose. Reaching farther would slow the glide." }] },
          { ask: "What’s the fix?", answers: [{ t: "Finish long, then count “one, two, three”", ok: true, why: "The pamphlet calls for a glide of three or four counts." }, { t: "Take a bigger breath and hold it all the way", why: "Never. Holding your breath on a swim leaves you more starved for air." }, { t: "Swap to back crawl, since it’s much faster", why: "The badge asks for 50 yards of elementary backstroke, and back crawl costs more air." }] }] },
      { name: "Case 5: Dev looks perfect for 20 yards", art: strip("crawl", [0.02, 0.4, 0.8], { breath: "none" }, P[3]), checks: 2,
        story: "Dev’s front crawl looks great. Then, five yards from the wall, everything falls apart. Dev grabs the edge, gasping.",
        clues: [{ t: "Bubbles", say: "None at all for the whole length.", key: true }, { t: "Turns to breathe", say: "Not once in 25 yards.", key: true }, { t: "Hips", say: "Right at the surface." }, { t: "Elbows", say: "High in the pull." }, { t: "Kick", say: "Small and steady." }],
        stages: [{ ask: "What’s going on?", answers: [{ t: "Dev holds one breath for the whole length", ok: true, why: "No bubbles and no breaths. The body is working hard with no fresh air." }, { t: "Dev needs more laps to build up endurance", why: "Maybe a bit, but the first 20 yards were strong. Look at what’s missing." }, { t: "Dev’s kick uses up too much energy", why: "The kick is small and easy." }] },
          { ask: "What should Dev do?", answers: [{ t: "Blow bubbles steadily and breathe every cycle", ok: true, why: "The pamphlet says to breathe on every arm cycle until you can do it without a pause." }, { t: "Practice longer breath holds to get stronger", why: "Never. Long breath holds in the water can make even strong swimmers pass out and drown." }, { t: "Take five huge fast breaths before pushing off", why: "That’s hyperventilating. It hides the warning to breathe without adding useful oxygen, and Scouting forbids it before underwater swims." }] }] }
    ]
  }));

  // ---------- Pace the 150 ----------
  var PC = { crawl: ["Front crawl or trudgen", 25, -34, 15], back: ["Back crawl", 25, -22, 13], side: ["Sidestroke", 25, -5, 9], breast: ["Breaststroke", 25, -20, 12], elem: ["Elementary backstroke", 50, 14, 6] }, EF = ["easy", "steady", "hard"];
  /* returns the breath and energy at every 25 yards, and what the counselor saw */
  function paceRun(ord, eff) {
    var br = 100, en = 100, pts = [[0, 100, 100]], notes = [], ok = 0, yd = 0, low = 100, stop = false;
    ord.forEach(function (k) {
      if (stop) return; var s = PC[k], f = eff[k], good = true, n, t = "";
      for (n = 0; n < s[1] / 25; n++) {
        var b = s[2] + (f === 0 ? 9 : f === 2 ? -22 : 0), e = s[3] * [0.7, 1, 1.7][f]; if (k === "elem" && f === 0) b = 20;
        br = Math.min(100, br + b); en -= e; if (yd === 75) br -= 8; yd += 25; low = Math.min(low, br); pts.push([yd, Math.max(0, br), Math.max(0, en)]);
        if (br <= 5 || en <= 0) { stop = true; break; }
      }
      if (stop) { notes.push([false, "<strong>" + s[0] + ":</strong> out of " + (en <= 0 ? "energy" : "breath") + ". You stop and hold the wall, so the swim isn’t continuous."]); return; }
      if ((k === "crawl" || k === "back") && f === 0) { good = false; t = "too easy. Your legs sink and it stops looking strong."; }
      else if ((k === "side" || k === "elem") && f === 2) { good = false; t = "rushed. With no glide, it isn’t a resting stroke."; }
      else if (br < 20) { good = false; t = "ragged. You’re gulping air and your form falls apart."; }
      else t = { crawl: "strong, with a breath every cycle.", back: "steady rhythm, hips up.", side: "long glides.", breast: f === 2 ? "powerful, but costly." : "pull, breathe, kick, glide.", elem: "slow and restful. Your breathing settles." }[k];
      if (good) ok++; notes.push([good, "<strong>" + s[0] + ":</strong> " + t]);
    });
    return { pts: pts, notes: notes, ok: ok, done: !stop, end: Math.max(0, br), low: low, win: !stop && ok === 5 && br >= 45 };
  }
  SS.add("sw-pace", SS.custom({
    title: "Pace the 150", kind: "Plan it, then swim it", intro: "Six lengths without a stop: 150 yards, five strokes. You choose the order and how hard you swim each one. Your counselor wants every stroke to look strong and wants you to finish without gasping. Somewhere past the halfway mark, a wave is going to slap you in the face.",
    note: "The meters are a model for the game. In the pool, your own breathing tells you more than any chart.",
    mount: function (body, api) {
      var ord = SS.shuffle(["crawl", "back", "side", "breast", "elem"]), eff = { crawl: 2, back: 1, side: 1, breast: 2, elem: 1 }, tries = 0, list = h("ol.pl-seq"), out = h("div", { "aria-live": "polite" });
      function row(k, i) {
        return h("li.pl-row", { "data-k": k, style: { flexWrap: "wrap" } }, h("span.pl-rowt", h("strong", PC[k][0]), " " + PC[k][1] + " yd"),
          h("span", { role: "group", "aria-label": PC[k][0] + " effort", style: { display: "flex", gap: "4px" } }, EF.map(function (n, f) { return h("button.pl-chip", { type: "button", "data-f": f, "aria-pressed": eff[k] === f ? "true" : "false", style: { padding: "4px 11px" }, onclick: function () { eff[k] = f; draw(); focus(k, '[data-f="' + f + '"]'); } }, n); })),
          h("span.pl-moves", h("button.up", { type: "button", "aria-label": "Move " + PC[k][0] + " earlier", disabled: !i, onclick: function () { mv(i, -1); } }, "↑"), h("button.down", { type: "button", "aria-label": "Move " + PC[k][0] + " later", disabled: i === 4, onclick: function () { mv(i, 1); } }, "↓")));
      }
      function focus(k, s) { var b = list.querySelector('[data-k="' + k + '"] ' + s); if (b && b.disabled) b = list.querySelector('[data-k="' + k + '"] .pl-moves button:not([disabled])'); if (b) b.focus({ preventScroll: true }); }
      function mv(i, d) { var k = ord[i]; ord.splice(i, 1); ord.splice(i + d, 0, k); draw(); focus(k, d < 0 ? ".up" : ".down"); }
      function draw() { SS.clear(list); ord.forEach(function (k, i) { list.appendChild(row(k, i)); }); }
      function graph(r) {
        var X = function (y) { return 44 + y / 150 * 340; }, Y = function (v) { return 176 - v * 1.5; }, line = function (j) { return r.pts.map(function (q, i) { return (i ? "L" : "M") + r1(X(q[0])) + " " + r1(Y(q[j])); }).join(""); }, s = '<svg viewBox="0 0 400 236" role="img" aria-label="Breath and energy over the swim. Breath ends at ' + Math.round(r.end) + ' of 100."><rect width="400" height="236" fill="#F4F9FC"/>', at = 0;
        ord.forEach(function (k, i) { var w = PC[k][1] / 150 * 340; s += '<rect x="' + X(at) + '" y="26" width="' + w + '" height="150" fill="' + (i % 2 ? "#E3F0F8" : "#D3E7F3") + '"/><text x="' + (X(at) + w / 2) + '" y="196" text-anchor="middle" ' + F + ' font-size="14" fill="' + INK + '">' + { crawl: "Crawl", back: "Back", side: "Side", breast: "Breast", elem: "Elem. back" }[k] + "</text>"; at += PC[k][1]; });
        s += '<rect x="44" y="' + Y(20) + '" width="340" height="30" fill="#F3C9BE"/><text x="50" y="' + (Y(20) + 21) + '" ' + F + ' font-size="14" fill="#6E1E0E">gasping</text><path d="M' + X(100) + " " + Y(100) + 'V176" stroke="#6B7C88" stroke-width="2" stroke-dasharray="5 4"/><text x="' + X(100) + '" y="20" text-anchor="middle" ' + F + ' font-size="14" fill="' + INK + '">wave</text>';
        s += '<path d="' + line(2) + '" fill="none" stroke="#B4531A" stroke-width="4" stroke-dasharray="9 5"/><path d="' + line(1) + '" fill="none" stroke="#17406B" stroke-width="5"/>'; r.pts.forEach(function (q) { s += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="5" fill="#17406B"/>'; });
        return s + '<g ' + F + ' font-size="15" font-weight="700"><path d="M50 220h34" stroke="#17406B" stroke-width="5"/><text x="90" y="225" fill="#17406B">Breath</text><path d="M170 220h34" stroke="#B4531A" stroke-width="4" stroke-dasharray="9 5"/><text x="210" y="225" fill="#8A3D12">Energy</text></g></svg>';
      }
      function swim() {
        tries++; var r = paceRun(ord, eff); SS.clear(out); out.appendChild(SS.svg(graph(r)));
        out.appendChild(h("ul.pl-checks", r.notes.map(function (n) { return h("li." + (n[0] ? "ok" : "no"), { html: n[1] }); }), r.done ? h("li." + (r.end >= 45 ? "ok" : "no"), { html: r.end >= 45 ? "<strong>The finish:</strong> you can climb out and talk." : "<strong>The finish:</strong> you made it, but you’re gasping. Where could you have recovered?" }) : null));
        if (r.win) { go.disabled = true; [].forEach.call(list.querySelectorAll("button"), function (b) { b.disabled = true; }); api.finish(tries <= 2 ? 1 : tries <= 4 ? 0.7 : 0.3, 1, h("p", "You found a plan that works" + (tries > 1 ? " on try " + tries : " on the first try") + ". There are others. Play again and try the elementary backstroke in a different spot."), "150 yards, strong all the way."); }
        else out.appendChild(h("p.pl-how", "Change the order or the effort, then swim it again."));
      }
      var go = SS.btn("Swim the 150", swim); api._x = { set: function (o, e) { ord = o.slice(); for (var k in e) eff[k] = e[k]; draw(); } };
      body.appendChild(h("p.pl-how", "Use the arrows to change the order. Pick easy, steady or hard for each stroke.")); body.appendChild(list); body.appendChild(h("p.pl-actions", go)); body.appendChild(out); draw();
    },
    selftest: function (host, assert, api) {
      var K = ["crawl", "back", "side", "breast", "elem"], win = 0, all = 0, orders = {}, i; (function perm(a, rest) { if (!rest.length) { for (i = 0; i < 243; i++) { var e = {}, n = i; K.forEach(function (k) { e[k] = n % 3; n = Math.floor(n / 3); }); all++; if (paceRun(a, e).win) { win++; orders[a.join()] = 1; } } return; } rest.forEach(function (k) { perm(a.concat(k), rest.filter(function (x) { return x !== k; })); }); })([], K);
      assert(win / all < 0.12, "too easy " + win / all); assert(Object.keys(orders).length >= 20 && Object.keys(orders).length < 110, "several winning orders " + Object.keys(orders).length); assert(orders[K.join()], "the order on the requirement list can win");
      function sw() { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === "Swim the 150"; })[0].click(); }
      api._x.set(K, { crawl: 2, back: 2, side: 2, breast: 2, elem: 2 }); sw(); assert(!host.querySelector(".pl-end"), "all hard fails"); api._x.set(K, { crawl: 1, back: 1, side: 0, breast: 1, elem: 0 }); sw(); assert(host.querySelector(".pl-end") && SS.best("sw-pace") === 3, "pace wins");
    }
  }));

  // ---------- Break the grip: rip current ----------
  /* world in feet, 400 across; y = 0 at the water's edge, bigger is farther out */
  var RIP = [
    { name: "Swim 1: Breakers Beach", story: "You’re waist-deep one moment and moving out to sea the next. The rip is about 80 feet wide. You feel fresh, but the nearest lifeguard is a long way down the sand.", rip: [160, 240], v: 4, end: 170, x: 200, y: 45, en: 80, guard: 6 },
    { name: "Swim 2: The wide one", story: "You’ve been in the surf all afternoon and your arms are heavy. This rip is about 260 feet wide, and you’re in the middle of it. A lifeguard tower stands on the beach.", rip: [70, 330], v: 5, end: 185, x: 200, y: 50, en: 38, guard: 3 },
    { name: "Swim 3: Beside the jetty", story: "The current runs out along a wall of rocks on your left. You have some energy, and there’s no lifeguard in sight.", rip: [70, 148], v: 5, end: 170, x: 100, y: 45, en: 72, guard: 7, rocks: 64 }];
  var RM = [["in", "Swim straight for the beach"], ["left", "Swim left, along the shore"], ["right", "Swim right, along the shore"], ["dl", "Swim in at an angle, to the left"], ["dr", "Swim in at an angle, to the right"], ["float", "Float on your back and rest"], ["wave", "Float, wave and yell"]];
  function ripFlow(L, x, y) { if (x < L.rip[0] || x > L.rip[1] || y > L.end + 40) return 0; return L.v * (y > L.end ? 1 - (y - L.end) / 40 : 1); }
  function ripStep(L, w, m) {
    var sp = w.en > 0 ? 2.6 : 0.6, dx = 0, dy = 0, cost = { "in": 13, left: 8, right: 8, dl: 9, dr: 9, float: -5, wave: -2 }[m], i, note = "", x0 = w.x, y0 = w.y, inRip = ripFlow(L, w.x, w.y) > 1;
    if (m === "in") dy = -sp; if (m === "left") dx = -sp; if (m === "right") dx = sp; if (m === "dl") { dx = -sp * 0.6; dy = -sp * 0.8; } if (m === "dr") { dx = sp * 0.6; dy = -sp * 0.8; }
    for (i = 0; i < 10; i++) { var f = ripFlow(L, w.x, w.y); w.x += dx; w.y += dy + f - (f < 0.5 && w.y < 150 ? 0.8 : 0); if (L.rocks && w.x < L.rocks + 6 && w.y < 185) { w.x = L.rocks + 14; w.rock = 1; note = "A swell shoves you at the rocks. You scramble clear, and it costs you. "; w.en -= 14; break; } w.x = SS.clamp(w.x, 12, 388); if (w.y <= 6) { w.y = 4; break; } }
    w.en = Math.min(100, w.en - cost); w.t += 10; if (m === "wave") w.seen++; if (w.seen >= L.guard && w.board == null) w.board = 2; else if (w.board != null) w.board--;
    var gain = Math.round(w.y - y0); if (m === "in" && inRip) w.fought = 1;
    note += w.y <= 6 ? "Sand under your feet." : m === "in" && inRip ? "You swim hard at the beach and " + (gain >= 0 ? "still move " + gain + " feet farther out." : "gain only " + -gain + " feet.") : inRip && ripFlow(L, w.x, w.y) < 0.6 && w.y <= L.end ? "You feel the pull let go. You’re out of the current, and the waves here push toward shore." : m === "float" ? (inRip ? "You drift " + gain + " feet out, but not under. Your breathing slows down." : "You rest. The water holds you up.") : m === "wave" ? (w.board === 2 ? "Someone on the beach is pointing at you. Help is coming, so keep floating." : "You keep an arm up and yell. Staying afloat comes first.") : inRip ? "You slide sideways while it carries you " + Math.max(0, gain) + " feet out." : gain < -4 ? "The waves help. You’re " + -gain + " feet closer." : "You move along the shore.";
    if (w.y > L.end + 25 && y0 <= L.end + 25) note += " You’re past the breaking waves, and the current is fading out.";
    w.note = note; w.path.push([w.x, w.y]); return w.y <= 6 ? "beach" : w.board === 0 ? "board" : w.en <= 0 ? "spent" : w.t >= 260 ? "late" : "";
  }
  function ripStart(L) { return { x: L.x, y: L.y, en: L.en, t: 0, seen: 0, board: null, path: [[L.x, L.y]], note: "" }; }
  function ripArt(L, w, ph) {
    var Y = function (y) { return 262 - y * 0.98; }, s = '<svg viewBox="0 0 400 320" role="img" aria-label="Beach seen from above. You are ' + Math.round(w.y) + ' feet from the sand."><rect width="400" height="320" fill="#2F78A8"/><path d="M0 ' + Y(170) + "H400V266H0Z" + '" fill="#6DB3D3"/>', x, i, row;
    for (row = 0; row < 4; row++) for (x = 6; x < 396; x += 40) if (x + 34 < L.rip[0] || x > L.rip[1]) s += '<path d="M' + x + " " + (Y(150 - row * 38) + (x / 40 % 2) * 4) + 'q17 -11 34 0" fill="none" stroke="#fff" stroke-width="' + (5 - row * 0.6) + '" stroke-linecap="round" opacity=".9"/>';
    var a = L.rip[0], b = L.rip[1]; s += '<path d="M' + a + " 262V" + Y(L.end) + "Q" + (a - 34) + " " + (Y(L.end) - 24) + " " + (a - 6) + " " + (Y(L.end) - 40) + "H" + (b + 6) + "Q" + (b + 34) + " " + (Y(L.end) - 24) + " " + b + " " + Y(L.end) + 'V262Z" fill="#3E86AC" opacity=".85"/>';
    for (x = a + 20; x < b - 8; x += Math.max(30, (b - a) / 5)) for (i = 0; i < 3; i++) { var yy = 236 - i * 56 - (ph || 0) * 20; s += '<path d="M' + x + " " + yy + "v-24m-6 8l6 -9 6 9" + '" fill="none" stroke="#D8EEF8" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>'; }
    s += '<path d="M0 262Q100 254 200 262T400 260V320H0Z" fill="#EBD6A4"/><path d="M0 262Q100 254 200 262T400 260" fill="none" stroke="#fff" stroke-width="5"/>';
    if (L.rocks) for (i = 0; i < 9; i++) s += '<path d="M' + (34 + i % 2 * 8) + " " + (268 - i * 21) + "l14 -12 16 6 2 14 -16 9 -15 -5z" + '" fill="' + (i % 2 ? "#6B727A" : "#59606A") + '" stroke="' + INK + '" stroke-width="2"/>';
    if (L.guard < 5) s += '<g transform="translate(352 284)"><path d="M-14 24L-9 -4H9L14 24M-12 10H12" stroke="#7A5A34" stroke-width="5" fill="none"/><rect x="-14" y="-24" width="28" height="20" rx="3" fill="#C8453A" stroke="' + INK + '" stroke-width="2"/></g>';
    s += '<text x="12" y="312" ' + F + ' font-size="15" font-weight="700" fill="#5B4212">Beach</text><path d="M' + w.path.map(function (q) { return r1(q[0]) + " " + r1(Y(q[1])); }).join("L") + '" fill="none" stroke="#F2B632" stroke-width="4" stroke-dasharray="7 5"/>';
    if (w.board != null) { var k = (2 - w.board) / 2; s += '<g transform="translate(' + r1(340 + (w.x + 16 - 340) * k) + " " + r1(262 + (Y(w.y) - 262) * k) + ')"><ellipse rx="26" ry="8" fill="#F2B632" stroke="' + INK + '" stroke-width="2"/><circle r="7" fill="#8A5A3B" stroke="' + INK + '" stroke-width="2"/><path d="M4 4l12 8" stroke="#C8453A" stroke-width="7" stroke-linecap="round"/></g>'; }
    return s + '<g transform="translate(' + r1(w.x) + " " + r1(Y(w.y)) + ')"><circle r="17" fill="#fff" opacity=".35"/><path d="M-12 3L-3 6M12 3L3 6" stroke="#C98F62" stroke-width="6" stroke-linecap="round"/><circle r="8.500" fill="#C98F62" stroke="' + INK + '" stroke-width="2"/><path d="M-8 -3A8.500 8.500 0 0 1 8 -3Z" fill="#A6321C"/></g></svg>';
  }
  SS.add("sw-rip", SS.custom({
    title: "Break the grip of the rip", kind: "Simulation", intro: "Three beaches, three rip currents. Each move takes about ten seconds, and the water moves you the whole time. Get to the sand, or get help, before your energy runs out.",
    note: "This is a picture of how a rip works, not practice for getting into one. Swim near a lifeguard, check the forecast, and stay out when rip currents are likely.",
    mount: function (body, api) {
      var n = 0, w, got = [], restarts = 0, d = SS.dots(3), head = h("p.pl-nodeh"), tale = h("p.pl-story"), art = SS.svg(""), bar = h("div.pl-meters"), fb = SS.feedback(), pad = h("div.pl-shelf"), act = h("p.pl-actions");
      function draw() { art.innerHTML = ripArt(RIP[n], w, w.t / 10 % 2 / 2); SS.clear(bar); var e = Math.max(0, w.en); bar.appendChild(h("div.pl-meter", h("span", "Energy"), h("div.pl-mbar", { role: "img", "aria-label": "Energy " + Math.round(e) + " out of 100" }, h("i", { style: { width: e + "%" }, "class": e < 25 ? "low" : "" })))); bar.appendChild(h("div.pl-meter.num", h("span", "From the sand"), h("b", Math.round(w.y) + " ft"))); }
      function begin() { w = ripStart(RIP[n]); d.now(n); head.textContent = RIP[n].name; tale.textContent = RIP[n].story; fb.reset(); SS.clear(act); pad.hidden = false; draw(); }
      function move(m) {
        var r = ripStep(RIP[n], w, m); draw(); if (!r) { fb.say(null, w.note); return; }
        pad.hidden = true; var safe = r === "beach" || r === "board";
        if (!safe) { restarts++; fb.say(null, w.note + " <strong>" + (r === "spent" ? "You’re out of energy." : "You’ve been out there a long time.") + "</strong> A surfer sees you and paddles over with a board to hold. You’re safe, but you needed luck. " + (w.fought ? "Swimming straight at the beach used you up." : "Save energy sooner: float, and call for help early.")); SS.clear(act); act.appendChild(SS.btn("Try this beach again", begin)); act.firstChild.focus({ preventScroll: true }); return; }
        var clean = !w.fought && !w.rock; got[n] = clean; d.mark(n, clean);
        fb.say(true, (r === "board" ? "The lifeguard reaches you on a board. <strong>Floating and signaling worked.</strong> " : "<strong>You’re on the sand</strong> after about " + w.t + " seconds. ") + (w.fought ? "Swimming against the current cost you a lot, though. An Olympic swimmer can’t outrun a fast one." : w.rock ? "Next time, look which side is safe before you pick one." : "You never fought the current."));
        SS.clear(act); act.appendChild(SS.btn(n < 2 ? "Next beach" : "See how you did", function () { n++; if (n < 3) begin(); else end(); })); act.firstChild.focus({ preventScroll: true });
      }
      function end() { var g = got.filter(Boolean).length, s = Math.max(0, g / 3 - restarts * 0.15); SS.clear(body); api.finish(s >= 0.99 ? 1 : s >= 0.5 ? 0.7 : 0.3, 1, h("div", h("p", "Clean escapes: " + g + " of 3." + (restarts ? " Restarts: " + restarts + "." : "")), h("p", "A rip pulls you out, not under. Stay calm and float. If you can, swim along the shore until the pull lets go, then angle in with the waves. If you can’t, float, wave and yell.")), g === 3 && !restarts ? "Calm head, three clean escapes." : "You know what to do now. Try for three clean escapes."); }
      RM.forEach(function (m) { pad.appendChild(h("button.pl-item", { type: "button", "data-m": m[0], style: { minHeight: "52px", justifyContent: "center" }, onclick: function () { move(m[0]); } }, h("strong", m[1]))); });
      [d, head, tale].forEach(function (x) { body.appendChild(x); }); body.appendChild(h("div.pl-panel", h("div", art, bar), h("div", pad, act, fb))); begin();
    },
    selftest: function (host, assert) {
      function go(m) { host.querySelector('[data-m="' + m + '"]').click(); } function next() { [].filter.call(host.querySelectorAll(".pl-actions button"), function (b) { return /Next beach|See how/.test(b.textContent); })[0].click(); }
      function sim(i, plan) { var w = ripStart(RIP[i]), r = "", k = 0; while (!r) r = ripStep(RIP[i], w, plan[Math.min(k++, plan.length - 1)]); return r + (w.fought ? "!" : "") + (w.rock ? "#" : ""); }
      RIP.forEach(function (L, i) { assert(/spent/.test(sim(i, ["in"])), "straight in fails " + i + " " + sim(i, ["in"])); }); assert(sim(0, ["left", "left", "dl"]) === "beach" && sim(0, ["right", "right", "dr"]) === "beach", "both sides work at 1 " + sim(0, ["left", "left", "dl"])); assert(/spent/.test(sim(1, ["left"])), "too wide to swim " + sim(1, ["left"])); assert(sim(1, ["wave"]) === "board", "signal works"); assert(/#/.test(sim(2, ["left"])), "rocks on the left"); assert(sim(2, ["right", "right", "dr"]) === "beach", "right works at 3 " + sim(2, ["right", "right", "dr"]));
      function live(plan) { for (var k = 0; k < 30 && !/on the sand|lifeguard reaches/.test(host.querySelector(".pl-fb").textContent); k++) go(plan[Math.min(k, plan.length - 1)]); next(); }
      live(["left", "left", "dl"]); live(["wave"]); live(["right", "right", "dr"]); assert(host.querySelector(".pl-end") && SS.best("sw-rip") === 3, "rip three stars");
    }
  }));

  // ---------- Cold water clock ----------
  var CW = [
    { name: "Lake Ashwin, early April", story: "Your canoe has flipped in 50°F water. It’s floating upside down next to you, half full. You have a life jacket on. The nearest shore is 600 yards away. A park ranger saw you go over, and a boat will take about 40 minutes.", shore: 600, boat: 1, mates: 0, wait: 40 },
    { name: "Same lake, windy corner", story: "This time the wind has blown the canoe away. You’re in 50°F water with a life jacket on, but the rocks at the edge are only 30 yards off. Nobody saw you go in.", shore: 30, boat: 0, mates: 0, wait: 999 },
    { name: "Three in the water", story: "A gust sinks the skiff. You, Femi and Priya are in 50°F water, all in life jackets. Shore is almost half a mile away. Priya’s radio call got through, and the rescue boat says 45 minutes.", shore: 800, boat: 0, mates: 1, wait: 45 }];
  var CA = {
    a: ["Minute 1: the shock", [["calm", "Hold on to your jacket, float, and slow your breathing"], ["dash", "Start swimming hard right away to get warm"], ["strip", "Pull off your shoes and heavy clothes"]]],
    b: ["Minutes 2 to 10: your hands still work", [["climb", "Haul yourself up onto the upside-down canoe"], ["swim", "Swim for the shore"], ["gather", "Zip up, get your whistle out, and gather anyone near you"], ["tread", "Tread water briskly so you make heat"]]],
    c: ["After that: slow the heat loss", [["help", "Knees up, arms in tight (HELP), and stay still"], ["huddle", "Huddle chest to chest with the others"], ["go", "Keep swimming, or start swimming, for shore"], ["top", "Stay on top of the canoe, curled up small"]]] };
  /* returns warmth and hand strength by minute, and how it ends */
  function coldRun(S, pick) {
    var warm = 100, i, t, rows = [], notes = [], rate, dist = S.shore, up = false, out = "", hands = 100, mult = 1, breath = true;
    if (pick.a === "calm") notes.push([true, "<strong>First minute:</strong> the gasping eases. You didn’t breathe in water."]);
    if (pick.a === "dash") { breath = false; hands = 80; warm -= 6; notes.push([false, "<strong>First minute:</strong> you’re gasping out of control and swimming at the same time. You choke on a wave. Your jacket holds you up."]); }
    if (pick.a === "strip") { mult = 1.25; hands = 85; notes.push([false, "<strong>First minute:</strong> clothes hold in some warmth and don’t drag you down in a life jacket. Now you’ve lost them, and time too."]); }
    for (t = 1; t <= Math.min(S.wait, 90); t++) {
      hands = Math.max(0, hands - (t <= 12 ? 7 : 3)); var act = t < 2 ? "" : t <= 10 ? pick.b : pick.c; rate = 1;
      if (t >= 2 && pick.b === "climb" && S.boat && !up && t <= 5) { up = true; notes.push([true, "<strong>Up on the hull:</strong> most of your body is out of the water, and water steals heat far faster than air."]); }
      if (up && act !== "go") rate = 0.45; else if (act === "swim" || act === "go") { rate = 1.7; dist -= hands > 45 ? 25 : hands > 15 ? 12 : 4; } else if (act === "tread") rate = 1.35; else if (act === "help" || (act === "huddle" && S.mates)) rate = 0.72; else if (act === "gather") rate = 0.9;
      if (up && act === "go") up = false; warm -= rate * mult; rows.push([t, warm, hands]);
      if (dist <= 0) { out = "shore"; break; } if (warm <= 45) { out = "cold"; break; }
    }
    if (!out) out = S.wait < 900 ? "boat" : "cold";
    if (pick.b === "climb" && !S.boat) notes.push([false, "<strong>Minutes 2 to 10:</strong> there’s no canoe to climb on here. You lost your best minutes looking for it."]);
    if (pick.b === "swim") notes.push(dist <= 0 && S.shore <= 60 ? [true, "<strong>Minutes 2 to 10:</strong> shore is close and your arms still work, so this was the time to go."] : [false, "<strong>Minutes 2 to 10:</strong> your arms get weaker with every minute. You still have about " + Math.max(10, Math.round(dist / 10) * 10) + " yards to go."]);
    if (pick.b === "tread") notes.push([false, "<strong>Minutes 2 to 10:</strong> moving pumps warm blood to your skin, where the water takes the heat. You cool faster, not slower."]);
    if (pick.b === "gather") notes.push([S.wait < 900 && !S.boat, S.boat ? "<strong>Minutes 2 to 10:</strong> useful jobs, but your canoe was right there, and soon your hands won’t be able to pull you up." : S.wait > 900 ? "<strong>Minutes 2 to 10:</strong> you’re ready for rescue, but nobody knows you’re here, and land was 30 yards off." : "<strong>Minutes 2 to 10:</strong> zippers and whistles need fingers that work. You did it in time."]);
    if (out !== "shore" || rows.length > 10) { if (pick.c === "help") notes.push([S.mates !== 1 && !up, S.mates ? "<strong>Waiting:</strong> HELP protects your armpits, sides and groin. With three of you, a huddle does that too, keeps you together and is easier to see." : up ? "<strong>Waiting:</strong> you were already mostly out of the water, so curling up on the hull is the same idea, only better." : "<strong>Waiting:</strong> HELP protects your armpits, sides and groin."]); if (pick.c === "huddle") notes.push([!!S.mates, S.mates ? "<strong>Waiting:</strong> the huddle holds in heat, keeps spirits up, and makes a bigger target for the boat crew." : "<strong>Waiting:</strong> there’s nobody here to huddle with."]); if (pick.c === "go") notes.push([false, "<strong>Waiting:</strong> swimming uses up your heat about when your arms quit. Swim only if safety is close."]); if (pick.c === "top") notes.push([up, up ? "<strong>Waiting:</strong> small, still and out of the water. The crew sees the hull right away." : "<strong>Waiting:</strong> you never got up there, and now your hands can’t do it."]); }
    var win = out === "shore" ? warm >= 85 : out === "boat" && warm >= (S.boat ? 74 : S.mates ? 60 : 50) && pick.a === "calm" && !notes.some(function (n) { return !n[0]; }); if (out === "shore" && pick.a !== "calm") win = false;
    return { rows: rows, warm: warm, out: out, notes: notes, win: win, up: up };
  }
  function floater(x, y, sc, c, curl) { return '<g transform="translate(' + x + " " + y + ") scale(" + sc + ')">' + (curl ? poly([[-10, 28], [16, 20], [12, 42]], 12, c.trunks) : poly([[-6, 28], [-9, 56], [-12, 80]], 12, c.trunks) + poly([[7, 28], [10, 56], [6, 80]], 12, c.trunks)) + '<rect x="-17" y="-12" width="34" height="42" rx="11" fill="#F2892B" stroke="' + INK + '" stroke-width="2"/><path d="M0 -10V28M-15 4H15M-15 16H15" stroke="' + INK + '" stroke-width="2"/>' + (curl ? poly([[-17, -2], [-14, 17], [8, 13]], 9, c.shirt) : poly([[-16, -4], [-32, 10], [-44, 2]], 9, c.shirt) + poly([[16, -4], [32, 10], [44, 2]], 9, c.shirt)) + '<circle cy="-26" r="14" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M-14 -27A14 14 0 0 1 14 -27Q0 -34 -14 -27Z" fill="#2B2420"/><circle cx="-5" cy="-24" r="1.800"/><circle cx="5" cy="-24" r="1.800"/><path d="M-4 -17h8" stroke="#7A2E22" stroke-width="2" stroke-linecap="round"/></g>'; }
  function coldScene(S, r) {
    var s = '<svg viewBox="0 0 400 190" role="img" aria-label="' + S.name + '"><rect width="400" height="190" fill="#DCE6EC"/><path d="M0 66l60 -30 50 24 70 -40 80 42 60 -22 80 32v20H0z" fill="#8FA79B"/><rect y="84" width="400" height="106" fill="#3F7695"/><path d="M0 84q25 -8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#CFE3EC" stroke-width="3"/>';
    if (S.shore < 100) s += '<path d="M318 190l10 -84 30 -22 42 -8v114z" fill="#6B727A" stroke="' + INK + '" stroke-width="2"/>';
    if (S.boat) s += '<path d="M206 92Q290 44 376 92Q290 108 206 92Z" fill="#A6321C" stroke="' + INK + '" stroke-width="3"/>' + (r && r.up ? '<g transform="translate(288 50)">' + poly([[-14, 10], [16, 14], [6, 22]], 11, P[0].trunks) + '<rect x="-24" y="-16" width="28" height="30" rx="9" fill="#F2892B" stroke="' + INK + '" stroke-width="2"/><circle cx="-10" cy="-26" r="12" fill="' + P[0].skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M-22 -27A12 12 0 0 1 2 -27Q-10 -33 -22 -27Z" fill="#2B2420"/><circle cx="-13" cy="-24" r="1.600"/><circle cx="-5" cy="-24" r="1.600"/><path d="M-12 -18h6" stroke="#7A2E22" stroke-width="2" stroke-linecap="round"/>' + poly([[-18, -8], [-8, 6], [8, 8]], 8, P[0].shirt) + '</g>' : "");
    if (!(r && r.up)) s += floater(S.mates ? 160 : 120, 100, 0.95, P[0], !!r); if (S.mates) s += floater(118, 104, 0.9, P[3], !!r) + floater(202, 104, 0.9, P[4], !!r);
    return s + '<path d="M0 100q25 -6 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V190H0Z" fill="#3F7695" opacity=".45"/><text x="10" y="24" ' + F + ' font-size="16" font-weight="700" fill="' + INK + '">Water: 50°F</text></svg>';
  }
  function coldGraph(r) {
    var X = function (t) { return 40 + t / 90 * 350; }, Y = function (v) { return 150 - v * 1.25; }, L = function (j) { return r.rows.map(function (q, i) { return (i ? "L" : "M") + r1(X(q[0])) + " " + r1(Y(Math.max(0, q[j]))); }).join(""); }, last = r.rows[r.rows.length - 1];
    return '<svg viewBox="0 0 400 206" role="img" aria-label="Warmth ends at ' + Math.round(r.warm) + ' of 100 after ' + last[0] + ' minutes"><rect width="400" height="206" fill="#F4F9FC"/><rect x="40" y="' + Y(45) + '" width="350" height="' + (150 - Y(45)) + '" fill="#F3C9BE"/><text x="384" y="140" text-anchor="end" ' + F + ' font-size="14" fill="#6E1E0E">too cold to stay awake</text><path d="M' + X(10) + ' 18V150" stroke="#6B7C88" stroke-width="2" stroke-dasharray="5 4"/><text x="' + (X(10) + 5) + '" y="16" ' + F + ' font-size="14" fill="' + INK + '">10 min</text><path d="' + L(2) + '" fill="none" stroke="#B4531A" stroke-width="4" stroke-dasharray="8 5"/><path d="' + L(1) + '" fill="none" stroke="#17406B" stroke-width="5"/><circle cx="' + X(last[0]) + '" cy="' + Y(r.warm) + '" r="6" fill="#17406B"/><g ' + F + ' font-size="14" fill="' + INK + '"><text x="40" y="168">0</text><text x="' + X(30) + '" y="168" text-anchor="middle">30</text><text x="' + X(60) + '" y="168" text-anchor="middle">60</text><text x="390" y="168" text-anchor="end">90 min</text></g><g ' + F + ' font-size="15" font-weight="700"><path d="M44 190h28" stroke="#17406B" stroke-width="5"/><text x="78" y="195" fill="#17406B">Body warmth</text><path d="M206 190h28" stroke="#B4531A" stroke-width="4" stroke-dasharray="8 5"/><text x="240" y="195" fill="#8A3D12">Hand strength</text></g></svg>';
  }
  SS.add("sw-cold", SS.custom({
    title: "Cold water clock", kind: "Simulation", intro: "Cold water works on a clock: about 1 minute to get your breathing back, about 10 minutes of useful hands and arms, and about an hour before you’d pass out from cold. Make a plan for each part of the clock, then let it run.",
    note: "Everybody here is wearing a life jacket. Without one, most of these stories end in the first few minutes. The 1-10-1 times are rough guides, and the chart is a model.",
    mount: function (body, api) {
      var n = 0, pick = {}, tries = 0, d = SS.dots(3), head = h("p.pl-nodeh"), tale = h("p.pl-story"), art = SS.svg(""), ctl = h("div"), out = h("div", { "aria-live": "polite" }), go = SS.btn("Run the clock", run), act = h("p.pl-actions", go);
      function begin() { pick = {}; d.now(n); head.textContent = CW[n].name; tale.textContent = CW[n].story; art.innerHTML = coldScene(CW[n]); SS.clear(out); SS.clear(act); act.appendChild(go); paint(); }
      function paint(foc) { SS.clear(ctl); Object.keys(CA).forEach(function (k) { ctl.appendChild(h("div", { role: "group", "aria-label": CA[k][0], style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 5px", fontWeight: "700" } }, CA[k][0]), h("div.pl-choices", { style: { gap: "6px" } }, CA[k][1].map(function (o) { var on = pick[k] === o[0]; return h("button.pl-choice" + (on ? ".chosen" : ""), { type: "button", "data-k": k + "-" + o[0], "aria-pressed": on ? "true" : "false", style: { minHeight: "44px", padding: "7px 12px" }, onclick: function () { pick[k] = o[0]; paint(k + "-" + o[0]); } }, (on ? "● " : "○ ") + o[1]); })))); }); go.disabled = !(pick.a && pick.b && pick.c); if (foc) ctl.querySelector('[data-k="' + foc + '"]').focus({ preventScroll: true }); }
      function run() {
        tries++; var S = CW[n], r = coldRun(S, pick); art.innerHTML = coldScene(S, r); SS.clear(out); out.appendChild(SS.svg(coldGraph(r))); out.appendChild(h("ul.pl-checks", r.notes.map(function (x) { return h("li." + (x[0] ? "ok" : "no"), { html: x[1] }); })));
        out.appendChild(h("p", h("strong", r.out === "shore" ? "You crawl out onto the rocks after " + r.rows.length + " minutes. " : r.out === "boat" ? "The rescue boat reaches you at minute " + S.wait + ". " : "You’re too cold to help yourself. The jacket keeps your face up until someone finds you. "), r.win ? "You’re shivering but alert. Now get dry, get warm slowly, and get checked." : "There’s a better plan for this one. Change something and run it again."));
        if (r.win) { d.mark(n, true); SS.clear(act); act.appendChild(SS.btn(n < 2 ? "Next situation" : "See how you did", function () { n++; if (n < 3) begin(); else { SS.clear(body); api.finish(tries <= 4 ? 1 : tries <= 7 ? 0.7 : 0.3, 1, h("div", h("p", "Three situations, " + tries + " runs of the clock."), h("p", "The same three choices were right in one place and wrong in another. Ask: How far is safety, really? Can I get out of the water? Does anyone know I’m here?")), "You beat the clock."); } })); act.firstChild.focus({ preventScroll: true }); }
      }
      [d, head, tale].forEach(function (x) { body.appendChild(x); }); body.appendChild(h("div.pl-panel", h("div", art, out), h("div", ctl, act))); begin();
    },
    selftest: function (host, assert) {
      var wins = CW.map(function () { return []; }), all = 0; CA.a[1].forEach(function (a) { CA.b[1].forEach(function (b) { CA.c[1].forEach(function (c) { all++; CW.forEach(function (S, i) { if (coldRun(S, { a: a[0], b: b[0], c: c[0] }).win) wins[i].push(a[0] + b[0] + c[0]); }); }); }); });
      wins.forEach(function (w, i) { assert(w.length >= 1 && w.length <= 5, "case " + i + " wins " + w.join()); }); assert(wins[0].every(function (x) { return !/swim/.test(x); }) && wins[1].every(function (x) { return /swim/.test(x); }), "context matters " + JSON.stringify(wins)); assert(!wins[0].some(function (x) { return wins[1].indexOf(x) >= 0 || wins[2].indexOf(x) >= 0; }), "one plan does not win everywhere");
      function c(k) { host.querySelector('[data-k="' + k + '"]').click(); } function b(re) { [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent); })[0].click(); }
      [["calm", "climb", "top"], ["calm", "swim", "help"], ["calm", "gather", "huddle"]].forEach(function (p) { c("a-" + p[0]); c("b-" + p[1]); c("c-" + p[2]); b(/Run the clock/); b(/Next situation|See how/); }); assert(host.querySelector(".pl-end") && SS.best("sw-cold") === 3, "cold three stars");
    }
  }));

  // ---------- Throw the ring ----------
  /* feet; you stand at 0,0 on the dock, y is out over the water */
  var TH = [{ who: "Lucía", x: 0, y: 24, drift: 2, wind: 0, t: "Calm water, no wind. Lucía is straight out from the dock and slapping at the surface." }, { who: "Owen", x: -9, y: 32, drift: 3, wind: 0.14, t: "Owen is off to the left, and there’s a wind blowing from left to right. Watch the flag." }, { who: "Aroha", x: 13, y: 38, drift: -4, wind: -0.2, t: "Aroha is a long way out on the right, the current is moving Aroha to the left, and the wind has turned around. Watch the flag." }];
  function throwLand(L, aim, pow) { var a = rad(aim); return [Math.sin(a) * pow + L.wind * pow, Math.cos(a) * pow]; }
  function throwJudge(L, vx, land) { var D = Math.sqrt(vx * vx + L.y * L.y), R = Math.sqrt(land[0] * land[0] + land[1] * land[1]), off = (vx * land[1] - L.y * land[0]) / R, gap = Math.sqrt(Math.pow(land[0] - vx, 2) + Math.pow(land[1] - L.y, 2)); return gap < 2.4 ? "hit" : R < D ? "short" : R > D + 13 ? "far" : Math.abs(off) > 3.2 ? (off > 0 ? "left" : "right") : "ok"; }
  function throwArt(L, vx, aim, land, got) {
    var X = function (x) { return 200 + x * 6; }, Y = function (y) { return 262 - y * 5.4; }, s = '<svg viewBox="0 0 400 320" role="img" aria-label="' + L.who + " is " + L.y + ' feet out from the dock"><rect width="400" height="320" fill="#6DB3D3"/>', i;
    for (i = 10; i <= 40; i += 10) s += '<path d="M46 ' + Y(i) + 'H394" stroke="#fff" stroke-width="1.500" stroke-dasharray="3 7" opacity=".8"/><text x="8" y="' + (Y(i) + 5) + '" ' + F + ' font-size="14" fill="#0E2A47">' + i + " ft</text>";
    s += '<path d="M120 262H280V320H120Z" fill="#B98A55" stroke="#5E3F28" stroke-width="3"/><path d="M120 281H280M120 300H280" stroke="#8D6238" stroke-width="2"/>';
    s += '<path d="M290 316V272" stroke="' + INK + '" stroke-width="4"/>' + (L.wind ? '<path d="M290 273l' + (L.wind > 0 ? 34 : -34) + " 8l" + (L.wind > 0 ? -34 : 34) + ' 10z" fill="#C8453A" stroke="' + INK + '" stroke-width="1.500"/>' : '<path d="M290 273l5 26 -10 0z" fill="#C8453A" stroke="' + INK + '" stroke-width="1.500"/>') + '<text x="300" y="312" ' + F + ' font-size="14" fill="#0E2A47">' + (L.wind ? "wind" : "no wind") + "</text>";
    if (!land) { var a = rad(aim); s += '<path d="M200 262L' + r1(200 + Math.sin(a) * 270) + " " + r1(262 - Math.cos(a) * 243) + '" stroke="#17406B" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>'; }
    else { var e = got ? [vx * 0.97, L.y - 3] : land; s += '<path d="M200 262Q' + r1((200 + X(e[0])) / 2 + 6) + " " + r1((262 + Y(e[1])) / 2) + " " + r1(X(e[0])) + " " + r1(Y(e[1])) + '" stroke="#fff" stroke-width="3.500" fill="none"/><circle cx="' + r1(X(e[0])) + '" cy="' + r1(Y(e[1])) + '" r="11" fill="none" stroke="' + INK + '" stroke-width="10"/><circle cx="' + r1(X(e[0])) + '" cy="' + r1(Y(e[1])) + '" r="11" fill="none" stroke="#E0562F" stroke-width="7"/><circle cx="' + r1(X(e[0])) + '" cy="' + r1(Y(e[1])) + '" r="11" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="6 11.300"/>'; }
    var v = P[TH.indexOf(L) + 1]; s += '<g transform="translate(' + r1(X(vx)) + " " + Y(L.y) + ')"><circle r="19" fill="#fff" opacity=".4"/>' + (got ? poly([[-6, 2], [-5, 13]], 6, v.skin) + poly([[6, 2], [5, 13]], 6, v.skin) : poly([[-7, 2], [-19, -7]], 6, v.skin) + poly([[7, 2], [19, -7]], 6, v.skin)) + '<circle r="9" fill="' + v.skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M-9 -2A9 9 0 0 1 9 -2Z" fill="#2B2420"/></g>';
    return s + '<g transform="translate(200 280)">' + poly([[-8, 2], [-20, 14]], 7, P[0].skin) + poly([[9, 2], land ? [12, -14] : [20, 10]], 7, P[0].skin) + '<ellipse rx="15" ry="9" fill="#1F6B45" stroke="' + INK + '" stroke-width="2"/><circle r="8" fill="' + P[0].skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M-8 1A8 8 0 0 0 8 1Z" fill="#2B2420"/></g></svg>';
  }
  SS.add("sw-throw", SS.custom({
    title: "Throw the ring", kind: "Skill simulation", intro: "Three swimmers are in trouble, too far away to reach. Set your aim and your swing, then throw the ring buoy so its line can be drawn right to their hands. The water moves them between throws, so each one counts.",
    note: "Try this for real with a ring buoy on dry grass first, then at the pool with your counselor. Shout for help before you throw, and have someone call 911.",
    mount: function (body, api) {
      var n = 0, vx, throws = 0, set = { foot: false, low: false }, aim = 0, pow = 20, land = null, d = SS.dots(3), head = h("p.pl-nodeh"), tale = h("p.pl-story"), art = SS.svg(""), fb = SS.feedback(), act = h("p.pl-actions"), count = h("p.pl-count");
      var sa = SS.slider("Aim", -40, 40, 1, 0, function (v) { return v === 0 ? "straight out" : Math.abs(v) + "° " + (v < 0 ? "left" : "right"); }, function (v) { aim = v; land = null; draw(); }), sp = SS.slider("Swing", 10, 56, 1, 20, function (v) { return "about " + v + " ft"; }, function (v) { pow = v; land = null; draw(); });
      function tog(k, t) { var b = h("button.pl-chip", { type: "button", "aria-pressed": "false", "data-t": k, onclick: function () { set[k] = !set[k]; b.setAttribute("aria-pressed", set[k] ? "true" : "false"); } }, t); return b; }
      var stance = h("div.pl-bank", { role: "group", "aria-label": "Your stance", style: { margin: "0 0 12px" } }, tog("foot", "Step on the end of the line"), tog("low", "Low stance, back from the edge")), go = SS.btn("Throw!", toss);
      function draw(got) { art.innerHTML = throwArt(TH[n], vx, aim, land, got); count.textContent = "Throws so far: " + throws; }
      function begin() { vx = TH[n].x; land = null; d.now(n); head.textContent = TH[n].who; tale.textContent = TH[n].t; fb.reset(); SS.clear(act); act.appendChild(go); draw(); }
      function toss() {
        var L = TH[n]; throws++;
        if (!set.foot) { land = throwLand(L, aim, pow); draw(); fb.say(false, "Nice swing, but the whole rope went with it! Nothing was holding the end. Stand on the end of the line before you throw. You find another ring and get set again."); after(L); return; }
        if (!set.low) { land = throwLand(L, aim, pow); draw(); fb.say(false, "You were standing tall at the very edge, and the follow-through nearly carried you in. Get low and step back, so a hard pull can’t take you with it."); after(L); return; }
        land = throwLand(L, aim, pow); var r = throwJudge(L, vx, land);
        if (r === "ok") { d.mark(n, true); draw(true); fb.say(true, "The ring lands past " + L.who + ". You draw the line in and the ring slides right to their hands. “Hold on!” You lean back and pull hand over hand, slowly and steadily, all the way to the dock."); SS.clear(act); act.appendChild(SS.btn(n < 2 ? "Next swimmer" : "See how you did", function () { n++; if (n < 3) begin(); else { SS.clear(body); api.finish(throws <= 5 ? 1 : throws <= 9 ? 0.7 : 0.3, 1, h("div", h("p", "Three people out of the water in " + throws + " throws, and you never got wet."), h("p", "Past the person, then pull it to them. That’s the whole trick.")), throws <= 5 ? "Great arm, better judgment." : "Everyone’s safe. Fewer throws means less time in the water."); } })); act.firstChild.focus({ preventScroll: true }); return; }
        draw(); fb.say(false, { short: "Short. A tired swimmer can’t swim to it. Throw past them, then pull it back to their hands.", hit: "Right on top of them! A ring can hurt. Aim to land it a few feet past, not at their head.", far: "Way over. It takes a long time to pull in that much line. A few feet past is plenty.", left: "The line passes on the left, out of reach. Where is the wind pushing it, and which way is " + L.who + " moving?", right: "The line passes on the right, out of reach. Where is the wind pushing it, and which way is " + L.who + " moving?" }[r]); after(L);
      }
      function after(L) { vx += L.drift; if (Math.abs(vx) > 18) vx = 18 * (vx < 0 ? -1 : 1); go.textContent = "Pull it in and throw again"; }
      api._x = { set: function (a, p) { sa.input.value = a; aim = a; pow = p; }, vx: function () { return vx; } };
      [d, head, tale].forEach(function (x) { body.appendChild(x); }); body.appendChild(h("div.pl-panel", h("div", art), h("div", h("p", { style: { margin: "0", fontWeight: "700" } }, "Get set"), stance, sa, sp, act, count, fb))); begin();
    },
    selftest: function (host, assert, api) {
      function best(L, vx) { for (var p = 10; p <= 56; p++) for (var a = -40; a <= 40; a++) if (throwJudge(L, vx, throwLand(L, a, p)) === "ok") return [a, p]; }
      var ok = 0, all = 0; TH.forEach(function (L) { for (var a = -40; a <= 40; a += 2) for (var p = 10; p <= 56; p += 2) { all++; if (throwJudge(L, L.x, throwLand(L, a, p)) === "ok") ok++; } assert(throwJudge(L, L.x, throwLand(L, 0, 12)) === "short", "short is short"); }); assert(ok / all < 0.08, "aim matters " + ok / all);
      assert(throwJudge(TH[1], TH[1].x, throwLand(TH[1], Math.round(Math.atan2(TH[1].x, TH[1].y) * 57.3), 38)) !== "ok", "wind matters");
      function b(re) { [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent); })[0].click(); } b(/^Throw!/); assert(/whole rope/.test(host.textContent), "loses the rope"); host.querySelector('[data-t="foot"]').click(); host.querySelector('[data-t="low"]').click();
      TH.forEach(function (L) { var q = best(L, api._x.vx()); assert(q, "can reach " + L.who); api._x.set(q[0], q[1]); b(/^Throw!|throw again/); b(/Next swimmer|See how/); }); assert(host.querySelector(".pl-end") && SS.best("sw-throw") === 3, "throw three stars");
    }
  }));

  // ---------- Is it deep enough? ----------
  var DV = [
    { name: "Camp pool, deep end", deck: 6, clear: true, x: "Clear water. You can see the drain on the bottom. Your counselor has marked this spot for requirement 8. The camp follows Scouting’s rule of 7 feet or more.", d: [10, 10, 10, 10, 9.5, 9, 8.5], a: "dive", why: "At least 8½ feet the whole way out, clear, nothing in the way, and a deck only 6 inches up. That passes Scouting’s 7-foot rule. It also gives most of the space the Red Cross likes to see: it recommends 9 feet." },
    { name: "Lodge pool, no lifeguard chair", deck: 8, clear: true, x: "Clear water and a big pool. The number tiles by the edge are worn off.", d: [5, 5, 5, 5, 4.5, 4, 3.5], a: "feet", why: "Five feet or less. Most diving injuries happen in water this deep. Fine for a swim if it’s supervised, but go in feet first." },
    { name: "Floating dock, Lake Tamarack", deck: 20, clear: true, x: "You can see your feet easily when you tread water, but not the bottom. The dock was moved here this spring.", d: [9, 9.5, 5, 9, 10, 10, 10], bad: 2, a: "none", why: "There’s a sunken stump about 9 feet out, only 5 feet down. Mark it, move the swim area or move the dock. Until then nobody goes in from here, feet first or headfirst." },
    { name: "The swinging tree", deck: 84, clear: false, x: "Older kids jump from a limb 7 feet up. The river is brown, and a leaf in the water goes past faster than you can walk.", d: [12, 12, 13, 13, 12, 9, 6], a: "none", why: "It’s deep, but that’s the only good thing. You can’t see your own feet, the river is moving, and the limb is far over Scouting’s 40-inch limit. Logs move in rivers, so yesterday’s safe spot means nothing." },
    { name: "Platform at Heron Quay", deck: 18, clear: true, x: "Clear saltwater, no waves inside the breakwater. A county sign says: “Headfirst entry only where water is 8 ft or deeper.”", d: [9, 8.5, 8, 7.5, 7, 7, 7.5], a: "feet", why: "It passes Scouting’s 7-foot rule, but the county asks for 8 feet, and the stricter rule wins. Tides count too: this could be a foot shallower by dinner." },
    { name: "Swim platform, Camp Osprey", deck: 16, clear: true, x: "Calm, clear lake water. You can see fish near the bottom. The waterfront director checked it with a pole this morning and wants you to check too.", d: [10, 10.5, 11, 11, 11.5, 11, 11], a: "dive", why: "Ten feet or more, clear, nothing in the way, and the platform is 16 inches up, under the 40-inch limit. With a trained adult in charge, this is a place to practice." }];
  function divArt(L, seen, ans) {
    var X = function (i) { return 92 + i * 44; }, wl = 108, Y = function (f) { return wl + f * 13; }, s = '<svg viewBox="0 0 400 290" role="img" aria-label="Side view of ' + L.name + '. The bottom is hidden until you measure it."><rect width="400" height="290" fill="#E4F1F9"/><rect y="' + wl + '" width="400" height="198" fill="' + (L.clear ? "#8CC3E2" : "#A89468") + '"/>', dk = Math.max(8, Math.min(62, L.deck * 0.75)), i;
    s += '<path d="M70 ' + Y(1) + "V290H400V" + Y(1) + 'Z" fill="' + (L.clear ? "#5E9CC0" : "#8A7648") + '"/>';
    if (L.deck > 60) s += '<path d="M0 ' + (wl - 8) + "H52L70 " + wl + 'V290H0Z" fill="#8B9A5B" stroke="' + INK + '" stroke-width="2"/><path d="M18 ' + (wl - 6) + "V0M18 " + (wl - dk) + 'Q50 ' + (wl - dk - 8) + " 84 " + (wl - dk) + '" stroke="#6B4A2C" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 0h70l-20 18z" fill="#4F7A3F"/>';
    else s += '<rect x="0" y="' + (wl - dk) + '" width="70" height="' + (290 - wl + dk) + '" fill="' + (/pool/i.test(L.name) ? "#D5DADE" : "none") + '" stroke="' + (/pool/i.test(L.name) ? INK : "none") + '" stroke-width="2"/>' + (/pool/i.test(L.name) ? "" : '<rect y="' + (wl - dk) + '" width="72" height="12" fill="#B98A55" stroke="#5E3F28" stroke-width="2"/><path d="M12 ' + (wl - dk + 12) + "V290M58 " + (wl - dk + 12) + 'V290" stroke="#5E3F28" stroke-width="7"/>');
    for (i = 0; i < 7; i++) { var on = ans || seen[i]; if (on) { s += '<path d="M' + (X(i) - 22) + " 290V" + Y(L.d[i]) + "h44V290Z" + '" fill="#A58B5E"/><path d="M' + (X(i) - 22) + " " + Y(L.d[i]) + 'h44" stroke="#6B5530" stroke-width="4"/>' + (L.bad === i ? '<path d="M' + (X(i) - 14) + " 290V" + (Y(5) + 5) + "l8 -6 8 5 9 -4 5 8V290Z" + '" fill="#6B4A2C" stroke="' + INK + '" stroke-width="2"/>' : "") + '<path d="M' + X(i) + " " + wl + "V" + (Y(L.d[i]) - 9) + '" stroke="#fff" stroke-width="2.500"/><path d="M' + (X(i) - 5) + " " + (Y(L.d[i]) - 12) + 'h10l3 9h-16z" fill="' + INK + '"/><rect x="' + (X(i) - 19) + '" y="' + (wl + 22) + '" width="38" height="21" rx="5" fill="#fff"/><text x="' + X(i) + '" y="' + (wl + 38) + '" text-anchor="middle" ' + F + ' font-size="15" font-weight="700" fill="' + INK + '">' + L.d[i] + "</text>"; } else s += '<text x="' + X(i) + '" y="' + (wl + 104) + '" text-anchor="middle" ' + F + ' font-size="26" font-weight="700" fill="#fff" opacity=".85">?</text>'; }
    var py = L.deck > 60 ? wl - dk : wl - dk; s += '<g transform="translate(42 ' + (py - 4) + ') scale(.62)">' + (L.deck > 60 ? "" : poly([[-5, -44], [-6, -22], [-6, 0]], 11, P[1].skin) + poly([[6, -44], [7, -22], [7, 0]], 11, P[1].skin) + '<path d="M-13 -60h26l1 24h-12l-2 -8 -2 8h-12z" fill="' + P[1].trunks + '"/><rect x="-14" y="-92" width="28" height="38" rx="10" fill="' + P[1].shirt + '" stroke="' + INK + '" stroke-width="2"/>' + poly([[14, -84], [20, -66], [18, -48]], 8, P[1].skin) + '<circle cy="-106" r="13" fill="' + P[1].skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M-13 -107A13 13 0 0 1 13 -107Z" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>') + "</g>";
    s += '<path d="M0 ' + wl + 'H400" stroke="#fff" stroke-width="3"/><text x="394" y="22" text-anchor="end" ' + F + ' font-size="15" font-weight="700" fill="' + INK + '">Height above water: ' + (L.deck > 60 ? "7 ft" : L.deck + " in") + "</text>"; if (!L.clear) s += '<text x="394" y="42" text-anchor="end" ' + F + ' font-size="15" fill="' + INK + '">Murky, moving water</text>'; return s + "</svg>";
  }
  SS.add("sw-dive", SS.custom({
    title: "Is it deep enough?", kind: "Investigate", intro: "Six places to get in, and you can’t see the bottom of any of them from here. You can lower a weighted line at up to five of the seven question marks. Then decide: headfirst, feet first, or nobody goes in. One careful Scout can stop a bad accident.",
    note: "Scouting’s rule for headfirst dives: clear, open water at least 7 feet deep, from no higher than 40 inches, unless your state, city or community is stricter. Many experts want more depth than that. In real life an adult in charge makes this call, with you helping.",
    mount: function (body, api) {
      var n = 0, seen, left, right = 0, care = 0, d = SS.dots(DV.length), head = h("p.pl-nodeh"), tale = h("p.pl-story"), count = h("p.pl-count", { "aria-live": "polite" }), scene = h("div.pl-scene"), pic = SS.svg(""), fb = SS.feedback(), ch = h("div.pl-choices"), act = h("p.pl-actions"), firstTry;
      scene.appendChild(pic); [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { scene.appendChild(h("button.pl-hot", { type: "button", "data-i": i, "aria-label": "Measure the depth about " + (i + 1) * 3 + " feet out", style: { left: (70 + i * 44) / 4 + "%", top: "38%", width: "11%", height: "60%", borderRadius: "8px" }, onclick: function () { if (seen[i] || !left) return; seen[i] = 1; left--; draw(); say(i); } })); });
      function say(i) { count.textContent = (i == null ? "" : "About " + (i + 1) * 3 + " feet out: " + DV[n].d[i] + " feet deep" + (DV[n].bad === i ? ", and the weight lands on wood" : "") + ". ") + (left ? left + (left === 1 ? " drop left." : " drops left.") : "No drops left. Time to decide."); [].forEach.call(ch.children, function (b) { b.disabled = left > 3; }); }
      function draw(all) { pic.innerHTML = divArt(DV[n], seen, all); }
      function begin() { seen = {}; left = 5; firstTry = true; d.now(n); head.textContent = DV[n].name; tale.textContent = DV[n].x; fb.reset(); SS.clear(act); SS.clear(ch); [["dive", "Headfirst is OK here, one at a time, with the adult in charge watching"], ["feet", "Swimming is OK, but feet first only"], ["none", "Nobody goes in from here. Tell the adult in charge why"]].forEach(function (a) { var b = h("button.pl-choice", { type: "button", "data-a": a[0], onclick: function () { choose(a[0], b); } }, a[1]); ch.appendChild(b); }); [].forEach.call(scene.querySelectorAll("button"), function (b) { b.disabled = false; }); draw(); say(); }
      function choose(a, b) {
        var L = DV[n]; if (a !== L.a) { firstTry = false; b.classList.add("no"); b.disabled = true; fb.say(false, a === "dive" ? "A headfirst dive here could break someone’s neck. " + (L.bad != null && !seen[L.bad] ? "You haven’t measured everywhere a diver could go." : "Look again at the depth, the water, the height and any posted rule.") : a === "none" ? "That’s a careful answer, and nobody would be hurt by it. But there’s a safe way to use this spot. Which rules does it meet?" : L.a === "none" ? "Feet first is better than headfirst, but something here can still hurt a jumper." : "Safe, but more careful than it has to be. Check it against the rules again."); return; }
        if (firstTry) right++; d.mark(n, firstTry); b.classList.add("ok"); [].forEach.call(ch.children, function (x) { x.disabled = true; }); [].forEach.call(scene.querySelectorAll("button"), function (x) { x.disabled = true; }); draw(true); fb.say(true, L.why); SS.clear(act);
        act.appendChild(SS.btn(n < DV.length - 1 ? "Next place" : "See how you did", function () { n++; if (n < DV.length) begin(); else { SS.clear(body); api.finish(right, DV.length, h("p", "Depth, clear water, open bottom, height, and the local rule. Miss any one of the five and you don’t dive. When you aren’t sure, go feet first, or don’t go.")); } })); act.firstChild.focus({ preventScroll: true });
      }
      [d, head, tale, count, scene, ch, fb, act].forEach(function (x) { body.appendChild(x); }); count.style.marginTop = "8px"; ch.style.marginTop = "12px"; begin();
    },
    selftest: function (host, assert) {
      function b(re) { [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent); })[0].click(); }
      assert(host.querySelector('[data-a="dive"]').disabled, "measure first"); DV.forEach(function (L, i) { [0, 2, 4].forEach(function (k) { host.querySelector('[data-i="' + k + '"]').click(); }); if (i === 1) { host.querySelector('[data-a="dive"]').click(); assert(/break someone/.test(host.textContent), "warns"); } host.querySelector('[data-a="' + L.a + '"]').click(); b(/Next place|See how/); }); assert(host.querySelector(".pl-end") && SS.best("sw-dive") === 2, "one slip is two stars");
      b(/Play again/); DV.forEach(function (L) { [0, 2].forEach(function (k) { host.querySelector('[data-i="' + k + '"]').click(); }); host.querySelector('[data-a="' + L.a + '"]').click(); b(/Next place|See how/); }); assert(SS.best("sw-dive") === 3, "dive three stars"); assert(["dive", "feet", "none"].every(function (a) { return DV.filter(function (L) { return L.a === a; }).length === 2; }), "answers balanced");
    }
  }));

  // ---------- Set up the lake ----------
  SS.add("sw-lake", SS.place({
    title: "Open the waterfront", intro: "Troop 88 has 24 people who want to swim at Loon Lake, which no one in the troop has seen before. The adult in charge has checked health forms and measured everything. Help them set up. More than one plan works.", go: "Blow the whistle",
    slots: [
      { id: "shal", label: "Shallows", hint: "0 to 3 ft, sandy, clear" }, { id: "mid", label: "Middle", hint: "3 to 6 ft, clear, no drop-off" }, { id: "deep", label: "Deep, by the dock", hint: "8 to 11 ft, clear, dock 16 in high" },
      { id: "cove", label: "North cove", hint: "14 ft in places, too cloudy to see your feet" }, { id: "tower", label: "End of the dock, up on the platform", hint: "Sees all of the water. Holds one", cap: 1 }, { id: "tent", label: "Shade tent", hint: "Cool, 40 yards back, no view of the cove or dock" }],
    cards: [
      { id: "non", t: "6 nonswimmers", hint: "Passed neither test" }, { id: "beg", t: "8 beginners", hint: "Passed the beginner test" }, { id: "swi", t: "10 swimmers", hint: "Passed the swimmer test this year" },
      { id: "look", t: "Lookout: Coach Adeyemi", hint: "Loud voice, watches everything" }, { id: "r1", t: "Rescuer: Solveig", hint: "Has a reaching pole" }, { id: "r2", t: "Rescuer: Kai", hint: "Has a ring buoy and line" }, { id: "r3", t: "Rescuer: Nadia", hint: "Has a rescue tube" },
      { id: "dive", t: "Headfirst dive practice", hint: "Requirement 8, one at a time" }, { id: "ring", t: "Diving for rings", hint: "Requirement 7, surface dives" }, { id: "rest", t: "Water jugs and sunscreen", hint: "For buddy-check breaks" }],
    check: function (a) {
      var res = [a.r1, a.r2, a.r3], wet = res.filter(function (x) { return x === "shal" || x === "mid" || x === "deep" || x === "tower"; }), low = res.some(function (x) { return x === "shal" || x === "mid"; }), hi = res.some(function (x) { return x === "deep"; });
      return [
        { ok: a.non === "shal", t: "<strong>1:05, first splash.</strong> " + (a.non === "shal" ? "The nonswimmers are waist deep with sand underfoot." : a.non === "tent" ? "The nonswimmers are stuck in the tent. They came to learn, and there’s a safe spot for them." : a.non ? "A nonswimmer steps back and the bottom is gone. Their area is no deeper than waist to chest." : "Nobody told the nonswimmers where to go, so they wander.") },
        { ok: a.beg === "mid" || a.beg === "shal", t: "<strong>1:10, beginners.</strong> " + (a.beg === "mid" ? "Water from standing depth to just over their heads. A good place to improve." : a.beg === "shal" ? "Allowed, and safe, though they’ll want more depth to practice in." : a.beg === "deep" ? "They can swim 50 feet, not 50 yards. Water 8 to 11 feet deep is for swimmers." : "They need a clear area no deeper than just over their heads.") },
        { ok: a.swi === "deep" || a.swi === "mid", t: "<strong>1:15, swimmers.</strong> " + (a.swi === "deep" ? "Under the 12-foot limit for clear water, with room to swim." : a.swi === "mid" ? "Fine. It’s crowded, but it’s safe." : a.swi === "cove" ? "Cloudy water is limited to 8 feet, and this goes to 14. If someone sank here, nobody would see." : "They have no deep water to swim in.") },
        { ok: a.look === "tower", t: "<strong>1:20, a buddy drifts off alone.</strong> " + (a.look === "tower" ? "Coach Adeyemi spots it in seconds and calls a buddy check." : "Nobody sees it for four minutes. The lookout has to see and hear everyone, all the time.") },
        { ok: wet.length === 3, t: "<strong>1:25, counting rescuers.</strong> " + (wet.length === 3 ? "Three rescuers for 24 people. The rule is at least two, and one for every 10." : "Only " + wet.length + (wet.length === 1 ? " is" : " are") + " in a place where they can help. With 24 people, one for every 10 means you need three.") },
        { ok: low && hi, t: "<strong>1:35, two swimmers in trouble at once,</strong> one by the dock and one near the beach. " + (low && hi ? "There’s a rescuer close to each of them." : "All your rescuers are at one end. Someone has a long run to make.") },
        { ok: a.dive === "deep", t: "<strong>1:45, dive practice.</strong> " + (a.dive === "deep" ? "Clear water over 7 feet, and a dock under 40 inches high. Rope off a corner so nobody swims under the divers." : a.dive ? "Stop! Headfirst dives need clear, open water at least 7 feet deep." : "No spot was chosen, so somebody picks one without asking.") },
        { ok: a.ring === "deep", t: "<strong>1:50, diving for rings.</strong> " + (a.ring === "deep" ? "Over their heads, about 10 feet at most, and clear all the way down." : a.ring === "cove" ? "Underwater swimming isn’t allowed in water this cloudy." : "Requirement 7 needs water over your head, but no more than 10 feet deep.") },
        { ok: a.rest === "tent" || a.rest === "shal", t: "<strong>2:00, break time.</strong> " + (a.rest === "tent" || a.rest === "shal" ? "Everybody drinks and puts on more sunscreen. You can get dehydrated in the water, too." : "Nobody can find the water jugs. Two Scouts have headaches.") }];
    },
    sol: { non: "shal", beg: "mid", swi: "deep", look: "tower", r1: "shal", r2: "deep", r3: "mid", dive: "deep", ring: "deep", rest: "tent" },
    after: "<p><strong>2:20: thunder.</strong> Everyone out, right now. You wait until 30 minutes after the last flash or rumble. A good plan on paper still has to change when the sky does.</p>"
  }));

  // ---------- How much do you weigh in the water? ----------
  var WT = [{ who: "Rosa, 14, three weeks after knee surgery", goal: "The physical therapist wants Rosa to practice walking with about half of full weight on the legs.", ok: [45, 57], tip: "At waist depth, water holds up about half of Rosa.", lo: "That’s still a lot of weight on a healing knee.", hi: "Too light now. Rosa needs some weight on that leg so it can get stronger." },
    { who: "Chidi, 71, sore hips from arthritis", goal: "Walking hurts. Chidi wants a real workout with almost no load on the hips.", ok: [82, 100], tip: "At neck depth, water holds up about 90 percent of Chidi, who can push hard against the water without pounding sore hips.", lo: "Those hips are still carrying too much. Keep going.", hi: "" },
    { who: "Coach Lin, 45, wants stronger bones", goal: "Their doctor says bones need weight-bearing exercise, so most of their weight should stay on their legs.", ok: [0, 32], tip: "Knee-deep or on land. Swimming is a great workout for heart and lungs, but walking, dancing and jumping load your bones more. Lots of swimmers do both.", lo: "", hi: "Water is holding up too much of Lin. Bones get stronger by carrying a load." }];
  function offload(dep) { return dep <= 28 ? dep / 28 * 30 : dep <= 58 ? 30 + (dep - 28) / 30 * 20 : 50 + (Math.min(dep, 86) - 58) / 28 * 40; }
  function wtArt(dep, i) {
    var y0 = 262, H = 218, wl = y0 - dep / 100 * H, c = P[[0, 1, 2][i]], load = 100 - offload(dep); var g = function (f) { return y0 - f * H; };
    return '<svg viewBox="0 0 360 300" role="img" aria-label="Water ' + (dep < 3 ? "is off" : "to " + where(dep)) + ", legs carry " + Math.round(load) + ' percent of body weight"><rect width="360" height="300" fill="#EEF5FA"/><rect y="' + y0 + '" width="360" height="38" fill="#C9D3DA"/>' + poly([[108, g(0.5)], [104, g(0.28)], [102, g(0.03)]], 19, c.skin) + poly([[134, g(0.5)], [138, g(0.28)], [140, g(0.03)]], 19, c.skin) + poly([[100, g(0.02)], [92, g(0.02)]], 10, c.skin) + poly([[142, g(0.02)], [150, g(0.02)]], 10, c.skin) +
      poly([[98, g(0.78)], [82, g(0.62)], [80, g(0.47)]], 13, c.skin) + poly([[144, g(0.78)], [160, g(0.62)], [162, g(0.47)]], 13, c.skin) + '<path d="M96 ' + g(0.82) + "Q121 " + g(0.87) + " 146 " + g(0.82) + "L142 " + g(0.52) + "H100Z" + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2"/><path d="M99 ' + g(0.56) + "H143L149 " + g(0.38) + "H127L121 " + g(0.46) + "L115 " + g(0.38) + "H93Z" + '" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="114" y="' + g(0.88) + '" width="14" height="16" fill="' + c.skin + '"/><circle cx="121" cy="' + g(0.94) + '" r="17" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2"/><path d="M104 ' + g(0.95) + "A17 17 0 0 1 138 " + g(0.95) + "Q121 " + g(0.99) + " 104 " + g(0.95) + 'Z" fill="' + (i === 1 ? "#C9C5BC" : "#2B2420") + '"/><circle cx="115" cy="' + g(0.935) + '" r="1.800"/><circle cx="127" cy="' + g(0.935) + '" r="1.800"/><path d="M115 ' + g(0.905) + 'q6 5 12 0" stroke="#7A2E22" stroke-width="2" fill="none"/>' +
      (dep > 2 ? '<rect y="' + wl + '" width="230" height="' + (y0 - wl) + '" fill="#3E8DBE" opacity=".42"/><path d="M0 ' + wl + 'H230" stroke="#fff" stroke-width="4"/>' : "") + '<path d="M230 24V' + y0 + '" stroke="#8FA3B0" stroke-width="5"/><g ' + F + ' fill="' + INK + '"><text x="244" y="46" font-size="15" font-weight="700">Legs carry</text><text x="244" y="82" font-size="33" font-weight="700" fill="#17406B">' + Math.round(load) + '%</text><text x="244" y="146" font-size="15" font-weight="700">Water carries</text><text x="244" y="182" font-size="33" font-weight="700" fill="#1E6B45">' + Math.round(100 - load) + '%</text></g></svg>';
  }
  function where(v) { return v < 3 ? "dry land" : v < 18 ? "the shins" : v < 38 ? "the knees" : v < 50 ? "the thighs" : v < 66 ? "the waist" : v < 80 ? "the chest" : "the neck"; }
  SS.add("sw-weight", SS.custom({
    title: "How much do you weigh in the water?", kind: "Try it", intro: "Water pushes up on you, so the deeper you stand, the less your legs carry. That’s one reason therapists love pools. Raise and lower the water to find the right depth for three different people.",
    note: "The knee, waist and neck figures come from a medical review, and the game fills in between them. They’re averages. A real plan comes from a doctor or physical therapist.",
    mount: function (body, api) {
      var n = 0, dep = 40, tries = 0, d = SS.dots(3), head = h("p.pl-nodeh"), tale = h("p.pl-story"), art = SS.svg(""), fb = SS.feedback(), act = h("p.pl-actions"), sl = SS.slider("Water level", 0, 86, 1, 40, function (v) { return v < 3 ? "dry land" : "up to " + where(v); }, function (v) { dep = v; draw(); }), go = SS.btn("Try this depth", test);
      function draw() { art.innerHTML = wtArt(dep, n); }
      function begin() { d.now(n); head.textContent = WT[n].who; tale.textContent = WT[n].goal; fb.reset(); SS.clear(act); act.appendChild(go); draw(); }
      function test() { tries++; var w = WT[n], o = offload(dep), ok = o >= w.ok[0] && o <= w.ok[1]; fb.say(ok, ok ? w.tip : o < w.ok[0] ? w.lo : w.hi); if (!ok) return; d.mark(n, true); SS.clear(act); act.appendChild(SS.btn(n < 2 ? "Next person" : "See how you did", function () { n++; if (n < 3) begin(); else { SS.clear(body); api.finish(tries <= 4 ? 1 : tries <= 6 ? 0.7 : 0.3, 1, h("p", "Water holds you up, pushes back when you move, and cools you down. But it can’t do everything, which is why one of your three people is better off on land some of the time."), "Right depth for the right person."); } })); act.firstChild.focus({ preventScroll: true }); }
      api._x = function (v) { dep = v; draw(); }; [d, head, tale].forEach(function (x) { body.appendChild(x); }); body.appendChild(h("div.pl-panel", h("div", art), h("div", sl, act, fb))); begin();
    },
    selftest: function (host, assert, api) {
      function b(re) { [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent); })[0].click(); } assert(Math.round(offload(28)) === 30 && Math.round(offload(58)) === 50 && Math.round(offload(86)) === 90, "review figures");
      function run(L) { L.forEach(function (v) { api._x(v); b(/Try this depth/); }); b(/Next person|See how/); } run([10, 20, 30, 86, 58]); run([20, 86]); run([60, 80, 10]); assert(host.querySelector(".pl-end") && SS.best("sw-weight") < 3, "guessing is not three stars"); b(/Play again/); run([58]); run([86]); run([10]); assert(SS.best("sw-weight") === 3, "weight three stars");
    }
  }));

  // ---------- 7: three ways down ----------
  var DOWN = { skin: "#8A5A3B", shirt: "#1F6B45", trunks: "#17406B", cap: "#F2B632" }, PIKE = { skin: "#E0AC7E", shirt: "#7A4E8E", trunks: "#22303A", cap: "#fff" }, TUCK = { skin: "#6B4329", shirt: "#B4531A", trunks: "#17406B", cap: "#9CD0C8" };
  /* one swimmer. Local x runs from hip to head, then the whole figure is turned by rot. o: {x, y, rot, legs:[knee, ankle, toe], arms:[elbow, hand], arms2, face} */
  function diver(o, c) {
    var L = o.legs || [[-40, 5], [-78, 4], [-92, 6]], K = o.legs2 || L.map(function (q) { return [q[0], -q[1]]; }), far = shade(c.skin), A = o.arms, B = o.arms2 || A;
    return '<g transform="translate(' + o.x + " " + o.y + ") rotate(" + o.rot + ') scale(.62)">' + leg([0, -3], K[0], K[1], K[2], far) + arm([70, -4], B[0], B[1], far) + poly([[72, 0], [88, 0]], 11, c.skin) + leg([0, 3], L[0], L[1], L[2], c.skin) + poly([[4, 0], [70, 0]], 27, c.shirt) + '<path d="M4 -15.500H20V15.500H4A15.500 15.500 0 0 1 4 -15.500Z" fill="' + c.trunks + '" stroke="' + INK + '" stroke-width="1.5"/>' + poly([[2, 2], [L[0][0] * 0.55, L[0][1] * 0.55 + 1]], 16, c.trunks) + head(98, 0, o.face == null ? 90 : o.face, false, c, "") + arm([70, 3], A[0], A[1], c.skin) + "</g>";
  }
  function pool(inner, over) {
    return SS.scene('<rect width="360" height="84" fill="#E4F1F9"/><rect y="84" width="360" height="170" fill="#8CC3E2"/><path d="M0 234q90 -10 180 0t180 -2v24H0z" fill="#C9AE78"/>' + inner + '<rect y="84" width="360" height="160" fill="#3E7CB1" opacity=".18"/><path d="M0 84H360" stroke="#fff" stroke-width="4"/>' + (over || ""), "#E4F1F9");
  }
  function hoop(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="7" fill="none" stroke="#7A2419" stroke-width="8"/><ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="7" fill="none" stroke="#F2B632" stroke-width="5"/>'; }
  /* arrow along a straight "Mx yVy2" or "Mx yHx2" path */
  function flow(d) { var m = /M([\d.]+) ([\d.]+)([VH])([\d.]+)/.exec(d), v = m[3] === "V", x = v ? +m[1] : +m[4], y = v ? +m[4] : +m[2], s = +m[4] > +(v ? m[2] : m[1]) ? 1 : -1; return '<path d="' + d + '" fill="none" stroke="#A6321C" stroke-width="4" stroke-dasharray="7 6"/><path d="' + (v ? "M" + (x - 9) + " " + y + "h18l-9 " + 14 * s : "M" + x + " " + (y - 9) + "v18l" + 14 * s + " -9") + 'z" fill="#A6321C"/>'; }
  var STRAIGHT = [[-40, 3], [-79, 2], [-93, 3]], REACH = [[104, 6], [140, 4]];
  function upAgain(c) { return pool(diver({ x: 180, y: 172, rot: -90, legs: STRAIGHT, arms: [[104, 4], [140, 2]], arms2: [[52, 30], [22, 36]] }, c) + hoop(203, 158) + flow("M112 214V112")); }
  function feetFirst(n) {
    if (n === 0) return pool(hoop(250, 230) + diver({ x: 180, y: 140, rot: -90, legs: [[-38, 14], [-76, 6], [-90, 12]], arms: [[56, 34], [66, 66]], arms2: [[56, -34], [66, -66]] }, DOWN));
    if (n === 1) return pool(hoop(250, 230) + diver({ x: 180, y: 112, rot: -90, legs: STRAIGHT, arms: [[42, 22], [8, 22]], arms2: [[42, -22], [8, -22]] }, DOWN) + flow("M106 128V72"));
    if (n === 2) return pool(hoop(250, 230) + diver({ x: 180, y: 166, rot: -90, legs: STRAIGHT, arms: [[96, 30], [132, 22]], arms2: [[96, -30], [132, -22]] }, DOWN) + flow("M106 118V206"));
    if (n === 3) return pool(hoop(256, 226) + diver({ x: 176, y: 176, rot: 34, legs: [[26, 30], [-6, 44], [-14, 54]], legs2: [[24, 24], [-8, 38], [-16, 48]], arms: [[100, 14], [128, 10]] }, DOWN));
    return upAgain(DOWN);
  }
  function pike(n) {
    if (n === 0) return pool(hoop(236, 230) + diver({ x: 142, y: 94, rot: 0, legs: STRAIGHT, arms: REACH }, PIKE) + flow("M50 124H110"));
    if (n === 1) return pool(hoop(236, 230) + diver({ x: 210, y: 96, rot: 82, legs: [[-5, 40], [-10, 79], [-12, 93]], legs2: [[-8, 40], [-13, 79], [-15, 93]], arms: REACH }, PIKE));
    if (n === 2) return pool(hoop(236, 230) + diver({ x: 216, y: 104, rot: 90, legs: STRAIGHT, arms: REACH }, PIKE) + flow("M150 112V190"));
    if (n === 3) return pool(hoop(250, 230) + diver({ x: 216, y: 150, rot: 84, legs: [[-40, 8], [-78, 12], [-92, 14]], legs2: [[-40, -8], [-78, -6], [-92, -8]], arms: REACH }, PIKE));
    return upAgain(PIKE);
  }
  function tuck(n) {
    if (n === 0) return pool(hoop(236, 230) + diver({ x: 142, y: 94, rot: 0, legs: STRAIGHT, arms: REACH }, TUCK) + flow("M50 124H110"));
    if (n === 1) return pool(hoop(236, 230) + diver({ x: 196, y: 98, rot: 66, legs: [[34, 26], [2, 36], [-8, 46]], legs2: [[32, 20], [0, 30], [-10, 40]], arms: [[92, 24], [120, 14]] }, TUCK) + '<path d="M156 78q-22 40 -2 82" fill="none" stroke="#A6321C" stroke-width="4" stroke-dasharray="7 6"/><path d="M146 160l18 -6 1 18z" fill="#A6321C"/>');
    if (n === 2) return pool(hoop(236, 230) + diver({ x: 206, y: 106, rot: 90, legs: STRAIGHT, arms: REACH }, TUCK) + flow("M140 112V190"));
    return upAgain(TUCK);
  }
  function lab(f, t) { return function (n) { return f(n).replace("</svg>", SS.caption(t[n]) + "</svg>"); }; }
  SS.add("sw-down", SS.rehearse({ title: "Three ways down", kind: "Rehearsal", intro: "Go under feetfirst, then headfirst in a pike and a tuck, one move at a time. Say each move out loud. That’s what you’ll do on the deck before you get in.",
    note: "In the water, only under Safe Swim Defense: a qualified adult in charge, a lookout, a buddy watching you, and water you’ve checked. Never alone.", parts: [
    SS.part("Feetfirst", "You’re upright in deep, clear water. There’s a ring on the bottom, 8 feet down.", lab(feetFirst, ["Upright, arms wide, breathing easily", "Kick and press down: you rise", "Drop with toes pointed, palms push up", "Tuck, tip forward, pick it up", "Up with one hand over your head"]), [
      ["Your buddy is watching and nobody’s below you. How do you start?", "One ordinary breath, then a kick and a push down with both hands", "The higher you rise, the more weight you have to sink with.", [["Ten fast, deep breaths, so you have extra oxygen", "Never. That hides the warning to breathe, and people black out underwater."], ["Let all your air out and wait to sink", "You’d go down slowly and have nothing left for the bottom."]], 1],
      ["You’re up to your chest, and you start to drop. What do your arms do?", "Stay at your sides until your head goes under, then sweep up", "Palms up, pushing water toward the surface. That sends you down.", [["Press down again, harder than the first time", "Pressing down lifts you. Now you have to push the other way."], ["Reach for the bottom right away", "Your feet are going first. Reaching down stops the drop."]], 2],
      ["Your ears feel full, and the ring is a few feet away. Now?", "Pinch, blow gently, then tuck, tip forward and pick it up", "If your ears still hurt, leave the ring and come up. It’ll be there next time.", [["Push on, since it’s only a few more feet", "Pressure builds fast in the first few feet. Pain means stop."], ["Shake your head until they pop", "That doesn’t clear them. Pinch your nose and blow gently."]], 3],
      ["Got it. How do you come up?", "Look up, one hand overhead, and swim to the surface", "That hand finds a swimmer, a float or the dock before your head does.", [["Eyes closed, as fast as you can", "You could hit someone, or the bottom of the dock."], ["Stay down and look for a second ring", "One breath, one job. Rest at the top before you go again."]], 4]
    ], ["Say all four moves on the deck", "Do the rise and drop without going to the bottom", "With your counselor watching, bring up a real object"]),
    SS.part("Pike", "Headfirst, with straight legs. You’re floating face down, stretched out.", lab(pike, ["Moving forward, face down", "Bend at the waist, arms point down", "Legs straight up: their weight drives you", "Feet under? Now you may kick", "Up with one hand over your head"]), [
      ["What gets a pike started?", "A breaststroke pull for speed, then a sharp bend at the waist", "The forward speed turns into downward speed.", [["Lift your head and look for the ring", "Your head leads your body. Looking up keeps you on top."], ["Stop, then push your face under", "With no speed, you just float there bent over."]], 1],
      ["Your arms point at the bottom. What about your legs?", "Lift them straight up over your hips", "Legs in the air are heavy, and that weight pushes you down.", [["Kick hard to drive yourself down", "Kicking in the air does nothing but splash."], ["Bend your knees and let them trail", "Bent legs stay low, and you stall just under the surface."]], 2],
      ["You’re sliding down. When do you kick?", "Once both feet are under the water", "Until then, stay stretched and let your legs do the pushing.", [["Right away, to help it along", "Wait for water around your feet, or there’s nothing to push."], ["Never. Kicking uses up air", "A few kicks are fine. You need them for 7c, too."]], 3],
      ["Object in hand, and time to breathe.", "One hand up, look up, and swim to the surface", "Rest until your breathing is easy before the next one.", [["Turn around and go down again at once", "Rest first. Dives with no rest between them are how blackouts happen."], ["Let your breath out all at once and shoot up", "Let it go gently on the way. And keep a hand up."]], 4]
    ], ["Practice the bend and leg lift on a mat", "Do a pike in deep water without the object", "Do it again with the object, and tell your buddy what you felt"]),
    SS.part("Tuck", "Also headfirst, and easier to learn. Pick this one or the pike for 7b.", lab(tuck, ["Moving forward, face down", "Knees to chest, and roll forward", "Legs shoot up straight, and down you go", "Up with one hand over your head"]), [
      ["How does a tuck begin?", "Pull your knees to your chest and roll forward", "You’re a ball for one second, tipping until your head points down.", [["Pull your knees up and sit back", "Now your feet are lowest, and you’re going the wrong way."], ["Throw your head back", "That rolls you onto your back."]], 1],
      ["You’re upside down in a ball. Next?", "Push your legs straight up and reach for the bottom", "Same finish as the pike: straight body, legs overhead.", [["Stay curled up until you reach the bottom", "Curled up, you just hang there. Straighten out and you sink."], ["Kick sideways to turn around", "Point your legs at the sky, then slide down."]], 2],
      ["You’ve got the ring.", "One hand up, look up, swim to the surface, then rest", "Every dive ends the same way: safely at the top.", [["Race your buddy back up", "No races. One of you should be watching from the surface anyway."], ["Hang around down there to show off", "Nobody gets a prize for staying under."]], 3]
    ], ["Do a tuck in deep water with your buddy watching", "Try both headfirst dives, and choose the one you’ll show", "For 7c, add three underwater strokes, and rest between rounds"])
  ] }));
})();
