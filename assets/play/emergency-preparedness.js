// needs: think.js art.js practice.js
/* Emergency Preparedness activities. Safety facts were checked on the pages listed in the guide's sources.
   Times, readings and speeds inside the games are made up so the choices stay clear; each game says so. */
(function () {
  'use strict';
  var h = SS.h;
  function N(x) { return Math.round(x * 10) / 10; }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 14) + '"' + (o.b ? ' font-weight="700"' : '') + (o.a ? ' text-anchor="' + o.a + '"' : '') + ' fill="' + (o.f || '#1B1F1D') + '">' + s + '</text>'; }
  function svg(w, ht, inner) { return '<svg viewBox="0 0 ' + w + ' ' + ht + '" font-family="Arial, sans-serif">' + inner + '</svg>'; }
  /* a small round person seen from the front: x,y is the feet */
  function person(x, y, skin, shirt, k, extra) {
    k = k || 1; var H = SS.art.hairOn(0, -31, 7.2, SS.art.styleFor(skin, parseInt(shirt.slice(1), 16) % 7), "#2E211A", shirt === "#17406B" ? "#B4531A" : "#17406B");
    return '<g transform="translate(' + N(x) + ' ' + N(y) + ') scale(' + k + ')" stroke-linecap="round">' + H.b + '<path d="M-3.5 -9V-1M3.5 -9V-1" stroke="#33404A" stroke-width="5"/><path d="M-5 -20l-4 8M5 -20l4 8" stroke="' + skin + '" stroke-width="3.6"/><rect x="-7" y="-24" width="14" height="17" rx="6" fill="' + shirt + '"/><circle cx="0" cy="-31" r="7.2" fill="' + skin + '" stroke="#4A3324" stroke-width="1"/>' + H.f + (extra || '') + '</g>';
  }
  /* a row of toggle or pick-one chips. opts: [{id,t}], get(id)->bool, tap(id) */
  function chips(label, opts, get, tap) {
    var box = h('div', { role: 'group', 'aria-label': label.replace(/<[^>]+>/g, '') }), row = h('div.pl-clues');
    box.appendChild(h('p.pl-how', { html: label }));
    opts.forEach(function (o) {
      row.appendChild(h('button.pl-chip', { type: 'button', 'data-id': o.id, 'aria-pressed': 'false', onclick: function () { tap(o.id); box.draw(); } }, o.t));
    });
    box.appendChild(row);
    box.draw = function () { [].forEach.call(row.children, function (b, i) { var on = !!get(opts[i].id), o = opts[i]; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = (on ? '\u2713 ' : '') + (on && o.on ? o.on : o.t); }); };
    box.draw();
    return box;
  }
  function stat(list) { return h('div.pl-stat', list.map(function (x) { return h('div', h('b', x[0]), h('span', x[1])); })); }
  function results(list) { return h('ul.pl-checks', list.map(function (x) { return h('li.' + (x.ok ? 'ok' : 'no'), { html: x.t }); })); }

  // ---------- 2: the five words ----------
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  SS.add("ep-five", SS.sort({
    title: "Which of the five is it?", intro: "The same storm, the same town, five different jobs. Some cards could go in two boxes, and the game takes either one.",
    bins: [{ id: "pre", label: "Prevention", hint: "Stop it from happening" }, { id: "pro", label: "Protection", hint: "Shield people from it" }, { id: "mit", label: "Mitigation", hint: "Make the damage smaller" }, { id: "res", label: "Response", hint: "Act while it happens" }, { id: "rec", label: "Recovery", hint: "Get back to normal" }],
    take: 11,
    cards: [
      c("The town won’t let anyone build new houses in the lowest part of the flood zone", ["mit", "pre"], "The river still floods, so for the town it’s mitigation. For a house that never got built there, the loss was prevented."),
      c("A neighbor bolts down the propane tank so floodwater can’t float it away", ["mit", "pre"], "The flood still comes. The leak it could have caused doesn’t."),
      c("Your family moves to the inside hallway when the tornado warning sounds", ["pro", "res"], "Sheltering protects you, and you do it during the event. Counselors accept either if you can say why."),
      c("A crew trims the branches hanging over the power lines in September", ["pre", "mit"], "Fewer branches on the lines means fewer outages to begin with."),
      c("You start the generator outside, more than 20 feet from the house, and turn on the carbon monoxide alarm", ["pro", "pre"], "Distance prevents the poisoning. The alarm protects you if something goes wrong."),
      c("Volunteers fill sandbags and check on people who live alone as the water rises", "res", "It’s happening now, and people are acting on it."),
      c("A neighbor takes photos of the soaked carpet for the insurance company", "rec", "The danger has passed. This is the start of getting back to normal."),
      c("The school gym opens as a shelter with cots and hot meals", "res", "Shelter and food during the event are part of the response."),
      c("Two weeks later, Scouts help haul wet drywall to the curb", "rec", "Cleanup and rebuilding can last months longer than the storm."),
      c("You sign up for phone alerts and learn what a watch and a warning mean", "pro", "A warning you understand gives you time to get to safety."),
      c("A family raises its furnace and water heater two feet off the basement floor", "mit", "The basement may still get wet, but the damage will be much smaller."),
      c("The counselor at school meets with students who are still scared of thunder", "rec", "Recovery is about people too, not only buildings."),
      c("Your family pays for a chimney cleaning before the first cold night", "pre", "A clean chimney stops a chimney fire before it starts."),
      c("Firefighters shut off the gas to a damaged street", "res", "Acting during the event keeps one disaster from starting another.")
    ]
  }));

  // ---------- 3b: home fire escape planner ----------
  var ROOMS = {
    D: { n: "Alex’s room", x: 10, y: 30, w: 150, h: 120 }, U: { n: "Hall", x: 160, y: 30, w: 110, h: 120 }, K2: { n: "Nia + Theo", x: 270, y: 30, w: 160, h: 120 },
    G: { n: "Lou", x: 10, y: 180, w: 130, h: 105 }, R: { n: "Rosa’s room", x: 10, y: 285, w: 130, h: 105 }, H: { n: "Front hall", x: 140, y: 180, w: 90, h: 210 },
    K: { n: "Kitchen", x: 230, y: 180, w: 200, h: 105 }, L: { n: "Living room", x: 230, y: 285, w: 200, h: 105 }, B: { n: "Laundry", x: 10, y: 464, w: 420, h: 62 }
  };
  var SLEEP = [
    { id: "D", who: "Alex, the parent", at: "D", s: "#8A5A3B", c: "#3E7CB1", x: 52, y: 118, up: true },
    { id: "K2", who: "Nia, 12, and Theo, 5", at: "K2", s: "#8A5A3B", c: "#B4531A", x: 386, y: 118, up: true, two: true },
    { id: "R", who: "Rosa, 17", at: "R", s: "#A9714B", c: "#1F4D3A", x: 62, y: 352 },
    { id: "G", who: "Lou, the grandparent, who uses a walker", at: "G", s: "#A9714B", c: "#7A4E8E", x: 54, y: 274, slow: true }];
  var DOORS = { D: "U", K2: "U", G: "H", R: "H" };
  var NIGHTS = [
    { from: "K", name: "Friday, 11:40 PM", what: "A pan was left on a hot burner in the kitchen.", fx: 400, fy: 244 },
    { from: "L", name: "Tuesday, 2:15 AM", what: "A space heater was running too close to the living room curtains.", fx: 400, fy: 352 },
    { from: "B", name: "Sunday, 4:50 AM", what: "Lint caught fire behind the basement dryer. The basement door is shut, so nobody smells it.", fx: 386, fy: 514 }];
  var MEET = [{ id: "tree", t: "The oak tree out front" }, { id: "deck", t: "The back deck" }, { id: "car", t: "In the garage, by the car" }, { id: "text", t: "Text “I’m out” to everyone" }];
  var SPOT = [["D", "Alex’s room"], ["K2", "Nia and Theo’s room"], ["G", "Lou’s room"], ["R", "Rosa’s room"], ["U", "Upstairs hall"], ["H", "Downstairs hall"], ["B", "Basement"], ["L", "Living room"], ["K", "Next to the stove"]];

  function fire(p, night) {
    // when smoke reaches each room, in seconds (closed doors slow it a lot; a fire nobody notices for two minutes grows)
    var E = [["K", "L", 25], ["K", "H", 25], ["L", "H", 25], ["H", "U", 15], ["B", "K", 150]], t = {}, k, open, big = 1;
    for (k in DOORS) E.push([k, DOORS[k], p.shut[k] ? 150 : 25]);
    var al = SPOT.filter(function (s) { return p.alarm[s[0]] && s[0] !== "K"; }).map(function (s) { return s[0]; });
    if (night.from === "B" && !p.alarm.B) big = 4;
    for (k in ROOMS) t[k] = Infinity; t[night.from] = 0;
    for (var i = 0; i < 9; i++) E.forEach(function (e) { [[0, 1], [1, 0]].forEach(function (d) { var a = t[e[d[0]]], w = e[2] / (a >= 150 ? big : 1); if (a + w < t[e[d[1]]]) t[e[d[1]]] = a + w; }); });
    var ring = al.reduce(function (a, r) { return Math.min(a, t[r] + 10); }, Infinity);
    var out = SLEEP.map(function (s) {
      var own = p.alarm[s.id], wake = Math.min(ring + (own ? 10 : p.shut[s.id] ? 45 : 25), t[s.id] + 25), gone = function (r) { return t[r] + 20; }, step = s.slow ? 30 : 15, way = s.up ? ["U", "H"] : ["H"], at = wake, ok = true, r = { s: s, wake: wake };
      way.forEach(function (w) { at += step; if (at >= gone(w)) ok = false; });
      if (ok) { r.ok = true; r.how = "front"; r.out = at + 10; r.path = way; return r; }
      var need = s.slow ? 45 : 30, second = s.up ? p.ladder[s.id] : s.id === "G" ? p.clear.patio : p.clear.window;
      if (s.up) need = 50;
      if (!second) r.why = s.up ? "The hall was full of smoke and there was no ladder at the window." : s.id === "G" ? "The hall was full of smoke, and boxes blocked the patio door." : "The hall was full of smoke, and the dresser blocked the window.";
      else if (wake + need >= gone(s.id)) r.why = p.shut[s.id] ? "The alarm came too late to finish getting out the second way." : "The bedroom door was open, so smoke filled the room before they could finish.";
      else { r.ok = true; r.how = "second"; r.out = wake + need; }
      return r;
    });
    return { t: t, ring: ring, out: out, meet: p.meet === "tree" };
  }

  function houseArt(p, night, r, now) {
    var s = '<rect width="440" height="536" fill="#DCEBF5"/>' + T(12, 21, "Upstairs", { b: 1 }) + T(12, 171, "Downstairs", { b: 1 }) + T(12, 455, "Basement", { b: 1 }), k;
    for (k in ROOMS) { var m = ROOMS[k]; s += '<rect x="' + m.x + '" y="' + m.y + '" width="' + m.w + '" height="' + m.h + '" fill="#FFFDF7" stroke="#33404A" stroke-width="4"/>'; }
    s += '<path d="M228 184v98M228 290v96M330 285h60" stroke="#FFFDF7" stroke-width="7"/><path d="M230 180v20M230 270v35M230 370v20" stroke="#33404A" stroke-width="4"/>';
    // stairs, stove, sofa, dryer
    s += '<g stroke="#9AA3A8" stroke-width="2.500"><path d="M178 76h40M178 86h40M178 96h40M178 106h40M178 116h40M150 206h34M150 216h34M150 226h34M150 236h34M150 246h34"/></g>';
    s += '<rect x="392" y="188" width="32" height="30" rx="3" fill="#C9D0D4" stroke="#6B757B" stroke-width="2"/><circle cx="401" cy="197" r="4" fill="#6B757B"/><circle cx="415" cy="209" r="4" fill="#6B757B"/><rect x="262" y="350" width="80" height="28" rx="8" fill="#9DB4C4" stroke="#5E7686" stroke-width="2"/><rect x="344" y="480" width="34" height="38" rx="3" fill="#E6EAEC" stroke="#6B757B" stroke-width="2"/><circle cx="361" cy="500" r="11" fill="#B7C3CB" stroke="#6B757B" stroke-width="2"/>';
    // beds
    [[20, 46], [398, 46], [366, 46], [20, 190], [20, 344]].forEach(function (b, i) { s += '<rect x="' + b[0] + '" y="' + b[1] + '" width="24" height="40" rx="5" fill="' + ["#BFD4E6", "#F3C9A8", "#F3C9A8", "#DCC8E6", "#BFDCCB"][i] + '" stroke="#7B868C" stroke-width="1.500"/><rect x="' + (b[0] + 3) + '" y="' + (b[1] + 3) + '" width="18" height="10" rx="3" fill="#fff"/>'; });
    // front door, windows
    s += '<rect x="166" y="386" width="38" height="8" fill="#B4531A"/>' + T(185, 408, "Front door", { a: "middle", s: 13 });
    // doors: a gap with an open or shut leaf
    [["D", 160, 80, 1], ["K2", 270, 80, -1], ["G", 140, 215, 1], ["R", 140, 315, 1]].forEach(function (d) {
      var sh = p.shut[d[0]]; s += '<path d="M' + d[1] + ' ' + d[2] + 'v34" stroke="#FFFDF7" stroke-width="7"/><path d="M' + d[1] + ' ' + d[2] + (sh ? 'v34' : 'l' + -26 * d[3] + ' 20') + '" stroke="#B4531A" stroke-width="6" stroke-linecap="round"/>';
    });
    if (p.meet === "tree") s += '<rect x="413" y="424" width="8" height="22" fill="#7D5F2E"/><circle cx="417" cy="414" r="16" fill="#5E9A5A" stroke="#2F6B50" stroke-width="2"/>';
    // second ways
    s += '<path d="M60 32h44M300 32h44M12 214v36M12 320v36" stroke="#6FA8D0" stroke-width="6"/>';
    if (p.ladder.D) s += '<path d="M72 22v26M92 22v26M72 30h20M72 40h20" stroke="#C48A1A" stroke-width="3.500"/>'; if (p.ladder.K2) s += '<path d="M312 22v26M332 22v26M312 30h20M312 40h20" stroke="#C48A1A" stroke-width="3.500"/>';
    if (!p.clear.patio) s += '<g fill="#C9A46B" stroke="#7D5F2E" stroke-width="2"><rect x="16" y="236" width="20" height="18"/><rect x="18" y="256" width="22" height="20"/></g>';
    if (!p.clear.window) s += '<rect x="16" y="306" width="18" height="34" fill="#9A6B40" stroke="#5F3F22" stroke-width="2"/><path d="M17 317h16M17 328h16" stroke="#5F3F22" stroke-width="2"/>';
    if (r) {
      for (k in ROOMS) { var v = SS.clamp((now - r.t[k]) / 30, 0, 1), z = ROOMS[k]; if (v > 0) s += '<rect x="' + (z.x + 3) + '" y="' + (z.y + 3) + '" width="' + (z.w - 6) + '" height="' + (z.h - 6) + '" fill="#4B4F52" opacity="' + N(v * 0.68) + '"/>'; }
      s += '<path d="M' + (night.fx - 12) + ' ' + night.fy + 'q-10-16 6-34q2 12 8 14q2-14 10-20q-2 14 6 22q6 12-6 18z" fill="#E8792B" stroke="#A6321C" stroke-width="2"/><path d="M' + (night.fx - 4) + ' ' + night.fy + 'q-4-10 6-18q8 10 2 18z" fill="#F2B632"/>';
    }
    // alarms
    var AL = { D: [134, 48], K2: [292, 48], G: [114, 198], R: [114, 304], U: [250, 132], H: [204, 340], B: [240, 484], L: [380, 304], K: [376, 236] };
    SPOT.forEach(function (a) { if (p.alarm[a[0]]) { var q = AL[a[0]], on = r && now >= r.ring && a[0] !== "K"; s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="8" fill="' + (on ? "#F2B632" : "#fff") + '" stroke="#A6321C" stroke-width="3"/>' + (on ? '<path d="M' + (q[0] - 14) + ' ' + (q[1] - 8) + 'q-5 8 0 16M' + (q[0] + 14) + ' ' + (q[1] - 8) + 'q5 8 0 16" stroke="#A6321C" stroke-width="2.500" fill="none"/>' : '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2" fill="#A6321C"/>'); } });
    for (k in ROOMS) { var q2 = ROOMS[k], lx = { K: 300, L: 300, B: 130, H: 185, U: 215, D: 106, K2: 318, G: 97, R: 92 }[k], ly = { K: 212, L: 316, B: 496, H: 280, U: 50, D: 122, K2: 122, G: 254, R: 368 }[k], sm = r && now - r.t[k] > 15; s += T(lx, ly, q2.n, { a: "middle", f: sm ? "#FFFFFF" : "#1B1F1D", b: 1 }); if (sm) s += T(lx, ly + 16, "smoke", { a: "middle", f: "#FFFFFF", s: 13 }); }
    // people
    SLEEP.forEach(function (q, i) {
      var o = r && r.out[i], x = q.x, y = q.y, done = false;
      if (o && now > o.wake) {
        if (o.ok && now >= o.out) { done = true; x = 244 + i * 44; y = 438; if (!r.meet) { x = 0; } }
        else if (o.ok && o.how === "front") { var f = (now - o.wake) / (o.out - o.wake); if (q.up) { if (f < .4) { x = 215; y = 116; } else { x = 190; y = 300; } } else { x = 190; y = 330; } }
        else { x = q.up ? (q.id === "D" ? 82 : 322) : 50; y = q.up ? 92 : q.id === "G" ? 250 : 346; }
      }
      if (done && !r.meet) return;
      if (done) { s += '<circle cx="' + x + '" cy="' + (y - 18) + '" r="25" fill="#E2F2E8" stroke="#1E7145" stroke-width="2.500"/>'; }
      s += person(x, y, q.s, q.c, .95); if (q.two) s += person(x - 16, y, q.s, "#F2B632", .7);
    });
    return svg(440, 536, s);
  }

  SS.add("ep-escape", SS.custom({
    title: "Beat the smoke", kind: "Plan it, then test it",
    intro: "This is the Ortiz-Bell house. Five people sleep here. Set the house up before bed, then find out what happens on three different nights. You won’t know where the fire will start.",
    note: "The seconds are made up for the game, but the ideas are real. The U.S. Fire Administration says you may have less than 2 minutes to get out after the alarm sounds. In a real fire: get out, stay out, and call 911 from outside.",
    mount: function (body, api) {
      var p = api._plan || { shut: {}, alarm: { K: true, H: true }, ladder: {}, clear: {}, meet: null };
      api._plan = p;
      function plan() {
        SS.clear(body);
        var art = SS.svg(""), left = h("p.pl-count", { "aria-live": "polite" }), groups = [], go = SS.btn("Test it on three nights", function () { run(0, []); });
        function cnt(o) { return Object.keys(o).filter(function (k) { return o[k]; }).length; }
        function draw() { art.innerHTML = houseArt(p); left.textContent = "Smoke alarms: " + cnt(p.alarm) + " of 7 used. Ladders: " + cnt(p.ladder) + " of 2 used." + (p.meet ? "" : " Pick a meeting place."); go.disabled = !p.meet; groups.forEach(function (g) { g.draw(); }); }
        function tog(o, max) { return function (id) { if (!o[id] && max && cnt(o) >= max) { left.textContent = "You’ve used them all. Take one down first."; return; } o[id] = !o[id]; draw(); }; }
        function g(l, o, get, tap) { var x = chips(l, o, get, tap); groups.push(x); return x; }
        var side = h("div",
          g("<strong>Bedroom doors at night.</strong> Tap to shut a door.", [{ id: "D", t: "Alex’s" }, { id: "K2", t: "Nia and Theo’s" }, { id: "G", t: "Lou’s" }, { id: "R", t: "Rosa’s" }], function (i) { return p.shut[i]; }, tog(p.shut)),
          g("<strong>Smoke alarms.</strong> You have 7. They’re linked, so when one sounds they all sound.", SPOT.map(function (s) { return { id: s[0], t: s[1] }; }), function (i) { return p.alarm[i]; }, tog(p.alarm, 7)),
          g("<strong>Escape ladders.</strong> You have 2.", [{ id: "D", t: "Alex’s window" }, { id: "K2", t: "Nia and Theo’s window" }, { id: "R", t: "Rosa’s window" }, { id: "G", t: "Lou’s patio door" }], function (i) { return p.ladder[i]; }, tog(p.ladder, 2)),
          g("<strong>Look around the house.</strong> Move anything you want.", [{ id: "sofa", t: "Slide the sofa over" }, { id: "patio", t: "Move the boxes in Lou’s room" }, { id: "window", t: "Move Rosa’s dresser" }], function (i) { return p.clear[i]; }, tog(p.clear)),
          g("<strong>Meeting place.</strong>", MEET, function (i) { return p.meet === i; }, function (i) { p.meet = i; draw(); }));
        body.appendChild(h("div.pl-panel", h("div", art, left), side)); body.appendChild(h("p.pl-actions", go)); draw();
      }
      function run(n, all) {
        SS.clear(body);
        var night = NIGHTS[n], r = fire(p, night), last = Math.ceil(Math.max.apply(null, r.out.map(function (o) { return o.ok ? o.out : o.wake + 40; })) / 10) * 10 + 10, art = SS.svg(""), box = h("div", { "aria-live": "polite" }), timer = null, shown = false;
        function at(v) { art.innerHTML = houseArt(p, night, r, v); if (v >= last && !shown) { shown = true; tell(); } }
        var sl = SS.slider("Time since the fire started", 0, last, 5, 0, function (v) { var m = Math.floor(v / 60), s = v % 60; return m + ":" + (s < 10 ? "0" : "") + s; }, function (v) { stop(); at(v); });
        function stop() { clearInterval(timer); timer = null; play.textContent = "Play it"; }
        var play = SS.btn(SS.reduce ? "Show the result" : "Play it", function () {
          if (SS.reduce) { sl.set(last); at(last); return; }
          if (timer) { stop(); return; } play.textContent = "Pause"; var v = +sl.input.value >= last ? 0 : +sl.input.value;
          timer = setInterval(function () { if (!body.contains(art)) { clearInterval(timer); return; } v += 5; sl.set(v); at(v); if (v >= last) { stop(); play.textContent = "Watch again"; } }, 260);
        });
        function tell() {
          var res = r.out.map(function (o) { return { ok: !!o.ok, t: "<strong>" + o.s.who + ":</strong> " + (o.ok ? "out in " + Math.round(o.out) + " seconds, " + (o.how === "front" ? "by the front door." : o.s.up ? "down the ladder, because the hall was full of smoke." : "by the second way, because the hall was full of smoke.") : "not out. " + o.why + (p.shut[o.s.id] ? " With the door shut and clothes stuffed along the bottom, there’s time to wave a light at the window until the fire crew comes." : " The only choice left is to stay low, get to the window and wave a light until the fire crew comes.")) }; });
          var m = { tree: "Everyone who’s out goes to the oak tree. One count, and the fire crew knows right away who’s missing.", deck: "The deck is attached to the house and out of sight of the fire trucks. Nobody can count heads.", car: "A garage is part of the house, and smoke gets in there too.", text: "Half the phones are still on nightstands. Alex starts back toward the door to look for Theo, who’s standing right behind the hedge." }[p.meet];
          res.push({ ok: r.meet, t: "<strong>Meeting place:</strong> " + m });
          all = all.concat(res); SS.clear(box); box.appendChild(results(res));
          var ring = r.ring < 1e6 ? "The first alarm sounded at " + Math.round(r.ring) + " seconds." : "No alarm ever sounded. People woke up to smoke."; box.insertBefore(h("p", ring + (p.alarm.K ? " The one beside the stove didn’t help: it kept going off during dinner, so someone took the battery out." : "")), box.firstChild);
          box.appendChild(h("p.pl-actions", SS.btn(n < 2 ? "Next night" : "How did the plan do?", function () { if (n < 2) run(n + 1, all); else end(all); })));
        }
        art.style.maxWidth = "400px"; art.style.margin = "0 auto"; body.appendChild(h("p.pl-nodeh", night.name)); body.appendChild(h("p", night.what)); body.appendChild(art); body.appendChild(sl); body.appendChild(h("p.pl-actions", play)); body.appendChild(box); at(0); SS.show(body);
        api._skip = function () { sl.set(last); at(last); };
      }
      function end(all) {
        SS.clear(body); var good = all.filter(function (x) { return x.ok; }).length, bad = all.length - good;
        api.finish(good === all.length ? 1 : good / all.length > 0.7 ? 0.7 : 0.3, 1, h("div",
          h("p", bad ? good + " of " + all.length + " checks went right. Each miss has a fix. Change the plan and try the same three nights again." : "All five people got out on all three nights and met in one place. Notice how little of it was luck: shut doors, alarms in the right spots, a second way out and one tree."),
          bad ? h("ul.pl-checks", all.filter(function (x) { return !x.ok; }).map(function (x) { return h("li.no", { html: x.t }); })) : null,
          h("p", "Now draw your own home. Which bedroom would have failed?"),
          h("p.pl-actions", SS.btn("Change the plan and try again", plan))), bad ? "The plan has " + bad + (bad === 1 ? " weak spot." : " weak spots.") : "Everybody’s out, every time.");
      }
      plan();
      api._x = { p: p, plan: plan, test: function () { return NIGHTS.map(function (n) { var r = fire(p, n); return r.out.filter(function (o) { return o.ok; }).length + (r.meet ? 1 : 0); }); } };
    },
    selftest: function (host, assert, api) {
      function press(re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; assert(b, "button " + re); b.click(); }
      function play() { press(/Test it/); for (var i = 0; i < 3; i++) { api._skip(); press(i < 2 ? /Next night/ : /How did/); } }
      press(/oak tree/); play(); assert(SS.best("ep-escape") < 3, "the starting house should fail"); press(/Change the plan/);
      function tap(set) { set.forEach(function (re) { press(re); }); }
      tap([/^Alex’s$/, /^Nia and Theo’s$/, /^Lou’s$/, /^Rosa’s$/]); 
      var x = api._x; assert(x.test().join() !== "5,5,5", "doors alone are not enough " + x.test());
      tap([/Next to the stove/, /^Alex’s room/, /^Nia and Theo’s room/, /^Lou’s room/, /^Rosa’s room/, /Upstairs hall/, /Alex’s window/, /^Nia and Theo’s window/, /Move the boxes/, /Move Rosa/]);
      assert(x.test().join() !== "5,5,5", "no basement alarm should fail " + x.test()); press(/Basement/); assert(x.test().join() === "5,5,5", "good plan works " + x.test());
      play(); assert(SS.best("ep-escape") === 3, "three stars"); 
    }
  }));

  // ---------- flood: raise the water, choose a road and a time ----------
  var ROADS = {
    creek: { t: "Creek Road", min: 10, at: 6, floods: 5, d: "M70 232L150 214Q190 200 222 172T300 104L380 74", x: 222, y: 172, n: "low bridge" },
    mill: { t: "Mill Bridge", min: 18, at: 9, floods: 9, d: "M70 232L96 150Q110 96 176 92L262 74L380 74", x: 176, y: 92, n: "Mill Bridge" },
    ridge: { t: "Ridge Road", min: 40, at: 99, floods: 99, d: "M70 232L120 282L330 286Q440 270 436 180T380 74", x: 0, y: 0 }
  };
  function clock(m) { var a = 15 * 60 + m, H = Math.floor(a / 60) % 24, M = Math.round(a % 60); return ((H + 11) % 12 + 1) + ":" + (M < 10 ? "0" : "") + M + (H >= 12 ? " PM" : " AM"); }
  function lerp(pts, t) { for (var i = 1; i < pts.length; i++) if (t <= pts[i][0]) return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return pts[pts.length - 1][1]; }
  var STORMS = [
    { name: "The slow flood", start: 0, order: 120, lv: [[0, 2.5], [150, 5], [330, 9], [480, 11]], news: "3:00 PM. Three days of rain have filled the river. The Weather Service has a flood warning: the river should reach the low bridge on Creek Road <strong>between 5:00 and 6:30 PM</strong> and Mill Bridge late tonight. Officials may order your street to evacuate around 5:00. When everyone leaves at once, every trip takes twice as long.", jobs: ["kit", "van", "up", "sand"] },
    { name: "The fast one", start: 0, order: 999, lv: [[0, 2], [75, 2.4], [105, 6], [135, 10], [480, 12]], news: "3:00 PM. It’s barely raining here, but a big storm is parked over the hills upstream. The Weather Service has a flash flood <strong>watch</strong>: creeks could rise several feet in under an hour, any time after 4:00 PM.", jobs: ["kit", "van", "up", "sand"] },
    { name: "Too late to drive", start: 660, order: 999, lv: [[0, 9.5], [660, 9.5], [900, 11.5]], news: "2:00 AM. You wake up to a warning on your phone and the sound of water. The street is a moving brown river, already up to the car’s doors. Your house has two floors. Water is just reaching the front step, and it’s rising slowly.", jobs: ["call", "kitup", "car", "wade"] }];
  var JOBS = {
    kit: { t: "Load the go bags and medicine", min: 10 }, van: { t: "Help Fran next door pack and get in the car", min: 20 }, up: { t: "Carry furniture and the TV upstairs", min: 60 }, sand: { t: "Drive to the store for sandbags", min: 45 },
    call: { t: "Call 911 and say how many people are here", min: 5 }, kitup: { t: "Carry the go bags, water and lights upstairs", min: 5 }, car: { t: "Move the car to higher ground", min: 10 }, wade: { t: "Wade next door to check the neighbor’s pump", min: 15 }
  };
  function trip(S, road, leave, jobs) {
    // returns what happens; the family always turns around at moving water
    var busy = jobs.reduce(function (a, j) { return a + JOBS[j].min; }, 0), go = Math.max(leave, S.start + busy), o = { go: go, late: go > leave, busy: busy };
    if (road === "stay") { o.stay = true; o.level = lerp(S.lv, S.start + 240); return o; }
    var r = ROADS[road], slow = go >= S.order ? 2 : 1; o.cross = go + r.min * slow / 2; o.arrive = go + r.min * slow; o.level = lerp(S.lv, o.cross); o.deep = r.floods > 50 ? 0 : Math.max(0, o.level - r.floods);
    if (S.start > 600) { o.stuck = true; return o; }
    if (o.deep > 0) { // turned back: only Ridge Road is left
      o.turned = true; o.go2 = o.cross + r.min * slow / 2; var s2 = o.go2 >= S.order ? 2 : 1; o.arrive = o.go2 + ROADS.ridge.min * s2;
      if (lerp(S.lv, o.go2) > 10) o.stuck = true;
    } else if (road === "ridge" && lerp(S.lv, go) > 10) o.stuck = true;
    return o;
  }
  function mapArt(lv, road, car) {
    var w = SS.clamp(8 + (lv - 2) * 6.5, 8, 74), s = '<rect width="480" height="320" fill="#DDE8CF"/><path d="M0 300Q120 250 240 262T480 300V320H0z" fill="#C6D6AE"/><path d="M330 320Q400 210 480 190V320z" fill="#B7CB9C"/><path d="M360 320Q420 250 480 236V320z" fill="#A6BD8A"/>', riv = "M120 -10Q150 60 196 108T250 210T230 330", k;
    s += '<path d="' + riv + '" fill="none" stroke="#8DB9D8" stroke-width="' + N(w + 10) + '" opacity=".55"/><path d="' + riv + '" fill="none" stroke="#5B93BF" stroke-width="' + N(w) + '"/>';
    for (k in ROADS) s += '<path d="' + ROADS[k].d + '" fill="none" stroke="' + (road === k ? "#1B1F1D" : "#8A8F86") + '" stroke-width="' + (road === k ? 11 : 9) + '" stroke-linecap="round"/><path d="' + ROADS[k].d + '" fill="none" stroke="' + (road === k ? "#F2B632" : "#F7F5EF") + '" stroke-width="' + (road === k ? 5 : 3) + '" stroke-dasharray="' + (road === k ? "0" : "7 6") + '"/>';
    ["creek", "mill"].forEach(function (q) { var R = ROADS[q], cov = lv >= R.floods; s += '<circle cx="' + R.x + '" cy="' + R.y + '" r="' + (cov ? 17 : 11) + '" fill="' + (cov ? "#5B93BF" : "#F7F5EF") + '" stroke="' + (cov ? "#17406B" : "#33404A") + '" stroke-width="3"/>' + (cov ? '<path d="M' + (R.x - 8) + ' ' + (R.y - 8) + 'l16 16m0-16l-16 16" stroke="#FFFFFF" stroke-width="4"/>' : ""); });
    s += '<path d="M212 276h64M212 298h64M222 298v10M266 298v10" stroke="#33404A" stroke-width="4"/>';
    function tag(x, y, t, a) { var W = t.length * 7.300 + 12; return '<rect x="' + (a === "end" ? x - W : x) + '" y="' + (y - 16) + '" width="' + W + '" height="22" rx="6" fill="#FFFFFF" opacity=".9"/>' + T(a === "end" ? x - 6 : x + 6, y, t, { a: a || "start", b: 1 }); }
    s += tag(250, 178, "Creek Road") + tag(182, 60, "Mill Bridge") + tag(262, 312, "Ridge Road");
    // home, shelter
    s += '<rect x="42" y="222" width="38" height="30" fill="#E9C99A" stroke="#7D5F2E" stroke-width="2.500"/><path d="M36 224l25-22 25 22z" fill="#B4531A" stroke="#7D3A12" stroke-width="2.500"/><rect x="56" y="234" width="10" height="18" fill="#7D3A12"/>' + tag(28, 274, "Home");
    s += '<rect x="368" y="42" width="78" height="38" fill="#F7F5EF" stroke="#33404A" stroke-width="2.500"/><path d="M398 80V60h18v20" fill="#3E7CB1"/><path d="M376 52h14v10h-14zM424 52h14v10h-14z" fill="#9CC3DE"/><path d="M407 42V18h20l-5 6 5 6h-20" fill="#1E7145" stroke="#1B1F1D" stroke-width="2"/>' + tag(470, 104, "School shelter", "end");
    if (car) s += '<g transform="translate(' + car[0] + ' ' + car[1] + ')"><rect x="-15" y="-13" width="30" height="16" rx="6" fill="#A6321C" stroke="#1B1F1D" stroke-width="2"/><rect x="-8" y="-20" width="17" height="9" rx="4" fill="#DCEBF5" stroke="#1B1F1D" stroke-width="2"/><circle cx="-8" cy="4" r="5" fill="#1B1F1D"/><circle cx="8" cy="4" r="5" fill="#1B1F1D"/></g>';
    s += '<g transform="translate(10 10)"><rect width="92" height="62" rx="8" fill="#FFFFFF" stroke="#33404A" stroke-width="2"/>' + T(8, 20, "River gauge", { s: 13 }) + T(8, 48, N(lv) + " ft", { s: 22, b: 1 }) + '</g>';
    return svg(480, 320, s);
  }
  /* close-up: how deep is the water on the road? depth in feet */
  function deepArt(d) {
    var y = 150 - Math.min(d, 4) * 24, s = '<rect width="480" height="190" fill="#DCEBF5"/><rect y="150" width="480" height="40" fill="#5C6368"/><path d="M0 170h480" stroke="#F2B632" stroke-width="4" stroke-dasharray="26 18"/>';
    s += '<g stroke="#1B1F1D" stroke-width="3"><path d="M150 128q2-24 26-26l22-34q6-8 18-8h70q12 0 20 9l28 33q28 2 30 26z" fill="#A6321C"/><path d="M206 100l16-24q4-5 10-5h22v29zM264 71h20q8 0 13 6l19 23h-52z" fill="#DCEBF5"/><circle cx="196" cy="130" r="20" fill="#33404A"/><circle cx="326" cy="130" r="20" fill="#33404A"/></g><circle cx="196" cy="130" r="8" fill="#C9D0D4"/><circle cx="326" cy="130" r="8" fill="#C9D0D4"/>';
    s += person(86, 150, "#C98F62", "#1F4D3A", 3.1);
    [[.5, "6 in"], [1, "12 in"], [2, "24 in"]].forEach(function (m) { var Y = 150 - m[0] * 24; s += '<path d="M' + (m[0] < 1 ? 384 : 404) + ' ' + Y + 'h20" stroke="#1B1F1D" stroke-width="3"/>' + (m[0] < 1 ? T(380, Y + 5, m[1], { b: 1, a: "end" }) : T(430, Y + 5, m[1], { b: 1 })); }); s += '<path d="M404 150V86" stroke="#1B1F1D" stroke-width="3"/>';
    if (d > 0) s += '<rect y="' + N(y) + '" width="480" height="' + N(190 - y) + '" fill="#4E88B5" opacity=".62"/><path d="M0 ' + N(y) + 'q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#17406B" stroke-width="3"/>';
    return svg(480, 190, s);
  }
  SS.add("ep-flood", SS.custom({
    title: "When do we go?", kind: "Plan the evacuation",
    intro: "Three storms on the same river. Read the forecast, choose what to do before you leave, pick a road, and set a time. Then watch the water.",
    note: "The town, times and river levels are made up. The danger isn’t: the National Weather Service says 6 inches of fast-moving water can knock over an adult and 12 inches can carry away many cars. It’s never safe to drive or walk through floodwater.",
    mount: function (body, api) {
      var n = 0, pts = 0, max = 0, dots = SS.dots(3);
      body.appendChild(dots); var stage = h("div.pl-stage", { tabindex: "-1" }); body.appendChild(stage);
      function round() {
        SS.clear(stage); dots.now(n);
        var S = STORMS[n], night = S.start > 0, st = { road: null, leave: S.start, jobs: {} }, art = SS.svg(""), sum = h("p.pl-count", { "aria-live": "polite" }), go = SS.btn("Do it", act);
        function jobs() { return S.jobs.filter(function (j) { return st.jobs[j]; }); }
        function draw() {
          var b = jobs().reduce(function (a, j) { return a + JOBS[j].min; }, 0), ready = S.start + b, t = Math.max(st.leave, ready);
          art.innerHTML = mapArt(lerp(S.lv, S.start), st.road, [70, 226]);
          sum.textContent = st.road === "stay" ? "Stay in the house. Jobs take " + b + " minutes." : "Jobs take " + b + " minutes, so you can’t leave before " + clock(ready) + "." + (st.road ? " You’d pull out at " + clock(t) + "." : " Pick a road."); go.disabled = !st.road;
        }
        var rd = chips("<strong>How will you go?</strong>", [{ id: "creek", t: "Creek Road, 10 min" }, { id: "mill", t: "Mill Bridge, 18 min" }, { id: "ridge", t: "Ridge Road, 40 min" }, { id: "stay", t: night ? "Don’t go. Move upstairs" : "Ride it out upstairs" }], function (i) { return st.road === i; }, function (i) { st.road = i; draw(); });
        var jb = chips("<strong>What will you do first?</strong>", S.jobs.map(function (j) { return { id: j, t: JOBS[j].t + " (" + JOBS[j].min + " min)" }; }), function (i) { return st.jobs[i]; }, function (i) { st.jobs[i] = !st.jobs[i]; draw(); });
        var tm = SS.slider("Leave at", S.start, S.start + (night ? 60 : 300), 15, S.start, clock, function (v) { st.leave = v; draw(); });
        stage.appendChild(h("p.pl-nodeh", "Storm " + (n + 1) + ": " + S.name)); stage.appendChild(h("p.pl-story", { html: S.news }));
        stage.appendChild(h("div.pl-panel", h("div", art, sum), h("div", jb, rd, tm))); stage.appendChild(h("p.pl-actions", go)); draw();
        api._x = { set: function (road, leave, js) { st.road = road; st.leave = leave; st.jobs = {}; js.forEach(function (j) { st.jobs[j] = true; }); draw(); act(); } };
        function act() {
          var J = jobs(), o = trip(S, st.road, st.leave, J), L = [], has = function (j) { return J.indexOf(j) >= 0; };
          SS.clear(stage); stage.appendChild(h("p.pl-nodeh", "Storm " + (n + 1) + ": what happened"));
          var lvEnd = o.stay ? o.level : lerp(S.lv, o.cross), R = ROADS[st.road], pos = o.stay || o.stuck && night ? [70, 226] : o.turned ? [R.x - 34, R.y + 22] : [394, 100];
          stage.appendChild(SS.svg(mapArt(lvEnd, st.road, pos)));
          if (!o.stay && !night && st.road !== "ridge") { stage.appendChild(h("p.pl-how", "The road at the bridge when you get there, " + clock(o.cross) + ":")); stage.appendChild(SS.svg(deepArt(o.deep))); }
          if (night) {
            if (o.stay) L.push({ ok: true, t: "<strong>You stay out of the water.</strong> The street is moving water and you can’t see the road under it. Upstairs, with a light at the window, is the safest place you can reach." });
            else L.push({ ok: false, t: "<strong>The car never gets out of the driveway.</strong> The water is above the door sills and moving, and the engine quits. You climb back to the house soaked. In real life, this is where people are swept away." });
            if (o.stay) { L.push({ ok: has("call"), t: has("call") ? "<strong>Rescuers know where you are</strong> and how many people to bring life jackets for." : "<strong>Nobody knows you’re trapped.</strong> A call to 911 takes a minute, and the phone might not work later." }); L.push({ ok: has("kitup"), t: has("kitup") ? "<strong>You have water, lights and medicine upstairs</strong> for the six hours until a boat arrives." : "<strong>The go bags are floating in the hall.</strong> It’s a long, dark, thirsty night." }); }
            else L.push({ ok: false, t: "<strong>You used up the time you had</strong> to call for help and carry supplies upstairs." });
            if (has("car") || has("wade")) L.push({ ok: false, t: "<strong>Someone went out into the water.</strong> A car or a pump can be replaced. Fast water only 6 inches deep can knock an adult down." }); else L.push({ ok: true, t: "<strong>Nobody went outside</strong> for the car or the pump." });
          } else {
            if (o.stay) L.push({ ok: false, t: "<strong>You’re stuck in a flooded house.</strong> The river reached " + N(o.level) + " feet, the power is off, and a boat crew has to come for you. You had time to leave." });
            else if (o.stuck) L.push({ ok: false, t: "<strong>Water covers your own street before you can get away.</strong> Every road out started right there." });
            else if (o.turned) L.push({ ok: false, t: "<strong>Turn around, don’t drown.</strong> At " + clock(o.cross) + " there’s about " + (o.deep >= 1 ? N(o.deep) + " feet" : Math.max(1, Math.round(o.deep * 12)) + " inches") + " of water over the road. You turn back, take Ridge Road, and get there at " + clock(o.arrive) + ", tired and rattled." });
            else L.push({ ok: true, t: "<strong>Dry road all the way.</strong> You reach the school at " + clock(o.arrive) + "." + (st.road === "ridge" ? " The long road crosses on a high bridge, far above the water." : "") });
            if (!o.stay && !o.stuck && !o.turned) {
              var margin = st.road === "ridge" ? 99 : (function () { var t = o.cross; while (lerp(S.lv, t) < R.floods && t < o.cross + 100) t += 5; return t - o.cross; })();
              L.push({ ok: margin >= 45, t: margin >= 45 ? "<strong>You left room for surprises.</strong> A flat tire or a lost cat wouldn’t have trapped you." : "<strong>That was close.</strong> The bridge went under about " + margin + " minutes after you crossed. The forecast could easily have been off by that much." });
            } else L.push({ ok: false, t: "<strong>No room for surprises.</strong> The plan needed the river to wait for you." });
            L.push({ ok: has("kit"), t: has("kit") ? "<strong>Medicine and go bags are in the car.</strong>" : "<strong>The medicine is still on the kitchen counter.</strong> Ten minutes would have fixed that." });
            var saved = has("van") && !o.stay && !o.stuck; L.push({ ok: saved, t: saved ? "<strong>Fran is with you.</strong> Fran doesn’t drive, and no one else had asked." : has("van") ? "<strong>Fran is packed,</strong> but the plan didn’t get Fran out." : "<strong>Fran is still at home.</strong> Fran doesn’t drive. A deputy has to go back to that house." });
            if (has("up")) L.push({ ok: null, t: "" }); L = L.filter(function (x) { return x.t; });
          }
          stage.appendChild(results(L)); var g = L.filter(function (x) { return x.ok; }).length; pts += g; max += L.length; dots.mark(n, g === L.length);
          if (has("up") && !night) stage.appendChild(h("p", "An hour went to moving furniture. Sometimes there’s time for that. When there isn’t, leave it."));
          var nb = SS.btn(n < 2 ? "Next storm" : "See how you did", function () { n++; if (n < 3) { round(); stage.focus({ preventScroll: true }); } else end(); }); stage.appendChild(h("p.pl-actions", nb));
          api._next = function () { nb.click(); };
        }
      }
      function end() { SS.clear(body); api.finish(pts, max, h("div", h("p", pts + " of " + max + " checks went well."), h("p", "Same river, three different answers. Leaving early on the long road is boring, and boring is the goal. Once water is over the road, the answer changes to going up and calling for help.")), pts === max ? "Out early, or up high." : pts / max > .7 ? "Mostly dry." : "The river set the schedule this time.", true); }
      round();
    },
    selftest: function (host, assert, api) {
      function go(a) { a.forEach(function (x) { api._x.set.apply(null, x); api._next(); }); }
      go([["creek", 150, ["up"]], ["creek", 100, ["up", "kit"]], ["ridge", 660, ["car"]]]); assert(SS.best("ep-flood") === 1, "late plan gets one star, got " + SS.best("ep-flood")); api.restart();
      go([["ridge", 0, ["kit", "van"]], ["ridge", 0, ["kit", "van"]], ["stay", 660, ["call", "kitup"]]]); assert(SS.best("ep-flood") === 3, "early plan gets three stars"); api.restart();
      go([["mill", 60, ["kit", "van"]], ["creek", 0, ["kit", "van"]], ["stay", 660, ["call", "kitup"]]]); assert(/6 of|12 of 12/.test(host.textContent), "other plans work too " + host.textContent.slice(0, 200));
    }
  }));

  // ---------- 6a: ground-to-air signal ----------
  var FIELD = [
    { name: "The snowy meadow", bg: "#EEF3F6", tex: "snow", who: "A cross-country skier in your group has a hurt ankle and can’t walk. It’s 1 PM and the sun is low in the winter sky. Two hours of daylight are left before the clouds come in.", want: "X", time: 120, mats: [
      { id: "pine", t: "Dark pine boughs", c: "#24452F", k: 0.98, cost: 1.1, raised: true }, { id: "tarp", t: "White tent fly", c: "#F7F7F3", k: 0.1, cost: .5, raised: false }, { id: "tramp", t: "A trench stamped in the snow", c: "#A9BDCB", k: 0.5, cost: .7, raised: true }] },
    { name: "The dark green clearing", bg: "#3E6B44", tex: "grass", who: "Nobody is hurt, but the bridge is out and your patrol can’t get back. A search plane is working the next valley.", want: "V", time: 90, mats: [
      { id: "logs", t: "Brown branches", c: "#6B5236", k: 0.15, cost: 1.4, raised: true }, { id: "orange", t: "Orange tarps cut in strips", c: "#F08A2E", k: 0.95, cost: .7, raised: false }, { id: "jackets", t: "Green rain jackets", c: "#4E7F55", k: 0.2, cost: .4, raised: false }] },
    { name: "The gray gravel bar", bg: "#A7A8A2", tex: "rock", who: "A raft tipped over and a friend has a deep cut on the leg. You’re on a wide river bar with gray gravel, piles of rock and driftwood.", want: "X", time: 100, mats: [
      { id: "rocks", t: "Gray rocks in a row", c: "#8B8C87", k: 0.2, cost: 1.6, raised: true }, { id: "rafts", t: "Yellow raft and life jackets", c: "#F2C11F", k: 0.85, cost: .6, raised: false }, { id: "wet", t: "Black mud, dug and spread", c: "#2F2B28", k: 0.95, cost: 1.2, raised: false }] }];
  var MSG = { V: { t: "V", n: 1, strokes: [[0, 0, .5, 1], [1, 0, .5, 1]] }, X: { t: "X", n: 1, strokes: [[0, 0, 1, 1], [1, 0, 0, 1]] }, N: { t: "N", n: 1, strokes: [[0, 1, 0, 0], [0, 0, 1, 1], [1, 1, 1, 0]] }, SOS: { t: "SOS", n: 3, strokes: [[1, 0, .2, 0], [.2, 0, .2, .5], [.2, .5, 1, .5], [1, .5, 1, 1], [1, 1, .2, 1], [1.5, 0, 2.3, 0], [2.3, 0, 2.3, 1], [2.3, 1, 1.5, 1], [1.5, 1, 1.5, 0], [3.6, 0, 2.8, 0], [2.8, 0, 2.8, .5], [2.8, .5, 3.6, .5], [3.6, .5, 3.6, 1], [3.6, 1, 2.8, 1]] } };
  function signalScore(F, s) {
    var m = F.mats.filter(function (x) { return x.id === s.mat; })[0] || null; if (!m || !s.msg) return { time: 0, alt: 0 };
    var contrast = Math.min(1, m.k + (m.raised && s.spot !== "shade" ? .12 : 0)), ratio = s.high / s.wide, shape = ratio > 12 ? .45 : ratio > 8.5 ? .75 : ratio < 3 ? .45 : ratio < 4 ? .75 : 1;
    var strokes = s.msg === "SOS" ? 5.6 : s.msg === "N" ? 3 : 2, time = Math.round(s.high * s.wide * strokes * m.cost / 1.15 + 8), alt = s.high * contrast * shape * (s.msg === "SOS" ? 1.02 : 1) * 118;
    if (s.spot === "shade") alt *= .2; if (s.spot === "slope") alt *= .6;
    return { time: time, alt: Math.round(alt / 50) * 50, contrast: contrast, shape: shape, m: m };
  }
  function airArt(F, s, alt) {
    // looking straight down from alt feet
    var ppf = 3400 / alt, rnd = 7, k = "", i; function R() { rnd = (rnd * 73 + 41) % 997; return rnd / 997; }
    var g = '<rect width="400" height="300" fill="' + F.bg + '"/>', near = SS.clamp(ppf / 6.4, .22, 2.4);
    for (i = 0; i < 46; i++) { var x = 200 + (R() - .5) * 1100 * near, y = 150 + (R() - .5) * 900 * near; if (x < -40 || x > 440 || y < -40 || y > 340) continue; var q = N((4 + R() * 9) * near);
      g += F.tex === "snow" ? '<ellipse cx="' + N(x) + '" cy="' + N(y) + '" rx="' + q * 2 + '" ry="' + q * .8 + '" fill="#DCE6EC"/>' : F.tex === "grass" ? '<ellipse cx="' + N(x) + '" cy="' + N(y) + '" rx="' + q * 1.6 + '" ry="' + q + '" fill="' + (i % 2 ? "#477A4D" : "#355E3B") + '"/>' : '<ellipse cx="' + N(x) + '" cy="' + N(y) + '" rx="' + q + '" ry="' + q * .7 + '" fill="' + (i % 2 ? "#B7B8B2" : "#94958F") + '"/>'; }
    // tree line that closes in from the edges
    for (i = 0; i < 238; i++) { var ring = Math.floor(i / 34), a = (i % 34 + ring / 2) / 34 * 6.283, rr = (190 + ring * 34 + ring * ring * 5) * near + R() * 26 * near, tx = 200 + Math.cos(a) * rr * 1.35, ty = 150 + Math.sin(a) * rr; if (tx < -60 || tx > 460 || ty < -60 || ty > 360) continue; var c0 = N((17 + ring * 3 + R() * 9) * near); g += '<circle cx="' + N(tx + 4 * near) + '" cy="' + N(ty + 5 * near) + '" r="' + c0 + '" fill="#1B2B20" opacity=".35"/><circle cx="' + N(tx) + '" cy="' + N(ty) + '" r="' + c0 + '" fill="#2F5A3C" stroke="#1F4030" stroke-width="' + N(1.5 * near) + '"/>'; }
    var sc = signalScore(F, s);
    if (sc.m) {
      var M = MSG[s.msg], W = s.msg === "SOS" ? 3.8 : 1, H = s.high * ppf, w = s.high * .78 * ppf, sw = Math.max(.6, s.wide * ppf), ox = 200 - w * W / 2, oy = 150 - H / 2, d = "", sh = "", op = s.spot === "shade" ? .35 : 1;
      M.strokes.forEach(function (z) { d += 'M' + N(ox + z[0] * w) + ' ' + N(oy + z[1] * H) + 'L' + N(ox + z[2] * w) + ' ' + N(oy + z[3] * H); });
      if (sc.m.raised) sh = '<path transform="translate(' + N(ppf * .9) + ' ' + N(ppf * .9) + ')" d="' + d + '" stroke="#1B1F1D" stroke-width="' + N(sw) + '" opacity=".4" fill="none"/>';
      g += '<g opacity="' + op + '"' + (s.spot === "slope" ? ' transform="translate(200 150) skewX(28) scale(.7 .8) translate(-200 -150)"' : "") + '>' + sh + '<path d="' + d + '" stroke="' + sc.m.c + '" stroke-width="' + N(sw) + '" fill="none"/></g>';
      if (s.spot === "shade") for (i = 0; i < 9; i++) g += '<circle cx="' + N(200 + (R() - .5) * w * W * 1.3) + '" cy="' + N(150 + (R() - .5) * H * 1.3) + '" r="' + N(5.5 * ppf) + '" fill="#2F5A3C" stroke="#1F4030" stroke-width="1.500" opacity=".88"/>';
    }
    return svg(400, 300, g + '<rect x="8" y="8" width="160" height="28" rx="8" fill="#FFFFFF" opacity=".92"/>' + T(16, 27, "Seen from " + alt + " ft", { b: 1 }));
  }
  SS.add("ep-signal", SS.custom({
    title: "Seen from the sky", kind: "Simulation",
    intro: "Build a ground signal that a pilot or a drone operator can read. Choose the message, the material, the size and the spot, then climb and see how high up it still works.",
    note: "The heights and minutes are made up for the game. The advice is real: the FAA says to make signals at least 10 feet high, with as much color contrast as you can get. Its survival booklet suggests 18 feet high and 3 feet wide. Not sure of a letter? SOS always works.",
    mount: function (body, api) {
      var n = 0, pts = 0, dots = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" }); body.appendChild(dots); body.appendChild(stage);
      function round() {
        SS.clear(stage); dots.now(n);
        var F = FIELD[n], s = { msg: null, mat: null, high: 6, wide: 1, spot: "open" }, art = SS.svg(""), info = h("p.pl-count", { "aria-live": "polite" }), alt = 400, fb = h("div", { "aria-live": "polite" });
        function draw() {
          var r = signalScore(F, s); art.innerHTML = airArt(F, s, alt);
          info.textContent = !s.msg || !s.mat ? "Pick a message and a material." : "Building this takes " + r.time + " of your " + F.time + " minutes." + (r.time > F.time ? " That’s too long. Make it smaller or use something quicker." : ""); go.disabled = !s.msg || !s.mat || r.time > F.time;
        }
        var ms = chips("<strong>Message</strong>", [{ id: "V", t: "V: need help" }, { id: "X", t: "X: need medical help" }, { id: "N", t: "N: no" }, { id: "SOS", t: "SOS" }], function (i) { return s.msg === i; }, function (i) { s.msg = i; draw(); });
        var mt = chips("<strong>Material</strong>", F.mats.map(function (m) { return { id: m.id, t: m.t }; }), function (i) { return s.mat === i; }, function (i) { s.mat = i; draw(); });
        var sp = chips("<strong>Place</strong>", [{ id: "shade", t: "Under the trees, near camp" }, { id: "slope", t: "On a steep slope" }, { id: "open", t: "Flat ground in the open" }], function (i) { return s.spot === i; }, function (i) { s.spot = i; draw(); });
        var go = SS.btn("Call it done", function () {
          var r = signalScore(F, s), okMsg = s.msg === F.want || s.msg === "SOS", L = [], got = 0;
          L.push({ ok: okMsg, t: okMsg ? s.msg === "SOS" ? "<strong>SOS</strong> works anywhere. It takes longer to build than one letter." : "<strong>" + s.msg + "</strong> says exactly what you need." : "<strong>" + s.msg + " was the wrong message.</strong> " + (F.want === "X" ? "Someone is hurt, and X tells the crew to bring medical help." : "X means a medical emergency and N means no. Nobody is hurt, so V, need help, fits.") });
          L.push({ ok: r.contrast >= .8, t: r.contrast >= .8 ? "<strong>Great contrast.</strong> It jumps out from the ground." : "<strong>It blends in.</strong> The " + r.m.t.toLowerCase() + " and the ground are nearly the same shade from the air." });
          L.push({ ok: r.shape === 1, t: r.shape === 1 ? "<strong>Good shape.</strong> The strokes are about a sixth as wide as the letter is tall." : s.high / s.wide > 8 ? "<strong>The lines are too thin.</strong> From high up they fade away before the letter does." : "<strong>The lines are too fat.</strong> The letter closes up into a blob." });
          L.push({ ok: r.alt >= 1500, t: "<strong>You can read it from " + r.alt + " feet up.</strong> " + (r.alt >= 1500 ? "A search plane passing over will catch it." : r.alt >= 800 ? "A drone or a low helicopter would see it. A plane might not." : "Only something flying right over you would see it.") + (s.spot === "shade" ? " The branches hide most of it." : s.spot === "slope" ? " The slope squashes the letter when it’s seen from above." : "") });
          got = L.filter(function (x) { return x.ok; }).length; pts += got; dots.mark(n, got === 4); alt = Math.max(300, Math.min(2500, r.alt)); art.innerHTML = airArt(F, s, alt); up.set(alt);
          ctl.hidden = true; go.parentNode.remove(); fb.appendChild(results(L)); var nb = SS.btn(n < 2 ? "Next place" : "See how you did", function () { n++; if (n < 3) { round(); stage.focus({ preventScroll: true }); } else end(); }); fb.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true }); api._next = function () { nb.click(); };
        });
        var up = SS.slider("Look down from", 200, 2500, 100, alt, function (v) { return v + " ft"; }, function (v) { alt = v; art.innerHTML = airArt(F, s, alt); });
        var ctl = h("div", ms, mt, SS.slider("Letter height", 3, 24, 1, s.high, function (v) { return v + " ft"; }, function (v) { s.high = v; draw(); }), SS.slider("Stroke width", .5, 6, .5, s.wide, function (v) { return v + " ft"; }, function (v) { s.wide = v; draw(); }), sp);
        stage.appendChild(h("p.pl-nodeh", F.name)); stage.appendChild(h("p.pl-story", F.who)); stage.appendChild(h("div.pl-panel", h("div", art, up, info), ctl)); stage.appendChild(h("p.pl-actions", go)); stage.appendChild(fb); draw();
        api._x = { play: function (o) { for (var k in o) s[k] = o[k]; draw(); if (go.disabled) return false; go.click(); return true; }, calc: function (o) { return signalScore(F, o); } };
      }
      function end() { SS.clear(body); api.finish(pts, 12, h("p", "You got " + pts + " of 12. Big, plain, high-contrast letters on flat open ground win every time. A raised signal also throws a shadow, which helps when the sun is low."), pts === 12 ? "They see you!" : pts > 8 ? "Seen, on the second pass." : "The plane flew right by.", true); }
      round();
    },
    selftest: function (host, assert, api) {
      function go(list) { list.forEach(function (o) { assert(api._x.play(o), "over time " + JSON.stringify(o) + JSON.stringify(api._x.calc(o))); api._next(); }); }
      go([{ msg: "V", mat: "tarp", high: 6, wide: 1, spot: "shade" }, { msg: "V", mat: "jackets", high: 10, wide: .5, spot: "open" }, { msg: "N", mat: "rocks", high: 6, wide: 3, spot: "slope" }]); assert(SS.best("ep-signal") === 1, "poor signals"); api.restart();
      go([{ msg: "X", mat: "pine", high: 15, wide: 2.5, spot: "open" }, { msg: "V", mat: "orange", high: 18, wide: 3, spot: "open" }, { msg: "X", mat: "wet", high: 15, wide: 2.5, spot: "open" }]); assert(SS.best("ep-signal") === 3, "good signals " + host.textContent.slice(0, 300));
    }
  }));

  // ---------- 9b: mobilization call tree ----------
  var DRILLS = [
    { name: "Drill 1: Saturday, 9:00 AM", off: [2, 9, 17], text: "The emergency management office asks for Scouts to hand out bottled water. Three families don’t pick up." },
    { name: "Drill 2: Tuesday, 6:30 PM", off: [1, 6, 14, 20], text: "A shelter is opening at the school. It’s dinner time, and one of your first callers is at band practice." },
    { name: "Drill 3: Sunday, 7:15 AM", off: [3, 4, 11, 12, 22], text: "Wind took down trees overnight. Half the troop is asleep with phones on silent." }];
  function tree(o, off) {
    // 24 families in calling order. Returns the minute each is reached (Infinity = missed) and when the leader knows the final count.
    var F = 24, at = [], par = [], i, k = o.fan, per = 2, gone = function (j) { return off.indexOf(j) >= 0; };
    for (i = 0; i <= F; i++) { at[i] = Infinity; par[i] = i ? Math.floor((i - 1) / k) : -1; }
    if (o.how === "text") { for (i = 1; i <= F; i++) at[i] = gone(i) || i % 3 === 0 ? Infinity : 1; return { at: at, par: par, reached: at.filter(function (x) { return x < 1e6; }).length, end: 1, know: Infinity, flat: true }; }
    at[0] = 0; var quiet = {};
    (function run() {
      var q = [{ who: 0, t: 0 }];
      while (q.length) {
        q.sort(function (a, b) { return a.t - b.t; }); var c = q.shift(), t = c.t, list = []; for (i = 1; i <= F; i++) if (par[i] === c.who) list.push(i);
        while (list.length) {
          var x = list.shift(); t += per;
          if (!gone(x)) { at[x] = t; q.push({ who: x, t: t }); }
          else if (o.miss === "skip") { quiet[x] = true; for (i = 1; i <= F; i++) if (par[i] === x) list.push(i); }
          else if (o.miss === "wait") { t += 20; at[x] = t; q.push({ who: x, t: t }); }
          else quiet[x] = true;
        }
      }
    })();
    var got = at.slice(1).filter(function (x) { return x < 1e6; }), end = got.length ? Math.max.apply(null, got) : 0, depth = 0; for (i = F; i > 0; i = par[i]) depth++;
    return { at: at, par: par, reached: got.length, end: end, know: o.back ? end + depth * 2 : Infinity, quiet: quiet };
  }
  function treeArt(o, r, off, now) {
    var small = 15, P = [[240, 30]], lev = [[0]], i, s = '<rect width="480" height="330" fill="#F7F5EF"/>';
    if (r.flat) { for (i = 1; i <= 24; i++) P[i] = [35 + ((i - 1) % 8) * 58.500, 130 + Math.floor((i - 1) / 8) * 74]; }
    else {
      var d = [0], rows = [], chain = false; for (i = 1; i <= 24; i++) { d[i] = d[r.par[i]] + 1; (lev[d[i]] = lev[d[i]] || []).push(i); }
      lev.slice(1).forEach(function (L) { for (var a = 0; a < L.length; a += 18) rows.push(L.slice(a, a + 18)); });
      if (rows.length > 6) { chain = true; for (i = 1; i <= 24; i++) P[i] = [35 + ((i - 1) % 8) * 58.500, 118 + Math.floor((i - 1) / 8) * 74]; }
      else rows.forEach(function (L, y) {
        var g = Math.min(58, 480 / L.length), kids = {}, xs; L.forEach(function (n) { (kids[r.par[n]] = kids[r.par[n]] || []).push(n); });
        xs = L.map(function (n) { var K = kids[r.par[n]], pa = r.par[n]; return pa === 0 ? 480 * (K.indexOf(n) + .5) / K.length : P[pa][0] + (K.indexOf(n) - (K.length - 1) / 2) * Math.min(34, g); });
        xs.forEach(function (x, m) { xs[m] = Math.max(x, m ? xs[m - 1] + Math.min(30, g) : g / 2); }); for (var m = xs.length - 1, lim = 480 - g / 2; m >= 0; m--) { if (xs[m] > lim) xs[m] = lim; lim = xs[m] - Math.min(30, g); }
        L.forEach(function (n, m2) { P[n] = [xs[m2], 34 + Math.min(80, 270 / rows.length) * (y + 1)]; if (g < 31) small = Math.min(small, g / 2 - .5); });
      });
    }
    for (i = 1; i <= 24; i++) { var a = P[r.par[i]], b = P[i], hit = r.at[i] <= now; if (!r.flat) s += '<path d="M' + N(a[0]) + ' ' + N(a[1]) + 'L' + N(b[0]) + ' ' + N(b[1]) + '" stroke="' + (hit ? "#1E7145" : "#B9BFC2") + '" stroke-width="' + (hit ? 3 : 1.500) + '"/>'; }
    for (i = 0; i <= 24; i++) { var q = P[i], ok = r.at[i] <= now, miss = i && off.indexOf(i) >= 0 && (now >= r.end || (r.quiet && r.quiet[i] && now > 0)) && !ok, lost = i && !ok && now >= r.end;
      s += '<circle cx="' + N(q[0]) + '" cy="' + N(q[1]) + '" r="' + (i ? N(small) : 16) + '" fill="' + (i === 0 ? "#17406B" : ok ? "#D5EBDD" : lost || miss ? "#FBE0D8" : "#FFFFFF") + '" stroke="' + (i === 0 ? "#0E2A47" : ok ? "#1E7145" : lost || miss ? "#A6321C" : "#7B868C") + '" stroke-width="2.500"/>' + (i && ok ? '<path d="M' + N(q[0] - 6) + ' ' + N(q[1]) + 'l4.500 5 8-10" fill="none" stroke="#12512F" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>' : lost || miss ? '<path d="M' + N(q[0] - 5) + ' ' + N(q[1] - 5) + 'l10 10m0-10l-10 10" stroke="#8A2413" stroke-width="3.200" stroke-linecap="round"/>' : T(N(q[0]), N(q[1]) + 5, i === 0 ? "You" : i, { a: "middle", b: 1, s: i === 0 ? 13 : 14, f: i === 0 ? "#FFFFFF" : "#1B1F1D" })); }
    return svg(480, 330, s);
  }
  SS.add("ep-tree", SS.custom({
    title: "Call out the troop", kind: "Plan it, then test it",
    intro: "Your troop has 24 families. The call comes in: “How many Scouts can you send, and when?” Design a plan that reaches everyone and gets a real head count back within 30 minutes. Then run it on three mornings when things go wrong.",
    note: "Each call takes 2 minutes in the game. Real call lists hold private phone numbers, so keep them with adult leaders and families, and follow Scouting America’s youth protection rules for calls and messages.",
    mount: function (body, api) {
      var o = api._plan || { how: null, fan: 1, miss: null, back: null }; api._plan = o;
      function plan() {
        SS.clear(body); var art = SS.svg(""), msg = h("p.pl-count", { "aria-live": "polite" }), go = SS.btn("Run the three drills", function () { run(0, 0, 0); });
        function ready() { return o.how === "text" || (o.miss && o.back !== null); }
        function draw() {
          var r = tree(o, []); art.innerHTML = treeArt(o, r, [], -1); fan.hidden = ms.hidden = bk.hidden = o.how === "text" || !o.how; go.disabled = !o.how || !ready();
          msg.textContent = !o.how ? "Pick how the word goes out." : o.how === "text" ? "One group text to 24 families." : o.fan === 24 ? "You make all 24 calls yourself." : "Each person calls " + o.fan + (o.fan === 1 ? " other person, like a chain." : " others.");
        }
        var hw = chips("<strong>How does the word go out?</strong>", [{ id: "text", t: "One group text" }, { id: "call", t: "Phone calls down a list" }], function (i) { return o.how === i; }, function (i) { o.how = i; draw(); });
        var fan = SS.slider("People each caller calls", 0, 6, 1, [1, 2, 3, 4, 6, 12, 24].indexOf(o.fan), function (v) { return String([1, 2, 3, 4, 6, 12, 24][v]); }, function (v) { o.fan = [1, 2, 3, 4, 6, 12, 24][v]; draw(); });
        var ms = chips("<strong>If nobody answers</strong>", [{ id: "msg", t: "Leave a message and go on" }, { id: "wait", t: "Keep trying until they pick up" }, { id: "skip", t: "Leave a message, then call their people yourself" }], function (i) { return o.miss === i; }, function (i) { o.miss = i; draw(); });
        var bk = chips("<strong>When you’ve made your calls</strong>", [{ id: "no", t: "You’re done" }, { id: "yes", t: "Call back up the list with who’s coming" }], function (i) { return o.back === (i === "yes"); }, function (i) { o.back = i === "yes"; draw(); });
        body.appendChild(h("div.pl-panel", h("div", art, msg), h("div", hw, fan, ms, bk))); body.appendChild(h("p.pl-actions", go)); draw();
      }
      function run(n, pts, all) {
        SS.clear(body); var D = DRILLS[n], r = tree(o, D.off), stop = Math.min(80, r.end + (r.flat ? 9 : 0)), art = SS.svg(""), out = h("div", { "aria-live": "polite" }), could = 24 - D.off.length;
        var sl = SS.slider("Minutes since the first call", 0, Math.max(10, stop), 1, 0, function (v) { return v + " min"; }, show); 
        function show(v) { art.innerHTML = treeArt(o, r, D.off, v); }
        function tell() {
          var L = [], lost = could - (r.flat ? r.reached : r.at.slice(1).filter(function (x, i) { return x < 1e6 && D.off.indexOf(i + 1) < 0; }).length);
          L.push({ ok: lost === 0, t: lost === 0 ? "<strong>Everyone who could be reached was reached.</strong> The rest have a message waiting." : "<strong>" + lost + " families never heard.</strong> " + (r.flat ? "They were home, but the text sat unread." : "They were home and would have answered. The person who should have called them didn’t pick up, and the list stopped there.") });
          L.push({ ok: r.end <= 24 && !r.flat, t: r.flat ? "<strong>Sending took one minute.</strong> But sent isn’t the same as read." : r.end <= 24 ? "<strong>Fast.</strong> The last family got the word at " + r.end + " minutes." : "<strong>Too slow.</strong> The last call finished at " + r.end + " minutes." + (o.fan === 1 ? " In a chain, everybody waits for the person before them." : o.fan >= 12 ? " One person made nearly all the calls." : o.miss === "wait" ? " Callers kept redialing one number while their other families waited." : "") });
          L.push({ ok: r.know <= 30, t: r.know <= 30 ? "<strong>You have a head count at " + r.know + " minutes.</strong> You can tell the coordinator who’s coming and when." : r.know < 1e6 ? "<strong>The count came back at " + r.know + " minutes,</strong> after the 30 the coordinator gave you." : "<strong>The coordinator asks how many are coming. You don’t know.</strong> Nobody reported back." });
          var g = L.filter(function (x) { return x.ok; }).length; SS.clear(out); out.appendChild(results(L));
          var nb = SS.btn(n < 2 ? "Next drill" : "How did the plan do?", function () { if (n < 2) run(n + 1, pts + g, all + 3); else end(pts + g, all + 3); }); out.appendChild(h("p.pl-actions", nb)); api._next = function () { nb.click(); };
        }
        var timer, play = SS.btn(SS.reduce ? "Show the result" : "Start calling", function () { play.disabled = true; var v = 0, top = Math.max(10, stop); if (SS.reduce) { sl.set(top); show(top); tell(); return; } timer = setInterval(function () { if (!body.contains(art)) { clearInterval(timer); return; } v += top > 40 ? 2 : 1; v = Math.min(v, top); sl.set(v); show(v); if (v >= top) { clearInterval(timer); tell(); } }, 130); });
        api._skip = function () { clearInterval(timer); show(stop); tell(); };
        body.appendChild(h("p.pl-nodeh", D.name)); body.appendChild(h("p", D.text)); body.appendChild(art); body.appendChild(sl); body.appendChild(h("p.pl-actions", play)); body.appendChild(out); show(0);
      }
      function end(p, m) {
        SS.clear(body); api.finish(p, m, h("div", h("p", "The plan passed " + p + " of " + m + " checks."), h("p", p === m ? "Lots of short branches, a rule for no answer, and a report back up. That’s a mobilization plan. Now ask how your own troop does it." : "Look for the weak link: one long chain, one very busy person, a list that stops at a voicemail, or no report back."), h("p.pl-actions", SS.btn("Change the plan", plan))), p === m ? "The troop is on its way." : p / m > .6 ? "Most of the troop is on its way." : "The coordinator is still waiting.", true);
      }
      plan(); api._x = { o: o, plan: plan, run: function (x) { for (var k in x) o[k] = x[k]; run(0, 0, 0); for (var i = 0; i < 3; i++) { api._skip(); api._next(); } } };
    },
    selftest: function (host, assert, api) {
      function t(x) { api._x.run(x); var a = host.querySelector(".pl-end").textContent; api._x.plan(); return +a.match(/passed (\d+) of/)[1]; }
      assert(t({ how: "text", fan: 4, miss: "msg", back: false }) < 4, "a text alone"); assert(t({ how: "call", fan: 1, miss: "msg", back: true }) < 6, "chain breaks"); assert(t({ how: "call", fan: 24, miss: "skip", back: true }) < 9, "one busy caller"); assert(t({ how: "call", fan: 3, miss: "wait", back: true }) < 9, "redialing"); assert(SS.best("ep-tree") < 3, "no stars yet");
      var a = t({ how: "call", fan: 3, miss: "skip", back: true }), b = t({ how: "call", fan: 2, miss: "skip", back: true }), c = t({ how: "call", fan: 4, miss: "skip", back: true }); assert(Math.max(a, b, c) === 9 && SS.best("ep-tree") === 3, "good tree " + [a, b, c]);
    }
  }));

  // ---------- 7: carry someone out ----------
  var CARRY = [
    { name: "The flat trail", people: 12, dist: 0.4, rough: false, risk: false, text: "Kofi’s lower leg is splinted and Kofi can’t walk. The parking lot is 0.4 miles away on a wide, smooth trail, and an ambulance is meeting you there. You have 12 people besides Kofi.", best: ["all"], why: { stay: "The ambulance crew can walk in, but the lot is close, the trail is smooth and you have plenty of help.", near: "There’s no danger here to move away from, and the ambulance is 0.4 miles away." } },
    { name: "The long way out", people: 9, dist: 4, rough: true, risk: false, text: "Lena slipped off a log. One hip hurts badly, and Lena can’t stand. It’s 4 rocky miles to the road, clouds are building, and you have 9 people. There’s a flat, sheltered spot right where you are.", best: ["stay"], why: { all: "At this speed it would take most of a day, and with 9 people nobody gets a real rest.", near: "You’re already in a good spot. Moving a sore hip for no reason only hurts." } },
    { name: "The bad spot", people: 7, dist: 2.5, rough: true, risk: true, text: "Ravi twisted a knee at the bottom of a slope where rocks keep rolling down. It’s 2.5 rough miles to the road, and you have 7 people. About 200 yards ahead there’s a flat clearing with a view of the sky.", best: ["near"], why: { all: "You can’t rotate enough people for 2.5 rough miles.", stay: "Rocks are still falling. This is the time to move someone, just far enough to be safe." } }];
  function carry(C, o) {
    // tiredness of the most tired team, minute by minute
    var miles = o.plan === "all" ? C.dist : o.plan === "near" ? 0.12 : 0, speed = (C.rough ? .5 : 1.2) * (o.hands < (C.rough ? 8 : 6) ? .7 : 1), mins = Math.round(miles / speed * 60), teams = Math.floor(C.people / o.hands), share = 190 / o.hands, up = share * share / 105, down = 4.5, L = [], tm = [], i, t, drop = null;
    for (i = 0; i < Math.max(1, teams); i++) tm.push(0);
    var on = 0, since = 0, rest = 0; if (teams < 1) return { mins: mins, L: [100], drop: 0, share: share, teams: teams };
    for (t = 0; t <= Math.min(mins, 240); t++) {
      if (rest) { rest--; tm[0] = Math.max(0, tm[0] - 14); L.push(tm[0]); if (!rest) since = 0; mins++; continue; }
      for (i = 0; i < tm.length; i++) tm[i] = Math.max(0, tm[i] + (i === on ? up : -down)); L.push(Math.min(120, tm[on])); if (tm[on] >= 100 && drop === null) drop = t; if (++since >= o.swap && tm.length > 1) { on = (on + 1) % tm.length; since = 0; } else if (since >= o.swap && t < mins) rest = 4; }
    return { mins: mins, L: L, drop: mins ? drop : null, share: Math.round(share), teams: teams };
  }
  function litterArt(C, o) {
    var s = '<rect width="480" height="170" fill="#DCEBF5"/><path d="M0 ' + (C.rough ? "142q40-12 80-2t90-4 80 6 90-8 140 2" : "140h480") + 'V170H0z" fill="#9DB58A"/>' + (C.rough ? '<g fill="#8B8C87" stroke="#5F605C" stroke-width="2"><ellipse cx="60" cy="150" rx="18" ry="8"/><ellipse cx="410" cy="152" rx="22" ry="9"/><ellipse cx="236" cy="158" rx="14" ry="6"/></g>' : ""), n = o.hands / 2, i, x, sk = ["#F2C9A5", "#8A5A3B", "#C98F62", "#5E3F28"], sh = ["#1F4D3A", "#3E7CB1", "#B4531A", "#7A4E8E"], pol = o.build !== "roll";
    function X(i) { return 100 + (n === 1 ? 140 : i * 280 / (n - 1)); }
    var sag = o.build === "roll" ? 16 : o.build === "shirts" ? 7 : 3, pc = pol ? "#7D5F2E" : "#8E2C24";
    for (i = 0; i < n; i++) s += person(X(i) + 20, 132, sk[(i + 2) % 4], sh[(i + 1) % 4], 1.9);
    s += '<path d="M' + (pol ? 58 : 84) + ' 104H' + (pol ? 422 : 396) + '" stroke="' + pc + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M92 104h296l-6 27q-148 ' + sag * 1.6 + ' -298 0z" fill="#C8453A" stroke="#8E2C24" stroke-width="2"/>' + (o.build === "shirts" ? '<path d="M240 105l-3 30M166 105l-4 30M314 105l-4 28" stroke="#8E2C24" stroke-width="2.500"/>' : "");
    s += '<g transform="translate(0 ' + (9 + sag / 2) + ')"><path d="M250 98H352" stroke="#33404A" stroke-width="17" stroke-linecap="round"/><path d="M176 97h72" stroke="#D99A2B" stroke-width="23" stroke-linecap="round"/><path d="M350 98q8-2 10-12" stroke="#1B1F1D" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="146" cy="92" r="14.500" fill="#A9714B" stroke="#4A3324" stroke-width="2"/><path d="M133 98q-6-20 16-21-8 10-6 22-4 6-10-1z" fill="#2E211A"/><path d="M152 84q4 3 7 1" stroke="#1B1F1D" stroke-width="2" fill="none"/>' + (o.pad ? '<path d="M124 107q18 6 40 0" stroke="#F7F5EF" stroke-width="8" stroke-linecap="round"/><path d="M210 84v26M286 88v22M334 88v22" stroke="#17406B" stroke-width="6"/>' : "") + '</g>';
    for (i = 0; i < n; i++) s += person(X(i) - 20, 154, sk[i % 4], sh[i % 4], 1.9);
    s += '<path d="M' + (pol ? 50 : 80) + ' 131q190 ' + (pol ? 0 : 8) + ' ' + (pol ? 380 : 312) + ' 0" fill="none" stroke="' + pc + '" stroke-width="7" stroke-linecap="round"/>';
    for (i = 0; i < n; i++) s += '<circle cx="' + (X(i) - 33) + '" cy="131" r="5" fill="' + sk[i % 4] + '"/><circle cx="' + (X(i) - 7) + '" cy="131" r="5" fill="' + sk[i % 4] + '"/>';
    return svg(480, 170, s);
  }
  function tiredArt(r) {
    var s = '<rect width="480" height="150" fill="#FFFFFF"/><rect x="40" y="12" width="428" height="29" fill="#FBE0D8"/>' + T(464, 27, "grip gives out", { a: "end", s: 14, f: "#8A2413", b: 1 }) + '<path d="M40 12v106h428" fill="none" stroke="#33404A" stroke-width="2"/>' + T(12, 80, "Tired", { s: 14 }).replace("<text", '<text transform="rotate(-90 24 66) translate(-6 -8)"'), n = r.L.length, d = "", i;
    for (i = 0; i < n; i += Math.max(1, Math.floor(n / 200))) d += (i ? "L" : "M") + N(40 + i / Math.max(1, n - 1) * 428) + " " + N(118 - Math.min(112, r.L[i]) * .76);
    return svg(480, 150, s + '<path d="' + d + '" fill="none" stroke="#17406B" stroke-width="3"/>' + T(40, 138, "0 min") + T(468, 138, (n - 1) + " min", { a: "end" }));
  }
  SS.add("ep-carry", SS.custom({
    title: "Carry out or stay put?", kind: "Rescue planner",
    intro: "Three hikers can’t walk. For each one, decide whether to move them, how to build the stretcher, how many people carry it, and how often they trade places. Watch how tired the carriers get.",
    note: "The tiredness line is made up, but the pattern is real. Rescue teams use six carriers on smooth ground and eight on rough ground, want 18 or more to rotate, and trade every 10 to 15 minutes. Never move someone who may have a neck or back injury unless they’re in danger where they are.",
    mount: function (body, api) {
      var n = 0, pts = 0, max = 0, dots = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" }); body.appendChild(dots); body.appendChild(stage);
      function round() {
        SS.clear(stage); dots.now(n);
        var C = CARRY[n], o = { plan: null, hands: 4, swap: 30, build: null, pad: false, send: null }, art = SS.svg(""), gr = SS.svg(""), info = h("p.pl-count", { "aria-live": "polite" });
        function draw() {
          var mv = o.plan && o.plan !== "stay", r = carry(C, o); art.innerHTML = litterArt(C, o); gr.innerHTML = mv ? tiredArt(r) : ""; hands.hidden = swap.hidden = !mv; snd.hidden = o.plan === "all" || !o.plan;
          info.textContent = !o.plan ? "Decide on a plan first." : !mv ? "Nobody carries. The stretcher becomes a bed that keeps them off the cold ground." : "About " + (r.mins >= 90 ? N(r.mins / 60) + " hours" : r.mins + " minutes") + " in all, about " + r.share + " pounds in each person’s hands, " + r.teams + (r.teams === 1 ? " team, so they have to stop and rest." : " teams to trade.");
          go.disabled = !o.plan || !o.build || (o.plan !== "all" && o.send === null);
        }
        var pl = chips("<strong>Plan</strong>", [{ id: "all", t: "Carry all the way to the road" }, { id: "near", t: "Move a short way, then wait" }, { id: "stay", t: "Stay right here and wait" }], function (i) { return o.plan === i; }, function (i) { o.plan = i; draw(); });
        var bd = chips("<strong>Stretcher</strong>", [{ id: "roll", t: "Tarp with rolled edges, no poles" }, { id: "poles", t: "Blanket folded around two poles" }, { id: "shirts", t: "Two poles through buttoned shirts" }], function (i) { return o.build === i; }, function (i) { o.build = i; draw(); });
        var pd = chips("<strong>Extras</strong>", [{ id: "pad", t: "Pad it and tie the person in" }], function () { return o.pad; }, function () { o.pad = !o.pad; draw(); });
        var hands = SS.slider("Carriers at one time", 2, 8, 2, 4, String, function (v) { o.hands = v; draw(); }), swap = SS.slider("Trade places or set down to rest every", 5, 60, 5, 30, function (v) { return v + " min"; }, function (v) { o.swap = v; draw(); });
        var snd = chips("<strong>Who goes for help?</strong>", [{ id: "one", t: "The fastest runner, alone" }, { id: "two", t: "Two or more, with a written note" }, { id: "none", t: "Nobody. Wait to be missed" }], function (i) { return o.send === i; }, function (i) { o.send = i; draw(); });
        var go = SS.btn("Go with this plan", function () {
          var r = carry(C, o), L = [], mv = o.plan !== "stay", right = C.best.indexOf(o.plan) >= 0;
          L.push({ ok: right, t: right ? "<strong>Good decision.</strong> " + { all: "It’s close, it’s smooth, and you have enough people.", stay: "A warm, padded person in a safe place can wait for a real rescue team.", near: "You moved Ravi out from under the rocks and no farther." }[o.plan] : "<strong>Rethink the plan.</strong> " + C.why[o.plan] });
          if (mv) { L.push({ ok: r.drop === null && r.teams > 0, t: r.teams < 1 ? "<strong>You don’t have that many people.</strong>" : r.drop === null ? "<strong>The carriers held up.</strong> " + (r.teams < 2 ? "With only one team, short stops to set the stretcher down did the trick." : "Fresh hands kept taking over before anyone wore out.") : "<strong>Hands gave out at about " + r.drop + " minutes.</strong> " + (o.hands < 6 ? "Too few people shared the weight." : r.teams < 2 ? "There was nobody to trade with, and they waited too long to set it down." : "They waited too long to trade.") });
            L.push({ ok: o.pad && o.build !== "roll", t: o.pad && o.build !== "roll" ? "<strong>A stiff stretcher, padding and ties</strong> kept the person level and still." : !o.pad ? "<strong>Every bump hurt.</strong> The person slid with nothing to hold them in place or pad the hard spots." : "<strong>The tarp sagged in the middle.</strong> Without poles it bent the injured part with every step." }); }
          else L.push({ ok: o.pad, t: o.pad ? "<strong>Padding underneath</strong> keeps the cold ground from pulling out body heat." : "<strong>Nothing under them.</strong> The ground pulls heat out of a person who isn’t moving. Pad it." });
          if (o.plan !== "all") L.push({ ok: o.send === "two", t: o.send === "two" ? "<strong>Two messengers and a note:</strong> where you are, what happened, how the person is, and who’s with them. Someone trained stays with the patient." : o.send === "one" ? "<strong>One person alone can get hurt or lost,</strong> and then nobody knows about either of you. Send at least two." : "<strong>Your trip plan says Sunday night.</strong> That’s a long time to wait. If there’s no phone signal, send a team." });
          var g = L.filter(function (x) { return x.ok; }).length; pts += g; max += L.length; dots.mark(n, g === L.length); ctl.hidden = true; go.remove(); stage.appendChild(results(L));
          var nb = SS.btn(n < 2 ? "Next hiker" : "See how you did", function () { n++; if (n < 3) { round(); stage.focus({ preventScroll: true }); } else end(); }); stage.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true }); api._next = function () { nb.click(); };
        });
        var ctl = h("div", pl, bd, pd, hands, swap, snd);
        stage.appendChild(h("p.pl-nodeh", C.name)); stage.appendChild(h("p.pl-story", C.text)); stage.appendChild(h("div.pl-panel", h("div", art, gr, info), ctl)); stage.appendChild(h("p.pl-actions", go)); draw();
        api._x = function (x) { for (var k in x) o[k] = x[k]; draw(); if (!go.disabled) go.click(); };
      }
      function end() { SS.clear(body); api.finish(pts, max, h("p", pts + " of " + max + " checks went well. A carry is hard work even when it’s short. Practice it with a healthy friend on a lawn, low to the ground, with spotters, before you ever need it."), pts === max ? "Safe patient, fresh carriers." : pts / max > .65 ? "Everyone made it. Some arms are sore." : "That was rough on everybody.", true); }
      round();
    },
    selftest: function (host, assert, api) {
      function go(L) { L.forEach(function (x) { api._x(x); api._next(); }); }
      go([{ plan: "all", hands: 2, swap: 60, build: "roll" }, { plan: "all", hands: 4, swap: 30, build: "poles" }, { plan: "stay", build: "poles", send: "one" }]); assert(SS.best("ep-carry") === 1, "poor plans"); api.restart();
      go([{ plan: "all", hands: 6, swap: 10, build: "poles", pad: true }, { plan: "stay", build: "poles", pad: true, send: "two" }, { plan: "near", hands: 6, swap: 5, build: "shirts", pad: true, send: "two" }]); assert(/10 of 10/.test(host.textContent), "a perfect run exists " + host.textContent.slice(-400)); assert(SS.best("ep-carry") === 3, "good plans " + host.textContent.slice(-900));
    }
  }));

  // ---------- 3c: go bag ----------
  SS.add("ep-bag", SS.pack({
    title: "Ten minutes to go", intro: "A wildfire is moving toward town, and officials just told your street to leave. You have one backpack, plus whatever you got ready this week with your saved $70. You’ll be gone three days. What’s in the bag?",
    note: "Weights and prices are made up for the game, and this family leaves by car. If you’d go on foot or by bus, your bag has to be lighter still.",
    limits: [{ id: "lb", label: "Weight", max: 22, unit: "lb" }, { id: "c", label: "Spent", max: 70, unit: "$" }],
    items: [
      { id: "water", t: "One gallon of water", hint: "In eight bottles", uses: { lb: 8.4, c: 2 } },
      { id: "food", t: "Food that needs no cooking", hint: "Bars, peanut butter, dried fruit", uses: { lb: 2.5, c: 12 } },
      { id: "cans", t: "Six cans of chili", hint: "On sale", uses: { lb: 6, c: 9 }, dud: "Heavy, and useless without a can opener. Save cans for the kit that stays home." },
      { id: "meds", t: "Your inhaler and allergy medicine", hint: "Labeled, one week’s worth", uses: { lb: 0.4 } },
      { id: "docs", t: "Copies of ID and insurance", hint: "In a zip bag", uses: { lb: 0.3, c: 1 } },
      { id: "mask", t: "Two N95 masks", uses: { lb: 0.1, c: 4 } },
      { id: "power", t: "Power bank and cable", hint: "Charges a phone three times", uses: { lb: 0.8, c: 20 } },
      { id: "radio", t: "Crank radio with a flashlight", hint: "Gets weather and news", uses: { lb: 1.2, c: 25 } },
      { id: "lamp", t: "Headlamp", hint: "And spare batteries", uses: { lb: 0.4, c: 15 } },
      { id: "cash", t: "$20 in small bills", uses: { c: 20 } },
      { id: "map", t: "Paper map", hint: "Two ways out marked", uses: { lb: 0.2, c: 3 } },
      { id: "wear", t: "Sturdy shoes and a change of clothes", uses: { lb: 4.5 } },
      { id: "dog", t: "Leash, bowl and food for Biscuit", hint: "Biscuit weighs 40 pounds and is scared", uses: { lb: 4 } },
      { id: "bag", t: "Sleeping bag", uses: { lb: 4 }, dud: "Nice to have. The shelter had cots and blankets, so it could have ridden in the car." },
      { id: "aid", t: "First aid kit", uses: { lb: 1, c: 12 } },
      { id: "game", t: "Game console", hint: "You saved a year for it", uses: { lb: 6 }, dud: "It hurts to leave it. Insurance can replace a console. It can’t replace shoes on a road covered with hot ash." },
      { id: "cards", t: "Deck of cards", uses: { lb: 0.2 } },
      { id: "hatchet", t: "Hatchet", hint: "Looks useful", uses: { lb: 2.5 }, dud: "You’re headed to a school gym, not the backcountry, and weapons and tools like this get turned away at shelters." }
    ],
    go: "Out the door",
    events: [
      { t: "Smoke covers the driveway while you load the car.", need: ["mask"], ok: "You and your cousin put on masks before you walk out.", bad: "You both cough for the next hour. Two masks weigh almost nothing." },
      { t: "The whole town uses the same phone app, and it sends everyone to the same jammed road. Then the cell tower goes down.", need: [["map", "radio"]], ok: "You find the other way out, the one your family picked ahead of time.", bad: "You sit behind 300 cars. A paper map or a radio would have shown the other road." },
      { t: "It’s 96°F, and the line of cars hasn’t moved for two hours.", need: ["water"], ok: "Everyone drinks. You even have some to share.", bad: "The nearest store is behind you, and it’s closed." },
      { t: "The smoke makes your chest feel tight at the shelter.", need: ["meds"], ok: "Two puffs from your inhaler and you’re breathing easier.", bad: "A volunteer calls an ambulance. Your inhaler is on the bathroom shelf." },
      { t: "The shelter lets in families with pets, but every animal has to be on a leash.", need: ["dog"], ok: "Biscuit sleeps next to you in the pet room and eats the usual dinner.", bad: "Someone from your family has to sit outside until midnight, holding Biscuit by the collar." },
      { t: "Lights go out at 10. You need the restroom, across a gym with 200 sleeping people.", need: [["radio", "lamp"]], ok: "One small light and nobody gets stepped on.", bad: "You step on two people and a sandwich." },
      { t: "Breakfast is late, and the line is an hour long.", need: ["food"], ok: "A bar and some peanut butter hold you over.", bad: "Your stomach growls loud enough that the next cot laughs." },
      { t: "The gas station has fuel, but its card reader is down.", need: ["cash"], ok: "Small bills still work. You get $20 of gas.", bad: "The sign says CASH ONLY. The tank says nearly empty." },
      { t: "Day three. Is it safe to go home?", need: [["power", "radio"]], ok: "You hear the official notice: your street reopens at noon, residents only.", bad: "Your phone died yesterday. You drive an hour to a road that’s still closed." },
      { t: "At the checkpoint, the deputy asks for proof that you live there.", need: ["docs"], ok: "The insurance copy has your address. You’re through.", bad: "You wait three hours until a neighbor can vouch for you." },
      { t: "Your yard is ash and broken glass.", need: ["wear"], ok: "Thick soles and long pants. You can help look around.", bad: "You left home in flip-flops, so you stay in the car." }
    ]
  }));

  // ---------- 2b: the ice storm ----------
  SS.add("ep-ice", SS.decide({
    title: "Five days without power", intro: "Freezing rain is coming tonight. Your family of four has a gas grill, one small generator, two five-gallon gas cans and a street full of neighbors. There’s no perfect way through this one.",
    note: "The meters are made up for the game. No car, grill or generator where you live? Ask what would do the same job: a ride you’ve already arranged, food you can eat cold, a warming center, a neighbor.",
    meters: [{ id: "w", label: "Warmth", start: 65 }, { id: "f", label: "Food and water", start: 60 }, { id: "g", label: "Fuel", start: 55 }, { id: "p", label: "Phone battery", start: 75 }, { id: "n", label: "Neighbors", start: 40 }],
    rounds: [
      { head: "Sunday, 4 PM", text: "The rain turns to ice around 8. You have time for one good errand.", choices: [
        { t: "Wait in line to fill both gas cans", set: { g: 30, p: -5 }, say: "Forty minutes in line, but the cans are full. They ride home outside the cabin and live in the shed, away from the house." },
        { t: "Buy bottled water and food you can eat cold", set: { f: 25, g: -5 }, say: "The bread is gone, but you get water, peanut butter, fruit and tuna. One gallon per person per day adds up fast." },
        { t: "Knock on every door on the street and swap numbers", set: { n: 25 }, flag: "list", say: "Twelve doors, eleven numbers. You learn that Remy at number 9 uses an oxygen machine that plugs into the wall." }] },
      { head: "Sunday, 11 PM", text: "A transformer pops blue, and the street goes dark. It’s 24°F outside and dropping in here.", choices: [
        { t: "Everyone into one room with blankets, and shut the rest of the house", set: { w: -5, p: -5 }, say: "Four people and a dog in one room keep it bearable. The rest of the house gets cold." },
        { t: "Run the generator all night for the furnace fan", set: { w: 15, g: -30 }, say: "It sits outside, 25 feet from the house with the exhaust pointed away, and the carbon monoxide alarm is on. The house stays warm, and a third of your gas is gone." },
        { t: "Drive to Cousin Bea’s before the roads get worse", set: { w: 5, g: -15, f: 5, n: -10 }, say: "It takes an hour to go four miles past two sliding cars. Cousin Bea has heat until 6 AM, and then that power goes out too. You creep home at noon." }] },
      { head: "Monday, 9 AM", text: function (m, f) { return (f.list ? "You remember number 9." : "You see Remy from number 9 on the porch, waving.") + " Remy’s oxygen machine has no power, and the backup tank will last until tonight."; }, choices: [
        { t: "Run a heavy outdoor cord from your generator to number 9", set: { g: -20, n: 20 }, flag: "oxy", say: "The generator stays outside, far from both houses. The oxygen machine hums. Your gas is going twice as fast now." },
        { t: "Help Remy call the oxygen company and the fire department", set: { p: -25, n: 15 }, flag: "oxy", say: "Fifty minutes on hold. The company sends two full tanks by 5 PM, and the fire department adds number 9 to its list." },
        { t: "Move Remy and the machine into your warm room", set: { f: -12, g: -10, w: -5, n: 20 }, flag: "oxy", say: "It’s crowded, Remy tells great stories, and you only have to run one machine. You also have one more person to feed." },
        { t: "Remy says a relative is coming. Leave it at that", set: { n: -10, w: 5 }, say: "You save fuel and battery. The relative is stuck two towns away. At 9 PM an ambulance comes up the icy street for Remy." }] },
      { head: "Monday, 1 PM", text: "The power has been off for 14 hours. The refrigerator held safe for about 4 of them. The full freezer has until about Tuesday night.", choices: [
        { t: "Throw out the fridge food and keep the freezer shut", set: { f: -15, p: 0, w: 2 }, say: "It hurts, but nobody gets sick. The freezer is still good for another day." },
        { t: "Grill the thawing freezer meat outside for the whole street", set: { f: -5, n: 20, g: -8 }, say: "The grill stays outdoors, away from the garage. Eleven people eat hot burgers in the sleet. Number 4 brings chili." },
        { t: "Drive to find ice for the coolers", set: { f: 12, g: -15 }, say: "The third store has ice. You save the milk, the cheese and most of the meat." }] },
      { head: "Tuesday, 8 AM", text: function (m) { return "Your phone is at " + m.p + "%. The radio says crews are working, with no time given."; }, choices: [
        { t: "Charge it in the car, parked outside in the open", set: { p: 30, g: -12 }, say: "Thirty minutes with the engine running, well away from the garage and the windows. Never do that in a garage, even with the door up." },
        { t: "Switch it off, and turn it on three times a day", set: { p: -5, n: -5 }, say: "Texts go through at 8, noon and 6. Your relatives worry for a while, but the battery will last." },
        { t: "Leave it on so people can reach you", set: { p: -30, n: 12 }, say: "Three neighbors call for help or news, and you connect two of them with rides." }] },
      { head: "Tuesday, 3 PM", text: "The school opens as a warming center with hot food and outlets. It’s two miles away, and the main road has been sanded.", choices: [
        { t: "Take the family there until the heat comes back", set: { w: 25, f: 15, p: 15, g: -10, n: -8 }, say: "You’re warm, fed and charged. You sleep on a cot next to someone who snores. The street has to get by without you." },
        { t: "Stay home, and drive two neighbors who don’t have a car", set: { n: 20, g: -15, w: -8 }, say: "One of them tears up a little when the warm air in the gym hits. Your own house is 48°F." },
        { t: "Stay home, and hang blankets over the windows and doors", set: { w: 12, n: -3 }, say: "It works better than you expected. The warm room gains six degrees." }] },
      { head: "Wednesday, 10 AM", text: "A family at the end of the street asks to borrow your generator. Their pump quit, and the basement is filling.", choices: [
        { t: "Lend it for two hours, and go along to help set it up outside", set: { g: -12, n: 20, w: -8 }, say: "You set it 25 feet from their house and explain why. The basement drains. They bring it back with a full can as thanks a week later." },
        { t: "Trade: two hours of power for an armload of firewood", set: { g: -12, w: 12, n: 5 }, say: "A fair deal. Your fireplace flue was cleaned last fall, so you use it." },
        { t: "Say no. You don’t have enough gas to share", set: { n: -20, g: 5, w: 3 }, say: "It’s your fuel, and you may need it. They carry water up in buckets until dark." }] },
      { head: "Thursday, 7 AM", text: "The radio says one more day, maybe two. Everyone’s tired and snapping at each other.", choices: [
        { t: "Hold a ten-minute meeting and give everybody a job", set: { w: 5, f: 5, n: 3 }, say: "One person is in charge of the radio. Another runs the food. It’s calmer when everyone has something to do." },
        { t: "Use the last of the gas for hot showers and movies tonight", set: { g: -25, w: 15 }, say: "Everybody laughs for the first time in days. If the crew is late, tomorrow will be harder." },
        { t: "Check on the three oldest neighbors again", set: { n: 15, w: -5 }, say: "One has run out of dry firewood and didn’t want to bother anybody. You fix that in ten minutes." }] }
    ],
    end: function (m, f) {
      var low = ["w", "f", "g", "p"].filter(function (k) { return m[k] < 20; }).length, good = f.oxy && m.n >= 70 && !low, ok = f.oxy && low <= 1;
      return { stars: good ? 3 : ok ? 2 : 1, head: good ? "The lights come on Friday at 6:10 PM, and the whole street cheers." : ok ? "You made it to Friday. It got thin in places." : "You made it to Friday, but it was a hard week for the street.",
        html: "<p>" + (f.oxy ? "Remy had oxygen the whole time." : "Remy is home from the hospital. Next time somebody will know before the storm.") + " " + (low ? "You ran close to empty on " + low + (low === 1 ? " thing." : " things.") : "Your family never ran out of anything important.") + "</p><p>What helped here: a gallon of water per person per day, a generator at least 20 feet from the house, a shut refrigerator, and knowing who on your street needs power to stay well. Which of those could your family set up this week?</p>" };
    }
  }));

  // ---------- 8c: incident command ----------
  SS.add("ep-icp", SS.place({
    title: "Who does what?", intro: "The flood is over, and the emergency manager asks your troop to run a drive-through water station in the school lot for three hours. You’ll use the Incident Command System, the same setup the fire department uses. Fill the jobs. More than one lineup works.",
    go: "Open the station",
    slots: [{ id: "ic", label: "Incident commander", hint: "Sets the goals and has the last word", cap: 1 }, { id: "safe", label: "Safety officer", hint: "Can stop anything that’s unsafe", cap: 1 }, { id: "ops", label: "Operations chief", hint: "Runs the teams doing the work", cap: 1 },
      { id: "load", label: "Loading team", hint: "Lifts water cases into cars" }, { id: "msg", label: "Messenger team", hint: "Carries news between posts" }, { id: "plan", label: "Planning", hint: "Counts, tracks and thinks ahead", cap: 2 }, { id: "log", label: "Logistics", hint: "Finds supplies, food and shade", cap: 2 }, { id: "rest", label: "Rest area", hint: "Off duty for now" }],
    cards: [
      { id: "priya", t: "Priya, 17", hint: "Senior patrol leader. Took FEMA’s first ICS course online." }, { id: "ruth", t: "Ruth, 16", hint: "Ran the food drive loading line last fall. Loud voice." }, { id: "marcus", t: "Marcus, 16", hint: "First aid trained. Notices what everyone else misses." }, { id: "elena", t: "Elena, 15", hint: "Loves spreadsheets. Hates shouting." },
      { id: "tomas", t: "Nils, 15", hint: "Strong. Up since 4 AM filling sandbags." }, { id: "devon", t: "Devon, 14", hint: "Knows where everything in the troop trailer is." }, { id: "hana", t: "Hana, 14", hint: "Has a ham radio license." }, { id: "kai", t: "Kai, 13", hint: "Goes to this school. Fast runner." },
      { id: "sofia", t: "Sofía, 13", hint: "Wants to lift things. Lots of energy." }, { id: "omar", t: "Omar, 12", hint: "First service project. Nervous." }, { id: "ben", t: "Ben, 12", hint: "Omar’s buddy." }],
    sol: { priya: "ic", marcus: "safe", ruth: "ops", elena: "plan", devon: "log", hana: "msg", kai: "msg", sofia: "load", omar: "load", ben: "load", tomas: "rest" },
    check: function (at) {
      var on = function (s) { return ["priya", "ruth", "marcus", "elena", "tomas", "devon", "hana", "kai", "sofia", "omar", "ben"].filter(function (k) { return at[k] === s; }); }, is = function (s, l) { return on(s).length > 0 && on(s).every(function (k) { return l.indexOf(k) >= 0; }); }, L = [], n, any = Object.keys(at).filter(function (k) { return at[k]; }).length;
      function add(ok, y, no) { L.push({ ok: !!ok, t: ok ? y : no }); }
      add(any === 11, "<strong>Everyone is checked in</strong> and has one boss.", "<strong>" + (11 - any) + " Scouts have no job yet.</strong> In ICS everyone checks in and gets assigned, even if it’s to the rest area.");
      add(is("ic", ["priya", "ruth"]), "<strong>One clear commander</strong> who has led before. When the fire captain visits, there’s one person to talk to.", on("ic").length ? "<strong>The commander looks lost.</strong> This job goes to somebody with training or practice in running things, whatever their age or rank." : "<strong>Nobody’s in command.</strong> Three people give three different orders in the first five minutes.");
      add(is("safe", ["marcus", "priya"]), "<strong>The safety officer watches</strong> and stops the line when a small child runs between cars.", on("safe").length ? "<strong>Safety missed something.</strong> You need a calm person who notices trouble." : "<strong>Nobody is watching for danger.</strong> A driver backs up without looking.");
      add(is("ops", ["ruth", "priya", "marcus"]), "<strong>Operations is running the line</strong>, so the commander can think.", on("ops").length ? "<strong>The line keeps stopping.</strong> Operations needs someone who has run a crew like this and can be heard." : "<strong>No operations chief,</strong> so every loader asks the commander every question.");
      n = on("load").length; add(n >= 3 && n <= 5 && at.tomas !== "load", "<strong>" + n + " loaders:</strong> enough hands, and still a group one person can lead. FEMA’s guide is about five people to one leader.", at.tomas === "load" ? "<strong>Nils drops a case on one foot.</strong> Nils has been working since 4 AM. Tired people get hurt." : n > 5 ? "<strong>" + n + " loaders is too many</strong> for one leader to keep track of. The guide is about five." : "<strong>Not enough loaders.</strong> The cars back up onto the street. You need at least three.");
      n = on("msg"); add(n.length >= 2 && (n.indexOf("hana") >= 0 || n.indexOf("kai") >= 0), "<strong>Messengers work in pairs,</strong> and one of them knows the radio or the building.", n.length < 2 ? "<strong>A messenger went out alone.</strong> Send messengers in pairs." : "<strong>The messengers got lost behind the gym.</strong> Put someone on this team who knows the school or the radio.");
      add(is("plan", ["elena", "hana", "marcus", "devon"]), "<strong>Planning sees it coming:</strong> at this rate the water runs out at 2:15.", on("plan").length ? "<strong>Nobody’s tracking the count.</strong> Planning needs someone who likes details." : "<strong>The water ran out with 40 cars in line.</strong> Nobody was counting.");
      add(is("log", ["devon", "elena", "kai", "ruth"]), "<strong>Logistics has canopies, gloves and lunch</strong> ready before anyone asks.", on("log").length ? "<strong>It takes 30 minutes to find the canopies.</strong> Who knows the trailer?" : "<strong>No gloves, no shade, no lunch.</strong> Logistics takes care of the people doing the work.");
      add(at.omar && at.omar === at.ben, "<strong>Omar and Ben stay together,</strong> next to people who know the job.", "<strong>Omar looks scared and alone.</strong> Keep new Scouts with their buddy.");
      add(at.tomas === "rest", "<strong>Nils rests now</strong> and takes a turn in the last hour.", at.tomas ? "<strong>Nils is worn out.</strong> Nils would say, “I’m fine.” Give Nils a break first." : "<strong>Nils is still waiting</strong> to be told what to do.");
      return L;
    },
    after: "<p>Adult leaders stand with each post, and the emergency manager still outranks everyone here. Notice that the oldest person wasn’t in charge just because of age. In ICS the job goes to the person who’s ready for it, and each person reports to one boss.</p>"
  }));

  // ---------- 5b: carbon monoxide ----------
  function win(x, y, w, ht, lit) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" fill="' + (lit ? "#F6DB8A" : "#8FA9BC") + '" stroke="#33404A" stroke-width="3"/><path d="M' + (x + w / 2) + ' ' + y + 'v' + ht + 'M' + x + ' ' + (y + ht / 2) + 'h' + w + '" stroke="#33404A" stroke-width="2"/>'; }
  var CO1 = svg(460, 220, '<rect width="460" height="220" fill="#33475C"/><rect y="180" width="460" height="40" fill="#4C6152"/><path d="M40 92L150 34l110 58z" fill="#7D3A12" stroke="#1B1F1D" stroke-width="3"/><rect x="54" y="92" width="192" height="90" fill="#E9DCC3" stroke="#1B1F1D" stroke-width="3"/>' + win(74, 112, 60, 40, true) + '<path d="M80 148q24-10 48 0v3H80z" fill="#3E7CB1"/><circle cx="88" cy="141" r="6" fill="#A9714B"/><rect x="180" y="116" width="36" height="66" fill="#1F4D3A" stroke="#1B1F1D" stroke-width="3"/><rect x="250" y="86" width="150" height="96" fill="#D9CBAE" stroke="#1B1F1D" stroke-width="3"/><path d="M244 86l80-34 82 34z" fill="#7D3A12" stroke="#1B1F1D" stroke-width="3"/><rect x="266" y="104" width="118" height="78" fill="#222B33"/><path d="M266 104h118v56H266z" fill="#F7F5EF" stroke="#7B868C" stroke-width="2"/><path d="M266 122h118M266 141h118" stroke="#B7C3CB" stroke-width="2"/><rect x="306" y="163" width="46" height="15" rx="3" fill="#7A2B1C"/><path d="M394 150q8-6 0-13M404 156q14-12 0-26" stroke="#F2E6C0" stroke-width="3" fill="none" stroke-linecap="round"/>' + person(436, 212, "#8A5A3B", "#B4531A", 1.7) + T(268, 206, "hummmm", { f: "#FFFFFF", b: 1 }));
  var CO2 = svg(460, 220, '<rect width="460" height="220" fill="#DCEBF5"/><path d="M60 92L230 22l170 70z" fill="#8E5A3A" stroke="#33404A" stroke-width="3"/><rect x="80" y="92" width="300" height="112" fill="#F7F0DF" stroke="#33404A" stroke-width="3"/><path d="M80 148h300M230 92v112" stroke="#33404A" stroke-width="3"/><rect x="306" y="20" width="14" height="42" fill="#A9B4BC" stroke="#33404A" stroke-width="2"/><path d="M296 20q17-16 34 0z" fill="#7D5F2E" stroke="#4A3324" stroke-width="2"/><path d="M300 14l-8-5M326 14l9-5M313 10V2" stroke="#4A3324" stroke-width="2.500"/><path d="M313 62v100" stroke="#A9B4BC" stroke-width="8"/><rect x="292" y="158" width="42" height="46" rx="8" fill="#E6EAEC" stroke="#33404A" stroke-width="2.500"/><path d="M304 196q-3-10 5-16q8 8 4 16z" fill="#F2B632" stroke="#B4531A" stroke-width="2"/><rect x="96" y="124" width="64" height="20" rx="6" fill="#BFD4E6" stroke="#33404A" stroke-width="2"/>' + person(196, 146, "#C98F62", "#7A4E8E", 1.3) + person(120, 202, "#C98F62", "#1F4D3A", 1.3) + person(168, 202, "#E0AC7E", "#3E7CB1", 1) + '<path d="M196 100l-6-8M200 98v-9M205 100l6-8" stroke="#A6321C" stroke-width="2.500" stroke-linecap="round"/>');
  var CO3 = svg(460, 220, '<rect width="460" height="220" fill="#23364A"/><g fill="#EAF2F7"><circle cx="60" cy="34" r="2"/><circle cx="150" cy="22" r="2"/><circle cx="250" cy="44" r="2"/><circle cx="330" cy="20" r="2"/><circle cx="420" cy="50" r="2"/></g><rect y="172" width="460" height="48" fill="#E4EDF2"/><path d="M60 188L190 62l134 126z" fill="#B4531A" stroke="#1B1F1D" stroke-width="3"/><path d="M190 62l-34 126h72z" fill="#F0A96B" stroke="#1B1F1D" stroke-width="2.500"/><path d="M190 62v126" stroke="#1B1F1D" stroke-width="2.500"/><g opacity=".5"><rect x="246" y="158" width="40" height="15" rx="4" fill="#3B1A08"/><path d="M250 157q16-10 32 0z" fill="#F2B632"/><path d="M249 173l-5 12M283 173l5 12" stroke="#3B1A08" stroke-width="3.500"/></g><path d="M66 190q124 10 252 0" stroke="#C9D8E0" stroke-width="5" fill="none"/>' + person(406, 206, "#F2C9A5", "#1F4D3A", 1.9));
  SS.add("ep-co", SS.detect({
    title: "The gas you can’t smell", intro: "Carbon monoxide has no color and no smell. Read the signs in three places, then decide what to do. In every case, you have to stay safe yourself.",
    cases: [
      { name: "Case 1: The quiet house", art: CO1, story: "The power has been out for two days. You walk over to return a flashlight to your friend Sam. A motor is humming somewhere, and nobody answers the door. Through the window you see Sam lying on the couch, not moving.", checks: 3,
        clues: [{ t: "Follow the sound of the motor", key: true, say: "It’s a generator, running inside the attached garage. The big door is open a couple of feet." }, { t: "Listen at the window", key: true, say: "An alarm inside is beeping, over and over." }, { t: "Knock hard and shout Sam’s name", key: true, say: "No answer, and Sam doesn’t turn over." }, { t: "Check the mailbox", say: "Two days of mail. The storm kept everyone home." }, { t: "Look at the porch lights", say: "Off, like the rest of the street." }],
        stages: [
          { ask: "Sam is ten steps from the front door. What do you do?", answers: [{ t: "Stay outside, call 911, and say you think it’s carbon monoxide", ok: true, why: "Firefighters bring their own air. If you go in, you can pass out before you feel sick, and then there are two people to save." }, { t: "Hold your breath, run in, and drag Sam out to the lawn", why: "This is how rescuers become victims. Moving a person takes far longer than one breath, and carbon monoxide can knock you out with almost no warning." }, { t: "Run in just long enough to switch the generator off", why: "The garage is where the gas is thickest. And the house would still be full of it." }, { t: "Open the garage door all the way and wait for it to clear", why: "An open door isn’t enough to make it safe, and Sam doesn’t have time to wait." }] },
          { ask: "The dispatcher picks up. What do they need first?", answers: [{ t: "The address, one person down inside, and a generator in the garage", ok: true, why: "Where, who and what. Now the crew can put on air packs on the way." }, { t: "Your name, how you know Sam, and how long the power’s been out", why: "They may ask later. The address comes first, in case the call drops." }, { t: "Sam’s family’s phone number, so the dispatcher can reach them", why: "Sending help comes first. The family can be called after that." }] },
          { ask: "Sam’s younger sibling Pim wobbles out the front door with a headache. Now what?", answers: [{ t: "Keep Pim outside in the fresh air, and tell the dispatcher", ok: true, why: "Fresh air first. The medics need to check Pim, even if the headache starts to fade." }, { t: "Ask Pim to go back and open the windows by the couch", why: "Pim is already poisoned. Nobody goes back in until the fire crew says it’s safe." }, { t: "Walk Pim to your house to lie down for a while", why: "Pim could get worse, and the crew needs to know everyone who was inside." }] }],
        after: "Sam woke up in the ambulance, breathing oxygen. A generator belongs outdoors, at least 20 feet from any building, with the exhaust pointed away.", src: '<a href="https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Carbon-Monoxide-Questions-and-Answers">CPSC: carbon monoxide questions</a>' },
      { name: "Case 2: Headaches at home", art: CO2, story: "It’s the first cold week. Everyone at home has had headaches and upset stomachs since Saturday. The adults think it’s the flu.", checks: 3,
        clues: [{ t: "Ask when people feel better", key: true, say: "You all felt fine at school and at work. It comes back every evening." }, { t: "Take everyone’s temperature", key: true, say: "All normal. Nobody has a fever." }, { t: "Look at the vent pipe on the roof from the yard", key: true, say: "There’s a bird’s nest stuffed in the top of the water heater vent." }, { t: "Ask what everyone ate", say: "Different things. One of you had cereal for dinner." }, { t: "Check the calendar", say: "Someone had a cold two weeks ago. It’s gone." }],
        stages: [
          { ask: "What fits the clues best?", answers: [{ t: "Carbon monoxide from the water heater", ok: true, why: "Headache, nausea, no fever, better when you leave the house. The blocked vent sends the gas back inside." }, { t: "The flu, since everybody caught it", why: "Flu usually brings a fever, and it doesn’t go away at school and come back at dinner." }, { t: "Food poisoning from something you all ate", why: "You ate different things, and it’s gone on since Saturday." }, { t: "Dry air from running the heat all week", why: "Dry air can bother your nose. It wouldn’t make four people sick to their stomachs." }] },
          { ask: "You tell the adults. What should happen in the next minute?", answers: [{ t: "Everyone goes outside with the dog, and an adult calls 911 from there", ok: true, why: "Out first, then call, then count heads. The crew has a meter that can find it." }, { t: "An adult climbs up to clear the nest while you open the windows", why: "Every minute inside adds to the dose. A ladder and a dizzy person are a bad mix, too." }, { t: "Everybody checks the house to find where it’s coming from", why: "You can’t see it or smell it. Hunting for it keeps you breathing it." }, { t: "An adult turns off the water heater, and you wait to see if it helps", why: "The house is still full of gas. Get out first, and let the crew check it." }] },
          { ask: "The vent gets fixed. Where do the new alarms go?", answers: [{ t: "On every level and outside the bedrooms", ok: true, why: "That’s the advice from the Consumer Product Safety Commission and the U.S. Fire Administration. You have to hear one while you’re asleep." }, { t: "Right above the water heater in the basement", why: "Not over something that burns fuel. A little gas at startup can set it off, and you may not hear it from bed." }, { t: "In the kitchen, near the stove and the vent hood", why: "Kitchens cause false alarms, and then people take the batteries out." }] }],
        src: '<a href="https://www.usfa.fema.gov/prevention/life-safety-hazards/carbon-monoxide/">U.S. Fire Administration: carbon monoxide</a>' },
      { name: "Case 3: The warm tent", art: CO3, story: "Winter campout, 19°F, 9 PM. Light glows from Jalen and Mika’s tent, and it’s oddly quiet. You unzip the door a few inches.", checks: 3,
        clues: [{ t: "Look around inside from the door", key: true, say: "They carried the charcoal grill in after dinner. The coals are gray, still hot, with no smoke." }, { t: "Ask how they’re feeling", key: true, say: "“My head hurts,” says Jalen. Mika mumbles and doesn’t open their eyes." }, { t: "Check the tent vents", key: true, say: "Zipped shut to keep the warm air in." }, { t: "Check how full their water bottles are", say: "Half full, partly frozen." }, { t: "Look at the thermometer on the tree", say: "18°F and falling." }],
        stages: [
          { ask: "You’re at the open door. What’s the move?", answers: [{ t: "Open it wide, call them out into the air, and yell for a leader and 911", ok: true, why: "From outside, you can open the tent and get them into fresh air in seconds without crawling in. Mika is confused, so this is a 911 call." }, { t: "Carry the grill out first so that nobody gets burned", why: "You’d lean over the source and breathe it. People come out first." }, { t: "Open one vent a little, since the coals are nearly out", why: "Dying coals still give off carbon monoxide, and one vent can’t clear it." }, { t: "Let them sleep, and check on them again in half an hour", why: "Sleepy and confused is a danger sign here. They may not wake up." }] },
          { ask: "They’re out and shivering. “I feel better,” says Jalen. What next?", answers: [{ t: "Keep both in the open air, bundled up, until the medics check them", ok: true, why: "Feeling better doesn’t mean the gas has left the blood. Doctors treat this with oxygen." }, { t: "Air out the tent for ten minutes and put them back to bed", why: "They still need medical care, and Mika was confused." }, { t: "Walk them around camp to warm up and get their blood moving", why: "Exercise makes the body need more oxygen just when it has too little." }] }],
        after: "No stoves, heaters, lanterns or coals inside a tent, ever. Warm up with dry layers, food and a better sleeping pad.", src: '<a href="https://www.cpsc.gov/Newsroom/News-Releases/2026/CPSC-Warns-of-Generator-Carbon-Monoxide-and-Fire-Hazards-Ahead-of-Hurricane-Season">CPSC: generators and charcoal</a>' }]
  }));

  // ---------- 5: rescues where you stay safe ----------
  function ic(s) { return '<svg viewBox="0 0 48 48" fill="none" stroke="#223" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + s + '</svg>'; }
  var R = {
    call: { label: "Get help and call 911", icon: ic('<rect x="15" y="5" width="18" height="38" rx="4" fill="#33404A"/><rect x="18" y="10" width="12" height="24" fill="#DCEBF5"/><path d="M21 22h6M24 19v6" stroke="#A6321C" stroke-width="3"/>') },
    talk: { label: "Talk to them", icon: ic('<path d="M6 10h36v22H24l-9 9v-9H6z" fill="#F7F5EF"/><path d="M13 18h22M13 25h14"/>'), no: "Talking won’t fix this step, but keep your voice calm." },
    pole: { label: "Lie down and reach with a pole", icon: ic('<path d="M4 38h24" stroke-width="4"/><path d="M12 32L44 14" stroke="#7D5F2E" stroke-width="5"/><circle cx="8" cy="29" r="5" fill="#C98F62"/>') },
    rope: { label: "Throw a float on a rope", icon: ic('<circle cx="30" cy="18" r="11" fill="#F08A2E"/><circle cx="30" cy="18" r="4.500" fill="#fff"/><path d="M20 24q-8 4-6 10t-8 8" stroke="#7D5F2E"/>') },
    swim: { label: "Jump in after them", icon: ic('<path d="M4 36q5-5 10 0t10 0 10 0 10 0" stroke="#3E7CB1" stroke-width="3.500"/><circle cx="30" cy="20" r="5" fill="#C98F62"/><path d="M10 28l12-8 6 7"/>'), no: "A person who can’t breathe grabs whatever is closest and climbs. Trained lifeguards drown this way too. Stay out." },
    ice: { label: "Walk out on the ice", icon: ic('<path d="M4 36h40l-6 6H10z" fill="#DCEBF5"/><path d="M18 14v12l-5 10M18 26l7 9" stroke-width="4"/><circle cx="18" cy="9" r="4.500" fill="#C98F62"/><path d="M28 36l4 5 4-5" stroke="#3E7CB1"/>'), no: "The ice just broke under your friend. It will break under you as well. Stay on shore." },
    roll: { label: "Have them roll away from the hole", icon: ic('<path d="M6 36h36" stroke-width="3"/><rect x="10" y="22" width="28" height="11" rx="5" fill="#3E7CB1"/><path d="M16 12q10-7 18 2l-1-7M34 14l-7 1"/>'), no: "That’s for getting off thin ice." },
    dry: { label: "Dry clothes and blankets", icon: ic('<path d="M8 14h32v24H8z" fill="#C8453A"/><path d="M8 22h32M8 30h32" stroke="#F0B8A8" stroke-width="3"/>'), no: "They need something else first." },
    sdr: { label: "“Stop, drop and roll!”", icon: ic('<path d="M5 38h38" stroke-width="3"/><rect x="10" y="25" width="28" height="11" rx="5" fill="#B4531A"/><circle cx="13" cy="24" r="5" fill="#C98F62"/><path d="M20 12q9-7 17 1l0-7M37 13l-7 0"/>'), no: "Nothing is burning here." },
    smother: { label: "Cover with a heavy blanket or coat", icon: ic('<path d="M8 18q16-10 32 0v20H8z" fill="#7A4E8E"/><path d="M14 22v12M24 20v15M34 22v12" stroke="#DCC8E6"/>'), no: "There are no flames to put out." },
    run: { label: "Run for the lake", icon: ic('<circle cx="28" cy="9" r="5" fill="#C98F62"/><path d="M26 16l-6 12 8 5-2 10M20 28l-9 5M24 20l10 5" stroke-width="4"/>'), no: "Running fans the flames. Don’t let them run, not even toward water." },
    cool: { label: "Cool running water", icon: ic('<path d="M8 12h20q8 0 8 8v4h-8v-4H8z" fill="#B7C3CB"/><path d="M30 30v8M34 28v12M26 28v10" stroke="#3E8FCB" stroke-width="3.5"/>'), no: "Cooling a burn with water comes after the danger is over." },
    peel: { label: "Pull off the stuck sleeve", icon: ic('<path d="M10 14h18l10 12-8 7-8-8v16H10z" fill="#E9C99A"/><path d="M32 12l9-6M36 18l9-2" stroke="#A6321C"/>'), no: "Leave cloth that’s stuck to burned skin. Doctors will take care of it." },
    cover: { label: "Loose, clean, dry cover", icon: ic('<path d="M7 16q17-8 34 0v18q-17 6-34 0z" fill="#fff"/><path d="M13 20v11M20 18v14M28 18v14M35 20v11" stroke="#AAB"/>'), no: "Not yet." },
    stay: { label: "Stay with them and watch", icon: ic('<circle cx="16" cy="14" r="6" fill="#C98F62"/><circle cx="33" cy="18" r="6" fill="#8A5A3B"/><path d="M6 40q0-16 10-16t10 14M24 40q0-12 9-12t9 12" fill="#DCEBF5"/>'), no: "There’s still something to do first." }
  };
  function swimmer(x, y, up, press) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="' + (press ? "M-18 6q-14 -8 -26 -2M18 6q14 -8 26 -2" : "M-20 4q-4-22-12-28M20 4q4-22 12-28") + '" stroke="#A9714B" stroke-width="9" stroke-linecap="round" fill="none"' + (up ? "" : ' opacity="0"') + '/><path d="M-24 14q4-18 24-18t24 18z" fill="#F2B632" stroke="#8A5A0E" stroke-width="2"/><circle cy="-14" r="15" fill="#A9714B" stroke="#4A3324" stroke-width="2"/><path d="M-15 -14q0-17 15-17t15 17q-8-9-15-9t-15 9z" fill="#2E211A"/><circle cx="-5" cy="-12" r="2" fill="#1B1F1D"/><circle cx="5" cy="-12" r="2" fill="#1B1F1D"/>' + (up ? '<ellipse cy="-4" rx="4" ry="3.500" fill="#5A2418"/>' : '<path d="M-5 -5q5 4 10 0" stroke="#5A2418" stroke-width="2" fill="none"/>') + '</g>'; }
  /* a helper lying on the shore, head to the right */
  function prone(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-78 4H-30" stroke="#33404A" stroke-width="15" stroke-linecap="round"/><path d="M-32 2H6" stroke="#1F4D3A" stroke-width="22" stroke-linecap="round"/><path d="M8 4l26 4" stroke="#C98F62" stroke-width="9" stroke-linecap="round"/><circle cx="22" cy="-12" r="13" fill="#C98F62" stroke="#6E4A28" stroke-width="2"/><path d="M9 -12q-1-15 13-15 9 0 12 8-14-2-17 9z" fill="#2E211A"/></g>'; }
  function tags(l) { l = l.filter(Boolean); return l.map(function (t, i) { return '<g transform="translate(10 ' + (10 + i * 28) + ')"><rect width="' + (t.length * 8 + 22) + '" height="24" rx="12" fill="#1E7145"/>' + T(11, 17, t, { f: "#FFFFFF", b: 1 }) + '</g>'; }).join(""); }
  function iceArt(d) {
    var s = '<rect width="400" height="280" fill="#DCEBF5"/><path d="M0 92q60-34 130-14t120-14 150 8v40H0z" fill="#9DB8A4"/><rect y="106" width="400" height="174" fill="#EAF3F8"/><path d="M0 214q70-18 118 0t50 66H0z" fill="#B9C79A" stroke="#8FA06E" stroke-width="3"/><path d="M200 130l40 18-20 26M340 120l-30 24 26 20" stroke="#B5CBD8" stroke-width="2.500" fill="none"/>', out = d.rope, home = d.dry;
    s += '<path d="M250 190l22-20 40-6 38 12 14 24-24 20-52 4-32-14z" fill="#3B6F96" stroke="#17406B" stroke-width="3"/>';
    if (!out) s += swimmer(300, 196, !d.talk) + '<path d="M262 206q10-6 20 0t20 0 20 0 20 0" stroke="#A9CBE2" stroke-width="3" fill="none"/>';
    else if (!home) s += '<g transform="translate(' + (d.roll ? 204 : 226) + ' ' + (d.roll ? 214 : 176) + ')"><path d="M-14 0H34" stroke="#F2B632" stroke-width="20" stroke-linecap="round"/><path d="M34 2h38" stroke="#33404A" stroke-width="13" stroke-linecap="round"/><circle cx="-30" cy="-2" r="13" fill="#A9714B" stroke="#4A3324" stroke-width="2"/><path d="M-42 -4q2-13 14-12-8 8-6 20-8 0-8-8z" fill="#2E211A"/></g>' + (d.roll ? '<path d="M240 196q-14-16-34-8l6-8M206 188l10 4" stroke="#17406B" stroke-width="3.500" fill="none" stroke-linecap="round"/>' : "");
    if (home) s += '<g transform="translate(118 246)"><path d="M-26 6q0-40 26-40t26 40z" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/><circle cy="-44" r="15" fill="#A9714B" stroke="#4A3324" stroke-width="2"/><path d="M-15 -44q0-17 15-17t15 17q-8-9-15-9t-15 9z" fill="#2E211A"/><path d="M-5 -36q5 4 10 0" stroke="#5A2418" stroke-width="2" fill="none"/></g>' + person(58, 256, "#C98F62", "#1F4D3A", 2);
    else s += d.pole || d.rope ? prone(100, 232) : person(76, 246, "#C98F62", "#1F4D3A", 2.200);
    if (d.pole && !d.rope) s += '<path d="M132 238L232 204" stroke="#7D5F2E" stroke-width="7" stroke-linecap="round"/>' + T(236, 246, "3 feet short", { b: 1, s: 15 });
    if (d.rope && !d.roll) s += '<path d="M134 240q50 -6 84 -54" stroke="#B4531A" stroke-width="4" fill="none"/>';
    return svg(400, 280, s + tags([d.call && "911 is on the way", d.dry && "Warm and dry"]));
  }
  function poolArt(d) {
    var s = '<rect width="400" height="280" fill="#DCEBF5"/><path d="M0 84q80-30 170-10t230-6v44H0z" fill="#7FA37A"/><rect y="104" width="400" height="176" fill="#4E8DB8"/><path d="M150 134q20-8 40 0t40 0 40 0 40 0M230 250q20-8 40 0t40 0 40 0M300 118q12-6 24 0t24 0" stroke="#8FC1E0" stroke-width="3" fill="none"/><path d="M0 206h150v26H0z" fill="#C9A46B" stroke="#7D5F2E" stroke-width="3"/><path d="M30 206v26M62 206v26M94 206v26M124 206v26" stroke="#7D5F2E" stroke-width="2"/><path d="M24 232v48M118 232v48" stroke="#7D5F2E" stroke-width="10"/>', safe = d.stay;
    if (safe) s += person(54, 206, "#C98F62", "#1F4D3A", 2.200) + '<g transform="translate(106 200)"><path d="M-22 6q0-36 22-36t22 36z" fill="#7A4E8E" stroke="#4E3060" stroke-width="3"/><circle cy="-38" r="14" fill="#A9714B" stroke="#4A3324" stroke-width="2"/><path d="M-14 -38q0-16 14-16t14 16q-7-8-14-8t-14 8z" fill="#2E211A"/><path d="M-5 -31q5 4 10 0" stroke="#5A2418" stroke-width="2" fill="none"/></g>';
    else {
      s += d.pole || d.rope ? prone(96, 194) : person(100, 206, "#C98F62", "#1F4D3A", 2.200);
      var x = d.rope ? 214 : 300; s += swimmer(x, 190, !d.rope, true) + '<path d="M' + (x - 34) + ' 202q9-6 17 0t17 0 17 0 17 0" stroke="#CFE4F2" stroke-width="3.500" fill="none"/>';
      if (d.pole && !d.rope) s += '<path d="M130 202L238 196" stroke="#F7F5EF" stroke-width="6" stroke-linecap="round"/>' + T(204, 236, "Too short", { b: 1, s: 15, f: "#FFFFFF" });
      if (d.rope) s += '<path d="M130 202q24 14 52 6" stroke="#F7F5EF" stroke-width="4" fill="none"/><circle cx="196" cy="206" r="15" fill="none" stroke="#F08A2E" stroke-width="9"/>';
    }
    return svg(400, 280, s + tags([d.call && "Help is coming", d.stay && "Safe on the dock"]));
  }
  function flameArt(d) {
    var s = '<rect width="400" height="280" fill="#E8EFE0"/><path d="M0 96L60 40l52 50 60-62 64 66 60-48 104 58v80H0z" fill="#8FAE88"/><rect y="170" width="400" height="110" fill="#B9C79A"/><rect x="286" y="142" width="96" height="12" rx="3" fill="#C9A46B" stroke="#7D5F2E" stroke-width="2.500"/><path d="M298 154v58M370 154v58" stroke="#7D5F2E" stroke-width="7"/><rect x="312" y="124" width="44" height="18" rx="4" fill="#5C6368" stroke="#33404A" stroke-width="2.500"/><path d="M326 124q0-10 8-14 8 6 6 14z" fill="#3E7CB1"/>';
    function fl(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-10 6q-8-14 5-28 2 9 7 11 1-12 8-16-1 12 5 18 5 10-5 15z" fill="#E8792B" stroke="#A6321C" stroke-width="2"/><path d="M-3 6q-3-8 5-14 6 8 1 14z" fill="#F2B632"/></g>'; }
    if (!d.sdr) s += person(160, 246, "#E0AC7E", "#7A4E8E", 3.600) + fl(198, 206, 1.25) + fl(190, 190, .8);
    else if (d.cool) s += '<g transform="translate(168 250)"><path d="M-34 6q0-54 34-54t34 54z" fill="#7A4E8E" stroke="#4E3060" stroke-width="3"/><circle cy="-62" r="21" fill="#E0AC7E" stroke="#6E4A28" stroke-width="2"/><path d="M-21 -62q0-24 21-24t21 24q-11-12-21-12t-21 12z" fill="#2E211A"/><path d="M-7 -52q7 5 14 0" stroke="#5A2418" stroke-width="2.500" fill="none"/><path d="M26 -26l40 6" stroke="#E0AC7E" stroke-width="12" stroke-linecap="round"/>' + (d.cover ? '<path d="M42 -24l20 3" stroke="#FFFFFF" stroke-width="17" stroke-linecap="round"/>' : '<path d="M42 -23l16 2" stroke="#D9603F" stroke-width="10" stroke-linecap="round"/><path d="M48 -66q-2 20 0 38M56 -66q2 20 0 40" stroke="#3E8FCB" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 -88l34 -14 8 18-32 14z" fill="#5E9A5A" stroke="#33404A" stroke-width="2.500"/><path d="M44 -88l10 18-6 4-8-16z" fill="#DCEBF5" stroke="#33404A" stroke-width="2"/>') + '</g>' + (d.stay ? person(94, 252, "#8A5A3B", "#1F4D3A", 2.800) : "");
    else { s += '<g transform="translate(176 236)"><path d="M10 6h78" stroke="#33404A" stroke-width="22" stroke-linecap="round"/><path d="M-34 4H12" stroke="#7A4E8E" stroke-width="36" stroke-linecap="round"/><circle cx="-66" cy="-2" r="20" fill="#E0AC7E" stroke="#6E4A28" stroke-width="2"/><path d="M-84 -6q2-20 22-17-14 10-10 32-12 0-12-15z" fill="#2E211A"/><path d="M-22 -10L-58 -4" stroke="#E0AC7E" stroke-width="10" stroke-linecap="round"/></g>';
      if (!d.smother) s += fl(170, 222, .8) + '<path d="M110 196q40-26 90-8l-10-10M200 188l-14 3" stroke="#33404A" stroke-width="4" fill="none" stroke-linecap="round"/>'; else if (!d.cool) s += '<path d="M126 218q50-22 104 0v36H126z" fill="#3E7CB1" stroke="#17406B" stroke-width="3"/>';
    }
    return svg(400, 280, s + tags([d.smother && "Fire is out", d.call && "911 called"]));
  }
  function L(t, u) { return '<a href="' + u + '">' + t + '</a>'; }
  SS.add("ep-rescue", SS.sim({
    title: "Save them and stay safe", kind: "Rescue simulation", intro: "Three people need help right now. Use the right thing at the right time, and don’t become the second victim.",
    safety: "Practice only. Real water, ice and fire rescues go to trained crews. Your job is to call <strong>911</strong>, stay out of danger, and help from where you are.",
    tools: R,
    scenes: [
      { id: "ice", name: "Thin ice", title: "Crack!", story: "Your friend Mateo ran out to get a hockey puck and broke through, 15 feet from shore. Mateo is holding the edge and gasping.", art: iceArt, tools: ["ice", "call", "talk", "pole", "rope", "roll", "dry", "swim"],
        steps: [{ need: "call", ask: "Mateo is in the water. What comes first?", say: "Call 911 or send someone to do it now. Cold water takes away strength fast, so start help moving right away." },
          { need: "talk", ask: "Help is on its way. Mateo is panicking.", say: "“Look at me. Slow your breathing. Turn back the way you came and kick your feet!” The ice Mateo crossed held once, so it’s likely the strongest." },
          { need: "pole", ask: "Mateo is holding on. How can you reach from shore?", say: "You lie flat on the bank and slide out a long branch. Good idea, but it’s 3 feet short." },
          { need: "rope", ask: "The branch won’t reach. What else is there?", say: "You toss a rope tied to a life jacket. Mateo loops it on and kicks while you pull from shore." },
          { need: "roll", ask: "Mateo is out on top of the ice, and starts to stand up!", say: "“Stay flat! Roll!” Lying down spreads out the weight, so the ice is less likely to break again." },
          { need: "dry", ask: "Mateo is on shore, soaked and shaking.", say: "Get Mateo someplace warm and out of the wind. Wet clothes off, dry layers on. The medics should check anyone who’s been in, even if they say they’re fine." }],
        no: { ice: R.ice.no }, early: { rope: "Call first. After that, try the simple reach before the throw.", dry: "Mateo is still in the water.", roll: "Mateo has to get out first.", pole: "Get help moving first, and help Mateo calm down.", talk: "Send for help first. It takes seconds." },
        after: "The order is preach, reach, throw, row, and never go. A light boat pushed across the ice is for people who’ve practiced it.", src: L("Minnesota DNR: what if someone else falls in?", "https://dnr.state.mn.us/safety/ice/saving.html") },
      { id: "lake", name: "Off the dock", title: "Too quiet", story: "At the lake, a swimmer about 14 feet from the dock is upright in the water, head back, arms pressing down. There’s no calling out. A drowning person usually can’t.", art: poolArt, tools: ["swim", "call", "pole", "rope", "stay", "run", "dry"],
        steps: [{ need: "call", ask: "You’re on the dock with one other Scout. What’s first?", say: "Shout for the lifeguard and send your buddy to call 911. You keep your eyes on the swimmer the whole time." },
          { need: "pole", ask: "Now, how do you help from the dock?", say: "Lie down on your belly so you can’t be pulled in, and reach out with a pole. The swimmer has drifted, and it’s too short." },
          { need: "rope", ask: "The pole doesn’t reach. What next?", say: "Throw a ring with a line just past the swimmer, then draw it to their hands. Stay low, lean back and pull them in slowly." },
          { need: "stay", ask: "The swimmer is on the ladder, coughing hard.", say: "Help them up, keep them warm and stay with them until medics check them. If they aren’t breathing, start CPR." }],
        no: { run: "This swimmer has seconds, not minutes, and you have what you need right here on the dock." }, early: { rope: "Good thinking. First get help coming, then try the simple reach.", pole: "Get help coming first, while you keep watching the swimmer.", stay: "The swimmer is still in the water.", dry: "Later. The swimmer is still in the water." },
        after: "Reach or throw, don’t go. Only trained rescuers with equipment should enter the water.", src: L("American Red Cross: reach or throw, don’t go", "https://www.redcross.org/content/dam/redcross/training-services/whale-tales/pdfs/Lesson_8_FINAL.pdf") },
      { id: "sleeve", name: "Sleeve on fire", title: "Loose sleeve, hot stove", story: "Ava reaches over a camp stove, and one loose sleeve catches fire. Ava turns to run.", art: flameArt, tools: ["run", "sdr", "smother", "cool", "peel", "cover", "call", "stay"],
        steps: [{ need: "sdr", ask: "Flames are climbing Ava’s arm. What do you shout?", say: "Ava stops, drops to the ground, covers up with both hands over the face, and rolls over and over." },
          { need: "smother", ask: "One small flame is still going. How can you help without getting burned?", say: "A heavy blanket or coat over the flames cuts off the air. Keep your own hair and sleeves out of the way." },
          { need: "cool", ask: "The fire’s out. Ava’s forearm is burned.", say: "Run cool, not cold, water over the burn for at least 10 minutes. Slip off the ring and watch before the swelling starts." },
          { need: ["call"], ask: "There are blisters across Ava’s hand.", say: "Burns on hands, faces, feet or joints, or big or deep ones anywhere, need medical care right away. Get your leader and make the call." },
          { need: "cover", ask: "What goes on the burn while you wait?", say: "A loose, clean, dry cover. No ice, no butter, and don’t break the blisters." },
          { need: "stay", ask: "Ava is shaky and says, “I’m cold.”", say: "Turn off the stove, sit with Ava, and keep Ava warm. If Ava’s skin turns cold and clammy, or Ava gets confused or weak, tell the dispatcher." }],
        early: { cool: "Put the fire out first.", smother: "That helps too. But stopping Ava from running comes first, and it takes one second.", cover: "Cool it first. Covering a hot burn traps the heat.", call: "Yes, soon. The next few seconds matter most.", stay: "There’s more to do before you can sit with Ava." },
        after: "Say it out loud when you practice: stop, drop, cover your face, and roll.", src: L("U.S. Fire Administration: stop, drop and roll", "https://www.usfa.fema.gov/gallery/pictographs/stop-drop-roll.html") + "; " + L("Mayo Clinic: burns", "https://www.mayoclinic.org/first-aid/first-aid-burns/basics/art-20056649") }]
  }));

  // ---------- 7: build and carry a blanket stretcher ----------
  function litterBuild(n) {
    var cloth = '#7FA3C7', two = '#4F7FAE', edge = '#2C4F73';
    function bl(x, w, c) { return '<rect x="' + x + '" y="62" width="' + w + '" height="150" fill="' + c + '" stroke="' + edge + '" stroke-width="3"/>'; }
    function pole(x) { return '<path d="M' + x + ' 34V240" stroke="#4E3115" stroke-width="15" stroke-linecap="round"/><path d="M' + x + ' 34V240" stroke="#9A6A38" stroke-width="10" stroke-linecap="round"/>'; }
    function arrow(x1, x2, y) { var d = x2 > x1 ? -1 : 1; return '<path d="M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y - 26) + ' ' + x2 + ' ' + y + 'l' + 12 * d + ' -10m' + -12 * d + ' 10l' + 13 * d + ' 6" fill="none" stroke="#A6321C" stroke-width="4" stroke-linecap="round"/>'; }
    var s = '';
    if (n === 0) s = bl(40, 280, cloth) + '<path d="M180 66V208" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>';
    if (n === 1) s = bl(40, 280, cloth) + '<path d="M180 66V208" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>' + pole(138);
    if (n === 2) s = bl(138, 182, cloth) + bl(138, 98, two) + pole(138) + arrow(70, 128, 60);
    if (n === 3) s = bl(138, 182, cloth) + bl(138, 98, two) + pole(138) + pole(226);
    if (n >= 4) s = bl(138, 88, two) + pole(138) + pole(226) + (n === 4 ? arrow(300, 238, 60) : '');
    if (n === 5) s += '<g stroke-linecap="round"><path d="M172 160V204M192 160V204" stroke="#33404A" stroke-width="13"/><path d="M182 116V152" stroke="#F2B632" stroke-width="34"/><path d="M160 112l-4 40M204 112l4 40" stroke="#8A5A3B" stroke-width="9"/><circle cx="182" cy="84" r="15" fill="#8A5A3B" stroke="#4A3324" stroke-width="2"/><path d="M167 82q0-16 15-16t15 16q-6-7-15-7t-15 7z" fill="#2E211A"/></g>';
    return SS.scene(s + SS.caption(['Blanket flat, seen from above', 'First pole, a foot off the middle', 'Short side folded over the pole', 'Second pole, on top of both layers', 'The rest folded over the second pole', 'Tested low, with a healthy helper'][n]), '#E6EEDC');
  }
  function litterCarry(n) {
    var up = n >= 3, y = up ? 200 : 232, SK = ['#C98F62', '#6B4329', '#E0AC7E', '#8A5A3B', '#F2C9A5', '#A9714B'], SH = ['#1F6B45', '#7A4E8E', '#B4531A', '#2F6FA8'];
    function p(x, dy, i, low) { var g = person(x, 238 + dy, SK[i], SH[i % 4], 2.5); return low ? '<g transform="translate(0 238) scale(1 .76) translate(0 -238)">' + g + '</g>' : g; }
    var s = '<path d="M0 238h360v20H0z" fill="#8FAE72"/>', low = n === 2;
    if (n === 4) s += [118, 160, 202, 244].map(function (x, k) { return person(x, 140, SK[(k + 1) % 6], '#5B6770', 1.7); }).join('') + '<text x="181" y="58" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#1B1F1D">fresh team, ready to swap</text>';
    s += p(84, -8, 1, low) + p(276, -8, 3, low);
    s += '<path d="M52 ' + y + 'H308" stroke="#4E3115" stroke-width="10" stroke-linecap="round"/><path d="M52 ' + y + 'H308" stroke="#9A6A38" stroke-width="6" stroke-linecap="round"/><path d="M112 ' + (y - 4) + 'H250v9Q181 ' + (y + 16) + ' 112 ' + (y + 5) + 'z" fill="#4F7FAE" stroke="#2C4F73" stroke-width="2"/>';
    s += '<g stroke-linecap="round" transform="translate(0 ' + (y - 14) + ')"><path d="M196 0H240" stroke="#33404A" stroke-width="13"/><path d="M150 0H188" stroke="#F2B632" stroke-width="19"/><circle cx="127" cy="-2" r="11.500" fill="#A9714B" stroke="#4A3324" stroke-width="1.500"/><path d="M116 -4q0-11 13-11-7 9-4 22-9-2-9-11z" fill="#2E211A"/></g>';
    if (n >= 1) s += '<g transform="translate(0 ' + (y - 14) + ')"><path d="M160 -13V15M184 -13V15M222 -10V15" stroke="#A6321C" stroke-width="5"/><path d="M112 9q14 7 28 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></g>';
    s += p(56, 0, 0, low) + p(304, 0, 2, low);
    if (n === 2 || n === 3) s += '<path d="M66 58h128a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H86l-16 22 2-22h-6a10 10 0 0 1-10-10V68a10 10 0 0 1 10-10z" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><text x="130" y="84" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#1B1F1D">' + (n === 2 ? '“Ready? Lift.”' : '“Small steps.”') + '</text>';
    return SS.scene(s + SS.caption(['One person on the stretcher, four to carry', 'Padded under the hollows and tied in', 'Everybody squats. One voice gives the call', 'Up together, level, and off you go', 'Trade before anyone’s hands give out'][n]), '#DCEBF5');
  }
  SS.add("ep-litter", SS.rehearse({ title: "Build a stretcher, then carry it", kind: "Rehearsal", intro: "Two jobs: fold a blanket around two poles so it holds a person, then lift and carry as a crew. Have a blanket and two broom handles beside you and copy along.",
    note: "Practice low, on grass, with a healthy person who has said yes and an adult to spot. Never move someone who may have a neck or back injury unless they’re in danger where they are.", parts: [
    SS.part("Build it", "A blanket and two strong poles, each longer than the person. No knots, no pins. Friction and the person’s own weight hold it.", litterBuild, [
      ["The blanket is flat on the ground. Where does the first pole go?", "Lengthwise, about a foot to one side of the middle", "Off the middle on purpose. That leaves a short side to fold and a long side to wrap.", [["Lengthwise, right on the outside edge", "Then there’s nothing to fold over it, so the pole just rolls away."], ["Straight across the middle, side to side", "The poles run from head to foot, so the carriers have handles."]], 1],
      ["Pole one is down. What next?", "Fold the short side over the pole, flat on the long side", "Now part of the blanket is two layers thick.", [["Roll the pole up in the short side a few times", "Rolling uses up the cloth, and it can unroll under weight."], ["Lay the second pole right beside the first", "Fold first. The second pole goes on top of both layers."]], 2],
      ["Now the second pole.", "On top of both layers, about two feet from the first", "About as wide as the person. Slide it in or out to fit.", [["On the single layer, out past the fold", "Then only one layer holds the weight, and it slips."], ["Under the blanket, so it doesn’t dig in", "Underneath, nothing wraps around it. It has to sit on top."]], 3],
      ["There’s blanket left over. Where does it go?", "Up and over the second pole, across to the first", "Every layer now pins the one below it. The person’s weight pulls it tight.", [["Tucked underneath, out of the way", "It has to come over the top, where the person’s weight can hold it."], ["Trimmed off so nobody trips", "That’s the piece that locks the stretcher together."]], 4],
      ["It looks great. Is it ready for the patient?", "Test it a few inches up with a healthy person as heavy as the patient", "If a pole cracks or the cloth slides, you find out six inches off the ground.", [["Yes, because the folds look tight", "Looks don’t hold weight. Test it first."], ["Test it by having someone bounce on it", "Bouncing can break good poles. Lift slowly and just hold."]], 5]
    ], ["Build one while you look at the picture", "Build it again without looking, then lift a full pack on it", "Lift a healthy helper a few inches and set them down gently"]),
    SS.part("Carry it", "Your helper is lying on the stretcher. You have four carriers and a few more people to trade in.", litterCarry, [
      ["Before anybody grabs a pole, what does the patient need?", "Padding under the head and knees, and ties to keep them from sliding", "Snug, not tight. Check that they can breathe easily and feel their toes.", [["Nothing, as long as you hurry", "On the first slope they’d slide. Every bump lands on the sore place."], ["One tight strap across the chest", "That makes it hard to breathe, and the legs still slide."]], 1],
      ["Four people reach for the poles. Who decides when to lift?", "One person at the head, out loud, after asking if everyone’s ready", "Everybody lifts on the same word, so the stretcher stays level.", [["Whoever is strongest, when they feel ready", "One corner goes up first, and the patient tips."], ["Nobody. Just watch each other and go", "Watching isn’t a signal. Somebody always starts late."]], 2],
      ["Everybody’s squatting. How do you come up?", "Straight back, push with your legs, all at once", "Legs are strong. Backs get hurt.", [["Bend over and pull with your arms", "That puts all the weight on your lower back."], ["Head end first, then the feet", "The patient would slide toward the low end."]], 3],
      ["Your fingers are getting tired after a few minutes. What now?", "Say so, and swap with a fresh carrier before your grip goes", "Rescue teams trade about every 10 to 15 minutes. Setting it down to swap is fine.", [["Hang on until you reach the shelter", "Grips give out without warning, and the patient falls."], ["Walk faster to get it over with", "Fast is bumpy, and it wears everybody out sooner."]], 4]
    ], ["Lift, hold and lower a loaded stretcher three times, with one person calling", "Carry a healthy helper 25 yards on flat grass with four on the handles", "Carry again and swap one carrier, while someone else watches the patient’s face"])
  ] }));
})();
