// needs: art.js
/* Activities for the Shotgun Shooting guide. Parts, shells, gauges, failures to fire, the fundamentals and the sports
   follow the Shotgun Shooting pamphlet (2025 printing); see tools/badges/shotgun-shooting.txt. */
(function () {
  "use strict";
  var A = SS.art;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- the three rules ----------
  SS.add("sg-rules", SS.sort({
    title: "Which rule is at work?", intro: "Each of these moments on a shotgun range is kept safe by one of the three gun-handling rules. Sort each to the rule doing the work.", take: 9,
    bins: [{ id: "point", label: "Muzzle in a safe direction" }, { id: "finger", label: "Finger off the trigger" }, { id: "empty", label: "Unloaded until ready" }],
    cards: [
      c("Walking to the station with the action open and the muzzle up", "point", "Pointed up and open, it can't cover anyone on the way."),
      c("Turning to talk to the trapper while holding the gun", "point", "Turn your head, not the gun. The muzzle stays downrange."),
      c("Carrying a break-action gun broken open over your forearm", "empty", "Anyone can see at a glance that it's empty."),
      c("Waiting until it's your turn to put a shell in", "empty", "Load only at your station, only when it's your turn."),
      c("Checking the chamber and the magazine before handing the pump to your buddy", "empty", "A pump can hold shells in the tube even when the chamber is empty."),
      c("Finger along the receiver while you call “Pull!”", "finger", "It goes to the trigger once the target is flying and you're on it."),
      c("Stumbling on the gravel walking back from the station", "finger", "A finger inside the guard tightens when you're startled. Outside, it can't fire anything."),
      c("A shell won't fire, so you keep the gun pointed downrange and wait", "point", "If it's a hangfire, it goes off where it can't hurt anyone."),
      c("Lowering the barrel toward the ground in front of you while someone walks past", "point", "Downrange or straight up, never across people."),
      c("Unloading before you put the gun back in the rack", "empty", "Every gun in the rack is empty, with the action open.")
    ]
  }));

  // ---------- sports ----------
  SS.add("sg-sports", SS.sort({
    title: "Trap, skeet or sporting clays?", intro: "Sort each fact to the shotgun sport it describes.", take: 9,
    bins: [{ id: "trap", label: "Trap" }, { id: "skeet", label: "Skeet" }, { id: "sc", label: "Sporting clays" }],
    cards: [
      c("One house in front of the shooters throws every target", "trap", "The trap house sits 16 yards in front of the first row of stations."),
      c("Targets always fly away from you", "trap", "At different angles, up to about 22 degrees left or right."),
      c("Five stations in a row, five shots at each", "trap", "Five times five makes a round of 25."),
      c("A high house and a low house, one at each end", "skeet", "The high house throws from 10 feet up, the low house from about 3½ feet."),
      c("Eight stations around a half circle", "skeet", "Every station gives a different angle on the same two targets."),
      c("Pairs called doubles fly from both houses at once", "skeet", "Doubles come at stations 1, 2, 6 and 7."),
      c("A walk through the woods from one stand to the next", "sc", "Like golf with a shotgun."),
      c("A target that rolls and bounces along the ground", "sc", "A “rabbit” target, one of several special targets."),
      c("Each stand copies a kind of hunting shot", "sc", "Flushing birds, dropping ducks, crossing doves."),
      c("Usually 50 or 100 targets", "sc", "Spread over many stands, with different distances and speeds.")
    ]
  }));

  // ---------- parts ----------
  var STOCK = "M10 14L196 8Q206 6 212 4V36Q196 38 190 50Q186 70 188 82L162 86Q156 70 144 58L12 92Z";
  function shotgun(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = "";
    if (hi === "bead" || hi === "rib" || hi === "magazine" || hi === "barrel") s += '<rect x="' + (hi === "bead" ? 716 : hi === "magazine" ? 324 : 324) + '" y="' + (hi === "magazine" ? -4 : -28) + '" width="' + (hi === "bead" ? 40 : hi === "magazine" ? 350 : 430) + '" height="' + (hi === "magazine" ? 26 : 36) + '" rx="12" fill="#F2C14E" opacity=".55"/>';
    s += '<path d="' + STOCK + '" fill="' + on("stock", "#8A5A36") + '" stroke="#1B1F1D" stroke-width="3" stroke-linejoin="round"/><rect x="0" y="12" width="11" height="82" rx="3" fill="#3A3A3A"/>';
    s += '<path d="M330 2H650V14H330Z" fill="' + on("magazine", "#56616B") + '" stroke="#1B1F1D" stroke-width="3"/><rect x="648" y="0" width="14" height="16" rx="3" fill="#2B3238"/>';
    s += '<path d="M330 -10H740V0H330Z" fill="' + on("barrel", "#2B3238") + '" stroke="#1B1F1D" stroke-width="3"/>';
    s += '<path d="M332 -13H736" stroke="' + on("rib", "#56616B") + '" stroke-width="' + (hi === "rib" ? 5 : 3) + '"/>';
    for (var x = 350; x < 730; x += 30) s += '<path d="M' + x + ' -13V-10" stroke="#56616B" stroke-width="3"/>';
    s += '<circle cx="736" cy="-16" r="' + (hi === "bead" ? 6 : 3.5) + '" fill="' + on("bead", "#E9EEF2") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M380 -1H540Q548 10 540 22H380Q372 10 380 -1Z" fill="' + on("forearm", "#8A5A36") + '" stroke="#1B1F1D" stroke-width="3"/>';
    for (x = 392; x < 532; x += 12) s += '<path d="M' + x + ' 2V19" stroke="#6E4528" stroke-width="2"/>';
    s += '<rect x="208" y="-14" width="124" height="40" rx="6" fill="' + on("receiver", "#56616B") + '" stroke="#1B1F1D" stroke-width="3"/><rect x="250" y="-6" width="50" height="12" rx="2" fill="#2B3238"/>';
    s += '<path d="M232 26Q232 52 256 52Q282 52 288 26" fill="none" stroke="#2B3238" stroke-width="5"/><path d="M256 28Q262 40 256 48" fill="none" stroke="' + (hi === "trigger" ? "#F2C14E" : "#2B3238") + '" stroke-width="' + (hi === "trigger" ? 8 : 5) + '" stroke-linecap="round"/>';
    return s;
  }
  function gunArt(hi) { return '<svg viewBox="0 0 220 50" width="220" height="50"><rect width="220" height="50" rx="6" fill="#F4F6F8"/><g transform="translate(6 18) scale(.28)">' + shotgun(hi) + "</g></svg>"; }
  SS.add("sg-parts", SS.match({
    title: "Name the shotgun's parts", intro: "Match the yellow part of this pump shotgun to its name.", left: "Part", right: "Name", take: 7,
    pairs: [
      [gunArt("stock"), "Stock", "Goes against your shoulder and cheek. Rubber at the end softens the kick."],
      [gunArt("receiver"), "Receiver", "Holds the action: the bolt, the trigger parts and the opening where empty shells come out."],
      [gunArt("forearm"), "Forearm", "Your front hand holds it. On a pump, sliding it back and forward works the action."],
      [gunArt("magazine"), "Magazine tube", "Holds more shells under the barrel. On a Scout range you usually load one shell at a time."],
      [gunArt("barrel"), "Barrel", "Smooth inside, with no rifling. A choke at the end shapes the pattern of the shot."],
      [gunArt("rib"), "Rib", "A flat strip along the top that your eye runs down to the target."],
      [gunArt("bead"), "Bead", "A small ball at the muzzle. You point a shotgun rather than aim it, so the bead is just a guide."],
      [gunArt("trigger"), "Trigger", "Your finger stays off it until the target is flying and you're on it."]
    ]
  }));

  // ---------- the shell ----------
  // The whole shell is drawn in grays, and only the part being asked about is colored, outlined and pointed at.
  var SHELL_AT = { hull: [170, 12], head: [38, 10], primer: [22, 28], powder: [76, 20], wad: [114, 20], shot: [162, 20] };
  function shell(hi) {
    var Y = "#F2C14E", O = "#C8453A";
    function f(k, base) { return hi === k ? Y : base; }
    function st(k) { return hi === k ? ' stroke="' + O + '" stroke-width="2.6"' : ' stroke="#7B858E" stroke-width="1"'; }
    var s = '<svg viewBox="0 0 220 86" width="220" height="86"><rect width="220" height="86" rx="6" fill="#F4F6F8"/><g transform="translate(0 20)">';
    s += '<rect x="40" y="12" width="160" height="40" rx="2" fill="' + f("hull", "#C3CAD0") + '"' + st("hull") + '/>';
    s += '<path d="M191 15v34" stroke="' + (hi === "hull" ? "#B7791F" : "#8C969F") + '" stroke-width="1.2"/><path d="M193 17l4 5M193 27l4 5M193 37l4 5" stroke="' + (hi === "hull" ? "#B7791F" : "#8C969F") + '" stroke-width="1.2"/>';
    s += '<rect x="58" y="17" width="130" height="30" fill="#F4F6F8" stroke="#AEB6BD" stroke-width=".8"/>';
    s += '<rect x="20" y="8" width="40" height="48" rx="3" fill="' + f("head", "#D2D7DC") + '"' + st("head") + '/><rect x="14" y="6" width="8" height="52" rx="2" fill="' + f("head", "#C7CDD2") + '"' + st("head") + '/>';
    s += '<rect x="13" y="25" width="17" height="14" rx="2" fill="' + f("primer", "#AAB3BA") + '"' + st("primer") + '/>';
    if (hi === "powder") s += '<rect x="61" y="18" width="30" height="28" rx="3" fill="' + Y + '" stroke="' + O + '" stroke-width="2.6"/>';
    var g = ""; for (var i = 0; i < 16; i++) g += '<circle cx="' + (65 + (i * 7) % 23) + '" cy="' + (21 + (i * 11) % 23) + '" r="1.8"/>';
    s += '<g fill="' + (hi === "powder" ? "#1B1F1D" : "#8C969F") + '">' + g + "</g>";
    s += '<path d="M94 18h40v28h-40z" fill="' + f("wad", "#E1E6EA") + '"' + st("wad") + '/><path d="M98 22v20M130 22v20" stroke="' + (hi === "wad" ? "#B7791F" : "#AEB6BD") + '"/>';
    if (hi === "shot") s += '<rect x="136" y="17" width="53" height="30" rx="3" fill="' + Y + '" fill-opacity=".45" stroke="' + O + '" stroke-width="2.6"/>';
    var sh = ""; for (i = 0; i < 24; i++) sh += '<circle cx="' + (142 + (i % 8) * 6.3) + '" cy="' + (22 + Math.floor(i / 8) * 9 + (i % 2) * 3) + '" r="3"/>';
    s += '<g fill="' + (hi === "shot" ? Y : "#B0B8BF") + '" stroke="' + (hi === "shot" ? "#7A5A12" : "#7B858E") + '" stroke-width=".7">' + sh + "</g></g>";
    var a = SHELL_AT[hi];
    if (a) s += '<path d="M' + a[0] + " 2V" + (a[1] + 20 - 4) + '" stroke="' + O + '" stroke-width="3"/><path d="M' + (a[0] - 6) + " " + (a[1] + 20 - 10) + "l6 8l6 -8z" + '" fill="' + O + '"/>';
    return s + "</svg>";
  }
  SS.add("sg-shell", SS.match({
    title: "Inside a shell", intro: "A target load cut in half. In each picture, the red arrow points at one part, colored yellow. Match it to its job.", left: "Part", right: "What it does", take: 6,
    pairs: [
      [shell("hull"), "Case: holds it all together", "Usually plastic. The front is folded shut, a crimp, until it fires."],
      [shell("head"), "Head: the strong metal base", "It takes the pressure at the back, and its rim lets the gun pull the empty shell out."],
      [shell("primer"), "Primer: sparks when struck", "It sits in the middle of the base, where the firing pin hits."],
      [shell("powder"), "Powder: burns into gas", "The gas pushes the wad and shot down the barrel."],
      [shell("wad"), "Wad: seals the gas and carries the shot", "A plastic cup that keeps the shot together until it leaves the muzzle."],
      [shell("shot"), "Shot: the pellets", "Hundreds of small lead or steel balls that spread out into a pattern."]
    ]
  }));

  // ---------- gauges ----------
  SS.add("sg-gauge", SS.sequence({
    title: "Biggest bore first", intro: "Put the shotgun bores in order from the biggest to the smallest. Careful: gauge numbers run backward.",
    steps: [
      { t: "10 gauge", why: "Ten balls the size of this bore make a pound. Big, heavy guns, mostly for geese." },
      { t: "12 gauge", why: "The most common gauge for trap, skeet and hunting." },
      { t: "16 gauge", why: "In between. Less common today." },
      { t: "20 gauge", why: "Lighter kick. A good choice for many young shooters." },
      { t: "28 gauge", why: "Small and light, used in skeet." },
      { t: ".410 bore", why: "Measured in inches, not gauge: 0.410 inch. It would be about a 67 gauge. It holds so little shot that it's hard to hit with." }
    ]
  }));

  // ---------- failure to fire ----------
  function field(o) {
    var s = '<svg viewBox="0 0 480 220" role="img" aria-label="' + (o.d || "A trap field with a shooter at a station and the trap house in front") + '"><rect width="480" height="220" fill="#CFE6F5"/><path d="M0 120H480V220H0z" fill="#9FBF7A"/><path d="M0 118Q240 108 480 118" stroke="#6E8F50" stroke-width="3" fill="none"/>';
    s += '<path d="M200 128h80v-10h-80z" fill="#7A6B52"/><path d="M196 118h88" stroke="#5E5240" stroke-width="3"/>';
    s += '<rect x="150" y="196" width="180" height="10" fill="#D9D2C0"/>';
    if (o.clay) s += '<ellipse cx="320" cy="70" rx="12" ry="4" fill="#E8743B" stroke="#7A3A18" stroke-width="1.5"/>';
    s += A.doll(240, 214, A.who(2, { k: 0.55, view: "back", shirt: "#2F6B50", pants: "#33404A", weight: 0 }));
    s += '<path d="M250 152L300 102" stroke="#2B3238" stroke-width="5" stroke-linecap="round"/><path d="M258 144L274 128" stroke="#8A5A36" stroke-width="8" stroke-linecap="round"/>';
    s += A.doll(380, 214, A.who(6, { k: 0.5, shirt: "#C8453A", pants: "#17406B", weight: 0, mood: o.coach || "talk" }));
    if (o.say) s += '<rect x="12" y="14" width="' + (16 + o.say.length * 8.2) + '" height="34" rx="12" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><text x="20" y="36" font-family="Arial" font-size="15" font-weight="700" fill="#1B1F1D">' + o.say + "</text>";
    return s + "</svg>";
  }
  SS.add("sg-fail", SS.story({
    title: "Click, not bang", intro: "Your turn on the trap field. Do what a safe shooter does when a shell doesn't behave. A wrong pick lets you try again.",
    nodes: {
      start: { art: field({ say: "“Pull!”", clay: true }), head: "Click", text: "You call “Pull!”, the clay flies, you swing and press the trigger. Click. Nothing happens.", choices: [
        { t: "Keep the gun pointed downrange and wait at least 30 seconds", ok: true, to: "open", fb: "A misfire might be a hangfire that goes off late. Waiting with the muzzle downrange makes a late shot harmless." },
        { t: "Open the action right away to see what's wrong", fb: "A hangfire can fire seconds later, with the shell coming out by your face. Wait at least 30 seconds first." },
        { t: "Turn and ask the instructor what to do", fb: "Turning swings the muzzle off the range. Keep it pointed downrange and raise your hand." }] },
      open: { art: field({ coach: "ok" }), head: "Thirty seconds later", text: "Nothing has happened. The instructor is beside you.", choices: [
        { t: "Open the action carefully, muzzle still downrange, and hand the shell to the instructor", ok: true, to: "squib", fb: "The dud goes in the instructor's bucket, not back in your box." },
        { t: "Put the same shell back in and try again", fb: "Duds are set aside. The instructor checks it, and you load a fresh shell when told." },
        { t: "Leave it loaded and walk back to the bench", fb: "Never leave the station with a loaded gun. Unload it there, with the muzzle downrange." }] },
      squib: { art: field({ say: "pop" }), head: "That didn't sound right", text: "A few shots later you hear a weak little pop. There's hardly any kick, and the clay flies on unbroken.", choices: [
        { t: "Stop, don't fire again, unload and raise your hand", ok: true, to: "end", fb: "That sounds like a squib. The wad may be stuck in the barrel, and firing behind it could burst the barrel." },
        { t: "Shoot again quickly to blow it clear", fb: "Never. A second shot into a blocked barrel is dangerous. Stop and raise your hand." },
        { t: "Look down the barrel from the front to check", fb: "Never look down the muzzle. The instructor checks the barrel from the breech end, with the gun unloaded." }] },
      end: { end: true, win: true, text: "Wait with the muzzle downrange, unload carefully, and stop at anything that sounds wrong. The instructor takes it from there.", headline: "Safe every time." }
    }
  }));

  // ---------- one clay ----------
  SS.add("sg-fund", SS.sequence({
    title: "Break one clay", intro: "Put the steps for one shot at a clay target in order, from before you step to the station to after the break.",
    steps: [
      { t: "Check which eye is dominant", why: "Hands out with a small gap, both eyes open, and bring the gap back to your face. It lands on the eye that leads." },
      { t: "Set your position, weight slightly on your front foot", why: "Feet about shoulder width, facing where you'll break the target." },
      { t: "Load one shell when told, muzzle downrange", why: "Finger along the receiver." },
      { t: "Mount the gun to your cheek and shoulder", why: "The same way every time, eye looking straight down the rib." },
      { t: "Look out to where the target will appear, and call “Pull!”", why: "Your eyes wait in the air, not on the gun." },
      { t: "Keep your eyes on the target and move the gun with it", why: "Vision first: the gun follows your eyes." },
      { t: "Press the trigger while the gun is still moving", why: "Stopping the swing to shoot is the most common miss." },
      { t: "Keep swinging after the shot", why: "Follow-through, like a golf or baseball swing." }
    ]
  }));
  // ---------- trap: lead the clay ----------
  // The shot cloud takes TS seconds (slowed down so you can see it) to reach the clay, so you aim where the clay
  // will be, not where it is. A clay flies at a random angle from the trap house; each shot has a 1 in 20 chance of
  // being a squib.
  var h = SS.h, TS = 0.3, CLAYS = 10, SQUIB = 0.05, HELP = 3;
  function clayAt(c, t) {
    var k = Math.min(1, t / 2.4);
    return { x: 200 + c.vx * t, y: 190 - (120 * t - 25 * t * t), r: 9 - 4 * k, t: t };
  }
  function clayVel(c, t) { var x = c.vx, y = -(120 - 50 * t), d = Math.sqrt(x * x + y * y); return [x / d, y / d, d]; }
  function patR(t) { return 13 + 6 * Math.min(1, t / 2); }
  function trapArt(o) {
    var s = '<svg viewBox="0 0 400 260" role="img" aria-label="A trap field seen from the shooting station: the trap house in front and the sky above, where the clay flies">' +
      '<defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED0F0"/><stop offset="1" stop-color="#DCEFFA"/></linearGradient></defs>' +
      '<rect width="400" height="260" fill="url(#tsky)"/><path d="M0 172Q100 166 200 170T400 168V260H0z" fill="#8FBF6A"/><path d="M0 172Q100 166 200 170T400 168" stroke="#5E9B49" fill="none"/>' +
      '<path d="M0 182Q40 176 70 180Q110 172 150 178" stroke="#4F7F3C" stroke-width="10" fill="none" opacity=".55"/><path d="M290 176Q330 170 360 176Q385 172 400 174" stroke="#4F7F3C" stroke-width="10" fill="none" opacity=".55"/>' +
      '<path d="M150 214L164 190H236L250 214z" fill="#6E8C58" stroke="#3E5A33" stroke-width="2"/><path d="M164 190H236" stroke="#3E5A33" stroke-width="3"/>' +
      '<path d="M120 260L150 232H250L280 260z" fill="#C9B48A"/><text x="200" y="252" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#5A4A30">STATION 3</text>';
    if (o.path) s += '<path d="' + o.path + '" fill="none" stroke="#33404A" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>';
    if (o.ghost) s += '<circle cx="' + o.ghost.x.toFixed(1) + '" cy="' + o.ghost.y.toFixed(1) + '" r="' + (o.ghost.r + 4).toFixed(1) + '" fill="#F4C542" fill-opacity=".25" stroke="#B7791F" stroke-width="2" stroke-dasharray="3 3"/>' +
      '<text x="' + (o.ghost.x + o.ghost.r + 8).toFixed(1) + '" y="' + (o.ghost.y - 6).toFixed(1) + '" font-family="Arial" font-size="11" font-weight="700" fill="#8A5A12">aim here</text>';
    if (o.was) s += '<ellipse cx="' + o.was.x.toFixed(1) + '" cy="' + o.was.y.toFixed(1) + '" rx="' + o.was.r.toFixed(1) + '" ry="' + (o.was.r * 0.45).toFixed(1) + '" fill="#E8743B" opacity=".35"/>';
    if (o.pattern) {
      var P = o.pattern;
      s += '<circle cx="' + P.x.toFixed(1) + '" cy="' + P.y.toFixed(1) + '" r="' + P.r.toFixed(1) + '" fill="#33404A" fill-opacity=".08" stroke="#33404A" stroke-width="1" stroke-dasharray="2 2"/>';
      for (var i = 0; i < 26; i++) { var a = i * 2.4, d = P.r * Math.sqrt(((i * 37) % 26) / 26); s += '<circle cx="' + (P.x + Math.cos(a) * d).toFixed(1) + '" cy="' + (P.y + Math.sin(a) * d).toFixed(1) + '" r="1.3" fill="#33404A"/>'; }
    }
    if (o.clay) {
      var C = o.clay;
      if (o.broke) for (var j = 0; j < 7; j++) { var b = j * 0.9 + 0.3, e = C.r * (1.2 + (j % 3) * 0.6); s += '<path d="M' + (C.x + Math.cos(b) * e).toFixed(1) + " " + (C.y + Math.sin(b) * e).toFixed(1) + "l4 -2l-1 4z" + '" fill="#E8743B" stroke="#8A3A16" stroke-width=".8"/>'; }
      else s += '<ellipse cx="' + C.x.toFixed(1) + '" cy="' + C.y.toFixed(1) + '" rx="' + C.r.toFixed(1) + '" ry="' + (C.r * 0.45).toFixed(1) + '" fill="#E8743B" stroke="#8A3A16" stroke-width="1.2"/>';
    }
    if (o.lead) s += '<path d="M' + o.lead[0].x.toFixed(1) + " " + o.lead[0].y.toFixed(1) + "L" + o.lead[1].x.toFixed(1) + " " + o.lead[1].y.toFixed(1) + '" stroke="' + o.leadCol + '" stroke-width="2.5" marker-end="url(#tarr)"/>' +
      '<defs><marker id="tarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + o.leadCol + '"/></marker></defs>';
    if (o.puff) s += '<circle cx="' + o.puff.x + '" cy="' + o.puff.y + '" r="7" fill="#D9DEE2" opacity=".8"/><circle cx="' + (o.puff.x + 6) + '" cy="' + (o.puff.y - 5) + '" r="5" fill="#D9DEE2" opacity=".7"/>';
    if (o.say) s += '<rect x="10" y="10" width="' + (18 + o.say.length * 8) + '" height="30" rx="12" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><text x="19" y="30" font-family="Arial" font-size="15" font-weight="700" fill="#1B1F1D">' + o.say + "</text>";
    if (o.was && o.clay) {
      var lab = function (p, t, dy) {
        var a = '<text x="' + Math.min(390, Math.max(10, p.x)).toFixed(1) + '" y="' + (p.y + dy).toFixed(1) + '" text-anchor="' + (p.x > 300 ? "end" : p.x < 100 ? "start" : "middle") + '" font-family="Arial" font-size="11" font-weight="700" ';
        return a + 'fill="#fff" stroke="#fff" stroke-width="3">' + t + "</text>" + a + 'fill="#1B1F1D">' + t + "</text>";
      };
      s += lab(o.was, "clay when you fired", 18) + lab(o.clay, o.broke ? "broken!" : "clay when the shot got there", -12);
    }
    if (o.aim) s += '<circle cx="' + o.aim.x.toFixed(1) + '" cy="' + o.aim.y.toFixed(1) + '" r="10" fill="none" stroke="#C8453A" stroke-width="2"/><path d="M' + (o.aim.x - 15).toFixed(1) + " " + o.aim.y.toFixed(1) + "h9m12 0h9M" + o.aim.x.toFixed(1) + " " + (o.aim.y - 15).toFixed(1) + "v9m0 12v9" + '" stroke="#C8453A" stroke-width="2"/>';
    return s + "</svg>";
  }
  function pathOf(c, t1) { var d = ""; for (var t = 0; t <= t1 + 0.001; t += 0.1) { var p = clayAt(c, t); d += (t ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); } return d; }
  function judgeShot(c, tf, aim) {
    var C = clayAt(c, tf + TS), R = patR(tf + TS), dx = aim.x - C.x, dy = aim.y - C.y, v = clayVel(c, tf + TS);
    var along = dx * v[0] + dy * v[1], hit = Math.sqrt(dx * dx + dy * dy) <= R + C.r * 0.6;
    return { C: C, R: R, hit: hit, along: along, lead: clayVel(c, tf)[2] * TS };
  }
  SS.add("sg-trap", SS.custom({
    title: "Trap: lead the clay", kind: "Try it", intro: "Glasses and ear protection on. Call <strong>Pull!</strong>, then tap where you want the shot to go, or use the arrow keys and Space. Your shot takes a moment to get there, so aim a little <strong>ahead</strong> of the clay, along the way it's flying. Not too far. For the first " + HELP + " clays a yellow ring shows the spot.",
    mount: function (body, api) {
      var n = 0, broke = 0, squibs = 0, safeSquib = 0, me = {}, c = null, t0 = 0, tf = null, aim = { x: 200, y: 120 }, state = "ready";
      var art = SS.svg(trapArt({ aim: aim })); art.style.maxWidth = "560px"; art.style.margin = "0 auto"; art.style.touchAction = "none"; art.style.cursor = "crosshair";
      art.tabIndex = 0; art.setAttribute("aria-label", "Trap field. Arrow keys move your aim, Space shoots.");
      var info = h("p.pl-q", { style: "text-align:center" }), fb = SS.feedback(), row = h("div.pl-choices");
      body.appendChild(info); body.appendChild(art); body.appendChild(row); body.appendChild(fb);
      function pt(e) {
        var svg = art.querySelector("svg"), r = svg.getBoundingClientRect();
        return { x: (e.clientX - r.left) / r.width * 400, y: (e.clientY - r.top) / r.height * 260 };
      }
      function ready() {
        state = "ready"; c = null; tf = null; SS.clear(row);
        info.textContent = "Clay " + (n + 1) + " of " + CLAYS + ". Broken: " + broke + ".";
        art.innerHTML = trapArt({ aim: aim });
        var b = SS.btn("Pull!", pull); b.setAttribute("data-k", "pull"); row.appendChild(b);
      }
      function pull() {
        var a = (Math.random() * 2 - 1); if (Math.abs(a) < 0.15 && Math.random() < 0.5) a = a < 0 ? -0.5 : 0.5;
        c = { vx: a * 105 }; t0 = Date.now(); state = "fly"; fb.reset(); SS.clear(row);
        art.focus({ preventScroll: true });
        if (!api.fast) tick();
      }
      me.pull = pull;
      function now() { return (Date.now() - t0) / 1000; }
      function tick() {
        if (state !== "fly" || !document.contains(art)) return;
        var t = now(), p = clayAt(c, t);
        if (p.y > 200 || t > 2.8) { lost(); return; }
        art.innerHTML = trapArt({ clay: p, aim: aim, say: t < 0.4 ? "“Pull!”" : "", ghost: n < HELP ? clayAt(c, t + TS) : null });
        setTimeout(tick, 30);
      }
      function lost() {
        state = "done"; fb.say(false, "Lost bird: the clay got away. Shoot sooner, while it's still climbing.");
        art.innerHTML = trapArt({ path: pathOf(c, 2.6), aim: aim }); next();
      }
      function fire(t) {
        if (state !== "fly") return;
        tf = t;
        if (me.forceSquib || (!me.noSquib && Math.random() < SQUIB)) { me.forceSquib = false; squib(); return; }
        state = "done";
        var j = judgeShot(c, tf, aim), was = clayAt(c, tf), lead = Math.sqrt(Math.pow(aim.x - was.x, 2) + Math.pow(aim.y - was.y, 2));
        var o = { path: pathOf(c, tf + TS + 0.3), was: was, clay: j.C, broke: j.hit, pattern: { x: aim.x, y: aim.y, r: j.R }, lead: [was, aim], leadCol: j.hit ? "#2F7D5B" : "#C8453A" };
        art.innerHTML = trapArt(o);
        var w = 2 * was.r, ideal = Math.max(1, Math.round(j.lead / w)), mine = Math.round(lead / w);
        if (j.hit) { broke++; fb.say(true, "You broke it, leading by about " + Math.max(1, mine) + " clay width" + (mine > 1 ? "s" : "") + ". That's just enough for the shot to meet the clay."); }
        else if (j.along < 0) fb.say(false, "Behind. The faded clay is where it was when you fired. It flew on before the shot got there. Lead a little more, about " + ideal + " clay width" + (ideal > 1 ? "s" : "") + " along its path.");
        else fb.say(false, "Too far ahead. The shot got there before the clay did. Lead less: about " + ideal + " clay width" + (ideal > 1 ? "s" : "") + ", not " + mine + ".");
        next();
      }
      function squib() {
        state = "squib"; squibs++;
        art.innerHTML = trapArt({ clay: clayAt(c, tf + 0.6), path: pathOf(c, tf + 0.6), puff: { x: 200, y: 236 }, say: "pop" });
        info.textContent = "A weak little pop. Hardly any kick, and the clay flew on. What now?";
        fb.reset(); SS.clear(row); var first = true;
        [["Shoot again quickly to break it", "Never. The wad may be stuck in the barrel, and a second shot behind it can burst the barrel."],
         ["Stop, keep the muzzle downrange, unload and raise your hand", ""],
         ["Look down the barrel to see what's stuck", "Never look down the muzzle. Unload, keep it pointed downrange and raise your hand. The instructor checks it."]]
          .sort(function () { return Math.random() - 0.5; }).forEach(function (o, k) {
            var ok = !o[1];
            row.appendChild(h("button.pl-choice", { type: "button", "data-k": ok ? "safe" : "bad" + k, onclick: function () {
              if (ok) {
                if (first) safeSquib++;
                fb.say(true, "That was a squib. The instructor checks the barrel, pushes the stuck wad out with a rod and gives you a fresh shell. This clay doesn't count.");
                SS.clear(row); var b = SS.btn("Back to the station", ready); row.appendChild(b); b.focus({ preventScroll: true });
              } else { first = false; fb.say(false, o[1]); }
            } }, o[0]));
          });
      }
      function next() {
        n++; SS.clear(row);
        if (n >= CLAYS) {
          var end = function () { api.finish(broke, CLAYS, "<p>You broke " + broke + " of " + CLAYS + ". Lead is the gap between the clay and where you shoot: enough for the shot to meet the clay, and no more. A clay flying straight away needs almost none; one crossing to the side needs more." + (squibs ? " You also had " + squibs + " squib" + (squibs > 1 ? "s" : "") + (safeSquib === squibs ? ", and you stopped safely every time." : ". Remember: stop, don't fire again, unload and raise your hand.") : "") + " At a real trap field, an instructor and range safety officer run the line.</p>"); };
          if (api.fast) end(); else setTimeout(end, 1800);
          return;
        }
        if (api.fast) { ready(); return; }
        var b = SS.btn("Next clay", ready); row.appendChild(b); b.focus({ preventScroll: true });
      }
      art.addEventListener("pointermove", function (e) { aim = pt(e); });
      art.addEventListener("pointerdown", function (e) { e.preventDefault(); aim = pt(e); if (state === "fly") fire(now()); });
      art.addEventListener("keydown", function (e) {
        var k = e.key, st = 8;
        if (k === "ArrowLeft") aim.x -= st; else if (k === "ArrowRight") aim.x += st; else if (k === "ArrowUp") aim.y -= st; else if (k === "ArrowDown") aim.y += st;
        else if (k === " " || k === "Enter") { if (state === "fly") fire(now()); else if (state === "ready") pull(); }
        else return;
        e.preventDefault(); aim.x = Math.max(0, Math.min(400, aim.x)); aim.y = Math.max(0, Math.min(260, aim.y));
      });
      ready();
      me.shootPerfect = function () { pull(); var t = 0.7; aim = clayAt(c, t + TS); fire(t); };
      me.shootAt = function (t, x, y) { pull(); aim = { x: x, y: y }; fire(t); };
      api._me = me;
      api._play = function () { api.fast = true; me.noSquib = true; for (var i = 0; i < CLAYS; i++) me.shootPerfect(); };
    },
    selftest: function (host, assert, api) {
      var c = { vx: 80 }, j = judgeShot(c, 0.7, clayAt(c, 0.7 + TS));
      assert(j.hit, "aiming where the clay will be breaks it");
      var k = judgeShot(c, 0.7, clayAt(c, 0.7));
      assert(!k.hit && k.along < 0, "aiming right at the clay shoots behind it");
      var far = clayAt(c, 0.7 + 3 * TS), m = judgeShot(c, 0.7, far);
      assert(!m.hit && m.along > 0, "leading three times too far shoots ahead of it");
      var s = { vx: 0 }, q = judgeShot(s, 0.7, clayAt(s, 0.7));
      assert(q.lead < k.lead, "a straightaway clay needs less lead than a crossing one");
      api._play(); assert(SS.best("sg-trap") === 3, "ten perfect leads earn three stars");
    }
  }));
})();
