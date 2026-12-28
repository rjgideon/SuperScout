// needs: art.js firstaid.js plants.js firstaid-more.js
/* Activities for the Wood Carving guide. Facts follow the Wood Carving pamphlet (2025 printing); see
   tools/badges/wood-carving.txt. */
(function () {
  "use strict";
  var h = SS.h, A = SS.art;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- spot the hazards ----------
  var sk = A.skins[3];
  function table() {
    var s = '<svg viewBox="0 0 480 300" role="img" aria-label="A carving table seen from above, with tools, blocks of wood and a paint can"><rect width="480" height="300" fill="#B98E5E"/>';
    for (var y = 20; y < 300; y += 28) s += '<path d="M0 ' + y + 'q120 5 240 0t240 0" stroke="#A47B4C" stroke-width="2" fill="none"/>';
    // whittling a stick toward the hand that holds it
    s += '<rect x="36" y="186" width="216" height="22" rx="8" fill="#E9CFA0" stroke="#B98E55" stroke-width="2"/><path d="M52 192h40M150 202h60" stroke="#D9BA86" stroke-width="2"/>';
    s += A.handAt(sk, 82, 240, 0, 0.32, { pose: "grip", flip: true });
    s += '<g transform="translate(168 197)"><path d="M0 -4L-50 1L0 5Z" fill="#C9D2DA" stroke="#4A535C" stroke-width="1.5"/><rect x="0" y="-7" width="64" height="14" rx="6" fill="#A0673F" stroke="#4A3523" stroke-width="1.5"/></g>';
    s += A.handAt(sk, 208, 242, -10, 0.32, { pose: "grip" });
    s += '<path d="M150 170H112" stroke="#C8453A" stroke-width="3" stroke-dasharray="6 5"/><path d="M106 170l11 -6v12z" fill="#C8453A"/>';
    // open pocketknife at the table edge, blade out
    s += '<g transform="translate(360 280) rotate(-4)"><rect x="-50" y="-9" width="60" height="18" rx="9" fill="#33404A" stroke="#1B1F1D" stroke-width="2"/><path d="M10 -6l50 2-48 8z" fill="#C9D2DA" stroke="#4A535C" stroke-width="2"/></g>';
    // knife prying the lid off a paint can (can seen from the side, lid levered up on the left)
    s += '<path d="M352 52V112Q392 124 432 112V52" fill="#B7BFC6" stroke="#4A535C" stroke-width="2.5"/><path d="M352 70Q392 82 432 70V98Q392 110 352 98Z" fill="#3A8FD0"/>';
    s += '<text x="392" y="94" font-family="Arial" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">PAINT</text><path d="M366 98v14" stroke="#3A8FD0" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse cx="392" cy="52" rx="40" ry="11" fill="#3A8FD0" stroke="#4A535C" stroke-width="2.5"/>';
    s += '<g transform="rotate(-24 430 50)"><ellipse cx="392" cy="44" rx="40" ry="10" fill="#9AA5AE" stroke="#4A535C" stroke-width="2.5"/><ellipse cx="392" cy="43" rx="30" ry="6" fill="none" stroke="#7F8C96" stroke-width="2"/></g>';
    s += '<path d="M368 34L328 70" stroke="#C9D2DA" stroke-width="7" stroke-linecap="round"/><path d="M368 34L328 70" stroke="#4A535C" stroke-width="1.2"/>';
    s += '<g transform="translate(328 70) rotate(-42)"><rect x="-46" y="-7" width="46" height="14" rx="6" fill="#A0673F" stroke="#4A3523" stroke-width="2"/></g>';
    s += A.handAt(sk, 306, 102, 48, 0.24, { pose: "grip" });
    s += '<path d="M352 30l-6 -8M360 26l0 -10M368 30l6 -8" stroke="#C8453A" stroke-width="2.5" stroke-linecap="round"/>';
    // rusty, chipped knife
    s += '<g transform="translate(330 222) rotate(8)"><rect x="-56" y="-8" width="52" height="16" rx="6" fill="#C8453A" stroke="#7A2A22" stroke-width="2"/><circle cx="-44" cy="0" r="2" fill="#E9EEF2"/><circle cx="-16" cy="0" r="2" fill="#E9EEF2"/>' +
      '<path d="M-4 -6H48L58 0L52 6L46 3L42 6L36 2L30 6L24 3L18 6H-4Z" fill="#B8C0C6" stroke="#4A535C" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M2 -5q6 3 12 0q4 4 10 1v5q-8 3 -14 0q-4 2 -8 -1z" fill="#B5652A" opacity=".9"/><path d="M30 -4q6 2 10 -1q2 4 6 3l-2 5q-6 0 -10 -2z" fill="#9A4E1E" opacity=".9"/><circle cx="20" cy="3" r="2" fill="#B5652A"/><circle cx="44" cy="2" r="1.6" fill="#9A4E1E"/></g>';
    // safe things: bench hook with block, sharpening stone in a cradle, strop, thumb guard, glasses
    s += '<rect x="30" y="30" width="150" height="70" fill="#C9A06A" stroke="#6A4A2A" stroke-width="2"/><rect x="30" y="30" width="12" height="70" fill="#8A5A3B"/><rect x="60" y="44" width="60" height="40" rx="4" fill="#E9CFA0" stroke="#B98E55" stroke-width="2"/>';
    s += '<rect x="220" y="40" width="80" height="34" rx="4" fill="#5E7A5A" stroke="#2F3F2D" stroke-width="2"/><rect x="230" y="46" width="60" height="22" rx="3" fill="#7F8C96"/>';
    s += '<rect x="250" y="120" width="140" height="26" rx="4" fill="#6B4A2E" stroke="#3E2A1A" stroke-width="2"/><rect x="262" y="126" width="116" height="14" fill="#8A5E3A"/>';
    s += '<ellipse cx="430" cy="180" rx="18" ry="24" fill="#E8D8B0" stroke="#8A6A3A" stroke-width="2"/>';
    s += '<g transform="translate(200 280)"><circle cx="-16" cy="0" r="11" fill="#CFE6F5" stroke="#1B1F1D" stroke-width="2.5"/><circle cx="16" cy="0" r="11" fill="#CFE6F5" stroke="#1B1F1D" stroke-width="2.5"/><path d="M-5 0h10" stroke="#1B1F1D" stroke-width="2.5"/></g>';
    return s + "</svg>";
  }
  SS.add("wc-bench", SS.spot({
    title: "What's wrong at this carving table?", intro: "Four things on this table could hurt someone. Find them, and leave the safe ones alone.", art: table(), w: 480, h: 300,
    spots: [
      { x: 120, y: 200, r: 52, ok: true, name: "Carving toward a hand", why: "The knife is being pulled along the stick straight at the hand holding it. If the blade slips or the wood gives way, it goes into that hand. Push the blade away from you, or hold the work so your hand is beside or behind the cut, never in front of it." },
      { x: 368, y: 278, r: 40, ok: true, name: "Open knife at the edge", why: "Close a folding knife the moment you put it down, and keep tools back from the edge so nothing falls onto feet or gets grabbed by the blade." },
      { x: 360, y: 64, r: 48, ok: true, name: "Knife used as a pry bar", why: "The knife is jammed under a paint can lid, levering it up. Never use a knife as a pry bar or screwdriver: the blade can snap or slip into your hand. Use a paint can opener or a flat screwdriver." },
      { x: 342, y: 224, r: 40, ok: true, name: "Rusty, chipped blade", why: "Sharp is safe, dull is dangerous. A dull, rusty edge needs force, and force makes blades slip. Sharpen it or retire it." },
      { x: 92, y: 64, r: 40, ok: false, name: "Bench hook", why: "A bench hook holds the block against its stop, so your other hand can stay well away." },
      { x: 260, y: 58, r: 30, ok: false, name: "Stone in a cradle", why: "A sharpening stone held in a cradle won't slide while you work." },
      { x: 320, y: 133, r: 32, ok: false, name: "Leather strop", why: "For the final edge, after the stone." },
      { x: 430, y: 180, r: 26, ok: false, name: "Thumb guard", why: "A leather thumb guard protects the thumb you push with in paring cuts." },
      { x: 200, y: 280, r: 24, ok: false, name: "Safety glasses", why: "Worth wearing whenever you use a mallet, or when chips fly." }
    ]
  }));

  // ---------- first aid ----------
  SS.add("wc-aid", SS.sim({ title: "Carving table medic", kind: "First aid simulation", intro: "A knife cut, a scrape and a splinter. These patients come from other places, but the care is the same at a carving table. Then practice on a real partner.", tools: SS.tools, scenes: ["kcut", "scrape", "splinter"].map(function (k) { return SS.cases[k]; }) }));

  // ---------- tools ----------
  function tool(kind, hi) {
    var s = '<svg viewBox="0 0 220 56" width="220" height="56"><rect width="220" height="56" rx="6" fill="#F4F6F8"/>';
    var blade = hi ? "#F2C14E" : "#C9D2DA";
    if (kind === "pocket") s += '<rect x="14" y="20" width="90" height="16" rx="8" fill="#8E2F2A" stroke="#1B1F1D" stroke-width="1.5"/><path d="M100 22L170 24Q176 27 168 30L134 36Q116 36 100 34Z" fill="' + blade + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (kind === "fixed") s += '<rect x="14" y="20" width="100" height="16" rx="8" fill="#A0673F" stroke="#1B1F1D" stroke-width="1.5"/><path d="M114 24H150L166 30Q160 33 150 33H114Z" fill="' + blade + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    if (kind === "v" || kind === "gouge") {
      s += '<rect x="14" y="19" width="90" height="18" rx="9" fill="#A0673F" stroke="#1B1F1D" stroke-width="1.5"/><rect x="104" y="22" width="8" height="12" fill="#C9A24A" stroke="#1B1F1D"/><path d="M112 25H156L168 22V34L156 31H112Z" fill="' + blade + '" stroke="#1B1F1D" stroke-width="1.5"/>';
      s += kind === "v" ? '<path d="M186 18l9 18 9-18" stroke="#4A535C" stroke-width="4" fill="none" stroke-linejoin="round"/>' : '<path d="M184 22q11 22 22 0" stroke="#4A535C" stroke-width="4" fill="none"/>';
    }
    if (kind === "chip") s += '<rect x="60" y="19" width="62" height="18" rx="9" fill="#A0673F" stroke="#1B1F1D" stroke-width="1.5"/><path d="M122 25H146L156 36L146 31H122Z" fill="' + blade + '" stroke="#1B1F1D" stroke-width="1.5"/>';
    return s + "</svg>";
  }
  SS.add("wc-tools", SS.match({
    title: "Which tool for the job?", intro: "Match each tool to the job it does best. The little shape next to a gouge or V-tool is its tip, seen end on.", left: "Tool", right: "Best for", take: 5,
    pairs: [
      [tool("pocket"), "Whittling a neckerchief slide", "A whittling pocketknife does most beginner carving. Its smaller blades reach tight spots."],
      [tool("fixed"), "Roughing out a big shape", "A fixed blade can't fold shut on your fingers, so it's sturdy for long shaping cuts."],
      [tool("v"), "Cutting lines for feathers and lettering", "A V-tool cuts a clean V groove in one pass."],
      [tool("gouge"), "Scooping out the bowl of a spoon", "A gouge's curved edge lifts out rounded hollows."],
      [tool("chip"), "Lifting out tiny triangles in a pattern", "A chip carving knife's short, stiff blade makes the three cuts of each chip."]
    ]
  }));

  // ---------- the cuts ----------
  function cut(kind) {
    var s = '<svg viewBox="0 0 220 90" width="220" height="90"><rect width="220" height="90" rx="6" fill="#F4F6F8"/><rect x="40" y="30" width="140" height="40" rx="4" fill="#E9CFA0" stroke="#B98E55" stroke-width="2"/>';
    var arrow = function (x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 9 * Math.cos(a - 0.5), hy = y2 - 9 * Math.sin(a - 0.5), kx = x2 - 9 * Math.cos(a + 0.5), ky = y2 - 9 * Math.sin(a + 0.5); return '<path d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + '" stroke="#C8453A" stroke-width="3"/><path d="M' + x2 + " " + y2 + "L" + hx.toFixed(1) + " " + hy.toFixed(1) + "L" + kx.toFixed(1) + " " + ky.toFixed(1) + 'z" fill="#C8453A"/>'; };
    if (kind === "pare") s += '<path d="M150 30q-20 -14 -50 -4" stroke="#B98E55" stroke-width="4" fill="none"/>' + arrow(160, 22, 96, 22) + '<text x="110" y="84" font-family="Arial" font-size="12" text-anchor="middle" fill="#4A535C">toward you, thumb below</text>';
    if (kind === "push") s += '<path d="M70 30q20 -14 50 -4" stroke="#B98E55" stroke-width="4" fill="none"/>' + arrow(60, 22, 128, 22) + '<text x="110" y="84" font-family="Arial" font-size="12" text-anchor="middle" fill="#4A535C">away, other thumb pushing the blade</text>';
    if (kind === "v") s += '<path d="M96 30L110 52L124 30" fill="#fff" stroke="#B98E55" stroke-width="2"/>' + arrow(78, 14, 104, 44) + arrow(142, 14, 116, 44);
    if (kind === "stop") s += '<path d="M110 30V54" stroke="#6A4A2A" stroke-width="3"/><path d="M60 30Q90 40 108 30" fill="#fff" stroke="#B98E55" stroke-width="2"/>' + arrow(110, 6, 110, 28);
    return s + "</svg>";
  }
  SS.add("wc-cuts", SS.match({
    title: "Name the cut", intro: "Match each picture to its cut. The red arrows show which way the blade moves.", left: "Picture", right: "Cut", take: 4,
    pairs: [
      [cut("pare"), "Paring cut", "Small cuts drawn toward you, like peeling an apple, with your thumb below the work and out of the path."],
      [cut("push"), "Push cut", "The basic cut goes away from you. In a push cut, your other thumb presses the back of the blade for control."],
      [cut("v"), "V cut", "Two angled cuts meet at the bottom and lift out a wedge."],
      [cut("stop"), "Stop cut", "A straight cut down into the wood, so the next cut stops there instead of splitting on past it."]
    ]
  }));

  // ---------- sharpening ----------
  SS.add("wc-sharp", SS.sequence({
    title: "Sharpen a knife", intro: "Put the steps in order, from a dull blade to a keen edge.",
    steps: [
      { t: "Set the stone in a cradle or clamp on the table", why: "A stone that slides is a stone that cuts you." },
      { t: "Wet it with a little oil or water", why: "It carries away the metal so the stone doesn't clog." },
      { t: "Lay the blade almost flat on the coarse side", why: "Little or no angle, the way the pamphlet shows it." },
      { t: "Push the edge forward, as if slicing a thin layer off the stone", why: "Same number of strokes on each side, fingers clear of the edge." },
      { t: "Switch to the fine side and repeat", why: "Coarse to fine. The fine grit smooths the scratches the coarse one left." },
      { t: "Strop it, pulling the blade spine first", why: "On the strop the edge trails, which takes off the tiny burr." },
      { t: "Wipe the blade clean and test it on scrap wood", why: "A sharp blade slices cleanly across the grain without crushing it." }
    ]
  }));

  // ---------- wood ----------
  SS.add("wc-wood", SS.sort({
    title: "Good first wood?", intro: "You're picking wood for your first carving in the round. Sort each piece.", take: 8,
    bins: [{ id: "yes", label: "Good for a first carving" }, { id: "no", label: "Leave it for later" }],
    cards: [
      c("A dry block of basswood", "yes", "Soft, even and straight-grained. The pamphlet's top pick for beginners."),
      c("Eastern white pine, straight grain", "yes", "Creamy, easy to cut and cheap."),
      c("Butternut", "yes", "Soft and pretty, though it tears if you overcut. A fine second choice."),
      c("A chunk of oak firewood", "no", "Oak is hard and open-grained, a tough fight for beginner tools."),
      c("A knotty board", "no", "Knots are hard and change grain direction, so the blade jumps."),
      c("A freshly cut branch, still wet inside", "no", "Green wood cuts easily, but it can crack as it dries. The pamphlet suggests seasoned, dry wood."),
      c("Walnut for a fancy box lid", "no", "Beautiful, but harder and costlier. Save it for when your cuts are sure."),
      c("A piece with wavy, twisting grain", "no", "Grain that changes direction tears out. Look for straight grain."),
      c("Black cherry", "yes", "Carves well with a fine, even texture. A little harder than basswood."),
      c("A dried-out log that's cracked through", "no", "Cracks can split open while you carve.")
    ]
  }));
})();
