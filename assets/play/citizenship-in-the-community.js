// needs: art.js think.js
/* Citizenship in the Community activities. Towns, people, prices and scores in these games are made up. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D", SKIN = ["#F1C9A5", "#C98E5E", "#8A5A3B", "#5C3A26", "#E0AC7E", "#A8714A"];
  function r1(n) { return Math.round(n * 10) / 10; }
  function txt(x, y, s, z, a, c, w) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 15) + '" text-anchor="' + (a || "middle") + '" fill="' + (c || INK) + '" font-weight="' + (w || 700) + '" font-family="\'Source Sans 3\', Arial, sans-serif">' + s + "</text>"; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + s + "</g>"; }
  function limb(d, c, w) { return '<path d="' + d + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
  /* head: s skin, h hair or hat colour, t cap|curl|bald|hat|short|gray, m mood 1 0 -1, g glasses */
  function head(o) {
    var s = '<rect x="-5" y="8" width="10" height="12" rx="4" fill="' + o.s + '"/><circle r="14" fill="' + o.s + '"/><circle cx="-14" cy="1" r="3" fill="' + o.s + '"/><circle cx="14" cy="1" r="3" fill="' + o.s + '"/>';
    if (o.t === "curl") s += '<path d="M-14-2a6 6 0 0 1 1-9 6 6 0 0 1 8-6 6 6 0 0 1 10 0 6 6 0 0 1 8 6 6 6 0 0 1 1 9q-4-7-14-7T-14-2z" fill="' + o.h + '"/>';
    else if (o.t === "cap") s += '<path d="M-14-3A14 14 0 0 1 14-3q-14-5-28 0z" fill="' + o.h + '"/><path d="M8-6q12 0 15 5l-14-1z" fill="' + o.h + '"/>';
    else if (o.t === "hat") s += '<path d="M-10-6q1-13 10-13T10-6z" fill="' + o.h + '"/><path d="M-20-5q20-6 40 0-20 5-40 0z" fill="' + o.h + '"/>';
    else if (o.t === "short") s += '<path d="M-14-1A14 14 0 0 1 14-1Q9-8 2-8-8-8-14-1z" fill="' + o.h + '"/>';
    else if (o.t !== "gray") { var H = SS.art.hairOn(0, 0, 14, o.t, o.h, o.k); s = H.b + s + H.f; }
    else s += '<path d="M-14 0q-1-6 2-9M14 0q1-6-2-9" stroke="' + (o.h || "#8A96A0") + '" stroke-width="3.500" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="-5" cy="0" r="1.900" fill="' + INK + '"/><circle cx="5" cy="0" r="1.900" fill="' + INK + '"/>';
    if (o.g) s += '<circle cx="-5" cy="0" r="4.500" fill="none" stroke="' + INK + '" stroke-width="1.500"/><circle cx="5" cy="0" r="4.500" fill="none" stroke="' + INK + '" stroke-width="1.500"/>';
    return s + '<path d="' + (o.m > 0 ? "M-5 6q5 5 10 0" : o.m < 0 ? "M-5 9q5-5 10 0" : "M-4 7h8") + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  }
  function person(x, y, k, o, pose) {
    var a = pose === "work" ? "M-11-52L-20-36L-6-24M11-52L20-36L10-24" : pose === "wave" ? "M-11-52L-20-30M11-52L24-70" : pose === "carry" ? "M-11-52L-16-38L-4-34M11-52L16-38L4-34" : "M-12-52L-17-30M12-52L17-30";
    var s = limb("M-6-26L-8-2M6-26L8-2", o.p || "#3A4A57", 9) + limb("M-8 0h-5M8 0h5", INK, 6) + limb(a, o.s, 7) + '<rect x="-14" y="-60" width="28" height="38" rx="11" fill="' + o.c + '"/>' + (pose === "carry" ? '<rect x="-12" y="-42" width="24" height="16" rx="2" fill="#C49A6C" stroke="#7A5530" stroke-width="2"/>' : "") + '<g transform="translate(0-76)">' + head(o) + "</g>";
    return at(x, y, k, s);
  }
  function bust(o, m) {
    var q = {}; for (var k in o) q[k] = o[k]; q.m = m;
    return '<svg viewBox="-34 -26 68 56" width="68" height="56" aria-hidden="true"><path d="M-24 34q0-18 24-18t24 18z" fill="' + o.c + '"/>' + head(q) + "</svg>";
  }
  function tree(x, y, k) { return at(x, y, k, '<path d="M-4 0h8l-1-26h-6z" fill="#7A5530"/><circle cy="-40" r="20" fill="#2F6B50"/><circle cx="-13" cy="-30" r="13" fill="#3F8562"/><circle cx="13" cy="-31" r="13" fill="#27593F"/>'); }
  function house(x, y, w, hh, c, roof) { return '<rect x="' + x + '" y="' + (y - hh) + '" width="' + w + '" height="' + hh + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + (roof ? '<path d="M' + (x - 6) + " " + (y - hh) + "L" + (x + w / 2) + " " + (y - hh - roof) + "L" + (x + w + 6) + " " + (y - hh) + 'z" fill="#7C3B2A" stroke="' + INK + '" stroke-width="2"/>' : ""); }
  function wins(x, y, n, lit, gap) { var s = ""; for (var i = 0; i < n; i++) s += '<rect x="' + (x + i * (gap || 20)) + '" y="' + y + '" width="11" height="13" fill="' + (lit ? "#FFD66B" : "#5A6B78") + '" stroke="' + INK + '" stroke-width="1.500"/>'; return s; }
  function clickText(host, re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); return !!b; }
  function set(el, v) { el.input.value = v; el.input.dispatchEvent(new (el.ownerDocument.defaultView.Event)("input")); }

  // ---------- 1. eight Saturdays ----------
  var JOBS = [
    { id: "w", t: "Work on the lot", d: "Haul trash, build beds, plant" },
    { id: "v", t: "Knock on doors", d: "With a buddy, invite neighbors" },
    { id: "t", t: "Thank people and share credit", d: "Snacks, names on the sign, a story for the newsletter" },
    { id: "r", t: "Your own time", d: "Rest, homework, friends" }];
  var CREWC = ["#F2B632", "#3E7CB1", "#B4531A", "#2F6B50", "#A6321C", "#7B5EA7", "#17406B", "#D98C3F", "#5B9BC8", "#8AA83B"];
  function lotArt(st, rain) {
    var p = st.prog, s = '<svg viewBox="0 0 480 220" aria-hidden="true"><rect width="480" height="220" fill="' + (rain ? "#B9C4CC" : "#DCEBF5") + '"/>' + (rain ? "" : '<circle cx="436" cy="36" r="18" fill="#F2B632"/>');
    s += house(8, 110, 92, 74, "#C9785A") + wins(20, 48, 4, p > 55) + wins(20, 76, 4, p > 30) + house(380, 110, 92, 58, "#E6D3A8", 24) + wins(394, 66, 3, true, 26);
    s += '<rect y="108" width="480" height="112" fill="' + (p < 25 ? "#B3A582" : p < 60 ? "#A9B27A" : "#8DB56A") + '"/>';
    if (p < 70) for (var i = 0; i < Math.ceil((70 - p) / 12); i++) { var q = [[140, 128], [330, 124], [236, 122], [420, 132], [60, 134], [290, 132]][i]; if (q) s += at(q[0], q[1], 1, i % 2 ? '<rect x="-12" y="-10" width="24" height="14" rx="3" fill="#6B7780" stroke="#1B1F1D" stroke-width="1.500"/>' : '<circle r="11" fill="#3A3F45"/><circle r="5" fill="#8A96A0"/>'); }
    var beds = Math.min(6, Math.floor(p / 14));
    for (var b = 0; b < beds; b++) {
      var x = 74 + (b % 3) * 128, y = b < 3 ? 152 : 200, grow = SS.clamp((p - (b + 1) * 14) / 30, 0, 1);
      s += '<rect x="' + x + '" y="' + (y - 14) + '" width="92" height="17" rx="3" fill="#7A5530" stroke="#1B1F1D" stroke-width="1.500"/>';
      for (var g = 0; g < 5; g++) s += '<path d="M' + (x + 12 + g * 17) + " " + (y - 14) + "v" + (-4 - grow * 12) + '" stroke="#2F6B50" stroke-width="3"/><circle cx="' + (x + 12 + g * 17) + '" cy="' + (y - 19 - grow * 12) + '" r="' + (3 + grow * 3) + '" fill="' + (grow > .7 ? (b % 2 ? "#C8453A" : "#F2B632") : "#3F8562") + '"/>';
    }
    if (p >= 96) s += '<rect x="196" y="92" width="90" height="22" rx="4" fill="#1F4D3A"/>' + txt(241, 108, "Our garden", 15, "middle", "#fff");
    var n = Math.min(9, 1 + Math.round(st.help));
    for (var j = 0; j < n; j++) { var c = { s: SKIN[(j * 2 + 1) % 6], h: ["#2B2118", "#7A4A2A", "#8A96A0", "#1F4D3A", "#B4531A"][j % 5], t: ["short", "curl", "hat", "cap", "gray"][j % 5], c: CREWC[j], m: st.energy < 30 && !j ? -1 : 1 }; s += person(44 + (j * 47 + (j > 4 ? 20 : 0)) % 420, j % 2 ? 214 : 176, .55, c, j % 3 === 1 ? "carry" : j % 3 === 2 ? "wave" : "work"); }
    if (rain) for (var k = 0; k < 26; k++) s += '<path d="M' + ((k * 71) % 480) + " " + ((k * 43) % 190) + 'l-5 14" stroke="#3E7CB1" stroke-width="2.500"/>';
    return s + "</svg>";
  }
  function saturday(st, d) { // d {w,v,t,r,ask}
    var wk = st.week, say = [], tired = st.energy < 30, stop = false;
    if (d.ask) { st.ok = true; say.push("The city says the lot is public land. You fill out a one-page adoption form with an adult, and a clerk marks where the water pipe runs."); }
    if (wk === 3 && !st.ok) { stop = true; st.ok = true; say.push("<strong>A notice on the fence:</strong> no digging without city approval, because a water pipe runs under the lot. You spend the day sorting out the form. Nothing gets built."); }
    var came = d.v * (0.6 + st.prog / 80) * (tired ? 0.7 : 1), left = st.help * (d.t ? 0.04 : 0.28);
    if (d.t > 1) left = 0;
    var gain = stop ? 0 : d.w * 2.8 * (tired ? 0.5 : 1) + st.help * 3.9;
    if (wk === 4) { gain *= 0.4; say.push("It rains all morning. Not much gets built outside."); }
    st.help = SS.clamp(st.help + came - left, 0, 10);
    st.prog = st.prog + gain;
    st.energy = SS.clamp(st.energy + d.r * 9 - d.w * 6 - d.v * 4 - d.t * 2, 0, 100);
    if (wk === 6) { var lost = st.help >= 4 ? 3 : 12; st.prog -= lost; say.push(st.help >= 4 ? "A windstorm knocks over two beds on Friday night. By the time you arrive, neighbors have them standing again." : "A windstorm knocks over the beds on Friday night. With so few hands, it takes most of the day to fix them."); }
    st.prog = SS.clamp(st.prog, 0, 100);
    if (came >= 1) say.push("New faces: " + (came >= 2.5 ? "a crowd of them" : "a couple of neighbors") + ". People like joining something they can already see.");
    if (left >= 1) say.push("Somebody stopped coming. “I wasn’t sure it mattered,” they tell a friend.");
    if (tired) say.push("You’re worn out, so everything goes slowly.");
    if (!say.length) say.push(gain > 14 ? "Good day. The lot looks different from the street now." : "A quiet Saturday. A little done.");
    st.week++;
    return say.join(" ");
  }
  SS.add("cc-block", SS.custom({
    title: "Eight Saturdays on Maple Court", kind: "Simulation", intro: "The city-owned lot at the end of Maple Court is full of junk. You want a neighborhood garden there in eight Saturdays. You have four hours each week. Who will still be there in week eight?",
    note: "The numbers are made up for the game. In real life, get permission first, go door to door only with a parent, guardian or buddy, and have adults along on a cleanup.",
    mount: function (body, api) {
      var st = { week: 1, prog: 0, help: 0, energy: 75, ok: false }, d = { w: 0, v: 0, t: 0, r: 0, ask: 0 };
      var pic = SS.svg(lotArt(st)), bars = h("div.pl-meters"), wk = h("p.pl-nodeh"), left = h("p.pl-how", { "aria-live": "polite" }), rows = h("div.pl-board"), log = h("div", { "aria-live": "polite" }), go = SS.btn("Live this Saturday", live), ask = h("button.pl-chip", { type: "button", "aria-pressed": "false", onclick: function () { if (d.ask) d.ask = 0; else if (hours() < 4) d.ask = 1; draw(); } }, "Ask the city first (1 hour)");
      function hours() { return d.w + d.v + d.t + d.r + d.ask; }
      function meter(t, v) { bars.appendChild(h("div.pl-meter", h("span", t), h("div.pl-mbar", { role: "img", "aria-label": t + " " + Math.round(v) + " out of 100" }, h("i", { style: { width: v + "%" }, "class": v < 30 ? "low" : "" })))); }
      function draw() {
        SS.clear(bars); meter("The garden", st.prog); meter("Your energy", st.energy); bars.appendChild(h("div.pl-meter.num", h("span", "Regular helpers"), h("b", String(Math.round(st.help)))));
        wk.textContent = "Saturday " + st.week + " of 8" + (st.week === 4 ? ": rain in the forecast" : ""); pic.innerHTML = lotArt(st, st.week === 4);
        var n = 4 - hours(); left.textContent = n ? "You have " + n + (n === 1 ? " hour" : " hours") + " left to plan." : "All four hours planned."; go.disabled = n > 0;
        ask.hidden = st.ok; ask.setAttribute("aria-pressed", d.ask ? "true" : "false"); ask.disabled = !d.ask && !n;
        SS.clear(rows);
        JOBS.forEach(function (j) {
          rows.appendChild(h("div.pl-slot", { style: { minHeight: "0" } }, h("div.pl-sloth", h("strong", j.t), h("span", j.d)), h("div", { style: { display: "flex", alignItems: "center", gap: "10px" } },
            h("button.pl-chip", { type: "button", "data-j": j.id + "-", "aria-label": "Less: " + j.t, disabled: !d[j.id], onclick: function () { d[j.id]--; draw(); foc(j.id + "-"); } }, "\u2212"), h("b", { style: { fontSize: "22px", minWidth: "26px", textAlign: "center" } }, String(d[j.id])),
            h("button.pl-chip", { type: "button", "data-j": j.id + "+", "aria-label": "More: " + j.t, disabled: !n, onclick: function () { d[j.id]++; draw(); foc(j.id + "+"); } }, "+"), h("span", d[j.id] === 1 ? "hour" : "hours"))));
        });
      }
      function foc(k) { var b = rows.querySelector('[data-j="' + k + '"]'); if (b && !b.disabled) b.focus({ preventScroll: true }); }
      function live() {
        var t = saturday(st, d), w = st.week - 1; SS.clear(log); log.appendChild(h("div.pl-fb.info", { html: "<strong>Saturday " + w + ".</strong> " + t }));
        d.ask = 0;
        if (st.week > 8) { end(); return; }
        draw();
      }
      function end() {
        SS.clear(body); body.appendChild(SS.svg(lotArt(st)));
        var made = st.prog >= 95, last = st.help >= 4, fine = st.energy >= 35, n = made + last + fine;
        api.finish(n === 3 ? 1 : n === 2 ? .7 : .3, 1, h("ul.pl-checks", [
          [made, made ? "The garden is finished." : "The garden is " + Math.round(st.prog) + " percent done. One person can’t outwork a whole lot."],
          [last, last ? Math.round(st.help) + " neighbors come regularly. The garden will outlive your school schedule." : "Only " + Math.round(st.help) + " regular helpers. When you’re busy, who waters the beans?"],
          [fine, fine ? "You still have energy, so you’ll be back next Saturday." : "You’re burned out. Being a good citizen is a long hike, not a sprint."]].map(function (x) { return h("li." + (x[0] ? "ok" : "no"), x[1]); })),
          n === 3 ? "You built a garden and a neighborhood." : n === 2 ? "Close. One piece is missing." : "Hard work, but mostly yours alone. Try it a different way.", true);
      }
      [wk, pic, bars, left, rows, h("p.pl-actions", ask, go), log].forEach(function (x) { body.appendChild(x); }); draw();
      api._x = { play: function (plan) { api.restart(); plan.forEach(function (p) { api._x.one(p); }); }, one: function (p) { ["w", "v", "t", "r"].forEach(function (k) { while (d[k]) d[k]--; }); if (p.ask && !st.ok) { d.ask = 1; } for (var k in p) if (k !== "ask") d[k] = p[k]; draw(); go.click(); } };
    },
    selftest: function (host, assert, api) {
      function rep(p, n) { var a = []; while (n--) a.push(p); return a; }
      assert(host.querySelectorAll('[data-j]').length === 8, "eight plus and minus buttons"); host.querySelector('[data-j="w+"]').click(); assert(/3 hours left/.test(host.textContent), "hours count down");
      api._x.play(rep({ w: 4 }, 8)); assert(SS.best("cc-block") < 3, "working alone must not win: " + SS.best("cc-block"));
      api._x.play(rep({ w: 1, v: 1, t: 1, r: 1 }, 8)); assert(SS.best("cc-block") < 3, "an even split with no permission must not win: " + SS.best("cc-block"));
      api._x.play([{ ask: 1, w: 2, v: 1 }, { w: 1, v: 3 }, { w: 1, v: 2, t: 1 }, { v: 2, t: 1, r: 1 }, { w: 1, v: 1, t: 1, r: 1 }, { w: 1, t: 1, r: 2 }, { w: 1, t: 1, r: 2 }, { w: 1, t: 1, r: 2 }]); assert(SS.best("cc-block") === 3, "inviting early earns three stars: " + SS.best("cc-block") + host.textContent.slice(-300));
    }
  }));

  // ---------- 2. council night: the corner lot ----------
  var PARTS = [["c", "Ball court"], ["t", "Trees, shade and garden beds"], ["p", "Smooth paths and seats"], ["l", "Lighting"], ["k", "Parking spaces"], ["u", "Fund to look after it"]];
  function sum(p) { return p.c + p.t + p.p + p.l + p.k + p.u; }
  var FOLK = [
    { id: "linh", n: "Linh", who: "15, plays pickup ball", o: { s: SKIN[4], h: "#2B2118", t: "cap", c: "#3E7CB1" }, say: "“We need a real court.”", why: "“The gym closes at six and costs money. We just want somewhere to go in the evening that’s free and close.” A court of a decent size matters most. Later hours or some light would help.",
      f: function (p) { return p.c >= 20 ? 48 + (p.c - 20) * 1.2 + (p.late ? 20 : 0) + Math.min(p.l, 15) : p.c * 2; }, no: function (p) { return p.c < 20 ? "That court is too small to play on." : "It gets dark at six half the year. When would we play?"; } },
    { id: "tomz", n: "Tomasz", who: "Lives next door, works nights", o: { s: SKIN[0], h: "#7A4A2A", t: "short", c: "#B4531A" }, say: "“No court. Period.”", why: "“I’m asleep by nine and up at two for my shift. It isn’t the game. It’s the noise and lights through my bedroom window.” Closing at dusk would do a lot. So would a thick row of trees.",
      f: function (p) { return 78 - Math.max(0, p.c - 10) * 1.4 - (p.late ? 35 : 0) + Math.min(p.t, 30) * .8 - Math.max(0, p.l - 15); }, no: function (p) { return p.late ? "Ten at night is when I’m trying to sleep." : "All that noise, and hardly a tree between it and my window."; } },
    { id: "fern", n: "Fern", who: "Runs the corner store", o: { s: SKIN[5], h: "#5A6B78", t: "gray", c: "#1F4D3A", g: 1 }, say: "“Give me twenty parking spaces.”", why: "“My customers circle the block and give up.” Then a pause: “Honestly, people walking past my door would be just as good.” A few spaces, plus things that draw people in, could work.",
      f: function (p) { return 28 + Math.min(p.k, 20) * 2 + Math.min(p.p + p.c, 50) * .5; }, no: function () { return "I don’t see how this brings one more person to my door."; } },
    { id: "dayo", n: "Dayo", who: "Civil engineer, uses a wheelchair", o: { s: SKIN[3], h: "#1B1F1D", t: "locs", c: "#7B5EA7" }, say: "“Paths first. Everything else second.”", why: "“Grass and gravel stop wheels cold: my chair, strollers, delivery carts, little kids on bikes. Build it so everybody can get in, or don’t call it public.” Good paths come first. Some light and shade help too.",
      f: function (p) { return p.p * 2.4 + (p.l >= 10 ? 15 : 0) + Math.min(p.t, 20) * .4; }, no: function () { return "Half the block still can’t get past the sidewalk."; } },
    { id: "rosa", n: "Rosa", who: "Retired city bus mechanic", o: { s: SKIN[1], h: "#8A96A0", t: "bun", c: "#A6321C" }, say: "“Spend as little as you can.”", why: "“The city built a fountain in 1998. It was beautiful. Nobody paid to fix the pump, and it’s been a planter ever since.” Rosa isn’t against building. They want money set aside to look after it, and a smaller bill.",
      f: function (p) { return 90 - Math.max(0, sum(p) - 50) * 1.1 + Math.min(p.u, 20) * 1.5 - (p.u < 10 ? 25 : 0); }, no: function (p) { return p.u < 10 ? "And who pays to fix it when it breaks?" : "That’s every dollar we have. What if a storm hits?"; } },
    { id: "bash", n: "Bashir", who: "Grows vegetables on a fire escape", o: { s: SKIN[2], h: "#1B1F1D", t: "curl", c: "#2F6B50", g: 1 }, say: "“Please, no more pavement.”", why: "“That corner was hot enough last August to wilt lettuce in an hour.” Trees and beds, someone to water them, and as little parking as possible.",
      f: function (p) { return 22 + Math.min(p.t, 30) * 1.8 + (p.u >= 10 ? 10 : 0) - Math.max(0, p.k - 10) * 1.5; }, no: function (p) { return p.t < 20 ? "Where’s the shade?" : "You’ve planted trees and then paved around them."; } }];
  function cornerArt(p, faces) {
    var s = '<svg viewBox="0 0 480 250" aria-hidden="true"><rect width="480" height="250" fill="' + (p.late ? "#5B6F94" : "#DCEBF5") + '"/>' + (p.late ? '<circle cx="250" cy="28" r="12" fill="#F7F5EF"/>' : '<circle cx="250" cy="30" r="15" fill="#F2B632"/>');
    s += house(6, 96, 74, 58, "#C9785A", 22) + wins(20, 52, 3, false, 20) + txt(43, 90, "Tomasz’s", 14, "middle", "#fff") + house(396, 96, 78, 66, "#E6D3A8") + '<path d="M394 58h82l-6 14h-70z" fill="#1F4D3A" stroke="#1B1F1D" stroke-width="2"/>' + txt(435, 90, "Store", 15);
    s += '<rect y="96" width="480" height="116" fill="#A9B27A"/><rect y="212" width="480" height="38" fill="#6B7780"/><path d="M0 231h480" stroke="#F2B632" stroke-width="3" stroke-dasharray="18 14"/>';
    if (p.p) { var w = 4 + p.p * .55; s += '<path d="M240 212V160Q240 136 200 130H96M240 160Q242 140 300 134H392" stroke="#E6DFCB" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>'; for (var b = 0; b < Math.floor(p.p / 10); b++) s += at([112, 356, 212, 270][b], [122, 124, 178, 178][b], 1, '<path d="M-14 0h28M-10 0v8M10 0v8M-14-8h28" stroke="#7A5530" stroke-width="4" stroke-linecap="round"/>'); }
    if (p.c) { var q = .4 + p.c / 40 * .6; s += at(168, 180, q, '<path d="M-74-28H74L88 26H-88z" fill="#C46A43" stroke="#fff" stroke-width="4"/><path d="M0-28V26" stroke="#fff" stroke-width="3"/><circle r="13" fill="none" stroke="#fff" stroke-width="3"/><path d="M-80 0v-52M80 0v-52" stroke="#3A4A57" stroke-width="5"/><path d="M-88-64h22v16h-22zM66-64h22v16H66z" fill="#fff" stroke="#1B1F1D" stroke-width="2"/>') + (p.c >= 20 ? person(150, 190, .5, FOLK[0].o, "wave") : ""); }
    if (p.k) for (var k = 0; k < Math.ceil(p.k / 5); k++) { var x = 304 + (k % 4) * 42, y = k < 4 ? 184 : 150; s += '<rect x="' + x + '" y="' + y + '" width="38" height="28" fill="#7D8890" stroke="#fff" stroke-width="2"/>' + (k % 3 === 0 ? '<rect x="' + (x + 6) + '" y="' + (y + 7) + '" width="26" height="14" rx="5" fill="#3E7CB1" stroke="#1B1F1D" stroke-width="1.500"/>' : ""); }
    for (var t = 0; t < Math.floor(p.t / 5); t++) { var a = [[92, 146], [100, 118], [76, 184], [130, 112], [388, 126], [312, 116], [180, 112], [284, 114]][t]; s += tree(a[0], a[1], .72); }
    for (var l = 0; l < Math.ceil(p.l / 10); l++) { var z = [262, 60, 420, 210][l]; s += '<path d="M' + z + ' 208v-62" stroke="#3A4A57" stroke-width="4"/>' + (p.late ? '<circle cx="' + z + '" cy="142" r="22" fill="#FFE9A8" opacity=".45"/>' : "") + '<circle cx="' + z + '" cy="142" r="7" fill="#FFD66B" stroke="#1B1F1D" stroke-width="2"/>'; }
    if (p.u >= 10) s += at(442, 206, .55, '<rect x="-24" y="-46" width="48" height="46" rx="3" fill="#2F6B50" stroke="#1B1F1D" stroke-width="3"/><path d="M-26-46L0-64 26-46" fill="#7C3B2A" stroke="#1B1F1D" stroke-width="3"/><rect x="-12" y="-34" width="24" height="34" fill="#1B1F1D"/><path d="M34 0v-44M26-44h16v10M26-44v10M34-44v10" stroke="#7A5530" stroke-width="4" fill="none"/>');
    return s + '<rect x="176" y="222" width="128" height="22" rx="4" fill="#1F4D3A"/>' + txt(240, 238, "Closes " + (p.late ? "10 p.m." : "at dusk"), 15, "middle", "#fff") + "</svg>";
  }
  SS.add("cc-lot", SS.custom({
    title: "Council night: the corner lot", kind: "Find a plan that passes", intro: "The city has $100,000 and one empty lot. Six neighbors want six different things. Listen, move the money, and bring the council a plan that at least four of them can live with.",
    note: "People, prices and votes are made up. In real life the council members vote, not the audience, but they pay attention to who can live with a plan. There are at least six different ways to win over five neighbors here.",
    mount: function (body, api) {
      var p = { c: 0, t: 0, p: 0, l: 0, k: 0, u: 0, late: false }, met = {}, talks = 3, votes = 0, pic = SS.svg(cornerArt(p)), folk = h("div.pl-shelf"), line = h("p.pl-how", { "aria-live": "polite" }), tot = h("p.pl-big", { "aria-live": "polite" }), fb = SS.feedback(), log = h("div", { "aria-live": "polite" }), sl = {};
      var go = SS.btn("Bring it to the council", vote), H = [h("button.pl-tab", { type: "button", onclick: function () { p.late = false; draw(); } }, "Close at dusk"), h("button.pl-tab", { type: "button", onclick: function () { p.late = true; draw(); } }, "Close at 10 p.m.")];
      function mood(f) { var v = f.f(p); return v >= 60 ? 1 : v >= 45 ? 0 : -1; }
      function draw() {
        var T = sum(p); pic.innerHTML = cornerArt(p); tot.textContent = "$" + T + ",000 of $100,000" + (T > 100 ? ": over the limit" : ""); go.disabled = T > 100 || !T;
        H[0].setAttribute("aria-pressed", p.late ? "false" : "true"); H[1].setAttribute("aria-pressed", p.late ? "true" : "false");
        line.textContent = talks ? "You have time for " + talks + (talks === 1 ? " conversation" : " conversations") + " before the meeting. Tap a neighbor to hear the reason behind the slogan. After that, you’ll see how they feel as you move the money." : "No time for more conversations before the vote.";
        SS.clear(folk);
        FOLK.forEach(function (f) {
          var m = T && met[f.id] ? mood(f) : null;
          folk.appendChild(h("button.pl-item", { type: "button", "data-f": f.id, "aria-pressed": met[f.id] ? "true" : "false", onclick: function () { if (!met[f.id]) { if (!talks) { fb.say(null, "No time left to talk with " + f.n + " before the vote. " + f.say); return; } talks--; met[f.id] = 1; draw(); var b = folk.querySelector('[data-f="' + f.id + '"]'); if (b) b.focus({ preventScroll: true }); } fb.say(null, "<strong>" + f.n + ":</strong> " + f.why); } },
            h("span", { html: bust(f.o, m == null ? 0 : m) }), h("strong", f.n), h("span", f.who), h("span", f.say), h("span.pl-cost", m == null ? (met[f.id] ? "Waiting for a plan" : "Can’t tell yet") : m > 0 ? "\u2713 Can support this" : m < 0 ? "\u2717 Against" : "~ On the fence")));
        });
      }
      function vote() {
        votes++; var yes = FOLK.filter(function (f) { return mood(f) > 0; }), low = Math.min.apply(null, FOLK.map(function (f) { return f.f(p); }));
        SS.clear(log); log.appendChild(h("p.pl-nodeh", "Vote " + votes + ": " + yes.length + " of 6 can support it"));
        log.appendChild(h("ul.pl-checks", FOLK.map(function (f) { var y = mood(f) > 0; return h("li." + (y ? "ok" : "no"), h("strong", f.n + ": "), y ? "“I can live with this.”" : "“" + f.no(p) + "”"); })));
        if (yes.length >= 4) {
          api._x.win = yes.length; var good = yes.length >= 5 || low >= 40, names = FOLK.filter(function (f) { return mood(f) <= 0; }).map(function (f) { return f.n; });
          panel.hidden = true;
          api.finish(good ? 1 : .7, 1, h("div", h("p", !names.length ? "All six. That almost never happens, here or in a real town." : good ? "Nobody got everything. " + names.join(" and ") + (names.length > 1 ? " aren’t" : " isn’t") + " happy, but you can name why, and that’s where next year’s work starts." : "It passes, but " + names.join(" and ") + " walked out angry. Can you find a plan that wins five, or that nobody hates?"),
            h("p.pl-actions", SS.btn("Keep this plan and look for another coalition", function () { SS.clear(log); panel.hidden = false; var e = body.querySelector(".pl-end"); if (e) e.remove(); talks = Math.max(talks, 2); draw(); }))), "The plan passes, " + yes.length + " to " + (6 - yes.length) + ".", true); return;
        }
        if (votes >= 3) { panel.hidden = true; api.finish(.3, 1, h("p", "Three tries, and the council moves on to other business. Look at the reasons above. What someone asks for and why they want it are often two different things."), "The lot stays empty this year.", true); return; }
        talks += 2; log.appendChild(h("p", h("strong", "The council sends it back. "), "You have time for 2 more conversations. " + (3 - votes) + (votes === 2 ? " vote left." : " votes left."))); draw();
      }
      var panel = h("div", line, folk, fb, h("div.pl-panel", h("div", PARTS.map(function (x) { return sl[x[0]] = SS.slider(x[1], 0, 40, 5, 0, function (v) { return v ? "$" + v + ",000" : "$0"; }, function (v) { p[x[0]] = v; draw(); }); })), h("div", h("p", h("strong", "Opening hours")), h("div.pl-tabs", H), tot, h("p.pl-actions", go))));
      body.appendChild(pic); body.appendChild(panel); body.appendChild(log); draw();
      api._x = { p: p, sl: sl, go: go, set: function (a) { ["c", "t", "p", "l", "k", "u"].forEach(function (k, i) { set(sl[k], a[i]); }); H[a[6] ? 1 : 0].click(); } };
    },
    selftest: function (host, assert, api) {
      api._x.set([40, 40, 40, 0, 0, 0, 0]); assert(api._x.go.disabled, "over budget is blocked");
      host.querySelector('[data-f="tomz"]').click(); assert(/shift/.test(host.textContent) && /2 conversations/.test(host.textContent), "a talk shows the reason and uses time");
      [0, 1, 2].forEach(function () { api._x.set([15, 15, 15, 15, 15, 15, 0]); api._x.go.click(); }); assert(host.querySelector(".pl-end") && SS.best("cc-lot") === 1, "splitting evenly fails: " + SS.best("cc-lot"));
      api.restart(); api._x.set([25, 25, 25, 0, 5, 20, 0]); api._x.go.click(); assert(SS.best("cc-lot") === 3, "a five-neighbor plan earns three stars: " + host.textContent.slice(-400));
      [[30, 15, 30, 0, 5, 20, 0], [40, 30, 5, 0, 5, 20, 0], [40, 30, 25, 0, 5, 0, 0], [30, 20, 25, 0, 5, 20, 1]].forEach(function (a) { api.restart(); api._x.set(a); api._x.go.click(); assert(api._x.win >= 5, "a different coalition also passes " + a); });
    }
  }));

  // ---------- 3. the town budget ----------
  var SERV = [["fire", "Fire and ambulance", 22], ["cops", "Police and 911", 26], ["road", "Streets and sidewalks", 20], ["park", "Parks and recreation", 11], ["lib", "Library", 9]];
  function townArt(c, sv) {
    function sign(v) { return v >= 60 ? "#2F6B50" : v >= 45 ? "#8A5A00" : "#A6321C"; }
    function tag(x, v) { return '<g transform="translate(' + x + ' 22)"><rect x="-43" y="-15" width="86" height="24" rx="12" fill="#fff" stroke="' + sign(v) + '" stroke-width="3"/>' + txt(0, 3, v >= 60 ? "Good" : v >= 45 ? "Fair" : "Poor", 15, "middle", sign(v)) + "</g>"; }
    var s = '<svg viewBox="0 0 480 230" aria-hidden="true"><rect width="480" height="230" fill="#DCEBF5"/><rect y="140" width="480" height="24" fill="#D8D2C2"/><rect y="164" width="480" height="66" fill="' + (c.road < 45 ? "#8A8F92" : "#5F6B74") + '"/><path d="M0 197h480" stroke="#F2B632" stroke-width="4" stroke-dasharray="' + (c.road < 45 ? "10 26" : "22 14") + '"/>';
    s += house(8, 140, 104, 82, "#B0452F") + '<path d="M20 140V92h80v48z" fill="' + (c.fire < 45 ? "#5A6B78" : "#F7F5EF") + '" stroke="#1B1F1D" stroke-width="2"/>' + (c.fire < 45 ? txt(60, 122, "Closed", 15, "middle", "#fff") : at(60, 138, .9, '<rect x="-36" y="-34" width="72" height="26" rx="4" fill="#C8453A" stroke="#1B1F1D" stroke-width="2"/><rect x="18" y="-30" width="13" height="11" fill="#DCEBF5"/><path d="M-32-38h50" stroke="#8A96A0" stroke-width="4"/><circle cx="-20" cy="-6" r="7" fill="#1B1F1D"/><circle cx="18" cy="-6" r="7" fill="#1B1F1D"/>')) + txt(60, 76, "FIRE", 15, "middle", "#fff");
    s += house(120, 140, 84, 74, "#8FA3B5") + wins(130, 74, 4, c.cops >= 45) + txt(162, 110, "911", 17) + (c.cops < 45 ? txt(162, 130, "Please hold", 14) : '<rect x="150" y="116" width="24" height="24" fill="#3A4A57"/>');
    s += '<rect x="212" y="92" width="120" height="48" fill="' + (c.park < 45 ? "#B3A582" : "#8DB56A") + '"/>' + tree(232, 136, c.park < 45 ? .7 : .95) + tree(318, 136, c.park < 45 ? .6 : .9) + '<path d="M252 136l12-34h30l12 34M264 102h30" stroke="#3A4A57" stroke-width="4" fill="none"/>' + (c.park < 45 ? '<path d="M270 102v18" stroke="#1B1F1D" stroke-width="2"/>' : '<path d="M272 102v22M286 102v22M270 124h18" stroke="#1B1F1D" stroke-width="2.500"/>');
    s += house(342, 140, 130, 76, "#E6D3A8") + '<path d="M336 64l71-26 71 26z" fill="#C9B77C" stroke="#1B1F1D" stroke-width="2"/>' + wins(354, 76, 5, c.lib >= 45, 22) + txt(407, 112, "LIBRARY", 15) + txt(407, 132, c.lib < 45 ? "Open 2 days" : c.lib < 60 ? "Open 4 days" : "Open 6 days", 14);
    if (c.road < 60) [[90, 180], [320, 214], [210, 184], [420, 182], [140, 216], [268, 178]].slice(0, c.road < 45 ? 6 : 2).forEach(function (q) { s += '<path d="M' + (q[0] - 18) + " " + q[1] + 'q-4-8 10-10t24 4 2 12-18 3-16-9z" fill="#2B3036" stroke="#1B1F1D" stroke-width="1.500"/>'; });
    s += at(330, 196, .8, '<rect x="-46" y="-34" width="92" height="30" rx="6" fill="#F2B632" stroke="#1B1F1D" stroke-width="2.500"/><path d="M-36-28h15v12h-15zM-14-28H1v12h-15zM8-28h15v12H8z" fill="#DCEBF5" stroke="#1B1F1D" stroke-width="1.500"/><circle cx="-26" cy="-3" r="8" fill="#1B1F1D"/><circle cx="26" cy="-3" r="8" fill="#1B1F1D"/>');
    return s + tag(60, c.fire) + tag(162, c.cops) + tag(270, c.park) + tag(407, c.lib) + at(100, 210, 1, '<rect x="-84" y="-14" width="168" height="26" rx="13" fill="#fff" stroke="' + sign(c.road) + '" stroke-width="3"/>' + txt(0, 5, "Streets: " + (c.road >= 60 ? "Good" : c.road >= 45 ? "Fair" : "Poor"), 15, "middle", sign(c.road))) + "</svg>";
  }
  var YEARS = [
    { cost: 10, t: "February ice storm", ok: "Savings pay for sand, salt and overtime. The plows roll all night.", bad: "Savings run dry in two days. The overtime comes out of streets and fire.", hit: { road: 3, fire: 2 } },
    { cost: 8, t: "The library roof leaks, and the ball field floods", ok: "Savings cover the repairs. The library closes for one day.", bad: "There isn’t enough saved. Buckets in the reading room, a locked gate at the field.", hit: { lib: 3, park: 3 } },
    { cost: 12, t: "The biggest employer in town moves away", ok: "Tax money drops all at once, but savings fill the gap until new shops open.", bad: "Tax money drops all at once, with too little saved. Every department gets a midyear cut.", hit: { fire: 1.5, cops: 1.5, road: 1.5 } }];
  function runYear(st, b) { // changes st, returns what happened
    var y = YEARS[st.y], out = [], short = 0; st.rate += b.tax; st.home = SS.clamp(72 - st.rate * 6, 0, 100);
    SERV.forEach(function (s) { var d = b[s[0]] - (s[2] + (s[2] > 15 ? st.y : 0)); st.c[s[0]] = SS.clamp(st.c[s[0]] + d * 4, 0, 100); });
    if (st.c.road < 45) { st.c.road = Math.max(0, st.c.road - 8); out.push("Small cracks have turned into deep holes. Streets that wait too long cost more to fix."); }
    st.save += b.save; if (st.save >= y.cost) { st.save -= y.cost; out.unshift("<strong>" + y.t + ".</strong> " + y.ok); } else { short = y.cost - st.save; st.save = 0; for (var k in y.hit) st.c[k] = SS.clamp(st.c[k] - short * y.hit[k], 0, 100); out.unshift("<strong>" + y.t + ".</strong> " + y.bad); }
    st.y++; st.fine = !short; return out.join(" ");
  }
  function fresh() { return { y: 0, rate: 0, home: 72, save: 4, c: { fire: 60, cops: 60, road: 60, park: 60, lib: 60 } }; }
  SS.add("cc-budget", SS.custom({
    title: "Balance the town budget", kind: "Simulation", intro: "You’re on the council in Millbrook. For three years, you decide where every $100 of tax money goes. Then the year happens. Finish with every service at least fair, bills people can pay, and something left in savings.",
    note: "Millbrook and its numbers are made up, but the squeeze is real. You can win with taxes lower, the same or higher. Many cities pay for water and trash from the monthly bill instead of taxes, so they aren’t on this list.",
    mount: function (body, api) {
      var st = fresh(), b = { fire: 20, cops: 20, road: 20, park: 20, lib: 20, save: 0, tax: 0 }, sl = {}, pic = SS.svg(townArt(st.c)), bars = h("div.pl-meters"), head = h("p.pl-nodeh"), left = h("p.pl-big", { "aria-live": "polite" }), log = h("ol.pl-log2"), news = h("ul.pl-log2", { "aria-live": "polite" }), go = SS.btn("Adopt the budget", adopt), mail = h("ul", { style: { margin: "0 0 12px", paddingLeft: "22px" } });
      function spent() { return SERV.reduce(function (a, s) { return a + b[s[0]]; }, 0) + b.save; }
      function rev() { return 100 + st.rate + b.tax; }
      function bar(t, v) { bars.appendChild(h("div.pl-meter", h("span", t), h("div.pl-mbar", { role: "img", "aria-label": t + " " + Math.round(v) + " out of 100" }, h("i", { style: { width: v + "%" }, "class": v < 45 ? "low" : "" })))); }
      function money() { var n = rev() - spent(); left.textContent = n === 0 ? "Balanced: $" + rev() + " in, $" + rev() + " out" : n > 0 ? "$" + n + " still to place" : "$" + -n + " over. Trim something"; go.disabled = n !== 0; }
      function draw() {
        head.textContent = "Year " + (st.y + 1) + " of 3"; pic.innerHTML = townArt(st.c); SS.clear(bars); SERV.forEach(function (s) { bar(s[1], st.c[s[0]]); }); bar("Household budgets", st.home); bars.appendChild(h("div.pl-meter.num", h("span", "City savings"), h("b", "$" + st.save)));
        SS.clear(mail); [["Department heads say", "“To hold steady, we need: " + SERV.map(function (s) { return s[1].toLowerCase() + " $" + (s[2] + (s[2] > 15 ? st.y : 0)); }).join(", ") + ".”"], ["A resident writes", ["“My rent went up again. Please don’t raise taxes unless you have to.”", "“I’d pay a few dollars more for a library that opens on Saturday.”", "“Nothing goes wrong until it does. What’s our plan for a bad year?”"][st.y]]].forEach(function (m) { mail.appendChild(h("li", h("strong", m[0] + ": "), m[1])); });
        money();
      }
      function adopt() {
        var t = runYear(st, b), n = st.y; log.appendChild(h("li." + (st.fine ? "ok" : "no"), h("span", { html: "Year " + n + ". " + t }))); b.tax = 0; sl.tax.set(0);
        if (n < 3) { draw(); SS.clear(news); news.appendChild(h("li." + (st.fine ? "ok" : "no"), h("span", { html: "Year " + n + ". " + t }))); SS.show(head); return; }
        SS.clear(body); body.appendChild(SS.svg(townArt(st.c))); body.appendChild(log);
        var bad = SERV.filter(function (s) { return st.c[s[0]] < 45; }), okS = !bad.length, okH = st.home >= 45, okV = st.save >= 3, k = okS + okH + okV; api._x.last = { bad: bad.length, home: st.home, save: st.save };
        api.finish(k === 3 ? 1 : k === 2 && bad.length < 2 ? .7 : .3, 1, h("ul.pl-checks", [[okS, okS ? "Every service is at least fair." : bad.map(function (s) { return s[1]; }).join(", ") + (bad.length > 1 ? " are" : " is") + " in poor shape."], [okH, okH ? "Households can manage the tax bill." : "The tax rise squeezed families who were already stretched."], [okV, okV ? "There’s $" + st.save + " in savings for whoever comes next." : "Savings are nearly empty. The next council starts with nothing."]].map(function (x) { return h("li." + (x[0] ? "ok" : "no"), x[1]); })),
          k === 3 ? "A budget that held up." : "Every choice cost something. What would you move?", true);
      }
      [head, pic, news, bars, h("div.pl-panel", h("div", mail, SERV.concat([["save", "Savings for a bad year"]]).map(function (s) { return sl[s[0]] = SS.slider(s[1], 0, 40, 1, b[s[0]], function (v) { return "$" + v; }, function (v) { b[s[0]] = v; money(); }); })), h("div", sl.tax = SS.slider("Change the tax rate this year", -4, 6, 1, 0, function (v) { return v === 0 ? "No change" : (v > 0 ? "Up $" : "Down $") + Math.abs(v) + " per $100"; }, function (v) { b.tax = v; money(); }), h("p.pl-how", "A change stays in place in later years, and households feel it."), left, h("p.pl-actions", go)))].forEach(function (x) { body.appendChild(x); }); draw();
      api._x = { play: function (P) { api.restart(); P.forEach(function (a) { api._x.one(a); }); }, one: function (a) { ["fire", "cops", "road", "park", "lib", "save", "tax"].forEach(function (k, i) { set(sl[k], a[i]); }); go.click(); } };
    },
    selftest: function (host, assert, api) {
      assert(!host.querySelector(".pl-panel .btn").disabled, "an even split balances"); api._x.one([30, 30, 30, 30, 30, 30, 0]); assert(/over/.test(host.textContent), "overspending is blocked");
      api._x.play([[17, 17, 17, 17, 16, 16, 0], [17, 17, 17, 17, 16, 16, 0], [17, 17, 17, 17, 16, 16, 0]]); assert(SS.best("cc-budget") < 3, "equal slices must not win");
      api._x.play([[22, 26, 20, 11, 9, 12, 0], [22, 26, 20, 11, 9, 12, 0], [22, 26, 20, 11, 9, 12, 0]]); assert(SS.best("cc-budget") === 3, "steady with savings and no tax change: " + JSON.stringify(api._x.last));
      api._x.play([[20, 24, 19, 10, 8, 15, -4], [21, 25, 19, 10, 8, 13, 0], [22, 26, 20, 10, 8, 10, 0]]); api._x.lean = api._x.last;
      api._x.play([[23, 27, 21, 12, 10, 11, 4], [23, 27, 21, 12, 10, 11, 0], [24, 28, 22, 11, 9, 10, 0]]); assert(api._x.last.bad === 0 && api._x.last.home >= 45 && api._x.last.save >= 3, "a small tax rise also works " + JSON.stringify(api._x.last));
    }
  }));

  // ---------- 4. map mission ----------
  var EDGE = [], PLACES = { hall: { n: "City hall", at: "2,0", stay: 10 }, court: { n: "County courthouse", at: "3,0", stay: 10 }, fire: { n: "Fire station", at: "1,2", stay: 15, from: 15 }, mill: { n: "Old Mill Museum", at: "2,2", stay: 20, till: 75 }, park: { n: "Heron Park", at: "3,2", stay: 10 }, hosp: { n: "Hospital", at: "4,2", stay: 5 } }, HOME = "0,1";
  (function () { for (var r = 0; r < 3; r++) for (var x = 0; x < 4; x++) EDGE.push([x + "," + r, (x + 1) + "," + r, r === 0 && x === 3 ? "c" : "wbc"]); for (x = 0; x < 5; x++) { EDGE.push([x + ",0", x + ",1", x === 4 ? "c" : "wbc"]); if (x === 1 || x === 4) EDGE.push([x + ",1", x + ",2", "wbc"]); if (x === 2) EDGE.push([x + ",1", x + ",2", "wb"]); } })();
  function xy(n) { var a = n.split(","); return [40 + 100 * a[0], 58 + 100 * a[1]]; }
  function route(a, b, m) { var from = {}, d = {}, q = [a]; d[a] = 0; while (q.length) { var u = q.shift(); if (u === b) break; EDGE.forEach(function (e) { if (e[2].indexOf(m) < 0) return; var v = e[0] === u ? e[1] : e[1] === u ? e[0] : null; if (v && d[v] == null) { d[v] = d[u] + 1; from[v] = u; q.push(v); } }); } var p = [b]; while (p[0] !== a) p.unshift(from[p[0]]); return { p: p, mi: r1(d[b] * .4) }; }
  var MODE = { w: { n: "Walk", mph: 3, park: 0 }, b: { n: "Bike", mph: 10, park: 0 }, c: { n: "Car", mph: 20, park: 5 } };
  function mins(mi, m) { return mi / MODE[m].mph * 60 + MODE[m].park; }
  function clock(t) { t = Math.round(t); return (1 + Math.floor(t / 60)) + ":" + ("0" + t % 60).slice(-2); }
  function mapArt(o) {
    var s = '<svg viewBox="0 0 480 334" aria-hidden="true"><rect width="480" height="334" fill="#EEF1E4"/><rect x="292" y="222" width="96" height="66" rx="8" fill="#B9D69A"/><path d="M0 214Q80 188 160 208T320 206 480 210" stroke="#7FB3D6" stroke-width="22" fill="none"/>';
    EDGE.forEach(function (e) { var a = xy(e[0]), b = xy(e[1]), L = "M" + a + "L" + b; s += e[2] === "c" ? '<path d="' + L + '" stroke="#1B1F1D" stroke-width="14"/><path d="' + L + '" stroke="#F2B632" stroke-width="10"/>' : e[2] === "wb" ? '<path d="' + L + '" stroke="#7A5530" stroke-width="5" stroke-dasharray="3 5"/>' : '<path d="' + L + '" stroke="#8A96A0" stroke-width="13"/><path d="' + L + '" stroke="#fff" stroke-width="9"/>'; });
    (o.paths || []).forEach(function (p, i) { s += '<path d="M' + p.map(function (n) { return xy(n).join(" "); }).join("L") + '" stroke="' + (i === o.paths.length - 1 ? "#A6321C" : "#17406B") + '" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>'; });
    if (o.line) { var a = xy(o.line[0]), b = xy(o.line[1]); s += '<path d="M' + a + "L" + b + '" stroke="#1B1F1D" stroke-width="2.500" stroke-dasharray="6 6"/>'; }
    function pin(n, c, g, l, ly) { var q = xy(n); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="17" fill="' + c + '" stroke="#fff" stroke-width="3"/>' + at(q[0], q[1], 1, g) + '<rect x="' + (q[0] - l.length * 3.9 - 4) + '" y="' + (q[1] + ly - 13) + '" width="' + (l.length * 7.8 + 8) + '" height="18" rx="4" fill="#fff" opacity=".9"/>' + txt(q[0], q[1] + ly + 1, l, 14); }
    var W = "stroke=\"#fff\" stroke-width=\"2.500\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"";
    s += pin(HOME, "#1B1F1D", '<path d="M-8 1L0-7 8 1M-5 0v7H5V0" ' + W + "/>", "Home", 34);
    s += pin("2,0", "#17406B", '<path d="M-9 8H9M-7 8V-2M0 8V-2M7 8V-2M-9-3L0-9 9-3z" ' + W + "/>", "City hall", -24) + pin("3,0", "#17406B", '<path d="M0-9V8M-6 8H6M-8-5H8M-11 2q3 4 6 0L-8-5zM5 2q3 4 6 0L8-5z" ' + W + "/>", "Courthouse", -24);
    s += pin("1,2", "#A6321C", '<path d="M0-9q8 7 5 13a6 6 0 0 1-10 0q-2-5 2-8 1 3 3 3 2-4 0-8z" fill="#fff"/>', "Fire station", 34) + pin("2,2", "#7A5530", '<circle r="7" ' + W + '/><path d="M0-10V10M-10 0H10" ' + W + "/>", "Old Mill", 34) + pin("3,2", "#2F6B50", '<path d="M0 9V-1M-7 1L0-10 7 1z" ' + W + "/>", "Heron Park", 34) + pin("4,2", "#A6321C", '<path d="M0-8V8M-8 0H8" stroke="#fff" stroke-width="5"/>', "Hospital", 34);
    if (o.badge) o.badge.forEach(function (k, i) { var q = xy(PLACES[k].at); s += '<circle cx="' + (q[0] + 16) + '" cy="' + (q[1] + (q[1] < 100 ? 16 : -14)) + '" r="11" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/>' + txt(q[0] + 16, q[1] + (q[1] < 100 ? 21 : -9), i + 1, 15); });
    s += '<rect x="352" y="96" width="82" height="20" rx="4" fill="#1B1F1D"/>' + txt(393, 111, "Hwy 27", 14, "middle", "#fff") + txt(66, 216, "River", 14, "middle", "#17406B") + txt(286, 190, "Footbridge", 14, "middle", "#5E3F28");
    return s + '<rect y="302" width="480" height="32" fill="#fff"/><path d="M20 311h125M20 306v10M82.500 306v10M145 306v10" stroke="#1B1F1D" stroke-width="3"/>' + txt(20, 331, "0", 14) + txt(82, 331, "1/4", 14) + txt(156, 331, "1/2 mile", 14, "middle") + txt(208, 323, "Yellow road: cars only", 14, "start") + txt(366, 323, "Dots: no cars", 14, "start") + "</svg>";
  }
  var MEAS = [
    { ask: "The red line is the shortest way by street from home to city hall. Use the scale at the bottom of the map. How far is it?", b: "hall", say: "Lay the scale along the streets: a bit over two half-miles, about 1.2 miles. The dotted straight line is only 0.9. People and cars can’t cut through buildings, so record the distance by street." },
    { ask: "Now home to the hospital by street, over the bridge. How far?", b: "hosp", say: "Four half-miles laid end to end, so 2 miles by street. The straight line is about 1.6. Mapping apps give you the distance by street too." }];
  SS.add("cc-map", SS.custom({
    title: "Map mission: one Saturday afternoon", kind: "Map it, then plan it", intro: "Read the scale, then plan a loop that visits six places and gets you home by 4:00. Try it on foot, by bike and by car. The best order changes the whole afternoon.",
    note: "Game speeds: walk 3 miles an hour, bike 10, car 20 in town, plus 5 minutes to park each time. Real times vary. Go with a parent, guardian or buddy, and wear a helmet on a bike.",
    mount: function (body, api) {
      var stage = h("div.pl-stage", { tabindex: "-1" }), miss = 0; body.appendChild(stage); measure(0);
      function measure(i) {
        SS.clear(stage); if (i >= MEAS.length) { plan("w", []); return; }
        var m = MEAS[i], r = route(HOME, PLACES[m.b].at, "w"), g = .5, fb = SS.feedback(), tries = 0, act = h("p.pl-actions"), sl = SS.slider("My estimate", 0, 3, .1, g, function (v) { return v.toFixed(1) + " miles"; }, function (v) { g = v; });
        var chk = SS.btn("Check it", function () {
          tries++; var d = g - r.mi;
          if (Math.abs(d) <= .16 || tries > 2) { if (Math.abs(d) > .16) miss++; fb.say(Math.abs(d) <= .16 ? true : null, m.say); SS.clear(act); var n = SS.btn("Next", function () { measure(i + 1); stage.focus({ preventScroll: true }); }); act.appendChild(n); n.focus({ preventScroll: true }); pic.innerHTML = mapArt({ paths: [r.p], line: [HOME, PLACES[m.b].at] }); }
          else fb.say(false, d > 0 ? "Too far. Mark the half-mile bar on the edge of a piece of paper and walk it along the red line." : "Longer than that. Mark the half-mile bar on the edge of a piece of paper and walk it along the red line.");
        }), pic = SS.svg(mapArt({ paths: [r.p] }));
        act.appendChild(chk); [h("p.pl-nodeh", "Step " + (i + 1) + " of 3: measure"), pic, h("p.pl-story", m.ask), sl, act, fb].forEach(function (x) { stage.appendChild(x); }); api._x = { sl: sl, chk: chk };
      }
      function trip(order, m) {
        var t = 0, here = HOME, mi = 0, rows = [], ok = true;
        order.concat(["home"]).forEach(function (k) {
          var p = PLACES[k] || { n: "Home", at: HOME, stay: 0 }, r = route(here, p.at, m), go = mins(r.mi, m), note = ""; if (k === "home") go -= 0;
          t += go; mi += r.mi; if (p.from && t < p.from) { note = " You wait: the crew welcomes visitors from 1:15."; t = p.from; } var arr = t, bad = p.till && t > p.till; if (bad) { ok = false; note = " Locked. The last visitors go in at 2:15."; }
          t += bad ? 0 : p.stay; here = p.at; rows.push({ ok: !bad, t: clock(arr) + " " + p.n + " (" + r.mi.toFixed(1) + " miles)" + note, p: r.p });
        });
        return { t: t, mi: r1(mi), rows: rows, ok: ok && t <= 180, open: ok };
      }
      function best(m) { var b = 999; (function rec(o, left) { if (!left.length) { var z = trip(o, m); if (z.ok && z.t < b) b = z.t; return; } left.forEach(function (k, i) { rec(o.concat([k]), left.slice(0, i).concat(left.slice(i + 1))); }); })([], Object.keys(PLACES)); return b; }
      function plan(m, order) {
        SS.clear(stage); var pic = SS.svg(""), layer = h("div.pl-scene", pic), msg = h("p.pl-how", { "aria-live": "polite" }), tabs = h("div.pl-tabs", { role: "group", "aria-label": "How you travel" }), out = h("div", { "aria-live": "polite" }), go = SS.btn("Run the trip", run), undo = SS.btn("Undo last stop", function () { order.pop(); draw(); }, "btn-outline");
        function draw() {
          var paths = [], here = HOME; order.forEach(function (k) { paths.push(route(here, PLACES[k].at, m).p); here = PLACES[k].at; }); if (order.length === 6) paths.push(route(here, HOME, m).p);
          pic.innerHTML = mapArt({ paths: paths, badge: order }); SS.clear(tabs);
          ["w", "b", "c"].forEach(function (k) { tabs.appendChild(h("button.pl-tab", { type: "button", "data-m": k, "aria-pressed": k === m ? "true" : "false", onclick: function () { m = k; SS.clear(out); draw(); tabs.querySelector('[data-m="' + k + '"]').focus({ preventScroll: true }); } }, MODE[k].n)); });
          go.disabled = order.length < 6; undo.disabled = !order.length;
          msg.textContent = order.length < 6 ? "Start at 1:00. Tap the places on the map in the order you’ll visit them. " + (6 - order.length) + " to go." : "That’s all six, plus the way home. Run it, or change the order.";
        }
        function run() {
          var r = trip(order, m), b = best(m); SS.clear(out); go.disabled = true;
          out.appendChild(h("ol.pl-log2", r.rows.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), x.t); })));
          var alt = ["w", "b", "c"].filter(function (k) { return k !== m; }).map(function (k) { var z = trip(order, k); return MODE[k].n.toLowerCase() + ": home at " + clock(z.t); }).join(", "), n = r.ok && r.t <= b * 1.08 && miss < 2 ? 3 : r.ok ? 2 : 1;
          api._x.t = r.t; var e = body.querySelector(".pl-end"); if (e) e.remove();
          api.finish(n === 3 ? 1 : n === 2 ? .7 : .3, 1, h("div", h("p", r.mi.toFixed(1) + " miles in all. " + (r.t > 180 ? "You’re late: home at " + clock(r.t) + ". " : "") + "Same order, " + alt + "."),
            h("p", n === 3 ? "Notice how little the car gains on short hops once you count parking." : r.ok ? "It works, but another order saves time. Look for places where your lines cross or double back." : "Which place closes first? Which ones are neighbors? Fix one thing and run it again."),
            h("p.pl-actions", SS.btn("Change the order", function () { var x = body.querySelector(".pl-end"); if (x) x.remove(); plan(m, []); }))), !r.open ? "The museum had closed." : r.ok ? "Home by " + clock(r.t) + ", all six done." : "Home at " + clock(r.t) + ". Dinner’s cold.", true);
        }
        Object.keys(PLACES).forEach(function (k) { var q = xy(PLACES[k].at); layer.appendChild(h("button.pl-hot", { type: "button", "data-p": k, "aria-label": PLACES[k].n, style: { left: (q[0] - 30) / 4.8 + "%", top: (q[1] - 30) / 3.34 + "%", width: "12.5%", height: "18%" }, onclick: function () { if (order.indexOf(k) < 0) { order.push(k); draw(); } } })); });
        [h("p.pl-nodeh", "Step 3 of 3: plan the loop"), h("ul", h("li", "Old Mill Museum: 20 minutes, last visitors go in at 2:15."), h("li", "Fire station: 15 minutes, the crew welcomes visitors from 1:15."), h("li", "City hall and courthouse: closed on Saturday, 10 minutes each for a photo and notes. Heron Park 10, hospital 5 from the sidewalk.")), tabs, msg, layer, h("p.pl-actions", undo, go), out].forEach(function (x) { stage.appendChild(x); }); draw();
        api._x = { run: function (mm, o) { while (order.length) order.pop(); m = mm; o.forEach(function (k) { order.push(k); }); draw(); go.click(); return api._x.t; } };
      }
    },
    selftest: function (host, assert, api) {
      set(api._x.sl, .9); api._x.chk.click(); assert(/Longer/.test(host.textContent), "a straight-line answer is too short");
      set(api._x.sl, 1.2); api._x.chk.click(); assert(clickText(host, /^Next$/), "next"); set(api._x.sl, 2); api._x.chk.click(); clickText(host, /^Next$/);
      host.querySelector('[data-p="hall"]').click(); assert(/5 to go/.test(host.textContent), "tapping a place adds it");
      api._x.run("w", ["hall", "hosp", "mill", "court", "fire", "park"]); assert(SS.best("cc-map") < 3, "zigzag on foot fails: " + SS.best("cc-map"));
      api._x.run("c", ["hosp", "hall", "fire", "park", "court", "mill"]); assert(SS.best("cc-map") < 3, "zigzag by car misses the museum");
      var t = api._x.run("w", ["fire", "mill", "park", "hosp", "court", "hall"]); assert(SS.best("cc-map") === 3, "a neat loop on foot: " + t);
    }
  }));

  // ---------- 5. who do I call ----------
  function road(extra) { return '<svg viewBox="0 0 480 200" aria-hidden="true"><rect width="480" height="200" fill="#DCEBF5"/><rect y="100" width="480" height="30" fill="#D8D2C2"/><rect y="130" width="480" height="70" fill="#5F6B74"/><path d="M0 166h480" stroke="#F2B632" stroke-width="4" stroke-dasharray="24 16"/>' + extra + "</svg>"; }
  SS.add("cc-who", SS.detect({
    title: "Who do I call?", kind: "Investigate", intro: "Five real-life problems. The office people try first is often the wrong one. Look for clues about who owns it and who runs it, then choose. You only have time for a few checks.", verb: "Check",
    cases: [
      { name: "The crater on Main Street", story: "Your bike nearly vanished into a pothole on Main Street, right in front of city hall. Your neighbor says, “Call the mayor. It’s their street.”", checks: 3,
        art: road(house(20, 100, 110, 62, "#E6D3A8", 26) + txt(75, 60, "CITY HALL", 14) + wins(32, 72, 4, 1, 24) + '<path d="M330 118V60" stroke="#8A96A0" stroke-width="6"/><rect x="304" y="26" width="52" height="42" rx="8" fill="#fff" stroke="#1B1F1D" stroke-width="4"/>' + txt(330, 56, "27", 24) + '<path d="M176 156q26-14 60-6t40 14-34 18-62-4-4-22z" fill="#23282D" stroke="#1B1F1D" stroke-width="2"/>' + at(120, 158, .9, '<circle cx="-22" r="15" fill="none" stroke="#1B1F1D" stroke-width="4"/><circle cx="22" r="15" fill="none" stroke="#1B1F1D" stroke-width="4"/><path d="M-22 0l12-24h20L22 0M-10-24l10 24H-22M0 0l10-24" stroke="#A6321C" stroke-width="4" fill="none"/>')),
        clues: [{ t: "The sign on the pole", key: true, say: "A shield with the number 27. Main Street is also State Highway 27." }, { t: "The city’s online street map", key: true, say: "City streets are blue. This stretch is gray, and the key says “maintained by others.”" }, { t: "The mayor’s page", say: "A phone number, a photo and a list of ribbon cuttings." }, { t: "How deep it is", say: "About the length of your hand. Worth reporting, from the sidewalk." }, { t: "Who else hit it", say: "Two drivers and a scooter this week." }],
        stages: [{ ask: "Who fixes it?", answers: [{ t: "The state transportation department", ok: true, why: "A state highway can run right through downtown and still belong to the state. Many state transportation departments take reports online." }, { t: "The city public works department", why: "The best guess for most streets, but the shield and the gray line say this one isn’t the city’s. They may pass it along, slowly." }, { t: "The county road and bridge office", why: "Counties own about 45 percent of public road miles nationwide, but a state route shield points to the state." }] },
          { ask: "What makes your report useful?", answers: [{ t: "Highway number, nearest cross street, direction of travel and size", ok: true, why: "A crew can drive straight to it. Add a photo only if you can take one safely, off the road." }, { t: "How angry you are and how long people have been complaining", why: "The feeling is fair. But it doesn’t tell a crew where to park the truck." }, { t: "“The big one on Main,” with your name and a request to hurry", why: "There may be six big ones on Main. Give the spot." }] }],
        after: "A handy rule: <strong>who owns it fixes it</strong>. If you guess wrong, ask the person on the phone, “Who should I be talking to?”", src: "Michigan Department of Transportation and the National Association of Counties" },
      { name: "Eight minutes for lunch", story: "At your middle school, the lunch line is so long that some students get about eight minutes to eat. Your friend starts a petition to the city council.", checks: 3,
        art: '<svg viewBox="0 0 480 200" aria-hidden="true"><rect width="480" height="200" fill="#F7F5EF"/><rect y="164" width="480" height="36" fill="#C9D6DE"/><circle cx="60" cy="50" r="28" fill="#fff" stroke="#1B1F1D" stroke-width="4"/><path d="M60 50V32M60 50l12 8" stroke="#1B1F1D" stroke-width="4" stroke-linecap="round"/>' + person(430, 134, .8, { s: SKIN[1], h: "#2F6B50", t: "cap", c: "#2F6B50", m: 1 }) + '<rect x="336" y="104" width="144" height="62" fill="#8FA3B5" stroke="#1B1F1D" stroke-width="2"/><rect x="336" y="92" width="144" height="14" fill="#5A6B78"/>' + txt(408, 144, "LUNCH", 18) + [0, 1, 2, 3, 4].map(function (i) { return person(310 - i * 48, 184, .85, { s: SKIN[(i * 2 + 2) % 6], h: ["#1B1F1D", "#7A4A2A", "#B4531A", "#2B2118", "#17406B"][i], t: ["short", "curl", "short", "curl", "cap"][i], c: CREWC[i + 3], m: i > 2 ? -1 : 0 }, i % 2 ? "carry" : ""); }).join("") + "</svg>",
        clues: [{ t: "Who signs the school calendar", key: true, say: "The school board, elected by voters in the district. The council isn’t on it anywhere." }, { t: "Who sets the bell schedule", key: true, say: "The student handbook says the principal does." }, { t: "The city council agenda", say: "Zoning, a water main and a parade permit. Nothing about schools." }, { t: "Today’s menu", say: "Tacos. Popular. That doesn’t help the line." }, { t: "Your friend’s petition", say: "Forty names already. Good energy, wrong address." }],
        stages: [{ ask: "Where do you start?", answers: [{ t: "With the principal, who can change the schedule", ok: true, why: "Start with the closest person who has the power to fix it. That’s faster, and it’s fair to them." }, { t: "With the city council, since schools are in the city", why: "In most places the schools are run by a separate school board, with its own elections, its own budget and its own meetings. A few cities do run their schools, so check yours." }, { t: "With the school board, since they’re in charge", why: "They are in charge. But they’ll ask whether you talked with the principal, so do that first." }] },
          { ask: "The principal says a second serving line would need more money. Now who?", answers: [{ t: "The school board, during public comment, with your numbers", ok: true, why: "The board votes on the district budget. Forty names and a week of timed lunches will get attention." }, { t: "The governor’s office, since the state helps pay for schools", why: "The state does send money. But the decision about one cafeteria is made in your district." }, { t: "The local news, so that everybody finds out how bad it is", why: "Maybe someday. First give the people who can fix it a fair chance to fix it." }] }],
        after: "Your friend’s petition isn’t wasted. Change the name at the top.", src: "U.S. Census Bureau" },
      { name: "The creek smells like paint", story: "Heron Creek is running milky white behind the storage units. A few small fish float on their sides. It smells sharp, and your eyes sting a little.", checks: 3,
        art: '<svg viewBox="0 0 480 200" aria-hidden="true"><rect width="480" height="200" fill="#DCEBF5"/><rect y="70" width="480" height="130" fill="#9DBB7C"/>' + house(300, 78, 170, 46, "#B8BDC2") + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (310 + i * 40) + '" y="44" width="32" height="34" fill="#B4531A" stroke="#1B1F1D" stroke-width="2"/>'; }).join("") + '<path d="M0 150Q110 120 230 146T480 138" stroke="#fff" stroke-width="50" fill="none"/><path d="M0 150Q110 120 230 146T480 138" stroke="#D9E4E8" stroke-width="42" fill="none"/><circle cx="356" cy="104" r="19" fill="#5A6B78" stroke="#1B1F1D" stroke-width="3"/><circle cx="356" cy="104" r="11" fill="#1B1F1D"/><path d="M356 110q-4 14-10 26" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>' + at(130, 144, 1, '<path d="M-14 0q14-12 28 0-14 12-28 0zM14 0l10-7v14z" fill="#7D8890" stroke="#1B1F1D" stroke-width="2"/>') + at(212, 152, .8, '<path d="M-14 0q14-12 28 0-14 12-28 0zM14 0l10-7v14z" fill="#7D8890" stroke="#1B1F1D" stroke-width="2"/>') + tree(40, 108, 1) + "</svg>",
        clues: [{ t: "Where it’s coming from", key: true, say: "A storm drain pipe behind the units. It’s still pouring out." }, { t: "Your own eyes and throat", key: true, say: "Stinging. That means fumes. Move upwind, away from the water, right now." }, { t: "The kind of fish", say: "Minnows, you think. It doesn’t change who to call." }, { t: "The storage unit office", say: "Closed until Monday." }, { t: "A post online", say: "“It does that sometimes.” Forty likes. No facts." }],
        stages: [{ ask: "What do you do first?", answers: [{ t: "Get everyone away and upwind, then call 911, or have an adult do it", ok: true, why: "It’s flowing now, and it’s making you feel sick. That’s an emergency. Say what you smell and where the pipe is, and don’t touch the water." }, { t: "Scoop some into a jar, so that there is proof before it’s gone", why: "Good instinct, dangerous move. You don’t know what it is. Photos from a distance are proof enough." }, { t: "Email the parks department and ask if this is normal", why: "An email may sit until Monday, and the pipe is running now." }] },
          { ask: "It’s safe now. Who should also hear about it, so that it doesn’t happen again?", answers: [{ t: "The city’s stormwater office or the state environmental agency", ok: true, why: "Storm drains usually run to creeks without any treatment. These offices can trace the pipe and make the owner clean up." }, { t: "The water department that sends your family’s bill each month", why: "A fair guess. In many towns, though, drinking water and storm drains are run by different people." }, { t: "The volunteer group that does the creek cleanup every spring", why: "Tell them to stay away for now. They can’t order anybody to stop." }] }],
        after: "Now you know the test for 911: something dangerous, happening now.", src: "U.S. EPA" },
      { name: "The dark corner", story: "The streetlight at your bus stop has been out for three weeks. It’s pitch dark at 6:45 a.m. Everybody at the stop says that somebody should call the city.", checks: 3,
        art: '<svg viewBox="0 0 480 200" aria-hidden="true"><rect width="480" height="200" fill="#2E3C59"/><rect y="140" width="480" height="60" fill="#3B454E"/><path d="M120 140V34q0-14 16-14h26" stroke="#8A96A0" stroke-width="8" fill="none"/><path d="M152 18h34l-5 12h-24z" fill="#5A6B78" stroke="#F7F5EF" stroke-width="1.500"/><rect x="108" y="86" width="24" height="26" fill="#F7F5EF" stroke="#1B1F1D" stroke-width="2"/><path d="M112 94h16M112 100h16M112 106h10" stroke="#1B1F1D" stroke-width="2"/><path d="M402 140V34q0-14-16-14h-26" stroke="#8A96A0" stroke-width="8" fill="none"/><path d="M336 18h34l-5 12h-24z" fill="#FFD66B"/><path d="M340 30h26l40 110H300z" fill="#FFE9A8" opacity=".35"/><rect x="222" y="66" width="10" height="74" fill="#8A96A0"/><rect x="206" y="50" width="42" height="26" rx="4" fill="#3E7CB1" stroke="#F7F5EF" stroke-width="2"/>' + txt(227, 69, "BUS", 15, "middle", "#fff") + person(188, 176, .8, { s: SKIN[3], h: "#A6321C", t: "cap", c: "#B4531A", m: 0 }) + person(262, 178, .8, { s: SKIN[1], h: "#1B1F1D", t: "short", c: "#5B9BC8", m: -1 }) + "</svg>",
        clues: [{ t: "The tag on the pole", key: true, say: "A metal plate: “Valley Electric 4471-B. Report outages,” and a phone number." }, { t: "The next light down the street", say: "Works fine. So it’s this pole, not the power." }, { t: "The city’s 311 page", key: true, say: "“Streetlights: check the pole. Lights with a utility tag belong to the electric company.”" }, { t: "Who else has reported it", say: "You ask at the stop. Nobody. Everyone thought somebody else had." }, { t: "The bus driver", say: "“I just drive it, my friend.”" }],
        stages: [{ ask: "Who owns this light?", answers: [{ t: "The electric company", ok: true, why: "Many streetlights belong to the utility, even though they stand on a city street. The tag tells you." }, { t: "The city streets department", why: "True in plenty of towns. Here, the tag and the 311 page say otherwise." }, { t: "The bus or school district", why: "They picked the stop, but they don’t own the pole. They might move the stop until it’s fixed, though." }] },
          { ask: "What do you do?", answers: [{ t: "Report the pole number today, and write down the date", ok: true, why: "The pole number is the address. The date lets you follow up politely if it’s still dark in two weeks." }, { t: "Post a photo and tag the mayor, the city and the utility", why: "You’ll get comments. A report with a pole number gets a repair truck." }, { t: "Wait a week, since someone must have reported it by now", why: "That’s what everyone at the stop has been thinking for three weeks." }] }],
        after: "Good citizenship is often this small: being the one person who makes the call.", src: "City of Lakeville, Minnesota, and Kansas City, Missouri" },
      { name: "Music until midnight", story: "A new restaurant has a patio band. On Fridays it plays until midnight, and your little cousin can’t sleep. Your relatives are ready to storm over there.", checks: 3,
        art: '<svg viewBox="0 0 480 200" aria-hidden="true"><rect width="480" height="200" fill="#3A4A6B"/><circle cx="430" cy="34" r="15" fill="#F7F5EF"/>' + house(10, 166, 130, 122, "#7C6A5A") + wins(28, 62, 5, false, 22) + wins(28, 96, 5, true, 22) + house(300, 166, 176, 92, "#C9785A") + '<path d="M294 100h188l-10 18H304z" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/>' + txt(388, 92, "LUNA PATIO", 15, "middle", "#fff") + '<rect y="166" width="480" height="34" fill="#5A6B78"/>' + person(250, 178, .8, { s: SKIN[0], h: "#7A4A2A", t: "curl", c: "#A6321C", m: 1 }, "work") + '<path d="M236 140l-22 18" stroke="#B4531A" stroke-width="9" stroke-linecap="round"/>' + person(300, 180, .8, { s: SKIN[4], h: "#8A96A0", t: "gray", c: "#1F4D3A", m: 1 }, "wave") + '<path d="M190 60v22m0-22l14-4v20M160 96v18m0-18l12-4v16" stroke="#F2B632" stroke-width="4" fill="none"/><circle cx="186" cy="83" r="6" fill="#F2B632"/><circle cx="200" cy="77" r="6" fill="#F2B632"/><circle cx="156" cy="115" r="5" fill="#F2B632"/><circle cx="168" cy="109" r="5" fill="#F2B632"/></svg>',
        clues: [{ t: "The city noise ordinance", key: true, say: "No amplified music outdoors after 11 p.m. on Fridays. The council passed it in 2019." }, { t: "Has anyone talked to the owner?", key: true, say: "No. The owner’s number is on the door." }, { t: "The restaurant’s reviews", say: "Great dumplings. “Wish the band played later!”" }, { t: "The band’s name", say: "The Loud Neighbors. Really." }, { t: "Your cousin’s bedtime", say: "Eight. That’s your family’s rule, not the city’s." }],
        stages: [{ ask: "It’s Tuesday. What’s the best first step?", answers: [{ t: "A calm talk with the owner about the 11 p.m. rule", ok: true, why: "They may not know the rule, or how far the sound carries. Many problems end right here, and you’ll still be neighbors." }, { t: "Call 911 the next time the music goes past eleven", why: "Annoying isn’t an emergency. If it keeps up, use the police nonemergency number or code enforcement." }, { t: "Go straight to court and ask a judge to shut the patio", why: "A court is for when other steps have failed. Nobody has even asked them yet." }] },
          { ask: "Your family thinks that 11 p.m. is too late. The band thinks it’s too early. Who can change the rule?", answers: [{ t: "The city council, which wrote the ordinance", ok: true, why: "That’s the legislative branch: it makes local law. Both sides get to speak before the vote." }, { t: "The police chief, whose officers enforce it", why: "That’s the executive branch. Officers carry out the rule, but they can’t rewrite it." }, { t: "The municipal judge, who hears the tickets", why: "That’s the judicial branch. A judge decides whether someone broke the rule." }] }],
        after: "Make it, carry it out, judge it: three branches, one patio. That’s the idea behind requirement 4a.", src: "National League of Cities" }]
  }));

  // ---------- 6. two cities, two charts ----------
  SS.add("cc-chart", SS.place({
    title: "Who picks whom?", kind: "Build the chart", intro: "Larkfield has a council-manager government. Port Avery has a strong-mayor government. Same jobs, different chains. Put each person where the power to choose them sits, then see what changes.",
    go: "Check the charts",
    slots: [
      { id: "lv", label: "Larkfield: the voters", hint: "They vote for these people", cap: 3 }, { id: "lc", label: "Larkfield: the council", hint: "It hires, and can fire, this person", cap: 2 }, { id: "lm", label: "Larkfield: the city manager", hint: "Hires the people who run departments", cap: 3 },
      { id: "pv", label: "Port Avery: the voters", hint: "They vote for these people", cap: 3 }, { id: "pm", label: "Port Avery: the mayor", hint: "Appoints, often with the council’s okay", cap: 3 },
      { id: "cv", label: "Both cities’ county: the voters", hint: "They vote for these people", cap: 3 }],
    cards: [
      { id: "a1", t: "Council members of Larkfield" }, { id: "a2", t: "City manager", hint: "Trained to run a city day to day" }, { id: "a3", t: "Larkfield police chief" }, { id: "a4", t: "Larkfield library director" },
      { id: "b1", t: "Mayor of Port Avery", hint: "Runs city hall day to day" }, { id: "b2", t: "Council members of Port Avery" }, { id: "b3", t: "Port Avery police chief" }, { id: "b4", t: "Port Avery parks director" },
      { id: "c1", t: "County sheriff" }, { id: "c2", t: "County commissioners" }],
    check: function (a) {
      function all(ids, s) { return ids.every(function (k) { return a[k] === s; }); }
      var out = [], v1 = a.a1 === "lv", v2 = all(["b1", "b2"], "pv");
      out.push({ ok: v1, t: "<strong>Larkfield’s voters:</strong> " + (v1 ? "They elect the council, so the council answers to them. (Some council-manager cities also elect a mayor, who mostly leads meetings.)" : "Somebody has to answer to the voters directly. In every kind of city, that starts with the council.") });
      out.push({ ok: a.a2 === "lc", t: "<strong>The city manager:</strong> " + (a.a2 === "lc" ? "Hired by the council, and the council can let them go. The manager is a professional, not a politician on the ballot." : a.a2 === "lv" ? "Nobody votes for a city manager. The people voters elected do the hiring." : "Follow the name: council-<em>manager</em>. The council needs someone to run things.") });
      out.push({ ok: all(["a3", "a4"], "lm"), t: "<strong>Larkfield’s departments:</strong> " + (all(["a3", "a4"], "lm") ? "The manager picks department heads. A council member who dislikes the chief talks to the manager." : "In this form, one trained person runs all the departments. Who would that be?") });
      out.push({ ok: v2, t: "<strong>Port Avery’s voters:</strong> " + (v2 ? "They choose the mayor and the council separately, a lot like a president and Congress." : "Here, the mayor and the council each get their own election.") });
      out.push({ ok: all(["b3", "b4"], "pm"), t: "<strong>Port Avery’s departments:</strong> " + (all(["b3", "b4"], "pm") ? "The mayor is the boss of city hall and names the department heads." : "There’s no manager in charge here. So who runs city hall?") });
      out.push({ ok: all(["c1", "c2"], "cv"), t: "<strong>The county:</strong> " + (all(["c1", "c2"], "cv") ? "A sheriff is usually elected, not hired. That surprises people, because a city’s police chief is usually picked by the manager or the mayor." : "One of these looks like the police chief’s job, but it usually comes with yard signs and a campaign.") });
      return out;
    },
    sol: { a1: "lv", a2: "lc", a3: "lm", a4: "lm", b1: "pv", b2: "pv", b3: "pm", b4: "pm", c1: "cv", c2: "cv" },
    after: "<p><strong>Think about it:</strong> the library director in Larkfield does a poor job. Whom do you talk to? What about the parks director in Port Avery? Now find out which kind of city, county or town yours is. Many places mix the two.</p>"
  }));

  // ---------- 7. two minutes at the microphone ----------
  var SAY = [
    { id: "who", t: "“Good evening. I’m Wren, a ninth grader. I live near Bell Street.”", s: 8, k: "who" },
    { id: "issue", t: "“I’m here about item 6, the crossing at Bell and Third.”", s: 7, k: "issue" },
    { id: "count", t: "“My patrol counted for five school mornings. An average of 62 students crossed there, and 9 cars a day didn’t stop.”", s: 18, k: "fact" },
    { id: "report", t: "“The city’s own traffic report, page 4, lists it as one of three crossings to fix first.”", s: 14, k: "fact" },
    { id: "all", t: "“Here are eleven more numbers from the report...”", s: 48, k: "flood" },
    { id: "story", t: "“Last month, a car stopped so close to my friend that it touched their backpack. They take the long way now.”", s: 22, k: "story" },
    { id: "story2", t: "“The crossing guard told me they’ve jumped back twice this year.”", s: 14, k: "story" },
    { id: "life", t: "“My family moved here in 2009. Back then the bakery was a shoe store...”", s: 40, k: "ramble" },
    { id: "fair", t: "“I know the light costs $90,000, and some of you want to fix drainage first. That’s fair.”", s: 16, k: "fair" },
    { id: "ask", t: "“Please vote yes tonight on the flashing crosswalk light.”", s: 9, k: "ask" },
    { id: "ask2", t: "“If you can’t fund it tonight, please set a date to decide.”", s: 9, k: "ask" },
    { id: "wish", t: "“So, yeah. Somebody should really do something about all of this.”", s: 9, k: "vague" },
    { id: "rude", t: "“Anyone who votes no doesn’t care about kids.”", s: 8, k: "rude" },
    { id: "rumor", t: "“Everybody says that the mayor’s cousin sells streetlights.”", s: 9, k: "rumor" },
    { id: "thanks", t: "“Thank you for your time.”", s: 4, k: "thanks" }];
  SS.add("cc-comment", SS.place({
    title: "Two minutes at the microphone", kind: "Build a public comment", intro: "Wren has exactly two minutes in front of the city council. You have fifteen cards and room for about half of them. Leave the rest in the tray. More than one speech works.",
    go: "Step up to the microphone",
    slots: [{ id: "o", label: "Opening", hint: "Who are you, and what is this about?", cap: 3 }, { id: "m", label: "Middle", hint: "Why should they care?", cap: 5 }, { id: "e", label: "Ending", hint: "The last thing they’ll hear", cap: 3 }],
    cards: SAY.map(function (c) { return { id: c.id, t: c.t, hint: c.s + " seconds" }; }),
    check: function (a) {
      var on = SAY.filter(function (c) { return a[c.id]; }), T = on.reduce(function (n, c) { return n + c.s; }, 0), out = [];
      function has(k, s) { return on.some(function (c) { return c.k === k && (!s || a[c.id] === s); }); }
      out.push({ ok: T > 0 && T <= 120, t: "<strong>Time: " + T + " seconds.</strong> " + (T > 120 ? "The buzzer cut you off mid-sentence. Which card is taking the most and giving the least?" : T ? "Under two minutes, with room to breathe." : "Silence. Everyone waits.") });
      out.push({ ok: has("who", "o") && has("issue", "o"), t: has("who", "o") && has("issue", "o") ? "<strong>Opening:</strong> they know who you are and which item you mean, so they can turn to the right page." : "<strong>Opening:</strong> a council hears many speakers in one night. Start with your name and the item." });
      out.push({ ok: has("fact"), t: has("fact") ? "<strong>Evidence:</strong> a number you can explain. A council member writes it down." : "<strong>Evidence:</strong> a council member asks, “How often does this happen?” You need at least one solid fact." });
      out.push({ ok: has("story"), t: has("story") ? "<strong>Story:</strong> the room goes quiet. A number tells them how big it is. A person tells them why it matters." : "<strong>Story:</strong> it’s all numbers so far. Who does this happen to?" });
      out.push({ ok: has("ask", "e") && !has("vague"), t: has("ask", "e") && !has("vague") ? "<strong>The ask:</strong> your last words tell them exactly what to do." : "<strong>The ask:</strong> they nod. “What would you like us to do?” Finish with one clear request." });
      if (has("rude") || has("rumor")) out.push({ ok: false, t: "<strong>Fairness:</strong> " + (has("rude") ? "you just told people who disagree that they don’t care about children. They stop listening." : "a reporter asks for proof about the cousin. You have none, and now nobody trusts your numbers either.") });
      if (has("flood") || has("ramble")) out.push({ ok: false, t: "<strong>Focus:</strong> " + (has("flood") ? "eleven numbers in a row, and nobody remembers one. Hand in the full list on paper." : "the history is charming, but the crossing got lost in it.") });
      if (has("fair")) out.push({ ok: true, t: "<strong>Bonus:</strong> you named the other side’s best point. Two people who planned to vote no look up." });
      return out;
    },
    sol: { who: "o", issue: "o", count: "m", story: "m", fair: "m", ask: "e", thanks: "e" },
    after: "<p>That’s who, what, a fact, a person and an ask. It works for a school board, a principal or a troop committee too. Rules differ from place to place: check how to sign up, how long you get, and whether they ask for your address out loud. Talk that last one over with a parent or guardian first.</p>"
  }));

  // ---------- 8. the interview ----------
  function office(o) {
    var s = '<svg viewBox="0 0 480 190" aria-hidden="true"><rect width="480" height="190" fill="#F3EDDD"/><rect y="150" width="480" height="40" fill="#C9B99A"/><rect x="28" y="20" width="150" height="86" fill="#fff" stroke="#1B1F1D" stroke-width="3"/><path d="M36 60Q70 40 100 66T170 54" stroke="#7FB3D6" stroke-width="10" fill="none"/><path d="M36 88h136M70 26v74M130 26v74" stroke="#8A96A0" stroke-width="3"/><circle cx="130" cy="60" r="8" fill="#A6321C"/>';
    s += '<circle cx="424" cy="42" r="24" fill="#fff" stroke="#1B1F1D" stroke-width="3"/><path d="M424 42V' + (o.late ? 58 : 26) + 'M424 42l12 6" stroke="#1B1F1D" stroke-width="4" stroke-linecap="round"/>';
    s += person(340, 158, .95, { s: SKIN[2], h: "#8A96A0", t: "short", c: "#17406B", m: o.m, g: 1 }, o.m > 0 ? "wave" : "") + person(196, 164, .85, { s: SKIN[1], h: "#1B1F1D", t: "hijab", k: "#17406B", c: "#2F6B50", m: 1 }, "carry") + person(136, 164, .95, { s: SKIN[1], h: "#5E3F28", t: "long", c: "#B4531A", m: 1 });
    s += '<rect x="262" y="126" width="180" height="12" rx="3" fill="#7A5530" stroke="#1B1F1D" stroke-width="2"/><path d="M276 138v34M430 138v34" stroke="#7A5530" stroke-width="8"/>';
    if (o.pipe) s += '<rect x="384" y="108" width="44" height="18" rx="3" fill="#8A96A0" stroke="#1B1F1D" stroke-width="2"/><ellipse cx="428" cy="117" rx="5" ry="9" fill="#1B1F1D"/>';
    return s + "</svg>";
  }
  SS.add("cc-interview", SS.decide({
    title: "Twenty minutes with public works", kind: "You decide", intro: "Third Street floods every time it rains hard. You have a 20-minute interview with Renata, who runs the city’s storm drains. You need three things: what’s being done, how young people can help, and a door left open for next time.",
    meters: [{ id: "trust", label: "Trust", start: 35 }, { id: "facts", label: "What you’ve learned", start: 10 }, { id: "min", label: "Time left", start: 20, unit: "minutes", bar: false }],
    rounds: [
      { head: "The day before", art: office({ m: 0 }), text: "Your counselor and your parent or guardian have both said yes. An adult your family trusts is coming along. You have an hour tonight. How do you spend it?", choices: [
        { t: "Read the city’s drainage plan and mark what you don’t understand", set: { facts: 20 }, flag: "plan", say: "Ninety pages. You understand about ten, and now you have much better questions." },
        { t: "Walk Third Street with your adult and photograph the drains", set: { facts: 10, trust: 10 }, flag: "photos", say: "Two drains are packed with leaves. One has a shopping cart next to it. Now you’ve got something to show." },
        { t: "Write twelve questions and number them by importance", set: { facts: 5, min: 3 }, flag: "list", say: "You won’t ask all twelve. But you’ll never sit there wondering what comes next, and that saves time." }] },
      { head: "First question", art: office({ m: 1 }), text: "Renata shakes your hand and sits down. “So, what can I do for you?”", choices: [
        { t: "“How did you end up working on storm drains?”", set: { trust: 25, min: -4 }, say: "They laugh. “I failed plumbing class, if you can believe it.” They’re relaxed now, and four minutes are gone." },
        { t: "“What is the city doing about the flooding on Third Street?”", set: { facts: 15, trust: 5, min: -3 }, say: "Straight to it. “We’re putting in a bigger pipe, in three stages.” You write down stage one: next spring." },
        { t: "“Why hasn’t the city fixed Third Street yet?”", set: { facts: 20, trust: -15, min: -3 }, say: "A fair question with a sharp edge. The answer is honest, about money and an old pipe, but shorter than it might have been." }] },
      { head: "A foggy answer", art: office({ m: 0, pipe: 1 }), text: "“We’re working with our partners to address the capacity issue in a phased way.” You have no idea what that means.", choices: [
        { t: "“Could you explain that the way you’d explain it to my little cousin?”", set: { facts: 20, trust: 5, min: -4 }, say: "Renata picks up a piece of pipe. “This size was fine in 1960. Then everybody paved their parking lots, and rain that used to soak in now runs off.” Now you get it." },
        { t: "Nod, write it down word for word, and look it up tonight", set: { trust: 8, min: -1 }, say: "You save time and avoid an awkward moment. Tonight, though, you’ll have a sentence that you can’t explain to anyone." },
        { t: "“So that means it isn’t funded, right?”", set: { facts: 15, trust: -8, min: -2 }, say: "A gamble. “Stage one is. Stages two and three aren’t.” You got a real fact, and a raised eyebrow." }] },
      { head: "They disagree with you", art: office({ m: -1, pipe: 1 }), text: function (m, f) { return "You say the drains should be cleaned more often. “They’re cleaned on schedule,” says Renata. " + (f.photos ? "You have photos from yesterday in your folder." : "You remember neighbors saying otherwise."); }, choices: [
        { t: "Ask what the schedule is and how they check it", set: { facts: 18, trust: 5, min: -4 }, say: "“Twice a year, and we go by complaints.” They pause. “If nobody reports a clog, we don’t know about it.” That’s the most useful thing you’ve heard today." },
        { t: "Show what you have, and ask what might explain it", set: { facts: 14, trust: 6, min: -4 }, say: function (m, f) { return f.photos ? "Renata leans in. “That one’s ours. That’s bad. Can you send me these?” Evidence, offered politely, beats an argument." : "Without a photo or a date, all you can offer is “people say.” They’re kind about it, and tell you how to report a clog."; } },
        { t: "Let it go and move to the next question on your list", set: { trust: 8, min: -1 }, say: "The mood stays friendly, and you’ve saved a few minutes. You’ll never know who was right." }] },
      { head: "Six minutes, or less", art: office({ m: 0, late: 1 }), text: "Renata checks the clock. You have time for maybe one more big question.", choices: [
        { t: "“What could young people do that would really help?”", set: { facts: 15, trust: 12, min: -4 }, flag: "youth", say: "“Adopt a drain. Clear the leaves off the top, from the curb, with an adult, and never reach inside. Report the clogs you can’t clear.” They write the web address on a card." },
        { t: "“Who decides whether stages two and three get money?”", set: { facts: 20, trust: 5, min: -4 }, flag: "money", say: "“City council, in the September budget vote. Come and speak.” A big answer. It also tells you which meeting to attend." },
        { t: "“Is there anything I should have asked, but didn’t?”", set: { facts: 12, trust: 14, min: -3 }, flag: "missed", say: "They think about it. “Ask who’s upstream.” It turns out that the mall’s parking lot drains straight onto Third Street." }] },
      { head: "One minute left?", art: office({ m: 1, late: 1 }), text: function (m) { return m.min >= 4 ? "You planned well. There’s still time for a short one." : "Your time is nearly up. The next visitor is in the hallway."; }, choices: [
        { t: "Squeeze in the question you haven’t asked yet, about young people or money", set: { facts: 12, min: -4, trust: 0 }, flag: "squeeze", say: function (m, f) { return m.min < 0 ? "Renata answers standing up, one hand on the door. You got it, but you ran over, and the next person is waiting." : f.youth ? "“Council votes in September.” Good to know." : "“Adopt a drain,” they say. “With an adult, from the curb.” You nearly left without it."; } },
        { t: "Say back what you heard, and ask if you got it right", set: { facts: 10, trust: 10, min: -2 }, flag: "back", say: "“Almost. It’s next spring, not next year.” One small fix, and your report will be right." },
        { t: "Thank them and stop right on time", set: { trust: 15, min: -1 }, flag: "ontime", say: "“You can come back any time,” they say. Officials meet plenty of people who run over." }] },
      { head: "That evening", art: office({ m: 1 }), text: "Back home, your notes are a mess of arrows.", choices: [
        { t: "Write up your notes tonight, while you still remember", set: { facts: 15 }, flag: "notes", say: "You find two numbers you couldn’t read. Tonight, you still know what they were." },
        { t: "Write a thank-you note tonight, and do the notes on Saturday", set: { trust: 15 }, flag: "thanks", say: "“Nobody ever writes,” Renata answers. By Saturday, though, the arrows make no sense." }] }],
    end: function (m, f) {
      var asked = f.youth || f.squeeze, over = m.min < 0, n = (m.facts >= 75 ? 1 : 0) + (m.trust >= 65 ? 1 : 0) + (asked ? 1 : 0) - (over ? 1 : 0);
      return { stars: SS.clamp(n, 1, 3), head: n >= 3 ? "You got the story, and an open door." : n === 2 ? "A good interview with one hole in it." : "You’ll want to ask for a second visit.",
        html: "<ul><li>" + (m.facts >= 75 ? "You can explain the problem and the plan to somebody else. Requirement 4c asks for the same thing, after your own real interview." : "You’re still missing pieces. Could you explain it to someone else tonight?") + "</li><li>" + (m.trust >= 65 ? "Renata would gladly see you again." : "You got answers, but not much of a connection.") + "</li><li>" + (asked ? "You asked how young people can help. That one is required." : "You never asked how young people can help. That question is part of the requirement.") + "</li>" + (over ? "<li>You ran over your time. Next time, put your must-ask questions first.</li>" : "") + "</ul>" };
    }
  }));

  // ---------- 9. charity detective ----------
  function table(c, w, x) { return '<svg viewBox="0 0 480 170" aria-hidden="true"><rect width="480" height="170" fill="#EEF1E4"/><rect y="136" width="480" height="34" fill="#C9B99A"/>' + x + '<rect x="250" y="88" width="190" height="52" fill="' + c + '" stroke="#1B1F1D" stroke-width="2"/>' + txt(345, 120, w, 16, "middle", "#fff") + "</svg>"; }
  SS.add("cc-charity", SS.detect({
    title: "Charity detective", kind: "Investigate", intro: "Four groups want your time or your money. Some are great, one is a trap, and one is real but not right for this job. Choose your checks well.", verb: "Check",
    cases: [
      { name: "Maple Street Pantry", story: "A flyer at the library: “Maple Street Pantry. Neighbors feeding neighbors since 2011. Help sort food on Saturdays.” You’ve never heard of it, and it isn’t on any list of famous charities.", checks: 4,
        art: table("#1F4D3A", "Maple Street Pantry", person(296, 104, .85, { s: SKIN[3], h: "#F2B632", t: "hat", c: "#B4531A", m: 1 }, "wave") + person(390, 104, .85, { s: SKIN[0], h: "#7A4A2A", t: "curl", c: "#3E7CB1", m: 1 }) + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (40 + i * 44) + '" y="' + (106 - (i % 2) * 6) + '" width="38" height="' + (34 + (i % 2) * 6) + '" fill="#C49A6C" stroke="#7A5530" stroke-width="2"/><circle cx="' + (52 + i * 44) + '" cy="104" r="7" fill="' + ["#C8453A", "#8DB56A", "#F2B632", "#C8453A"][i] + '"/><circle cx="' + (66 + i * 44) + '" cy="102" r="7" fill="#D98C3F"/>'; }).join("")),
        clues: [{ t: "The IRS search tool", key: true, say: "Listed. Same name, same city, and gifts are tax deductible." }, { t: "Its age rule for volunteers", key: true, say: "Ages 12 and up with an adult. Two staff members on every shift." }, { t: "Its yearly report", say: "One page. Most of the money buys food, and there’s one paid manager." }, { t: "How famous it is", say: "Not at all. Small local groups rarely get national ratings." }, { t: "The look of its website", say: "Like something from 2005. The hours are right, though." }, { t: "The pantry’s logo", say: "A fork and a table. Fine." }],
        stages: [{ ask: "What’s your verdict?", answers: [{ t: "A good choice to contact, with my counselor’s and guardian’s okay", ok: true, why: "It’s real, it’s clear about its work, and it takes volunteers your age. Small and plain isn’t a warning sign." }, { t: "Skip it, because a real charity would have a rating somewhere", why: "Rating groups can’t cover every small charity. No rating means that you check it yourself." }, { t: "Skip it, because one paid manager means it isn’t really a charity", why: "Charities may pay their staff. The question is how much of the money goes to the work." }] }], src: "IRS and FTC" },
      { name: "A call at dinnertime", story: "“Hi! This is the Rainbow Kids Hope Fund for sick children. You pledged $50 last year, and tonight every gift is doubled. Can I count on you?” Your older cousin, Mika, reaches for their wallet.", checks: 4,
        art: table("#7C3B2A", "Dinner", person(70, 142, 1, { s: SKIN[4], h: "#5E3F28", t: "short", c: "#7B5EA7", m: 0, g: 1 }, "wave") + person(150, 142, .9, { s: SKIN[4], h: "#2B2118", t: "curl", c: "#2F6B50", m: -1 }) + '<rect x="86" y="50" width="14" height="24" rx="3" fill="#1B1F1D"/><path d="M106 46q10 12 0 26M114 40q16 18 0 38" stroke="#A6321C" stroke-width="3" fill="none"/><ellipse cx="300" cy="84" rx="26" ry="7" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><ellipse cx="380" cy="84" rx="26" ry="7" fill="#fff" stroke="#1B1F1D" stroke-width="2"/>'),
        clues: [{ t: "“How can I pay?”", key: true, say: "“Gift cards are quickest. Just read me the numbers off the back.”" }, { t: "“Can we call you back tomorrow?”", key: true, say: "“The match ends at midnight. Those kids can’t wait.”" }, { t: "Last year’s bank records", key: true, say: "No such gift. Mika never pledged anything." }, { t: "The caller ID", say: "A local number. But caller ID can be faked." }, { t: "The caller’s voice", say: "Warm and friendly. Good at this." }, { t: "The cause: sick children", say: "As good as it gets. That’s why it was chosen." }],
        stages: [{ ask: "What do you tell Mika?", answers: [{ t: "“Hang up. It’s a scam: the rush, the gift cards and a pledge you never made.”", ok: true, why: "Three classic signs. If you want to help sick children, look up a charity yourselves and give on its own site." }, { t: "“Give a smaller amount, just in case they’re real.”", why: "Read out the numbers on a gift card and the money is gone. A real charity will still take your gift next week." }, { t: "“Ask for their website first, and if it looks good, then pay.”", why: "Anyone can build a nice website in an afternoon, with a name that sounds like a famous charity’s." }] },
          { ask: "What helps the next family they call?", answers: [{ t: "Reporting it to the FTC and to your state’s charity office", ok: true, why: "Reports help investigators spot patterns. It’s ReportFraud.ftc.gov, and it’s free." }, { t: "Calling back and telling them exactly what you think of them", why: "Satisfying, but it tells them that your number works." }, { t: "Nothing, since nobody lost any money this time", why: "Somebody else on their list might. Reporting takes five minutes." }] }], src: "FTC: Before Giving to a Charity" },
      { name: "Jolly Bear Toy Drive", story: "A big box at the mall, a jingle on the radio, and a famous mascot. “Jolly Bear brought joy to 40,000 children!” Your patrol wants to spend its eight hours collecting for it.", checks: 4,
        art: table("#17406B", "Jolly Bear", '<rect x="60" y="66" width="120" height="74" fill="#F2B632" stroke="#1B1F1D" stroke-width="2"/>' + txt(120, 108, "TOYS", 22) + '<circle cx="92" cy="56" r="14" fill="#A97F54" stroke="#1B1F1D" stroke-width="2"/><circle cx="81" cy="44" r="6" fill="#A97F54" stroke="#1B1F1D" stroke-width="2"/><circle cx="103" cy="44" r="6" fill="#A97F54" stroke="#1B1F1D" stroke-width="2"/><rect x="130" y="42" width="24" height="24" fill="#C8453A" stroke="#1B1F1D" stroke-width="2"/>' + person(345, 104, .85, { s: SKIN[1], h: "#A6321C", t: "cap", c: "#F2B632", m: 1 }, "wave")),
        clues: [{ t: "The IRS search tool", say: "Listed. It’s a real charity." }, { t: "Where the cash went last year", key: true, say: "Of each dollar, 21 cents went to programs. Most of the rest paid for ads and fundraising companies." }, { t: "What “40,000 children” means", key: true, say: "They counted every sticker sheet and coupon they mailed." }, { t: "Its reviews from local agencies", key: true, say: "“We got two boxes, in February, mostly broken.”" }, { t: "The mascot", say: "A bear in a scarf. Very huggable." }, { t: "The radio jingle", say: "Now it’s stuck in your head. Sorry." }],
        stages: [{ ask: "What’s fair to say?", answers: [{ t: "It’s a real charity, but very little of the money reaches children", ok: true, why: "Being registered means that it’s legal. It doesn’t mean that it does a good job. You have to look at both." }, { t: "It’s a scam, and we should warn everyone at the mall", why: "Careful. It’s registered, and some toys do arrive. Calling it a scam goes further than your evidence." }, { t: "It’s fine, since the IRS lists it and 40,000 is a lot of children", why: "Look at how they counted. The IRS checks that it’s a charity, not how good it is." }] },
          { ask: "Your patrol still wants to do something with toys. What now?", answers: [{ t: "Ask the local children’s shelter what it really needs, and when", ok: true, why: "Asking first beats guessing. They might say, “Socks. Gift cards for teens. In March, when nobody gives.”" }, { t: "Collect for Jolly Bear anyway, because the box is already there", why: "Easy isn’t the same as useful. Your eight hours are worth more than that." }, { t: "Give up on toys, since you can’t trust any charity", why: "One poor example isn’t all of them. You just learned how to check." }] }], src: "FTC: Before Giving to a Charity" },
      { name: "Ridgeline Trail Crew", story: "Ridgeline Trail Crew builds and repairs trails. You love hiking, and your counselor hiked with them for years. You’ve got four weekends left to do eight hours.", checks: 3,
        art: table("#2F6B50", "Ridgeline Trail Crew", tree(40, 138, 1.4) + tree(110, 138, 1.1) + '<path d="M150 140Q190 110 230 116" stroke="#E6DFCB" stroke-width="14" fill="none"/>' + person(180, 138, .9, { s: SKIN[5], h: "#1F4D3A", t: "hat", c: "#A6321C", m: 1 }, "work") + '<path d="M196 100l16 36M190 104q8-10 18-6" stroke="#7A5530" stroke-width="5" stroke-linecap="round" fill="none"/>'),
        clues: [{ t: "The IRS search tool", say: "Listed, with a clear yearly report." }, { t: "The volunteer page", key: true, say: "“Trail crew: age 16 and up. Power tools in use.” You’re 13." }, { t: "The calendar", key: true, say: "The next workday is in seven weeks." }, { t: "Its photos", say: "Mountains, mud and grins. You want to go." }, { t: "Your counselor’s opinion", say: "“Best people I know.”" }],
        stages: [{ ask: "What’s the smart move?", answers: [{ t: "Call and ask what a 13-year-old can do for them this month", ok: true, why: "Rules on a web page are often about one job. They may need seedlings potted, maps folded or a trail count. If not, you’ve lost five minutes, not a month." }, { t: "Show up on the workday and hope they won’t ask your age", why: "The age limit is there because of chain saws. And a Scout is trustworthy." }, { t: "Do eight hours with your troop instead and count those", why: "The hours need to be for the charity you picked and studied. Troop projects are good, but they don’t fit here." }] },
          { ask: "They say, “Sorry, nothing this month.” What about your badge?", answers: [{ t: "Go back to your list of three, and check with your counselor", ok: true, why: "That’s why requirement 7a asks for three. Keep the trail crew for the year you turn 16." }, { t: "Wait the seven weeks, because you already did the research", why: "You could. But you’re 13, and the crew takes 16-year-olds. Seven weeks won’t fix that." }, { t: "Count the time that you spent researching as part of the eight hours", why: "The eight hours are for volunteering. Research is its own part of the requirement." }] }],
        after: "Before you spend a Saturday, always ask three things: Do you take people my age? When do you need help? What should I wear and bring?", src: "Requirement 7" }]
  }));

  // ---------- 10. the presentation ----------
  SS.add("cc-show", SS.pack({
    title: "Seven minutes on your town", kind: "Plan it, then present it", intro: "Saturday night, twenty people, and one projector that you don’t trust. You have seven minutes to talk and nine hours to prepare. Choose what goes in, then face the audience.",
    note: "Your own presentation has no set length. Ask your counselor how long is right.",
    limits: [{ id: "m", label: "Talking time", max: 7, unit: "minutes" }, { id: "h", label: "Hours to prepare", max: 9, unit: "hours" }], go: "Give the presentation",
    items: [
      { id: "found", t: "How the town began, and who lived here first", hint: "Including the Native nation whose homeland this is, and where its people live today", uses: { m: 1.5, h: 2 } },
      { id: "dates", t: "A timeline of 30 dates", hint: "Every year that something happened", uses: { m: 2.5, h: 1.5 }, dud: "Nobody can remember 30 dates. Three with a story behind them would do more." },
      { id: "voices", t: "Three neighbors tell how they came here", hint: "Short quotes, used with permission", uses: { m: 1.5, h: 2 } },
      { id: "food", t: "One slide: “We have lots of cultures!”", hint: "Flags and clip art", uses: { m: 0.5, h: 0.5 }, dud: "Flags don’t tell anyone about the people who live here. Ask them." },
      { id: "places", t: "Where people gather", hint: "The park at sunset, the barbershop, the Friday market", uses: { m: 1, h: 1 } },
      { id: "list", t: "Every restaurant in town", hint: "All 44, with ratings", uses: { m: 2, h: 1.5 }, dud: "That’s a directory, not a presentation." },
      { id: "hard", t: "One real challenge, and who is working on it", hint: "Bus service ends at 6 p.m., so night workers walk", uses: { m: 1.5, h: 1.5 } },
      { id: "gripe", t: "Everything that’s wrong with this place", hint: "A list of nine problems", uses: { m: 2, h: 0.5 }, dud: "Nine problems and no way forward leaves people feeling worse. One challenge, explained well, gets them talking." },
      { id: "src", t: "Library archive visit and a source list", hint: "One last slide, no talking time", uses: { h: 1 } },
      { id: "print", t: "Paper copies of your five best pictures", hint: "In case of trouble", uses: { h: 0.5 } },
      { id: "move", t: "Spinning transitions and sound effects", hint: "Whoosh", uses: { m: 0.5, h: 1.5 }, dud: "Whoosh. Whoosh. By slide four, people are laughing at the wrong moments." },
      { id: "run", t: "One practice run out loud, with a clock", hint: "For a friend or a relative", uses: { h: 1 } },
      { id: "ask", t: "A question that gets the audience talking", hint: "“Where do you go when you need to be around people?”", uses: { m: 1 } }],
    events: [
      { t: "You press Start. The projector blinks twice and dies.", need: ["print"], ok: "You hold up the first photo and pass the rest around. People lean in. It’s better this way.", bad: "You describe the pictures from memory for a while. “Imagine a bridge...”" },
      { t: "An older neighbor asks, “Who was living here before the railroad came?”", need: ["found"], ok: "You name the nation, how they used the river, and where the tribal government is today. They’re not only in the past tense.", bad: "You start with the railroad. That leaves out most of the story, and the people." },
      { t: "Someone in the back says, “My family came three years ago. Are we part of this story?”", need: ["voices"], ok: "“Yes,” you say, and read a quote from a neighbor who came the same year. They smile.", bad: "You look at your slides. Everybody in them has been here for a hundred years." },
      { t: "A visitor asks, “I’m new. Where should I go on a Friday night?”", need: ["places"], ok: "The market, you say, and three people add their own favorites.", bad: "You suggest a web search. The room could have told them, and so could you." },
      { t: "“It sounds perfect. Is it?” asks your counselor.", need: ["hard"], ok: "You explain the bus problem, who it hurts and who’s working on it. It’s honest, and it isn’t a rant.", bad: "You say yes. Two people who walk home from work at night look at each other." },
      { t: "“Are you sure the bridge opened in 1911?”", need: ["src"], ok: "You turn to your source list: the county archive, and the date on the bridge itself.", bad: "“I think I read it somewhere.” Now people wonder about the rest." },
      { t: "The timekeeper holds up a card: one minute left.", need: ["run"], ok: "You’re already on your last page, because you timed it at home.", bad: "You still have half your talk left. You read very fast, and it shows." }]
  }));
})();
