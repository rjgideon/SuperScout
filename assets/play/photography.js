// needs: art.js
/* Activities for the Photography guide. Exposure, depth of field, composition and the steps of an exposure follow the
   Photography pamphlet; see tools/badges/photography.txt. */
(function () {
  "use strict";
  var h = SS.h, A = SS.art;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- safety ----------
  SS.add("ph-safe", SS.sort({
    title: "Smart shot or risky shot?", intro: "Photographers get hurt watching the screen instead of the world, and photos can share more than you meant. Sort each one.", take: 10,
    bins: [{ id: "ok", label: "Smart" }, { id: "no", label: "Risky" }],
    cards: [
      c("Stepping backward to fit everyone in, while looking at the screen", "no", "Stop, look behind you, then step. Cliffs, curbs and campfires don't show on the screen."),
      c("Standing in the middle of the road for the best angle on a parade", "no", "Shoot from the curb. Drivers watch the parade too."),
      c("A wrist strap on, shooting from the canoe", "ok", "And a dry bag for the camera when you're not shooting."),
      c("Zooming in on a moose from far down the trail", "ok", "Zoom does the walking. Wild animals need lots of room."),
      c("Setting up a tripod on the summit as thunder rumbles", "no", "A tripod is a tall metal pole. Get down and indoors."),
      c("Posting a selfie in your school shirt with your street sign behind you", "no", "That tells strangers where to find you. Crop or retake it."),
      c("Turning off location tags before you share a photo", "ok", "Many phones save where a picture was taken inside the file."),
      c("Asking your friend before you post a photo of them", "ok", "It's their face. Ask before you shoot, and again before you share."),
      c("Someone you met in a game asks you to send a picture of yourself", "no", "Don't send it. Stop and tell a parent or another adult you trust."),
      c("Letting a cold camera warm up in its bag after coming inside", "ok", "Opening it straight away fogs the lens with water droplets."),
      c("Pointing the camera straight at the sun to catch the eclipse", "no", "Looking at the sun through a lens or viewfinder can blind you. Use proper solar filters, with an adult who knows how.")
    ]
  }));

  // ---------- camera simulator ----------
  var AP = ["f/2", "f/2.8", "f/4", "f/5.6", "f/8", "f/11", "f/16"];
  var SH = ["1/1000", "1/500", "1/250", "1/125", "1/60", "1/30", "1/15", "1/8"];
  var ISO = ["100", "200", "400", "800", "1600", "3200"];
  // light let in, in stops: each step wider, slower or more sensitive doubles it
  function ev(a, s, i) { return 12 + a - s - i; }
  var SHOTS = [
    { head: "Freeze the kick", text: "Sunny soccer game. You want the ball sharp as it leaves your teammate's foot.", light: 15, hand: true, move: 0.4,
      need: function (a, s) { return s <= 1 ? "" : "The kicker is a blur. A running player needs 1/500 second or faster to freeze."; }, ok: [4, 1, 0] },
    { head: "Make them pop", text: "A portrait of your friend in the shade, with a busy campsite behind them. Blur the background so your friend stands out.", light: 12, hand: true,
      need: function (a) { return a <= 1 ? "" : "The tents behind are still sharp and busy. A wide aperture, f/2.8 or f/2, makes the depth of field shallow."; }, ok: [0, 0, 0] },
    { head: "Sharp from flowers to peaks", text: "A mountain view on a sunny day, with wildflowers right in front of you. You want everything sharp, front to back.", light: 15, hand: true,
      need: function (a) { return a >= 5 ? "" : "The flowers in front are soft. A small aperture, f/11 or f/16, keeps it all sharp."; }, ok: [6, 3, 0] },
    { head: "Silky waterfall", text: "A waterfall in the shady woods. Your camera is propped steady on a rock. Make the water look smooth and silky.", light: 12, hand: false, flow: true,
      need: function (a, s) { return s >= 6 ? "" : "The water is frozen in drops. A slow shutter, 1/15 second or slower, blurs it into silk."; }, ok: [6, 6, 0] },
    { head: "Campfire, no flash", text: "Night at the campfire, holding the camera in your hands. A flash would flatten the glow, so you'll do without one.", light: 4, hand: true,
      need: function (a, s) { return s <= 4 ? "" : "Everything is smeared from your hands shaking. Hand-held, keep the shutter at 1/60 second or faster, and raise the ISO instead."; }, ok: [0, 4, 4] }
  ];
  var uid = 0;
  function picture(n, a, s, i) {
    var t = SHOTS[n], id = "ph" + (++uid), d = ev(a, s, i) - t.light, sec = Math.pow(2, s);
    var shake = t.hand && s >= 5 ? (s - 4) * 1.6 : 0, bgb = 0, fgb = 0, mb = t.move ? Math.min(14, t.move * sec) : 0, wb = t.flow ? Math.min(9, 0.25 * sec) : 0;
    if (n === 1) bgb = Math.max(0, (4 - a) * 1.3);
    if (n === 2) fgb = Math.max(0, (5 - a) * 1.1);
    if (n === 0) bgb = Math.max(0, (3 - a) * 0.6);
    function f(nm, x, y) { return x || y ? '<filter id="' + id + nm + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + x.toFixed(2) + " " + y.toFixed(2) + '"/></filter>' : ""; }
    function use(nm, x, y) { return x || y ? ' filter="url(#' + id + nm + ')"' : ""; }
    var s2 = '<svg viewBox="0 0 320 200" role="img" aria-label="' + t.head + ' through the viewfinder"><defs>' + f("bg", bgb, bgb) + f("fg", fgb, fgb) + f("mv", mb, 0) + f("wt", 0, wb) + f("sh", shake, shake * 0.6) +
      '<filter id="' + id + 'no"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="' + n + '"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.2 -0.3"/></filter><clipPath id="' + id + 'cl"><rect width="320" height="200"/></clipPath></defs><g clip-path="url(#' + id + 'cl)"><g' + use("sh", shake, shake * 0.6) + ">";
    if (n === 0) {
      s2 += '<g' + use("bg", bgb, bgb) + '><rect width="320" height="120" fill="#8CC8EE"/><path d="M0 120H320V200H0z" fill="#6FAE4E"/><path d="M0 120h320" stroke="#fff" stroke-width="2"/><path d="M220 70h80v50M220 70v50" fill="none" stroke="#fff" stroke-width="5"/><path d="M222 74l76 44M298 74l-76 44" stroke="#E9EEF2" stroke-width="1"/>';
      for (var k = 0; k < 7; k++) s2 += '<rect x="' + (12 + k * 26) + '" y="96" width="14" height="22" rx="5" fill="' + ["#C8453A", "#3A8FD0", "#F2C14E", "#2F7D5B"][k % 4] + '"/><circle cx="' + (19 + k * 26) + '" cy="90" r="6" fill="' + ["#E0AC7E", "#8D5A3B", "#F1C7A0", "#5C3A24"][k % 4] + '"/>';
      s2 += "</g><g" + use("mv", mb, 0) + ">" + A.doll(130, 190, A.who(2, { k: 0.4, shirt: "#C8453A", pants: "#1B1F1D", mood: "grin" })) + '<circle cx="168" cy="178" r="9" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><path d="M164 172l4 3 4 -3M163 182l5 -3 5 3" stroke="#1B1F1D" stroke-width="1.5" fill="none"/></g>';
    } else if (n === 1) {
      s2 += '<g' + use("bg", bgb, bgb) + '><rect width="320" height="200" fill="#7FA36B"/><rect width="320" height="80" fill="#B9D7C8"/>';
      for (var j = 0; j < 6; j++) s2 += '<path d="M' + (10 + j * 56) + ' 150l28 -46l28 46z" fill="' + ["#E8743B", "#3A8FD0", "#F2C14E"][j % 3] + '" stroke="#1B1F1D" stroke-width="2"/><path d="M' + (38 + j * 56) + ' 104v46" stroke="#1B1F1D" stroke-width="1.5"/>';
      for (j = 0; j < 9; j++) s2 += '<path d="M' + (j * 40) + ' 84l14 -40l14 40z" fill="#2F6B4A"/>';
      s2 += '</g>' + A.doll(160, 230, A.who(5, { k: 0.95, shirt: "#2F6B50", pants: "#33404A", mood: "grin" }));
    } else if (n === 2) {
      s2 += '<rect width="320" height="200" fill="#9ED0F0"/><path d="M0 120L60 50L110 100L170 30L240 110L290 60L320 90V140H0z" fill="#7C8C9E"/><path d="M150 46l20 -16l18 22l-10 -4l-10 8z" fill="#fff"/><path d="M0 130Q160 118 320 130V160H0z" fill="#5FA1C9"/><path d="M0 150Q160 140 320 152V200H0z" fill="#7FAE5A"/>';
      s2 += '<g' + use("fg", fgb, fgb) + '>';
      for (var q = 0; q < 9; q++) { var x = 14 + q * 36, y = 186 - (q % 3) * 8; s2 += '<path d="M' + x + " 200V" + (y - 10) + '" stroke="#3E7A34" stroke-width="3"/><circle cx="' + x + '" cy="' + (y - 14) + '" r="9" fill="' + ["#E8743B", "#F2C14E", "#C46BB4"][q % 3] + '"/><circle cx="' + x + '" cy="' + (y - 14) + '" r="3" fill="#7A4A16"/>'; }
      s2 += "</g>";
    } else if (n === 3) {
      s2 += '<rect width="320" height="200" fill="#4C7A52"/><path d="M110 0h100v200h-100z" fill="#5C6B66"/><path d="M0 150Q160 130 320 150V200H0z" fill="#7FB5D1"/>';
      s2 += '<g' + use("wt", 0, wb) + '>';
      for (var w = 0; w < 10; w++) s2 += '<path d="M' + (128 + w * 7) + " 10" + (wb > 2 ? "V160" : "v18m0 12v22m0 12v20m0 14v24m0 10v28") + '" stroke="' + (w % 2 ? "#E9F4FA" : "#BFE0EF") + '" stroke-width="' + (wb > 2 ? 6 : 4) + '" stroke-linecap="round"/>';
      s2 += '</g><path d="M90 170q30 -24 60 -6q30 -18 60 4q30 -14 60 6V200H90z" fill="#6E7378"/><path d="M0 60q40 -30 90 -10v150H0z" fill="#3B5E3F"/><path d="M230 40q50 -20 90 0v160H230z" fill="#3B5E3F"/>';
    } else {
      s2 += '<rect width="320" height="200" fill="#1A2233"/><path d="M0 150H320V200H0z" fill="#2A2418"/><circle cx="160" cy="160" r="70" fill="#F29A62" opacity=".25"/>';
      s2 += A.doll(96, 190, A.who(1, { k: 0.5, shirt: "#2F7D5B", pants: "#33404A", mood: "grin" })) + A.doll(226, 190, A.who(4, { k: 0.5, shirt: "#C8453A", pants: "#33404A", mood: "talk" }));
      s2 += '<path d="M140 176l40 -10M140 166l40 10" stroke="#5C3A24" stroke-width="7" stroke-linecap="round"/><path d="M146 168q14 -40 14 -56q14 24 16 56z" fill="#F2C14E"/><path d="M152 168q8 -24 8 -36q8 16 10 36z" fill="#E8743B"/>';
      for (var st = 0; st < 14; st++) s2 += '<circle cx="' + (12 + st * 23) + '" cy="' + (10 + (st * 37) % 70) + '" r="1.3" fill="#fff"/>';
    }
    s2 += "</g>";
    if (d > 0) s2 += '<rect width="320" height="200" fill="#000" opacity="' + Math.min(0.9, d * 0.3).toFixed(2) + '"/>';
    if (d < 0) s2 += '<rect width="320" height="200" fill="#fff" opacity="' + Math.min(0.9, -d * 0.3).toFixed(2) + '"/>';
    if (i) s2 += '<rect width="320" height="200" filter="url(#' + id + 'no)" opacity="' + (i * 0.09).toFixed(2) + '"/>';
    return s2 + "</g></svg>";
  }
  function meter(d) {
    if (d === 0) return "Light meter: just right";
    if (Math.abs(d) === 1) return "Light meter: 1 stop too " + (d > 0 ? "dark" : "bright") + ", close enough";
    return "Light meter: " + Math.abs(d) + " stops too " + (d > 0 ? "dark" : "bright");
  }
  function judge(n, a, s, i) {
    var t = SHOTS[n], d = ev(a, s, i) - t.light, msg = [];
    if (d >= 2) msg.push("It's too dark. Let in more light: open the aperture (a smaller f-number), slow the shutter or raise the ISO.");
    if (d <= -2) msg.push("It's washed out. Let in less light: close the aperture (a bigger f-number), speed up the shutter or lower the ISO.");
    var need = t.need(a, s, i); if (need) msg.push(need);
    return msg;
  }
  SS.add("ph-camera", SS.custom({
    title: "Set the camera", kind: "Try it", intro: "Five tough shots. Move the aperture, shutter speed and ISO and watch the viewfinder change. When the light meter is happy and the picture looks the way the shot needs, take it.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === SHOTS.length) { api.finish(score, SHOTS.length, "<p>Every setting does two jobs: it lets in light, and it changes the picture. Aperture changes depth of field, shutter speed changes motion and ISO changes grain. Try the same shots with a real camera.</p>"); return; }
        var t = SHOTS[n], a = 4, s = 3, i = 0, tries = 0;
        var art = SS.svg(picture(n, a, s, i)); art.style.maxWidth = "420px"; art.style.margin = "0 auto";
        var mt = h("p.pl-q", { "aria-live": "polite" });
        function upd() { art.innerHTML = picture(n, a, s, i); mt.textContent = meter(ev(a, s, i) - t.light); }
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + SHOTS.length + ": " + t.head)); stage.appendChild(h("p", t.text));
        stage.appendChild(art); stage.appendChild(mt);
        var sa = SS.slider("Aperture", 0, 6, 1, a, function (v) { return AP[v]; }, function (v) { a = v; upd(); });
        var ss = SS.slider("Shutter speed (seconds)", 0, 7, 1, s, function (v) { return SH[v]; }, function (v) { s = v; upd(); });
        var si = SS.slider("ISO", 0, 5, 1, i, function (v) { return ISO[v]; }, function (v) { i = v; upd(); });
        stage.appendChild(sa); stage.appendChild(ss); stage.appendChild(si);
        var row = h("div.pl-choices");
        var take = SS.btn("Take the picture", function () {
          tries++;
          var msg = judge(n, a, s, i);
          if (!msg.length) {
            if (tries === 1) score++;
            fb.say(true, "Nice shot at " + AP[a] + ", " + SH[s] + " second, ISO " + ISO[i] + "." + (i >= 4 ? " The high ISO adds some grain, which is the price of shooting by firelight." : "") + (n === 2 ? " A small aperture needs more light, which is why landscapes love bright days and tripods." : ""));
            SS.clear(row); var nb = SS.btn(n === SHOTS.length - 1 ? "See how you did" : "Next shot", function () { n++; round(); }); row.appendChild(nb); nb.focus({ preventScroll: true });
          } else fb.say(false, msg.join(" "));
        });
        take.setAttribute("data-k", "take");
        row.appendChild(take); stage.appendChild(row);
        stage.set = function (x, y, z) { a = x; s = y; i = z; sa.set(x); ss.set(y); si.set(z); upd(); };
        upd();
      }
      round();
      api._play = function () {
        for (var k = 0; k < SHOTS.length; k++) {
          stage.set.apply(null, SHOTS[k].ok);
          body.querySelector('[data-k="take"]').click();
          body.querySelector(".pl-choices .btn").click();
        }
      };
    },
    selftest: function (host, assert, api) {
      var bad = SHOTS.filter(function (t, k) { return judge(k, t.ok[0], t.ok[1], t.ok[2]).length; });
      assert(!bad.length, "every listed setting makes a good picture");
      assert(judge(0, 4, 3, 0).length, "1/125 second doesn't freeze the kick");
      assert(judge(4, 0, 6, 2).length, "1/15 second hand-held is too shaky");
      assert(judge(2, 0, 0, 0).length, "f/2 doesn't keep the flowers sharp");
      api._play(); assert(SS.best("ph-camera") === 3, "perfect play earns three stars");
    }
  }));

  // ---------- composition ----------
  function thumb(k) {
    var s = '<svg viewBox="0 0 160 100" width="160" height="100"><rect width="160" height="100" rx="4" fill="#9ED0F0"/>';
    if (k === "thirds") s += '<path d="M0 66H160V100H0z" fill="#7FAE5A"/><path d="M53 0V100M107 0V100M0 33H160M0 66H160" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/><path d="M107 66v-22" stroke="#6E4A2A" stroke-width="4"/><circle cx="107" cy="38" r="14" fill="#2F7D5B"/>';
    if (k === "lines") s += '<path d="M0 50H160V100H0z" fill="#7FAE5A"/><path d="M40 100L76 50H84L120 100z" fill="#C9B48A"/><path d="M76 50l4 -14l4 14z" fill="#C8453A"/>';
    if (k === "frame") s += '<path d="M0 70H160V100H0z" fill="#7FAE5A"/><path d="M60 70l20 -30l20 30z" fill="#E8743B" stroke="#1B1F1D"/><path d="M0 0h160v18Q120 10 80 16Q40 10 0 18z" fill="#2F6B4A"/><path d="M0 0h18v100H0zM142 0h18v100h-18z" fill="#6E4A2A"/>';
    if (k === "depth") s += '<path d="M0 40L40 20L80 40L120 15L160 40V60H0z" fill="#9AA8B6"/><path d="M0 60H160V100H0z" fill="#7FAE5A"/><path d="M70 60v-12" stroke="#6E4A2A" stroke-width="2"/><circle cx="70" cy="45" r="6" fill="#2F7D5B"/><circle cx="24" cy="86" r="12" fill="#F2C14E"/><circle cx="24" cy="86" r="4" fill="#7A4A16"/><path d="M24 100v-4" stroke="#3E7A34" stroke-width="3"/>';
    if (k === "low") s += '<path d="M0 86H160V100H0z" fill="#7FAE5A"/><path d="M60 86L74 6H86L100 86z" fill="#B0BCC6" stroke="#5E6B75" stroke-width="2"/><path d="M80 6v-6" stroke="#5E6B75" stroke-width="2"/>';
    if (k === "high") s += '<rect width="160" height="100" fill="#7FAE5A"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (x) { return '<circle cx="' + (14 + x * 19) + '" cy="' + (24 + (x % 2) * 30) + '" r="8" fill="' + ["#E8743B", "#3A8FD0"][x % 2] + '"/><circle cx="' + (14 + x * 19) + '" cy="' + (24 + (x % 2) * 30) + '" r="3" fill="#E0AC7E"/>'; }).join("") + '<path d="M0 80h160" stroke="#fff" stroke-width="3"/>';
    if (k === "tele") s += '<path d="M0 50H160V100H0z" fill="#7FAE5A"/>' + [0, 1, 2, 3].map(function (x) { return '<rect x="' + (30 + x * 8) + '" y="' + (30 + x * 6) + '" width="70" height="40" fill="' + ["#B0BCC6", "#C9D2DA", "#9AA8B6", "#D9DEE2"][x] + '" stroke="#5E6B75"/>'; }).join("");
    return s + "</svg>";
  }
  SS.add("ph-comp", SS.match({
    title: "Name the technique", intro: "Each little picture uses one composition trick or angle. Match it to its name.", left: "Picture", right: "Technique", take: 6,
    pairs: [
      [thumb("thirds"), "Rule of thirds", "The tree sits where two of the third lines cross, and the horizon on a third line, not the middle."],
      [thumb("lines"), "Leading lines", "The trail's edges pull your eye straight to the tent."],
      [thumb("frame"), "Framing", "Branches and trunks make a frame around the tent."],
      [thumb("depth"), "Depth", "A flower close by, a tree in the middle, mountains far away."],
      [thumb("low"), "Low angle", "Shot from the ground looking up, the tower looks tall and powerful."],
      [thumb("high"), "High angle", "Shot from above, the Scouts become a pattern."],
      [thumb("tele"), "Telephoto (zoom)", "A long lens squeezes distance, so the buildings look stacked together."]
    ]
  }));

  // ---------- how an exposure is made ----------
  SS.add("ph-click", SS.sequence({
    title: "Inside the click", intro: "You press the button. Put what happens inside the camera in order.",
    steps: [
      { t: "You press the shutter button halfway", why: "The camera focuses and measures the light." },
      { t: "You press it the rest of the way", why: "That starts the exposure." },
      { t: "The aperture closes down to its setting", why: "Until now it was wide open, so you could see clearly." },
      { t: "The shutter opens", why: "For as long as the shutter speed says." },
      { t: "Light through the lens forms an image on the sensor", why: "Millions of pixels record how much light hits each one." },
      { t: "The shutter closes", why: "The exposure is over." },
      { t: "The camera processes and saves the picture", why: "And the sensor resets, ready for the next shot." }
    ]
  }));

  // ---------- crop it ----------
  function scene(k) {
    var s = '<rect width="300" height="180" fill="#9ED0F0"/>';
    if (k === 0) s += '<path d="M0 120H300V180H0z" fill="#7FAE5A"/><path d="M0 120h300" stroke="#5E9B49"/><rect x="250" y="96" width="22" height="30" rx="2" fill="#4A535C"/><path d="M248 96h26" stroke="#33404A" stroke-width="4"/>' + A.doll(150, 172, A.who(3, { k: 0.5, shirt: "#3A8FD0", pants: "#33404A", mood: "grin" })) + '<path d="M0 0h50v30H0z" fill="#E9EEF2"/>';
    if (k === 1) s += '<g transform="rotate(5 150 90)"><path d="M-20 100H320V200H-20z" fill="#5FA1C9"/><path d="M-20 100L40 60L90 90L150 40L210 90L260 60L320 90V100z" fill="#7C8C9E"/></g><path d="M60 140l18 -10l18 10z" fill="#E8743B"/>';
    if (k === 2) s += '<path d="M0 120H300V180H0z" fill="#7FAE5A"/>' + A.doll(80, 172, A.who(0, { k: 0.5, shirt: "#C8453A", pants: "#33404A", mood: "grin" })) + A.doll(122, 172, A.who(4, { k: 0.5, shirt: "#2F7D5B", pants: "#33404A", mood: "talk" })) + '<path d="M180 120h120v60H180z" fill="#C9B48A"/><path d="M190 160h100" stroke="#8C6A48" stroke-width="3"/>';
    return s;
  }
  var CROPS = [
    { head: "The trash can", text: "A great shot of your friend, but a trash can and a white glare crept into the edges.", ok: 1,
      opts: [[0, 0, 300, 180, "Keep it all", "The trash can still pulls the eye away from your friend."], [70, 40, 160, 140, "Crop in around your friend", "Gone are the can and the glare. Your friend fills the frame."], [180, 60, 120, 120, "Crop the right side", "Now it's mostly a trash can, with half a person."]] },
    { head: "Tilted lake", text: "The horizon tilts, so the lake looks like it's draining off the edge.", ok: 2,
      opts: [[0, 0, 300, 180, "Leave it", "A tilted horizon is the first thing people notice."], [0, 60, 300, 120, "Crop off the sky", "It's still tilted, just smaller."], [20, 12, 260, 156, "Straighten, then crop the edges", "Editors rotate the picture level, then trim the corners that would show."]] },
    { head: "Lots of empty ground", text: "Two friends talking, but they're squeezed to the left with empty ground beside them.", ok: 0,
      opts: [[40, 40, 140, 140, "Crop around the friends", "They fill the frame, with a little room on the side they face."], [150, 30, 150, 150, "Crop the right side", "That keeps the empty ground and loses your friends."], [0, 0, 300, 180, "Keep it all", "Half the picture is ground that says nothing."]] }
  ];
  SS.add("ph-crop", SS.custom({
    title: "Crop it", kind: "Try it", intro: "Three photos with problems at the edges. Pick the crop that fixes each one. The bright box shows what you'd keep.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function art(k, box) {
        var s = '<svg viewBox="0 0 300 180" role="img" aria-label="A photo to crop">' + (k === 1 && box && box[4].indexOf("Straighten") === 0 ? '<g transform="rotate(-5 150 90)">' + scene(k) + "</g>" : scene(k));
        if (box && box[2] < 300) s += '<path d="M0 0H300V180H0zM' + box[0] + " " + box[1] + "v" + box[3] + "h" + box[2] + "v-" + box[3] + 'z" fill="#000" opacity=".55" fill-rule="evenodd"/><rect x="' + box[0] + '" y="' + box[1] + '" width="' + box[2] + '" height="' + box[3] + '" fill="none" stroke="#F2C14E" stroke-width="3"/>';
        return s + "</svg>";
      }
      function round() {
        SS.clear(stage); fb.reset();
        if (n === CROPS.length) { api.finish(score, CROPS.length, "<p>Cropping takes away what doesn't help the picture. If you crop a lot, next time step closer before you shoot.</p>"); return; }
        var t = CROPS[n], tries = 0, pic = SS.svg(art(n, null)), ch = h("div.pl-choices");
        pic.style.maxWidth = "420px"; pic.style.margin = "0 auto";
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + CROPS.length + ": " + t.head)); stage.appendChild(h("p", t.text)); stage.appendChild(pic); stage.appendChild(ch);
        t.opts.forEach(function (o, k) {
          ch.appendChild(h("button.pl-choice", { type: "button", "data-k": "c" + k, onclick: function () {
            tries++; pic.innerHTML = art(n, o);
            if (k === t.ok) {
              if (tries === 1) score++;
              fb.say(true, o[5]); SS.clear(ch); var nb = SS.btn(n === CROPS.length - 1 ? "See how you did" : "Next photo", function () { n++; round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true });
            } else fb.say(false, o[5] + " Try another crop.");
          } }, o[4]));
        });
      }
      round();
      api._play = function () { for (var k = 0; k < CROPS.length; k++) { body.querySelector('[data-k="c' + CROPS[k].ok + '"]').click(); body.querySelector(".pl-choices .btn").click(); } };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("ph-crop") === 3, "perfect play earns three stars"); }
  }));

  // ---------- photo story ----------
  SS.add("ph-story", SS.sequence({
    title: "Order the story", intro: "You photographed your troop's canoe trip. Put seven of your pictures in story order, from start to finish.",
    steps: [
      { t: "Wide shot of the lake at dawn, canoes on the shore", why: "An opening shot sets the scene: where and when." },
      { t: "Close-up of hands loading dry bags into a canoe", why: "Details show the work of getting ready." },
      { t: "Two Scouts carrying a canoe to the water", why: "Interaction: people doing something together." },
      { t: "The first canoe pushing off", why: "The journey starts." },
      { t: "Waves splashing over a bow in the wind", why: "The peak moment, when it got exciting." },
      { t: "Canoes pulled up on the far beach", why: "They made it." },
      { t: "Paddles leaning against a tree at sunset", why: "A quiet closing shot ends the story." }
    ]
  }));
})();
