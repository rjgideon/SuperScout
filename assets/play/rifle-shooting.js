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
  function rifleArt(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = '<svg viewBox="0 0 220 64" width="220" height="64"><rect width="220" height="64" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M8 28L10 20Q40 18 84 22L100 24V34H160V38Q130 41 110 40Q102 50 94 49Q86 46 78 46L30 56Q14 58 9 56Z" fill="' + on("stock", "#A0673F") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<rect x="96" y="20" width="56" height="14" rx="3" fill="' + on("action", "#56616B") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<path d="M152 24h60v6h-60z" fill="' + on("barrel", "#2B3238") + '" stroke="#1B1F1D"/>';
    return s + "</svg>";
  }
  function roundArt(hi) {
    function on(k, base) { return hi === k ? "#F2C14E" : base; }
    var s = '<svg viewBox="0 0 220 64" width="220" height="64"><rect width="220" height="64" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M60 22h96v22H60z" fill="' + on("case", "#E0B451") + '" stroke="#1B1F1D" stroke-width="1.5"/><path d="M156 22h14q26 0 34 11q-8 11-34 11h-14z" fill="' + on("bullet", "#B9763F") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    s += '<rect x="52" y="18" width="8" height="30" fill="' + on("primer", "#E0B451") + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    var g = ""; for (var i = 0; i < 18; i++) g += '<circle cx="' + (68 + (i * 37) % 84) + '" cy="' + (27 + (i * 13) % 13) + '" r="2"/>';
    s += '<g fill="' + (hi === "powder" ? "#C8453A" : "#4A535C") + '">' + g + "</g>";
    return s + "</svg>";
  }
  SS.add("rs-parts", SS.match({
    title: "Stock, action, barrel", intro: "Match the yellow part to its job. The last four are the parts of a .22 rimfire cartridge.", left: "Part", right: "What it does", take: 7,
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
