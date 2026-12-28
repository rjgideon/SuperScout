// needs: art.js think.js
/* Activities for the Archery guide. Range rules and whistle commands follow Scouting America's Archery pamphlet and its
   Archery Open Shoot safety briefing; scoring follows World Archery and NFAA faces (see tools/badges/archery.txt). */
(function () {
  "use strict";
  var h = SS.h, A = SS.art;

  // ---------- the range ----------
  function range(o) {
    var s = '<svg viewBox="0 0 480 230" role="img" aria-label="' + (o.d || "An archery range: targets at the far end, the shooting line, and the waiting line behind it") + '"><rect width="480" height="230" fill="#CFE6F5"/><path d="M0 62H480V230H0z" fill="#9CC27A"/>';
    s += '<path d="M0 62H480V70H0z" fill="#7FA862"/>';
    [110, 240, 370].forEach(function (x) { s += '<path d="M' + (x - 26) + " 76h52l-6 -34h-40z" + '" fill="#D9C08A" stroke="#7A6440" stroke-width="2"/><circle cx="' + x + '" cy="58" r="13" fill="#F2C14E" stroke="#D64541" stroke-width="5"/><circle cx="' + x + '" cy="58" r="20" fill="none" stroke="#3A8FD0" stroke-width="4"/>'; });
    s += '<path d="M0 156H480" stroke="#fff" stroke-width="5"/><path d="M0 200H480" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>';
    s += '<text x="472" y="150" font-family="Arial" font-size="12" font-weight="700" text-anchor="end" fill="#1B1F1D">shooting line</text><text x="472" y="194" font-family="Arial" font-size="12" font-weight="700" text-anchor="end" fill="#1B1F1D">waiting line</text>';
    if (o.target) s += '<text x="472" y="92" font-family="Arial" font-size="12" font-weight="700" text-anchor="end" fill="#1B1F1D">targets</text>';
    if (o.dropped) s += '<path d="M218 146l40 -5" stroke="#2F6FA8" stroke-width="3"/><path d="M216 147l6 -4 1 6z" fill="#C8453A"/>';
    if (o.dog) s += '<g transform="translate(330 98)"><ellipse cx="0" cy="0" rx="20" ry="9" fill="#8A5A3B"/><circle cx="20" cy="-8" r="7" fill="#8A5A3B"/><path d="M-12 6v10M-4 6v10M6 6v10M14 6v10M-20-2q-8-6-10-12" stroke="#8A5A3B" stroke-width="4" stroke-linecap="round"/></g>';
    if (o.grass) s += '<path d="M268 110l26 -14" stroke="#2F6FA8" stroke-width="3"/><path d="M292 97l8 -2-3 7z" fill="#C8453A"/>';
    var spots = o.at === "line" ? [150, 240, 330] : o.at === "targets" ? [214, 268] : [150, 240, 330];
    var y = o.at === "line" ? 166 : o.at === "targets" ? 108 : 224, k = o.at === "targets" ? 0.3 : 0.36;
    spots.forEach(function (x, i) { s += A.doll(x, y, A.who(i + (o.at === "targets" ? 3 : 0), { k: k, shirt: ["#2F6B50", "#C8453A", "#5B3A8E", "#B4531A", "#17406B"][i + (o.at === "targets" ? 2 : 0)], pants: "#33404A", weight: 0 })); });
    if (o.blasts) {
      s += '<rect x="10" y="10" width="' + (64 + o.blasts * 22) + '" height="36" rx="18" fill="#fff" stroke="#1B1F1D" stroke-width="2"/><path d="M26 22h14q6 0 6 6t-6 6h-6q-8 0-8-6z" fill="#1B1F1D"/>';
      for (var i = 0; i < o.blasts; i++) s += '<circle cx="' + (64 + i * 22) + '" cy="28" r="7" fill="#C8453A"/>';
    }
    return s + "</svg>";
  }
  SS.add("ar-range", SS.story({
    title: "Range day", intro: "Two blasts, one, three, and the one you hope you never hear. Do what a safe archer does at each moment. A wrong pick lets you try again.",
    nodes: {
      start: { art: range({ at: "wait", blasts: 2 }), head: "Two blasts", text: "You're behind the waiting line with your bow. The range officer blows the whistle twice.", choices: [
        { t: "Walk to the shooting line and stand with my bow, arrows in the quiver", ok: true, to: "line", fb: "Two blasts means go to the line. Arrows stay in your quiver until you're told to shoot." },
        { t: "Nock an arrow while I walk up, to save time", fb: "Keep your arrows in your quiver until you're told to shoot. A nocked arrow behind the line can be loosed by accident toward people." },
        { t: "Jog to the line to get the best spot", fb: "Always walk on the range. Running near bows and arrows is how people trip into them." }] },
      line: { art: range({ at: "line" }), head: "On the line", text: "Everyone is standing on the shooting line, one foot on each side. Nobody has blown the whistle again.", choices: [
        { t: "Wait for one blast before I nock", ok: true, to: "shoot", fb: "One blast means start shooting. Until then, arrows stay in the quiver." },
        { t: "Nock now so I'm ready to go", fb: "Not until the signal to shoot. Someone may still be walking near the targets." },
        { t: "Draw the bow with no arrow, to warm up", fb: "Never draw and release with no arrow. That's a dry fire, and it can break the bow and hurt you." }] },
      shoot: { art: range({ at: "line", blasts: 1, dropped: true }), head: "One blast", text: "You're shooting. Your second arrow slips off the rest and lands about a yard in front of the line.", choices: [
        { t: "Leave it on the ground until we're told to retrieve", ok: true, to: "dog", fb: "Leave dropped arrows on the ground until you're told to retrieve them, even if you could almost reach it. Shoot your other arrows." },
        { t: "Step forward quickly and grab it", fb: "Stepping in front of the line while others shoot puts you in front of their arrows." },
        { t: "Use my bow to drag it back to me", fb: "Reaching out from the line still puts you and your bow in front of other archers. Leave it." }] },
      dog: { art: range({ at: "line", dog: true }), head: "Something on the range", text: "Two archers down from you are drawing. A dog trots out of the trees and onto the range, behind the targets.", choices: [
        { t: "Shout to alert the instructor at once", ok: true, to: "stop", fb: "If there's an emergency on the range, alert the instructor immediately. Anyone who sees danger can call for a stop." },
        { t: "Keep shooting, but aim away from the dog", fb: "Arrows skip and miss. Nobody shoots while anything alive is down range." },
        { t: "Run out and chase it away", fb: "Now there's a dog and a person down range. Stay on the line and tell the instructor." }] },
      stop: { art: range({ at: "line", blasts: 5, dog: true }), head: "Many blasts", text: "The range officer blows a long string of blasts. You're at full draw.", choices: [
        { t: "Let down slowly, arrow pointed at the target, then rack my bow and go behind the waiting line", ok: true, to: "done", fb: "Many blasts means stop shooting now. Let the string forward gently, still pointed at the target, then put your bow on the rack and step back." },
        { t: "Finish this one shot first", fb: "Stop means stop. That arrow could be the one that hits what the range officer just saw." },
        { t: "Let go of the string, so the bow isn't under strain", fb: "Letting go loosens the arrow toward whatever is down range. Let down slowly instead." }] },
      done: { art: range({ at: "line" }), head: "All clear, back to shooting", text: "The dog's owner collected it, and shooting started again. You've shot all your arrows, but others are still shooting.", choices: [
        { t: "Put my bow on the rack and wait behind the waiting line", ok: true, to: "pull", fb: "When you're done, step back and wait. Nobody goes forward until three blasts." },
        { t: "Walk up and start pulling my arrows", fb: "Others are still shooting. Wait for three blasts, the signal to retrieve." },
        { t: "Stand at the line and coach the next archer", fb: "Step back so the line is clear. You can cheer from behind the waiting line." }] },
      pull: { art: range({ at: "wait", blasts: 3 }), head: "Three blasts", text: "Everyone is done, and the range officer blows three blasts.", choices: [
        { t: "Walk to the targets, looking down for arrows in the grass", ok: true, to: "target", fb: "Three blasts means retrieve. Walk, and watch for arrows that fell short, so nobody steps on one." },
        { t: "Race my friend to the target", fb: "Always walk. An arrow sticking out of the grass at an angle can stab a running foot." }] },
      target: { art: range({ at: "targets", target: true, grass: true }), head: "At the target", text: "Your arrows are in the target, and another archer is waiting to pull theirs.", choices: [
        { t: "Stand to the side, one hand flat on the target by the arrow, and pull straight out by the shaft", ok: true, to: "grass", fb: "One archer pulls at a time while others wait about six feet back. Standing to the side keeps the nock out of your face, and pulling straight keeps the shaft from bending." },
        { t: "Stand right in front of the target and yank hard", fb: "When an arrow comes out suddenly, the nock flies back toward whoever is directly behind it. Stand to the side." },
        { t: "Pull it out with a twist toward the ground", fb: "Pulling at an angle bends aluminum and can crack carbon. Pull straight back along the line of the shaft." }] },
      grass: { art: range({ at: "targets", target: true, grass: true }), head: "One more arrow", text: "One arrow missed and slid into the grass behind the target, with just the fletching showing.", choices: [
        { t: "Pull it out forward, the way it was going", ok: true, to: "end", fb: "Drawing it on through the grass, point first, keeps the fletching from being torn off. Check it for damage before you shoot it again." },
        { t: "Yank it backward by the nock", fb: "Dragging it backward rips the vanes and can snap the nock." },
        { t: "Leave it. It's only one arrow", fb: "A lost arrow can be stepped on, or hit by a mower. Find it, or tell the range officer." }] },
      end: { end: true, win: true, text: "Bows racked, arrows counted, everyone safe. That's a good range day.", headline: "Safe all day." }
    }
  }));

  // ---------- scoring ----------
  var FACES = {
    wa: { name: "World Archery 5-color face", zones: 10, vals: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1], cols: ["#F2C14E", "#F2C14E", "#D64541", "#D64541", "#3A8FD0", "#3A8FD0", "#1B1F1D", "#1B1F1D", "#FFFFFF", "#FFFFFF"], lines: ["#1B1F1D", "#1B1F1D", "#1B1F1D", "#1B1F1D", "#1B1F1D", "#1B1F1D", "#FFFFFF", "#FFFFFF", "#1B1F1D", "#1B1F1D"] },
    field: { name: "NFAA field face", zones: 5, vals: [5, 4, 4, 3, 3], cols: ["#1B1F1D", "#FFFFFF", "#FFFFFF", "#1B1F1D", "#1B1F1D"], lines: ["#FFFFFF", "#1B1F1D", "#1B1F1D", "#FFFFFF", "#FFFFFF"] },
    blue: { name: "NFAA blue indoor face", zones: 5, vals: [5, 4, 3, 2, 1], cols: ["#FFFFFF", "#2B5FA8", "#2B5FA8", "#2B5FA8", "#2B5FA8"], lines: ["#1B1F1D", "#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFFFFF"] }
  };
  // each arrow: [zone index counted from the middle (0 = center), on its outer line?, angle in degrees]; zone 99 = a miss
  var ENDS = [
    { face: "wa", arrows: [[0, false, 40], [1, true, 200], [3, false, 300], [2, true, 120], [5, false, 250]] },
    { face: "wa", arrows: [[1, false, 80], [4, true, 330], [7, false, 160], [99, false, 220], [0, true, 10]] },
    { face: "field", arrows: [[0, false, 200], [2, true, 60], [4, false, 290], [1, false, 140], [0, true, 340]] },
    { face: "blue", arrows: [[0, false, 120], [1, false, 30], [2, true, 250], [3, false, 190], [4, false, 300]] }
  ];
  function valueOf(face, a) { return a[0] === 99 ? 0 : FACES[face].vals[a[0]]; }
  function target(face, arrows, now) {
    var F = FACES[face], R = 120, cx = 160, cy = 150, w = R / F.zones, s = '<svg viewBox="0 0 320 300" role="img" aria-label="A ' + F.name + ' with five arrows in it"><rect width="320" height="300" fill="#D9C08A"/>';
    for (var i = F.zones - 1; i >= 0; i--) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (w * (i + 1)) + '" fill="' + F.cols[i] + '" stroke="' + F.lines[i] + '" stroke-width="1.2"/>';
    if (face === "field") s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + w * 0.42 + '" fill="#FFFFFF"/>';
    arrows.forEach(function (a, j) {
      var r = a[0] === 99 ? R + 16 : a[1] ? w * (a[0] + 1) + 0.5 : w * (a[0] + 0.5), t = a[2] * Math.PI / 180, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
      if (j === now) s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="none" stroke="#F2C14E" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="13" fill="none" stroke="#1B1F1D" stroke-width="1.5"/>';
      s += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#111" stroke="#fff" stroke-width="1.5"/><text x="' + (x + 9) + '" y="' + (y - 7) + '" font-family="Arial" font-size="13" font-weight="700" fill="' + (j === now ? "#B4531A" : "#1B1F1D") + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + (j + 1) + "</text>";
    });
    return s + "</svg>";
  }
  SS.add("ar-score", SS.custom({
    title: "Score the end", kind: "Try it", intro: "Four ends of five arrows on three kinds of target. Score each arrow where it sits. An arrow that <strong>touches a line</strong> takes the higher score, and one off the face is a miss, <strong>M</strong>.",
    mount: function (body, api) {
      var e = 0, j = 0, right = 0, total = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function show() {
        SS.clear(stage);
        if (e === ENDS.length) { api.finish(right, total, "<p>Archers call out their arrows from highest to lowest, and a partner writes them down. If you're not sure whether an arrow touches the line, don't pull it. Ask a judge or your instructor, and look before anyone touches it.</p>"); return; }
        var E = ENDS[e], F = FACES[E.face], art = SS.svg(target(E.face, E.arrows, j));
        art.style.maxWidth = "320px";
        stage.appendChild(h("p.pl-nodeh", "End " + (e + 1) + " of " + ENDS.length + ": " + F.name));
        stage.appendChild(art);
        stage.appendChild(h("p.pl-q", "What does arrow " + (j + 1) + " score?"));
        var opts = (E.face === "wa" ? [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] : E.face === "field" ? [5, 4, 3] : [5, 4, 3, 2, 1]).concat([0]);
        var ch = h("div.pl-choices", opts.map(function (v) {
          return h("button.pl-choice", { type: "button", "data-v": v, onclick: function () {
            var want = valueOf(E.face, E.arrows[j]), ok = v === want, a = E.arrows[j]; total++; if (ok) right++;
            var msg = (ok ? "" : "It scores " + (want || "M") + ". ") + (a[0] === 99 ? "It's off the scoring face, so it's a miss." : a[1] ? "It touches the line, so it takes the higher score." : "It sits clearly inside the " + want + " zone.");
            j++; if (j === 5) { j = 0; e++; msg += " <strong>That end totals " + E.arrows.reduce(function (t, x) { return t + valueOf(E.face, x); }, 0) + ".</strong>"; }
            fb.say(ok, msg);
            SS.clear(ch); var nb = SS.btn(j === 0 ? (e === ENDS.length ? "See how you did" : "Next end") : "Next arrow", show); ch.appendChild(nb); nb.focus({ preventScroll: true });
          } }, v ? String(v) : "M");
        }));
        stage.appendChild(ch);
      }
      show();
      api._play = function () { ENDS.forEach(function (E) { E.arrows.forEach(function (a) { [].filter.call(body.querySelectorAll(".pl-choice"), function (b) { return +b.getAttribute("data-v") === valueOf(E.face, a); })[0].click(); body.querySelector(".pl-choices button").click(); }); }); };
      api._miss = function () { body.querySelectorAll(".pl-choice")[0].click(); };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("ar-score") === 3, "perfect scoring earns three stars"); }
  }));

  // ---------- parts of an arrow ----------
  function arrowArt(hi) {
    function on(k) { return hi === k ? "#F2C14E" : null; }
    var s = '<svg viewBox="0 0 200 60" width="200" height="60"><rect width="200" height="60" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M24 30h150" stroke="' + (on("shaft") || "#3E5F7A") + '" stroke-width="' + (hi === "shaft" ? 7 : 4) + '"/>';
    s += '<path d="M172 24l20 6-20 6z" fill="' + (on("point") || "#9AA5AE") + '" stroke="#1B1F1D"/>';
    s += '<path d="M14 26h12v8H14z" fill="' + (on("nock") || "#C9D2DA") + '" stroke="#1B1F1D"/>';
    s += '<path d="M33 31.5L34 44Q46 47 74 31.5z" fill="' + (on("fletch") || "#E8EDF1") + '" stroke="#1B1F1D"/><path d="M30 28.5L31 14Q44 11 72 28.5z" fill="' + (hi === "index" || hi === "fletch" ? "#F2C14E" : "#C8453A") + '" stroke="#1B1F1D"/>';
    s += '<path d="M82 27h24v6H82z" fill="' + (on("crest") || "#2F6FA8") + '"/>';
    return s + "</svg>";
  }
  SS.add("ar-arrow", SS.match({
    title: "Point to the parts", intro: "Match the yellow part to its name.", left: "Part", right: "Name", take: 6,
    pairs: [
      [arrowArt("nock"), "Nock", "The slotted end that snaps onto the string at the nocking point."],
      [arrowArt("index"), "Index vane", "The odd-colored vane. It points away from the bow when you nock the arrow, so the others clear the rest."],
      [arrowArt("fletch"), "Fletching", "Vanes or feathers that steady the arrow, like the feathers on a dart."],
      [arrowArt("crest"), "Crest", "Painted bands that mark whose arrow it is."],
      [arrowArt("shaft"), "Shaft", "The body: wood, aluminum, fiberglass or carbon."],
      [arrowArt("point"), "Point", "Target and field points for practice. Broadheads are for hunting only, never on a Scout range."]
    ]
  }));

  // ---------- equipment trouble ----------
  function archer(o) {
    var s = '<svg viewBox="0 0 480 210" role="img" aria-label="' + o.d + '"><rect width="480" height="210" fill="#DCEBF5"/><path d="M0 170H480V210H0z" fill="#9CC27A"/>';
    s += A.doll(150, 186, A.who(o.k, { k: 0.72, shirt: o.shirt, pants: "#33404A", weight: 0 }));
    s += '<g transform="translate(300 100)">' + o.art + "</g>";
    return s + "</svg>";
  }
  var ARM = '<rect x="-90" y="-30" width="180" height="60" rx="12" fill="#fff" stroke="#9AA5AE" stroke-width="2"/><path d="M-70 0h140" stroke="#E0AC7E" stroke-width="22" stroke-linecap="round"/><ellipse cx="10" cy="2" rx="22" ry="9" fill="#9B6BB0" opacity=".6"/><text x="0" y="-38" font-family="Arial" font-size="13" font-weight="700" text-anchor="middle" fill="#1B1F1D">inside of the forearm</text>';
  var SHORT = '<rect x="-150" y="-40" width="300" height="80" rx="12" fill="#fff" stroke="#9AA5AE" stroke-width="2"/><path d="M-130 -10h230" stroke="#3E5F7A" stroke-width="5"/><text x="-130" y="-20" font-family="Arial" font-size="13" font-weight="700" fill="#1B1F1D">arrow 26 in</text><path d="M-130 18h260" stroke="#C8453A" stroke-width="5" stroke-dasharray="10 6"/><text x="-130" y="36" font-family="Arial" font-size="13" font-weight="700" fill="#C8453A">draw 28 in</text>';
  var SHAKE = '<rect x="-90" y="-40" width="180" height="80" rx="12" fill="#fff" stroke="#9AA5AE" stroke-width="2"/><text x="0" y="-12" font-family="Arial" font-size="15" font-weight="700" text-anchor="middle" fill="#1B1F1D">Bow: 35 lb</text><text x="0" y="14" font-family="Arial" font-size="15" font-weight="700" text-anchor="middle" fill="#1B1F1D">Last week: 20 lb</text>';
  var CRACK = '<rect x="-150" y="-36" width="300" height="72" rx="12" fill="#fff" stroke="#9AA5AE" stroke-width="2"/><path d="M-130 0h260" stroke="#2B2F33" stroke-width="6"/><path d="M10 -6l8 6-6 4 8 6" stroke="#C8453A" stroke-width="2.5" fill="none"/><text x="0" y="-16" font-family="Arial" font-size="13" font-weight="700" text-anchor="middle" fill="#1B1F1D">carbon shaft</text>';
  SS.add("ar-gear", SS.detect({
    title: "The archery shed", intro: "Four archers come to you with a problem. Ask the right questions, then decide what's wrong and how to fix it.",
    cases: [
      { name: "Bruised forearm", art: archer({ d: "An archer showing a bruise on the inside of the bow arm", k: 0, shirt: "#2F6B50", art: ARM }), checks: 3, story: "“The string keeps slapping my arm. It really stings, and my arrows fly off to the left.”", clues: [
        { t: "Watch them draw", say: "The bow-arm elbow bends inward, right into the string's path.", key: true }, { t: "Are they wearing an arm guard?", say: "No. “I thought those were for experts.”", key: true }, { t: "How is the grip?", say: "A tight fist around the handle, twisting the bow.", key: true }, { t: "Which target are they on?", say: "Number four. It has a nice view of the lake." }],
        stages: [{ ask: "What's the main cause?", answers: [{ t: "The elbow is in the string's way", ok: true, why: "When the inside of the elbow faces up, the string clears it. Turn the elbow so its crease is up and down, not facing the target." }, { t: "The string is worn out", why: "A worn string can break, but it doesn't change where it travels." }, { t: "The arrows are too heavy", why: "Arrow weight doesn't move the string toward the arm." }] },
          { ask: "What do you give them today?", answers: [{ t: "An arm guard, and help rotating the elbow", ok: true, why: "The arm guard protects the forearm and keeps a loose sleeve out of the string's way. The better form fixes the cause." }, { t: "A shooting glove", why: "A glove or tab protects the fingers of the drawing hand, not the bow arm." }, { t: "A heavier bow", why: "That makes everything harder to control." }] }] },
      { name: "Short arrows", art: archer({ d: "A tall archer holding borrowed arrows", k: 2, shirt: "#C8453A", art: SHORT }), checks: 3, story: "A tall Scout borrowed a friend's arrows. “At full draw the point slides back behind the rest. Is that okay?”", clues: [
        { t: "Measure their draw length", say: "About 28 inches.", key: true }, { t: "Measure the arrows", say: "26 inches long.", key: true }, { t: "Whose arrows are they?", say: "A Scout who's a head shorter.", key: true }, { t: "What color are the vanes?", say: "Bright green. Very easy to find in the grass." }],
        stages: [{ ask: "Is it safe to shoot them?", answers: [{ t: "No. Arrows must be longer than your draw", ok: true, why: "If the point comes back past the rest, the arrow can fall inside the bow and be shot into your hand, or shatter. Use arrows a little longer than your draw length." }, { t: "Yes, if they draw slowly", why: "Speed doesn't change how far back the point comes. It still drops off the rest." }, { t: "Yes, but only at close targets", why: "The danger is at your hand, not at the target." }] },
          { ask: "How do you find a draw length quickly?", answers: [{ t: "Measure arm span in inches and divide by 2.5", ok: true, why: "Fingertip to fingertip with arms straight out, divided by 2.5, is a good starting estimate. An instructor checks it at full draw." }, { t: "Use your height in feet times 5", why: "That's not a rule anyone uses. Arm span is closer to what matters." }, { t: "Borrow arrows from someone your age", why: "Age doesn't set arm length. Measure." }] }] },
      { name: "Shaking at full draw", art: archer({ d: "An archer straining to hold a heavy bow", k: 4, shirt: "#5B3A8E", art: SHAKE }), checks: 3, story: "“I can pull it back, but I shake, my arrow creeps forward, and I let go early.”", clues: [
        { t: "What's the bow's draw weight?", say: "35 pounds at their draw length.", key: true }, { t: "What did they shoot before?", say: "A 20-pound camp bow, last week.", key: true }, { t: "Watch them draw", say: "They point the bow up at the sky to get it back, then drop it to the target.", key: true }, { t: "What did they have for lunch?", say: "Two hot dogs. One had mustard." }],
        stages: [{ ask: "What's going on?", answers: [{ t: "The draw weight is too heavy for them yet", ok: true, why: "Draw weight is how hard the bow pulls back at full draw. Too heavy, and good form falls apart. Drawing toward the sky is dangerous, too." }, { t: "They need a longer string", why: "The string length is set by the bow. Changing it doesn't make it lighter." }, { t: "They should hold longer to get stronger", why: "Holding a bow you can't control builds bad habits and sore shoulders." }] },
          { ask: "Best fix?", answers: [{ t: "Go back to a lighter bow and build up", ok: true, why: "Learn the steps on a bow you can hold steady, then move up a few pounds at a time." }, { t: "Use a mechanical release", why: "A release helps the string leave cleanly. It doesn't make the bow lighter to hold." }, { t: "Shoot faster, before the shaking starts", why: "Rushing skips steps, and that's when arrows go astray." }] }] },
      { name: "A clicking arrow", art: archer({ d: "An archer holding an arrow up to listen to it", k: 5, shirt: "#B4531A", art: CRACK }), checks: 2, story: "“This arrow clicked when I flexed it. It flies fine, though.”", clues: [
        { t: "Flex it gently near your ear", say: "A tiny crackle from the middle of the shaft.", key: true }, { t: "Look along it in the light", say: "A thin crack runs across the carbon.", key: true }, { t: "How many arrows do they have?", say: "Six, now maybe five." }],
        stages: [{ ask: "What happens to this arrow?", answers: [{ t: "Retire it and break it so nobody shoots it", ok: true, why: "A cracked shaft can explode when it's shot, and carbon splinters go into the bow hand. Snap it and throw it away." }, { t: "Tape the crack and keep using it", why: "Tape doesn't hold against the force of the shot." }, { t: "Use it for the last end only", why: "One shot is all it takes." }] }] }
    ]
  }));

  // ---------- the 11 steps ----------
  SS.add("ar-steps", SS.sequence({
    title: "The shot cycle", intro: "USA Archery's 11 steps of shooting, in order. Say each one out loud as you do it.",
    steps: [
      { t: "Stance", why: "One foot on each side of the shooting line, shoulder width apart, body sideways to the target." },
      { t: "Nock", why: "Snap the arrow onto the string under the nocking point, index vane away from the bow." },
      { t: "Hook and grip", why: "Hook the string in the first joints of three fingers. Let the bow rest in a relaxed hand." },
      { t: "Posture and alignment (set)", why: "Stand tall, shoulders down, head turned to the target." },
      { t: "Raise the bow (set-up)", why: "Lift it to the target with the arrow pointed safely down range." },
      { t: "Draw", why: "Pull straight back with the back muscles, not the arm alone." },
      { t: "Anchor", why: "Bring the string to the same spot on your face every time." },
      { t: "Transfer to hold", why: "Shift the weight from your arm to your back and hold steady." },
      { t: "Aim", why: "Look at the center, or line up the sight." },
      { t: "Release and follow-through", why: "Relax the fingers and let the string go. Hold your position until the arrow lands." },
      { t: "Feedback", why: "Think about what went right and what to change, then do it again." }
    ]
  }));

  // ---------- string a recurve ----------
  SS.add("ar-brace", SS.sequence({
    title: "String a recurve", intro: "Put these in order, then do it for real with a bow stringer and your instructor watching. Never use the step-through method, which can twist the limbs.",
    steps: [
      { t: "Slide the string's large loop down the upper limb and set the small loop in the lower limb's groove", why: "The larger loop is for the upper limb." },
      { t: "Put the stringer's big pocket over the upper limb tip and the small cup on the lower tip", why: "The pocket slides down the limb a little, so the string loop can move up." },
      { t: "Hold the grip, string side up, and stand on the stringer cord", why: "Feet about shoulder width apart, cord centered under your feet." },
      { t: "Pull up on the grip to bend the limbs", why: "Smooth and steady. The stringer takes the bend, not your knee." },
      { t: "Slide the upper loop up into the limb tip's groove", why: "Use your free hand, and keep your face away from the limb tip." },
      { t: "Ease off slowly and check both loops are seated before you let go", why: "A loop half in the groove can slip off and snap the limb toward you." },
      { t: "Check the brace height and the nocking point", why: "Your instructor shows you the right brace height for your bow." }
    ]
  }));
})();
