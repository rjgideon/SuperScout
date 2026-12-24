// needs: art.js think.js
/* Activities for Family Life. Every household in here is made up. Nothing asks a player to type, share or save anything about their own family. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D";
  var SKIN = ["#F2C9A5", "#C98F62", "#8A5A3B", "#E0AC7E", "#6E4630"], HAIR = ["#2A1B14", "#8C4F22", "#15100E", "#B9B4AA", "#5B3A1E"], TOP = ["#17406B", "#B4531A", "#2F6B50", "#5B3A8E", "#A6321C", "#3E7CB1"];

  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + x + '" y="' + y + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size, fill) { var z = size || 15, w = String(s).length * z * 0.54 + 14; return '<rect x="' + (x - w / 2) + '" y="' + (y - z - 1) + '" width="' + w + '" height="' + (z + 9) + '" rx="7" fill="' + (fill || "#fff") + '" stroke="' + INK + '" stroke-width="1.5"/>' + txt(x, y + 2, s, z); }
  function n1(x) { return Math.round(x * 10) / 10; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  /* mood 0 to 10 sets the mouth and brows */
  function mouth(m) { var c = SS.clamp((m - 5) * 1.5, -7, 7); return '<path d="M-7 ' + n1(8 - c / 2) + "Q0 " + n1(8 + c) + " 7 " + n1(8 - c / 2) + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + (m < 4 ? '<path d="M-11-6l6-3M11-6l-6-3" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' : ""); }
  function person(i, m, o) {
    o = o || {}; var s = SKIN[i % 5], hr = HAIR[(o.hair == null ? i : o.hair) % 5], c = TOP[(o.top == null ? i : o.top) % 6], H = SS.art.hairOn(0, 0, 19, o.style || SS.art.styleFor(s, i + (o.hair == null ? i : o.hair) * 2, hr), hr, TOP[((o.top == null ? i : o.top) + 3) % 6]);
    return H.b + '<path d="M-27 46Q-27 20 0 20T27 46z" fill="' + c + '"/><rect x="-6" y="12" width="12" height="12" fill="' + s + '"/><circle r="19" fill="' + s + '"/>' + H.f +
      (o.shut ? '<path d="M-9 0h6M3 0h6" stroke="' + INK + '" stroke-width="2.200" stroke-linecap="round"/>' : '<circle cx="-6.500" cy="0" r="2.100" fill="' + INK + '"/><circle cx="6.500" cy="0" r="2.100" fill="' + INK + '"/>') + (o.glasses ? '<g fill="none" stroke="' + INK + '" stroke-width="1.600"><circle cx="-7" cy="0" r="5.500"/><circle cx="7" cy="0" r="5.500"/><path d="M-1.500 0h3"/></g>' : "") + mouth(m);
  }
  function dog(m) { return '<path d="M-20 24Q-22-2 0-4T20 24z" fill="#B98650"/><path d="M-17-12Q-28-14-25 6Q-18 6-14-4zM17-12Q28-14 25 6Q18 6 14-4z" fill="#7A5330"/><circle cy="-5" r="16" fill="#D3A36B"/><ellipse cy="2" rx="8" ry="6" fill="#F3E3CB"/><circle cx="-6" cy="-8" r="2" fill="' + INK + '"/><circle cx="6" cy="-8" r="2" fill="' + INK + '"/><ellipse cy="-1" rx="3" ry="2.200" fill="' + INK + '"/><path d="M-4 4q4 4 8 0" stroke="' + INK + '" stroke-width="1.800" fill="none"/>'; }
  function word(m) { return m <= 2 ? "worn down" : m <= 4 ? "tense" : m <= 6 ? "OK" : m <= 8 ? "good" : "glowing"; }
  function moodCol(m) { return m <= 4 ? "#A6321C" : m <= 6 ? "#9A6A10" : "#1E7145"; }
  function bar(x, y, w, v, max, col) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="9" rx="4.500" fill="#fff" stroke="' + INK + '" stroke-width="1.200"/><rect x="' + x + '" y="' + y + '" width="' + n1(Math.max(0, Math.min(1, v / max)) * w) + '" height="9" rx="4.500" fill="' + col + '"/>'; }
  function press(host, re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); return !!b; }

  // ---------- 1. ripple effect: moods travel through a household ----------
  var WHO = { sol: { n: "Sol", x: 84, y: 92, i: 1 }, bea: { n: "Bea", x: 396, y: 92, i: 0, hair: 3, glasses: true }, kai: { n: "Kai", x: 84, y: 254, i: 4, hair: 2 }, wren: { n: "Wren", x: 396, y: 254, i: 3, hair: 1 }, dog: { n: "Pickle", x: 240, y: 268 } };
  var ACTS = [
    { id: "own", t: "Own it", hint: "“That was my fault. Here’s how I’ll fix it.”" }, { id: "job", t: "Do a job", hint: "Take something off their list, unasked" },
    { id: "listen", t: "Listen", hint: "Sit down, phone away, five minutes" }, { id: "quiet", t: "Give quiet", hint: "Keep the noise and the questions away" }, { id: "fun", t: "Have fun", hint: "A game, a joke, a silly walk" }
  ];
  var DAYS = [
    { name: "The message that stopped", text: "You’re Teo, 14. At 3:00 you took a call: “Wren’s practice ends an hour early.” You <strong>forgot to pass it on</strong>. Wren, 8, sat on a curb for 40 minutes. Kai, a cousin, left class to fetch them.",
      mood: { sol: 6, bea: 6, kai: 2, wren: 2 }, clue: { sol: "Parent. Works nights, trying to sleep until 6:00.", bea: "Grandparent. Cooking, and wondering where everyone is.", kai: "Missed half a class because of you. Knows it, too.", wren: "Thought nobody was coming." },
      fit: { sol: { quiet: 2, job: 2, fun: -2, listen: 0, own: 0 }, bea: { job: 3, listen: 2, own: 1, quiet: 0, fun: 1 }, kai: { own: 5, job: 3, listen: 1, quiet: 1, fun: -2 }, wren: { own: 4, listen: 3, fun: 2, quiet: 0, job: 0 } },
      meets: [["4:10", "kai", "wren", "in the doorway"], ["4:40", "kai", "bea", "in the kitchen"], ["5:20", "wren", "sol", "outside a bedroom door"], ["6:15", "sol", "bea", "over the stove"], ["7:00", "bea", "wren", "at supper"], ["8:00", "wren", "dog", "", "on the rug"]] },
    { name: "Who used all the data?", text: "It’s the 20th, and the household’s shared phone data is gone. It was you: three evenings of videos away from Wi-Fi. Now Sol’s work messages load at a crawl, and Bea’s video visit with an old friend froze.",
      mood: { sol: 1, bea: 4, kai: 6, wren: 7 }, clue: { sol: "Boss is waiting for an answer, and the phone just spins.", bea: "Was halfway through a story when the screen froze.", kai: "Studying. Fine, unless someone comes in shouting.", wren: "Happy. Building a robot out of boxes." },
      fit: { sol: { own: 5, job: 2, quiet: 2, listen: 1, fun: -2 }, bea: { listen: 5, own: 3, job: 1, fun: 2, quiet: 0 }, kai: { quiet: 3, job: 1, listen: 1, own: 0, fun: 0 }, wren: { fun: 2, listen: 2, job: 0, own: 0, quiet: -1 } },
      meets: [["4:30", "sol", "kai", "in the hall"], ["5:00", "bea", "wren", "by the window"], ["5:45", "kai", "wren", "over the last snack"], ["6:30", "wren", "bea", "setting the table"], ["7:00", "sol", "wren", "at supper"], ["8:15", "kai", "sol", "on the front step"]] },
    { name: "Hard news on a Tuesday", text: "Nothing today is your fault. Sol’s hours got cut, and Sol hasn’t told anyone. Bea’s knee is bad. Kai and Wren only know that the house feels strange. You can’t fix the news. What can you do?",
      mood: { sol: 1, bea: 3, kai: 5, wren: 5 }, clue: { sol: "Staring at a bill. Says, “I’m fine.” Isn’t.", bea: "The stairs hurt today, and the laundry is upstairs.", kai: "Wants to help. Keeps asking questions.", wren: "Sticking close to anyone who’ll have them." },
      fit: { sol: { listen: 5, job: 3, quiet: 2, fun: 0, own: 0 }, bea: { job: 5, listen: 2, quiet: 1, fun: 1, own: 0 }, kai: { listen: 3, job: 1, fun: 1, quiet: 0, own: 0 }, wren: { fun: 4, listen: 3, quiet: 0, job: 1, own: 0 } },
      meets: [["4:15", "bea", "wren", "on the stairs"], ["5:00", "sol", "kai", "at the table"], ["5:40", "kai", "bea", "folding towels"], ["6:30", "sol", "bea", "in the kitchen"], ["7:00", "wren", "sol", "at supper"], ["8:00", "kai", "wren", "at tooth-brushing time"]] }
  ];
  function ripStart(D) { return { m: { sol: D.mood.sol, bea: D.mood.bea, kai: D.mood.kai, wren: D.mood.wren, dog: 9 }, k: 0 }; }
  function ripAct(D, s, who, act) { var d = D.fit[who][act], o = s.m[who]; s.m[who] = SS.clamp(o + d, 0, 10); return s.m[who] - o; }
  function ripMeet(D, s) { var e = D.meets[s.k], a = e[1], b = e[2]; if (b === "dog") { a = "dog"; b = e[1]; } var o = s.m[b], d = (s.m[a] - o) * 0.6; s.m[b] = SS.clamp(Math.round(o + d), 0, 10); s.k++; return { a: a, b: b, from: o, to: s.m[b], e: e }; }
  function ripOk(s) { return ["sol", "bea", "kai", "wren"].every(function (p) { return s.m[p] >= 5; }); }
  /* plan: [{k: before which meeting, w: person, a: act}] */
  function ripRun(D, plan) { var s = ripStart(D); for (var i = 0; i < D.meets.length; i++) { plan.forEach(function (p) { if (p.k === i) ripAct(D, s, p.w, p.a); }); ripMeet(D, s); } return s; }

  SS.add("fl-ripple", SS.custom({
    title: "Ripple effect", kind: "Household simulation", intro: "A bad mood walks through a house, and so does a good one. You have time to step in <strong>twice</strong> each evening. Who needs it, what do they need, and who will they meet next?",
    note: "The household is made up, and so are the numbers. Real people aren’t dials, but the pattern is real: what you do reaches people you never spoke to.",
    mount: function (body, api) {
      var r = 0, tries = 0, score = 0, D, s, left, used, pick, busy = 0, dead = false, best = [0, 0, 0];
      var dots = SS.dots(3), head = h("p.pl-nodeh"), story = h("p.pl-story"), pic = SS.svg(""), next = h("p.pl-count", { "aria-live": "polite" }), zone = h("div"), log = h("ol.pl-log2");
      function draw(ball) {
        var o = '<rect width="480" height="350" fill="#DCEBF5"/><path d="M14 62L240 6 466 62V344H14z" fill="#FFFBEF" stroke="' + INK + '" stroke-width="3"/><path d="M4 66L240 5 476 66" fill="none" stroke="#B4531A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 192H176M304 192H466" stroke="#D9D4C7" stroke-width="4"/><ellipse cx="240" cy="302" rx="66" ry="13" fill="#F2B632" opacity=".5"/>';
        if (ball) { var A = WHO[ball.a], B = WHO[ball.b], q = ball.q; o += '<path d="M' + A.x + " " + A.y + "Q240 170 " + B.x + " " + B.y + '" fill="none" stroke="' + moodCol(ball.v) + '" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>'; var x = (1 - q) * (1 - q) * A.x + 2 * q * (1 - q) * 240 + q * q * B.x, y = (1 - q) * (1 - q) * A.y + 2 * q * (1 - q) * 170 + q * q * B.y; o += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="13" fill="' + moodCol(ball.v) + '" stroke="#fff" stroke-width="3"/>'; }
        for (var k in WHO) { var W = WHO[k], v = s.m[k]; if (k === "dog") { o += g(W.x, W.y, 1.05, dog()) + txt(W.x, W.y + 50, "Pickle: always glad", 14); continue; }
          if (pick === k) o += '<rect x="' + (W.x - 52) + '" y="' + (W.y - 32) + '" width="104" height="110" rx="14" fill="#FFF1C9" stroke="#B4531A" stroke-width="3"/>';
          o += g(W.x, W.y, 1, person(W.i, v, W)) + bar(W.x - 40, W.y + 50, 80, v, 10, moodCol(v)) + txt(W.x, W.y + 75, W.n + ": " + word(v), 15); }
        o += g(240, 128, .82, person(2, 6, { hair: 0, top: 2 })) + tag(240, 188, "You", 15);
        pic.innerHTML = '<svg viewBox="0 0 480 350" role="img" aria-label="A house with four people. ' + ["sol", "bea", "kai", "wren"].map(function (p) { return WHO[p].n + " is " + word(s.m[p]); }).join(", ") + '.">' + o + "</svg>";
      }
      function fly(a, b, v) {
        var me = ++busy, t0 = null; if (SS.reduce) { draw({ a: a, b: b, v: v, q: .6 }); return; }
        draw({ a: a, b: b, v: v, q: 0 });
        function step(t) { if (me !== busy || dead || !document.contains(pic)) return; if (t0 == null) t0 = t; var q = Math.min(1, (t - t0) / 750); draw({ a: a, b: b, v: v, q: q }); if (q < 1) window.requestAnimationFrame(step); }
        window.requestAnimationFrame(step);
      }
      function load() { D = DAYS[r]; s = ripStart(D); left = 2; used = {}; pick = null; busy++; dots.now(r); head.textContent = "Evening " + (r + 1) + ": " + D.name; story.innerHTML = D.text; SS.clear(log); draw(); turn(); }
      function turn() {
        SS.clear(zone); var e = D.meets[s.k];
        next.textContent = "Next, at " + e[0] + ": " + (e[2] === "dog" ? "Wren lies down with Pickle " + e[4] : WHO[e[1]].n + " runs into " + WHO[e[2]].n + " " + e[3]) + ". " + (left ? "You can step in " + (left === 2 ? "twice" : "once more") + "." : "You’ve used both of your chances.");
        zone.appendChild(h("details.pl-log", h("summary", "See the rest of the evening"), h("ul", D.meets.slice(s.k).map(function (z) { return h("li", z[0] + " " + (z[2] === "dog" ? "Pickle cheers up Wren" : WHO[z[1]].n + "’s mood reaches " + WHO[z[2]].n)); }))));
        if (left) {
          zone.appendChild(h("p.pl-how", "Tap a person, then what you’ll do for them. Or let the evening roll on."));
          zone.appendChild(h("div.pl-shelf", ["sol", "bea", "kai", "wren"].map(function (p) { return h("button.pl-item", { type: "button", "data-p": p, "aria-pressed": pick === p ? "true" : "false", onclick: function () { pick = pick === p ? null : p; busy++; draw(); turn(); var b = zone.querySelector('[data-p="' + p + '"]'); if (b) b.focus({ preventScroll: true }); } }, h("strong", WHO[p].n), h("span", D.clue[p])); })));
          if (pick) zone.appendChild(h("div.pl-choices", ACTS.map(function (a) { return h("button.pl-choice", { type: "button", "data-a": a.id, disabled: !!used[a.id], onclick: function () { act(pick, a); } }, h("strong", a.t + " for " + WHO[pick].n + ". "), a.hint); })));
        }
        zone.appendChild(h("p.pl-actions", SS.btn("Let the next thing happen", meet)));
      }
      function add(ok, html) { log.appendChild(h("li." + (ok ? "ok" : "no"), { html: html })); }
      function act(p, a) {
        var d = ripAct(D, s, p, a.id), n = WHO[p].n; left--; used[a.id] = true; pick = null; busy++; draw();
        add(d > 0, "<strong>" + a.t + " for " + n + ".</strong> " + (d >= 4 ? "That was exactly what " + n + " needed." : d >= 2 ? "It helps. " + n + " stands a little straighter." : d >= 0 ? "Kind, but not what " + n + " needed right now." : "Wrong moment. " + n + " needed something else.") + " " + n + " is now " + word(s.m[p]) + "."); turn();
      }
      function meet() {
        var z = ripMeet(D, s), A = WHO[z.a].n, B = WHO[z.b].n; fly(z.a, z.b, s.m[z.a]);
        add(z.to >= z.from, "<strong>" + z.e[0] + ".</strong> " + A + " (" + (z.a === "dog" ? "a very good dog" : word(s.m[z.a])) + ") meets " + B + ". " + (z.to > z.from ? B + " picks up." : z.to < z.from ? B + " sinks a little." : B + " stays about the same.") + " Now " + word(z.to) + ".");
        if (s.k < D.meets.length) turn(); else close();
      }
      function close() {
        var ok = ripOk(s), plain = ripRun(D, []), low = ["sol", "bea", "kai", "wren"].filter(function (p) { return s.m[p] < 5; }).map(function (p) { return WHO[p].n; }); tries++;
        var pts = ok ? (tries === 1 ? 1 : tries === 2 ? .85 : .6) : 0; best[r] = Math.max(best[r], pts); dots.mark(r, ok); SS.clear(zone); next.textContent = "Bedtime.";
        zone.appendChild(h("div.pl-fb." + (ok ? "good" : "info"), { html: (ok ? "<strong>Everyone ends the evening OK or better.</strong> " : "<strong>" + low.join(" and ") + " went to bed " + (low.length > 1 ? "low" : "feeling low") + ".</strong> Look at the list. Who carried a mood to the most people? What if you’d reached them sooner?") + " If you hadn’t stepped in at all: " + ["sol", "bea", "kai", "wren"].map(function (p) { return WHO[p].n + " " + word(plain.m[p]); }).join(", ") + "." }));
        var a = h("p.pl-actions", ok ? null : SS.btn("Try this evening again", load), SS.btn(r === 2 ? "See how you did" : "Next evening", function () { r++; tries = 0; if (r < 3) load(); else end(); }, ok ? "" : "btn-outline")); zone.appendChild(a); a.querySelector("button").focus({ preventScroll: true });
      }
      function end() { dead = true; score = best[0] + best[1] + best[2]; SS.clear(body); api.finish(score, 3, h("ul", h("li", "The best helper wasn’t always the biggest one. It was the right help for that person."), h("li", "Early beats late. Two minutes of “my fault” at 4:00 can save a whole supper."), h("li", "You helped people you never spoke to, because the ones you did help went on to meet them.")), score >= 2.7 ? "You can read a house." : "Some of those ripples got away. Try again.", true); }
      [dots, head, story, pic, next, zone, log].forEach(function (x) { body.appendChild(x); }); load();
      api._x = { stop: function () { dead = true; } };
    },
    selftest: function (host, assert, api) {
      function sols(D) { var P = ["sol", "bea", "kai", "wren"], n = 0, win = [], all = []; P.forEach(function (w) { ACTS.forEach(function (a) { for (var k = 0; k < D.meets.length; k++) all.push({ k: k, w: w, a: a.id }); }); }); for (var i = 0; i < all.length; i++) for (var j = i + 1; j < all.length; j++) { if (all[i].a === all[j].a) continue; n++; if (ripOk(ripRun(D, [all[i], all[j]]))) win.push([all[i], all[j]]); } return { share: win.length / n, win: win }; }
      function play(plans) { for (var r = 0; r < 3; r++) { var D = DAYS[r], pl = plans ? plans[r] : []; for (var k = 0; k < D.meets.length; k++) { pl.forEach(function (p) { if (p.k === k) { host.querySelector('[data-p="' + p.w + '"]').click(); host.querySelector('[data-a="' + p.a + '"]').click(); } }); press(host, /^Let the next/); } press(host, /^Next evening|^See how/); } }
      var S = DAYS.map(sols); S.forEach(function (x, i) { assert(x.win.length && x.share < .25 && !ripOk(ripRun(DAYS[i], [])), "evening " + i + " balance " + x.share); if (typeof process !== "undefined" && process.env.V) console.log("ripple", i, x.share, x.win.length); });
      play(null); assert(host.querySelector(".pl-end") && SS.best("fl-ripple") < 3, "doing nothing must not win"); press(host, /Play again/); play(S.map(function (x) { return x.win[0]; })); assert(SS.best("fl-ripple") === 3, "good plans earn three stars"); api._x.stop();
    }
  }));

  // ---------- 2. chair a family meeting ----------
  var MP = { dov: { n: "Dov", x: 66, y: 150, i: 0, hair: 3, glasses: true, e: 9, d: .12, about: "Grandparent. Unhurried." }, lin: { n: "Lin", x: 148, y: 92, i: 3, hair: 2, top: 0, e: 7, d: .25, about: "Parent. Came straight from work." }, mar: { n: "Marisol", x: 240, y: 72, i: 2, hair: 0, top: 4, e: 8, d: .15, about: "16. Has a job, and opinions." }, pri: { n: "Priya", x: 332, y: 92, i: 1, hair: 2, top: 3, e: 7, d: .15, about: "13. Cousin, moved in last month. Quiet." }, jude: { n: "Jude", x: 414, y: 150, i: 4, hair: 4, top: 1, e: 5.5, d: .33, about: "9. Already upside down on the chair." } };
  var MORD = ["dov", "lin", "mar", "pri", "jude"];
  var TOPIC = {
    dish: { t: "Dishes", hint: "The dish schedule fell apart two weeks ago", heat: 3, key: ["mar", "jude", "lin"], done: "Marisol takes weekends, Jude dries, and the sink is empty by 8:00.",
      say: { dov: [-1, "When I was young, we sang while we washed. Badly."], lin: [1, "I don’t need perfect. I need a clear sink when I get home at eight."], mar: [1, "I close at the shop Tuesday and Thursday. I <em>can’t</em> do those nights. I’ll take weekends."], pri: [0, "Whatever’s easiest for everyone."], jude: [0, "I can’t reach the rack! But I can dry. I’m a <em>very</em> fast dryer."] } },
    tab: { t: "The shared tablet", hint: "Five people, one battery", heat: 4, key: ["jude", "pri", "mar"], done: "Homework first until 7:00, then half-hour turns, and the last user plugs it in.",
      say: { dov: [0, "I only want my crossword on Sunday."], lin: [0, "I can’t buy another one. That part isn’t up for a vote."], mar: [1, "I use it for ten minutes. Fine. Forty."], pri: [1, "I need it for homework. I didn’t want to make a fuss."], jude: [1, "It’s <em>always</em> dead when it’s my turn. Always."] } },
    trip: { t: "This summer’s trip", hint: "Something about it feels tense", heat: 5, key: ["lin", "pri", "dov"], done: "Two nights at the state park instead, and Dov is in charge of the soup.",
      say: { dov: [-1, "My best summer was a borrowed tent and a pot of soup. Nobody remembers what it cost."], lin: [2, "My hours were cut. The big trip can’t happen this year. I should have said so sooner."], mar: [1, "I already asked for that week off work!"], pri: [1, "Is it because I moved in?"], jude: [1, "So we’re <em>never</em> going anywhere?"] } }
  };
  var MLEN = 25;
  function mtNew(order) { var e = {}; MORD.forEach(function (p) { e[p] = MP[p].e; }); return { order: order, at: 0, min: 0, trust: 60, e: e, gone: {}, heat: TOPIC[order[0]].heat, said: {}, sum: false, end: {}, open: false, over: false, talk: null, note: "" }; }
  function mtKeys(m) { var T = TOPIC[m.order[m.at]]; return T.key.filter(function (p) { return !m.said[p]; }); }
  function mtTime(m, n) {
    m.min += n; MORD.forEach(function (p) { if (m.gone[p]) return; m.e[p] = Math.max(0, m.e[p] - MP[p].d * n); if (m.e[p] <= 0) { m.gone[p] = true; m.trust -= 8; m.note += " " + MP[p].n + (p === "jude" ? " has slid under the table and crawled away." : " is worn out and leaves the table."); } });
    if (m.min >= MLEN && !m.over) { m.over = true; m.order.forEach(function (k) { if (!m.end[k]) { m.end[k] = "none"; m.trust -= 10; } }); }
  }
  function mtNext(m, how) { m.end[m.order[m.at]] = how; m.at++; m.said = {}; m.sum = false; if (m.at >= 3) m.over = true; else m.heat = TOPIC[m.order[m.at]].heat; }
  /* one move by the chair; returns what happened, in words */
  function mtDo(m, a, who) {
    var T = TOPIC[m.order[m.at]], out = "", miss = mtKeys(m), names; m.note = ""; m.talk = null;
    function list(l) { return l.map(function (p) { return MP[p].n; }).join(" and "); }
    if (a === "open") { m.open = true; m.trust += 5; m.heat = Math.max(0, m.heat - 1); MORD.forEach(function (p) { m.e[p] += .5; }); out = "Everyone names one good thing from the week. Jude’s is a very large beetle. Shoulders drop."; mtTime(m, 2); }
    else if (a === "ask") {
      if (who === "pri" && m.heat >= 7) { m.talk = [who, "I’m fine."]; out = "Priya says, “I’m fine,” and looks at the floor. The room is too hot for a quiet person to speak up."; mtTime(m, 1); }
      else if (m.said[who]) { m.talk = [who, "Like I said."]; out = MP[who].n + " says the same thing again, a bit louder."; m.heat += 1; mtTime(m, 2); }
      else { var L = T.say[who], hot = m.order[m.at] === "trip" && !m.said.lin && who !== "lin" ? 1 : 0; m.said[who] = true; m.sum = false; m.heat += L[0] + hot; m.e[who] += 1; m.talk = [who, L[1].replace(/<[^>]+>/g, "")]; out = "<strong>" + MP[who].n + ":</strong> “" + L[1] + "”" + (hot ? " Nobody has the facts yet, so everyone is guessing." : ""); mtTime(m, 2); }
    }
    else if (a === "round") {
      if (m.heat >= 7) { m.heat += 1; out = "You go around the table, but it’s too hot in here. Two people start at once, and nobody finishes a sentence."; mtTime(m, 4); }
      else { var got = MORD.filter(function (p) { return !m.gone[p] && !m.said[p]; }); got.forEach(function (p) { m.said[p] = true; m.e[p] += .5; }); m.sum = false; m.heat += 1 + (m.order[m.at] === "trip" ? 1 : 0); out = "One sentence each, no interrupting.<br>" + got.map(function (p) { return "<strong>" + MP[p].n + ":</strong> “" + T.say[p][1] + "”"; }).join("<br>"); mtTime(m, 6); }
    }
    else if (a === "sum") {
      if (!Object.keys(m.said).length) out = "There’s nothing to sum up yet. Everyone waits for you."; else if (m.sum) out = "You’ve already said that back. People nod, politely.";
      else { m.sum = true; m.heat = Math.max(0, m.heat - 2); out = "“Let me check I’ve got this,” you say, and you repeat what " + list(MORD.filter(function (p) { return m.said[p]; })) + " told you. Being heard cools people down."; } mtTime(m, 1);
    }
    else if (a === "break") { m.heat = Math.max(0, m.heat - 4); MORD.forEach(function (p) { if (!m.gone[p]) m.e[p] += 2; }); out = "Three minutes. Water, stretching, one headstand. Everyone comes back a bit softer."; mtTime(m, 3); }
    else if (a === "agree") {
      if (!miss.length && m.sum && m.heat <= 4) { out = "<strong>Everyone can live with it.</strong> " + T.done + " You write it down."; m.trust += 10; mtNext(m, "agreed"); mtTime(m, 1); }
      else { m.trust -= 3; m.heat += 1; names = miss.filter(function (p) { return !m.gone[p]; }); out = "“Can everyone live with this?” " + (names.length ? "Silence. " + MP[names[0]].n + (names[0] === "pri" ? " looks at the floor." : " folds both arms.") + " You haven’t heard from everyone it matters to." : miss.length ? "Hard to say. " + list(miss) + " left before you heard them." : m.heat > 4 ? "“No!” say two people at once. It’s still too hot to agree on anything." : "“Agree to what?” asks Jude. Say back what you heard first."); mtTime(m, 1); }
    }
    else if (a === "vote") { m.trust -= miss.length * 7 + (m.heat > 5 ? 4 : 0); out = "Hands up. It’s quick, and it’s settled. " + (miss.length ? list(miss) + " lost a vote without ever being asked." : "But the people who lost don’t love it, and a plan nobody loves tends to fall apart by Friday."); mtNext(m, "voted"); mtTime(m, 1); }
    else if (a === "park") { var facts = m.order[m.at] === "trip" ? m.said.lin : Object.keys(m.said).length; m.trust += facts ? 3 : -5; out = facts ? "“This one needs its own evening. Same time Thursday?” Everyone knows the facts and has time to think." : "“Let’s do that one later.” Now everyone knows there’s <em>something</em>, and nobody knows what."; mtNext(m, facts ? "parked" : "dodged"); mtTime(m, 1); }
    m.heat = SS.clamp(m.heat, 0, 10); m.trust = SS.clamp(m.trust, 0, 100); return out + m.note;
  }
  function mtStars(m) { var v = m.order.map(function (k) { return m.end[k]; }), ag = v.filter(function (x) { return x === "agreed"; }).length, bad = v.filter(function (x) { return x === "none" || x === "dodged"; }).length; return ag >= 2 && !bad && m.trust >= 72 && !Object.keys(m.gone).length ? 3 : ag >= 1 && m.trust >= 50 ? 2 : 1; }

  SS.add("fl-meeting", SS.custom({
    title: "You have the chair", kind: "Meeting simulation", intro: "Your turn to run a family meeting. Three topics, five people, <strong>25 minutes</strong>. Nobody here is the villain. They just all want different things, and one of them has already stopped sitting properly.",
    note: "A made-up household, with made-up numbers. You don’t have to finish every topic. Real families often need several short meetings, and so does this badge.",
    mount: function (body, api) {
      var m = null, pic = SS.svg(""), top = h("p.pl-nodeh"), say = h("div.pl-fb.info", { "aria-live": "polite" }), zone = h("div"), first = true;
      function draw() {
        var o = '<rect width="480" height="360" fill="#F7F5EF"/><path d="M0 0H480V36H0z" fill="#E6EEF7"/>' + txt(12, 25, m ? "Minute " + Math.min(MLEN, m.min) + " of " + MLEN : "25 minutes", 17, "start") + txt(300, 25, "Heat", 16, "end");
        var ht = m ? m.heat : 3, i; for (i = 0; i < 10; i++) o += '<rect x="' + (308 + i * 16) + '" y="11" width="13" height="16" rx="3" fill="' + (i < ht ? (ht >= 7 ? "#A6321C" : ht >= 5 ? "#D9812B" : "#F2B632") : "#fff") + '" stroke="' + INK + '" stroke-width="1"/>';
        MORD.forEach(function (p) { var P = MP[p], e = m ? m.e[p] : P.e, mood = m ? SS.clamp(8 - ht * .55 + (e < 2 ? -2 : 0) + (m.said[p] ? 1 : 0), 1, 9) : 6;
          if (m && m.gone[p]) { o += '<path d="M' + (P.x - 22) + " " + (P.y + 44) + "v-52q22-14 44 0v52" + '" fill="#EDE6D6" stroke="#B9A98A" stroke-width="3"/>' + txt(P.x, P.y + 22, "left", 15); return; }
          o += g(P.x, P.y, 1, p === "jude" && e < 3 ? '<g transform="rotate(24)">' + person(P.i, mood, P) + "</g>" : person(P.i, mood, P)); });
        o += '<ellipse cx="240" cy="236" rx="222" ry="58" fill="#C99A63" stroke="#7A5330" stroke-width="4"/><ellipse cx="240" cy="230" rx="206" ry="47" fill="#DDB37F"/>';
        o += '<g transform="translate(240 226)"><rect x="-64" y="-28" width="128" height="58" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>' + (m ? m.order : ["dish", "tab", "trip"]).map(function (k, j) { var e = m && m.end[k]; return txt(-56, -10 + j * 17, (e === "agreed" ? "✓ " : e ? "• " : j === (m ? m.at : 0) ? "› " : "  ") + (k === "tab" ? "Tablet" : k === "trip" ? "Trip" : "Dishes") + (e === "parked" ? ", Thursday" : e === "voted" ? ", voted" : ""), 14, "start"); }).join("") + "</g>";
        MORD.forEach(function (p) { if (m && m.gone[p]) return; var P = MP[p], e = m ? m.e[p] : P.e, x = SS.clamp(P.x, 50, 430), y = P.y + (p === "dov" || p === "jude" ? 64 : 58); o += tag(x, y, P.n + (m && m.said[p] ? " ✓" : ""), 14) + bar(x - 26, y + 12, 52, e, 9, e < 3 ? "#A6321C" : "#2F6B50"); });
        if (m && m.talk) { var W = MP[m.talk[0]], words = ("“" + m.talk[1] + "”").split(" "), lines = [""]; words.forEach(function (w) { if ((lines[lines.length - 1] + " " + w).length > 44) lines.push(w); else lines[lines.length - 1] += (lines[lines.length - 1] ? " " : "") + w; }); o += '<circle cx="' + W.x + '" cy="' + W.y + '" r="25" fill="none" stroke="#B4531A" stroke-width="4"/><rect x="40" y="300" width="400" height="' + (lines.length * 20 + 16) + '" rx="14" fill="#fff" stroke="#B4531A" stroke-width="3"/>' + lines.map(function (l, j) { return txt(240, 322 + j * 20, l, 16, "middle", INK, 600); }).join(""); }
        else o += '<circle cx="240" cy="332" r="20" fill="' + HAIR[0] + '"/><path d="M192 362q48-32 96 0z" fill="#2F6B50"/>' + tag(330, 340, "You", 15);
        pic.innerHTML = '<svg viewBox="0 0 480 360" role="img" aria-label="Five people around a table. ' + (m ? "Minute " + m.min + ", heat " + m.heat + " of 10. " + MORD.map(function (p) { return MP[p].n + (m.gone[p] ? " has left" : m.said[p] ? " has spoken" : " has not spoken") + (m.e[p] < 3 && !m.gone[p] ? " and is fading" : ""); }).join(", ") : "The meeting has not started") + '.">' + o + "</svg>";
      }
      function plan() {
        var order = []; top.textContent = "First, set the agenda"; say.innerHTML = "Meet the table: " + MORD.map(function (p) { return "<strong>" + MP[p].n + "</strong> (" + MP[p].about + ")"; }).join(" ") + " The bar under each name is patience.";
        function show() {
          SS.clear(zone); zone.appendChild(h("p.pl-how", order.length ? "So far: " + order.map(function (k) { return TOPIC[k].t; }).join(", then ") + ". What’s next?" : "Tap the topics in the order you’ll take them."));
          zone.appendChild(h("div.pl-choices", ["trip", "tab", "dish"].filter(function (k) { return order.indexOf(k) < 0; }).map(function (k) { return h("button.pl-choice", { type: "button", "data-o": k, onclick: function () { order.push(k); if (order.length === 2) { order.push(["trip", "tab", "dish"].filter(function (z) { return order.indexOf(z) < 0; })[0]); m = mtNew(order); start(); } else { show(); zone.querySelector("button").focus({ preventScroll: true }); } } }, h("strong", TOPIC[k].t + ". "), TOPIC[k].hint); })));
        }
        show(); draw();
      }
      function start() { say.innerHTML = "The agenda is on the table. Ground rules: one person talks at a time, phones away, and anyone can ask for a break."; turn(); }
      function go(a, w) { say.innerHTML = mtDo(m, a, w); if (m.over) { draw(); end(); } else turn(); }
      function turn() {
        var T = TOPIC[m.order[m.at]]; top.textContent = "Now: " + T.t; draw(); SS.clear(zone);
        function b(label, sub, a, w) { return h("button.pl-item", { type: "button", "data-m": a + (w ? "-" + w : ""), onclick: function () { go(a, w); } }, h("strong", label), h("span", sub)); }
        zone.appendChild(h("p.pl-how", "Ask one person to speak (2 minutes):"));
        zone.appendChild(h("div.pl-clues", MORD.map(function (p) { return h("button.pl-chip", { type: "button", disabled: !!m.gone[p], "data-m": "ask-" + p, onclick: function () { go("ask", p); } }, MP[p].n + (m.said[p] ? " ✓" : "")); })));
        zone.appendChild(h("div.pl-shelf", (function () { var x = b("Start with good news", "Everyone names one good thing. 2 minutes", "open"); x.disabled = !!(m.open || m.min); return x; })(), b("Go around the table", "One sentence each. 6 minutes", "round"), b("Say it back", "Sum up what you’ve heard. 1 minute", "sum"), b("Take a break", "Water and wiggling. 3 minutes", "break"), b("Check for agreement", "“Can everyone live with this?” 1 minute", "agree"), b("Take a vote", "Hands up, done. 1 minute", "vote"), b("Save it for Thursday", "Give it its own meeting. 1 minute", "park")));
      }
      function end() {
        var s = mtStars(m), v = m.order.map(function (k) { var e = m.end[k]; return h("li", h("strong", TOPIC[k].t + ": "), { agreed: "agreed by everyone. " + TOPIC[k].done, voted: "voted on. Decided fast, held loosely.", parked: "saved for its own meeting, with the facts on the table.", dodged: "put off before anyone knew what it was about.", none: "the clock ran out before you got to an answer." }[e]); }), gone = Object.keys(m.gone);
        top.textContent = "Meeting over, at minute " + Math.min(MLEN, m.min); SS.clear(zone);
        api.finish(s === 3 ? 1 : s === 2 ? .7 : .3, 1, h("div", h("ul", v), h("p", "Trust at the end: " + m.trust + " of 100." + (gone.length ? " " + gone.map(function (p) { return MP[p].n; }).join(" and ") + " ran out of patience and left. Whose topics should come first?" : "")), h("p", s === 3 ? "You heard the people it mattered to, cooled things down before deciding, and gave the hard topic its own evening." : "Ideas for next time: ask the people a topic affects most, say it back before you decide, and don’t try to finish a hard topic in one sitting.")), s === 3 ? "People would come to your next meeting." : s === 2 ? "Not bad. Some of it will stick." : "Well, it was a meeting.", true);
      }
      body.appendChild(top); body.appendChild(pic); body.appendChild(say); body.appendChild(zone); plan();
    },
    selftest: function (host, assert) {
      function run(list) { list.forEach(function (x) { if (host.querySelector(".pl-end")) return; var b = host.querySelector(x.length < 5 && !/-|sum/.test(x) && TOPIC[x] ? '[data-o="' + x + '"]' : '[data-m="' + x + '"]'); assert(b && !b.disabled, "no move " + x); if (b) b.click(); }); }
      run(["trip", "dish", "vote", "vote", "vote"]); assert(host.querySelector(".pl-end") && SS.best("fl-meeting") === 1, "voting on everything gets one star");
      press(host, /Play again/); run(["trip", "tab", "ask-lin", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov", "ask-dov"]); assert(host.querySelector(".pl-end") && SS.best("fl-meeting") === 1, "letting one person talk gets one star");
      press(host, /Play again/); run(["dish", "tab", "open", "ask-jude", "ask-mar", "ask-lin", "sum", "agree", "ask-jude", "ask-pri", "sum", "ask-mar", "sum", "agree", "ask-lin", "sum", "park"]); assert(SS.best("fl-meeting") === 3, "a well-run meeting gets three stars " + host.querySelector(".pl-fb").textContent + (host.querySelector(".pl-end") || {}).textContent);
    }
  }));

  // ---------- 3. ninety days of chores, in two homes ----------
  var CH = [
    { id: "dish", t: "Wash the supper dishes", min: 15, at: "ab" }, { id: "table", t: "Set and clear the table", min: 10, at: "ab" }, { id: "wash", t: "Do my own laundry", min: 40, at: "ab" },
    { id: "trash", t: "Take out trash and recycling", min: 10, at: "ab" }, { id: "dog", t: "Walk Biscuit, the Park Street dog", min: 20, at: "a" }, { id: "floor", t: "Sweep or vacuum shared rooms", min: 25, at: "ab" },
    { id: "cook", t: "Cook supper", min: 45, at: "ab" }, { id: "read", t: "Read to Ollie at Lake Street", min: 15, at: "b" }, { id: "sink", t: "Wipe the bathroom sink", min: 5, at: "ab" }
  ];
  var FREE = [30, 25, 50, 25, 40, 90, 75], DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], CUE = [
    { id: "head", t: "I’ll just remember", hint: "Nothing to set up", a: .7, b: .7 },
    { id: "fridge", t: "A chart on the Park Street fridge", hint: "Big, and everyone sees it", a: 1, b: .7 },
    { id: "card", t: "A card in my backpack", hint: "Marked at supper, in either home", a: .97, b: .97 }
  ];
  function chRand(d, i) { var x = Math.sin(d * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); }
  /* what kind of day is it? days run 0 to 89 and start on a Monday; Park Street and Lake Street take turns by week */
  function chDay(d) { var wd = d % 7, park = Math.floor(d / 7) % 2 === 0, f = FREE[wd], w = ""; if (d >= 15 && d <= 17) { f = 0; w = "flu"; } if (d >= 46 && d <= 48) { f = 0; w = "campout"; } if (d >= 72 && d <= 76) { f = Math.round(f / 2); w = "exams"; } return { wd: wd, park: park, free: f, what: w }; }
  /* plan = {order: [chore ids], on: {id: [7 booleans]}, cue: 'card'}; returns {id: {day: 1 done, 0 missed}} for a span of days */
  function chRun(P, from, to) {
    var out = {}, c = CUE.filter(function (x) { return x.id === P.cue; })[0]; P.order.forEach(function (id) { out[id] = {}; });
    for (var d = from; d < to; d++) { var D = chDay(d), left = D.free; P.order.forEach(function (id, i) { if (!P.on[id][D.wd]) return; var K = CH.filter(function (x) { return x.id === id; })[0], here = K.at.indexOf(D.park ? "a" : "b") >= 0, ok = here && left >= K.min && chRand(d, CH.indexOf(K)) < (D.park ? c.a : c.b); if (ok) left -= K.min; out[id][d] = ok ? 1 : 0; }); }
    return out;
  }
  function chTally(R, P, from, to) { var a = 0, b = 0, min = 0, each = {}; for (var id in R) { var x = 0, y = 0; for (var d in R[id]) if (+d >= from && +d < to) { y++; if (R[id][d]) { x++; min += CH.filter(function (c) { return c.id === id; })[0].min; } } each[id] = y ? Math.round(x / y * 100) : 0; a += x; b += y; } return { pct: b ? Math.round(a / b * 100) : 0, week: Math.round(min / ((to - from) / 7)), each: each }; }

  SS.add("fl-chores", SS.custom({
    title: "Ninety days, two homes", kind: "Planning simulation", intro: "Ari, 13, spends one week at Park Street and the next at Lake Street. Pick <strong>five chores</strong>, choose the days, and choose how Ari will keep track. Then watch 30 days go by, read the record, and fix the plan.",
    note: "Ari’s free minutes, and how often a system fails, are made up for the game. Your own plan needs your own numbers, and your counselor has the last word on what counts.",
    mount: function (body, api) {
      var P = { order: [], on: {}, cue: "" }, R = {}, day = 0, honest = 0, edits = 0, dead = false, top = h("p.pl-nodeh"), say = h("div", { "aria-live": "polite" }), pic = SS.svg(""), key = h("p.pl-how", "Tall bar: done. Short bar: planned, but missed. Blue weeks are at Lake Street."), zone = h("div");
      function K(id) { return CH.filter(function (x) { return x.id === id; })[0]; }
      function load(w) { return P.order.reduce(function (a, id) { return a + (P.on[id][w] ? K(id).min : 0); }, 0); }
      function chart(upto) {
        var W = 480, x0 = 12, dx = 5.05, o = '<rect width="480" height="' + (74 + 5 * 46) + '" fill="#fff"/>', d; pic.hidden = key.hidden = !upto;
        for (d = 0; d < 90; d++) if (!chDay(d).park) o += '<rect x="' + n1(x0 + d * dx) + '" y="34" width="' + (dx + .3) + '" height="' + (5 * 46 + 6) + '" fill="#E6EEF7"/>';
        [["flu", 15, 3], ["campout", 46, 3], ["exams", 72, 5]].forEach(function (z) { if (upto > z[1]) o += '<rect x="' + n1(x0 + z[1] * dx) + '" y="34" width="' + n1(z[2] * dx) + '" height="' + (5 * 46 + 6) + '" fill="#F2B632" opacity=".45"/>' + txt(n1(x0 + (z[1] + z[2] / 2) * dx), 27, z[0], 15); });
        P.order.forEach(function (id, i) { var y = 40 + i * 46; o += txt(x0 + 2, y + 13, K(id).t, 15, "start"); o += '<path d="M' + x0 + " " + (y + 38) + "H" + (x0 + 90 * dx) + '" stroke="#8A96A0" stroke-width="1"/>'; for (var d in (R[id] || {})) if (+d < upto) { var ok = R[id][d]; o += '<rect x="' + n1(x0 + d * dx + .6) + '" y="' + (y + (ok ? 19 : 32)) + '" width="3.900" height="' + (ok ? 19 : 6) + '" fill="' + (ok ? "#1E7145" : "#A6321C") + '"/>'; } });
        var yb = 40 + 5 * 46 + 18; [0, 30, 60, 90].forEach(function (d) { o += '<path d="M' + n1(x0 + d * dx) + " 34V" + (yb - 14) + '" stroke="' + INK + '" stroke-width="1.500" stroke-dasharray="3 4"/>' + txt(x0 + d * dx, yb, d ? "day " + d : "start", 15, d === 0 ? "start" : d === 90 ? "end" : "middle"); });
        pic.innerHTML = '<svg viewBox="0 0 480 ' + (74 + 5 * 46) + '" role="img" aria-label="Chore record for ' + upto + ' days. Tall bars were done and short bars were missed.">' + o + "</svg>";
      }
      function planner(first) {
        SS.clear(zone);
        var pick = h("div.pl-shelf", CH.map(function (c) { var b = h("button.pl-item", { type: "button", "data-c": c.id, "aria-pressed": P.order.indexOf(c.id) >= 0 ? "true" : "false", onclick: function () { var i = P.order.indexOf(c.id); if (i >= 0) P.order.splice(i, 1); else if (P.order.length < 5) { P.order.push(c.id); P.on[c.id] = P.on[c.id] || [false, false, false, false, false, false, false]; } else { why.textContent = "That’s five already. Tap one to take it off first."; return; } [].forEach.call(pick.children, function (e) { e.setAttribute("aria-pressed", P.order.indexOf(e.getAttribute("data-c")) >= 0 ? "true" : "false"); }); week(); } }, h("strong", c.t), h("span.pl-cost", c.min + " minutes" + (c.at === "a" ? ", Park Street only" : c.at === "b" ? ", Lake Street only" : ""))); return b; }));
        var grid = h("div"), cue = h("div.pl-choices", CUE.map(function (c) { return h("button.pl-choice" + (P.cue === c.id ? ".chosen" : ""), { type: "button", "data-q": c.id, "aria-pressed": P.cue === c.id ? "true" : "false", onclick: function () { P.cue = c.id; [].forEach.call(cue.children, function (e) { var on = e.getAttribute("data-q") === c.id; e.classList.toggle("chosen", on); e.setAttribute("aria-pressed", on ? "true" : "false"); }); week(); } }, h("strong", c.t + ". "), c.hint); }));
        var why = h("p.pl-how", { "aria-live": "polite" }), go = SS.btn(first ? "Live the first 30 days" : "Live the next 30 days", function () { live(); });
        function week() {
          SS.clear(grid);
          P.order.forEach(function (id) { grid.appendChild(h("div", { style: { margin: "0 0 10px" } }, h("strong", K(id).t), h("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "4px" }, role: "group", "aria-label": K(id).t }, DN.map(function (n, w) { var b = h("button.pl-chip", { type: "button", "data-d": id + w, style: { padding: "4px 0", borderRadius: "10px", fontSize: "15px" }, "aria-pressed": P.on[id][w] ? "true" : "false", "aria-label": n + ", " + K(id).t, onclick: function () { P.on[id][w] = !P.on[id][w]; b.setAttribute("aria-pressed", P.on[id][w] ? "true" : "false"); loads(); } }, n); return b; })))); });
          grid.appendChild(bars); loads();
        }
        var bars = h("div");
        function loads() {
          var o = "", over = false, any = P.order.every(function (id) { return P.on[id].some(Boolean); }); DN.forEach(function (n, w) { var x = 8 + w * 67, l = load(w), f = FREE[w]; if (l > f) over = true; o += '<rect x="' + x + '" y="' + (112 - f) + '" width="58" height="' + f + '" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/><rect x="' + (x + 5) + '" y="' + n1(112 - Math.min(110, l)) + '" width="48" height="' + Math.min(110, l) + '" rx="3" fill="' + (l > f ? "#A6321C" : "#2F6B50") + '"/>' + txt(x + 29, 130, n, 15) + txt(x + 29, 149, l + "/" + f + (l > f ? "!" : ""), 15); });
          bars.innerHTML = P.order.length ? '<div class="pl-art"><svg viewBox="0 0 480 156" role="img" aria-label="Minutes planned out of minutes free: ' + DN.map(function (n, w) { return n + " " + load(w) + " of " + FREE[w]; }).join(", ") + '"><rect width="480" height="156" fill="#F7F5EF"/>' + o + "</svg></div>" : "";
          go.disabled = P.order.length !== 5 || !any || !P.cue; why.textContent = P.order.length < 5 ? "Pick " + (5 - P.order.length) + " more." : !any ? "Give every chore at least one day." : !P.cue ? "Now choose how Ari will keep track." : over ? "A day with ! has more chores than free minutes. Something will slip." : "Bars show minutes planned, and boxes show minutes free.";
        }
        zone.appendChild(h("p.pl-how", "1. Choose five. Troop meets Monday, and practice is Tuesday and Thursday.")); zone.appendChild(pick); zone.appendChild(h("p.pl-how", "2. Tap the days.")); zone.appendChild(grid); zone.appendChild(h("p.pl-how", "3. How will Ari remember, and keep the record?")); zone.appendChild(cue); zone.appendChild(why); zone.appendChild(h("p.pl-actions", go)); week();
      }
      function live() {
        var part = chRun(P, day, day + 30), id, d, from = day; for (id in part) { R[id] = R[id] || {}; for (d in part[id]) R[id][d] = part[id][d]; } SS.clear(zone); SS.clear(say); day += 30;
        var keep = {}; P.order.forEach(function (i) { keep[i] = R[i]; }); R = keep; var t0 = null;
        function fin() { chart(day); if (day === 30) sick(); else check(from); }
        if (SS.reduce || !window.requestAnimationFrame || dead || api._x.fast) return fin();
        (function step(t) { if (dead || !document.contains(pic)) return; if (t0 == null && t) t0 = t; var q = t ? Math.min(1, (t - t0) / 1600) : 0; chart(Math.round(from + 30 * q)); if (q < 1) window.requestAnimationFrame(step); else fin(); })();
      }
      function sick() {
        top.textContent = "Day 30: three days with no marks"; var fb = SS.feedback(), box;
        zone.appendChild(h("p.pl-story", "Ari had the flu on days 16, 17 and 18, and did no chores at all. The record has a gap. What should Ari write?"));
        box = h("div.pl-choices", [["fake", "Fill in the three days. Ari would have done them if not for the flu.", false, "Tempting, and it feels harmless. But the record is the one part of this requirement nobody else can check. The day your counselor asks about it, you want every mark to be true."], ["gap", "Leave the days blank, write “flu” beside them, and start again on day 19.", true, "The requirement asks how <em>often</em> you did each chore. A gap with a reason is a true answer. Show it to your counselor early, and ask if they’d like extra days at the end."], ["over", "Throw this record away, and start again at day 1 once Ari feels well.", true, "Honest, but it may throw away 15 good days for nothing. Ask your counselor first. For this game, Ari asked, and was told to carry on and note the gap."]].map(function (c) { return h("button.pl-choice", { type: "button", "data-s": c[0], onclick: function () { [].forEach.call(box.children, function (x) { x.disabled = true; }); this.classList.add(c[2] ? "ok" : "no"); if (c[2]) honest = 1; fb.say(c[2] ? true : false, c[3]); var b = SS.btn("Read the record", function () { check(0); }); zone.appendChild(h("p.pl-actions", b)); b.focus({ preventScroll: true }); } }, c[1]); }));
        zone.appendChild(box); zone.appendChild(fb);
      }
      function check(from) {
        SS.clear(zone); var T = chTally(R, P, from, day); top.textContent = day < 90 ? "Day " + day + ": read the record" : "Day 90";
        SS.clear(say); say.appendChild(h("div.pl-stat", h("div", h("b", T.pct + "%"), h("span", "of planned chores done in the last 30 days")), h("div", h("b", T.week + " min"), h("span", "of work a week that others didn’t have to do"))));
        var tips = []; P.order.forEach(function (id) { var c = K(id), p = T.each[id]; if (c.at !== "ab") tips.push("<strong>" + c.t + ":</strong> " + p + "%. It can only happen in one of the two homes, so it misses every other week."); else if (p < 70) tips.push("<strong>" + c.t + ":</strong> " + p + "%. " + (P.on[id].some(function (v, w) { return v && load(w) > FREE[w]; }) ? "On some of its days there are more chores than minutes." : "Some misses have a reason, such as a trip. The rest, Ari just forgot.")); });
        if (P.cue === "fridge") tips.push("The fridge chart works well at Park Street. At Lake Street, it’s on somebody else’s fridge."); if (P.cue === "head") tips.push("Ari can’t say what happened on day 9. Nobody could."); if (T.week < 90) tips.push("Nothing much was missed, but there wasn’t much to miss. Would anyone at home notice? Aim for 90 minutes a week or more.");
        say.appendChild(tips.length ? h("ul.pl-notes", tips.map(function (x) { return h("li", { html: x }); })) : h("p.pl-how", "The plan is holding up. The gaps have reasons, and the rest is steady."));
        if (day >= 90) return end(T); zone.appendChild(h("p.pl-actions", SS.btn("Keep this plan for 30 more days", live), SS.btn("Change the plan", function () { edits++; SS.clear(say); planner(false); }, "btn-outline")));
      }
      function end(T) {
        dead = true; var good = T.pct >= 80 && T.week >= 90 && P.order.every(function (id) { return T.each[id] >= 60; }), s = good && honest ? 3 : T.pct >= 65 ? 2 : 1;
        api.finish(s === 3 ? 1 : s === 2 ? .7 : .3, 1, h("div", h("p", s === 3 ? "By the last month, the plan fit Ari’s real life, and the record is true, gaps and all. " + (edits ? "You changed the plan after reading the record, which is what a record is for." : "") : !honest ? "The chores may be fine, but some marks in the record aren’t true. That’s the part a counselor can’t help you fix." : "Look at the last 30 days on the chart. What did the short red bars have in common: the same day, the same home, or the same chore?"), h("p", "When you talk with your counselor, a chart like this one says more than “I did my chores.” It shows how often, when it was hard, and what you changed.")), s === 3 ? "A record you can be proud of." : "The next plan will be better.");
      }
      api._x = { stop: function () { dead = true; } }; top.textContent = "Ari’s plan"; body.appendChild(top); body.appendChild(pic); body.appendChild(key); body.appendChild(say); body.appendChild(zone); chart(0); planner(true);
    },
    selftest: function (host, assert, api) {
      api._x.fast = true;
      function set(plan, cue) { [].forEach.call(host.querySelectorAll('[data-c][aria-pressed="true"]'), function (b) { b.click(); }); for (var id in plan) { host.querySelector('[data-c="' + id + '"]').click(); DN.forEach(function (n, w) { var b = host.querySelector('[data-d="' + id + w + '"]'), want = plan[id].indexOf(w) >= 0; if ((b.getAttribute("aria-pressed") === "true") !== want) b.click(); }); } host.querySelector('[data-q="' + cue + '"]').click(); }
      function run(plan, cue, s) { set(plan, cue); assert(press(host, /^Live the first/), "start"); host.querySelector('[data-s="' + s + '"]').click(); press(host, /^Read the record/); press(host, /^Keep this plan/); press(host, /^Keep this plan/); assert(host.querySelector(".pl-end"), "ends"); }
      var all = [0, 1, 2, 3, 4, 5, 6]; run({ dog: all, read: all, dish: all, cook: all, floor: all }, "head", "gap"); assert(SS.best("fl-chores") < 3, "too much, from memory, must not win");
      press(host, /Play again/); api._x.fast = true; run({ dish: [0, 2, 4, 5, 6], trash: [2, 6], wash: [5], table: [0, 3, 4], floor: [6] }, "card", "fake"); assert(SS.best("fl-chores") < 3, "a made-up record must not win");
      press(host, /Play again/); api._x.fast = true; run({ dish: [0, 2, 4, 5, 6], trash: [2, 6], wash: [5], table: [0, 3, 4], floor: [6] }, "card", "gap"); assert(SS.best("fl-chores") === 3, "a plan that fits, honestly kept, wins " + host.querySelector(".pl-stat").textContent + host.querySelector(".pl-notes"));
    }
  }));

  // ---------- 4. a tech deal that everyone will sign ----------
  var TP = [
    { id: "rowan", n: "Rowan", i: 1, hair: 0, top: 0, about: "Parent, and a nurse on call", want: "“The hospital has to be able to reach me, day or night. And I want us to <em>look</em> at each other at supper. I’d like phones down by ten or so. Sunday is a school night, so not too much gaming.”",
      no: function (d) { return !d.calls ? "“If the hospital can’t reach me, I can’t sign. That’s my job.”" : d.table < 20 ? "“We barely sit down before the phones come back. I need longer than that.”" : d.dock > 22.5 ? "“I found the kitchen light on at midnight again. That’s too late for a school night.”" : d.game > 3 ? "“That’s most of the weekend. Trim it a bit.”" : ""; } },
    { id: "jo", n: "Jo", i: 0, hair: 1, top: 2, about: "Stepparent, and a champion scroller", want: "“Fine, I’m on it too much. I’ll <em>try</em> anything, if we agree to look at it again soon. But don’t ask me to sit there for an hour.”",
      no: function (d) { return d.table > 40 ? "“An hour without my phone? I’ll be honest, I’d cheat by Tuesday.”" : d.trial > 4 ? "“That’s a long time to be stuck with a rule we’ve never tried. Let’s test it for a month at most.”" : d.punish ? "“A week with no phone, for one slip? I’d be the first one to lose mine.”" : ""; } },
    { id: "ines", n: "Ines", i: 2, hair: 2, top: 4, about: "16, group project season", want: "“My group works online until half past nine. And I’m so tired of rules that are only for us. If it’s a family deal, it’s for the <em>family</em>.”",
      no: function (d) { return !d.adults ? "“So Jo scrolls and I don’t? No. Everyone, or no one.”" : d.dock < 21.5 ? "“My group is still working then. I’d let four people down.”" : !d.photo ? "“Can we add one thing? Nobody posts a picture of me without asking.”" : d.punish ? "“One mistake, and I can’t reach my group for a week? No.”" : ""; } },
    { id: "tam", n: "Tam", i: 4, hair: 4, top: 1, about: "12, lives for Saturday games", want: "“My friends only play on weekends. If I can’t play for a couple of hours, I don’t <em>have</em> those friends. Also, supper is over in twenty minutes. Then what?”",
      no: function (d) { return d.game < 2 ? "“That’s one match! I’d spend it saying hello and goodbye.”" : d.table > 30 ? "“We’re done eating by then. Are we supposed to stare at the soup?”" : d.punish ? "“A whole week? That’s not a deal. That’s a trap.”" : ""; } },
    { id: "odell", n: "Odell", i: 3, hair: 3, glasses: true, top: 3, about: "Grandparent, hears and reads with help from a tablet", want: "“That tablet reads my mail to me and shows me captions. It isn’t a toy. And my cousin calls from overseas at nine thirty. We talk for half an hour.”",
      no: function (d) { return !d.tools ? "“Without my captions, I can’t follow supper at all. That can’t be part of ‘no screens.’”" : d.dock < 22 ? "“My cousin and I would have to hang up halfway through the story.”" : d.trial > 12 ? "“For good? Nothing is for good. Put a date on it.”" : ""; } }
  ];
  function clock(x) { var hr = Math.floor(x), m = Math.round((x - hr) * 60); hr = hr > 12 ? hr - 12 : hr; return hr + ":" + (m < 10 ? "0" : "") + m + (x >= 24 ? " midnight" : " pm"); }
  var TRIAL = [[1, "1 week"], [2, "2 weeks"], [4, "4 weeks"], [12, "3 months"], [99, "No end date"]];
  SS.add("fl-tech", SS.custom({
    title: "The phone treaty", kind: "Negotiation", intro: "Five people, nine screens, one supper table. Write a deal that <strong>everyone will sign, adults included</strong>. Listen first. A treaty that one person hates lasts about two days.",
    note: "Made-up people. The CDC says that ages 13 to 17 need 8 to 10 hours of sleep, and ages 6 to 12 need 9 to 12. It also says to switch devices off at least 30 minutes before bed.",
    mount: function (body, api) {
      var d = { table: 60, dock: 20.5, game: 0, trial: 99, adults: false, calls: false, tools: false, photo: false, punish: false }, asked = {}, offers = 0, faces = {}, done = false;
      var pic = SS.svg(""), say = h("div.pl-fb.info", { "aria-live": "polite" }), who = h("div.pl-clues"), terms = h("div"), act = h("p.pl-actions");
      function xt(t) { return 20 + (t - 17) * 55; }
      function draw() {
        var o = '<rect width="480" height="304" fill="#F7F5EF"/>', sup = 18, e = sup + d.table / 60, slp = d.dock + .5, hrs = 24 + 7 - slp;
        TP.forEach(function (p, i) { var x = 52 + i * 94, f = faces[p.id]; o += g(x, 42, .98, person(p.i, f === "yes" ? 9 : f === "no" ? 2 : 5, p)) + txt(x, 107, p.n, 16) + (f ? '<g transform="translate(' + (x + 26) + ' 24)"><circle r="12" fill="' + (f === "yes" ? "#1E7145" : "#A6321C") + '" stroke="#fff" stroke-width="2"/><path d="' + (f === "yes" ? "M-5 0l4 4 7-8" : "M-4-4l8 8M4-4l-8 8") + '" stroke="#fff" stroke-width="3" fill="none"/></g>' : ""); });
        o += txt(20, 140, "One school night", 15, "start") + '<rect x="20" y="150" width="440" height="50" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>';
        o += '<rect x="' + xt(sup) + '" y="151" width="' + n1((d.table / 60) * 55) + '" height="48" fill="#F2B632"/>' + '<rect x="' + n1(xt(d.dock)) + '" y="151" width="' + n1(460 - xt(d.dock)) + '" height="48" fill="#17406B"/>';
        o += '<path d="M' + n1(xt(21.5)) + ' 165H' + n1(xt(22)) + '" stroke="#fff" stroke-width="13"/><path d="M' + n1(xt(21.5)) + ' 165H' + n1(xt(22)) + '" stroke="#8A5AC2" stroke-width="8"/><path d="M' + xt(19.5) + " 184H" + n1(xt(21.5)) + '" stroke="#fff" stroke-width="13"/><path d="M' + xt(19.5) + " 184H" + n1(xt(21.5)) + '" stroke="#A6321C" stroke-width="8"/>';
        [17, 18, 19, 20, 21, 22, 23, 24].forEach(function (t) { o += '<path d="M' + xt(t) + ' 200v6" stroke="' + INK + '" stroke-width="1.500"/>' + txt(xt(t), 220, t === 24 ? 12 : t - 12, 15); });
        o += '<rect x="20" y="236" width="14" height="14" fill="#F2B632"/>' + txt(40, 249, "Supper, phones away", 15, "start", INK, 600) + '<rect x="250" y="236" width="14" height="14" fill="#17406B"/>' + txt(270, 249, "Phones on the charger", 15, "start", INK, 600);
        o += '<rect x="20" y="265" width="14" height="7" fill="#A6321C"/>' + txt(40, 274, "Ines’s group work", 15, "start", INK, 600) + '<rect x="250" y="265" width="14" height="7" fill="#8A5AC2"/>' + txt(270, 274, "Odell’s call", 15, "start", INK, 600);
        o += txt(20, 295, "Asleep 30 minutes later, up at 7:00: about " + n1(hrs) + " hours of sleep", 15, "start");
        pic.innerHTML = '<svg viewBox="0 0 480 304" role="img" aria-label="Five faces above a school night timeline. Phones away for ' + d.table + " minutes at supper, and on the charger from " + clock(d.dock) + ". " + TP.map(function (p) { return p.n + (faces[p.id] === "yes" ? " would sign" : faces[p.id] === "no" ? " would not sign" : " is waiting"); }).join(", ") + '.">' + o + "</svg>";
      }
      function change() { faces = {}; draw(); }
      function ask(p, b) { asked[p.id] = true; b.classList.add("seen"); say.innerHTML = "<strong>" + p.n + "</strong> (" + p.about + "): " + p.want; }
      TP.forEach(function (p) { who.appendChild(h("button.pl-chip", { type: "button", "data-t": p.id, onclick: function () { ask(p, this); } }, "Ask " + p.n)); });
      function sl(k, label, a, b, st, f) { var e = SS.slider(label, a, b, st, d[k], f, function (v) { d[k] = v; change(); }); e.input.setAttribute("data-k", k); return e; }
      terms.appendChild(sl("table", "Phones away at supper", 0, 60, 10, function (v) { return v ? v + " minutes" : "not at all"; }));
      terms.appendChild(sl("dock", "Phones go on the kitchen charger", 20, 24, .5, clock));
      terms.appendChild(sl("game", "Extra weekend game time", 0, 6, 1, function (v) { return v + (v === 1 ? " hour" : " hours"); }));
      (function () { var e = SS.slider("Try it for", 0, 4, 1, 4, function (v) { return TRIAL[v][1]; }, function (v) { d.trial = TRIAL[v][0]; change(); }); e.input.setAttribute("data-k", "trial"); terms.appendChild(e); })();
      [["adults", "The adults follow it too"], ["calls", "Calls from work and emergencies always ring through"], ["tools", "Screens used for hearing, seeing or health don’t count"], ["photo", "Ask before you post anyone’s picture"], ["punish", "Break the deal once, lose your phone for a week"]].forEach(function (z) { terms.appendChild(h("button.pl-choice", { type: "button", "data-k": z[0], style: { width: "100%", margin: "0 0 8px" }, "aria-pressed": "false", onclick: function () { d[z[0]] = !d[z[0]]; this.setAttribute("aria-pressed", d[z[0]] ? "true" : "false"); this.classList.toggle("chosen", d[z[0]]); this.firstChild.textContent = d[z[0]] ? "In the deal: " : "Not in the deal: "; change(); } }, h("strong", "Not in the deal: "), z[1])); });
      function offer() {
        offers++; var yes = 0, out = []; TP.forEach(function (p) { var w = p.no(d); faces[p.id] = w ? "no" : "yes"; if (!w) yes++; else out.push("<strong>" + p.n + ":</strong> " + w); }); draw();
        if (yes < 5) { say.innerHTML = "<strong>" + yes + " of 5 would sign.</strong><br>" + out.join("<br>"); pic.scrollIntoView && pic.scrollIntoView({ block: "nearest" }); return; }
        done = true; act.remove(); [].forEach.call(body.querySelectorAll("input,button"), function (b) { b.disabled = true; });
        say.innerHTML = "<strong>All five sign.</strong> Jo sticks the treaty to the fridge, then takes a picture of it, then sheepishly puts the phone away.";
        api.finish(offers <= 3 ? 1 : offers <= 6 ? .7 : .3, 1, h("div", h("p", "It took " + offers + (offers === 1 ? " offer." : " offers.") + (Object.keys(asked).length < 5 ? " You didn’t ask everyone first. Would it have gone faster?" : "")), h("ul", h("li", "Two clauses were about being fair: the same rules for adults, and room for real needs."), h("li", "The threat didn’t win anyone over. The end date did, because people will try hard things for a month."), h("li", "Nobody got everything they wanted, and nobody was forced. That’s what “everyone can live with it” feels like."), h("li", "Tam is 12, and needs more sleep than the others. The charger time is the latest anyone’s phone stays up, not everyone’s bedtime."))), offers <= 3 ? "Signed, sealed and stuck to the fridge." : "Signed at last.");
      }
      act.appendChild(SS.btn("Put it to the family", offer));
      say.innerHTML = "Tap a name to hear what each person needs. Then change the terms."; [pic, who, say, terms, act].forEach(function (x) { body.appendChild(x); }); draw();
      api._x = { d: d };
    },
    selftest: function (host, assert, api) {
      function put(v) { for (var k in v) { var e = host.querySelector('[data-k="' + k + '"]'); if (e.tagName === "INPUT") { e.value = v[k]; e.dispatchEvent(new (e.ownerDocument.defaultView.Event)("input", { bubbles: true })); } else if ((e.getAttribute("aria-pressed") === "true") !== v[k]) e.click(); } }
      var n = 0, all = 0, t, k, w, i; for (t = 0; t <= 60; t += 10) for (k = 20; k <= 24; k += .5) for (w = 0; w <= 6; w++) for (i = 0; i < 5; i++) { all++; if (TP.every(function (p) { return !p.no({ table: t, dock: k, game: w, trial: TRIAL[i][0], adults: 1, calls: 1, tools: 1, photo: 1 }); })) n++; } assert(n && n / all < .02, "deal space " + n + "/" + all);
      for (i = 0; i < 6; i++) press(host, /^Put it to/); put({ adults: true }); press(host, /^Put it to/); assert(!host.querySelector(".pl-end"), "a bad deal is not signed");
      put({ table: 30, dock: 22, game: 2, trial: 2, calls: true, tools: true, photo: true }); press(host, /^Put it to/); assert(SS.best("fl-tech") === 1, "guessing over and over gets one star");
      press(host, /Play again/); put({ adults: true, table: 30, dock: 22, game: 2, trial: 2, calls: true, tools: true, photo: true }); press(host, /^Put it to/); assert(SS.best("fl-tech") === 3, "listening first gets three stars");
    }
  }));

  // ---------- 5. money month ----------
  function kitchen(k) {
    return '<svg viewBox="0 0 480 170" aria-hidden="true"><rect width="480" height="170" fill="#FFF7E3"/><rect y="138" width="480" height="32" fill="#D9C7A3"/><rect x="24" y="26" width="86" height="114" rx="8" fill="' + (k === "new" ? "#DCEBF5" : "#E4E0D5") + '" stroke="' + INK + '" stroke-width="3"/><path d="M24 66H110M98 38v18M98 78v24" stroke="' + INK + '" stroke-width="3"/>' + (k === "leak" ? '<path d="M20 140q50-14 110 0t60 6H14z" fill="#5B9BC8"/><path d="M40 86l10 10M50 86l-10 10M70 86l10 10M80 86l-10 10M46 116q14-12 28 0" stroke="#A6321C" stroke-width="3" fill="none"/>' : "") +
      '<ellipse cx="300" cy="126" rx="112" ry="22" fill="#C99A63" stroke="#7A5330" stroke-width="3"/><path d="M300 146V166" stroke="#7A5330" stroke-width="10"/>' + (k === "bill" ? '<g transform="rotate(-8 300 116)"><rect x="268" y="92" width="64" height="40" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M276 102h34M276 111h44M276 120h26" stroke="#8A96A0" stroke-width="3"/></g>' : k === "cake" ? '<g transform="translate(-62 0)"><rect x="272" y="92" width="58" height="28" rx="5" fill="#F3D9C3" stroke="' + INK + '" stroke-width="2"/><path d="M272 102q10 9 19 0t19 0 20 0" stroke="#B4531A" stroke-width="4" fill="none"/><path d="M288 92V78M301 92V78M314 92V78" stroke="#3E7CB1" stroke-width="4"/><path d="M288 74v-5M301 74v-5M314 74v-5" stroke="#F2B632" stroke-width="5" stroke-linecap="round"/></g>' : k === "pot" ? '<path d="M268 92h66v22q0 12-12 12h-42q-12 0-12-12z" fill="#3E7CB1" stroke="' + INK + '" stroke-width="2"/><path d="M286 84q-6-10 0-18M304 84q-6-10 0-18M320 84q-6-10 0-18" stroke="#8A96A0" stroke-width="3" fill="none"/>' : '<rect x="282" y="100" width="40" height="24" fill="#fff" stroke="' + INK + '" stroke-width="2"/>') +
      g(176, 74, .95, person(1, k === "leak" || k === "bill" ? 3 : 7, { hair: 0, top: 3 })) + g(404, 80, .9, person(4, k === "leak" ? 4 : 7, { hair: 2, top: 1 })) + g(300, 62, .74, person(3, k === "cake" ? 9 : 5, { hair: 4, top: 2 })) + "</svg>";
  }
  SS.add("fl-money", SS.decide({
    title: "The month the fridge quit", intro: "You’re Dani, 15. Rent, food and the usual bills are covered, and <strong>$320</strong> is left for everything else this month. Then there’s a puddle on the kitchen floor. Amal, who looks after you and little Eli, asks for your help thinking it through.",
    note: "A made-up month with made-up prices. Running short isn’t a failure or a secret to be ashamed of. It happens in most homes at some point.",
    meters: [{ id: "cash", label: "Money left", start: 320, unit: "$", bar: false }, { id: "calm", label: "Amal’s peace of mind", start: 55 }, { id: "team", label: "We’re in this together", start: 50 }],
    rounds: [
      { head: "Day 4: the puddle", art: kitchen("leak"), text: "The fridge has died, and the food won’t last long in a cooler. What do you suggest?", choices: [
        { t: "Get the old one repaired, for $140.", set: { cash: -140, calm: 8 }, flag: "old", say: "It hums again by night. The repair person shrugs: “It’ll go another year. Maybe two. It does eat electricity.”" },
        { t: "Buy a used one for $190, and carry it home with a neighbor.", set: { cash: -190, team: 12, calm: -3 }, flag: "used", say: "It’s the color of an avocado, and you and Amal laugh all the way up the steps. It’s yours, paid in full." },
        { t: "Rent to own a new one: nothing today, then $24 a week.", set: { cash: -24, calm: 14 }, flag: "rent", say: "It’s shiny, it’s here today, and Amal breathes out. You read the last page of the contract: 78 weeks. That’s $1,872 for a fridge." }] },
      { head: "Day 6: who gets told?", art: kitchen("note"), text: "Eli, 7, has noticed the whispering. Amal says, “I don’t want to worry anybody.”", choices: [
        { t: "Tell Eli in a kid-sized way: “We have enough to eat. We’re skipping extras this month.”", set: { team: 14, calm: -4 }, flag: "told", say: "Eli nods slowly. “So no arcade. But we’re OK?” “We’re OK.” That was the real question all along." },
        { t: "Keep it between you and Amal for now. Eli is only seven.", set: { calm: 8, team: -8 }, flag: "hid", say: "It’s peaceful tonight. But children notice, and what they imagine is often worse than what’s true." },
        { t: "Put the whole month on paper, so all three of you can see it.", set: { team: 10, calm: -10 }, flag: "paper", say: "Amal finds it hard to write it all down. Then Eli points: “What’s this one?” It’s $16 a month, for a service nobody has used since spring." }] },
      { head: "Day 6, later", when: function (m, f) { return f.paper; }, art: kitchen("bill"), text: "The forgotten service costs $16 a month. The company makes you call to cancel, and Amal hates those calls.", choices: [
        { t: "Sit next to Amal while they call.", set: { cash: 16, calm: 6 }, say: "It takes 22 minutes and two “special offers.” Amal says no both times, and gets this month’s $16 back." },
        { t: "Let it go. Everyone is tired tonight.", set: { calm: 4 }, say: "Fair enough. Rest is worth something too. It’s on the list for next month." }] },
      { head: "Day 9: the permission slip", art: kitchen("note"), text: "Eli’s class trip costs $45, and it’s due tomorrow. It’s been in the backpack for two weeks, under a banana.", choices: [
        { t: "Pay it. Eli has talked about the aquarium since fall.", set: { cash: -45, team: 9, calm: -3 }, say: "Eli tells you eleven facts about octopuses before bed. The month just got tighter." },
        { t: "Ask the school office if there’s help with the cost.", set: { cash: -10, calm: -8, team: 6 }, say: "It’s an awkward call. The person at the desk says, “Lots of families ask,” and the price drops to $10." },
        { t: "Skip the trip, and plan a free day at the nature center.", set: { team: -8, calm: 3 }, say: "Eli goes very quiet. The nature center turns out to be good fun. It isn’t the same, and everyone knows it." }] },
      { head: "Day 14: the electric bill", art: kitchen("bill"), text: function (m, f) { return f.old ? "It’s <strong>$60 higher</strong> than usual. That old fridge ran hard for weeks before it quit." : "It’s <strong>$60 higher</strong> than usual. The dying fridge ran day and night before it quit."; }, choices: [
        { t: "Pay all of it, and be done.", set: { cash: -60, calm: 9 }, say: "One less thing. Amal files it with a flourish." },
        { t: "Call the company before it’s due, and ask to spread it out.", set: { cash: -20, calm: -4, team: 4 }, flag: "plan", say: "They split the extra into three payments of $20. Calling before you’re late usually gives you more choices than calling after." },
        { t: "Put it in the drawer. Next month may be better.", set: { calm: -15 }, flag: "drawer", say: "You keep the $60 for now. But the drawer seems to hum louder than the fridge did." }] },
      { head: "Day 18: your turn", art: kitchen("pot"), text: "You have $50 of your own, saved for headphones. Nobody has asked you for it.", choices: [
        { t: "Offer $25 toward the month.", set: { cash: 25, team: 8, calm: -5 }, say: "Amal is quiet for a moment, and takes it. “I’ll pay you back.” It helps, and it stings Amal a little too. Both are true." },
        { t: "Offer your time: plan a week of suppers from what’s in the cupboard.", set: { cash: 35, team: 6, calm: -3 }, say: "Bean soup. Fried rice. A thing you name Mystery Bake. You save about $35, and you’re worn out by Friday." },
        { t: "Keep it. You earned it, and Amal says so too.", set: { calm: 7 }, say: "“That’s yours,” Amal says, and means it. Being a kid in a tight month is allowed." }] },
      { head: "Day 23: Eli turns eight", art: kitchen("cake"), text: "Amal promised bowling with three friends, back before the puddle. That’s $85.", choices: [
        { t: "Keep the promise. You only turn eight once.", set: { cash: -85, team: 12, calm: -6 }, say: "Three gutter balls, one strike, and a hug that knocks Amal’s hat off. You’ll all be eating soup until the 30th." },
        { t: "Ask Eli to choose: a party at home now, or bowling in the spring.", set: { cash: -25, team: 9, calm: -2 }, say: "Eli thinks hard. “Home. But I pick the games.” It’s loud and sticky, and it’s two hours too long." },
        { t: "Move the whole thing to next month.", set: { calm: 4, team: -13 }, say: "It’s the careful choice. Eli says, “It’s fine,” in the voice that means it isn’t." }] },
      { head: "Day 26: the fridge payments", when: function (m, f) { return f.rent; }, art: kitchen("new"), text: "Three more weekly payments have come due: $72. There are 74 weeks to go.", choices: [
        { t: "Pay, and keep the fridge.", set: { cash: -72, calm: -5 }, say: "It’s a very good fridge. It will also be a guest at every month’s table for a year and a half." },
        { t: "Pay what’s due, send it back, and buy a used one.", set: { cash: -262, calm: -4, team: 10 }, say: "It hurts now, and then it’s over. You’ve learned to ask for the total price, not the weekly one." }] },
      { head: "Day 28: Eli has a question", when: function (m, f) { return f.hid; }, art: kitchen("note"), text: "“Are we going to have to move?” Eli has been awake thinking about it. For weeks.", choices: [
        { t: "Tell the truth now, and say sorry for the secrecy.", set: { team: 10, calm: -7 }, say: "“No. We had a hard month. We should have told you.” Eli sleeps in your room that night, and snores." },
        { t: "Say, “Of course not, silly,” and tickle Eli.", set: { calm: 4, team: -7 }, say: "It gets a laugh. The question is still there when the lights go out." }] },
      { head: "Day 29: the surprise", art: kitchen("pot"), text: "A neighbor knocks. They’ll pay Amal $60 to fix a gate on Saturday. Saturday was going to be the first day off in three weeks.", choices: [
        { t: "Take the job. The gate won’t fix itself.", set: { cash: 60, calm: -9 }, say: "Amal comes home with $60 and a sore back." },
        { t: "Take the job, and go along to help.", set: { cash: 60, team: 6, calm: -4 }, say: "You hold the gate. Amal swings the hammer. You miss a whole day with your friends, and they notice." },
        { t: "Say no, thank you. Amal needs a day off.", set: { calm: 13, team: 3 }, say: "Amal sleeps until ten, then beats you both at cards. Rest doesn’t show up in a budget, but it belongs there." }] }
    ],
    end: function (m, f) {
      var owe = f.drawer ? 60 : 0, left = m.cash - owe, s = left >= 40 && m.calm >= 45 && m.team >= 78 ? 3 : left >= 0 && m.calm >= 35 && m.team >= 50 ? 2 : 1;
      return { stars: s, head: s === 3 ? "You got through it together." : s === 2 ? "You got through it, a bit bruised." : "That was a hard month.",
        html: "<p>" + (left >= 0 ? "You finish with $" + Math.round(left) + (owe ? " after the bill in the drawer" : "") + "." : "You finish $" + Math.abs(Math.round(left)) + " short, so next month starts behind.") + (f.rent ? " The rented fridge looked free on day 4. Always multiply the payment by the number of weeks." : "") + "</p><p>" + (m.team >= 78 ? "Everyone knew what was going on, and everyone had a part." : "The numbers are only half of it. Did everyone know what was going on? Did anyone feel alone with it?") + " " + (m.calm < 45 ? "Amal is worn thin. Saving every dollar has a cost too." : "") + "</p><p>There were many ways through. Try one you wouldn’t have picked.</p>" };
    }
  }));

  // ---------- 6. in the guardian's chair ----------
  SS.add("fl-chair", SS.decide({
    title: "In the guardian’s chair", intro: "Tonight you’re the grown-up. You look after Hana, 13, and Milo, 6. Between 5:00 and bedtime they’ll need you to be <strong>warm, clear and awake</strong>, and it’s hard to be all three at once.",
    note: "Real homes do this in many ways, and there’s no perfect score for raising people. Notice which choices feel hard. Those are good ones to bring up in requirement 7.",
    meters: [{ id: "warm", label: "They feel loved", start: 55 }, { id: "clear", label: "They know the limits", start: 50 }, { id: "fuel", label: "Your energy", start: 62 }],
    rounds: [
      { head: "5:10. You just walked in.", text: "Milo is on the floor, howling, because a cracker broke. You’ve had a long day, and your shoes are still on.", choices: [
        { t: "Sit down on the floor beside Milo and wait it out.", set: { warm: 12, fuel: -13 }, say: "It takes nine minutes. Then a small voice says, “It was the good cracker.” It was never about the cracker." },
        { t: "“You can be sad. You can’t throw things. I’ll be right here in the kitchen.”", set: { clear: 11, warm: 2, fuel: -7 }, say: "The howling moves to the kitchen door, then stops. Milo heard two things: the feeling is allowed, and the throwing isn’t." },
        { t: "Give Milo a new cracker, and take off your shoes.", set: { fuel: 6, clear: -9, warm: 3 }, say: "Quiet, at once. You needed that. Milo has also learned what howling is worth." }] },
      { head: "5:50. A note from school", text: "Hana’s math grade has dropped from a B to a D, and Hana hasn’t said a word about it.", choices: [
        { t: "“I saw the grade. I’m not angry. What’s going on?”", set: { warm: 12, fuel: -9 }, say: "It takes a while. The seat was changed, the board is hard to read, and Hana was embarrassed to ask. Glasses, maybe?" },
        { t: "“No phone until this is back up. We’ll check it every Friday.”", set: { clear: 13, warm: -9, fuel: -3 }, say: "It’s clear, and it’s fair on paper. You find out about the eyesight three weeks later." },
        { t: "Save it for tomorrow. Nobody talks well when they’re hungry.", set: { fuel: 5, clear: -4 }, flag: "later", say: "Wise, perhaps. Now it’s your job to remember." }] },
      { head: "6:30. Supper", text: "There’s an hour until homework time. You could cook something real, you could do something easy, or you could get help.", choices: [
        { t: "Cook together. Milo tears lettuce, and Hana runs the stove.", set: { warm: 10, clear: 4, fuel: -13 }, say: "It takes twice as long, and there’s lettuce in the hallway. Hana’s eggs are better than yours." },
        { t: "Cereal for supper, in a blanket fort.", set: { warm: 6, fuel: 9, clear: -5 }, say: "Not every night. But tonight it’s perfect, and you sit down for the first time since noon." },
        { t: "Give them both a job while you lie down for ten minutes.", set: { clear: 7, fuel: 8, warm: -4 }, say: "They grumble, and then they do it. You come back as a nicer person." }] },
      { head: "7:20. The party", text: "Hana asks to go to a party on Saturday. You ask who’ll be there. “Just people. Some are older. I don’t think there’s a parent home.”", choices: [
        { t: "“Not this one. No adult means no. You can be mad at me.”", set: { clear: 14, warm: -10, fuel: -5 }, say: "The door doesn’t slam, but it’s close. The CDC says teens take fewer risks when the adults at home know where they are and who they’re with. It isn’t much comfort tonight." },
        { t: "“Get me the address and an adult’s number, and then we’ll talk.”", set: { clear: 8, warm: 3, fuel: -9 }, say: "Hana huffs, and then makes two calls. There’s no adult. “OK, maybe not this one,” says Hana, and it’s Hana’s own idea now." },
        { t: "“I trust you. Text me for any reason, and I’ll come. No questions that night.”", set: { warm: 11, clear: -13, fuel: -3 }, flag: "party", say: "Hana lights up. The promise of a safe way home is worth a lot. But you’ve just sent a 13-year-old to a house with no adult in it." }] },
      { head: "8:05. The window", text: "The neighbor’s window is cracked. Milo says, “A bird did it.” There’s a baseball on the neighbor’s sill.", choices: [
        { t: "“I think you’re scared to tell me. I won’t yell. Try again?”", set: { warm: 11, clear: 3, fuel: -9 }, say: "A very long pause. “It was a bird, and also me.” You walk over together, and Milo says sorry to a neighbor’s knees." },
        { t: "“We’ll go over now. You’ll say sorry, and you’ll help pay with chores.”", set: { clear: 13, warm: -5, fuel: -9 }, say: "Milo cries the whole way there, and stands taller on the way back. Making it right is a real skill." },
        { t: "Go and sort it out with the neighbor yourself. Milo’s only six.", set: { fuel: -6, warm: 4, clear: -8 }, say: "It’s quick and friendly. Milo watches from the window, and the bird gets the blame forever." }] },
      { head: "8:40. You lost your temper", text: "Toothpaste. On the cat. You shouted, louder than you meant to. Both kids have gone still.", choices: [
        { t: "“I shouted, and that was wrong. You didn’t deserve it. I’m sorry.”", set: { warm: 13, fuel: -5, clear: -2 }, say: "Hana looks up. Adults who say sorry teach children how it’s done. The cat has not forgiven anyone." },
        { t: "“I need five minutes. Then we’ll clean up the cat together.”", set: { fuel: 8, clear: 5, warm: -2 }, say: "You breathe in the hallway. You’ve just shown two people what to do with a big feeling." },
        { t: "Say nothing, and make it up to them with an extra story.", set: { warm: 5, fuel: -7, clear: -3 }, say: "It’s a lovely story. The shout is still in the room, though, and nobody knows whose fault it was." }] },
      { head: "9:30. Hana can’t sleep", text: function (m, f) { return "Hana is in the doorway. “A friend is sending me messages that scare me. I promised I wouldn’t tell.” " + (f.later ? "You still haven’t asked about the math, either." : "You were nearly asleep."); }, choices: [
        { t: "Get up. “I’m so glad you told me. Show me. We’ll do this together.”", set: { warm: 13, clear: 5, fuel: -17 }, say: "It’s an hour, and a call to the friend’s family. It’s the most important hour of your week. A promise never matters more than someone’s safety." },
        { t: "“Thank you for telling me. Is anyone in danger right now?” Then make a plan for the morning.", set: { warm: 6, clear: 9, fuel: -9 }, say: "Nobody is in danger tonight. If somebody were, it couldn’t wait. At 7:30 you call the school counselor together, as you said you would." },
        { t: "“Put the phone away. We’ll talk when I’m awake.”", set: { fuel: 4, warm: -14 }, say: "You really are exhausted. Hana nods and goes. It took a lot to come to your door, and it may be a while before it happens again." }] }
    ],
    end: function (m, f) {
      var lo = Math.min(m.warm, m.clear, m.fuel), s = m.warm >= 72 && m.clear >= 62 && m.fuel >= 14 && !f.party ? 3 : lo >= 5 && m.warm >= 50 && m.clear >= 40 ? 2 : 1;
      return { stars: s, head: s === 3 ? "Asleep, all of them. Including you." : s === 2 ? "Everyone’s in bed. Good enough is good." : "Tomorrow is another day.",
        html: "<p>" + (m.fuel < 14 ? "You gave everything away, and there’s nothing left for tomorrow. Who could you have called? Asking for help is part of the job. " : "") + (m.clear < 62 ? "They feel cared for, but they’re guessing where the lines are. " : "") + (m.warm < 72 ? "They know the rules. Do they know you’re on their side? " : "") + (f.party ? "And there’s still a party on Saturday, with no adult there. " : "") + (s === 3 ? "You were kind and you were clear, and you kept a little for yourself." : "") + "</p><p>Now think of the grown-ups who look after you. Which part of this evening do you never see?</p>" };
    }
  }));

  // ---------- 7. your own project: fix the entryway ----------
  SS.add("fl-solo", SS.pack({
    title: "Fix the front door jam", kind: "Plan it, then live with it", intro: "Every morning, five people in a small apartment hunt for shoes, coats and one missing key. This is your <strong>individual project</strong>. The goal: everyone can get out the door in five minutes. You have $20 and 9 hours. What goes into the plan?",
    note: "A made-up home, with made-up prices. Before you start a real project, you need a yes from a parent or guardian <strong>and</strong> from your counselor.",
    limits: [{ id: "time", label: "Time", max: 9, unit: "hours" }, { id: "cost", label: "Money", max: 20, unit: "$" }],
    items: [
      { id: "ask", t: "Ask all five what goes wrong", hint: "Before you build a thing", uses: { time: 1.5 } },
      { id: "yes", t: "Get the landlord’s OK in writing", hint: "It’s a rented wall", uses: { time: 0.5 } },
      { id: "before", t: "Time three mornings first", hint: "How long does it take now?", uses: { time: 1 } },
      { id: "low", t: "A row of hooks at two heights", hint: "One high, one low", uses: { time: 1.5, cost: 8 } },
      { id: "anchor", t: "Wall anchors and a borrowed level", hint: "And an adult to check your work", uses: { time: 1, cost: 5 } },
      { id: "tray", t: "An old baking sheet as a boot tray", hint: "Free, and slightly bent", uses: { time: 0.5 } },
      { id: "bowl", t: "A bowl for keys by the door", hint: "The chipped one will do", uses: { time: 0.5 } },
      { id: "back", t: "A check-up after two weeks", hint: "Ask everyone again, then fix one thing", uses: { time: 1 } },
      { id: "paint", t: "A fresh coat of bright paint", hint: "It would look amazing", uses: { time: 3.5, cost: 14 }, dud: "It looks wonderful, and nobody gets out of the door any faster. Paint is a fine project if the goal is a brighter room. This goal was a faster morning." },
      { id: "bench", t: "Build a bench with shoe cubbies", hint: "The one from the video", uses: { time: 6, cost: 18 }, dud: "It’s a good bench. It also took all of your hours, and it blocks half of the hallway." },
      { id: "tag", t: "A finder tag for the keys", hint: "It beeps", uses: { time: 0.5, cost: 17 }, dud: "It works, until the battery runs out or somebody else’s keys go missing. A bowl costs nothing and works for all of them." },
      { id: "label", t: "Printed name labels, laminated", hint: "Matching letters", uses: { time: 1.5, cost: 6 }, dud: "They’re neat, but the little one can’t read yet, and everyone else knew which coat was theirs." },
      { id: "sign", t: "A sign: “PUT YOUR SHOES AWAY!”", hint: "Large", uses: { time: 0.5, cost: 1 }, dud: "It was read once, on Monday. A place to put the shoes works better than an order to put them somewhere." },
      { id: "list", t: "A shoe limit of two pairs each", hint: "Your idea, your rule", uses: { time: 0.5 }, dud: "Nobody agreed to it, so nobody kept it. A rule for everyone needs everyone. That would be a good topic for a family meeting." }
    ],
    go: "Start the project",
    events: [
      { t: "Day 1: your plan meets the hallway.", need: ["ask"], ok: "Because you asked, you know that your grandparent’s walker needs the whole width, and that the real fight is over keys, not coats.", bad: "Halfway through, you hear, “My walker won’t fit past that.” You move everything six inches, and lose an evening." },
      { t: "Day 2: the building manager stops by.", need: ["yes"], ok: "You show the note. “Four small holes? Fine. Fill them when you move out.”", bad: "“Who said you could drill into my wall?” Work stops until you sort it out, and it’s an uncomfortable talk." },
      { t: "Day 4: rain, and five pairs of wet boots.", need: ["tray"], ok: "The puddle stays on the baking sheet. It has never been so proud.", bad: "Muddy water runs under the door. Somebody has to mop, and it’s you." },
      { t: "Day 5: the four-year-old gets home.", need: ["low"], ok: "The coat goes on the low hook, with no help, and then comes off again, to show you twice more.", bad: "The coat goes on the floor. There was nowhere else that short arms could reach." },
      { t: "Day 8: four backpacks go up at once.", need: [["anchor", "bench"]], ok: "Nothing moves. The weight has somewhere solid to go.", bad: "There’s a crack, and then a thud. Hooks and dust are all over the floor, and there’s a hole that you now have to fix." },
      { t: "Day 10: 7:40, and no keys.", need: [["bowl", "tag"]], ok: "Found in four seconds. Someone actually cheers.", bad: "They were in yesterday’s coat, but that took eleven minutes and a late slip." },
      { t: "Day 17: the pile is creeping back.", need: ["back"], ok: "At your check-up, everyone says the same thing: gym bags. You add one box, and the pile goes away again.", bad: "By day 21, the hallway looks the way it did before. Nothing was wrong with your idea. Nobody went back to look." },
      { t: "Your counselor asks, “How do you know that it worked?”", need: ["before"], ok: "“It took 14 minutes before, and 5 now. I timed three mornings each.” That’s a result anyone can see.", bad: "“Um. It looks better?” It probably did work. You just have nothing to compare it with." }
    ]
  }));

  // ---------- 8. a project with a real part for everyone ----------
  SS.add("fl-project", SS.place({
    title: "A real part for everyone", intro: "On Saturday, your household is planting a salsa garden in buckets on the front step: tomatoes, peppers and cilantro, ready by summer. You have $40 and one day. This is requirement 5, the <strong>family</strong> project. Give every job to someone, so that everyone has a part that matters.",
    slots: [
      { id: "you", label: "You, 14", hint: "Your badge, so you’re running the day", cap: 3 },
      { id: "luz", label: "Luz, 71", hint: "Grandparent. Grew vegetables for 40 years. Uses a wheelchair, and has strong arms", cap: 3 },
      { id: "kofi", label: "Kofi, 38", hint: "Parent. At work until noon. Strong back, no garden sense", cap: 3 },
      { id: "dana", label: "Dana, 41", hint: "Parent. Free all day. No lifting: a healing back", cap: 3 },
      { id: "remy", label: "Remy, 9", hint: "Fast, proud, and tired of being “too little”", cap: 3 },
      { id: "tess", label: "Tess, 3", hint: "Loves water and dirt. Naps at 1:00", cap: 3 }
    ],
    cards: [
      { id: "plan", t: "Choose plants for the sun you have", hint: "9:00, needs know-how" }, { id: "shop", t: "Buy soil, seedlings and seeds", hint: "10:00, with $40" }, { id: "drill", t: "Drill drain holes in the buckets", hint: "11:00, a power tool" },
      { id: "count", t: "Hold the list and count the money", hint: "10:00, at the shop" }, { id: "haul", t: "Carry four heavy bags of soil", hint: "12:30" }, { id: "teach", t: "Show everyone how to set a seedling", hint: "2:00, at a table" },
      { id: "water", t: "Sprinkle water on the seeds", hint: "11:30, one row, small can" }, { id: "buddy", t: "Be Tess’s partner until nap time", hint: "All morning" }, { id: "lunch", t: "Make lunch for six", hint: "Noon" }, { id: "log", t: "Take notes on who did what", hint: "All day, for the counselor" }
    ],
    check: function (at) {
      var N = { you: "You", luz: "Luz", kofi: "Kofi", dana: "Dana", remy: "Remy", tess: "Tess" }, r = [], out = [], k, busy = {}; for (k in at) if (at[k]) busy[at[k]] = (busy[at[k]] || 0) + 1;
      for (k in N) if (!busy[k]) out.push(N[k]); var left = ["plan", "shop", "drill", "count", "haul", "teach", "water", "buddy", "lunch", "log"].filter(function (c) { return !at[c]; }).length;
      r.push({ ok: !left, t: left ? "<strong>" + left + (left === 1 ? " job has" : " jobs have") + " nobody’s name on it.</strong> Those are the ones that go wrong on the day." : "<strong>Every job has a name on it.</strong>" });
      r.push({ ok: !out.length, t: out.length ? "<strong>" + out.join(" and ") + (out.length === 1 && out[0] !== "You" ? " has" : " have") + " no part.</strong> Watching isn’t taking part, and your counselor will ask how each person took part." : "<strong>Everyone has a part.</strong>" });
      r.push({ ok: (at.plan === "luz" || at.teach === "luz") && at.plan !== "tess" && at.teach !== "tess", t: at.plan === "tess" || at.teach === "tess" ? "<strong>Tess would plant the crackers.</strong> Choosing and teaching need somebody who knows plants." : at.plan === "luz" || at.teach === "luz" ? "<strong>Luz leads something Luz knows best.</strong> Forty years of tomatoes is the best tool you have." : "<strong>Luz has 40 years of gardening,</strong> and nobody asked for it. A wheelchair changes how someone gets to the table, not what they know." });
      var am = ["plan", "shop", "drill", "count", "water", "buddy", "lunch"].filter(function (c) { return at[c] === "kofi"; }); r.push({ ok: !am.length && !!at.haul, t: am.length ? "<strong>Kofi is at work until noon,</strong> so a morning job won’t get done." : at.haul ? "<strong>The clock works.</strong> Nobody is needed in two places." : "<strong>Who’s free at 12:30?</strong> The soil is still by the curb." });
      r.push({ ok: ["kofi", "you"].indexOf(at.haul) >= 0, t: at.haul === "dana" ? "<strong>Dana’s back is still healing.</strong> One bad lift could undo weeks of rest." : ["remy", "tess", "luz"].indexOf(at.haul) >= 0 ? "<strong>Four heavy bags, up the steps?</strong> That needs someone who can lift and climb safely." : at.haul ? "<strong>The heavy lifting is with someone who can do it safely.</strong>" : "<strong>The soil needs someone strong.</strong>" });
      r.push({ ok: ["dana", "luz", "kofi"].indexOf(at.drill) >= 0 && at.drill !== "kofi", t: at.drill === "dana" || at.drill === "luz" ? "<strong>The power tool is with an adult who’s home.</strong> No lifting needed, only a steady hand." : "<strong>The drill needs an adult who’s home at 11:00.</strong>" + (at.drill === "you" ? " You could still learn to do it, with that adult beside you." : "") });
      r.push({ ok: ["dana", "you", "luz"].indexOf(at.shop) >= 0 && at.shop !== at.buddy, t: !at.shop ? "<strong>Nobody is going to the shop.</strong>" : ["remy", "tess", "kofi"].indexOf(at.shop) >= 0 ? "<strong>The shopping needs someone older who’s free at 10:00.</strong>" : at.shop === at.buddy ? "<strong>Shopping with a three-year-old and a tight list?</strong> One person can’t do both of those jobs well." : "<strong>Shopping is covered.</strong>" });
      r.push({ ok: !!at.buddy && ["you", "luz", "dana"].indexOf(at.buddy) >= 0 && at.buddy !== at.drill, t: !at.buddy ? "<strong>Tess needs a partner,</strong> or Tess will find something to do alone." : at.buddy === at.drill ? "<strong>Don’t drill and watch a three-year-old.</strong> Give those two jobs to two people." : at.buddy === "remy" ? "<strong>Remy is nine.</strong> Minding a toddler near tools and steps is too much to put on Remy." : at.buddy === "kofi" ? "<strong>Kofi isn’t home in the morning.</strong>" : at.buddy === "tess" ? "<strong>Tess can’t be Tess’s own partner,</strong> though Tess would disagree." : "<strong>Tess has a partner</strong> who isn’t also running a power tool." });
      var rem = ["count", "lunch", "water"].filter(function (c) { return at[c] === "remy"; }).length, lun = at.lunch !== "tess" && at.lunch !== "remy"; r.push({ ok: rem > 0 && lun && at.count !== "tess", t: at.lunch === "remy" || at.lunch === "tess" ? "<strong>Lunch for six on a hot stove</strong> needs someone older. Helping is fine. Being in charge of it isn’t." : rem && at.count !== "tess" ? "<strong>Remy has a job that counts,</strong> not just a job to keep Remy busy." : "<strong>Remy wants a job that matters.</strong> Which one takes sharp eyes, or arithmetic?" });
      r.push({ ok: at.water === "tess", t: at.water === "tess" ? "<strong>Tess waters the seeds.</strong> It’s small, it’s wet, and it’s real. Those plants need it." : "<strong>What can a three-year-old really do?</strong> There’s one job here made for someone who loves water." });
      r.push({ ok: at.log === "you", t: at.log === "you" ? "<strong>You keep the notes.</strong> You’ll need them for 5a, 5b and 5c." : "<strong>Your counselor will ask you</strong> about the goal, each person’s part, and the results. Who should be writing that down?" });
      return r;
    },
    sol: { plan: "luz", teach: "luz", drill: "dana", shop: "dana", count: "remy", haul: "kofi", water: "tess", buddy: "you", lunch: "you", log: "you" }, go: "Run the day",
    after: "<p>By 3:00 there are six buckets on the step, and everyone can point to a part they did. Did anyone’s job change your mind about what they could do? That’s a good thing to tell your counselor for 5b.</p>"
  }));

  // ---------- 9. a guest in four homes ----------
  function door(c, inside) { return '<svg viewBox="0 0 480 150" aria-hidden="true"><rect width="480" height="150" fill="' + c + '"/><rect y="124" width="480" height="26" fill="#D9C7A3"/><rect x="34" y="20" width="76" height="106" fill="#7A5330" stroke="' + INK + '" stroke-width="3"/><circle cx="98" cy="76" r="4" fill="#F2B632"/>' + inside + "</svg>"; }
  function shoes(x) { return '<path d="M' + x + ' 128q0-12 9-10l18 6q6 2 5 8h-32z" fill="#17406B" stroke="' + INK + '" stroke-width="1.500"/>'; }
  var PAL = g(170, 78, 1, person(4, 8, { hair: 2, top: 5 })), HOST = g(300, 76, 1, person(0, 8, { hair: 3, top: 2 })), KID = g(390, 84, .85, person(1, 8, { hair: 1, top: 1 }));
  SS.add("fl-manners", SS.story({
    title: "A guest in four homes", intro: "Your patrol is collecting supper recipes for a troop cookbook, and four families have invited you to eat. Every home does things its own way, and nobody hands you the rules. The skill isn’t knowing every custom. It’s <strong>noticing, asking and thanking</strong>.",
    meters: [{ id: "host", label: "Your hosts feel respected", start: 60 }, { id: "you", label: "You feel at ease", start: 55 }],
    start: "shoes",
    nodes: {
      shoes: { head: "Home 1: at the door", art: door("#E6EEF7", shoes(134) + shoes(176) + shoes(218) + HOST + KID), text: "The door opens before you can knock. There’s a neat row of shoes on the mat, and everyone inside is in socks. Nobody mentions it. One of your socks has a hole in it.", choices: [
        { t: "Slip your shoes off, add them to the row, and laugh about the sock.", ok: true, to: "name", set: { host: 12, you: 6 }, fb: "You looked first, and the room told you the rule. Nobody minds a sock with a hole. The youngest one has two." },
        { t: "Ask, “Would you like me to take my shoes off?”", ok: true, to: "name", set: { host: 11, you: 10 }, fb: "Asking works in any home, even when you can’t read the signs. They smile, and point to a basket of slippers." },
        { t: "Keep them on. They’d have said something if it mattered.", set: { host: -12 }, fb: "Many hosts won’t say it, because they don’t want to embarrass you. The row of shoes was the message. Look again." },
        { t: "Keep them on, and explain that your socks have holes.", set: { host: -4, you: -6 }, fb: "It’s honest, but now everyone is talking about your socks, and your shoes are still on the clean floor." }] },
      name: { head: "Home 1: saying hello", art: door("#E6EEF7", PAL + HOST), text: "You hold out your hand to your friend’s grandparent. They smile warmly, put a hand on their own heart, and nod. Your hand is still hanging in the air.", choices: [
        { t: "Smile, bring your hand to your own heart, and nod back.", ok: true, to: "quiet", set: { host: 12, you: 8 }, fb: "Some people don’t shake hands, for reasons of faith, health, comfort or habit. They greeted you kindly in their own way, and you answered." },
        { t: "Keep your hand out. A Scout should have a firm handshake.", set: { host: -14, you: -4 }, fb: "A handshake is one way to show respect. Pushing for it isn’t. Watch what they did, and try again." },
        { t: "Drop your hand, and look away.", set: { host: -6, you: -10 }, fb: "It’s an easy thing to do when you feel silly. But they weren’t turning you down. They had just said hello." }] },
      quiet: { head: "Home 2: before the first bite", art: door("#FFF7E3", g(210, 70, .9, person(1, 6, { shut: true, top: 3 })) + g(300, 64, .9, person(3, 6, { shut: true, hair: 4, top: 0 })) + g(390, 70, .9, person(2, 6, { shut: true, hair: 1, top: 4 })) + '<ellipse cx="300" cy="126" rx="150" ry="16" fill="#C99A63"/>'), text: "You’ve just picked up your fork when everyone at the table goes still. Someone begins a blessing. It isn’t from your own tradition, or perhaps you don’t have one.", choices: [
        { t: "Put the fork down, sit quietly, and listen until they finish.", ok: true, to: "food", set: { host: 12, you: 5 }, fb: "You don’t have to say the words, or believe them. Being still for a minute shows respect, and it asks nothing of you that isn’t true." },
        { t: "Join in loudly, so that they’ll feel you belong.", set: { host: -5, you: -8 }, fb: "It’s a kind idea, but pretending can feel odd to them and to you. If they invite you to join and you want to, go ahead. Quiet is always fine." },
        { t: "Keep eating, quietly. It’s their custom, not yours.", set: { host: -13 }, fb: "It’s true that it isn’t yours. But you’re at their table, and waiting costs you about a minute." }] },
      food: { head: "Home 2: the big spoon", art: door("#FFF7E3", HOST + '<ellipse cx="390" cy="116" rx="54" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M356 112q34-40 68 0z" fill="#B4531A"/>' + PAL), text: "Your host heaps your plate with the dish that they’re proudest of. It has something in it that you don’t eat. The whole table is watching, hopefully.", choices: [
        { t: "“This smells wonderful. I don’t eat that part. Could I have more of the rice?”", ok: true, to: "phone", set: { host: 10, you: 10 }, fb: "Kind, clear and quick. For an allergy, say so before you sit down, and say it plainly. For a diet or your faith, you can say as little as you like." },
        { t: "Eat it anyway, so that nobody’s feelings are hurt.", set: { you: -16 }, fb: "If it’s an allergy, that’s dangerous. If it’s your faith or your values, you’ve given up something important for a plate of food. A good host would rather know." },
        { t: "Push it to the side, and hope that no one asks.", set: { host: -8, you: -8 }, fb: "They noticed. Now they’re wondering what they did wrong. One friendly sentence would have saved you both." }] },
      phone: { head: "Home 3: buzz, buzz", art: door("#EAF3EE", g(220, 76, 1, person(2, 6, { top: 5 })) + HOST + '<rect x="386" y="84" width="26" height="44" rx="5" fill="#1B1F1D"/><rect x="389" y="89" width="20" height="32" fill="#DCEBF5"/><path d="M420 90q8 12 0 26M428 84q12 18 0 38" stroke="#B4531A" stroke-width="3" fill="none"/>'), text: "The person across from you is telling a long story, and your phone buzzes. It could be the person who’s picking you up.", choices: [
        { t: "Wait for a pause, then say, “Excuse me, this could be my ride. May I check?”", ok: true, to: "elder", set: { host: 11, you: 8 }, fb: "You said why, you asked, and you looked at the person and not at the screen. It was your ride: running 20 minutes late." },
        { t: "Peek at it under the table, where nobody can see.", set: { host: -12, you: -3 }, fb: "Everybody can always see. A glowing chin is hard to hide, and the story just stopped." },
        { t: "Ignore it completely. Phones are rude.", ok: false, set: { host: 2, you: -9 }, fb: "It’s a good instinct most of the time. But someone may need to reach you, and it’s all right to say so out loud." }] },
      elder: { head: "Home 3: someone who isn’t looking at you", art: door("#EAF3EE", PAL + g(320, 80, .9, person(3, 5, { hair: 0, top: 3 }))), text: "Your friend’s cousin, 12, answers your questions while looking down at the table. The answers are friendly, but there’s no eye contact at all.", choices: [
        { t: "Keep chatting, and don’t make anything of it.", ok: true, to: "sorry", set: { host: 11, you: 7 }, fb: "People look away for many reasons: shyness, autism, a long day, or being taught that looking down shows respect. The words were friendly. Go with the words." },
        { t: "Lean down so that you can catch their eye.", set: { host: -9, you: -4 }, fb: "It’s meant to be friendly, but it can feel like being chased. Give people room to listen in their own way." },
        { t: "Decide that they don’t like you, and talk to someone else.", set: { host: -11, you: -8 }, fb: "You just read a custom of your own into someone else’s face. Eye contact doesn’t mean the same thing to everyone." }] },
      sorry: { head: "Home 4: you got it wrong", art: door("#F7F5EF", g(210, 72, .95, person(0, 6, { hair: 4, top: 4 })) + g(310, 72, .95, person(4, 5, { hair: 3, top: 0, glasses: true })) + '<ellipse cx="260" cy="126" rx="130" ry="14" fill="#C99A63"/>'), text: "You sat down and started on the bread. Then you see that nobody else has touched their food. They’re all waiting for the oldest person at the table to begin. Two people are looking at your bread.", choices: [
        { t: "Put it down and say, “I’m sorry, I started too soon. Do you wait for everyone?”", ok: true, to: "bye", set: { host: 13, you: 6 }, fb: "There’s a laugh, and a story about the last guest who did the same thing. Everyone gets it wrong sometimes. A quick “sorry” is good manners in every home there is." },
        { t: "Finish the bite, and hope that nobody saw.", set: { host: -7, you: -8 }, fb: "They saw. It isn’t a disaster, but now it’s a secret that everybody knows." },
        { t: "Explain that in your home, people start when they’re hungry.", set: { host: -9 }, fb: "That may be true, and it would make a good story later. Right now it sounds as if your way is the right way." }] },
      bye: { head: "Home 4: time to go", art: door("#F7F5EF", PAL + HOST + KID), text: "Your ride is here. There are 12 plates on the table, a pan in the sink, and a cook who’s been on their feet since three o’clock.", choices: [
        { t: "Carry some plates in, thank the cook by name, and say what you liked best.", ok: true, to: "end", set: { host: 14, you: 8 }, fb: "“The bread, and the story about the goat.” A thank-you with a detail in it is the one that people remember." },
        { t: "Call out “Thanks for everything!” from the door.", set: { host: -3 }, fb: "It’s polite, and it’s better than nothing. But the person who did the work was in the kitchen, and didn’t hear you." },
        { t: "Slip out quietly. They look busy.", set: { host: -11, you: -5 }, fb: "You meant to be considerate. They’ll wonder if you had a good time." }] },
      end: { end: true, win: true, headline: "You’d be invited back to all four.", text: "You came home with four recipes, and none of the four homes had the same rules. But the same three habits worked in every one: look around, ask kindly, and say thank you. You can teach that at your family meeting for 6b(7)." }
    }
  }));

  // ---------- 10. who can help? ----------
  function scene(c, inner) { return '<svg viewBox="0 0 480 150" aria-hidden="true"><rect width="480" height="150" fill="' + c + '"/><rect y="126" width="480" height="24" fill="#D9D4C7"/>' + inner + "</svg>"; }
  function phone(x, lines) { return '<rect x="' + x + '" y="10" width="190" height="128" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + lines.map(function (l, i) { return '<rect x="' + (x + 12) + '" y="' + (24 + i * 36) + '" width="166" height="28" rx="9" fill="' + (i % 2 ? "#DCEBF5" : "#E8E4D8") + '"/>' + txt(x + 95, 43 + i * 36, l, 15, "middle", INK, 600); }).join(""); }
  SS.add("fl-help", SS.detect({
    title: "Who can help?", kind: "Investigate, with care", intro: "Five made-up situations. In each one, look first. Then decide <strong>how soon</strong> it needs help, and <strong>who</strong> to turn to first. Some of these are serious. You can skip this one, or do it with an adult you trust.",
    note: "<strong>If something like this is happening to you or a friend, you don’t have to work it out alone.</strong> Tell a trusted adult now. In danger: 911. For a mental health crisis, or if you just need to talk: call or text 988, day or night. If someone is hurting you or another young person: Childhelp, 1-800-422-4453, by call or text. If the first adult doesn’t help, tell another, and keep telling.",
    cases: [
      { name: "Case 1: the cupboard", checks: 3, art: scene("#FFF7E3", '<rect x="40" y="20" width="150" height="106" fill="#C99A63" stroke="' + INK + '" stroke-width="3"/><path d="M40 72h150" stroke="' + INK + '" stroke-width="3"/><rect x="60" y="44" width="22" height="28" fill="#A6321C"/><rect x="120" y="98" width="30" height="28" fill="#F2B632"/>' + g(330, 72, 1.1, person(2, 4, { top: 5 }))), story: "Micah, 13, notices that supper has been toast three nights running. There’s a folded letter on the counter. Micah’s grandparent says, “Everything’s fine, love.”",
        clues: [{ t: "Is anyone in danger tonight?", key: true, say: "No. There’s bread, there’s heat, and everyone is well. It’s a worry, not an emergency." }, { t: "Has it been going on for a while?", key: true, say: "About two weeks, since hours were cut at work." }, { t: "Look at the letter", say: "It’s addressed to Micah’s grandparent. Reading it in secret would make a hard week harder. Asking about it is better." }, { t: "What does Micah do at lunchtime?", say: "Micah has been skipping it, so as not to ask for money." }],
        stages: [
          { ask: "How soon does this need help?", answers: [{ t: "In the next day or two. It’s real, but it isn’t an emergency.", ok: true, why: "Not a 911 call, and not something to sit on for a month either. Being hungry at school matters." }, { t: "Right now. Micah should call 911 about it.", why: "911 is for danger that’s happening now. There are people whose whole job is this kind of help, and they’re easier to reach than you’d think." }, { t: "It doesn’t. Adults should handle money problems.", why: "Micah can’t fix the money, and doesn’t have to. But Micah is skipping lunch, and nobody knows. That needs saying." }] },
          { ask: "Who’s a good first person to turn to?", answers: [{ t: "The grandparent, kindly. Then, together, the school counselor or 211.", ok: true, why: "“I’ve noticed, and I’m not upset. Can we find some help?” Schools can sort out meals quietly, and 211 connects people with local food, rent and bill help." }, { t: "A few close friends, so that somebody else knows.", why: "Friends can listen, and that’s worth a lot. But they can’t arrange lunches or groceries. Pick someone who can do something." }, { t: "An online fundraiser with a photo of the cupboard.", why: "It might bring money, but it shares a family’s private life with everyone, forever, without asking them." }] }],
        after: "Lots of families go through this. Asking for help is what the help is there for." },
      { name: "Case 2: “Don’t tell anyone”", checks: 3, art: scene("#E6EEF7", phone(40, ["everything feels heavy", "whats going on?", "no point anymore"]) + g(340, 72, 1.1, person(4, 3, { hair: 1, top: 2 }))), story: "It’s 9:40 at night. Ayo’s friend Sam has gone quiet over the last few weeks, and has now sent: “no point anymore.” Then: “dont tell anyone i said that.”",
        clues: [{ t: "How has Sam been lately?", key: true, say: "Sam dropped out of band, stopped joking around, and has been eating lunch alone." }, { t: "Is it only a joke?", key: true, say: "Ayo can’t be sure. When you can’t tell, treat it as real." }, { t: "Is an adult nearby?", key: true, say: "Ayo’s guardian is in the next room." }, { t: "Check Sam’s other posts", say: "Song lyrics, mostly. It takes ten minutes, and it doesn’t change what to do." }],
        stages: [
          { ask: "How soon does this need help?", answers: [{ t: "Now, tonight, even though Sam asked for secrecy.", ok: true, why: "A friend’s safety is bigger than a promise. Sam may be angry for a while. That’s all right." }, { t: "Tomorrow at school, when they can talk in private.", why: "It’s thoughtful, but tomorrow is a long way off for someone who feels like this tonight." }, { t: "Only if Sam says it again, more clearly.", why: "Many people only hint once. Waiting for a clearer message is too big a risk." }] },
          { ask: "What should Ayo do first?", answers: [{ t: "Keep talking with Sam, and get the adult in the next room right away.", ok: true, why: "Both at once. “I’m really glad you told me. I’m staying with you, and I’m getting help.” The adult can reach Sam’s family, and they can all call or text 988. If Sam is in danger right now, call 911." }, { t: "Stay up all night messaging Sam, and tell nobody.", why: "It’s loving, and it’s too much for one person. Ayo isn’t meant to be Sam’s only lifeline." }, { t: "Send Sam a list of reasons to cheer up.", why: "It’s kindly meant, but it can sound as if the feeling is wrong. Listening, and getting help, does more." }] }],
        after: "988 is free, open day and night, and works for people who are worried about someone else, too.", src: "SAMHSA, 988 Lifeline" },
      { name: "Case 3: hard to wake", checks: 2, art: scene("#EDE6F5", '<rect x="60" y="76" width="230" height="50" rx="14" fill="#5B3A8E"/><rect x="50" y="60" width="34" height="66" rx="10" fill="#4A2F75"/><g transform="translate(112 72) rotate(-90)">' + person(1, 5, { shut: true, top: 0 }) + '</g><path d="M146 126V84q30-22 60-12t84 12v42z" fill="#8FB3D1" stroke="#17406B" stroke-width="2"/>' + g(380, 74, 1.05, person(3, 2, { hair: 2, top: 4 }))), story: "Noor, 12, comes home to find a guardian asleep on the couch at four in the afternoon. Noor says their name. Then louder. Nothing.",
        clues: [{ t: "Shake a shoulder, and shout", key: true, say: "No answer. Not even a mumble." }, { t: "Watch them breathe", key: true, say: "Very slow, with a strange snoring, gurgling sound." }, { t: "Look around for what happened", say: "It’s worth a quick glance later, and the 911 dispatcher will ask. Don’t spend these first seconds on it." }, { t: "Call another relative to ask", say: "It rings and rings. That was a whole minute." }],
        stages: [
          { ask: "How soon does this need help?", answers: [{ t: "This second. Someone who can’t be woken is an emergency.", ok: true, why: "Slow, strange breathing in someone who won’t wake is an emergency, whatever the cause." }, { t: "In half an hour, if they’re still asleep.", why: "It feels less scary to wait. But a person who won’t wake up, and isn’t breathing properly, may not have half an hour." }, { t: "When another adult gets home, so nobody gets into trouble.", why: "Lots of young people worry about that. Getting help is the right thing, even if somebody is upset about it later." }] },
          { ask: "What does Noor do first?", answers: [{ t: "Call 911, put it on speaker, and do what the dispatcher says.", ok: true, why: "The dispatcher will stay on the line and tell Noor what to do, one step at a time. A neighbor can help too, but after the call." }, { t: "Run to find a neighbor who has a car.", why: "A neighbor may be a great help, but the ambulance brings trained people to you. Call first." }, { t: "Splash water on their face, and make some coffee.", why: "That’s from films. It wastes time, and giving a drink to someone who isn’t awake can choke them." }] }],
        after: "Afterward, Noor will need somebody to talk to as well. That’s part of the emergency too." },
      { name: "Case 4: the threat", checks: 3, art: scene("#FBE6E0", phone(40, ["pay by midnight", "or everyone sees it", "tick tock"]) + g(340, 72, 1.1, person(0, 2, { hair: 0, top: 1 }))), story: "Robin, 15, sent a private photo to someone who seemed to be a friend from another school. Now that person wants $300, or they’ll send it to everyone Robin knows.",
        clues: [{ t: "Who is it, really?", key: true, say: "Nobody Robin has ever met. The account is three weeks old. This is a crime, and teens are a common target." }, { t: "Would paying make it stop?", key: true, say: "Usually not. People who pay are often asked for more." }, { t: "Did Robin break a rule?", say: "Maybe. It doesn’t matter right now. The person making the threat is the one committing a crime." }, { t: "Is it still going on?", say: "Yes. There’s a new message every few minutes. The rush is on purpose: it keeps Robin from asking for help." }],
        stages: [
          { ask: "How soon does this need help?", answers: [{ t: "Tonight. The deadline is a trick, but the fear is real.", ok: true, why: "Shame and panic are what the blackmailer is counting on. Telling someone breaks both." }, { t: "Never. Robin should block them and forget about it.", why: "Blocking is part of it. But without saving the messages and telling an adult, Robin carries this alone, and the person goes on to somebody else." }, { t: "After paying, once it’s calmed down.", why: "Paying tells them that it works. It very often leads to another demand." }] },
          { ask: "What should Robin do first?", answers: [{ t: "Stop answering, keep the messages, and tell a trusted adult.", ok: true, why: "Then, with that adult, report it: to the app, to the CyberTipline of the National Center for Missing and Exploited Children (1-800-843-5678), or to the FBI. The center’s free Take It Down service can help get images removed." }, { t: "Delete everything, so that nobody ever finds out.", why: "It’s what most people want to do. But the messages are the evidence, and they help stop the person." }, { t: "Threaten them back. They’ll get scared.", why: "It keeps the talk going, which is what they want. Silence and a report work better." }] }],
        after: "If you’re Robin: you’re not in trouble with the people who help with this. You’re the one they want to help.", src: "Federal Trade Commission; National Center for Missing and Exploited Children" },
      { name: "Case 5: a secret about home", checks: 3, art: scene("#EAF3EE", g(170, 74, 1.1, person(3, 2, { hair: 4, top: 3 })) + g(310, 74, 1.1, person(2, 4, { hair: 0, top: 2 })) + '<path d="M30 126V66l30-24 30 24v60M400 126V52h50v74" stroke="#2F6B50" stroke-width="5" fill="none"/>'), story: "At a campout, Lior tells Jaya, “Someone at home hurts me when they’re angry. Please don’t say anything. It’s partly my fault.”",
        clues: [{ t: "Is it Lior’s fault?", key: true, say: "No. It’s never a young person’s fault when someone hurts them. Jaya can say that out loud." }, { t: "Is Lior safe tonight?", key: true, say: "Yes, at camp. But everyone goes home tomorrow at noon." }, { t: "Ask Lior for proof", say: "That isn’t Jaya’s job, and it can make Lior stop talking. Believe your friend, and let trained people ask the questions." }, { t: "Which adults are here?", say: "Two registered leaders, and one that Lior really likes." }],
        stages: [
          { ask: "How soon does this need help?", answers: [{ t: "Today, before anyone goes home.", ok: true, why: "Lior is safe right now, and there are adults here who must act. If Lior were in danger this minute, it would be 911." }, { t: "When Lior is ready to tell someone.", why: "It respects Lior’s feelings. But Lior is going back to that home tomorrow, and it’s too big for two kids to hold." }, { t: "Next time it happens.", why: "There doesn’t have to be a next time. What Lior said is enough." }] },
          { ask: "What should Jaya do?", answers: [{ t: "Thank Lior for telling, and go together to a leader they trust.", ok: true, why: "“I believe you. It’s not your fault. I can’t keep this one, but I’ll stay with you.” Leaders have to report it to the authorities, and Scouting’s own helpline is 1-844-726-8871. Childhelp can also talk it through, by call or text: 1-800-422-4453." }, { t: "Keep the promise, and be an extra good friend.", why: "Being a good friend is part of it. But secrets like this one keep people in danger. This is the kind you’re supposed to tell." }, { t: "Call the person at home, and tell them to stop.", why: "It’s brave, and it could make things more dangerous for Lior. Leave that to people who are trained for it." }] }],
        after: "If the first adult doesn’t help, tell a second one, and then a third. Keep going until somebody acts.", src: "Childhelp; Scouting America youth safety" }
    ]
  }));

  // ---------- 11. find the hook ----------
  SS.add("fl-hooks", SS.detect({
    title: "Find the hook", intro: "Most habits that trap people don’t look like traps. They look like a treat, a deal or a bit of fun. Check the details, find <strong>what’s pulling</strong>, then pick the smallest step that would really work.",
    cases: [
      { name: "The little tin of mints", checks: 3, story: "Kit’s teammate holds out a round tin. “They’re just like mints. Everyone on the team has them. They help you focus.”",
        clues: [{ t: "Read the back of the tin", key: true, say: "“Contains nicotine. Nicotine is an addictive chemical.”" }, { t: "Ask, “Do you ever go a day without?”", key: true, say: "The teammate laughs, and then thinks. “I get kind of angry if I do.”" }, { t: "Smell it", say: "Cool, sweet mint. Flavors are there to make the first one easy." }, { t: "Count who’s really using them", key: true, say: "Two people, not everyone. In a 2026 national survey, only about 5% of 12th graders had used nicotine pouches in the past year." }],
        stages: [
          { ask: "What’s the hook?", answers: [{ t: "Nicotine: it feels like focus, but it’s mostly the craving going quiet.", ok: true, why: "Once somebody is hooked, a pouch ends the bad feeling that the last pouch caused. It’s easy to mistake that for help." }, { t: "The mint. People get addicted to sweet flavors.", why: "The flavor is the bait. It’s the nicotine that makes it hard to stop." }, { t: "Nothing. If it isn’t smoke, it’s not a problem.", why: "No smoke doesn’t mean no nicotine. It can harm a brain that’s still developing, and the CDC says young people can show signs of addiction before they even use it daily." }] },
          { ask: "Kit wants to stay friends. What’s the smallest step that works?", answers: [{ t: "“No thanks, coach would bench me. Want to get tacos?”", ok: true, why: "Short, with a reason, and a change of subject. You don’t owe anyone a speech. Practice your own line, so it’s ready." }, { t: "Take one to be polite, and throw it away later.", why: "It gets you out of today, but tomorrow the tin comes back, because now you’re someone who takes one." }, { t: "Give the whole team a talk about addiction.", why: "It’s brave, but it usually ends with Kit eating lunch alone. A quiet word with a friend, or a coach, goes further." }] }] },
      { name: "Four easy payments", checks: 3, story: "Bao, 17, wants $160 shoes. Bao’s older cousin says, “Put them on my app. It’s only four payments of $40. It’s basically free.”",
        clues: [{ t: "What’s already on the app?", key: true, say: "Headphones, a jacket and concert tickets. Together, that’s $95 every two weeks, before the shoes." }, { t: "What if a payment is late?", key: true, say: "Most of these lenders charge a late fee, and the bank may charge one too, if the account runs dry." }, { t: "Are the shoes good?", say: "They’re very good shoes. That was never the question." }, { t: "Is there interest?", say: "None, if every payment is on time. That part of the ad is true." }],
        stages: [
          { ask: "What’s the hook?", answers: [{ t: "Each payment looks small, so you don’t see the whole pile.", ok: true, why: "With the shoes, it’s $135 every two weeks. Nobody would say yes to that number. That’s why the app never shows it." }, { t: "Secret interest, hidden in the price.", why: "Many of these plans really don’t charge interest. The trouble is late fees, and how easy it is to stack them up." }, { t: "Shoes are a bad thing to spend money on.", why: "Wanting nice things isn’t a flaw. The question is how you pay for them." }] },
          { ask: "What’s the smallest step that would really work?", answers: [{ t: "Save $40 at each payday, and buy them with cash on the fourth one.", ok: true, why: "It’s the same four payments, in the other order. If Bao still wants them after four paydays, great. If not, Bao has $160." }, { t: "Use the app, but set a phone reminder.", why: "Reminders help with forgetting. They don’t help when there isn’t enough in the account." }, { t: "Promise never to buy anything on credit, ever.", why: "Used with care, credit is a useful tool. A promise that big usually breaks by summer." }] }] },
      { name: "One more video", checks: 3, story: "Indie, 14, picks up a phone at 10:00 to check one message. It’s now 12:20. Indie isn’t even enjoying it.",
        clues: [{ t: "What happens when a video ends?", key: true, say: "The next one starts by itself. There’s no end, so there’s no moment to stop." }, { t: "How does Indie feel afterward?", key: true, say: "“Tired. Kind of worse. Everyone looks better than me.” In one survey, 46% of teens said that social media makes them feel worse about their bodies." }, { t: "Where is the phone at night?", key: true, say: "Under the pillow, with notifications on. It buzzed at 11:15, and at 11:50." }, { t: "What was the message?", say: "A thumbs-up." }],
        stages: [
          { ask: "What’s the hook?", answers: [{ t: "It’s built with no stopping point, and it’s always within reach.", ok: true, why: "Autoplay, endless scrolling and alerts are choices that designers made to keep you there. It’s not that Indie is weak." }, { t: "Indie has no self-control.", why: "It feels that way at midnight. But a lot of smart people worked hard to make stopping difficult." }, { t: "Phones are bad, and nobody should have one.", why: "Phones also carry friends, maps, homework and help. The trouble is this feature, at this hour, in this place." }] },
          { ask: "What’s the smallest step that would really work?", answers: [{ t: "Charge it in the kitchen at night, and turn autoplay off.", ok: true, why: "It changes the place and the design, so Indie doesn’t have to win a fight with a phone every night. A cheap alarm clock covers the morning." }, { t: "Try harder to stop at 10:30.", why: "Indie has tried that 40 times. When willpower keeps losing, change the setup instead." }, { t: "Delete every app tonight, for good.", why: "It works for some people. For most, it lasts about three days, and cuts them off from friends too." }] }] },
      { name: "“I’m just tired”", checks: 3, story: "Joss, 16, says it’s nothing. “I’m just tired.” It’s been the answer for three weeks. No drugs, no debts, no drama. So what is it?",
        clues: [{ t: "Is Joss doing the things Joss loves?", key: true, say: "No. The guitar hasn’t left its case, and Joss skipped the lake trip." }, { t: "How are sleep and food?", key: true, say: "Awake until three, asleep in class, and not hungry." }, { t: "How long has it been?", key: true, say: "Three weeks, nearly every day. Everyone has a bad day. This is something else." }, { t: "Did something terrible happen?", say: "No. That’s part of what confuses Joss. Depression doesn’t always need a reason." }],
        stages: [
          { ask: "What’s pulling Joss down?", answers: [{ t: "It may be a health problem, such as depression, and it can be treated.", ok: true, why: "You can’t diagnose a friend, and you don’t need to. Weeks of low mood, poor sleep and no fun are reason enough to see someone." }, { t: "Laziness. Joss needs a good push.", why: "It can look like laziness from the outside. From the inside, it’s like walking through deep water. A push doesn’t help." }, { t: "Nothing. Teenagers are always moody.", why: "Moods come and go in hours or days. When it lasts for weeks, and takes away the things you love, it’s worth checking." }] },
          { ask: "What’s the smallest step that would really work?", answers: [{ t: "“You don’t seem like yourself. Will you come with me to tell someone?”", ok: true, why: "Name what you see, then offer to go along. A parent, guardian, school counselor or doctor is a good first stop. And 988 is there at any hour." }, { t: "Give Joss space until it passes.", why: "Space is kind for a day or two. After three weeks, it can feel as if nobody noticed." }, { t: "Tell Joss to think about people who have it worse.", why: "It’s meant to help. Mostly, it adds guilt to a load that’s heavy already." }] }] }
    ]
  }));
})();
