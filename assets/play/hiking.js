// needs: think.js
/* Activities for Hiking. Speeds, energy, soreness and costs in these games are made up so that the choices matter. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D", GREEN = "#1F4D3A";
  var SKIN = ["#F2C9A5", "#C98F62", "#8A5A3B", "#E0AC7E", "#6B432B"], HAIR = ["#2A1B14", "#5B3A1E", "#15100E", "#8C4F22", "#3A2A20"], SHIRT = ["#C8453A", "#17406B", "#F2B632", "#5B3A8E", "#B4531A"], PACK = ["#1F4D3A", "#A6321C", "#17406B", "#7A5A3B", "#2F6B50"];
  function n1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size) { var z = size || 15, w = s.length * z * 0.55 + 14; return '<rect x="' + n1(x - w / 2) + '" y="' + n1(y - z - 1) + '" width="' + n1(w) + '" height="' + (z + 9) + '" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + txt(x, y + 2, s, z); }
  function limb(d, col, w) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function g(x, y, s, inner, flip) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + (flip ? -s : s) + " " + s + ')">' + inner + "</g>"; }
  function clock(min) { var H = Math.floor(min / 60), m = Math.round(min % 60); if (m === 60) { H++; m = 0; } return ((H + 11) % 12 + 1) + ":" + (m < 10 ? "0" : "") + m + (H % 24 < 12 ? " AM" : " PM"); }
  function who(i) { return { s: SKIN[i % 5], h: HAIR[(i * 2 + 1) % 5], c: SHIRT[i % 5], p: PACK[(i * 3 + 1) % 5], hat: i % 3 === 0, t: ["short", "tail", "locs", "bun", "cover"][i % 5] }; }
  /* hair seen from the side: a tail or braid, locs, a bun, a head covering, or short. cx, cy is the middle of a face about 9 across */
  function hair(o, cx, cy) {
    var t = o.t || "short", s = "", d = function (a) { return '<g transform="translate(' + cx + " " + cy + ')">' + a + "</g>"; };
    if (t === "cover") return d('<path d="M7 -8Q-1 -13 -8 -8Q-12 -2 -10 7L-12 13L4 12Q3 9 1 7Q-1 1 1 -4Q3 -7 7 -8z" fill="' + (o.k || "#5B3A8E") + '"/>');
    if (t === "tail") s = '<path d="M-8 1Q-13 4 -12 14" stroke="' + o.h + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (t === "bun") s = '<circle cx="-9" cy="-7" r="4.500" fill="' + o.h + '"/>';
    if (t === "locs") s = '<path d="M-8 -1L-10 11M-5 0L-6 12M-2 1L-3 11" stroke="' + o.h + '" stroke-width="2.600" fill="none" stroke-linecap="round"/>';
    return d(s + '<path d="M-9 1A9 9 0 0 1 8 -4Q2 -5 -2 -3Q-4 2 -5 7A9 9 0 0 1 -9 1z" fill="' + o.h + '"/>');
  }
  /* side view, facing right, feet at y = 0, about 66 tall. t swings the legs */
  function hiker(o, t, still) {
    var a = still ? 3 : Math.sin(t || 0) * 11, b = still ? 0 : Math.cos(t || 0) * 4;
    return limb("M-1 -27L" + n1(-a * .6) + " -14L" + n1(-a - 1) + " -2", "#3A4A57", 7) + limb("M1 -27L" + n1(a * .6 + 3) + " -14L" + n1(a) + " -2", "#4C5F6E", 7) +
      limb("M" + n1(-a - 2) + " -2h6", "#5E3F28", 5) + limb("M" + n1(a - 1) + " -2h6", "#5E3F28", 5) +
      '<rect x="-19" y="-51" width="13" height="25" rx="6" fill="' + o.p + '"/><rect x="-18" y="-39" width="10" height="9" rx="3" fill="#fff" opacity=".3"/><rect x="-9" y="-50" width="18" height="26" rx="8" fill="' + o.c + '"/>' +
      limb("M3 -45L" + n1(9 + b) + " -36L" + n1(15 + b) + " -34", o.s, 6) + limb("M-3 -49L3 -30", INK, 1.6) +
      '<circle cx="2" cy="-60" r="9" fill="' + o.s + '"/>' + hair(o, 2, -60) + '<circle cx="6.500" cy="-60" r="1.400" fill="' + INK + '"/>' +
      (o.hat && o.t !== "cover" && o.t !== "bun" ? '<path d="M-8 -64Q2 -76 11 -65l7 2.500q-14 2-26 1.500z" fill="#A97F54"/>' : "");
  }
  function meter(label, v, note) { v = Math.round(SS.clamp(v, 0, 100)); return h("div.pl-meter", h("span", label + (note ? ": " + note : "")), h("div.pl-mbar", { role: "img", "aria-label": label + " " + v + " out of 100" }, h("i", { style: { width: v + "%" }, "class": v < 35 ? "low" : "" }))); }
  function stat(label, v) { return h("div.pl-meter.num", h("span", label), h("b", v)); }
  function checks(list) { return h("ul.pl-checks", list.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), { html: x.t }); })); }
  function press(host, re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); return !!b; }

  // ---------- 1. walk the twenty ----------
  var EL = [600, 740, 900, 780, 700, 950, 1250, 1500, 1400, 1800, 1720], SUNSET = 18 * 60 + 30;
  var PLACE = ["Trailhead", "Oak hill", "Creek bridge", "Halfway bench", "Windy Gap", "Kettle Pond", "Windy Gap", "Halfway bench", "Creek bridge", "Oak hill", "Trailhead"], WATER = { 2: 1, 5: 1, 8: 1 };
  var PACES = { easy: { t: "Easy", hint: "You could sing", mph: 2.6, c: 4.9, g: .9, rub: 4.4, q: .5 }, steady: { t: "Steady", hint: "You can chat", mph: 3, c: 5.9, g: 1.2, rub: 5.7, q: .6 }, fast: { t: "Fast", hint: "A few words at a time", mph: 3.7, c: 9.8, g: 2.3, rub: 9, q: .85 } };
  var DAYS = [
    { id: "cool", name: "Cool and clear", text: "52°F at dawn, light wind, dry trail." },
    { id: "warm", name: "Warm and still", text: "Heading for 81°F by midday, with not much shade on the climbs. You’ll sweat, and so will your feet." },
    { id: "wet", name: "Morning showers", text: "Rain from about mile 4 to mile 8, then clearing. Wet brush hangs over the trail." }
  ];
  function elAt(m) { m = m > 10 ? 20 - m : m; var i = Math.min(9, Math.floor(m)); return EL[i] + (EL[i + 1] - EL[i]) * (m - i); }
  function rise(leg) { var up = 0, dn = 0, k; for (k = 0; k < 2; k++) { var d = elAt(leg * 2 + k + 1) - elAt(leg * 2 + k); if (d > 0) up += d; else dn -= d; } return { up: up, dn: dn }; }
  function newDay(day, start, turn) { return { day: day, start: start, turn: turn, now: start, at: 0, back: false, en: 100, w: 3, rub: 0, wet: 0, tape: 0, snacks: 5, lunch: 1, dry: -9, blister: false, walked: 0, dead: false }; }
  var STOP = {
    rest: { t: "Sit down, legs up", hint: "10 min", min: 10, can: function () { return true; }, run: function (s) { s.en += 7; } },
    snack: { t: "Eat a salty snack", hint: "5 min, or free while you do something else", min: 5, can: function (s) { return s.snacks > 0; }, run: function (s) { s.snacks--; s.en += 6; } },
    socks: { t: "Shoes off, dry feet, dry socks", hint: "10 min", min: 10, can: function (s) { return s.at - s.dry >= 2; }, run: function (s) { s.wet = 0; s.dry = s.at; } },
    tape: { t: "Tape the warm spot", hint: "5 min", min: 5, can: function (s) { return s.rub >= 22 && !s.tape && !s.blister; }, run: function (s) { s.tape = 1; s.rub *= .5; } },
    fill: { t: "Fill and treat water", hint: "10 min", min: 10, can: function (s) { return WATER[s.at] && s.w < 2.9; }, run: function (s) { s.w = 3; } },
    lunch: { t: "Eat your one meal", hint: "30 min", min: 30, can: function (s) { return s.lunch && s.walked >= 4; }, run: function (s) { s.lunch = 0; s.en += 19; } }
  };
  function mins(acts) { var m = 0; acts.forEach(function (a) { m += STOP[a].min; }); return m - (acts.indexOf("snack") >= 0 && acts.length > 1 ? 5 : 0); }
  function doStop(s, acts) { acts = acts.filter(function (a) { return STOP[a].can(s); }); s.now += mins(acts); acts.forEach(function (a) { STOP[a].run(s); }); s.en = Math.min(100, s.en); }
  function walk(s, pace) {
    var P = PACES[pace], r = rise(s.at), hot = s.day === "warm" && s.now > 660 && s.now < 1000, rain = s.day === "wet" && (s.at === 2 || s.at === 3), slow = (s.en < 30 ? .78 : 1) * (s.blister ? .75 : 1);
    s.now += 120 / (P.mph * slow) + r.up / 2000 * 60;
    s.wet = Math.min(1.4, s.wet + (rain ? .7 : s.day === "warm" ? .34 : .24));
    var q = P.q * (hot ? 1.4 : 1), dry = s.w < q; s.w = Math.max(0, s.w - q);
    s.en -= (P.c * 2 + r.up / 100 * P.g) * (hot ? 1.14 : 1) * (dry ? 1.5 : 1) * (s.blister ? 1.2 : 1);
    s.rub += (P.rub + r.dn / 100 * .9) * (1 + s.wet) * (s.tape ? .6 : 1);
    if (s.rub >= 70) s.blister = true;
    s.at++; s.walked += 2; if (s.en <= 0) { s.en = 0; s.dead = true; } return { dry: dry, hot: hot, rain: rain };
  }
  function grade(s) {
    if (s.dead) return { n: 1, head: "Legs empty at mile " + s.walked + ".", t: "You had nothing left, so you sat down, put on a layer and called your adult leader, who walked in to meet you. That’s what a plan with a contact is for. Next time, spend less early on." };
    var dark = s.now > SUNSET, late = dark ? "You came in at " + clock(s.now) + ", after sunset at " + clock(SUNSET) + ", by headlamp. " : "Back at " + clock(s.now) + ", with daylight to spare. ";
    if (s.walked < 20) return { n: s.walked >= 12 && !dark ? 2 : 1, head: s.walked + " miles, and home safe.", t: late + (s.walked >= 12 ? "You read the clock and your body, and turned around. Nobody fails a badge by coming home. The twenty can happen another day." : "A short day. Turning back is always allowed, but what in your plan made you need to so early?") };
    var miss = (dark ? 1 : 0) + (s.blister ? 1 : 0) + (s.en < 10 ? 1 : 0);
    return { n: miss ? miss > 1 ? 1 : 2 : 3, head: miss ? "Twenty miles, and you paid for it." : "Twenty miles, in good shape.", t: late + (s.blister ? "A blister cost you speed and made the last miles sore. Where was the first warm spot, and what did you do about it? " : "No blisters. ") + (s.en < 10 ? "Your legs were empty by the end." : "Your legs still had something left.") };
  }
  SS.add("hi-twenty", SS.custom({
    title: "Walk the twenty", kind: "Simulation", intro: "Ten miles out to Kettle Pond, ten miles back, and sunset is at 6:30 PM. Pick your pace, your stops and what you do with your feet. Early choices show up late.",
    note: "The speeds and energy numbers are made up for the game. What’s real: pace yourself, look after your feet before they hurt, and know when to turn around.",
    mount: function (body, api) {
      var s = null, plays = api._n || 0, day = DAYS[plays % 3], pace = "steady", acts = {}, top = h("div.pl-meters"), pic = SS.svg(""), stage = h("div.pl-stage", { tabindex: "-1" }), set = { start: 0, turn: 0 }, T = 0;
      api._n = plays + 1;
      function X(m) { return 26 + m * 21.4; } function Y(e) { return 236 - (e - 600) / 1200 * 118; }
      function draw(m) {
        var now = s ? s.now : 450, f = SS.clamp((now - 420) / (SUNSET - 420), 0, 1), k, p = "M26 256", done = "M26 256", dusk = now > SUNSET - 40, night = now > SUNSET + 15;
        for (k = 0; k <= 20; k += .5) { p += "L" + n1(X(k)) + " " + n1(Y(elAt(k))); if (k <= m) done += "L" + n1(X(k)) + " " + n1(Y(elAt(k))); }
        var ink = night ? "#fff" : INK, o = '<svg viewBox="0 0 480 300" role="img" aria-label="Side view of the 20 mile route. You are at mile ' + n1(m) + '. It is ' + clock(now) + '."><rect width="480" height="300" fill="' + (night ? "#1B2A44" : dusk ? "#F7CFA0" : "#DCEBF5") + '"/>';
        if (!night) o += '<circle cx="' + n1(30 + f * 420) + '" cy="' + n1(78 - Math.sin(f * Math.PI) * 46) + '" r="15" fill="#F2B632"/>'; else o += '<path d="M420 24a14 14 0 1 0 14 20a12 12 0 0 1-14-20z" fill="#F7F5EF"/>';
        if (s && s.day === "wet" && m >= 3 && m <= 8) o += '<path d="M150 40q8-18 26-10q12-16 28 0q20-2 18 14h-74z" fill="#7D8FA3"/><path d="M160 54l-5 14M178 54l-5 14M196 54l-5 14M212 54l-5 14" stroke="#3E7CB1" stroke-width="3" stroke-linecap="round"/>';
        o += '<path d="' + p + 'L454 256z" fill="#A9CB8F" stroke="#56683B" stroke-width="3"/>' + (m > 0 ? '<path d="' + done + "L" + n1(X(m)) + ' 256z" fill="#2F6B50"/>' : "");
        o += '<rect y="256" width="480" height="44" fill="#F7F5EF"/>'; for (k = 0; k <= 20; k += 4) o += '<path d="M' + X(k) + ' 254v8" stroke="' + INK + '" stroke-width="2"/>' + txt(X(k), 280, k, 16);
        o += txt(470, 297, "miles walked", 14, "end", INK, 600);
        [4, 10, 16].forEach(function (z) { o += '<path d="M' + X(z) + " " + (Y(elAt(z)) + 8) + 'q-9 14 0 18q9-4 0-18z" fill="#3E7CB1" stroke="#fff" stroke-width="1.500"/>'; });
        o += txt(X(10), Y(1800) - (Math.abs(m - 10) < 2.5 ? 60 : 12), "Kettle Pond", 15, "middle", ink) + g(X(m), Y(elAt(m)) + 2, .72, hiker(who(2), m * 5, false), m > 10);
        pic.innerHTML = o + "</svg>";
      }
      function bars() {
        SS.clear(top); if (!s) return; var left = SUNSET - s.now;
        top.appendChild(meter("Legs", s.en)); top.appendChild(meter("Feet", 100 - s.rub, s.blister ? "blister" : null)); top.appendChild(stat("Water", n1(s.w) + " qt")); top.appendChild(stat("Clock", clock(s.now)));
        top.appendChild(stat(left >= 0 ? "Daylight left" : "Dark for", Math.floor(Math.abs(left) / 60) + " h " + Math.round(Math.abs(left) % 60) + " m"));
      }
      function setup() {
        SS.clear(stage); s = null; bars(); draw(0);
        stage.appendChild(h("p.pl-nodeh", "Today: " + day.name)); stage.appendChild(h("p.pl-story", day.text + " You carry 3 quarts, five snacks, lunch, a spare pair of socks, tape and a headlamp. Drops on the map mark water you can treat."));
        function group(label, key, opts) {
          var box = h("div.pl-choices"); opts.forEach(function (o) { box.appendChild(h("button.pl-choice", { type: "button", "aria-pressed": "false", onclick: function () { set[key] = o[1]; [].forEach.call(box.children, function (b) { b.classList.remove("chosen"); b.setAttribute("aria-pressed", "false"); }); this.classList.add("chosen"); this.setAttribute("aria-pressed", "true"); go.disabled = !(set.start && set.turn); } }, o[0])); });
          stage.appendChild(h("p.pl-q", label)); stage.appendChild(box);
        }
        var go = SS.btn("Start walking", function () { s = newDay(day.id, set.start, set.turn); stop("Fresh legs, cool air. The first miles feel easy, and that’s the trap."); stage.focus({ preventScroll: true }); }); go.disabled = true;
        group("When do you leave the trailhead?", "start", [["7:00 AM. Up in the dark, walking at first light", 420], ["8:30 AM. A real breakfast first", 510], ["10:00 AM. Everyone gets to sleep in", 600]]);
        group("If you aren’t at the pond by this time, you turn around wherever you are.", "turn", [["Noon", 720], ["1:15 PM", 795], ["3:00 PM", 900]]); stage.appendChild(h("p.pl-actions", go));
      }
      function feel() {
        var l = []; if (s.blister) l.push("There’s a blister on your heel now. Pad around it and don’t pop it. Every step costs more."); else if (s.rub >= 45) l.push("Your heel is sore and hot. This is the last call before a blister."); else if (s.rub >= 22 && !s.tape) l.push("One heel feels warm. It doesn’t hurt. It’s easy to ignore.");
        if (s.wet >= .7) l.push("Your socks are damp and your toes slide a little."); if (s.w < .7) l.push("Your bottles are nearly empty."); if (s.en < 30) l.push("Your legs are heavy, and you’re slowing down whether you like it or not."); else if (s.en < 55) l.push("You feel the climb in your legs.");
        return l.length ? l.join(" ") : "Breathing easy. Nothing hurts.";
      }
      function stop(news) {
        acts = {}; bars(); draw(s.at * 2); SS.clear(stage);
        if (s.dead || s.at === 10) return end();
        stage.appendChild(h("p.pl-nodeh", "Mile " + s.walked + ": " + (s.back ? PLACE[s.at] + ", heading home" : PLACE[s.at]))); stage.appendChild(h("p.pl-story", { html: (news ? news + " " : "") + "<strong>What you notice:</strong> " + feel() }));
        if (!s.back && s.at > 0 && s.at < 5 && s.now >= s.turn - 40) stage.appendChild(h("p.pl-fb.info", "It’s " + clock(s.now) + ". You said you’d turn around at " + clock(s.turn) + ", and the pond is " + (10 - s.walked) + " miles ahead. What did you make that promise for?"));
        var tot = h("p.pl-count", { "aria-live": "polite" });
        function sum() { var m = mins(Object.keys(acts).filter(function (k) { return acts[k]; })); tot.textContent = m ? "This stop takes " + m + " minutes." : "You’re not stopping here."; }
        stage.appendChild(h("p.pl-q", "What do you do at this stop? Pick any, or none."));
        stage.appendChild(h("div.pl-shelf", Object.keys(STOP).filter(function (k) { return STOP[k].can(s) && (s.at > 0 || k !== "rest" && k !== "snack" && k !== "socks"); }).map(function (k) {
          var b = h("button.pl-item", { type: "button", "aria-pressed": "false", "data-a": k, onclick: function () { acts[k] = !acts[k]; b.setAttribute("aria-pressed", acts[k] ? "true" : "false"); sum(); } }, h("strong", STOP[k].t), h("span.pl-cost", STOP[k].hint + (k === "snack" ? ", " + s.snacks + " left" : ""))); return b;
        })));
        if (s.at === 0) { stage.lastChild.remove(); stage.lastChild.remove(); } else stage.appendChild(tot); sum();
        var r = rise(s.at); stage.appendChild(h("p.pl-q", "Pace for the next 2 miles (" + Math.round(r.up) + " feet up, " + Math.round(r.dn) + " feet down)"));
        stage.appendChild(h("div.pl-choices", Object.keys(PACES).map(function (k) { return h("button.pl-choice", { type: "button", "data-p": k, onclick: function () { go(k); } }, "Walk " + PACES[k].t.toLowerCase() + ". " + PACES[k].hint + "."); })));
        if (!s.back && s.at > 0 && s.at < 5) stage.appendChild(h("p.pl-actions", SS.btn("Turn around here", function () { turn(); }, "btn-outline")));
      }
      function turn() { doStop(s, Object.keys(acts).filter(function (k) { return acts[k]; })); s.back = true; s.at = 10 - s.at; stop("You turn around. The trail looks different this way."); stage.focus({ preventScroll: true }); }
      function go(k) {
        pace = k; doStop(s, Object.keys(acts).filter(function (a) { return acts[a]; })); var m0 = s.at * 2, r = walk(s, k), m1 = s.at * 2; if (s.at === 5) s.back = true;
        var news = (r.rain ? "Rain and wet brush soak your shoes. " : "") + (r.hot ? "The sun is strong and the air is still. " : "") + (r.dry ? "You ran dry on that stretch, and it showed. " : "") + (s.at === 5 ? "Kettle Pond! Halfway, and " + clock(s.now) + ". " : "");
        stop(news); stage.focus({ preventScroll: true });
        if (!SS.reduce && window.requestAnimationFrame) { var me = ++T, t0 = null; window.requestAnimationFrame(function f(now) { if (me !== T || !document.contains(pic)) return; t0 = t0 || now; var q = Math.min(1, (now - t0) / 900); draw(m0 + (m1 - m0) * q); if (q < 1) window.requestAnimationFrame(f); }); }
      }
      function end() {
        var r = grade(s), nx = DAYS[(plays + 1) % 3]; draw(s.at * 2);
        api.finish(r.n === 3 ? 1 : r.n === 2 ? .7 : .3, 1, h("div", h("p", r.t), h("p", "Next time the weather is different: " + nx.name.toLowerCase() + ". Would the same plan still work?")), r.head);
      }
      [top, pic, stage].forEach(function (x) { body.appendChild(x); }); setup();
      api._x = { play: function (d, st, tn, plan) { set.start = st; day = DAYS[d]; T++; s = newDay(day.id, st, tn); stop(); for (var i = 0; i < 10 && !s.dead && s.at < 10; i++) { var p = plan(s); (p.a || []).forEach(function (a) { var b = stage.querySelector('[data-a="' + a + '"]'); if (b) b.click(); }); if (p.turn) { turn(); continue; } go(p.p); } return s; } };
    },
    selftest: function (host, assert, api) {
      press(host, /^7:00 AM/); press(host, /^1:15 PM/); assert(press(host, /^Start walking/), "can start");
      var N = api._x, over = function () { return host.querySelector(".pl-end"); };
      var s = N.play(0, 420, 795, function () { return { p: "fast", a: [] }; }); assert(over() && SS.best("hi-twenty") === 1, "racing without stops should end badly"); press(host, /Play again/);
      s = N = api._x; s = N.play(0, 600, 900, function () { return { p: "easy", a: ["rest", "snack"] }; }); assert(s.now > SUNSET, "a late start finishes in the dark"); press(host, /Play again/);
      [0, 1, 2].forEach(function (d) { var r = api._x.play(d, 420, 795, GOOD); assert(grade(r).n === 3, "a sensible plan earns three stars on day " + d + ": " + JSON.stringify(r)); press(host, /Play again/); });
      assert(SS.best("hi-twenty") === 3, "stars");
    }
  }));
  function GOOD(s) { var a = []; if (s.at === 2 || s.at === 5 || s.at === 8) a.push("fill"); if (s.wet > .6) a.push("socks"); if (s.rub >= 22) a.push("tape"); if (s.at === 5) a.push("lunch"); if (s.en < 78 && s.at !== 5) a.push("snack"); if (s.en < 62 && s.at !== 5) a.push("rest"); return { p: s.at < 5 && rise(s.at).up > 350 ? "easy" : "steady", a: a }; }

  // ---------- 2. build a ten-mile route ----------
  /* roads: [a, b, miles, feet up a to b, feet up b to a, name, note, kind, bend x, bend y] */
  var MAPS = [
    { name: "Cedar Hollow, hill country", start: "T", begin: 510, end: 1020, ends: ["T"], dry: 6.5, climb: true,
      text: "Leave the bus stop at <strong>8:30 AM</strong> and be back for the <strong>5:00 PM</strong> bus. The forecast says thunderstorms are possible <strong>after 1:30 PM</strong>, and it rained hard last night.",
      N: { T: [54, 352, "Bus stop"], C: [150, 296, "Creek bridge", 1], M: [84, 186, "Mill Meadow"], O: [214, 206, "Owl Rock"], R: [306, 138, "Ridge end"], S: [408, 74, "Bald Knob"], P: [392, 206, "Fern Pond", 1], V: [412, 330, "Visitor center", 1], F: [286, 300, "Farm gate"], H: [196, 372, "Old depot"] },
      E: [["T", "C", 1.2, 90, 20, "Creek Path", "shady, well marked", "", 100, 306], ["C", "M", 1.5, 160, 50, "Meadow Trail", "open grass, some mud", "", 96, 250], ["M", "O", 1.6, 260, 40, "Mill Trail", "woods, steady climb", "", 150, 170], ["C", "O", 1.4, 300, 20, "Owl Trail", "woods, steep steps", "", 200, 252], ["O", "R", 1.2, 420, 20, "Switchback Trail", "zigzags through trees", "", 272, 184],
        ["R", "S", 1.6, 380, 60, "Summit Ridge", "bare rock, no trees, huge views", "ridge", 350, 88], ["S", "P", 1.9, 40, 620, "Knob Descent", "starts on bare rock, then steep woods", "ridge", 440, 140], ["R", "P", 1.1, 30, 420, "Fern Trail", "woods all the way", "", 340, 186], ["P", "V", 1.8, 60, 160, "Pond Trail", "wide and firm", "", 430, 270], ["V", "H", 2.2, 40, 40, "Rail Trail", "flat old railway bed", "", 320, 380],
        ["V", "F", 1.3, 50, 30, "Farm lane", "gate signed “Private. Ask first.”", "private", 350, 300], ["F", "C", .9, 20, 30, "Low Ford", "no bridge, brown water above your knees today", "ford", 214, 274], ["F", "H", .8, 10, 30, "Depot Lane", "quiet gravel road", "", 252, 344], ["H", "T", 1.3, 20, 20, "Highway 9", "55 mph trucks, 2 feet of shoulder, blind curve", "road", 118, 386], ["H", "C", 1.1, 60, 30, "Underpass Trail", "goes under the highway", "", 158, 340]],
      sol: ["C", "O", "R", "P", "V", "H", "C", "T"], poor: ["H", "V", "P", "S", "R", "O", "C", "T"] },
    { name: "River City, sidewalks and greenways", start: "S", begin: 480, end: 870, ends: ["S", "L", "G"], dry: 6, climb: false,
      text: "It’s flat, and it counts. Leave Union Station at <strong>8:00 AM</strong>. A heat advisory starts at <strong>11 AM</strong>, and everyone should be done by <strong>2:30 PM</strong>. The station, the library and the garden all have buses home.",
      N: { S: [56, 330, "Union Station", 1], L: [122, 238, "Library", 1], P: [84, 110, "Hill Park", 1], W: [206, 170, "West bridge", 0, -34, -18], E: [288, 170, "East bridge", 0, 44, -18], G: [404, 84, "Garden", 1], D: [412, 236, "Stadium"], V: [310, 348, "Levee end"], M: [190, 340, "Market", 1] },
      E: [["S", "L", 1, 0, 0, "Main Street", "wide sidewalk, signals at each corner", "", 70, 280], ["L", "P", 1.4, 0, 0, "North Greenway", "paved, tree shade", "", 80, 180], ["P", "W", 1.3, 0, 0, "Park Loop", "shade, benches", "", 160, 116], ["L", "W", .9, 0, 0, "Museum Row", "sidewalk both sides", "", 176, 220], ["W", "E", .4, 0, 0, "Footbridge", "no cars, ramps at both ends", "", 247, 158], ["E", "G", 1.5, 0, 0, "Sycamore Walk", "paved, deep shade", "", 330, 100],
        ["G", "D", 1.7, 0, 0, "East Greenway", "paved, half shade", "", 442, 160], ["E", "D", 1.2, 0, 0, "Commerce Boulevard", "six lanes, no sidewalk, no signal", "road", 360, 180], ["D", "V", 1.6, 0, 0, "Levee Path", "paved, not one tree", "hot", 400, 330], ["V", "M", .9, 0, 0, "Dock Street", "sidewalk, shop awnings", "", 250, 376], ["M", "S", .8, 0, 0, "Market Street", "sidewalk, signals", "", 120, 360], ["V", "E", 1.4, 0, 0, "Riverwalk", "paved, shade from tall buildings", "", 300, 260], ["D", "M", 1.1, 0, 0, "Freight line", "gap in the fence, people do walk it", "rail", 300, 286], ["M", "L", .7, 0, 0, "Fourth Avenue", "sidewalk, one long signal", "", 166, 284]],
      sol: ["M", "V", "D", "G", "E", "W", "P", "L", "S"], poor: ["L", "P", "W", "E", "D", "V", "M", "S"] }
  ];
  var BAD = { "private": "The farm lane is private land. Without permission you can’t plan on it. Ask the owner first, or go around.", ford: "Low Ford has no bridge, and the water is above your knees after last night’s rain. Fast water at that depth can knock you down. Use a bridge.", road: ["Highway 9 has a blind curve and almost no shoulder. Even facing traffic, you’d have nowhere to step. There’s an underpass nearby.", "Commerce Boulevard has six lanes, no sidewalk and no signal. The footbridge and greenways do the same job."], rail: "Walking on or beside active tracks is trespassing, and trains are quieter and faster than people think. “People do it” isn’t a safety plan." };
  function edge(M, a, b) { return M.E.filter(function (e) { return e[0] === a && e[1] === b || e[1] === a && e[0] === b; })[0]; }
  /* the group walks 2.5 mph, adds Naismith's hour per 2,000 feet, 10 minutes of break per hour, and 30 minutes for lunch after mile 5 */
  function trip(M, path) {
    var r = { mi: 0, up: 0, now: M.begin, haz: {}, ridge: 0, hot: 0, gap: 0, dry: 0, twice: 0 }, at = M.start, ate = false, seen = {};
    path.forEach(function (n) {
      var e = edge(M, at, n), k = e[7], w = e[2] / 2.5 * 60 + (e[0] === at ? e[3] : e[4]) / 2000 * 60;
      if (seen[e[5]]) r.twice++; seen[e[5]] = 1; r.mi = n1(r.mi + e[2]); r.up += e[0] === at ? e[3] : e[4]; r.now += w * 70 / 60; r.dry = n1(r.dry + e[2]); if (r.dry > r.gap) r.gap = r.dry; if (M.N[n][3]) r.dry = 0;
      if (r.mi > 5 && !ate) { ate = true; r.now += 30; }
      if (k === "ridge") r.ridge = r.now; else if (k === "hot") r.hot = r.now; else if (k) r.haz[k] = 1; at = n;
    }); r.at = at; return r;
  }
  function judge(M, mi, path) {
    var r = trip(M, path), L = [], done = M.ends.indexOf(r.at) >= 0;
    L.push({ ok: done, t: done ? "You end where there’s a ride home." : "The route stops at " + M.N[r.at][2] + ", and nobody can get home from there." });
    L.push({ ok: r.mi >= 10, t: r.mi >= 10 ? "It’s " + r.mi + " miles, so it counts as a 10-mile hike." + (r.mi > 13 ? " That’s a lot more than you need. Is the whole crew ready for it?" : "") : "It’s only " + r.mi + " miles. Your counselor can’t round it up to 10." });
    L.push({ ok: r.now <= M.end, t: "You’d finish about " + clock(r.now) + (r.now <= M.end ? ", with " + Math.round((M.end - r.now) / 5) * 5 + " minutes to spare." : ". That’s past the " + clock(M.end) + " limit.") });
    L.push({ ok: r.gap <= M.dry, t: r.gap <= M.dry ? "You pass water often enough. The longest dry stretch is " + r.gap + " miles." : "You’d go " + r.gap + " miles with nowhere to fill a bottle. Pass closer to a water drop." });
    if (r.ridge) L.push({ ok: r.ridge <= 810, t: r.ridge <= 810 ? "You’re off the bare rock by about " + clock(r.ridge) + ", ahead of the storms." : "You’d still be on bare rock at " + clock(r.ridge) + ", when storms are likely. Go there earlier, or skip it." });
    if (r.hot) L.push({ ok: r.hot <= 660, t: r.hot <= 660 ? "You finish the treeless levee by about " + clock(r.hot) + ", before the heat advisory." : "You’d be on the levee, with no shade at all, until " + clock(r.hot) + ". Do it in the cool of the morning, or leave it out." });
    Object.keys(r.haz).forEach(function (k) { L.push({ ok: false, t: typeof BAD[k] === "string" ? BAD[k] : BAD[k][mi] }); });
    return L;
  }
  function curve(a, b, e) { return "M" + a[0] + " " + a[1] + "Q" + e[8] + " " + e[9] + " " + b[0] + " " + b[1]; }
  function mapArt(mi, path, at) {
    var M = MAPS[mi], o = '<svg viewBox="0 0 480 420" role="img" aria-label="Map of ' + M.name + '. The buttons below describe every path from where you are.">', next = {};
    if (mi === 0) {
      o += '<rect width="480" height="420" fill="#E3EED6"/>';
      [[408, 84, 150, 104], [404, 80, 118, 80], [404, 78, 86, 58], [406, 76, 56, 38], [408, 74, 28, 19]].forEach(function (c) { o += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" transform="rotate(-24 408 80)" fill="#C9B98A" fill-opacity=".16" stroke="#A5672F" stroke-width="1.600"/>'; });
      [[214, 206, 46, 30], [214, 204, 26, 16]].forEach(function (c) { o += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" fill="none" stroke="#A5672F" stroke-width="1.600"/>'; });
      o += '<path d="M240 420C250 330 214 300 176 292S60 268 0 226" fill="none" stroke="#3E7CB1" stroke-width="8"/><path d="M-10 318L54 352Q118 386 196 372Q250 368 268 430" fill="none" stroke="#7D7466" stroke-width="13"/><path d="M-10 318L54 352Q118 386 196 372Q250 368 268 430" fill="none" stroke="#F2B632" stroke-width="2" stroke-dasharray="10 8"/><path d="M378 196q20-14 38 2q8 16-12 20t-30-6q-4-10 4-16z" fill="#3E7CB1"/><path d="M298 296h54v30h-54z" fill="#E9D79A" stroke="#A97F54" stroke-width="2" stroke-dasharray="5 4"/>';
    } else {
      o += '<rect width="480" height="420" fill="#EDEAE0"/>'; for (var x = 20; x < 480; x += 62) for (var y = 26; y < 420; y += 58) o += '<rect x="' + x + '" y="' + y + '" width="42" height="38" rx="4" fill="#DDD7C8"/>';
      o += '<path d="M20 60h130v110H20zM350 40h120v80H350z" fill="#A9CB8F"/><path d="M256 0C236 90 236 200 262 280S360 400 480 392" fill="none" stroke="#3E7CB1" stroke-width="30"/><path d="M490 200L412 236Q300 286 190 340L110 384" fill="none" stroke="#5E5748" stroke-width="5"/><path d="M490 200L412 236Q300 286 190 340L110 384" fill="none" stroke="#5E5748" stroke-width="18" stroke-dasharray="3 9"/><path d="M288 170Q360 180 412 236T480 300" fill="none" stroke="#8A8375" stroke-width="26"/>';
    }
    M.E.forEach(function (e) { var d = curve(M.N[e[0]], M.N[e[1]], e); if (e[0] === at) next[e[1]] = 1; if (e[1] === at) next[e[0]] = 1; o += '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="7"/><path d="' + d + '" fill="none" stroke="#5E3F28" stroke-width="3.500" stroke-dasharray="' + (e[7] && e[7] !== "ridge" && e[7] !== "hot" ? "2 6" : "9 5") + '" stroke-linecap="round"/>'; });
    var p = M.start; path.forEach(function (n) { o += '<path d="' + curve(M.N[p], M.N[n], edge(M, p, n)) + '" fill="none" stroke="#B4531A" stroke-width="8" stroke-linecap="round" opacity=".85"/>'; p = n; });
    Object.keys(M.N).forEach(function (k) {
      var n = M.N[k], here = k === at; o += '<g data-n="' + k + '"' + (next[k] ? ' style="cursor:pointer"' : "") + '><circle cx="' + n[0] + '" cy="' + n[1] + '" r="24" fill="#fff" opacity="0"/><circle cx="' + n[0] + '" cy="' + n[1] + '" r="' + (here ? 11 : 8) + '" fill="' + (here ? "#B4531A" : next[k] ? "#F2B632" : "#fff") + '" stroke="' + INK + '" stroke-width="2.500"/>' + (n[3] ? '<path d="M' + (n[0] + 17) + " " + (n[1] - 9) + 'q-7 11 0 14q7-3 0-14z" fill="#3E7CB1" stroke="#fff" stroke-width="1.500"/>' : "") + "</g>";
      o += tag(SS.clamp(n[0] + (n[4] || 0), 14 + n[2].length * 3.9, 466 - n[2].length * 3.9), n[1] + (n[5] || (n[1] > 340 ? 30 : -18)), n[2], 14);
    });
    return o + "</svg>";
  }
  SS.add("hi-route", SS.custom({
    title: "Ten miles on the map", kind: "Route planner", intro: "Build a continuous route, one path at a time, that a counselor would sign. Read every path’s note. The map won’t tell you what’s a bad idea.",
    note: "Time here is 2.5 miles an hour on the flat, plus an hour for every 2,000 feet of climb, 10 minutes of break each hour, and half an hour for lunch. A blue drop means water you can use, treated if it’s from a creek or pond.",
    mount: function (body, api) {
      var mi = 0, path = [], tries = 0, pts = 0, d = SS.dots(MAPS.length), head = h("p.pl-nodeh"), story = h("p.pl-story"), pic = SS.svg(""), bars = h("div.pl-meters", { "aria-live": "polite" }), where = h("p.pl-q"), box = h("div.pl-choices"), act = h("p.pl-actions"), out = h("div", { "aria-live": "polite" });
      pic.addEventListener("click", function (e) { var t = e.target; while (t && t !== pic && !(t.getAttribute && t.getAttribute("data-n"))) t = t.parentNode; if (!t || t === pic) return; var at = path.length ? path[path.length - 1] : MAPS[mi].start, k = t.getAttribute("data-n"); if (k !== at && edge(MAPS[mi], at, k) && !box.locked) go(k); });
      function draw() {
        var M = MAPS[mi], r = trip(M, path), at = path.length ? path[path.length - 1] : M.start; d.now(mi); head.textContent = M.name; story.innerHTML = M.text; pic.innerHTML = mapArt(mi, path, at);
        SS.clear(bars); bars.appendChild(stat("Distance", r.mi + " mi")); if (M.climb) bars.appendChild(stat("Climb", r.up + " ft")); bars.appendChild(stat("Clock", clock(r.now)));
        where.textContent = "You’re at " + M.N[at][2] + ". Where next?"; SS.clear(box); SS.clear(act);
        M.E.filter(function (e) { return e[0] === at || e[1] === at; }).forEach(function (e) { var to = e[0] === at ? e[1] : e[0], up = e[0] === at ? e[3] : e[4]; box.appendChild(h("button.pl-choice", { type: "button", "data-to": to, onclick: function () { go(to); } }, h("strong", e[5] + " to " + M.N[to][2]), ": " + e[2] + " mi" + (M.climb ? ", up " + up + " ft" : "") + ". " + e[6].charAt(0).toUpperCase() + e[6].slice(1) + ".")); });
        var a = SS.btn("Show my counselor", test), b = SS.btn("Undo", function () { path.pop(); SS.clear(out); draw(); }, "btn-outline"), c = SS.btn("Start over", function () { path = []; SS.clear(out); draw(); }, "btn-outline"); a.disabled = b.disabled = c.disabled = !path.length; [a, b, c].forEach(function (x) { act.appendChild(x); });
      }
      function go(k) { path.push(k); SS.clear(out); draw(); box.firstChild.focus({ preventScroll: true }); }
      function test() {
        tries++; var L = judge(MAPS[mi], mi, path), ok = L.every(function (x) { return x.ok; }); SS.clear(out); out.appendChild(checks(L));
        if (!ok) { out.appendChild(h("p.pl-how", "Undo a few steps, or start over, and send it again.")); return; }
        pts += tries === 1 ? 1 : tries < 4 ? .7 : .3; d.mark(mi, tries === 1); SS.clear(act); SS.clear(box); box.locked = true; where.textContent = "Approved" + (tries === 1 ? " on the first look." : " after " + tries + " tries. Plans get better when somebody reads them.");
        var nb = SS.btn(mi === MAPS.length - 1 ? "See how you did" : "Next map: " + MAPS[mi + 1].name, function () { if (mi === MAPS.length - 1) { api.finish(pts, MAPS.length, h("p", "Other routes work on both maps. For your own hike, measure the route twice, and add a point where you could get out early if someone gets hurt."), null, true); return; } mi++; path = []; tries = 0; box.locked = false; SS.clear(out); draw(); }); act.appendChild(nb); nb.focus({ preventScroll: true });
      }
      [d, head, story, pic, bars, where, box, act, out].forEach(function (x) { body.appendChild(x); }); draw(); api._x = { map: function () { return mi; } };
    },
    selftest: function (host, assert) {
      function walkIt(p) { p.forEach(function (k) { var b = host.querySelector('[data-to="' + k + '"]'); if (!b) return assert(false, "no path to " + k); b.click(); }); press(host, /^Show my counselor/); }
      function reset() { press(host, /^Start over/); }
      MAPS.forEach(function (M, i) { assert(judge(M, i, M.poor).some(function (x) { return !x.ok; }), "the poor route fails on " + M.name); assert(judge(M, i, M.sol).every(function (x) { return x.ok; }), "sol " + JSON.stringify(judge(M, i, M.sol))); });
      walkIt(MAPS[0].poor); assert(!/Approved/.test(host.textContent), "poor route is sent back"); for (var i = 0; i < 4; i++) press(host, /^Show my counselor/); reset(); walkIt(MAPS[0].sol); press(host, /^Next map/); walkIt(MAPS[1].sol); press(host, /^See how/); assert(host.querySelector(".pl-end") && SS.best("hi-route") < 3, "guessing first should not earn three stars");
      press(host, /Play again/); walkIt(MAPS[0].sol); press(host, /^Next map/); walkIt(MAPS[1].sol); press(host, /^See how/); assert(SS.best("hi-route") === 3, "two good routes earn three stars");
    }
  }));

  // ---------- 3. train for ten ----------
  /* u = miles a week your legs are used to, sore 0 to 100, best = longest walk so far */
  function trainStart() { return { wk: 0, u: 8, peak: 8, sore: 0, best: 3, log: [], lost: 0 }; }
  function trainWeek(s, long, w) {
    var t = long + w * 2, why = [], add = -18, gap = t / s.u;
    if (gap > 1.55) { add = 42; why.push("That’s far more than your legs are used to."); } else if (gap > 1.3) { add = 20; why.push("That’s a big step up for your legs."); }
    if (long > s.best + 2) { add = Math.max(add, 0) + 42; why.push("The long walk jumped more than 2 miles past your longest."); }
    s.sore = SS.clamp(s.sore + add, 0, 100); if (s.sore < 60) s.best = Math.max(s.best, long);
    s.u = n1(s.u + (t - s.u) * (t > s.u ? .55 : .3)); s.peak = Math.max(s.peak, s.u); s.log.push({ long: long, w: w, t: t, sore: s.sore }); s.wk++;
    if (s.sore >= 60) { s.lost++; why.push("Now your shins hurt with every step. You’ll need an easy week."); } return why;
  }
  function trainSick(s) { s.wk++; s.u = n1(s.u * .88); s.sore = Math.max(0, s.sore - 30); s.log.push({ long: 0, w: 0, t: 0, sore: s.sore }); }
  function trainGrade(s) {
    var top = Math.max.apply(null, s.log.map(function (x) { return x.t; })), easy = s.log[7].t <= top * .8;
    return [{ ok: s.best >= 7, t: "Your longest practice walk was " + s.best + " miles. " + (s.best >= 7 ? "Ten is a stretch, not a leap." : "The last " + (10 - s.best) + " miles of the hike will be brand new to your feet.") },
      { ok: s.peak >= 11, t: s.peak >= 11 ? "Your legs got used to about " + Math.round(s.peak) + " miles a week." : "Your legs never got used to more than about " + Math.round(s.peak) + " miles in a week. One long day will feel longer." },
      { ok: s.sore < 25, t: s.sore < 25 ? "You reach the start with nothing sore." : "You reach the start already sore, and ten miles won’t fix that." },
      { ok: easy, t: easy ? "The last week was lighter, so your legs are rested." : "The last week was as hard as the others. Ease off before a big day." },
      { ok: !s.lost, t: s.lost ? "You overdid it, and your body made you stop." : "You never pushed into an injury." }];
  }
  SS.add("hi-train", SS.custom({
    title: "Train for ten", kind: "Simulation", intro: "Your first 10-mile hike is nine weeks away. Your longest walk so far is 3 miles, and with trips to school and errands you cover about 8 miles in a normal week. Choose one week at a time.",
    note: "The soreness score is made up for the game. The idea behind it is real: injuries follow the gap between what you’re used to and what you suddenly do. The same idea works for rolling miles, shoulders and hands if you use a wheelchair.",
    mount: function (body, api) {
      var s = trainStart(), long = 3, w = 3, pic = SS.svg(""), stage = h("div.pl-stage", { tabindex: "-1" }), fb = SS.feedback();
      function draw() {
        var o = '<svg viewBox="0 0 480 300" role="img" aria-label="Bar chart of the miles in each week so far"><rect width="480" height="300" fill="#F7F5EF"/>', k, y;
        for (k = 0; k <= 20; k += 5) { y = 240 - k * 10; o += '<path d="M40 ' + y + 'H472" stroke="#D9D4C7" stroke-width="1.500"/>' + txt(32, y + 5, k, 15, "end", INK, 600); } o += txt(8, 24, "Miles that week", 16, "start");
        for (k = 0; k < 9; k++) {
          var x = 66 + k * 47, L = s.log[k], now = k === s.wk && k < 8, a = L ? L.long : long, b = (L ? L.w : w) * 2, H = (a + b) * 10; o += txt(x, 262, k === 8 ? "Hike" : k + 1, 16); if (!L && !now) continue;
          o += '<g opacity="' + (L ? 1 : .5) + '"><rect x="' + (x - 15) + '" y="' + (240 - b * 10) + '" width="30" height="' + b * 10 + '" fill="#3E7CB1"/><rect x="' + (x - 15) + '" y="' + (240 - H) + '" width="30" height="' + a * 10 + '" fill="#B4531A"/></g>';
          if (now) o += '<rect x="' + (x - 17) + '" y="' + (238 - H) + '" width="34" height="' + (H + 2) + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>';
          if (L) o += txt(x, 232 - H, H ? a + b : "rest", 15); if (L && L.sore >= 40) o += '<path d="M' + x + ' 212l10 19h-20z" fill="#F2B632" stroke="' + INK + '" stroke-width="2"/>' + txt(x, 229, "!", 14);
        }
        o += '<path d="M40 ' + n1(240 - s.u * 10) + 'H472" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="3 6"/>' + txt(472, 232 - s.u * 10, "used to", 15, "end", GREEN);
        pic.innerHTML = o + '<rect x="96" y="276" width="14" height="14" fill="#3E7CB1"/>' + txt(116, 288, "short walks", 15, "start", INK, 600) + '<rect x="232" y="276" width="14" height="14" fill="#B4531A"/>' + txt(252, 288, "the long walk", 15, "start", INK, 600) + "</svg>";
      }
      function sick() {
        trainSick(s); draw(); SS.clear(stage); stage.appendChild(h("p.pl-nodeh", "Week 5: a cold")); stage.appendChild(h("p.pl-story", "Fever and a stuffed nose. You rest all week and walk nowhere. The hike date hasn’t moved, and now your plan has a hole in it. Do you make up the lost miles, or start again a little lower?"));
        stage.appendChild(h("p.pl-actions", SS.btn("Plan week 6", week)));
      }
      function week() {
        SS.clear(stage); draw(); var maxL = s.sore >= 60 ? 3 : 12, sum = h("p.pl-count", { "aria-live": "polite" }); long = Math.min(long, maxL);
        function upd() { sum.textContent = "Week " + (s.wk + 1) + " total: " + (long + w * 2) + " miles. Your legs are used to about " + Math.round(s.u) + "."; draw(); }
        stage.appendChild(h("p.pl-nodeh", "Week " + (s.wk + 1) + " of 8")); stage.appendChild(h("p.pl-story", s.sore >= 60 ? "Your shins ache on the stairs. This week the long walk tops out at 3 miles." : s.sore >= 20 ? "You feel last week in your calves. It’s a warning, not an emergency." : s.wk ? "You feel fine. That makes it tempting to jump ahead." : "Pick a long walk for one day, and how many 2-mile walks to do on others."));
        stage.appendChild(SS.slider("The long walk", 0, maxL, 1, long, function (v) { return v + (v === 1 ? " mile" : " miles"); }, function (v) { long = v; upd(); }));
        stage.appendChild(SS.slider("Short 2-mile walks", 0, 4, 1, w, function (v) { return v + (v === 1 ? " day" : " days"); }, function (v) { w = v; upd(); }));
        stage.appendChild(sum); stage.appendChild(h("p.pl-actions", SS.btn("Walk week " + (s.wk + 1), go))); upd();
      }
      function go() {
        var u = s.u, why = trainWeek(s, long, w), L = s.log[s.wk - 1];
        fb.say(null, "<strong>Week " + s.wk + ":</strong> " + (why.length ? why.join(" ") : L.t < u * .85 ? "An easy week. Your body does its repairs when you rest." : L.t <= u * 1.05 ? "A steady week, close to what you already do." : "A good build. Your heart, lungs and feet all got a little tougher."));
        if (s.wk === 4) sick(); else if (s.wk === 8) end(); else week(); stage.focus({ preventScroll: true });
      }
      function end() {
        SS.clear(stage); draw(); var L = trainGrade(s), good = L.filter(function (x) { return x.ok; }).length;
        api.finish(good === 5 ? 1 : good === 4 ? .7 : .3, 1, h("div", checks(L), h("p", "Now sketch your own plan. Start from what you really do in a week, not from a number in a game.")), good === 5 ? "Week 9: ten miles, and you’re ready." : good === 4 ? "Week 9: you’d finish, with one regret." : "Week 9: ten miles is going to hurt.");
      }
      [pic, fb, stage].forEach(function (x) { body.appendChild(x); }); week();
      api._x = { play: function (plan) { for (var k = 0; k < 8 && s.wk < 8; k++) { if (s.wk === 5) press(body, /^Plan week 6/); long = plan[s.wk][0]; w = plan[s.wk][1]; go(); } return s; } };
    },
    selftest: function (host, assert, api) {
      api._x.play([[8, 4], [9, 4], [10, 4], [10, 4], 0, [10, 4], [10, 4], [10, 4]]); assert(host.querySelector(".pl-end") && SS.best("hi-train") === 1, "too much too soon fails"); press(host, /Play again/);
      api._x.play([[3, 3], [3, 3], [3, 3], [3, 3], 0, [3, 3], [3, 3], [3, 3]]); assert(SS.best("hi-train") < 3, "never building fails"); press(host, /Play again/);
      var s = api._x.play([[4, 3], [5, 3], [6, 3], [7, 3], 0, [5, 3], [7, 3], [4, 2]]); assert(SS.best("hi-train") === 3, "a gradual plan earns three stars " + JSON.stringify(trainGrade(s)));
    }
  }));

  // ---------- 4. who yields? ----------
  /* you pick a place (on, up, down) and an act; j returns [2 great, 1 works at a cost, 0 trouble, what happened] */
  var MEET = [
    { name: "The steep bit", who: "climb", text: "You’re heading <strong>down</strong> a narrow trail, making great time. Two hikers are coming <strong>up</strong>, breathing hard, eyes on their feet.", acts: [["go", "Keep walking and squeeze past"], ["wait", "Stop, say hello, let them by"], ["jog", "Speed up to get out of their way"]],
      j: function (p, a) { return a === "jog" ? [0, "Rushing downhill toward two tired people is how ankles twist and people get bumped."] : a === "go" ? p === "on" ? [0, "They broke their rhythm and teetered on the edge for you. Uphill hikers have the right of way."] : [1, "You made room but kept moving through loose rock and plants. When you step aside, stand still."] : p === "on" ? [1, "Kind, but you’re standing in the trail. Now they have to step around you."] : [2, "They nod and climb by without breaking stride. Hikers going up get the right of way, because it’s hard to restart a climb once you stop."]; } },
    { name: "Eight tired hikers", who: "group", text: "Now you’re the one going <strong>up</strong>. Eight people are coming <strong>down</strong>, and their leader starts waving everybody aside. You’d actually love a rest.", acts: [["go", "Thank them and keep climbing"], ["wait", "Wave them down, catch your breath"], ["tell", "Explain the rule to all of them"]],
      j: function (p, a) { return a === "tell" ? [0, "They were already giving way. The rule is there so everyone has a good day, and you spent some of theirs on a lecture."] : a === "go" ? p === "on" ? [2, "You had the right of way, they offered it, and you took it with a thank-you. Quick and friendly."] : [1, "You climbed through the plants while they’d already cleared the trail for you."] : p === "on" ? [1, "Nice thought, but the trail is narrow and you’re in the middle of it."] : [2, "The right of way is yours to give away. One of you standing still is easier than eight, and you got your rest."]; } },
    { name: "Pack string", who: "mules", text: "Around the bend come three <strong>mules</strong> with loads, and a rider in front. The slope is steep. One mule’s ears are up, and it’s staring at you.", acts: [["wait", "Stand still, talk to the rider calmly"], ["go", "Walk by quickly, close to the animals"], ["hide", "Crouch behind a bush until they pass"]],
      j: function (p, a) { return a === "hide" ? [0, "Something rustling in a bush can look like a predator. Let animals see and hear that you’re a person."] : a === "go" ? [0, "You’re in kicking range on a narrow trail. A startled mule can fall, or make somebody else fall."] : p === "down" ? [2, "The rider says thanks, and the string walks by. The Park Service asks hikers to step slowly to the <strong>downhill</strong> side. If the rider asks for something else, do what the rider says."] : p === "up" ? [1, "Calm voice, good. But the Park Service asks for the downhill side. Ask the rider where they want you."] : [0, "You’re talking nicely, right in the way of three loaded mules."]; } },
    { name: "Trail chair", who: "chair", text: "On a firm path you meet a hiker in an <strong>off-road wheelchair</strong>, and a friend. The packed part is only a little wider than the chair. Both edges are soft sand.", acts: [["go", "Hold your line and let them go around"], ["push", "Take hold of the chair to help it by"], ["wait", "Say hi, and ask if that’s enough room"]],
      j: function (p, a) { return a === "push" ? [0, "Never grab someone’s chair without asking. It’s like being picked up by a stranger, and it can tip them. Ask, and take no for an answer."] : a === "go" ? [0, "Around means soft sand, where wheels sink. Leave No Trace says that people using assistive devices have the right of way at all times."] : p === "on" ? [1, "Friendly, but you’re standing on the only firm part. Take the soft edge yourself."] : [2, "“Plenty, thanks!” They roll by on the firm part. People using assistive devices always have the right of way, and asking beats guessing."]; } },
    { name: "A bell behind you", who: "bike", text: "On a shared trail, a <strong>bike bell</strong> rings behind you. The rider is slowing. There’s a wide bank on the uphill side and a drop on the downhill side.", acts: [["jump", "Jump aside as fast as you can"], ["wait", "Look back, then wave them by"], ["go", "Keep a straight line, same speed"]],
      j: function (p, a) { return a === "jump" ? [0, "The rider had already picked a side, and you jumped into it. Look first, and move slowly."] : p === "down" ? [0, "That’s the side with the drop. Never give up solid ground to be polite."] : a === "go" ? p === "on" ? [2, "Bikes yield to people on foot, and your straight, steady line lets the rider plan. They wait, say thanks, and pass where it’s wide."] : [1, "Walking along the bank tramples it and turns ankles. Stay on the trail, or step off and stand still."] : p === "up" ? [2, "You didn’t have to, since bikes yield to hikers, but it was easy and safe. They ring a thank-you."] : [1, "You waved them by, but there’s no room to pass while you stand in the trail."]; } },
    { name: "Slow group ahead", who: "slow", text: "You’ve caught up with two adults and two small kids who don’t know you’re there. The trail is <strong>narrow, with a drop</strong> on the downhill side. It gets wide at a big oak, 100 yards on.", acts: [["squeeze", "Slip past quietly right now"], ["tail", "Follow close until they notice"], ["call", "Call a hello, and pass at the oak"]],
      j: function (p, a) { return a === "squeeze" ? [0, "A child jumps in fright. Passing without a word on a narrow trail puts everybody at risk."] : a === "tail" ? [1, "They finally notice and feel rushed. A calm hello would have done it a minute ago."] : p === "on" ? [2, "“Hi, coming up behind you! No hurry.” They wave you by at the oak. Say you’re there, then wait for the good spot."] : [1, "Good hello. But stay on the trail while you wait, and you won’t trample the edge."]; } },
    { name: "City greenway", who: "city", text: "Your patrol is strung out <strong>across</strong> a busy paved path, talking. Somebody behind calls, “On your left!”", acts: [["split", "Half go left, half go right"], ["file", "Everybody slides into single file"], ["freeze", "Everybody stops and turns around"]],
      j: function (p, a) { return p === "down" ? [0, "The street is the one place you never step without looking."] : a === "split" ? [0, "Now the runner has to guess who goes where. “On your left” means that they’ll pass on your left, so everyone keeps right."] : a === "freeze" ? [1, "Nobody got hit, but you blocked the whole path. One word from the back, “Right!”, clears it."] : p === "on" ? [2, "The path opens, the runner says thanks, and nobody left the pavement."] : [1, "Fine, though nobody needed to stand in the flower bed. Just keep right on the path."]; } }
  ];
  var NONE = { s: SKIN[4], h: HAIR[2], c: "#C8453A", p: "none" };
  function mule(c) { return '<path d="M-26 -34h42q9 0 9 11v9h-54v-11q0-9 3-9z" fill="#7A5A3B"/>' + limb("M-22 -16V-2M-13 -16V-2M12 -16V-2M20 -16V-2", "#5E3F28", 6) + '<path d="M14 -30L30 -54L46 -46L42 -38L31 -37L25 -18z" fill="#7A5A3B"/>' + limb("M29 -51l-3-13M35 -52l2-12", "#5E3F28", 5) + '<circle cx="35" cy="-47" r="1.800" fill="' + INK + '"/><rect x="-20" y="-47" width="30" height="21" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="1.500"/>'; }
  function face(o, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="' + o.s + '"/>' + hair(o, x, y) + '<circle cx="' + (x + 4.5) + '" cy="' + y + '" r="1.400" fill="' + INK + '"/>'; }
  function chair(o) { return limb("M-2 -30L15 -27L23 -10", "#3A4A57", 8) + '<rect x="-12" y="-52" width="18" height="28" rx="8" fill="' + o.c + '"/>' + limb("M-14 -46V-22H12M12 -22L26 -7", INK, 4) + '<circle cx="-4" cy="-14" r="14" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="-4" cy="-14" r="3" fill="' + INK + '"/><circle cx="26" cy="-7" r="7" fill="none" stroke="' + INK + '" stroke-width="4"/>' + limb("M-2 -46L4 -34L2 -26", o.s, 6) + face(o, -1, -61); }
  function bike(o) { return '<circle cx="-18" cy="-12" r="12" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="18" cy="-12" r="12" fill="none" stroke="' + INK + '" stroke-width="4"/>' + limb("M-18 -12L-6 -30H12L0 -12H-18M18 -12L12 -30l-2-8h7", "#B4531A", 3.5) + limb("M-6 -36L6 -26L1 -12", "#3A4A57", 7) + '<path d="M-11 -36Q-6 -59 6 -56L5 -36z" fill="' + o.c + '"/>' + limb("M4 -52L15 -39", o.s, 6) + face(o, 8, -65) + '<path d="M-2 -66Q2 -79 14 -74L18 -67z" fill="#17406B"/>'; }
  function meetArt(i, place) {
    var M = MEET[i], k = M.who, city = k === "city", sl = k === "climb" ? .2 : k === "group" ? -.2 : 0, a, b, L = [], mx = k === "bike" ? 210 : 140;
    function ty(x) { return 196 + (x - 240) * sl; } function add(x, dy, s, art, flip) { L.push([ty(x) + dy, g(x, ty(x) + dy, s, art, flip)]); }
    var o = '<svg viewBox="0 0 480 300" role="img" aria-label="' + M.name + ". " + (city ? "A paved path with a garden above it and a street below it." : "A trail crosses a slope. Uphill is at the top, downhill at the bottom.") + '"><rect width="480" height="300" fill="#DCEBF5"/>';
    if (city) o += '<path d="M20 40h70v70H20zM104 20h54v90h-54zM330 34h80v76h-80zM420 60h50v50h-50z" fill="#C9C2B2"/><rect y="106" width="480" height="60" fill="#A9CB8F"/><rect y="160" width="480" height="72" fill="#E9E4D6"/><rect y="232" width="480" height="68" fill="#7D7466"/><path d="M0 276H480" stroke="#F2B632" stroke-width="3" stroke-dasharray="22 16"/>';
    else {
      a = ty(0); b = ty(480); o += '<path d="M0 ' + (a - 104) + "Q240 " + ((a + b) / 2 - 150) + " 480 " + (b - 104) + 'V300H0z" fill="#8FB86F"/><path d="M0 ' + (a - 24) + "L480 " + (b - 24) + "V" + (b + 32) + "L0 " + (a + 32) + 'z" fill="' + (k === "chair" ? "#F1E6C8" : "#D9BE8E") + '"/><path d="M0 ' + (a + 32) + "L480 " + (b + 32) + 'V300H0z" fill="#6F9A55"/>';
      if (k === "chair") o += '<path d="M0 186h480v30H0z" fill="#C9A66B"/>'; if (/bike|slow/.test(k)) o += '<path d="M0 262l40 10 30-8 44 14 60-12 50 14 70-12 60 12 60-14 66 10V300H0z" fill="#6B5A44"/><path d="M0 262l40 10 30-8 44 14 60-12 50 14 70-12 60 12 60-14 66 10" fill="none" stroke="' + INK + '" stroke-width="2.500"/>';
      [40, 450, 408].forEach(function (x, n) { var y = ty(x) - 74 - n * 9; o += '<rect x="' + (x - 4) + '" y="' + (y - 2) + '" width="8" height="14" fill="#7A5A3B"/><path d="M' + x + " " + (y - 48) + 'l21 48h-42z" fill="#2F6B50"/>'; });
    }
    if (k === "climb") { add(318, 12, .95, hiker(who(1), 1), 1); add(386, 14, .95, hiker(who(4), 3), 1); } if (k === "group") [262, 304, 346, 388, 430].forEach(function (x, n) { add(x, 12, .9, hiker(who(n + 5), n), 1); });
    if (k === "mules") { add(258, 16, .95, hiker({ s: SKIN[3], h: HAIR[0], c: "#17406B", p: "none", hat: 1 }, 1), 1); add(322, 18, .92, mule("#C8453A"), 1); add(392, 18, .92, mule("#F2B632"), 1); add(462, 18, .92, mule("#3E7CB1"), 1); }
    if (k === "chair") { add(300, 14, 1.05, chair(who(4)), 1); add(372, 6, .98, hiker(who(3), 1), 1); } if (k === "bike") add(70, 14, 1.05, bike(who(4)));
    if (k === "slow") { add(290, 12, .95, hiker(who(4), 1)); add(328, 14, .58, hiker(who(3), 2)); add(362, 14, .66, hiker(who(1), 3)); add(402, 12, .95, hiker(who(5), 4)); } if (k === "city") { add(192, -14, .9, hiker(who(3), 1)); add(214, 8, .9, hiker(who(4), 2)); add(182, 28, .9, hiker(who(6), 3)); add(40, 14, .95, hiker(NONE, 1.5)); }
    var my = ty(mx) + (place === "up" ? city ? -44 : -46 : place === "down" ? city ? 70 : 58 : city ? 8 : 14); L.push([my, g(mx, my, 1, '<ellipse rx="22" ry="6" fill="#F2B632" stroke="' + INK + '" stroke-width="1.500"/>' + hiker(who(2), 1, place !== "on"))]);
    L.sort(function (p, q) { return p[0] - q[0]; }).forEach(function (p) { o += p[1]; });
    return o + tag(mx, my - 76, "You", 15) + (city ? tag(430, 132, "garden", 15) + tag(430, 290, "street", 15) : tag(436, 24, "uphill", 15) + tag(428, 292, "downhill", 15)) + "</svg>";
  }
  SS.add("hi-yield", SS.custom({
    title: "Who yields?", kind: "Trail meetings", intro: "Seven meetings on the trail. Choose where to stand, then what to do. The best move depends on who’s coming and what the ground is like.",
    note: "Rules differ from place to place, so read the sign at the trailhead. When nobody’s sure, a friendly word sorts it out.",
    mount: function (body, api) {
      var i = 0, pts = 0, place = "on", act = null, d = SS.dots(MEET.length), head = h("p.pl-nodeh"), pic = SS.svg(""), story = h("p.pl-story"), box = h("div"), fb = SS.feedback();
      function row(q, list, now, fn) {
        box.appendChild(h("p.pl-q", q)); box.appendChild(h("div.pl-choices", list.map(function (x) { return h("button.pl-choice" + (now === x[0] ? ".chosen" : ""), { type: "button", "data-v": x[0], "aria-pressed": now === x[0] ? "true" : "false", onclick: function () { fn(x[0]); draw(); var b = box.querySelector('[data-v="' + x[0] + '"]'); if (b) b.focus({ preventScroll: true }); } }, x[1]); })));
      }
      function draw() {
        var M = MEET[i], city = M.who === "city"; pic.innerHTML = meetArt(i, place); SS.clear(box);
        row("1. Where do you stand?", city ? [["on", "Stay on the paved path"], ["up", "Step into the garden"], ["down", "Step into the street"]] : [["on", "Stay on the trail"], ["up", "Step to the uphill side"], ["down", "Step to the downhill side"]], place, function (v) { place = v; });
        row("2. What do you do?", M.acts, act, function (v) { act = v; }); var go = SS.btn("Do it", see); go.disabled = !act; box.appendChild(h("p.pl-actions", go));
      }
      function load() { place = "on"; act = null; fb.reset(); d.now(i); head.textContent = MEET[i].name; story.innerHTML = MEET[i].text; draw(); }
      function see() {
        var r = MEET[i].j(place, act); pts += r[0]; d.mark(i, r[0] === 2); SS.clear(box); fb.className = "pl-fb " + ["bad", "info", "good"][r[0]]; fb.innerHTML = "<strong>" + ["That caused trouble.", "It worked, at a cost.", "Smooth."][r[0]] + "</strong> " + r[1];
        var b = SS.btn(i === MEET.length - 1 ? "See how you did" : "Next meeting", function () { i++; if (i < MEET.length) load(); else end(); }); box.appendChild(h("p.pl-actions", b)); b.focus({ preventScroll: true });
      }
      function end() {
        SS.clear(body); api.finish(pts, MEET.length * 2, h("div", h("p", "Look for the pattern: whoever has the harder time stopping, restarting or moving over goes first."), h("ul", h("li", "Bikes yield to people on foot and to stock, but keep your eyes and ears open anyway."), h("li", "Step onto rock, gravel or dry grass, and stand still until they’re past."), h("li", "Never step to the side with a drop just to be polite."))), pts >= 13 ? "Everybody had a better day because you were there." : "You got by. Try the bumpy ones again.", true);
      }
      [d, head, story, pic, fb, box].forEach(function (x) { body.appendChild(x); }); load();
    },
    selftest: function (host, assert) {
      function all(pick) { MEET.forEach(function (M) { var p = pick(M); host.querySelector('[data-v="' + p[0] + '"]').click(); host.querySelector('[data-v="' + p[1] + '"]').click(); press(host, /^Do it/); press(host, /^Next meeting|^See how/); }); }
      function best(M) { var b = null, n = 0; ["on", "up", "down"].forEach(function (p) { M.acts.forEach(function (a) { var r = M.j(p, a[0]); assert(r[1], "no result"); if (r[0] === 2) { b = [p, a[0]]; n++; } }); }); assert(n >= 1 && n <= 3, M.name + " has " + n + " best answers"); return b; }
      all(function (M) { return ["on", M.acts[1][0]]; }); assert(SS.best("hi-yield") < 3, "always standing in the trail should not win"); press(host, /Play again/); all(best); assert(SS.best("hi-yield") === 3, "good manners earn three stars");
    }
  }));

  // ---------- 5. trail lunch lab ----------
  /* cold = has to stay cold, soft = crushes, nut = peanuts, salt, fuel = grain or starch, last = protein or fat, fresh = fruit or veg, scraps = leaves trash or peel */
  var FOOD = [
    { id: "tort", t: "Flour tortillas", c: 60, fuel: 1, hint: "flat and bendy", a: '<ellipse cx="30" cy="36" rx="25" ry="13" fill="#EED9A8" stroke="#A97F54" stroke-width="2"/><path d="M16 33l6 2M30 40l7-2M38 31l5 2" stroke="#A97F54" stroke-width="2.500"/>' },
    { id: "bread", t: "White-bread sandwich half", c: 90, fuel: 1, soft: 1, hint: "lettuce and tomato, soft", a: '<path d="M8 44L30 18L52 44z" fill="#F3E3BC" stroke="#A97F54" stroke-width="2.500"/><path d="M6 46h48" stroke="#2F6B50" stroke-width="4"/><path d="M8 51h44" stroke="#A97F54" stroke-width="4"/>' },
    { id: "rice", t: "Leftover fried rice", c: 50, fuel: 1, last: 1, salt: 1, cold: 1, hint: "in a tub, with egg", a: '<path d="M8 30h44l-5 22H13z" fill="#3E7CB1"/><path d="M8 30q22-20 44 0z" fill="#F7E9B8" stroke="#A97F54" stroke-width="2"/><path d="M20 26h5M32 23h5M40 27h4" stroke="#B4531A" stroke-width="3"/>' },
    { id: "chick", t: "Roasted chickpeas", c: 110, last: 1, salt: 1, hint: "crunchy, salted, in a bag", a: '<path d="M12 16h36l3 38H9z" fill="#2F6B50"/><circle cx="24" cy="38" r="6" fill="#E3B86A"/><circle cx="37" cy="40" r="6" fill="#D9A95A"/><circle cx="30" cy="30" r="6" fill="#E3B86A"/>' },
    { id: "tuna", t: "Tuna pouch", c: 180, last: 1, salt: 1, scraps: 1, hint: "sealed, keeps in the cupboard", a: '<path d="M10 14h40v42H10z" fill="#7FA9C9" stroke="#17406B" stroke-width="2.500"/><path d="M18 38q10-10 20 0l6-5v11l-6-5q-10 9-20-1z" fill="#17406B"/>' },
    { id: "pb", t: "Peanut butter packet", c: 70, last: 1, salt: 1, nut: 1, hint: "squeeze and go", a: '<path d="M14 14h32l3 40H11z" fill="#B4531A"/><path d="M22 34q0-9 8-9t8 9-8 9-8-9z" fill="#E3B86A"/>' },
    { id: "sun", t: "Sunflower butter packet", c: 120, last: 1, hint: "seeds, no peanuts", a: '<path d="M14 14h32l3 40H11z" fill="#F2B632"/><circle cx="30" cy="34" r="8" fill="#5E3F28"/><path d="M30 20v5M30 43v5M16 34h5M39 34h5M20 24l4 4M36 40l4 4M40 24l-4 4M20 44l4-4" stroke="#B4531A" stroke-width="3"/>' },
    { id: "cheese", t: "String cheese", c: 60, last: 1, salt: 1, cold: 1, hint: "from the fridge", a: '<rect x="14" y="16" width="12" height="38" rx="6" fill="#F7EFD2" stroke="#C9A94A" stroke-width="2"/><rect x="32" y="16" width="12" height="38" rx="6" fill="#F7EFD2" stroke="#C9A94A" stroke-width="2"/>' },
    { id: "banana", t: "Banana", c: 30, fuel: 1, fresh: 1, soft: 1, scraps: 1, hint: "comes in its own wrapper", a: '<path d="M12 18q2 30 36 30l3-7Q24 38 20 16z" fill="#F2D04A" stroke="#8A6A1A" stroke-width="2"/>' },
    { id: "apple", t: "Apple", c: 70, fresh: 1, scraps: 1, hint: "firm and crunchy", a: '<path d="M30 24q-20-8-20 12 2 20 14 20 6-3 12 0 12 0 14-20 0-20-20-12z" fill="#C8453A"/><path d="M30 24q0-9 6-12" stroke="#5E3F28" stroke-width="3" fill="none"/>' },
    { id: "raisin", t: "Dried apricots", c: 90, fuel: 1, fresh: 1, hint: "chewy, small bag", a: '<path d="M12 16h36l3 38H9z" fill="#DCEBF5" stroke="#3E7CB1" stroke-width="2"/><circle cx="23" cy="42" r="7" fill="#E38B2C"/><circle cx="38" cy="42" r="7" fill="#D97B1E"/><circle cx="31" cy="31" r="7" fill="#E38B2C"/>' },
    { id: "chips", t: "Bag of potato chips", c: 60, fuel: 1, salt: 1, soft: 1, scraps: 1, hint: "very crunchy", a: '<path d="M10 14q20 6 40 0v42q-20-6-40 0z" fill="#A6321C"/><ellipse cx="30" cy="36" rx="12" ry="8" fill="#F2D98A"/>' },
    { id: "choc", t: "Chocolate bar", c: 100, fuel: 1, scraps: 1, melt: 1, hint: "the good kind", a: '<rect x="12" y="16" width="36" height="38" rx="3" fill="#5A3320"/><path d="M24 16v38M36 16v38M12 28h36M12 41h36" stroke="#8A5A3B" stroke-width="2"/>' },
    { id: "ice", t: "Small frozen water bottle", c: 0, chill: 1, hint: "wrapped beside the food in a small cooler bag", a: '<path d="M22 12h16v8l5 8v28H17V28l5-8z" fill="#BFE0F2" stroke="#17406B" stroke-width="2.500"/><path d="M30 32v16M23 36l14 8M37 36l-14 8" stroke="#17406B" stroke-width="2"/>' },
    { id: "box", t: "Hard lunch box", c: 0, hard: 1, hint: "from the kitchen", a: '<rect x="8" y="22" width="44" height="32" rx="5" fill="#5B3A8E"/><path d="M8 36h44" stroke="#fff" stroke-width="2.500"/><path d="M22 22v-7h16v7" stroke="#5B3A8E" stroke-width="4" fill="none"/>' },
    { id: "bag", t: "Zip-top trash bag", c: 0, trash: 1, hint: "used twice already", a: '<rect x="10" y="16" width="40" height="38" rx="3" fill="#fff" stroke="#3E7CB1" stroke-width="2.500"/><path d="M10 24h40" stroke="#C8453A" stroke-width="4"/>' }
  ];
  function lunchTests(on) {
    var F = FOOD.filter(function (f) { return on[f.id]; }); function any(k) { return F.filter(function (f) { return f[k]; }); } function names(l) { return l.map(function (f) { return f.t.toLowerCase(); }).join(" and "); }
    var cold = any("cold"), chill = any("chill").length, soft = any("soft"), melt = any("melt"), sc = any("scraps"), eat = F.filter(function (f) { return !f.chill && !f.hard && !f.trash; });
    return [{ ok: !cold.length || chill, h: "Five and a half hours in a warm pack", t: !cold.length ? "Nothing here needs a fridge." : chill ? "The frozen bottle kept the " + names(cold) + " cold, and now it’s a cold drink." : "The " + names(cold) + " sat warm for more than 2 hours. That’s long enough for germs to grow, so it goes in the trash uneaten." },
      { ok: (!soft.length || any("hard").length) && (!melt.length || chill), h: "Somebody sits on your pack", t: soft.length && !any("hard").length ? "The " + names(soft) + " didn’t make it. Lunch is now a paste." : melt.length && !chill ? "Not crushed, but the chocolate is soup, and it’s on everything." : "Everything still looks like food." },
      { ok: !any("nut").length, h: "Kai has a peanut allergy", t: any("nut").length ? "Kai moves away from the group to be safe, and eats alone. Peanut butter gets on hands, straps and bottles." : "No peanuts. Everyone sits together and shares." },
      { ok: any("fuel").length && any("last").length, h: "Five more miles to go", t: !eat.length ? "There’s nothing to eat." : !any("fuel").length ? "Nothing here gives you quick fuel. Add a grain, a starch or some fruit." : !any("last").length ? "You feel great for half an hour, then flat. Add something with protein or fat, which lasts longer." : "Quick fuel for now, and something that lasts for later." },
      { ok: any("salt").length, h: "You’ve been sweating all morning", t: any("salt").length ? "Something salty tastes amazing, and it goes with the water you’re drinking." : "You’re craving salt. Water replaces what you sweat, but not the salt that went with it." },
      { ok: (!sc.length || any("trash").length) && any("fresh").length, h: "Packing up", t: sc.length && !any("trash").length ? "Now you’re holding a sticky " + (sc[0].fresh ? "core or peel" : "wrapper") + " with nowhere to put it. It can’t stay here." : !any("fresh").length ? "No mess. But lunch was a bit dull. Something fruity would have made it a meal to look forward to." : "Nothing left behind but flat grass." }];
  }
  SS.add("hi-lunch", SS.custom({
    title: "Trail lunch lab", kind: "Pack it, then test it", intro: "Pack lunch at 7:00 AM and eat it at 12:30, on an 84°F day. You have 6 spaces and $4. Your friend Kai has a peanut allergy. There are no trash cans, and your pack is going to have a rough morning.",
    note: "Prices are made up. If your crew includes someone with a food allergy, or someone who keeps halal, kosher, vegetarian or another way of eating, ask what works before you shop.",
    mount: function (body, api) {
      var on = {}, tries = 0, bars = h("div.pl-meters"), pic = SS.svg(""), shelf = h("div.pl-shelf"), msg = h("p.pl-how", { "aria-live": "polite" }), act = h("p.pl-actions"), out = h("div", { "aria-live": "polite" }), go = SS.btn("Hike to lunch", test);
      function total() { return FOOD.reduce(function (a, f) { return [a[0] + (on[f.id] ? 1 : 0), a[1] + (on[f.id] ? f.c : 0)]; }, [0, 0]); }
      function draw(bad) {
        var t = total(), o = '<svg viewBox="0 0 480 170" role="img" aria-label="Your lunch laid out in six spaces"><rect width="480" height="170" fill="#8FB86F"/><path d="M14 20l452-8 6 146-462 4z" fill="#C8453A"/>', n = 0, k; for (k = 0; k < 24; k++) o += '<circle cx="' + (34 + (k % 12) * 37.5) + '" cy="' + (k < 12 ? 30 : 144) + '" r="4" fill="#fff" opacity=".7"/>';
        for (k = 0; k < 6; k++) o += '<rect x="' + (24 + k * 73) + '" y="48" width="66" height="76" rx="8" fill="#F7F5EF" stroke="#A6321C" stroke-width="2"/>';
        FOOD.forEach(function (f) { if (!on[f.id]) return; if (n < 6) { o += '<g transform="translate(' + (27 + n * 73) + ' 51)">' + f.a + "</g>"; if (bad && (f.cold && !on.ice || f.soft && !on.box || f.melt && !on.ice || f.nut)) o += '<path d="M' + (32 + n * 73) + " 56l50 60M" + (82 + n * 73) + ' 56l-50 60" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'; } n++; });
        pic.innerHTML = o + "</svg>"; SS.clear(bars);
        [["Spaces", t[0], 6, t[0] + " of 6"], ["Money", t[1], 400, "$" + (t[1] / 100).toFixed(2) + " of $4"]].forEach(function (b) { bars.appendChild(h("div.pl-meter", h("span", b[0] + ": " + b[3]), h("div.pl-mbar", { role: "img", "aria-label": b[0] + " " + b[3] }, h("i", { style: { width: Math.min(100, b[1] / b[2] * 100) + "%" }, "class": b[1] > b[2] ? "low" : "" })))); });
        go.disabled = !t[0] || t[0] > 6 || t[1] > 400; msg.textContent = t[0] > 6 ? "That won’t all fit. Take something out." : t[1] > 400 ? "That’s over $4. Swap something." : t[0] ? "Think about the whole morning, then go." : "Tap what you want to pack.";
      }
      FOOD.forEach(function (f) { var b = h("button.pl-item", { type: "button", "data-i": f.id, "aria-pressed": "false", onclick: function () { on[f.id] = !on[f.id]; b.setAttribute("aria-pressed", on[f.id] ? "true" : "false"); SS.clear(out); draw(); } }, h("strong", f.t), h("span", f.hint), h("span.pl-cost", f.c ? "$" + (f.c / 100).toFixed(2) : "free")); shelf.appendChild(b); });
      function test() {
        tries++; var L = lunchTests(on), good = L.filter(function (x) { return x.ok; }).length; draw(true); SS.clear(out); out.appendChild(checks(L.map(function (x) { return { ok: x.ok, t: "<strong>" + x.h + ".</strong> " + x.t }; })));
        if (good < 6) { out.appendChild(h("p.pl-how", good + " of 6 went well. Swap something and hike it again.")); return; }
        [].forEach.call(shelf.children, function (b) { b.disabled = true; }); act.remove(); api.finish(tries === 1 ? 1 : tries < 4 ? .7 : .3, 1, h("p", "Many other lunches pass too. For your hike plan, write yours down and check it against the same six tests."), tries === 1 ? "Best lunch on the mountain, first try." : "A lunch that survives. It took " + tries + " tries.");
      }
      act.appendChild(go); [pic, bars, msg, act, out, shelf].forEach(function (x) { body.appendChild(x); }); draw();
    },
    selftest: function (host, assert) {
      function pack(l) { l.forEach(function (i) { host.querySelector('[data-i="' + i + '"]').click(); }); press(host, /^Hike to lunch/); }
      var bad = ["bread", "pb", "banana", "chips"]; pack(bad); assert(!host.querySelector(".pl-end"), "the usual lunch fails"); pack(bad); pack(["tort", "chick", "apple", "bag"]); assert(host.querySelector(".pl-end") && SS.best("hi-lunch") < 3, "late success is not three stars"); press(host, /Play again/);
      pack(["rice", "ice", "raisin"]); assert(SS.best("hi-lunch") === 3, "a good lunch earns three stars");
    }
  }));

  // ---------- 6. pack for the day ----------
  SS.add("hi-pack", SS.pack({
    title: "What’s in the daypack?", intro: "It’s an October morning in the hills, 44°F and sunny. You’re walking 10 miles with your patrol, and sunset is at 6:30 PM. Everything you bring, you carry. Weather changes, and so do plans.",
    limits: [{ id: "w", label: "Weight", max: 11.5, unit: "lb" }, { id: "s", label: "Space", max: 17, unit: "liters" }], go: "Start the hike",
    items: [
      { id: "water", t: "Two full quart bottles", hint: "Water is the heaviest thing here", uses: { w: 4.4, s: 2.5 } }, { id: "third", t: "A third quart", hint: "Just in case", uses: { w: 2.2, s: 1.2 } }, { id: "filter", t: "Small water filter", hint: "There’s a creek at mile 6", uses: { w: .3, s: .5 } },
      { id: "fleece", t: "Fleece jacket", hint: "Warm, light, dries fast", uses: { w: .9, s: 3 } }, { id: "hood", t: "Thick cotton hoodie", hint: "Your favorite", uses: { w: 1.5, s: 4 }, dud: "Cozy at 9 AM, but wet cotton stays wet and stops keeping you warm. It’s also heavier and bulkier than fleece." }, { id: "rain", t: "Rain jacket", hint: "The sky is blue right now", uses: { w: .8, s: 1.5 } },
      { id: "socks", t: "Spare hiking socks", hint: "Rolled small", uses: { w: .2, s: .4 } }, { id: "aid", t: "First aid kit with moleskin and tape", hint: "Personal size", uses: { w: .7, s: 1 } }, { id: "map", t: "Paper map and compass", hint: "You have an app, too", uses: { w: .3, s: .4 } },
      { id: "phone", t: "Power bank and cable", hint: "For the map app and photos", uses: { w: .8, s: .5 }, dud: "Handy, and some hikers always bring one. But it doesn’t help where there’s no signal and no downloaded map." }, { id: "lamp", t: "Headlamp", hint: "You’ll be back by 4:00", uses: { w: .2, s: .4 } }, { id: "food", t: "Lunch, plus extra snacks", hint: "More than you think you’ll eat", uses: { w: 1.9, s: 3 } },
      { id: "sun", t: "Sunscreen, sunglasses, brimmed hat", hint: "It’s only 44 degrees", uses: { w: .5, s: 1 } }, { id: "blanket", t: "Emergency blanket and whistle", hint: "Fits in a fist", uses: { w: .3, s: .4 } }, { id: "chair", t: "Folding stool", hint: "Breaks would be so nice", uses: { w: 1.9, s: 4 }, dud: "Lovely for the four times you sat down. You carried it the other 95% of the day. A piece of foam pad does the job." },
      { id: "ax", t: "Hatchet", hint: "It looks outdoorsy", uses: { w: 1.8, s: 2 }, dud: "Nothing on a day hike needs chopping, and living trees shouldn’t be." }, { id: "poles", t: "Trekking poles", hint: "Easier on the knees", uses: { w: 1.1, s: 1 } }
    ],
    events: [
      { t: "Mile 1: thirsty already.", need: ["water"], ok: "You sip as you go, a little at a time. Two quarts on your back is a fair start for a cool ten miles.", bad: "You’re borrowing sips from everyone by mile 2, and now the whole group is short." },
      { t: "Mile 2: a warm spot on your heel.", need: ["aid"], ok: "You stop, dry the skin and stick on moleskin. Four minutes, and it never becomes a blister.", bad: "You hope that it’ll go away. By mile 5 it’s a blister, and you limp the second half." },
      { t: "Mile 3: a trail split with no sign, and no bars on the phone.", need: ["map"], ok: "You match the creek and the bend in the trail to the map. Left it is.", bad: "The group votes. The group is wrong, by a mile and a half." },
      { t: "Mile 4: bare rock, bright sun, a dry wind.", need: ["sun"], ok: "Hat, glasses, sunscreen. Cool air fools people, but the sun burns just the same.", bad: "It didn’t feel hot, so nobody noticed. Your nose and neck are hot and sore by lunch." },
      { t: "Mile 5: lunch in the wind. Everyone stops moving and cools off fast.", need: [["fleece", "hood"]], ok: "On goes the warm layer, before you start to shiver.", bad: "You gulp lunch and hop from foot to foot. Skipping a real rest catches up with you later." },
      { t: "Mile 6: the bottles are empty.", need: [["filter", "third"]], ok: "You have a way to get more water, and you use it.", bad: "The creek is right there, and it isn’t safe to drink untreated. That’s a hard thing to look at." },
      { t: "Mile 7: it pours for half an hour.", need: ["rain", "socks"], ok: "Jacket on. Afterward you dry your feet and change your socks, and the last miles feel fresh.", bad: "Either your shirt is soaked or your feet are squelching. Wet clothes chill you, and wet skin blisters. You needed a rain jacket and dry socks." },
      { t: "Mile 8: Tomás feels shaky and grumpy.", need: ["food"], ok: "A break, some water and your extra snacks, and ten minutes later Tomás is telling jokes.", bad: "Everyone ate everything at noon. The pace drops to a crawl." },
      { t: "Mile 9: an ankle rolls. Help is on the way, and all of you wait with the patient.", need: ["blanket", "lamp"], ok: "Blanket around the patient, whistle ready, headlamps on when it gets dark at 6:45. A long evening, but a calm one.", bad: "You sit still in the cold and the dark, missing a blanket, a light or both. Nobody planned to be out this late. That’s why you pack for it." }
    ]
  }));

  // ---------- 7. turn back or go on? ----------
  SS.add("hi-turn", SS.decide({
    title: "Turn back or go on?", intro: "You’re leading the patrol to the top of Lantern Rock and back, ten miles in all. Two adult leaders walk at the back, and they’ve asked you to make the calls. They’ll step in only if somebody’s about to get hurt.",
    meters: [{ id: "d", label: "Daylight to spare", start: 55 }, { id: "g", label: "How the group feels", start: 62 }, { id: "s", label: "Safety margin", start: 50 }],
    rounds: [
      { head: "9:20 AM, trailhead", text: "A late bus. You’re 50 minutes behind the plan, and everybody’s itching to move.", choices: [
        { t: "Set a new turn-around time, 12:45, and tell everyone", set: { s: 10, g: -4, d: 4 }, flag: "turn", say: "A few groans. But now there’s a number that was picked by calm people at the trailhead, not by excited people near the top." },
        { t: "Walk faster to win back the time", set: { d: 14, g: -14, s: -4 }, say: "You do gain time. You also hear a lot less talking, which means that people are out of breath." },
        { t: "Keep the pace, skip the first two breaks", set: { d: 10, s: -10, g: 2 }, say: "It works for now. Nobody drank much, and nobody checked their feet." }] },
      { head: "10:30 AM, mile 2", text: "Ines keeps dropping back. New shoes, and a heel that’s “fine, really.”", choices: [
        { t: "Stop for 15 minutes, tape the heel, share out Ines’s load", set: { d: -10, s: 14, g: 6 }, flag: "heel", say: "The heel was warm and tender. Tape goes on, two people take a bottle each, and Ines stops saying “fine.”" },
        { t: "Put Ines in front to set the pace", set: { d: -8, g: 10, s: 2 }, say: "The group stays together, and the person who’d been left behind is now in charge of the speed. The heel is still rubbing." },
        { t: "Split up: a quick group and a slow one, an adult and a map with each", set: { d: 6, g: 4, s: -12 }, say: "Both groups get the pace they like. But Scouting asks for two adult leaders, and now each group has one. There are fewer hands if something goes wrong, and only one first aid kit has moleskin." }] },
      { head: "11:40 AM, last trees", text: "Ahead it’s open rock. The white clouds have grown tall, with flat gray bottoms. No thunder yet. The forecast said storms after 2 PM.", choices: [
        { t: "Take the forest loop. No summit, same distance", set: { s: 18, g: -14, d: 2 }, flag: "low", say: "Sighs all round. But the loop has a waterfall nobody expected, and there’s a thick roof of trees and a quick way down." },
        { t: "Wait here for 20 minutes and watch the sky", set: { d: -12, s: 8, g: -2 }, say: "The clouds keep growing. You didn’t gain a view, but you gained information." },
        { t: "Go now, touch the top, and come straight down", set: { g: 12, s: -16, d: 2 }, flag: "top", say: "Everyone’s excited. You’re also betting that the forecast is right to the hour." }] },
      { head: "12:40 PM, almost there", when: function (m, f) { return !f.low; }, text: function (m, f) { return "The top is 10 minutes away. " + (f.turn ? "Your turn-around time is in 5 minutes. " : "You never set a turn-around time, and people are looking at you. ") + "“We came all this way,” says Jaylen. The wind just went cool."; }, choices: [
        { t: "Turn around here", set: { s: 18, g: -12, d: 8 }, flag: "turned", say: function (m, f) { return f.turn ? "“We said 12:45,” you say, and that’s that. It’s easier to keep a promise than to win an argument." : "It takes a few minutes of grumbling, because nobody agreed on this earlier. But down you go."; } },
        { t: "Give it exactly ten more minutes", set: { g: 12, s: -16, d: -8 }, flag: "summit", say: "The view is huge. So is the cloud. On the way down you hear the first long roll of thunder, and you’re still on bare rock." },
        { t: "Ask for a vote, and say that any one “no” means down", set: { g: 6, s: 8, d: -5 }, flag: "turned", say: "Ines says no, quietly. Two others look relieved. You’d never have known that they were worried." }] },
      { head: "2:15 PM, mile 7", text: function (m, f) { return (f.heel ? "Ines’s heel is holding up. " : "Ines is limping now, and the heel has blistered. ") + "Rain starts, and the thunder isn’t far off. You’re in thick woods, and it’s 3 miles to the cars by trail, or 1 mile down to a road where a ride could meet you."; }, choices: [
        { t: "Call for the pickup at the road", set: { s: 16, d: 14, g: -8 }, flag: "road", say: "Everyone’s in a dry van by 3. It isn’t ten miles, so it won’t count for requirement 4. The mountain will be there next month." },
        { t: "Keep walking the trail in the woods, spread out, no stops at lone trees or open spots", set: { g: 4, d: 4, s: -8 }, say: "No place outside is safe in a thunderstorm, but thick, even woods beat open rock. You keep heading for the cars, the one place that is." },
        { t: "Wait under the trees, eat, and change socks until it eases", set: { d: -14, g: 10, s: -4 }, say: "Warm layers, food and dry socks do everyone good. Time and the storm both keep moving." }] },
      { head: "4:30 PM", when: function (m, f) { return !f.road; }, text: "Two miles to go. The light’s getting low, and people have stopped talking.", choices: [
        { t: "A ten-minute stop: food, water, headlamps on heads", set: { d: -8, s: 12, g: 10 }, say: "Quiet people are usually hungry people. The jokes come back, and the lights are ready before you need them." },
        { t: "Push on without stopping", set: { d: 10, g: -14, s: -8 }, say: "You save the light and spend the last of everyone’s patience. Tired feet trip." },
        { t: "Text your contact at home that you’ll be late", set: { d: -3, s: 10, g: 2 }, say: "Now nobody at home will call for a search at 5:30. That was a promise in your trip plan." }] }
    ],
    end: function (m, f) {
      var low = Math.min(m.d, m.g, m.s), n = m.s >= 62 && m.d >= 42 && m.g >= 45 ? 3 : m.s >= 40 && m.d >= 28 && m.g >= 25 ? 2 : 1;
      return { stars: n, head: n === 3 ? "Home safe, and they’d follow you again." : n === 2 ? "Home, but one thing ran thin." : "Everyone got home. It was closer than it should have been.",
        html: "<p>" + (f.summit ? "You stood on the top. " : f.low ? "You swapped the summit for a waterfall. " : "The top is still there for another day. ") + (f.road ? "This one won’t count as a 10-mile hike, and that’s all it cost. " : "") + (n === 3 ? "You spent time on people early, and you decided things before you were tired." : low === m.d ? "Daylight was your tightest spot. Which decision used the most of it?" : low === m.g ? "The group paid for it. Where could you have listened sooner?" : "Your safety margin was the thin one. Which “just this once” was the biggest?") + "</p><p>There’s more than one good way through this day. Try leading it differently.</p>" };
    }
  }));

  // ---------- 8. foot detective ----------
  function foot(o) {
    var s = o.s, i, toes = [[118, 62, 13, 18], [146, 58, 9, 14], [167, 65, 8.5, 13], [186, 77, 8, 12], [202, 93, 7.5, 11]], r = '<svg viewBox="0 0 480 270" role="img" aria-label="' + o.label + '"><rect width="480" height="270" fill="#F7F5EF"/>' + txt(150, 26, "The foot, from above", 15) + txt(360, 26, "The shoe", 15);
    r += '<path d="M106 78Q98 120 108 156Q112 196 116 220Q130 252 154 246Q176 238 176 208Q178 170 200 136Q214 112 208 96Q168 38 106 78z" fill="' + s + '"/>'; toes.forEach(function (t, k) { r += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + t[3] + '" fill="' + s + '" stroke="' + INK + '" stroke-opacity=".25" stroke-width="1.500"/><path d="M' + (t[0] - t[2] * .5) + " " + (t[1] - t[3] * .35) + "q" + t[2] * .5 + "-" + t[3] * .6 + " " + t[2] + " 0v" + t[3] * .4 + "h-" + t[2] + 'z" fill="' + (o.nail && k < 2 ? "#5A3A5E" : "#FBEFE6") + '" stroke="' + INK + '" stroke-opacity=".35"/>'; });
    if (o.damp) for (i = 0; i < 6; i++) r += '<path d="M' + (112 + i * 14) + " " + (112 - (i % 2) * 8) + 'q7-5 14 0t14 0" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>';
    if (o.spot) r += '<circle cx="' + o.spot[0] + '" cy="' + o.spot[1] + '" r="' + (o.spot[2] || 15) + '" fill="#C8453A" opacity=".55"/><circle cx="' + o.spot[0] + '" cy="' + o.spot[1] + '" r="' + ((o.spot[2] || 15) + 6) + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/>';
    if (o.bubble) r += '<ellipse cx="' + o.spot[0] + '" cy="' + o.spot[1] + '" rx="12" ry="10" fill="#FBEFE6" stroke="' + INK + '" stroke-width="1.500"/>'; if (o.crease) r += '<path d="M180 96q16 8 26 24" stroke="' + INK + '" stroke-width="3" fill="none"/>';
    r += '<path d="M280 190V96q0-10 12-10h34q10 0 12 12l6 34 62 24q34 12 34 40v14H280z" fill="#8A5A3B" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M274 208h170q0 20-16 20H282q-10 0-8-20z" fill="#3A2A20"/>';
    r += '<path d="' + (o.lace === "loose" ? "M318 100q20-10 26 6M322 118q24-12 30 6M328 136q26-10 34 8M344 152q22-6 34 10" : "M320 102l20 4M324 118l20 4M330 134l24 6M346 150l26 8") + '" stroke="#F2B632" stroke-width="4" fill="none" stroke-linecap="round"/>' + (o.toebox ? '<path d="M432 196l18-16M444 200l18-10" stroke="#A6321C" stroke-width="4" stroke-linecap="round"/>' : "") + (o.wetshoe ? '<path d="M300 236q-7 10 0 13q7-3 0-13zM350 236q-7 10 0 13q7-3 0-13zM400 236q-7 10 0 13q7-3 0-13z" fill="#3E7CB1"/>' : "");
    return r + txt(360, 262, o.cap, 15, "middle", INK, 600) + "</svg>";
  }
  SS.add("hi-foot", SS.detect({
    title: "Foot detective", intro: "Five hikers, five sore feet. You can’t check everything while the group waits, so pick the clues that tell you <strong>why</strong>. Fix the cause and the skin gets better by itself.", verb: "Check",
    cases: [
      { name: "Mile 3: Amina’s warm heel", checks: 3, art: foot({ s: SKIN[2], spot: [146, 232], lace: "loose", cap: "laces relaxed at the ankle", label: "A foot with a sore spot on the heel, beside a shoe with loose laces" }), story: "The back of Amina’s heel feels warm. It’s tender when you press it, and there’s no bubble. It’s been uphill all morning.",
        clues: [{ t: "Watch a few steps from behind", key: true, say: "The heel lifts inside the shoe with every uphill step." }, { t: "Tug the laces", key: true, say: "Tight at the toes, loose at the ankle." }, { t: "Feel the sock", say: "Dry, wool blend, no wrinkles." }, { t: "Check the toenails", say: "Trimmed short. No trouble there." }, { t: "Ask how old the shoes are", say: "Six months. They’ve never done this on flat ground." }],
        stages: [{ ask: "What’s causing it?", answers: [{ t: "The heel is slipping up and down", ok: true, why: "The skin sticks to the sock while the bone moves underneath. Thousands of small tugs are what make a blister." }, { t: "The socks are too wet", why: "They’re dry. Damp skin does blister sooner, but that isn’t today’s clue." }, { t: "The shoes are brand new", why: "They’re six months old. Something changed today: a long climb." }] },
          { ask: "What do you do now?", answers: [{ t: "Tape the spot, and relace to lock the heel", ok: true, why: "Tape protects the skin, and snug ankle lacing stops the slipping. Only one of the two would be half a fix." }, { t: "Tape the spot and walk on as before", why: "The tape helps, but the heel still slips. In a mile or two the tape rubs loose." }, { t: "Wait for camp, since it isn’t a blister", why: "Now is when it’s a five-minute job. Later it’s a wound." }] }] },
      { name: "Mile 6: Ravi’s wrinkled soles", checks: 3, art: foot({ s: SKIN[1], damp: 1, lace: "ok", wetshoe: 1, cap: "dripping since the creek", label: "A foot with soft, wrinkled skin, beside a wet shoe" }), story: "Ravi’s feet feel slippery, soft and wrinkled, like after a long bath. Nothing hurts much yet.",
        clues: [{ t: "Wring out a sock", key: true, say: "Water runs out. They’re thick cotton." }, { t: "Ask what’s in the pack", key: true, say: "One dry pair of wool-blend socks, at the very bottom." }, { t: "Tug the laces", say: "Snug and even." }, { t: "Feel for sore spots", say: "Two warm, tender patches under the ball of the foot." }, { t: "Check the shoe size", say: "A finger’s width in front of the toes. Good fit." }],
        stages: [{ ask: "What’s the real problem?", answers: [{ t: "Soaked skin that grips and tears easily", ok: true, why: "Wet skin has more friction and gives out sooner. The tender patches are the first sign." }, { t: "Shoes that are a size too small", why: "There’s a finger’s width of room. The fit is fine." }, { t: "Not enough calluses yet", why: "Feet do toughen over weeks, but thick calluses can add to the tugging. Water is today’s problem." }] },
          { ask: "Pick a plan.", answers: [{ t: "Dry the feet well, change socks, hang the wet pair", ok: true, why: "Ten minutes of air and dry wool, and the damp pair dries on the outside of the pack for a second swap." }, { t: "Pour foot powder into the wet socks", why: "Wet powder clumps and can rub like grit. Dry the skin first. Studies haven’t found that powder prevents blisters." }, { t: "Go barefoot until everything dries", why: "Rocks, thorns and glass are worse than wet socks." }] }] },
      { name: "Mile 8, going down: Skyler’s toes", checks: 3, art: foot({ s: SKIN[0], nail: 1, lace: "loose", toebox: 1, cap: "toes bumping the front", label: "A foot with two dark toenails, beside a shoe with marks at the toe" }), story: "It’s a long downhill. Skyler’s two biggest toes throb, and the nails are turning dark.",
        clues: [{ t: "Look at the toenails", key: true, say: "They reach past the ends of the toes." }, { t: "Tap the toe of the shoe on a rock", key: true, say: "The foot slides forward and hits the front." }, { t: "Feel the sock", say: "A little damp, nothing special." }, { t: "Look at the heel", say: "Perfectly fine." }, { t: "Ask about lunch", say: "Eaten. Skyler would like you to stop asking about lunch." }],
        stages: [{ ask: "Why is this happening?", answers: [{ t: "The foot slides forward and long nails hit first", ok: true, why: "Every downhill step taps the nails. After a few thousand taps, they bruise." }, { t: "The heel is rubbing on the way down", why: "The heel looks fine. Downhill trouble shows up at the front." }, { t: "The socks are too thick", why: "They might make a shoe tight, but the tapping test points to sliding." }] },
          { ask: "Best fix for the last 2 miles?", answers: [{ t: "Snug the laces over the top of the foot, take short steps", ok: true, why: "That holds the foot back. At home, trim nails straight across a few days before each long hike. See a doctor if a nail is very painful." }, { t: "Loosen everything to give the toes room", why: "It feels like the kind thing to do, but a looser shoe lets the foot slide farther." }, { t: "Hurry down to get it over with", why: "Longer, harder steps mean harder bumps." }] }] },
      { name: "Mile 2: Mateo’s mystery itch", checks: 2, art: foot({ s: SKIN[3], spot: [198, 116, 11], crease: 1, lace: "ok", cap: "nothing to see from outside", label: "A foot with a sore line beside the little toe" }), story: "Something is rubbing beside Mateo’s little toe. It started ten minutes after the sandy stretch.",
        clues: [{ t: "Turn the shoe upside down", key: true, say: "Out comes a teaspoon of sand and one tiny pebble." }, { t: "Look at the sock on the foot", key: true, say: "There’s a fold right across the sore place." }, { t: "Tug the laces", say: "Snug, even, double-knotted." }, { t: "Ask about old injuries", say: "None. There’s a long story about a skateboard, though." }],
        stages: [{ ask: "What do you tell Mateo?", answers: [{ t: "Stop now, shake everything out, smooth the sock", ok: true, why: "Two minutes. A crease or a grain of sand does its damage the same way all day long." }, { t: "Put moleskin over the sore place and carry on", why: "Now there’s moleskin, a fold and sand in there. Take the cause out first." }, { t: "Pull on a second pair of socks for padding", why: "Two pairs in a shoe that fits one make it tight, and the sand is still inside." }] }] },
      { name: "Mile 15: Noor’s bubble", checks: 3, art: foot({ s: SKIN[4], spot: [146, 230, 16], bubble: 1, lace: "ok", cap: "5 miles to go", label: "A foot with a clear blister on the heel" }), story: "Too late for prevention. Noor has a clear blister the size of a dime on the heel, and there are 5 miles to go.",
        clues: [{ t: "Look at the bubble closely", key: true, say: "Clear fluid, skin unbroken, no warmth or color spreading out." }, { t: "Ask how much it hurts", key: true, say: "Sore with the shoe on. Fine with the shoe off." }, { t: "Open the first aid kit", say: "Moleskin, gauze, tape, scissors, wipes, gloves." }, { t: "Ask about health conditions", say: "No diabetes and no trouble with blood flow." }, { t: "Check the time", say: "3:10 PM. There’s time to do it properly." }],
        stages: [{ ask: "What about the bubble itself?", answers: [{ t: "Leave it whole. The skin is a clean cover", ok: true, why: "Unbroken skin keeps germs out. Mayo Clinic says to leave it alone unless it’s too painful." }, { t: "Pop it now, so that the shoe fits better", why: "That trades a sealed blister for an open wound inside a sweaty shoe." }, { t: "Peel off the loose skin so it can air out", why: "That skin is the best bandage there is. Taking it off leaves raw skin." }] },
          { ask: "How do you cover it for 5 miles?", answers: [{ t: "A moleskin ring around it, gauze on top, tape", ok: true, why: "The ring takes the pressure, so the shoe pushes on the pad and not on the bubble. Stack rings if one isn’t tall enough." }, { t: "Duct tape straight onto the blister", why: "It works on gear. On a blister, pulling it off can take the skin with it, and the American Hiking Society warns about germs under it." }, { t: "A thick wad of gauze pressed on top", why: "A lump makes the shoe tighter right over the sore place. Pad around it, not on it." }] },
          { ask: "Afterward, which sign means Noor should see a doctor?", answers: [{ t: "Color spreading out from it, warmth, pus, more pain", ok: true, why: "Those are signs of infection. Someone with diabetes or poor blood flow should be extra careful from the start." }, { t: "The clear fluid soaks away in a few days", why: "That’s healing the way it should." }, { t: "The skin over it dries out and gets papery", why: "Normal too. Leave it in place while new skin grows underneath." }] }] }
    ]
  }));
})();
