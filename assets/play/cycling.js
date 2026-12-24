// needs: think.js
/* Activities for Cycling. Streets, speeds, distances, times and people are made up for the games. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D";
  var SKIN = ["#F2C9A5", "#8A5A3B", "#C98F62", "#5E3A26", "#E0AC7E"], HAIR = ["#5B3A1E", "#15100E", "#2A1B14", "#15100E", "#8C4F22"];
  function n1(x) { return Math.round(x * 10) / 10; }
  function rad(d) { return d * Math.PI / 180; }
  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="\'Source Sans 3\', Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size, fill, ink) { var z = size || 15, w = s.length * z * 0.54 + 14; return '<rect x="' + n1(x - w / 2) + '" y="' + n1(y - z - 1) + '" width="' + n1(w) + '" height="' + (z + 9) + '" rx="6" fill="' + (fill || "#fff") + '" stroke="' + INK + '" stroke-width="1.5"/>' + txt(x, y + 2, s, z, "middle", ink); }
  function g(x, y, s, inner, rot) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ")" + (rot ? " rotate(" + n1(rot) + ")" : "") + (s !== 1 ? " scale(" + s + ")" : "") + '">' + inner + "</g>"; }
  function line(pts, col, w, extra) { return '<path d="M' + pts.map(function (p) { return n1(p[0]) + " " + n1(p[1]); }).join("L") + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + "/>"; }
  function rect(x, y, w, hh, fill, rx, extra) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(hh) + '" fill="' + fill + '"' + (rx ? ' rx="' + rx + '"' : "") + (extra || "") + "/>"; }
  function circ(x, y, r, fill, extra) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function svg(w, hh, inner) { return '<svg viewBox="0 0 ' + w + " " + hh + '" aria-hidden="true">' + inner + "</svg>"; }
  /* the joint between two bones; side 1 bends it one way, -1 the other */
  function joint(a, b, l1, l2, side) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 0.01, k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), q = Math.sqrt(Math.max(0, l1 * l1 - k * k)), ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
    return [a[0] + ux * k - uy * q * side, a[1] + uy * k + ux * q * side];
  }
  function wheel(x, y, r, turn, o) {
    var s = circ(x, y, r, "none", ' stroke="' + INK + '" stroke-width="' + (o && o.fat || 5) + '"') + circ(x, y, r - 5, "none", ' stroke="#9AA6AE" stroke-width="2"');
    for (var i = 0; i < 8; i++) { var a = rad(i * 45 + (turn || 0)); s += line([[x, y], [x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5)]], "#9AA6AE", 1.2); }
    return s + circ(x, y, 3.5, "#5A6570");
  }
  /* a bike from the side. Rear axle at 0,0, front axle at 101,0, wheels 34 */
  var BB = [43, 7], CR = 17;
  function saddle(seat) { return [BB[0] - seat * 0.292, BB[1] - seat * 0.956]; }
  function pedal(a, off) { return [BB[0] + Math.cos(rad(a + (off || 0))) * CR, BB[1] + Math.sin(rad(a + (off || 0))) * CR]; }
  function bike(o) {
    o = o || {}; var c = o.col || "#17406B", st = o.seat || 75, s = saddle(st), top = [28.500, -41], hd = [83, -52], hb = [86, -41], bar = [91, -62 + (o.bar || 0)], a = o.crank == null ? 90 : o.crank, p = pedal(a), q = pedal(a, 180);
    var w = o.hide ? "" : wheel(0, 0, 34, o.turn, o) + wheel(101, 0, 34, o.turn, o);
    return w + line([BB, q], "#7A858D", 4) + rect(q[0] - 6, q[1] - 2, 12, 4, INK, 2) +
      '<path d="M0-3L' + (BB[0]) + " " + (BB[1] - 9) + "M0 3L" + BB[0] + " " + (BB[1] + 9) + '" stroke="#5A6570" stroke-width="1.800" stroke-dasharray="3 1.500"/>' +
      line([[0, 0], BB, hb, hd, top, [0, 0]], c, 5) + line([top, BB], c, 5) + line([top, s], "#7A858D", 4) + line([hd, hb, [101, 0]], c, 5) + line([hd, [bar[0] - 7, bar[1] + 1]], "#7A858D", 4) +
      line(o.drop ? [[bar[0] - 6, bar[1]], [bar[0] + 6, bar[1]], [bar[0] + 9, bar[1] + 8], [bar[0] + 1, bar[1] + 14]] : [[bar[0] - 8, bar[1] + 2], [bar[0] + 3, bar[1]]], INK, 5) +
      '<path d="M' + n1(s[0] - 12) + " " + n1(s[1] - 3) + 'q12-4 24 1q-4 5-12 4z" fill="' + INK + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      circ(BB[0], BB[1], 9, "none", ' stroke="#5A6570" stroke-width="3"') + line([BB, p], "#5A6570", 4) + rect(p[0] - 6, p[1] - 2, 12, 4, INK, 2);
  }
  /* head facing right with a helmet; tilt in degrees, + tips it back */
  function headSide(x, y, i, o) {
    o = o || {}; var t = -(o.tilt || 0);
    var tail = i === 1 ? '<path d="M-9 4L-13 19M-6 6L-8 20" stroke="' + HAIR[i] + '" stroke-width="3.600" fill="none" stroke-linecap="round"/>' : i === 4 ? '<path d="M-10 3Q-17 8-15 22" stroke="' + HAIR[i] + '" stroke-width="6" fill="none" stroke-linecap="round"/>' : "";
    return g(x, y, o.s || 1, tail + '<path d="M-4 6L-3 16L6 16L6 8z" fill="' + SKIN[i] + '"/>' + circ(0, 0, 12, SKIN[i]) + '<path d="M11.500 0q4 2 1 4z" fill="' + SKIN[i] + '"/>' + '<path d="M-12 1A12 12 0 0 1 2-12L0-3L-5 0L-6 8Q-12 7-12 1z" fill="' + HAIR[i] + '"/>' + circ(-2, 2, 2.6, SKIN[i], ' stroke="#00000033"') + circ(7, -1, 1.600, INK) + '<path d="M6 6q3 1.500 5-.5" stroke="' + INK + '" stroke-width="1.500" fill="none"/>' +
      (o.bare ? "" : '<g transform="rotate(' + t + ')"><path d="M-14-3Q-15-18 1-18Q13-17 14.500-5Q0-8-14-3z" fill="' + (o.hel || "#F2B632") + '" stroke="' + INK + '" stroke-width="1.600"/><path d="M-6-15q8-2 13 4M-10-10q6-3 12-2" stroke="' + INK + '" stroke-width="1.400" fill="none"/></g>' + '<path d="M7-7L0 5L-8-4M0 5L3 12" stroke="' + INK + '" stroke-width="1.500" fill="none"/>')) ;
  }
  /* rider on that bike */
  function rider(o) {
    o = o || {}; var i = o.i || 0, st = o.seat || 75, s = saddle(st), a = o.crank == null ? 90 : o.crank, hip = o.hip || [s[0] + 3, s[1] - 7], bar = [91, -62 + (o.bar || 0)], sh = o.sh || [hip[0] + 37, hip[1] - 38], leg = o.leg || 48;
    function legOf(p, dark) { var f = [p[0] - 2, p[1] - 5], k = joint(hip, f, leg, leg, -1); return line([hip, k, f], dark ? o.pants2 || "#2B3942" : o.pants || "#3A4A57", 10) + line([[f[0] - 3, f[1] + 1], [f[0] + 9, f[1] + 2]], INK, 6); }
    var el = joint(sh, bar, 25, 25, 1), arm = o.arm || [sh, el, [bar[0] - 1, bar[1]]];
    return legOf(pedal(a, 180), true) + "%BIKE%" + '<path d="M' + n1(hip[0]) + " " + n1(hip[1]) + "L" + n1(sh[0]) + " " + n1(sh[1]) + '" stroke="' + (o.shirt || "#B4531A") + '" stroke-width="19" stroke-linecap="round"/>' + legOf(pedal(a), false) + headSide(sh[0] + 9, sh[1] - 22, i, o.head) + line(arm.slice(0, 2), o.shirt2 || "#8C3F12", 9) + line(arm.slice(1), SKIN[i], 7.500) + circ(arm[2][0], arm[2][1], 4.500, o.glove || SKIN[i]);
  }
  function ride(o) { return rider(o).replace("%BIKE%", bike(o)); }
  /* seen from above, heading up. About 14 wide, 44 long */
  function riderTop(x, y, deg, o) {
    o = o || {}; var i = o.i || 0, sh = o.shirt || "#F2B632", s = "";
    if (o.trike) s += rect(-14, 9, 5, 18, INK, 2) + rect(9, 9, 5, 18, INK, 2) + line([[-12, 18], [12, 18]], "#5A6570", 3) + rect(-2.500, -25, 5, 18, INK, 2);
    else s += rect(-2, -24, 4, 17, INK, 2) + rect(-2, 8, 4, 17, INK, 2);
    s += line([[0, -14], [0, 14]], o.col || "#17406B", 3) + line([[-11, -11], [11, -11]], INK, 3);
    var L = [[-7, -1], [-13, -6], [-10, -11]], R = [[7, -1], [13, -6], [10, -11]];
    if (o.sig === "left") L = [[-7, 0], [-17, -1], [-29, -1]];
    if (o.sig === "right") R = [[7, 0], [17, -1], [29, -1]];
    if (o.sig === "stop") L = [[-7, 0], [-17, 1], [-18, 13]];
    s += line(L, SKIN[i], 5) + line(R, SKIN[i], 5) + '<path d="M-9 0Q0-5 9 0L7 13Q0 16-7 13z" fill="' + sh + '" stroke="' + INK + '" stroke-width="1"/>';
    s += '<g transform="translate(0 -3) rotate(' + (o.look ? -120 : 0) + ')"><ellipse rx="6.500" ry="8" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/><path d="M-2.500-5v9M2.500-5v9" stroke="' + INK + '" stroke-width="1.400"/><path d="M-4-7.500q4-4 8 0z" fill="' + SKIN[i] + '" stroke="' + INK + '"/></g>';
    return g(x, y, o.s || 1, s, deg);
  }
  /* a car from above, heading up. 34 wide, 74 long (or a van) */
  function car(x, y, deg, col, o) {
    o = o || {}; var L = o.van ? 88 : 72, w = o.van ? 38 : 34, t = -L / 2;
    var s = rect(-w / 2, t, w, L, col, o.van ? 5 : 11, ' stroke="' + INK + '" stroke-width="1.600"');
    if (o.van) s += rect(-w / 2 + 4, t + 9, w - 8, 11, "#C7DDE8", 3) + rect(-w / 2 + 3, t + 27, w - 6, L - 32, "#FFFFFF", 3, ' opacity=".28"');
    else s += '<path d="M' + (-w / 2 + 4) + " " + (t + 26) + "q" + (w / 2 - 4) + "-9 " + (w - 8) + ' 0l-3 9h-' + (w - 14) + 'z" fill="#C7DDE8"/>' + rect(-w / 2 + 6, t + 38, w - 12, 15, "#00000022", 4) + rect(-w / 2 + 6, t + 56, w - 12, 6, "#C7DDE8", 2);
    s += rect(-w / 2 + 3, t + 1, 7, 4, "#FFF4C2", 1) + rect(w / 2 - 10, t + 1, 7, 4, "#FFF4C2", 1);
    s += rect(-w / 2 + 3, -t - 5, 8, 4, o.brake ? "#FF3B1F" : "#8C2A1A", 1) + rect(w / 2 - 11, -t - 5, 8, 4, o.brake ? "#FF3B1F" : "#8C2A1A", 1);
    if (o.brake) s += '<path d="M' + (-w / 2 + 2) + " " + (-t + 5) + "v12M" + (w / 2 - 2) + " " + (-t + 5) + 'v12" stroke="' + INK + '" stroke-width="3" opacity=".5"/>';
    if (o.sig) { var k = o.sig === "right" ? 1 : -1; s += circ(k * (w / 2 - 2), t + 4, 5, "#F28C1E", ' stroke="' + INK + '"') + circ(k * (w / 2 - 2), -t - 4, 5, "#F28C1E", ' stroke="' + INK + '"'); }
    if (o.who != null) s += circ(-w / 4 + 1, t + 41, 5.500, HAIR[o.who], "") + circ(-w / 4 + 1, t + 39, 4, SKIN[o.who]);
    if (o.door) s += '<path d="M' + (-w / 2) + " " + (t + 30) + "L" + (-w / 2 - 25) + " " + (t + 46) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M' + (-w / 2) + " " + (t + 30) + "L" + (-w / 2 - 25) + " " + (t + 46) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>';
    return g(x, y, o.s || 1, s, deg);
  }
  SS.bikeArt = { ink: INK, skin: SKIN, txt: txt, tag: tag, g: g, line: line, rect: rect, circ: circ, bike: bike, headSide: headSide, ride: ride, riderTop: riderTop, car: car }; // shared with practice-rides.js
  function bang(x, y) { return '<path d="M' + x + " " + (y - 17) + 'l16 28h-32z" fill="#F2B632" stroke="' + INK + '" stroke-width="2.500" stroke-linejoin="round"/>' + txt(x, y + 7, "!", 19); }
  // ---------- 1. ride the street ----------
  /* Seen from above, riding up the picture. Positions: 0 right-hand strip, 1 right third, 2 middle, 3 left third.
     Each stretch has a car behind: 1 close, 2 a few lengths back, 3 far back, 0 nobody. "fast" cars don't let you in. */
  var PX = [312, 270, 243, 215], PN = ["Bike lane or edge strip", "Right third of the lane", "Middle of the lane", "Left third of the lane"], PS = ["strip", "right third", "middle", "left third"];
  var RIDES = [
    { name: "Maple Street", goal: "the school, which is on a side street to the left", text: "A two-lane street with a 25 mph limit. One lane each way, 11 feet wide, so a car and a bike don’t fit side by side. You’re headed to the school with Priya.",
      st: [
        { see: "The road is clear at first. The strip by the curb has a storm grate, broken glass and wet leaves in it.", strip: "gutter", behind: 2, best: [1, 2],
          bad: { 0: "The glass crunches, and your wheel skips on the grate. The gutter collects everything that punctures tires." }, ok: "You’re riding a straight line where the road is clean and drivers can see you." },
        { see: "Parked cars start just past the next stretch. An open car door reaches 3 feet or more, right into the right third of this lane.", strip: "gutter", behind: 3, best: [1, 2], ok: "Now is a good moment to get set, before the parked cars, not beside them." },
        { see: "A row of parked cars. There’s a head in the driver’s seat of the blue one.", strip: "parked", behind: 1, best: [2, 3], door: true,
          bad: { 1: "The blue car’s door swings open right in front of you. You stop with your nose at the window. That’s the door zone.", 0: "You try to squeeze in where the cars are parked, and the blue car’s door opens on you." }, ok: "The blue door swings open and misses you by a yard. You never had to swerve." },
        { see: "One parking space is empty. A driver is close behind you, and following patiently.", strip: "gap", behind: 1, best: [2, 3],
          bad: { 0: "You duck into the empty space to be polite. Now you’re hidden, and the next parked car is right in front of you.", 1: "You’re back within reach of the doors. None opens this time." }, soft: [1], ok: "You hold a steady line past the gap. The driver knows just where you’ll be." },
        { see: "A driveway comes out from behind a tall hedge on the right. The nose of a green car is showing.", strip: "hedge", behind: 1, best: [2, 3], pull: true,
          bad: { 0: "The green car rolls out across the strip. That driver couldn’t see you past the hedge.", 1: "The green car creeps out and stops hard a few feet from your wheel. You were hard to see until late." }, ok: "The green car’s driver spots you early, in the middle of the lane, and waits." },
        { see: "The road widens. A new lane starts on the right with an arrow and the words RIGHT LANE MUST TURN RIGHT. You’re going straight. The car behind has its right blinker on.", strip: "turn", behind: 1, blink: "right", best: [2, 1], bad: { 0: "The driver behind thinks you’re turning right too, and pulls up beside you.", 3: "You’re so far left that a driver behind can’t tell if you’re turning left." }, soft: [3], ok: "You stay in the lane that goes where you’re going. The turning car slips into the right lane behind you." },
        { see: "The light is green. You’re riding straight through. The red car in the right-turn lane is turning.", strip: "cross", behind: 0, turner: true, best: [2, 1], bad: { 0: "You go straight from the turn-only lane, and the red car turns right across your front wheel. Everybody brakes.", 3: "You wobble through, half in the left-turn spot. An oncoming driver starts to go, then stops." }, soft: [3], ok: "You go straight through. The red car turns right beside you, and your paths never cross." },
        { see: "Oak Street, your left turn, is two stretches ahead. It’s time to think about moving over.", strip: "gutter", behind: 1, fast: true, best: [1, 2], ok: "A pickup hurries by. You held your line, so nothing happened." },
        { see: "Oak Street is one stretch ahead. The road behind sounds quieter.", strip: "gutter", behind: 3, best: [1, 2, 3], ok: "You’re set for the turn, one way or the other." },
        { see: "Oak Street. The light is green. A gray car is coming the other way, going straight, and it isn’t slowing.", strip: "cross", behind: 2, left: true, onc: true }
      ] },
    { name: "Station Road", goal: "the library, across the tracks and to the left", text: "A busy road with a 35 mph limit and a bike lane on the right. Traffic is steady. You’re headed to the library with Mateo, who is riding a trike.",
      st: [
        { see: "The bike lane is clean, wide and empty. Cars pass on your left.", strip: "bike", behind: 1, best: [0], bad: { 2: "It’s legal in many states, but there’s a good bike lane right here, and drivers stack up behind you.", 3: "You’re holding up the whole road, and drivers can’t tell why.", 1: "You’re half in and half out of the bike lane. Drivers can’t tell what you want." }, soft: [1, 2, 3], ok: "The bike lane is doing its job." },
        { see: "Far ahead, a delivery van is parked in the bike lane. You’ll have to leave the lane to get past it.", strip: "bike", behind: 1, fast: true, best: [0], bad: {}, ok: "You saw the van early, and you let the fast car go by before you moved." },
        { see: "The van is one stretch away. Its hazard lights are blinking.", strip: "bike", behind: 3, best: [2, 1, 3], bad: { 0: "You’re still in the bike lane, and now the van fills it. Your next move has to be a sudden one." }, soft: [0], ok: "You’ve moved over early, in one smooth move, with room behind you." },
        { see: "You’re beside the van. The driver’s door is on your side.", strip: "van", behind: 2, best: [2, 3], bad: { 0: "The van blocks the lane. You have to stop behind it and wait for a gap.", 1: "The van door slides open. You clip your handlebar on a box and wobble. Leave the width of a door." }, ok: "The van door slides open, and there’s nobody in its way." },
        { see: "Past the van, there’s a pothole in the right third of the car lane. The bike lane is open again.", strip: "bike", behind: 2, hole: true, best: [0], bad: { 1: "Your front wheel drops into the pothole with a bang.", 2: "You’re past the van, but still holding up the car lane, and the pothole goes by under your elbow.", 3: "You’re past the van, but still holding up the car lane." }, soft: [2, 3], ok: "You’re in the bike lane again, clear of the pothole and out of the cars’ way." },
        { see: "A big truck is stopped at the next corner with its right blinker on. The bike lane runs up along its right side.", strip: "truck", behind: 1, truck: true, best: [0, 1, 2], needSlow: true, fastbad: "You roll up along the truck’s right side just as it starts to turn. The driver can’t see you there at all. You throw yourself onto the sidewalk.", ok: "You wait behind the truck where its mirrors can find you. It turns right, and the way is clear." },
        { see: "Railroad tracks ahead, and they cross the road on a slant. The lights are off, the gates are up, and you hear no train. The road behind you is getting quieter.", strip: "bike", behind: 3, best: [2, 1, 3, 0], ok: "You used the quiet stretch to think about your line across the tracks." },
        { see: "The tracks. The rails run from the far left to the near right, on a slant. The groove beside each rail is about as wide as a tire.", strip: "rail", behind: 0, rail: true },
        { see: "The library is on the next street to the left. Traffic is thick and fast, with no gap behind you. The light is green.", strip: "cross", behind: 1, fast: true, left: true, onc: true, heavy: true }
      ] }
  ];
  /* What happens on one stretch. s = stretch, p = position before, c = {pos, look, sig, slow, how} */
  function judge(s, p, c) {
    var L = [], pts = 0; /* pts lost */
    function hit(n, t) { pts += n; L.push({ lv: n >= 12 ? "bad" : n > 0 ? "warn" : "ok", t: t }); }
    var left = c.pos > p, right = c.pos < p, close = s.behind === 1;
    if (left) {
      if (!c.look) hit(close ? 20 : 8, close ? "You moved left without looking, and there was a car right there. The driver brakes hard and honks." : "You moved left without looking. Nobody was close this time, but you didn’t know that.");
      else if (close && s.fast) hit(16, "You looked, saw a fast car close behind, and moved anyway. It has to brake hard. When the gap isn’t there, wait for the next one.");
      else if (c.sig !== "left") hit(close ? 12 : 5, close ? "You looked, but gave no signal. The driver behind you is surprised and has to brake." : "You looked first, which is good. A left signal would have told the drivers behind you why you’re moving.");
      else hit(0, close ? "You look and signal. The driver behind you eases off and leaves you a space. You move over smoothly." : "You look, signal and move over smoothly. Nobody has to guess.");
    }
    if (right && !s.left && !s.rail) { if (!c.look && s.strip === "bike") hit(4, "You slid right without a shoulder check. Another cyclist could have been coming up on that side."); }
    if (!left && c.sig === "left" && !s.left) hit(4, "You signaled left, then stayed put. The driver behind you is still wondering.");
    if (c.sig === "right" && !right && !s.left) hit(6, "You signaled right without turning. The next driver thinks you’re about to turn off.");
    if (s.rail) {
      if (c.how === "walk") hit(0, "You stop, get off, look both ways and walk across, stepping over the rails. It costs a few seconds, and it always works. In the rain, it’s the best choice.");
      else if (c.how === "square" && c.pos >= 2) { if (!c.slow) hit(8, "Your line was good, but you were moving fast. The bike hopped on the second rail."); else hit(0, "You start from the left part of the lane, slow down and swing right, so your wheels meet both rails almost square. Bump, bump, done."); }
      else if (c.how === "square") hit(12, "You wanted to cross the rails square, but you were too close to the right edge to swing. Your wheel skids along the rail. Set up farther left, after looking back.");
      else hit(18, "You ride straight on. The rails are on a slant, so your front wheel drops into the groove and the bike stops without you. Bruised knee, bent rim.");
    } else if (s.left) {
      if (c.how === "corner") {
        if (c.pos >= 3) hit(12, "You went straight across from the left side of the lane. Drivers behind you expected a left turn.");
        else hit(0, "You ride straight across, stop at the far corner, turn the bike and wait for that street’s green. Two simple crossings instead of one hard one.");
      } else {
        if (c.pos < 3) hit(20, "You turn left from the right side of the lane, across the car that was beside you. That’s one of the most dangerous moves on a bike.");
        else if (p < 3 && s.heavy) hit(4, "And from there you still had to cross the oncoming lane.");
        if (c.sig !== "left") hit(6, "No left signal, so nobody knew you were turning.");
        if (!c.slow) hit(16, "You swing across in front of the gray car, and it brakes hard. Oncoming traffic goes first.");
        else if (c.pos >= 3) hit(0, "You roll up slowly, wait for the gray car to pass, and turn into the right side of the new street.");
      }
    } else {
      var b = (s.bad || {})[c.pos];
      if (s.needSlow) { if (!c.slow) hit(20, s.fastbad); else hit(0, s.ok); }
      else if (s.best.indexOf(c.pos) < 0) { if (b) hit((s.soft || []).indexOf(c.pos) >= 0 ? 6 : 18, b); else hit(5, "That works, but it isn’t the clearest spot for this stretch."); }
      else hit(0, s.ok);
      if (c.slow && !s.needSlow && s.best.indexOf(c.pos) >= 0 && !s.pull && !s.door) hit(2, "You slowed down when nothing called for it.");
    }
    return { lost: pts, L: L };
  }
  function strip(kind, y, i) {
    var s = "", t = y - 65;
    if (kind === "gutter") s += rect(290, t, 44, 130, "#8E959A") + '<path d="M298 ' + (y - 34) + "h20M298 " + (y - 28) + "h20M298 " + (y - 22) + "h20M298 " + (y - 16) + 'h20" stroke="#33393D" stroke-width="3"/><path d="M304 ' + (y + 20) + "l5 4-6 5zM320 " + (y + 30) + "l6-3-1 7zM312 " + (y + 42) + 'l5 1-4 5z" fill="#DDF0F5" stroke="#5A6570" stroke-width=".8"/><path d="M322 ' + (y - 4) + "q8 2 5 9-8-2-5-9M300 " + (y + 4) + 'q8 1 6 8-8-1-6-8" fill="#A8622B"/>';
    if (kind === "parked" || kind === "gap" || kind === "hedge") s += rect(290, t, 44, 130, "#9AA1A5");
    if (kind === "bike" || kind === "van" || kind === "truck") s += rect(290, t, 44, 130, "#A9C9B4") + line([[290, t], [290, t + 130]], "#fff", 3) + (kind === "bike" ? '<g transform="translate(312 ' + (y - 18) + ')" stroke="#fff" stroke-width="2.500" fill="none"><circle cx="-8" cy="4" r="6"/><circle cx="8" cy="4" r="6"/><path d="M-8 4l5-9h8l3 9M-3-5l4 9h-9M1 4l4-9"/></g>' : "");
    if (kind === "turn") s += rect(290, t, 44, 130, "#7B848A") + line([[290, t + 8], [290, t + 122]], "#fff", 3, ' stroke-dasharray="14 9"') + '<path d="M306 ' + (y + 34) + "v-26q0-8 8-8h8l-6-6M322 " + y + 'l-6 6" stroke="#fff" stroke-width="5" fill="none"/>' + txt(312, y + 52, "ONLY", 14, "middle", "#fff");
    return s;
  }
  function stretch(s, y, R, st, phase, c) {
    /* phase: 0 ahead, 1 you are here and it has happened */
    var t = y - 65, out = strip(s.strip, y);
    if (s.strip === "cross") out += rect(0, t + 8, 400, 104, "#7B848A") + line([[190, t + 60], [190, t + 60]], "#fff", 1) + rect(206, t + 114, 84, 6, "#fff") + [212, 230, 248, 266, 284, 302, 320].map(function (x) { return rect(x, t + 100, 9, 11, "#fff", 0, ' opacity=".55"'); }).join("") + (s.left ? tag(48, t + 34, R === RIDES[0] ? "OAK ST" : "LIBRARY", 14) : "");
    if (s.strip === "rail") {
      out += rect(290, t, 44, 130, "#A9C9B4") + [0, 34].map(function (d) { return line([[60, y - 78 + d], [360, y + 52 + d]], "#4B3A2E", 9) + line([[60, y - 78 + d], [360, y + 52 + d]], "#C9D2D8", 4); }).join("") + g(366, y - 30, 1, '<path d="M0 0v34" stroke="#5A6570" stroke-width="4"/><path d="M-18-14L18 14M-18 14L18-14" stroke="' + INK + '" stroke-width="12"/><path d="M-18-14L18 14M-18 14L18-14" stroke="#fff" stroke-width="8"/>');
    }
    if (s.strip === "parked") out += car(314, y - 28, 0, "#3E7CB1", { s: .82, who: 1, door: phase === 1 }) + car(314, y + 36, 0, "#A9782B", { s: .82 });
    if (s.strip === "gap") out += car(314, y - 40, 0, "#8D5A97", { s: .82 });
    if (s.strip === "hedge") out += car(314, y + 33, 0, "#5A6570", { s: .8 }) + rect(290, y - 44, 110, 46, "#B8B2A2") + rect(338, y - 2, 58, 20, "#2F6B50", 8) + rect(338, y - 64, 58, 20, "#2F6B50", 8) + car(phase && c && c.pos < 2 ? 320 : 366, y - 21, -90, "#4C8B5B", { s: .85, brake: phase && c && c.pos < 2, who: 2 });
    if (s.strip === "van") out += car(311, y - 14, 0, "#C98F3B", { s: .95, van: true, door: phase === 1, sig: "right" });
    if (s.strip === "truck") out += phase && !c ? "" : phase && c.slow ? car(338, y - 78, 55, "#5B6B78", { van: true, s: 1.05, sig: "right" }) : car(246, y - 40, 0, "#5B6B78", { van: true, s: 1.2, sig: "right", brake: true });
    if (s.hole) out += '<ellipse cx="270" cy="' + (y + 4) + '" rx="13" ry="10" fill="#3B4145" stroke="#22272A" stroke-width="3"/>';
    if (s.turner) out += phase ? car(348, y - 18, 50, "#A6321C", { s: .85, sig: "right", brake: c && c.pos === 0 }) : car(313, y + 40, 0, "#A6321C", { s: .82, sig: "right" });
    if (s.onc && !(phase && c && c.slow && c.how === "lane")) out += car(154, phase ? y - 6 : y - 74, 180, "#7A858D", { s: .85, who: 3, brake: phase && c && c.how === "lane" && !c.slow });
    return out;
  }
  SS.add("bk-street", SS.custom({
    title: "Ride the street", kind: "Street simulation", intro: "Two rides, seen from above. Before each stretch, choose where to ride, whether to look back, what to signal and how fast to go. The drivers act on what you do.",
    note: "Nothing moves until you say so. The streets, the drivers and the scores are made up for the game. Laws differ between states, so check yours, and learn to ride in traffic with an adult or an instructor, not from a game.",
    mount: function (body, api) {
      var r = 0, k = 0, pos = 1, c, lost = [0, 0], tally = [], seen = false, view = 0, last = null, run = 0;
      var tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose a ride" }), head = h("p.pl-story"), pic = SS.svg(""), see = h("p.pl-ask"), ctl = h("div"), fb = h("div", { "aria-live": "polite" }), act = h("p.pl-actions");
      function fresh() { c = { pos: pos, look: false, sig: "none", slow: false, how: null }; }
      function road(v) {
        var R = RIDES[r], out = rect(0, 0, 400, 470, "#CFE0C3") + rect(96, 0, 246, 470, "#D8D2C2") + rect(104, 0, 230, 470, "#8B9297"), Y = 316, i;
        for (i = Math.floor(v) - 1; i <= v + 3; i++) if (R.st[i]) out += stretch(R.st[i], Y - (i - v) * 130 - 0, R, st, last && last.k >= i ? 1 : 0, last && last.k === i ? last.c : null);
        out += line([[188, 0], [188, 470]], "#F2B632", 3) + line([[194, 0], [194, 470]], "#F2B632", 3);
        for (i = Math.floor(v) - 1; i <= v + 3; i++) if (R.st[i] && R.st[i].strip === "cross") out += rect(180, Y - (i - v) * 130 - 57, 22, 104, "#7B848A");
        return out;
      }
      var st = 0;
      function draw(v, done) {
        var R = RIDES[r], s = R.st[Math.min(k, R.st.length - 1)], out = road(v), p = done ? done : null, x = p ? p.x : PX[pos], Y = 316, y = p && p.y != null ? p.y : Y;
        out += riderTop(x, y, p ? p.a || 0 : 0, { i: r ? 1 : 0, s: 1.05, shirt: r ? "#F2B632" : "#E8622C", sig: c.sig !== "none" && !p ? c.sig : null, look: c.look && !p });
        if (p && p.bang !== undefined && last) { var z = RIDES[r].st[last.k]; if (z.behind === 1 && !z.blink) out += car(244, 428, 0, z.fast ? "#5B3A8E" : "#3E7CB1", { s: .85, who: 0, brake: p.bang }); }
        if (p && p.bang) out += bang(x - 52, y - 24);
        if (!p) {
          out += '<g opacity=".9">' + line([[x, y - 34], [PX[c.pos], y - 100]], "#17406B", 4, ' stroke-dasharray="3 9"') + '<path d="M' + PX[c.pos] + " " + (y - 114) + 'l-9 15h18z" fill="#17406B"/></g>';
          if (c.look) {
            if (s.behind) out += car(s.blink ? 246 : 244, s.behind === 1 ? 414 : s.behind === 2 ? 446 : 478, 0, s.blink ? "#A6321C" : s.fast ? "#5B3A8E" : "#3E7CB1", { s: .85, sig: s.blink, who: 0 });
            out += tag(92, 446, s.behind === 0 ? "Nobody behind" : s.behind === 1 ? s.fast ? "Close, and fast" : "Close, not rushing" : s.behind === 2 ? "Some lengths back" : "Far back", 14);
          } else out += rect(0, 372, 400, 98, "#2B3942", 0, ' opacity=".88"') + txt(200, 414, "Behind you: you haven’t looked", 17, "middle", "#fff") + txt(200, 438, "Sounds alone won’t tell you", 15, "middle", "#DCEBF5", 600);
        }
        pic.innerHTML = svg(400, 470, out);
      }
      function group(label, list, get, set) {
        var box = h("div.pl-tabs", { role: "group", "aria-label": label });
        list.forEach(function (x) { box.appendChild(h("button.pl-tab", { type: "button", "data-v": x[0], "aria-pressed": get() === x[0] ? "true" : "false", onclick: function () { set(x[0]); controls(); draw(k - 1); var b = ctl.querySelector('[aria-label="' + label + '"] [data-v="' + x[0] + '"]'); if (b) b.focus({ preventScroll: true }); } }, x[1])); });
        return h("div", h("p.pl-how", h("strong", label)), box);
      }
      function controls() {
        var s = RIDES[r].st[k]; SS.clear(ctl);
        ctl.appendChild(group("Look back first?", [["n", "Eyes ahead"], ["y", "Look over your shoulder"]], function () { return c.look ? "y" : "n"; }, function (v) { c.look = v === "y"; }));
        ctl.appendChild(group("Where will you ride?", [3, 2, 1, 0].map(function (n) { return [n, PN[n]]; }), function () { return c.pos; }, function (v) { c.pos = v; }));
        ctl.appendChild(group("Signal", [["none", "None"], ["left", "Left"], ["right", "Right"]], function () { return c.sig; }, function (v) { c.sig = v; }));
        ctl.appendChild(group("Speed", [["n", "Normal"], ["y", "Slow, ready to stop"]], function () { return c.slow ? "y" : "n"; }, function (v) { c.slow = v === "y"; }));
        if (s.left) ctl.appendChild(group("How will you turn left?", [["lane", "From the lane, like a car"], ["corner", "Straight across, then turn at the far corner"]], function () { return c.how; }, function (v) { c.how = v; }));
        if (s.rail) ctl.appendChild(group("How will you cross the tracks?", [["ahead", "Straight ahead"], ["square", "Swing to cross them square"], ["walk", "Get off and walk"]], function () { return c.how; }, function (v) { c.how = v; }));
        go.disabled = (s.left || s.rail) && !c.how;
      }
      var go = SS.btn("Ride on", function () {
        var R = RIDES[r], s = R.st[k], res = judge(s, pos, c), x0 = PX[pos], me = ++run;
        lost[r] += res.lost; last = { k: k, c: c }; var bad = res.L.some(function (z) { return z.lv === "bad"; });
        if (bad || res.lost > 5) tally.push(R.name + ": " + res.L.filter(function (z) { return z.lv !== "ok"; }).map(function (z) { return z.t; }).join(" "));
        var end = { x: PX[c.pos], a: 0, bang: bad }; if (s.strip === "van" && !c.pos) end.y = 400;
        if (s.left) end = c.how === "lane" ? { x: 128, y: 268, a: -80, bang: bad } : { x: 318, y: 256, a: -60, bang: bad };
        if (s.rail) end = c.how === "square" ? { x: 292, y: 296, a: 26, bang: bad } : { x: PX[c.pos], bang: bad };
        ctl.hidden = true; go.hidden = true; see.textContent = "";
        SS.clear(fb); res.L.forEach(function (z) { fb.appendChild(h("div.pl-fb." + (z.lv === "ok" ? "good" : z.lv === "bad" ? "bad" : "info"), z.t)); });
        var was = k, from = pos, C = c; pos = s.left || s.rail ? 0 : c.pos; if (s.rail) pos = 1; k++;
        function finalDraw() { draw(was, end); }
        if (SS.reduce) finalDraw(); else {
          var t0 = null; (function tick(now) {
            if (me !== run || !document.contains(pic)) return; if (t0 == null) t0 = now || 0;
            var q = Math.min(1, ((now || 0) - t0) / 850), e = q * q * (3 - 2 * q);
            if (q >= 1) return finalDraw(); draw(was - 1 + e, { x: x0 + (PX[C.pos] - x0) * e, a: (PX[C.pos] - x0) * .5 * (1 - q) * q * 4 * .5 }); window.requestAnimationFrame(tick);
          })(0);
        }
        var nx = SS.btn(k < R.st.length ? "Next stretch" : r === 0 && !seen ? "On to Station Road" : "See how you did", function () { run++; if (k < R.st.length) { fresh(); turn(); } else if (r === 0 && !seen) { seen = true; start(1); } else end2(); });
        SS.clear(act); act.appendChild(nx); act.appendChild(go); nx.focus({ preventScroll: true });
      });
      function turn() { var s = RIDES[r].st[k]; last = last && last.k === k - 1 ? last : null; ctl.hidden = false; go.hidden = false; SS.clear(fb); SS.clear(act); act.appendChild(go); see.textContent = "Ahead: " + s.see; controls(); draw(k - 1); }
      function start(n) { r = n; k = 0; pos = n ? 0 : 1; last = null; fresh(); paint(); head.textContent = RIDES[n].text; turn(); }
      function paint() { SS.clear(tabs); RIDES.forEach(function (R, i) { tabs.appendChild(h("span.pl-step" + (i === r ? ".on" : ""), { "aria-current": i === r ? "true" : null }, (i + 1) + ". " + R.name)); }); }
      function end2() {
        SS.clear(body); var sc = Math.max(0, 100 - lost[0] - lost[1]);
        api.finish(sc, 100, h("div", h("p", "Smooth-ride score: " + sc + " of 100."), tally.length ? h("details.pl-log", h("summary", "Moments to replay in your head"), h("ul", tally.map(function (t) { return h("li", t); }))) : null), sc >= 90 ? "Drivers always knew what you’d do next." : sc >= 65 ? "You got there, with a few surprises." : "Too many surprises. Look, signal, then move.", true);
      }
      body.appendChild(tabs); body.appendChild(head); body.appendChild(h("div.pl-panel", pic, h("div", see, ctl, fb, act))); start(0);
      api._x = { judge: judge, set: function (o) { for (var z in o) c[z] = o[z]; controls(); } };
    },
    selftest: function (host, assert, api) {
      var keep = SS.reduce; SS.reduce = true;
      function b(re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled && !x.hidden; })[0]; }
      function play(plan) {
        RIDES.forEach(function (R, r) { R.st.forEach(function (s, k) { api._x.set(plan[r][k]); b(/^Ride on/).click(); b(/^(Next stretch|On to|See how)/).click(); }); });
      }
      var good = [
        [{ pos: 1 }, { pos: 2, look: true, sig: "left" }, { pos: 2 }, { pos: 2 }, { pos: 2 }, { pos: 2 }, { pos: 2 }, { pos: 2 }, { pos: 3, look: true, sig: "left" }, { pos: 3, look: true, sig: "left", slow: true, how: "lane" }],
        [{ pos: 0 }, { pos: 0, look: true }, { pos: 2, look: true, sig: "left" }, { pos: 2 }, { pos: 0, look: true, sig: "right" }, { pos: 0, slow: true }, { pos: 2, look: true, sig: "left" }, { pos: 2, slow: true, how: "square" }, { pos: 1, how: "corner" }]
      ];
      var hug = good.map(function (R, r) { return R.map(function (x, k) { var s = RIDES[r].st[k]; return s.left ? { pos: 0, how: "lane" } : s.rail ? { pos: 0, how: "ahead" } : { pos: 0 }; }); });
      play(hug); assert(host.querySelector(".pl-end") && SS.best("bk-street") < 2, "hugging the curb must not do well"); b(/Play again/).click(); play(good); assert(SS.best("bk-street") === 3, "looking, signaling and holding a line earns three stars");
      SS.reduce = keep;
    }
  }));
  // ---------- 2. intersection lab ----------
  /* Seen from above. You come from the bottom. Drivers are drawn at their eyes; sight lines stop at whatever is in the way. */
  var CROSS = [
    { name: "Big corner", text: "Three lanes on your side, with a traffic light. A tall box truck waits at the front of the right-turn-only lane.",
      zones: [["walk", 354, 392, "On the sidewalk"], ["right", 292, 350, "In the right-turn-only lane"], ["thruR", 268, 291, "Right edge of the straight lane"], ["thru", 236, 267, "Middle of the straight lane"], ["left", 176, 231, "In the left-turn lane"]],
      walls: [[297, 262, 48, 92, "truck"]], y: 385,
      who: [
        { id: "luis", n: "Luis", say: "coming toward you, turning left", eye: [148, 128], car: [152, 118, 180, "#3E7CB1"], sig: "right" },
        { id: "noor", n: "Noor", say: "behind you, turning right", eye: [322, 452], car: [322, 452, 0, "#A6321C"], sig: "right" },
        { id: "kai", n: "Kai", say: "behind you, going straight", eye: [262, 462], car: [262, 462, 0, "#8D5A97"] }
      ] },
    { name: "Small corner", text: "One lane each way and no light. The side street on the right has a stop sign, and there’s a tall hedge and a parked car at the corner.",
      zones: [["walk", 332, 384, "On the sidewalk"], ["curb", 300, 330, "Against the curb"], ["third", 260, 299, "Right third of the lane"], ["mid", 228, 259, "Middle of the lane"], ["lthird", 196, 227, "Left third of the lane"]],
      walls: [[334, 262, 60, 74, "hedge"], [308, 316, 26, 58, "car"]], y: 400,
      who: [
        { id: "luis", n: "Sofia", say: "coming toward you, turning left", eye: [154, 128], car: [156, 118, 180, "#2F6B50"], sig: "right" },
        { id: "dara", n: "Dara", say: "at the stop sign on your right, waiting to pull out", eye: [346, 173], car: [363, 173, -90, "#C98F3B"] },
        { id: "kai", n: "Femi", say: "behind you", eye: [244, 472], car: [244, 472, 0, "#5B3A8E"] }
      ] }
  ];
  var GO = { left: "Turn left", straight: "Go straight", right: "Turn right" };
  function zoneAt(C, x) { return C.zones.filter(function (z) { return x >= z[1] && x <= z[2]; })[0] || C.zones.reduce(function (a, b) { return Math.min(Math.abs(b[1] - x), Math.abs(b[2] - x)) < Math.min(Math.abs(a[1] - x), Math.abs(a[2] - x)) ? b : a; }); }
  function blocked(a, b, w) {
    var i, x, y; for (i = 0; i <= 120; i++) { x = a[0] + (b[0] - a[0]) * i / 120; y = a[1] + (b[1] - a[1]) * i / 120; if (x > w[0] && x < w[0] + w[2] && y > w[1] && y < w[1] + w[3]) return [x, y]; } return null;
  }
  /* what this driver thinks you'll do, from your place and your signal */
  function guess(ci, z, sig) {
    var by = ci === 0 ? { walk: "walk", right: "right", thruR: "straight", thru: "straight", left: "left" } : { walk: "walk", curb: "unsure", third: "right", mid: "straight", lthird: "left" }, w = by[z];
    if (w === "walk" || w === "unsure") return "unsure";
    if (sig === "none") return w === "straight" ? "straight" : "unsure";
    return sig === w ? w : "unsure";
  }
  function cross(ci, x, sig, dest) {
    var C = CROSS[ci], z = zoneAt(C, x)[0], gs = guess(ci, z, sig), rows = C.who.map(function (d) {
      var stop = null; C.walls.forEach(function (w) { stop = stop || blocked(d.eye, [x, C.y], w); });
      return { d: d, sees: !stop, stop: stop, ok: !stop && gs === dest };
    });
    return { z: z, guess: gs, rows: rows, ok: rows.every(function (r) { return r.ok; }) };
  }
  var TASKS = [[0, "straight"], [0, "left"], [0, "right"], [1, "straight"], [1, "right"], [1, "left"]];
  SS.add("bk-cross", SS.custom({
    title: "Intersection lab: can they see you?", kind: "Sight-line lab", intro: "Slide the bike across the road and watch the drivers’ sight lines. A solid line means that driver can see you. Find the spot where every driver can see you <strong>and</strong> can guess what you’ll do next. Then go.",
    note: "Drawn from above and simplified. Being seen is not the same as being safe. On a real street, keep looking, cover your brakes, and be ready for the driver who didn’t look.",
    mount: function (body, api) {
      var t = 0, x = 330, sig = "none", tries = 0, first = 0, me = 0, busy = false, d = SS.dots(TASKS.length), ask = h("p.pl-nodeh"), story = h("p.pl-story"), pic = SS.svg(""), list = h("ul.pl-checks", { "aria-live": "polite" }), fb = SS.feedback(), act = h("p.pl-actions");
      var C, dest, sl = SS.slider("Your place on the road", 176, 384, 2, 330, function (v) { return zoneAt(CROSS[TASKS[Math.min(t, 5)][0]], v)[3]; }, function (v) { x = v; draw(); });
      var sigs = h("div.pl-tabs", { role: "group", "aria-label": "Hand signal" }, [["none", "No signal"], ["left", "Signal left"], ["right", "Signal right"]].map(function (s) { return h("button.pl-tab", { type: "button", "data-s": s[0], onclick: function () { if (busy) return; sig = s[0]; draw(); } }, s[1]); }));
      function base(moving) {
        var s = rect(0, 0, 400, 500, "#CFE0C3");
        if (C === CROSS[0]) {
          s += rect(104, 0, 292, 500, "#D8D2C2") + rect(112, 0, 238, 500, "#8B9297") + rect(0, 146, 400, 106, "#8B9297") + line([[170, 262], [170, 500]], "#F2B632", 4) + line([[170, 0], [170, 136]], "#F2B632", 4) + line([[234, 262], [234, 500]], "#fff", 3) + line([[292, 262], [292, 500]], "#fff", 3) + rect(176, 255, 172, 6, "#fff") + line([[0, 199], [104, 199]], "#F2B632", 3) + line([[352, 199], [400, 199]], "#F2B632", 3) +
            '<path d="M214 330v-22q0-8-8-8h-10l6-6M196 300l6 6M262 332v-36M256 303l6-8 6 8" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>';
        } else {
          s += rect(104, 0, 238, 500, "#D8D2C2") + rect(112, 0, 220, 500, "#8B9297") + rect(0, 146, 400, 106, "#8B9297") + line([[190, 262], [190, 500]], "#F2B632", 4) + line([[190, 0], [190, 136]], "#F2B632", 4) + line([[0, 199], [104, 199]], "#F2B632", 3) + line([[342, 199], [400, 199]], "#F2B632", 3);
        }
        C.walls.forEach(function (w) {
          if (w[4] === "truck" && moving) s += dest === "right" ? "" : car(372, 226, 90, "#5B6B78", { van: true, s: 1.1, sig: "right" }); else if (w[4] === "truck") s += rect(w[0], w[1], w[2], w[3], "#5B6B78", 5, ' stroke="' + INK + '" stroke-width="2"') + rect(w[0] + 5, w[1] + 7, w[2] - 10, 12, "#C7DDE8", 3) + rect(w[0] + 4, w[1] + 26, w[2] - 8, w[3] - 32, "#fff", 3, ' opacity=".3"') + circ(w[0] + w[2] - 2, w[1] + 5, 5, "#F28C1E", ' stroke="' + INK + '"');
          if (w[4] === "hedge") s += rect(w[0], w[1], w[2], w[3], "#2F6B50", 12) + [0, 1, 2, 3, 4, 5].map(function (i) { return circ(w[0] + 14 + (i % 3) * 16, w[1] + 18 + Math.floor(i / 3) * 34, 8, "#1F4D3A"); }).join("");
          if (w[4] === "car") s += car(w[0] + 13, w[1] + 29, 0, "#7A858D", { s: .82 });
        });
        return s;
      }
      function draw(anim) {
        var r = cross(TASKS[t][0], x, sig, dest), s = base(!!anim), a = anim || {};
        if (C === CROSS[1]) s += '<path d="M372 124l6-6h9l6 6v9l-6 6h-9l-6-6z" fill="#C8302A" stroke="#fff" stroke-width="2"/>';
        if (!anim) r.rows.forEach(function (o) {
          var e = o.d.eye;
          if (o.sees) s += line([e, [x, C.y - 6]], "#17406B", 3);
          else s += line([e, o.stop], "#A6321C", 3, ' stroke-dasharray="7 7"') + '<g transform="translate(' + n1(o.stop[0]) + " " + n1(o.stop[1]) + ')"><circle r="10" fill="#fff" stroke="#A6321C" stroke-width="2.500"/><path d="M-4-4l8 8M-4 4l8-8" stroke="#A6321C" stroke-width="3"/></g>';
        });
        C.who.forEach(function (w) { var m = (a.cars || {})[w.id] || w.car; s += car(m[0], m[1], m[2], w.car[3], { s: .85, sig: w.sig === "right" ? (w.id === "luis" ? "left" : "right") : null, brake: a.brake === w.id, who: w.id === "kai" ? 1 : w.id === "luis" ? 2 : 3 }); });
        s += riderTop(a.x == null ? x : a.x, a.y == null ? C.y : a.y, a.a || 0, { i: 4, s: 1.05, sig: sig !== "none" && !anim ? sig : null });
        if (a.bang) s += bang(a.bang[0], a.bang[1]);
        if (!anim) C.who.forEach(function (w) { var p = w.id === "luis" ? [w.car[0] - 58, w.car[1] + 2] : w.id === "dara" ? [370, 212] : w.id === "noor" ? [370, 484] : [C === CROSS[0] ? 212 : 200, 484]; s += tag(p[0], p[1], w.n, 15); });
        pic.innerHTML = svg(400, 500, s);
        [].forEach.call(sigs.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-s") === sig ? "true" : "false"); });
        if (!anim) {
          SS.clear(list);
          var g2 = { left: "you’ll turn left", right: "you’ll turn right", straight: "you’ll go straight", unsure: r.z === "walk" ? "nothing. Drivers don’t expect bikes to come off a sidewalk" : "nothing for sure. Your place and your signal don’t agree" }[r.guess];
          r.rows.forEach(function (o) { list.appendChild(h("li." + (o.sees && o.d ? "ok" : "no"), { html: "<strong>" + o.d.n + "</strong> (" + o.d.say + ") " + (o.sees ? "can see you, and guesses " + g2 + "." : "can’t see you. Something is in the way.") })); });
        }
        return r;
      }
      function step() {
        if (t >= TASKS.length) {
          SS.clear(body); api.finish(first, TASKS.length, h("p", "You found the best spot on the first try " + first + " of " + TASKS.length + " times. The pattern: ride in the lane that goes where you’re going. In a single lane, right third to turn right, middle to go straight, left third to turn left."), null, true); return;
        }
        C = CROSS[TASKS[t][0]]; dest = TASKS[t][1]; tries = 0; busy = false; sig = "none"; x = t === 0 ? 330 : t === 3 ? 314 : C === CROSS[0] ? 330 : 314; sl.input.disabled = false; sl.set(x); d.now(t); fb.reset();
        ask.textContent = C.name + ": " + GO[dest].toLowerCase(); story.textContent = C.text; SS.clear(act); act.appendChild(go); draw();
      }
      var go = SS.btn("Go", function () {
        if (busy) return; var r = cross(TASKS[t][0], x, sig, dest), mine = ++me; tries++; busy = true;
        var x1 = dest === "straight" ? [x, 60, 0] : dest === "left" ? [60, 172, -90] : [386, 226, 90], bad = null, spot = null;
        if (!r.ok) {
          bad = r.rows.filter(function (o) { return !o.ok && (o.d.id === "luis" && dest !== "left" || o.d.id === "noor" && dest === "straight" && r.z === "right" || o.d.id === "dara" || o.d.id === "kai" && dest === "left"); })[0] || r.rows.filter(function (o) { return !o.ok; })[0];
          spot = { luis: [x - 4, 222], noor: [326, 262], dara: [272, 196], kai: [Math.min(x, 262) - 6, 262] }[bad.d.id];
        }
        var end = r.ok ? { x: x1[0], y: x1[1], a: x1[2] } : { x: bad.d.id === "luis" ? x : Math.min(x, spot[0]), y: spot[1] + (bad.d.id === "luis" ? 40 : 22), a: 0, brake: bad.d.id, bang: [spot[0] - 46, spot[1] - 24] };
        end.cars = {}; if (bad) end.cars[bad.d.id] = bad.d.id === "luis" ? [200, 196, 130] : bad.d.id === "noor" ? [340, 316, 24] : bad.d.id === "dara" ? [322, 176, -90] : [262, 330, 0];
        if (r.ok && dest !== "left") end.cars.luis = [150, 126, 180];
        function last() {
          draw(end);
          if (r.ok) { if (tries === 1) first++; d.mark(t, tries === 1); }
          var w = ZW[TASKS[t][0]][r.z + "/" + dest] || "";
          fb.say(r.ok, r.ok ? (dest === "left" ? "Everyone saw you and nobody had to guess. You still wait for a gap in oncoming traffic before you turn." : dest === "right" ? "Everyone saw you and nobody had to guess. Watch for people in the crosswalk as you turn." : "Everyone saw you and nobody had to guess. You roll straight through.") :
            (bad.sees ? bad.d.n + " saw you, but guessed wrong and had to brake hard. " : bad.d.n + " never saw you coming and had to brake hard. ") + w);
          SS.clear(act); act.appendChild(r.ok ? SS.btn(t === TASKS.length - 1 ? "See how you did" : "Next job", function () { me++; t++; step(); sl.input.focus({ preventScroll: true }); }) : SS.btn("Back up and try again", function () { me++; busy = false; sl.input.disabled = false; fb.reset(); SS.clear(act); act.appendChild(go); draw(); sl.input.focus({ preventScroll: true }); }));
          act.firstChild.focus({ preventScroll: true });
        }
        sl.input.disabled = true; SS.clear(act);
        if (SS.reduce) return last();
        var t0 = null; (function tick(now) {
          if (mine !== me || !document.contains(pic)) return; if (t0 == null) t0 = now || 0; var q = Math.min(1, ((now || 0) - t0) / 1400); if (q >= 1) return last();
          var bend = dest === "straight" || bad ? q : Math.pow(q, 1.8), cars = {}, id; for (id in end.cars) { var c0 = C.who.filter(function (w) { return w.id === id; })[0].car, c1 = end.cars[id]; cars[id] = [0, 1, 2].map(function (i) { return c0[i] + (c1[i] - c0[i]) * q; }); }
          draw({ x: x + (end.x - x) * bend, y: C.y + (end.y - C.y) * (bad ? q : 1 - Math.pow(1 - q, 1.8)), a: (end.a || 0) * bend, cars: cars }); window.requestAnimationFrame(tick);
        })(0);
      });
      var ZW = [
        { "right/straight": "That lane tells drivers you’re turning right, and the truck hides you too.", "walk/straight": "From the sidewalk, you shoot into the crosswalk faster than anyone expects.", "thruR/straight": "", "left/straight": "The left-turn lane says you’re turning left." },
        { "third/straight": "The right third says you may be turning right.", "curb/straight": "At the curb you’re hidden behind the parked car and the hedge.", "lthird/straight": "The left third says you’re turning left." }
      ];
      body.appendChild(d); body.appendChild(ask); body.appendChild(story);
      body.appendChild(h("div.pl-panel", pic, h("div", sl, sigs, list, fb, act))); step();
      pic.style.cursor = "pointer";
      pic.addEventListener("click", function (e) { if (busy) return; var b = pic.getBoundingClientRect(); if (!b.width) return; x = Math.round(SS.clamp((e.clientX - b.left) / b.width * 400, 176, 384) / 2) * 2; sl.set(x); draw(); });
      api._x = { put: function (v, s) { x = v; sl.set(v); sig = s; draw(); } };
    },
    selftest: function (host, assert, api) {
      var keep = SS.reduce; SS.reduce = true;
      function b(re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; }
      /* every job must have a spot that works, and the curb must never work */
      TASKS.forEach(function (T) { var n = 0, sg = T[1] === "straight" ? "none" : T[1], v; for (v = 176; v <= 384; v += 2) if (cross(T[0], v, sg, T[1]).ok) n++; assert(n >= 4 && n < 40, "job " + T.join(" ") + " has " + n + " good spots"); });
      function play(good) {
        TASKS.forEach(function (T) {
          if (!good) { api._x.put(T[0] ? 314 : 332, "none"); b(/^Go$/).click(); b(/Back up/).click(); }
          var v, sg = T[1] === "straight" ? "none" : T[1]; for (v = 176; v <= 384; v += 2) if (cross(T[0], v, sg, T[1]).ok) break;
          api._x.put(v + 4, sg); if (!cross(T[0], v + 4, sg, T[1]).ok) api._x.put(v, sg); b(/^Go$/).click(); b(/^(Next job|See how)/).click();
        });
      }
      play(false); assert(host.querySelector(".pl-end") && SS.best("bk-cross") < 2, "starting at the curb each time must not earn stars"); b(/Play again/).click(); play(true); assert(SS.best("bk-cross") === 3, "right spots and signals earn three stars");
      SS.reduce = keep;
    }
  }));
  // ---------- 3. fix the flat ----------
  var IC = {
    lever: '<path d="M8 36L30 12q4-4 7-1t-1 7L14 40q-4 3-7 0t1-4z" fill="#3E7CB1" stroke="#1B1F1D" stroke-width="2"/><path d="M36 9q5-1 3 5" stroke="#1B1F1D" stroke-width="3" fill="none"/>',
    pump: '<path d="M22 6h16M30 6v14" stroke="#1B1F1D" stroke-width="5" stroke-linecap="round"/><rect x="24" y="18" width="12" height="22" rx="3" fill="#A6321C" stroke="#1B1F1D" stroke-width="2"/><path d="M24 36q-14 0-14-14V10" stroke="#1B1F1D" stroke-width="3" fill="none"/>',
    open: '<circle cx="22" cy="24" r="8" fill="#9AA6AE" stroke="#1B1F1D" stroke-width="2"/><path d="M26 20L42 8" stroke="#1B1F1D" stroke-width="6" stroke-linecap="round"/><path d="M8 14q4-8 12-8M8 14l-1-6M8 14l6-1" stroke="#B4531A" stroke-width="3" fill="none"/>',
    find: '<circle cx="24" cy="24" r="15" fill="none" stroke="#3B4145" stroke-width="7"/><circle cx="36" cy="10" r="3" fill="#DCEBF5" stroke="#17406B" stroke-width="1.500"/><circle cx="42" cy="18" r="2.500" fill="#DCEBF5" stroke="#17406B" stroke-width="1.500"/><path d="M34 16l3-5" stroke="#17406B" stroke-width="2"/>',
    feel: '<path d="M8 40V24q0-4 4-4t4 4V10q0-4 3.500-4t3.500 4v10-12q0-4 3.500-4t3.500 4v13-9q0-4 3.500-4t3.500 4v18q0 12-14 12T8 40z" fill="#C98F62" stroke="#1B1F1D" stroke-width="2"/>',
    sand: '<rect x="8" y="12" width="32" height="24" rx="3" fill="#C9A36A" stroke="#1B1F1D" stroke-width="2"/><path d="M14 18h2M22 17h2M30 19h2M17 24h2M26 24h2M34 26h2M13 30h2M22 31h2M31 31h2" stroke="#6B4A22" stroke-width="2.500"/>',
    glue: '<path d="M14 18h20v22H14z" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/><path d="M19 18l2-10h6l2 10z" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><path d="M24 24v10M20 29h8" stroke="#1B1F1D" stroke-width="2"/>',
    patch: '<circle cx="24" cy="24" r="16" fill="#B4531A" stroke="#1B1F1D" stroke-width="2"/><circle cx="24" cy="24" r="10" fill="#3B4145"/>',
    tube: '<circle cx="24" cy="24" r="16" fill="none" stroke="#3B4145" stroke-width="6"/><path d="M24 40v6" stroke="#C9A13B" stroke-width="4"/>',
    seat: '<path d="M6 30a18 18 0 0 1 36 0" fill="none" stroke="#1B1F1D" stroke-width="7"/><path d="M12 38q4-10 8-6M36 38q-4-10-8-6" stroke="#C98F62" stroke-width="7" fill="none" stroke-linecap="round"/>',
    close: '<circle cx="24" cy="24" r="8" fill="#9AA6AE" stroke="#1B1F1D" stroke-width="2"/><path d="M24 24V7" stroke="#1B1F1D" stroke-width="6" stroke-linecap="round"/><path d="M36 14q4 8-2 14M34 28l6-2M34 28l0-6" stroke="#1F6B45" stroke-width="3" fill="none"/>',
    brake: '<path d="M8 14h20q10 0 12 14" stroke="#1B1F1D" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 22q14 0 20 14" stroke="#5A6570" stroke-width="5" fill="none" stroke-linecap="round"/>',
    screw: '<path d="M10 38L24 24" stroke="#B4531A" stroke-width="10" stroke-linecap="round"/><path d="M24 24L40 8" stroke="#8A96A0" stroke-width="4"/>',
    oil: '<path d="M14 40h20V20L26 10H14z" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/><path d="M26 10l14-4" stroke="#1B1F1D" stroke-width="3"/><path d="M41 10q-4 6 0 8 4-2 0-8z" fill="#8A6A1C"/>',
    tape: '<circle cx="24" cy="24" r="15" fill="#9AA6AE" stroke="#1B1F1D" stroke-width="2"/><circle cx="24" cy="24" r="7" fill="#fff" stroke="#1B1F1D" stroke-width="2"/>',
    rimtape: '<path d="M4 34q20-16 40 0" stroke="#8A96A0" stroke-width="12" fill="none"/><path d="M4 32q20-16 40 0" stroke="#F2B632" stroke-width="6" fill="none"/>',
    clean: '<path d="M8 14q10-8 20 0t14 2l-3 20q-10 6-18 0t-12 0z" fill="#DCEBF5" stroke="#17406B" stroke-width="2"/><path d="M14 20q8 4 16 0M13 28q8 4 18 1" stroke="#17406B" stroke-width="1.500" fill="none"/>',
    hex: '<path d="M12 8v24q0 6 6 6h20" stroke="#5A6570" stroke-width="6" fill="none" stroke-linecap="round"/>',
    barrel: '<rect x="14" y="14" width="20" height="18" rx="3" fill="#9AA6AE" stroke="#1B1F1D" stroke-width="2"/><path d="M18 14v18M22 14v18M26 14v18M30 14v18" stroke="#1B1F1D" stroke-width="1.500"/><path d="M24 14V4M24 32v12" stroke="#1B1F1D" stroke-width="3"/>',
    small: '<circle cx="24" cy="24" r="9" fill="none" stroke="#1B1F1D" stroke-width="4"/><circle cx="24" cy="24" r="17" fill="none" stroke="#9AA6AE" stroke-width="3" stroke-dasharray="4 3"/><path d="M24 7v8M24 15l-4-4M24 15l4-4" stroke="#B4531A" stroke-width="3" fill="none"/>'
  };
  for (var ic in IC) IC[ic] = '<svg viewBox="0 0 48 48">' + IC[ic] + "</svg>";
  var FT = {
    open: { label: "Open brake and axle", icon: IC.open, no: "The wheel is already where it needs to be." },
    small: { label: "Shift to the smallest cog", icon: IC.small, no: "This wheel has no gears on it." },
    lever: { label: "Two tire levers", icon: IC.lever }, pump: { label: "Pump", icon: IC.pump }, find: { label: "Listen, feel, dunk in water", icon: IC.find }, feel: { label: "Feel inside the tire", icon: IC.feel },
    sand: { label: "Sandpaper", icon: IC.sand }, glue: { label: "Glue, then wait", icon: IC.glue }, patch: { label: "Patch", icon: IC.patch }, tube: { label: "Tube, with a puff of air", icon: IC.tube }, seat: { label: "Push the tire on by hand", icon: IC.seat },
    close: { label: "Wheel in, axle and brake shut", icon: IC.close }, brake: { label: "Spin and squeeze the brake", icon: IC.brake },
    screw: { label: "Screwdriver", icon: IC.screw, no: "A screwdriver cuts tubes and chews up rims. Tire levers are smooth for a reason." },
    oil: { label: "Chain oil", icon: IC.oil, no: "Keep oil far away from tires, rims and brake pads. It makes brakes slip." },
    tape: { label: "Duct tape on the tube", icon: IC.tape, no: "Tape can’t hold that much pressure on a stretchy tube. A real patch, glued to clean rubber, can." },
    rimtape: { label: "Straighten the rim strip", icon: IC.rimtape, no: "The rim strip is fine on this wheel." },
    clean: { label: "Clean rag", icon: IC.clean }, hex: { label: "Hex key", icon: IC.hex }, barrel: { label: "Barrel adjuster", icon: IC.barrel }
  };
  function wheelArt(s) {
    var o = rect(0, 0, 400, 300, "#EAF3EE") + rect(0, 262, 400, 38, "#D9D4C7"), cx = 200, cy = 140, i, a;
    if (s.water) o += '<path d="M20 232h120l-12 48H32z" fill="#3E7CB1" stroke="' + INK + '" stroke-width="3"/><ellipse cx="80" cy="232" rx="60" ry="11" fill="#DCEBF5" stroke="' + INK + '" stroke-width="3"/>' + [[62, 226], [70, 214], [60, 206], [68, 196]].map(function (b) { return circ(b[0], b[1], 5, "#fff", ' stroke="#17406B" stroke-width="2"'); }).join("");
    if (s.fork === "rear") o += line([[200, 140], [292, 158]], s.col, 11) + line([[200, 140], [268, 26], [262, 8]], s.col, 9) + line([[292, 158], [262, 8]], s.col, 11) + circ(292, 158, 20, "none", ' stroke="#5A6570" stroke-width="6"') + line([[206, 122], [290, 138]], "#3B4145", 3, ' stroke-dasharray="5 2"') + line([[206, 160], [290, 178]], "#3B4145", 3, ' stroke-dasharray="5 2"');
    else if (s.fork) o += line([[200, 140], [212, 40], [222, 14]], s.col || "#A6321C", 11) + line([[222, 14], [252, 6]], INK, 8);
    var tireX = s.tireOff ? 306 : cx;
    if (!s.noWheel) {
      o += circ(cx, cy, 84, "none", ' stroke="#8A96A0" stroke-width="' + (s.tireOff ? 13 : 9) + '"');
      if (s.strip) o += '<path d="M' + (cx - 84) + " " + cy + 'a84 84 0 0 1 168 0" stroke="#F2B632" stroke-width="5" fill="none"/>' + (s.strip === "bad" ? line([[cx - 70, cy - 60], [cx - 58, cy - 50]], "#F2B632", 6) + circ(cx - 60, cy - 59, 6, "#C9D2D8", ' stroke="' + INK + '" stroke-width="2"') : "");
      for (i = 0; i < 16; i++) { a = rad(i * 22.5 + 8); o += line([[cx + Math.cos(a) * 10, cy + Math.sin(a) * 10], [cx + Math.cos(a) * 80, cy + Math.sin(a) * 80]], "#9AA6AE", 2); }
      o += circ(cx, cy, 11, "#5A6570", ' stroke="' + INK + '" stroke-width="2"');
      if (s.cogs) o += circ(cx, cy, 24, "none", ' stroke="#7A858D" stroke-width="5" stroke-dasharray="5 3"') + circ(cx, cy, 16, "none", ' stroke="#3B4145" stroke-width="4" stroke-dasharray="4 2"');
      if (!s.tireOff) {
        if (s.flat) o += '<path d="M' + (cx - 62) + " " + (cy + 78) + "A100 100 0 1 1 " + (cx + 62) + " " + (cy + 78) + 'Q200 ' + (cy + 101) + " " + (cx - 62) + " " + (cy + 78) + 'z" fill="none" stroke="#2B3033" stroke-width="16" stroke-linejoin="round"/>';
        else o += circ(cx, cy, 98, "none", ' stroke="#2B3033" stroke-width="20"') + circ(cx, cy, 104, "none", ' stroke="#4B5357" stroke-width="3" stroke-dasharray="7 6"');
      }
    }
    if (s.tireOff) o += g(334, 178, 1, circ(0, 0, 52, "none", ' stroke="#2B3033" stroke-width="15"') + circ(0, 0, 57, "none", ' stroke="#4B5357" stroke-width="3" stroke-dasharray="7 6"') + (s.glass ? '<path d="M-36-34l9 3-5 8z" fill="#DDF0F5" stroke="#17406B" stroke-width="2"/>' : ""));
    if (s.tube) o += g(74, 122, 1, circ(0, 0, 50, "none", ' stroke="#4A5055" stroke-width="' + (s.tube === "fat" ? 19 : 11) + '"') + line([[0, 45], [0, 34]], "#C9A13B", 5) + (s.hole ? circ(36, -36, 4, "#fff", ' stroke="#A6321C" stroke-width="2"') + line([[46, -46], [58, -58]], "#17406B", 3) + line([[50, -38], [64, -42]], "#17406B", 3) : "") + (s.inner ? circ(-30, -26, 4, "#fff", ' stroke="#A6321C" stroke-width="2"') : "") +
      (s.mark ? '<path d="M24-50l5 5M50-22l-5-5M22-28l5 0M34-48l0 5" stroke="#F2B632" stroke-width="3"/>' : "") + (s.sanded ? circ(36, -36, 12, "#7A858D", "") : "") + (s.glued ? circ(36, -36, 11, "#D9C27A", "") : "") + (s.patched ? circ(36, -36, 11, "#B4531A", ' stroke="#3B4145" stroke-width="3"') : ""));
    if (s.levers) o += line([[290, 60], [252, 88]], "#3E7CB1", 9) + line([[312, 100], [268, 112]], "#3E7CB1", 9);
    if (s.pads) o += [-1, 1].map(function (k) { return g(200 + k * (s.pads === "wide" ? 25 : 17), 30, 1, line([[k * 24, 36], [k * 22, -10]], "#5A6570", 8) + rect(-7, -11, 14, 28, s.dirty ? "#6B5A3A" : "#2B3033", 3, ' stroke="' + INK + '" stroke-width="1.500"' + (s.tilt ? ' transform="rotate(' + k * 24 + ')"' : "")) + (s.worn ? "" : line([[-4, -4], [-4, 10]], "#fff", 1.5))); }).join("") + '<path d="M176 20q24-18 48 0" stroke="' + INK + '" stroke-width="3" fill="none"/>' + line([[200, 11], [200, 0]], INK, 3);
    if (s.say) o += tag(s.water ? 268 : 200, 288, s.say, 16);
    return o;
  }
  function rimArt(s) {
    /* looking along the wheel at the brake: rim in the middle, pads on each side */
    var o = rect(0, 0, 400, 300, "#EAF3EE"), gap = s.gap, k, x;
    o += rect(178, 96, 44, 190, s.dirty ? "#9C9276" : "#C9D2D8", 5, ' stroke="' + INK + '" stroke-width="2.500"') + '<path d="M170 100Q170 30 200 26T230 100z" fill="#2B3033"/>' + (s.dirty ? '<path d="M184 130q8 12 2 26M212 116q-6 20 2 34M188 190q14 4 10 26M210 210q-4 16 4 30" stroke="#5E5236" stroke-width="5" fill="none" stroke-linecap="round"/>' : "");
    [-1, 1].forEach(function (kk) {
      k = kk; x = 200 + k * (22 + gap);
      o += line([[200 + k * 92, 276], [200 + k * (66 + gap), 128], [200 + k * 92, 30]], "#5A6570", 13) + line([[x + k * 20, 130], [200 + k * (70 + gap), 130]], "#8A96A0", 9);
      o += '<g transform="translate(' + n1(x + k * 11) + ' 130) rotate(' + (s.tilt ? k * 18 : 0) + ')">' + rect(-11, -26, 22, 52, "#2B3033", 4, ' stroke="' + INK + '" stroke-width="2"') + [-14, 0, 14].map(function (y) { return line([[k * -10, y], [k * -4, y]], "#C9D2D8", 2); }).join("") + "</g>";
    });
    o += '<path d="M112 34Q200-8 288 34" stroke="' + INK + '" stroke-width="4" fill="none"/>' + tag(200, 288, s.say, 16);
    return o;
  }
  SS.add("bk-flat", SS.sim({
    title: "Roadside repair", kind: "Hands-on simulation", intro: "Two flats and a weak brake. The patch is the easy part. The skill is finding <strong>why</strong> it went flat, so that it doesn’t happen again a mile later.",
    safety: "Practice on a real wheel before you need it. Get well off the road to work. After any wheel or brake job, test your brakes at walking speed, and have someone with experience check your first few repairs.",
    tools: FT,
    scenes: [
      { id: "front", name: "Front flat", title: "Hiss, flop, flop", story: "Eight miles out, Amara’s front tire goes soft in a minute. You’re on the grass, well away from traffic. You have a patch kit, levers and a pump.",
        art: function (d, at) {
          var s = { col: "#17406B" };
          if (at === 0) return svg(400, 300, wheelArt({ fork: 1, flat: 1, col: "#17406B", say: "Front tire, flat" }));
          if (at === 1) return svg(400, 300, wheelArt({ flat: 1, say: "The wheel is out of the fork" }));
          if (at === 2) return svg(400, 300, wheelArt({ tireOff: 1, tube: "thin", glass: 1, levers: 1, say: "Tire and tube are off" }));
          if (at === 3) return svg(400, 300, wheelArt({ tireOff: 1, tube: "fat", glass: 1, say: "The tube is puffed up" }));
          if (at === 4) return svg(400, 300, wheelArt({ tireOff: 1, tube: "fat", hole: 1, mark: 1, water: 1, glass: 1, say: "One small hole, marked" }));
          if (at < 9) return svg(400, 300, wheelArt({ tireOff: 1, tube: at === 5 ? "fat" : "thin", hole: at < 6, mark: at < 8, sanded: at === 6, glued: at === 7, patched: at === 8, say: ["The glass is out of the tire", "The rubber is rough and clean", "The glue is dry to the touch", "The patch is pressed on hard"][at - 5] }));
          if (at < 11) return svg(400, 300, wheelArt({ say: at === 9 ? "The tube is in, valve straight" : "Both edges are inside the rim" }).replace(/stroke-width="20"/, at === 9 ? 'stroke-width="15"' : 'stroke-width="18"'));
          if (at === 11) return svg(400, 300, wheelArt({ say: "Firm, and the tire line is even" }));
          return svg(400, 300, wheelArt({ fork: 1, col: "#17406B", say: at === 12 ? "Wheel in, axle tight" : "Ready to ride" }));
        },
        tools: ["open", "lever", "pump", "find", "feel", "sand", "glue", "patch", "tube", "seat", "close", "brake", "screw", "tape", "oil"],
        steps: [
          { need: "open", ask: "The wheel is still in the bike. What first?", say: "With the brake released, a fat tire slips past the pads. The axle lets go, and the wheel drops out." },
          { need: "lever", ask: "The wheel is out. How do you get the tire off?", say: "You let out the last of the air, push the tire’s edges toward the middle of the rim, hook one lever, and hook the second an inch or two away. The tire pops over." },
          { need: "pump", ask: "The tube is out, but it’s limp. How will you find a tiny hole?", say: "You pump the tube to about twice its normal width. A leak has something to say now." },
          { need: "find", ask: "It’s full of air. Where’s the hole?", say: "You turn it past your ear and your lip, then dunk it in a creek bend. Bubbles! You mark the spot with four lines that point at the hole." },
          { need: "feel", ask: "You know where the hole is. What’s the question you haven’t answered yet?", say: "You match the hole to the same place on the tire, wipe the inside with a rag, then feel gently. There’s a sliver of glass, still in there, waiting for the next tube." },
          { need: "sand", ask: "The cause is gone. Now for the hole. What does the rubber need?", say: "You rough up a patch-sized area so that the glue can grip. The shine is gone." },
          { need: "glue", ask: "The rubber is clean, dull and dry. Next?", say: "A thin coat, a little wider than the patch. Then you wait until it looks dull and dry. That takes several minutes. Rush it, and the patch peels." },
          { need: "patch", ask: "The glue has dried. Next?", say: "You press it on hard, from the middle out, and hold it. Glueless patches skip the glue, but they’re only a get-home fix." },
          { need: "tube", ask: "The patch is holding. What goes back in?", say: "Just enough air to make the tube round, so it can’t fold or get pinched. The valve goes in first and points straight at the hub." },
          { need: "seat", ask: "The tube is inside the tire, and one edge of the tire is still outside the rim. How do you get it on?", say: "You start opposite the valve and work around with your thumbs. Then you look all the way around both sides for any tube peeking out." },
          { need: "pump", ask: "The tire is on. Now?", say: "A little air first, to check that the line on the tire sits evenly above the rim all the way around. Then pump up to the number printed on the side of the tire." },
          { need: "close", ask: "It’s firm. What’s next?", say: "The wheel goes all the way into the fork, centered. The axle is tight and the brake is closed again. Forgetting the brake is a classic." },
          { need: "brake", ask: "You could ride away right now. Should you?", say: "It spins without rubbing, and the brake grabs. You roll ten feet at walking speed and stop. Now you’re done." }
        ],
        no: {}, early: { patch: "A patch on dirty, shiny rubber peels right off.", tube: "If you put the tube back now, whatever made the hole will make another one.", seat: "There’s more to do before the tire goes on.", close: "The wheel isn’t ready to go back.", brake: "Test the brakes when everything is back together.", glue: "Glue comes later.", sand: "Sanding comes later.", feel: "Good thinking, but find the hole in the tube first. It tells you where to feel.", find: "The tube has to be out, with air in it, before a leak will show itself." },
        after: "At home, buy a new spare tube and restock the kit. On the road, many riders put in a spare tube and patch the old one later.", src: "Park Tool: tire and tube removal and installation" },
      { id: "rear", name: "Flat again", title: "The third flat this week", story: "Kofi’s rear tire has gone flat three times since Monday. Every time, a new tube went in, and nobody looked any further. The hole is always on the <strong>inside</strong> of the tube, the side that faces the hub.",
        art: function (d, at) {
          if (at < 2) return svg(400, 300, wheelArt({ flat: 1, cogs: 1, fork: "rear", col: "#1F6B45", say: at ? "Chain on the smallest cog" : "Rear tire, flat again" }));
          if (at === 2) return svg(400, 300, wheelArt({ flat: 1, cogs: 1, say: "Rear wheel, out of the frame" }));
          if (at < 5) return svg(400, 300, wheelArt({ tireOff: 1, cogs: 1, tube: "fat", inner: 1, strip: "bad", say: at === 3 ? "Tire and tube are off" : "The hole faces the rim" }));
          if (at === 5) return svg(400, 300, wheelArt({ tireOff: 1, cogs: 1, strip: "good", say: "The rim strip covers every hole" }));
          if (at < 8) return svg(400, 300, wheelArt({ cogs: 1, say: at === 6 ? "New tube, valve straight" : "Both edges are inside the rim" }));
          return svg(400, 300, wheelArt({ cogs: 1, fork: at > 8 ? "rear" : 0, col: "#1F6B45", say: at === 8 ? "Pumped to the number on the tire" : at === 9 ? "Wheel in, chain on" : "Fixed for good" }));
        },
        tools: ["small", "open", "lever", "find", "feel", "rimtape", "tube", "seat", "pump", "close", "brake", "patch", "tape", "screw"],
        steps: [
          { need: "small", ask: "This is the back wheel, with the chain on it. What makes it easier to get out?", say: "With the chain on the smallest cog, there’s slack, and the wheel drops out without a wrestling match." },
          { need: "open", ask: "The chain is on the smallest cog. Next?", say: "Brake open, axle loose. You pull the derailleur back, and the wheel comes free." },
          { need: "lever", ask: "The wheel is out. Next?", say: "Off comes one side of the tire, then the tube." },
          { need: "find", ask: "What do you want to know about the hole?", say: "It’s on the inside edge again, right where the tube sits against the rim. Glass on the road can’t reach there." },
          { need: "rimtape", ask: "The hole faces the rim. So where do you look?", say: "There it is. The strip that covers the spoke holes has slid over, and a sharp edge is poking up. You center the strip so that it covers every hole. If it’s torn, it needs a new one." },
          { need: "tube", ask: "The cause is fixed. Next?", say: "New tube, a puff of air, valve in straight." },
          { need: "seat", ask: "Now the tire. How?", say: "Thumbs only, starting opposite the valve, and a look around both sides for pinched tube." },
          { need: "pump", ask: "It’s on. Next?", say: "A little air, a look at the line around the rim, then up to the number on the side of the tire." },
          { need: "close", ask: "It’s firm. Next?", say: "The chain goes around the smallest cog, the wheel goes in straight, the axle is tight and the brake is shut." },
          { need: "brake", ask: "Last job?", say: "It spins true, the brake works, and it shifts. Kofi rides all week without a flat." }
        ],
        no: { patch: "The old patches worked fine. Something keeps making new holes. Find it first.", feel: "You run your fingers around the inside of the tire. Clean. That fits: the hole is on the other side of the tube, facing the rim." }, early: { tube: "That’s what everybody did the last three times. Why does it keep going flat?", brake: "Test when it’s all together.", find: "The tube is still inside the tire." },
        after: "Where the hole is tells you the cause. Outside edge: something came through the tire. Inside edge: rim strip or spoke. Two little slits side by side: the tube was pinched on the rim, usually because the tire was too soft.", src: "Park Tool: tire and tube removal and installation" },
      { id: "brake", name: "Soft brakes", title: "It takes too long to stop", story: "Lupe’s rim brakes squeal, and the lever comes almost all the way to the handlebar before the bike slows. The pads still have deep grooves, so they aren’t worn out.",
        art: function (d, at) { return svg(400, 300, rimArt([{ dirty: 1, tilt: 1, gap: 15, say: "Dirty rim, crooked pads" }, { tilt: 1, gap: 15, say: "Clean rim, crooked pads" }, { gap: 15, say: "Pads straight, but far away" }, { gap: 5, say: "Pads close to the rim" }, { gap: 1, say: "Both pads hit together" }][at])); },
        tools: ["clean", "hex", "barrel", "brake", "oil", "sand", "pump", "screw"],
        steps: [
          { need: "clean", ask: "Look at the rim first. What does it need?", say: "You wipe the rim and the pads with a clean, damp rag. Black gunk comes off. Grit and grease make brakes squeal and slip." },
          { need: "hex", ask: "Now look at the pads. They hit the rim at an angle, and one touches the tire. What do you use?", say: "You loosen the bolt, line the pad up so that all of it lands on the metal rim and none on the tire, then tighten it. Same on the other side." },
          { need: "barrel", ask: "The pads are straight, but the lever still pulls too far. What takes up the slack?", say: "You turn the barrel adjuster out a little at a time. The cable gets tighter and the pads move closer. If you run out of turns, the cable has to be pulled through at the brake." },
          { need: "brake", ask: "How do you know it worked?", say: "The wheel spins without rubbing, and both pads hit at once. The lever stops well before the handlebar. Then a slow roll and a firm stop, on a quiet sidewalk." }
        ],
        no: { oil: "Oil on a rim or a pad means no brakes. Never. Oily pads may have to be thrown away.", sand: "A light sanding can freshen shiny pads, but these are dirty and crooked. Start there.", pump: "The tires are fine." }, early: { barrel: "You could, but you’d be tightening a crooked brake. Straighten the pads first.", brake: "You already know the answer: it’s bad. Fix, then test." },
        after: "Disc and drum brakes work differently. Don’t touch a disc with your fingers, and don’t squeeze the lever while the wheel is out. If you’re not sure, ask a bike shop or a community repair stand.", src: "NHTSA and League of American Bicyclists: ABC Quick Check" }
    ]
  }));
  // ---------- 4. gear lab ----------
  /* The physics is real but simple: a steady 90 watts from the legs, 70 kg of rider and bike, 2.1 m around the wheel. */
  var RINGS = [30, 46], COGS = [11, 13, 15, 18, 21, 24, 28, 34], ROLL = 2.1;
  var LEGS = [
    { t: "Flat road, breeze at your back", grade: 0, wind: -2, clicks: 5 },
    { t: "Red light. You stop, then start from a standstill", stop: true, grade: 0, wind: 0, clicks: 0, why: "You’re stopped. A derailleur can only move the chain while the pedals turn, so whatever gear you’re in is the gear you start in." },
    { t: "A gentle rise, 2 percent", grade: 2, wind: 0, clicks: 4 },
    { t: "The steep part, 5 percent", grade: 5, wind: 0, clicks: 2, steep: true },
    { t: "Still climbing, 4 percent", grade: 4, wind: 0, clicks: 2, steep: true },
    { t: "Over the top and down, 4 percent", grade: -4, wind: 0, clicks: 5 },
    { t: "Flat again, but into a stiff headwind", grade: 0, wind: 5, clicks: 5 },
    { t: "Wind drops. The last flat mile home", grade: 0, wind: 0, clicks: 5 }
  ];
  function speedFor(grade, wind) {
    var lo = 0.3, hi = 25, i, v, F; for (i = 0; i < 50; i++) { v = (lo + hi) / 2; F = 0.24 * (v + wind) * Math.abs(v + wind) + 70 * 9.8 * (grade / 100 + 0.006); if (F * v < 87) lo = v; else hi = v; } return v;
  }
  function pedal1(L, ratio) {
    if (L.stop) return { stop: true, v: 2, rpm: null, cost: ratio <= 1.75 ? 0 : ratio <= 2.35 ? 6 : 15 };
    var v = speedFor(L.grade, L.wind), rpm = v / (ratio * ROLL) * 60, cost = L.grade < 0 && rpm > 95 ? 0 : rpm < 40 ? 18 : rpm < 52 ? 11 : rpm < 64 ? 5 : rpm <= 98 ? 0 : rpm <= 115 ? 4 : 9;
    return { v: v, rpm: rpm, cost: cost };
  }
  SS.add("bk-gears", SS.custom({
    title: "Gear lab: save your legs", kind: "Physics simulation", intro: "Two chainrings, eight cogs and one hilly mile. Look at what’s coming, shift <strong>before</strong> you get there, and keep the pedals turning at an easy 75 to 95 turns a minute.",
    note: "The gear math is real. The rider is made up: a steady, easy effort of about 90 watts, with rider and bike weighing about 155 pounds together. Your own best pedaling speed may be a little different.",
    mount: function (body, api) {
      var ring = 1, cog = 3, k = 0, legs = 100, left = 5, me = 0, turn = 0, crank = 30, moving = false, log = [];
      var d = SS.dots(LEGS.length), pic = SS.svg(""), gear = SS.svg(""), stat = h("div.pl-stat"), next = h("p.pl-ask", { "aria-live": "polite" }), fb = SS.feedback(), ctl = h("div"), bar = h("i"), barBox = h("div.pl-meter", h("span", "Fresh legs"), h("div.pl-mbar", { role: "img" }, bar)), act = h("p.pl-actions");
      function ratio() { return RINGS[ring] / COGS[cog]; }
      function hill(L) { return L ? SS.clamp(L.grade * 3.1, -14, 16) : 0; }
      function scene(L) {
        var a = hill(L), s = rect(0, 0, 420, 250, "#DCEBF5") + circ(360, 44, 20, "#F2B632") + '<path d="M0 170q60-50 130-20t140-10 150 10V250H0z" fill="#B9D3B0"/>';
        s += '<g transform="translate(210 212) rotate(' + -a + ')"><rect x="-300" y="0" width="600" height="160" fill="#8B9297"/><path d="M-300 0H300" stroke="' + INK + '" stroke-width="3"/>';
        for (var i = -5; i < 6; i++) s += line([[i * 62 - (turn * 0.6 % 62), 12], [i * 62 + 28 - (turn * 0.6 % 62), 12]], "#F2B632", 3);
        s += '<g transform="translate(-52 -37.500) scale(1.03)">' + ride({ i: 2, col: "#17406B", shirt: "#2F6B50", shirt2: "#1F4D3A", turn: turn, crank: crank }) + "</g></g>";
        if (L && L.wind) s += [40, 62, 84].map(function (y, j) { var x1 = L.wind > 0 ? 400 - j * 12 : 20 + j * 12, x2 = L.wind > 0 ? x1 - 60 : x1 + 60, z = L.wind > 0 ? 1 : -1; return '<path d="M' + x1 + " " + (y + 40) + "H" + x2 + "m" + z * 9 + "-6l" + -z * 9 + " 6 " + z * 9 + ' 6" stroke="#17406B" stroke-width="3" fill="none"/>'; }).join("");
        if (L && L.stop) s += rect(376, 96, 22, 56, INK, 5) + circ(387, 107, 7, "#D8452F") + circ(387, 124, 7, "#4B5357") + circ(387, 141, 7, "#4B5357") + line([[387, 152], [387, 206]], INK, 5);
        return svg(420, 250, s + tag(112, 28, L ? (L.stop ? "Red light" : L.grade > 0 ? "Up " + L.grade + "%" : L.grade < 0 ? "Down " + -L.grade + "%" : L.wind > 0 ? "Headwind" : L.wind < 0 ? "Tailwind" : "Flat") : "Flat", 16));
      }
      function gears() {
        var R = RINGS[ring], C = COGS[cog], r1 = R * 1.12, r2 = C * 1.12, cx1 = 300, cx2 = 92, s = rect(0, 0, 420, 150, "#F7F5EF"), a = Math.asin((r1 - r2) / (cx1 - cx2)), sn = Math.sin(a), cs = Math.cos(a);
        RINGS.forEach(function (n, i) { s += circ(cx1, 72, n * 1.12, "none", ' stroke="' + (i === ring ? "#17406B" : "#C9D2D8") + '" stroke-width="' + (i === ring ? 6 : 3) + '" stroke-dasharray="4 2.400"'); });
        COGS.forEach(function (n, i) { if (i !== cog) s += circ(cx2, 72, n * 1.12, "none", ' stroke="#D9D4C7" stroke-width="1.500"'); });
        s += circ(cx2, 72, r2, "none", ' stroke="#B4531A" stroke-width="6" stroke-dasharray="4 2.400"') + circ(cx1, 72, 6, INK) + circ(cx2, 72, 5, INK);
        s += line([[cx2 - sn * r2, 72 - cs * r2], [cx1 - sn * r1, 72 - cs * r1]], INK, 3, ' stroke-dasharray="6 2.500"') + line([[cx2 - sn * r2, 72 + cs * r2], [cx1 - sn * r1, 72 + cs * r1]], INK, 3, ' stroke-dasharray="6 2.500"');
        s += txt(cx2, 140, "Cog: " + C + " teeth", 16) + txt(cx1, 140, "Chainring: " + R + " teeth", 16);
        return svg(420, 150, s);
      }
      function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
      function draw() {
        var L = LEGS[k], r = ratio(); pic.innerHTML = scene(moving ? L : LEGS[k - 1]); gear.innerHTML = gears();
        SS.clear(stat); [["Gear ratio", RINGS[ring] + " ÷ " + COGS[cog] + " = " + r.toFixed(2)], ["One pedal turn moves you", Math.round(r * ROLL * 3.281) + " feet"], ["Shifts left here", String(left)]].forEach(function (z) { stat.appendChild(h("div", h("span", z[0]), h("b", z[1]))); });
        bar.style.width = legs + "%"; bar.className = legs < 40 ? "low" : ""; bar.parentNode.setAttribute("aria-label", "Fresh legs " + legs + " out of 100");
        ctl.querySelectorAll("button").forEach(function (b) { var v = b.getAttribute("data-g"); b.disabled = moving || left < 1 || (v === "easier" && cog === COGS.length - 1) || (v === "harder" && cog === 0) || (v === "ring" && here().steep); if (v === "ring") b.textContent = ring ? "Drop to the small chainring" : "Up to the big chainring"; });
      }
      function here() { return LEGS[k - 1] || { clicks: 5 }; }
      function shift(v) { if (v === "ring") ring = 1 - ring; else cog += v === "easier" ? 1 : -1; left--; draw(); var b = ctl.querySelector('[data-g="' + v + '"]'); if (b && !b.disabled) b.focus({ preventScroll: true }); }
      [["easier", "Easier (bigger cog)"], ["harder", "Harder (smaller cog)"], ["ring", ""]].forEach(function (z) { ctl.appendChild(h("button.pl-tab", { type: "button", "data-g": z[0], onclick: function () { shift(z[0]); } }, z[1])); }); ctl.className = "pl-tabs";
      var go = SS.btn("Pedal on", function () {
        var L = LEGS[k], q = pedal1(L, ratio()), mine = ++me, mph = q.v * 2.237; moving = true; fb.reset(); draw(); SS.clear(act);
        function done() {
          legs = Math.max(0, legs - q.cost); d.mark(k, q.cost < 5);
          var t = q.stop ? (q.cost === 0 ? "You shifted down before you stopped, so the bike rolls away with an easy push." : q.cost < 10 ? "It takes a hard shove and a wobble to get going. One or two gears easier would have helped." : "You stand on the pedal and the bike barely moves. The driver behind waits. Next time, shift down before you stop.") :
            Math.round(q.rpm) + " pedal turns a minute at about " + Math.round(mph) + " mph. " + (L.grade < 0 && q.rpm > 95 ? "Too fast to pedal, so you coast and rest. On a descent, that’s fine." : q.cost === 0 ? "Smooth and easy." : q.rpm < 40 ? "You’re grinding. Every push hurts, and your knees take the load. The gear is far too hard for this." : q.rpm < 64 ? "Slow and heavy. An easier gear would save your legs." : "Your legs spin like an eggbeater and you bounce on the saddle. Try a harder gear.");
          log.push("<strong>" + L.t + ":</strong> " + RINGS[ring] + "/" + COGS[cog] + ". " + t);
          fb.say(q.cost === 0 ? true : q.cost < 10 ? null : false, t + (q.cost ? " Legs down " + q.cost + "." : "")); fb.innerHTML = fb.innerHTML.replace("Not quite.", "Ouch.");
          moving = false; k++;
          if (k >= LEGS.length) { draw2(); act.appendChild(SS.btn("See how you did", end)); } else { left = here().clicks; look(); act.appendChild(go); }
          act.firstChild.focus({ preventScroll: true });
        }
        if (SS.reduce) return done();
        var t0 = null, was = 0, w = L.stop ? 90 : q.v * 60, c = L.stop ? w / ratio() : L.grade < 0 && q.rpm > 95 ? 0 : q.rpm * 6; (function tick(now) {
          if (mine !== me || !document.contains(pic)) return; if (t0 == null) t0 = was = now || 0; var e = ((now || 0) - t0) / 1000;
          if (e > 2.4) return done(); if (now - was > 40) { turn += w * (now - was) / 1000; crank += c * (now - was) / 1000; was = now; pic.innerHTML = scene(L); } window.requestAnimationFrame(tick);
        })(0);
      });
      function draw2() { pic.innerHTML = scene(LEGS[k - 1]); next.textContent = "Home."; ctl.hidden = true; }
      function look() { d.now(k); var H = here(); next.textContent = "Coming up: " + LEGS[k].t + "." + (H.why ? " " + H.why : H.steep ? " You’re on a steep climb, so you can shift the cogs a little, but not the chainring: a chain pulled that hard can drop off." : ""); draw(); }
      function end() { SS.clear(body); api.finish(legs, 100, h("div", h("p", "Legs left: " + legs + " of 100."), h("details.pl-log", h("summary", "Look back at your gears"), h("ul", log.map(function (l) { return h("li", { html: l }); })))), legs >= 90 ? "You could ride that mile all day." : legs >= 65 ? "Home, with some heavy pushing." : "Your legs are toast. Look ahead and shift earlier.", true); }
      body.appendChild(d); body.appendChild(h("div.pl-panel", h("div", pic, barBox), h("div", next, gear, stat, ctl, fb, act))); act.appendChild(go); look();
      api._x = { state: function () { return { ring: ring, cog: cog, k: k }; } };
    },
    selftest: function (host, assert, api) {
      var keep = SS.reduce; SS.reduce = true;
      function b(re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; }
      function play(want) { LEGS.forEach(function (L, i) { var w = want && want[i], n = 0; while (w && n++ < 12) { var s = api._x.state(); if (RINGS[s.ring] !== w[0]) b(/chainring/).click(); else if (COGS[s.cog] < w[1]) b(/^Easier/).click(); else if (COGS[s.cog] > w[1]) b(/^Harder/).click(); else break; } b(/^(Pedal on)/).click(); }); b(/See how/).click(); }
      play(null); assert(SS.best("bk-gears") < 3, "never shifting must not earn three stars"); b(/Play again/).click();
      play([[46, 18], [30, 18], null, [30, 34], null, null, [30, 21], [30, 13]]); assert(SS.best("bk-gears") === 3, "shifting early earns three stars, got " + SS.best("bk-gears"));
      SS.reduce = keep;
    }
  }));
  // ---------- 5. fit it: saddle, helmet, trike ----------
  function kneeBend(seat, up) { var s = saddle(seat), hip = [s[0] + 3, s[1] - 7 - (up || 0)], p = pedal(90), d = Math.hypot(hip[0] - p[0] + 2, hip[1] - p[1] + 5); return d >= 95.9 ? 0 : 180 - 2 * Math.asin(d / 96) * 180 / Math.PI; }
  function trike(o) {
    var st = o.seat, s = saddle(st), bar = [66 + o.reach, -72], a = o.crank == null ? 90 : o.crank, p = pedal(a), q = pedal(a, 180), fr = "#5B3A8E";
    return wheel(12, 8, 26, o.turn) + rect(-30, -44, 46, 24, "#C9A36A", 4, ' stroke="' + INK + '" stroke-width="2"') + line([[-28, -36], [14, -36]], "#8A6A3B", 2) + line([[-28, -28], [14, -28]], "#8A6A3B", 2) + wheel(-10, 8, 26, o.turn) + wheel(107, 4, 30, o.turn) +
      line([BB, q], "#7A858D", 4) + rect(q[0] - 6, q[1] - 2, 12, 4, INK, 2) + line([[-4, 8], BB, [62, 2], [88, -38]], fr, 6) + line([BB, [28.5, -41]], fr, 6) + line([[-4, 8], [28.5, -30]], fr, 4) + line([[28.5, -41], s], "#7A858D", 4) + line([[107, 4], [90, -44]], fr, 6) + line([[90, -44], [86, -66], [bar[0] + 8, bar[1]], [bar[0] - 4, bar[1] + 3]], "#7A858D", 5) + line([[bar[0] - 8, bar[1] + 4], [bar[0] + 2, bar[1] + 1]], INK, 6) +
      '<path d="M' + n1(s[0] - 14) + " " + n1(s[1] - 3) + 'q13-4 26 1q-4 6-13 5z" fill="' + INK + '" stroke="' + INK + '" stroke-width="2.500" stroke-linejoin="round"/>' + circ(BB[0], BB[1], 9, "none", ' stroke="#5A6570" stroke-width="3"') + line([BB, p], "#5A6570", 4) + rect(p[0] - 6, p[1] - 2, 12, 4, INK, 2);
  }
  function onTrike(o) {
    var s = saddle(o.seat), hip = [s[0] + 3, s[1] - 7 - (o.up || 0)], sh = [hip[0] + 9 + (o.reach > 16 ? (o.reach - 16) * .8 : 0), hip[1] - 52], bar = [66 + o.reach, -72], a = o.crank == null ? 90 : o.crank;
    function legOf(p, dark) { var f = [p[0] - 2, p[1] - 5], k = joint(hip, f, 48, 48, -1); return line([hip, k, f], dark ? "#2B3942" : "#4B5A66", 11) + line([[f[0] - 3, f[1] + 1], [f[0] + 9, f[1] + 2]], INK, 6); }
    var el = joint(sh, bar, 28, 27, 1);
    return legOf(pedal(a, 180), true) + trike(o) + line([hip, sh], "#17406B", 21) + legOf(pedal(a), false) + headSide(sh[0] + 5, sh[1] - 22, 3, { hel: "#2F9E8F" }) + line([sh, el], "#0E2A47", 9) + line([el, bar], SKIN[3], 8) + circ(bar[0], bar[1], 5, SKIN[3]);
  }
  var FIT = [
    { id: "bike", name: "Hana’s used bike", text: "Hana got a used bike for $40 and it rolls fine, but the last owner was a different size. Set it up so that Hana can ride all day.",
      ctl: [["seat", "Saddle height", 58, 92, 1, 60, function (v) { return v < 66 ? "Low" : v < 74 ? "Medium" : v < 83 ? "High" : "Very high"; }], ["tilt", "Saddle tilt", -16, 16, 2, -10, function (v) { return v === 0 ? "Level" : (v < 0 ? "Nose down " : "Nose up ") + Math.abs(v) + "°"; }], ["bar", "Handlebar height", -24, 24, 2, -20, function (v) { return v > 4 ? "Higher" : v < -12 ? "Low" : "Middle"; }]],
      test: function (v) {
        var b = kneeBend(v.seat), L = [];
        L.push(b > 35 ? { t: b > 52 ? "Hana’s knees come up almost to the elbows, and the front of each knee aches after a block. The leg never gets to straighten." : "Closer. Hana’s knees still stay quite bent at the bottom of the stroke, and hills hurt." } : b < 12 ? { t: "Hana’s foot can’t stay on the pedal at the bottom of the stroke." } : b < 25 ? { t: "Hana’s hips rock from side to side to reach the bottom of each stroke. That saddle rubs." } : { ok: 1, t: "At the bottom of the stroke the knee is just slightly bent, and the hips stay still." });
        L.push(Math.abs(v.tilt) <= 2 ? { ok: 1, t: "The saddle is level, so Hana’s weight rests on it." } : { t: v.tilt < 0 ? "Hana keeps sliding forward, and the arms do all the work." : "The raised nose digs in, and Hana slides backward." });
        var top = saddle(v.seat)[1] - 3, bar = -62 - v.bar; L.push(bar - top > 14 ? { t: "The handlebar is far below the saddle. Hana’s neck and wrists complain after ten minutes." } : bar - top < -16 ? { t: "The handlebar is so high that steering feels light and wobbly." } : { ok: 1, t: "The handlebar is about level with the saddle, a good place to start." });
        return L;
      },
      art: function (v, m) { var b = kneeBend(v.seat), up = m && b < 22 ? Math.abs(Math.sin(rad(m.crank))) * 3 : 0, cr = m ? m.crank : 90; return svg(400, 330, rect(0, 0, 400, 330, "#EAF3EE") + rect(0, 296, 400, 34, "#D9D4C7") + '<g transform="translate(122 246) scale(1.420)">' + rider({ i: 4, seat: v.seat, bar: -v.bar, crank: cr, shirt: "#B4531A", hip: [saddle(v.seat)[0] + 3, saddle(v.seat)[1] - 7 - up] }).replace("%BIKE%", bike({ seat: v.seat, bar: -v.bar, crank: cr, turn: m ? m.turn : 0 }).replace(/<path d="M[\d.-]+ [\d.-]+q12-4 24 1q-4 5-12 4z"[^>]*>/, function (z) { var s = saddle(v.seat); return '<g transform="rotate(' + -v.tilt + " " + n1(s[0]) + " " + n1(s[1]) + ')">' + z + "</g>"; })) + "</g>" + (m ? "" : tag(318, 320, "Knee bend " + Math.round(b) + "°", 16))); } },
    { id: "helmet", name: "Hana’s helmet", text: "The helmet has a CPSC sticker inside, no cracks, and it’s the right size. It isn’t on right. Set the tilt first, then the straps, then the buckle.",
      ctl: [["tilt", "Helmet tilt", -16, 28, 2, 22, function (v) { return v > 4 ? "Tipped back" : v < -4 ? "Tipped down" : "Level"; }], ["vee", "Side strap slider", -14, 14, 2, 12, function (v) { return v > 3 ? "Below the jaw" : v < -3 ? "Above the ear" : "Just under the ear"; }], ["chin", "Chin strap", 0, 5, 1, 5, function (v) { return v === 0 ? "Tight, no fingers fit" : v === 1 ? "1 finger fits" : v + " fingers fit"; }]],
      test: function (v) {
        return [Math.abs(v.tilt) <= 4 ? { ok: 1, t: "Eyes: the rim sits about two finger widths above the eyebrows. Hana can just see it by looking up." } : { t: v.tilt > 0 ? "Eyes: the forehead is bare, so a fall would hit skin, not foam." : "Eyes: the helmet covers the eyebrows, so Hana can’t see well." },
          Math.abs(v.vee) <= 3 ? { ok: 1, t: "Ears: the straps meet in a V right under each earlobe." } : { t: "Ears: the straps don’t meet under the ear, so the helmet slides forward and back." },
          v.chin === 0 ? { t: "Mouth: Hana can’t yawn or swallow. Too tight." } : v.chin <= 2 ? { ok: 1, t: "Mouth: no more than two fingers fit. When Hana opens wide, the helmet pulls down a little." } : { t: "Mouth: Hana shakes their head and the helmet flops around. It would be gone before the ground arrives." }];
      },
      art: function (v, m) {
        var sk = SKIN[4], wob = m ? Math.sin(m.t * 9) * (v.chin > 2 ? 9 : Math.abs(v.vee) > 3 ? 5 : 1) : 0, jy = 208 + v.vee * 2, sag = Math.max(0, v.chin - 1) * 7, s = rect(0, 0, 400, 330, "#EAF3EE");
        s += '<path d="M120 330q4-50 60-56h40q56 6 60 56z" fill="#B4531A"/>' + rect(170, 232, 58, 60, sk, 14) + '<path d="M112 160Q108 70 200 70T284 150l14 34q3 9-10 11l2 26q0 24-30 24h-48Q118 244 112 160z" fill="' + sk + '"/>' + '<path d="M112 176Q100 66 200 66q50 0 72 40l-40 6q-34 2-44 30l-6 26-14 6-4 60Q120 240 112 176z" fill="' + HAIR[4] + '"/>' + '<path d="M168 176q-4-26 14-26t14 22-14 30q-10 0-14-26z" fill="' + sk + '" stroke="#00000044" stroke-width="2"/>' +
          circ(262, 158, 6, INK) + line([[250, 138], [274, 136]], HAIR[4], 6) + line([[256, 212], [282, 208]], INK, 4) + '<path d="M296 186q-8 5-12 0" stroke="#00000055" stroke-width="3" fill="none"/>';
        s += line([[250, 116], [186, jy]], INK, 5) + line([[140, 128], [186, jy]], INK, 5) + '<path d="M186 ' + jy + "Q" + (196 + sag) + " " + (262 + sag * 1.6) + ' 246 246" stroke="' + INK + '" stroke-width="6" fill="none"/>' + rect(180, jy - 5, 13, 12, "#F2B632", 3, ' stroke="' + INK + '" stroke-width="2"');
        s += '<g transform="rotate(' + (-v.tilt + wob) + ' 196 130)"><path d="M100 128Q92 34 196 30t102 92q-6 8-20 4-80-22-160 6-14 4-18-4z" fill="#F2B632" stroke="' + INK + '" stroke-width="3"/><path d="M130 70q60-34 126 4M116 98q80-34 164 0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
        return svg(400, 330, s + (m ? "" : line([[318, 104], [318, 132]], "#17406B", 3) + line([[310, 104], [326, 104]], "#17406B", 3) + line([[310, 132], [326, 132]], "#17406B", 3) + txt(330, 116, "two", 15, "start", "#17406B") + txt(330, 133, "fingers", 15, "start", "#17406B")));
      } },
    { id: "trike", name: "Jomo’s trike", text: "Jomo rides an adult tricycle. It stays up by itself, even standing still, but it can tip in a fast, tight turn. The fitting rule for the legs is the same. This trike has an upright seat, and the handlebar can swing closer.",
      ctl: [["seat", "Saddle height", 58, 92, 1, 88, function (v) { return v < 66 ? "Low" : v < 74 ? "Medium" : v < 83 ? "High" : "Very high"; }], ["reach", "Handlebar reach", 0, 30, 2, 30, function (v) { return v < 8 ? "Very close" : v < 20 ? "Close" : "Far"; }]],
      test: function (v) {
        var b = kneeBend(v.seat);
        return [b > 35 ? { t: "Jomo’s knees stay very bent, and the thighs burn on the first small hill." } : b < 25 ? { t: "Jomo slides from side to side to reach the pedals. On a trike, a shifting rider can lift an inside wheel in a turn." } : { ok: 1, t: "A slight knee bend at the bottom of the stroke. With three wheels, Jomo can stay seated at a stop, so there’s no need to lower the seat to reach the ground." },
          v.reach > 18 ? { t: "Jomo has to lean forward with straight, locked elbows. Every bump goes straight to the shoulders." } : v.reach < 6 ? { t: "The handlebar bumps Jomo’s knees in every turn." } : { ok: 1, t: "The elbows are a little bent, the back is upright, and the bar clears the knees." }];
      },
      art: function (v, m) { var b = kneeBend(v.seat), up = m && b < 22 ? Math.abs(Math.sin(rad(m.crank))) * 3 : 0; return svg(400, 330, rect(0, 0, 400, 330, "#EAF3EE") + rect(0, 290, 400, 40, "#D9D4C7") + '<g transform="translate(128 246) scale(1.280)">' + onTrike({ seat: v.seat, reach: v.reach, up: up, crank: m ? m.crank : 90, turn: m ? m.turn : 0 }) + "</g>" + (m ? "" : tag(318, 318, "Knee bend " + Math.round(b) + "°", 16))); } }
  ];
  SS.add("bk-fit", SS.custom({
    title: "Fit the rider", kind: "Hands-on fitting", intro: "Three fittings: a used bike, a helmet and an adult trike. Move the sliders, then take a test ride and listen to what the rider tells you.",
    note: "A knee bend of about 25 to 35 degrees with the pedal at the bottom is a common starting range. Small changes for comfort are fine. If something hurts, or a rider’s body works differently, ask a bike shop, a therapist or an adaptive cycling program.",
    mount: function (body, api) {
      var i = 0, pts = 0, v, tries, me = 0, d = SS.dots(FIT.length), head = h("p.pl-nodeh"), text = h("p.pl-story"), pic = SS.svg(""), ctl = h("div"), out = h("ul.pl-checks", { "aria-live": "polite" }), act = h("p.pl-actions");
      function draw(m) { pic.innerHTML = FIT[i].art(v, m); }
      function start() {
        var F = FIT[i]; v = {}; tries = 0; d.now(i); head.textContent = F.name; text.textContent = F.text; SS.clear(ctl); SS.clear(out); SS.clear(act);
        F.ctl.forEach(function (c) { v[c[0]] = c[5]; ctl.appendChild(SS.slider(c[1], c[2], c[3], c[4], c[5], c[6], function (x) { v[c[0]] = x; me++; draw(); })); });
        act.appendChild(go); draw();
      }
      var go = SS.btn("Test it", function () {
        var L = FIT[i].test(v), ok = L.every(function (x) { return x.ok; }), mine = ++me; tries++;
        function show() {
          draw(); SS.clear(out); L.forEach(function (x) { out.appendChild(h("li." + (x.ok ? "ok" : "no"), x.t)); });
          if (!ok) return;
          pts += tries <= 2 ? 2 : tries <= 4 ? 1 : 0; d.mark(i, tries <= 2); [].forEach.call(ctl.querySelectorAll("input"), function (x) { x.disabled = true; }); SS.clear(act);
          act.appendChild(SS.btn(i < FIT.length - 1 ? "Next fitting" : "See how you did", function () { i++; if (i < FIT.length) { start(); ctl.querySelector("input").focus({ preventScroll: true }); } else { SS.clear(body); api.finish(pts, FIT.length * 2, h("p", "Check your own bike and helmet the same way. Two minutes in front of a mirror is enough."), pts === 6 ? "Everybody rides away smiling." : "Everybody fits now. It took some extra test rides.", true); } }));
          act.firstChild.focus({ preventScroll: true });
        }
        if (SS.reduce) return show();
        var t0 = null; (function tick(now) { if (mine !== me || !document.contains(pic)) return; if (t0 == null) t0 = now || 0; var e = ((now || 0) - t0) / 1000; if (e > 1.7) return show(); draw({ crank: 90 + e * 420, turn: e * 800, t: e }); window.requestAnimationFrame(tick); })(0);
      });
      body.appendChild(d); body.appendChild(head); body.appendChild(text); body.appendChild(h("div.pl-panel", pic, h("div", ctl, act, out))); start();
      api._x = { set: function (o) { [].forEach.call(ctl.querySelectorAll("input"), function (inp, n) { var c = FIT[i].ctl[n]; if (o[c[0]] == null) return; inp.value = o[c[0]]; inp.dispatchEvent(new window.Event("input")); }); } };
    },
    selftest: function (host, assert, api) {
      var keep = SS.reduce; SS.reduce = true;
      function b(re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; }
      var good = [{ seat: 75, tilt: 0, bar: 0 }, { tilt: 0, vee: 0, chin: 1 }, { seat: 75, reach: 12 }];
      function play(slow) { good.forEach(function (g1) { if (slow) for (var z = 0; z < 5; z++) b(/^Test it/).click(); api._x.set(g1); b(/^Test it/).click(); b(/^(Next fitting|See how)/).click(); }); }
      play(true); assert(SS.best("bk-fit") < 3, "blind testing must not earn three stars"); b(/Play again/).click(); play(); assert(SS.best("bk-fit") === 3, "a careful fit earns three stars"); SS.reduce = keep;
    }
  }));
  // ---------- 6. bike shop detective ----------
  function shopArt(o, zone, label) {
    var z = { chain: [132, 184, 44], rear: [92, 190, 46], front: [276, 176, 50], head: [246, 96, 34], shift: [150, 180, 44] }[zone];
    return svg(400, 260, rect(0, 0, 400, 260, "#F7F5EF") + rect(0, 240, 400, 20, "#D9D4C7") + '<path d="M0 40h400M0 60h400" stroke="#E8E2D2" stroke-width="4"/>' + g(z ? 92 : 92, 178, 1.82, bike(o)) + '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + z[2] + '" fill="none" stroke="#B4531A" stroke-width="4" stroke-dasharray="9 6"/>' + tag(200, 28, label, 16));
  }
  function trikeArt(zone, label) { return svg(400, 260, rect(0, 0, 400, 260, "#F7F5EF") + rect(0, 240, 400, 20, "#D9D4C7") + '<path d="M0 40h400M0 60h400" stroke="#E8E2D2" stroke-width="4"/>' + g(104, 180, 1.75, trike({ seat: 72, reach: 12 })) + '<circle cx="106" cy="196" r="52" fill="none" stroke="#B4531A" stroke-width="4" stroke-dasharray="9 6"/>' + tag(200, 28, label, 16)); }
  SS.add("bk-shop", SS.detect({
    title: "Bike shop detective", kind: "Investigate", intro: "Saturday at the community repair stand. Riders come in with a noise and a shrug. You have three checks for each bike before you decide what’s wrong and what to do.",
    cases: [
      { name: "It jumps when I push hard", story: "Marisol rides a 9-speed bike to school every day. On hills, the pedals suddenly slip forward with a clunk. It started a few weeks ago and it’s getting worse.", art: shopArt({ col: "#1F6B45" }, "chain", "“It only does it uphill.”"), checks: 3,
        clues: [
          { t: "Measure the chain with a ruler", key: true, say: "Twenty-four pins should cover exactly 12 inches. These run about an eighth of an inch over." },
          { t: "Look at the cog teeth", key: true, say: "On the two favorite cogs, the teeth are thin and hooked, like little shark fins." },
          { t: "Ask when the chain was last changed", key: true, say: "“You can change it?” It’s the first one, and it’s five years old." },
          { t: "Shift through all the gears", say: "Every shift lands cleanly. The slipping happens in the gears Marisol uses the most." },
          { t: "Spin the pedals backward by hand", say: "The chain runs smoothly with no load on it. That doesn’t tell you much." },
          { t: "Squeeze the brakes", say: "Both work well." }
        ],
        stages: [
          { ask: "What’s the cause?", answers: [
            { t: "The chain has worn long and no longer fits the teeth", ok: true, why: "Each pin has worn a little, so the links sit farther apart and ride up the teeth when the load is high. More than a sixteenth of an inch over in a foot means it’s time." },
            { t: "The chain is dry and only needs plenty of fresh oil", why: "Dry chains squeak and wear out faster, but oil can’t put worn metal back." },
            { t: "The shifting cable has slipped, so it’s between gears", why: "That’s a good guess for slipping, but every shift lands cleanly. The ruler tells you more." }
          ] },
          { ask: "What do you tell Marisol?", answers: [
            { t: "New chain, and test the worn cogs: they may need changing too", ok: true, why: "A new chain on hooked teeth often slips just as badly. Next time, change the chain earlier and the cogs will last through several." },
            { t: "Take two links out so that the chain is tighter", why: "Tempting, but the links would still be worn. The chain also gets too short to reach the big gears safely." },
            { t: "Keep riding and stay out of the two favorite gears", why: "It could slip when Marisol stands up to pedal, and that’s a hard fall onto the frame." }
          ] }
        ], src: "Park Tool: when to replace a worn chain" },
      { name: "Shh, shh, shh", story: "Tomás has a rubbing noise that comes once for every turn of the front wheel. It began after a trip in the back of a car, with the front wheel off.", art: shopArt({ col: "#3E7CB1" }, "front", "“It was fine before the drive.”"), checks: 3,
        clues: [
          { t: "Look at the wheel in the fork from the front", key: true, say: "The tire is closer to the left side of the fork than to the right." },
          { t: "Check that the axle is closed and tight", key: true, say: "The lever is closed, but the axle isn’t all the way up in the slot on one side." },
          { t: "Spin the wheel and watch the rim", key: true, say: "The rim itself runs straight. It just isn’t in the middle, so it touches one pad." },
          { t: "Check the tire pressure", say: "It’s firm, right where the sidewall says." },
          { t: "Check the pads for wear", say: "The grooves are still deep on both sides." },
          { t: "Ask if Tomás hit a curb", say: "“Nope. It just rode in the car.”" }
        ],
        stages: [
          { ask: "What’s the cause?", answers: [
            { t: "The wheel went back into the fork crooked", ok: true, why: "It was out for the drive, and it didn’t go all the way home on one side. A wheel that isn’t seated can also come loose, so this is a safety problem, not just a noise." },
            { t: "The rim is bent and has to be straightened", why: "A bent rim wobbles as it spins. This one runs straight and sits to one side." },
            { t: "The brake cable is too tight and needs to be let out", why: "Loosening the cable would hide the rub, and leave a loose wheel and a weak brake." }
          ] },
          { ask: "What’s the fix?", answers: [
            { t: "Set the bike on its wheels, reseat the axle, close it firmly, test", ok: true, why: "With weight on the wheel, the axle settles into both slots. Then close the lever firmly, spin the wheel, squeeze the brake and roll it slowly." },
            { t: "Bend the brake pad on that side away from the rim a bit", why: "Then the noise is gone, and the crooked wheel is still there." },
            { t: "Spray some oil on the pad so that it slides past quietly", why: "Quiet, and no brakes. Oil never goes near a rim or a pad." }
          ] }
        ], src: "NHTSA and League of American Bicyclists: ABC Quick Check" },
      { name: "Like riding through soup", story: "Wren borrowed a neighbor’s trike, and it feels heavy and squirms in turns. It’s been sitting in a shed since fall.", art: trikeArt("rear", "“It used to roll so easily.”"), checks: 3,
        clues: [
          { t: "Squeeze the tires, then use a gauge", key: true, say: "They’re soft. The gauge says 20, and the sidewall says 50 to 65." },
          { t: "Look at the sidewalls and the tread", key: true, say: "No cracks, no cords showing, plenty of tread, nothing stuck in it." },
          { t: "Pump one up and listen for five minutes", key: true, say: "It holds. No hiss, and the number stays put." },
          { t: "Spin each wheel", say: "All three spin freely, with nothing rubbing." },
          { t: "Check the chain", say: "A bit dry, but it moves fine. It could use a wipe and some lube." },
          { t: "Ask if the seat was moved", say: "“No, it’s where I like it.”" }
        ],
        stages: [
          { ask: "What’s the cause?", answers: [
            { t: "Air seeped out slowly over the winter", ok: true, why: "All tubes lose air bit by bit. A soft tire squashes flat on the road, so it drags, squirms and gets pinched easily." },
            { t: "The wheel bearings have dried out and seized up", why: "A bad bearing grinds or stops a wheel. These spin freely." },
            { t: "There’s a puncture hiding in one of the three tubes", why: "Possible, but all three are low by the same amount, and the one you pumped up holds." }
          ] },
          { ask: "What do you do?", answers: [
            { t: "Pump to the sidewall range, and check again tomorrow", ok: true, why: "If one tire is soft again tomorrow, that one has a slow leak. The A in the ABC Quick Check is air for a reason: check before every ride." },
            { t: "Pump them well past the top number so they last longer", why: "Too much air can blow a tire off the rim, and it rides like a brick." },
            { t: "Leave them soft, because soft tires grip better", why: "A little less air can help on loose dirt, but this is far below the lowest number. You’d pinch a tube on the first curb." }
          ] }
        ], src: "NHTSA: ABC Quick Check. Park Tool: tire and tube" },
      { name: "Clunk at every stop", story: "Idris feels a knock in the handlebars each time the front brake goes on. The brake works, and the bike is only a year old.", art: shopArt({ col: "#5B3A8E", drop: 1 }, "head", "“I feel it in my hands.”"), checks: 3,
        clues: [
          { t: "Hold the front brake and rock the bike", key: true, say: "Clunk, clunk. With a finger where the fork meets the frame, you can feel it move." },
          { t: "Lift the front and turn the bar slowly", key: true, say: "It turns freely, with no grinding and no notch in the middle." },
          { t: "Check that the brake is bolted on tight", key: true, say: "The brake bolts are tight, and the pads don’t shift." },
          { t: "Try to wiggle the front wheel sideways", say: "No play at the hub." },
          { t: "Check the tires", say: "Good pressure." },
          { t: "Look at the saddle", say: "Tight and level." }
        ],
        stages: [
          { ask: "What’s the cause?", answers: [
            { t: "The headset, the bearing the fork turns on, is loose", ok: true, why: "The fork can rock a tiny bit inside the frame. Braking pushes it back, and it knocks. Left alone, it wears out the bearings and can hurt the frame." },
            { t: "The brake pads are worn out and hitting metal", why: "Worn pads scrape and stop badly. This brake works fine." },
            { t: "The front wheel is loose in the fork", why: "Worth checking first, always. But the wheel has no play, and the movement is up where the fork meets the frame." }
          ] },
          { ask: "What should happen next?", answers: [
            { t: "Don’t ride it. Have it tightened by someone who knows how", ok: true, why: "It’s a short job with a hex key, but the order of the bolts matters. Too loose knocks, and too tight makes the steering bind. Watch how it’s done, then do it with help." },
            { t: "Crank the top bolt as tight as it will go", why: "On many bikes the side bolts have to be loosened first, and too much force ruins the bearings. The steering would bind." },
            { t: "Ride it gently and use only the back brake for now", why: "The front brake does most of the stopping, and steering isn’t a part to gamble with." }
          ] }
        ], src: "Park Tool: headset service. NHTSA: ABC Quick Check" }
    ]
  }));
  // ---------- 7. after the crash ----------
  function crashArt(i, mood) {
    var s = rect(0, 0, 400, 210, "#DCEBF5") + '<path d="M0 120q90-46 190-14t210-10V210H0z" fill="#B9D3B0"/>' + rect(0, 168, 400, 42, "#D9D4C7") + '<g transform="translate(62 176) skewX(-24) scale(1.050 .56)">' + bike({ col: ["#A6321C", "#17406B", "#5B3A8E"][i] }) + "</g>";
    var sk = SKIN[[1, 0, 3][i]], sh = ["#F2B632", "#2F6B50", "#C96A2B"][i];
    s += line([[290, 160], [326, 134], [350, 164]], "#3A4A57", 15) + line([[288, 158], [282, 108]], sh, 32) + line([[286, 106], [312, 130], [322, 138]], sk, 10) + line([[276, 106], [252, 134], [250, 160]], sk, 10);
    s += '<path d="M276 84h12v18h-12z" fill="' + sk + '"/>' + circ(284, 66, 23, sk) + '<path d="M261 62q2-22 23-22t23 22q-12-8-24-8t-22 8z" fill="' + HAIR[[1, 4, 3][i]] + '"/>';
    s += mood === "daze" ? line([[288, 66], [295, 66]], INK, 3) + line([[273, 66], [280, 66]], INK, 3) + line([[278, 78], [290, 77]], INK, 2.5) + '<path d="M306 36q8-8 14 0t-6 8M326 28q6-6 10 0t-4 6" stroke="#17406B" stroke-width="3" fill="none"/>' : circ(277, 65, 2.5, INK) + circ(292, 65, 2.5, INK) + (mood === "ok" ? '<path d="M276 76q8 7 16 0" stroke="' + INK + '" stroke-width="2.500" fill="none"/>' : '<path d="M276 79q8-6 16 0" stroke="' + INK + '" stroke-width="2.500" fill="none"/>');
    s += g(368, 158, 1, '<path d="M-22 4Q-24-18 0-18T22 4q-10-4-22-4T-22 4z" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/>' + (i < 2 ? line([[-4, -16], [2, -9], [-3, -3], [3, 1]], "#A6321C", 3) : line([[12, -12], [18, -4]], "#A6321C", 3)));
    return svg(400, 210, s);
  }
  SS.add("bk-head", SS.detect({
    title: "After the crash: ride on?", kind: "Investigate", intro: "Three riders have gone down, and every one of them says, “I’m fine.” You can make four checks before you decide. A concussion doesn’t show on the outside.",
    cases: [
      { name: "Jalen says let’s go", story: "Jalen slid out on gravel, got up fast and is already picking up the bike. The helmet hit the ground. You’re 6 miles from the cars, and the group is waiting.", art: crashArt(0, "daze"), checks: 4,
        clues: [
          { t: "Ask what happened, and what day it is", key: true, say: "Long pause. “We were… wait, did we have lunch yet?” You ate 20 minutes ago." },
          { t: "Look at the helmet", key: true, say: "There’s a crack right through the foam above the left ear." },
          { t: "Ask about headache, light and balance", key: true, say: "“A little headache. The sun’s really bright.” Jalen squints and takes a wobbly step." },
          { t: "Look for bleeding and sore bones", say: "A skinned elbow, and that’s all. Everything bends." },
          { t: "Check the bike", say: "The handlebar is twisted, and the front wheel spins fine." },
          { t: "Ask if Jalen wants to keep riding", say: "“Totally.” Nearly everyone says that." }
        ],
        stages: [
          { ask: "What do you do about the ride?", answers: [
            { t: "Jalen is done riding today, and an adult leader takes over", ok: true, why: "Confusion, headache, trouble with light and shaky balance are all signs of a concussion. When in doubt, sit them out. Another hit before the brain heals can be far worse." },
            { t: "Ride back slowly together, with Jalen in the middle", why: "It feels like a kind plan, but balance and reaction time are just what a concussion takes away. A second fall is the danger." },
            { t: "Rest for 20 minutes, and ride on if the headache is gone", why: "Symptoms can fade and return, or show up hours later. Feeling better in 20 minutes proves nothing." }
          ] },
          { ask: "What happens next?", answers: [
            { t: "Get picked up, stay with Jalen, and see a health professional", ok: true, why: "Someone stays with Jalen and keeps watching for danger signs. Parents or guardians are told what happened and when. A health care provider decides when it’s safe to ride again." },
            { t: "Send Jalen home to sleep it off, and check in tomorrow", why: "Rest matters, but somebody has to watch for danger signs, and a professional has to look at it." },
            { t: "Straighten the bars and put on a borrowed helmet", why: "The helmet did its job once and has to be replaced. So does the idea of riding today." }
          ] }
        ], after: "CDC’s advice for coaches fits a bike ride too: take them out right away, don’t judge how bad it is yourself, and have a health care provider check them.", src: "CDC HEADS UP: signs and symptoms, responding to a concussion" },
      { name: "Freya is getting worse", story: "Freya went over the bars on a trail 15 minutes ago. At first Freya was talking and joking. Now it’s quieter.", art: crashArt(1, "daze"), checks: 4,
        clues: [
          { t: "Talk to Freya and listen to the answers", key: true, say: "The words are slurred, and Freya has called you by the wrong name twice." },
          { t: "Ask about the headache", key: true, say: "“It’s getting worse.” Then Freya throws up, for the second time." },
          { t: "Look at Freya’s eyes", key: true, say: "One pupil is bigger than the other." },
          { t: "Check the scraped knee", say: "It’s bleeding a little. It can wait." },
          { t: "Look for the helmet", say: "It’s in the bushes, dented." },
          { t: "Ask how far it is to the trailhead", say: "A mile and a half. A gravel service road crosses just ahead." }
        ],
        stages: [
          { ask: "What is this?", answers: [
            { t: "An emergency. Call 911 now", ok: true, why: "A headache that gets worse, vomiting again and again, slurred speech and unequal pupils are danger signs. The brain may be bleeding or swelling." },
            { t: "A concussion that needs a dark room and some rest", why: "It may have looked like that 15 minutes ago. Getting worse changes everything." },
            { t: "Shock from the scare, which will pass with a snack", why: "Danger signs after a hit to the head never get the benefit of the doubt." }
          ] },
          { ask: "While help is on the way?", answers: [
            { t: "Keep Freya still, watch the breathing, send guides to the road", ok: true, why: "Don’t move someone who may have a hurt neck, and leave a helmet on if they’re still wearing it. Two people go to meet the ambulance at the service road, with the exact spot written down." },
            { t: "Walk Freya out to the trailhead to meet the ambulance", why: "With a hard hit to the head, the neck may be hurt too. Let help come to you unless this place is dangerous." },
            { t: "Give water and pain pills, and keep Freya talking", why: "No food, drink or pills for someone who’s vomiting and getting drowsy. Talking and watching is the good part of that idea." }
          ] }
        ], src: "CDC HEADS UP: danger signs. Mayo Clinic: head trauma first aid" },
      { name: "Sione really is fine. Probably", story: "Sione tipped over at a stop, slowly, still clipped to one pedal, and scraped a palm. The helmet may have tapped a post. Sione laughs about it.", art: crashArt(2, "ok"), checks: 4,
        clues: [
          { t: "Ask what happened, and what day it is", key: true, say: "“It’s Saturday, and I forgot to put my foot down in front of the whole troop.”" },
          { t: "Ask about headache, light and balance", key: true, say: "No headache, no dizziness, and Sione stands on one foot to prove it." },
          { t: "Look at the helmet", key: true, say: "A scuff in the plastic. When you press the foam, you find a small dent under it." },
          { t: "Look at the hand", say: "A scrape with some grit in it. Clean water, soap around it, a bandage." },
          { t: "Check the bike", say: "One brake lever is turned a little. Everything works." },
          { t: "Ask a friend what they saw", say: "“It was like watching a tree fall. Then the helmet went tock.”" }
        ],
        stages: [
          { ask: "Can Sione ride on?", answers: [
            { t: "Not now. Watch Sione for a while, and that helmet is finished", ok: true, why: "No symptoms is good news, but some of them don’t show up for hours. Tell an adult leader, keep an eye on Sione all day, and stop for good if anything appears. And nobody rides without a helmet that works." },
            { t: "Yes. There are no symptoms at all, so there’s no reason to stop", why: "Most people would say this. But symptoms can show up hours later, and the helmet says that the head may have taken a hit." },
            { t: "Yes, but only on the flat, and with a buddy close by", why: "A buddy can’t catch a falling rider. Watching for symptoms is much easier off the bike." }
          ] },
          { ask: "And the helmet?", answers: [
            { t: "Replace it, because crushed foam can’t protect twice", ok: true, why: "The foam works by crushing, once. The dent means that it did. The outside can look nearly perfect." },
            { t: "Keep it, since the plastic shell isn’t cracked", why: "The shell only holds things together. The foam under it does the work, and it’s crushed." },
            { t: "Keep it for short rides and buy a new one for long ones", why: "Falls don’t check how long the ride is." }
          ] }
        ], after: "Sitting out one ride costs a Saturday. Guessing wrong can cost a school year.", src: "CDC HEADS UP. U.S. Consumer Product Safety Commission: helmets" }
    ]
  }));
  // ---------- 8. trail day ----------
  function walker(x, y, i, sh, o) {
    o = o || {}; return g(x, y, o.s || 1, line([[-4, -34], [-8, -2]], "#3A4A57", 9) + line([[4, -34], [8, -2]], "#4B5A66", 9) + line([[0, -58], [0, -38]], sh, 19) + line([[-8, -60], [-13, -44], [-8, -32]], SKIN[i], 6) + line([[8, -60], [14, -46], [o.wave ? 24 : 9, o.wave ? -62 : -33]], SKIN[i], 6) + circ(0, -78, 10.5, SKIN[i]) + '<path d="M-10.500-79q1-11 10.500-11t10.500 11q-10-5-21 0z" fill="' + HAIR[i] + '"/>' + circ(-3, -77, 1.500, INK) + circ(4, -77, 1.500, INK) + (o.buds ? circ(-10.5, -76, 2.6, "#fff", ' stroke="' + INK + '"') + circ(10.5, -76, 2.6, "#fff", ' stroke="' + INK + '"') : "") + (o.pack ? rect(-17, -66, 9, 24, "#B4531A", 4) : ""));
  }
  function handbike(x, y, s, flip) {
    var i = 3; return '<g transform="translate(' + x + " " + y + ") scale(" + (flip ? -s : s) + " " + s + ')">' + wheel(0, -20, 20, 0, { fat: 6 }) + line([[-2, -20], [30, -16], [62, -16], [84, -34]], "#A6321C", 5) + line([[84, -34], [78, -18]], "#A6321C", 5) + line([[8, -24], [58, -20]], "#3A4A57", 11) + line([[58, -20], [66, -30]], INK, 6) + line([[8, -26], [-2, -56]], "#2F6B50", 17) + headSide(4, -76, i, { hel: "#F2B632" }) + line([[2, -56], [26, -48], [52, -50]], SKIN[i], 6.500) + line([[84, -34], [54, -50]], "#7A858D", 4) + circ(52, -50, 5, "#5A6570") + wheel(80, -18, 18, 0, { fat: 6 }) + wheel(-6, -20, 20, 0, { fat: 6 }) + "</g>";
  }
  function horse(x, y, s) {
    return g(x, y, s, [[-34, -46, -36, 0], [-24, -46, -22, 0], [24, -46, 22, 0], [34, -48, 36, 0]].map(function (l) { return line([[l[0], l[1]], [l[2], l[3]]], "#7A4A2A", 9); }).join("") + '<ellipse cx="0" cy="-58" rx="44" ry="20" fill="#8C5A34"/><path d="M-30-66L-58-104L-46-110L-18-78z" fill="#8C5A34"/><path d="M-50-110L-76-92Q-80-84-70-84L-48-92z" fill="#8C5A34"/><path d="M-46-112l2-12-10 8zM-42-110q14 10 20 34l-8 2q-2-18-16-30z" fill="#3B2416"/><path d="M42-66q14 6 12 40" stroke="#3B2416" stroke-width="7" fill="none" stroke-linecap="round"/>' + circ(-58, -100, 2, INK) + rect(-10, -84, 26, 9, "#A6321C", 3) + line([[4, -84], [6, -56], [2, -40]], "#3A4A57", 9) + line([[2, -88], [0, -114]], "#17406B", 16) + line([[-2, -110], [-20, -96], [-38, -96]], SKIN[2], 6) + headSide(-1, -134, 2, { hel: "#5A6570" }));
  }
  function wood(kind) {
    var s = rect(0, 0, 440, 230, "#DCEBF5") + '<path d="M0 100Q80 40 180 84T360 60t80 20V230H0z" fill="#A9C7A0"/>', i;
    for (i = 0; i < 9; i++) s += g(18 + i * 52, 118 + (i % 3) * 8, 1, rect(-3, -6, 6, 26, "#6B4A2E") + '<path d="M0-62L22-6H-22z" fill="' + (i % 2 ? "#2F6B50" : "#1F4D3A") + '"/>');
    s += '<path d="M0 138Q110 126 220 138t220 0V230H0z" fill="#7FA873"/>';
    var tr = kind === "climb" ? '<path d="M0 214L440 130V176L0 230z" fill="#C9A36A"/>' : '<path d="M0 186Q110 178 220 186t220 0v30Q330 208 220 216T0 216z" fill="#C9A36A"/>'; s += tr;
    if (kind === "gate") s += rect(26, 90, 104, 62, "#7A4A2A", 5) + rect(32, 96, 92, 50, "#F7F5EF", 3) + txt(78, 116, "CEDAR", 15) + txt(78, 135, "RIDGE", 15) + rect(40, 152, 7, 46, "#5E3F28") + rect(110, 152, 7, 46, "#5E3F28") + walker(210, 206, 0, "#E8622C", { s: .95 }) + walker(250, 208, 1, "#17406B", { s: .95, wave: 1 }) + handbike(308, 208, .92) + '<g fill="#3E7CB1" opacity=".8">' + [[160, 60], [190, 44], [230, 62], [270, 40], [330, 58], [380, 44]].map(function (d) { return '<path d="M' + d[0] + " " + d[1] + 'q-5 8 0 10 5-2 0-10z"/>'; }).join("") + "</g>";
    if (kind === "puddle") s += '<ellipse cx="250" cy="200" rx="92" ry="12" fill="#6B8FA8" stroke="#4B6B80" stroke-width="2"/><path d="M190 198h40M250 204h50" stroke="#DCEBF5" stroke-width="2.500"/>' + g(44, 178, .95, ride({ i: 1, shirt: "#F2B632", shirt2: "#C98F3B", col: "#5B3A8E", fat: 8 })) + '<path d="M170 182q50-22 150 0" stroke="#7A5A3B" stroke-width="7" fill="none" stroke-dasharray="14 7"/>';
    if (kind === "horse") s += horse(330, 206, .92) + g(40, 180, .95, ride({ i: 0, shirt: "#2F6B50", shirt2: "#1F4D3A", fat: 8 }));
    if (kind === "climb") s += g(276, 134, .8, "") + '<g transform="translate(56 176) rotate(-11) scale(.86)">' + ride({ i: 2, shirt: "#3E7CB1", shirt2: "#17406B", fat: 8, col: "#1F6B45", crank: 20 }) + '</g><g transform="translate(404 114) rotate(-11) scale(-.86 .86)">' + ride({ i: 0, shirt: "#E8622C", fat: 8, crank: 0 }) + "</g>";
    if (kind === "log") s += '<g transform="translate(250 196)"><path d="M-70 14L60-30l12 18L-58 34z" fill="#8A5A3B" stroke="#5E3F28" stroke-width="3"/><ellipse cx="66" cy="-21" rx="9" ry="12" fill="#D9B98A" stroke="#5E3F28" stroke-width="3" transform="rotate(-20 66 -21)"/></g>' + handbike(54, 212, .95) + walker(366, 210, 0, "#E8622C", { s: .95, wave: 1 });
    if (kind === "hikers") s += walker(300, 208, 4, "#5B3A8E", { s: 1, pack: 1, buds: 1 }) + walker(344, 210, 1, "#C98F3B", { s: 1, pack: 1, buds: 1 }) + g(40, 180, .95, ride({ i: 3, shirt: "#A6321C", shirt2: "#7A2415", fat: 8, col: "#3E7CB1" }));
    if (kind === "cut") s += '<path d="M60 210Q300 200 360 170T220 128" stroke="#C9A36A" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M150 202Q190 160 232 132" stroke="#A8825A" stroke-width="10" fill="none" stroke-dasharray="16 5"/>' + tag(120, 158, "Shortcut", 15) + tag(376, 214, "The trail", 15);
    if (kind === "late") s = s.replace(/#DCEBF5/, "#F5C98A") + circ(350, 64, 24, "#E8622C") + g(40, 180, .9, ride({ i: 0, shirt: "#E8622C", fat: 8 })) + g(170, 180, .9, ride({ i: 1, shirt: "#F2B632", shirt2: "#C98F3B", fat: 8, col: "#5B3A8E", crank: 10 })) + handbike(318, 210, .85);
    return svg(440, 230, s);
  }
  function R(head, art, text, choices) { return { head: head, art: wood(art), text: text, choices: choices.map(function (c) { return { t: c[0], set: { trail: c[1], folks: c[2], crew: c[3] }, say: c[4], flag: c[5] }; }) }; }
  SS.add("bk-trail", SS.decide({
    title: "Trail day at Cedar Ridge", kind: "You decide", intro: "Six riders, one trail, eight miles. Two of them have never been here, and Sana rides a handcycle that’s wider than your bikes. Look after the trail, the other people on it and your crew, all at once.",
    note: "The trail, the times and the scores are made up. The yielding rules are the usual ones, but always read the sign at the trailhead, because some places do it differently.",
    meters: [{ id: "trail", label: "Trail", start: 55 }, { id: "folks", label: "Other trail users", start: 55 }, { id: "crew", label: "Your crew", start: 55 }],
    rounds: [
      R("The trailhead, 9:00", "gate", "It rained until midnight. The sign says OPEN. The ridge trail is clay, and everybody has been looking forward to it for weeks. There’s also a sandy loop through the pines, which is flatter and a little dull.", [
        ["Walk in 50 steps first and see what your shoes do", 14, 4, -6, "Your shoes come back twice as heavy, with deep prints behind them. If your feet sink, your tires will cut ruts. You take the pine loop, a bit late and well informed."],
        ["Go straight to the sandy pine loop, which drains fast", 8, 2, 2, "Sand drains well, and the loop is firm. A few people sigh, “Next time, the ridge.”"],
        ["Ride the ridge as planned, gently and in single file", -20, -4, 14, "The crew is thrilled for half a mile. Then clay packs the wheels solid, and there’s a groove behind you that will bake hard and stay for months."]
      ]),
      R("A puddle as wide as the trail", "puddle", "It’s about hub deep, with a firm bottom. Other riders have started a muddy path around it, through the ferns.", [
        ["Ride slowly through the middle, one at a time", 8, 0, -8, "Wet socks for everyone, and somebody squeals. The trail stays one trail wide."],
        ["Take the path around the edge, since it’s there already", -14, 0, 8, "Dry feet, happy crew. The path around is now a little wider, and so is the next puddle."],
        ["Get off and walk the edge of the puddle, one by one", 3, 2, -5, "It’s slow, and Sana needs a push through the soft bit, but nobody tramples ferns."]
      ]),
      R("Hooves ahead", "horse", "A horse and rider come around the bend. The horse’s ears go up. Horses can be frightened by something fast and quiet, like a bike.", [
        ["Stop, say hello, and ask the rider where they want you", 0, 14, -5, "“Thanks for talking! That side, please.” Your voice tells the horse that you’re a person. They pass, and you wait until they’re well away."],
        ["Pull over at once and stand quiet and still in the bushes", -3, 3, -2, "A good try, but a silent shape in the bushes looks like something hunting. The horse dances sideways before it settles."],
        ["Ring the bell and roll past slowly to get out of the way", 0, -16, 8, "The bell is the last straw. The horse spins, and the rider hangs on. Cyclists yield to horses, and that means stopping."]
      ]),
      R("Downhill, at last", "climb", "You’re flying down the best slope of the day. A rider is grinding up toward you, and the trail is one bike wide.", [
        ["Slow down, pull off to the side and let them climb", 2, 12, -7, "They puff, “Thank you!” Starting again on a steep climb is hard, so the rider going down yields to the rider coming up."],
        ["Keep rolling, since they can hear you all coming", 0, -14, 10, "What a run! The climber has to stop, can’t get going again, and walks the rest of the hill muttering."],
        ["Call out, and squeeze past each other at a wide spot", -5, 3, 1, "Everyone touches a tree, and nobody touches each other. It works because the wide spot happens to be there."]
      ]),
      R("A log across the trail", "log", "It’s knee high. Two of the crew can hop it. The new riders can’t, and Sana’s handcycle can’t either.", [
        ["Everybody off. Lift the bikes and the handcycle over together", 2, 4, 6, "Sana tells you all where to hold the frame. Ask first, and lift where you’re told. Four people, one lift, done."],
        ["Let the hoppers hop while the others find their own way", 0, 0, -8, "Two great hops. Then a long, quiet wait while the other four work it out. Somebody films it."],
        ["Stack branches into a quick ramp and ride over", -14, -4, 11, "It’s fun, and it holds. But people who look after a trail don’t want surprise ramps, and the next rider won’t know who built it."]
      ]),
      R("Two hikers with earbuds", "hikers", "They’re walking side by side with their backs to you, and they haven’t noticed a thing.", [
        ["Slow to a walk, ring early, and wait until they step over", 0, 14, -6, "Three rings and a “Good morning!” One of them jumps a little, then laughs. You pass at walking speed and say how many riders are behind you."],
        ["Call “On your left!” and pass while there’s room", 0, -10, 8, "One hears “left” and steps left, right in front of you. Everybody stops, hearts thumping."],
        ["Hang back quietly until the trail gets wider", 0, 5, -9, "Polite, but it takes ten minutes, and the crew gets cold. Then they turn around and see six riders. Surprise."]
      ]),
      R("The shortcut", "cut", "The trail swings back on itself down the hill. A bare, steep line cuts straight across the bend. It looks like everybody uses it.", [
        ["Stay on the bend, and practice taking it slowly", 9, 2, -4, "Look where you want to go, turn your hips, and let the bike lean. Two people put a foot down. Sana needs three tries, and gets a cheer."],
        ["Take the shortcut, because it’s worn in already", -16, -4, 10, "Whee! And the next rain will use your line as a stream bed."],
        ["Walk the bend, so nobody skids or goes over the edge", 5, 2, -3, "Not glamorous, and a fine choice for loose ground. Skidding wheels do more harm than feet."]
      ]),
      R("Fifty minutes to sunset", "late", "There are three miles of trail left. Bo, one of the new riders, is worn out. Nobody has lights. A gravel road back to the cars is a mile longer, and it’s easy to follow.", [
        ["Take the gravel road together, at Bo’s speed", 2, 3, 8, "Some grumbling, then singing. You roll in with ten minutes of light to spare, all six of you."],
        ["Finish the trail together, with short rests on the way", 0, 0, -12, "The last mile is dark under the trees. You walk it, and Bo clips a root and skins a knee. You’re an hour late, and people were about to call."],
        ["Send the four fastest ahead to bring a light back", 0, 0, -6, "It’s a real plan, and the four are quick. But now two tired riders wait alone in the dusk, and the others are riding too fast to beat it."]
      ])
    ],
    end: function (m) {
      var lo = Math.min(m.trail, m.folks, m.crew);
      if (lo >= 55) return { stars: 3, head: "Everybody wins, even the trail.", html: "<p>The trail looks the way you found it, the people you met would be glad to see you again, and your crew wants to come back. You gave up a bit of fun here and there and kept nearly all of it.</p>" };
      if (lo >= 40) return { stars: 2, head: "A good day, with a dent in it.", html: "<p>Look at your lowest bar. That’s who paid for the choices that were easy at the time.</p>" };
      return { stars: 1, head: m.trail === lo ? "Fun today, and a rutted trail tomorrow." : m.folks === lo ? "You left some unhappy people behind you." : "The trail is fine. Your crew isn’t.", html: "<p>Every choice had something going for it. Try a day where you keep all three bars in mind.</p>" };
    }
  }));
  // ---------- 9. plan the fifty ----------
  /* Going around clockwise the towns are Home, Alder, Ferris, Red Barn, Home. The wind blows from the south and builds after 11. */
  var TOWN = { home: [214, 322, "Home"], alder: [62, 200, "Alder"], ferris: [214, 60, "Ferris"], barn: [368, 196, "Red Barn"] };
  var ROADS = [
    { id: 0, a: "home", b: "alder", north: 1, opts: [{ n: "Creek Road", mi: 13, d: "quiet, gentle hills", slow: 0, path: "M214 322C160 350 120 318 104 270T62 200" }, { n: "Highway 9", mi: 10, d: "65 mph trucks, wide shoulder", slow: -0.6, main: true, path: "M214 322L62 200" }] },
    { id: 1, a: "alder", b: "ferris", north: 1, opts: [{ n: "River Trail", mi: 14, d: "crushed stone, flat, shady", slow: 0.8, path: "M62 200C20 140 60 70 120 78T214 60" }, { n: "Ridge Road", mi: 12, d: "quiet, paved, two long hills", slow: 2.2, path: "M62 200C120 180 118 130 160 122T214 60" }] },
    { id: 2, a: "ferris", b: "barn", north: -1, opts: [{ n: "Old Mill Road", mi: 13, d: "quiet, no shade", slow: 0, path: "M214 60C280 30 330 60 344 100T368 196" }, { n: "Route 30", mi: 10, d: "busy main highway", slow: -0.6, main: true, path: "M214 60L368 196" }] },
    { id: 3, a: "barn", b: "home", north: -1, opts: [{ n: "Farm Road 12", mi: 12, d: "flat and open to the wind", slow: 0, open: true, path: "M368 196C330 220 300 230 290 270T214 322" }, { n: "Orchard Lane", mi: 15, d: "shady, sheltered from the wind", slow: 0, sheltered: true, path: "M368 196C410 270 350 340 290 330T214 322" }] }
  ];
  var STARTS = [[7, "7:00"], [8.5, "8:30"], [10, "10:00"], [11.5, "11:30"]];
  function clock(t) { var hh = Math.floor(t + 1e-6), mm = Math.round((t - hh) * 60); if (mm === 60) { hh++; mm = 0; } return ((hh + 11) % 12 + 1) + ":" + (mm < 10 ? "0" : "") + mm + (hh < 12 ? " am" : " pm"); }
  /* p = {start, dir: 1 clockwise or -1, road:[0|1 x4], stop:{alder,ferris,barn} minutes, bottles} */
  function tour(p) {
    var order = p.dir > 0 ? [0, 1, 2, 3] : [3, 2, 1, 0], t = p.start, water = p.bottles, miles = 0, seat = 0, log = [], dry = null, longest = 0, main = [], late = false;
    order.forEach(function (n, k) {
      var L = ROADS[n], o = L.opts[p.road[n]], from = p.dir > 0 ? L.a : L.b, to = p.dir > 0 ? L.b : L.a, north = L.north * p.dir, left = o.mi, t0 = t, W0 = water;
      if (o.main) main.push(o.n);
      while (left > 0.001) { /* six-minute steps */
        var wind = t < 11 ? 5 : t < 13 ? 11 : 16; if (o.sheltered) wind *= 0.35; var hot = t >= 12.5 ? 1 : 0;
        var v = 10.8 - o.slow + (north > 0 ? wind * 0.08 : -wind * 0.17) - hot * 0.5 - Math.max(0, seat - 1.6) * 1.2 - (water <= 0 ? 2.5 : 0); v = Math.max(4, v);
        var dt = Math.min(0.1, left / v); left -= v * dt; t += dt; seat += dt; water -= dt * (hot ? 1.35 : 1); if (water <= 0 && !dry) dry = { t: t, road: o.n }; longest = Math.max(longest, seat);
      }
      miles += o.mi;
      var S = to === "home" ? 0 : p.stop[to]; log.push({ road: o.n, mi: o.mi, from: t0, to: t, town: to, water: Math.max(0, water), stop: S, used: W0 - water });
      if (S) { t += S / 60; if (S >= 10) seat = 0; if (to !== "barn") water = p.bottles; }
    });
    var hrs = t - p.start;
    return { log: log, miles: miles, end: t, hours: hrs, dry: dry, longest: longest, main: main, checks: [
      { ok: !main.length, t: main.length ? "<strong>Roads:</strong> " + main.join(" and ") + (main.length > 1 ? " are main highways" : " is a main highway") + ". The requirement says to stay away from those." : "<strong>Roads:</strong> quiet all the way, no main highways." },
      { ok: miles >= 50, t: "<strong>Distance:</strong> " + miles + " miles. " + (miles >= 50 ? "That counts." : "You need 50.") },
      { ok: hrs <= 8, t: "<strong>Time:</strong> " + Math.floor(hrs) + " hours " + Math.round((hrs % 1) * 60) + " minutes, stops included. " + (hrs <= 8 ? "The limit is eight hours." : "That’s over eight hours.") },
      { ok: !dry, t: dry ? "<strong>Water:</strong> the bottles ran dry on " + dry.road + " at about " + clock(dry.t) + ". The tap at Red Barn is shut off this season." : "<strong>Water:</strong> nobody ran dry." },
      { ok: longest <= 1.95, t: longest <= 1.95 ? "<strong>Legs:</strong> a real break at least every two hours." : "<strong>Legs:</strong> " + (Math.round(longest * 10) / 10) + " hours in the saddle without a proper break. Everybody slowed to a crawl." },
      { ok: t <= 15.75, t: t <= 15.75 ? "<strong>Weather:</strong> home at " + clock(t) + ", before the afternoon storms." : "<strong>Weather:</strong> it’s " + clock(t) + " and you’re still out as the thunderheads build. The forecast said storms after 4:00." }
    ] };
  }
  SS.add("bk-fifty", SS.custom({
    title: "Plan the fifty", kind: "Route planner", intro: "You’re leading four riders around a loop. Choose the roads, the direction, the start time and the stops, then watch the day play out. Fifty miles or more, eight hours or less, and no main highways.",
    note: "The towns, the roads, the wind and the speeds are made up. Your group will be faster or slower, so time yourselves on your 25-mile rides and plan with your own number.",
    mount: function (body, api) {
      var p = { start: 10, dir: 1, road: [0, 0, 0, 0], stop: { alder: 0, ferris: 10, barn: 0 }, bottles: 2 }, tries = 0, me = 0, pic = SS.svg(""), ctl = h("div"), out = h("ul.pl-checks", { "aria-live": "polite" }), day = h("ol.pl-steps"), act = h("p.pl-actions"), sum = h("p.pl-count", { "aria-live": "polite" });
      function map(dot, when) {
        var s = rect(0, 0, 430, 372, "#E4EEDB", 0) + '<path d="M0 250Q70 236 64 200T40 96 90 40 150 0" stroke="#8FBBD6" stroke-width="12" fill="none"/>' + '<path d="M96 160l16-26 16 26zM116 172l18-30 18 30zM140 152l14-24 14 24z" fill="#B9C9A5" stroke="#8FA37A"/>';
        ROADS.forEach(function (L) { L.opts.forEach(function (o, i) { var on = p.road[L.id] === i; s += '<path d="' + o.path + '" stroke="' + (o.main ? "#8A4B3A" : "#7A7F78") + '" stroke-width="' + (on ? 10 : o.main ? 7 : 4) + '" fill="none" opacity="' + (on ? 1 : .55) + '"' + (o.n === "River Trail" ? ' stroke-dasharray="10 6"' : "") + "/>" + (on ? '<path d="' + o.path + '" stroke="#F2B632" stroke-width="5" fill="none"/>' : ""); }); });
        s += [["Creek Rd", 72, 304], ["Hwy 9", 158, 246], ["River Trail", 66, 58], ["Ridge Rd", 172, 158], ["Old Mill Rd", 342, 52], ["Route 30", 264, 146], ["Farm Rd 12", 262, 238], ["Orchard Ln", 376, 312]].map(function (z) { return txt(z[1], z[2], z[0], 14, "middle", "#1B1F1D", 600); }).join("");
        for (var k in TOWN) { var T = TOWN[k]; s += circ(T[0], T[1], 9, "#17406B", ' stroke="#fff" stroke-width="3"') + tag(k === "alder" ? T[0] - 16 : k === "barn" ? T[0] + 12 : T[0], k === "home" ? T[1] + 34 : k === "ferris" ? T[1] - 22 : T[1] + 32, T[2], 15); }
        s += '<path d="M30 356V318m-8 10l8-12 8 12" stroke="#17406B" stroke-width="4" fill="none"/>' + txt(44, 352, "wind", 14, "start", "#17406B");
        s += '<g transform="translate(214 196)">' + txt(0, 6, p.dir > 0 ? "Clockwise" : "Counterclockwise", 14, "middle", "#1F4D3A") + "</g>";
        if (dot) s += circ(dot[0], dot[1], 13, "#E8622C", ' stroke="#fff" stroke-width="3"') + tag(382, 354, clock(when), 17, "#1B1F1D", "#fff");
        return svg(430, 372, s);
      }
      function seg(label, list, get, set) {
        var b = h("div.pl-tabs", { role: "group", "aria-label": label }); list.forEach(function (x) { b.appendChild(h("button.pl-tab", { type: "button", "data-k": label + x[0], "aria-pressed": String(get()) === String(x[0]) ? "true" : "false", onclick: function () { set(x[0]); me++; draw(); var f = ctl.querySelector('[data-k="' + label + x[0] + '"]'); if (f) f.focus({ preventScroll: true }); } }, x[1])); });
        return h("div", h("p.pl-how", h("strong", label)), b);
      }
      function draw() {
        SS.clear(ctl); SS.clear(out); SS.clear(day);
        ROADS.forEach(function (L) { ctl.appendChild(seg(TOWN[L.a][2] + " and " + TOWN[L.b][2], L.opts.map(function (o, i) { return [i, o.n + ", " + o.mi + " mi: " + o.d]; }), function () { return p.road[L.id]; }, function (v) { p.road[L.id] = v; })); });
        ctl.appendChild(seg("Direction", [[1, "Clockwise, Alder first"], [-1, "Counterclockwise, Red Barn first"]], function () { return p.dir; }, function (v) { p.dir = v; }));
        ctl.appendChild(seg("Start time", STARTS, function () { return p.start; }, function (v) { p.start = v; }));
        ctl.appendChild(seg("Bottles for each rider", [[1, "1"], [2, "2"], [3, "3"]], function () { return p.bottles; }, function (v) { p.bottles = v; }));
        [["alder", "Stop in Alder (store, water)"], ["ferris", "Stop in Ferris (park, water)"], ["barn", "Stop at Red Barn (shade, no water)"]].forEach(function (z) { ctl.appendChild(seg(z[1], [[0, "Ride through"], [10, "10 min"], [30, "30 min"]], function () { return p.stop[z[0]]; }, function (v) { p.stop[z[0]] = v; })); });
        sum.textContent = "Your loop: " + ROADS.reduce(function (a, L) { return a + L.opts[p.road[L.id]].mi; }, 0) + " miles, starting at " + clock(p.start) + ".";
        pic.innerHTML = map();
      }
      function where(R, t) {
        /* a point along the drawn road for this time */
        for (var i = 0; i < R.log.length; i++) { var g2 = R.log[i], stopEnd = g2.to + g2.stop / 60; if (t <= g2.to) return [i, (t - g2.from) / (g2.to - g2.from)]; if (t <= stopEnd) return [i, 1]; } return [R.log.length - 1, 1];
      }
      function dotAt(R, t) {
        var w = where(R, t), n = (p.dir > 0 ? [0, 1, 2, 3] : [3, 2, 1, 0])[w[0]], L = ROADS[n], el = pic.querySelector('path[d="' + L.opts[p.road[n]].path + '"]'), q = p.dir > 0 ? w[1] : 1 - w[1];
        if (el && el.getTotalLength) { try { var pt = el.getPointAtLength(el.getTotalLength() * q); return [pt.x, pt.y]; } catch (e) { /* no layout here */ } }
        var A = TOWN[L.a], B = TOWN[L.b]; return [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q];
      }
      var go = SS.btn("Ride the plan", function () {
        var R = tour(p), mine = ++me; tries++; SS.clear(out); SS.clear(day);
        function show() {
          pic.innerHTML = map(dotAt(R, R.end), R.end);
          R.log.forEach(function (g1) { day.appendChild(h("li", h("strong", clock(g1.from) + ": "), g1.road + ", " + g1.mi + " miles. " + (g1.town === "home" ? "Home" : TOWN[g1.town][2]) + " at " + clock(g1.to) + " with " + (g1.water <= 0 ? "empty bottles" : g1.water < 0.75 ? "a few sips left" : "water to spare") + "." + (g1.stop ? " Stop: " + g1.stop + " minutes." : ""))); });
          R.checks.forEach(function (c) { out.appendChild(h("li." + (c.ok ? "ok" : "no"), { html: c.t })); });
          if (R.checks.every(function (c) { return c.ok; })) {
            act.remove(); [].forEach.call(ctl.querySelectorAll("button"), function (b) { b.disabled = true; });
            api.finish(tries <= 2 ? 1 : tries <= 5 ? 0.7 : 0.3, 1, h("p", "It took " + tries + (tries === 1 ? " plan" : " plans") + ". Other plans work too: try the other direction, or a later start. On a real ride, also pick a turn-back point and a time. If you aren’t there by then, you take the short way home."), "Fifty miles in the bag.");
          }
        }
        if (SS.reduce) return show();
        var t0 = null; (function tick(now) { if (mine !== me || !document.contains(pic)) return; if (t0 == null) t0 = now || 0; var q = ((now || 0) - t0) / 4200; if (q >= 1) return show(); var t = p.start + (R.end - p.start) * q; pic.innerHTML = map(dotAt(R, t), t); window.requestAnimationFrame(tick); })(0);
      });
      act.appendChild(go); body.appendChild(h("p.pl-story", "Forecast: 68°F at dawn, 90°F by 1:00. Light wind from the south early, stiff by noon. Thunderstorms possible after 4:00. Your riders manage about 10 or 11 miles an hour, and drink about a bottle an hour, more in the heat."));
      body.appendChild(h("div.pl-panel", h("div", pic, sum, act, day, out), ctl)); draw();
      api._x = { p: p, draw: draw };
    },
    selftest: function (host, assert, api) {
      var keep = SS.reduce, n = 0, all = 0; SS.reduce = true;
      [0, 1].forEach(function (a) { [0, 1].forEach(function (b) { [0, 1].forEach(function (c) { [0, 1].forEach(function (d) { [1, -1].forEach(function (dir) { STARTS.forEach(function (s) { [1, 2, 3].forEach(function (w) { [0, 10, 30].forEach(function (x) { [0, 10, 30].forEach(function (y) { [0, 10, 30].forEach(function (z) {
        all++; if (tour({ start: s[0], dir: dir, road: [a, b, c, d], bottles: w, stop: { alder: x, ferris: y, barn: z } }).checks.every(function (q) { return q.ok; })) n++;
      }); }); }); }); }); }); }); }); }); });
      assert(n > 15 && n / all < 0.12, n + " of " + all + " plans work");
      function b(re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; }
      b(/^Ride the plan/).click(); assert(!host.querySelector(".pl-end"), "the starting plan must fail");
      function use(o) { for (var k in o) api._x.p[k] = o[k]; api._x.draw(); }
      use({ start: 7, dir: -1, bottles: 3, stop: { alder: 30, ferris: 30, barn: 10 } }); b(/^Ride the plan/).click(); assert(host.querySelector(".pl-end") && SS.best("bk-fifty") === 3, "an early start with water works: " + host.querySelector(".pl-checks").textContent); SS.reduce = keep;
    }
  }));
})();
