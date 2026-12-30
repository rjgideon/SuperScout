/* Activities for the Space Exploration guide. See tools/badges/space-exploration.txt for the facts and their sources. */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- why explore ----------
  SS.add("sp-why", SS.sort({
    title: "Why go to space?", intro: "People explore space for four big reasons. Sort each example into the reason it fits best.", take: 8,
    bins: [{ id: "his", label: "History" }, { id: "know", label: "Knowledge" }, { id: "earth", label: "Earth benefits" }, { id: "team", label: "Working together" }],
    cards: [
      c("The race between the United States and the Soviet Union to reach the Moon first", "his", "In the 1950s and 1960s, space was a contest between the two countries."),
      c("Explorers have always pushed to the next ocean, pole or mountaintop", "his", "Space is the next frontier in a very old human story."),
      c("Finding out whether life ever existed on Mars", "know", "Rovers look for signs of ancient water and life."),
      c("Learning how the Sun's storms affect the Earth", "know", "Solar storms can knock out power grids and satellites."),
      c("Weather satellites that spot hurricanes days before they hit land", "earth", "Warnings from space save lives every hurricane season."),
      c("GPS that guides a car or a hiker's phone", "earth", "GPS works by timing signals from a ring of satellites."),
      c("Tiny camera sensors first built for spacecraft, now in phones", "earth", "Many everyday inventions started as space technology."),
      c("Astronauts from five space agencies living together on the space station", "team", "The United States, Russia, Europe, Japan and Canada run it together."),
      c("Countries sharing the pictures and data their spacecraft send back", "team", "Science shared is science that goes faster."),
      c("One country's rocket giving another country's astronauts a ride", "team", "Space is expensive, so sharing rides makes sense.")
    ]
  }));

  // ---------- pioneers ----------
  SS.add("sp-pioneers", SS.match({
    title: "Who was first?", intro: "Match each space pioneer to what they're known for.", left: "Pioneer", right: "Known for", take: 7,
    pairs: [
      ["Konstantin Tsiolkovsky", "Worked out the math of rockets reaching space, around 1903", "A schoolteacher in Russia, decades before anyone flew."],
      ["Robert Goddard", "Flew the first liquid-fueled rocket, in 1926", "It rose 41 feet over a Massachusetts farm."],
      ["Yuri Gagarin", "First person in space, in 1961", "His flight went once around the Earth."],
      ["Valentina Tereshkova", "First woman in space, in 1963", "She orbited the Earth 48 times in about three days."],
      ["Katherine Johnson", "Calculated the paths for early American spaceflights", "John Glenn asked for her to check the computer's numbers before his orbit."],
      ["Neil Armstrong", "First person to walk on the Moon, in 1969", "Buzz Aldrin joined him about 20 minutes later."],
      ["Sally Ride", "First American woman in space, in 1983", "She flew on the space shuttle Challenger."],
      ["Guion Bluford", "First African American in space, in 1983", "He flew on four space shuttle missions."],
      ["Mae Jemison", "First African American woman in space, in 1992", "She's also a doctor and an engineer."]
    ]
  }));

  // ---------- rocket parts ----------
  // A model rocket cut open, drawn in grays; only the part asked about is colored, outlined and pointed at.
  // tools/figures/space.py draws the same rocket, larger and labeled.
  var ROCKET_AT = { nose: [196, 34], payload: [158, 22], recovery: [118, 30], body: [86, 22], lug: [104, 20], fins: [64, 14], mount: [62, 30], engine: [48, 36], igniter: [27, 36] };
  function rocket(hi) {
    var Y = "#F2C14E", O = "#C8453A";
    function f(k, base) { return hi === k ? Y : base; }
    function st(k) { return hi === k ? ' stroke="' + O + '" stroke-width="2.4"' : ' stroke="#7B858E" stroke-width="1"'; }
    var s = '<g transform="translate(0 20)">';
    s += '<path d="M44 14L74 14L80 2L52 2Z"' + ' fill="' + f("fins", "#B0B8BF") + '"' + st("fins") + '/><path d="M44 46L74 46L80 58L52 58Z" fill="' + f("fins", "#B0B8BF") + '"' + st("fins") + '/>';
    s += '<rect x="40" y="14" width="132" height="32" rx="2" fill="' + f("body", "#C3CAD0") + '"' + st("body") + '/>';
    s += '<rect x="44" y="18" width="124" height="24" fill="#F4F6F8" stroke="#AEB6BD" stroke-width=".8"/>';
    s += '<rect x="44" y="19" width="38" height="22" fill="' + f("mount", "#D2D7DC") + '"' + st("mount") + '/><path d="M50 18v24M76 18v24" stroke="' + (hi === "mount" ? "#B7791F" : "#8C969F") + '" stroke-width="2.5"/>';
    s += '<rect x="36" y="22" width="34" height="16" rx="2" fill="' + f("engine", "#9AA5AE") + '"' + st("engine") + '/><path d="M36 25L32 27V33L36 35Z" fill="' + f("engine", "#7B858E") + '"/>';
    s += '<path d="M33 30H20M20 30l-4 -5M20 30l-4 5" fill="none" stroke="' + (hi === "igniter" ? O : "#6B747C") + '" stroke-width="' + (hi === "igniter" ? 2.6 : 1.4) + '"/>' + (hi === "igniter" ? '<circle cx="27" cy="30" r="9" fill="none" stroke="' + O + '" stroke-width="2"/>' : "");
    s += '<g' + (hi === "recovery" ? ' fill="' + Y + '" stroke="' + O + '" stroke-width="1.8"' : ' fill="#C9D2DA" stroke="#7B858E" stroke-width=".8"') + '><path d="M100 21Q112 18 128 22Q132 30 128 38Q112 42 100 39Z"/><path d="M86 30Q92 26 100 30" fill="none"/></g>';
    s += '<rect x="138" y="18" width="30" height="24" fill="' + f("payload", "#E1E6EA") + '" fill-opacity="' + (hi === "payload" ? 1 : 0.7) + '"' + st("payload") + '/><rect x="148" y="24" width="10" height="12" rx="2" fill="#6B747C"/>';
    s += '<path d="M172 14Q206 18 214 30Q206 42 172 46Z" fill="' + f("nose", "#B0B8BF") + '"' + st("nose") + '/>';
    s += '<rect x="96" y="9" width="20" height="5" rx="1.5" fill="' + f("lug", "#8C969F") + '"' + st("lug") + '/>';
    s += "</g>";
    var p = ROCKET_AT[hi];
    if (p) {
      s += '<path d="M' + p[0] + " 1V" + (p[1] + 20 - 14) + '" stroke="' + O + '" stroke-width="3"/><path d="M' + (p[0] - 6) + " " + (p[1] + 20 - 20) + "l6 8l6 -8z" + '" fill="' + O + '"/>';
    }
    return s;
  }
  function rocketArt(hi) { return '<svg viewBox="0 0 220 88" width="220" height="88" role="img" aria-label="A model rocket cut open, with one part colored yellow"><rect width="220" height="88" rx="6" fill="#F4F6F8"/>' + rocket(hi) + "</svg>"; }
  SS.add("sp-parts", SS.match({
    title: "Inside a model rocket", intro: "Each picture shows a model rocket cut open. The red arrow points at one part, colored yellow. Match it to its job.", left: "Part", right: "What it does", take: 7,
    pairs: [
      [rocketArt("nose"), "Slips through the air at the front", "The nose cone. Its point and smooth curve cut drag."],
      [rocketArt("payload"), "Carries what the rocket is taking up", "The payload bay, often clear, can hold a tiny altimeter."],
      [rocketArt("recovery"), "Brings it down gently to fly again", "The recovery system: a parachute or streamer on a shock cord."],
      [rocketArt("body"), "Holds everything together", "The body tube, usually strong cardboard."],
      [rocketArt("lug"), "Slides over the launch rod", "The launch lug. The rod keeps the rocket going straight up for the first few feet."],
      [rocketArt("fins"), "Keep it flying straight", "Fins work like the feathers on an arrow."],
      [rocketArt("mount"), "Holds the engine in place", "The engine mount passes the engine's push into the rocket."],
      [rocketArt("engine"), "Pushes the rocket up", "A certified, store-bought engine, used once and never changed."],
      [rocketArt("igniter"), "Starts the engine from a safe distance", "The igniter is set off with electricity from the launch controller."]
    ]
  }));

  // ---------- rocket safety ----------
  SS.add("sp-safe", SS.sort({
    title: "Ready to launch?", intro: "Your patrol is at the launch field. Sort each one: safe to go, or stop.", take: 9,
    bins: [{ id: "ok", label: "Safe" }, { id: "no", label: "Stop" }],
    cards: [
      c("A store-bought, certified engine that matches the rocket's instructions", "ok", "Only certified, commercially made motors, used as made."),
      c("Opening up an engine to see how it works", "no", "Never change or take apart a rocket motor."),
      c("Counting down out loud from five before pressing the button", "ok", "Everyone knows a launch is coming."),
      c("Standing 15 feet back, with eye protection on", "ok", "At least 15 feet for small rockets, and eye protection every launch."),
      c("Leaning over the rocket to check it while the launch key is in", "no", "Take the safety key out before you go near the pad."),
      c("Using the launch rod that came with the launch pad", "ok", "The rod guides the rocket straight up."),
      c("Climbing a tree to get the rocket back", "no", "Never recover a rocket from trees, power lines or other dangerous places."),
      c("Aiming the rocket at a target across the field", "no", "Rockets go up, never at targets, people, clouds or aircraft."),
      c("Making a nose cone out of a metal bottle cap", "no", "Use only light, nonmetal parts."),
      c("Flying on a calm day in a big open field away from houses and wires", "ok", "Open space and calm air let you see where it lands.")
    ]
  }));

  // ---------- flight ----------
  SS.add("sp-flight", SS.sequence({
    title: "One flight, start to finish", intro: "Put a model rocket's flight in order, from the pad to the ground.",
    steps: [
      { t: "The rocket sits on the launch rod, and everyone stands back", why: "The launch lug is slid over the rod." },
      { t: "Countdown: 5, 4, 3, 2, 1", why: "Out loud, so everyone is watching." },
      { t: "The igniter starts the engine", why: "From the launch controller, at a safe distance." },
      { t: "Liftoff: the rod guides it straight up", why: "The rod steers it until it's moving fast enough for the fins to work." },
      { t: "The engine stops pushing, and the rocket coasts higher", why: "It keeps rising for a few seconds, slowing down." },
      { t: "Near the top, the nose cone pops off and the parachute comes out", why: "The engine's last job is to push out the recovery system." },
      { t: "It floats down under the parachute", why: "Gently, so it can fly again." },
      { t: "You walk out and pick it up, if it landed somewhere safe", why: "Never from a tree, a roof or a power line." }
    ]
  }));

  // ---------- orbit ----------
  // Newton's cannon: a ball fired sideways from a tall mountain. Units are screen pixels; GM is set so that
  // 17,500 mph is a circular orbit at the mountain top, which puts escape at about 24,700 mph.
  var ORB = { cx: 240, cy: 175, R: 100, r0: 122, vc: 17500 };
  function flyPath(mph) {
    // The outcome comes from the physics: unbound if its energy is zero or more; otherwise it lands only if it's slower
    // than circular speed and its low point dips below the ground. The steps below only draw the path.
    var GM = 1, vc = Math.sqrt(GM / ORB.r0), v = vc * mph / ORB.vc, x = 0, y = -ORB.r0, vx = v, vy = 0, pts = [[x, y]], ang = 0, last = 0;
    var E = v * v / 2 - GM / ORB.r0, out;
    if (E >= 0) out = "escape";
    else { var a = -GM / (2 * E), low = 2 * a - ORB.r0; out = v < vc && low < ORB.R ? "land" : "orbit"; }
    var dt = 0.12 * ORB.r0 / vc / 60;
    for (var i = 0; i < 12000; i++) {
      var r = Math.hypot(x, y), g = -GM / (r * r * r);
      vx += g * x * dt; vy += g * y * dt; x += vx * dt; y += vy * dt;
      var th = Math.atan2(x, -y), d = th - last; if (d < -Math.PI) d += 2 * Math.PI; if (d > Math.PI) d -= 2 * Math.PI; ang += d; last = th;
      if (i % 3 === 0) pts.push([x, y]);
      r = Math.hypot(x, y);
      if (r <= ORB.R) { pts.push([x, y]); break; }
      if (r > 520 || ang >= 2 * Math.PI) break;
    }
    return { pts: pts, out: out, ang: ang };
  }
  var ORBIT_TASKS = [
    { ask: "Fire the ball so it lands at least a quarter of the way around the world.", ok: function (r) { return r.out === "land" && r.ang >= 1.45; },
      win: "It flew a long way, but gravity still pulled it down before the Earth curved away enough.", hint: function (r) { return r.out === "land" ? "It landed too close. Fire faster." : "That one never came down. A little slower."; } },
    { ask: "Now put it in orbit: all the way around without landing, and without flying away.", ok: function (r) { return r.out === "orbit"; },
      win: "It's falling the whole time, but moving sideways so fast that the ground keeps curving away beneath it. That's an orbit.", hint: function (r) { return r.out === "land" ? "It fell back down. Fire faster, so the Earth curves away under it." : "It escaped! A little slower, so gravity can hold onto it."; } },
    { ask: "Last one: fire so fast that the ball escapes the Earth for good.", ok: function (r) { return r.out === "escape"; },
      win: "That's escape speed, about 25,000 miles per hour near the Earth. Spacecraft headed to the Moon and planets need about that much.", hint: function (r) { return r.out === "land" ? "Way too slow for that. Much faster." : "Not free yet: it swings far out, but gravity would pull it back around. Faster."; } }
  ];
  function orbitArt(path, upto, mph) {
    var s = '<svg viewBox="0 0 480 350" role="img" aria-label="A cannon on a tall mountain fires a ball sideways around the Earth"><rect width="480" height="350" fill="#0F1A33"/>';
    for (var i = 0; i < 40; i++) s += '<circle cx="' + ((i * 97) % 480) + '" cy="' + ((i * 53) % 350) + '" r="' + (i % 3 ? 0.8 : 1.4) + '" fill="#fff" opacity=".7"/>';
    s += '<circle cx="' + ORB.cx + '" cy="' + ORB.cy + '" r="' + ORB.R + '" fill="#2D63B8"/><path d="M180 120q20 -16 44 -4q12 18 -8 30q-30 6 -36 -26zM262 190q30 -10 44 14q-10 30 -34 22q-18 -12 -10 -36zM196 220q14 -4 18 10q-8 12 -18 -10z" fill="#5E9A4A"/>';
    s += '<path d="M' + (ORB.cx - 16) + " " + (ORB.cy - ORB.R + 4) + "L" + ORB.cx + " " + (ORB.cy - ORB.r0) + "L" + (ORB.cx + 16) + " " + (ORB.cy - ORB.R + 4) + 'z" fill="#8C6A48" stroke="#5A4330"/><path d="M' + (ORB.cx - 5) + " " + (ORB.cy - ORB.r0 + 6) + "L" + ORB.cx + " " + (ORB.cy - ORB.r0) + "L" + (ORB.cx + 5) + " " + (ORB.cy - ORB.r0 + 6) + 'z" fill="#fff"/>';
    s += '<rect x="' + (ORB.cx - 4) + '" y="' + (ORB.cy - ORB.r0 - 7) + '" width="16" height="6" rx="2" fill="#2B3238"/>';
    if (path) {
      var n = Math.max(2, Math.min(path.pts.length, upto)), d = "";
      for (i = 0; i < n; i++) d += (i ? "L" : "M") + (ORB.cx + path.pts[i][0]).toFixed(1) + " " + (ORB.cy + path.pts[i][1]).toFixed(1);
      s += '<path d="' + d + '" fill="none" stroke="#F5CF2B" stroke-width="2" stroke-dasharray="5 4"/>';
      var e = path.pts[n - 1]; s += '<circle cx="' + (ORB.cx + e[0]).toFixed(1) + '" cy="' + (ORB.cy + e[1]).toFixed(1) + '" r="5" fill="#F07D24" stroke="#fff"/>';
    }
    s += '<text x="14" y="32" fill="#fff" font-size="24" font-weight="700">' + mph.toLocaleString("en-US") + " mph</text>";
    return s + "</svg>";
  }
  SS.add("sp-orbit", SS.custom({
    title: "Newton's cannon", kind: "Orbit simulation",
    intro: "A cannon sits on top of a mountain so tall it pokes out of the air. Set the speed and fire the ball sideways. There's no air to slow it, only gravity pulling it toward the middle of the Earth.",
    mount: function (body, api) {
      var me = this, n = 0, score = 0, tries = 0, mph = 8000, path = null, timer = null;
      var ask = h("p.pl-ask"), pic = SS.svg(orbitArt(null, 0, mph)), fb = SS.feedback(), ctl = h("div", { style: "display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0" });
      var slider = h("input", { type: "range", min: "0", max: "30000", step: "250", value: String(mph), "aria-label": "Speed in miles per hour", style: "flex:1;min-width:180px" });
      var fire = SS.btn("Fire!", function () { shoot(); });
      pic.style.maxWidth = "480px"; pic.style.margin = "0 auto";
      ctl.appendChild(slider); ctl.appendChild(fire);
      body.appendChild(ask); body.appendChild(pic); body.appendChild(ctl); body.appendChild(fb);
      slider.addEventListener("input", function () { mph = +slider.value; if (timer) { clearInterval(timer); timer = null; } path = null; pic.innerHTML = orbitArt(null, 0, mph); });
      function setTask() { ask.textContent = (n + 1) + " of " + ORBIT_TASKS.length + ": " + ORBIT_TASKS[n].ask; tries = 0; fb.reset(); }
      function done(r) {
        var t = ORBIT_TASKS[n];
        if (t.ok(r)) {
          if (tries <= 2) score++;
          fb.say(true, t.win); fire.disabled = true;
          var nb = SS.btn(n === ORBIT_TASKS.length - 1 ? "See how you did" : "Next shot", function () {
            nb.remove(); fire.disabled = false; n++;
            if (n === ORBIT_TASKS.length) { api.finish(score, ORBIT_TASKS.length, "<p>A satellite is always falling. At about 17,500 mph it falls around the Earth instead of into it, once every 90 minutes. At about 25,000 mph it gets away for good.</p>"); return; }
            setTask();
          });
          ctl.appendChild(nb); nb.focus({ preventScroll: true });
        } else fb.say(false, t.hint(r));
      }
      function shoot() {
        if (fire.disabled) return;
        tries++; if (timer) clearInterval(timer);
        path = flyPath(mph); var r = path;
        if (api.fast) { pic.innerHTML = orbitArt(path, path.pts.length, mph); done(r); return; }
        var k = 2; fire.disabled = true;
        timer = setInterval(function () {
          k += 8; pic.innerHTML = orbitArt(path, k, mph);
          if (k >= path.pts.length) { clearInterval(timer); timer = null; fire.disabled = false; done(r); }
        }, 30);
      }
      me.shootAt = function (v) { mph = v; slider.value = String(v); shoot(); };
      setTask();
      api._play = function () { [16000, 18000, 26000].forEach(function (v) { me.shootAt(v); var b = body.querySelectorAll(".btn"); b[b.length - 1].click(); }); };
    },
    selftest: function (host, assert, api) {
      assert(flyPath(5000).out === "land", "slow shots fall back down");
      assert(flyPath(17500).out === "orbit", "17,500 mph orbits");
      assert(flyPath(21000).out === "orbit", "faster but under escape still orbits");
      assert(flyPath(26000).out === "escape", "26,000 mph escapes");
      var q = flyPath(16000); assert(ORBIT_TASKS[0].ok(q), "16,000 mph lands at least a quarter of the way around"); assert(flyPath(24000).out === "orbit", "24,000 mph is still a long orbit");
      api.fast = true; api._play(); assert(SS.best("sp-orbit") === 3, "perfect play earns three stars");
    }
  }));

  // ---------- pictures from space ----------
  SS.add("sp-image", SS.sequence({
    title: "From Mars to your screen", intro: "A rover takes a color picture of a Martian hill. Put the steps in order, from camera to screen.",
    steps: [
      { t: "The lens focuses light from the hill onto the camera's sensor", why: "Just like a phone camera." },
      { t: "Each pixel on the sensor records how much light hit it, as a number", why: "A picture is millions of numbers." },
      { t: "The camera takes pictures through red, green and blue filters", why: "Each one is black and white, but shows one color of light." },
      { t: "The rover sends the numbers out by radio, often through a spacecraft orbiting Mars", why: "Orbiters have bigger antennas and pass overhead every day." },
      { t: "The faint signal crosses millions of miles of space", why: "From Mars it takes between about 3 and 22 minutes, depending on where the planets are." },
      { t: "A giant dish antenna of the Deep Space Network catches it", why: "In California, Spain or Australia, whichever can see Mars." },
      { t: "Computers turn the numbers back into pictures and combine the filters into color", why: "Then scientists, and you, can see it." }
    ]
  }));

  // ---------- missions ----------
  SS.add("sp-missions", SS.match({
    title: "What did it find?", intro: "Match each mission to its big discovery.", left: "Mission", right: "Discovery", take: 6,
    pairs: [
      ["Apollo 11, 1969", "Brought back about 47 pounds of Moon rock", "The rocks showed the Moon is about as old as the Earth."],
      ["Voyager 1, launched 1977", "First spacecraft to reach interstellar space", "It crossed into the space between the stars in 2012, and also found volcanoes on Jupiter's moon Io."],
      ["Cassini, at Saturn 2004 to 2017", "Water jets shooting out of the moon Enceladus", "They come from an ocean hidden under its icy shell."],
      ["Curiosity rover, Mars, 2012", "A crater on Mars once held a lake", "The lake could have supported tiny life billions of years ago."],
      ["New Horizons, Pluto, 2015", "Mountains of water ice and a heart-shaped plain on Pluto", "The plain is frozen nitrogen."],
      ["OSIRIS-REx, returned 2023", "Rock and dust brought home from the asteroid Bennu", "Scientists are studying it for clues about how the solar system began."]
    ]
  }));

  // ---------- base planner ----------
  var SITES = [
    { id: "moon", name: "The Moon's south pole", fact: "Some crater rims get sunlight almost all the time, and nearby craters in permanent shadow hold ice. There's no air, and dust is sharp and clingy." },
    { id: "mars", name: "Mars", fact: "Sunlight is less than half as strong as on Earth, and dust storms can cover the planet for weeks. The air is thin and mostly carbon dioxide. There's ice under the ground in many places." },
    { id: "titan", name: "Titan, Saturn's biggest moon", fact: "Sunlight out at Saturn is about 100 times dimmer than at Earth, and Titan's orange haze blocks most of what's left. It's about 290 degrees below zero Fahrenheit. The air is thick, but there's no oxygen in it. The ground is ice as hard as rock." }
  ];
  var PLANS = [
    { head: "Energy", q: "How will you make electricity?", opts: [
      { t: "Solar panels", good: { moon: true }, why: { moon: "Yes: on a crater rim that sees the Sun most of the time, solar works well.", mars: "Risky: weeks-long dust storms can block the Sun, and that ended the Opportunity rover in 2018.", titan: "No: so far from the Sun and under that haze, panels would make almost nothing." } },
      { t: "A small nuclear power plant", good: { moon: true, mars: true, titan: true }, why: { moon: "That works too, and it keeps going through dark times.", mars: "Yes: it works day, night and through dust storms. NASA's Curiosity rover runs on nuclear power.", titan: "Yes: it's the only steady power source far from the Sun." } },
      { t: "Wind turbines", good: {}, why: { moon: "No: the Moon has no air, so there's no wind.", mars: "Not much: the air is so thin that even strong winds push very weakly.", titan: "Not really: Titan's air is thick, but its winds near the ground are slow." } }
    ] },
    { head: "Building it", q: "How will you build your base?", opts: [
      { t: "Inflatable rooms covered with piled-up local dirt", good: { moon: true, mars: true, titan: true }, why: { moon: "Yes: light to launch, and a thick layer of dirt blocks radiation and tiny meteorites.", mars: "Yes: Mars dirt makes good shielding from radiation, and you don't have to launch it.", titan: "Yes: piled-up ice and dirt help hold heat in, too." } },
      { t: "A big glass dome on the surface", good: {}, why: { moon: "No: glass lets radiation through, and tiny meteorites hit at high speed.", mars: "No: radiation goes right through, and a dome is hard to keep sealed.", titan: "No: it would lose heat fast in that cold." } },
      { t: "Steel buildings shipped from Earth", good: {}, why: { moon: "Too heavy: every pound launched from Earth costs a lot.", mars: "Too heavy for the long trip to Mars.", titan: "Far too heavy for a trip of years." } }
    ] },
    { head: "Life support", q: "How will you keep people alive?", opts: [
      { t: "Recycle air and water, grow plants, and use the ice nearby", good: { moon: true, mars: true, titan: true }, why: { moon: "Yes: the ice in shadowed craters can give water, and oxygen from it.", mars: "Yes: there's ice underground, and in 2021 a test machine on Mars made oxygen from its carbon dioxide air.", titan: "Yes: Titan's ice is water ice, so water is right under your feet." } },
      { t: "Ship all food, water and air from Earth every month", good: {}, why: { moon: "Possible for a short stay, but it costs a fortune.", mars: "No: a trip to Mars takes about seven months, and good launch times come only about every two years.", titan: "No: the trip takes years." } },
      { t: "Open the windows and breathe the outside air", good: {}, why: { moon: "No: the Moon has no air at all.", mars: "No: Mars air is thin and mostly carbon dioxide.", titan: "No: Titan's air has no oxygen, and it's deadly cold." } }
    ] }
  ];
  SS.add("sp-base", SS.custom({
    title: "Build a base", kind: "Base planner",
    intro: "Pick a place to build, then make three choices. What works on one world can fail on another, so read about your site first.",
    mount: function (body, api) {
      var me = this, stage = h("div"), fb = SS.feedback(), site = null, k = 0, score = 0, tried = 0;
      body.appendChild(stage); body.appendChild(fb);
      function pick() {
        SS.clear(stage); fb.reset(); k = 0; score = 0;
        stage.appendChild(h("p.pl-nodeh", "Where will you build?"));
        var ch = h("div.pl-choices");
        SITES.forEach(function (s) { ch.appendChild(h("button.pl-choice", { type: "button", "data-k": s.id, onclick: function () { site = s; step(); } }, s.name)); });
        stage.appendChild(ch);
      }
      function step() {
        SS.clear(stage); fb.reset();
        if (k === PLANS.length) {
          tried++;
          var note = score === PLANS.length ? "<p>Every choice fits " + site.name + ". Draw your base, add a purpose, such as science or mining, and show your counselor.</p>" : "<p>Some choices didn't fit " + site.name + ". Every world needs its own plan.</p>";
          api.finish(score, PLANS.length, note); return;
        }
        var p = PLANS[k], first = true;
        stage.appendChild(h("p.pl-nodeh", site.name + ": " + p.head));
        stage.appendChild(h("p", { style: "font-size:.95em" }, site.fact));
        stage.appendChild(h("p.pl-q", p.q));
        var ch = h("div.pl-choices");
        p.opts.forEach(function (o, i) {
          ch.appendChild(h("button.pl-choice", { type: "button", "data-k": "o" + i, onclick: function () {
            var ok = !!o.good[site.id];
            if (ok) {
              if (first) score++;
              fb.say(true, o.why[site.id]); SS.clear(ch);
              var nb = SS.btn(k === PLANS.length - 1 ? "See your base" : "Next choice", function () { k++; step(); }); ch.appendChild(nb); nb.focus({ preventScroll: true });
            } else { first = false; fb.say(false, o.why[site.id] + " Try another."); }
          } }, o.t));
        });
        stage.appendChild(ch);
      }
      pick();
      api._play = function () {
        body.querySelector('[data-k="mars"]').click();
        for (var i = 0; i < PLANS.length; i++) {
          var j = PLANS[i].opts.map(function (o) { return !!o.good.mars; }).indexOf(true);
          body.querySelector('[data-k="o' + j + '"]').click(); body.querySelector(".pl-choices .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) {
      SITES.forEach(function (s) { PLANS.forEach(function (p) { assert(p.opts.some(function (o) { return o.good[s.id]; }), p.head + " has a right answer for " + s.id); p.opts.forEach(function (o) { assert(o.why[s.id], "every choice explains itself for " + s.id); }); }); });
      api._play(); assert(SS.best("sp-base") === 3, "perfect play earns three stars");
    }
  }));
})();
