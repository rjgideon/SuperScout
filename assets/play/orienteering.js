/* Games for Orienteering */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  function deg(a) { return ((Math.round(a) % 360) + 360) % 360; }

  SS.add("or-compass", SS.custom({
    title: "Compass trainer", kind: "Simulation", intro: "Set the bearing on the dial, then turn your whole body until the red needle sits inside the orienting arrow. Then you’re facing the right way.",
    mount: function (body, api) {
      var goal, dial = 0, face = Math.floor(Math.random() * 36) * 10, n = 0, tries = 0, art = SS.svg(""), fb = SS.feedback(), ask = h("p.pl-ask"), N = 4;
      function draw() {
        // the baseplate always points up the screen; the needle points to north, which is -face
        var i, s = '<svg viewBox="0 0 320 380"><rect width="320" height="380" fill="#DCE8D3"/><rect x="60" y="20" width="200" height="344" rx="16" fill="#fff" fill-opacity=".85" stroke="#66747F" stroke-width="4"/><path d="M160 32v52M160 32l-13 20M160 32l13 20" stroke="#C8453A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M76 346h168" stroke="#66747F" stroke-width="2"/>';
        for (i = 0; i < 17; i++) s += '<path d="M' + (80 + i * 10) + " 346v-" + (i % 5 ? 6 : 12) + '" stroke="#66747F" stroke-width="2"/>';
        s += '<g transform="rotate(' + -dial + ' 160 215)"><circle cx="160" cy="215" r="92" fill="#17406B" stroke="#0E2A47" stroke-width="4"/><circle cx="160" cy="215" r="66" fill="#EAF3FA" stroke="#0E2A47" stroke-width="3"/>';
        for (i = 0; i < 36; i++) s += '<path d="M160 126v' + (i % 3 ? 6 : 11) + '" stroke="#fff" stroke-width="2" transform="rotate(' + i * 10 + ' 160 215)"/>';
        [["N", 0], ["30", 30], ["60", 60], ["E", 90], ["120", 120], ["150", 150], ["S", 180], ["210", 210], ["240", 240], ["W", 270], ["300", 300], ["330", 330]].forEach(function (t) { s += '<text x="160" y="146" text-anchor="middle" font-family="Arial" font-size="' + (t[0].length > 1 ? 12 : 17) + '" font-weight="700" fill="' + (t[0] === "N" ? "#FF9A8A" : "#fff") + '" transform="rotate(' + t[1] + ' 160 215)">' + t[0] + "</text>"; });
        s += '<path d="M128 170v90M192 170v90" stroke="#9DB4C8" stroke-width="2"/><path d="M148 262V186l12-20 12 20v76" fill="#F9D5CF" stroke="#C8453A" stroke-width="3"/></g>';
        s += '<g transform="rotate(' + -face + ' 160 215)"><path d="M160 160l9 55h-18z" fill="#C8453A" stroke="#7D2A20" stroke-width="1.5"/><path d="M160 270l9-55h-18z" fill="#fff" stroke="#66747F" stroke-width="1.5"/><circle cx="160" cy="215" r="5" fill="#223"/></g><path d="M160 108v22" stroke="#FFD66B" stroke-width="5"/>';
        art.innerHTML = s + "</svg>";
      }
      function round() { goal = 10 * (1 + Math.floor(Math.random() * 35)); ask.textContent = "Leg " + (n + 1) + " of " + N + ": follow a bearing of " + goal + "°."; draw(); }
      var s1 = SS.slider("Turn the dial", 0, 355, 5, dial, function (v) { return v + "°"; }, function (v) { dial = v; draw(); }), s2 = SS.slider("Turn your body", 0, 355, 5, face, function (v) { return "turning"; }, function (v) { face = v; draw(); });
      s2.querySelector("output").hidden = true;
      var go = SS.btn("Go this way", function () {
        tries++; if (dial !== goal) { fb.say(false, "First set the dial: put " + goal + "° at the yellow index line. It reads " + dial + "° now."); return; }
        var off = deg(face - goal); if (off > 180) off -= 360; if (Math.abs(off) > 5) { fb.say(false, Math.abs(Math.abs(off) - 180) < 15 ? "The white end is in the arrow! You’d walk exactly the wrong way. Red goes in the shed." : "Now turn your body, not the dial, until the red needle is inside the red arrow."); return; }
        n++; if (n === N) { go.remove(); fb.reset(); api.finish(tries <= N + 1 ? 3 : tries < N + 5 ? 2 : 1, 3, "<p>Remember it as “red in the shed.” Then pick a tree or rock straight ahead, walk to it, and check again.</p>", "Right on course.", true); return; } fb.say(true, "Red in the shed. Look up, pick a landmark, and walk."); round();
      });
      art.style.maxWidth = "320px"; art.style.margin = "0 auto"; body.appendChild(ask); body.appendChild(h("div.pl-panel", art, h("div", s1, s2, h("p.pl-actions", go), fb))); round();
      api._t = function () { dial = goal; face = goal; go.click(); };
    }, selftest: function (host, assert, api) { for (var i = 0; i < 4; i++) api._t(); assert(host.querySelector(".pl-end") && SS.best("or-compass") === 3, "compass ends"); }
  }));

  SS.add("or-contour", SS.custom({
    title: "Slice the hill", kind: "Simulation", intro: "Contour lines are what you’d see if water rose up a hill and left a ring at each height. Raise the water and change the hill.",
    mount: function (body, api) {
      var steep = 50, wl = 0, iv = 20, art = SS.svg(""), cap = h("p", { "aria-live": "polite" }), seen = {};
      function hx(y, side) { var f = Math.sqrt(1 - y / 100), k = side < 0 ? 1 - steep / 140 : 1; return side * f * 105 * k; } // half width at height y
      function draw() {
        var s = '<svg viewBox="0 0 480 300"><rect width="480" height="300" fill="#F4F7FA"/><text x="130" y="22" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#223">From the side</text><text x="360" y="22" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#223">On the map</text>', y, p = "", q = "";
        for (y = 0; y <= 100; y += 2) { p += (y ? "L" : "M") + (130 + hx(y, -1)) + " " + (250 - y * 1.9); q = "L" + (130 + hx(y, 1)) + " " + (250 - y * 1.9) + q; } s += '<path d="' + p + q + 'z" fill="#A9CB8F" stroke="#56683B" stroke-width="3"/>';
        for (y = iv; y < 100; y += iv) s += '<path d="M' + (130 + hx(y, -1)) + " " + (250 - y * 1.9) + "H" + (130 + hx(y, 1)) + '" stroke="#A5672F" stroke-width="2" stroke-dasharray="5 4"/><text x="6" y="' + (254 - y * 1.9) + '" font-family="Arial" font-size="12" fill="#A5672F">' + y + " m</text>";
        if (wl) s += '<path d="M10 ' + (250 - wl * 1.9) + "H250V250H10z" + '" fill="#5BB4FF" opacity=".45"/>';
        s += '<rect x="262" y="40" width="200" height="220" fill="#fff" stroke="#C9D6E4" stroke-width="2"/>';
        for (y = 0; y < 100; y += iv) { var a = hx(y, -1) * .85, b = hx(y, 1) * .85; s += '<ellipse cx="' + (360 + (a + b) / 2) + '" cy="150" rx="' + (b - a) / 2 + '" ry="' + (b - a) / 2 * 1.0 + '" fill="' + (wl > y ? "#5BB4FF" : "none") + '" fill-opacity=".22" stroke="#A5672F" stroke-width="' + (y === 0 ? 3 : 2) + '"/>'; }
        art.innerHTML = s + "</svg>"; cap.innerHTML = steep > 60 ? "The left side is a cliff now, and its lines are squeezed together. <strong>Close lines mean steep.</strong>" : steep < 25 ? "Both sides slope the same, so the rings are even." : "The left side is steeper, so its lines are closer together.";
      }
      function u(k) { seen[k] = 1; draw(); if (Object.keys(seen).length === 3) api.star(3); }
      [art, cap, SS.slider("How steep is the left side?", 0, 90, 5, steep, function (v) { return v < 25 ? "gentle" : v < 60 ? "steep" : "cliff"; }, function (v) { steep = v; u("s"); }), SS.slider("Water level", 0, 95, 5, wl, function (v) { return v + " m"; }, function (v) { wl = v; u("w"); }), SS.slider("Contour interval", 10, 50, 10, iv, function (v) { return "every " + v + " m"; }, function (v) { iv = v; u("i"); })].forEach(function (x) { body.appendChild(x); }); draw();
    },
    /* Moves each slider the way a Scout would: the star comes only after all three have been tried, and a cliff says its lines bunch up. */
    selftest: function (host, assert) {
      var s = [].slice.call(host.querySelectorAll("input[type=range]")), cap = host.querySelector(".pl-body > p");
      function set(i, v) { s[i].value = v; s[i].dispatchEvent(new Event("input")); }
      assert(s.length === 3, "three sliders");
      set(0, 90); assert(/cliff/.test(cap.textContent) && /Close lines mean steep/.test(cap.textContent), "a cliff explains close lines");
      set(0, 10); assert(/even/.test(cap.textContent), "gentle sides give even rings");
      set(1, 40); assert(SS.best("or-contour") === 0, "no star before all three sliders are tried");
      set(2, 10); assert(SS.best("or-contour") === 3, "three stars after trying all three sliders");
      assert(host.querySelectorAll(".pl-art ellipse").length === 10, "every 10 m gives ten rings");
    }
  }));

  function tm(s) { return '<svg viewBox="0 0 130 90" width="130" height="90"><rect width="130" height="90" rx="6" fill="#F9F6EA"/><g fill="none" stroke="#A5672F" stroke-width="2.2">' + s + "</g></svg>"; }
  SS.add("or-terrain", SS.match({
    title: "Name that landform", intro: "Match the contour pattern to the land.", left: "Contours", right: "Landform", take: 6,
    pairs: [
      [tm('<ellipse cx="65" cy="45" rx="54" ry="36"/><ellipse cx="65" cy="45" rx="35" ry="23"/><ellipse cx="65" cy="45" rx="15" ry="10"/>'), "Hill", "Closed rings that climb to a top."],
      [tm('<ellipse cx="65" cy="45" rx="50" ry="33"/><ellipse cx="65" cy="45" rx="27" ry="18"/><path d="M65 12v7M65 78v-7M15 45h7M115 45h-7M30 20l5 5M100 20l-5 5M30 70l5-5M100 70l-5-5M65 27v5M65 63v-5M38 45h5M92 45h-5"/>'), "Depression or pit", "Ticks point down into the hole."],
      [tm('<ellipse cx="33" cy="45" rx="22" ry="20"/><ellipse cx="97" cy="45" rx="22" ry="20"/><ellipse cx="33" cy="45" rx="9" ry="8"/><ellipse cx="97" cy="45" rx="9" ry="8"/><path d="M4 12Q34 2 65 24Q96 2 126 12M4 78Q34 88 65 66Q96 88 126 78"/>'), "Saddle", "A low spot between two high ones."],
      [tm('<path d="M8 14Q60 12 100 45Q60 78 8 76M8 27Q50 26 80 45Q50 64 8 63M8 38Q36 38 55 45Q36 52 8 52"/><path d="M110 45h12" stroke-dasharray="3 3"/><text x="8" y="10" font-size="9" fill="#A5672F" stroke="none" font-family="Arial">high</text>'), "Ridge or spur", "The V or U points downhill, away from the high ground."],
      [tm('<path d="M8 14Q60 12 100 45Q60 78 8 76M8 27Q50 26 80 45Q50 64 8 63"/><path d="M8 45H124" stroke="#2F6FA8" stroke-width="3"/><text x="8" y="10" font-size="9" fill="#A5672F" stroke="none" font-family="Arial">low</text>'), "Valley with a stream", "The V points uphill, toward the high ground."],
      [tm('<path d="M10 20Q60 26 120 18M10 26Q60 32 120 24M10 32Q60 38 120 30M10 38Q60 44 120 36M10 44Q60 50 120 42M10 50Q60 56 120 48"/>'), "Steep slope", "Lines close together."],
      [tm('<path d="M10 14Q60 20 120 10M10 46Q60 52 120 42M10 78Q60 84 120 74"/>'), "Gentle slope", "Lines far apart."]
    ]
  }));

  SS.add("or-decl", SS.custom({
    title: "Beat the declination", kind: "Map math", intro: "Set your compass so you walk where the map says. Five quick ones.",
    mount: function (body, api) {
      var n = 0, score = 0, fb = SS.feedback(), box = h("div");
      function round() {
        SS.clear(box); if (n === 5) { api.finish(score, 5, "<p>East, subtract. West, add. Orienteering maps skip this, because their north lines already point to magnetic north.</p>"); return; }
        var east = Math.random() < .5, d = 2 + Math.floor(Math.random() * 13), b = 30 + 5 * Math.floor(Math.random() * 60), ans = deg(east ? b - d : b + d); api._t = ans; var a = (east ? 1 : -1) * d * 2.2;
        box.appendChild(SS.svg('<svg viewBox="0 0 480 170" style="max-width:480px"><rect width="480" height="170" fill="#EEF3F8"/><path d="M120 150V28M120 28l-8 14M120 28l8 14" stroke="#223" stroke-width="4" fill="none"/><g transform="rotate(' + a + ' 120 150)"><path d="M120 150V38M120 38l-8 14M120 38l8 14" stroke="#C8453A" stroke-width="4" fill="none"/></g><g font-family="Arial" font-weight="700" fill="#223"><text x="200" y="60" font-size="19">Map bearing: ' + b + '°</text><text x="200" y="92" font-size="19" fill="#C8453A">Declination: ' + d + "° " + (east ? "east" : "west") + '</text><text x="120" y="20" text-anchor="middle" font-size="13">true north</text></g></svg>'));
        box.appendChild(h("p.pl-q", "What do you set on the compass?")); var ch = h("div.pl-choices", SS.shuffle([ans, deg(east ? b + d : b - d), b]).map(function (v) { return h("button.pl-choice", { type: "button", onclick: function () { var ok = v === ans; if (ok) score++; n++; fb.say(ok, east ? "East declination: subtract. " + b + " − " + d + " = " + ans + "°." : "West declination: add. " + b + " + " + d + " = " + ans + "°."); SS.clear(ch); var nb = SS.btn(n === 5 ? "See how you did" : "Next", function () { fb.reset(); round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true }); } }, v + "°"); })); box.appendChild(ch);
      }
      body.appendChild(box); body.appendChild(fb); round();
    }, selftest: function (host, assert, api) { for (var i = 0; i < 5; i++) { [].filter.call(host.querySelectorAll(".pl-choice"), function (b) { return b.textContent === api._t + "°"; })[0].click(); host.querySelector(".pl-choices button").click(); } assert(SS.best("or-decl") === 3, "declination ends"); }
  }));

  SS.add("or-pace", SS.custom({
    title: "Map to paces", kind: "Tool", intro: "Measure a leg on your map, then see how many paces to count. One pace is two steps.",
    mount: function (body, api) {
      var v = { mm: 35, sc: 10000, p: 65 }, out = h("div", { "aria-live": "polite" }), used = {};
      function draw() { var m = v.mm * v.sc / 1000; SS.clear(out); out.appendChild(h("div.pl-stat", h("div", h("b", Math.round(m) + " m"), h("span", "on the ground")), h("div", h("b", String(Math.round(m / 100 * v.p))), h("span", "paces to count")))); if (Object.keys(used).length > 1) api.star(3); }
      var sel = h("select", { onchange: function () { v.sc = +sel.value; used.s = 1; draw(); } }, [[4000, "1:4,000 (sprint)"], [10000, "1:10,000 (orienteering)"], [15000, "1:15,000 (orienteering)"], [24000, "1:24,000 (USGS topo)"]].map(function (o) { return h("option", { value: o[0], selected: o[0] === 10000 }, o[1]); }));
      body.appendChild(SS.slider("Distance on the map", 1, 120, 1, v.mm, function (x) { return x + " mm"; }, function (x) { v.mm = x; used.m = 1; draw(); })); body.appendChild(SS.slider("Your paces per 100 m", 40, 100, 1, v.p, String, function (x) { v.p = x; used.p = 1; draw(); })); body.appendChild(h("p", h("label", "Map scale ", sel))); body.appendChild(out); draw();
    }, selftest: function (host, assert) { assert(/350 m/.test(host.textContent) && /228/.test(host.textContent), "35 mm is 350 m and 228 paces"); }
  }));

  SS.add("or-terms", SS.sort({
    title: "Which technique?", intro: "You’re mid-race. Name what you’re doing.", take: 9, bins: [{ id: "h", label: "Handrail" }, { id: "a", label: "Attack point" }, { id: "k", label: "Catching feature" }, { id: "o", label: "Aiming off" }, { id: "r", label: "Relocation" }],
    cards: [
      c("Running along a fence that heads your way", "h", "A line you can follow is a handrail."), c("Following a stream so you don’t need your compass", "h", "Fast and hard to get wrong."), c("Heading for a big trail junction 80 meters from the flag, then slowing down", "a", "Easy to find, close to the control."), c("Using a building near the control as your start for careful pacing", "a", "Go fast to it, then go fine."), c("“If I hit the road, I’ve gone too far.”", "k", "Something big behind the control that stops you."), c("A lake just past the flag", "k", "You can’t miss it."), c("Aiming left of the bridge on purpose so you know to turn right at the creek", "o", "Aim straight at it and miss, and you won’t know which way to turn."), c("Setting your bearing a few degrees off to be sure which side you’ll hit", "o", "A small error on purpose beats a surprise."), c("Stopping, turning the map to north, and matching the hills you see", "r", "Stop first. Don’t run while you’re lost."), c("Going back to the last place you were sure of", "r", "It costs a minute and saves ten.")
    ]
  }));

  function sy(s) { return '<svg viewBox="0 0 60 60" width="60" height="60"><rect x="1" y="1" width="58" height="58" fill="#fff" stroke="#223" stroke-width="2"/><g fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + s + "</g></svg>"; }
  SS.add("or-symbols", SS.match({
    title: "Control clue flash cards", intro: "Twenty-four official IOF symbols, a few at a time. Play it until you can name 20 for your counselor.", left: "Symbol", right: "Feature", take: 6,
    pairs: [
      [sy('<ellipse cx="30" cy="30" rx="17" ry="11"/>'), "Hill", "One contour ring."], [sy('<circle cx="30" cy="30" r="8" fill="#111"/>'), "Knoll", "A small, clear mound. Solid dot."], [sy('<path d="M20 12q9 18 0 36M40 12q-9 18 0 36"/>'), "Saddle", "Two hills facing each other."], [sy('<ellipse cx="30" cy="30" rx="17" ry="11"/><path d="M13 30h10M47 30H37"/>'), "Depression", "A ring with ticks pointing in."], [sy('<path d="M19 17l11 26 11-26"/>'), "Pit", "A V, like the hole itself."], [sy('<path d="M19 45l11-30 11 30"/>'), "Erosion gully", "An upside-down V."],
      [sy('<path d="M10 36V24h40v12M23 24v12M37 24v12"/>'), "Cliff", "Teeth on the drop side."], [sy('<path d="M30 15l16 29H14z" fill="#111"/>'), "Boulder", "One solid triangle."], [sy('<g fill="#111" stroke-width="1"><path d="M16 12l6 10H10zM44 12l6 10H38zM30 25l6 10H24zM16 38l6 10H10zM44 38l6 10H38z"/></g>'), "Boulder field", "Many solid triangles."],
      [sy('<ellipse cx="30" cy="30" rx="20" ry="13"/><path d="M20 33q3-8 6 0t6 0 6 0"/>'), "Lake", "Waves in a ring."], [sy('<path d="M10 12q8-3 8 5t8 5 8 5 8 5 8 5q3 6 0 10"/>'), "Stream", "A wavy line."], [sy('<path d="M22 14h16M14 22h32M10 30h40M14 38h32M22 46h16"/>'), "Marsh", "A stack of flat lines."], [sy('<circle cx="30" cy="23" r="11"/><path d="M20 45q3-8 6 0t6 0 6 0"/>'), "Well", "A round hole over water."],
      [sy('<path d="M30 12l18 18-18 18-18-18z"/>'), "Open land", "An empty diamond."], [sy('<circle cx="30" cy="30" r="16" stroke-dasharray="1 9.05"/>'), "Clearing", "A ring of dots."], [sy('<path d="M14 26l20 20M20 20l20 20M26 14l20 20M46 26L26 46M40 20L20 40M34 14L14 34"/>'), "Thicket", "Crisscross, like branches."], [sy('<path d="M30 12l10 26H20zM30 38v10"/>'), "Prominent tree", "A tiny tree."],
      [sy('<path d="M12 48L48 12"/>'), "Road", "A solid line."], [sy('<path d="M12 48L48 12" stroke-dasharray="11 9"/>'), "Path", "A dashed line."], [sy('<path d="M10 50L50 10"/><g fill="#111" stroke-width="2"><circle cx="18" cy="42" r="4"/><circle cx="30" cy="30" r="4"/><circle cx="42" cy="18" r="4"/></g>'), "Wall", "A line with beads."], [sy('<path d="M14 48V38L44 12v12M24 30v11M34 21v11"/>'), "Fence", "A slanted line with posts."], [sy('<rect x="16" y="16" width="28" height="28" fill="#111"/>'), "Building", "A solid square."], [sy('<path d="M25 14H14v11M35 14h11v11M46 35v11H35M25 46H14V35"/>'), "Ruin", "A square with broken sides."], [sy('<circle cx="30" cy="30" r="15"/><circle cx="30" cy="30" r="4" fill="#111"/>'), "Cairn", "A dot in a ring."]
    ]
  }));
})();
