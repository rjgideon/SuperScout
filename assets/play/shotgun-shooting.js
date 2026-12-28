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
  function shell(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = '<svg viewBox="0 0 220 64" width="220" height="64"><rect width="220" height="64" rx="6" fill="#F4F6F8"/>';
    s += '<rect x="40" y="14" width="150" height="36" rx="3" fill="' + on("hull", "#C8453A") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M190 14l12 8v20l-12 8" fill="' + on("hull", "#A83A30") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<rect x="20" y="10" width="40" height="44" rx="3" fill="' + on("head", "#D9B34A") + '" stroke="#1B1F1D" stroke-width="1.5"/><rect x="14" y="8" width="8" height="48" rx="2" fill="' + on("head", "#C9A13C") + '" stroke="#1B1F1D"/>';
    s += '<rect x="14" y="26" width="16" height="12" fill="' + on("primer", "#9AA5AE") + '" stroke="#1B1F1D"/>';
    var g = ""; for (var i = 0; i < 14; i++) g += '<circle cx="' + (64 + (i * 7) % 26) + '" cy="' + (20 + (i * 11) % 24) + '" r="1.8"/>';
    s += '<g fill="' + (hi === "powder" ? "#C8453A" : "#33404A") + '">' + g + "</g>";
    s += '<path d="M94 18h40v28h-40z" fill="' + on("wad", "#E9EEF2") + '" stroke="#1B1F1D" stroke-width="1.2"/><path d="M98 22v20M130 22v20" stroke="#9AA5AE"/>';
    var sh = ""; for (i = 0; i < 24; i++) sh += '<circle cx="' + (140 + (i % 8) * 6.5) + '" cy="' + (21 + Math.floor(i / 8) * 9 + (i % 2) * 3) + '" r="3"/>';
    s += '<g fill="' + (hi === "shot" ? "#F2C14E" : "#8C949C") + '" stroke="#4A535C" stroke-width=".6">' + sh + "</g>";
    return s + "</svg>";
  }
  SS.add("sg-shell", SS.match({
    title: "Inside a shell", intro: "A target load cut in half. Match the yellow or red part to its job.", left: "Part", right: "What it does", take: 6,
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
})();
