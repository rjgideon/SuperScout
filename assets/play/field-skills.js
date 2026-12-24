// needs: art.js
/* Games for Second Class and First Class */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  function ic(s) { return '<svg viewBox="0 0 48 48" fill="none" stroke="#223" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' + s + "</svg>"; }

  // ---------- fire ----------
  var FT = {
    clear: { label: "Clear the ground", icon: ic('<circle cx="24" cy="26" r="15" fill="#C9B48A"/><path d="M34 6L20 28"/><path d="M12 34q8-12 16-2l-4 8H10z" fill="#E9C46A"/>') },
    water: { label: "Full water bucket", icon: ic('<path d="M10 18h28l-4 24H14z" fill="#7DB9E8"/><path d="M10 18q14-20 28 0"/>'), no: "Not now. You’d drown it." },
    tinder: { label: "Tinder: shavings, dry grass", icon: ic('<path d="M10 36q6-16 10 0M18 36q4-22 10 0M26 36q6-18 12 0M8 38h32" stroke="#A97F3A"/>') },
    kindling: { label: "Kindling: pencil to thumb thick", icon: ic('<path d="M12 40L26 8M20 40L28 8M36 40L24 8" stroke="#8A5A3B" stroke-width="4"/>') },
    fuel: { label: "Fuel: wrist-thick wood", icon: ic('<rect x="6" y="24" width="36" height="11" rx="5" fill="#8A5A3B"/><rect x="10" y="12" width="30" height="11" rx="5" fill="#A9714B"/>') },
    match: { label: "Light it, upwind side", icon: ic('<path d="M12 40L28 20" stroke="#C9A15A" stroke-width="4"/><path d="M30 20q-6-8 2-16q8 8 2 16z" fill="#F2892B"/>') },
    gas: { label: "Splash on camp fuel", icon: ic('<rect x="12" y="14" width="24" height="28" rx="3" fill="#C8453A"/><path d="M18 14V8h10M20 28h8"/>'), no: "Never. Liquid fuel can flash and burn everyone nearby." },
    green: { label: "Fresh green branches", icon: ic('<path d="M10 40L36 10" stroke="#6B4A2A" stroke-width="4"/><path d="M22 26q-12-2-12-12q12 0 12 12zM28 20q14 2 14 12q-12 2-14-12z" fill="#5BAA52"/>'), no: "Living wood is full of water. It smokes and won’t burn, and cutting it hurts the tree." },
    trash: { label: "Foil and plastic", icon: ic('<path d="M12 14h24l-3 28H15z" fill="#D5DEE8"/><path d="M8 14h32M20 8h8"/>'), no: "Plastic makes toxic smoke and foil stays in the ashes. Pack it out." },
    pour: { label: "Pour water", icon: ic('<path d="M8 12l20-4 6 14-18 6z" fill="#7DB9E8"/><path d="M34 26v6M28 32v8M38 36v5" stroke="#3E7FB1" stroke-width="3"/>') },
    stir: { label: "Stir the ashes", icon: ic('<path d="M36 6L22 28"/><path d="M14 26l14 8-6 8-12-6z" fill="#8E969C"/><path d="M6 44h36"/>') },
    feel: { label: "Feel for heat", icon: ic('<path d="M14 24V12M20 22V8M26 22V8M32 24V11" stroke="#C98F62" stroke-width="5"/><path d="M12 24h22v6q0 6-10 6t-12-8z" fill="#C98F62"/><path d="M10 44q14-6 28 0"/>') },
    dirt: { label: "Bury it in dirt", icon: ic('<path d="M6 40q18-26 36 0z" fill="#8A6A4A"/>'), no: "Buried coals stay hot for hours and can burst back into flame or burn a bare foot." },
    leave: { label: "Let it burn out alone", icon: ic('<path d="M30 10a14 14 0 1 0 8 22A12 12 0 0 1 30 10z" fill="#E9C46A"/>'), no: "Never leave a fire that isn’t cold. Wind can carry sparks." },
    scatter: { label: "Scatter cold ashes, restore the site", icon: ic('<path d="M6 40h36M12 32h2M20 28h2M28 32h2M36 28h2M24 20h2"/><path d="M8 18q8-10 16-2" stroke="#3F7F5B"/>') }
  };
  function fireArt(d, out) {
    var s = '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="280" fill="#24384A"/><path d="M0 170Q90 130 180 165T360 150V280H0z" fill="#33523F"/><g fill="#2A4635"><path d="M40 170l24-70 24 70zM290 160l22-66 22 66zM250 162l16-48 16 48z"/></g><path d="M0 205h360v75H0z" fill="#6B5A41"/>';
    s += d.clear || out ? '<ellipse cx="180" cy="232" rx="120" ry="34" fill="#8A7655"/>' : '<g stroke="#A9884A" stroke-width="3"><path d="M90 230l14-10M240 236l16-8M130 252l18-6M210 222l12-10M270 250l14-8"/></g>';
    for (var i = 0; i < 9; i++) { var a = Math.PI * 2 * i / 9; s += '<ellipse cx="' + (180 + Math.cos(a) * 82) + '" cy="' + (232 + Math.sin(a) * 24) + '" rx="15" ry="10" fill="#9A9C98" stroke="#4A4C4A" stroke-width="2"/>'; }
    if (d.water || out) s += '<g transform="translate(300 226)"><path d="M-22-20h44l-6 38h-32z" fill="#5B8FB8" stroke="#1E2E3C" stroke-width="3"/><path d="M-22-20q22-26 44 0" fill="none" stroke="#1E2E3C" stroke-width="3"/></g>';
    var lit = out ? !d.pour : d.match;
    if (!out) {
      if (d.tinder) s += '<path d="M150 236q10-22 18 0M164 236q8-28 20 0M182 236q8-24 20 0" stroke="#D9B35A" stroke-width="4" fill="none"/>';
      if (d.kindling) s += '<g stroke="#8A5A3B" stroke-width="7" stroke-linecap="round"><path d="M138 240L184 172M222 240L176 172M160 246L182 170M200 246L178 170"/></g>';
      if (d.fuel) s += '<g stroke="#5E3F28" stroke-width="16" stroke-linecap="round"><path d="M118 244L186 158M242 244L174 158"/></g>';
    } else s += d.scatter ? '<g fill="#A9A49A"><circle cx="130" cy="240" r="4"/><circle cx="220" cy="226" r="4"/><circle cx="176" cy="244" r="5"/></g>' : '<ellipse cx="180" cy="234" rx="54" ry="16" fill="' + (d.pour ? "#4A4A48" : "#3A2420") + '"/>' + (d.pour ? "" : '<g fill="#F2592B"><circle cx="160" cy="232" r="8"/><circle cx="186" cy="238" r="9"/><circle cx="206" cy="230" r="7"/></g>');
    if (lit) { var k = out ? 0.6 : d.fuel ? 1.15 : d.kindling ? 0.9 : 0.6; s += '<g transform="translate(180 236) scale(' + k + ')"><path d="M0 0q-56-10-34-62q4 18 14 20q-10-44 24-78q-4 34 18 48q6-10 4-22q36 46 14 80q-12 18-40 14z" fill="#F2892B"/><path d="M0-2q-30-8-16-36q8 10 12 6q-2-22 12-36q0 20 12 30q10 26-20 36z" fill="#FFD66B"/></g>'; }
    if (out && d.pour && !d.feel) s += '<g stroke="#D5DEE8" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"><path d="M160 210q-14-20 0-40t0-40M196 210q-14-20 0-40t0-40"/></g>';
    return s + "</svg>";
  }
  SS.add("r-fire", SS.sim({
    title: "Light it, then kill it", kind: "Fire simulation", intro: "Build a fire the right way, then put it dead out. Pick what to do next, in order.",
    safety: "Practice only. Light real fires where they’re allowed, with your leader there.", tools: FT,
    scenes: [
      { name: "Build and light", title: "Build and light", story: "You have an existing fire ring, no wind and no burn ban. Your patrol wants hot cocoa.",
        tools: ["clear", "water", "tinder", "kindling", "match", "fuel", "gas", "green", "trash"], art: function (d) { return fireArt(d); },
        early: { match: "Get everything ready before you strike a match.", fuel: "Big wood won’t catch from tinder, and it blocks the air. Start small.", kindling: "Something else goes first.", tinder: "Set up for safety first." },
        steps: [
          { need: "clear", ask: "Before any wood, what about the ground?", say: "Rake away leaves and grass so sparks have nothing to catch." },
          { need: "water", ask: "What else has to be ready first?", say: "Water and a shovel within reach, before you light anything." },
          { need: "tinder", ask: "Now start the lay.", say: "A fluffy fist-size pile. Air has to get in." },
          { need: "kindling", ask: "What goes over the tinder?", say: "A small tepee, thinnest sticks first, with a door left open on the upwind side." },
          { need: "match", ask: "Ready!", say: "Light the tinder low on the upwind side, so the breeze pushes the flame into the wood." },
          { need: "fuel", ask: "The kindling is roaring.", say: "Add wrist-thick wood a piece at a time. Keep the fire small." }],
        after: "Heat, fuel and oxygen: a fire needs all three. If it dies, ask which one is missing." },
      { name: "Put it out", title: "Put it dead out", story: "Cocoa’s gone and it’s bedtime. The coals still glow.",
        tools: ["pour", "stir", "feel", "scatter", "dirt", "leave", "fuel"], no: { fuel: "You’re trying to put it out!" }, art: function (d) { return fireArt(d, true); },
        early: { feel: "It’s still steaming hot. Do something about that first.", scatter: "Only cold ashes can be scattered." },
        steps: [
          { need: "pour", ask: "First?", say: "Drown it. Pour slowly and stand back from the steam." },
          { need: "stir", ask: "It hissed. Now what?", say: "Stir to turn up hidden coals, scrape the logs, and pour again." },
          { need: "feel", ask: "How do you know it’s out?", say: "Hold the back of your hand just above the ashes, then touch. If it’s warm, it’s not out. Go again." },
          { need: "scatter", ask: "It’s cold. Finish the job.", say: "At a temporary site, spread cold ashes and put the ground back. In a park fire ring, leave it clean for the next group." }],
        after: "Remember it as drown, stir, feel." }
    ]
  }));

  SS.add("r-stove", SS.sort({
    title: "Stove check", intro: "Which of these are safe?", take: 8, bins: [{ id: "ok", label: "Safe" }, { id: "no", label: "Danger" }],
    cards: [
      c("Lighting the stove on flat, bare ground outdoors", "ok", "Level and clear, with nothing to burn nearby."),
      c("Boiling water in the tent vestibule because it’s raining", "no", "Tents burn in seconds, and carbon monoxide builds up with no smell."),
      c("Letting the stove cool all the way before changing fuel", "ok", "Hot metal plus fuel can flash."),
      c("Checking the connection with soapy water", "ok", "Bubbles show a gas leak. Never check with a flame."),
      c("Refilling a liquid-fuel stove next to the campfire", "no", "Fuel vapor can travel to the flames."),
      c("Leaning over the burner to light it", "no", "Keep your face and sleeves back."),
      c("Turning off the valve on the tank when you’re done", "ok", "Then let the line burn out."),
      c("Leaving a pot boiling while you go for a swim", "no", "Someone stays with a lit stove."),
      c("An adult is with you when you light it", "ok", "Scouting’s chemical-fuel rules call for adult supervision.")
    ]
  }));

  // map symbols
  function sym(s) { return '<svg viewBox="0 0 120 60" width="120" height="60"><rect width="120" height="60" rx="6" fill="#F6F3E6"/>' + s + "</svg>"; }
  SS.add("r-symbols", SS.match({
    title: "Read the map", intro: "Match each map symbol to what it stands for.", left: "On the map", right: "On the ground", take: 7,
    pairs: [
      [sym('<path d="M8 30Q40 8 62 32T112 28" fill="none" stroke="#222" stroke-width="3" stroke-dasharray="9 6"/>'), "Trail", "A thin dashed black line is a foot trail."],
      [sym('<path d="M8 22Q50 2 112 22M8 32Q50 12 112 32M8 42Q50 22 112 42M8 52Q50 32 112 52" fill="none" stroke="#A5672F" stroke-width="2"/>'), "Steep slope", "Brown contour lines close together mean the ground climbs fast."],
      [sym('<path d="M8 14Q60 -2 112 14M8 48Q60 34 112 48" fill="none" stroke="#A5672F" stroke-width="2"/>'), "Gentle slope", "Contour lines far apart mean nearly flat ground."],
      [sym('<rect x="46" y="18" width="26" height="22" fill="#222"/>'), "Building", "A small solid black square is a building."],
      [sym('<path d="M10 40Q34 4 74 14T108 42Q62 62 10 40z" fill="#9CCBEA" stroke="#2F6FA8" stroke-width="2"/>'), "Lake or pond", "Blue is always water."],
      [sym('<path d="M6 12Q36 40 60 26T114 48" fill="none" stroke="#2F6FA8" stroke-width="3"/>'), "Stream", "A blue line. A dash-dot blue line may be dry part of the year."],
      [sym('<path d="M0 0h120v60H0z" fill="#BFE0B0"/>'), "Forest", "Green tint means woods. White usually means open ground."],
      [sym('<path d="M0 24h120M0 34h120" stroke="#222" stroke-width="2.5"/><path d="M0 29h120" stroke="#D9534A" stroke-width="7"/>'), "Main road", "Bigger roads are drawn wider, often in red."],
      [sym('<ellipse cx="60" cy="30" rx="50" ry="25" fill="none" stroke="#A5672F" stroke-width="2"/><ellipse cx="60" cy="30" rx="32" ry="16" fill="none" stroke="#A5672F" stroke-width="2"/><ellipse cx="60" cy="30" rx="13" ry="7" fill="none" stroke="#A5672F" stroke-width="2"/>'), "Hilltop", "Closed loops inside loops mean the ground rises to a top."]
    ]
  }));

  // shadow stick
  SS.add("r-shadow", SS.custom({
    title: "Shadow-stick compass", kind: "Simulation", intro: "No compass? Use the sun. This is a clearing somewhere in the United States.",
    mount: function (body, api) {
      var rot = Math.floor(Math.random() * 360), t = 9 + Math.random() * 2, marks = [], stage = 0, tries = 0, art = SS.svg(""), ask = h("p.pl-ask"), fb = SS.feedback(), row = h("p.pl-actions");
      // simple equinox sun at 38 degrees north: hour angle H, declination 0
      function tip(tm) { var H = (tm - 12) * 15 * Math.PI / 180, L = 38 * Math.PI / 180, alt = Math.asin(Math.cos(L) * Math.cos(H)), az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(L)); /* az from south, west positive */ var len = 70 / Math.tan(alt); var x = -Math.sin(az) * len * -1, y = -Math.cos(az) * len; /* shadow points away from the sun: east-west x (east +), north up */ return [-(-x), y]; }
      function sh(tm) { var p = tip(tm), a = rot * Math.PI / 180; return [200 + p[0] * Math.cos(a) - p[1] * Math.sin(a), 150 + p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
      function draw(rose) {
        var p = sh(t), s = '<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#D9C89A"/><g fill="#C7B383"><circle cx="60" cy="50" r="22"/><circle cx="350" cy="260" r="30"/><circle cx="330" cy="60" r="14"/></g><path d="M200 150L' + p[0] + " " + p[1] + '" stroke="#5B4A2A" stroke-width="9" stroke-linecap="round" opacity=".6"/><circle cx="200" cy="150" r="9" fill="#8A5A3B" stroke="#3A2A1A" stroke-width="3"/><text x="212" y="146" font-family="Arial" font-size="13" fill="#3A2A1A">stick, seen from above</text>';
        if (marks.length === 2) { var dx = marks[1][0] - marks[0][0], dy = marks[1][1] - marks[0][1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; s += '<path d="M' + (marks[0][0] - ux * 30) + " " + (marks[0][1] - uy * 30) + "L" + (marks[1][0] + ux * 30) + " " + (marks[1][1] + uy * 30) + '" stroke="#17406B" stroke-width="3" stroke-dasharray="7 5"/>'; if (rose) s += '<g font-family="Arial" font-weight="700" font-size="20" fill="#17406B" text-anchor="middle"><text x="' + (marks[0][0] - ux * 44) + '" y="' + (marks[0][1] - uy * 44 + 7) + '">W</text><text x="' + (marks[1][0] + ux * 44) + '" y="' + (marks[1][1] + uy * 44 + 7) + '">E</text></g>'; }
        marks.forEach(function (m, i) { s += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="10" fill="#fff" stroke="#17406B" stroke-width="3"/><text x="' + m[0] + '" y="' + (m[1] + 5) + '" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#17406B">' + (i + 1) + "</text>"; });
        art.innerHTML = s + "</svg>";
      }
      function btns(list) { SS.clear(row); list.forEach(function (b) { row.appendChild(SS.btn(b[0], b[1])); }); }
      function s0() { ask.textContent = "Step 1. Mark the tip of the shadow."; draw(); btns([["Put a stone at the shadow tip", function () { marks.push(sh(t)); s1(); }]]); }
      function s1() { ask.textContent = "Step 2. Wait at least 15 minutes, so the shadow moves."; draw(); btns([["Wait 30 minutes", function () { t += 0.5; marks.push(null); marks.pop(); draw(); s2(); }]]); }
      function s2() { ask.textContent = "Step 3. The shadow moved. Mark the new tip."; btns([["Put a second stone at the tip", function () { marks.push(sh(t)); draw(); s3(); }]]); row.firstChild.focus({ preventScroll: true }); }
      function s3() { ask.textContent = "Step 4. The line between the stones runs east and west. Which stone is the west end?"; function pick(k) { tries++; if (k === 1) { fb.say(true, "The first mark is always west. The sun moves toward the west, so the shadow moves toward the east."); s4(); } else fb.say(false, "Think about the sun. In the morning it’s in the east, so where does the shadow point?"); } btns([["Stone 1", function () { pick(1); }], ["Stone 2", function () { pick(2); }]]); }
      function s4() { draw(true); ask.textContent = "Step 5. Stand with your left foot on west and your right foot on east. Which way are you facing?"; function pick(k) { tries++; if (k === "N") { SS.clear(row); fb.reset(); api.finish(tries === 2 ? 3 : tries === 3 ? 2 : 1, 3, "<p>First mark west, second mark east, face north. The method works best around the middle of the day and on level ground.</p>", "You’re facing north.", true); } else fb.say(false, "With west on your left and east on your right, picture a map. What’s at the top?"); } btns(SS.shuffle(["North", "South", "East"]).map(function (n) { return [n, function () { pick(n[0]); }]; })); }
      body.appendChild(ask); body.appendChild(art); body.appendChild(row); body.appendChild(fb); s0();
      api._t = { tip: tip };
    },
    selftest: function (host, assert, api) {
      var a = api._t.tip(9), b = api._t.tip(9.5); assert(a[0] < b[0], "shadow moves east"); assert(a[0] < 0, "morning shadow points west"); assert(a[1] < 0, "shadow points north");
      function press(t) { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === t; })[0].click(); }
      press("Put a stone at the shadow tip"); press("Wait 30 minutes"); press("Put a second stone at the tip"); press("Stone 1"); press("North"); assert(host.querySelector(".pl-end"), "shadow ends");
    }
  }));

  // tracks
  function tr(s) { return '<svg viewBox="0 0 120 90" width="120" height="90"><rect width="120" height="90" rx="6" fill="#E3D3AE"/><g fill="#6B5330">' + s + "</g></svg>"; }
  function toes(list) { return list.map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" transform="rotate(' + (p[4] || 0) + " " + p[0] + " " + p[1] + ')"/>'; }).join(""); }
  SS.add("r-tracks", SS.match({
    title: "Who walked here?", intro: "Match the track in the mud to the animal.", left: "Track", right: "Animal", take: 6,
    pairs: [
      [tr('<path d="M56 74Q36 70 40 44Q44 20 56 12Q60 40 56 74zM64 74Q84 70 80 44Q76 20 64 12Q60 40 64 74z"/>'), "Deer", "Two pointed halves, like an upside-down heart."],
      [tr('<path d="M60 48q20 0 18 18q-4 12-18 8q-14 4-18-8q-2-18 18-18z"/>' + toes([[38, 40, 7, 11, -18], [52, 24, 7, 11, -6], [68, 24, 7, 11, 6], [82, 40, 7, 11, 18]]) + '<path d="M50 10l2-6 2 6zM66 10l2-6 2 6zM32 26l-1-7 5 5zM88 26l1-7-5 5z"/>'), "Coyote or dog", "Four toes with claw marks. Dogs can’t pull their claws in."],
      [tr('<path d="M60 48q22 0 20 18q-4 10-12 6q-8 4-16 0q-8 4-12-6q-2-18 20-18z"/>' + toes([[36, 42, 8, 10, -20], [51, 26, 8, 10, -6], [69, 26, 8, 10, 6], [84, 42, 8, 10, 20]])), "Bobcat", "Four round toes and no claws. Cats keep their claws tucked in."],
      [tr('<path d="M42 58q18-14 36 0q4 14-6 18H48q-10-4-6-18z"/><g stroke="#6B5330" stroke-width="7" stroke-linecap="round"><path d="M40 54L22 38M48 48L40 18M60 46V12M72 48L80 18M80 54L98 38"/></g>'), "Raccoon", "Five long fingers, like a tiny handprint."],
      [tr('<path d="M26 52q34-18 68 0q6 16-8 18H34q-14-2-8-18z"/>' + toes([[24, 38, 8, 9], [40, 26, 8, 10], [60, 21, 9, 10], [80, 26, 8, 10], [96, 38, 8, 9]]) + '<path d="M20 22l2-10 4 10zM37 10l3-9 3 9zM57 7l3-7 3 7zM77 10l3-9 3 9zM94 22l3-10 3 10z"/>'), "Black bear", "Five toes, a wide pad and claw tips in front. Back away and tell your leader."],
      [tr('<g stroke="#6B5330" stroke-width="5" stroke-linecap="round" fill="none"><path d="M60 78V30M60 60L28 24M60 60L92 24"/><path d="M60 14Q44 26 28 24M60 14Q76 26 92 24M60 14V34" stroke-width="3"/></g>'), "Duck", "Three toes joined by webbing."],
      [tr(toes([[42, 24, 9, 20], [78, 24, 9, 20], [56, 62, 6, 8], [66, 78, 6, 8]])), "Rabbit", "The big back feet land ahead of the small front feet."],
      [tr('<g stroke="#6B5330" stroke-width="6" stroke-linecap="round"><path d="M60 80V18M60 56L30 34M60 56L90 34"/></g>'), "Wild turkey", "Three long toes with no webbing."]
    ]
  }));

  SS.add("r-swim", SS.match({
    title: "Safe Swim Defense", intro: "Match the point to what it looks like at the lake.", left: "Point", right: "At the lake", take: 8,
    pairs: [
      ["Qualified supervision", "A trained adult is in charge the whole time", "The leader must be trained and stay in charge."],
      ["Personal health review", "Everyone turns in a health form and mentions their asthma", "Leaders can plan for health needs."],
      ["Safe area", "Someone checks the bottom for holes, glass and logs", "Check depth, bottom, current and boats before anyone swims."],
      ["Response personnel", "Two strong swimmers stand by with rescue gear", "Lifeguards are ready before the first swimmer goes in."],
      ["Lookout", "One person watches from where they can see and hear everyone", "The lookout doesn’t swim."],
      ["Ability groups", "Nonswimmers stay in the shallow section", "Swim tests sort people into groups."],
      ["Buddy system", "Pairs grab hands and count off when the whistle blows", "Buddies stay near each other and watch out for each other."],
      ["Discipline", "Everybody knows the rules and follows them", "Rules only protect people who follow them."]
    ]
  }));

  function lake(px, extra) { return '<svg viewBox="0 0 480 210"><rect width="480" height="210" fill="#CDE7F5"/><rect y="80" width="480" height="130" fill="#5B9BC8"/><path d="M0 60h110v28H0z" fill="#B98A55" stroke="#5E3F28" stroke-width="3"/><path d="M16 88v60M92 88v60" stroke="#5E3F28" stroke-width="8"/><circle cx="82" cy="32" r="11" fill="#C98F62" stroke="#223" stroke-width="2"/><path d="M82 43v20M82 48l18 6" stroke="#1F6B45" stroke-width="8" stroke-linecap="round"/><g transform="translate(' + px + ' 104)"><circle r="11" fill="#F2C9A5" stroke="#223" stroke-width="2"/><path d="M-12 8L-22-14M12 8L22-14" stroke="#F2C9A5" stroke-width="6" stroke-linecap="round"/><path d="M-26 16q8-7 16 0t16 0 16 0" stroke="#fff" stroke-width="3" fill="none"/></g>' + (extra || "") + "</svg>"; }
  SS.add("r-rescue", SS.quiz({
    title: "Reach, throw, row, don’t go", kind: "Rescue decisions", intro: "Someone’s in trouble. What’s the safest rescue that will work?",
    qs: [
      { art: lake(150), q: "Your buddy is struggling an arm’s length and a bit from the dock.", a: ["Lie flat, hold on, and reach with a paddle", "Jump in and grab them", "Run for a boat"], why: "Reach first. Lying down keeps them from pulling you in." },
      { art: lake(300, '<circle cx="40" cy="52" r="13" fill="none" stroke="#C8453A" stroke-width="7"/>'), q: "They’re 30 feet out. There’s a ring buoy with a line on the dock.", a: ["Throw the ring past them, then pull the line to them", "Reach with your towel", "Swim out with the ring"], why: "Too far to reach, so throw. Aim past them and drag it back into their hands." },
      { art: lake(430, '<path d="M150 118h70l-12 18h-46z" fill="#C8453A" stroke="#223" stroke-width="3"/>'), q: "They’re 100 yards out, holding a cooler. There’s a rowboat with life jackets.", a: ["Put on a life jacket and row out with a helper", "Swim out as fast as you can", "Throw the ring as far as you can"], why: "Too far to throw, so row. Bring something they can hold, and send someone to call 911." },
      { art: lake(300), q: "No boat, nothing to throw, and you’re not a trained lifeguard.", a: ["Call 911, keep your eyes on them, and look for anything that floats", "Swim out anyway", "Go home for help"], why: "Untrained rescuers often become a second victim. A sealed cooler, a jug or a spare tire can float." },
      { art: lake(150), q: "While you reach, they start to pull you in.", a: ["Let go, move back, and reach with something else", "Hang on no matter what", "Jump in so you’re both in"], why: "You can’t help if you’re in the water too." },
      { art: lake(300), q: "Why do trained rescuers bring a float and stay out of arm’s reach?", a: ["A panicking person will climb on anything", "Floats are faster", "It’s only a rule for pools"], why: "The float goes between them and the victim." }
    ]
  }));

  SS.add("r-911", SS.story({
    title: "Making the 911 call", kind: "Emergency call", intro: "Three miles up the trail your friend fell and can’t stand on their leg. You have one bar of signal.",
    nodes: {
      start: { head: "“911, what’s the address of your emergency?”", text: "There’s no address out here.", choices: [
        { t: "“We’re on the Ridge Trail in Pine State Park, about half a mile past the creek bridge. My phone shows these coordinates…”", ok: true, to: "what", fb: "Location first. If the call drops, they can still come." },
        { t: "“My friend is hurt, hurry!”", fb: "They want to hurry, but they need to know where." },
        { t: "“I don’t know. In the woods.”", fb: "Use anything you have: trail name, landmark, how far you’ve walked, phone coordinates." }] },
      what: { head: "“What happened?”", text: "Keep it short.", choices: [
        { t: "“They fell about six feet onto rocks. Their lower leg is swollen and bent, and they’re awake and talking.”", ok: true, to: "num", fb: "What happened, what’s injured, and whether they’re awake and breathing." },
        { t: "Tell the whole story of the hike so far", fb: "Give the facts they need first. The story can wait." }] },
      num: { head: "“Is anyone else hurt? What have you done so far?”", text: "", choices: [
        { t: "“Just one person. We kept them still, put a jacket over them and padded the leg.”", ok: true, to: "end1", fb: "How many people, their condition, and the care you’ve given." },
        { t: "“We’re going to try to walk them out.”", fb: "Tell them, but don’t do it. Moving a badly hurt leg can make it much worse." }] },
      end1: { head: "“Help is on the way.”", text: "What do you do with the phone?", choices: [
        { t: "Stay on the line until they say to hang up", ok: true, to: "send", fb: "They may tell you what to do, or need to find you." },
        { t: "Hang up to save the battery", fb: "Ask them first. They may set a time to call back." }] },
      send: { head: "Waiting", text: "There are four of you. Who goes where?", choices: [
        { t: "Two walk to the trailhead with a written note to meet the rescuers, and one stays with your friend", ok: true, to: "end", fb: "Never leave a hurt person alone, and never send someone alone." },
        { t: "Everyone goes, so you get there faster", fb: "Your friend can’t be left alone." },
        { t: "Everyone stays put", fb: "It’s not wrong with 911 coming, but guides at the trailhead save rescuers a lot of time." }] },
      end: { end: true, win: true, headline: "Rescuers found you quickly.", text: "Where, what, how many, their condition, and what you’ve done. Then stay on the line. Practice saying your home address out loud, too." }
    }
  }));

  // savings planner
  SS.add("r-save", SS.custom({
    title: "Earn it planner", kind: "Tool", intro: "Set your goal and see how long it takes. Change the plan until it fits.",
    mount: function (body, api) {
      var v = { cost: 60, have: 10, job: 8, per: 2, save: 80 }, out = h("div"), used = {};
      function money(x) { return "$" + (Math.round(x * 100) / 100).toFixed(x % 1 ? 2 : 0); }
      function draw() {
        var need = Math.max(0, v.cost - v.have), wk = v.job * v.per * v.save / 100, w = need === 0 ? 0 : wk ? Math.ceil(need / wk) : Infinity;
        SS.clear(out);
        out.appendChild(h("div.pl-stat", h("div", h("b", money(need)), h("span", "still to earn")), h("div", h("b", money(wk)), h("span", "saved each week")), h("div", h("b", w === Infinity ? "Never" : w + (w === 1 ? " week" : " weeks")), h("span", "to reach your goal"))));
        var pct = Math.min(100, v.have / v.cost * 100); out.appendChild(h("div.pl-mbar", { role: "img", "aria-label": Math.round(pct) + " percent saved already" }, h("i", { style: { width: pct + "%" } })));
        if (w && w !== Infinity) out.appendChild(h("p", "Plan: “I will earn " + money(need) + " in " + w + (w === 1 ? " week" : " weeks") + " by doing " + v.per + " job" + (v.per > 1 ? "s" : "") + " a week at " + money(v.job) + " each, and saving " + v.save + "% of it.”"));
        if (Object.keys(used).length >= 3) api.star(3);
      }
      function s(k, label, a, b, st, f) { return SS.slider(label, a, b, st, v[k], f, function (x) { v[k] = x; used[k] = 1; draw(); }); }
      body.appendChild(h("div.pl-panel", h("div", s("cost", "Cost of the item", 10, 300, 5, money), s("have", "Already saved", 0, 200, 5, money), s("job", "Pay per job", 2, 40, 1, money), s("per", "Jobs each week", 1, 7, 1, String), s("save", "How much you save", 10, 100, 10, function (x) { return x + "%"; })), out)); draw();
    },
    selftest: function (host, assert) { assert(/4 weeks/.test(host.textContent), "50 / 12.8 = 4 weeks"); }
  }));

  // ---------- First Class ----------
  var F = [
    ["Oatmeal", "g", "b", 0.35], ["Whole-wheat pancakes", "g", "b", 0.5], ["Whole-grain bread", "g", "l", 0.4], ["Corn tortillas", "g", "ld", 0.35], ["Brown rice", "g", "ld", 0.3], ["Whole-wheat roti", "g", "ld", 0.35], ["Whole-wheat pasta", "g", "d", 0.45],
    ["Eggs", "p", "b", 0.7], ["Turkey slices", "p", "l", 1.3], ["Peanut butter", "p", "bl", 0.3], ["Ground beef", "p", "d", 1.6], ["Beans", "p", "ld", 0.4], ["Lentils (dal)", "p", "ld", 0.35], ["Tofu", "p", "ld", 0.7], ["Hummus", "p", "l", 0.5], ["Chicken", "p", "d", 1.4],
    ["Apple", "f", "bl", 0.7], ["Banana", "f", "b", 0.3], ["Orange", "f", "ld", 0.7], ["Mango", "f", "bld", 0.8], ["Carrots", "v", "ld", 0.3], ["Bell pepper", "v", "ld", 0.8], ["Broccoli", "v", "d", 0.7], ["Bok choy", "v", "d", 0.7], ["Collard greens", "v", "d", 0.5], ["Tomato and lettuce", "v", "l", 0.6],
    ["Milk", "d", "bld", 0.45], ["Cheese", "d", "bld", 0.5], ["Yogurt", "d", "bl", 0.8], ["Fortified soy milk", "d", "bld", 0.5], ["Soda", "x", "ld", 0.5], ["Chips", "x", "l", 0.5], ["Doughnut", "x", "b", 1], ["Cookies", "x", "ld", 0.4]
  ], GN = { g: "Whole grains", p: "Protein", f: "Fruit", v: "Vegetables", d: "Dairy or fortified soy", x: "Treats" };
  SS.add("r-menu", SS.custom({
    title: "Patrol menu builder", kind: "Build it", intro: "Build one day of meals. Cover all five food groups, then see what it costs for your patrol. First ask everyone about allergies and about foods they don’t eat for faith, health or other reasons. Prices are samples, so check your own store.",
    mount: function (body, api) {
      var ppl = 6, pick = { b: {}, l: {}, d: {} }, names = { b: "Breakfast", l: "Lunch", d: "Dinner" }, out = h("div", { "aria-live": "polite" }), done = false;
      function draw() {
        var have = {}, cost = 0, treats = 0, miss = [];
        ["b", "l", "d"].forEach(function (m) { var gs = {}; Object.keys(pick[m]).forEach(function (i) { var f = F[i]; have[f[1]] = 1; gs[f[1]] = 1; cost += f[3]; if (f[1] === "x") treats++; }); if (!gs.p) miss.push(names[m] + " has no protein, so you’ll be hungry soon."); if (!gs.f && !gs.v) miss.push(names[m] + " has no fruit or vegetable."); });
        var ok = "gpfvd".split("").filter(function (g) { return have[g]; }).length; SS.clear(out);
        out.appendChild(h("div.pl-stat", h("div", h("b", ok + " of 5"), h("span", "food groups")), h("div", h("b", "$" + cost.toFixed(2)), h("span", "per person")), h("div", h("b", "$" + (cost * ppl).toFixed(2)), h("span", "for the patrol"))));
        out.appendChild(h("p", "gpfvd".split("").map(function (g) { return (have[g] ? "✓ " : "○ ") + GN[g]; }).join("   ")));
        if (miss.length) out.appendChild(h("ul", miss.map(function (x) { return h("li", x); })));
        if (treats > 2) out.appendChild(h("p", "That’s a lot of treats. Swap one for something from the five groups."));
        if (ok === 5 && !miss.length && treats <= 2) { out.appendChild(h("p.pl-endhead", "That’s a solid menu. Copy it down!")); if (!done) { done = true; api.star(3); } }
      }
      ["b", "l", "d"].forEach(function (m) {
        body.appendChild(h("p.pl-ask", names[m]));
        body.appendChild(h("div.pl-bank", { style: { margin: "0 0 14px" } }, F.map(function (f, i) { if (f[2].indexOf(m) < 0) return null; var b = h("button.pl-chip", { type: "button", "aria-pressed": "false", onclick: function () { var on = !pick[m][i]; if (on) pick[m][i] = 1; else delete pick[m][i]; b.setAttribute("aria-pressed", on); draw(); } }, f[0]); return b; })));
      });
      body.appendChild(SS.slider("Scouts eating", 3, 12, 1, ppl, String, function (v) { ppl = v; draw(); })); body.appendChild(out); draw();
    },
    selftest: function (host, assert) { function t(m, n) { var bank = host.querySelectorAll(".pl-bank")[m]; [].filter.call(bank.children, function (b) { return b.textContent === n; })[0].click(); } t(0, "Eggs"); t(0, "Banana"); t(0, "Oatmeal"); t(1, "Beans"); t(1, "Carrots"); t(2, "Chicken"); t(2, "Broccoli"); t(2, "Milk"); assert(/solid menu/.test(host.textContent), "menu completes"); }
  }));

  SS.add("r-cooler", SS.sort({
    title: "Pack the cooler", intro: "Where does each food go?", take: 9,
    bins: [{ id: "bot", label: "Cooler, bottom", hint: "Sealed raw meat, on ice" }, { id: "top", label: "Cooler, on top", hint: "Cold, but ready to eat" }, { id: "dry", label: "Dry box" }, { id: "out", label: "Throw it out" }],
    cards: [
      c("Raw hamburger in a sealed bag", "bot", "If it leaks, it can’t drip on anything else."),
      c("Raw chicken, double bagged", "bot", "Raw meat always rides lowest."),
      c("Milk", "top", "40°F or colder."),
      c("Sliced cheese and lunch meat", "top", "Ready to eat, so keep it above and away from raw meat."),
      c("Washed lettuce", "top", "Never under raw meat."),
      c("Peanut butter and bread", "dry", "No need to chill them."),
      c("Whole apples and carrots for today", "dry", "Whole fruit is fine for a day in the shade."),
      c("Canned beans", "dry", "Cans don’t need ice until you open them."),
      c("Chili that sat out for three hours", "out", "Two hours is the limit, and only one when it’s hotter than 90°F."),
      c("Chicken that got warm when the ice melted overnight", "out", "It looks fine, but germs don’t show. When in doubt, throw it out."),
      c("Eggs still in the shell", "top", "Keep them cold and in the carton.")
    ]
  }));

  SS.add("r-lash", SS.sort({
    title: "Which lashing?", intro: "Pick the lashing that holds each joint.", bins: [{ id: "sq", label: "Square" }, { id: "sh", label: "Shear" }, { id: "di", label: "Diagonal" }],
    cards: [
      c("Two poles that cross at right angles and touch", "sq", "The everyday lashing for tables and frames."),
      c("The crossbar on a camp table", "sq", "Right angles, so square."),
      c("Two poles side by side that you’ll spread into an A-frame", "sh", "Tie it with the poles side by side, then open the legs like scissors."),
      c("Two short poles joined to make one long flagpole", "sh", "Use two shear lashings along the overlap so it won’t bend at the joint."),
      c("Two X braces that spring apart where they cross", "di", "It starts with a timber hitch that pulls the poles together."),
      c("The brace across a frame that keeps it from leaning", "di", "Diagonal lashing holds poles that don’t quite touch or cross at an angle."),
      c("Starts with a timber hitch", "di", "Square and shear lashings start with a clove hitch."),
      c("Finish with frapping turns that go between two side-by-side poles", "sh", "Those fraps are the hinge when you spread the legs.")
    ]
  }));

  // height by stick
  SS.add("r-height", SS.custom({
    title: "Measure a tree with a stick", kind: "Field math", intro: "Walk back until your stick covers the tree, turn the stick flat, and pace off the distance your buddy walks.",
    mount: function (body, api) {
      var tree, dist, turned, wins = 0, tries = 0, art = SS.svg(""), fb = SS.feedback(), out = h("p.pl-ask"), row = h("p.pl-actions"), pace = 5;
      var sl = SS.slider("Your distance from the tree", 20, 120, 1, 60, function (v) { return v + " feet"; }, function (v) { dist = v; draw(); });
      // arm 2 ft, stick 1.6 ft: stick covers a tree of dist*0.8
      function view() { return dist * 0.8; }
      function draw() {
        var k = 150 / view(), H = tree * k, gy = 205, s = '<svg viewBox="0 0 520 240"><rect width="520" height="240" fill="#CFE6F2"/><rect y="' + gy + '" width="520" height="35" fill="#8FBB74"/>';
        H = Math.min(H, 260); var y = gy - H;
        s += '<g transform="translate(170 0)"><rect x="-7" y="' + (gy - H * 0.35) + '" width="14" height="' + H * 0.35 + '" fill="#6B4A2A"/><path d="M0 ' + y + "L" + -H * 0.26 + " " + (gy - H * 0.2) + "H" + H * 0.26 + 'z" fill="#2F6B50" stroke="#173F2A" stroke-width="2"/></g>';
        if (!turned) s += '<rect x="165" y="' + (gy - 150) + '" width="10" height="150" rx="4" fill="#E9A23B" stroke="#6B4A00" stroke-width="2" opacity=".9"/><text x="262" y="60" font-family="Arial" font-size="15" fill="#223">Your stick, held at arm’s length</text>';
        else s += '<rect x="170" y="' + (gy - 5) + '" width="150" height="10" rx="4" fill="#E9A23B" stroke="#6B4A00" stroke-width="2"/><circle cx="320" cy="' + (gy - 24) + '" r="6" fill="#C98F62"/><path d="M320 ' + (gy - 18) + 'v18" stroke="#1F6B45" stroke-width="7"/><text x="338" y="' + (gy - 18) + '" font-family="Arial" font-size="15" fill="#223">Buddy: “Here?”</text>';
        art.innerHTML = s + "</svg>";
      }
      function round() { tree = 5 * (4 + Math.floor(Math.random() * 13)); dist = 60; sl.set(60); sl.input.disabled = false; turned = false; out.textContent = "Move back or forward until the stick covers the tree exactly, from the ground to the tip."; draw(); SS.clear(row); row.appendChild(SS.btn("It’s covered. Turn the stick flat", cover)); }
      function cover() {
        var off = view() / tree; if (off < 0.96 || off > 1.04) { fb.say(false, off < 1 ? "The tree is taller than your stick. Step back." : "Your stick is taller than the tree. Move closer."); return; }
        turned = true; sl.input.disabled = true; draw(); var steps = Math.round(tree / pace * 2) / 2;
        out.textContent = "Your buddy walked to the end of the stick and paced back to the trunk: " + steps + " double steps, at " + pace + " feet each. How tall is the tree?"; fb.reset(); SS.clear(row);
        SS.shuffle([tree, tree + 10, Math.max(5, Math.round(tree / 2)), tree * 2].filter(function (x, i, a) { return a.indexOf(x) === i; })).forEach(function (n) { row.appendChild(SS.btn(n + " feet", function () { tries++; if (n === tree) { wins++; if (wins === 3) { SS.clear(row); fb.reset(); api.finish(3, tries, "<p>The same trick works for the width of a creek: sight a rock on the far bank, turn, and pace it off on your side.</p>", "Three trees measured!", true); } else { fb.say(true, steps + " × " + pace + " = " + tree + " feet. Next tree!"); round(); } } else fb.say(false, "Multiply the double steps by the feet in each one."); })); });
      }
      body.appendChild(art); body.appendChild(sl); body.appendChild(out); body.appendChild(row); body.appendChild(fb); round();
      api._t = { go: function () { sl.set(tree / 0.8); sl.input.value = Math.round(tree / 0.8); dist = Math.round(tree / 0.8); cover(); return tree; } };
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 3; i++) { var t = api._t.go(), b = [].filter.call(host.querySelectorAll("button"), function (x) { return x.textContent === t + " feet"; })[0]; assert(b, "answer shown for " + t); if (b) b.click(); } assert(host.querySelector(".pl-end"), "height ends"); }
  }));

  SS.add("r-storm", SS.story({
    title: "Storm on the ridge", kind: "Choose your path", intro: "It’s 1:30 PM. Your patrol is above the trees, a mile from the vans.",
    nodes: {
      start: { head: "Clouds", text: "White puffs from this morning have grown into tall towers with dark, flat bottoms. The wind just turned cool.", choices: [
        { t: "Turn around and head down now", ok: true, to: "thunder", fb: "Tall, dark, building clouds and a cool gust mean a thunderstorm. Go before the first thunder." },
        { t: "Push on to the top. It’s only 20 minutes.", fb: "The top is the worst place to be when it arrives." },
        { t: "Stop here for lunch and see what it does", fb: "You’d be giving away the time you need." }] },
      thunder: { head: "First rumble", text: "You hear thunder while you’re still above the trees.", choices: [
        { t: "Keep moving down fast, spread out, and stay away from lone trees", ok: true, to: "shelter", fb: "If you can hear it, it can strike you. Spreading out keeps one strike from hurting everyone." },
        { t: "Crowd under the one big tree", fb: "Lightning often hits the tallest thing around." },
        { t: "Set up the tarp and get under it", fb: "Tarps and tents give no protection from lightning." }] },
      shelter: { head: "The parking lot", text: "You reach the lot. Where do you go?", choices: [
        { t: "Into the vans with the windows up", ok: true, to: "wait", fb: "A hard-topped vehicle or a sturdy building is safe." },
        { t: "Into the open picnic shelter", fb: "A roof with open sides doesn’t protect you." },
        { t: "Stand by the metal fence", fb: "Metal and water can carry the current a long way." }] },
      wait: { head: "2:20 PM", text: "The rain has stopped and the sun is out. The last thunder was ten minutes ago.", choices: [
        { t: "Wait until 30 minutes after the last thunder", ok: true, to: "end", fb: "Every new rumble restarts the clock." },
        { t: "Go. The sky’s blue.", fb: "Lightning can strike miles from the rain." }] },
      end: { end: true, win: true, headline: "Everyone’s dry and safe.", text: "You read the sky early and left yourselves time. That’s what a good forecast and a turnaround time are for." }
    }
  }));

  SS.add("r-watch", SS.sort({
    title: "Watch or warning?", intro: "Should you get ready, or act right now?", bins: [{ id: "w", label: "Watch", hint: "It could happen. Get ready." }, { id: "g", label: "Warning", hint: "It’s here or close. Act now." }],
    cards: [
      c("Conditions could produce tornadoes in several counties this evening", "w", "Know where you’ll shelter and keep checking."),
      c("Radar shows a tornado heading for your town", "g", "Go to the lowest floor, an inside room, away from windows."),
      c("Heavy rain tomorrow might cause flash floods", "w", "Change the campsite plan today."),
      c("Water is rising over the creek road now", "g", "Move to high ground. Turn around, don’t drown."),
      c("The troop packs a weather radio and picks a backup site", "w", "That’s what a watch is for."),
      c("Everyone moves into the basement", "g", "That’s what a warning is for."),
      c("A blizzard is possible in the next two days", "w", "Get ready, or move the campout."),
      c("A severe thunderstorm with damaging wind has been spotted nearby", "g", "Get inside a sturdy building now.")
    ]
  }));

  SS.add("r-lap", SS.custom({
    title: "Swimmer test planner", kind: "Tool", intro: "How many lengths is 100 yards in your pool? Slide to match your pool.",
    mount: function (body, api) {
      var L = 25, out = h("div"), seen = {};
      function draw() {
        var tot = Math.ceil(100 / L), n = Math.min(tot, 14), W = 480, s = '<svg viewBox="0 0 480 ' + (30 + n * 24) + '"><rect width="480" height="' + (30 + n * 24) + '" rx="8" fill="#7DB9E8"/>';
        for (var i = 0; i < n; i++) { var y = 26 + i * 24, from = i * L, st = Math.min(L, Math.max(0, 75 - from)) / L, bk = Math.min(L, Math.max(0, 100 - from)) / L, dir = i % 2, X = function (f) { return dir ? 450 - f * 420 : 30 + f * 420; }; if (st > 0) s += '<path d="M' + X(0) + " " + y + "H" + X(st) + '" stroke="#17406B" stroke-width="10"/>'; if (bk > st) s += '<path d="M' + X(st) + " " + y + "H" + X(bk) + '" stroke="#F2B632" stroke-width="10"/>'; }
        SS.clear(out); out.appendChild(SS.svg(s + "</svg>"));
        out.appendChild(h("p", "In a " + L + "-yard pool, 100 yards is " + (100 % L ? "about " + (100 / L).toFixed(1) : 100 / L) + " lengths. Swim a strong stroke for the first " + (75 / L).toFixed(75 % L ? 1 : 0) + " (blue), then the resting backstroke for the last " + (25 / L).toFixed(25 % L ? 1 : 0) + " (gold). Then float and rest."));
        seen[L] = 1; if (Object.keys(seen).length > 1) api.star(3);
      }
      body.appendChild(SS.slider("Pool length", 10, 50, 5, L, function (v) { return v + " yards"; }, function (v) { L = v; draw(); })); body.appendChild(out); draw();
    }, selftest: function (host, assert) { assert(/is 4 lengths/.test(host.textContent), "25 yd pool is 4 lengths"); }
  }));

  SS.add("r-afloat", SS.spot({
    title: "Dock check", intro: "This crew is about to launch. Find <strong>four</strong> things that break Safety Afloat.", w: 640, h: 360,
    art: '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#CFE6F2"/><path d="M430 0h210v96q-60-30-110 0t-100-20z" fill="#5C6B78"/><path d="M560 92l-16 34h16l-14 36" fill="none" stroke="#F2D04A" stroke-width="6"/><rect y="170" width="640" height="190" fill="#5B9BC8"/><path d="M0 170h230v30H0z" fill="#B98A55" stroke="#5E3F28" stroke-width="3"/>' +
      '<g transform="translate(330 250)"><path d="M-120-8Q0 40 120-8L104 30H-104z" fill="#C8453A" stroke="#223" stroke-width="3"/><g transform="translate(-50-34)"><path d="M-14 14h28v28h-28z" fill="#F2892B" stroke="#223" stroke-width="2"/>' + SS.art.face(0, -1, 18, SS.art.who(4, { mood: "ok" })) + '</g><g transform="translate(46-34)"><path d="M-14 14h28v28h-28z" fill="#6C8EBF" stroke="#223" stroke-width="2"/>' + SS.art.face(0, -1, 18, SS.art.who(3, { mood: "ok" })) + '</g></g>' +
      '<g transform="translate(560 260)"><path d="M-60-6Q0 26 60-6L50 20H-50z" fill="#3F7F5B" stroke="#223" stroke-width="3"/><path d="M-13-21h26v24h-26z" fill="#F2892B" stroke="#223" stroke-width="2"/><g transform="translate(0-35)">' + SS.art.face(0, -1, 18, SS.art.who(6, { mood: "ok" })) + '</g></g>' +
      '<g transform="translate(120 306)"><path d="M-80-8Q0 30 80-8L66 24H-66z" fill="#E9C46A" stroke="#223" stroke-width="3"/><path d="M-30 6l10 10-6 8M-24 14l14 4" stroke="#223" stroke-width="4" fill="none"/><path d="M-60 30q20-8 40 0t40 0 40 0" stroke="#fff" stroke-width="3" fill="none"/></g>' +
      '<g transform="translate(60 110)"><path d="M-16 15h32v46h-32z" fill="#1F6B45" stroke="#223" stroke-width="2"/>' + SS.art.face(0, -1, 18, SS.art.who(2, { mood: "ok" })) + '<rect x="18" y="22" width="30" height="36" rx="3" fill="#fff" stroke="#223" stroke-width="2"/><path d="M24 32h18M24 40h18M24 48h12" stroke="#223" stroke-width="2"/></g><g transform="translate(176 140)"><rect x="-26" y="-6" width="52" height="34" fill="#A97F54" stroke="#223" stroke-width="3"/><path d="M-20-6q6-14 18-10q10-8 20 10z" fill="#F2892B" stroke="#223" stroke-width="2"/></g></svg>',
    spots: [
      { x: 376, y: 236, r: 36, ok: true, name: "No life jacket", why: "One paddler has only a shirt. Everyone in a boat wears a life jacket that fits, buckled." },
      { x: 540, y: 84, r: 64, ok: true, name: "Storm coming", why: "Check the weather before you go, and stay off the water when thunder is near." },
      { x: 120, y: 308, r: 42, ok: true, name: "Cracked boat", why: "Equipment has to be sound. This one is already taking on water." },
      { x: 560, y: 240, r: 42, ok: true, name: "Boat out alone", why: "Use the buddy system. Boats pair up with a buddy boat and stay in sight." },
      { x: 78, y: 130, r: 44, ok: false, name: "Leader with a float plan", why: "A trained adult with a written plan of where you’re going and when you’ll be back." },
      { x: 280, y: 236, r: 32, ok: false, name: "Paddler in a life jacket", why: "On, buckled and snug." },
      { x: 176, y: 146, r: 32, ok: false, name: "Box of extra life jackets", why: "Having spares in several sizes is a great idea." }
    ]
  }));

  SS.add("r-boat", SS.spot({
    title: "Name that part", kind: "Label it", intro: "Tap each spot on the canoe to learn its name. Then hide the screen and say them all.", w: 640, h: 300,
    art: '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#8DC3E6"/><path d="M60 110Q320 -10 580 110Q320 230 60 110z" fill="#B98A55" stroke="#5E3F28" stroke-width="7"/><path d="M96 110Q320 14 544 110Q320 206 96 110z" fill="#E0C08C" stroke="#8A6A3A" stroke-width="2"/><path d="M320 58v104" stroke="#8A6A3A" stroke-width="12"/><rect x="170" y="82" width="36" height="56" rx="5" fill="#A97F54" stroke="#5E3F28" stroke-width="2"/><rect x="432" y="82" width="36" height="56" rx="5" fill="#A97F54" stroke="#5E3F28" stroke-width="2"/><path d="M20 110l24-14v28z" fill="#fff"/><path d="M84 252H418" stroke="#8A5A3B" stroke-width="12" stroke-linecap="round"/><path d="M78 236v32" stroke="#8A5A3B" stroke-width="13" stroke-linecap="round"/><path d="M414 240Q500 216 560 236V268Q500 288 414 264z" fill="#C98F62" stroke="#5E3F28" stroke-width="4"/><text x="320" y="292" text-anchor="middle" font-family="Arial" font-size="15" fill="#17324A">The arrow shows which way it’s going.</text></svg>',
    spots: [
      { x: 92, y: 110, r: 26, ok: true, name: "Bow", why: "The front of the boat." }, { x: 548, y: 110, r: 26, ok: true, name: "Stern", why: "The back. The stern paddler does most of the steering." },
      { x: 250, y: 176, r: 22, ok: true, name: "Gunwale", why: "The top edge along the side. Say it “gunnel.”" }, { x: 320, y: 110, r: 26, ok: true, name: "Thwart", why: "A crossbar that keeps the sides apart. It isn’t a seat." }, { x: 188, y: 110, r: 26, ok: true, name: "Seat", why: "Sit here, or kneel in front of it in rough water to stay stable." },
      { x: 78, y: 252, r: 22, ok: true, name: "Grip", why: "The top hand goes here." }, { x: 240, y: 252, r: 24, ok: true, name: "Shaft", why: "The lower hand slides along it." }, { x: 410, y: 252, r: 20, ok: true, name: "Throat", why: "Where the shaft meets the blade." }, { x: 490, y: 252, r: 26, ok: true, name: "Blade", why: "The wide part that pushes the water." }, { x: 556, y: 252, r: 18, ok: true, name: "Tip", why: "The end of the blade. Don’t push off rocks with it." }
    ]
  }));

  SS.add("r-bandage", SS.match({
    title: "Bandage board", intro: "Match the injury to the bandage.", left: "Injury", right: "Bandage",
    pairs: [
      ["Sprained ankle on the trail", "Figure-eight wrap around the boot and ankle", "Leave the boot on if you have to walk out. It helps hold the ankle."],
      ["Bleeding cut on the forehead", "Gauze pad held by a folded triangle bandage tied around the head", "Don’t press hard if the skull might be broken."],
      ["Gash on the upper arm", "Gauze pad, then a roller bandage wrapped from the narrow end up", "Snug, not tight. Check the fingers."],
      ["Broken collarbone", "Sling, plus a second bandage tied around the chest", "The second one keeps the arm from swinging."],
      ["Fingers cold, tingling or numb after wrapping", "Loosen it and wrap again", "Too tight cuts off blood flow."],
      ["Shard of glass stuck in the arm", "Pad around it so it can’t move, and bandage over the pads", "Don’t pull it out. It may be holding back bleeding."]
    ]
  }));

  SS.add("r-carry", SS.sort({
    title: "Move them or not?", intro: "Pick the best move for each scene.", bins: [{ id: "drag", label: "Drag, staying low" }, { id: "assist", label: "Walking assist" }, { id: "seat", label: "Two-person seat carry" }, { id: "stay", label: "Don’t move them" }],
    cards: [
      c("Someone is passed out in a smoke-filled room and you’re alone", "drag", "Smoke rises. Stay low, grab clothing at the shoulders, support the head and pull. If the room is on fire, get out and call 911."),
      c("They’re too heavy to lift and water is rising around them", "drag", "A blanket or jacket under them makes it easier."),
      c("Sprained ankle, awake, and it’s just you", "assist", "Their arm goes over your shoulders, with the sore foot on your side."),
      c("A sore knee, and they can hop with help", "assist", "Let them set the pace."),
      c("Sprained ankle, awake, and you have a partner", "seat", "Link arms to make a seat. Lift with your legs."),
      c("They fell from a tree and their neck hurts", "stay", "Moving them could hurt their spine. Hold the head still and call 911."),
      c("They’re hurt in a car crash, and there’s no fire", "stay", "Leave them where they are unless there’s danger, such as fire.")
    ]
  }));

  // cpr
  SS.add("r-cpr", SS.custom({
    title: "CPR rhythm trainer", kind: "Rhythm game", intro: "Tap, click, or press the space bar for each push. Keep the needle in the green, 100 to 120 a minute, for 30 pushes.",
    note: "This trains your rhythm only. A real class teaches hand position, depth and breaths. In an emergency, call <strong>911</strong> and get an AED.",
    mount: function (body, api) {
      var times = [], n = 0, inZone = 0, over = false, art = SS.svg(""), fb = SS.feedback(), cnt = h("p.pl-big", "0 of 30"), audio = null, beat = null;
      function draw(bpm, down) {
        var a = bpm ? SS.clamp((bpm - 60) / 100, 0, 1) : 0, ang = (-90 + a * 180) * Math.PI / 180, dy = down ? 10 : 0, g = function (b) { var t = (-90 + (b - 60) / 100 * 180) * Math.PI / 180; return (360 + Math.sin(t) * 74) + " " + (130 - Math.cos(t) * 74); };
        art.innerHTML = '<svg viewBox="0 0 480 170"><rect width="480" height="170" fill="#E3F0EA"/><g transform="translate(0 ' + dy + ')"><path d="M116 96L104 24M124 96L156 24" stroke="#C98F62" stroke-width="20" stroke-linecap="round"/><rect x="92" y="84" width="58" height="22" rx="11" fill="#C98F62" stroke="#6E4A28" stroke-width="2.5"/></g><path d="M20 ' + (112 + dy * .3) + "Q60 104 96 " + (108 + dy) + "Q120 " + (112 + dy) + " 146 " + (108 + dy) + 'Q190 104 226 112V170H20z" fill="#6C8EBF" stroke="#27405F" stroke-width="3"/>' +
          '<path d="M' + g(60) + "A74 74 0 0 1 " + g(160) + '" stroke="#E0A698" stroke-width="16" fill="none"/><path d="M' + g(100) + "A74 74 0 0 1 " + g(120) + '" stroke="#1E7145" stroke-width="18" fill="none"/><path d="M360 130L' + (360 + Math.sin(ang) * 62) + " " + (130 - Math.cos(ang) * 62) + '" stroke="#223" stroke-width="5" stroke-linecap="round"/><circle cx="360" cy="130" r="8" fill="#223"/><text x="360" y="162" text-anchor="middle" font-family="Arial" font-size="20" font-weight="700" fill="#223">' + (bpm ? Math.round(bpm) + " a minute" : "Start pushing") + "</text></svg>";
      }
      function push(now) {
        if (over) return; now = now || performance.now();
        if (times.length && now - times[times.length - 1] > 2500) { times = []; n = 0; inZone = 0; fb.say(null, "Long pause. The count starts over, because stopping lets blood pressure drop."); }
        times.push(now); n++; var k = times.slice(-6), bpm = k.length > 1 ? 60000 * (k.length - 1) / (k[k.length - 1] - k[0]) : 0, good = bpm >= 97 && bpm <= 123;
        if (k.length > 3) { if (good) inZone++; fb.say(good ? true : null, good ? "Right in the zone." : bpm < 100 ? "Faster!" : "A little slower. Let the chest come all the way up."); }
        cnt.textContent = n + " of 30"; draw(bpm, true); setTimeout(function () { if (!over) draw(bpm, false); }, 110);
        if (n === 30) { over = true; if (beat) stopBeat(); b.disabled = true; fb.reset(); api.finish(inZone, 27, "<p>If you’re trained, this is where you’d give 2 breaths and start again. If not, keep pushing without a break until help or an AED takes over.</p>", inZone >= 24 ? "Steady as a drum." : "Good effort. Try matching the beat.", true); }
      }
      var b = SS.btn("Push", function (e) { if (e.detail === 0) push(); }); b.style.minHeight = "96px"; b.style.minWidth = "min(100%,260px)"; b.style.fontSize = "26px"; b.style.touchAction = "manipulation";
      b.addEventListener("pointerdown", function (e) { e.preventDefault(); b.focus({ preventScroll: true }); push(); });
      function stopBeat() { clearInterval(beat); beat = null; mb.textContent = "Play a 110 beat"; }
      var mb = SS.btn("Play a 110 beat", function () { if (beat) { stopBeat(); return; } try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.resume) audio.resume(); } catch (e) { fb.say(null, "This browser can’t play the beat."); return; } mb.textContent = "Stop the beat"; beat = setInterval(function () { if (!document.contains(mb)) { clearInterval(beat); return; } var o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(.25, audio.currentTime); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .08); o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + .09); }, 60000 / 110); }, "btn-outline");
      draw(0); body.appendChild(art); body.appendChild(cnt); body.appendChild(h("p.pl-actions", b, mb)); body.appendChild(fb); api._t = { push: push };
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 30; i++) api._t.push(1000 + i * 545); assert(host.querySelector(".pl-end"), "cpr ends"); assert(SS.best("r-cpr") === 3, "110 bpm earns three stars"); }
  }));

  SS.add("r-gas", SS.story({
    title: "What’s that smell?", kind: "Home emergency", intro: "You come home from school, alone. The kitchen smells like rotten eggs.",
    nodes: {
      start: { text: "Natural gas has no smell of its own, so companies add that one. What do you do?", choices: [
        { t: "Leave right away, and leave the door open behind you", ok: true, to: "phone", fb: "Out first. An open door helps the gas clear." },
        { t: "Turn on the lights to find the leak", fb: "A switch can make a tiny spark, and that can be enough to set gas off." },
        { t: "Open every window and look around", fb: "Every minute inside is a risk. Get out." }] },
      phone: { text: "You’re in the front yard with your phone.", choices: [
        { t: "Move well away from the house, then call the gas company or 911", ok: true, to: "back", fb: "Call from a neighbor’s or across the street, never from inside." },
        { t: "Go back in to turn off the stove", fb: "Don’t go back for anything." }] },
      back: { text: "Your dog is still inside. The gas crew is five minutes away.", choices: [
        { t: "Stay out and tell the crew about the dog", ok: true, to: "end", fb: "It’s hard, but they have the gear and the meter to go in safely." },
        { t: "Run in, it’ll only take a second", fb: "People get hurt this way. Let the crew do it." }] },
      end: { end: true, win: true, headline: "Everyone’s safe, dog included.", text: "The crew found a burner left partly on and aired out the house. Learn tonight where your gas, water and power shutoffs are, and ask a parent or guardian when they’d want you to use them." }
    }
  }));

  SS.add("r-water", SS.sort({
    title: "Safe to drink?", intro: "The power’s out and the water plant is down. What about this water?", bins: [{ id: "ok", label: "Drink it" }, { id: "treat", label: "Treat it first" }, { id: "no", label: "Don’t drink it" }],
    cards: [
      c("Sealed bottles from your emergency kit", "ok", "Store a gallon per person per day."),
      c("Ice cubes made last week", "ok", "They came from safe water before the emergency."),
      c("Creek water, boiled hard for one minute at 1,000 feet", "ok", "One minute at a rolling boil. Above 6,500 feet, make it three."),
      c("Clear stream water", "treat", "Clear isn’t clean. You can’t see germs."),
      c("Tap water during a boil-water notice", "treat", "Boil it even for brushing teeth and making ice."),
      c("Rain caught in a clean bucket", "treat", "It picks up germs from the roof and the air."),
      c("Clear water treated with bleach five minutes ago", "treat", "Not yet. Wait at least 30 minutes after you add it."),
      c("Floodwater that smells like gasoline", "no", "Boiling doesn’t remove fuel or chemicals. It can even make them stronger."),
      c("Water from the car’s radiator", "no", "Coolant is poison.")
    ]
  }));
})();
