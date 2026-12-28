// needs: art.js firstaid.js plants.js firstaid-more.js
/* Activities for the Canoeing guide. Facts follow the Canoeing pamphlet (2024 printing) and Safety Afloat; see
   tools/badges/canoeing.txt. */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- first aid ----------
  SS.add("ca-aid", SS.sim({ title: "Canoe trip first aid", kind: "First aid simulation", intro: "Cold water, hot sun, sore hands and a twisted wrist: the problems a day on the water is most likely to bring. Then practice on a real partner.", tools: SS.tools, scenes: ["coldshock", "hypo", "dehyd", "heatex", "sunburn", "blister", "sprain"].map(function (k) { return SS.cases[k]; }) }));

  // ---------- Safety Afloat ----------
  SS.add("ca-afloat", SS.sort({
    title: "Can the canoes go out?", intro: "Your troop is planning a canoe afternoon on the river. Sort each part of the plan: does it follow Safety Afloat, or does it need fixing first?", take: 10,
    bins: [{ id: "ok", label: "Follows Safety Afloat" }, { id: "fix", label: "Fix it first" }],
    cards: [
      c("Three trained adults, 21 or older, for 24 Scouts", "ok", "One trained adult for every 10 Scouts. Twenty-four Scouts need three."),
      c("Life jackets on the canoe floor, “in case we need them”", "fix", "Worn, buckled and fitted, the whole time. You can't put one on after you're in the water."),
      c("A nonswimmer in a canoe with another Scout", "fix", "A nonswimmer may ride only with a skilled adult swimmer as their buddy."),
      c("Every canoe stays within sight of the canoe ahead and behind", "ok", "The buddy system works between boats as well as inside them."),
      c("A float plan with the put-in, take-out and return time, left with someone at home", "ok", "If you're late, someone knows where to look."),
      c("The forecast shows afternoon thunderstorms, and there's no plan for getting off the river", "fix", "Planning means knowing where you'll land when storms come, and staying off until 30 minutes after the last thunder."),
      c("A canoe with no flotation that sinks when swamped", "fix", "Canoes must float when swamped, so paddlers can hold on."),
      c("A throw bag and a spare paddle in the lead and last canoes", "ok", "Rescue gear where it can reach any boat."),
      c("A first lesson on strokes and rescues in the shallows before the river", "ok", "Skill proficiency: learn the basics first, then go farther."),
      c("Helmets for a river section with Class II rapids", "ok", "Helmets are required on Class II and harder water."),
      c("Two canoes decide to race ahead around the bend", "fix", "Discipline: stay with the group, inside the plan.")
    ]
  }));

  // ---------- parts ----------
  function canoe(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = '<svg viewBox="0 0 220 74" width="220" height="74"><rect width="220" height="74" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M10 37Q30 12 110 10Q190 12 210 37Q190 62 110 64Q30 62 10 37Z" fill="' + on("hull", "#2F7D5B") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M18 37Q36 18 110 16Q184 18 202 37Q184 56 110 58Q36 56 18 37Z" fill="#C9D9CF" stroke="' + (hi === "gunwale" ? "#F2C14E" : "#1E5A40") + '" stroke-width="' + (hi === "gunwale" ? 6 : 3) + '"/>';
    if (hi === "bow") s += '<path d="M170 20Q196 26 210 37Q196 48 170 54Z" fill="#F2C14E" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (hi === "stern") s += '<path d="M50 20Q24 26 10 37Q24 48 50 54Z" fill="#F2C14E" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<rect x="44" y="22" width="16" height="30" rx="3" fill="' + on("seat", "#8C6A48") + '" stroke="#1B1F1D"/><rect x="158" y="24" width="16" height="26" rx="3" fill="' + on("seat", "#8C6A48") + '" stroke="#1B1F1D"/>';
    s += '<rect x="106" y="16" width="8" height="42" fill="' + on("thwart", "#8C6A48") + '" stroke="#1B1F1D"/>';
    s += '<path d="M200 37l-10 -7v14z" fill="' + on("deck", "#1E5A40") + '"/><path d="M20 37l10 -7v14z" fill="' + on("deck", "#1E5A40") + '"/>';
    return s + "</svg>";
  }
  SS.add("ca-parts", SS.match({
    title: "Point to the parts", intro: "Match the yellow part to its name.", left: "Part", right: "Name", take: 7,
    pairs: [
      [canoe("bow"), "Bow", "The front of the canoe. The bow paddler sits here."],
      [canoe("stern"), "Stern", "The back. The stern paddler sits here and does most of the steering."],
      [canoe("gunwale"), "Gunwale", "Say “gunnel”. The rail along the top edge on each side, which stiffens the canoe."],
      [canoe("thwart"), "Thwart", "A crossbar that holds the sides apart. Some canoes have a curved one in the middle for carrying."],
      [canoe("seat"), "Seats", "Kneeling, you lean back against the front edge of the seat."],
      [canoe("deck"), "Deck plates", "The small triangles at each end, joining the gunwales."],
      [canoe("hull"), "Hull", "The body of the canoe, everything below the gunwales."]
    ]
  }));

  // ---------- shape ----------
  SS.add("ca-shape", SS.sort({
    title: "Straight or turny?", intro: "Each feature changes how a canoe handles. Sort it: does it help the canoe go straight, or help it turn?", take: 8,
    bins: [{ id: "track", label: "Helps it go straight" }, { id: "turn", label: "Helps it turn" }],
    cards: [
      c("A longer canoe", "track", "A long waterline tracks well and glides farther with each stroke."),
      c("A shorter canoe", "turn", "Less boat in the water to swing around."),
      c("Lots of rocker, ends curving up", "turn", "Less of the ends in the water, so it spins easily. Good in rapids."),
      c("Little or no rocker", "track", "The whole length grips the water, so it holds a line on a lake."),
      c("A keel along the bottom", "track", "The ridge resists sliding sideways, so it goes straight but turns more slowly."),
      c("A flat bottom", "turn", "It slides sideways easily, which helps turning and draws. It also feels steady sitting still."),
      c("A shallow V bottom", "track", "The V acts a little like a keel."),
      c("A narrow, pointed bow", "track", "It cuts through the water instead of pushing it aside.")
    ]
  }));

  // ---------- launching ----------
  SS.add("ca-launch", SS.sort({
    title: "Steady or splash?", intro: "Getting in and out is when most canoes tip. Sort each move: does it keep the canoe steady, or is it a splash waiting to happen?", take: 9,
    bins: [{ id: "ok", label: "Keeps it steady" }, { id: "no", label: "Splash" }],
    cards: [
      c("Both paddlers step in at the same moment", "no", "One at a time. The other holds the canoe steady with a hand or a paddle."),
      c("Get in only when the canoe is fully floating", "ok", "A canoe resting on the shore at one end is bridged, and it rocks and cracks."),
      c("Step in the middle, on the center line", "ok", "Weight on the center line keeps it level."),
      c("Step on the gunwale to climb in", "no", "Weight on the edge rolls the canoe over."),
      c("Keep three points of contact: two hands and a foot", "ok", "Hands on both gunwales and staying low keeps your weight balanced."),
      c("Carry your backpack in while you climb aboard", "no", "Load gear first. Never get in or out holding something."),
      c("Stand up to stretch your legs halfway across the lake", "no", "Standing raises your weight high. Shift position low, or land first."),
      c("Kneel when the wind picks up", "ok", "Kneeling lowers your weight, so the canoe is steadier in wind and waves."),
      c("Paddle hard and drive the canoe up onto the beach", "no", "It wears through the bow, and the canoe ends up bridged. Stop in shallow water and step out."),
      c("Change places one at a time, low, holding both gunwales", "ok", "The other paddler stays low in the middle to balance.")
    ]
  }));

  // ---------- throw bag ----------
  SS.add("ca-throw", SS.sequence({
    title: "Throw the rope", intro: "A paddler is in the water 30 feet from shore. Put the throw-bag rescue in order.",
    steps: [
      { t: "Find a flat, clear spot near the edge, and keep your footing", why: "A slip puts you in the water too." },
      { t: "Hold the end of the rope in your other hand", why: "Never tie it to yourself. If the swimmer is swept away, you must be able to let go." },
      { t: "Shout “Rope!” to get the swimmer's attention", why: "They need to be looking, or they'll miss it." },
      { t: "Swing the bag underhand and aim just beyond the swimmer", why: "The rope then lands across them, within reach." },
      { t: "The swimmer grabs the rope, not the bag, and rolls onto their back", why: "On their back, the water flows past their face, not into it." },
      { t: "Brace low and back from the edge, and pull them in", why: "Sitting or crouching, you won't be pulled in." },
      { t: "Stuff the rope back into the bag, a handful at a time", why: "Stuffed, not coiled, so it pays out without tangling next time." }
    ]
  }));

  // ---------- tandem strokes ----------
  /* The bow paddler works on the left, the stern paddler on the right, and they don't switch sides.
     Each stroke pushes its end of the canoe sideways (+ to the right) and the canoe forward. */
  var BOW = [["fwd", "Forward stroke", "Moves the canoe ahead"], ["back", "Backstroke", "Slows the canoe or backs it up"], ["draw", "Draw", "Pulls the bow left, toward the paddle"], ["push", "Pushaway", "Pushes the bow right, away from the paddle"], ["fsweep", "Forward sweep", "Swings the bow right, and moves ahead a little"], ["rsweep", "Reverse sweep", "Swings the bow left, and slows"]];
  var STERN = [["fwd", "Forward stroke", "Moves ahead, but swings the bow left"], ["j", "J-stroke", "Moves ahead and keeps the bow straight"], ["back", "Backstroke", "Slows or backs up, and swings the bow right"], ["draw", "Draw", "Pulls the stern right, so the bow turns left"], ["push", "Pushaway", "Pushes the stern left, so the bow turns right"], ["fsweep", "Forward sweep", "Swings the stern right, so the bow turns left"], ["rsweep", "Reverse sweep", "Swings the stern left, so the bow turns right"]];
  // bow on the left (side -1): draw pulls the bow left, pushaway and forward sweep push it right
  var BE = { fwd: [0, 1], back: [0, -1], draw: [-1, 0], push: [1, 0], fsweep: [1, 0.3], rsweep: [-1, -0.3] };
  // stern on the right (side +1): draw pulls the stern right; a forward sweep or a forward stroke swings the stern toward the paddle
  var SE = { fwd: [0.4, 1], back: [-0.4, -1], draw: [1, 0], push: [-1, 0], fsweep: [1, 0.3], rsweep: [-1, -0.3], j: [0, 1] };
  function move(b, s) {
    var lb = BE[b][0], ls = SE[s][0];
    return { side: lb + ls, turn: lb - ls, fwd: BE[b][1] + SE[s][1] };
  }
  function tell(m) {
    var bits = [];
    if (m.fwd > 0.6) bits.push("moves ahead"); else if (m.fwd < -0.6) bits.push("slows and moves backward");
    if (m.turn > 0.6) bits.push("turns right"); else if (m.turn < -0.6) bits.push("turns left");
    else if (m.turn > 0.2) bits.push("drifts right"); else if (m.turn < -0.2) bits.push("drifts left");
    if (m.side > 1.2 && m.turn < 1.2) bits.push("slides to the right"); else if (m.side < -1.2 && m.turn > -1.2) bits.push("slides to the left");
    if (!bits.length) return "The strokes cancel out, and the canoe barely moves.";
    return "The canoe " + bits.join(" and ") + ".";
  }
  var MOVES = [
    { hint: "The bow is fine. The stern needs a stroke that drives ahead without swinging the bow left.", head: "Cross the lake in a straight line", text: "You're both paddling forward, and the bow keeps swinging left, off course. Pick a stroke for each paddler so the canoe goes straight to the far shore.", test: function (m) { return m.fwd > 1.5 && Math.abs(m.turn) < 0.3; }, ans: ["fwd", "j"], why: "The bow paddles forward, and the stern finishes each stroke with a J. Without the J, the stern's strokes on the right swing the bow left." },
    { hint: "Both ends need to move left, toward the dock, by the same amount.", head: "Slide left to the dock", text: "The dock is right beside you on the left, the bow paddler's side. Move the whole canoe sideways to it.", test: function (m) { return m.side < -1.5 && Math.abs(m.turn) < 0.5; }, ans: ["draw", "push"], why: "Both ends must move left together: the bow draws toward its paddle, and the stern pushes away from its paddle." },
    { hint: "Both ends need to move right, away from the log, by the same amount.", head: "Slide right, away from a log", text: "A log is right beside you on the left. Move the canoe sideways to the right.", test: function (m) { return m.side > 1.5 && Math.abs(m.turn) < 0.5; }, ans: ["push", "draw"], why: "The bow pushes away from its paddle and the stern draws toward its paddle, so both ends move right." },
    { hint: "The bow needs to go right while the stern goes left, without moving ahead.", head: "Spin right, in place", text: "You're stopped and want to face the other way, turning to the right.", test: function (m) { return m.turn > 1.5 && Math.abs(m.side) < 0.5 && Math.abs(m.fwd) < 0.5; }, ans: ["push", "push"], why: "To spin, the two ends go opposite ways: the bow to the right, the stern to the left. Pushaways both do it. So do a bow forward sweep and a stern reverse sweep." },
    { hint: "Both paddlers need to push the canoe backward.", head: "Stop before the rocks", text: "You're gliding toward rocks. Stop the canoe within two boat lengths.", test: function (m) { return m.fwd < -1.5; }, ans: ["back", "back"], why: "Both paddlers backstroke together." },
    { hint: "The stern keeps you moving ahead. The bow needs to pull the front of the canoe to the left.", head: "Turn left around the buoy", text: "You're moving forward and need to make a wide turn to the left. The stern paddler keeps paddling forward. What does the bow do?", stern: "fwd", test: function (m) { return m.turn < -0.8 && m.fwd > 0.8; }, ans: ["draw", "fwd"], why: "The bow draws on the left, pulling the bow toward the turn, while the stern keeps the canoe moving." },
    { hint: "The stern keeps you moving ahead. The bow needs to swing the front of the canoe to the right.", head: "Turn right around the buoy", text: "Now a wide turn to the right while moving. The stern keeps paddling forward. What does the bow do?", stern: "fwd", test: function (m) { return m.turn > 0.4 && m.fwd > 0.8; }, ans: ["fsweep", "fwd"], why: "The bow sweeps wide on the left, pushing the bow away from its paddle, to the right." }
  ];
  var GOAL = "#1E7A4C", WARN = "#C8453A";
  function arrow(d, c, dash) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.5"' + (dash ? ' stroke-dasharray="7 5"' : '') + ' marker-end="url(#ca-ah-' + (c === WARN ? "r" : "g") + ')"/>'; }
  function tag(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" font-family="Arial" font-size="11" font-weight="700" fill="' + c + '" text-anchor="' + (a || "middle") + '" stroke="#BFE0EF" stroke-width="3" paint-order="stroke">' + t + '</text>'; }
  function goal(n) {
    var y0 = start(n).y, s = "";
    if (n === 0) s += arrow("M0 " + (y0 - 70) + "V-88", GOAL, true) + tag(0, -98 + 22, "", GOAL) + arrow("M8 " + (y0 - 66) + "q-10 -18 -40 -16", WARN) + tag(-62, y0 - 84, "bow swings left", WARN, "middle");
    if (n === 1) s += arrow("M-24 " + (y0 - 50) + "H-78", GOAL, true) + arrow("M-24 " + (y0 + 50) + "H-78", GOAL, true) + tag(-52, y0 + 4, "slide left", GOAL);
    if (n === 2) s += arrow("M24 " + (y0 - 50) + "H80", GOAL, true) + arrow("M24 " + (y0 + 50) + "H80", GOAL, true) + tag(56, y0 + 4, "slide right", GOAL);
    if (n === 3) s += arrow("M30 " + (y0 - 56) + "A64 64 0 0 1 62 " + (y0 + 6), GOAL, true) + arrow("M-30 " + (y0 + 56) + "A64 64 0 0 1 -62 " + (y0 - 6), GOAL, true) + tag(72, y0 - 40, "spin right", GOAL, "middle");
    if (n === 4) s += '<path d="M-60 -66H60" stroke="' + WARN + '" stroke-width="3" stroke-dasharray="6 4"/>' + tag(0, -72, "stop before this line", WARN);
    if (n === 5) s += arrow("M0 " + (y0 - 70) + "Q0 -86 -48 -74", GOAL, true) + tag(-70, -78 + 36, "turn left", GOAL);
    if (n === 6) s += arrow("M0 " + (y0 - 70) + "Q0 -86 48 -74", GOAL, true) + tag(70, -78 + 36, "turn right", GOAL);
    return s;
  }
  function lake(n, pose) {
    var s = '<svg viewBox="-120 -110 240 220" role="img" aria-label="A canoe seen from above, bow paddler on the left, stern paddler on the right"><defs><marker id="ca-ah-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + GOAL + '"/></marker><marker id="ca-ah-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + WARN + '"/></marker></defs><rect x="-120" y="-110" width="240" height="220" fill="#BFE0EF"/>';
    for (var i = -100; i < 110; i += 26) s += '<path d="M-120 ' + i + 'q30 -5 60 0t60 0 60 0 60 0" fill="none" stroke="#A6D0E4" stroke-width="2"/>';
    if (n === 0) s += '<rect x="-120" y="-110" width="240" height="14" fill="#7FA36B"/>';
    if (n === 1) s += '<rect x="-112" y="-70" width="26" height="150" fill="#8C6A48"/>';
    if (n === 2) s += '<rect x="-108" y="-80" width="18" height="160" rx="8" fill="#6E5236"/>';
    if (n === 4) s += '<path d="M-40 -96q20 -14 40 -4q24 -10 40 4l-6 12h-70z" fill="#7F8C96" stroke="#4A535C" stroke-width="2"/>';
    if (n >= 5) s += '<circle cx="' + (n === 5 ? -70 : 70) + '" cy="-60" r="9" fill="#E8743B" stroke="#1B1F1D" stroke-width="2"/>';
    var st = start(n);
    if (pose.x !== st.x || pose.y !== st.y || pose.a !== st.a) s += '<path transform="translate(' + st.x + ' ' + st.y + ')" d="M0 -62Q20 -30 20 0Q20 30 0 62Q-20 30 -20 0Q-20 -30 0 -62Z" fill="none" stroke="#5E7F92" stroke-width="1.5" stroke-dasharray="4 4"/>';
    else s += goal(n);
    s += '<g transform="translate(' + pose.x.toFixed(1) + " " + pose.y.toFixed(1) + ") rotate(" + pose.a.toFixed(1) + ')">';
    s += '<path d="M0 -62Q20 -30 20 0Q20 30 0 62Q-20 30 -20 0Q-20 -30 0 -62Z" fill="#2F7D5B" stroke="#1B1F1D" stroke-width="2"/><path d="M0 -54Q15 -26 15 0Q15 26 0 54Q-15 26 -15 0Q-15 -26 0 -54Z" fill="#C9D9CF"/>';
    s += '<circle cx="0" cy="-32" r="7" fill="#E0AC7E"/><circle cx="0" cy="32" r="7" fill="#8D5A3B"/>';
    s += '<path d="M-6 -30l-22 -4" stroke="#4A535C" stroke-width="3"/><path d="M-28 -34l-6 -1" stroke="#3A8FD0" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M6 34l22 -4" stroke="#4A535C" stroke-width="3"/><path d="M28 30l6 -1" stroke="#3A8FD0" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M0 -62v-8" stroke="#1B1F1D" stroke-width="2"/>';
    s += '<text x="22" y="-29" font-family="Arial" font-size="10" font-weight="700" fill="#1B1F1D" stroke="#BFE0EF" stroke-width="3" paint-order="stroke">BOW</text><text x="-22" y="36" font-family="Arial" font-size="10" font-weight="700" fill="#1B1F1D" text-anchor="end" stroke="#BFE0EF" stroke-width="3" paint-order="stroke">STERN</text></g>';
    return s + "</svg>";
  }
  function start(n) { return { x: 0, y: n === 0 || n >= 4 ? 30 : 10, a: 0 }; }
  SS.add("ca-strokes", SS.custom({
    title: "Two paddles, one canoe", kind: "Try it", intro: "The bow paddler is on the left and the stern paddler on the right, and neither switches sides. For each moment, pick a stroke for each of them, then watch what the canoe does.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function lc(x) { return x.charAt(0) === "J" ? x : x.toLowerCase(); }
      function name(list, k) { return list.filter(function (x) { return x[0] === k; })[0][1]; }
      function round() {
        SS.clear(stage); fb.reset();
        if (n === MOVES.length) { api.finish(score, MOVES.length, "<p>Move both ends the same way to slide, opposite ways to spin, and let the stern's J-stroke keep you straight. Then try each one on the water with your partner, in both seats.</p>"); return; }
        var t = MOVES[n], pose = start(n), tries = 0, bow = null;
        var art = SS.svg(lake(n, pose)); art.style.maxWidth = "280px"; art.style.margin = "0 auto";
        var ch = h("div.pl-choices"), q = h("p.pl-q");
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + MOVES.length + ": " + t.head)); stage.appendChild(h("p", t.text));
        var hb = h("button.pl-hintb", { type: "button", onclick: function () { fb.say(null, "<strong>Hint:</strong> " + t.hint); } }, "Need a hint?");
        stage.appendChild(art); stage.appendChild(q); stage.appendChild(ch); stage.appendChild(hb);
        function askBow() {
          SS.clear(ch); q.textContent = t.stern ? "The stern keeps paddling forward. Bow paddler (left side):" : "First, the bow paddler (front, left side):";
          BOW.forEach(function (s) { ch.appendChild(h("button.pl-choice", { type: "button", "data-k": "b-" + s[0], onclick: function () { bow = s[0]; if (t.stern) go(t.stern); else askStern(); } }, h("strong", s[1]), h("span", { style: "display:block;font-size:.9em;color:#4A535C" }, s[2]))); });
        }
        function askStern() {
          SS.clear(ch); q.textContent = "Bow: " + lc(name(BOW, bow)) + ". Now the stern paddler (back, right side):";
          STERN.forEach(function (s) { ch.appendChild(h("button.pl-choice", { type: "button", "data-k": "s-" + s[0], onclick: function () { go(s[0]); } }, h("strong", s[1]), h("span", { style: "display:block;font-size:.9em;color:#4A535C" }, s[2]))); });
        }
        function go(st) {
          tries++;
          var m = move(bow, st), steps = 6, k = 0;
          pose = start(n);
          (function tick() {
            var rad = pose.a * Math.PI / 180, f = m.fwd * 7, sd = m.side * 6;
            pose.a += m.turn * 7;
            pose.x += sd * Math.cos(rad) + f * Math.sin(rad); pose.y += sd * Math.sin(rad) - f * Math.cos(rad);
            pose.x = Math.max(-80, Math.min(80, pose.x)); pose.y = Math.max(-40, Math.min(60, pose.y));
            art.innerHTML = lake(n, pose);
            if (++k < steps && !api.fast) setTimeout(tick, 160); else if (k < steps) tick();
          })();
          var ok = t.test(m), what = "Bow " + lc(name(BOW, bow)) + ", stern " + lc(name(STERN, st)) + ". " + tell(m);
          if (ok) {
            if (tries === 1) score++;
            fb.say(true, what + " " + t.why);
            SS.clear(ch); hb.remove(); q.textContent = ""; var nb = SS.btn(n === MOVES.length - 1 ? "See how you did" : "Next", function () { n++; round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true });
          } else {
            fb.say(false, what + " That's not what this moment needs. <strong>Hint:</strong> " + t.hint + " Try again.");
            askBow();
          }
        }
        askBow();
      }
      round();
      api._play = function () {
        api.fast = true;
        for (var i = 0; i < MOVES.length; i++) {
          body.querySelector('[data-k="b-' + MOVES[i].ans[0] + '"]').click();
          if (!MOVES[i].stern) body.querySelector('[data-k="s-' + MOVES[i].ans[1] + '"]').click();
          body.querySelector(".pl-choices .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) {
      var bad = MOVES.filter(function (t) { return !t.test(move(t.ans[0], t.stern || t.ans[1])); });
      assert(!bad.length, "every listed answer passes its own test");
      assert(!MOVES[0].test(move("fwd", "fwd")), "two forward strokes drift off line");
      assert(MOVES[3].test(move("fsweep", "rsweep")), "bow forward sweep with stern reverse sweep also spins right");
      assert(!MOVES[1].test(move("draw", "draw")), "two draws spin instead of sliding");
      api._play(); assert(SS.best("ca-strokes") === 3, "perfect play earns three stars");
    }
  }));
})();
