// needs: art.js firstaid.js plants.js firstaid-more.js
/* Activities for the Kayaking guide. Facts follow the Kayaking pamphlet (2025 printing) and Safety Afloat; see
   tools/badges/kayaking.txt. */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- first aid ----------
  SS.add("ky-aid", SS.sim({ title: "Paddler's first aid", kind: "First aid simulation", intro: "Cold water, hot sun, sore hands and a twisted wrist. These are the problems a paddling trip is most likely to bring. Then practice on a real partner.", tools: SS.tools, scenes: ["coldshock", "hypo", "heatex", "sunburn", "blister", "sprain"].map(function (k) { return SS.cases[k]; }) }));

  // ---------- Safety Afloat ----------
  SS.add("ky-afloat", SS.sort({
    title: "Ready to launch?", intro: "Your patrol is planning a kayak morning at the lake. Sort each part of the plan: does it follow Safety Afloat, or does it need fixing first?", take: 10,
    bins: [{ id: "ok", label: "Follows Safety Afloat" }, { id: "fix", label: "Fix it first" }],
    cards: [
      c("Two trained adults, 21 or older, for twelve Scouts", "ok", "One adult for every 10 Scouts. Twelve Scouts need two."),
      c("Life jackets clipped behind the seats, to put on if it gets rough", "fix", "Worn, buckled and fitted, the whole time. Nobody can put one on in the water."),
      c("Everyone in a solo kayak, paired with a buddy boat", "ok", "Kayaks are solo craft, so every one has a buddy boat."),
      c("A Scout who hasn't taken the swimmer test, in the deep end of the lake", "fix", "Swimming ability decides where each person may paddle. Test first, or limit where they go."),
      c("A float plan left with someone on shore", "ok", "Where you're going, who's going and when you'll be back."),
      c("Thunder was heard 10 minutes ago, but the sky looks clear now", "fix", "Wait until 30 minutes after the last thunder or lightning."),
      c("A short lesson and practice in the shallows before heading out", "ok", "Skill proficiency: instruction before the activity, basics before anything harder."),
      c("Leaders know one Scout has asthma and has an inhaler in a dry bag", "ok", "That's the personal health review at work."),
      c("A paddle with a cracked blade, “It'll probably hold”", "fix", "Equipment has to work. Swap it, and bring a spare paddle for the group."),
      c("Racing out past the buoys because it's more fun", "fix", "Discipline: everyone knows the boundaries and stays inside them."),
      c("Everyone knows the signals before they launch", "ok", "Rules are easier to follow when everybody knows them and why.")
    ]
  }));

  // ---------- life jacket fit ----------
  SS.add("ky-pfd", SS.sequence({
    title: "Fit a life jacket", intro: "Put the steps in order, then do it for real with your counselor.",
    steps: [
      { t: "Read the label: approved, and right for your size and weight", why: "A paddling jacket with big arm holes lets you swing the paddle." },
      { t: "Put it on, then zip it and fasten every buckle", why: "Unbuckled, it can slip off over your head in the water." },
      { t: "Tighten the straps, starting at the bottom", why: "Snug, but you can still breathe deeply." },
      { t: "Have a buddy pull up on the shoulders", why: "If it rides up to your ears, tighten it more or try a smaller size." },
      { t: "In calm, shallow water, lean back and relax", why: "Your chin should float well above the water. If not, adjust it or choose another." }
    ]
  }));

  // ---------- parts ----------
  function kayak(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = '<svg viewBox="0 0 220 70" width="220" height="70"><rect width="220" height="70" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M14 35Q40 14 110 12Q180 14 206 35Q180 56 110 58Q40 56 14 35Z" fill="#F29A62" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (hi === "bow") s += '<path d="M160 18Q190 24 206 35Q190 46 160 52Z" fill="#F2C14E" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (hi === "stern") s += '<path d="M60 18Q30 24 14 35Q30 46 60 52Z" fill="#F2C14E" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M84 35Q84 24 98 24H128Q136 24 136 35Q136 46 128 46H98Q84 46 84 35Z" fill="' + on("cockpit", "#33404A") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<rect x="96" y="28" width="14" height="14" rx="3" fill="' + on("seat", "#6F7C86") + '"/>';
    s += '<rect x="126" y="26" width="6" height="6" fill="' + on("brace", "#C9D2DA") + '" stroke="#1B1F1D" stroke-width=".8"/><rect x="126" y="38" width="6" height="6" fill="' + on("brace", "#C9D2DA") + '" stroke="#1B1F1D" stroke-width=".8"/>';
    s += '<path d="M206 35q8 -6 12 0q-4 6 -12 0" fill="none" stroke="' + (hi === "loop" ? "#C8453A" : "#1B1F1D") + '" stroke-width="' + (hi === "loop" ? 4 : 2) + '"/>';
    return s + "</svg>";
  }
  function paddle(hi) {
    var s = '<svg viewBox="0 0 220 50" width="220" height="50"><rect width="220" height="50" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M50 25H170" stroke="' + (hi === "shaft" ? "#F2C14E" : "#4A535C") + '" stroke-width="' + (hi === "shaft" ? 7 : 4) + '"/>';
    s += '<path d="M50 22Q34 13 16 14Q8 16 8 25Q8 34 16 36Q34 37 50 28Z" fill="' + (hi === "blade" ? "#F2C14E" : "#3A8FD0") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M170 22Q186 13 204 14Q212 16 212 25Q212 34 204 36Q186 37 170 28Z" fill="#3A8FD0" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (hi === "throat") s += '<circle cx="50" cy="25" r="8" fill="none" stroke="#C8453A" stroke-width="3"/>';
    return s + "</svg>";
  }
  SS.add("ky-parts", SS.match({
    title: "Point to the parts", intro: "Match the yellow or circled part to its name.", left: "Part", right: "Name", take: 7,
    pairs: [
      [kayak("bow"), "Bow", "The front of the boat."],
      [kayak("stern"), "Stern", "The back of the boat."],
      [kayak("cockpit"), "Cockpit", "The opening where you sit."],
      [kayak("seat"), "Seat", "Sit up straight against the backrest. Slouching makes a kayak tippy and tiring."],
      [kayak("brace"), "Foot braces", "Your feet push on them, so your legs help steer and brace."],
      [kayak("loop"), "Grab loop", "A handle at each end, for carrying and for holding onto in the water."],
      [paddle("blade"), "Blade", "The flat part that pushes the water. Its power face faces you."],
      [paddle("throat"), "Throat", "Where the shaft meets the blade. Your hands sit a little inside each one."],
      [paddle("shaft"), "Shaft", "What you hold, with a relaxed grip."]
    ]
  }));

  // ---------- designs ----------
  SS.add("ky-type", SS.sort({
    title: "Which kayak?", intro: "Sort each feature or job to the kind of kayak it fits best.", take: 9,
    bins: [{ id: "rec", label: "Recreational" }, { id: "ww", label: "Whitewater" }, { id: "sea", label: "Sea or touring" }],
    cards: [
      c("A morning on a calm camp lake", "rec", "Wide and steady, with a big cockpit that's easy to get in and out of."),
      c("Turning fast between rocks in a rapid", "ww", "Short, with lots of rocker, so it spins quickly."),
      c("A week of paddling along a coast", "sea", "Long and narrow, with hatches for gear and bulkheads for flotation."),
      c("16 feet or longer", "sea", "Length makes it fast and straight."),
      c("Under 10 feet, with foam blocks for knees and hips", "ww", "The foam lets the paddler lean and roll the boat."),
      c("A big, open cockpit", "rec", "Easy to climb in and out of, and to get out of if it tips."),
      c("Goes in a straight line with little effort", "sea", "Long, with little rocker. It tracks well."),
      c("Feels very steady sitting still", "rec", "Width gives it that steady feel."),
      c("Banana-shaped from the side", "ww", "That's rocker: the ends curve up, so it turns easily but tracks poorly."),
      c("Usually under 12 feet, for beginners", "rec", "Most camps teach in recreational kayaks or sit-on-tops.")
    ]
  }));

  // ---------- T-rescue ----------
  SS.add("ky-rescue", SS.sequence({
    title: "Kayak-over-kayak rescue", intro: "Your buddy has capsized and done a wet exit. Put the rescue in order, from the first moment to back in the boat.",
    steps: [
      { t: "Swimmer holds on to the kayak and paddle and calls for help", why: "Stay with the boat. It floats, and it's easy to see." },
      { t: "Rescuer paddles over and takes the swimmer's paddle", why: "Laid across the rescuer's deck, it's out of the way." },
      { t: "Swimmer moves to the end of the rescuer's boat and holds on", why: "Out of the way, and holding the grab loop." },
      { t: "Rescuer lines the upside-down kayak up at a right angle, like a T", why: "The bow of the capsized boat comes to the rescuer's cockpit." },
      { t: "Rescuer slides it across their deck and rocks it to drain", why: "Lifting one end lets the water run out." },
      { t: "Rescuer flips it upright and slides it back into the water beside them", why: "Now the two boats lie side by side, facing opposite ways." },
      { t: "Rescuer holds the empty kayak steady while the swimmer climbs back in", why: "The swimmer kicks up onto the back deck, turns and slides in, heels hooked in first." }
    ]
  }));

  // ---------- steer with strokes ----------
  var STROKES = [["fwd", "Forward stroke", "Moves you ahead, on alternate sides"], ["back", "Backstroke", "Slows you, stops you or backs you up"], ["fsweep", "Forward sweep", "Turns the bow away from the side you sweep on"], ["rsweep", "Reverse sweep", "Turns the bow toward the side you sweep on, and slows you"], ["draw", "Draw stroke", "Pulls the kayak sideways, toward the paddle"], ["stern", "Stern draw", "Swings the bow away from the paddle side while you keep moving"]];
  var SIDED = { fsweep: 1, rsweep: 1, draw: 1, stern: 1 };
  // what one stroke does: sideways (+ right), forward, turn (+ to the right)
  function effect(k, side) {
    var r = side === "right" ? 1 : -1;
    return { fwd: [0, 36, 0], back: [0, -36, 0], fsweep: [0, 8, -50 * r], rsweep: [0, -6, 50 * r], draw: [30 * r, 0, 0], stern: [0, 10, -20 * r] }[k];
  }
  var TASKS = [
    { hint: "You only need to go straight ahead.", head: "Head for the far dock", text: "The dock is straight ahead.", ok: ["fwd"], goal: [0, -1] },
    { hint: "To turn right, the bow has to swing right. Which strokes swing the bow away from the paddle side?", head: "Turn right while you're moving", text: "You're gliding forward and need to turn right around the buoy.", ok: ["fsweep:left", "stern:left"], goal: [1, 0] },
    { hint: "The dock is on your right. Which stroke pulls the whole kayak sideways toward the paddle?", head: "Slide sideways to the dock", text: "You're stopped beside the dock, which is an arm's length to your right. Get alongside it without moving forward.", ok: ["draw:right"], goal: [1, 0] },
    { hint: "You need to slow down and stop, not turn.", head: "Stop before the rocks", text: "Rocks are just ahead and you're moving. Stop the boat.", ok: ["back"], goal: [0, 0] },
    { hint: "To spin left, the bow has to swing left without moving ahead much. A sweep on one side, or a reverse sweep on the other, does it.", head: "Spin left in place", text: "You're stopped and want to face the other way, turning left.", ok: ["fsweep:right", "rsweep:left"], goal: [-1, 0] },
    { hint: "The bow needs to swing back to the right while you keep moving. Which side should you work on?", head: "The bow keeps drifting left", text: "You're paddling forward, but the wind keeps pushing your bow to the left, off course. Swing it back to the right without stopping.", ok: ["stern:left", "fsweep:left"], goal: [0, -1] }
  ];
  var WHY = {
    fwd: "Forward strokes on alternate sides drive you ahead.", back: "Backstrokes slow and stop the boat, and move it backward.",
    fsweep: "A forward sweep turns the bow away from the side you sweep on.", rsweep: "A reverse sweep turns the bow toward the side you sweep on, and slows you.",
    draw: "A draw stroke pulls the boat sideways, toward your paddle.", stern: "A stern draw pulls the stern toward the paddle, so the bow swings the other way."
  };
  var GOAL = "#1E7A4C", WARN = "#C8453A";
  function kstart(t) { return { x: 0, y: t === 0 || t === 5 || t === 3 ? 40 : 10, a: t === 5 ? -22 : 0 }; }
  function arrow(d, c) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#ky-ah-' + (c === WARN ? "r" : "g") + ')"/>'; }
  function tag(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" font-family="Arial" font-size="11" font-weight="700" fill="' + c + '" text-anchor="middle" stroke="#BFE0EF" stroke-width="3" paint-order="stroke">' + t + '</text>'; }
  function goal(t) {
    var y0 = kstart(t).y;
    if (t === 0) return arrow("M0 " + (y0 - 56) + "V-86", GOAL) + tag(30, -60, "straight", GOAL);
    if (t === 1) return arrow("M0 " + (y0 - 56) + "Q0 -66 40 -62", GOAL) + tag(-30, -50, "turn right", GOAL);
    if (t === 2) return arrow("M18 " + (y0 - 20) + "H38", GOAL) + arrow("M18 " + (y0 + 24) + "H38", GOAL) + tag(-46, y0 + 2, "slide right", GOAL);
    if (t === 3) return '<path d="M-60 -66H60" stroke="' + WARN + '" stroke-width="3" stroke-dasharray="6 4"/>' + tag(0, -72, "stop before this line", WARN);
    if (t === 4) return arrow("M-26 " + (y0 - 44) + "A56 56 0 0 0 -54 " + (y0 + 10), GOAL) + tag(-64, y0 - 46, "spin left", GOAL);
    if (t === 5) return arrow("M-18 -16Q-16 -48 4 -58", GOAL) + tag(-52, -30, "swing back right", GOAL);
    return "";
  }
  function pond(t, pose) {
    var s = '<svg viewBox="-120 -110 240 220" role="img" aria-label="A kayak seen from above on a pond"><defs><marker id="ky-ah-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + GOAL + '"/></marker><marker id="ky-ah-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + WARN + '"/></marker></defs><rect x="-120" y="-110" width="240" height="220" fill="#BFE0EF"/>';
    for (var i = -100; i < 110; i += 26) s += '<path d="M-120 ' + i + 'q30 -5 60 0t60 0 60 0 60 0" fill="none" stroke="#A6D0E4" stroke-width="2"/>';
    if (t === 0) s += '<rect x="-30" y="-108" width="60" height="16" fill="#8C6A48"/>';
    if (t === 1) s += '<circle cx="60" cy="-60" r="9" fill="#E8743B" stroke="#1B1F1D" stroke-width="2"/>';
    if (t === 2) s += '<rect x="44" y="-80" width="24" height="160" fill="#8C6A48"/>';
    if (t === 3) s += '<path d="M-40 -96q20 -14 40 -4q24 -10 40 4l-6 12h-70z" fill="#7F8C96" stroke="#4A535C" stroke-width="2"/>';
    if (t === 5) s += '<path d="M90 -80h-40M90 -60h-30M90 -40h-40" stroke="#4A535C" stroke-width="3" stroke-linecap="round"/><path d="M50 -80l8 -5v10zM60 -60l8 -5v10zM50 -40l8 -5v10z" fill="#4A535C"/>';
    var st = kstart(t);
    if (pose.x !== st.x || pose.y !== st.y || pose.a !== st.a) s += '<path transform="translate(' + st.x + ' ' + st.y + ') rotate(' + st.a + ')" d="M0 -48Q14 -20 14 0Q14 26 0 46Q-14 26 -14 0Q-14 -20 0 -48Z" fill="none" stroke="#5E7F92" stroke-width="1.5" stroke-dasharray="4 4"/>';
    else s += goal(t);
    s += '<g transform="translate(' + pose.x.toFixed(1) + " " + pose.y.toFixed(1) + ") rotate(" + pose.a.toFixed(1) + ')"><path d="M0 -48Q14 -20 14 0Q14 26 0 46Q-14 26 -14 0Q-14 -20 0 -48Z" fill="#F29A62" stroke="#1B1F1D" stroke-width="2"/><ellipse cx="0" cy="4" rx="8" ry="14" fill="#33404A"/><circle cx="0" cy="4" r="5" fill="#E0AC7E"/><path d="M0 -48v-6" stroke="#1B1F1D" stroke-width="2"/></g>';
    return s + "</svg>";
  }
  SS.add("ky-strokes", SS.custom({
    title: "Which stroke, which side?", kind: "Try it", intro: "Six moments on the water. Pick the stroke, and the side for it, then watch what the kayak does. The bow points up the screen.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === TASKS.length) { api.finish(score, TASKS.length, "<p>Sweeps turn the bow away from the paddle, reverse sweeps toward it, and draws pull the boat to the paddle. Try each one on the water with your instructor.</p>"); return; }
        var t = TASKS[n], pose = kstart(n), tries = 0, reset = null;
        var art = SS.svg(pond(n, pose)); art.style.maxWidth = "280px"; art.style.margin = "0 auto";
        var ch = h("div.pl-choices"), q = h("p.pl-q", "Which stroke?");
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + TASKS.length + ": " + t.head)); stage.appendChild(h("p", t.text));
        var hb = h("button.pl-hintb", { type: "button", onclick: function () { fb.say(null, "<strong>Hint:</strong> " + t.hint); } }, "Need a hint?");
        stage.appendChild(art); stage.appendChild(q); stage.appendChild(ch); stage.appendChild(hb);
        function pick() {
          SS.clear(ch); q.textContent = "Which stroke?";
          STROKES.forEach(function (s) { ch.appendChild(h("button.pl-choice", { type: "button", "data-k": s[0], onclick: function () { if (SIDED[s[0]]) side(s[0]); else go(s[0], ""); } }, h("strong", s[1]), h("span", { style: "display:block;font-size:.9em;color:#4A535C" }, s[2]))); });
        }
        function side(k) {
          SS.clear(ch); q.textContent = STROKES.filter(function (x) { return x[0] === k; })[0][1] + ", on which side?";
          ["left", "right"].forEach(function (sd) { ch.appendChild(h("button.pl-choice", { type: "button", "data-k": sd, onclick: function () { go(k, sd); } }, sd === "left" ? "Left side" : "Right side")); });
        }
        function go(k, sd) {
          tries++;
          clearTimeout(reset); var e = effect(k, sd), K = 6, i = 0;
          pose = kstart(n);
          (function tick() {
            var rad = pose.a * Math.PI / 180;
            pose.a += e[2] / K;
            pose.x += (e[0] * Math.cos(rad) + e[1] * Math.sin(rad)) / K; pose.y += (e[0] * Math.sin(rad) - e[1] * Math.cos(rad)) / K;
            pose.x = Math.max(-80, Math.min(80, pose.x)); pose.y = Math.max(-60, Math.min(70, pose.y));
            art.innerHTML = pond(n, pose);
            if (++i < K) { if (api.fast) tick(); else setTimeout(tick, 140); }
          })();
          var ok = t.ok.indexOf(k + (sd ? ":" + sd : "")) >= 0;
          if (ok) {
            if (tries === 1) score++;
            fb.say(true, WHY[k] + (t.ok.length > 1 ? " Another stroke works too: " + t.ok.filter(function (x) { return x !== k + (sd ? ":" + sd : ""); }).map(function (x) { var p = x.split(":"); return STROKES.filter(function (s) { return s[0] === p[0]; })[0][1].toLowerCase() + (p[1] ? " on the " + p[1] : ""); }).join(", ") + "." : ""));
            SS.clear(ch); hb.remove(); q.textContent = ""; var nb = SS.btn(n === TASKS.length - 1 ? "See how you did" : "Next", function () { n++; round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true });
          } else {
            fb.say(false, WHY[k] + " That's not what this moment needs. <strong>Hint:</strong> " + t.hint + " Try again.");
            reset = setTimeout(function () { pose = kstart(n); art.innerHTML = pond(n, pose); }, 1800);
            pick();
          }
        }
        pick();
      }
      round();
      api._play = function () {
        api.fast = true;
        for (var i = 0; i < TASKS.length; i++) {
          var p = TASKS[i].ok[0].split(":");
          body.querySelector('[data-k="' + p[0] + '"]').click();
          if (p[1]) body.querySelector('[data-k="' + p[1] + '"]').click();
          body.querySelector(".pl-choices .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("ky-strokes") === 3, "perfect play earns three stars"); }
  }));
})();
