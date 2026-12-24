// needs: art.js
/* Rehearsals for skills a Scout has to show or demonstrate with real gear.
   rehearse({title,intro,parts:[{name,story,art(stage)->svg,last,steps:[{ask,right,wrong:[[text,why]],say,to}],ladder:[..],after}]})
   Each right answer moves the picture on to stage "to". At the end the Scout gets a practice ladder to do for real. */
(function () {
  "use strict";
  var h = SS.h, clear = SS.clear;
  function store(k, v) { try { if (v == null) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  SS.rehearse = function (o) {
    o.kind = o.kind || "Rehearsal";
    o.mount = function (body, api) {
      var done = {}, tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose one to practice" }), stage = h("div"), timer = null;
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function paint(cur) {
        clear(tabs);
        o.parts.forEach(function (s, i) { tabs.appendChild(h("button.pl-tab" + (done[i] ? ".done" : ""), { type: "button", "aria-pressed": String(i === cur), onclick: function () { run(i); } }, (done[i] ? "✓ " : "") + s.name)); });
      }
      function run(i) {
        clearInterval(timer); paint(i); clear(stage);
        var s = o.parts[i], at = 0, pic = 0, slips = 0;
        var art = h("div.pl-patient", { "aria-hidden": "true" }), ask = h("p.pl-ask", { tabindex: "-1", style: { marginTop: "16px", outline: "none" } }), fb = SS.feedback(), box = h("div.pl-choices"), list = h("ol.pl-steps", { "aria-label": "Steps done" });
        art.innerHTML = s.art(0);
        function show(to) {
          clearInterval(timer);
          if (calm || to <= pic + 1) { pic = to; art.innerHTML = s.art(pic); return; }
          pic++; art.innerHTML = s.art(pic);
          timer = setInterval(function () { pic++; art.innerHTML = s.art(pic); if (pic >= to) clearInterval(timer); }, 750);
        }
        function next() {
          clear(box);
          if (at >= s.steps.length) return finish();
          var st = s.steps[at], slip = false;
          ask.textContent = st.ask;
          SS.shuffle([[st.right]].concat(st.wrong)).forEach(function (c) {
            var b = h("button.pl-choice", { type: "button", onclick: function () {
              if (c[1]) { if (!slip) { slip = true; slips++; } b.disabled = true; b.classList.add("no"); fb.say(false, c[1]); return; }
              list.appendChild(h("li", h("strong", st.right)));
              fb.say(true, st.say); show(st.to == null ? pic + 1 : st.to); at++; next();
              if (at < s.steps.length) ask.focus({ preventScroll: true });
              // on a phone the picture stays at the top, so bring the answer and the next question in under it
              setTimeout(function () {
                var pin = art.parentNode, cover = pin && window.getComputedStyle(pin).position === "sticky" ? pin.offsetHeight + 8 : 0, r = fb.getBoundingClientRect();
                if (r.top < cover || ask.getBoundingClientRect().bottom > window.innerHeight - 60) window.scrollBy(0, r.top - cover);
              }, 60);
            } }, c[0]);
            if (!c[1]) b.setAttribute("data-ok", "1");
            box.appendChild(b);
          });
        }
        function finish() {
          done[i] = Math.max(0, s.steps.length - slips) / s.steps.length; paint(i); ask.textContent = "That’s the whole skill, start to finish."; box.remove();
          var k = "superscout:practice:" + o.id + ":" + i, had = (store(k) || "").split(",");
          var rungs = h("div", s.ladder.map(function (t, n) {
            var c = h("input", { type: "checkbox", onchange: function () { store(k, [].map.call(rungs.querySelectorAll("input"), function (x, j) { return x.checked ? j : ""; }).join(",")); } });
            c.checked = had.indexOf(String(n)) >= 0;
            return h("label.pl-rung", { style: { display: "flex", gap: "10px", alignItems: "center", textAlign: "left", margin: "8px 0" } }, c, h("span", t));
          }));
          var ids = Object.keys(done), avg = ids.reduce(function (a, x) { return a + done[x]; }, 0) / ids.length, part = ids.length / o.parts.length;
          api.star(part < 0.5 ? 1 : part < 1 ? Math.min(2, avg >= 0.65 ? 2 : 1) : avg >= 0.9 ? 3 : avg >= 0.65 ? 2 : 1);
          var open = o.parts.map(function (_, n) { return n; }).filter(function (n) { return !(n in done); })[0];
          stage.appendChild(h("div.pl-end", { role: "status" },
            h("p.pl-endhead", slips ? "You’ve got the steps. Now use your hands." : "No slips. Now use your hands."),
            s.after ? h("p", { html: s.after }) : null,
            h("p", h("strong", "Practice ladder: tick each one when you’ve done it for real.")), rungs,
            h("p.pl-actions", SS.btn("Watch it again", function () { pic = 0; art.innerHTML = s.art(0); clearInterval(timer); if (calm) { pic = s.last; art.innerHTML = s.art(pic); } else show(s.last); art.scrollIntoView({ block: "nearest" }); }, "btn-outline"),
              SS.btn("Start over", function () { run(i); }, "btn-outline"),
              open == null ? null : SS.btn("Next: " + o.parts[open].name, function () { run(open); }))));
        }
        stage.appendChild(h("div.pl-sim", h("div.pl-simart", art), h("div.pl-simtext", h("p.pl-nodeh", s.name), s.story ? h("p", { html: s.story }) : null, list, fb, ask, box)));
        s.last = s.last || s.steps.reduce(function (a, x) { return x.to == null ? a + 1 : x.to; }, 0);
        next();
      }
      if (o.parts.length > 1) body.appendChild(tabs);
      body.appendChild(stage); run(0);
    };
    o.selftest = function (host, assert) {
      o.parts.forEach(function (s, i) {
        var t = host.querySelectorAll(".pl-tab"); if (t.length) t[i].click();
        for (var n = 0; n <= s.last; n++) assert(/^<svg/.test(s.art(n)) && !/NaN|undefined/.test(s.art(n)), s.name + " art " + n);
        s.steps.forEach(function (st) { assert(st.say && st.wrong.every(function (w) { return w[1]; }), s.name + " needs reasons: " + st.ask); var b = host.querySelector('[data-ok="1"]'); assert(b, s.name + " stuck at " + st.ask); if (b) b.click(); });
        assert(host.querySelectorAll(".pl-rung").length === s.ladder.length, s.name + " did not finish");
      });
      assert(SS.best(o.id) === 3, "3 stars after a clean run");
    };
    return o;
  };

  // ---------- rope pictures ----------
  /* a rope is one smooth line through points; each part sits at its own height, so overs and unders are real */
  function spline(p, a, b) {
    var out = [], N = 14;
    for (var i = a; i < b; i++) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      for (var k = 0; k <= N; k++) {
        if (k === 0 && i > a) continue;
        var t = k / N, L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        function tan(u, v) { var d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / d * L * 0.9, (v[1] - u[1]) / d * L * 0.9]; }
        var m1 = tan(p0, p2), m2 = tan(p1, p3), t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(function (q) { return ((2 * t3 - 3 * t2 + 1) * p1[q] + (t3 - 2 * t2 + t) * m1[q] + (-2 * t3 + 3 * t2) * p2[q] + (t3 - t2) * m2[q]).toFixed(1); }).join(" "));
      }
    }
    return "M" + out.join("L");
  }
  function cord(d, col, w, tip) {
    return '<g fill="none" stroke-linejoin="round" stroke-linecap="' + (tip ? "round" : "butt") + '"><path d="' + d + '" stroke="#2B2F33" stroke-width="' + (w + 4) + '"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '"/></g>';
  }
  var TAN = "#D9B56A", RED = "#C0392B";
  /* k: {w,h,wide,back:[svg under everything],mid:{z:svg},pts,parts:[[from,to,z,stage]],say:[caption per stage]} */
  function knot(k, n) {
    var items = (k.solid || []).map(function (s) { return { z: s[0], s: s[1] }; });
    k.parts.forEach(function (q) { if (q[3] <= n) items.push({ z: q[2], s: cord(spline(k.pts, q[0], q[1]), q[3] === n && n ? RED : TAN, k.wide || 13) }); });
    items.sort(function (a, b) { return a.z - b.z; });
    return '<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="300" fill="#F7F5EF"/>' + items.map(function (x) { return x.s; }).join("") + (k.say && k.say[n] ? '<rect y="264" width="480" height="36" fill="#F7F5EF"/><text x="240" y="288" text-anchor="middle" font-family="Arial" font-size="16" font-weight="700" fill="#1B1F1D">' + k.say[n] + "</text>" : "") + "</svg>";
  }
  function wood(x, y, w, hh) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="6" fill="#8B5A2B" stroke="#4E3115" stroke-width="3"/>'; }
  var KN = SS.knots = {
    half: { solid: [[0, wood(378, 10, 42, 250)]], pts: [[-20, 90], [200, 90], [370, 90], [420, 94], [440, 120], [420, 148], [370, 152], [275, 152], [240, 138], [226, 90], [238, 56], [258, 58], [267, 90], [267, 124], [262, 156], [242, 190], [200, 196], [166, 176], [150, 90], [162, 56], [182, 58], [191, 90], [192, 130], [190, 196], [184, 246]],
      parts: [[0, 4, 1, 0], [4, 5, -1, 0], [5, 7, 1, 0], [7, 11, 3, 1], [11, 13, 0, 1], [13, 16, 4, 2], [16, 20, 3, 3], [20, 22, 0, 3], [22, 24, 4, 4]],
      say: ["Around the post and back", "Over the line and behind it", "Out through the gap: one half-hitch", "Again, the same way", "Out through its own gap: two half-hitches"] },
    taut: { solid: [[0, wood(404, 10, 30, 250)]], pts: [[-20, 90], [200, 90], [396, 90], [434, 94], [452, 120], [434, 148], [396, 152], [260, 152], [230, 138], [220, 90], [230, 56], [248, 58], [255, 90], [260, 114], [274, 116], [283, 90], [293, 56], [311, 58], [318, 90], [320, 122], [314, 156], [290, 190], [205, 198], [170, 178], [152, 90], [162, 56], [182, 58], [190, 90], [192, 130], [190, 198], [184, 248]],
      parts: [[0, 4, 1, 0], [4, 5, -1, 0], [5, 7, 1, 0], [7, 11, 3, 1], [11, 13, 0, 1], [13, 17, 3, 2], [17, 19, 0, 2], [19, 22, 4, 3], [22, 26, 3, 4], [26, 28, 0, 4], [28, 30, 4, 5]],
      say: ["Around the stake and back", "First wrap, inside the loop", "Second wrap, inside the loop", "Bring the end out of the loop", "One more wrap, outside the loop", "Out through its own gap: taut-line hitch"] },
    bowline: { pts: [[212, -20], [212, 34], [212, 94], [220, 144], [254, 166], [290, 146], [294, 110], [262, 90], [212, 92], [160, 114], [124, 179], [150, 238], [220, 250], [266, 224], [268, 168], [262, 130], [256, 90], [244, 42], [212, 18], [180, 30], [184, 56], [214, 64], [236, 90], [242, 126], [238, 164], [232, 212]],
      parts: [[0, 6, 1, 0], [6, 9, 2, 0], [9, 13, 1, 0], [13, 15, 0, 1], [15, 17, 3, 1], [17, 20, 0, 2], [20, 23, 4, 3], [23, 25, 0, 3]],
      say: ["A small loop: the hole", "The rabbit comes up out of the hole", "Around behind the tree", "And back down the hole: bowline"] },
    sheet: { wide: 11, solid: [[1, cord("M70 80H270C352 80 352 190 270 190H-20", "#5B8FB8", 24)]], pts: [[500, 136], [400, 136], [340, 136], [292, 132], [252, 116], [230, 80], [216, 44], [190, 42], [176, 80], [173, 135], [176, 190], [192, 228], [222, 228], [238, 190], [250, 150], [262, 114], [278, 78], [290, 34]],
      parts: [[0, 1, 0, 0], [1, 3, 0, 1], [3, 7, 4, 1], [7, 11, 0, 2], [11, 17, 2, 3]],
      say: ["Fold the thick rope into a U", "Thin rope up through the U", "Around behind both sides", "Tucked under itself: sheet bend"] },
    clove: { solid: [[0, wood(20, 96, 440, 62)]], pts: [[176, 290], [178, 220], [180, 160], [181, 125], [180, 92], [168, 74], [152, 92], [142, 127], [134, 162], [142, 180], [162, 160], [208, 124], [256, 92], [264, 74], [252, 72], [242, 96], [230, 128], [220, 162], [214, 182], [210, 160], [213, 125], [216, 92], [220, 24]],
      parts: [[0, 5, 1, 0], [5, 9, -1, 1], [9, 13, 3, 2], [13, 18, -1, 3], [18, 22, 2, 4]],
      say: ["Rope up over the pole", "Around the back", "Across the front, over itself", "Around the back again", "Tucked under the slanted wrap: clove hitch"] }
  };
  (function () { // timber hitch: the end hooks around the long rope, then twists back around itself
    var p = [[500, 20], [420, 48], [318, 88], [296, 116], [280, 150], [262, 188], [240, 206], [226, 192], [238, 170], [290, 124], [346, 74], [362, 46], [342, 38], [326, 62], [318, 92]], par = [[0, 3, 3, 0], [3, 5, -1, 0], [5, 9, 2, 0], [9, 11, 4, 0], [11, 14, 1, 1]];
    var a = [338, 80], b = [232, 176], ux = (b[0] - a[0]), uy = (b[1] - a[1]), len = Math.hypot(ux, uy), nx = -uy / len, ny = ux / len, i0 = p.length - 1;
    for (var i = 0; i <= 12; i++) { var t = 0.2 + i * 0.066, off = (i % 2 ? 0 : (i % 4 ? -1 : 1)) * 15; p.push([a[0] + ux * t + nx * off, a[1] + uy * t + ny * off]); }
    for (i = 0; i < 6; i++) par.push([i0 + (i ? 1 + 2 * i : 0), i0 + 3 + 2 * i, i % 2 ? 1 : 4, 2 + Math.floor(i / 2)]);
    KN.timber = { wide: 9, solid: [[0, '<rect x="20" y="104" width="440" height="82" rx="38" fill="#8B5A2B" stroke="#4E3115" stroke-width="3"/><ellipse cx="444" cy="145" rx="15" ry="38" fill="#C79A66" stroke="#4E3115" stroke-width="3"/>']], pts: p, parts: par, say: ["Around the log", "Hook the end around the long rope", "Twist it back around itself: once", "Twice", "Three times: timber hitch"] };
  })();
  function kart(id) { return function (n) { return knot(KN[id], n); }; }
  SS.knotArt = knot;

  // S(name, story, art, steps, ladder, after)   step: [ask, right answer, what happened, [[wrong answer, why], ...], picture to show]
  function S(name, story, art, steps, ladder, after) {
    return { name: name, story: story, art: art, ladder: ladder, after: after, steps: steps.map(function (q) { return { ask: q[0], right: q[1], say: q[2], wrong: q[3], to: q[4] }; }) };
  }
  SS.part = S; SS.scene = sv; SS.caption = cap;
  function rungs(k) { return ["Tie the " + k + " with a real rope while you look at the picture", "Tie it five times in a row without looking", "Tie it while you explain each step to someone, and say when you’d use it"]; }

  var P = {
    half: S("Two half-hitches", "The red part is the end you’re moving. The long part that holds the weight is called the line.", kart("half"), [
      ["The end is around the post. Now make the first hitch. Where does it go?", "Over the line, behind it, and out through the gap", "The gap is the space between the line and the end. Coming out through it is what locks the hitch.", [["Over the line, behind it, and straight down outside the gap", "That’s only a wrap. With nothing crossing it, it slides right off."], ["Under the post again and pull", "That adds a turn around the post, but there’s still no hitch to hold it."]], 2],
      ["One half-hitch is on. Where does the second go?", "Beside the first, wrapped the same direction", "Same direction, farther from the post. Side by side, they look like a clove hitch around the line.", [["Beside the first, wrapped the opposite direction", "Turning the other way makes a cow hitch, which slips more easily."], ["Straight back up through the first gap", "It would jam the first hitch instead of making a second."]], 4],
      ["Both are on. How do you finish?", "Slide the hitches together and pull on the line", "Dress it so nothing overlaps, then load it. Leave a tail a few inches long.", [["Trim the end right at the knot", "With no tail, it can work loose."], ["Pull only the short end", "The long line does the work, so that’s the part to load."]], 4]
    ], rungs("two half-hitches")),
    taut: S("Taut-line hitch", "This is the knot that slides when you push it and grips when the line pulls.", kart("taut"), [
      ["The end is around the stake. Where do the first two wraps go?", "Around the line, inside the loop, working toward the stake", "Two wraps inside the loop give the knot its grip.", [["Around the line, outside the loop, away from the stake", "Put those wraps outside and it won’t hold when you pull the line."], ["Around the stake two more times", "That’s a good way to add friction on a post, but this knot has to slide on its own line."]], 2],
      ["Two wraps are in. Now what?", "Bring the end out of the loop and make one more wrap on the other side, the same direction", "Two inside, one outside, all turning the same way.", [["Make a third wrap inside the loop and stop", "With nothing outside the loop, the wraps unroll."], ["Make the last wrap in the opposite direction", "Then it isn’t a taut-line hitch any more. Every wrap turns the same way."]], 4],
      ["Finish the outside wrap.", "Tuck the end out through its own gap", "That’s a half-hitch, and it locks the wraps.", [["Leave the end lying on the line", "The first tug would undo it."], ["Tuck it back into the big loop", "It has to pass under its own last wrap to lock."]], 5],
      ["How do you test it?", "Snug the wraps, slide the knot to tighten the line, then pull on the line", "It should slide when you push the knot and hold when the line pulls.", [["Pull the short end until the loop closes", "That tests nothing. The load is on the long line."], ["Cut the line and see", "Now you need a new rope."]], 5]
    ], ["Tie the taut-line hitch around a chair leg while you look at the picture", "Tie it five times without looking, and check that it slides and holds", "Set up a tent or tarp line with it, and explain why you chose it"]),
    bowline: S("Bowline", "A loop that won’t slip or shrink. The hole, the tree and the rabbit will help you remember.", kart("bowline"), [
      ["You’ve made a small loop, the hole, with the end lying on top. What does the rabbit do?", "Comes up through the hole from underneath", "Up from below. If it goes in from the top, the knot falls apart.", [["Goes down into the hole from the top", "From the top, the knot falls apart when you pull. Start from underneath."], ["Runs around the tree first", "It has to come out of its hole before it can run anywhere."]], 1],
      ["Out of the hole. Now where?", "Around behind the tree", "The tree is the long part of the rope.", [["Around the big loop", "That ties the end to the loop, and it can slip."], ["Straight back down the hole", "Then nothing holds the rabbit in. It has to go around the tree."]], 2],
      ["Around the tree. And then?", "Back down the hole", "Down the same hole it came out of, so two ropes lie side by side in it.", [["Down outside the hole", "Without going back through, it pulls right out."], ["Around the tree again", "Once is enough. Now go home."]], 3],
      ["Finish it.", "Hold the end and the loop together in one hand and pull the long rope with the other", "Leave a tail about as long as your hand, and check that the loop doesn’t shrink.", [["Pull on the short end alone", "That can turn the knot inside out into a slipknot."], ["Tug the hole shut first", "Close the hole early and the rabbit gets squeezed out."]], 3]
    ], ["Tie a bowline while you look at the picture", "Tie it five times without looking, and check that the loop doesn’t slip", "Tie it around your own waist, and tell someone when you’d use it"]),
    sheet: S("Sheet bend", "Two ropes, thick and thin. The thick one does the easy job.", kart("sheet"), [
      ["Which rope gets folded into a U?", "The thicker rope", "The thick or stiff rope makes the U, called a bight. The thin one does the wrapping.", [["The thinner rope", "The thin rope is the one that can bend around and grip."], ["Both ropes", "Two U’s make a different knot."]], 0],
      ["Now the thin rope.", "Up through the U from underneath", "It comes out on top, inside the U.", [["Over the top of the U and down", "Start from below, so the tuck at the end can pinch it."], ["Around the outside of the U first", "It has to pass through the U or nothing joins."]], 1],
      ["It’s up through the U. Next?", "Around behind both sides of the U", "Go around the short end’s side first, so both short ends finish on the same side.", [["Around one side only", "It has to go around both sides, or the U can open."], ["Back down through the U", "Then it pulls straight out."]], 2],
      ["Last move.", "Tuck it under itself, on top of the U", "The thin rope pinches its own end. It does not go back down through the U.", [["Tuck it down through the U", "Then it isn’t a sheet bend, and it can slip."], ["Tie it to the thick rope with a square knot", "A square knot in ropes of different sizes slips. That’s why we have the sheet bend."]], 3]
    ], ["Tie the sheet bend with two ropes of different sizes while you look at the picture", "Tie it five times without looking, with both short ends on the same side", "Show it to someone, and describe a time you’d use it"]),
    clove: S("Clove hitch", "It starts and ends most lashings.", kart("clove"), [
      ["The rope is up over the front of the pole. What’s first?", "Take the end around the back", "All the way around, coming out underneath.", [["Tie an overhand knot", "The clove hitch needs no other knots. Two wraps and a tuck do it all."], ["Go back down the front", "Then it isn’t around the pole."]], 1],
      ["The end is underneath again. Now?", "Cross over the front of the first wrap", "This slanted wrap is the key. It pins the first one.", [["Lie neatly beside the first wrap", "Side by side with no cross, it just spins."], ["Slip under the first wrap", "Too soon. That makes a half-hitch."]], 2],
      ["Around the back once more, and then?", "Tuck the end under the slanted wrap", "Now two ropes lie side by side under one slanted rope.", [["Tuck it over the slanted wrap", "Over the top, nothing holds it."], ["Leave it hanging behind", "It would unwind."]], 4],
      ["Finish it.", "Pull both ends and push the wraps together", "On the end of a pole you can also drop two loops over the top. Try both.", [["Pull one end as hard as you can", "It can roll. Pull both to set it."], ["Spread the wraps apart", "Snug together, they grip."]], 4]
    ], rungs("clove hitch")),
    timber: S("Timber hitch", "Quick to tie, holds a log while you drag it, and falls apart when you’re done.", kart("timber"), [
      ["The end is around the log. What does it do now?", "Hook around the long part of the rope", "Pass the end around the long part, then head back the way it came.", [["Tie a half-hitch on the log", "No other knots here. Friction does the work."], ["Go around the log again", "One turn is enough. Next it has to catch the long part."]], 1],
      ["Hooked. Now?", "Twist the end around its own part, three times or more", "Around itself, not around the long part. The log squeezes the twists.", [["Twist it around the long part three times", "The twists have to be pinched against the log, so they go around the end’s own part."], ["Twist once", "One twist slips. Use at least three."]], 4],
      ["How do you set it?", "Pull the long part so the twists press on the log", "It only holds while there’s a pull on it. For dragging, add a half-hitch farther along the log.", [["Pull the short end", "The short end comes right out. That’s also how you untie it."], ["Leave it loose", "Loose, it falls off. It needs a steady pull."]], 4]
    ], rungs("timber hitch"))
  };
  SS.add("p-hitches", SS.rehearse({ title: "Rope school: two hitches", kind: "Rehearsal", intro: "Pick where the end of the rope goes next, and watch it happen. Have a real rope in your hands and copy each move.", parts: [P.half, P.taut] }));
  SS.add("p-half", SS.rehearse({ title: "Rope school: two half-hitches", kind: "Rehearsal", intro: "Pick where the end goes next. Follow along with a real rope around a chair leg.", parts: [P.half] }));
  SS.add("p-taut", SS.rehearse({ title: "Rope school: taut-line hitch", kind: "Rehearsal", intro: "Pick where the end goes next. Follow along with a real rope around a chair leg.", parts: [P.taut] }));
  SS.add("p-sheet", SS.rehearse({ title: "Rope school: sheet bend", kind: "Rehearsal", intro: "Pick the next move. Follow along with a thick rope and a thin one.", parts: [P.sheet] }));
  SS.add("p-bowline", SS.rehearse({ title: "Rope school: bowline", kind: "Rehearsal", intro: "Pick the rabbit’s next move, and copy it with a real rope.", parts: [P.bowline] }));
  SS.add("p-poles", SS.rehearse({ title: "Rope school: hitches for poles", kind: "Rehearsal", intro: "Two hitches you need before you lash. Copy each move on a broom handle.", parts: [P.clove, P.timber] }));

  // ---------- lashings ----------
  var ROPE = "#E8D49A", RO = "#5E4A22";
  function sv(inner, bg) { return '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="280" fill="' + (bg || "#EAF1E4") + '"/>' + inner + "</svg>"; }
  function pole(d) { return '<path d="' + d + '" stroke="#4E3115" stroke-width="32" stroke-linecap="round"/><path d="' + d + '" stroke="#9A6A38" stroke-width="27" stroke-linecap="round"/>'; }
  function str(d, hot) { return '<path d="' + d + '" stroke="' + RO + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (hot ? RED : ROPE) + '" stroke-width="6.5" fill="none" stroke-linecap="round"/>'; }
  function cap(t) { return '<rect y="251" width="360" height="29" fill="#FFFDF6"/><path d="M0 251h360" stroke="#C9C4B4" stroke-width="2"/><text x="180" y="271" text-anchor="middle" font-family="Arial" font-size="' + (t.length > 42 ? 13 : 15) + '" font-weight="700" fill="#1B1F1D">' + t + "</text>"; }
  function hitchOn(x, y, hot, vertical) { return vertical ? str("M" + (x - 17) + " " + y + "h34M" + (x - 17) + " " + (y + 18) + "h34M" + (x - 17) + " " + (y + 16) + "L" + (x + 17) + " " + (y + 2), hot) : str("M" + x + " " + (y - 17) + "v34M" + (x + 18) + " " + (y - 17) + "v34M" + (x + 2) + " " + (y + 17) + "L" + (x + 16) + " " + (y - 17), hot); }
  function square(n) { // 1 clove hitch, 2-4 wraps, 5-6 fraps, 7 last hitch
    var s = pole("M180 24V240"), i;
    if (n >= 1) s += hitchOn(180, 178, n === 1, true);
    for (i = 0; i < 2; i++) if (n >= 5 + i) s += str("M160 " + (114 - i * 9) + "h40M160 " + (166 + i * 9) + "h40", n === 5 + i);
    s += pole("M40 140H320");
    for (i = 0; i < 3; i++) if (n >= 2 + i) s += str("M" + (156 - i * 9) + " 120v40M" + (204 + i * 9) + " 120v40", n === 2 + i);
    if (n >= 7) s += hitchOn(252, 140, true, false);
    return sv(s + cap(["Two poles that cross at a right angle", "Clove hitch on the upright, just below", "First wrap", "Second wrap", "Third wrap", "First frap, between the poles", "Second frap, pulled hard", "Clove hitch on the crossbar"][n]));
  }
  function shear(n) { // 1 hitch, 2 wraps, 3 fraps, 4 hitch, 5 spread
    var a = n >= 5 ? "M168 40L96 244" : "M162 30V244", b = n >= 5 ? "M192 40L264 244" : "M198 30V244", s = pole(a) + pole(b), i;
    if (n >= 1 && n < 5) s += hitchOn(162, 92, n === 1, true);
    if (n >= 2) for (i = 0; i < 6; i++) s += str("M" + (n >= 5 ? 136 - i * 2 : 143) + " " + (62 + (n >= 5 ? 0 : 58) + i * 9) + "h" + (n >= 5 ? 88 + i * 4 : 74), n === 2);
    if (n >= 3) s += str("M180 " + (n >= 5 ? 58 : 114) + "v54M" + (n >= 5 ? 187 : 186) + " " + (n >= 5 ? 58 : 114) + "v54", n === 3);
    if (n >= 4 && n < 5) s += hitchOn(198, 182, n === 4, true);
    return sv(s + cap(["Two poles side by side", "Clove hitch on one pole", "Six loose wraps around both", "Two fraps, between the poles", "Clove hitch on the other pole", "Spread the legs: shear legs"][n]));
  }
  function diag(n) { // 1 timber hitch, 2 wraps one way, 3 wraps other way, 4 fraps, 5 hitch
    var s = pole("M70 40L290 236"), i;
    if (n >= 4) s += str("M150 118q30-30 60 0M146 156q34 34 68 0", n === 4);
    s += pole("M290 40L70 236");
    if (n >= 1) s += str("M180 100V176M174 108l12 8M174 120l12 8M174 132l12 8", n === 1);
    if (n >= 2) for (i = 0; i < 3; i++) s += str("M" + (166 - i * 9) + " 102V174", n === 2);
    if (n >= 3) for (i = 0; i < 3; i++) s += str("M142 " + (128 + i * 9) + "H" + 218, n === 3);
    if (n >= 5) s += str("M222 86l26 22M234 74l26 22M224 104l34-26", true);
    return sv(s + cap(["Two poles that cross and spring apart", "Timber hitch around both, pulled tight", "Three wraps one way", "Three wraps the other way", "Two fraps, between the poles", "Clove hitch on one pole"][n]));
  }
  var LL = function (k) { return ["Make a " + k + " lashing with real poles while you look at the steps", "Make it again without looking, and shake it: the joint shouldn’t move", "Make it while you explain wraps and fraps to someone"]; };
  SS.add("p-lash", SS.rehearse({ title: "Lashing rehearsal", kind: "Rehearsal", intro: "Build all three lashings step by step. Two sticks and some string are enough to copy along.", parts: [
    S("Square lashing", "The crossbar meets the upright at a right angle.", square, [
      ["What starts a square lashing?", "A clove hitch on the upright, just below the crossbar", "The crossbar rests on it, so it can’t slide down.", [["A timber hitch around both poles", "That starts a diagonal lashing."], ["A square knot around both poles", "The name is about the right angle, not the knot."]], 1],
      ["Now wrap. Which path?", "Over the crossbar, behind the upright, and around, pulling each wrap tight", "Three wraps, each lying beside the last.", [["Around the crossbar only", "Then the poles aren’t joined to each other."], ["Loosely, so the poles can move", "Loose wraps are for shear lashings. Pull these tight."]], 4],
      ["The wraps are on. What makes them really tight?", "Fraps: go between the poles, around the wraps", "Two or three fraps, pulled as hard as you can. They squeeze the wraps.", [["Three more wraps", "More rope isn’t tighter. Fraps squeeze what’s there."], ["Soak it and let it dry", "Pull the fraps tight and you won’t need tricks."]], 6],
      ["How does it end?", "A clove hitch on the crossbar", "Slide it up snug against the lashing and tuck the tail in.", [["An overhand knot in the tail", "It would leave slack behind it."], ["A bowline", "A loop won’t hold the tension."]], 7]
    ], LL("square")),
    S("Shear lashing", "Two poles that will open like scissors.", shear, [
      ["How do the poles start out?", "Side by side, both butt ends together", "Lay them flat with the bottoms even. You’ll spread them at the end.", [["Already crossed in an X", "Crossed poles need a diagonal lashing."], ["Crossed at a right angle", "That’s a square lashing."]], 0],
      ["What’s the first knot?", "A clove hitch on one pole", "On one pole only, near the top.", [["A clove hitch around both poles", "Around both, it would stop them from opening."], ["A timber hitch around both", "That one belongs to the diagonal lashing."]], 1],
      ["Now the wraps.", "Six or so around both poles, not too tight", "If they’re too tight, the legs won’t spread.", [["Three, pulled as hard as you can", "You won’t be able to open the legs."], ["Around one pole at a time", "They have to go around both to join them."]], 2],
      ["Next?", "Two fraps between the poles, around the wraps", "The fraps become the hinge.", [["Spread the legs now", "Without fraps the wraps would just slide."], ["Skip the fraps", "Then nothing tightens it."]], 3],
      ["And to finish?", "A clove hitch on the other pole, then spread the legs", "Spreading the legs pulls everything tight.", [["A clove hitch, and leave the poles together", "It gets its strength when the legs open."], ["A slipknot, so it’s easy to undo", "You’re going to put weight on this."]], 5]
    ], LL("shear")),
    S("Diagonal lashing", "Two braces cross, but they spring apart and leave a gap.", diag, [
      ["What pulls the poles together first?", "A timber hitch around both, right where they cross", "It draws in the gap while you get the wraps started.", [["A clove hitch on one pole", "It can’t pull the two poles together."], ["A frap between them", "There’s nothing to squeeze yet."]], 1],
      ["Now the wraps.", "Three one way across the X, then three the other way", "Both directions, so the poles can’t scissor.", [["Six in the same direction", "The poles could still pivot."], ["Around one pole only", "Both poles, every wrap."]], 3],
      ["Now what?", "Two fraps between the poles, pulled hard", "Fraps finish the squeeze.", [["Loosen the timber hitch", "Leave it. It’s part of the lashing."], ["Cut the rope", "You still have to lock it."]], 4],
      ["Finish.", "A clove hitch on one of the poles", "Snug it up close to the wraps.", [["Another timber hitch", "A timber hitch loosens when the pull stops."], ["Nothing. The fraps hold it", "The fraps need a knot to hold them."]], 5]
    ], LL("diagonal"))
  ] }));

  // ---------- whip and fuse ----------
  function ropeEnd(n) {
    var i, s = '<path d="M-10 120H250" stroke="#5E4A22" stroke-width="54"/><path d="M-10 120H250" stroke="' + TAN + '" stroke-width="48"/><path d="M10 100l24 40M50 100l24 40M90 100l24 40M130 100l24 40M170 100l24 40M210 100l24 40" stroke="#B08A42" stroke-width="5"/>';
    if (n < 1) s += '<path d="M250 104q30-20 60-22M250 116q34-4 66-4M250 126q30 8 62 22M250 138q22 16 44 40" stroke="#B08A42" stroke-width="7" fill="none" stroke-linecap="round"/>';
    if (n >= 1 && n < 4) s += '<path d="M250 112H150q-22 8 0 16H300" stroke="#fff" stroke-width="5" fill="none"/><path d="M250 112h50" stroke="#fff" stroke-width="5"/>';
    if (n >= 2) for (i = 0; i < (n >= 3 ? 9 : 3); i++) s += '<path d="M' + (242 - i * 8) + ' 93v54" stroke="#17406B" stroke-width="7"/><path d="M' + (242 - i * 8) + ' 93v54" stroke="#fff" stroke-width="4.5"/>';
    return sv(s + cap(["The end is fraying", "Lay a loop of string along the rope", "Wrap toward the loop, tight and close", "Keep going: as wide as the rope is thick", "Pull the end under, trim, done"][n]));
  }
  function fuse(n) {
    var s = '<path d="M-10 120H' + (n ? 230 : 210) + '" stroke="#1E3E5C" stroke-width="42"/><path d="M-10 120H' + (n ? 230 : 210) + '" stroke="#4B8FC4" stroke-width="36"/><path d="M10 104l20 32M50 104l20 32M90 104l20 32M130 104l20 32M170 104l20 32" stroke="#2F6FA8" stroke-width="4"/>';
    if (!n) s += '<path d="M210 108q30-20 56-18M210 118h64M210 128q30 8 54 26" stroke="#2F6FA8" stroke-width="6" fill="none" stroke-linecap="round"/>';
    if (n === 2) s += '<path d="M236 236V196" stroke="#fff" stroke-width="16"/><path d="M236 192q-16-20 0-44q16 24 0 44z" fill="#F2892B"/><path d="M226 104q20 14 0 34" stroke="#F2592B" stroke-width="9" fill="none"/>';
    if (n >= 3) s += '<path d="M226 101q26 18 0 38z" fill="#1E3E5C"/>';
    return sv(s + cap(["A frayed nylon rope", "Trim it clean", "Above the flame, not in it", "Let it cool: smooth and sealed"][n]));
  }
  SS.add("p-rope", SS.rehearse({ title: "Save a frayed rope", kind: "Rehearsal", intro: "Whip one rope and fuse another. Get the steps in your head before you pick up the string and the flame.", parts: [
    S("Whip a rope", "Any rope can be whipped. All you need is thin, strong string.", ropeEnd, [
      ["The end has come apart. What’s first?", "Trim off the frayed part, then lay a loop of string along the rope", "Point the loop so you can wrap toward it, and leave a tail hanging past the rope’s end.", [["Tie a big knot in the end", "That stops the fraying, but the rope won’t fit through anything."], ["Start wrapping right away", "Without the loop, you’d have no way to hide and lock the end."]], 1],
      ["The loop is in place. How do you wrap?", "Tightly, over the loop, each turn touching the last", "Wrap over both strands of the loop. Gaps let it loosen.", [["Loosely, with gaps", "It would slide right off."], ["Around the string only", "The wraps have to squeeze the rope."]], 2],
      ["When do you stop wrapping?", "When the wrapping is about as wide as the rope is thick", "Wider is fine too.", [["After two turns", "Not enough to grip."], ["When the string runs out", "You need some left to lock it."]], 3],
      ["How do you lock the end?", "Put it through the loop, then pull the other tail until the loop slides under the wraps", "Now both ends are trapped. Trim them short.", [["Tie it with a bow", "It would catch and come undone."], ["Glue it", "Pulling it under is stronger, and it’s what you’ll be asked to show."]], 4]
    ], ["Whip the end of a real rope with string", "Tug on it: it shouldn’t slide or loosen", "Do it again while you explain it to someone"]),
    S("Fuse a rope", "Do this one only with an adult, outdoors or where there’s lots of fresh air.", fuse, [
      ["Which rope can you fuse?", "Nylon or another plastic rope", "Synthetic rope melts. Cotton, sisal and manila burn, so whip those.", [["Cotton clothesline", "Cotton burns. Whip it."], ["Manila", "It’s a plant fiber, so it burns. Whip it."]], 0],
      ["First step?", "Cut off the frayed part", "A clean end melts evenly.", [["Light the frayed strands", "Loose strands flare up and drip."], ["Wet the end", "Wet rope won’t melt well."]], 1],
      ["Now the flame.", "Hold the end just above the flame and turn it slowly", "Melt it. Don’t set it on fire. Keep it away from your face and downwind.", [["Hold it right in the flame", "It catches fire and drips burning plastic."], ["Hold it over your other hand", "Melted nylon sticks to skin and burns deep."]], 2],
      ["The strands have melted together. Now?", "Let it cool for a few minutes without touching it", "It stays hot and sticky longer than it looks.", [["Pinch it into shape with your fingers", "That’s how people get burned."], ["Coil the rope and pack it", "It would melt onto whatever it touches."]], 3]
    ], ["Fuse a real nylon rope with an adult beside you", "Check it when it’s cool: no loose strands", "Explain why you’d whip a cotton rope instead"])
  ] }));
})();
