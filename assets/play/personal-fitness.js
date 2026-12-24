// needs: think.js
/* Activities for Personal Fitness. House rule for this file: no food counting, no weights, no body sizes and no comparing people. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D";
  var P = {
    kofi: { s: "#6B4226", h: "#15100E", c: "#1F6B45", l: "#17406B" },
    lin: { s: "#F0C8A0", h: "#1E1712", c: "#B4531A", l: "#3A4A5C", t: "bun" },
    ana: { s: "#B87B50", h: "#3A2417", c: "#5B3A8E", l: "#1F4D3A", t: "cover", k: "#17406B" },
    idris: { s: "#8A5A3B", h: "#1B1210", c: "#A6321C", l: "#17406B", t: "locs" },
    marisol: { s: "#D9A273", h: "#5B3A1E", c: "#17406B", l: "#3A4A5C", t: "tail" },
    tuan: { s: "#E3B98C", h: "#201813", c: "#2F6B50", l: "#17406B" }
  };
  function n1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, size, o) { o = o || {}; return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (o.w || 700) + '" text-anchor="' + (o.a || "middle") + '" fill="' + (o.f || INK) + '">' + s + "</text>"; }
  function limb(p, col, w) { return '<path d="M' + p.map(function (q) { return n1(q[0]) + " " + n1(q[1]); }).join("L") + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  /* a head in side view, facing right. mood: calm, talk, puff, gasp, sore, sleepy, sing */
  function head(x, y, o, mood) {
    var m = { calm: '<path d="M5 5q3 2 5.500 0" stroke="#1B1F1D" stroke-width="1.700" fill="none" stroke-linecap="round"/>', talk: '<ellipse cx="8" cy="5.500" rx="2.600" ry="2.200" fill="#5A1F18"/>', sing: '<ellipse cx="8" cy="5.500" rx="3" ry="3.600" fill="#5A1F18"/>', puff: '<ellipse cx="8.500" cy="5.500" rx="2.800" ry="3" fill="#5A1F18"/><path d="M2 -7l5 1.500" stroke="#1B1F1D" stroke-width="1.500"/>', gasp: '<ellipse cx="8" cy="6" rx="3.600" ry="4.200" fill="#5A1F18"/><path d="M2 -8l6 3" stroke="#1B1F1D" stroke-width="1.600"/>', sore: '<path d="M5 7q3-3 5.500 0" stroke="#1B1F1D" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M2 -7l6 2" stroke="#1B1F1D" stroke-width="1.500"/>', sleepy: '<ellipse cx="8" cy="6" rx="2.400" ry="3" fill="#5A1F18"/>' }[mood || "calm"];
    var eye = mood === "sleepy" ? '<path d="M3 -1.500h5" stroke="#1B1F1D" stroke-width="1.800" stroke-linecap="round"/>' : '<circle cx="6" cy="-2" r="1.700" fill="#1B1F1D"/>';
    /* the back of the hair: a tail, a bun, locs, or a head covering. No t means short hair */
    var bk = { tail: '<path d="M-10 0Q-18 5-16 20" stroke="' + o.h + '" stroke-width="7" fill="none" stroke-linecap="round"/>', bun: '<circle cx="-12" cy="-9" r="6" fill="' + o.h + '"/>', locs: '<path d="M-10 2L-13 18M-6 4L-8 19M-2 6L-3 18" stroke="' + o.h + '" stroke-width="3.600" fill="none" stroke-linecap="round"/>' }[o.t] || "";
    var hr = o.t === "cover" ? '<path d="M10 -10Q0 -18-10 -12Q-17 -4-14 9L-17 18L6 17Q4 12 1 10Q-3 2 1 -5Q4 -9 10 -10z" fill="' + o.k + '"/>' : '<path d="M11 -5.500A12.500 12.500 0 1 0 -8 9.500Q-9 2-4 -3Q4 -4 11 -5.500z" fill="' + o.h + '"/><circle cx="-3.500" cy="1.500" r="2.800" fill="' + o.s + '"/>';
    return '<g transform="translate(' + n1(x) + " " + n1(y) + ')">' + bk + '<circle r="12.500" fill="' + o.s + '"/>' + hr + eye + m + "</g>";
  }
  /* runner in side view, feet near y = 0. t is the moment in the stride, big is 0 (standing) to 1 (fast) */
  function runner(o, t, big, mood) {
    var A = 0.22 + big * 0.62, hip = [0, -46 + Math.abs(Math.sin(t)) * -3 * big], sh = [4 + big * 7, hip[1] - 33], s = "";
    function leg(ph) {
      var a = Math.sin(ph) * A + 0.08, bend = 0.12 + Math.max(0, Math.cos(ph)) * (0.5 + big * 1.1), k = [hip[0] + Math.sin(a) * 22, hip[1] + Math.cos(a) * 22], f = [k[0] + Math.sin(a - bend) * 21, k[1] + Math.cos(a - bend) * 21];
      return limb([hip, k], o.l, 11) + limb([k, f], o.s, 7.500) + limb([f, [f[0] + 7, f[1] + 1 - Math.sin(a - bend) * -5]], "#2B2F2D", 6.500);
    }
    function arm(ph) {
      var a = Math.sin(ph) * A * 1.05, e = [sh[0] + Math.sin(a) * 16, sh[1] + 5 + Math.cos(a) * 16], b = a + 0.5 + big * 1.1, w = [e[0] + Math.sin(b) * 15, e[1] + Math.cos(b) * 15];
      return limb([[sh[0], sh[1] + 5], e], o.c, 7.500) + limb([e, w], o.s, 6.500);
    }
    s += '<g opacity=".72">' + arm(t) + "</g>" + leg(t + Math.PI) + leg(t);
    s += limb([[hip[0], hip[1] - 2], [sh[0], sh[1] + 5]], o.c, 18) + arm(t + Math.PI) + limb([[sh[0] + 1, sh[1]], [sh[0] + 2, sh[1] - 5]], o.s, 8);
    return s + head(sh[0] + 4, sh[1] - 15, o, mood);
  }
  /* wheelchair user in side view, wheels on y = 0. t is the moment of the push */
  function roller(o, t, big, mood) {
    var c = [0, -24], sp = "", i, sh = [2 + big * 8, -78], hip = [-3, -42], a = Math.sin(t) * (0.35 + big * 0.35);
    for (i = 0; i < 6; i++) sp += '<path d="M0 0L' + n1(Math.cos(t * 0.5 + i * Math.PI / 3) * 22) + " " + n1(Math.sin(t * 0.5 + i * Math.PI / 3) * 22) + '" stroke="#9AA6AE" stroke-width="1.500"/>';
    var hand = [c[0] + Math.sin(a + 0.15) * 23, c[1] - Math.cos(a + 0.15) * 23], el = [(sh[0] + hand[0]) / 2 - 9, (sh[1] + hand[1]) / 2 + 3];
    return '<path d="M-18 -62L-15 -36H20L30 -10H38" stroke="#4B5A66" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="-6" r="6" fill="#fff" stroke="#2B2F2D" stroke-width="3"/>' +
      limb([hip, [21, -44]], o.l, 12) + limb([[21, -44], [31, -18]], o.l, 9) + limb([[32, -15], [41, -14]], "#2B2F2D", 7) +
      limb([hip, [sh[0], sh[1] + 6]], o.c, 18) + limb([[sh[0] + 1, sh[1]], [sh[0] + 2, sh[1] - 5]], o.s, 8) + head(sh[0] + 4, sh[1] - 15, o, mood) +
      '<g transform="translate(0 -24)"><circle r="23" fill="#fff" fill-opacity=".35" stroke="#2B2F2D" stroke-width="4"/>' + sp + '<circle r="17" fill="none" stroke="#7C8B96" stroke-width="2"/><circle r="4" fill="#2B2F2D"/></g>' +
      limb([[sh[0], sh[1] + 5], el], o.c, 8) + limb([el, hand], o.s, 7);
  }
  function animate(el, draw) {
    draw(0.9); if (SS.reduce || !window.requestAnimationFrame) return;
    var last = null, t = 0.9;
    (function step(now) { if (!document.body.contains(el)) return; if (last != null) t = draw(t, Math.min(0.06, (now - last) / 1000)); last = now; window.requestAnimationFrame(step); })(null);
  }

  // ---------- talk test lab ----------
  SS.add("pf-talk", SS.custom({
    title: "Talk test lab", kind: "Simulation", intro: "You’re the coach. Set the speed, listen to how each Scout talks, and find the right effort. The same speed won’t work twice.",
    note: "The speeds and pulse numbers are made up for the game. The talk test is real, and so is counting your pulse for 15 seconds and multiplying by four.",
    mount: function (body, api) {
      var S = [
        { who: "kofi", name: "Kofi", ride: runner, k: 0.95, add: 0.4, want: [1.8, 4.3], head: "1. Warm-up", ask: "Kofi is just starting. Find an <strong>easy</strong> pace, where singing is still possible.", yes: "A warm-up should feel almost too easy. Give it 5 to 10 minutes so muscles and heart can get ready." },
        { who: "lin", name: "Lin", ride: roller, k: 1.0, add: 0.8, want: [5, 6.700], head: "2. The main part", ask: "Lin is pushing laps on the greenway. Find a <strong>moderate</strong> effort: can talk, can’t sing.", yes: "Talking in sentences but no breath left for a song: that’s moderate, whether you run, roll, swim or dance." },
        { who: "kofi", name: "Kofi", ride: runner, k: 1.0, add: 2.7, want: [5, 6.700], hill: true, head: "3. The hill", ask: "Kofi was talking easily on the flat. Then came the hill. Keep the effort <strong>moderate</strong>.", yes: "Same Scout, slower speed, same effort. On a hill you hold the effort steady and let the speed drop." },
        { who: "ana", name: "Ana", ride: runner, k: 1.05, add: 2.1, want: [5, 6.700], hot: true, head: "4. A hot, sticky afternoon", ask: "It’s hot and humid. Ana wants yesterday’s speed, which was 5. Find <strong>moderate</strong> for today.", yes: "Heat makes the heart work harder at the same speed. Slow down, drink water and look for shade." },
        { who: "lin", name: "Lin", ride: roller, k: 0.8, add: 0.3, want: [5, 6.700], head: "5. Lin, eight weeks later", ask: "Same greenway, same Lin, eight weeks into the program. Find <strong>moderate</strong> again.", yes: "Last time you needed a slower speed for this effort. That gap is what fitness looks like, and only Lin’s own earlier number matters." },
        { who: "kofi", name: "Kofi", ride: runner, k: 1.0, add: 0.6, want: [7, 8.400], head: "6. A strong finish", ask: "Two brisk minutes, planned and approved. Find <strong>vigorous</strong>: only a few words before a breath.", yes: "Vigorous means a few words at a time. It isn’t gasping. If no words come out at all, that’s past the plan." },
        { who: "ana", name: "Ana", ride: runner, k: 0.9, add: 1.2, want: null, trouble: true, head: "7. Listen closely", ask: "Ana has asthma. Set a moderate effort and listen to what they say.", yes: "Right. A tight chest or whistling breath is a stop sign, not a pace problem. Ana sits up, follows their asthma plan, and an adult stays with them. If it doesn’t ease, call 911." }
      ];
      var i = 0, v = 2, first = 0, tries = 0, over = false, art = h("div.pl-art", { "aria-hidden": "true" }), d = SS.dots(S.length), hd = h("p.pl-nodeh"), ask = h("p.pl-story"), says = h("p.pl-ask", { "aria-live": "polite" }), fb = SS.feedback(), pulse = h("p.pl-how", { "aria-live": "polite" }), act = h("p.pl-actions"), nextRow = h("p.pl-actions");
      function eff() { var s = S[i]; return SS.clamp(v * s.k + s.add * (v > 0 ? 1 : 0), 0, 10); }
      function speech() {
        var e = eff(), s = S[i];
        if (v < 0.5) return "I’m standing still. Are we starting?";
        if (s.trouble) return e < 4 ? "Hm. My chest feels a bit tight. Probably nothing?" : "My chest is tight... it whistles... when I breathe.";
        if (e < 1.8) return "This is slower than my walk to class. La, la, laaa.";
        if (e < 4.400) return "Row, row, row your boat, gently down the stream...";
        if (e < 5) return "Row, row, row... no, that ran out of air. I can talk, though.";
        if (e <= 6.700) return "I can tell you about my whole weekend, but please don’t make me sing it.";
        if (e < 7) return "I can talk... in short bits.";
        if (e <= 8.400) return "Can’t chat... need air... still OK.";
        return "... (big gasp) ... (big gasp) ...";
      }
      function mood() { var e = eff(); return S[i].trouble ? "sore" : v < 0.5 ? "calm" : e < 4.400 ? "sing" : e <= 6.700 ? "talk" : e <= 8.400 ? "puff" : "gasp"; }
      function draw(t, dt) {
        var s = S[i], o = P[s.who], e = eff(), big = SS.clamp(v / 9, 0.05, 1); dt = dt || 0;
        if (v >= 0.5) t += dt * (2.500 + v * 1.1);
        var off = (t * 26) % 120, sky = s.hot ? "#FFE9C2" : "#DCEBF5", r = '<svg viewBox="0 0 480 236"><rect width="480" height="236" fill="' + sky + '"/>', j;
        r += s.hot ? '<circle cx="420" cy="40" r="24" fill="#F2B632"/><path d="M420 4v-2M420 78v8M384 40h-10M456 40h12M394 14l-8-8M446 66l8 8M394 66l-8 8M446 14l8-8" stroke="#F2B632" stroke-width="5" stroke-linecap="round"/>' : '<g fill="#fff"><ellipse cx="410" cy="36" rx="34" ry="12"/><ellipse cx="390" cy="28" rx="18" ry="11"/></g>';
        r += '<path d="M0 150Q80 96 170 142T350 132T480 146V236H0z" fill="#B9D3BE"/><g transform="' + (s.hill ? "rotate(-9 240 200)" : "") + '">';
        for (j = -1; j < 6; j++) { var x = j * 120 - off; r += '<rect x="' + n1(x + 38) + '" y="142" width="7" height="50" fill="#6E5136"/><circle cx="' + n1(x + 41) + '" cy="130" r="19" fill="#2F6B50"/>'; }
        r += '<rect x="-60" y="188" width="620" height="100" fill="#C9A77C"/><path d="M-60 188H560" stroke="#8D6E49" stroke-width="3"/>';
        for (j = -1; j < 11; j++) r += '<path d="M' + n1(j * 60 - off / 2) + ' 214h26" stroke="#E7D3B5" stroke-width="4" stroke-linecap="round"/>';
        r += g(150, 206, 1.22, s.ride(o, t, big, mood()));
        if (e > 6.700 && v >= 0.5) { var p = Math.abs(Math.sin(t)); r += '<g fill="#fff" stroke="#9FB4C2" stroke-width="1.500"><circle cx="' + n1(192 + p * 10) + '" cy="92" r="5"/><circle cx="' + n1(204 + p * 14) + '" cy="86" r="7"/></g>'; }
        r += "</g>";
        // breaths: how big the chest is moving
        var br = 5 + e * 1.7, q = Math.sin(t * (0.6 + e / 14)); r += '<rect x="322" y="96" width="146" height="58" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>' + txt(395, 114, "Breathing", 14) + '<path d="M334 136' + [0, 1, 2, 3].map(function (z) { return "q" + 7.600 + " " + n1(-br * (0.85 + q * 0.15)) + " 15.200 0t15.200 0"; }).join("") + '" stroke="#17406B" stroke-width="3" fill="none" stroke-linecap="round"/>';
        art.innerHTML = r + "</svg>"; return t;
      }
      var sl = SS.slider("Speed", 0, 10, 0.5, v, function (x) { return x === 0 ? "stopped" : String(x); }, function (x) { v = x; pulse.textContent = ""; fb.reset(); talk(); });
      function talk() { says.textContent = S[i].name + ": “" + speech() + "”"; if (SS.reduce) draw(0.9); }
      function judge(stop) {
        if (over) return; var s = S[i], e = eff(), ok = stop ? !!s.trouble : !!s.want && e >= s.want[0] && e <= s.want[1]; tries++;
        if (ok) {
          if (tries === 1) first++; d.mark(i, tries === 1); over = true;
          fb.say(true, s.yes); SS.clear(act); sl.input.disabled = true;
          var b = SS.btn(i === S.length - 1 ? "See how you did" : "Next Scout", function () { i++; if (i < S.length) { start(); hd.parentNode.focus({ preventScroll: true }); } else end(); }); SS.clear(nextRow).appendChild(b); b.focus({ preventScroll: true }); return;
        }
        if (stop) return fb.say(false, "Stopping is never wrong if you’re worried, but " + s.name + " is breathing fine and can still answer. Adjust the speed instead.");
        if (s.trouble) return fb.say(false, "Read the words again. Is this someone who needs a different speed, or something else?");
        fb.say(false, e < s.want[0] ? "Too easy for this part. " + s.name + " still has more breath than the goal allows." : "Too hard for this part. " + s.name + " has less breath than the goal needs. Ease off.");
      }
      function start() {
        over = false; tries = 0; v = 2; sl.input.disabled = false; sl.set(v); d.now(i); hd.textContent = S[i].head; ask.innerHTML = S[i].ask; fb.reset(); pulse.textContent = ""; SS.clear(nextRow); SS.clear(act);
        act.appendChild(SS.btn("Hold this pace", function () { judge(false); }));
        act.appendChild(SS.btn("Count the pulse", function () { var b = Math.round((74 + eff() * 11.500) / 4); pulse.innerHTML = "You feel <strong>" + b + " beats in 15 seconds</strong>. Times four, that’s " + b * 4 + " a minute."; }, "btn-outline"));
        act.appendChild(SS.btn("Stop and check on them", function () { judge(true); }, "btn-outline")); talk();
      }
      function end() { SS.clear(body); api.finish(first, S.length, h("p", "You set " + first + " of " + S.length + " right on the first try. The speed changed every time. The way people talked didn’t."), first === S.length ? "You coach with your ears." : null, true); }
      var stage = h("div.pl-stage", { tabindex: "-1" }, hd, ask); body.appendChild(d); body.appendChild(stage); body.appendChild(art); body.appendChild(says); body.appendChild(sl); body.appendChild(pulse); body.appendChild(act); body.appendChild(fb); body.appendChild(nextRow);
      start(); animate(art, draw);
      api._x = { set: function (x) { v = x; sl.set(x); talk(); }, go: function (st) { judge(st); }, next: function () { nextRow.firstChild.click(); }, sol: function () { var s = S[i], x; if (s.trouble) return null; for (x = 0; x <= 10; x += 0.5) { v = x; if (eff() >= s.want[0] && eff() <= s.want[1]) return x; } }, n: S.length };
    },
    selftest: function (host, assert, api) {
      var x = api._x, i, seen = {}; for (i = 0; i < x.n; i++) { var s = x.sol(); assert(s !== undefined, "no speed works in stage " + i); if (s == null) x.go(true); else { seen[s] = 1; x.set(s); x.go(false); } x.next(); }
      assert(SS.best("pf-talk") === 3, "right paces get three stars"); assert(Object.keys(seen).length >= 4, "speeds should differ " + Object.keys(seen));
      localStorage.clear(); api.restart(); x = api._x; for (i = 0; i < x.n; i++) { x.set(10); x.go(false); var t = x.sol(); if (t == null) x.go(true); else { x.set(t); x.go(false); } x.next(); } assert(SS.best("pf-talk") < 3, "always flat out must not win");
    }
  }));

  // ---------- coach a 12-week program ----------
  SS.add("pf-coach", SS.custom({
    title: "Twelve weeks with a coach: you", kind: "Simulation", intro: "Pick a Scout, set each week’s plan and watch what their body does with it. Tests come after weeks 4, 8 and 12. Life gets in the way, too.",
    note: "The numbers are made up for the game. The ideas are real: build up slowly, take rest days, change things around, and compare a Scout only with their own first test.",
    mount: function (body, api) {
      var K = [{ id: "idris", name: "Idris", ride: runner, how: "jogs and walks", base: 70, line: "Idris walks to school and wants to run a full mile without stopping." }, { id: "marisol", name: "Marisol", ride: roller, how: "pushes a wheelchair on the river path", base: 85, line: "Marisol wants a faster push on the long, flat river path, and strong shoulders for the ramp at school." }];
      var EV = { 3: { h: "Rain all week", t: "The path is soaked. A neighbor’s covered walkway or the school gym will do.", k: "rain" }, 5: { h: "A nasty cold", t: "Fever, cough, no energy. The practitioner says to rest until the fever is gone, then only a little easy movement.", k: "cold" }, 7: { h: "Exam week", t: "Three exams. There are about 100 minutes in the whole week for training.", k: "exam" }, 10: { h: "Heat wave", t: "It’s hot by 9 in the morning. Everything will feel harder than it did last week.", k: "heat" } };
      var EF = [["Easy: could sing", 1], ["Medium: can talk", 1.5], ["Hard: a few words", 2.2]];
      var who, w, C, fit, sore, fun, hurt, hurts, last, tests, F, plan, mix;
      function choose() {
        SS.clear(body); body.appendChild(h("p.pl-story", "Who will you coach?"));
        body.appendChild(h("div.pl-choices", K.map(function (k) { return h("button.pl-choice", { type: "button", "data-k": k.id, onclick: function () { begin(k); } }, h("span", k.line)); })));
      }
      function begin(k) { who = k; w = 1; C = k.base; fit = 100; sore = 5; fun = 70; hurt = 0; hurts = 0; last = k.base; tests = [100]; F = [100]; plan = { d: 3, m: 20, e: 0 }; mix = 0; screen(); }
      function load(p) { return p.d * p.m * EF[p.e][1]; }
      function live(p, m) {
        var ev = (EV[w] || {}).k, L = load(p), cap = C, say = [], x;
        if (hurt) { hurt--; fit -= 1.5; C *= 0.93; sore = Math.max(0, sore - 45); fun = SS.clamp(fun - 5, 0, 100); say.push("No training. " + who.name + " rests the sore spot, sees the practitioner and does only what’s allowed. Fitness slips a little."); return done(say, 0); }
        if (ev === "cold") cap = C * 0.32; if (ev === "heat") L *= 1.25;
        x = L / cap;
        if (ev === "cold") { if (x > 1) { fit -= 2; sore += 40; fun -= 10; say.push("Training hard while sick made the cold last longer, and " + who.name + " feels wrung out."); } else { fun += 2; say.push("Rest was the right training. A week off barely dents fitness."); } }
        else if (x < 0.5) { fit -= 0.6; C *= 0.98; say.push("That was too little to change anything. The body had no reason to build."); }
        else if (x < 0.85) { fit += 0.4; say.push("Pleasant and easy, but " + who.name + " has outgrown this plan. Progress has nearly stopped."); }
        else if (x <= 1.3) { fit += 2.700; C *= 1.09; say.push("About right: a bit more than the body is used to, and enough rest to build on it."); }
        else if (x <= 1.700) { fit += 2; C *= 1.05; sore += 34; say.push("A big jump. Legs, arms and mood all complain."); }
        else { fit += 0.6; sore += 58; say.push("Way more than the body was ready for. Everything aches, even on the stairs or the ramp."); }
        if (p.d <= 5) sore -= 24; else if (p.d === 6) { sore += 6; say.push("Only one rest day left little time to repair."); } else { sore += 24; fun -= 5; say.push("Seven days, no rest day. The body repairs itself on days off, and there weren’t any."); }
        if (p.e === 2 && p.d > 3) { sore += (p.d - 3) * 10; fun -= 4; say.push("Hard days back to back wear people down."); }
        if (ev === "exam") { if (p.d * p.m > 110) { fun -= 16; say.push("The training ate study and sleep time. That was a stressful week."); } else { fun += 5; say.push("Short sessions between exams cleared " + who.name + "’s head."); } }
        if (ev === "heat") say.push("The heat added about a quarter to the work.");
        if (m) { fun += 7; mix = 0; say.push(["A friend came along.", "A new route, with a view.", "A swap to swimming laps.", "Music and a playful game of tag."][w % 4]); } else { mix++; fun -= mix > 1 ? 6 : 2; if (mix > 2) say.push("Same thing, same place, again. Boredom is creeping in."); }
        sore = SS.clamp(sore, 0, 100); fun = SS.clamp(fun, 0, 100);
        if (sore >= 88) { hurt = 2; hurts++; fun = SS.clamp(fun - 15, 0, 100); say.push("<strong>Now there’s a pain in one spot that hurts during practice.</strong> That’s an injury, not soreness. Two weeks off."); }
        return done(say, ev === "cold" ? last : load(p));
      }
      function done(say, L) {
        last = L || last * 0.8; F.push(fit); var t = "", wk = w;
        if (w % 4 === 0) { var a = tests[tests.length - 1]; tests.push(fit); t = "<br><strong>Week " + w + " test: " + Math.round(fit) + ".</strong> " + (fit > a + 4 ? "Up from " + Math.round(a) + "." : fit > a ? "Barely up from " + Math.round(a) + "." : "Down from " + Math.round(a) + ". Time to change the plan."); }
        w++; return { wk: wk, html: say.join(" ") + t };
      }
      function art() {
        var o = P[who.id], x = function (k) { return 40 + k * 32; }, y = function (f) { return SS.clamp(176 - (f - 100) * 3.200, 62, 216); }, ev = (EV[w] || {}).k, i, r = '<svg viewBox="0 0 480 262"><rect width="480" height="262" fill="' + (ev === "heat" ? "#FFE9C2" : ev === "rain" ? "#CBD8E1" : "#DCEBF5") + '"/>';
        var pts = F.map(function (f, k) { return [x(k), y(f)]; }), top = pts.map(function (q) { return n1(q[0]) + " " + n1(q[1]); }).join("L");
        for (i = 0; i <= 12; i++) r += '<path d="M' + x(i) + ' 232v6" stroke="' + INK + '" stroke-width="2"/>' + (i % 2 ? "" : txt(x(i), 255, i, 14));
        for (i = 0; i < 5; i++) r += '<path d="M' + (i * 110 - 30) + " 232q60 " + (-60 - (i * 37) % 50) + ' 130 0z" fill="#C3D9C9"/>'; var end = Math.min(464, pts[pts.length - 1][0] + 46);
        r += '<path d="M8 232V' + y(100) + "L" + top + "H" + end + 'V232z" fill="#8FBF9F"/><path d="M' + top + "H" + end + '" stroke="#1F4D3A" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M34 232H456" stroke="' + INK + '" stroke-width="2.500"/>';
        r += '<path d="M' + x(0) + " " + y(100) + 'H452" stroke="#7A857F" stroke-width="2" stroke-dasharray="5 6"/>' + txt(450, y(100) + 20, "first test", 14, { a: "end" });
        tests.forEach(function (f, k) { var z = k * 4 === F.length - 1 && k ? -1 : 1, X = x(k * 4), Y = y(f); r += '<path d="M' + X + " " + Y + 'v-34" stroke="' + INK + '" stroke-width="2.500"/><path d="M' + X + " " + (Y - 34) + "h" + 36 * z + "l" + -7 * z + " 9 " + 7 * z + " 9h" + -36 * z + 'z" fill="#F2B632" stroke="' + INK + '" stroke-width="1.500"/>' + txt(X + 15 * z, Y - 20, Math.round(f), 14); });
        var e = pts[pts.length - 1]; if (F.length <= 13) r += g(Math.min(454, e[0] + 30), y(F[F.length - 1]) - 1, 0.62, who.ride(o, 0.9, hurt || ev === "cold" ? 0 : 0.6, sore > 60 || hurt || ev === "cold" ? "sore" : "calm"));
        if (ev === "rain") for (i = 0; i < 22; i++) r += '<path d="M' + (12 + i * 22) + " " + (22 + (i * 37) % 60) + 'l-4 12" stroke="#5B84A6" stroke-width="2.500" stroke-linecap="round"/>';
        if (ev === "heat") r += '<circle cx="446" cy="32" r="18" fill="#F2B632" stroke="#C98A12" stroke-width="2"/>';
        return r + txt(12, 20, who.name + "’s fitness, week by week", 15, { a: "start" }) + "</svg>";
      }
      function meters() { return h("div.pl-meters", [["Soreness (lower is better)", sore, sore > 60], ["Fun", fun, fun < 35]].map(function (m) { var v = Math.round(m[1]); return h("div.pl-meter", h("span", m[0]), h("div.pl-mbar", { role: "img", "aria-label": m[0] + " " + v + " out of 100" }, h("i", { style: { width: v + "%" }, "class": m[2] ? "low" : "" }))); })); }
      function screen(res) {
        SS.clear(body); body.appendChild(SS.svg(art())); body.appendChild(meters());
        if (res) { var fb = SS.feedback(); fb.say(null, "<strong>Week " + res.wk + ".</strong> " + res.html); body.appendChild(fb); }
        if (w > 12 || fun <= 4) return end();
        var ev = EV[w], stage = h("div.pl-stage", { tabindex: "-1" }, h("p.pl-nodeh", "Week " + w + (ev ? ": " + ev.h : ""))); body.appendChild(stage); if (ev) stage.appendChild(h("p.pl-story", ev.t));
        if (hurt) { stage.appendChild(h("p.pl-story", who.name + " can’t train this week. " + (hurt === 2 ? "Rest first." : "One more week of rest."))); stage.appendChild(h("p.pl-actions", SS.btn("Rest and recover", function () { go(null, false); }))); return focus(stage, res); }
        var cmp = h("p.pl-how", { "aria-live": "polite" }), m = false;
        function upd() { var L = load(plan), p = Math.round((L / last - 1) * 100); cmp.innerHTML = "That’s " + plan.d * plan.m + " minutes. Total work compared with the last normal week: <strong>" + (p > 0 ? "up " + p + "%" : p < 0 ? "down " + -p + "%" : "the same") + "</strong>."; }
        var ef = h("div.pl-tabs", { role: "group", "aria-label": "Effort" }, EF.map(function (e, k) { return h("button.pl-tab", { type: "button", "aria-pressed": plan.e === k ? "true" : "false", onclick: function () { plan.e = k; [].forEach.call(ef.children, function (b, j) { b.setAttribute("aria-pressed", j === k ? "true" : "false"); }); upd(); } }, e[0]); }));
        var mx = h("button.pl-chip", { type: "button", "aria-pressed": "false", onclick: function () { m = !m; mx.setAttribute("aria-pressed", m ? "true" : "false"); } }, "Change it up: new place, activity or partner");
        stage.appendChild(h("div.pl-panel", h("div", SS.slider("Training days", 1, 7, 1, plan.d, function (x) { return x + (x === 1 ? " day" : " days"); }, function (x) { plan.d = x; upd(); }), SS.slider("Minutes each day", 10, 60, 5, plan.m, function (x) { return x + " min"; }, function (x) { plan.m = x; upd(); })), h("div", h("p.pl-slabel", "Effort"), ef, mx)));
        stage.appendChild(cmp); stage.appendChild(h("p.pl-actions", SS.btn("Live week " + w, function () { go(plan, m && w > 1 || m); }))); upd(); focus(stage, res);
      }
      function focus(el, res) { if (res) { el.focus({ preventScroll: true }); SS.show(body); } }
      function go(p, m) { screen(live(p || plan, m)); }
      function grade() { var up = true; tests.forEach(function (t, k) { if (k && t <= tests[k - 1] + 1) up = false; }); var gain = fit - 100; return w <= 12 ? 1 : gain >= 20 && !hurts && fun >= 40 && up ? 3 : gain >= 10 && fun >= 25 ? 2 : 1; }
      function end() {
        var n = grade(), gain = Math.round(fit - 100), tip = w <= 12 ? "The plan stopped being fun, so it stopped. The best program is one a person will keep doing." : hurts ? "The injury cost more than all the extra training gained. Try growing the work by about 10 to 20 percent a week." : fun < 40 ? "The fitness came, but the fun went. Would " + who.name + " keep going in week 13?" : gain < 20 ? "The body gets used to a plan. When a week feels easy, add a little: a day, five minutes, or a bit more effort, one at a time." : "Slow steps, rest days and some variety did it. Now try the other Scout, or see what goes wrong when you rush.";
        api.finish(n === 3 ? 1 : n === 2 ? 0.7 : 0.3, 1, h("div", h("p", who.name + " finished " + (gain >= 0 ? gain + " points above" : -gain + " points below") + " the first test."), h("p", tip)), n === 3 ? "Twelve weeks, no injuries, and still smiling." : n === 2 ? "Real progress, with some bumps." : "A plan worth rewriting.");
      }
      choose();
      api._x = { play: function (id, f) { begin(K.filter(function (k) { return k.id === id; })[0]); while (w <= 12 && fun > 4) { var q = f({ w: w, C: C, last: last, hurt: hurt }); screen(live(q.p, q.m)); } return { n: grade(), fit: fit, fun: fun, hurts: hurts, tests: tests }; } };
    },
    selftest: function (host, assert, api) {
      var x = api._x;
      function good(s) { var b = { d: 1, m: 10, e: 0 }, best = 9, d, m, e, tgt = s.C * (s.w === 5 ? 0.25 : s.w === 10 ? 0.85 : 1.1); for (d = 1; d <= 5; d++) for (m = 10; m <= 45; m += 5) for (e = 0; e < 3; e++) { if (s.w === 7 && d * m > 105) continue; if (e === 2 && d > 3) continue; var q = Math.abs(d * m * [1, 1.5, 2.2][e] / tgt - 1); if (q < best) { best = q; b = { d: d, m: m, e: e }; } } return { p: b, m: s.w % 2 === 0 }; }
      ["idris", "marisol"].forEach(function (k) {
        var r = x.play(k, function () { return { p: { d: 7, m: 60, e: 2 }, m: true }; }); assert(r.n === 1 && r.hurts, "too much too soon backfires " + JSON.stringify(r));
        r = x.play(k, function () { return { p: { d: 3, m: 25, e: 0 }, m: true }; }); assert(r.n < 3, "never changing the plan stalls " + JSON.stringify(r));
        r = x.play(k, function () { return { p: { d: 1, m: 10, e: 0 }, m: true }; }); assert(r.n === 1, "too little stalls " + JSON.stringify(r));
        assert(SS.best("pf-coach") < 3, "no three stars yet"); r = x.play(k, good); assert(r.n === 3, "sensible plan wins " + JSON.stringify(r)); assert(SS.best("pf-coach") === 3, "stars"); localStorage.clear();
      });
    }
  }));

  // ---------- sleep lab ----------
  SS.add("pf-sleep", SS.custom({
    title: "Sleep lab", kind: "Simulation", intro: "Tuan is 14 and tired. Teens need 8 to 10 hours a night. Fix the week, but keep some of what Tuan likes, or the plan won’t last.",
    note: "The exact minutes are made up for the game. Real people differ, but the directions are real: late caffeine, bright screens and long weekend sleep-ins all push sleep later.",
    mount: function (body, api) {
      var v = { ph: 23, lo: 23, caf: 3, al: 6.5, we: 12 }, N = ["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"], CAF = ["none", "at lunch", "after school, 4 pm", "with dinner, 7 pm"], CP = [0, 0.1, 0.45, 1];
      function clock(x) { var m = Math.round(x * 60) % 1440, H = Math.floor(m / 60), M = m % 60; return (H % 12 || 12) + ":" + ("0" + M).slice(-2) + (H >= 12 && H < 24 ? " pm" : " am"); }
      function run() {
        var body0 = 22, shift = 0, R = [];
        N.forEach(function (n, i) {
          var we = i < 2, lights = v.lo + (we ? 0.75 : 0), phone = v.ph + (we ? 0.75 : 0), wake = we ? Math.max(v.we, v.al) : v.al;
          if (i === 2) shift = Math.max(0, (v.we - v.al - 1.5) * 0.45); else if (i > 2) shift = Math.max(0, shift - 0.25);
          var gap = lights - phone, scr = gap >= 1 ? 0 : 0.5 * (1 - Math.max(0, gap)), ready = Math.max(lights, body0 + shift), asleep = ready + 0.25 + scr + CP[v.caf];
          if (phone > lights) asleep = Math.max(asleep, phone + 0.75 + CP[v.caf]);
          R.push({ n: n, a: asleep, w: 24 + wake, h: 24 + wake - asleep, l: lights });
        }); return R;
      }
      function wants() { return [["The online game with a cousin, which ends at 9:30", v.ph >= 21.5], ["An iced tea with caffeine, some time in the day", v.caf > 0], ["Sleeping in on the weekend, by an hour or more", v.we - v.al >= 1]]; }
      var art = h("div.pl-art"), out = h("div", { "aria-live": "polite" }), pick = 3;
      function draw() {
        var R = run(), X = function (t) { return 52 + (t - 20.5) * 26; }, r = '<svg viewBox="0 0 480 300" role="img" aria-label="Seven nights of sleep: ' + R.map(function (q) { return q.n + " " + q.h.toFixed(1) + " hours"; }).join(", ") + '"><rect width="480" height="300" fill="#12263F"/><rect x="' + X(30) + '" width="' + (480 - X(30)) + '" height="300" fill="#2C4A6B"/>', i;
        for (i = 0; i < 16; i++) r += '<circle cx="' + (60 + (i * 67) % 225) + '" cy="' + (36 + (i * 53) % 210) + '" r="1.500" fill="#fff" opacity=".5"/>';
        [21, 24, 27, 30, 33, 36].forEach(function (t) { r += '<path d="M' + X(t) + ' 26V262" stroke="#fff" stroke-opacity=".22" stroke-width="1.500"/>' + txt(X(t), 18, t === 24 ? "12 am" : t === 36 ? "noon" : (t % 12 || 12) + (t < 24 ? " pm" : " am"), 14, { f: "#fff" }); });
        R.forEach(function (q, k) {
          var y = 32 + k * 33, ok = q.h >= 8 && q.h <= 10; r += txt(8, y + 18, q.n, 15, { a: "start", f: "#fff" });
          if (q.a > q.l) r += '<rect x="' + n1(X(q.l)) + '" y="' + (y + 9) + '" width="' + n1((q.a - q.l) * 26) + '" height="8" rx="3" fill="#F2B632"/>';
          r += '<rect x="' + n1(X(q.a)) + '" y="' + y + '" width="' + n1(Math.max(8, q.h * 26)) + '" height="25" rx="12" fill="' + (ok ? "#8FD0A5" : "#F0B49E") + '"/>' + txt(X(q.a) + q.h * 13, y + 18, q.h.toFixed(1) + " h", 15) + (ok ? '<path d="M' + n1(X(q.a) + 12) + " " + (y + 13) + 'l5 6 9-12" stroke="#1F4D3A" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : "");
        });
        r += '<rect x="12" y="276" width="20" height="8" rx="3" fill="#F2B632"/>' + txt(38, 285, "lying awake", 14, { a: "start", f: "#fff" }) + '<rect x="140" y="271" width="24" height="17" rx="8" fill="#8FD0A5"/>' + txt(170, 285, "8 to 10 hours", 14, { a: "start", f: "#fff" }) + '<rect x="280" y="271" width="24" height="17" rx="8" fill="#F0B49E"/>' + txt(310, 285, "outside that", 14, { a: "start", f: "#fff" });
        art.innerHTML = r + "</svg>";
        var ok = R.filter(function (q) { return q.h >= 8 && q.h <= 10; }).length, W = wants(), kept = W.filter(function (z) { return z[1]; }).length, q = R[pick], sc = q.h >= 8 ? 2 : q.h >= 6.700 ? 1 : 0;
        SS.clear(out); out.appendChild(h("div.pl-panel", SS.svg(desk(sc)), h("div", h("p.pl-nodeh", "Morning after " + q.n + " night"), h("p", ["Tuan reads the same line three times, snaps at a friend, and drops an easy catch in PE. Crossing a busy street needs extra care today.", "Tuan gets through the morning, then fades after lunch. The math that made sense yesterday looks odd.", "Tuan is awake before the second bell, remembers yesterday’s lesson, and has energy left for practice."][sc]),
          h("div.pl-clues", N.map(function (n, k) { return h("button.pl-chip", { type: "button", "aria-pressed": k === pick ? "true" : "false", "aria-label": "Show the morning after " + n, onclick: function () { pick = k; draw(); var b = out.querySelectorAll(".pl-chip")[k]; if (b) b.focus({ preventScroll: true }); } }, n); })))));
        out.appendChild(h("ul.pl-checks", h("li." + (ok === 7 ? "ok" : "no"), ok + " of 7 nights have 8 to 10 hours."), h("li." + (v.al <= 7 ? "ok" : "no"), v.al <= 7 ? "Up in time for the 7:30 bus." : "Getting up at " + clock(v.al) + " leaves less than half an hour before the 7:30 bus."), W.map(function (z) { return h("li." + (z[1] ? "ok" : "no"), (z[1] ? "Kept: " : "Gave up: ") + z[0] + "."); })));
        var n = ok === 7 && kept >= 2 && v.al <= 7 ? 3 : ok >= 5 && v.al <= 7 ? 2 : 1; api.star(n);
        out.appendChild(h("p", { html: n === 3 ? "<strong>" + (kept === 3 ? "All seven nights, and Tuan gave up nothing." : "Seven good nights, and Tuan kept two of three favorites.") + "</strong> That’s a plan that can last. Which change moved the bars most?" : ok === 7 ? "<strong>Seven good nights, but almost no fun.</strong> Would you keep this plan? Can Tuan have two of the three favorites back?" : "Change one thing at a time and watch the bars. The gold part is time in bed, wide awake." }));
        return { ok: ok, kept: kept, n: n, R: R };
      }
      function desk(s) {
        var o = P.tuan, y = s === 0 ? 22 : s === 1 ? 8 : 0;
        return '<svg viewBox="0 0 360 190" aria-hidden="true"><rect width="360" height="190" fill="#F7F0DF"/><rect x="190" y="18" width="150" height="74" rx="4" fill="#2F6B50" stroke="#8D6E49" stroke-width="6"/>' + txt(265, 62, ["7 x 8 = ?", "7 x 8 = 54?", "7 x 8 = 56"][s], 20, { f: "#fff" }) + '<rect x="0" y="160" width="360" height="30" fill="#D9C39C"/>' + limb([[96, 170], [92, 116]], "#8D6E49", 6) + '<g transform="translate(118 ' + (58 + y) + ')">' + limb([[-14, 78], [26, 80], [30, 106]], o.l, 18) + limb([[31, 108], [44, 108]], "#2B2F2D", 10) + limb([[-14, 66], [0 + y * 0.3, 14]], o.c, 30) + limb([[2, 24], [22, 48], [44, 50 - y * 0.4]], o.c, 10) + g(6 + y * 0.6, -14 + y * 0.2, 1.5, head(0, 0, o, s === 0 ? "sleepy" : s === 1 ? "sore" : "calm")) + "</g>" + '<rect x="104" y="118" width="130" height="10" rx="3" fill="#B98A57"/><path d="M118 128V168M222 128V168" stroke="#8D6E49" stroke-width="7"/><rect x="172" y="106" width="42" height="12" rx="2" fill="#fff" stroke="#9AA6AE" stroke-width="2"/>' + (s === 0 ? txt(168, 40, "z z", 18, { f: "#17406B" }) : "") + "</svg>";
      }
      function s(k, l, a, b, st, f) { return SS.slider(l, a, b, st, v[k], f, function (x) { v[k] = x; draw(); }); }
      body.appendChild(h("div.pl-panel", h("div", s("ph", "Phone goes to its charger outside the bedroom", 20.5, 24, 0.25, clock), s("lo", "Lights out", 21, 24, 0.25, clock), s("caf", "Last caffeine", 0, 3, 1, function (x) { return CAF[x]; })), h("div", s("al", "School alarm", 5.5, 7.5, 0.25, clock), s("we", "Weekend wake-up", 6.5, 12, 0.5, clock), h("p.pl-how", "On Friday and Saturday, Tuan’s phone time and bedtime run 45 minutes later."))));
      body.appendChild(art); body.appendChild(out); draw();
      api._x = function (o) { Object.keys(o).forEach(function (k) { v[k] = o[k]; }); return draw(); };
    },
    selftest: function (host, assert, api) {
      assert(SS.best("pf-sleep") < 3, "the start must not win"); var r = api._x({ ph: 20.5, lo: 21, caf: 0, al: 6.5, we: 6.5 }); assert(r.n < 3, "all rules, no fun is not three stars " + r.kept);
      r = api._x({ ph: 21.5, lo: 22, caf: 3, al: 6.5, we: 8 }); assert(r.n < 3, "late caffeine costs " + r.ok); r = api._x({ ph: 21.5, lo: 22, caf: 1, al: 7, we: 12 }); assert(r.n < 3, "sleeping till noon costs " + r.ok);
      r = api._x({ ph: 21.5, lo: 22, caf: 1, al: 7, we: 8.5 }); assert(r.n === 3 && SS.best("pf-sleep") === 3, "good plan " + JSON.stringify(r.R.map(function (q) { return q.h; })));
    }
  }));

  // ---------- plan the 12-week clock ----------
  SS.add("pf-clock", SS.custom({
    title: "Beat the 12-week clock", kind: "Planner", intro: "Dev wants to finish by the last counselor meeting, in week 19. Set six dates. The three later tests move by themselves, and life is already on the calendar.",
    note: "Dev’s calendar is made up. The order and the four-week gaps come from requirements 1, 6, 7 and 8.",
    mount: function (body, api) {
      var B = { 9: "Band trip", 14: "Exams" }, DOC = [3, 6, 12], MEET = [1, 4, 7, 10, 13, 16, 19], v = { ph: 6, de: 10, te: 2, fo: 9, ap: 1, st: 2 }, tries = 0, art = h("div.pl-art"), out = h("div", { "aria-live": "polite" });
      var L = { ph: ["Physical exam", "#A6321C"], de: ["Dental exam", "#5B3A8E"], te: ["First fitness tests", "#17406B"], fo: ["Three-day food and drink log", "#8A5A1A"], ap: ["Plan approved", "#1F4D3A"], st: ["Week 1 of the program", "#B4531A"] };
      function rt() { return [v.st + 3, v.st + 7, v.st + 11]; }
      function draw() {
        var r = '<svg viewBox="0 0 480 392" role="img" aria-label="A calendar of 20 weeks with Dev’s dates on it"><rect width="480" height="392" fill="#F7F5EF"/>', k, T = rt();
        for (k = 1; k <= 20; k++) {
          var x = 8 + (k - 1) % 4 * 117, y = 8 + Math.floor((k - 1) / 4) * 76, on = k >= v.st && k < v.st + 12, t = [];
          r += '<rect x="' + x + '" y="' + y + '" width="113" height="72" rx="8" fill="' + (on ? "#DDEEDF" : "#fff") + '" stroke="' + (B[k] ? "#A6321C" : "#B9B3A2") + '" stroke-width="' + (B[k] ? 3 : 1.500) + '"/>' + txt(x + 8, y + 18, k, 15, { a: "start" });
          if (B[k]) t.push([B[k], "#A6321C"]);
          if (DOC.indexOf(k) >= 0 && v.ph !== k) t.push(["doctor open", "#6A706C"]); if (MEET.indexOf(k) >= 0 && v.ap !== k) t.push(["counselor", "#6A706C"]);
          if (v.ph === k) t.push(["Physical", L.ph[1]]); if (v.de === k) t.push(["Dentist", L.de[1]]); if (v.te === k) t.push(["First tests", L.te[1]]); if (v.fo === k) t.push(["Food log", L.fo[1]]); if (v.ap === k) t.push(["Approval", L.ap[1]]); if (v.st === k) t.push(["Start", L.st[1]]);
          T.forEach(function (z, i) { if (z === k) t.push([["Test 2", "Test 3", "Final test"][i], L.te[1]]); });
          t.slice(0, 5).forEach(function (q, i) { var two = t.length > 3, gray = q[1] === "#6A706C"; r += txt(two ? x + 28 : x + 8, y + (two ? 17 : 34) + i * (two ? 13 : 16), q[0], two ? 13 : 14.500, { a: "start", f: q[1], w: gray ? 400 : 700 }); });
        }
        art.innerHTML = r + "</svg>";
      }
      function check() {
        var T = rt(), last = T[2], c = [], bad = [v.te].concat(T).filter(function (k) { return k === 9; });
        c.push({ ok: DOC.indexOf(v.ph) >= 0, t: DOC.indexOf(v.ph) >= 0 ? "The doctor has an opening in week " + v.ph + "." : "The doctor only has openings in weeks 3, 6 and 12." });
        c.push({ ok: v.ph <= Math.min(v.te, v.fo, v.ap, v.st), t: v.ph <= Math.min(v.te, v.fo, v.ap, v.st) ? "The physical exam comes before everything in requirements 2 to 9." : "The physical exam has to come first. Something else is ahead of it." });
        c.push({ ok: Math.max(v.te, v.fo) <= v.ap, t: Math.max(v.te, v.fo) <= v.ap ? "The tests and food log are done before the plan is approved, so the plan can use them." : "The plan is built from the first tests and the food log. Both have to be done before it’s approved." });
        c.push({ ok: MEET.indexOf(v.ap) >= 0, t: MEET.indexOf(v.ap) >= 0 ? "The counselor meets in week " + v.ap + "." : "The counselor only meets in weeks 1, 4, 7, 10, 13, 16 and 19." });
        c.push({ ok: v.st >= v.ap, t: v.st >= v.ap ? "The program starts after the counselor and a parent or guardian approve it." : "The program can’t start before it’s approved." });
        c.push({ ok: !bad.length, t: !bad.length ? "No test lands on the band trip." : "A test lands in week 9, and Dev is on a bus with a trombone." });
        c.push({ ok: T.indexOf(14) < 0, t: T.indexOf(14) < 0 ? "No test lands in exam week." : "A test lands in exam week, when Dev is short of sleep. That wouldn’t show Dev’s best." });
        c.push({ ok: last <= 19, t: last <= 19 ? "The last test is in week " + last + ", in time for the week 19 meeting." : "The last test is in week " + last + ", after the last meeting." });
        c.push({ ok: v.de <= 19, t: v.de <= 19 ? "The dental exam fits, in week " + v.de + "." : "The dental exam is after the last meeting." });
        return c;
      }
      function test() {
        tries++; var c = check(), ok = c.every(function (q) { return q.ok; }); SS.clear(out).appendChild(h("ul.pl-checks", c.map(function (q) { return h("li." + (q.ok ? "ok" : "no"), q.t); })));
        if (ok) { act.remove(); [].forEach.call(panel.querySelectorAll("input"), function (x) { x.disabled = true; }); api.finish(tries <= 2 ? 1 : tries < 5 ? 0.7 : 0.3, 1, h("p", "Count it up: from the physical to the last test took " + (rt()[2] - v.ph + 1) + " weeks, for a 12-week program. Dev " + (rt()[2] === 19 ? "has no spare week at all. One bad cold and the plan breaks." : "even has " + (19 - rt()[2]) + " spare " + (19 - rt()[2] === 1 ? "week" : "weeks") + " at the end.") + " Now do the same with your own calendar."), tries === 1 ? "Every date works, first try." : "Every date works. That took " + tries + " tries."); }
      }
      var panel = h("div.pl-panel", [["ph", "de", "te"], ["fo", "ap", "st"]].map(function (col) { return h("div", col.map(function (k) { return SS.slider(L[k][0], 1, 20, 1, v[k], function (x) { return "week " + x; }, function (x) { v[k] = x; draw(); }); })); })), act = h("p.pl-actions", SS.btn("Test my calendar", test));
      body.appendChild(art); body.appendChild(panel); body.appendChild(act); body.appendChild(out); draw();
      api._x = function (o) { Object.keys(o).forEach(function (k) { v[k] = o[k]; }); draw(); var ok = check().every(function (q) { return q.ok; }); test(); return ok; };
    },
    selftest: function (host, assert, api) {
      var a = { ph: 3, de: 2, te: 3, fo: 3, ap: 4, st: 5 }; assert(!api._x({ ph: 6, de: 2, te: 6, fo: 6, ap: 7, st: 7 }), "test in exam week fails"); assert(!api._x({ ph: 3, de: 2, te: 3, fo: 3, ap: 4, st: 6 }), "band trip"); assert(SS.best("pf-clock") === 0, "no stars for bad plans");
      api.restart(); assert(api._x(a) && SS.best("pf-clock") === 3, "good plan"); api.restart(); assert(api._x({ ph: 6, de: 19, te: 6, fo: 7, ap: 7, st: 8 }), "tight plan works too");
    }
  }));

  // ---------- a week in balance ----------
  SS.add("pf-week", SS.decide({
    title: "Amara’s very full week", intro: "Four sides of fitness, seven days, and not enough hours. Every choice feeds something and costs something. Can you get to Sunday night with nothing running on empty?",
    meters: [{ id: "p", label: "Physical", start: 50 }, { id: "m", label: "Mental", start: 50 }, { id: "s", label: "Social", start: 50 }, { id: "q", label: "Spiritual", start: 50 }],
    rounds: [
      { head: "Monday, 4 pm", text: "First day of the week. Amara has a history project due Friday, legs that want to move, and a group chat that’s already buzzing about Saturday.", choices: [
        { t: "Run the hill loop with the cross-country kids.", set: { p: 16, s: 6, m: -10 }, say: "Great run, loud company. The history folder stays in the bag, and it nags." },
        { t: "Start the history project now, with a snack.", set: { m: 15, p: -8, s: -5 }, say: "Two sources found and an outline done. Amara’s back is stiff from four hours in a chair." },
        { t: "Call the friend who moved away last month.", set: { s: 15, q: 5, m: -6, p: -4 }, say: "An hour of real talk. Neither of them got much homework done, and neither minds yet." }] },
      { head: "Tuesday, 6 am", text: "The alarm goes off. It’s still dark. There’s just time for one thing before the bus.", choices: [
        { t: "Sleep the extra 40 minutes.", set: { p: 8, m: 9, q: -6 }, say: "Real rest. The morning is a scramble, with no quiet minute in it." },
        { t: "Sit outside for a quiet time: to pray, write or just think.", set: { q: 16, m: 5, p: -8 }, say: "The birds were loud. Amara felt settled all morning, then yawned through sixth period." },
        { t: "Do the strength set from the program.", set: { p: 13, q: -4, m: -4 }, say: "Done before breakfast. A little proud, a little sleepy." }] },
      { head: "Wednesday, lunch", text: "Theo is sitting alone again. Amara had planned to use lunch for the project, and there’s a pickup game in the gym.", choices: [
        { t: "Sit with Theo.", set: { s: 13, q: 9, m: -9, p: -3 }, say: "Theo is very funny once they get going. The project is now one lunch behind." },
        { t: "Play in the gym, and wave Theo over.", set: { p: 12, s: 7, m: -7, q: -3 }, say: "Theo comes, plays goalie, and laughs. No quiet conversation, but no one sat alone." },
        { t: "Library. The project won’t write itself.", set: { m: 16, s: -10, q: -4 }, say: "A whole page done. Walking out, Amara sees Theo’s empty tray and wonders." }] },
      { head: "Thursday, 9 pm", text: function (m) { return "The project is due tomorrow. " + (m.m >= 55 ? "It’s in decent shape and needs an hour of polish." : "It’s behind, and it needs a good two hours.") + " Amara’s eyes are already heavy."; }, choices: [
        { t: "Stay up until it’s really good.", set: { m: 14, p: -16, s: -3 }, flag: "late", say: "It’s excellent. It’s also past midnight, and the alarm doesn’t care." },
        { t: "Fix the worst part, then lights out.", set: { p: 11, m: -7, q: 3 }, say: "Not perfect, and it’s handed in. Eight and a half hours of sleep." },
        { t: "Ask a classmate to swap drafts and check each other’s.", set: { m: 6, s: 10, p: -9 }, say: "Two sets of eyes found three mistakes and one great line. It ran late, but it was company." }] },
      { head: "Friday, 5 pm", text: function (m, f) { return (f.late ? "Amara nodded off on the bus home. " : "") + "The week is nearly done. Three invitations, one evening."; }, choices: [
        { t: "Movie night with four friends.", set: { s: 16, p: -9, m: 5, q: -4 }, say: "The movie was bad, and that made it better. A late night, though." },
        { t: "Dinner and card games with the family.", set: { s: 9, q: 10, p: -4, m: -3 }, say: "Someone cheats, everyone knows, nobody says it. The group chat fills up without Amara." },
        { t: "An easy swim, a shower and an early night.", set: { p: 17, m: 5, s: -11 }, say: "Asleep by nine thirty. Saturday’s jokes will need explaining." }] },
      { head: "Saturday, 8 am", text: "The troop is fixing the creek trail. Amara’s cousin has a birthday thing. And the program says it’s time for a long, easy run.", choices: [
        { t: "Trail work with the troop.", set: { p: 9, q: 11, s: 5, m: -7 }, say: "Mud to the knees. A walker with a cane says thanks and uses the new step. The desk at home stays messy." },
        { t: "The cousin’s birthday, all day.", set: { s: 14, q: 7, p: -9 }, say: "Three kinds of dumplings and one trampoline. The run can move, but it won’t run itself." },
        { t: "The long run, then a book in the hammock.", set: { p: 15, m: 12, s: -12, q: 2 }, say: "The best run in weeks, and 60 pages. It was peaceful, and a bit lonely by evening." }] },
      { head: "Sunday, 4 pm", text: function (m) { var low = [["p", "body feels heavy"], ["m", "head feels foggy and the desk is a mess"], ["s", "phone has been quiet, and so has Amara"], ["q", "week went by without one still moment"]].sort(function (a, b) { return m[a[0]] - m[b[0]]; })[0]; return "One free block before the new week. Amara stops and checks in. The loudest signal: Amara’s " + low[1] + "."; }, choices: [
        { t: "Nap, then stretch on the floor.", set: { p: 16, m: 3, s: -4 }, say: "Shoulders come down from the ears." },
        { t: "Clean the desk and plan the week.", set: { m: 16, s: -3, p: -3 }, say: "Monday now has a shape." },
        { t: "Walk over to a friend’s place.", set: { s: 16, p: 4, m: -4 }, say: "They sit on the steps and talk about nothing, which is what was needed." },
        { t: "Worship, a walk in the woods, or an hour of music: whatever fills Amara up.", set: { q: 17, m: 2, s: -2 }, say: "An hour with no list. The big questions feel smaller, or at least friendlier." }] }
    ],
    end: function (m) {
      var N = { p: "Physical", m: "Mental", s: "Social", q: "Spiritual" }, k = Object.keys(N).sort(function (a, b) { return m[a] - m[b]; }), lo = m[k[0]], st = lo >= 58 ? 3 : lo >= 45 ? 2 : 1;
      return { stars: st, head: st === 3 ? "A full week, and nothing on empty." : st === 2 ? "A decent week, with one side running thin." : "One side of Amara got left behind.", html: "<p>Lowest: <strong>" + N[k[0]] + "</strong>. Highest: <strong>" + N[k[3]] + "</strong>. " + (st === 3 ? "You didn’t do everything. You noticed what was running low and fed it next. That’s balance." : "Balance isn’t equal time every day. It’s noticing what’s low and feeding it before it’s empty. Which day could have gone another way?") + "</p>" };
    }
  }));

  // ---------- a year of prevention ----------
  SS.add("pf-shield", SS.pack({
    title: "A year of small shields", intro: "Sefa can keep up nine habits, and about 36 minutes a day. Choose them now. Then a whole year happens.",
    limits: [{ id: "n", label: "Habits", max: 9, unit: "habits" }, { id: "t", label: "Time", max: 36, unit: "min a day" }],
    items: [
      { id: "doc", t: "A yearly check-up", hint: "Even when nothing hurts", uses: { n: 1, t: 1 } },
      { id: "vax", t: "Vaccines, as the practitioner advises", hint: "Check the record with a parent or guardian", uses: { n: 1, t: 1 } },
      { id: "gum", t: "Vitamin gummies, double dose", hint: "“Immune power!” says the jar", uses: { n: 1, t: 1 }, dud: "Extra isn’t better, and too much of some vitamins can make you ill. Ask your practitioner before any supplement." },
      { id: "brush", t: "Brush twice, clean between teeth", hint: "Two minutes each time", uses: { n: 1, t: 6 } },
      { id: "rinse", t: "Strong mint mouthwash instead of brushing", hint: "Smells like it’s working", uses: { n: 1, t: 1 }, dud: "Rinsing freshens breath, but it doesn’t scrub off plaque the way a brush does." },
      { id: "sun", t: "Shade, hat, sleeves and sunscreen", hint: "On cloudy days, too", uses: { n: 1, t: 3 } },
      { id: "base", t: "Get a base tan first", hint: "So the camp sun won’t burn", uses: { n: 1, t: 10 }, dud: "A tan is a sign of skin damage. It protects far less than shade, a shirt or sunscreen." },
      { id: "move", t: "An active way to school or after it", hint: "Walk, roll, bike, dance", uses: { n: 1, t: 15 } },
      { id: "helm", t: "Buckle up: helmet and seat belt", hint: "Every ride, even short ones", uses: { n: 1, t: 1 } },
      { id: "no", t: "Practice a line for saying no", hint: "To a vape, a drink or a pill", uses: { n: 1, t: 2 } },
      { id: "vow", t: "“I’d just never do it”", hint: "No plan needed", uses: { n: 1, t: 0 }, dud: "Most people mean it. A line you’ve practiced is easier to find when friends are watching." },
      { id: "sleep", t: "Same bedtime, phone in the kitchen", hint: "Aim for 8 to 10 hours", uses: { n: 1, t: 5 } },
      { id: "talk", t: "A weekly talk with a trusted adult", hint: "On a walk, in the car or over dishes", uses: { n: 1, t: 4 } },
      { id: "wash", t: "Wash hands for 20 seconds", hint: "Before eating, after the bathroom", uses: { n: 1, t: 3 } },
      { id: "jolt", t: "An energy drink before practice", hint: "Everyone on the team has one", uses: { n: 1, t: 2 }, dud: "Children’s doctors say teens shouldn’t have energy drinks. The caffeine can upset sleep and make the heart race." },
      { id: "app", t: "A fitness app with alerts all day", hint: "Badges, buzzes and streaks", uses: { n: 1, t: 12 }, dud: "Fine if you like it, but it eats time and it isn’t the activity itself." }
    ],
    go: "Live the year",
    events: [
      { t: "September. Half the class is out with the flu.", need: ["vax"], ok: "Sefa and the family talked it over with their practitioner and got the flu shot. It doesn’t stop every case, but it lowers the odds and makes a bad case less likely.", bad: "Sefa meant to ask about the flu shot. Now it’s a miserable week in bed, and a missed campout." },
      { t: "October. A stomach bug goes around the troop after a cookout.", need: ["wash"], ok: "Soap and 20 seconds before eating. Sefa’s fine, and is now everyone’s least favorite person to share chores with.", bad: "Hands went from latrine to chips. You can guess the rest." },
      { t: "December. At the dentist, the hygienist looks closely at the back teeth.", need: ["brush"], ok: "“Nice work back here.” No drilling, and the statement for requirement 1b gets signed.", bad: "Two cavities. They’re fixable, but they were also avoidable." },
      { t: "February. Black ice. Sefa’s bike goes one way, and Sefa goes the other.", need: ["helm"], ok: "The helmet has a crack in it. Sefa’s head doesn’t.", bad: "A concussion, and weeks away from sports and screens. The helmet was hanging in the hall." },
      { t: "March. Sefa feels perfectly well.", need: ["doc"], ok: "At the check-up, the blood pressure reading is a bit high, twice. It has no symptoms, so only a check could find it. Now there’s a plan.", bad: "Nothing hurts, so nobody checks. High blood pressure has no symptoms, and it goes unnoticed for another year." },
      { t: "April. At a party, someone holds out a vape: “It’s just flavor.”", need: ["no"], ok: "“Nah, I’ve got a race to run,” and Sefa walks to the snacks. It took four seconds, because the line was ready.", bad: "Sefa freezes, laughs, and takes it. Most vapes hold nicotine, and saying no the second time is harder." },
      { t: "May. A close friend moves away, and Sefa feels flat for weeks.", need: [["talk", "sleep"]], ok: "There’s a steady place to put it: a weekly talk, or enough sleep to cope. It’s still sad. It’s not lonely.", bad: "Late nights with the phone and nobody told. It gets heavier. Telling one adult would have been a start." },
      { t: "July. Six days at camp under a big blue sky.", need: ["sun"], ok: "Hat on, sunscreen again every two hours. No burns, and less risk of skin cancer years from now.", bad: "A bad burn on day one. It hurts to wear a pack, and burns add to skin cancer risk later in life." },
      { t: "August. The troop’s hike climbs all morning.", need: ["move"], ok: "All those walks to school add up. Sefa reaches the top talking. A heart that’s used to moving is a gift for later, too.", bad: "Sefa makes it, after eleven rest stops. Hearts and lungs answer to what they do every week." }
    ]
  }));

  // ---------- build a circuit ----------
  var MOVES = {
    march: { t: "March or roll in place, easy", hint: "Arms swinging. Chair version: slow pushes or arm swings", kind: "warm", quiet: 1, chair: 1 },
    reach: { t: "Big arm circles and twists", hint: "Loose and moving. Works sitting or standing", kind: "warm", quiet: 1, chair: 1 },
    cold: { t: "Hold a deep stretch, cold", hint: "Reach as far as you can, first thing", kind: "cold", quiet: 1, chair: 1 },
    box: { t: "Shadow boxing, light feet or seated", hint: "Fast hands for one minute", kind: "aero", quiet: 1, chair: 1 },
    jacks: { t: "Jumping jacks, big and loud", hint: "One minute, both feet off the floor", kind: "aero", quiet: 0, chair: 0 },
    step: { t: "Fast steps, or fast arm punches overhead", hint: "Soft feet, one minute", kind: "aero", quiet: 1, chair: 1 },
    push: { t: "Push-ups: wall, floor or armrest", hint: "Armrest version: brakes on, lift and lower", kind: "push", quiet: 1, chair: 1 },
    max: { t: "Push-ups until you drop", hint: "Beat your friend’s number", kind: "bad", quiet: 1, chair: 1 },
    pull: { t: "Towel rows", hint: "Pull a towel apart hard, elbows back", kind: "pull", quiet: 1, chair: 1 },
    core: { t: "Slow curl-ups or seated knee-to-elbow", hint: "Breathe out on the way up", kind: "core", quiet: 1, chair: 1 },
    brea: { t: "Plank, holding your breath", hint: "As long as you can", kind: "bad2", quiet: 1, chair: 0 },
    slow: { t: "Slow march or roll, then stretch", hint: "Hold each stretch about 30 seconds, no bouncing", kind: "cool", quiet: 1, chair: 1 }
  };
  SS.add("pf-circuit", SS.place({
    title: "Seven stations, one small room", intro: "It’s raining. You have one small room, no equipment, a baby asleep next door, and two Scouts: Priya, who’s standing, and Leo, who uses a wheelchair. Build a circuit that both can do together.",
    go: "Run the circuit", full: true,
    slots: [{ id: "w", label: "Warm-up", hint: "Pick 1", cap: 1 }].concat([1, 2, 3, 4, 5].map(function (n) { return { id: "s" + n, label: "Station " + n, hint: "1 minute on, 1 minute off", cap: 1 }; })).concat([{ id: "c", label: "Cool-down", hint: "Pick 1", cap: 1 }]),
    cards: Object.keys(MOVES).map(function (k) { return { id: k, t: MOVES[k].t, hint: MOVES[k].hint }; }),
    sol: { march: "w", box: "s1", push: "s2", step: "s3", pull: "s4", core: "s5", slow: "c" },
    check: function (at) {
      var by = {}, k, st = ["s1", "s2", "s3", "s4", "s5"], used = [], near = false, last = null, arms = { box: 1, push: 1, pull: 1 }; for (k in at) if (at[k]) by[at[k]] = k;
      st.forEach(function (s) { if (by[s]) used.push(by[s]); }); var K = used.map(function (x) { return MOVES[x].kind; }), has = function (x) { return K.indexOf(x) >= 0; }, all = used.concat([by.w, by.c].filter(Boolean));
      st.forEach(function (s) { var z = by[s]; if (last && z && ((last === "push" && z === "pull") || (last === "pull" && z === "push"))) near = true; last = z; });
      var loud = all.filter(function (x) { return !MOVES[x].quiet; }), out = all.filter(function (x) { return !MOVES[x].chair; }), aero = K.filter(function (x) { return x === "aero"; }).length;
      return [
        { ok: !!by.w && MOVES[by.w].kind === "warm", t: by.w && MOVES[by.w].kind === "warm" ? "<strong>Warm-up:</strong> easy movement first. Muscles are warm and hearts are ready." : by.w === "cold" ? "<strong>Warm-up:</strong> stretching hard while cold can strain a muscle. Move first." : "<strong>Warm-up:</strong> start with something easy that keeps moving." },
        { ok: used.length === 5, t: used.length === 5 ? "<strong>Five stations:</strong> all full." : "<strong>Five stations:</strong> " + used.length + " filled so far." },
        { ok: aero >= 2, t: aero >= 2 ? "<strong>Aerobic:</strong> two stations get both Scouts breathing hard." : "<strong>Aerobic:</strong> the heart needs two stations of steady, quick movement." },
        { ok: has("push") && has("pull") && has("core"), t: has("push") && has("pull") && has("core") ? "<strong>Strength:</strong> pushing, pulling and middle are all covered." : "<strong>Strength:</strong> you need one push, one pull and one for the middle of the body." },
        { ok: used.length > 1 && !near, t: near ? "<strong>Order:</strong> push and pull are back to back, so tired arms get no break. Leo pushes a chair all day, so this matters even more." : used.length > 1 ? "<strong>Order:</strong> arms get a break between push and pull." : "<strong>Order:</strong> fill the stations to test it." },
        { ok: all.length > 0 && !loud.length, t: loud.length ? "<strong>Quiet:</strong> the baby is awake. Everyone heard the jumping." : "<strong>Quiet:</strong> the baby is still asleep." },
        { ok: all.length > 0 && !out.length, t: out.length ? "<strong>Together:</strong> Leo is watching instead of training during " + out.map(function (x) { return MOVES[x].t.toLowerCase(); }).join(" and ") + "." : "<strong>Together:</strong> every station works standing or sitting." },
        { ok: used.length > 0 && !has("bad") && !has("bad2") && used.indexOf("slow") < 0, t: has("bad") ? "<strong>Safe:</strong> going until you drop wrecks your form, and the friend’s number isn’t yours." : has("bad2") ? "<strong>Safe:</strong> don’t hold your breath in strength moves. Breathe out on the hard part and in on the easy part." : used.indexOf("slow") >= 0 ? "<strong>Safe:</strong> the slow one belongs at the end." : "<strong>Safe:</strong> everyone breathes, and nobody goes to failure." },
        { ok: !!by.c && MOVES[by.c].kind === "cool", t: by.c && MOVES[by.c].kind === "cool" ? "<strong>Cool-down:</strong> hearts slow down gently, and warm muscles stretch best." : "<strong>Cool-down:</strong> end with slow movement, then the stretches. Stopping dead can make you dizzy." }
      ];
    },
    after: "<p>Go around twice and you’ve got about 20 minutes of training, plus the warm-up and cool-down. Swap one station each week to keep it fresh. Agree on any new move with your counselor first, and with your practitioner if you have a condition or an injury.</p>"
  }));

  // ---------- myth or method ----------
  SS.add("pf-myth", SS.detect({
    title: "Myth or method?", intro: "Five fitness claims from ads, friends and feeds. You get only a few checks for each. Some claims are wrong, and at least one is right.",
    verb: "Check",
    cases: [
      { name: "The tub with a lion on it", story: "An ad in Rafael’s feed: <strong>“ALPHA MANE powder. Double your strength in 10 days. Doctors hate it.”</strong> A star athlete is holding the tub.", checks: 3,
        clues: [{ t: "Who’s paying the athlete?", say: "Small print: “Paid partnership.” The athlete is paid by the powder.", key: true }, { t: "Is there a study?", say: "The link goes to a page of star ratings. No study, no numbers, no names.", key: true }, { t: "Who tests it before it’s sold?", say: "The FDA doesn’t approve supplements for safety or for whether they work before they’re sold.", key: true }, { t: "Read the reviews", say: "4.9 stars. Eleven of them were posted in the same minute." }, { t: "Look at the lion", say: "It’s a very good lion." }],
        stages: [{ ask: "What do you tell Rafael?", answers: [{ t: "Skip it. Nothing here shows it’s safe or that it works.", ok: true, why: "A paid star, no study and no check before sale. Three strikes. Regular training, meals and sleep are what the evidence supports." }, { t: "Try half a scoop first and see how it feels.", why: "A small dose of something unknown is still something unknown. Some supplements have turned out to hold hidden drugs." }, { t: "It must be fine, since stores are allowed to sell it.", why: "Supplements can go on sale without the FDA approving them first. Being on a shelf isn’t proof." }] }] },
      { name: "“No pain, no gain”", story: "Zuri’s shin has hurt for a week. It starts partway through each run, always in the same spot. A teammate says: <strong>“That’s just weakness leaving your body. Run through it.”</strong>", checks: 2,
        clues: [{ t: "Is it one spot, or all over?", say: "One spot, the size of a coin. Ordinary soreness is spread out and fades in a few days.", key: true }, { t: "When does it hurt?", say: "It began after runs. Now it hurts during them.", key: true }, { t: "Is the teammate fast?", say: "Very. It doesn’t make them a doctor." }, { t: "How are the shoes?", say: "Old. Worth replacing, but shoes don’t explain away a sore spot." }],
        stages: [{ ask: "What’s going on?", answers: [{ t: "It looks like an overuse injury, getting worse.", ok: true, why: "Pain in one spot that moves from after the activity to during it is how doctors describe overuse injuries building up." }, { t: "It’s normal soreness from getting stronger.", why: "Normal soreness is spread through the muscle and fades. This has a spot, and it’s getting worse." }, { t: "It’s only in Zuri’s head, from test nerves.", why: "A week of pain in one place is a real signal. Bodies are allowed to be believed." }] }, { ask: "And the next step?", answers: [{ t: "Stop running, tell an adult, and see the practitioner.", ok: true, why: "Resting early often means a short break. Running on can turn it into a long one. The program log should show the rest, too." }, { t: "Run only every other day until it goes away.", why: "Less of the thing that hurts is still the thing that hurts. Get it looked at first." }, { t: "Take a pain reliever before each run.", why: "That turns off the alarm and leaves the fire. It’s how small injuries become big ones." }] }] },
      { name: "The ten-minute question", story: "Oskar’s neighbor says: <strong>“Three ten-minute walks count just as much toward your 60 minutes as one long one.”</strong> Oskar thinks it sounds like an excuse.", checks: 2,
        clues: [{ t: "What do the national guidelines say?", say: "The federal Physical Activity Guidelines count short bouts. Any amount of moderate or vigorous movement adds to the total.", key: true }, { t: "Who’s saying it?", say: "Oskar’s neighbor, who has nothing to sell.", key: true }, { t: "Ask a friend on the team", say: "“If you can still talk, it’s not exercise.” Loud, but no source." }, { t: "Try it for a day", say: "Three walks, about 10 minutes each. Oskar feels fine, and also got the mail." }],
        stages: [{ ask: "What’s your ruling?", answers: [{ t: "It’s right. Short bouts add up through the day.", ok: true, why: "This one’s true. Handy for exam weeks, small rooms, and people who care for siblings after school. Your program can still plan longer sessions for the mile." }, { t: "It’s a myth. Only 60 minutes in one go counts.", why: "The guidelines say 60 minutes a day, but nowhere that it must be all at once." }, { t: "It’s half right. Under 20 minutes does nothing.", why: "An older version of the federal guidelines wanted at least 10 minutes at a time. Even that rule was dropped in 2018." }] }] },
      { name: "The pre-test can", story: "It’s test day. Noor’s friend slides over an energy drink: <strong>“Drink this 20 minutes before the mile. It’s basically a sports drink.”</strong>", checks: 3,
        clues: [{ t: "Read the label", say: "Caffeine is near the top. Most sports drinks have none.", key: true }, { t: "What do children’s doctors say?", say: "The American Academy of Pediatrics says teens should avoid energy drinks entirely.", key: true }, { t: "How does Noor sleep?", say: "Badly this week. The pull of a quick boost is real, and so is the crash.", key: true }, { t: "What flavor is it?", say: "Glacier Thunder. Nobody knows what that means." }, { t: "Do other kids drink them?", say: "Yes, a lot. That tells you about ads, not about hearts." }],
        stages: [{ ask: "What should Noor do before the mile?", answers: [{ t: "Water, a normal meal earlier, and a good warm-up.", ok: true, why: "That’s the whole secret. And if a week of poor sleep is the real problem, ask to test on another day." }, { t: "Drink half, since a little caffeine is harmless.", why: "Half a can is still a jolt of caffeine, just before asking a lot of a heart. It also tells you nothing true about your fitness." }, { t: "Skip it, and skip breakfast to feel light.", why: "Right to skip the can. But running on empty makes most people feel weak or dizzy. Eat something ordinary a few hours before." }] }] },
      { name: "The growing question", story: "Kwame wants to add strength work. A neighbor says: <strong>“Careful, lifting stunts your growth.”</strong>", checks: 2,
        clues: [{ t: "What do children’s doctors say?", say: "Well-run strength programs with light resistance, good form and supervision are safe for kids and don’t harm healthy growth.", key: true }, { t: "Where are the real dangers?", say: "Bad form, no supervision, and trying for the heaviest lift possible.", key: true }, { t: "Is the neighbor tall?", say: "Average. It proves nothing either way." }, { t: "Search a video site", say: "Forty thousand videos. The first one sells a course." }],
        stages: [{ ask: "What’s fair to tell Kwame?", answers: [{ t: "It’s a myth, if the program is light, taught well and supervised.", ok: true, why: "Push-ups, bands and light weights with good form are fine for most teens. Kwame should ask the practitioner first if there’s a health condition." }, { t: "It’s true, so wait until you’re fully grown.", why: "Children’s doctors don’t say that. Muscle-strengthening on at least 3 days a week is part of the advice for ages 6 to 17." }, { t: "It’s a myth, so start with the heaviest weight you can move.", why: "The first half is right. But maximum lifts are the very thing doctors warn young, growing bodies about." }] }] }
    ]
  }));

  // ---------- read the log ----------
  function logArt(name, rows) {
    var r = '<svg viewBox="0 0 480 ' + (64 + rows.length * 30) + '" role="img" aria-label="' + name + "’s fitness log: " + rows.map(function (q) { return q.join(", "); }).join("; ") + '"><rect width="480" height="' + (64 + rows.length * 30) + '" fill="#E9DFC6"/><rect x="8" y="6" width="464" height="' + (52 + rows.length * 30) + '" rx="8" fill="#FFFDF6" stroke="#C9B77C" stroke-width="2"/>' + txt(22, 26, name + "’s log", 16, { a: "start" });
    var X = [22, 92, 214, 318]; ["Week", "Did", "Pulse", "Note"].forEach(function (t, k) { r += txt(X[k], 47, t, 14, { a: "start", f: "#17406B" }); });
    rows.forEach(function (q, i) { var y = 72 + i * 30; r += '<path d="M16 ' + (y - 19) + 'H464" stroke="#D9D4C7" stroke-width="1.500"/>'; q.forEach(function (t, k) { r += txt(X[k], y, t, 14.500, { a: "start", w: k ? 400 : 700 }); }); }); return r + "</svg>";
  }
  SS.add("pf-log", SS.detect({
    title: "Read the log, coach the Scout", intro: "Four Scouts hand you their fitness logs. The numbers look fine at first. Ask a few good questions, then decide what each one should do next.",
    cases: [
      { name: "Hana’s fast start", art: logArt("Hana", [["1", "3 x 15 min", "132", "felt great"], ["2", "5 x 30 min", "150", "a bit sore"], ["3", "6 x 45 min", "168", "knee aches"]]), story: "Hana is thrilled: “I’m way ahead of my plan.”", checks: 3,
        clues: [{ t: "Add up the minutes", say: "45, then 150, then 270 in a week. That’s six times more in two weeks.", key: true }, { t: "Ask about the knee", say: "“Just here, under the kneecap. It starts halfway through.”", key: true }, { t: "Look at the approved plan", say: "The counselor approved 45, 50, then 60 minutes.", key: true }, { t: "Ask which songs Hana runs to", say: "Mostly drums. Fast drums." }, { t: "Compare with a friend’s log", say: "The friend runs farther. It says nothing about Hana’s knee." }],
        stages: [{ ask: "What does the log show?", answers: [{ t: "The work grew much faster than the body could follow.", ok: true, why: "Children’s doctors suggest growing training by no more than about 10 to 20 percent a week. This tripled, then nearly doubled." }, { t: "A strong Scout whose plan was simply too easy.", why: "If it were too easy, the knee wouldn’t be talking. A plan can go up, but in steps." }, { t: "Bad running shoes, and nothing more than that.", why: "Shoes are worth a look. But the minutes grew six times over, and that explains a lot more." }] }, { ask: "What’s the next step?", answers: [{ t: "Rest the knee, tell a parent and the practitioner, then restart near the plan.", ok: true, why: "And write it in the log. Rest weeks are part of an honest record, and counselors like honest records." }, { t: "Keep the 270 minutes, but switch to every other day.", why: "That’s the same load squeezed into fewer, longer days." }, { t: "Drop the program, since Hana isn’t built for running.", why: "The body did its job by complaining. Hana may be able to run just fine with a slower build-up, or swap in swimming." }] }] },
      { name: "Bilal’s flat line", art: logArt("Bilal", [["1", "3 x 20 min", "140", "hard work"], ["2", "3 x 20 min", "136", "OK"], ["3", "3 x 20 min", "130", "easy"], ["4", "3 x 20 min", "124", "bored"]]), story: "“I haven’t missed one session,” says Bilal. “But my retest barely moved.”", checks: 2,
        clues: [{ t: "Follow the pulse column", say: "Same jog, but the pulse drops every week. The heart is doing the same job with fewer beats.", key: true }, { t: "Compare week 1 and week 4", say: "Same days, minutes, route and speed. Nothing was added.", key: true }, { t: "Ask if Bilal is lazy", say: "Twelve sessions out of twelve. No." }, { t: "Check the weather", say: "Mild and dry all month." }],
        stages: [{ ask: "What do you tell Bilal?", answers: [{ t: "You got fitter, and the plan didn’t grow with you.", ok: true, why: "The falling pulse is good news. A body adapts to what it does, then waits for a reason to do more." }, { t: "The program failed, so start a new one.", why: "Look at the pulse again. The first weeks worked." }, { t: "A lower pulse means you’ve been slacking off.", why: "The speed and time stayed the same. A lower pulse for the same work is a sign of a fitter heart." }] }, { ask: "What change would you try first?", answers: [{ t: "Add one thing: five minutes, a hill or a fourth day.", ok: true, why: "One change at a time, so you can tell what worked. A new route or a partner would help with the boredom, too." }, { t: "Add a day, ten minutes and hills, all this week.", why: "That fixes the flat line and may bring a sore knee. One step at a time." }, { t: "Keep it the same until the pulse stops falling.", why: "Then the next retest will look like this one. Requirement 8 asks you to show improvement." }] }] },
      { name: "The slower mile", art: logArt("Mateo", [["2", "4 x 20 min", "145", "good"], ["3", "4 x 25 min", "146", "good"], ["4", "4 x 25 min", "143", "strong"], ["test", "1 mile", "178", "slower!"]]), story: "Mateo trained well for a month. Then the mile took longer than the first time. “It’s not working,” says Mateo.", checks: 3,
        clues: [{ t: "Ask about the day of the test", say: "“Boiling hot. They moved it to 3 in the afternoon.” The first test was on a cool morning.", key: true }, { t: "Ask about the night before", say: "Five hours of sleep, after a late game.", key: true }, { t: "Look at the training weeks", say: "Steady, with small steps, and a pulse that holds while the minutes grow.", key: true }, { t: "Ask what others ran", say: "Mateo could tell you, but it wouldn’t help. The only fair comparison is Mateo’s own first test." }, { t: "Check the watch", say: "It’s a watch. It’s fine." }],
        stages: [{ ask: "What’s the best explanation?", answers: [{ t: "The test day was different, so the test wasn’t fair.", ok: true, why: "Heat and short sleep both make the same mile harder. A fair retest copies the first: same course, time of day, warm-up and rest." }, { t: "The training made Mateo less fit.", why: "The log says otherwise: more minutes at the same pulse. Look for what changed on the day." }, { t: "Mateo didn’t try hard enough.", why: "A pulse of 178 is a lot of trying." }] }, { ask: "What should go in the log?", answers: [{ t: "The real time, plus the heat and the sleep, then ask about a retest.", ok: true, why: "Write what happened and why. Your counselor decides if another test is fair, and an honest log makes that an easy talk." }, { t: "Nothing yet. Leave it blank and try again later.", why: "A gap raises more questions than a slow mile. Record it, with the reason." }, { t: "The time Mateo should have got on a cooler day.", why: "A guess isn’t a result. Scouts are trustworthy, and so are their logs." }] }] },
      { name: "The missing column", art: logArt("Suri", [["5", "run 3 x 30", "150", "great"], ["6", "run 4 x 30", "148", "great"], ["7", "run 4 x 35", "149", "love it"], ["8", "run 4 x 35", "147", "love it"]]), story: "Suri loves running, and the mile keeps getting better. The next test is in four days.", checks: 2,
        clues: [{ t: "Look for strength work", say: "None in four weeks. No curl-ups, push-ups or pull-ups.", key: true }, { t: "Look for stretching", say: "None written down. “Was I meant to?”", key: true }, { t: "Check the running", say: "Small steps and a steady pulse. It’s going very well." }, { t: "Ask about shoes", say: "New ones, and they fit." }],
        stages: [{ ask: "What’s the risk here?", answers: [{ t: "Only one of the three test areas is being trained.", ok: true, why: "Requirement 8 asks for improvement in all three: aerobic fitness, flexibility and muscular strength." }, { t: "There isn’t one. Running covers everything.", why: "Running is wonderful for the heart. It does little for push-ups or for the sit-and-reach." }, { t: "Suri is running far too much for the heart.", why: "The steps are small and Suri feels great. The problem is what’s not in the log." }] }, { ask: "What fits into the next four weeks?", answers: [{ t: "Keep the runs, and add short strength sets and stretches on 3 days.", ok: true, why: "Ten minutes after a run, while the muscles are warm, does it. Start with a third to a half of the number Suri can do." }, { t: "Stop running, and do only strength until the test.", why: "Then the running slips. Balance means adding, not swapping." }, { t: "Do 200 curl-ups and push-ups the day before the test.", why: "Cramming doesn’t work for muscles. Suri would arrive sore and test worse." }] }] }
    ]
  }));
})();
