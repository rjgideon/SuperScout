// needs: art.js think.js
/* Activities for Lifesaving. Nothing here teaches an in-water rescue: that is learned in person, from a trained counselor. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D";
  var SKIN = ["#F2C9A5", "#C98F62", "#8A5A3B", "#E0AC7E", "#A8734A"], HAIR = ["#2A1B14", "#5B3A1E", "#15100E", "#8C4F22", "#3A2A20"], SUIT = ["#C8453A", "#1F6B45", "#5B3A8E", "#B4531A", "#17406B", "#A6321C"];

  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + x + '" y="' + y + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size) { var w = s.length * (size || 15) * 0.53 + 14; return '<rect x="' + (x - w / 2) + '" y="' + (y - (size || 15) - 1) + '" width="' + w + '" height="' + ((size || 15) + 9) + '" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + txt(x, y + 2, s, size || 15); }
  function n1(x) { return Math.round(x * 10) / 10; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  function drops(l) { return l.map(function (d) { return '<path d="M' + n1(d[0]) + " " + n1(d[1]) + 'q-4 6 0 8q4-2 0-8z" fill="#fff" stroke="#3E7CB1" stroke-width="1.2"/>'; }).join(""); }
  function ripple(w, y) { return '<path d="M' + -w + " " + y + "q" + w / 4 + "-6 " + w / 2 + " 0t" + w / 2 + " 0 " + w / 2 + " 0 " + w / 2 + ' 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; }
  function limb(d, col, w, op) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (w || 8) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op || 1) + '"/>'; }
  /* head: cx, cy, r 12. tilt up = face to the sky */
  function head(cx, cy, o, mood) {
    var s = '<g transform="translate(' + n1(cx) + " " + n1(cy) + ')">', e = '<circle cx="-4" cy="-1" r="1.7" fill="' + INK + '"/><circle cx="5" cy="-1" r="1.7" fill="' + INK + '"/>';
    if (mood === "gasp") return s + '<circle r="12" fill="' + o.h + '"/><path d="M-10 6A12 12 0 0 0 10 6Q12-3 5-6Q0-8-5-6Q-12-3-10 6z" fill="' + o.s + '"/><path d="M-6-3h4M3-3h4" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="0.500" cy="5" rx="3.400" ry="3" fill="#5A1F18"/><path d="M-8-9q3 6 1 9" stroke="' + o.h + '" stroke-width="2.500" fill="none"/></g>';
    if (mood === "back") return s + '<circle r="12" fill="' + o.h + '"/></g>';
    var H = SS.art.hairOn(0, 0, 12, o.t || SS.art.styleFor(o.s, SUIT.indexOf(o.c) + 1, o.h), o.h, o.c);
    s += H.b + '<circle r="12" fill="' + o.s + '"/>' + H.f + e;
    if (mood === "yell") return s + '<ellipse cx="0.500" cy="6" rx="4" ry="4" fill="#5A1F18"/></g>';
    if (mood === "tired") return s + '<path d="M-3 6h7" stroke="' + INK + '" stroke-width="1.800"/></g>';
    return s + '<path d="M-4 4q4.500 5 9 0" stroke="' + INK + '" stroke-width="1.800" fill="none"/></g>';
  }
  var W = "#5B9BC8";
  /* one swimmer. The water line is y = 0. t is the moment, in radians */
  var POSE = {
    active: function (o, t) {
      var b = 3 + Math.sin(t) * 6, p = Math.cos(t) * 5;
      return limb("M0 " + (18 + b) + "V" + (44 + b), o.c, 17, .45) + limb("M-4 " + (48 + b) + "L-5 74M4 " + (48 + b) + "L5 74", o.s, 7, .32) + limb("M-7 " + (14 + b) + "L-24 " + (7 + p) + "L-33 " + (3 + p) + "M7 " + (14 + b) + "L24 " + (7 + p) + "L33 " + (3 + p), o.s, 7, .8) +
        head(0, -3 + b, o, "gasp") + '<path d="M-15 7q15-7 30 0q-3 10-15 10T-15 7z" fill="' + W + '" opacity="' + (b > 5 ? .82 : .5) + '"/>' + '<path d="M-14 6q7-4 14 0t14 0" stroke="#fff" stroke-width="2" fill="none"/>';
    },
    passive: function (o, t) {
      var b = Math.sin(t) * 1.2;
      return limb("M22 6L46 14M22 9L42 22", o.s, 7, .35) + limb("M-12 2L-30 16M-10 4L-20 24", o.s, 7, .4) + '<path d="M-14 ' + (5 + b) + "Q4 " + (-9 + b) + " 26 " + (6 + b) + 'z" fill="' + o.c + '"/>' + g(-22, 2 + b, 1, '<path d="M-9-4Q-20 2-17 9Q-10 14 0 10z" fill="' + o.h + '" opacity=".75"/><circle r="11" fill="' + o.h + '"/>') +
        '<path d="M-36 9q36-6 66 0v8q-34 5-66 0z" fill="' + W + '" opacity=".7"/>' + ripple(34, 10);
    },
    distress: function (o, t) {
      var a = Math.sin(t * 2) * 10;
      return limb("M0 8V34", o.c, 18, .5) + limb("M9 4L24 -14L" + (24 + a) + " -38", o.s, 8) + limb("M-9 6L-28 " + (2 + a / 2), o.s, 8) + head(0, -14, o, "yell") + '<path d="M-20 6q20-7 40 0v9q-20 6-40 0z" fill="' + W + '" opacity=".6"/>' + ripple(26, 6) + drops([[-34, -12 - a / 2], [-24, -20 + a / 2], [-40, -4]]);
    },
    tread: function (o, t) {
      var a = Math.sin(t) * 8;
      return limb("M0 8V34", o.c, 18, .5) + limb("M-8 6L" + (-26 + a) + " 14M8 6L" + (26 - a) + " 14", o.s, 7, .6) + limb("M-4 36L" + (-10 - a / 2) + " 58M4 36L" + (10 + a / 2) + " 58", o.s, 7, .3) + limb("M0 -2V6", o.s, 14) + head(0, -16, o) + '<path d="M-18 5q18-6 36 0v9q-18 6-36 0z" fill="' + W + '" opacity=".55"/>' + ripple(24, 5);
    },
    float: function (o, t) {
      var b = Math.sin(t) * 1.5;
      return limb("M-14 " + (4 + b) + "L-30 14M4 6L12 16", o.s, 7, .55) + '<path d="M-16 ' + (4 + b) + "Q2 " + (-9 + b) + " 24 " + (4 + b) + 'z" fill="' + o.c + '"/><path d="M37 ' + (4 + b) + "v-9M43 " + (4 + b) + 'v-10" stroke="' + o.s + '" stroke-width="6" stroke-linecap="round"/>' +
        g(-27, -2 + b, 1, '<circle cy="1" r="11" fill="' + o.s + '"/><path d="M-10 6Q-14-6-4-10Q-7-2-4 11z" fill="' + o.h + '"/><path d="M3-7l4-6 4 8z" fill="' + o.s + '"/><path d="M-1-4h4" stroke="' + INK + '" stroke-width="1.600"/><path d="M8 0q3 0 3-2" stroke="' + INK + '" stroke-width="1.600" fill="none"/>') + '<path d="M-42 5q42-5 88 0v8q-46 5-88 0z" fill="' + W + '" opacity=".6"/>' + ripple(40, 7);
    },
    crawl: function (o, t) {
      var c = Math.cos(t), s = Math.sin(t), up = s > 0;
      return (up ? limb("M4 0L" + n1(14 + c * 12) + " " + n1(-22 * s - 2) + "L" + n1(16 + c * 30) + " " + n1(-20 * s + 4), o.s, 8) : limb("M6 4L" + n1(18 + c * 20) + " " + n1(16), o.s, 8, .5)) + '<path d="M-30 5Q-8-8 10 3z" fill="' + o.c + '"/>' + g(16, -2, 1, head(0, 0, o, "tired")) + '<path d="M-40 5q38-5 72 0v9q-36 5-72 0z" fill="' + W + '" opacity=".6"/>' + ripple(34, 6) + drops([[-38, -8 - Math.abs(c) * 7], [-46, -4 - Math.abs(s) * 9], [-31, -4 - Math.abs(s) * 6]]);
    },
    snorkel: function (o, t) {
      var a = Math.sin(t * 2) * 6;
      return '<path d="M-10 5Q6-7 22 4z" fill="' + o.c + '"/>' + limb("M-14 5L-32 " + (2 + a / 2), o.s, 6) + '<path d="M-32 ' + (3 + a / 2) + "L-47 " + (-7 + a) + "L-44 " + (4 + a) + 'z" fill="#F2B632" stroke="' + INK + '" stroke-width="1.500"/>' + '<path d="M36 2q3-14-1-22" stroke="#B4531A" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M35-14l0-6" stroke="#fff" stroke-width="4"/>' + '<circle cx="27" cy="2" r="11" fill="' + o.h + '"/><path d="M17 3q10-5 20 0" stroke="#17406B" stroke-width="3" fill="none"/>' + '<path d="M-26 7q32-5 64 0v9q-32 5-64 0z" fill="' + W + '" opacity=".7"/>' + ripple(32, 7);
    },
    splash: function (o, t) {
      var a = Math.sin(t * 2) * 9, p = { s: SKIN[(SKIN.indexOf(o.s) + 2) % 5], h: HAIR[1], c: SUIT[0] };
      return limb("M-18 8V28", o.c, 16, .5) + limb("M20 8V28", p.c, 16, .5) + limb("M-12 2L" + (-2 + a / 2) + " " + (-10 + a), o.s, 7) + limb("M14 2L" + (4 - a / 2) + " " + (-12 - a), p.s, 7) + head(-20, -14, o) + head(22, -14, p, "yell") + '<path d="M-36 6q37-6 74 0v9q-37 6-74 0z" fill="' + W + '" opacity=".6"/>' + ripple(34, 6) + drops([[-4, -26 + a], [6, -32 - a / 2], [2, -16], [-10, -34 + a / 2], [12, -24 + a]]);
    },
    noodle: function (o, t) {
      var b = Math.sin(t) * 2;
      return limb("M0 8V32", o.c, 18, .5) + head(0, -15 + b, o) + '<path d="M-36 ' + (-6 + b) + "Q0 " + (14 + b) + " 36 " + (-6 + b) + '" stroke="#F2B632" stroke-width="10" fill="none" stroke-linecap="round"/>' + limb("M-9 " + (-1 + b) + "L-20 " + (3 + b) + "M9 " + (-1 + b) + "L20 " + (3 + b), o.s, 7) + '<path d="M-20 10q20-5 40 0v8q-20 5-40 0z" fill="' + W + '" opacity=".6"/>' + ripple(28, 10);
    },
    paddle: function (o, t) {
      var a = Math.sin(t * 2) * 6;
      return limb("M-6 8L-30 13", o.c, 15, .5) + limb("M6 6L" + (22 + a) + " " + (4 + a), o.s, 7) + limb("M4 8L" + (20 - a) + " " + (8 - a), o.s, 7, .7) + limb("M-32 14L-46 " + (16 + a), o.s, 7, .35) + head(2, -8, o, "tired") + '<path d="M-26 5q26-6 50 0v9q-25 6-50 0z" fill="' + W + '" opacity=".6"/>' + ripple(28, 6) + drops([[28, -6 - a / 2], [34, -2 + a / 2]]);
    },
    dive: function (o, t) {
      if (Math.sin(t) > -0.1) return limb("M-6 8L-8 -20M7 8L10 -24", o.s, 8) + limb("M-8 -20l-5-7M10 -24l5-6", o.s, 7) + '<path d="M-20 5q20-6 40 0v9q-20 6-40 0z" fill="' + W + '" opacity=".7"/>' + ripple(24, 5) + drops([[-20, -8], [20, -10]]);
      return limb("M9 4L22 -16L20 -30", o.s, 8) + '<circle cx="20" cy="-36" r="7" fill="none" stroke="#B4531A" stroke-width="4"/>' + limb("M0 8V28", o.c, 18, .5) + head(0, -15, o) + '<path d="M-18 5q18-6 36 0v9q-18 6-36 0z" fill="' + W + '" opacity=".55"/>' + ripple(24, 5);
    },
    tired: function (o, t) {
      var b = Math.sin(t) * 2;
      return limb("M0 8V32", o.c, 18, .5) + limb("M-9 6L-26 " + (6 + b), o.s, 7, .8) + limb("M9 6L26 " + (6 - b), o.s, 7, .8) + head(0, -11 + b, o, "tired") + '<path d="M-18 5q18-6 36 0v9q-18 6-36 0z" fill="' + W + '" opacity=".6"/>' + ripple(24, 6);
    }
  };
  function sw(pose, x, y, s, t, o) { return g(x, y, s, POSE[pose](o, t || 0)); }
  function who(i) { return { s: SKIN[i % 5], h: HAIR[(i * 2 + 1) % 5], c: SUIT[(i * 5 + 1) % 6] }; }
  /* a person standing on land; feet at y = 0, about 62 tall */
  function stand(x, y, s, o, armL, armR) {
    return g(x, y, s, limb("M-6 -24L-7 -2M6 -24L7 -2", "#3A4A57", 9) + limb("M-9 -44L" + (armL || "-15 -26"), o.s, 7) + limb("M9 -44L" + (armR || "15 -26"), o.s, 7) + '<rect x="-11" y="-49" width="22" height="28" rx="8" fill="' + o.c + '"/>' + head(0, -60, o, "tired"));
  }

  // ---------- 1. read the water ----------
  var SW = {
    active: { help: true, name: "Drowning, and quiet", far: "upright, low in the water, arms out to the sides, no splash", look: "Mouth at the water line, then under, then up again. Head tipped back, hair in the eyes. Arms push down on the water. No kick, and not going anywhere.", ask: "No answer. A blank, glassy stare.", why: "This is what drowning usually looks like: quiet, upright, mouth at water level, arms pressing down as if climbing a ladder that isn’t there. They can’t call or wave, because every bit of effort goes into the next breath." },
    passive: { help: true, name: "Facedown and still", far: "flat on the surface, face in the water, no splash", look: "Face in the water. Arms and legs hang loose. No snorkel. You count to five and the head never turns or lifts.", ask: "No answer, and no movement at all.", why: "Someone who is facedown and still may already be unconscious. This is the most urgent swimmer in the water." },
    distress: { help: true, name: "In trouble, and loud", far: "upright, one arm waving, some splashing", look: "Head up, waving at the shore, calling. They swim hard toward land, but the gap keeps growing.", ask: "“Help! I can’t get in!”", why: "A distressed swimmer can still call, wave and grab a float. That’s a gift: throw them something now, before they turn quiet." },
    tread: { name: "Treading water", far: "upright, head and shoulders up, talking", look: "Upright, but the chin is well clear of the water, the legs are kicking, and the eyes follow a friend.", ask: "“I’m good! Just resting.”", why: "Upright isn’t the clue by itself. This swimmer’s mouth is high and dry, and they can answer you." },
    float: { name: "Floating on their back", far: "flat on the surface, toes showing, no splash", look: "Face to the sky, mouth clear, chest rising slowly. Toes wiggle now and then.", ask: "A thumbs-up, without opening their eyes.", why: "Still and quiet, but faceup and breathing. A back float is a rest, not an emergency." },
    crawl: { name: "Swimming laps", far: "moving along, arms over the water, lots of splash", look: "Steady strokes, a breath every third one, and every stroke carries them closer to the far rope.", ask: "They don’t hear you. They’re at the rope already.", why: "Splash and progress go together. Someone drowning makes neither." },
    snorkel: { name: "Snorkeler", far: "flat on the surface, face in the water, moving slowly", look: "Face in the water, but a tube sticks up beside the head, the fins are kicking, and they’re cruising along.", ask: "A gloved hand comes up: OK.", why: "Facedown is worth a check every time. The tube, the kick and the steady progress say this one is fine." },
    splash: { name: "Splash fight", far: "two heads up, arms flying, lots of splash and noise", look: "Two friends, waist deep, shrieking and laughing. Each one stops to wipe their eyes and goes right back at it.", ask: "“They started it!”", why: "Loud, splashy and laughing is usually play. Real drowning is almost always quieter than this." },
    noodle: { name: "Resting on a noodle", far: "upright, arms over a foam noodle", look: "Chin high, arms draped over the noodle, legs trailing. They’re humming.", ask: "“Is it lunch yet?”", why: "Fine for now. Remember that a noodle is a toy, not a safety device, so keep them in your scan." },
    paddle: { name: "Dog paddling", far: "low in the water, arms working, small splash", look: "Chin at the water, but the mouth stays clear, the eyes are on the ladder, and the ladder is getting closer.", ask: "“Almost. There.”", why: "Close call! The clue is progress. If the paddle stops getting anywhere, this swimmer moves to the top of your list." },
    dive: { name: "Diving for rings", far: "feet in the air, then gone, then back up", look: "Down for about four seconds, up with a ring and a grin, a few breaths, then down again.", ask: "“Got the red one!”", why: "They keep coming back up. Count every time someone goes under, and act if the count gets long." }
  };
  var ROUNDS = [
    { name: "Camp lake, free swim", place: "lake", text: "You’re the lookout. Twelve swimmers are in, and <strong>one</strong> of them needs help right now.", who: ["active", "tread", "float", "splash", "crawl", "snorkel", "noodle", "paddle", "dive", "tread", "crawl", "splash"] },
    { name: "Town pool, hot Saturday", place: "pool", text: "It’s packed and it’s loud. <strong>Two</strong> swimmers need help. They won’t look alike.", who: ["active", "passive", "splash", "snorkel", "splash", "crawl", "float", "dive", "noodle", "splash", "tread", "paddle"] },
    { name: "Ocean beach, outside the break", place: "beach", text: "The lifeguard asked you to help watch while they deal with a lost child. <strong>Two</strong> swimmers need help. One of them is easy to notice.", who: ["distress", "active", "crawl", "tread", "paddle", "float", "snorkel", "tread", "crawl", "noodle", "dive", "splash"] }
  ];
  var SCAN_LIMIT = 30, LOOK = 5, ASK = 3;
  SS.add("ls-scan", SS.custom({
    title: "Read the water", kind: "Lookout simulation", intro: "Nobody is going to yell “I’m drowning.” Watch how everyone moves, then tap the swimmers you’re worried about for a closer look.",
    note: "The clock only moves when you act, so watch as long as you like. The 30 seconds, and what each check costs, are made up for the game. Real drownings are often over in 20 to 60 seconds, and a real lookout never stops scanning.",
    mount: function (body, api) {
      var r = 0, found = 0, total = 0, false1 = 0, notes = [], S = [], sec = 0, t = 0, still = SS.reduce, sel = null, done = false, alive = 0;
      var d = SS.dots(ROUNDS.length), top = h("p.pl-nodeh"), story = h("p.pl-story"), clock = h("p.pl-count", { "aria-live": "polite" }), pic = SS.svg(""), layer = h("div.pl-scene", pic), zone = h("div", { "aria-live": "polite" }), act = h("p.pl-actions");
      var bNext = SS.btn("Next moment", function () { t += 1.05; draw(); }, "btn-outline"), bStill = SS.btn("", function () { still = !still; mode(); }, "btn-outline");
      function mode() { bStill.textContent = still ? "Let them move" : "Freeze the water"; bNext.hidden = !still; if (!still) run(); }
      function bg(p) {
        if (p === "pool") return '<rect width="480" height="420" fill="#D8D2C2"/><rect x="0" y="76" width="480" height="344" fill="#5B9BC8"/><path d="M0 76h480v10H0z" fill="#fff"/><path d="M120 88V420M240 88V420M360 88V420" stroke="#3E7CB1" stroke-width="7" opacity=".45"/><path d="M392 58v50M416 58v50M392 74h24M392 92h24" stroke="#8A96A0" stroke-width="6"/><path d="M20 62h90v-30H20z" fill="#C8453A"/><path d="M20 32h90l-12-14H32z" fill="#F2B632"/>' + txt(65, 53, "SNACKS", 16, "middle", "#fff");
        if (p === "beach") return '<rect width="480" height="420" fill="#DCEBF5"/><rect y="58" width="480" height="362" fill="#5B9BC8"/><path d="M0 58h480" stroke="#17406B" stroke-width="3"/><path d="M330 0h28v62h-28zM430 0h28v70h-28z" fill="#7A5A3B"/><path d="M300 22h180v18H300z" fill="#A97F54"/><path d="M0 396q60-16 120 0t120 0 120 0 120 0v24H0z" fill="#fff" opacity=".8"/>';
        return '<rect width="480" height="420" fill="#DCEBF5"/><path d="M0 74Q60 30 130 60T270 44 400 58 480 40V90H0z" fill="#2F6B50"/><path d="M30 74l16-40 16 40zM90 78l14-36 14 36zM404 76l16-44 16 44z" fill="#1F4D3A"/><rect y="80" width="480" height="340" fill="#5B9BC8"/><path d="M214 66h52l18 46h-88z" fill="#A97F54" stroke="#5E3F28" stroke-width="3"/><path d="M210 78h60M205 90h70M200 102h80" stroke="#5E3F28" stroke-width="2"/><path d="M200 112v14M280 112v14" stroke="#5E3F28" stroke-width="7"/><path d="M0 236q30-8 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" stroke="#F2B632" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round" fill="none"/>';
      }
      function pos(s) { var mv = s.k === "crawl" ? 24 : s.k === "snorkel" ? 14 : s.k === "paddle" ? 10 : 0; return [s.x + (mv ? Math.sin(t * .22 + s.p) * mv : 0), s.y]; }
      function phase(s) { return t * (s.k === "active" ? 1.05 : 1) + s.p; }
      function draw() {
        var R = ROUNDS[r], out = bg(R.place);
        S.forEach(function (s, i) {
          var p = pos(s); if (s.gone) { out += '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 4) + '" rx="26" ry="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>'; }
          else { var flip = Math.cos(t * .22 + s.p) < 0 && (s.k === "crawl" || s.k === "paddle" || s.k === "snorkel") ? "scale(-1 1)" : ""; out += '<g transform="translate(' + n1(p[0]) + " " + n1(p[1]) + ") scale(.82) " + flip + '">' + POSE[s.k](s.o, phase(s)) + "</g>"; }
          if (s.mark) out += '<g transform="translate(' + (p[0] + 28) + " " + (p[1] - 32) + ')"><circle r="11" fill="' + (s.mark === "ok" ? "#1E7145" : "#A6321C") + '" stroke="#fff" stroke-width="2"/>' + (s.mark === "ok" ? '<path d="M-5 0l4 4 7-8" stroke="#fff" stroke-width="3" fill="none"/>' : '<path d="M0-6v7M0 5v1" stroke="#fff" stroke-width="3.500"/>') + "</g>";
          if (sel === s) out += '<ellipse cx="' + n1(p[0]) + '" cy="' + p[1] + '" rx="50" ry="40" fill="none" stroke="#F2B632" stroke-width="5"/>';
          if (s.b) { s.b.style.left = (p[0] - 40) / 4.8 + "%"; s.b.style.top = (p[1] - 40) / 4.2 + "%"; }
        });
        pic.innerHTML = '<svg viewBox="0 0 480 420" aria-hidden="true">' + out + "</svg>";
        var big = zone.querySelector(".ls-big"); if (big && sel) big.innerHTML = closeUp(sel);
      }
      function closeUp(s) { return '<svg viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="#DCEBF5"/><rect y="86" width="360" height="84" fill="#5B9BC8"/>' + sw(s.k, 180, 92, 1.75, phase(s), s.o) + "</svg>"; }
      function run() {
        var me = ++alive, last = 0;
        function tick(now) { if (me !== alive || still || done || !document.contains(layer)) return; if (now - last > 70) { t += Math.min(.25, (now - (last || now)) / 1000 * 2.1); last = now; draw(); } window.requestAnimationFrame(tick); }
        window.requestAnimationFrame(tick);
      }
      function time(n) { sec += n; showClock(); return sec >= SCAN_LIMIT; }
      function showClock() { var left = Math.max(0, SCAN_LIMIT - sec); clock.textContent = left ? "About " + left + " seconds left before someone slips under." : "Out of time."; }
      function load() {
        var R = ROUNDS[r], spots = [], i; sec = 0; sel = null; SS.clear(zone); SS.clear(act); d.now(r);
        for (i = 0; i < 12; i++) spots.push([62 + (i % 4) * 118 + Math.random() * 14 - 7, 150 + Math.floor(i / 4) * 92 + (i % 2) * 14 + Math.random() * 8]);
        spots = SS.shuffle(spots); S.forEach(function (s) { if (s.b) s.b.remove(); });
        S = R.who.map(function (k, j) { return { k: k, x: spots[j][0], y: spots[j][1], p: j * 1.7, o: who(j + r * 3) }; });
        S.slice().sort(function (a, b) { return Math.round((a.y - b.y) / 60) || a.x - b.x; }).forEach(function (s, j) {
          s.b = h("button.pl-hot", { type: "button", "data-k": s.k, "aria-label": "Swimmer " + (j + 1) + ": " + SW[s.k].far, style: { width: 80 / 4.8 + "%", height: 80 / 4.2 + "%" }, onclick: function () { look(s); } }); layer.appendChild(s.b);
        });
        total += S.filter(function (s) { return SW[s.k].help; }).length;
        top.textContent = R.name; story.innerHTML = R.text; showClock(); act.appendChild(bStill); act.appendChild(bNext); mode(); draw();
      }
      function look(s) {
        if (sec >= SCAN_LIMIT || s.mark) return; sel = s; s.asked = false; SS.clear(zone); var K = SW[s.k], over = time(LOOK), say = h("p.pl-story", { html: "<strong>You look closer.</strong> " + K.look });
        zone.appendChild(h("div.pl-art.ls-big", { html: closeUp(s) })); zone.appendChild(say);
        var a = SS.btn("Blow the whistle. They need help.", function () { decide(s, true); }), b = SS.btn("They’re fine. Keep scanning.", function () { decide(s, false); }, "btn-outline"), c = SS.btn("Shout “Are you OK?”", function () { if (s.asked) return; s.asked = true; c.disabled = true; time(ASK); say.innerHTML += " <strong>You shout.</strong> " + K.ask; }, "btn-outline");
        if (over) c.disabled = true; zone.appendChild(h("p.pl-actions", a, b, c)); draw(); a.focus({ preventScroll: true });
      }
      function decide(s, help) {
        var K = SW[s.k], fb = SS.feedback(); sel = null; SS.clear(zone); zone.appendChild(fb);
        if (help && K.help) { found++; s.mark = "help"; fb.say(true, "<strong>" + K.name + ".</strong> " + K.why); }
        else if (help) { false1++; s.mark = "ok"; time(LOOK); fb.say(null, "<strong>False alarm: " + K.name.toLowerCase() + ".</strong> " + K.why + " It cost 5 seconds. Nobody minds a false alarm, so when you can’t tell, act."); }
        else if (K.help) { fb.say(null, "You look away. Keep that swimmer in mind. What would you expect to see if they were really fine?"); }
        else { s.mark = "ok"; fb.say(null, "<strong>" + K.name + ".</strong> " + K.why); }
        draw(); var left = S.filter(function (x) { return SW[x.k].help && x.mark !== "help"; });
        if (!left.length) close(true); else if (sec >= SCAN_LIMIT) close(false);
        else { var f = S.filter(function (x) { return !x.mark; })[0]; if (f) f.b.focus({ preventScroll: true }); }
      }
      function close(ok) {
        d.mark(r, ok); S.forEach(function (s) { s.b.disabled = true; }); SS.clear(act);
        if (!ok) S.forEach(function (s) { if (SW[s.k].help && s.mark !== "help") { s.gone = true; notes.push(s.k); zone.appendChild(h("p.pl-fb.bad", { html: "<strong>You ran out of time, and one swimmer slipped under.</strong> " + SW[s.k].look + " " + SW[s.k].why })); } });
        else zone.appendChild(h("p.pl-how", "Everyone who needed help has been spotted, with about " + Math.max(0, SCAN_LIMIT - sec) + " seconds to spare. The rescuers are moving."));
        draw(); var b = SS.btn(r === ROUNDS.length - 1 ? "See how you did" : "Next watch: " + ROUNDS[r + 1].name, function () { r++; if (r < ROUNDS.length) load(); else end(); }); act.appendChild(b); b.focus({ preventScroll: true });
      }
      function end() {
        done = true; SS.clear(body);
        api.finish(found, total, h("div", h("p", "You spotted " + found + " of the " + total + " swimmers in trouble" + (false1 ? ", with " + false1 + " false alarm" + (false1 > 1 ? "s" : "") + "." : ", with no false alarms.")),
          h("ul", h("li", "Look at the mouth. At water level or under it is bad news."), h("li", "Look for progress. Someone who is swimming gets somewhere."), h("li", "Quiet is a reason to look, not a reason to relax."), h("li", "Not sure? Ask “Are you OK?” No answer means act."))),
          found === total ? "Nothing gets past you." : "Some of them were very quiet. Look again.", true);
      }
      [d, top, story, clock, layer, act, zone].forEach(function (x) { body.appendChild(x); }); load();
      api._x = { find: function () { return S; }, look: look, decide: decide, kill: function () { done = true; } };
    },
    selftest: function (host, assert, api) {
      function click(re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (!b) assert(false, "no button " + re); else b.click(); }
      function play(good) {
        for (var r = 0; r < 3; r++) {
          for (var k = 0; k < 12 && !host.querySelector(".ls-x") && ![].some.call(host.querySelectorAll("button"), function (x) { return /^Next watch|^See how/.test(x.textContent); }); k++) {
            var b = [].filter.call(host.querySelectorAll(".pl-hot"), function (x) { var need = SW[x.getAttribute("data-k")].help; return !x.disabled && !x.used && (good ? need : !need); })[0]; b.used = true; b.click(); click(good ? /^Blow the whistle/ : /^They’re fine/);
          }
          click(/^Next watch|^See how/);
        }
      }
      play(false); assert(host.querySelector(".pl-end") && SS.best("ls-scan") < 3, "checking the wrong swimmers must not earn three stars");
      click(/Play again/); assert(host.querySelectorAll(".pl-hot").length === 12, "12 swimmers"); play(true); assert(SS.best("ls-scan") === 3, "spotting all five earns three stars"); api._x.kill();
    }
  }));

  // ---------- 2. throw bag trainer (seen from above; units are feet) ----------
  var ROPE = 60, FLY = 2;
  var THROWS = [
    { name: "Still water", x: -9, y: 25, v: 0, w: 0, pose: "tired swimmer, looking at you", tol: 3, text: "Noor got tired just past the dock. Calm lake, no wind. Noor is looking right at you, 25 feet out, the same distance as your requirement." },
    { name: "Side wind", x: 10, y: 38, v: 0, w: -1, pose: "waving at you", tol: 3, text: "Tariq is 38 feet out and waving. A steady wind blows from right to left and pushes a flying bag about <strong>1 foot sideways for every 5 feet</strong> it travels." },
    { name: "Off the pool deck", x: 6, y: 18, v: 0, w: 0, no: "passive", pose: "facedown, not moving", tol: 0, text: "Someone is 18 feet out, facedown and still. You shout. Nothing. The bag is already in your hand.", nowhy: "A throw only helps someone who can grab it. This person can’t. Get 911 and the lifeguards moving right now: this one needs a trained rescuer who can bring them out, and then rescue breaths and CPR.", threw: "The line lies right across their back, and nobody takes it. Someone unconscious can’t hold a rope." },
    { name: "Slow river", x: -22, y: 36, v: 3, w: 0, pose: "on their back, looking for you", tol: 3, text: "Mina fell off a tube. The current carries them left to right at <strong>3 feet each second</strong>, and your line needs about <strong>2 seconds</strong> to fly and land." },
    { name: "Too far", x: 14, y: 78, v: 0, w: 0, no: "far", pose: "hanging on to a cooler", tol: 0, text: "Deshawn is about 80 feet out, hanging on to a cooler, head up. Your bag holds <strong>60 feet</strong> of line. A rowboat with life jackets is tied to the dock, and Coach Lindqvist is running to it.", nowhy: "Sixty feet of line can’t cover eighty feet of water. Deshawn has a float and can wait a little, so keep your eyes on them, call for help, and let the trained adult row.", threw: "The bag stops short and splashes. That’s 30 seconds you could have spent helping launch the boat." },
    { name: "River and wind", x: -34, y: 42, v: 5, w: 1, pose: "arms pressing down, not looking", tol: 2, text: "Current: <strong>5 feet each second</strong>, left to right. Wind: also left to right, 1 foot sideways for every 5 feet of throw. This swimmer is wide-eyed and can’t reach out, so the line has to land right on their shoulders." }
  ];
  /* where everything is when the bag lands; pure function so it can be tested */
  function landing(L, ax, ay) {
    var bx = ax + L.w * ay / 5, by = ay, sx = L.x + L.v * FLY, sy = L.y, len = Math.hypot(bx, by) || 1, along = (sx * bx + sy * by) / len, off = (sx * by - sy * bx) / len, past = len - along;
    return { bx: bx, by: by, sx: sx, sy: sy, off: off, past: past, hit: Math.hypot(bx - sx, by - sy) < 1.8, ok: Math.abs(off) <= L.tol && past >= 2 && past <= 22 && len <= ROPE + 0.01, len: len };
  }
  SS.add("ls-throw", SS.custom({
    title: "Throw bag trainer", kind: "Aiming simulation", intro: "You’re on shore with a throw bag. Set your aim, throw, and get the line across the swimmer. Some swimmers shouldn’t get a throw at all.",
    note: "The wind, the current, the two-second throw and the distances (except your own 25 feet) are made up for the game. It teaches the thinking: distance, drift and wind. Your arm has to learn the rest on a field or a pool deck, with a real bag.",
    mount: function (body, api) {
      var i = 0, pts = 0, throws = 0, ax = 0, ay = 30, held = null, busy = false, over = false, X = { sync: false }, d = SS.dots(THROWS.length);
      var top = h("p.pl-nodeh"), story = h("p.pl-story"), pic = SS.svg(""), fb = SS.feedback(), act = h("p.pl-actions"), ctl = h("div.pl-panel"), hold = h("div");
      var PX = 4.6; function sx(x) { return n1(240 + x * PX); } function sy(y) { return n1(400 - y * PX); }
      function topSwimmer(x, y, L) {
        var o = who(i + 2), down = L.no === "passive", up = L.name === "Side wind";
        return '<g transform="translate(' + sx(x) + " " + sy(y) + ')"><ellipse rx="19" ry="17" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/>' + limb(down ? "M0 5V20M0 6L-14 1M0 6L14 1" : up ? "M-4 4L-15 -4M4 4L12 -15" : "M-5 4L-17 1M5 4L17 1", o.s, 6) + '<ellipse cy="5" rx="9" ry="6" fill="' + o.c + '"/><circle r="8.500" fill="' + (down ? o.h : o.s) + '"/>' + (down ? "" : '<path d="M-8.500 0A8.500 8.500 0 0 1 8.500 0Q0-5-8.500 0z" fill="' + o.h + '"/><circle cx="-3" cy="3" r="1.300" fill="' + INK + '"/><circle cx="3" cy="3" r="1.300" fill="' + INK + '"/>') + "</g>";
      }
      function arrow(x, y, len, col) { var s = len > 0 ? 1 : -1; return '<path d="M' + x + " " + y + "h" + len + "m" + -9 * s + " -7l" + 9 * s + " 7l" + -9 * s + ' 7" stroke="' + col + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
      /* f: 0 = before the throw, up to 1 = landed; R = result */
      function draw(f, R) {
        var L = THROWS[i], s = '<svg viewBox="0 0 480 440" role="img" aria-label="View from above. ' + "The swimmer is " + Math.abs(L.x) + " feet to the " + (L.x < 0 ? "left" : "right") + " and " + L.y + ' feet out."><rect width="480" height="440" fill="#5B9BC8"/>', k, me = who(1);
        for (k = 10; k <= 80; k += 10) s += '<path d="M0 ' + sy(k) + 'H480" stroke="#fff" stroke-width="' + (k === 60 ? 2 : 1) + '" opacity="' + (k % 20 ? .22 : .5) + '"/>' + (k % 20 ? "" : txt(6, sy(k) - 4, k + " ft", 14, "start"));
        for (k = -40; k <= 40; k += 10) s += '<path d="M' + sx(k) + " 20V" + sy(0) + '" stroke="#fff" stroke-width="1" opacity=".18"/>';
        if (L.v) [70, 250, 330].forEach(function (y, j) { s += arrow(90 + j * 110, y, 16 + L.v * 8, "#17406B"); });
        if (L.v) s += tag(392, 38, "Current " + L.v + " ft/s");
        if (L.w) s += '<path d="M' + (L.w < 0 ? "420 62q-20-7-40 0t-40 0" : "340 62q20-7 40 0t40 0") + '" stroke="#fff" stroke-width="5" fill="none"/><path d="' + (L.w < 0 ? "M350 52l-13 10 13 10" : "M410 52l13 10-13 10") + '" stroke="#fff" stroke-width="5" fill="none"/>' + tag(384, L.v ? 88 : 40, L.w < 0 ? "Wind, blowing left" : "Wind, blowing right");
        s += '<path d="M0 408q60-12 120-5t120-3 120 3 120-4V440H0z" fill="#B9C98F"/><path d="M214 398h52v42h-52z" fill="#A97F54" stroke="#5E3F28" stroke-width="2.500"/>';
        var px = L.x + L.v * FLY * f, bx = 0, by = 0;
        if (!R) { s += '<path d="M' + sx(0) + " " + sy(0) + "L" + sx(ax) + " " + sy(ay) + '" stroke="' + INK + '" stroke-width="2.500" stroke-dasharray="7 7"/><g transform="translate(' + sx(ax) + " " + sy(ay) + ')"><circle r="12" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M-18 0H18M0-18V18" stroke="' + INK + '" stroke-width="2.500"/></g>'; }
        else { bx = R.bx * f; by = R.by * f; s += '<path d="M' + sx(0) + " " + sy(0) + (f < 1 ? "Q" + sx(bx * .4) + " " + sy(by * .7) + " " : "L") + sx(bx) + " " + sy(by) + '" stroke="#F2B632" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
        s += topSwimmer(px, L.y, L);
        if (L.no === "far") s += '<rect x="' + (+sx(px) - 13) + '" y="' + (+sy(L.y) + 11) + '" width="26" height="14" rx="3" fill="#C8453A" stroke="' + INK + '" stroke-width="2"/><path d="M' + (+sx(px) - 13) + " " + (+sy(L.y) + 16) + 'h26" stroke="#fff" stroke-width="2.500"/>';
        if (R) s += '<g transform="translate(' + sx(bx) + " " + sy(by) + ')"><rect x="-8" y="-9" width="16" height="18" rx="5" fill="#C8453A" stroke="' + INK + '" stroke-width="2"/><path d="M-8-3h16" stroke="#fff" stroke-width="3"/></g>';
        s += '<g transform="translate(240 408)">' + limb("M-7 0L-15 9M7 0L10 -12", me.s, 7) + '<ellipse rx="12" ry="8" fill="' + me.c + '"/><circle r="8" fill="' + me.h + '"/></g>';
        pic.innerHTML = s + "</svg>";
      }
      var s1 = SS.slider("Aim left or right", -45, 45, 1, 0, function (v) { return v === 0 ? "straight out" : Math.abs(v) + " ft " + (v < 0 ? "left" : "right"); }, function (v) { ax = v; draw(0); }), s2 = SS.slider("How far out", 5, ROPE, 1, 30, function (v) { return v + " ft"; }, function (v) { ay = v; draw(0); });
      ctl.appendChild(s1); ctl.appendChild(s2);
      pic.style.cursor = "crosshair";
      pic.addEventListener("click", function (e) { var r = pic.getBoundingClientRect(); if (busy || !r.width) return; var x = (e.clientX - r.left) / r.width * 480, y = (e.clientY - r.top) / r.height * 440; ax = SS.clamp(Math.round((x - 240) / PX), -45, 45); ay = SS.clamp(Math.round((400 - y) / PX), 5, ROPE); s1.set(ax); s2.set(ay); draw(0); });
      function holdAsk() {
        SS.clear(hold); hold.appendChild(h("p.pl-q", "First: what do you do with the free end of the line?"));
        var box = h("div.pl-choices", SS.shuffle([
          { t: "Keep it in my other hand, ready to let go", ok: 1, why: "You keep the line, and you can still drop it if the pull is too strong." },
          { t: "Tie it around my waist so I can’t drop it", why: "Now the swimmer’s weight, or the current, can pull you in with no way out. Never tie yourself to a rescue line." },
          { t: "Leave it on the dock and use both hands", why: "Then the whole line flies out with the bag. It’s a common slip: in one study, about 1 in 5 untrained throwers didn’t hold on to the end." }
        ]).map(function (c) { var b = h("button.pl-choice", { type: "button", "data-ok": c.ok ? "1" : null, onclick: function () { if (held) return; if (c.ok) { held = true; SS.clear(hold); fb.say(true, c.why); setAct(); } else { b.disabled = true; pts -= 1; fb.say(false, c.why); } } }, c.t); return b; }));
        hold.appendChild(box);
      }
      function setAct() {
        SS.clear(act); if (!held) return;
        act.appendChild(SS.btn("Throw", go)); act.appendChild(SS.btn("Don’t throw. It can’t work here.", pass, "btn-outline"));
      }
      function load() { var L = THROWS[i]; throws = 0; busy = false; d.now(i); top.textContent = (i + 1) + ". " + L.name; story.innerHTML = L.text; fb.reset(); ctl.hidden = false; draw(0); if (!held) holdAsk(); setAct(); }
      function nextBtn(won) { d.mark(i, won); SS.clear(act); ctl.hidden = true; var b = SS.btn(i === THROWS.length - 1 ? "See how you did" : "Next swimmer", function () { i++; if (i < THROWS.length) { load(); top.focus && top.focus(); } else end(); }); act.appendChild(b); b.focus({ preventScroll: true }); }
      function pass() {
        if (busy) return; var L = THROWS[i];
        if (L.no) { pts += throws ? 1 : 2; fb.say(true, L.nowhy); nextBtn(!throws); }
        else { fb.say(false, "They’re close enough for your 60-foot line, and a line laid on their shoulders can still save them. Try a throw."); }
      }
      function go() {
        if (busy) return; busy = true; throws++; var L = THROWS[i], R = landing(L, ax, ay);
        if (SS.reduce || X.sync || !window.requestAnimationFrame) { draw(1, R); land(L, R); return; }
        var t0 = null; window.requestAnimationFrame(function step(now) { if (t0 == null) t0 = now; var f = Math.min(1, (now - t0) / 1300); if (!document.contains(pic)) return; draw(f, R); if (f < 1) window.requestAnimationFrame(step); else land(L, R); });
      }
      function land(L, R) {
        busy = false; var a = Math.abs(Math.round(R.off));
        if (L.no) { fb.say(false, L.threw); if (throws >= 2) { fb.say(null, L.nowhy); nextBtn(false); } return; }
        if (R.ok && !R.hit) { pts += throws <= 2 ? 2 : 1; fb.say(true, (L.tol < 3 ? "Right across the shoulders. Their hands close on the line. " : "The line drops across them. “Grab the rope! Not the bag, the rope!” ") + (L.v ? "Now they roll onto their back and swing in to shore like a pendulum while you brace low." : "Stay low, lean back and pull hand over hand, steady, not jerky.")); nextBtn(true); return; }
        var why = R.hit ? "The bag came down on their head. Aim past them so only the line touches." : R.len > ROPE ? "The bag hit the end of the line and stopped short." : R.past < 2 ? "Too short. The bag has to sail <strong>past</strong> them so the line falls across." : Math.abs(R.off) > L.tol ? "The line landed about " + a + " " + (a === 1 ? "foot" : "feet") + " to the " + (R.off > 0 ? "left" : "right") + " of them." + (L.v && R.off > 0 ? " They drifted while the bag was in the air. Aim for where they’ll <strong>be</strong>, not where they are." : "") + (L.w ? " Did you allow for the wind?" : "") : "That’s so far past them that most of your line is wasted, and a miss takes longer to pull in.";
        if (throws >= 4) { fb.say(null, why + " By now a trained rescuer has taken over. In the real world you’d keep throwing. A good aim here was about " + Math.abs(best(L)[0]) + " ft " + (best(L)[0] < 0 ? "left" : "right") + " and " + best(L)[1] + " ft out."); nextBtn(false); return; }
        fb.say(false, why + " Pull the line in and throw again. Don’t stop to pack the bag.");
        setTimeout(function () { if (!busy && THROWS[i] === L && !ctl.hidden && document.contains(pic)) draw(0); }, X.sync ? 0 : 2200);
      }
      function best(L) { for (var y = Math.min(ROPE - 6, L.y + 7), x = -45; x <= 45; x++) { var R = landing(L, x, y); if (R.ok && !R.hit && Math.abs(R.off) < 1) return [x, y]; } return [0, 0]; }
      function end() { over = true; SS.clear(body); pts = Math.max(0, pts); api.finish(pts, 12, h("ul", h("li", "Past them, never at them. The line does the work."), h("li", "Moving water: aim for where they will be when the line lands."), h("li", "Wind: aim into it, and use something with some weight."), h("li", "Out of range, or not able to grab? Change the plan. Don’t waste the throw.")), pts >= 11 ? "They all got a line, or the right call." : "Your aim is getting there.", true); }
      [d, top, story, pic, hold, ctl, act, fb].forEach(function (x) { body.appendChild(x); }); load();
      X.aim = function (a, b) { ax = a; ay = b; draw(0); }; X.go = go; X.pass = pass; X.best = best; api._x = X;
    },
    selftest: function (host, assert, api) {
      function click(re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); else assert(false, "no button " + re); }
      function play(smart) {
        api._x.sync = true; click(/^Keep it in my other hand/);
        THROWS.forEach(function (L) {
          if (smart && L.no) api._x.pass(); else for (var k = 0; k < 4 && !/Next swimmer|See how/.test(host.querySelector(".pl-actions").textContent); k++) { if (smart) { var b = api._x.best(L); assert(b[1], "no good aim for " + L.name); api._x.aim(b[0], b[1]); } else api._x.aim(L.x, Math.min(60, L.y)); api._x.go(); }
          click(/^Next swimmer|^See how/);
        });
      }
      play(false); assert(host.querySelector(".pl-end") && SS.best("ls-throw") < 3, "throwing straight at people must not earn three stars"); click(/Play again/); play(true); assert(SS.best("ls-throw") === 3, "good aim and good judgment earn three stars");
    }
  }));

  // ---------- 3. mark the last seen point ----------
  var ICON = {
    flag: '<path d="M0 14V-18" stroke="#1B1F1D" stroke-width="4"/><path d="M2-18h20l-5 7 5 7H2z" fill="#C8453A" stroke="#1B1F1D" stroke-width="1.500"/>',
    barn: '<path d="M-18 14V-3L0-16 18-3V14z" fill="#A6321C" stroke="#1B1F1D" stroke-width="2"/><path d="M-6 14V2H6V14M-6 2l12 12M6 2L-6 14" stroke="#fff" stroke-width="2" fill="none"/>',
    tower: '<path d="M-9 14L-6-4M9 14L6-4M-8 6H8" stroke="#1B1F1D" stroke-width="3"/><rect x="-13" y="-20" width="26" height="17" rx="6" fill="#DCEBF5" stroke="#1B1F1D" stroke-width="2"/>',
    pine: '<path d="M0 14V4" stroke="#5E3F28" stroke-width="5"/><path d="M-14 6L0-10 14 6zM-10-4L0-20 10-4z" fill="#1F4D3A" stroke="#1B1F1D" stroke-width="1.500"/>',
    cabin: '<path d="M-17 13V-3h34V13z" fill="#B98A55" stroke="#1B1F1D" stroke-width="2"/><path d="M-21-2L0-17 21-2z" fill="#5E3F28" stroke="#1B1F1D" stroke-width="2"/><rect x="-5" y="2" width="9" height="11" fill="#F2B632"/>'
  };
  var LNAME = { flag: "Flagpole", barn: "Red barn", tower: "Water tower", pine: "Tall pine", cabin: "Cabin" };
  var MARKS = [
    { name: "The swim dock", you: [240, 300], la: "flag", marks: { flag: [130, 30], barn: [420, 34], tower: [270, 28], pine: [36, 92], cabin: [450, 175] }, p: [177.5, 146.6], text: "You’re on the south dock. Leo just let go of a float and is going under.",
      wit: [
        { id: "June", at: [30, 215], best: true, say: "“From the west shore? Straight in line with the red barn.”", why: "June’s line crosses yours at almost a right angle, so the crossing is sharp and the search area is small." },
        { id: "Ravi", at: [292, 302], say: "“I’m right next to you. Same as you, just left of the flagpole.”", why: "Ravi stood next to you, so the two lines run almost side by side. They cross in a long, thin smear of water." },
        { id: "Sam", at: [345, 225], bad: true, say: "“From my canoe it was in line with the pine. I think. I’ve been spinning since.”", why: "A drifting boat turns and moves. A line only works if you know exactly where it was seen from." }
      ] },
    { name: "East shore, breezy", you: [450, 190], la: "cabin", marks: { cabin: [30, 110], barn: [40, 235], flag: [110, 30], tower: [270, 28], pine: [405, 42] }, p: [239, 149.8], text: "You’re on the east bank. A paddler flipped out of a kayak with no life jacket, and their head is sinking.",
      wit: [
        { id: "Amara", at: [200, 302], best: true, say: "“I was on the south beach. In line with the water tower.”", why: "Amara looked north while you looked west. Lines that cross like a plus sign pin the spot down." },
        { id: "Kofi", at: [28, 172], say: "“I was on the west bank. I was looking right at you!”", why: "Kofi was across the lake on nearly the same line as you, only from the other end. Two people on one line tell you no more than one person." },
        { id: "A beach ball", at: [325, 128], bad: true, ball: true, say: "Beatriz threw a beach ball at the spot a minute ago.", why: "A good instinct, but the breeze has been pushing the ball ever since. It marks where the wind is, not where the person is." }
      ] },
    { name: "The pond by the road", you: [110, 300], la: "pine", marks: { pine: [300, 26], tower: [185, 28], flag: [62, 62], barn: [425, 52], cabin: [30, 122] }, p: [203.3, 165.5], text: "A swimmer from another group stopped moving and is going down. The water is brown, and you can’t see your own feet in it.",
      wit: [
        { id: "Farid", at: [450, 229], best: true, say: "“From the east side, dead in line with the cabin.”", why: "Farid’s line comes from the far side at a wide angle. That’s the crossing you want." },
        { id: "Owen", at: [168, 302], say: "“I was a few steps down the beach. In line with that pine, more or less.”", why: "A few steps apart isn’t enough. The lines barely spread, so the crossing is a guess." },
        { id: "The raft crew", at: [330, 140], bad: true, say: "“We looked down for a second, and when we looked up they were gone.”", why: "They didn’t see the moment, so they can’t give you a line. Never take your eyes off someone in trouble." }
      ] }
  ];
  SS.add("ls-mark", SS.custom({
    title: "Mark the spot", kind: "Last seen point", intro: "When someone goes under, the water closes and looks the same everywhere. Use landmarks and a second witness to find the spot again.",
    note: "The lakes, distances and minutes are made up for the game. Your job from shore is the line: where you stood, and what was straight behind the person. Searching underwater is for trained people with the right gear.",
    mount: function (body, api) {
      var i = 0, pts = 0, max = 0, stage = 0, gone = false, line1 = false, wi = null, pin = [240, 160], slip = false, triedW = 0;
      var d = SS.dots(MARKS.length), top = h("p.pl-nodeh"), story = h("p.pl-story", { "aria-live": "polite" }), view = SS.svg(""), vcap = h("p.pl-how", "What you see from where you stand:"), pic = SS.svg(""), layer = h("div.pl-scene", pic), fb = SS.feedback(), act = h("p.pl-actions");
      function M() { return MARKS[i]; }
      function ang(a, b) { return Math.atan2(a[1] - b[1], b[0] - a[0]); }
      function drawView() {
        var m = M(), y = m.you, c = 0, s, ks = Object.keys(m.marks), mid = ang(y, m.p) + (i === 1 ? .12 : i === 2 ? -.12 : .1), F = 230;
        s = '<svg viewBox="0 0 480 170" role="img" aria-label="' + (gone ? "The skyline across the water. The swimmer is gone." : "Straight behind the swimmer you see the " + LNAME[m.la].toLowerCase() + ".") + '"><rect width="480" height="170" fill="#DCEBF5"/><path d="M0 72q60-20 130-8t150-6 110 4 90-8V90H0z" fill="#2F6B50"/><rect y="84" width="480" height="86" fill="#5B9BC8"/>';
        ks.forEach(function (k) { var a = mid - ang(y, m.marks[k]); while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; if (Math.abs(a) < 1.05) { c = 240 + a * F; s += g(c, 66, 1.35, ICON[k]); } });
        var px = 240 + (mid - ang(y, m.p)) * F;
        s += gone ? "" : sw("active", px, 118, .95, 1, who(i + 1)); pic.dummy = px;
        view.innerHTML = s + "</svg>"; view.hidden = false;
      }
      function wedge(from, to, col, half) {
        var a = Math.atan2(to[1] - from[1], to[0] - from[0]), L = 520, h2 = half * Math.PI / 180;
        return '<path d="M' + from + "L" + n1(from[0] + Math.cos(a - h2) * L) + " " + n1(from[1] + Math.sin(a - h2) * L) + "L" + n1(from[0] + Math.cos(a + h2) * L) + " " + n1(from[1] + Math.sin(a + h2) * L) + 'z" fill="' + col + '" opacity=".3"/><path d="M' + from + "L" + n1(from[0] + Math.cos(a) * L) + " " + n1(from[1] + Math.sin(a) * L) + '" stroke="' + col + '" stroke-width="3" stroke-dasharray="10 6"/>';
      }
      function drawMap(reveal) {
        var m = M(), s = '<svg viewBox="0 0 480 330" aria-hidden="true"><rect width="480" height="330" fill="#B9C98F"/><path d="M64 70Q100 44 180 54T330 52Q420 56 424 110T422 222Q410 282 320 280T170 284Q70 284 58 220T64 70z" fill="' + (i === 2 ? "#A99A6B" : "#5B9BC8") + '" stroke="#F7F5EF" stroke-width="5"/>';
        if (line1) s += wedge(m.you, m.p, "#F2B632", 4);
        if (wi && !wi.bad) s += wedge(wi.at, m.p, "#17406B", 4);
        Object.keys(m.marks).forEach(function (k) { s += g(m.marks[k][0], m.marks[k][1], 1, ICON[k]); });
        m.wit.forEach(function (x, j) { var a = x.at; if (stage < 2 && !wi) return; s += x.ball ? '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="10" fill="#fff" stroke="#C8453A" stroke-width="4"/>' : g(a[0], a[1], 1, '<circle r="11" fill="' + who(j + i + 3).c + '" stroke="#fff" stroke-width="2.500"/><circle r="6" fill="' + who(j + i + 3).h + '"/>'); s += tag(a[0] < 60 ? 46 : a[0] > 420 ? 440 : a[0], a[1] > 280 ? 321 : a[1] + 28, x.ball ? "Ball" : x.id.replace("The raft crew", "Raft"), 14); });
        s += g(m.you[0], m.you[1], 1, '<circle r="13" fill="#F2B632" stroke="#1B1F1D" stroke-width="3"/>') + (m.you[1] > 280 ? tag(m.you[0] - 42, 320, "You", 14) : tag(m.you[0] - 6, m.you[1] - 20, "You", 14));
        if (stage === 3 || reveal) s += '<g transform="translate(' + pin[0] + " " + pin[1] + ')"><path d="M0 0Q-13-16-13-24A13 13 0 0 1 13-24Q13-16 0 0z" fill="#C8453A" stroke="#1B1F1D" stroke-width="2.500"/><circle cy="-24" r="5" fill="#fff"/></g>';
        if (reveal) s += '<circle cx="' + m.p[0] + '" cy="' + m.p[1] + '" r="16" fill="none" stroke="#fff" stroke-width="4"/><circle cx="' + m.p[0] + '" cy="' + m.p[1] + '" r="4" fill="#fff"/>';
        pic.innerHTML = s + "</svg>";
      }
      function hots(list, fn) { [].forEach.call(layer.querySelectorAll(".pl-hot"), function (b) { b.remove(); }); list.forEach(function (o) { layer.appendChild(h("button.pl-hot", { type: "button", "data-m": o.id, "aria-label": o.label, style: { left: (o.at[0] - 28) / 4.8 + "%", top: (o.at[1] - 28) / 3.3 + "%", width: 56 / 4.8 + "%", height: 56 / 3.3 + "%" }, onclick: function () { fn(o.id); } })); }); }
      function area(w) { var m = M(), a = Math.abs(Math.sin(ang(m.you, m.p) - ang(w.at, m.p))), k = 2 * Math.tan(4 * Math.PI / 180); return Math.hypot(m.you[0] - m.p[0], m.you[1] - m.p[1]) * k * Math.hypot(w.at[0] - m.p[0], w.at[1] - m.p[1]) * k / Math.max(a, .06); }
      function load() {
        stage = 0; gone = false; line1 = false; wi = null; slip = false; triedW = 0; pin = [240, 165]; d.now(i); top.textContent = (i + 1) + ". " + M().name; story.innerHTML = M().text + " <strong>Look at what is straight behind the swimmer.</strong>"; fb.reset(); layer.hidden = true; vcap.hidden = false; hots([], null); drawView(); SS.clear(act); act.appendChild(SS.btn("I’ve got it. They go under.", under));
      }
      function under() { gone = true; stage = 1; drawView(); layer.hidden = false; drawMap(); SS.clear(act); story.innerHTML = "The water closed. You haven’t moved your feet. <strong>On the map, tap the landmark that was straight behind them.</strong>"; hots(Object.keys(M().marks).map(function (k) { return { id: k, at: M().marks[k], label: LNAME[k] }; }), pickMark); }
      function pickMark(k) {
        if (stage !== 1) return; var m = M(); if (!slip) max += 0;
        if (k !== m.la) { slip = true; fb.say(false, "Not the " + LNAME[k].toLowerCase() + ". Think back to the picture: what stood right behind the swimmer’s head?"); return; }
        if (!slip) pts++; line1 = true; stage = 2; view.hidden = true; vcap.hidden = true; fb.say(true, "You drew your line: from your feet to the " + LNAME[k].toLowerCase() + ". They’re somewhere along it. A person’s aim is never perfect, so the line is really a thin wedge."); ask();
      }
      function ask() {
        var m = M(); drawMap(); hots([], null); story.innerHTML = "One line isn’t a spot. You have time to question <strong>one more witness</strong>. Who helps the most?"; SS.clear(act);
        m.wit.forEach(function (w) { act.appendChild(SS.btn("Ask: " + w.id, function () { pickWit(w); }, "btn-outline")); });
      }
      function pickWit(w) {
        if (stage !== 2) return; triedW++; wi = w;
        if (!w.best) { var b = M().wit.filter(function (x) { return x.best; })[0]; drawMap(); fb.say(false, w.say + " " + w.why + (w.bad ? "" : " That leaves about " + Math.max(2, Math.round(area(w) / area(b))) + " times as much water to search.") + " Ask someone else."); return; }
        if (triedW === 1) pts++; stage = 3; hots([], null); fb.say(true, w.say + " " + w.why); story.innerHTML = "<strong>Put the pin where the lines cross.</strong> Tap the map, or use the arrows."; drawMap(); SS.clear(act);
        [["Left", -8, 0], ["Right", 8, 0], ["Up", 0, -8], ["Down", 0, 8]].forEach(function (a) { act.appendChild(SS.btn(a[0], function () { pin = [SS.clamp(pin[0] + a[1], 40, 440), SS.clamp(pin[1] + a[2], 50, 290)]; drawMap(); }, "btn-outline")); });
        act.appendChild(SS.btn("Mark it", mark));
      }
      pic.addEventListener("click", function (e) { if (stage !== 3) return; var r = pic.getBoundingClientRect(); if (!r.width) return; pin = [Math.round((e.clientX - r.left) / r.width * 480), Math.round((e.clientY - r.top) / r.height * 330)]; drawMap(); });
      function mark() {
        if (stage !== 3) return; var m = M(), off = Math.hypot(pin[0] - m.p[0], pin[1] - m.p[1]), ok = off <= 18; stage = 4; if (ok) pts++; drawMap(true); fb.say(ok ? true : null, ok ? "That’s it, within about " + Math.max(5, Math.round(off)) + " feet. Rescuers can go straight there." : "You’re about " + Math.round(off) + " feet off. The white circle is where the lines crossed. Trust the lines, not your gut: open water fools everyone."); d.mark(i, ok && !slip && triedW === 1);
        SS.clear(act); var b = SS.btn(i === 2 ? "One last decision" : "Next lake", function () { i++; if (i < 3) load(); else last(); }); act.appendChild(b); b.focus({ preventScroll: true });
      }
      function last() {
        layer.hidden = true; fb.reset(); SS.clear(act); top.textContent = "You have the spot. Now what?"; story.innerHTML = "It’s the brown pond. You’re 13, nobody here has rescue training, and 911 says the crew is six minutes out."; var fin = false;
        var box = h("div.pl-choices", SS.shuffle([
          { t: "Leave Farid and yourself pointing along your lines, and send someone to lead the crew in.", ok: 1, why: "Two people who hold still are a living map. When the crew arrives, they search one small patch instead of a whole pond." },
          { t: "Swim out to the pin with a friend and take turns feeling around with your feet.", why: "You can’t see hazards, the bottom or each other in brown water. This is how one emergency becomes three." },
          { t: "Walk everyone over to the near shore so they can all look at the spot together.", why: "The moment you walk away, you lose your line. Stay put, keep pointing, and let the others do the moving." }
        ]).map(function (c) { var b = h("button.pl-choice", { type: "button", onclick: function () { if (fin) return; b.classList.add(c.ok ? "ok" : "no"); fb.say(!!c.ok, c.why); if (!c.ok) { box.miss = true; b.disabled = true; return; } fin = true; if (!box.miss) pts++; var e = SS.btn("See how you did", end); act.appendChild(e); e.focus({ preventScroll: true }); } }, c.t); return b; }));
        body.insertBefore(box, fb);
      }
      function end() { SS.clear(body); api.finish(pts, 10, h("ul", h("li", "Lock your line first: feet still, eyes on the spot, one landmark straight behind it."), h("li", "The best second witness stands far off to the side, not next to you."), h("li", "Boats, balls and floats drift. The shore doesn’t.")), pts >= 9 ? "A search team would want you on the shore." : "Good start. Try for sharper crossings.", true); }
      [d, top, story, vcap, view, layer, act, fb].forEach(function (x) { body.appendChild(x); }); load();
      api._x = { pin: function (p) { pin = p; drawMap(); }, m: M };
    },
    selftest: function (host, assert, api) {
      function click(re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); else assert(false, "no button " + re); }
      function play(good) {
        MARKS.forEach(function (m) {
          click(/^I’ve got it/); if (!good) host.querySelector('[data-m="barn"]').click(); host.querySelector('[data-m="' + m.la + '"]').click(); if (!good) click(new RegExp("^Ask: " + m.wit[1].id)); click(new RegExp("^Ask: " + m.wit[0].id)); if (good) api._x.pin(m.p); click(/^Mark it/); click(/^Next lake|^One last/);
        });
        click(/^Leave Farid/); click(/^See how/);
      }
      MARKS.forEach(function (m) { [[m.you, m.marks[m.la]]].forEach(function (z) { var a = Math.atan2(m.p[1] - z[0][1], m.p[0] - z[0][0]), b = Math.atan2(z[1][1] - z[0][1], z[1][0] - z[0][0]); assert(Math.abs(a - b) < .03, "landmark in line for " + m.name); }); });
      play(false); assert(host.querySelector(".pl-end") && SS.best("ls-mark") < 3, "guessing must not earn three stars"); click(/Play again/); play(true); assert(SS.best("ls-mark") === 3, "careful marking earns three stars");
    }
  }));

  // ---------- 4. run the swim ----------
  var COVES = [
    { id: "mill", ok: true, t: "Mill Cove", s: "You can see the bottom everywhere. Gravel, 11 feet at its deepest, no current. A 10-minute walk from camp.", why: "Clear water no deeper than 12 feet, no current and a clean bottom. The walk is worth it." },
    { id: "lily", t: "Lily Cove", s: "Two minutes from camp, with a rope swing. Brown water: treading, you can’t see your feet. 10 feet at its deepest.", why: "Water where you can’t see your own feet while treading counts as turbid, and then the limit is 8 feet. If someone sank here, nobody could see them." },
    { id: "narrow", t: "The Narrows", s: "Clear and sandy, 9 feet deep, with a picnic table. A steady current slides toward the spillway, and the boat ramp is next door.", why: "Moving water that heads toward danger, plus boats. Safe Swim Defense wants the swimmers kept away from both." }
  ];
  var SPOT = {
    chair: { at: [240, 356], n: "Raised chair at the foot of the dock" }, mid: { at: [240, 262], n: "Middle of the dock" }, end: { at: [240, 168], n: "End of the dock" }, shallow: { at: [40, 300], n: "Shore beside the shallow area" },
    raft: { at: [382, 96], n: "Raft in the swimmer area" }, rock: { at: [446, 208], n: "Boulder on the far bank" }, gate: { at: [404, 352], n: "Check-in gate on the path" }, tree: { at: [84, 374], n: "Shade tree behind the boathouse" }
  };
  var CREW = [
    { id: "look", t: "Lookout", hint: "Watches, never rescues", p: 1 }, { id: "r1", t: "Rescuer 1", hint: "Trained, strong swimmer", p: 1 }, { id: "r2", t: "Rescuer 2", hint: "Trained, strong swimmer", p: 1 }, { id: "r3", t: "Rescuer 3", hint: "Trained, strong swimmer", p: 1 },
    { id: "gear", t: "Throw bag, ring and pole", hint: "Rescue gear" }, { id: "board", t: "Buddy board", hint: "24 name tags" }, { id: "kit", t: "First aid kit and phone", hint: "911 works from here" }
  ];
  function isAt(p, k, list) { return list.indexOf(p[k]) >= 0; }
  function resc(p, list) { return ["r1", "r2", "r3"].some(function (r) { return isAt(p, r, list); }); }
  var DAY = [
    { t: "1:00. Twenty-four Scouts reach the cove, all in a hurry.", at: "gate", ok: function (p) { return isAt(p, "board", ["gate"]); }, y: "Everyone passes the board, so everyone turns a tag. You know exactly who is in the water: 24.", n: "The board isn’t where people walk in, so two Scouts slip past it. Your count will be wrong all afternoon." },
    { t: "1:20. The lookout calls “Buddies!”", at: "chair", ok: function (p) { return isAt(p, "look", ["chair"]); }, y: "From the raised chair, the lookout sees all three areas and everyone hears the call. Hands go up before the slow count of 10.", n: function (p) { return ({ rock: "The lookout can see everyone from the boulder, but nobody can hear them.", tree: "The boathouse hides half the swimmers from the lookout.", raft: "The raft sits low, and the shallow area is hidden behind the dock.", mid: "Half of the swimmers are always behind the lookout’s back.", end: "The whole shallow area is behind the lookout’s back.", gate: "Trees along the path block the view of the shallow area." })[p.look] || "From here the lookout can’t see the whole swim."; } },
    { t: "1:35. A nonswimmer slips in chest-deep water and panics.", at: "shallow", ok: function (p) { return resc(p, ["shallow", "chair"]); }, y: "A rescuer is a few steps away and has them standing again in seconds.", n: "No rescuer is anywhere near the shallow area. People forget it, because it looks like the safe part." },
    { t: "1:50. Cramp! A swimmer stops near the far line.", at: "raft", ok: function (p) { return resc(p, ["raft", "end", "rock"]); }, y: "The nearest rescuer talks to them right away: “Roll onto your back. I’m coming with a float.”", n: "Every rescuer is back by the beach. The far line is the longest swim there is." },
    { t: "2:05. A tired beginner is stuck 15 feet off the side of the dock.", at: "mid", ok: function (p) { return isAt(p, "gear", ["mid", "end"]) && resc(p, ["mid", "end", "chair"]); }, y: "Someone grabs the pole off the dock, sweeps it under the beginner’s arm, and nobody has to get wet.", n: function (p) { return isAt(p, "gear", ["mid", "end"]) ? "The pole is right there on the dock, but no rescuer is close enough to use it." : "The pole and throw bag aren’t on the dock. A dry rescue turns into a wet one."; } },
    { t: "2:20. Two calls at once, from opposite ends.", at: "end", ok: function (p) { var s = ["r1", "r2", "r3"].map(function (r) { return p[r]; }); return s.every(function (x) { return x && x !== "tree" && x !== "gate"; }) && s[0] !== s[1] && s[1] !== s[2] && s[0] !== s[2]; }, y: "Three rescuers in three places. Two go, one shifts to cover, and the lookout stays in the chair and keeps watching everybody else.", n: "Your rescuers are bunched up or off the water, so one call goes unanswered. Leaving the lookout’s post isn’t the fix, because then no one is watching." },
    { t: "2:40. Thunder, far off. Everybody out.", at: "gate", ok: function (p) { return isAt(p, "board", ["gate", "chair"]) && isAt(p, "kit", ["gate", "chair", "mid"]); }, y: "All 24 tags turn in two minutes, and the phone is right there to check the radar. Nobody goes back in until 30 minutes after the last rumble.", n: function (p) { return isAt(p, "kit", ["gate", "chair", "mid"]) ? "Without the board by the way out, nobody can say for sure that everyone is out." : "The kit and the phone are out of the way, just when you need the radar and a head count."; } }
  ];
  SS.add("ls-lake", SS.custom({
    title: "You run the swim", kind: "Plan it, then live with it", intro: "Twenty-four Scouts, one hot afternoon. Pick the cove, place your crew and gear, then find out what the day throws at you.",
    note: "In real life a trained adult age 21 or older is in charge of every Scouting swim. Your plan is practice for thinking the way they do. The cove and its emergencies are made up. The rules in it, such as 12 feet, 30 minutes and one rescuer for every 10 people, are real.",
    mount: function (body, api) {
      var p = {}, pick = null, stage = h("div.pl-stage", { tabindex: "-1" }), slip = 0, runs = 0; body.appendChild(stage);
      function cove() {
        SS.clear(stage); var fb = SS.feedback(), next = h("p.pl-actions"), go = false; stage.appendChild(h("p.pl-nodeh", "Step 1. Where do you swim?"));
        stage.appendChild(h("div.pl-choices", SS.shuffle(COVES).map(function (c) { var b = h("button.pl-choice", { type: "button", "data-cove": c.id, onclick: function () { if (go) return; b.classList.add(c.ok ? "ok" : "no"); fb.say(!!c.ok, c.why); if (!c.ok) { slip++; b.disabled = true; return; } go = true; var n = SS.btn("Set up Mill Cove", place); next.appendChild(n); n.focus({ preventScroll: true }); } }, h("strong", c.t + ". "), c.s); return b; })));
        stage.appendChild(fb); stage.appendChild(next);
      }
      function map(ev) {
        var s = '<svg viewBox="0 0 480 400" aria-hidden="true"><rect width="480" height="400" fill="#B9C98F"/><path d="M56 40Q150 10 260 20T440 60Q440 160 420 220T400 312Q300 330 240 326T66 326Q50 240 52 170T56 40z" fill="#5B9BC8" stroke="#F7F5EF" stroke-width="6"/><path d="M62 236H222V322H66Q60 280 62 236z" fill="#A9D3EA"/><path d="M258 206H416Q408 250 400 308 330 324 258 324z" fill="#83BADB"/>' +
          '<path d="M62 236H220M258 206H418" stroke="#F2B632" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round"/><path d="M80 52Q160 34 260 38T424 74" stroke="#F2B632" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round" fill="none"/>' +
          '<path d="M222 150h36v188h-36z" fill="#A97F54" stroke="#5E3F28" stroke-width="2.500"/><path d="M222 180h36M222 210h36M222 240h36M222 290h36" stroke="#5E3F28" stroke-width="1.500"/><rect x="352" y="76" width="60" height="40" rx="4" fill="#A97F54" stroke="#5E3F28" stroke-width="2.500"/><path d="M420 200l14-22 26 2 16 26-14 28-34-2z" fill="#8A96A0" stroke="#4A5560" stroke-width="2.500"/><path d="M112 340h58v46h-58z" fill="#A6321C" stroke="#1B1F1D" stroke-width="2.500"/><path d="M106 342l35-16 35 16z" fill="#5E3F28" stroke="#1B1F1D" stroke-width="2"/><circle cx="84" cy="374" r="24" fill="#2F6B50"/><path d="M216 340h48v34h-48z" fill="#F7F5EF" stroke="#1B1F1D" stroke-width="2.500"/><path d="M372 400q10-34 32-48t76-20" stroke="#E6D9B0" stroke-width="16" fill="none"/>' +
          txt(142, 258, "Nonswimmers", 15) + txt(142, 275, "waist to chest deep", 14, "middle", INK, 600) + txt(330, 234, "Beginners", 15) + txt(330, 251, "just over your head", 14, "middle", INK, 600) + txt(150, 100, "Swimmers", 16) + txt(150, 118, "up to 11 feet", 14, "middle", INK, 600);
        for (var k = 0; k < 8; k++) { var q = [[90, 296], [130, 300], [178, 292], [300, 282], [352, 290], [120, 160], [320, 150], [180, 190]][k]; s += g(q[0], q[1], .55, '<circle r="11" fill="' + who(k).h + '"/><path d="M-22 10q11-7 22 0t22 0" stroke="#fff" stroke-width="4" fill="none"/>'); }
        Object.keys(SPOT).forEach(function (k) {
          var a = SPOT[k].at, here = CREW.filter(function (c) { return p[c.id] === k; }); if (!here.length) s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="17" fill="#fff" opacity=".85" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/><path d="M' + (a[0] - 6) + " " + a[1] + "h12M" + a[0] + " " + (a[1] - 6) + 'v12" stroke="' + INK + '" stroke-width="2.500"/>';
          here.forEach(function (c, j) {
            var x = a[0] + (here.length > 1 ? (j ? 17 : -17) : 0), y = a[1], col = c.id === "look" ? "#F2B632" : c.p ? "#C8453A" : c.id === "kit" ? "#1F4D3A" : "#fff";
            s += '<g transform="translate(' + x + " " + y + ')"><circle r="16" fill="' + col + '" stroke="' + INK + '" stroke-width="2.500"/>' + (c.id === "look" ? '<path d="M-10 0q10-10 20 0-10 10-20 0z" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><circle r="3.500" fill="#1B1F1D"/>' : c.p ? txt(0, 6, "R" + c.id.charAt(1), 15, "middle", "#fff") : c.id === "gear" ? '<circle r="7" fill="none" stroke="#C8453A" stroke-width="5"/>' : c.id === "board" ? '<path d="M-8-8h16v16h-16z" fill="#B98A55" stroke="#1B1F1D" stroke-width="1.500"/><path d="M-4-4v0M0-4v0M4-4v0M-4 0v0M0 0v0M4 0v0M-4 4v0M0 4v0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' : '<path d="M-7 0h14M0-7v14" stroke="#fff" stroke-width="5"/>') + "</g>";
          });
        });
        if (ev) { var e = SPOT[ev].at; s += '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="34" fill="none" stroke="#1B1F1D" stroke-width="7"/><circle cx="' + e[0] + '" cy="' + e[1] + '" r="34" fill="none" stroke="#F2B632" stroke-width="4"/>'; }
        return s + "</svg>";
      }
      function place() {
        SS.clear(stage); pick = pick || null; var pic = SS.svg(map()), layer = h("div.pl-scene", pic), tray = h("div.pl-tray2", { role: "group", "aria-label": "Crew and gear" }), msg = h("p.pl-how", { "aria-live": "polite" }), go = SS.btn("Open the swim", live), list = h("ul.pl-found");
        function redraw() {
          pic.innerHTML = map(); SS.clear(tray); SS.clear(list); var left = 0;
          CREW.forEach(function (c) {
            var b = h("button.pl-chip2", { type: "button", "data-c": c.id, "aria-pressed": pick === c.id ? "true" : "false", onclick: function () { pick = pick === c.id ? null : c.id; redraw(); var z = tray.querySelector('[data-c="' + c.id + '"]'); if (z) z.focus({ preventScroll: true }); } }, h("strong", (p[c.id] ? "✓ " : "") + c.t), h("span", c.hint));
            SS.drag(b, { targets: function () { return [].slice.call(layer.querySelectorAll(".pl-hot")); }, drop: function (t) { pick = c.id; put(t.getAttribute("data-s")); } }); tray.appendChild(b); if (!p[c.id]) left++; else list.appendChild(h("li", h("strong", c.t + ": "), SPOT[p[c.id]].n));
          });
          go.disabled = left > 0; msg.textContent = pick ? "Now tap a spot on the map for: " + CREW.filter(function (c) { return c.id === pick; })[0].t : left ? "Tap a crew member or some gear, then tap a spot. " + left + " to go. Two fit at each spot." : "Everything has a place. Move anything you like, or open the swim.";
        }
        function put(k) {
          if (!pick) { msg.textContent = SPOT[k].n + ". Pick a crew member or some gear first."; return; }
          var here = CREW.filter(function (c) { return p[c.id] === k && c.id !== pick; }); if (here.length > 1) { msg.textContent = "That spot is full. Move something out first."; return; }
          p[pick] = k; pick = null; redraw();
        }
        Object.keys(SPOT).forEach(function (k) { var a = SPOT[k].at; layer.appendChild(h("button.pl-hot", { type: "button", "data-s": k, "aria-label": SPOT[k].n, title: SPOT[k].n, style: { left: (a[0] - 30) / 4.8 + "%", top: (a[1] - 30) / 4 + "%", width: 60 / 4.8 + "%", height: 60 / 4 + "%" }, onclick: function () { put(k); } })); });
        [h("p.pl-nodeh", "Step 2. Who and what goes where?"), tray, msg, layer, list, h("p.pl-actions", go)].forEach(function (x) { stage.appendChild(x); }); redraw();
      }
      function live() {
        runs++; SS.clear(stage); var i = 0, good = 0, pic = SS.svg(map()), d = SS.dots(DAY.length), log = h("ol.pl-log2"), next = SS.btn("What happens next?", step), act = h("p.pl-actions", next);
        [h("p.pl-nodeh", "Step 3. The afternoon"), d, pic, log, act].forEach(function (x) { stage.appendChild(x); }); step();
        function step() {
          var e = DAY[i], ok = e.ok(p), t = ok ? e.y : typeof e.n === "function" ? e.n(p) : e.n; if (ok) good++; d.mark(i, ok); pic.innerHTML = map(e.at);
          log.insertBefore(h("li." + (ok ? "ok" : "no"), h("strong", e.t), " " + t), log.firstChild); i++;
          if (i < DAY.length) { next.textContent = i === DAY.length - 1 ? "Last one" : "What happens next?"; next.focus({ preventScroll: true }); return; }
          act.remove(); var score = Math.max(0, good - slip);
          api.finish(score, 7, h("div", h("p", "Your plan handled " + good + " of 7 moments." + (slip ? " You looked at " + slip + " unsafe cove" + (slip > 1 ? "s" : "") + " first." : "")), h("p.pl-actions", SS.btn("Move things and run it again", function () { SS.clear(body); body.appendChild(stage); place(); }))), good === 7 ? "Everybody swam, and everybody went home." : good > 4 ? "A decent plan with a hole in it." : "Too many surprises. Rearrange your crew.", true);
        }
      }
      cove(); api._x = { day: DAY };
    },
    selftest: function (host, assert, api) {
      function click(re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); else assert(false, "no button " + re); }
      function play(plan) { for (var k in plan) { var c = host.querySelector('.pl-chip2[data-c="' + k + '"]'); c.click(); host.querySelector('[data-s="' + plan[k] + '"]').click(); } click(/^Open the swim/); for (var j = 0; j < 6; j++) click(/^What happens next|^Last one/); }
      host.querySelector('[data-cove="mill"]').click(); click(/^Set up/); play({ look: "tree", r1: "chair", r2: "chair", r3: "mid", gear: "gate", board: "tree", kit: "rock" }); assert(host.querySelector(".pl-end") && SS.best("ls-lake") < 3, "a careless plan must not earn three stars");
      click(/^Move things/); play({ look: "gate", r3: "end", r2: "raft", r1: "shallow", gear: "mid", board: "gate", kit: "chair" }); assert(SS.best("ls-lake") < 3, "blocked lookout must not earn three stars: " + SS.best("ls-lake"));
      click(/^Move things/); play({ look: "chair" }); assert(SS.best("ls-lake") === 3, "a sound plan earns three stars");
    }
  }));

  // ---------- 5. what's within reach ----------
  function lay(x, y, s, o) { return g(x, y, s, limb("M10 -6H52", "#3A4A57", 9) + '<rect x="-14" y="-15" width="32" height="16" rx="8" fill="' + o.c + '"/>' + limb("M-10 -6L-34 4", o.s, 7) + head(-24, -16, o)); }
  function water(y, col) { return '<rect width="480" height="230" fill="#DCEBF5"/><rect y="' + y + '" width="480" height="' + (230 - y) + '" fill="' + (col || W) + '"/>'; }
  function svg(s) { return '<svg viewBox="0 0 480 230" aria-hidden="true">' + s + "</svg>"; }
  var DECK = '<path d="M300 118h180v112H300z" fill="#D8D2C2"/><path d="M300 118h180" stroke="#8A96A0" stroke-width="6"/>';
  var RING = '<circle r="11" fill="none" stroke="#C8453A" stroke-width="7"/><path d="M-11 0a11 11 0 0 1 4-8M11 0a11 11 0 0 1-4 8" stroke="#fff" stroke-width="7" fill="none"/>';
  var AMB = "This is a case for the grown-ups who are trained, and for 911. Your part is real and it matters: see it, say it, point to it.";
  SS.add("ls-dock", SS.detect({
    title: "What’s within reach?", kind: "Rescue decisions", intro: "Five emergencies, five different right answers. Look around first: distance, wind, helpers, and what the person in the water can still do.", note: "The people, places and distances are made up for the game. Real water never gives you this long to look around, so practice until the first step is a habit.", verb: "Check",
    cases: [
      { name: "Hotel pool, no lifeguard", story: "A child about 9 is upright in the deep end, 9 feet from the side. No splash, no sound, head tipped back. You’re with Pia, the 7-year-old from next door. The child’s parent is reading on the far side.", checks: 4,
        art: svg(water(126) + DECK + sw("active", 190, 134, 1.2, 1, who(1)) + stand(400, 118, 1, who(3), "-24 -40") + '<path d="M330 40v78" stroke="#8A96A0" stroke-width="0"/><path d="M462 20V104" stroke="#8A96A0" stroke-width="6"/><path d="M462 20q0-14-14-10" stroke="#8A96A0" stroke-width="6" fill="none"/>' + g(436, 60, 1, RING) + tag(190, 212, "9 feet from the side")),
        clues: [
          { t: "What the arms are doing", key: true, say: "Pressing down at both sides, over and over. The child isn’t looking at you, and can’t reach for anything." },
          { t: "The wall behind you", key: true, say: "A 12-foot reaching pole with a big hook on the end, and a ring buoy on a rope." },
          { t: "The depth sign", say: "8 feet. Over your head, too." }, { t: "The hot tub", say: "Bubbling. No help." }, { t: "Pia", say: "Seven, calm, and very loud on request." }, { t: "The pool rules sign", say: "No lifeguard on duty. No diving. There’s a phone by the gate." }],
        stages: [
          { ask: "What goes to the child first?", answers: [
            { t: "The pole, swept in from the side so it slides under one arm", ok: true, why: "The child can’t grab, so you bring the pole all the way. A sweep under the arm lets you draw them in even though both hands are busy pressing on the water." },
            { t: "The ring buoy, tossed so it lands within arm’s reach", why: "Good tool, wrong person. Someone at this stage usually can’t let go of the water to reach for a ring, even a close one." },
            { t: "The pole, pushed straight out with a loud “Grab this!”", why: "A pole aimed like a spear can hurt the child, and it asks for a grab they can’t make. Come in from the side." }] },
          { ask: "How do you set yourself before you pull?", answers: [
            { t: "Down on my belly or on one knee, weight back, Pia yelling for the parent and 911", ok: true, why: "Low and leaning back means you can’t be tipped in, and Pia just got two more people into the rescue." },
            { t: "Standing at the very edge, bent forward, so that I get the longest reach", why: "Bent over the edge, one tug puts you in 8 feet of water. Then there are two people to rescue." },
            { t: "Sitting with both legs in the water, so that my foot can be grabbed too", why: "A leg can be a reaching tool when you’re holding on to something solid. Loose on the edge, you’ll slide in." }] }],
        after: "Once out, the child still needs a checkup. Anyone who was in real trouble in the water should be seen by a doctor.", src: "Lifesaving pamphlet, Red Cross, DAN" },
      { name: "Lake dock, windy", story: "Your friend Zanele swam out after a ball and is worn out, about 35 feet away. Zanele is floating faceup, looking at you and breathing hard. The wind blows from the shore out across the lake.", checks: 4,
        art: svg(water(120) + '<path d="M340 104h140v16H340z" fill="#A97F54" stroke="#5E3F28" stroke-width="2.500"/><path d="M356 120v60M440 120v60" stroke="#5E3F28" stroke-width="8"/>' + sw("float", 100, 140, 1.1, 1, who(2)) + stand(376, 104, 1, who(0), "-28 -52") + '<rect x="412" y="84" width="34" height="20" rx="3" fill="#C8453A" stroke="#1B1F1D" stroke-width="2"/><path d="M412 90h34" stroke="#fff" stroke-width="3"/><circle cx="462" cy="92" r="11" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/><path d="M300 40q-24-10-48 0t-48 0M290 62q-20-8-40 0t-40 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M216 31l-14 9 13 10" stroke="#fff" stroke-width="5" fill="none"/>' + tag(120, 212, "35 feet, wind blowing away")),
        clues: [
          { t: "Can Zanele hear you?", key: true, say: "“I’m okay. Just so tired.” Zanele can listen, answer and hold on to something." },
          { t: "The rope coiled on the post", key: true, say: "Fifty feet of floating line. An empty jug with its cap on is tied to the end." },
          { t: "The beach ball", key: true, say: "Light as air. A gust just rolled it off the dock, and it’s already past Zanele." },
          { t: "The cooler", say: "Full of ice and sandwiches. You can hardly lift it." }, { t: "The canoe", say: "On the grass, with one paddle and no life jackets." }, { t: "Who else is around", say: "Two adults up at the picnic table, a minute away." }],
        stages: [
          { ask: "What do you send Zanele?", answers: [
            { t: "The jug on the line, thrown past the shoulder, then drawn in to Zanele’s hands", ok: true, why: "It floats, it has a line, and it isn’t so light that the wind owns it. Throw past people, never at them." },
            { t: "The beach ball, since it floats best and you can kick it a long way", why: "Wind owns a beach ball. It won’t reach Zanele, and there’s no line to bring anyone in." },
            { t: "The canoe, since you can paddle and it’s the quickest way to get there", why: "No life jackets, one paddle and an offshore wind. You could end up farther out than Zanele." }] },
          { ask: "Zanele has the jug hugged tight. What do you say?", answers: [
            { t: "“Hold on, lie back, kick if you can. I’m pulling you in slowly.”", ok: true, why: "Short, calm and clear. A slow steady pull keeps the jug in Zanele’s hands and the water out of Zanele’s face." },
            { t: "“Hang on!” Then pull as fast as you can before Zanele gets any more tired.", why: "A hard pull can yank the jug away or drag Zanele’s face under. Steady wins." },
            { t: "“You’re fine now! Swim in with it while I go get the grown-ups.”", why: "Zanele is worn out, and you’d be taking your eyes off a swimmer in trouble. Shout for the adults without leaving your spot." }] }],
        after: "A tired swimmer is the easiest person to help and the easiest to ignore. Ten minutes later, this could have been someone who can’t answer.", src: "Lifesaving pamphlet, Red Cross" },
      { name: "River below a low dam", story: "A kayaker went over a low dam, only about 4 feet high. The kayak is rolling over and over in the foam. The paddler, in a life jacket, bobs up, goes under, and bobs up again in the same place.", checks: 4,
        art: svg(water(60) + '<path d="M0 60H480V96H0z" fill="#7FB3D6"/><path d="M0 96H480V132H0z" fill="#CFE3F0"/><path d="M20 96v36M60 96v36M100 96v36M140 96v36M180 96v36M220 96v36M260 96v36M300 96v36M340 96v36M380 96v36M420 96v36M460 96v36" stroke="#fff" stroke-width="7"/><path d="M0 146q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="14" fill="none"/>' + sw("distress", 210, 156, 1, 1, { s: SKIN[1], h: HAIR[2], c: "#F2892B" }) + '<path d="M96 156q34-22 72-2-32 20-72 2z" fill="#C8453A" stroke="#1B1F1D" stroke-width="2" transform="rotate(-24 130 156)"/><path d="M388 230Q396 170 480 150V230z" fill="#B9C98F"/>' + stand(442, 188, .9, who(4), "-26 -48") + tag(136, 214, "Low dam, seen from downstream")),
        clues: [
          { t: "The water below the dam", key: true, say: "It looks like it’s boiling, and it flows back <em>toward</em> the dam. Sticks and a ball go around and around and never leave." },
          { t: "Your own spot", key: true, say: "Solid bank about 40 feet from the paddler, with a tree beside you and a throw bag in your hand." },
          { t: "Your friend’s canoe", say: "Sitting right here, with life jackets and paddles. Tempting." }, { t: "The paddler’s hands", say: "Up and grabbing whenever they surface." }, { t: "Your phone", say: "Two bars. The sign on the bridge gives the road name." }, { t: "The far bank", say: "Steep, and no quicker to reach." }],
        stages: [
          { ask: "You call 911. Then what?", answers: [
            { t: "Stay on the bank and throw the line across the paddler, again and again if needed", ok: true, why: "From solid ground, you can help without joining them. The paddler’s hands work, so a line has a real chance." },
            { t: "Launch the canoe from downstream and let the paddler grab the end of it", why: "The backward current that holds the paddler will pull your canoe in too. About 1 in 4 deaths at low dams is someone who was trying to help." },
            { t: "Wade out along the foot of the dam, where the water only looks knee-deep", why: "Nobody can stand up in that water. One step and you’re in the same roller as the paddler." }] },
          { ask: "They’ve grabbed the line, and the pull is huge. What now?", answers: [
            { t: "Brace low with the line around the tree, ready to let it slip if you must", ok: true, why: "A turn around a stout tree holds what your arms can’t. Being able to let go keeps you out of the river." },
            { t: "Wrap the line twice around your hand and wrist so that it can’t get away", why: "Then you can’t let go either. A line under load can crush your hand or drag you in." },
            { t: "Tie the line off to your belt and walk backward up the bank with your legs", why: "Never tie yourself to a rescue line in moving water. If the river wins, it takes you too." }] }],
        after: "People call low dams drowning machines. On a float trip, find out where they are and carry your boat around them.", src: "Indiana Department of Natural Resources, National Weather Service, Lifesaving pamphlet" },
      { name: "Facedown at camp", story: "Free swim at summer camp. You’re on the dock, off duty, when you see a Scout lying facedown, 12 feet out. You count to five. No bubbles, no movement.", checks: 3,
        art: svg(water(120) + '<path d="M330 104h150v16H330z" fill="#A97F54" stroke="#5E3F28" stroke-width="2.500"/><path d="M346 120v60M440 120v60" stroke="#5E3F28" stroke-width="8"/>' + sw("passive", 200, 136, 1.2, 0, who(3)) + stand(372, 104, 1, who(1)) + '<path d="M20 74h12v52H20zM62 74h12v52H62z" fill="#8A96A0"/><path d="M12 62h70v14H12z" fill="#F7F5EF" stroke="#1B1F1D" stroke-width="2"/>' + stand(48, 63, .75, { s: SKIN[2], h: HAIR[2], c: "#C8453A" }) + tag(210, 212, "12 feet out, facedown")),
        clues: [
          { t: "The guard stand", key: true, say: "Two lifeguards on duty, about 60 feet away. One is talking to a swimmer. They haven’t seen this." },
          { t: "Shout: “Hey! Are you OK?”", key: true, say: "You splash water toward them too. Nothing." },
          { t: "The ring buoy next to you", say: "On its hook, with 60 feet of line." }, { t: "The Scout’s buddy", say: "Ten yards off, looking around, puzzled." }, { t: "Your own swim rank", say: "You passed the swimmer test in June. You haven’t had rescue training yet." }],
        stages: [
          { ask: "The first two seconds: what do you do?", answers: [
            { t: "Yell “Guard! Swimmer down!” and point at the spot without looking away", ok: true, why: "Trained people with tubes are seconds away, once they know. Your voice and your pointing arm are the fastest rescue tools here." },
            { t: "Throw the ring so it lands beside them and get ready to pull them in", why: "Someone unconscious can’t take hold. You’d spend the most important seconds of the day on a throw that can’t work." },
            { t: "Jump in, since it’s only 12 feet, you can swim, and every second counts", why: "Every second does count, which is why the guards should go. Lifting a limp person’s face clear and moving them takes training." }] },
          { ask: "The guards have the Scout on the dock, and they’re starting CPR. How do you help?", answers: [
            { t: "Ask “Who called 911, and who has the AED?” Then go do whatever isn’t done", ok: true, why: "Good helpers fill gaps. Often the call or the AED is the thing that everybody thinks somebody else is doing." },
            { t: "Kneel close and hold the Scout’s hand so that they know you’re there", why: "Kind, but it crowds the people doing CPR. Stay out of their space unless they ask you in." },
            { t: "Help turn the Scout head-down for a minute to let the water run out first", why: "That’s an old idea that wastes time and can bring up vomit. What this Scout needs is air, now." }] }],
        after: AMB, src: "Lifesaving pamphlet, American Heart Association" },
      { name: "Reservoir in March", story: "Your older cousin’s canoe flipped 100 feet from shore. The air is warm and sunny. They’re holding the hull with one arm and waving. They have a life jacket on. The water is 45°F.", checks: 4,
        art: svg(water(112, "#4C86AE") + '<circle cx="430" cy="34" r="18" fill="#F2B632"/><path d="M60 122q60-34 124 0-60 14-124 0z" fill="#1F6B45" stroke="#1B1F1D" stroke-width="2.500"/>' + sw("distress", 214, 130, 1, 1, { s: SKIN[3], h: HAIR[1], c: "#F2892B" }) + '<path d="M360 230Q380 170 480 160V230z" fill="#C9BE97"/>' + stand(440, 194, .95, who(2), "-26 -50") + tag(150, 210, "100 feet out, water 45°F")),
        clues: [
          { t: "Their breathing", key: true, say: "Fast gasps at first. It’s slowing down now. “It’s so cold I can’t feel my hands!”" },
          { t: "The marina next door", key: true, say: "A motorboat, a crew of two, and an open door 200 feet away." },
          { t: "What you have to throw", say: "A 60-foot line. Your cousin is 100 feet out." }, { t: "Your own clothes", say: "Jeans and a T-shirt. No wetsuit, no life jacket." }, { t: "The sun", say: "Warm on your face. The lake doesn’t care." }, { t: "The hull", say: "Upside down, floating high, going nowhere." }],
        stages: [
          { ask: "What should your cousin do?", answers: [
            { t: "Stay with the canoe, pull up onto it as far as they can, and hold still", ok: true, why: "Out of the water, people lose heat more slowly, and a hull is easier to see than a head. The life jacket keeps a face up if the arms quit." },
            { t: "Swim for shore right away, before the cold has time to weaken them", why: "Cold steals the strength in arms and legs within minutes. A hundred feet that looks easy can be too far." },
            { t: "Take off the heavy wet clothes, so that nothing can drag them under", why: "Clothes don’t pull you down in the water, and they slow the loss of heat. Keep them on." }] },
          { ask: "And you?", answers: [
            { t: "Send for the marina boat, call 911, and keep talking to your cousin", ok: true, why: "That’s the “row” step, done by people with a boat, jackets and practice. Your voice keeps your cousin steady until they get there." },
            { t: "Swim out with the line in your teeth. It’s only 100 feet, and you’re fast", why: "The first shock of 45-degree water makes you gasp, even with your face under. This swim has drowned many strong swimmers." },
            { t: "Go around the lake to find the owner of the rowboat you saw on the way in", why: "Your cousin has minutes of good grip, not half an hour. Use the help that is already here." }] }],
        after: "Back on land, your cousin needs dry clothes, a blanket, warm, sweet sips if wide awake, and a checkup.", src: "U.S. Coast Guard, Minnesota DNR, Red Cross" }
    ]
  }));

  // ---------- 6. the rip ----------
  function beach(o) {
    var s = '<svg viewBox="0 0 480 220" aria-hidden="true"><rect width="480" height="220" fill="#5B9BC8"/><path d="M0 176q60-10 120 0t120 0 120 0 120 0V220H0z" fill="#EBDCB2"/><path d="M210 180L222 40Q240 26 258 40L270 180z" fill="#3E7CB1" opacity=".75"/>';
    [60, 96, 132].forEach(function (y) { s += '<path d="M10 ' + y + "q24-12 48 0t48 0 48 0 40 0M286 " + y + 'q24-12 48 0t48 0 48 0 44 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'; });
    s += '<path d="M240 160V84m-9 12l9-14 9 14" stroke="#fff" stroke-width="4" fill="none"/>';
    s += sw(o.a || "distress", 196 + (o.ax || 0), o.y || 40, .8, 1, who(1)) + sw(o.b || "distress", 286 + (o.bx || 0), (o.y || 40) + 6, .8, 2.2, { s: SKIN[1], h: HAIR[2], c: SUIT[4] });
    s += stand(o.me || 120, 212, .62, who(3), "-24 -46") + stand(154, 214, .46, { s: SKIN[3], h: HAIR[0], c: SUIT[2] });
    if (o.surf) s += '<path d="M330 122q30-12 62 0-30 10-62 0z" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/>' + g(360, 116, .55, '<path d="M-10-20h20v20h-20z" fill="#1B1F1D"/>' + head(0, -30, who(2)));
    if (o.cool) s += '<g transform="translate(262 52)"><rect x="-13" y="-9" width="26" height="16" rx="3" fill="#C8453A" stroke="#1B1F1D" stroke-width="2"/><path d="M-13-4h26" stroke="#fff" stroke-width="2.500"/></g>';
    return s + "</svg>";
  }
  SS.add("ls-rip", SS.decide({
    title: "Ten minutes at Gull Point", intro: "An unguarded beach, a rip current, two people drifting out, and you. You’re 14, a good swimmer, with no ocean rescue training. Your cousin Inés, 10, is with you.", note: "The clock and the three meters are made up for the game. A real rescue can go faster, slower or wrong, whatever you choose.",
    meters: [{ id: "them", label: "Time they have left", start: 60 }, { id: "you", label: "Your safety", start: 80 }, { id: "help", label: "Help on the way", start: 10 }],
    rounds: [
      { head: "0:00", art: beach({}), text: "A parent and a teenager were playing in the gap where no waves break. Now they’re past the breakers. The teen, about your age, is waving with both arms.", choices: [
        { t: "Call 911 and read them the beach access number off the signpost", set: { help: 35, them: -8 }, flag: "call", say: "“Gull Point, access 14.” It takes 40 seconds, but trucks, a boat and trained people start rolling." },
        { t: "Run to the waterline and signal: float, then go along the beach, not at it", set: { them: 10, you: -3 }, flag: "signal", say: "They can’t hear every word over the surf. But the teen sees your arms, stops fighting the current, and floats." },
        { t: "Grab your bodyboard and get waist-deep, so that you’re closer if they need you", set: { them: 6, you: -30 }, flag: "wet", say: "You feel useful, and you feel the sand sliding out from under your feet. You’re standing in the same current that took them." }] },
      { head: "1:00", art: beach({ surf: 1 }), text: function (m, f) { return "Who else is here? A couple jogging toward you, a surfer about 200 yards up the beach, and Inés, who has started to cry." + (f.call ? "" : " Nobody has called 911 yet."); }, choices: [
        { t: "Point at the joggers: “You, call 911. You, go to the road and wave them in.”", set: { help: 25, them: -4 }, flag: "call", say: function (m, f) { return f.signal ? "Pointing at one person works better than yelling “Somebody help!” Now the adults own the call and the road." : "Two adults, two clear jobs. If the phone call was already made, the second caller adds what they can see."; } },
        { t: "Send Inés running for the surfer. Inés is fast, and surfers know this water", set: { them: 14, help: 8, you: -12 }, flag: "surfer", say: "The surfer turns at once. But now Inés is alone up the beach, and part of your mind goes along." },
        { t: "Have everybody, Inés too, stand still and keep pointing at the two heads", set: { them: 8, help: 6 }, flag: "point", say: "With four people pointing, nobody loses sight of them in the swell. Inés stops crying. Having a job helps." }] },
      { head: "2:00", art: beach({ y: 34, surf: 1 }), text: "They need something that floats. You see three choices, and time for one.", choices: [
        { t: "Your family’s cooler: dump it, latch it, and heave it into the current", set: { them: 16, help: -2 }, flag: "float", say: "The rip that carried them out carries the cooler too. The teen gets an arm over it. So that’s what a cooler is for." },
        { t: "The county ring buoy, on a post 150 yards down the beach", set: { them: 6, help: 6, you: 5 }, flag: "float", say: "A long run on sand, and a proper rescue ring with a line at the end of it. Whoever goes out next will have the right gear." },
        { t: "The bodyboard, launched by you as far as you can get it from knee-deep water", set: { them: 12, you: -18 }, flag: "float", say: "It’s light, and the first two tries come right back at you. The third one catches the current. You swallow some ocean on the way." }] },
      { head: "3:30", art: beach({ a: "active", y: 34, cool: 1, surf: 1 }), text: "The waving has stopped. The teen is on the float and yelling. The parent, a little apart, is upright and silent, head tipped back.", choices: [
        { t: "Tell every helper: “The quiet one first! The parent!”", set: { them: 16, help: 6 }, flag: "quiet", say: "Everyone was watching the loud one. The quiet one is minutes, maybe seconds, from going under. You just changed who gets help first." },
        { t: "Shout to the teen to kick the float over to the parent", set: { them: 10, you: 0, help: -4 }, flag: "teen", say: "The teen tries, and it’s the bravest thing you’ve ever seen. It might work, but a drowning parent can climb right over a child." },
        { t: "Keep the teen calm. That’s the one who can hear you, and who has a float", set: { them: -6, help: 4, you: 4 }, say: "The teen settles down and hangs on. That matters. But the person in the most danger isn’t making any noise." }] },
      { head: "4:30", art: beach({ a: "active", y: 34, cool: 1, surf: 1 }), text: function (m, f) { return "The surfer is paddling out but isn’t there yet. 911 says six more minutes. One of the joggers looks at you. “You’re a Scout, right? <strong>Can’t you swim out there?</strong>”"; }, choices: [
        { t: "Go. You have a bodyboard, and someone has to do something", set: { them: 24, you: -55 }, flag: "went", say: "The current takes you out fast. That part is easy. Holding up a grown adult who wants to climb you is not, and you’ve never practiced it." },
        { t: "Say no out loud, stay put, and guide the surfer in with your arms", set: { them: 8, help: 10 }, flag: "stay", say: "It’s the hardest no of your life. From the sand you can see over the swell, and the surfer can’t. Your arms point the way straight to the parent." },
        { t: "Link arms with the joggers and wade out in a chain until you can’t stand", set: { them: 8, you: -32, help: -6 }, flag: "chain", say: "It feels like teamwork. A set of bigger waves knocks the middle person down, and now three helpers need help." }] },
      { head: "6:00", when: function (m, f) { return f.went; }, art: beach({ a: "active", b: "tired", y: 34, surf: 1 }), text: "You’re out there, and the parent sees your board, goes wide-eyed, and lunges.", choices: [
        { t: "Shove the board over, let go of it, and back away", set: { them: 10, you: -5 }, say: "The parent gets the board and not you. It’s the right instinct. Now you’re far out, in a rip, with nothing to hold on to." },
        { t: "Keep the board between you, and hold on to your end of it", set: { them: 4, you: -20 }, say: "It works for one wave. On the next one the parent climbs the board, and then you." }] },
      { head: "7:00", art: beach({ a: "tired", b: "tired", y: 150, ax: 60, bx: 40, surf: 1 }), text: function (m, f) { return "The surfer drags them into the shallows, one on each side of the board. The parent is coughing hard. “I’m fine. We’re fine. We just want to go home.”"; }, choices: [
        { t: "Sit them down, wrap them up, and ask them to wait for the medics", set: { help: 14, them: 4 }, flag: "medic", say: "The parent grumbles, and then throws up seawater. Lungs can get worse later. The medics bring out an oxygen mask, and the arguing stops." },
        { t: "It’s their choice. Give them water, find their towels, and let them go", set: { help: -12, them: 2, you: 4 }, say: "It feels polite. But someone who coughed up that much water needs a medical check, even when they feel better." },
        { t: "Lay the parent flat on the sand, and get everyone to give them some room", set: { help: 5, them: -4 }, say: "Room is good. Flat isn’t what helps: “It’s easier to breathe sitting up,” the parent says between coughs. Next time, ask first." }] }
    ],
    stop: function (m, f) {
      if (m.you <= 0) return { stars: 1, head: "The boat crew had to rescue you, too.", html: "<p>Everyone lived, but only because a crew was close by. One boat had to split its time among three people instead of two. A study in Australia counted 103 people over 18 years who drowned while trying to save someone else. In about 3 of every 4 cases, the person they went in for <strong>survived</strong>.</p>" };
      return null;
    },
    end: function (m, f) {
      var good = m.you >= 60 && m.help >= 70 && m.them >= 84, ok = m.you >= 45 && m.help >= 45 && m.them >= 65;
      if (good) return { stars: 3, head: "You ran the rescue without getting your hair wet.", html: "<p>Help came early, the quiet one got help first, and nobody else ended up in the water. The surfer shakes your hand. “I couldn’t see a thing out there. I just swam where you pointed.”</p>" };
      if (ok) return { stars: 2, head: "They’re safe, and it was close.", html: "<p>" + (m.you < 60 ? "You put yourself in the current more than you had to. " : "") + (m.help < 70 ? "More trained help, sooner, would have made every other choice easier. " : "") + (m.them < 84 ? "Some minutes slipped by without giving them something that floats, or without getting help to the quiet one. " : "") + "What would you change?</p>" };
      return { stars: 1, head: "It ended all right. It might not have.", html: "<p>" + (m.you < 45 ? "You came very close to being the third person who needed rescuing. " : "") + (m.help < 45 ? "Not enough help was on the way. " : "") + "Try again. Start with who else can help, then what floats, then who is in the most danger.</p>" };
    }
  }));

  // ---------- 7. twenty seconds ----------
  SS.add("ls-twenty", SS.pack({
    title: "Twenty seconds", kind: "Plan it, then live with it", intro: "Practice day at the pool, with your counselor on deck. A trained role-player is 30 feet out, and you’re in street clothes. You have 20 seconds before you go. What’s worth the time?",
    note: "The seconds, and what each thing costs, are made up for the game. Instructors teach what to take off in different ways. Time yourself for real, and do the swim only when your counselor is there.",
    limits: [{ id: "s", label: "Time", max: 20, unit: "s" }], go: "Go",
    items: [
      { id: "shout", t: "Shout and point at someone: “You! Call 911!”", hint: "Say who, say what", uses: { s: 1 } },
      { id: "eyes", t: "Watch the subject while you undress", hint: "Slower, but you never look away", uses: { s: 2 } },
      { id: "boots", t: "Kick off your hiking boots", hint: "Laces already loose", uses: { s: 3 } },
      { id: "jacket", t: "Shrug off the heavy jacket", hint: "It soaks up water", uses: { s: 2 } },
      { id: "hoodie", t: "Pull off the thick sweatshirt", hint: "Tight over your head", uses: { s: 3 } },
      { id: "jeans", t: "Drop the jeans", hint: "Heavy and stiff when wet", uses: { s: 4 } },
      { id: "shirt", t: "Take off your long-sleeved shirt and keep it in your hand", hint: "Two feet of cotton", uses: { s: 3 } },
      { id: "towel", t: "Grab the beach towel from the rail", hint: "Three steps away", uses: { s: 2 } },
      { id: "look", t: "Check the depth marker and pick your entry", hint: "What’s down there?", uses: { s: 2 } },
      { id: "laces", t: "Untie both boots and pull them off neatly", hint: "Ankles thank you", uses: { s: 8 }, dud: "Boots do need to come off, but neat costs more than twice the time." },
      { id: "fold", t: "Put your clothes in a dry, tidy pile", hint: "Scouts are clean", uses: { s: 4 }, dud: "Drop them. Nobody will grade the pile." },
      { id: "pocket", t: "Empty your pockets: phone, wallet, knife", hint: "Phones hate water", uses: { s: 5 }, dud: "They’re in your jeans and jacket, and those are staying on the deck." },
      { id: "socks", t: "Peel off your socks", hint: "Soggy", uses: { s: 3 }, dud: "Thin socks hardly slow you down." },
      { id: "goggles", t: "Find your goggles and put them on", hint: "In the bag somewhere", uses: { s: 6 }, dud: "Nice for laps. Your eyes will be above the water, on the subject." },
      { id: "warm", t: "Stretch your arms and legs", hint: "Avoid a cramp", uses: { s: 6 }, dud: "Good habit before practice, wrong moment now." }
    ],
    events: [
      { t: "You’re about to leave the deck.", need: ["shout"], ok: "Someone answers “On it!” before your first boot lands. More help is moving, whatever happens next.", bad: "You go without telling anyone. If this were real, nobody would know that there are two people in the water." },
      { t: "The subject drifts sideways, behind a lane float.", need: ["eyes"], ok: "You saw it happen, so you know where to go.", bad: "You looked up from your laces, and the spot was empty. It cost you five seconds to find them again." },
      { t: "You reach the edge.", need: ["look"], ok: "Nine feet deep, clear, nobody below. You choose an entry that keeps your head up.", bad: "You jump where it’s easiest, and land on a kickboard. In a lake, that could have been a stump." },
      { t: "Ten strokes in.", need: [["boots", "laces"], "jacket"], ok: "Your kick works, and your arms come over easily.", bad: "Wet boots and a wet jacket turn a swim into a slow climb. Heavy layers cost less time to shed than to drag." },
      { t: "Halfway there.", need: ["hoodie", "jeans"], ok: "No soggy sleeves, no stiff knees. You still have breath to talk to them.", bad: "Thick wet cotton grabs at every stroke. You get there, but with nothing left for the way back." },
      { t: "Six feet from the subject, who reaches for you.", need: [["shirt", "towel"]], ok: "You stop, flip out the cloth, and they take the other end. There’s space between you, and that space is your safety.", bad: "You have nothing to hand over except yourself. A tired person will take that offer." },
      { t: "A cold-weather question from your counselor: “Would you do this in March?”", ok: "“No. If I’m dressed for cold weather, the water is too cold for a swimming rescue.” Your counselor smiles." }
    ]
  }));

  // ---------- 8. team on the dock ----------
  SS.add("ls-team", SS.place({
    title: "Seven jobs, eight people", kind: "Run the emergency", intro: "The lifeguards just lifted a 12-year-old onto the dock. No response, no normal breathing. You’re the one with a clear head: who does what? More than one plan works.", note: "The people, the half mile and the camp are made up. The numbers about CPR are real. In real life, whoever is trained starts at once, and the rest gets sorted out while they work.",
    slots: [
      { id: "breath", label: "At the head", hint: "Open the airway, give breaths", cap: 1 }, { id: "chest", label: "At the chest", hint: "30 compressions, then pause for 2 breaths", cap: 1 }, { id: "next", label: "Kneeling, ready to swap", hint: "Takes over the chest in about 2 minutes", cap: 1 },
      { id: "call", label: "911 on speaker", hint: "Stays on the line", cap: 1 }, { id: "aed", label: "Fetch the AED", hint: "It’s in the dining hall", cap: 1 }, { id: "gate", label: "Meet the ambulance", hint: "Camp gate, half a mile away", cap: 2 }, { id: "water", label: "Clear the water and count", hint: "Is anybody else missing?", cap: 2 }
    ],
    cards: [
      { id: "abara", t: "Coach Abara", hint: "Adult leader, trained in CPR with breaths" }, { id: "jonah", t: "Jonah, 16", hint: "Same CPR card, but just swam the rescue and is gasping" }, { id: "sooah", t: "Soo-ah, 15", hint: "Learned compressions at school, not breaths" },
      { id: "mateo", t: "Mateo, 13", hint: "Phone in hand, knows the camp’s address" }, { id: "zuri", t: "Zuri, 12", hint: "Has fresh legs, saw the AED at lunch" }, { id: "nadia", t: "Nadia, 14", hint: "Has kept the buddy board all week" },
      { id: "haddad", t: "Ranger Haddad", hint: "Adult with a truck, no CPR class" }, { id: "eli", t: "Eli, 11", hint: "The patient’s buddy, shaking and very quiet" }
    ],
    sol: { abara: "breath", sooah: "chest", jonah: "next", mateo: "call", zuri: "aed", nadia: "water", haddad: "gate", eli: "water" }, go: "Start the clock",
    check: function (a) {
      var out = [], at = function (s) { return ["abara", "jonah", "sooah", "mateo", "zuri", "nadia", "haddad", "eli"].filter(function (c) { return a[c] === s; }); }, b = at("breath")[0], c = at("chest")[0], n = at("next")[0], N = { abara: "Coach Abara", jonah: "Jonah", sooah: "Soo-ah", mateo: "Mateo", zuri: "Zuri", nadia: "Nadia", haddad: "Ranger Haddad", eli: "Eli" };
      function add(ok, t) { out.push({ ok: !!ok, t: t }); }
      add(b === "abara" || b === "jonah", "<strong>Breaths:</strong> " + (b === "abara" || b === "jonah" ? "Air first. Drowning starves the body of oxygen, and " + N[b] + " is trained to give it." : b ? N[b] + " hasn’t been trained to give breaths. After a drowning, breaths matter most, so put a trained person here." : "Nobody is giving breaths. After a drowning, that’s what this patient needs most."));
      add(c === "sooah" || c === "abara", "<strong>Compressions:</strong> " + (c === "sooah" || c === "abara" ? "Hard and fast, 100 to 120 a minute, at least 2 inches deep. " + N[c] + " is fresh and knows how." : c === "jonah" ? "Jonah has the skill but no wind left. Tired compressions get shallow. Give Jonah a minute to recover first." : c ? N[c] + " has never learned compressions, and three people here have." : "Nobody is on the chest."));
      add(n === "jonah" || n === "sooah" || n === "abara", "<strong>Ready to swap:</strong> " + (n === "jonah" || n === "sooah" || n === "abara" ? N[n] + " can take over with almost no pause. Good compressions wear anyone out in minutes." : "Whoever is on the chest will tire soon. Line up someone who knows CPR."));
      add(at("call")[0] === "mateo", "<strong>The call:</strong> " + (a.mateo === "call" ? "Mateo has a phone, a signal and the address, and the dispatcher can coach everyone over the speaker." : "Who has a phone in hand and knows where you are? That’s your caller."));
      add(at("aed")[0] === "zuri", "<strong>AED:</strong> " + (a.zuri === "aed" ? "Zuri knows exactly which wall it’s on. When it comes, someone dries the chest before the pads go on, and CPR doesn’t stop while they do." : "Send someone fast who already knows where it is. Searching burns minutes."));
      add(a.haddad === "gate", "<strong>The gate:</strong> " + (a.haddad === "gate" ? "Half a mile is a truck job. Ranger Haddad leads the ambulance straight to the dock." : "An ambulance can waste minutes on camp roads. Which adult has wheels and isn’t needed for CPR?"));
      add(a.nadia === "water", "<strong>The count:</strong> " + (a.nadia === "water" ? "Nadia clears the water and turns every tag. All present. Nobody else is down there." : "While everyone stares at the dock, who makes sure that nobody else is in trouble? Someone knows that board better than anyone."));
      add((a.eli === "water" && a.nadia === "water") || (a.eli === "gate" && a.haddad === "gate"), "<strong>Eli:</strong> " + ((a.eli === "water" && a.nadia === "water") || (a.eli === "gate" && a.haddad === "gate") ? "Eli has a small job, someone kind nearby, and doesn’t have to watch. Check on Eli tonight, too." : "Eli shouldn’t be alone, or beside the CPR. Pair Eli with someone, and give them something simple to do."));
      return out;
    },
    after: "<p>CPR goes on until the patient breathes, an AED or trained crew takes over, or the rescuers can’t continue. Even a patient who wakes up on the dock goes to the hospital.</p>"
  }));

})();
