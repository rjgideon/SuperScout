// needs: art.js
/* Activities for the Rifle Shooting guide. Rules, commands, failures to fire and sight adjustment follow Scouting America's
   Rifle Shooting pamphlet (2025); see tools/badges/rifle-shooting.txt. */
(function () {
  "use strict";
  var h = SS.h, A = SS.art;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- the three rules ----------
  SS.add("rs-rules", SS.sort({
    title: "Which rule keeps it safe?", intro: "Every one of these moments is kept safe by one of the three gun-handling rules. Sort each to the rule doing the work.", take: 9,
    bins: [{ id: "point", label: "Muzzle in a safe direction" }, { id: "finger", label: "Finger off the trigger" }, { id: "empty", label: "Unloaded until ready" }],
    cards: [
      c("Walking to the firing line with the rifle held upright", "point", "Pointed up, it can't cover anyone on the way."),
      c("Turning to ask the instructor a question while holding the rifle", "point", "Turn your head, not the rifle. Or ground it first, still pointed downrange."),
      c("Climbing over a fence on a hunt", "point", "Unload it and pass it over, muzzle away, before you climb."),
      c("Resting your finger straight along the side of the stock while you aim", "finger", "Finger outside the guard until the sights are on the target and you've decided to shoot."),
      c("Stumbling on uneven ground while carrying the rifle", "finger", "A finger inside the guard tightens when you're startled. Outside, it can't."),
      c("Waiting on the line for “Commence firing”", "finger", "No command to fire, no finger on the trigger."),
      c("Opening the action and looking into the chamber before handing the rifle over", "empty", "Show it's empty, and the person taking it checks again."),
      c("Waiting to load until the range officer says “Load”", "empty", "The gun stays empty until you're on the line and told to load."),
      c("Unloading before you put the rifle back in its case", "empty", "A cased gun is an empty gun, with the ammunition stored apart."),
      c("Carrying an air rifle back to the rack after the relay", "empty", "Air rifles follow all three rules too. Check it's not cocked or loaded."),
      c("Pointing at the backstop while you clear a jam", "point", "Even with a problem, the muzzle stays downrange.")
    ]
  }));

  // ---------- a friend asks ----------
  function room(o) {
    var s = '<svg viewBox="0 0 480 240" role="img" aria-label="' + o.d + '"><rect width="480" height="240" fill="#EADFCB"/><path d="M0 190H480V240H0z" fill="#B48A5E"/>';
    if (!o.drawer) s += '<rect x="330" y="60" width="110" height="130" rx="4" fill="#8C6A48" stroke="#4A3523" stroke-width="3"/><path d="M385 60V190" stroke="#4A3523" stroke-width="2"/><circle cx="378" cy="128" r="4" fill="#E8C66A"/><circle cx="392" cy="128" r="4" fill="#E8C66A"/>';
    if (o.lock) s += '<rect x="372" y="138" width="26" height="22" rx="4" fill="#4A535C"/><path d="M378 138v-8a7 7 0 0 1 14 0v8" stroke="#4A535C" stroke-width="4" fill="none"/>';
    if (o.drawer) s += '<rect x="40" y="150" width="140" height="40" fill="#8C6A48" stroke="#4A3523" stroke-width="3"/><rect x="52" y="140" width="116" height="22" fill="#A98057" stroke="#4A3523" stroke-width="2"/><path d="M80 146h50l8 6h-56z" fill="#2B3238"/>';
    s += A.doll(o.drawer ? 270 : 110, 232, A.who(0, { k: 0.85, shirt: "#2F6B50", pants: "#33404A", weight: 0, mood: o.you || "ok" }));
    s += A.doll(o.drawer ? 390 : 240, 232, A.who(3, { k: 0.85, shirt: "#C8453A", pants: "#17406B", weight: 0, mood: o.friend || "ok" }));
    if (o.say) s += '<rect x="150" y="14" width="300" height="40" rx="14" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><text x="300" y="40" font-family="Arial" font-size="15" text-anchor="middle" fill="#1B1F1D">' + o.say + "</text>";
    return s + "</svg>";
  }
  SS.add("rs-friend", SS.story({
    title: "Just a look", intro: "A friend is over at your house. Make the choices that keep everyone safe and the friendship fine. A wrong pick lets you try again.",
    nodes: {
      start: { art: room({ d: "Two friends in a bedroom next to a locked cabinet", lock: true, say: "Your family has a rifle, right? Can I see it?" }), head: "The question", text: "Your friend has heard your family has a rifle, locked in the cabinet. “Come on, just a look. We won't touch it.”", choices: [
        { t: "“No. It stays locked. Let's go shoot hoops instead.”", ok: true, to: "push", fb: "A clear no and something else to do. Only the adult who owns it decides when it comes out." },
        { t: "“Okay, but only for a second, and we won't load it.”", fb: "Guns stay locked away from visitors. “Just a second” is how accidents start." },
        { t: "“Let's ask your parents if it's okay with them.”", fb: "It's not their gun, and it's not their house. The answer is no." }] },
      push: { art: room({ d: "The friend pointing at the cabinet and frowning", lock: true, friend: "talk", say: "Your dad would never know." }), head: "They keep pushing", text: "“Come on. I know where the key is. Your dad would never know.”", choices: [
        { t: "Leave the room and tell an adult what's going on", ok: true, to: "later", fb: "You're not tattling. You're keeping a friend from getting hurt. An adult can move the key too." },
        { t: "Show them where the key is so they stop asking", fb: "Never help anyone get to a gun. Walk away and tell an adult." },
        { t: "Stay quiet and hope they forget about it", fb: "They might not. Go and tell an adult now." }] },
      later: { art: room({ d: "Two friends at another house beside an open drawer with a handgun in it", drawer: true, you: "worry" }), head: "Next week, at their house", text: "Now you're at your friend's house. They open a drawer, and there's a handgun lying in it.", choices: [
        { t: "Don't touch it. Leave the room and tell an adult right away", ok: true, to: "end", fb: "Don't touch, leave, tell an adult. That's the right move every time, whoever's house it is." },
        { t: "Check whether it's loaded so nobody gets hurt", fb: "Don't touch it at all. Even checking can set it off if you don't know that gun." },
        { t: "Tell your friend to close the drawer, then keep playing", fb: "The gun is still there, unlocked. Leave and tell an adult." }] },
      end: { end: true, win: true, text: "No touching, no peeking, and an adult knows. Your friend is safe, and so are you.", headline: "Safe choices, both times." }
    }
  }));

  // ---------- parts ----------
  // The rifle pictures are 3D renders (tools/figures/guns3d/rifle.py) of a single-shot bolt-action .22 youth rifle with one part in
  // yellow; the red arrow points at it.
  var FIG = ((document.currentScript && document.currentScript.src) || "").replace(/assets\/play\/[^\/]*$/, "") + "assets/fig/";
  var GUN_AT = {"stock": [130.1, 86.0], "action": [409.3, 31.4], "barrel": [718.5, 31.0]}, GW = 864, GH = 156;
  function rifleArt(hi) {
    var p = GUN_AT[hi], up = hi === "stock", y0 = up ? p[1] + 46 : p[1] - 46, tip = up ? p[1] + 8 : p[1] - 8;
    var s = '<svg viewBox="0 -50 ' + GW + ' ' + (GH + 100) + '" width="220" height="' + Math.round(220 * (GH + 100) / GW) + '" role="img" aria-label="A bolt-action rifle with one part colored yellow"><rect y="-50" width="' + GW + '" height="' + (GH + 100) + '" rx="14" fill="#F4F6F8"/>';
    s += '<image href="' + FIG + 'rifle-hi-' + hi + '.webp" width="' + GW + '" height="' + GH + '"/>';
    s += '<path d="M' + p[0] + ' ' + (up ? y0 + 40 : y0 - 40) + 'V' + (up ? tip + 14 : tip - 14) + '" stroke="#C8453A" stroke-width="9"/><path d="M' + (p[0] - 16) + ' ' + (up ? tip + 22 : tip - 22) + 'l16 ' + (up ? -22 : 22) + 'l16 ' + (up ? 22 : -22) + 'z" fill="#C8453A"/>';
    return s + "</svg>";
  }
  // A .22 rimfire cartridge cut in half, drawn in grays; only the part being asked about is colored, outlined and pointed at.
  var ROUND_AT = { "case": [120, 20], primer: [56, 12], powder: [94, 26], bullet: [186, 22] };
  function roundArt(hi) {
    var Y = "#F2C14E", O = "#C8453A";
    function f(k, base) { return hi === k ? Y : base; }
    function st(k) { return hi === k ? ' stroke="' + O + '" stroke-width="2.6"' : ' stroke="#7B858E" stroke-width="1"'; }
    var s = '<svg viewBox="0 0 220 86" width="220" height="86" role="img" aria-label="A .22 rimfire cartridge cut in half, with one part colored yellow"><rect width="220" height="86" rx="6" fill="#F4F6F8"/><g transform="translate(0 20)">';
    s += '<path d="M60 20h96v24H60z" fill="' + f("case", "#C3CAD0") + '"' + st("case") + '/><rect x="50" y="14" width="12" height="36" rx="2" fill="' + f("case", "#C3CAD0") + '"' + st("case") + '/>';
    s += '<rect x="64" y="24" width="90" height="16" fill="#F4F6F8" stroke="#AEB6BD" stroke-width=".8"/>';
    s += '<path d="M52 16h6v8h-6zM52 40h6v8h-6z" fill="' + f("primer", "#8C969F") + '"' + (hi === "primer" ? ' stroke="' + O + '" stroke-width="2"' : "") + "/>";
    if (hi === "powder") s += '<rect x="65" y="25" width="56" height="14" rx="2" fill="' + Y + '" stroke="' + O + '" stroke-width="2.6"/>';
    var g = ""; for (var i = 0; i < 14; i++) g += '<circle cx="' + (69 + (i * 17) % 50) + '" cy="' + (28 + (i * 5) % 9) + '" r="1.6"/>';
    s += '<g fill="' + (hi === "powder" ? "#1B1F1D" : "#8C969F") + '">' + g + "</g>";
    s += '<path d="M124 24h32v16h-32zM156 20h14q26 0 34 12q-8 12-34 12h-14z" fill="' + f("bullet", "#B0B8BF") + '"' + st("bullet") + "/></g>";
    var p = ROUND_AT[hi];
    if (p) s += '<path d="M' + p[0] + " 2V" + (p[1] + 20 - 4) + '" stroke="' + O + '" stroke-width="3"/><path d="M' + (p[0] - 6) + " " + (p[1] + 20 - 10) + "l6 8l6 -8z" + '" fill="' + O + '"/>';
    return s + "</svg>";
  }
  SS.add("rs-parts", SS.match({
    title: "Stock, action, barrel", intro: "In the rifle pictures, the red arrow points at one part, colored yellow. The last four show a .22 rimfire cartridge cut in half. Match each yellow part to its job.", left: "Part", right: "What it does", take: 7,
    pairs: [
      [rifleArt("stock"), "Holds the rifle together; you hold it", "The stock rests against your shoulder and cheek."],
      [rifleArt("action"), "Loads, fires and unloads", "The action holds the bolt, the trigger and the safety."],
      [rifleArt("barrel"), "Guides the bullet out", "Spiral grooves called rifling spin the bullet so it flies straight."],
      [roundArt("case"), "Holds the parts together", "The case is usually brass."],
      [roundArt("primer"), "Sparks when it's struck", "In a rimfire round, the primer is inside the rim. In a centerfire round, it's a cup in the middle."],
      [roundArt("powder"), "Burns into gas", "The gas pressure is what pushes the bullet."],
      [roundArt("bullet"), "The part that flies", "Only the bullet leaves the barrel. The case stays behind."]
    ]
  }));

  // ---------- five fundamentals ----------
  SS.add("rs-five", SS.sequence({
    title: "One good shot", intro: "The five fundamentals, in the order they happen in a single shot.",
    steps: [
      { t: "Aiming", why: "Front sight centered in the rear sight, then on the bullseye." },
      { t: "Breath control", why: "Breathe out and pause, for no more than about 8 to 10 seconds." },
      { t: "Hold control", why: "Keep the sights still on the center. The pamphlet calls this the most important part." },
      { t: "Trigger control", why: "Press straight back, smooth and slow, without moving the sights." },
      { t: "Follow-through", why: "Stay still after the shot and call it: where were the sights when it fired?" }
    ]
  }));

  // ---------- sight picture ----------
  /* View units: the top of the rear notch is at 0,0 and y grows downward. post: where the front post's tip sits (0,0 when
     aligned). bull: where the bullseye's center sits. Lined up, with a 6 o'clock hold, the bull sits on the post at 0,-24. */
  var PICS = [
    { kind: "open", head: "Post too high", text: "The front post is sticking up above the rear notch. Line it up, then put the bull on top of the post.", post: [0, -12], bull: [0, -36] },
    { kind: "open", head: "Off to the side", text: "The post sits over to the right in the notch, and the bull has drifted left.", post: [12, 0], bull: [-24, -24] },
    { kind: "open", head: "Low and left", text: "The post has sunk below the top of the notch and slid left. The bull is up and to the right.", post: [-8, 8], bull: [16, -48] },
    { kind: "ring", head: "Aperture sights", text: "Peep sights: look through the small rear hole and center the bull inside the front ring. Your eye centers the hole for you.", bull: [24, 16] },
    { kind: "ring", head: "Aperture, low", text: "The bull has slipped low and left in the ring.", bull: [-16, 24] }
  ];
  function picArt(t, post, bull, shot) {
    var s = '<svg viewBox="-150 -120 300 220" role="img" aria-label="Looking along the sights at a target"><rect x="-150" y="-120" width="300" height="220" fill="#DCE8D2"/>';
    s += '<g transform="translate(' + bull[0] + " " + bull[1] + ')"><rect x="-60" y="-60" width="120" height="120" fill="#F7F4EC" stroke="#C9C2AE"/><circle r="40" fill="none" stroke="#1B1F1D" stroke-width="1.5"/><circle r="22" fill="#1B1F1D"/>';
    if (shot) s += '<circle cx="' + shot[0] + '" cy="' + shot[1] + '" r="4" fill="#C8453A" stroke="#fff" stroke-width="1.5"/>';
    s += "</g>";
    if (t.kind === "open") {
      s += '<rect x="' + (post[0] - 6) + '" y="' + post[1] + '" width="12" height="140" fill="#1B1F1D"/>';
      s += '<path d="M-150 0H-14V34H14V0H150V100H-150Z" fill="#2B3238"/>';
    } else {
      s += '<path d="M-150 -120H150V100H-150ZM0 -88A88 88 0 1 0 0.1 -88Z" fill="#1B1F1D" fill-rule="evenodd" opacity=".9"/>';
      s += '<circle r="30" fill="none" stroke="#2B3238" stroke-width="7"/><path d="M-150 -2H-30M30 -2H150" stroke="#2B3238" stroke-width="3" opacity=".5"/>';
    }
    return s + "</svg>";
  }
  function picShot(t, post, bull) {
    // where the shot hits, relative to the bullseye's center: aim error, plus alignment error magnified
    var aim = t.kind === "open" ? [0, -24] : [0, 0], err = t.kind === "open" ? post : [0, 0];
    return [aim[0] - bull[0] + err[0] * 3, aim[1] - bull[1] + err[1] * 3];
  }
  function off(p, unit) {
    var r = [];
    if (p[1] < -unit) r.push("high"); if (p[1] > unit) r.push("low");
    if (p[0] > unit) r.push("right"); if (p[0] < -unit) r.push("left");
    return r.join(" and ");
  }
  SS.add("rs-picture", SS.custom({
    title: "Line up the sights", kind: "Try it", intro: "Use the arrows to line up the sights, then fire and see where the shot goes. <strong>Front sight</strong> arrows move the post in the notch. <strong>Rifle</strong> arrows move the whole rifle, so the target slides the other way.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === PICS.length) { api.finish(score, PICS.length, "<p>Alignment first: post centered, its top level with the notch. Then the picture: the bull sitting on the post, or centered in the ring. Keep your eye focused on the front sight.</p>"); return; }
        var t = PICS[n], post = (t.post || [0, 0]).slice(), bull = t.bull.slice(), tries = 0;
        var art = SS.svg(picArt(t, post, bull)); art.style.maxWidth = "360px"; art.style.margin = "0 auto";
        function draw(shot) { art.innerHTML = picArt(t, post, bull, shot); }
        function pad(label, key, fn) {
          var g = h("div", { style: "display:grid;grid-template-columns:repeat(3,auto);gap:4px;justify-content:center;margin:.4rem" });
          [["", 0, 0], ["↑", 0, -1, "up"], ["", 0, 0], ["←", -1, 0, "left"], ["", 0, 0], ["→", 1, 0, "right"], ["", 0, 0], ["↓", 0, 1, "down"], ["", 0, 0]].forEach(function (b) {
            if (!b[0]) { g.appendChild(h("span")); return; }
            g.appendChild(h("button.pl-choice", { type: "button", "data-k": key + b[3], "aria-label": label + " " + b[3], style: "min-width:3rem", onclick: function () { fn(b[1], b[2]); draw(); fb.reset(); } }, b[0]));
          });
          return h("div", { style: "text-align:center" }, h("p.pl-q", { style: "margin:.2rem 0" }, label), g);
        }
        var pads = h("div", { style: "display:flex;flex-wrap:wrap;justify-content:center;gap:1rem" });
        if (t.kind === "open") pads.appendChild(pad("Front sight", "p", function (x, y) { post[0] += x * 4; post[1] += y * 4; }));
        pads.appendChild(pad("Rifle", "r", function (x, y) { bull[0] -= x * 8; bull[1] -= y * 8; }));
        var row = h("div.pl-choices");
        var fire = SS.btn("Fire", function () {
          tries++;
          var shot = picShot(t, post, bull), d = Math.sqrt(shot[0] * shot[0] + shot[1] * shot[1]);
          draw(shot);
          var aligned = t.kind !== "open" || (!post[0] && !post[1]);
          if (aligned && d < 9) {
            if (tries === 1) score++;
            fb.say(true, t.kind === "open" ? "Post centered and level with the notch, bull sitting on top: a 6 o'clock hold. Right in the middle." : "Bull centered in the ring. Right in the middle.");
            SS.clear(row); var nb = SS.btn(n === PICS.length - 1 ? "See how you did" : "Next", function () { n++; round(); }); row.appendChild(nb); nb.focus({ preventScroll: true });
          } else {
            var why = !aligned ? "The front post isn't lined up in the notch: it's " + off(post, 0) + ", so the shot went " + off(shot, 8) + ". Fix the front sight first." :
              "The sights are lined up, but the bull isn't " + (t.kind === "open" ? "sitting on top of the post" : "centered in the ring") + ". The shot went " + off(shot, 8) + ". Move the rifle.";
            fb.say(false, why);
          }
        });
        fire.setAttribute("data-k", "fire");
        row.appendChild(fire);
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + PICS.length + ": " + t.head)); stage.appendChild(h("p", t.text));
        stage.appendChild(art); stage.appendChild(pads); stage.appendChild(row);
      }
      round();
      api._play = function () {
        for (var i = 0; i < PICS.length; i++) {
          var t = PICS[i], p = t.post || [0, 0], b = [t.bull[0], t.bull[1] + (t.kind === "open" ? 24 : 0)];
          function tap(k, times) { for (var j = 0; j < times; j++) body.querySelector('[data-k="' + k + '"]').click(); }
          tap(p[0] > 0 ? "pleft" : "pright", Math.abs(p[0]) / 4); tap(p[1] > 0 ? "pup" : "pdown", Math.abs(p[1]) / 4);
          tap(b[0] > 0 ? "rright" : "rleft", Math.abs(b[0]) / 8); tap(b[1] > 0 ? "rdown" : "rup", Math.abs(b[1]) / 8);
          body.querySelector('[data-k="fire"]').click();
          body.querySelector(".pl-choices .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) {
      assert(picShot(PICS[0], [0, -12], [0, -24])[1] < 0, "a post sticking up sends the shot high");
      assert(picShot(PICS[1], [12, 0], [0, -24])[0] > 0, "a post off to the right sends the shot right");
      api._play(); assert(SS.best("rs-picture") === 3, "perfect play earns three stars");
    }
  }));

  // ---------- on the range: breathe, hold, squeeze ----------
  /* The sights wobble. Breathing moves them up and down; breathing out and pausing calms them for about 8 seconds, then
     the wobble grows until you breathe again. Holding the trigger button squeezes it, and the shot breaks by surprise. */
  function rangeArt(aim, shots, ring) {
    var s = '<svg viewBox="-120 -120 240 240" role="img" aria-label="Looking through aperture sights at a target"><rect x="-120" y="-120" width="240" height="240" fill="#DCE8D2"/>';
    s += '<g transform="translate(' + (-aim[0]).toFixed(1) + " " + (-aim[1]).toFixed(1) + ')"><rect x="-110" y="-110" width="220" height="220" fill="#F7F4EC"/>';
    for (var r = 100; r > 0; r -= 10) s += '<circle r="' + r + '" fill="' + (r <= 40 ? "#1B1F1D" : "#F7F4EC") + '" stroke="' + (r <= 40 ? "#F7F4EC" : "#1B1F1D") + '" stroke-width="1"/>';
    shots.forEach(function (p, i) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="' + (i === shots.length - 1 ? "#E8743B" : "#9AA5AE") + '" stroke="#fff" stroke-width="1.2"/>'; });
    s += "</g>";
    if (ring) s += '<path d="M-120 -120H120V120H-120ZM0 -104A104 104 0 1 0 0.1 -104Z" fill="#1B1F1D" fill-rule="evenodd" opacity=".88"/><circle r="50" fill="none" stroke="#2B3238" stroke-width="8"/>';
    return s + "</svg>";
  }
  function ringScore(p) { var d = Math.sqrt(p[0] * p[0] + p[1] * p[1]); return Math.max(0, 10 - Math.floor(d / 10)); }
  SS.add("rs-range", SS.custom({
    title: "Five for score", kind: "Try it", intro: "Five shots at 50 feet through aperture sights. The sights never sit perfectly still. <strong>Breathe out</strong> to calm them, wait for them to settle, then <strong>press and hold Squeeze</strong>. The shot breaks on its own, a little by surprise. Hold your breath too long and the wobble comes back.",
    mount: function (body, api) {
      var shots = [], total = 0, state = "breathe", held = 0, pressure = 0, squeezing = false, t0 = Date.now(), last = t0, me = {};
      var art = SS.svg(rangeArt([0, 0], shots, true)); art.style.maxWidth = "340px"; art.style.margin = "0 auto";
      var info = h("p.pl-q", { style: "text-align:center" }), bar = h("div.pl-mbar", { role: "img", "aria-label": "Breath held" }, h("i", { style: { width: "0%" } }));
      var tbar = h("div.pl-mbar", { role: "img", "aria-label": "Trigger pressure" }, h("i", { style: { width: "0%" } }));
      var fb = SS.feedback(), row = h("div.pl-choices");
      var breathe = SS.btn("Breathe out and hold", function () {
        if (state === "breathe") { state = "hold"; held = 0; breathe.textContent = "Breathe again"; }
        else { state = "breathe"; breathe.textContent = "Breathe out and hold"; }
      });
      var sq = h("button.btn.btn-small", { type: "button", "data-k": "squeeze" }, "Squeeze (press and hold)");
      function down(e) { if (e) e.preventDefault(); if (shots.length < 5) squeezing = true; }
      function up() { squeezing = false; pressure = 0; }
      sq.addEventListener("pointerdown", down); sq.addEventListener("pointerup", up); sq.addEventListener("pointerleave", up);
      sq.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") down(e); });
      sq.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") up(); });
      row.appendChild(breathe); row.appendChild(sq);
      body.appendChild(art); body.appendChild(info);
      body.appendChild(h("div.pl-meter", h("span", "Breath held"), bar)); body.appendChild(h("div.pl-meter", h("span", "Trigger"), tbar));
      body.appendChild(row); body.appendChild(fb);
      var breakAt = 0.8 + Math.random() * 0.2;
      function wobble(now) {
        var t = (now - t0) / 1000, amp, br;
        if (state === "hold") { amp = held < 1.5 ? 22 - held * 11 : held < 8 ? 5 : Math.min(30, 5 + (held - 8) * 7); br = held < 1 ? 26 * (1 - held) : 0; }
        else { amp = 20; br = 26; }
        return [amp * (Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.9 + 1) * 0.4), amp * (Math.sin(t * 1.7 + 2) * 0.6 + Math.sin(t * 3.4) * 0.4) + br * Math.sin(t * 1.6)];
      }
      me.shoot = function (aim) {
        var p = [aim[0] + (Math.random() - 0.5) * 3, aim[1] + (Math.random() - 0.5) * 3], sc = ringScore(p);
        shots.push(p); total += sc; squeezing = false; pressure = 0; held = 0; breakAt = 0.8 + Math.random() * 0.2; me.pause = Date.now() + 1500;
        state = "breathe"; breathe.textContent = "Breathe out and hold";
        fb.say(sc >= 9 ? true : null, "Shot " + shots.length + ": " + sc + "." + (me.why ? " " + me.why : ""));
        art.innerHTML = rangeArt([0, 0], shots, false);
        if (shots.length === 5) {
          me.done = true;
          var end = function () { api.finish(total, 50, "<p>You scored " + total + " out of 50. Calm sights come from breathing out and pausing, a steady hold, and a smooth squeeze you keep pressing until the shot surprises you. On a real range, call each shot before you look.</p>"); };
          if (api.fast) end(); else setTimeout(end, 1600);
        }
      };
      (function tick() {
        if (me.done || !document.contains(art)) return;
        var now = Date.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (state === "hold") held += dt;
        if (squeezing) pressure += dt / 1.4;
        var aim = wobble(now);
        bar.firstChild.style.width = Math.min(100, held / 10 * 100) + "%"; bar.className = "pl-mbar" + (state === "hold" && held > 8 ? " low" : "");
        tbar.firstChild.style.width = Math.min(100, pressure / breakAt * 100) + "%";
        info.textContent = shots.length >= 5 ? "" : state === "breathe" ? "Breathing: the sights rise and fall." : held < 1.5 ? "Breathing out. Let the sights settle." : held < 8 ? "Steady. Squeeze now." : "Too long. Breathe again.";
        if (me.pause && now < me.pause) { setTimeout(tick, 40); return; }
        if (pressure >= breakAt) {
          me.why = state === "breathe" ? "It broke while you were breathing, so the sights were moving up and down." : held > 8 ? "You held your breath too long, and the wobble came back." : held < 1.5 ? "The sights hadn't settled yet." : "";
          me.shoot(aim);
          if (me.done) return;
        } else if (!me.done) art.innerHTML = rangeArt(aim, shots, true);
        setTimeout(tick, 40);
      })();
      api._play = function () { api.fast = true; for (var i = 0; i < 5; i++) { me.why = ""; me.shoot([0, 0]); } };
    },
    selftest: function (host, assert, api) {
      assert(ringScore([0, 0]) === 10 && ringScore([0, 95]) === 1 && ringScore([0, 120]) === 0, "ring scores count down from the center");
      api._play(); assert(SS.best("rs-range") === 3, "five centered shots earn three stars");
    }
  }));

  // ---------- on the firing line ----------
  function line(o) {
    var s = '<svg viewBox="0 0 480 220" role="img" aria-label="' + (o.d || "A rifle range firing line with shooters at benches and targets far downrange") + '"><rect width="480" height="220" fill="#DCEBF5"/><path d="M0 70H480V220H0z" fill="#B9C9A0"/><path d="M0 60h480v14H0z" fill="#8A7A5A"/>';
    [80, 200, 320, 440].forEach(function (x) { s += '<rect x="' + (x - 14) + '" y="30" width="28" height="30" fill="#fff" stroke="#4A535C"/><circle cx="' + x + '" cy="45" r="8" fill="none" stroke="#1B1F1D" stroke-width="2"/><circle cx="' + x + '" cy="45" r="3" fill="#1B1F1D"/>'; });
    s += '<path d="M0 166H480" stroke="#C8453A" stroke-width="4"/>';
    [110, 240, 370].forEach(function (x, i) { s += '<rect x="' + (x - 40) + '" y="150" width="80" height="12" fill="#8C6A48"/><path d="M' + (x + 14) + ' 152v-34" stroke="#2B3238" stroke-width="3"/><path d="M' + (x + 11) + ' 156l1 -16h5l1 16z" fill="#A0673F" stroke="#4A3523"/>' + A.doll(x, 220, A.who(i + 4, { k: 0.45, view: "back", shirt: ["#2F6B50", "#5B3A8E", "#B4531A"][i], pants: "#33404A", weight: 0 })); });
    if (o.walker) s += A.doll(300, 118, A.who(8, { k: 0.18, shirt: "#C8453A", pants: "#17406B", weight: 0 }));
    if (o.say) s += '<rect x="12" y="84" width="' + (16 + o.say.length * 8.2) + '" height="34" rx="12" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><text x="20" y="106" font-family="Arial" font-size="15" font-weight="700" fill="#1B1F1D">' + o.say + "</text>";
    return s + "</svg>";
  }
  SS.add("rs-line", SS.story({
    title: "On the firing line", intro: "One relay at a camp range, from the first command to the last. Do what a safe shooter does at each moment. A wrong pick lets you try again.",
    nodes: {
      start: { art: line({ say: "“Is the line ready?”" }), head: "Is the line ready?", text: "You're at your bench, action open. You just noticed your shooting glasses are still in your bag behind you.", choices: [
        { t: "Raise a hand and call “Not ready”", ok: true, to: "load", fb: "That's what the question is for. The range officer waits while you get your glasses." },
        { t: "Say nothing and shoot without them", fb: "Eye protection is for everyone on the line. Call “Not ready.”" },
        { t: "Pick up the rifle and turn around to reach your bag", fb: "Turning with a rifle swings the muzzle across the line. Leave the rifle and call “Not ready.”" }] },
      load: { art: line({ say: "“Load.”" }), head: "Load", text: "Glasses on. The range officer calls “Load.”", choices: [
        { t: "Load one round, muzzle downrange, finger off the trigger", ok: true, to: "fire", fb: "Load means load, nothing more. Firing waits for “Commence firing.”" },
        { t: "Load and take a quick shot to check the sights", fb: "Not until “Commence firing.” Someone could still be forward of the line." },
        { t: "Load all your rounds into the magazine at once", fb: "Load what your range officer tells you to. At most camp ranges it's one round at a time." }] },
      fire: { art: line({ say: "“Commence firing.”" }), head: "Commence firing", text: "You aim, breathe out, hold and press the trigger. Click. Nothing happens.", choices: [
        { t: "Keep it pointed downrange and wait at least 30 seconds, then raise a hand", ok: true, to: "squib", fb: "That was a misfire, or the start of a hangfire. Waiting with the muzzle downrange keeps a late shot harmless." },
        { t: "Open the bolt right away to see what's wrong", fb: "A hangfire can go off seconds late. Keep it pointed downrange and wait at least 30 seconds first." },
        { t: "Turn and show the rifle to the range officer", fb: "The muzzle stays downrange. Raise your hand and the range officer comes to you." }] },
      squib: { art: line({ say: "pop" }), head: "That didn't sound right", text: "The range officer has helped you clear the dud. A few shots later you hear a weak little pop. There's barely any kick and no new hole in the target.", choices: [
        { t: "Stop, don't fire again, and raise your hand", ok: true, to: "walker", fb: "That sounds like a squib. The bullet may be stuck in the barrel, and firing another round behind it is dangerous." },
        { t: "Fire again to push it out", fb: "Never. A second shot into a blocked barrel can burst it. Stop and raise your hand." },
        { t: "Look down the barrel from the front", fb: "Never look down the muzzle. Stop, keep it pointed downrange and raise your hand." }] },
      walker: { art: line({ walker: true }), head: "Someone downrange", text: "Your rifle has been checked and you're shooting again. A camper wanders out from the trees, between the line and the targets.", choices: [
        { t: "Call “Cease fire!” loudly", ok: true, to: "cease", fb: "Anyone who sees danger can call it, and everyone must stop at once." },
        { t: "Wave at the range officer and keep aiming", fb: "Don't wait. Call it out loud so everyone stops." },
        { t: "Aim away from them and keep shooting", fb: "Shots ricochet. Nobody shoots while anyone is downrange." }] },
      cease: { art: line({ walker: true, say: "“Cease fire!”" }), head: "Cease fire", text: "The range officer repeats “Cease fire!” Your rifle is loaded.", choices: [
        { t: "Finger off the trigger, unload, open the action and wait", ok: true, to: "end", fb: "Stop, unload, action open, rifle down pointing downrange, and wait for instructions." },
        { t: "Finish your shot, since you were already aiming", fb: "Cease fire means stop at once, even mid-shot." },
        { t: "Stand up and step back from the bench with the rifle", fb: "Leave the rifle on the bench, unloaded with its action open, still pointed downrange." }] },
      end: { end: true, win: true, text: "Every command followed, two failures handled and a cease fire called when it counted.", headline: "A safe relay." }
    }
  }));

  // ---------- sight adjustment ----------
  // Each target: where the first group lands, in clicks (x right, y up). One click moves the group one step.
  var TARGETS = [{ x: -3, y: 2 }, { x: 2, y: -3 }, { x: 0, y: 4 }, { x: -2, y: -2 }];
  var STEP = 9;
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function targetArt(groups) {
    var s = '<svg viewBox="-110 -110 220 220" role="img" aria-label="A target with shot groups on it"><rect x="-110" y="-110" width="220" height="220" fill="#F7F4EC"/>';
    for (var r = 100; r > 0; r -= 10) s += '<circle r="' + r + '" fill="' + (r <= 40 ? "#1B1F1D" : "#fff") + '" stroke="' + (r <= 40 ? "#fff" : "#1B1F1D") + '" stroke-width="1"/>';
    s += '<circle r="3" fill="#fff"/>';
    groups.forEach(function (g, i) {
      var last = i === groups.length - 1;
      g.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + (last ? "#C8453A" : "#9AA5AE") + '" stroke="' + (last ? "#fff" : "#4A535C") + '" stroke-width="1.5"' + (last ? "" : ' opacity=".7"') + "/>"; });
    });
    return s + "</svg>";
  }
  function group(cx, cy, seed) {
    var R = rnd(seed), pts = [];
    for (var i = 0; i < 5; i++) { var a = R() * 6.283, d = 3 + R() * 6; pts.push([+(cx * STEP + Math.cos(a) * d).toFixed(1), +(-cy * STEP + Math.sin(a) * d).toFixed(1)]); }
    return pts;
  }
  function sayOff(x, y) {
    var p = [];
    if (y > 0) p.push(y + " high"); if (y < 0) p.push(-y + " low");
    if (x > 0) p.push(x + " right"); if (x < 0) p.push(-x + " left");
    return p.length ? p.join(" and ") : "centered";
  }
  SS.add("rs-sight", SS.custom({
    title: "Move the group", kind: "Try it", intro: "Your group is tight, but it's not on the bullseye. Each tap moves the rear sight one click. <strong>Move the rear sight the way you want the shots to go</strong>, then fire the next group. One click moves the group one ring step on this target.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === TARGETS.length) { api.finish(score, TARGETS.length, "<p>The rule never changes: rear sight toward where you want the hits. On the range, your instructor tells you how far one click moves the shots at that distance.</p>"); return; }
        var t = TARGETS[n], at = { x: t.x, y: t.y }, adj = { x: 0, y: 0 }, fired = 0, groups = [group(at.x, at.y, n * 7 + 3)];
        var art = SS.svg(targetArt(groups)); art.style.maxWidth = "260px"; art.style.margin = "0 auto";
        var read = h("p", { style: "text-align:center;font-weight:700" }), shown = h("p", { style: "text-align:center" });
        function show() { read.textContent = "Rear sight moved: " + (adj.x || adj.y ? sayOff(adj.x, adj.y).replace("high", "up").replace("low", "down") : "not yet"); shown.textContent = "This group is " + sayOff(at.x, at.y) + "."; }
        var pad = h("div", { style: "display:grid;grid-template-columns:repeat(3,auto);gap:6px;justify-content:center" });
        function move(dx, dy) { return function () { adj.x += dx; adj.y += dy; show(); }; }
        [["", 0, 0], ["Up", 0, 1], ["", 0, 0], ["Left", -1, 0], ["Fire", 0, 0], ["Right", 1, 0], ["", 0, 0], ["Down", 0, -1], ["", 0, 0]].forEach(function (b) {
          if (!b[0]) { pad.appendChild(h("span")); return; }
          if (b[0] === "Fire") { pad.appendChild(h("button.pl-choice", { type: "button", "data-k": "fire", onclick: fire }, "Fire a group")); return; }
          pad.appendChild(h("button.pl-choice", { type: "button", "data-k": b[0], "aria-label": "Rear sight " + b[0].toLowerCase(), onclick: move(b[1], b[2]) }, b[0]));
        });
        function fire() {
          fired++; at = { x: at.x + adj.x, y: at.y + adj.y }; adj = { x: 0, y: 0 };
          groups.push(group(at.x, at.y, n * 7 + 3 + fired)); art.innerHTML = targetArt(groups); show();
          if (!at.x && !at.y) {
            if (fired === 1) score++;
            fb.say(true, fired === 1 ? "Centered on the first try." : "Centered. Next time, count the clicks before you fire, so it takes one group.");
            SS.clear(pad); var nb = SS.btn(n === TARGETS.length - 1 ? "See how you did" : "Next target", function () { n++; round(); }); pad.appendChild(nb); nb.focus({ preventScroll: true });
          } else {
            var wrong = Math.abs(at.x) > Math.abs(t.x) || Math.abs(at.y) > Math.abs(t.y);
            fb.say(false, wrong ? "The group moved the wrong way. Move the rear sight toward where you want the shots to go." : "Closer. It's still " + sayOff(at.x, at.y) + ".");
          }
        }
        stage.appendChild(h("p.pl-nodeh", "Target " + (n + 1) + " of " + TARGETS.length));
        stage.appendChild(art); stage.appendChild(shown); stage.appendChild(read); stage.appendChild(pad); show();
      }
      round();
      api._play = function () {
        for (var i = 0; i < TARGETS.length; i++) {
          var t = TARGETS[i];
          function tap(k, times) { for (var j = 0; j < times; j++) body.querySelector('[data-k="' + k + '"]').click(); }
          tap(t.x < 0 ? "Right" : "Left", Math.abs(t.x)); tap(t.y < 0 ? "Up" : "Down", Math.abs(t.y));
          body.querySelector('[data-k="fire"]').click();
          body.querySelector(".pl-stage button, .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("rs-sight") === 3, "perfect play earns three stars"); }
  }));
})();
