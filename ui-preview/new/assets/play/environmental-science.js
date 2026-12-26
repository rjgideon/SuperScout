// needs: think.js
/* Activities for Environmental Science. The models are simple on purpose: the cause and effect is real, the numbers are made up for the games and each page says so. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D", FONT = 'font-family="Source Sans 3, Arial, sans-serif"';
  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" ' + FONT + ' font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size) { var z = size || 14, w = s.length * z * 0.54 + 14; return '<rect x="' + n1(x - w / 2) + '" y="' + n1(y - z - 1) + '" width="' + n1(w) + '" height="' + (z + 8) + '" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.3"/>' + txt(x, y + 1, s, z); }
  function n1(x) { return Math.round(x * 10) / 10; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  function line(d, col, w, o) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (o ? " " + o : "") + "/>"; }
  /* steady pseudo-random numbers, so pictures don't jump around when they are redrawn */
  function rnd(seed) { var a = seed * 9301 + 49297; return function () { a = (a * 9301 + 49297) % 233280; return a / 233280; }; }
  function tree(x, y, s, c) { return g(x, y, s, '<path d="M-4 0h8v-20h-8z" fill="#6B4A2E"/><circle cy="-36" r="21" fill="' + (c || "#2F6B50") + '"/><circle cx="-13" cy="-26" r="13" fill="' + (c || "#2F6B50") + '"/><circle cx="13" cy="-26" r="13" fill="' + (c || "#2F6B50") + '"/>'); }
  function pine(x, y, s) { return g(x, y, s, '<path d="M-3 0h6v-10h-6z" fill="#6B4A2E"/><path d="M0-52l15 24h-8l13 20h-40l13-20h-8z" fill="#1F4D3A"/>'); }

  // ---------- 1. disturb a pond's food web ----------
  function fish(x, y, s, body, fin, flip, dead) {
    return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + (flip ? -s : s) + " " + (dead ? -s : s) + ')"><path d="M-20 0l-13-10v20z" fill="' + fin + '"/><ellipse rx="22" ry="10" fill="' + body + '"/><path d="M-6-9q6-9 15-2z" fill="' + fin + '"/><path d="M-4 9q3 7 9 7l-1-8z" fill="' + fin + '"/>' + (dead ? '<path d="M11-5l6 6M17-5l-6 6" stroke="' + INK + '" stroke-width="2"/>' : '<circle cx="14" cy="-2.500" r="2.200" fill="' + INK + '"/>') + "</g>";
  }
  function bass(x, y, s, f, d) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + (f ? -s : s) + " " + (d ? -s : s) + ')"><path d="M-34 0l-18-15 5 15-5 15z" fill="#3F6B3A"/><path d="M-38 0Q-10-20 22-13 42-7 46 2 34 15 10 16-16 16-38 0z" fill="#6E9A55"/><path d="M-30 4Q0 18 40 6 30 15 10 16-14 16-30 4z" fill="#E8EBD2"/><path d="M-14-13l5-10 7 7 6-9 7 9 7-7 3 11z" fill="#3F6B3A"/><path d="M-28 1h60" stroke="#2C4A2A" stroke-width="4" stroke-dasharray="9 5"/><path d="M42 5l-13 1" stroke="' + INK + '" stroke-width="2"/><circle cx="31" cy="-4" r="3" fill="#F2B632"/><circle cx="31" cy="-4" r="1.600" fill="' + INK + '"/></g>'; }
  function carp(x, y, s, f) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + (f ? -s : s) + " " + s + ')"><path d="M-36 0l-18-16 7 16-7 14z" fill="#8A5A1C"/><path d="M-40 0Q-14-28 20-17 42-8 46 6 36 16 8 17-18 16-40 0z" fill="#C08A35"/><path d="M-20-16Q0-30 18-17z" fill="#8A5A1C"/><path d="M-22-4q6 5 0 10M-10-8q7 8 0 17M4-9q7 9 0 18M17-9q6 8 0 17" stroke="#8A5A1C" stroke-width="2" fill="none"/><path d="M44 8q4 6 1 9M40 10q2 6-2 9" stroke="#8A5A1C" stroke-width="2.200" fill="none"/><circle cx="33" cy="-3" r="2.600" fill="' + INK + '"/></g>'; }
  function flea(x, y, s) { return g(x, y, s, '<ellipse rx="5" ry="7" fill="#F0E3C2" stroke="#8A6D3B" stroke-width="1.300"/><circle cx="1" cy="-3" r="1.500" fill="' + INK + '"/><path d="M-1-6l-6-6M1-6l6-6M0 7v5" stroke="#8A6D3B" stroke-width="1.400"/>'); }

  var WEB = [["P", "Water plants", "food and hiding places"], ["A", "Algae", "tiny floating green life"], ["Z", "Water fleas", "eat algae"], ["M", "Minnows", "eat water fleas"], ["B", "Bass", "eat minnows"]];
  var LO = 0.7, HI = 1.4;
  function wStep(s) {
    for (var i = 0; i < 10; i++) {
      var d = 0.1, r = function (k, t, v) { s[k] += (t - s[k]) * v * d; };
      if (s.buf) s.load += (Math.max(0.95, 1 + (s.load0 - 1) * 0.12) - s.load) * 0.8 * d;
      r("N", s.load + 0.75 * s.C + 0.5 * s.D, 1.1);
      r("A", Math.pow(s.N, 1.25) * (1.55 - 0.55 * Math.min(s.P, 1.6)) / (0.3 + 0.7 * s.Z), 1.6);
      r("P", Math.max(0.05, 1.35 - 0.35 * s.A) * (1 - 0.75 * s.C), 0.55);
      r("Z", Math.pow(Math.max(s.A, 0.05), 0.35) / (0.25 + 0.75 * s.M * s.M) * (0.4 + 0.6 * s.O), 1.3);
      r("M", Math.sqrt(Math.max(s.Z, 0.02)) * (0.6 + 0.4 * Math.min(s.P, 1.3)) / (0.3 + 0.7 * s.B) * (s.O < 0.55 ? 0.35 : 1) * (s.fish || s.B < 0.5 ? 1.25 : 1), 0.9);
      r("B", Math.pow(Math.max(s.M, 0.02), 0.4) * (s.O < 0.55 ? 0.25 : 1) * (s.fish ? 0.15 : 1), 0.38);
      if (s.C) { s.C += s.C * (1 - s.C) * (s.B > 0.8 ? 0.35 : 0.8) * d; if (s.C < 0.05) s.C = 0; }
      s.D *= 1 - 0.9 * d;
      s.O = SS.clamp(1 - 0.42 * Math.max(0, s.A - 1.3) - 0.75 * s.D + (s.air ? 0.3 : 0), 0.1, 1.15);
      ["N", "A", "P", "Z", "M", "B"].forEach(function (k) { s[k] = SS.clamp(s[k], 0.02, 3); });
    }
    s.air = 0;
  }
  var DO = {
    buf: { t: "Plant a buffer strip", c: 5, hint: "Shrubs and tall grass along the shore. Slow, but it stays", f: function (s) { s.buf = 1; } },
    limit: { t: "Bass: catch and release only", c: 2, hint: "Signs, and a talk with the anglers", f: function (s) { s.fish = 0; } },
    stock: { t: "Stock bass", c: 4, hint: "From a hatchery, with a state permit", f: function (s) { s.B = Math.min(1.6, s.B + 0.5); } },
    net: { t: "Net the carp", c: 3, hint: "One crew, one season", f: function (s) { s.C *= 0.3; if (s.C < 0.06) s.C = 0; } },
    kill: { t: "Treat the algae", c: 2, hint: "Clears the water within days", f: function (s) { var k = s.A * 0.75; s.D += k * 0.75; s.A -= k; s.P *= 0.65; } },
    air: { t: "Run an aerator", c: 2, hint: "Adds oxygen for one season", f: function (s) { s.air = 1; } },
    plant: { t: "Replant water plants", c: 2, hint: "Volunteers, waders and mud", f: function (s) { s.P = Math.min(1.5, s.P + 0.4); } }
  };
  var PONDS = [
    { id: "fert", name: "Green water", start: { load: 2.6 }, story: "A new sports field drains into Cattail Pond. Every rain now carries fertilizer in with it.", cause: "The nutrients kept coming with every rain. The buffer strip caught them on land. Everything else you could buy only treated the pond’s symptoms." },
    { id: "bass", name: "The missing hunter", start: { B: 0.15, fish: 1 }, story: "Word got out about the big bass in Miller’s Pond. By fall, anglers had taken nearly all of them home.", cause: "Take out the top predator and the change runs down the whole web: fewer bass, more minnows, fewer water fleas, more algae. Scientists call that a trophic cascade. Protecting the bass let the pond do the rest." },
    { id: "carp", name: "The new fish", start: { C: 0.45 }, story: "Someone let two pet carp go in Heron Pond. Carp root in the mud for food, pull up plants and stir the bottom.", cause: "A few carp left behind can fill a pond again, so you had to get every last one. That’s why the cheapest fix for an invader is never letting it go." }
  ];
  function wNew(p) { var s = { N: 1, A: 1, P: 1, Z: 1, M: 1, B: 1, C: 0, O: 1, D: 0, load: 1, fish: 0, buf: 0, air: 0 }; for (var k in p.start) s[k] = p.start[k]; s.load0 = s.load; return s; }
  function wOK(s) { return WEB.every(function (x) { return s[x[0]] >= LO && s[x[0]] <= HI; }) && s.O > 0.75 && !s.C; }
  function wArt(s) {
    var a = SS.clamp((s.A - 0.9) / 1.6, 0, 1), R = rnd(7), o, i, mix = function (p, q) { return Math.round(p + (q - p) * a); }, W = "rgb(" + mix(120, 118) + "," + mix(178, 150) + "," + mix(205, 70) + ")";
    o = '<svg viewBox="0 0 480 236" role="img" aria-label="The pond right now"><rect width="480" height="236" fill="#DCEBF5"/><path d="M0 60Q90 34 200 50T480 38V80H0z" fill="#8DB08A"/>' + tree(40, 62, 0.8) + tree(446, 58, 0.9) + pine(84, 60, 0.8);
    o += s.load0 > 1 ? '<path d="M150 40h150l14 20H136z" fill="#5E9A5A" stroke="#fff" stroke-width="2"/><path d="M225 40v20M172 42l-6 16M278 42l6 16" stroke="#fff" stroke-width="2"/>' : "";
    o += '<path d="M0 74q60-8 120 0t120 0 120 0 120 0V236H0z" fill="' + W + '"/><path d="M0 214q120-18 240-6t240-4v32H0z" fill="#8A6D4B"/>';
    if (s.buf) for (i = 0; i < 17; i++) o += g(14 + i * 28, 78, 0.8, '<path d="M0 0q-6-14-9-20M0 0v-26M0 0q6-14 9-20" stroke="#2F6B50" stroke-width="4" fill="none" stroke-linecap="round"/><circle cy="-27" r="4" fill="#B4531A"/>');
    if (s.load0 > 1 && !s.buf) o += line("M180 62q-4 8 2 16M225 62q-4 8 2 16M270 62q-4 8 2 16", "#A6321C", 3.5, 'stroke-dasharray="2 6"');
    var n = Math.round(s.P * 9); for (i = 0; i < n; i++) { var x = 22 + (i * 61 + 13) % 440, t = 30 + R() * 34; o += g(x, 216, 1, '<path d="M0 0q-8-' + n1(t / 2) + " 0-" + n1(t) + "M0 0q9-" + n1(t / 2) + " 5-" + n1(t * 0.8) + "M0 0q-12-" + n1(t / 3) + " -11-" + n1(t * 0.7) + '" stroke="#1F6B3A" stroke-width="4.500" fill="none" stroke-linecap="round"/>'); }
    n = Math.round(Math.max(0, s.A - 0.4) * 34); for (i = 0; i < n; i++) o += '<circle cx="' + n1(R() * 480) + '" cy="' + n1(84 + R() * (a > 0.4 ? 60 : 110)) + '" r="' + n1(2 + R() * 2.5) + '" fill="#4E7A22" opacity=".75"/>';
    n = Math.round(s.Z * 9); for (i = 0; i < n; i++) o += flea(30 + R() * 420, 98 + R() * 90, 0.95);
    var low = s.O < 0.55; n = Math.round(s.M * 7); for (i = 0; i < n; i++) { x = 30 + R() * 420; o += low ? fish(x, i % 3 ? 86 : 80, 0.62, "#D5DADD", "#8FA0AA", i % 2, i % 3 === 0) : fish(x, 100 + R() * 88, 0.62, "#D5DADD", "#8FA0AA", i % 2); }
    n = Math.max(s.B > 0.1 ? 1 : 0, Math.round(s.B * 3)); for (i = 0; i < n; i++) o += bass(70 + (i * 157) % 370, low ? 90 : 128 + (i * 37) % 62, 0.8, i % 2, low && i === 0);
    n = Math.ceil(s.C * 5); for (i = 0; i < n; i++) o += carp(110 + (i * 143) % 340, 190 - (i % 2) * 10, 0.8, i % 2) + '<ellipse cx="' + (110 + (i * 143) % 340 + (i % 2 ? -40 : 40)) + '" cy="210" rx="24" ry="8" fill="#6B5236" opacity=".55"/>';
    if (low) o += tag(240, 158, "Low oxygen: fish gasp at the surface");
    return o + "</svg>";
  }
  function wChart(log) {
    var o = '<svg viewBox="0 0 480 268" role="img" aria-label="Chart of each living group by season"><rect width="480" height="268" fill="#FFFFFF"/>', x0 = 150, w = 300, max = 10;
    WEB.concat([["O", "Oxygen", "in the water"]]).forEach(function (q, i) {
      var y = 10 + i * 43, hh = 34, Y = function (v) { return y + hh - Math.min(v, 2.4) / 2.4 * hh; }, d = "", v = log[log.length - 1][q[0]], lo = q[0] === "O" ? 0.75 : LO, hi = q[0] === "O" ? 1.2 : HI;
      o += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="#F1F1EC"/><rect x="' + x0 + '" y="' + n1(Y(hi)) + '" width="' + w + '" height="' + n1(Y(lo) - Y(hi)) + '" fill="#BFE0C8"/>';
      log.forEach(function (r, k) { d += (k ? "L" : "M") + n1(x0 + k / max * (w - 14)) + " " + n1(Y(r[q[0]])); });
      var good = v >= lo && v <= hi; o += line(d, "#17406B", 3) + '<circle cx="' + n1(x0 + (log.length - 1) / max * (w - 14)) + '" cy="' + n1(Y(v)) + '" r="5" fill="' + (good ? "#1E7145" : "#A6321C") + '" stroke="#fff" stroke-width="1.500"/>';
      o += txt(142, y + 16, q[1], 15, "end") + txt(142, y + 32, good ? "in balance" : v > hi ? "too many" : q[0] === "O" ? "too low" : "too few", 14, "end", good ? "#1E7145" : "#A6321C", 600);
    });
    return o + "</svg>";
  }
  function wTell(a, b) {
    var out = [], up = function (k) { return b[k] > a[k] * 1.08; }, dn = function (k) { return b[k] < a[k] * 0.92; };
    if (b.O < 0.55) out.push("The algae are so thick that oxygen crashes at night, and fish are dying.");
    if (b.C > 0) out.push(b.C < a.C ? "Fewer carp now, but the ones left will breed." : "Carp are digging up plants and stirring nutrients out of the mud.");
    if (up("M") && b.B < 0.6) out.push("With few bass around, the minnows multiply.");
    if (dn("Z") && b.M > 1.1) out.push("All those minnows are eating the water fleas.");
    if (up("A") && b.Z < 0.7) out.push("Too few water fleas are left to graze the algae.");
    if (up("A") && b.N > 1.4) out.push("The algae are feasting on extra nutrients.");
    if (dn("P") && b.A > 1.5) out.push("Green water shades the plants on the bottom.");
    if (up("B")) out.push("The bass are coming back.");
    if (dn("A") && b.Z > 0.8) out.push("The water is clearing.");
    return out.slice(0, 3).join(" ") || "Not much changed this season.";
  }
  SS.add("es-web", SS.custom({
    title: "Pull one thread", kind: "Living pond simulation", intro: "Three ponds, and one thing has gone wrong in each. Every group eats or feeds another, so watch how one change travels. Spend your coins to bring each pond back into balance and keep it there.",
    note: "A simple model with made-up numbers. The links are real: who eats whom, what feeds algae, and how a bloom uses up oxygen. In a real pond, stocking, netting and treatment need permits and a professional.",
    mount: function (body, api) {
      var res = {}, tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose a pond" }), stage = h("div"), cur, s, log, season, coins, held, used, over;
      body.appendChild(tabs); body.appendChild(stage);
      function paint(i) { SS.clear(tabs); PONDS.forEach(function (p, k) { tabs.appendChild(h("button.pl-tab" + (res[k] ? ".done" : ""), { type: "button", "aria-pressed": k === i ? "true" : "false", onclick: function () { open(k); } }, (res[k] ? "\u2713 " : "") + p.name)); }); }
      function snap() { var o = {}; for (var k in s) o[k] = s[k]; return o; }
      function open(i) {
        cur = i; s = wNew(PONDS[i]); log = [{ P: 1, A: 1, Z: 1, M: 1, B: 1, O: 1 }]; wStep(s); log.push(snap()); season = 0; coins = 12; held = 0; used = []; over = false; paint(i); draw(PONDS[i].story + " <strong>The change has already started.</strong> What will it do next?");
      }
      function draw(say) {
        SS.clear(stage);
        stage.appendChild(SS.svg(wArt(s)));
        stage.appendChild(h("p.pl-story", { html: say, "aria-live": "polite" }));
        stage.appendChild(SS.svg(wChart(log)));
        stage.appendChild(h("p.pl-how", "Green band = balance. Keep every line in the band for 3 seasons in a row" + (s.C || PONDS[cur].id === "carp" ? ", with no carp left" : "") + "."));
        stage.appendChild(h("div.pl-stat", h("div", h("b", coins + " coins"), h("span", "left to spend")), h("div", h("b", (9 - season) + ""), h("span", "seasons left")), h("div", h("b", held + " of 3"), h("span", "seasons in balance"))));
        if (over) return;
        stage.appendChild(h("p.pl-ask", "What do you do this season?"));
        var box = h("div.pl-shelf", Object.keys(DO).filter(function (k) { return k !== "net" || PONDS[cur].id === "carp"; }).map(function (k) {
          var a = DO[k], did = (k === "buf" && s.buf) || (k === "limit" && used.indexOf("limit") >= 0);
          return h("button.pl-item", { type: "button", "data-a": k, disabled: did || coins < a.c, onclick: function () { go(k); } }, h("strong", a.t), h("span", did ? "Done. It keeps working." : a.hint), h("span.pl-cost", a.c + " coins"));
        }));
        box.appendChild(h("button.pl-item", { type: "button", "data-a": "wait", onclick: function () { go("wait"); } }, h("strong", "Watch and wait"), h("span", "Let the season pass and see what the pond does"), h("span.pl-cost", "free")));
        stage.appendChild(box);
      }
      function go(k) {
        if (over) return;
        var before = snap(), said = "";
        if (DO[k]) { coins -= DO[k].c; DO[k].f(s); used.push(k); if (k === "kill") said = "The algae died all at once. Now bacteria are rotting it, and that uses up oxygen. "; if (k === "stock" && s.fish) said = "The anglers are delighted. The new bass are going home in coolers. "; if (k === "limit" && !before.fish) said = "Nobody was overfishing here, so not much changes. "; }
        wStep(s); season++; log.push(snap()); held = wOK(s) ? held + 1 : 0;
        if (held >= 3) return end(true); if (season >= 9) return end(false);
        draw(said + wTell(before, s)); var b = stage.querySelector('[data-a="' + k + '"]'); if (!b || b.disabled) b = stage.querySelector('[data-a="wait"]'); if (b) b.focus({ preventScroll: true });
      }
      function end(win) {
        over = true; var p = PONDS[cur], root = { fert: "buf", bass: "limit", carp: "net" }[p.id], extra = used.filter(function (u) { return u !== root; }).length;
        if (win) res[cur] = Math.max(res[cur] || 0, extra > 2 ? 0.7 : 1);
        paint(cur); draw((win ? "<strong>The pond is holding its own.</strong> " : "<strong>Out of time, and the pond is still out of balance.</strong> ") + (win ? p.cause : "Look at the first line that left the green band. What pushed it? A fix that lasts goes after that."));
        var done = Object.keys(res), box = h("p.pl-actions", SS.btn("Try this pond again", function () { open(cur); }, "btn-outline"));
        stage.appendChild(box);
        for (var i = 1; i < 3; i++) { var j = (cur + i) % 3; if (!res[j]) { (function (j) { box.appendChild(SS.btn("Next pond: " + PONDS[j].name, function () { open(j); })); })(j); break; } }
        if (done.length === 3) { var sum = done.reduce(function (a, k) { return a + res[k]; }, 0); api.finish(sum, 3, h("p", "Three ponds, three causes, and one habit: find what started it before you spend anything."), sum === 3 ? "You think like an ecologist." : "All three ponds are back in balance.", true); }
        else if (done.length) api.star(done.length);
      }
      api._x = { open: open, go: go, res: function () { return res; } }; open(0);
    },
    selftest: function (host, assert, api) {
      var X = api._x, i, run = function (p, plan) { X.open(p); for (i = 0; i < 9; i++) { var b = host.querySelector('[data-a="' + (plan[i] || "wait") + '"]'); if (!b) break; if (b.disabled) b = host.querySelector('[data-a="wait"]'); b.click(); } };
      run(0, []); assert(!X.res()[0], "doing nothing must not fix the runoff"); run(0, ["kill", "kill", "kill", "kill", "kill", "kill"]); assert(!X.res()[0], "algae killer must not fix it");
      run(1, ["stock", "stock", "stock", "stock"]); assert(!X.res()[1], "stocking while anglers take them must fail"); run(2, ["net"]); assert(!X.res()[2], "one netting must not be enough");
      assert(SS.best("es-web") === 0, "no stars for poor plans"); run(0, ["buf"]); assert(X.res()[0], "buffer works"); run(1, ["limit"]); assert(X.res()[1], "catch limit works"); run(2, ["net", "net", "net"]); assert(X.res()[2], "full removal works"); assert(SS.best("es-web") === 3, "three stars");
    }
  }));

  // ---------- 2. a whole valley drains into one bay ----------
  var FIX = [
    { id: "buf", t: "Trees and grass along the farm’s creek", c: 22, who: "The farm gives up a strip of cropland", ok: "slows and soaks up runoff, and shades the water" },
    { id: "cover", t: "Cover crops in winter", c: 12, who: "The farm plants and manages an extra crop", ok: "keeps roots in the soil all year" },
    { id: "plan", t: "Test soil, then fertilize", c: 6, who: "The farm changes when and how much it spreads", ok: "less fertilizer is left over to wash away" },
    { id: "fence", t: "Fence cattle out of the creek", c: 8, who: "The farm needs fence and a water trough", ok: "keeps manure and hooves off the banks" },
    { id: "plant", t: "Upgrade the sewage plant", c: 40, who: "Every household’s sewer bill goes up", ok: "takes out most of the nitrogen, every day" },
    { id: "rain", t: "Rain gardens in town", c: 14, who: "The town digs up some parking and lawn", ok: "lets street water sink in" },
    { id: "fac", t: "Tighter permit for the cannery", c: 12, who: "The cannery pays for new equipment", ok: "cleans the pipe before it reaches the river" },
    { id: "road", t: "Repair the logging road", c: 8, who: "The timber company regrades and seeds it", ok: "stops a hillside from washing away" },
    { id: "dredge", t: "Dredge mud from the bay", c: 24, who: "The county hires a barge", ok: "" },
    { id: "bubble", t: "Bubble air into the bay", c: 14, who: "The county pays for power all summer", ok: "" }
  ];
  var WX = [{ id: "dry", t: "Dry August", f: 1.5, how: "Hardly any rain. The river is low, slow and warm." }, { id: "rain", t: "Steady rain", f: 0.85, how: "A normal wet week." }, { id: "storm", t: "Big storm", f: 1, how: "Three inches in a day." }];
  var SRC = [["farm", "Farm fields", [6, 26, 46], [2, 20, 44]], ["sew", "Sewage plant", [30, 30, 30], [1, 1, 1]], ["town", "Streets and lawns", [2, 9, 16], [1, 6, 14]], ["fac", "Cannery pipe", [8, 8, 8], [1, 1, 1]], ["hill", "Logging road", [1, 2, 4], [1, 10, 22]]];
  var NMAX = 45, SMAX = 40;
  function valley(on, k) {
    var n = { farm: 1, sew: 1, town: 1, fac: 1, hill: 1 }, m = { farm: 1, sew: 1, town: 1, fac: 1, hill: 1 };
    if (on.buf) { n.farm *= 0.45; m.farm *= 0.4; } if (on.cover) { n.farm *= 0.7; m.farm *= 0.6; } if (on.plan) n.farm *= 0.75; if (on.fence) { n.farm *= 0.88; m.farm *= 0.85; }
    if (on.plant) n.sew = 0.2; if (on.rain) { n.town = 0.55; m.town = 0.45; } if (on.fac) n.fac = 0.25; if (on.road) { n.hill = 0.6; m.hill = 0.3; }
    var N = {}, S = {}, tn = 0, ts = 0; SRC.forEach(function (s) { N[s[0]] = s[2][k] * n[s[0]] * WX[k].f; S[s[0]] = s[3][k] * m[s[0]]; tn += N[s[0]]; ts += S[s[0]]; });
    var O = 9.8 - 0.075 * tn - 0.012 * ts - (k === 0 ? (on.buf ? 0.9 : 1.5) : 0) + (on.bubble ? 0.8 : 0);
    return { N: N, S: S, n: Math.round(tn), s: Math.round(ts), o: Math.max(0.5, Math.round(O * 10) / 10) };
  }
  function vOK(r) { return r.n <= NMAX && r.s <= SMAX && r.o >= 5; }
  function vArt(on, k, r) {
    var a = r ? SS.clamp((r.s - 15) / 60, 0, 1) : 0.5, b = r ? SS.clamp((r.n - 30) / 70, 0, 1) : 0.3, mx = function (p, q, t) { return Math.round(p + (q - p) * t); }, riv = "rgb(" + mx(91, 150, a) + "," + mx(155, 116, a) + "," + mx(200, 80, a) + ")", bay = "rgb(" + mx(mx(91, 120, b), 140, a * 0.6) + "," + mx(mx(155, 150, b), 118, a * 0.6) + "," + mx(mx(200, 70, b), 84, a * 0.6) + ")", o, i;
    o = '<svg viewBox="0 0 480 350" role="img" aria-label="A valley with a forest, a farm, a cannery, a town and a bay"><rect width="480" height="350" fill="' + (k === 2 ? "#B7C4CE" : k === 1 ? "#CFDCE5" : "#DCEBF5") + '"/><path d="M0 74Q70 10 150 52T300 26 480 62V350H0z" fill="#9DBE93"/><path d="M0 130Q120 96 240 122T480 116V350H0z" fill="#B4CDA0"/>';
    [[30, 78], [58, 66], [88, 58], [120, 62], [152, 72], [196, 66], [44, 96], [78, 90], [330, 60], [360, 64], [392, 62], [424, 72], [452, 78], [376, 88], [410, 96]].forEach(function (p) { o += pine(p[0], p[1], 0.62); });
    o += '<path d="M262 40l44 26-34 18 40 22" stroke="' + (on.road ? "#7D9B6C" : "#A0703F") + '" stroke-width="9" fill="none"/>' + (on.road ? line("M262 40l44 26-34 18 40 22", "#D9D4C7", 3, 'stroke-dasharray="6 5"') : "");
    o += '<path d="M14 132l176-10 18 104-200 14z" fill="#D9C27A"/>'; for (i = 0; i < 8; i++) o += line("M" + (26 + i * 22) + " " + n1(134 - i) + "l" + (i * 2 - 5) + " " + (92 - i), on.cover ? "#5E9A5A" : "#A08345", on.cover ? 8 : 4);
    o += '<path d="M36 124l24-18 24 18v24H36z" fill="#A6321C"/><path d="M52 148v-15h16v15z" fill="#fff"/>';
    o += '<path d="M238 74Q214 120 236 158T226 238 268 296" stroke="' + riv + '" stroke-width="19" fill="none"/><path d="M0 306Q110 280 268 288T480 276V350H0z" fill="' + bay + '"/>';
    if (on.buf) for (i = 0; i < 6; i++) o += tree(209 + (i % 2) * 8 + (i > 3 ? -4 : 0), 146 + i * 17, 0.42);
    if (on.fence) o += line("M196 134l4 98M192 150h12M193 176h12M195 202h12", "#fff", 3);
    o += g(150, 190, 0.8, '<ellipse rx="20" ry="11" fill="#fff" stroke="#1B1F1D" stroke-width="1.500"/><circle cx="21" cy="-7" r="7" fill="#fff" stroke="#1B1F1D" stroke-width="1.500"/><path d="M-12 9v11M10 9v11" stroke="#1B1F1D" stroke-width="3"/><circle cx="-5" cy="-1" r="5" fill="#1B1F1D"/>');
    for (i = 0; i < 6; i++) o += '<path d="M' + (300 + (i % 3) * 52) + " " + (188 + Math.floor(i / 3) * 40) + 'l17-13 17 13v20h-34z" fill="' + ["#E8D8B8", "#C9D6E4", "#E3C9B8"][i % 3] + '" stroke="#6B5B45" stroke-width="1.500"/><path d="M' + (311 + (i % 3) * 52) + " " + (208 + Math.floor(i / 3) * 40) + 'v-11h9v11z" fill="#6B5B45"/>';
    o += line("M286 212h170M286 252h170", "#8A8F94", 5); if (on.rain) for (i = 0; i < 4; i++) o += '<ellipse cx="' + (292 + i * 53) + '" cy="221" rx="15" ry="7" fill="#2F6B50"/><circle cx="' + (288 + i * 53) + '" cy="218" r="3.500" fill="#F2B632"/><circle cx="' + (297 + i * 53) + '" cy="220" r="3.500" fill="#C8453A"/>';
    o += '<path d="M268 118h58v34h-58z" fill="#B8BEC4" stroke="#4A545B" stroke-width="1.500"/><path d="M276 118v-22h10v22M292 118v-16h9v16" fill="#8A949B" stroke="#4A545B" stroke-width="1.500"/>' + line("M268 146h-26", "#4A545B", 6) + (on.fac ? '<circle cx="256" cy="146" r="8" fill="#1E7145" stroke="#fff" stroke-width="2"/>' : "");
    o += '<rect x="312" y="268" width="66" height="20" rx="3" fill="#D8D2C2" stroke="#4A545B" stroke-width="1.500"/><circle cx="392" cy="276" r="12" fill="' + (on.plant ? "#5B9BC8" : "#8A8F5A") + '" stroke="#4A545B" stroke-width="2.500"/><circle cx="420" cy="276" r="12" fill="' + (on.plant ? "#5B9BC8" : "#8A8F5A") + '" stroke="#4A545B" stroke-width="2.500"/>' + line("M312 280h-24v14", "#4A545B", 6);
    var fishy = r ? r.o >= 5 : 1; for (i = 0; i < 4; i++) o += fish(60 + i * 62, 318 + (i % 2) * 14, 0.7, "#E6E9EB", "#6E7F8A", i % 2, !fishy && i < 3);
    if (on.bubble) for (i = 0; i < 9; i++) o += '<circle cx="' + (330 + (i % 3) * 14) + '" cy="' + (304 + i * 4) + '" r="4" fill="none" stroke="#fff" stroke-width="2"/>';
    if (on.dredge) o += '<path d="M404 312h52l-8 14h-36z" fill="#B4531A"/>' + line("M420 312l-14-22-14 30", "#4A545B", 4);
    if (k > 0) { var R = rnd(3 + k); for (i = 0; i < (k === 2 ? 60 : 26); i++) { var x = R() * 480, y = R() * 250; o += '<path d="M' + n1(x) + " " + n1(y) + 'l-4 12" stroke="#3E6E94" stroke-width="2" opacity=".6">' + (SS.reduce ? "" : '<animateTransform attributeName="transform" type="translate" values="8 -26;-8 26" dur="' + (k === 2 ? 0.55 : 1) + 's" begin="-' + n1(R()) + 's" repeatCount="indefinite"/>') + "</path>"; } }
    else if (k === 0) o += '<circle cx="222" cy="24" r="14" fill="#F2B632"/>';
    o += tag(104, 226, "Farm") + tag(386, 170, "Town") + tag(297, 170, "Cannery") + tag(420, 306, "Sewage plant") + tag(330, 40, "Logging road") + tag(56, 300, "Bay");
    return o + "</svg>";
  }
  SS.add("es-watershed", SS.custom({
    title: "Everything runs downstream", kind: "Watershed simulation", intro: "You run the Otter River cleanup fund: 100 coins for one whole valley. Oysters and fish in the bay need less nitrogen, less mud and enough oxygen, in dry weather and in storms. Pick your projects, then make it rain.",
    note: "The coins, loads and percentages are made up for the game. The pattern is real: pipes pollute every day, and land pollutes when it rains.",
    mount: function (body, api) {
      var on = {}, k = 2, tests = 0, last = null, art = SS.svg(""), rep = h("div", { "aria-live": "polite" }), shelf = h("div.pl-shelf"), money = h("p.pl-count", { "aria-live": "polite" }), wxs = h("div.pl-tabs", { role: "group", "aria-label": "Choose the weather" }), done = false;
      function cost() { return FIX.reduce(function (a, f) { return a + (on[f.id] ? f.c : 0); }, 0); }
      function bars(r, key, max) {
        return h("div", SRC.map(function (s) { var v = Math.round(r[key][s[0]]); return h("div", { style: { margin: "0 0 6px" } }, h("span", s[1] + ": " + v), h("div.pl-mbar", { role: "img", "aria-label": s[1] + " " + v }, h("i", { style: { width: Math.min(100, v / max * 100) + "%", background: "#17406B" } }))); }));
      }
      function draw() {
        var r = last ? last[k] : null; art.innerHTML = vArt(on, k, r); money.textContent = (100 - cost()) + " of 100 coins left"; go.disabled = cost() > 100 || done;
        SS.clear(shelf); FIX.forEach(function (f) { shelf.appendChild(h("button.pl-item", { type: "button", "data-f": f.id, "aria-pressed": on[f.id] ? "true" : "false", disabled: done || (!on[f.id] && cost() + f.c > 100), onclick: function () { on[f.id] = !on[f.id]; last = null; draw(); var b = shelf.querySelector('[data-f="' + f.id + '"]'); if (b) b.focus({ preventScroll: true }); } }, h("strong", f.t), h("span", f.who), h("span.pl-cost", f.c + " coins"))); });
        SS.clear(wxs); SS.clear(rep); if (!last) return;
        WX.forEach(function (w, i) { wxs.appendChild(h("button.pl-tab" + (vOK(last[i]) ? ".done" : ""), { type: "button", "data-w": w.id, "aria-pressed": i === k ? "true" : "false", onclick: function () { k = i; draw(); } }, (vOK(last[i]) ? "\u2713 " : "\u2717 ") + w.t)); });
        function cell(v, l, ok) { return h("div", h("b", v), h("span", l + (ok ? ": good" : ": not yet"))); }
        rep.appendChild(h("p.pl-how", WX[k].how)); rep.appendChild(h("div.pl-stat", cell(r.n, "nitrogen, goal " + NMAX + " or less", r.n <= NMAX), cell(r.s, "mud, goal " + SMAX + " or less", r.s <= SMAX), cell(r.o + " mg/L", "oxygen, goal 5 or more", r.o >= 5)));
        rep.appendChild(h("div.pl-panel", h("div", h("p.pl-colh", "Where the nitrogen came from"), bars(r, "N", 50)), h("div", h("p.pl-colh", "Where the mud came from"), bars(r, "S", 50))));
        var n = []; if (on.dredge) n.push("The barge hauled mud all month. The next storm brought more, because nothing upstream changed."); if (on.bubble) n.push("The bubbles help the fish near the pump. The nitrogen is still arriving."); if (!vOK(last[0]) && vOK(last[2])) n.push("Storms are under control, but it’s failing on a sunny day. What still flows when it isn’t raining?"); if (vOK(last[0]) && !vOK(last[2])) n.push("Fine on dry days, and a mess in storms. Look at what washes off the land.");
        if (n.length) rep.appendChild(h("p", n.join(" ")));
      }
      var go = SS.btn("Let it rain", function () {
        tests++; last = WX.map(function (_, i) { return valley(on, i); }); var good = last.filter(vOK).length; for (var i = 0; i < 3; i++) if (!vOK(last[i])) { k = i; break; }
        if (good === 3) { done = true; draw(); api.finish(tests <= 3 ? 1 : 0.7, 1, h("div", h("p", "All three weather tests pass. You spent " + cost() + " coins, in " + tests + (tests === 1 ? " test." : " tests.")), h("p", "Here is what you asked of people. Would each of them call it fair?"), h("ul", FIX.filter(function (f) { return on[f.id]; }).map(function (f) { return h("li", f.who + "."); })), h("p", "There is more than one plan that works. Play again and try to spread the cost a different way.")), "The oysters are growing back."); }
        else { draw(); wxs.querySelector("[aria-pressed=true]").focus({ preventScroll: true }); SS.show(wxs); }
      });
      body.appendChild(art); body.appendChild(wxs); body.appendChild(rep); body.appendChild(h("p.pl-ask", "Choose your projects")); body.appendChild(money); body.appendChild(shelf); body.appendChild(h("p.pl-actions", go)); draw();
      api._x = { go: go };
    },
    selftest: function (host, assert, api) {
      function pick(l) { l.forEach(function (i) { host.querySelector('[data-f="' + i + '"]').click(); }); }
      var none = [0, 1, 2].map(function (i) { return valley({}, i); }); assert(!none.some(vOK), "nothing done must fail all three");
      assert(!vOK(valley({ buf: 1, plan: 1, rain: 1, road: 1, cover: 1, fence: 1 }, 0)), "land fixes alone fail in dry weather");
      assert(!vOK(valley({ plant: 1, fac: 1, dredge: 1, bubble: 1 }, 2)), "pipe fixes alone fail in a storm"); [["plant", "buf", "plan", "rain", "road"], ["plant", "cover", "plan", "fence", "rain", "fac", "road"], ["plant", "buf", "cover", "plan", "road"]].forEach(function (p) { var o = {}, c = 0; p.forEach(function (x) { o[x] = 1; c += FIX.filter(function (f) { return f.id === x; })[0].c; }); assert(c <= 100 && [0, 1, 2].every(function (i) { return vOK(valley(o, i)); }), "plan should work " + p + " " + c + JSON.stringify([0, 1, 2].map(function (i) { return valley(o, i); }))); });
      pick(["dredge", "bubble"]); api._x.go.click(); assert(!host.querySelector(".pl-end"), "symptom fixes fail"); pick(["dredge", "bubble", "plant", "buf", "plan", "rain", "road"]); api._x.go.click(); assert(host.querySelector(".pl-end") && SS.best("es-watershed") === 3, "good plan three stars");
    }
  }));

  // ---------- 3. a fair test for dust ----------
  var DUST = [
    { q: "Is there more dust at the bus loop than in the school garden?", a: "Bus loop", b: "School garden", ra: 3, rb: 1, truth: "a", tale: "Your troop thinks buses make the air dusty. Prove it, or don’t.", end: "A fair test, and a clear difference: about three times the specks at the bus loop once you subtract the blank. You still don’t know what the specks are. Soot, road dust and pollen can all look alike on a card." },
    { q: "Is the camp workshop dustier than the hall next door?", a: "Workshop", b: "Hall", ra: 1.35, rb: 1.3, truth: "none", tale: "Everyone says the workshop is worse. Nobody has checked.", end: "The counts came out about the same. That’s a real result, not a failed experiment. Maybe the new dust filter works, or maybe both rooms share the same air." }
  ];
  var HRS = [[2, "2 hours"], [8, "8 hours"], [24, "24 hours"]], HT = [[2.2, "On the ground"], [1, "Table height"], [0.6, "High ledge"]], DAY = [[1, "Monday, dry"], [1.8, "Tuesday, windy"], [0.35, "Wednesday, rain"]];
  function dcard(n, label, seed) {
    var R = rnd(seed), o = '<svg viewBox="0 0 150 178" role="img" aria-label="' + label + ": " + n + ' specks"><rect x="3" y="3" width="144" height="144" rx="6" fill="#FFFDF4" stroke="#8A7A50" stroke-width="2"/>', i; for (i = 1; i < 5; i++) o += '<path d="M' + (3 + i * 28.8) + " 3v144M3 " + (3 + i * 28.8) + 'h144" stroke="#D9D4C7" stroke-width="1.200"/>';
    for (i = 0; i < n; i++) o += '<circle cx="' + n1(9 + R() * 132) + '" cy="' + n1(9 + R() * 132) + '" r="' + n1(1.4 + R() * 1.8) + '" fill="' + (R() > 0.6 ? "#6B5236" : "#2A2A28") + '"/>';
    return o + txt(75, 170, label + ": " + n, 17) + "</svg>";
  }
  SS.add("es-dust", SS.custom({
    title: "Catch the dust", kind: "Design a fair test", intro: "Sticky cards catch particles that fall out of the air. You have 12 cards for each question. Set up both spots, run the test, then decide what the cards really tell you. Careful: the plan you’re handed has problems.",
    note: "The counts are made up, but they act like real ones: they jump around, and even a card that never leaves its bag picks up a few specks. Sticky cards catch big, falling dust, not the fine PM2.5 that worries doctors most.",
    mount: function (body, api) {
      var r = 0, score = [], left, set, runs, blank, d = SS.dots(2), stage = h("div.pl-stage", { tabindex: "-1" }); body.appendChild(d); body.appendChild(stage);
      function start() { left = 12; runs = 0; blank = false; set = { a: { c: 1, h: 0, t: 0, d: 0 }, b: { c: 1, h: 1, t: 2, d: 1 } }; plan(); }
      function checks() {
        var a = set.a, b = set.b; return [
          { ok: a.h === b.h, t: a.h === b.h ? "Both spots collected for the same time." : "One spot had more time. More hours means more dust, wherever it is." },
          { ok: a.t === b.t, t: a.t === b.t ? "All cards sat at the same height." : "The cards sat at different heights, and more dust settles near the ground." },
          { ok: a.d === b.d, t: a.d === b.d ? "Both spots had the same day and weather." : "They ran on different days. Wind lifts dust, and rain washes it out." },
          { ok: a.c > 1 && b.c > 1, t: a.c > 1 && b.c > 1 ? "Each spot had more than one card, so you can see how much they vary." : "With a single card, one bug or one breeze can fool you." },
          { ok: blank, t: blank ? "The blank card shows how much dust came from handling." : "No blank card. You can’t tell how many specks came from your own fingers." }];
      }
      function pickr(label, opts, val, name, cb) { return h("div", { style: { margin: "0 0 12px" } }, h("p.pl-how", { style: { margin: "0 0 4px" } }, label), h("div.pl-bank", { style: { margin: 0 }, role: "group", "aria-label": label }, opts.map(function (o, i) { return h("button.pl-chip", { type: "button", "data-o": name + i, "aria-pressed": i === val ? "true" : "false", onclick: function () { cb(i); plan(); var x = stage.querySelector('[data-o="' + name + i + '"]'); if (x) x.focus({ preventScroll: true }); } }, o); }))); }
      function side(k) {
        var s = set[k], D = DUST[r]; return h("div", h("p.pl-nodeh", D[k]), pickr("Cards", ["1", "2", "3"], s.c - 1, k + "c", function (i) { s.c = i + 1; }), pickr("Time", HRS.map(function (x) { return x[1]; }), s.h, k + "h", function (i) { s.h = i; }),
          pickr("Height", HT.map(function (x) { return x[1]; }), s.t, k + "t", function (i) { s.t = i; }), pickr("Day", DAY.map(function (x) { return x[1]; }), s.d, k + "d", function (i) { s.d = i; }));
      }
      function plan() {
        SS.clear(stage); d.now(r); var D = DUST[r], need = set.a.c + set.b.c + (blank ? 1 : 0), go = SS.btn("Put out the cards", run); go.disabled = need > left;
        stage.appendChild(h("p.pl-nodeh", D.q)); stage.appendChild(h("p.pl-story", D.tale)); stage.appendChild(h("div.pl-panel", side("a"), side("b")));
        stage.appendChild(pickr("One extra card, sealed in its bag and carried along (a blank)", ["No", "Yes"], blank ? 1 : 0, "z", function (i) { blank = !!i; }));
        stage.appendChild(h("p.pl-count", { "aria-live": "polite" }, "This test uses " + need + " of your " + left + " cards" + (need > left ? ". That’s too many." : "."))); stage.appendChild(h("p.pl-actions", go));
      }
      function run() {
        runs++; var D = DUST[r], out = { a: [], b: [] }, R = rnd(11 + r * 7 + runs * 3), wrap = h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(30%,130px),1fr))", gap: "10px" } }), hand = blank ? 5 : 6;
        ["a", "b"].forEach(function (k) { for (var i = 0; i < set[k].c; i++) { var n = hand + (k === "a" ? D.ra : D.rb) * HRS[set[k].h][0] * HT[set[k].t][0] * DAY[set[k].d][0] * (0.85 + R() * 0.3); n = Math.round(n); out[k].push(n); wrap.appendChild(SS.svg(dcard(Math.min(n, 160), D[k], 5 + n + i * 13 + (k === "a" ? 0 : 50)))); } });
        if (blank) wrap.appendChild(SS.svg(dcard(hand, "Blank", 77))); left -= set.a.c + set.b.c + (blank ? 1 : 0);
        SS.clear(stage); stage.appendChild(h("p.pl-nodeh", "What the cards caught")); stage.appendChild(wrap); stage.appendChild(h("p.pl-ask", "So, what can you honestly say?"));
        var ck = checks(), fair = ck.every(function (c) { return c.ok; }), want = !fair ? "none" : D.truth, zone = h("div", { "aria-live": "polite" });
        var box = h("div.pl-choices", [["a", D.a + " is dustier"], ["b", D.b + " is dustier"], ["none", fair ? "I can’t see a clear difference" : "I can’t tell from this test"]].map(function (c) { return h("button.pl-choice", { type: "button", "data-v": c[0], onclick: function () { verdict(c[0], this); } }, c[1]); }));
        stage.appendChild(box); stage.appendChild(zone); stage.focus({ preventScroll: true });
        function verdict(v, el) {
          [].forEach.call(box.children, function (b) { b.disabled = true; }); var ok = v === want; el.classList.add(ok ? "ok" : "no");
          zone.appendChild(h("p.pl-story", { html: fair ? (ok ? D.end : "Look again. Subtract the blank, then compare the averages. " + (D.truth === "none" ? "The gap is no bigger than the wobble between two cards at the same spot." : "One spot has about three times as many.")) : ok ? "<strong>Honest answer.</strong> The two spots differ in more than one way, so the cards can’t settle it." : "<strong>Not so fast.</strong> The cards may well look different, but the setup could be the reason." }));
          zone.appendChild(h("ul.pl-checks", ck.map(function (c) { return h("li." + (c.ok ? "ok" : "no"), c.t); })));
          var acts = h("p.pl-actions"); zone.appendChild(acts);
          if (!fair && left >= 5) { acts.appendChild(SS.btn("Fix the plan and test again", plan)); acts.firstChild.focus({ preventScroll: true }); return; }
          score.push(fair && ok ? 1 : fair || ok ? 0.5 : 0.2); d.mark(r, fair && ok);
          var last = r === DUST.length - 1, nb = SS.btn(last ? "See how you did" : "Next question", function () { if (last) { var t = score[0] + score[1]; SS.clear(body); api.finish(t, 2, h("p", "Change one thing, keep everything else the same, repeat it, and bring a blank. That’s how you test for particulates in requirement 3(a), with real cards."), t >= 1.8 ? "Two fair tests, two honest answers." : "Dust is easy to collect and hard to compare.", true); } else { r++; start(); stage.focus({ preventScroll: true }); } });
          acts.appendChild(nb); nb.focus({ preventScroll: true });
        }
      }
      start();
    },
    selftest: function (host, assert) {
      var q = function (s) { return host.querySelector(s); }, b = function (t) { return [].filter.call(host.querySelectorAll("button"), function (x) { return x.textContent.indexOf(t) >= 0; })[0]; };
      b("Put out").click(); q('[data-v="a"]').click(); assert(/Not so fast/.test(host.textContent), "unfair test must be caught"); b("Fix the plan").click();
      ["ac1", "bc1", "bh0", "bt0", "bd0", "z1"].forEach(function (x) { q('[data-o="' + x + '"]').click(); }); b("Put out").click(); q('[data-v="a"]').click(); assert(/clear difference/.test(host.textContent), "fair test result"); b("Next question").click();
      ["ac2", "bc2", "ah1", "bt0", "bd0", "z1"].forEach(function (x) { q('[data-o="' + x + '"]').click(); }); b("Put out").click(); q('[data-v="none"]').click(); b("See how").click(); assert(SS.best("es-dust") === 3, "three stars " + SS.best("es-dust"));
    }
  }));

  // ---------- 4. erosion: three hills to hold ----------
  var HILLS = [
    { name: "Ridge Farm", slope: 9, base: 92, goal: 5, pts: 5, story: "This field has to keep growing corn. Bare and plowed uphill and down, it’s losing soil far faster than new soil forms. Get the loss to 5 tons an acre or less.", groups: [
      { id: "cover", t: "Between crops", o: [["Plow it bare", 0, 0.42, "bare"], ["Leave stalks on top, no plowing", 2, 0.12, "stubble"], ["Plow, then plant a cover crop", 1, 0.24, "green"]] },
      { id: "rows", t: "Rows", o: [["Straight up and down", 0, 1, "down"], ["Along the contour", 1, 0.55, "across"]] },
      { id: "shape", t: "The slope itself", o: [["Leave it", 0, 1, ""], ["Grass strips every 60 feet", 2, 0.45, "strips"], ["Build terraces", 4, 0.3, "terrace"]] }] },
    { name: "Dining hall site", slope: 14, base: 120, goal: 10, pts: 5, story: "Camp is building a dining hall, and the crew has scraped the hill bare. The creek is at the bottom. Building takes ten weeks. Hold the loss to 10 tons an acre.", groups: [
      { id: "cover", t: "Bare ground", o: [["Leave it until we’re done", 0, 1, "bare"], ["Spread straw mulch", 1, 0.2, "stubble"], ["Roll out erosion blanket", 3, 0.1, "green"]] },
      { id: "phase", t: "How much to clear", o: [["The whole hill at once", 0, 1, ""], ["Only the part we’re building on", 1, 0.5, "strips"]] },
      { id: "shape", t: "At the bottom", o: [["Nothing", 0, 1, ""], ["Silt fence, checked after rain", 1, 0.45, "fence"], ["Hay bales, set and forgotten", 1, 0.85, "bales"]] }] },
    { name: "Eagle View Trail", slope: 28, base: 150, goal: 12, pts: 6, story: "Hikers go straight up this hill, and the trail is now a knee-deep gully. Keep the trail open and get the loss down to 12 tons an acre.", groups: [
      { id: "route", t: "Route", o: [["Straight up", 0, 1, "down"], ["Switchbacks at a gentle grade", 3, 0.24, "across"]] },
      { id: "cover", t: "Trail surface", o: [["Bare dirt", 0, 0.9, "bare"], ["Loose wood chips", 1, 0.6, "stubble"], ["Rock steps on the steep parts", 2, 0.4, "rock"]] },
      { id: "shape", t: "Water", o: [["Let it run", 0, 1, ""], ["Water bars to turn it aside", 1, 0.4, "strips"], ["A ditch down the middle", 1, 1.3, ""]] }] }
  ];
  function hLoss(H, c) { return H.groups.reduce(function (a, G) { return a * G.o[c[G.id]][2]; }, H.base); }
  function hCost(H, c) { return H.groups.reduce(function (a, G) { return a + G.o[c[G.id]][1]; }, 0); }
  function hArt(H, c, wet, loss) {
    var top = 200 - H.slope * 4.6, y = function (x) { return top + (230 - top) * (x / 400); }, has = {}, o, i, x, R = rnd(5); H.groups.forEach(function (G) { has[G.o[c[G.id]][3]] = 1; });
    var gone = wet ? SS.clamp(loss / 90, 0, 1) : 0, ang = Math.atan((230 - top) / 400) * 180 / Math.PI;
    o = '<svg viewBox="0 0 480 286" role="img" aria-label="Side view of ' + H.name + '"><rect width="480" height="286" fill="' + (wet ? "#C3CFD8" : "#DCEBF5") + '"/><path d="M0 ' + n1(top) + "L400 230H480V286H0z" + '" fill="#A88A5E"/><path d="M0 ' + n1(top + 34) + "L400 262H480V286H0z" + '" fill="#8A6D4B"/>';
    if (has.terrace) { o += '<path d="M0 ' + n1(top) + "L400 230V262L0 " + n1(top + 34) + 'z" fill="#A88A5E"/>'; for (i = 0; i < 4; i++) { x = i * 100; o += '<path d="M' + x + " " + n1(y(x)) + "h92L" + (x + 100) + " " + n1(y(x + 100)) + "V" + n1(y(x + 100) + 8) + "H" + x + 'z" fill="#5E4A33"/><path d="M' + (x + 90) + " " + n1(y(x)) + 'q6-10 12 0" fill="#2F6B50"/>'; } }
    else o += '<path d="M0 ' + n1(top) + "L400 230v" + n1(10 - gone * 8) + "L0 " + n1(top + 10 - gone * 8) + 'z" fill="#5E4A33"/>';
    var step = function (x0) { return has.terrace ? y(Math.floor(x0 / 100) * 100) : y(x0); };
    if (H.name === "Ridge Farm") {
      if (has.stubble) for (i = 8; i < 396; i += 11) o += line("M" + i + " " + n1(step(i)) + "l" + (i % 3 - 1) * 3 + " -9", "#C9A550", 3.5);
      if (has.green) for (i = 8; i < 396; i += 13) o += line("M" + i + " " + n1(step(i)) + "q-4-7-6-9M" + i + " " + n1(step(i)) + "q4-7 6-10", "#4E8A3E", 3);
      if (has.bare) for (i = 14; i < 396; i += 26) o += line("M" + i + " " + n1(step(i)) + "v-20m0 8q-7-2-9-8m9 13q8-2 10-9", "#5E8A3A", 3);
      if (has.across) for (i = 20; i < 396; i += 24) o += '<ellipse cx="' + i + '" cy="' + n1(step(i) + 3) + '" rx="8" ry="4" fill="#7A6040"/>';
    } else if (has.stubble) for (i = 6; i < 396; i += 8) o += line("M" + i + " " + n1(y(i) + 1) + "l" + (i % 2 ? 7 : -7) + " -4", H.slope > 20 ? "#A9713E" : "#E0C06A", 3);
    if (H.name === "Dining hall site") {
      if (has.green) o += '<path d="M0 ' + n1(top - 3) + 'L396 226" stroke="#7FA868" stroke-width="8" stroke-dasharray="14 3"/>';
      if (has.strips) for (i = 214; i < 396; i += 10) o += line("M" + i + " " + n1(y(i)) + "q-3-9-5-13M" + i + " " + n1(y(i)) + "q3-9 5-13", "#2F6B50", 3.5);
      o += '<path d="M56 ' + n1(y(56) + 4) + "H160V" + n1(y(160) + 5) + "L56 " + n1(y(56) + 5) + 'z" fill="#9AA1A5" stroke="#5C666C" stroke-width="2"/><path d="M56 ' + n1(y(56) + 4) + 'v-60h104v60z" fill="#E8D8B8" stroke="#6B4A2E" stroke-width="3"/><path d="M44 ' + n1(y(56) - 54) + 'l64-32 64 32" fill="none" stroke="#6B4A2E" stroke-width="7"/><path d="M82 ' + n1(y(56) - 54) + "v58M108 " + n1(y(56) - 54) + "v58M134 " + n1(y(56) - 54) + 'v58" stroke="#6B4A2E" stroke-width="3"/>';
      if (has.fence) o += '<path d="M384 ' + n1(y(384) + 4) + 'v-34" stroke="#6B4A2E" stroke-width="5"/><path d="M376 ' + n1(y(376) + 5) + 'v-26h14v30z" fill="#2B2F2D"/>'; if (has.bales) o += '<rect x="372" y="' + n1(y(372) - 14) + '" width="26" height="17" rx="3" fill="#D9B44A" stroke="#8A6D2B" stroke-width="2" transform="rotate(16 385 214)"/>';
    }
    if (H.name === "Ridge Farm" && has.strips) [110, 230, 350].forEach(function (q) { for (i = -14; i < 16; i += 6) o += line("M" + (q + i) + " " + n1(y(q + i)) + "q-2-9-4-13M" + (q + i) + " " + n1(y(q + i)) + "q3-9 4-12", "#2F6B50", 3.5); });
    if (H.slope > 20) {
      o += tree(60, y(60) + 2, 0.7) + tree(190, y(190) + 2, 0.8) + pine(300, y(300) + 2, 0.9); var L = has.across ? [[396, 230], [160, y(160) + 26], [330, y(250) + 6], [46, y(46) + 24], [150, y(70) + 6], [4, top + 6]] : [[396, 234], [4, top + 12]], P = "M" + L.map(function (q) { return q[0] + " " + n1(q[1]); }).join("L");
      o += line(P, has.across ? "#E0C99A" : "#3E2F20", has.across ? 9 : 16) + (has.stubble ? line(P, "#B87C44", 7, 'stroke-dasharray="2 9"') : "") + (has.across ? line(P, "#8A6D4B", 1.5, 'stroke-dasharray="5 5"') : "");
      for (i = 0; i < L.length - 1; i++) (has.across ? [0.3, 0.7] : [0.12, 0.32, 0.52, 0.72, 0.9]).forEach(function (f, k) { var px = L[i][0] + (L[i + 1][0] - L[i][0]) * f, py = L[i][1] + (L[i + 1][1] - L[i][1]) * f; if (has.rock) o += '<rect x="' + n1(px - 11) + '" y="' + n1(py - 5) + '" width="22" height="10" rx="3" fill="#A9B0B4" stroke="#5C666C" stroke-width="1.500"/>'; if (has.strips) o += '<rect x="' + n1(px + 14) + '" y="' + n1(py - 9) + '" width="7" height="19" rx="3" fill="#6B4A2E"/>'; });
    }
    o += '<path d="M400 230H480V262H400z" fill="' + (wet && loss > H.goal ? "#A08258" : "#5B9BC8") + '"/>';
    if (wet) {
      var m = SS.clamp(loss / 3, 1, 32); o += '<path d="M396 262Q430 ' + n1(262 - m) + ' 480 262z" fill="#5E4A33"/>';
      for (i = 0; i < 44; i++) { x = R() * 480; var yy = R() * (x < 400 ? y(x) - 30 : 190); o += '<path d="M' + n1(x) + " " + n1(yy) + 'l-3 11" stroke="#3E6E94" stroke-width="2" opacity=".6">' + (SS.reduce ? "" : '<animateTransform attributeName="transform" type="translate" values="5 -22;-5 22" dur=".6s" begin="-' + n1(R()) + 's" repeatCount="indefinite"/>') + "</path>"; }
      var streams = Math.round(SS.clamp(loss / 7, 1, 9)); for (i = 0; i < streams; i++) { x = 180 + i * 24; o += '<path d="M' + x + " " + n1(y(x) - 3) + "L" + (x + 18) + " " + n1(y(x + 18) - 3) + '" stroke="#7A5A34" stroke-width="5" stroke-linecap="round">' + (SS.reduce ? "" : '<animateTransform attributeName="transform" type="translate" values="0 0;26 ' + n1(26 * (230 - top) / 400) + '" dur=".9s" begin="-' + n1(i * 0.17) + 's" repeatCount="indefinite"/>') + "</path>"; }
    }
    return o + tag(424, 279, wet && loss > H.goal ? "muddy creek" : "creek") + tag(240, 24, H.slope + "% slope: drops " + H.slope + " feet in 100", 15) + "</svg>";
  }
  SS.add("es-hill", SS.custom({
    title: "Hold that hill", kind: "Erosion simulation", intro: "Three hills are washing away. You have a few work points for each. Choose how to slow the water and cover the soil, then bring on a year of rain and see how much soil ends up in the creek.",
    note: "The tons are rough, but the math is the real pattern soil scientists use: rain times soil times slope times cover times practice. Because it multiplies, two medium fixes can beat one big one.",
    mount: function (body, api) {
      var cur = 0, c, tries, res = {}, tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose a hill" }), stage = h("div", { tabindex: "-1" }); body.appendChild(tabs); body.appendChild(stage);
      function open(i) { cur = i; c = {}; HILLS[i].groups.forEach(function (G) { c[G.id] = 0; }); tries = 0; draw(false); }
      function draw(wet, focus) {
        var H = HILLS[cur], loss = hLoss(H, c), cost = hCost(H, c), ok = loss <= H.goal; SS.clear(tabs); SS.clear(stage);
        HILLS.forEach(function (x, i) { tabs.appendChild(h("button.pl-tab" + (res[i] ? ".done" : ""), { type: "button", "aria-pressed": i === cur ? "true" : "false", onclick: function () { open(i); } }, (res[i] ? "\u2713 " : "") + x.name)); });
        stage.appendChild(h("p.pl-story", H.story)); stage.appendChild(SS.svg(hArt(H, c, wet, loss)));
        H.groups.forEach(function (G) { stage.appendChild(h("p.pl-how", { style: { margin: "10px 0 4px" } }, G.t)); stage.appendChild(h("div.pl-bank", { style: { margin: 0 }, role: "group", "aria-label": G.t }, G.o.map(function (o, i) { return h("button.pl-chip", { type: "button", "data-k": G.id + i, "aria-pressed": c[G.id] === i ? "true" : "false", onclick: function () { c[G.id] = i; draw(false, G.id + i); } }, o[0] + (o[1] ? " (" + o[1] + ")" : "")); }))); });
        stage.appendChild(h("p.pl-count", { "aria-live": "polite" }, cost > H.pts ? "That takes " + cost + " points. You have " + H.pts + "." : cost + " of " + H.pts + " work points used."));
        var fb = SS.feedback(), go = SS.btn("Bring on a year of rain", function () { tries++; if (hLoss(H, c) <= H.goal) res[cur] = Math.max(res[cur] || 0, tries <= 2 ? 1 : 0.7); draw(true); }); go.disabled = cost > H.pts;
        if (!wet) stage.appendChild(h("p.pl-actions", go)); stage.appendChild(fb);
        if (wet) {
          var gap = function (G) { return G.o[c[G.id]][2] / Math.min.apply(null, G.o.map(function (o) { return o[2]; })); }, t = Math.round(loss * 10) / 10, weak = H.groups.slice().sort(function (a, b) { return gap(b) - gap(a); })[0];
          fb.say(ok, ok ? "Only " + t + " tons an acre left the hill. The goal was " + H.goal + "." : t + " tons an acre went downhill. The goal is " + H.goal + ". Your weakest spot right now: <strong>" + weak.t.toLowerCase() + "</strong>." + (c.shape === 2 && cur === 1 ? " Those bales floated out of the way in the first real storm." : "") + (c.shape === 2 && cur === 2 ? " The ditch sped the water up and dug itself deeper." : ""));
          var a = h("p.pl-actions"); stage.appendChild(a); if (!ok) a.appendChild(SS.btn("Change the plan", function () { draw(false); stage.focus({ preventScroll: true }); }));
          else if (Object.keys(res).length < 3) { for (var i = 1; i < 3; i++) { var j = (cur + i) % 3; if (!res[j]) { (function (j) { a.appendChild(SS.btn("Next hill: " + HILLS[j].name, function () { open(j); stage.focus({ preventScroll: true }); SS.show(stage); })); })(j); break; } } api.star(Object.keys(res).length); }
          else { var s = res[0] + res[1] + res[2]; api.finish(s, 3, h("p", "Cover the soil, slow the water, shorten its run. Those three ideas work on a farm, a building site and a trail."), s === 3 ? "Three hills, still where they belong." : "All three hills are holding.", true); }
          if (a.firstChild) a.firstChild.focus({ preventScroll: true });
        } else if (focus) { var b = stage.querySelector('[data-k="' + focus + '"]'); if (b) b.focus({ preventScroll: true }); }
      }
      open(0);
    },
    selftest: function (host, assert) {
      HILLS.forEach(function (H) { var n = 0, all = 0, k = H.groups, one = 0; k[0].o.forEach(function (_, a) { k[1].o.forEach(function (_, b) { k[2].o.forEach(function (_, d) { var c = {}; c[k[0].id] = a; c[k[1].id] = b; c[k[2].id] = d; all++; if (hCost(H, c) <= H.pts && hLoss(H, c) <= H.goal) { n++; if ((a > 0) + (b > 0) + (d > 0) < 2) one++; } }); }); }); assert(n >= 1 && n <= all / 2.5 && !one, H.name + ": " + n + " of " + all + " plans work, single fixes " + one); });
      var b = function (t) { return [].filter.call(host.querySelectorAll("button"), function (x) { return x.textContent.indexOf(t) >= 0; })[0]; };
      b("Bring on").click(); assert(!b("Next hill"), "bare farm fails"); b("Change the plan").click(); ["Leave stalks", "Along the contour", "Grass strips", "Bring on"].forEach(function (t) { b(t).click(); }); b("Next hill").click(); ["Spread straw", "Only the part", "Silt fence", "Bring on"].forEach(function (t) { b(t).click(); }); b("Next hill").click(); ["Switchbacks", "Rock steps", "Water bars", "Bring on"].forEach(function (t) { b(t).click(); }); assert(SS.best("es-hill") === 3, "three stars");
    }
  }));

  // ---------- 5. the invasion curve, lived through ----------
  var IW = 6, IH = 5, RAMP = 17, DAYS = 5;
  function iNew(seed) { var s = { v: [], seen: [], R: rnd(seed), season: 1, day: DAYS, stn: false, spent: 0, log: [2] }, i; for (i = 0; i < 30; i++) { s.v.push(0); s.seen.push(false); } s.v[RAMP] = 1; for (;;) { i = Math.floor(s.R() * 30); if (Math.abs(i % IW - 5) + Math.abs(Math.floor(i / IW) - 2) > 1 && Math.abs(i % IW - 5) + Math.abs(Math.floor(i / IW) - 2) < 6) { s.v[i] = 1; break; } } return s; }
  function iNear(i, diag) { var x = i % IW, y = Math.floor(i / IW), o = []; for (var a = -1; a < 2; a++) for (var b = -1; b < 2; b++) if ((a || b) && (diag || !a || !b) && x + a >= 0 && x + a < IW && y + b >= 0 && y + b < IH) o.push((y + b) * IW + x + a); return o; }
  function iTick(s) {
    var add = []; s.v.forEach(function (v, i) { if (v >= 2 && s.R() < (v === 2 ? 0.4 : 0.85)) { var n = iNear(i).filter(function (j) { return !s.v[j] && add.indexOf(j) < 0; }); if (n.length) add.push(n[Math.floor(s.R() * n.length)]); } });
    s.v = s.v.map(function (v) { return v ? Math.min(3, v + 1) : 0; }); add.forEach(function (j) { s.v[j] = 1; }); s.seen = s.v.map(function (v) { return v >= 3; });
    if (s.R() < (s.stn ? 0.15 : 0.85)) { var near = [RAMP].concat(iNear(RAMP, true)).filter(function (j) { return !s.v[j]; }); if (near.length) s.v[near[Math.floor(s.R() * near.length)]] = 1; }
    s.season++; s.day = DAYS - (s.stn ? 2 : 0); if (s.stn) s.spent += 2; s.log.push(s.v.filter(Boolean).length);
  }
  function iPlant(x, y, v) { var o = "", n = [0, 3, 7, 13][v], R = rnd(x + y); for (var i = 0; i < n; i++) { var a = x + (R() - 0.5) * (v === 1 ? 22 : 54), b = y + 24 - R() * (v === 1 ? 6 : 34); o += line("M" + n1(a) + " " + n1(b) + "v-" + (12 + v * 3), "#5E7A3A", 2.5) + '<ellipse cx="' + n1(a) + '" cy="' + n1(b - 15 - v * 3) + '" rx="3.600" ry="8" fill="#8E2F86"/>'; } return o; }
  function iCurve(s) {
    var free = { log: [0, 0, 0, 0, 0, 0, 0, 0, 0] }, i, q, t; for (q = 2; q < 32; q++) { t = iNew(q); for (i = 0; i < 8; i++) iTick(t); t.log.forEach(function (v, k) { free.log[k] += v / 30; }); } var o = '<svg viewBox="0 0 480 220" role="img" aria-label="Area covered each season, your marsh and a marsh where nobody acted"><rect width="480" height="220" fill="#fff"/>', X = function (k) { return 54 + k * 41; }, Y = function (v) { return 180 - v * 5; }, a = "", b = ""; 
    o += '<path d="M54 20V180H400" stroke="#1B1F1D" stroke-width="2" fill="none"/>' + txt(50, 32, "30", 14, "end") + txt(50, 184, "0", 14, "end") + txt(226, 212, "season", 15) + txt(62, 16, "patches of marsh covered", 14, "start"); for (i = 0; i <= 8; i++) o += txt(X(i), 196, i, 13, "middle", INK, 400);
    free.log.forEach(function (v, k) { a += (k ? "L" : "M") + X(k) + " " + n1(Y(v)); }); s.log.forEach(function (v, k) { b += (k ? "L" : "M") + X(k) + " " + n1(Y(v)); });
    o += line(a, "#A6321C", 4, 'stroke-dasharray="7 6"') + line(b, "#17406B", 5); var y1 = Y(free.log[8]), y2 = Y(s.log[s.log.length - 1]); if (Math.abs(y1 - y2) < 34) { if (y2 < y1) y1 = y2 + 34; else y2 = y1 + 34; } return o + txt(390, y1 + 5, "nobody", 14, "start", "#A6321C") + txt(390, y1 + 20, "acted", 14, "start", "#A6321C") + txt(390, y2 + 2, "your", 14, "start", "#17406B") + txt(390, y2 + 17, "marsh", 14, "start", "#17406B") + "</svg>";
  }
  SS.add("es-invader", SS.custom({
    title: "Purple in the marsh", kind: "Invasion simulation", intro: "A pretty purple flower from another continent has reached Teal Marsh, riding in on muddy boats. Your volunteer crew has 5 days a season for 8 seasons. Find it, pull it and stop more from arriving, before it takes over.",
    note: "Modeled on purple loosestrife, a wetland invader from Europe and Asia. Speeds and costs are made up for the game. In real life, a land manager plans the work, because pulling the wrong plant or pulling at the wrong time can spread seeds.",
    mount: function (body, api) {
      var s, mode, say, stage = h("div"); body.appendChild(stage);
      function begin(seed) { s = iNew(seed || Math.floor(Math.random() * 900) + 2); mode = "look"; say = "Someone at the boat ramp has seen a purple flower. Small patches are easy to miss until you search nearby. Where do you start?"; draw(); }
      function art() {
        var o = '<svg viewBox="0 0 480 400" aria-hidden="true"><rect width="480" height="400" fill="#9CC3C9"/>', i; for (i = 0; i < 30; i++) {
          var x = (i % IW) * 80, y = Math.floor(i / IW) * 80, R = rnd(i + 3), k; o += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="74" height="74" rx="10" fill="' + (s.seen[i] ? "#CFE3BF" : "#A9C48F") + '"/>'; for (k = 0; k < 5; k++) { var a = x + 14 + R() * 52, b = y + 30 + R() * 38; o += line("M" + n1(a) + " " + n1(b) + "q-3-9-6-14M" + n1(a) + " " + n1(b) + "v-17M" + n1(a) + " " + n1(b) + "q3-9 6-13", "#4E7A45", 2); }
          if (s.seen[i] && s.v[i]) o += iPlant(x + 40, y + 40, s.v[i]); if (s.seen[i] && !s.v[i]) o += '<path d="M' + (x + 58) + " " + (y + 18) + 'l5 5 9-10" stroke="#1E7145" stroke-width="4" fill="none"/>';
        }
        o += '<path d="M436 164h44v72h-44z" fill="#D9D4C7" stroke="#6B5B45" stroke-width="2"/><path d="M444 176h32M444 188h32M444 212h32M444 224h32" stroke="#6B5B45" stroke-width="3"/>' + (s.stn ? tag(438, 206, "wash", 14) : tag(441, 206, "ramp", 14)); return o + "</svg>";
      }
      function draw(focus) {
        SS.clear(stage); var scene = h("div.pl-scene", SS.svg(art()));
        for (var i = 0; i < 30; i++) (function (i) { scene.appendChild(h("button", { type: "button", "data-c": i, "aria-label": "Row " + (Math.floor(i / IW) + 1) + ", spot " + (i % IW + 1) + (i === RAMP ? ", boat ramp" : "") + ": " + (s.seen[i] ? ["clear", "small patch", "medium patch", "big patch"][s.v[i]] : "not checked this season"), style: { position: "absolute", left: (i % IW) / IW * 100 + "%", top: Math.floor(i / IW) / IH * 100 + "%", width: 100 / IW + "%", height: 100 / IH + "%", background: "transparent", border: 0, borderRadius: "12px", padding: 0, cursor: "pointer" }, onclick: function () { act(i); } })); })(i);
        stage.appendChild(h("div.pl-stat", h("div", h("b", s.season + " of 8"), h("span", "season")), h("div", h("b", s.day + (s.day === 1 ? " day" : " days")), h("span", "of crew work left")), h("div", h("b", s.v.filter(function (v, i) { return v && s.seen[i]; }).length + ""), h("span", "patches you know about"))));
        stage.appendChild(h("div.pl-tabs", { role: "group", "aria-label": "Crew job" }, h("button.pl-tab", { type: "button", "data-m": "look", "aria-pressed": mode === "look" ? "true" : "false", onclick: function () { mode = "look"; draw('[data-m="look"]'); } }, "Search (1 day)"), h("button.pl-tab", { type: "button", "data-m": "pull", "aria-pressed": mode === "pull" ? "true" : "false", onclick: function () { mode = "pull"; draw('[data-m="pull"]'); } }, "Pull (1, 2 or 4 days)"),
          h("button.pl-tab", { type: "button", "data-m": "stn", "aria-pressed": s.stn ? "true" : "false", disabled: !s.stn && s.day < 2, onclick: function () { s.stn = !s.stn; if (s.stn) { s.day -= 2; s.spent += 2; say = "Boats and boots now get scrubbed at the ramp. It takes 2 days of crew time every season."; } else say = "The wash station is closed. That frees 2 days, starting next season."; draw('[data-m="stn"]'); } }, s.stn ? "Boat wash: open" : "Open a boat wash (2 days a season)")));
        stage.appendChild(scene); stage.appendChild(h("p.pl-how", mode === "look" ? "Tap a spot to search it and the spots around it." : "Tap a patch to pull it. Small ones take 1 day, medium 2, big 4.")); stage.appendChild(h("p.pl-story", { "aria-live": "polite", html: say }));
        stage.appendChild(h("p.pl-actions", SS.btn(s.season === 8 ? "Finish the last season" : "End the season", next))); if (focus) { var f = stage.querySelector(focus); if (f) f.focus({ preventScroll: true }); }
      }
      function act(i) {
        if (mode === "look") { if (s.day < 1) say = "The crew is worn out. End the season."; else { s.day--; s.spent++; var l = [i].concat(iNear(i, true)), f = l.filter(function (j) { return s.v[j] && !s.seen[j]; }).length; l.forEach(function (j) { s.seen[j] = true; }); say = f ? "Found " + f + " new " + (f === 1 ? "patch" : "patches") + "." : "Nothing new here. That’s good to know, too."; } }
        else if (!s.seen[i]) say = "You haven’t searched there this season, so the crew isn’t sure what they’d be pulling."; else if (!s.v[i]) say = "No purple there. Leave the native plants be."; else { var c = [0, 1, 2, 4][s.v[i]]; if (c > s.day) say = "That patch needs " + c + " days, and you have " + s.day + "."; else { s.day -= c; s.spent += c; s.v[i] = 0; say = "Pulled, bagged and gone."; } }
        draw('[data-c="' + i + '"]');
      }
      function next() {
        var was = s.v.filter(Boolean).length; if (s.season === 8) return end(); iTick(s); var n = s.v.filter(function (v) { return v >= 3; }).length;
        say = "A new season. " + (n ? n + (n === 1 ? " big patch is" : " big patches are") + " in full bloom, easy to see from shore. " : "Nothing shows from shore. ") + (was === 0 && s.log[s.log.length - 1] === 0 ? "" : "Anything small is still hiding."); mode = "look"; draw(".pl-actions .btn");
      }
      function end() {
        var left = s.v.filter(Boolean).length, st = left <= 2 ? 1 : left <= 7 ? 0.7 : 0.3; s.log.push(left); s.v.forEach(function (v, i) { s.seen[i] = true; }); SS.clear(stage); stage.appendChild(SS.svg(art()));
        api.finish(st, 1, h("div", SS.svg(iCurve(s)), h("p", left + (left === 1 ? " patch is" : " patches are") + " left, and your crew worked " + s.spent + " days. A small patch costs 1 day. Leave it two seasons and it costs 4, plus everywhere it spread. That shape is the invasion curve: prevent first, find it early, and only then fight it for years.")), left === 0 ? "Not one purple flower left." : left <= 2 ? "You kept the marsh native." : left <= 7 ? "You’re holding the line, for now." : "The marsh is turning purple.");
      }
      api._x = { begin: begin, s: function () { return s; }, act: act, mode: function (m) { mode = m; }, next: next, stn: function () { host_stn(); } }; function host_stn() { stage.querySelector('[data-m="stn"]').click(); } begin();
    },
    selftest: function (host, assert, api) {
      var X = api._x, wins = 0, idle = 0, late = 0, k, n; function pullAll() { X.mode("pull"); X.s().v.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (p) { if (p[0] && X.s().seen[p[1]]) X.act(p[1]); }); }
      for (k = 2; k < 42; k++) { X.begin(k); for (n = 0; n < 8; n++) X.next(); if (X.s().v.filter(Boolean).length > 7) idle++; }
      for (k = 2; k < 42; k++) { X.begin(k); for (n = 0; n < 8; n++) { pullAll(); X.next(); } if (X.s().v.filter(Boolean).length <= 2) late++; }
      var best = SS.best("es-invader"); for (k = 2; k < 42; k++) { X.begin(k); for (n = 0; n < 8; n++) { if (n === 1) X.stn(); X.mode("look"); if (n % 3 !== 2) X.act(10); X.act(n % 3 === 0 ? 7 : n % 3 === 1 ? 19 : 16); pullAll(); if (X.s().day) { X.mode("look"); X.act([7, 19, 1, 25, 7, 19, 10, 22][n]); pullAll(); } X.next(); } if (X.s().v.filter(Boolean).length <= 2) wins++; }
      assert(idle >= 36, "doing nothing should lose the marsh " + idle); assert(late <= 12, "waiting until it shows should rarely win " + late); assert(wins >= 14, "searching early should often win " + wins); assert(SS.best("es-invader") === 3, "three stars possible"); if (typeof console !== "undefined" && window.V) console.log(idle, late, wins, best);
      X.begin(5);
    }
  }));

  // ---------- 6. who killed the fish? ----------
  function creek(o) {
    var s = '<svg viewBox="0 0 480 210" role="img" aria-label="' + o.alt + '"><rect width="480" height="210" fill="' + o.sky + '"/>' + (o.sun ? '<circle cx="' + o.sun + '" cy="40" r="17" fill="#F2B632"/>' : "") + '<path d="M0 78Q120 52 240 74T480 62V210H0z" fill="' + (o.land || "#8DB08A") + '"/>', i, R = rnd(o.seed);
    s += (o.bare ? line("M44 84v-46m0 22l-14-14m14 8l14-16M436 80v-46m0 22l-14-14m14 8l14-16", "#6B4A2E", 5) : tree(44, 84, 0.9) + tree(436, 78, 1) + pine(92, 80, 0.8)) + (o.back || "");
    s += '<path d="M0 104q120-16 240-2t240-6v114H0z" fill="' + o.water + '"/>' + (o.scum ? '<path d="M0 112q50 8 110 2t90 12-80 12T0 140z" fill="#6E9A2E" opacity=".8"/>' : "") + (o.ice ? '<path d="M0 104q120-16 240-2t240-6v16q-70 12-130 4t-150 10-210-2z" fill="#F4F9FC" stroke="#B9CCD8" stroke-width="2"/>' : "");
    for (i = 0; i < o.big; i++) s += bass(60 + (i * 131) % 370, 150 + (i % 2) * 34, 0.75, i % 2, true); for (i = 0; i < o.small; i++) s += fish(24 + R() * 430, 128 + R() * 70, 0.55, "#DDE2E5", "#8FA0AA", i % 2, o.smallDead); return s + (o.front || "") + "</svg>";
  }
  SS.add("es-fish", SS.detect({
    title: "Who killed the fish?", intro: "Three waters, three fish kills, and you have time for only a few checks at each. Pick the tests that would rule things in or out, then make the call.",
    cases: [
      { name: "Case 1: The city park pond", checks: 4, art: creek({ alt: "A green pond at sunrise with large dead fish and live minnows", sky: "#F3DCC4", sun: 400, water: "#7C9A50", scum: 1, big: 4, small: 8, seed: 4 }), story: "It’s 7 in the morning in late July, the fourth hot, still day in a row. Big bass are floating. Someone on the path says a factory must have dumped something.",
        clues: [{ t: "Which fish died?", say: "Nearly all big ones. Schools of small fish are alive, gulping at the surface.", key: true }, { t: "Oxygen, right now", say: "1.6 milligrams per liter. Below 2, scientists call water hypoxic, and many animals can’t live in it.", key: true }, { t: "Water color and plants", say: "Pea-soup green, with mats of algae over half the pond.", key: true }, { t: "Ask when it started", say: "An early walker saw fish gasping at dawn. At sunset last night they looked fine.", key: true }, { t: "Nearest factory", say: "Four miles away, and downstream." }, { t: "Look for litter", say: "Two cans and a flip-flop. Ugly, but not deadly." }, { t: "Test for pesticide", say: "None found. The lab took nine days." }],
        stages: [{ ask: "What happened overnight?", answers: [{ t: "The algae used up the oxygen in the dark", ok: true, why: "Algae make oxygen in sunlight, then algae and bacteria use it all night. Warm water holds less to begin with, so the low point comes just before dawn. Big fish need more, so they went first." }, { t: "Someone dumped a poison after sunset", why: "A poison usually hits small fish first, and here the little ones are alive. No source turned up either." }, { t: "A disease has been moving through the bass", why: "Disease tends to take one kind of fish over days or weeks. This happened between sunset and dawn." }, { t: "The hot water cooked the fish directly", why: "Heat did help, but by lowering the oxygen. The small fish are still alive in the same warm water." }] },
          { ask: "What would do the most to stop it next summer?", answers: [{ t: "Cut the fertilizer and goose droppings washing in", ok: true, why: "Less nutrient means less algae, and less algae means calmer nights for fish. An aerator can help in an emergency." }, { t: "Kill all the algae at once with a treatment", why: "Tempting, but a pond full of rotting algae uses up oxygen even faster. Agencies advise treating only part of a pond at a time." }, { t: "Restock with twice as many bass this fall", why: "More fish would share the same thin oxygen next July." }] }], src: "USGS Water Science School; Missouri Department of Conservation; Texas Parks and Wildlife" },
      { name: "Case 2: Willow Creek", checks: 4, art: creek({ alt: "A clear creek below a storm drain with small dead fish", sky: "#DCEBF5", sun: 330, water: "#7DB4D0", big: 1, small: 14, smallDead: true, seed: 9, back: '<path d="M300 74h110v22H300z" fill="#9AA1A5"/><circle cx="355" cy="92" r="17" fill="#3A4145" stroke="#5C666C" stroke-width="4"/>', front: line("M355 100q-6 20 4 34", "#C9D24A", 9) }), story: "Tuesday afternoon, an hour after a hard rain. Hundreds of minnows are dead below the storm drain, and the water looks clear and clean.",
        clues: [{ t: "Look upstream of the drain", say: "Fish everywhere, darting around, perfectly healthy.", key: true }, { t: "Which fish died?", say: "Small fish of every kind, plus crayfish. A few big suckers are swimming in circles.", key: true }, { t: "Oxygen, right now", say: "8.1 milligrams per liter. That’s plenty.", key: true }, { t: "Follow the drain uphill", say: "It leads to a driveway where someone rinsed out a yard sprayer this morning. The jug says insecticide.", key: true }, { t: "Water temperature", say: "68 degrees, normal for May." }, { t: "Look at the algae", say: "Hardly any. You can see every stone on the bottom." }, { t: "Ask about last winter", say: "Mild. Nothing unusual." }],
        stages: [{ ask: "What’s the best explanation?", answers: [{ t: "A chemical washed in through the storm drain", ok: true, why: "Healthy above, dead below, small ones first, good oxygen and a sprayer uphill. Each clue alone is weak. Together they point one way." }, { t: "The rain stirred the creek and used up oxygen", why: "Reasonable guess, but you measured the oxygen, and there’s plenty." }, { t: "The creek got too warm after the storm", why: "68 degrees is comfortable for these fish, and the upstream ones are fine in it." }] },
          { ask: "You’re standing on the bank with your patrol. What now?", answers: [{ t: "Stay out, note the time and place, and call the state", ok: true, why: "States have a hotline for spills and fish kills. Photos, time and place help them trace it. Don’t touch the fish or the water." }, { t: "Scoop up samples of fish and water to prove it", why: "Trained people collect evidence with gloves and clean bottles. Your hands and their case are both safer if you don’t." }, { t: "Go knock on that door and tell them what they did", why: "You have a strong theory, not proof, and it isn’t a Scout’s job to confront anyone. Give the state what you saw." }] }], src: "Texas Parks and Wildlife; Missouri Department of Conservation" },
      { name: "Case 3: Lost Mitten Pond", checks: 3, art: creek({ alt: "A shallow pond with melting ice and dead fish floating at the edge", sky: "#E4ECF1", bare: 1, land: "#C9CDBE", water: "#6E8E9E", ice: 1, big: 3, small: 7, smallDead: true, seed: 6 }), story: "It’s the first warm week of spring. The ice went out on Sunday, and by Monday dozens of dead fish had washed up. A neighbor blames road salt.",
        clues: [{ t: "How long have they been dead?", say: "Weeks. They’re soft and faded, and none died this morning.", key: true }, { t: "Ask about the winter", say: "Ice for three months, with a foot of snow on top since New Year’s.", key: true }, { t: "Measure the depth", say: "Six feet at the deepest. The bottom is thick with dead plants.", key: true }, { t: "Oxygen, right now", say: "9 milligrams per liter. The wind has been stirring it since the ice melted." }, { t: "Salt test", say: "A little higher than last fall, and far below what hurts fish." }, { t: "Look for a spill", say: "No pipe, no sheen and no smell." }],
        stages: [{ ask: "When and how did they die?", answers: [{ t: "Under the ice, when the oxygen slowly ran out", ok: true, why: "Snow blocked the light, so plants stopped making oxygen while rotting plants kept using it. The melt only revealed what happened weeks ago." }, { t: "This week, when the melting ice shocked them", why: "They’ve been dead for weeks. The thaw let them float up where people could see them." }, { t: "This week, when salty meltwater ran in", why: "Road salt is a real problem in many places. But the salt here is low, and the timing is wrong." }] },
          { ask: "Is this pollution?", answers: [{ t: "Not by itself, since shallow ponds can do this naturally", ok: true, why: "Winterkill happens in shallow, weedy, snow-covered ponds. Extra fertilizer can make it more likely by growing more plants to rot." }, { t: "Yes, since healthy water never loses this many fish", why: "Nature kills fish, too. A good investigator lets the evidence say so." }, { t: "Yes, and the town should be fined for the salt", why: "You tested the salt, and it didn’t do this. Blaming the wrong thing lets the real cause happen again." }] }], after: "Three fish kills, and only one was a spill. Start with the question, not the suspect.", src: "Missouri Department of Conservation" }
    ]
  }));

  // ---------- 7. what is holding them back? ----------
  SS.add("es-recover", SS.detect({
    title: "What’s holding them back?", intro: "Three real species, each close to gone. Money is short, so you have to find the one thing that matters most and fix that first. A kind idea in the wrong place saves nobody.",
    cases: [
      { name: "Peregrine falcon, about 1970", checks: 3, story: "The fastest bird on Earth is vanishing. East of the Mississippi there are none left nesting. The cliffs they nest on look just the same as ever.",
        clues: [{ t: "Climb to a nest ledge", say: "Eggs were laid. Several are crushed under the sitting parent.", key: true }, { t: "Measure an eggshell", say: "Much thinner than shells in museum drawers from before the 1940s.", key: true }, { t: "Test what the falcons eat", say: "Songbirds and ducks carry small amounts of DDT. The falcon at the top of the food chain has a lot.", key: true }, { t: "Count the cliffs", say: "Hundreds of good ledges, and most are empty." }, { t: "Count the prey", say: "Plenty of birds to eat." }],
        stages: [{ ask: "What’s the bottleneck?", answers: [{ t: "Parents lay eggs, but the shells break", ok: true, why: "The adults were alive and trying. DDT built up through the food chain and thinned the shells." }, { t: "There aren’t enough safe cliffs to nest on", why: "Most of the good ledges are sitting empty." }, { t: "The young falcons can’t find enough food", why: "Prey is everywhere. It’s what’s in the prey that hurts." }] },
          { ask: "Which plan goes after the cause and speeds the comeback?", answers: [{ t: "End most DDT use, then release falcons raised in captivity", ok: true, why: "That’s what happened. DDT was banned in 1972, and more than 6,000 falcons were released. The species came off the endangered list in 1999." }, { t: "Release thousands of falcons, and deal with DDT later", why: "Their eggs would break too. Fix the cause first, or you’re filling a leaky bucket." }, { t: "Build nest boxes on every tall building in the East", why: "Falcons do nest on skyscrapers now, but a new address doesn’t fix a thin shell." }] }], src: "U.S. Fish and Wildlife Service" },
      { name: "Black-footed ferret, today", checks: 3, story: "In 1986 only 18 were known to be alive. Breeding centers have raised thousands since. Your team released 30 ferrets on a Great Plains grassland. A year later you can find four.",
        clues: [{ t: "Check the ferrets’ menu", say: "Nine-tenths of what they eat is prairie dog, and they live in prairie dog burrows.", key: true }, { t: "Walk the prairie dog town", say: "It was 2,000 acres last year. Now the burrows are silent.", key: true }, { t: "Test the fleas", say: "Positive for plague, a disease that came from overseas in the early 1900s. It kills prairie dogs and ferrets.", key: true }, { t: "Count the hawks and coyotes", say: "The usual number. They take some ferrets every year." }, { t: "Check the winter", say: "Cold and windy. Normal for here." }],
        stages: [{ ask: "Why did the release fail?", answers: [{ t: "Plague wiped out the prairie dogs they depend on", ok: true, why: "No prairie dogs means no food and no burrows, and plague kills ferrets, too." }, { t: "Ferrets raised in captivity can’t live in the wild", why: "Some releases have worked, so they can. This spot lost what ferrets need." }, { t: "Coyotes and owls learned to hunt the new ferrets", why: "They do take some, but not a whole release. Look at the silent burrows." }] },
          { ask: "Before you release more, what comes first?", answers: [{ t: "Protect big prairie dog towns, and fight plague there", ok: true, why: "Managers dust burrows for fleas and vaccinate ferrets, and they work with ranchers and Native nations whose land holds prairie dog towns." }, { t: "Release 300 ferrets at once so that some survive", why: "Three hundred hungry ferrets still need prairie dogs." }, { t: "Truck in food for the ferrets all through the winter", why: "That makes a zoo without a fence, and the plague is still in the fleas." }] }], after: "Black-footed ferrets are still listed as endangered.", src: "U.S. Fish and Wildlife Service" },
      { name: "Red-cockaded woodpecker, after the storm", checks: 3, story: "This woodpecker carves its home in living old pines, and one hole can take years. A hurricane just hit a longleaf pine forest that holds 60 family groups.",
        clues: [{ t: "Count the birds", say: "Most of them lived through it.", key: true }, { t: "Count the nest trees", say: "Nearly all the hollow old pines snapped, right at the hole. The young pines are fine.", key: true }, { t: "Look at the forest floor", say: "No fire for eight years. Oak brush is growing up to where the nest holes were.", key: true }, { t: "Check the insects they eat", say: "Plenty of beetles and ants." }, { t: "Look for cats", say: "One, and it’s wearing a bell." }],
        stages: [{ ask: "What will the birds run out of first?", answers: [{ t: "Holes to sleep and nest in", ok: true, why: "The birds lived, but their homes didn’t. New holes take them years, and they need old, living pines." }, { t: "Insects to eat this winter", why: "There’s plenty of food on the bark. Roosting in the open is what gets them." }, { t: "Mates to breed with next spring", why: "Most of the birds survived, so there are mates. There’s just nowhere to raise young." }] },
          { ask: "What do the crews do this month, and then for the next 50 years?", answers: [{ t: "Set wooden nest boxes into pines now, and bring back fire", ok: true, why: "Crews have set boxes into living pines since 1991, and the birds move in. Planned fires keep the brush down so that old, open pine woods can grow." }, { t: "Catch the birds and keep them until new pines grow old", why: "Old pines take many decades. The birds can stay wild if you give them a place to sleep tonight." }, { t: "Plant new pines now, and keep all fire out from now on", why: "Planting helps someday. But without fire, brush closes in, and these birds leave." }] }], after: "On October 25, 2024, this bird was moved from endangered to threatened. It’s better off, but not done: about 7,800 groups, up from about 1,470 in the late 1970s.", src: "U.S. Fish and Wildlife Service" }
    ]
  }));

  // ---------- 8. five pots, five pollinators ----------
  var PLANT = [
    ["col", "Wild columbine", 4, 7, "H", "#C8453A"], ["zia", "Golden alexander", 4, 6, "NB", "#E8C21A"], ["phl", "Moss phlox", 4, 6, "NTB", "#D97BB6"], ["pen", "White beardtongue", 6, 8, "N", "#C9C3E6"], ["mil", "Common milkweed", 6, 8, "NTB", "#C97FA0"], ["ber", "Wild bergamot", 6, 9, "NTHB", "#A678C2"],
    ["pri", "Evening primrose", 6, 9, "HM", "#F2D84A"], ["con", "Purple coneflower", 7, 9, "TB", "#B0489A"], ["sus", "Black-eyed Susan", 7, 10, "NTB", "#F2A81D"], ["gol", "Showy goldenrod", 7, 10, "NTB", "#E0B21A"], ["car", "Cardinal flower", 8, 10, "H", "#D32F2F"], ["ast", "New England aster", 8, 10, "NTB", "#7E57C2"], ["bud", "Butterfly bush", 7, 9, "T", "#8E5BB5"]
  ], GUEST = [["N", "Native bees"], ["T", "Butterflies"], ["H", "Hummingbirds"], ["M", "Moths"], ["B", "Beetles and flies"]], MON = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
  function pl(id) { return PLANT.filter(function (p) { return p[0] === id; })[0]; }
  function gCheck(ids) {
    var P = ids.map(pl), r = [], thin = MON.filter(function (_, i) { return P.filter(function (p) { return p[2] <= i + 4 && p[3] >= i + 4; }).length < 2; });
    r.push({ ok: !thin.length, t: thin.length ? "Fewer than two kinds are open in " + thin.join(", ") + ". If one plant fails, the table is bare." : "At least two kinds of flower are open every month from April through October." });
    GUEST.forEach(function (g0) { var m = 0; for (var i = 4; i < 11; i++) if (P.some(function (p) { return p[4].indexOf(g0[0]) >= 0 && p[2] <= i && p[3] >= i; })) m++; r.push({ ok: m >= 3, t: "<strong>" + g0[1] + ":</strong> " + (m ? "food in " + m + (m === 1 ? " month" : " months") : "nothing for them") + (m < 3 ? ". They need at least 3." : ".") }); });
    if (ids.indexOf("bud") >= 0) r.push({ ok: false, t: "<strong>Butterfly bush</strong> feeds adult butterflies, but it comes from Asia and spreads into wild places in some states. A native plant can do its job." });
    return r;
  }
  function flower(x, y, p, big) {
    var c = p[5], s = line("M" + x + " " + y + "V" + (y - big), "#4E8A3E", 3.5) + line("M" + x + " " + (y - big * 0.4) + "q-11-3-13-12M" + x + " " + (y - big * 0.55) + "q11-3 13-12", "#4E8A3E", 3), t = y - big, i;
    if ("con sus ast".indexOf(p[0]) >= 0) { for (i = 0; i < 8; i++) s += '<ellipse cx="' + x + '" cy="' + (t - 8) + '" rx="3.600" ry="8" fill="' + c + '" transform="rotate(' + i * 45 + " " + x + " " + t + ')"/>'; return s + '<circle cx="' + x + '" cy="' + t + '" r="5.500" fill="' + (p[0] === "ast" ? "#F2B632" : "#5A3A22") + '"/>'; }
    if ("gol bud car pen".indexOf(p[0]) >= 0) { for (i = 0; i < 7; i++) s += '<circle cx="' + (x + (i % 2 ? 5 : -5) * (1 - i / 9)) + '" cy="' + (t + 14 - i * 5) + '" r="' + n1(5 - i * 0.4) + '" fill="' + c + '" stroke="#6B5B45" stroke-width=".5"/>'; return s; }
    if (p[0] === "col") return s + '<path d="M' + (x - 9) + " " + (t - 9) + "q-3 14 9 19q12-5 9-19l-5 8-4-11-4 11z" + '" fill="' + c + '"/><circle cx="' + x + '" cy="' + (t + 11) + '" r="4" fill="#F2B632"/>';
    for (i = 0; i < 9; i++) s += '<circle cx="' + n1(x + Math.cos(i * 0.7) * 10) + '" cy="' + n1(t - 2 + Math.sin(i * 0.7) * 6) + '" r="4.500" fill="' + c + '" stroke="#6B5B45" stroke-width=".5"/>'; return s;
  }
  function gArt(ids, show) {
    var o = '<svg viewBox="0 0 480 ' + (show ? 392 : 288) + '" role="img" aria-label="Your pots, and a calendar of what blooms when"><rect width="480" height="' + (show ? 392 : 288) + '" fill="#fff"/><rect width="480" height="118" fill="#DCEBF5"/><path d="M0 60h480v5H0z" fill="#8A949B"/>', i, k; for (i = 0; i < 25; i++) o += '<path d="M' + (8 + i * 20) + ' 62v44" stroke="#8A949B" stroke-width="2.500"/>'; o += '<path d="M0 106h480v12H0z" fill="#B99B74"/>';
    for (i = 0; i < 5; i++) { var x = 52 + i * 94; if (ids[i]) o += flower(x - 9, 82, pl(ids[i]), 34) + flower(x + 10, 82, pl(ids[i]), 46); o += '<path d="M' + (x - 24) + " 80h48l-7 32h-34z" + '" fill="#B4531A"/><path d="M' + (x - 27) + ' 76h54v9h-54z" fill="#C96A2E"/>'; }
    MON.forEach(function (m, j) { o += txt(196 + j * 44, 140, m, 14); }); for (i = 0; i < 5; i++) { var y = 148 + i * 27; o += '<rect x="174" y="' + y + '" width="306" height="22" fill="#F1F1EC"/>'; if (ids[i]) { var p = pl(ids[i]); o += '<rect x="' + (174 + (p[2] - 4) * 44) + '" y="' + y + '" width="' + (p[3] - p[2] + 1) * 44 + '" height="22" rx="5" fill="' + p[5] + '" stroke="#1B1F1D" stroke-width="1"/>' + txt(168, y + 16, p[1], 14.500, "end"); } else o += txt(168, y + 16, "empty pot", 14, "end", "#5A655F", 400); }
    if (show) GUEST.forEach(function (q, k) { var y = 294 + k * 19; o += txt(168, y + 14, q[1], 14, "end", "#17406B"); MON.forEach(function (_, j) { var f = ids.some(function (d) { var p = pl(d); return p[4].indexOf(q[0]) >= 0 && p[2] <= j + 4 && p[3] >= j + 4; }); o += f ? '<circle cx="' + (196 + j * 44) + '" cy="' + (y + 9) + '" r="7" fill="#17406B"/>' : '<path d="M' + (191 + j * 44) + " " + (y + 9) + 'h10" stroke="#A6321C" stroke-width="2.500"/>'; }); });
    return o + "</svg>";
  }
  SS.add("es-garden", SS.custom({
    title: "Five pots, five pollinators", kind: "Garden planner", intro: "You have a balcony, five big pots and hungry visitors from April to October. Choose plants so that something good is always open for every kind of guest.",
    note: "Bloom months and visitors come from a Penn State list for the eastern United States, except butterfly bush, which isn’t on it. Plants and timing differ where you live, so look for a list for your own region.",
    mount: function (body, api) {
      var ids = [], tests = 0, done = false, pic = h("div"), shelf = h("div.pl-shelf"), msg = h("p.pl-count", { "aria-live": "polite" }), out = h("div", { "aria-live": "polite" });
      var go = SS.btn("Open the garden", function () { tests++; var r = gCheck(ids), good = r.every(function (x) { return x.ok; }); draw(true); SS.clear(out); out.appendChild(h("p.pl-how", "A dot means that guest has something to eat that month. A dash means it doesn’t.")); out.appendChild(h("ul.pl-checks", r.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), { html: x.t }); })));
        if (good) { done = true; draw(true); go.parentNode.remove(); api.finish(tests <= 2 ? 1 : tests <= 4 ? 0.7 : 0.3, 1, h("p", ids.indexOf("mil") >= 0 ? "Bonus: your milkweed also feeds monarch caterpillars, which can’t live on anything else." : "Want a harder round? Do it again with milkweed, the only food that monarch caterpillars can eat."), "Open for lunch from April to October."); } });
      function draw(show) {
        SS.clear(pic); pic.appendChild(SS.svg(gArt(ids, show))); msg.textContent = ids.length + " of 5 pots planted."; go.disabled = ids.length < 5;
        SS.clear(shelf); PLANT.forEach(function (p) { shelf.appendChild(h("button.pl-item", { type: "button", "data-p": p[0], "aria-pressed": ids.indexOf(p[0]) >= 0 ? "true" : "false", disabled: done || (ids.length > 4 && ids.indexOf(p[0]) < 0), onclick: function () { var k = ids.indexOf(p[0]); if (k >= 0) ids.splice(k, 1); else ids.push(p[0]); SS.clear(out); draw(false); var b = shelf.querySelector('[data-p="' + p[0] + '"]'); if (b) b.focus({ preventScroll: true }); } },
          h("strong", p[1]), h("span", "Blooms " + MON[p[2] - 4] + " to " + MON[p[3] - 4]), h("span", "For " + GUEST.filter(function (q) { return p[4].indexOf(q[0]) >= 0; }).map(function (q) { return q[1].toLowerCase(); }).join(", ")))); });
      }
      body.appendChild(pic); body.appendChild(msg); body.appendChild(shelf); body.appendChild(h("p.pl-actions", go)); body.appendChild(out); draw(false); api._x = { go: go };
    },
    selftest: function (host, assert, api) {
      var n = 0, all = 0, ex = null, L = PLANT.map(function (p) { return p[0]; }), a, b, c, d, e; for (a = 0; a < 13; a++) for (b = a + 1; b < 13; b++) for (c = b + 1; c < 13; c++) for (d = c + 1; d < 13; d++) for (e = d + 1; e < 13; e++) { all++; var s = [L[a], L[b], L[c], L[d], L[e]]; if (gCheck(s).every(function (x) { return x.ok; })) { n++; ex = s; } }
      assert(n >= 8 && n / all < 0.12, n + " of " + all + " gardens work"); if (window.V) console.log("garden", n, all);
      ["bud", "con", "sus", "mil", "ber"].forEach(function (i) { host.querySelector('[data-p="' + i + '"]').click(); }); api._x.go.click(); assert(!host.querySelector(".pl-end"), "summer-only garden fails"); ["bud", "con", "sus", "mil", "ber"].forEach(function (i) { host.querySelector('[data-p="' + i + '"]').click(); }); ex.forEach(function (i) { host.querySelector('[data-p="' + i + '"]').click(); }); api._x.go.click(); assert(SS.best("es-garden") === 3, "three stars");
    }
  }));

  // ---------- 9. an environmental review, start to finish ----------
  SS.add("es-hall", SS.decide({
    title: "Build it or not?", intro: "Camp Tall Pines wants a new dining hall, and you’re leading the review. You don’t decide first and explain later. You find out what’s at stake, compare real choices, and only then choose. Every road costs something.",
    note: "The camp, the costs and the numbers are made up. The steps follow the way a real environmental review works.",
    meters: [{ id: "need", label: "Camp’s need met", start: 40 }, { id: "land", label: "Land and water", start: 60 }, { id: "trust", label: "Trust", start: 45 }, { id: "cash", label: "Money left", start: 75 }],
    rounds: [
      { head: "Week 1: Why are we doing this?", text: "The old hall seats 80. Camp feeds 200, half of them on wet logs when it rains. How do you write the purpose at the top of the page? Whatever you write decides which ideas count as answers.", choices: [
        { t: "“Build a 200-seat hall by the lake by June.”", set: { need: 12, land: -8, trust: -8 }, flag: "narrow", say: "The board loves it, because it’s clear. But it’s a solution, not a purpose. Repairing the old hall can’t even be considered now." },
        { t: "“Give 200 people a dry place to eat safely.”", set: { need: 4, trust: 8, cash: -4 }, flag: "open", say: "Now a new hall, a repaired hall, a pavilion and two meal shifts can all compete. It’ll take longer to sort out." },
        { t: "“Spend as little as we can to pass inspection.”", set: { cash: 8, need: -8, trust: 2 }, flag: "cheap", say: "The treasurer is relieved. The kitchen crew, who asked for this first, is not." }] },
      { head: "Week 2: What do we study?", text: "You can’t study everything. The team can do one topic in real depth and skim the others.", choices: [
        { t: "Soil, rain runoff and the lake", set: { land: 8, cash: -8 }, flag: "water", say: "You learn that the lakeside lot sheds water straight into the swimming area. The wildlife notes stay thin." },
        { t: "Wildlife, plants and old trees", set: { land: 8, cash: -8 }, flag: "wild", say: "A biologist walks the site for a day and finds hollow oaks that bats use. The runoff numbers stay rough guesses." },
        { t: "Neighbors: noise, trucks and night lights", set: { trust: 10, cash: -4 }, flag: "people", say: "Nobody had ever asked them before. They have a lot to say. You still don’t know much about the ground itself." }] },
      { head: "Week 4: Which choices go side by side?", text: "The review has to compare alternatives, and one of them is to do nothing.", choices: [
        { t: "Lakeside, hilltop, repair the old hall, and no action", set: { trust: 10, cash: -10, land: 4 }, flag: "real", say: "Four honest choices, and four sets of drawings to pay for. People can finally see the trade-offs." },
        { t: "Lakeside or no action, so it stays simple", set: { cash: 4, trust: -8, need: 4 }, flag: "two", say: "Fast and easy to read. At the meeting, someone asks why the hilltop isn’t there. You don’t have an answer." },
        { t: "Lakeside with three different floor plans", set: { need: 8, trust: -6 }, flag: "fake", say: "The cooks help design a great kitchen. But for the land, it’s the same choice three times." }] },
      { head: "Week 5: The no-action page", text: "Someone says that doing nothing has no effects, so leave that page blank. What do you write?", choices: [
        { t: "What really happens if nothing is built", set: { trust: 8, cash: -4, land: 4 }, flag: "noact", say: "The old septic tank leaks more each year, the roof has five years left, and rainy meals go on. No action has consequences, too. Now you have a fair starting line." },
        { t: "One line: “Things stay as they are.”", set: { cash: 6, trust: -4 }, say: "Quick to write. It hides the leaking septic tank, and a neighbor who smells it every August knows better." },
        { t: "A strong case for why doing nothing is awful", set: { need: 8, trust: -8 }, say: "It fires up the donors. It also reads like an ad, and the county asks you to rewrite it." }] },
      { head: "Week 7: A surprise", text: function (m, f) { return f.wild ? "The biologist comes back with more: a spring pool behind the lakeside lot is full of salamander eggs. It dries up by July, and it isn’t on any map." : f.water ? "While you’re measuring runoff, a Scout finds a small pool behind the lakeside lot, full of salamander eggs. It dries up by July, and it isn’t on any map." : "A neighbor’s child leads you to a pool behind the lakeside lot. It’s full of salamander eggs. It dries up by July, and it isn’t on any map."; }, choices: [
        { t: "Pull the footprint back 100 feet from the pool", set: { land: 12, cash: -12, need: -4 }, flag: "buffer", say: "The kitchen gets smaller and the driveway gets longer. The pool keeps its shade and its trees." },
        { t: "Wait one more spring and study it properly", set: { land: 8, trust: 6, need: -12 }, flag: "wait", say: "You’ll know much more. Another summer of wet meals, and the price of lumber goes up." },
        { t: "Dig a new pool nearby, and build as planned", set: { need: 8, land: -10, cash: -6 }, flag: "dig", say: "It sometimes works. But most salamanders that breed in these pools go back to the one they hatched in, and yours will be a parking lot." }] },
      { head: "Week 9: The open meeting", text: "Forty people came. The cook wants a real kitchen. A neighbor worries about their well. An alum offers $20,000 if the hall sits by the lake.", choices: [
        { t: "Answer the well question with real numbers", set: { trust: 12, cash: -6 }, flag: "well", say: "You offer to test the well before and after. It costs money, and it changes the mood of the room." },
        { t: "Take the $20,000 and thank everyone else", set: { cash: 16, trust: -14 }, flag: "gift", say: "That’s a lot of roof. It’s also hard to say now that the choice of site is still open." },
        { t: "Give the cook’s list the most time", set: { need: 12, trust: -4 }, flag: "cook", say: "You catch a mistake that would have closed the kitchen in its first week. The neighbors leave with their questions." }] },
      { head: "Week 12: Decide, and write down why", text: function (m, f) { return "It’s time to choose. " + (f.real ? "You have four worked-out choices on the table." : "You only studied the lakeside lot closely, so anything else is partly a guess."); }, choices: [
        { t: "Build a smaller hall on the hilltop, and fix the septic", set: { need: 24, land: 6, cash: -26 }, flag: "hill", need: { cash: 26 }, say: function (m, f) { return f.real ? "The view is worse and the pipe is longer. The lake never notices you’re there." : "The first bulldozer hits solid rock. That’s what a study would have told you. You manage, and it costs you goodwill."; } },
        { t: "Build by the lake, with rain gardens and a buffer", set: { need: 32, land: -16, cash: -22 }, flag: "lake", need: { cash: 22 }, say: function (m, f) { return f.water ? "Your runoff numbers let you size the rain gardens right. The first storm proves it." : "You guessed at the size of the rain gardens. The first big storm goes over the top."; } },
        { t: "Repair the old hall, and eat in two shifts", set: { need: 14, land: 8, cash: -12 }, flag: "fix", need: { cash: 12 }, say: "Nobody cuts a ribbon. The roof is tight, the septic is new, and second lunch starts at 12:45." },
        { t: "Don’t build. Put up rain tarps, and save for five years", set: { need: 4, land: 2, cash: 4 }, flag: "none", say: function (m, f) { return f.noact ? "You choose it with open eyes, and you know what the septic will cost you." : "It feels safe. Nobody mentions the septic tank until August."; } }] }
    ],
    end: function (m, f) {
      var study = (f.open ? 1 : 0) + (f.real ? 1 : 0) + (f.noact ? 1 : 0) + (f.water || f.wild || f.people ? 1 : 0) + (f.buffer || f.wait ? 1 : 0), g = [m.need >= 50, m.land >= 55, m.trust >= 55, m.cash >= 5].filter(Boolean).length, st = study >= 4 && g === 4 ? 3 : g >= 3 || study >= 4 ? 2 : 1, w = [];
      if (f.narrow) w.push("Your purpose named the answer, so better answers never got a look."); if (!f.real) w.push("You didn’t compare truly different places or plans."); if (!f.noact) w.push("The no-action page didn’t say what would really happen."); if (f.gift) w.push("Money tied to one choice makes every reason for that choice look weaker."); if (f.dig) w.push("Making up for damage is harder than avoiding it."); if (m.need < 50) w.push("People are still eating in the rain. A review has to weigh that, too.");
      return { stars: st, head: st === 3 ? "A decision people can live with, and check." : st === 2 ? "It holds up, with a few soft spots." : "It’s decided, but not everyone believes it.", html: "<p>You " + (f.hill ? "built on the hilltop" : f.lake ? "built by the lake" : f.fix ? "repaired the old hall" : "chose not to build") + ". " + (w.length ? w.slice(0, 3).join(" ") : "You kept the purpose open, compared real choices and told the truth about each one.") + "</p><p>Different choices can earn three stars here. What counts is how you got there.</p>" };
    }
  }));

  // ---------- 10. the garage shelf ----------
  function shed() {
    var o = '<rect width="480" height="360" fill="#EFE8DA"/><path d="M0 300h480v60H0z" fill="#B9B4A8"/><path d="M20 92h270v9H20zM20 178h270v9H20z" fill="#8A6D4B"/><path d="M34 101v77M276 101v77M34 187v113M276 187v113" stroke="#6B4A2E" stroke-width="6"/>';
    function jug(x, y, c, l) { return '<path d="M' + x + " " + y + "v-44q0-8 8-8h4v-10h12v10h4q8 0 8 8v44z" + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1.500"/><rect x="' + (x + 3) + '" y="' + (y - 34) + '" width="30" height="22" fill="#fff"/>' + txt(x + 18, y - 19, l, 13); }
    o += jug(40, 92, "#E8EEF2", "") + jug(86, 92, "#CFE3F2", "") + '<path d="M44 40h84" stroke="none"/>';
    o += txt(52, 24, "bleach", 14) + txt(116, 24, "ammonia", 14);
    [168, 206, 244].forEach(function (x, i) { o += '<rect x="' + x + '" y="60" width="32" height="32" rx="2" fill="#A9B0B4" stroke="' + INK + '" stroke-width="1.500"/><rect x="' + (x + 1) + '" y="68" width="30" height="16" fill="' + ["#3E7CB1", "#F2B632", "#2F6B50"][i] + '"/><path d="M' + (x - 2) + ' 60h36" stroke="' + INK + '" stroke-width="4"/>'; }); o += txt(222, 50, "leftover paint", 14);
    o += '<path d="M52 178v-34l6-10v-8h12v8l6 10v34z" fill="#B7D94A" stroke="' + INK + '" stroke-width="1.500"/><rect x="52" y="148" width="24" height="16" fill="#fff"/><path d="M56 156h16" stroke="#3E7CB1" stroke-width="4"/>' + txt(76, 118, "sports drink?", 14);
    o += '<path d="M126 178v-38h38v38z" fill="#A6321C" stroke="' + INK + '" stroke-width="1.500"/>' + '<rect x="130" y="132" width="9" height="16" rx="2" fill="#2B2F2D"/><rect x="143" y="128" width="13" height="14" rx="2" fill="#3E7CB1"/><path d="M146 128v-4M152 128v-4" stroke="' + INK + '" stroke-width="2.500"/><rect x="156" y="134" width="8" height="14" rx="2" fill="#F2B632"/>' + '<circle cx="136" cy="129" r="3.500" fill="#D9B44A"/>' + txt(145, 168, "loose", 13, "middle", "#fff") + txt(190, 118, "old batteries", 14);
    o += '<rect x="200" y="138" width="70" height="40" rx="4" fill="#fff" stroke="#1E7145" stroke-width="3"/>' + txt(235, 155, "drop-off", 13, "middle", "#1E7145") + txt(235, 170, "Saturday", 13, "middle", "#1E7145");
    o += '<path d="M48 300l10-26 34-8 20 14 24 20z" fill="#D8D2C2" stroke="#6B5B45" stroke-width="2"/><path d="M58 284l22-26 34 4 22 38H74z" fill="#C2574A" stroke="#6B5B45" stroke-width="2"/><path d="M64 300l16-24 30 6 6 18z" fill="#9DB7C9" stroke="#6B5B45" stroke-width="2"/><path d="M84 266q10 8 24 4M78 290q12-8 26 2M116 286l8 12" stroke="#4A3520" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>' + txt(92, 246, "oily rags", 14);
    o += '<path d="M176 300v-46q0-8 8-8h28q8 0 8 8v46z" fill="#F2B632" stroke="' + INK + '" stroke-width="1.500"/><path d="M190 246v-9h16v9" fill="none" stroke="' + INK + '" stroke-width="3"/><rect x="181" y="262" width="34" height="24" fill="#fff"/>' + txt(198, 278, "OIL", 14) + txt(200, 226, "used, sealed", 14);
    o += '<rect x="392" y="126" width="66" height="174" rx="12" fill="#D9E0E4" stroke="#4A545B" stroke-width="3"/><rect x="402" y="262" width="46" height="22" rx="3" fill="#3A4145"/><path d="M418 281q-4-9 6-14 1 5 4 5 6 4 2 9z" fill="#F2782A"/><path d="M425 126V60h30" stroke="#8A949B" stroke-width="8" fill="none"/>' + txt(425, 160, "water", 14) + txt(425, 176, "heater", 14);
    o += '<path d="M318 300v-42h12l6-12h20l10 14v40z" fill="#C8453A" stroke="' + INK + '" stroke-width="2"/><path d="M362 256l14-12" stroke="' + INK + '" stroke-width="5"/>' + txt(341, 284, "GAS", 14, "middle", "#fff");
    o += '<path d="M268 352v-34h36v34z" fill="#2F6B50" stroke="' + INK + '" stroke-width="1.500"/><path d="M280 318v-9h12v9z" fill="' + INK + '"/><rect x="271" y="326" width="30" height="16" fill="#fff"/>' + txt(286, 339, "KILL", 13) + '<path d="M312 352l7-20h42l7 20z" fill="#3E7CB1" stroke="' + INK + '" stroke-width="1.500"/><ellipse cx="340" cy="332" rx="21" ry="6" fill="#C98F55"/><path d="M328 331h.1M336 334h.1M344 330h.1M352 333h.1M339 329h.1" stroke="#6B4A2E" stroke-width="5" stroke-linecap="round"/>' + txt(330, 318, "", 13);
    o += tag(176, 344, "weed killer, dog bowl", 14) + '<path d="M348 24h110v52H348z" fill="#fff" stroke="#A6321C" stroke-width="3"/>' + txt(403, 45, "Poison Help", 15, "middle", "#A6321C") + txt(403, 66, "1-800-222-1222", 14); return '<svg viewBox="0 0 480 360" role="img" aria-label="Garage shelves with cleaners, paint, batteries, rags, oil, a gas can, weed killer and a water heater">' + o + "</svg>";
  }
  SS.add("es-closet", SS.spot({
    title: "The scary shelf", intro: "The Okafor-Lee family is cleaning out the garage, and you’re the inspector. Find the six storage problems. Some things here are being done exactly right.",
    w: 480, h: 360, art: shed(), spots: [
      { x: 80, y: 64, r: 38, ok: true, name: "Bleach right beside ammonia", why: "If they leak or get mixed, they make a poisonous gas. Store them apart, and never mix cleaners, not even leftovers going to the same drop-off." },
      { x: 64, y: 150, r: 30, ok: true, name: "Something green in a drink bottle", why: "It’s antifreeze, and it looks like a drink. Keep products in their own containers with the label on, so that everyone, and every helper at a poison center, knows what it is." },
      { x: 145, y: 152, r: 32, ok: true, name: "Loose batteries in a metal can", why: "Ends that touch metal or each other can spark and start a fire. Tape the ends or bag each one, and take them to a battery drop-off. Lithium and button batteries never go in the trash or the recycling bin." },
      { x: 94, y: 276, r: 38, ok: true, name: "A pile of oily rags", why: "Rags wet with oil-based stain can heat up by themselves and catch fire. Lay them flat outdoors to dry, and ask your fire department or waste program how to throw them out." },
      { x: 344, y: 266, r: 36, ok: true, name: "Gas can beside the water heater", why: "Gasoline vapor drifts along the floor to the flame. Keep gas in its proper can, away from any flame and out of the house." },
      { x: 312, y: 334, r: 26, ok: true, name: "Weed killer on the floor by the dog bowl", why: "Pets and small children live down here. Put it up high or locked up, away from food and dishes." },
      { x: 224, y: 76, r: 36, name: "Leftover paint", why: "Lids on tight and labels showing. Use it up, give it away, or take it to a paint or waste drop-off." },
      { x: 235, y: 158, r: 28, name: "Drop-off box", why: "Marked, and waiting for collection day. That’s the plan every home should have." },
      { x: 198, y: 270, r: 30, name: "Used motor oil", why: "Sealed, labeled and by itself. Many auto parts stores and garages take it. Never pour it on the ground or down a drain." },
      { x: 403, y: 50, r: 32, name: "Poison Help number", why: "Free, open day and night. Good people to call when something gets swallowed, splashed or breathed in." }
    ]
  }));
})();
