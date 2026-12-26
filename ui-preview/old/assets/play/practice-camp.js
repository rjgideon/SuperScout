// needs: art.js practice.js
/* Rehearsals for rank skills: flag, knife, saw and ax, stove, water rescue, bandages, moving someone, finding north */
(function () {
  "use strict";
  var h = SS.h, S = SS.part, sv = SS.scene, cap = SS.caption, A = SS.art, K = A.skins;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  function face(x, y, r, i, o) { return A.face(x, y, r, Object.assign({}, A.who ? A.who(i) : { skin: K[i % 6] }, o || {})); }
  function skin(i) { return (A.who ? A.who(i).skin : 0) || K[i % 6]; }
  function line(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + A.dark(col) + '" stroke-width="' + (w + 5) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }

  // ---------- flag ----------
  function flag(x, y, w, hh, rows) {
    var s = '<g transform="translate(' + x + " " + y + ')">', r = rows || 13, sh = hh / r, i, j;
    for (i = 0; i < r; i++) s += '<rect y="' + i * sh + '" width="' + w + '" height="' + (sh + 0.3) + '" fill="' + (i % 2 ? "#fff" : "#B22234") + '"/>';
    s += '<rect width="' + w * 0.4 + '" height="' + hh * 7 / 13 + '" fill="#2C3E73"/>';
    for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) s += '<circle cx="' + (w * 0.4 * (j + 0.5) / 6) + '" cy="' + (hh * 7 / 13 * (i + 0.5) / 5) + '" r="' + Math.max(1.3, w / 150) + '" fill="#fff"/>';
    return s + '<rect width="' + w + '" height="' + hh + '" fill="none" stroke="#33404A" stroke-width="2"/></g>';
  }
  function stars(x, y, w, hh, n, m) { var s = "", i, j; for (i = 0; i < n; i++) for (j = 0; j < m; j++) s += '<circle cx="' + (x + w * (j + 0.5) / m) + '" cy="' + (y + hh * (i + 0.5) / n) + '" r="2" fill="#fff"/>'; return s; }
  function pole(at, mode) {
    var y = at === "top" ? 34 : at === "half" ? 104 : at === "mid" ? 80 : 168;
    return '<rect width="360" height="280" fill="#CDE7F5"/><path d="M0 236h360v44H0z" fill="#8FBB74"/><path d="M150 26V240" stroke="#5B6770" stroke-width="9"/><circle cx="150" cy="22" r="8" fill="#F2B632"/><path d="M158 30V214" stroke="#fff" stroke-width="2.5"/><path d="M144 206h22" stroke="#33404A" stroke-width="6"/>' + (at ? flag(160, y, 120, 64) : "") + (mode || "");
  }
  function raise(n) { return sv(pole([null, "low", "mid", "top", "top"][n]) + (n >= 4 ? '<path d="M146 198l20 14M166 198l-20 14" stroke="#B4531A" stroke-width="4"/>' : "") + cap(["Rope checked, flag still folded", "Clipped on, stars at the top", "Up briskly", "All the way to the top", "Rope tied off on the cleat"][n])); }
  function lower(n) { return sv(pole(["half", "top", "mid", null][n]) + (n === 3 ? '<g transform="translate(196 176)"><path d="M0 40L34-6 68 40z" fill="#2C3E73" stroke="#1B2850" stroke-width="3"/>' + stars(18, 12, 34, 26, 3, 4) + "</g>" : "") + cap(["The flag is at half-staff", "First, back up to the top", "Then down slowly", "Caught, folded, and never on the ground"][n])); }
  function fold(n) {
    var s = '<rect width="360" height="280" fill="#EAF1E4"/>', i;
    if (n === 0) s += flag(40, 50, 280, 150);
    if (n === 1) { s += '<rect x="40" y="86" width="280" height="75" fill="#fff"/>'; for (i = 0; i < 6; i++) s += '<rect x="40" y="' + (86 + i * 12.5) + '" width="280" height="12.6" fill="' + (i % 2 ? "#fff" : "#B22234") + '"/>'; s += '<rect x="40" y="86" width="280" height="75" fill="none" stroke="#33404A" stroke-width="2"/>'; }
    if (n === 2) { s += '<rect x="40" y="104" width="280" height="40" fill="#fff"/>'; for (i = 0; i < 4; i++) s += '<rect x="152" y="' + (104 + i * 10) + '" width="168" height="10.1" fill="' + (i % 2 ? "#fff" : "#B22234") + '"/>'; s += '<rect x="40" y="104" width="112" height="40" fill="#2C3E73"/>' + stars(42, 106, 108, 36, 3, 9) + '<rect x="40" y="104" width="280" height="40" fill="none" stroke="#33404A" stroke-width="2"/>'; }
    if (n === 3 || n === 4) { var e = n === 3 ? 280 : 200; s += '<rect x="40" y="104" width="' + (e - 40) + '" height="40" fill="#fff"/>'; for (i = 0; i < 4; i++) s += '<rect x="152" y="' + (104 + i * 10) + '" width="' + (e - 152) + '" height="10.1" fill="' + (i % 2 ? "#fff" : "#B22234") + '"/>'; s += '<rect x="40" y="104" width="112" height="40" fill="#2C3E73"/>' + stars(42, 106, 108, 36, 3, 9) + '<rect x="40" y="104" width="' + (e - 40) + '" height="40" fill="none" stroke="#33404A" stroke-width="2"/><path d="M' + e + " 104L" + (e + (n === 3 ? 40 : 0)) + " 104L" + e + ' 144z" fill="#D8434F" stroke="#33404A" stroke-width="2"/>' + (n === 4 ? '<path d="M200 104l-40 40h40z" fill="#C93A48" stroke="#33404A" stroke-width="2"/>' : ""); }
    if (n === 5) s += '<path d="M90 196L180 66l90 130z" fill="#2C3E73" stroke="#1B2850" stroke-width="4" stroke-linejoin="round"/>' + stars(152, 116, 56, 20, 1, 3) + stars(136, 136, 88, 22, 1, 5) + stars(118, 162, 124, 24, 1, 7);
    return sv(s + cap(["Two people, waist high, pulled flat", "Lower stripes folded up over the blue", "In half again: blue on the outside", "First triangle, from the striped end", "Triangle after triangle, toward the blue", "Only blue and stars, tucked in"][n]));
  }
  SS.add("p-flag", SS.rehearse({ title: "Color guard rehearsal", kind: "Rehearsal", intro: "Raise it, lower it and fold it, one step at a time. Then do it with a partner and a real flag.", parts: [
    S("Raise it", "It’s morning, and the flag is still folded in your partner’s arms.", raise, [
      ["Your partner holds the flag. What do you do?", "Clip it to the rope, with the stars at the top", "Your partner keeps it off the ground while you clip the top corner, then the bottom.", [["Lay it on the grass so you can find the corners", "The flag shouldn’t touch the ground. Your partner holds it."], ["Clip it on with the stars at the bottom", "Upside down is a signal for dire distress."]], 1],
      ["Clipped on. How do you raise it?", "Briskly, hand over hand", "Everyone else salutes or places a hand over the heart while it goes up.", [["Slowly and solemnly", "Slow is for bringing it down."], ["In quick jerks", "Smooth and quick. Keep the rope snug."]], 3],
      ["It’s at the top. Now?", "Tie the rope off on the cleat, step back and salute", "Wrap the rope in figure eights around the cleat so it can’t slip.", [["Let go of the rope and salute", "The flag would slide right down."], ["Tie a square knot around the pole", "Use the cleat, so the next person can undo it."]], 4]
    ], ["Raise a real flag with a partner", "Do it again and call out each step", "Do both jobs: the one who raises it and the one who holds it"]),
    S("Lower it", "Today the flag has been at half-staff. It’s time to take it down.", lower, [
      ["What’s the first move?", "Raise it to the top for a moment", "It goes to the top first, both when you set half-staff and when you take it down.", [["Bring it straight down", "From half-staff it goes back to the top first."], ["Unclip it", "It’s still up there!"]], 1],
      ["Now bring it down.", "Slowly, with ceremony", "Up briskly, down slowly.", [["As fast as you can", "That’s how it goes up."], ["Halfway, then rest", "One smooth, slow trip."]], 2],
      ["It’s within reach.", "Your partner gathers it in their arms, then you unclip it", "Nothing touches the ground. Now fold it.", [["Unclip it and let it drop", "Someone has to be holding it first."], ["Let it settle on the grass, then pick it up", "Catch it before it gets there."]], 3]
    ], ["Lower a real flag with a partner without it touching the ground", "Do it once from half-staff", "Explain to someone why it goes back to the top first"]),
    S("Fold it", "You hold one end. Your partner holds the other.", fold, [
      ["First fold?", "Fold the lower striped half up over the blue", "In half the long way, waist high and pulled tight.", [["Fold the stars over the stripes, end to end", "Fold the long way first, not end to end."], ["Start the triangles right away", "It has to be a long, narrow strip first."]], 1],
      ["And the second fold?", "In half the long way again, so the blue is on the outside", "The folded edge meets the open edge.", [["In half again, so the blue is hidden inside", "The blue should show on the outside."], ["Roll it up", "Never rolled. It’s folded in triangles."]], 2],
      ["Where do the triangles start?", "At the striped end", "Bring the corner of the folded edge over to meet the open edge.", [["At the blue end", "Then you’d finish with stripes on the outside."], ["In the middle", "Start at an end and work along."]], 3],
      ["Keep going. How?", "Turn the triangle over and over along the strip", "The person with the stars holds steady while the other one folds toward them.", [["Fold the other end to match", "Only one end moves."], ["Make one big triangle", "Lots of small, tight ones."]], 4],
      ["You’re at the blue. Finish.", "Tuck the last flap into the fold, with no red showing", "You’re left with a blue triangle covered in stars.", [["Pin it shut", "It tucks into itself."], ["Leave the last flap loose", "Tuck it in, or the whole thing opens."]], 5]
    ], ["Fold a real flag with a partner, slowly", "Trade ends and fold it again", "Fold it so no red or white shows, while you explain each step"])
  ] }));

  // ---------- knife, saw and ax ----------
  function blade(x, y, r, s) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + (s || 1) + ')"><path d="M0-9h74q22 2 34 18H0z" fill="#C9D2D8" stroke="#33404A" stroke-width="3"/><rect x="-92" y="-13" width="94" height="28" rx="11" fill="#B22234" stroke="#33404A" stroke-width="3"/></g>'; }
  function knife(n) { return sv((n === 0 ? '<g transform="translate(190 120)"><rect x="-60" y="-16" width="120" height="32" rx="13" fill="#B22234" stroke="#33404A" stroke-width="3"/><path d="M-46-14h88" stroke="#C9D2D8" stroke-width="6"/></g><circle cx="190" cy="120" r="104" fill="none" stroke="#1E7145" stroke-width="4" stroke-dasharray="10 9"/>' : n === 1 ? '<path d="M150 60L300 190" stroke="#8A5A3B" stroke-width="26" stroke-linecap="round"/>' + blade(164, 142, -18) + '<path d="M230 84l50 40m0 0l-4-20m4 20l-20-2" stroke="#1E7145" stroke-width="6" fill="none"/>' : '<g transform="translate(180 120)"><rect x="-60" y="-16" width="120" height="32" rx="13" fill="#B22234" stroke="#33404A" stroke-width="3"/><path d="M-46-14h88" stroke="#C9D2D8" stroke-width="6"/></g><path d="M260 120h50m0 0l-16-12m16 12l-16 12" stroke="#1E7145" stroke-width="6" fill="none"/>') + cap(["Knife closed, circle clear", "Cut away from yourself", "Closed before you pass it"][n])); }
  function stone(n) { return sv('<rect x="60" y="150" width="240" height="44" rx="6" fill="#8E969C" stroke="#4A5258" stroke-width="4"/>' + (n === 0 ? "" : n === 1 ? blade(150, 124, 12) + '<path d="M286 146q-14-18-30-20" stroke="#B4531A" stroke-width="4" fill="none"/><text x="276" y="112" text-anchor="middle" font-family="Arial" font-size="17" font-weight="700" fill="#B4531A">low angle</text>' : n === 2 ? blade(160, 124, 12) + '<path d="M90 90h170m0 0l-18-12m18 12l-18 12" stroke="#1E7145" stroke-width="6" fill="none"/>' : '<g transform="translate(0 6)">' + blade(160, 98, 0, 1.1) + '</g><path d="M190 60l6-22M214 62l14-18M168 62l-8-20" stroke="#F2B632" stroke-width="5"/>') + cap(["A sharpening stone, held steady", "Edge down, back raised a little", "Slice along the stone, then flip", "Wiped and checked: no shiny spots"][n])); }
  function saw(n) { return sv('<path d="M40 176H320" stroke="#5E3F28" stroke-width="42" stroke-linecap="round"/><path d="M40 176H320" stroke="#A9714B" stroke-width="36" stroke-linecap="round"/><path d="M70 220l20-26M110 194l-20 40M290 220l-20-26M250 194l20 40" stroke="#6B4A2A" stroke-width="12"/>' + (n === 0 ? "" : '<g transform="translate(' + (n === 1 ? 160 : 190) + ' 136)"><path d="M-90 0Q-90-70 0-74T90 0" fill="none" stroke="#C8453A" stroke-width="11"/><path d="M-94 0h188l-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8-6 8-6-8" fill="#C9D2D8" stroke="#33404A" stroke-width="2"/></g>') + (n === 2 ? '<path d="M110 40h150m0 0l-14-10m14 10l-14 10M110 40l14-10M110 40l14 10" stroke="#1E7145" stroke-width="5" fill="none"/>' : n === 3 ? '<rect x="96" y="128" width="190" height="22" rx="8" fill="#2F6FA8" stroke="#17406B" stroke-width="3"/>' : "") + cap(["The log is braced so it can’t roll", "Start with a slow pull", "Long, smooth, full strokes", "Blade covered again"][n])); }
  function axe(n) { var ax = function (x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><path d="M0 0V130" stroke="#5E3F28" stroke-width="15" stroke-linecap="round"/><path d="M0 0V130" stroke="#C79A66" stroke-width="10" stroke-linecap="round"/><path d="M-12-14h26v32h-26q-24 10-38 8v-48q14-2 38 8z" fill="#8E969C" stroke="#33404A" stroke-width="3"/></g>'; }; var blk = '<path d="M120 196h120v52H120z" fill="#8A5A3B" stroke="#4E3115" stroke-width="4"/><ellipse cx="180" cy="196" rx="60" ry="15" fill="#C79A66" stroke="#4E3115" stroke-width="4"/>', wood = '<path d="M160 126h40v66h-40z" fill="#A9714B" stroke="#4E3115" stroke-width="4"/><ellipse cx="180" cy="126" rx="20" ry="7" fill="#E0BC8A" stroke="#4E3115" stroke-width="3"/>';
    return sv(blk + (n === 0 ? '<circle cx="180" cy="130" r="122" fill="none" stroke="#1E7145" stroke-width="4" stroke-dasharray="10 9"/>' : n === 1 ? wood : n === 2 ? wood + ax(194, 98, -90) : n === 3 ? '<path d="M146 128l30-6-8 70h-30z" fill="#A9714B" stroke="#4E3115" stroke-width="4"/><path d="M190 122l28 8 4 62h-30z" fill="#A9714B" stroke="#4E3115" stroke-width="4"/>' + ax(192, 176, -96) : ax(290, 90, 0) + '<path d="M236 64h72v48h-72z" fill="#6B4A2A" stroke="#33404A" stroke-width="3"/>') + cap(["Ax yard clear, boots on", "Stood up on the chopping block", "Eyes on the spot you want to hit", "Down through the wood, into the block", "In its sheath, not in the dirt"][n])); }
  SS.add("p-tools", SS.rehearse({ title: "Ax yard rehearsal", kind: "Rehearsal", intro: "Walk through using and caring for each tool before you pick up a real one.", note: "Practice with real blades only with a trained leader, after you know your troop’s rules. Many troops ask you to earn the Totin’ Chip first.", parts: [
    S("Use a knife", "You want to shave a stick for tinder.", knife, [
      ["Before you open it?", "Hold the closed knife at arm’s length and turn around to check your circle", "Check overhead too. Nobody comes inside it while the blade is open.", [["Open it and look around", "Check first, with the blade closed."], ["Ask a friend to hold the stick", "No one else’s hands go near your blade."]], 0],
      ["Your circle is clear. How do you cut?", "Push the blade away from your body, hands behind the edge", "If it slips, it goes into the air and not into you.", [["Pull it toward your thumb for control", "That’s how thumbs get cut."], ["Rest the stick on your leg", "Your leg is right where the blade ends up. Brace it on something solid."]], 1],
      ["A friend wants to borrow it.", "Close it, then hand it over", "Closed is safest. Wait until they say thank you before you let go.", [["Hand it over blade first", "Never point a blade at someone."], ["Toss it gently", "Never throw a knife."]], 2]
    ], ["Show your safety circle with the knife closed", "Shave a stick, cutting away from yourself", "Explain when a knife is the right tool, and when it isn’t"]),
    S("Sharpen a knife", "Dull blades slip. A few minutes on the stone fixes that.", stone, [
      ["How does the blade sit on the stone?", "Nearly flat, with the back edge raised a little", "Keep that low angle the whole way.", [["Straight up and down", "That grinds the edge flat."], ["Completely flat", "Then the edge never touches the stone."]], 1],
      ["Which way do you move it?", "Edge first, as if you’re slicing a thin layer off the stone", "Then flip it and do the other side the same number of times.", [["In fast circles", "Your angle changes and the edge goes dull."], ["One side only", "Both sides, the same number of strokes."]], 2],
      ["How do you know it’s sharp?", "Wipe it and look along the edge in bright light", "A dull edge shines. A sharp one doesn’t. Then add a drop of oil to the hinge.", [["Run your thumb along the edge", "Never test a blade on your skin."], ["Try it on a living tree", "Cutting live trees hurts them. Use a scrap of paper."]], 3]
    ], ["Sharpen a real knife on a stone, with a leader watching", "Check it in the light, not with your thumb", "Clean, dry and oil it before you put it away"]),
    S("Use a saw", "A dead branch is too long for the fire ring.", saw, [
      ["First, the wood.", "Brace it so it can’t roll or pinch the blade", "Support it so the cut end can drop away.", [["Hold it down with your knee, right by the cut", "Too close. Saws jump."], ["Start fast to get a groove", "Steady the wood first."]], 0],
      ["How do you start?", "Slowly, with a gentle pull and your free hand well away", "A few light strokes make a groove for the blade.", [["Put your thumb next to the blade to guide it", "It can jump out of the groove and onto your thumb."], ["Push down as hard as you can", "Hard starts make it skip."]], 1],
      ["It’s cutting. Now?", "Long, smooth strokes, and let the saw do the work", "Use the whole blade.", [["Short, fast strokes", "You tire out and only use the middle teeth."], ["Twist it to make it go faster", "That bends or snaps the blade."]], 2],
      ["Done sawing.", "Cover the blade and put it away dry", "The teeth cut just as well when nobody’s using them.", [["Hang it on a branch by the trail", "Someone could walk into it."], ["Lay it in the grass", "It rusts, and someone steps on it."]], 3]
    ], ["Saw through a dead branch with a real saw", "Carry it with the blade covered", "Explain why a saw is often safer than an ax"]),
    S("Use an ax", "There’s a short log to split.", axe, [
      ["You’re in the ax yard. What do you check?", "Nobody within ten feet, nothing overhead, sturdy boots on", "Clear the ground around you as well, so you don’t trip.", [["That your friends have a good view", "Watchers stay outside the ax yard."], ["That the wind is behind you", "It’s branches and people that matter here."]], 0],
      ["Where does the wood go?", "Standing up on a chopping block", "The block stops the ax if you miss or go through.", [["Flat on the ground", "The ax would hit dirt and rocks, or glance at your feet."], ["In a friend’s hands", "Never. Nobody holds the wood."]], 1],
      ["Now swing.", "Feet apart, eyes on the spot, and bring it straight down", "Slide your top hand down the handle as it falls.", [["One-handed, to see how it feels", "Two hands, always."], ["Look at the ax head as it goes up", "Watch the spot you want to hit."]], 3],
      ["It’s split, and you’re thirsty.", "Put the sheath on the ax before you go", "Sheath on whenever it isn’t cutting. To pass one, hold it head down and wait for a thank you.", [["Leave it stuck in the block", "Your troop may allow a short pause that way, but the sheath is the safe habit."], ["Stick it in the dirt", "Dirt dulls it, and someone can trip."]], 4]
    ], ["Split a log in a real ax yard, with a trained leader there", "Show how to carry and pass an ax", "Explain when you’d pick the ax, the saw or the knife"])
  ] }));

  SS.add("p-wood", SS.sort({ title: "Sort the woodpile", intro: "Your patrol dragged back a big pile. What’s each piece good for?", take: 9, bins: [{ id: "t", label: "Tinder", hint: "Catches from a spark" }, { id: "k", label: "Kindling", hint: "Catches from tinder" }, { id: "f", label: "Fuel", hint: "Burns for a while" }, { id: "n", label: "Leave it" }], cards: [
    c("Curly shavings you cut from a dry stick", "t", "This is knife work. A fuzz stick, with the curls still on, works too."), c("Dry grass and crumbly dead bark", "t", "Light and full of air."), c("Twigs as thin as a pencil lead", "k", "Snap them. A clean snap means they’re dry."), c("Dead sticks as thick as your thumb", "k", "The big end of kindling."), c("A split log as thick as your wrist", "f", "Split wood lights faster than round wood, because the dry inside is open."), c("A dead branch, sawed to the length of your forearm", "f", "Saw it so it fits the fire ring."), c("A branch that bends and won’t snap", "n", "It’s green. It smokes and won’t burn."), c("A standing dead tree with a woodpecker hole", "n", "It’s somebody’s home, and it can fall. Take wood that’s already on the ground."), c("A big log that’s soft and full of beetles", "n", "Rotten wood smokes, and the bugs need it."), c("A painted board from the trash", "n", "Paint and treated wood make poison smoke.")] }));

  // ---------- stove ----------
  function stove(n) { return sv('<path d="M0 212h360v68H0z" fill="#C9B48A"/><rect x="70" y="196" width="220" height="18" rx="5" fill="#8A5A3B" stroke="#4E3115" stroke-width="3"/>' + (n >= 1 ? '<rect x="104" y="142" width="152" height="46" rx="8" fill="#1F6B45" stroke="#12412A" stroke-width="4"/><circle cx="130" cy="166" r="9" fill="#EEF3F8" stroke="#223" stroke-width="3"/><path d="M160 138h60M150 128h80" stroke="#33404A" stroke-width="6"/>' : "") + (n >= 2 ? '<path d="M256 168h30v10" stroke="#33404A" stroke-width="6" fill="none"/><rect x="272" y="140" width="38" height="56" rx="12" fill="#5B8FB8" stroke="#17406B" stroke-width="4"/>' : "") + (n >= 3 && n < 5 ? '<path d="M168 126q-6-20 6-30q2 14 10 14q0-16 12-22q0 22 14 26q4 8-4 12z" fill="#4B8FE0" opacity=".85"/>' : "") + (n === 4 ? '<path d="M150 74h80v44h-80zM230 86h30" fill="#8E969C" stroke="#33404A" stroke-width="4"/>' : "") + cap(["Flat, bare and outdoors", "Stove level, knobs off", "Fuel on, checked for leaks", "Lit from the side", "Pot centered, handle turned in", "Off, cooling, fuel still on"][n])); }
  SS.add("p-stove", SS.rehearse({ title: "Light the stove", kind: "Rehearsal", intro: "Set up a propane stove from start to finish. Do it out loud, the way you’d show a leader.", note: "Follow the directions that came with your stove. Scouting’s rules call for adult supervision.", parts: [S("Propane stove", "It’s time for breakfast at a car campsite.", stove, [
    ["Where does the stove go?", "Outdoors on something level that won’t burn, away from tents", "Clear off anything that could catch.", [["In the tent door, out of the wind", "Tents burn in seconds, and the fumes can kill."], ["On a pile of dry leaves", "One spark and you have a wildfire."]], 1],
    ["Before you connect the fuel?", "Check that every knob is turned off", "Then thread the tank on by hand, straight and snug.", [["Turn a knob on so gas flows right away", "Gas would pool around the burner."], ["Light a match so you’re ready", "No flames near you while you connect fuel."]], 2],
    ["The tank is on. How do you check for leaks?", "Listen, sniff, and brush soapy water on the joint", "Bubbles mean a leak. Turn it off and get an adult.", [["Hold a match to the joint", "If it leaks, that’s an explosion."], ["Skip it, it’s new", "New ones leak too."]], 2],
    ["Ready to light.", "Hold the flame to the burner, then open the knob slowly, face and sleeves back", "If it doesn’t catch in a few seconds, turn it off and wait before you try again.", [["Open the knob, then look for a match", "Gas builds up, then flares in your face."], ["Lean over it so you can see", "Flames go straight up."]], 3],
    ["It’s lit. Where’s the pot handle?", "Turned in, so nobody can bump it", "And someone stays with the stove the whole time.", [["Sticking out over the edge", "One bump and it’s boiling water on somebody."], ["It doesn’t matter", "Most camp burns are from spills like that."]], 4],
    ["Breakfast is served. Shut it down.", "Turn the knob off, let it cool all the way, then take off the fuel outdoors", "Pack it once it’s cold.", [["Unscrew the tank to put out the flame", "Turn it off at the knob first."], ["Pack it while it’s warm", "It can melt or burn whatever it touches."]], 5]
  ], ["Set up and light a real stove with an adult there", "Check for leaks and tell them what you’re looking for", "Shut it down and pack it when it’s cold"])] }));

  // ---------- water rescue ----------
  function water(inner, o) { o = o || {}; return '<rect width="360" height="280" fill="#CDE7F5"/><rect y="150" width="360" height="130" fill="#5B9BC8"/><path d="M0 122h128v26H0z" fill="#B98A55" stroke="#5E3F28" stroke-width="3"/><path d="M20 148v70M108 148v70" stroke="#5E3F28" stroke-width="9"/>' + inner; }
  function swimmer(x, y, i, up, grab) { var k = 0.62, Y = y + 147 * k, id = A.id(), p = A.who(i, { k: k, tee: 1, shirt: "#F2B632", legs: "none", weight: 0, mood: up ? "panic" : "ok", hands: up ? [[-48, -146], [48, -146]] : [[-44, -98], [44, -98]], elbow: [1, -1] }); if (grab) p.hands[0] = [(grab[0] - x) / k, (grab[1] - Y) / k];
    return '<clipPath id="' + id + '"><path d="M' + (x - 60) + " " + (y - 60) + "h120v" + 90 + "h-120z" + '"/></clipPath><g clip-path="url(#' + id + ')">' + A.doll(x, Y, p) + '</g><path d="M' + (x - 44) + " " + (y + 28) + 'q11-9 22 0t22 0 22 0 22 0" stroke="#fff" stroke-width="3" fill="none"/>'; }
  function lying(i, hand) { var k = 0.62, X = 32, Y = 112, u = hand || [142, 124]; return A.reaching(X, Y, k, A.who(i, { shirt: "#C8453A", pants: "#2F6FA8", mood: "think", hands: [[(u[1] - Y) / k, -(u[0] - X) / k], [(u[1] - Y) / k - 3, -(u[0] - X) / k + 5]] })); }
  function standing(x, i, arm) { var k = 0.62, e = arm.split("L")[1].split(" ").map(Number), h = [(e[0] - x) / k, (e[1] - 122) / k], r = h[0] > 0; return A.doll(x, 122, A.who(i, { k: k, shirt: "#C8453A", pants: "#2F6FA8", weight: 0, mood: "worry", turn: 0.6, hands: r ? [[-27, -74], h] : [h, [27, -74]], elbow: [1, -1] })); }
  function ring(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="#7A2419" stroke-width="13"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="#E2553F" stroke-width="9"/>'; }
  function reach(n) { var s = n === 0 ? standing(90, 1, "M90 56L122 74") + swimmer(196, 158, 2, true) : n === 1 ? lying(1) + swimmer(206, 158, 2, true) : lying(1, [148, 134]) + swimmer(n === 2 ? 182 : 178, 158, 2, false, [146, 134]); return sv(water(s) + cap(["An arm’s length from the dock", "Flat on the dock, weight back", "Grab a wrist and hold on", "Slowly in, talking the whole time"][n])); }
  function object(n) { var s = n === 0 ? standing(90, 0, "M90 56L122 66") + swimmer(262, 158, 3, true) : lying(0) + (n < 3 ? '<path d="M104 116L' + (n === 1 ? 240 : 236) + ' 172" stroke="#5E3F28" stroke-width="10" stroke-linecap="round"/><path d="M104 116L' + (n === 1 ? 240 : 236) + ' 172" stroke="#E0BC8A" stroke-width="6" stroke-linecap="round"/>' + swimmer(262, 158, 3, n === 1, n === 2 ? [238, 170] : 0) : '<path d="M104 116L156 168" stroke="#E0BC8A" stroke-width="7" stroke-linecap="round"/>' + swimmer(184, 158, 3, false, [156, 166])); return sv(water(s) + cap(["Too far for your arm", "Low down, pole out from the side", "“Grab the pole!”", "Pulled in slowly, hand over hand"][n])); }
  function toss(n) { var s = standing(n ? 96 : 90, 4, n === 1 ? "M96 56L62 84" : n === 0 ? "M90 56L118 78" : "M96 56L132 60") + swimmer(n === 3 ? 238 : 254, 158, 5, n < 3) + (n === 0 ? ring(122, 92) : n === 1 ? ring(56, 96) : n === 2 ? '<path d="M132 60Q220 40 318 172" fill="none" stroke="#fff" stroke-width="4"/>' + ring(322, 182) : '<path d="M132 60L214 168" stroke="#fff" stroke-width="4"/>' + ring(216, 180)) + '<path d="M60 116h30" stroke="#fff" stroke-width="4"/>'; return sv(water(s) + cap(["Thirty feet out, with a ring buoy handy", "Foot on the end of the line, arm back", "Thrown past them", "Pulled into their hands, then in"][n])); }
  SS.add("p-reach", SS.rehearse({ title: "Reach or throw", kind: "Rehearsal", intro: "Practice all three rescues in your head here, then at a pool with a lifeguard.", note: "Practice real water rescues only with a qualified adult in charge and a lifeguard there.", parts: [
    S("Arm or leg", "Your buddy is tired and splashing, close to the dock.", reach, [
      ["What do you do first?", "Shout for help, then lie flat with your weight back on the dock", "Low and braced, so a panicked grab can’t pull you in.", [["Lean out as far as you can from your feet", "They’ll pull you in, and now there are two people in trouble."], ["Jump in beside them", "Never go in when you can reach."]], 1],
      ["You’re braced. Now?", "Reach out your arm and take hold of their wrist", "You hold them, so if they let go, they still don’t slip away. Too far? Hold on to the dock or ladder and stretch out a leg.", [["Let them grab your shirt", "It can stretch or tear, and you lose control."], ["Reach with both arms", "Keep one hand holding the dock."]], 2],
      ["You’ve got them.", "Pull slowly to the edge and keep talking to them", "Steady and calm. Help them hold the edge, then get them out.", [["Yank them in fast", "A jerk can break your grip."], ["Let go once they’re close", "Hold on until they have the edge."]], 3]
    ], ["Lie on a pool deck and reach with your arm to a practice victim", "Do it with your leg, holding on to the side", "Explain why you lie down first"]),
    S("Something to reach with", "This time they’re eight feet out. There’s a pole on the dock.", object, [
      ["What’s your plan?", "Get low, and hold the pole out so it slides up beside them", "Swing it in from the side. Don’t poke at them.", [["Point it straight at them, like a spear", "You could hit them in the face."], ["Stand on the edge and stretch", "Low and braced, every time."]], 1],
      ["The pole is by their arm.", "Call out “Grab the pole!”", "Scared people need short, loud directions.", [["Wait quietly for them to notice", "They may not see it."], ["Ask how they’re feeling", "Later. Right now, tell them what to do."]], 2],
      ["They have it.", "Pull it in slowly, hand over hand", "A towel, paddle, branch, shirt or pool noodle works too.", [["Drop the pole and grab them", "Bring them to you first."], ["Pull as hard as you can", "It’ll slide out of their hands."]], 3]
    ], ["Reach a practice victim with a pole", "Do it again with a towel or a paddle", "Name five things at your lake or pool that you could reach with"]),
    S("Throw a line", "They’re thirty feet out. A ring buoy with a line hangs on a post.", toss, [
      ["Before you throw?", "Put your foot on the end of the line, and shout to them", "Foot on the line, or the whole thing sails away.", [["Tie the line around your waist", "They could drag you in."], ["Throw it right away", "Without your foot on the line, you’ve thrown away your only rescue."]], 1],
      ["Where do you aim?", "Past them, a little to the side", "Underhand, letting go when your arm is about level. Allow for wind.", [["Right at them", "A ring buoy is hard. Don’t hit them in the head."], ["Short, so they swim to it", "They may not be able to swim at all."]], 2],
      ["It landed past them.", "Pull the line in until the ring is in their hands, then bring them in", "Hand over hand, steady. If you miss, pull it back and throw again.", [["Yell at them to swim to it", "Drag it to them."], ["Go get another ring", "Pull this one back and throw again. It’s faster."]], 3]
    ], ["Throw a ring buoy or throw bag past a target 25 to 30 feet away", "Throw a plain line with nothing on the end", "Pull a practice victim in, hand over hand, while you talk to them"])
  ] }));
  function lineR(n, role) {
    var x = [70, 150, 240, 250, 190][n], s = standing(80, 2, "M80 56L114 78") + (n ? "" : A.doll(38, 122, A.who(3, { k: 0.58, shirt: "#1F6B45", pants: "#17406B" })));
    s += swimmer(n === 4 ? 232 : 300, 158, 5, n < 3);
    if (n) s += '<path d="M114 80Q' + (x + 114) / 2 + " " + (n === 4 ? 120 : 170) + " " + (x - 10) + ' 176" stroke="#F2B632" stroke-width="5" fill="none"/>' + swimmer(n === 4 ? 186 : x - 4, 160, 3, false);
    return sv(water(s) + cap(["Two of you, one line", "Rescuer swims, tender lets line out", "Line carried past the victim, then back to them", "The victim takes hold", "The tender pulls everyone in"][n]));
  }
  SS.add("p-line", SS.rehearse({ title: "Line rescue, both jobs", kind: "Rehearsal", intro: "You’ll show this one twice: once on shore and once in the water. Learn both sides.", note: "Practice in deep water only with a qualified adult in charge and a lifeguard on duty. Not for moving water.", parts: [
    S("The tender", "You’re on the dock with the line. Your partner is the swimmer.", lineR, [
      ["What do you do before the rescuer goes in?", "Check that the line is untangled and hold on to your end", "Loose loops, no knots, nothing wrapped around your hand.", [["Wrap the line around your hand so it can’t slip", "It could crush your hand or drag you in."], ["Stand on the pile of line", "It has to run out freely."]], 0],
      ["The rescuer is swimming out.", "Let the line out smoothly, and keep your eyes on both of them", "Enough slack to swim, not so much that it tangles.", [["Hold it tight so you can feel them", "They’d be towing you."], ["Throw the rest of the line in", "Now nobody can pull."]], 2],
      ["The victim has the line.", "Pull in hand over hand, slowly and steadily", "Too fast, and the line jerks out of their hands or pulls faces under.", [["Pull as fast as you can", "Steady wins. Watch that their faces stay up."], ["Tie it to the dock and wait", "They need to come in now."]], 4]
    ], ["Be the tender for a real practice rescue", "Bring them in without the line going slack or jerking", "Explain what you were watching for"]),
    S("The rescuer", "You’re a strong swimmer. The victim is 30 feet out, awake and scared.", lineR, [
      ["How do you go in?", "In a way that keeps your eyes on the victim, with the line in hand", "Bring something that floats if you have it.", [["Dive in headfirst", "You lose sight of them, and you may not know the depth."], ["Leave the line and swim faster", "The line is the whole rescue."]], 1],
      ["You’re getting close. Where do you swim?", "Around them, so the line comes to them and you stay out of reach", "Carry the line past, then bring it to their hands. Keep the line between you and them.", [["Straight up to them", "A scared person can climb on top of you."], ["Stop 20 feet away and wave", "The line has to get to their hands."]], 2],
      ["The line is touching their arms.", "Tell them, “Grab the line and hold on!” Then signal the tender", "Once they have it, the tender does the work.", [["Grab them around the neck", "Stay out of reach and let the line do it."], ["Let go and swim back", "Stay close and watch them all the way in."]], 3],
      ["On the way in?", "Hold on to the line and watch the victim’s face", "If they can’t hold on, you turn them face up and hold them while the tender pulls.", [["Race them back", "You’re still rescuing."], ["Swim under them and push", "Stay where you can see them breathe."]], 4]
    ], ["Be the rescuer in deep water with a practice victim", "Bring the line around without letting them touch you", "Explain why you kept your distance"])
  ] }));

  // ---------- bandages ----------
  var CL = "#FFF7E3", CO = "#B9A06A";
  function cloth(d, f) { return '<path d="' + d + '" fill="' + (f || CL) + '" stroke="' + CO + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function band(d, w) { return '<path d="' + d + '" fill="none" stroke="' + CO + '" stroke-width="' + (w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + CL + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function ankle(n) {
    var s = line("M130 -20V170", skin(2), 58) + '<path d="M96 120q34 14 70 0v70q60 22 112 26 22 8 18 34H98z" fill="#7A5230" stroke="#3E2814" stroke-width="4" stroke-linejoin="round"/><path d="M92 246h210v12H92z" fill="#33404A"/><path d="M150 176l22-10M172 190l20-12M196 200l18-12" stroke="#E8D49A" stroke-width="5"/>';
    if (n >= 1) s += band("M150 252L190 206", 0) + band("M200 214V250", 15);
    if (n >= 2) s += band("M194 210L102 138", 15);
    if (n >= 3) s += band("M160 140L186 246", 15) + band("M100 136h64", 15);
    if (n >= 4) s += '<path d="M126 124l20 20M146 124l-20 20" stroke="#7A6636" stroke-width="7"/>';
    return sv(s + cap(["Sprained on the trail, boot still on", "Start under the arch", "Up and across the ankle", "Around behind, and across again: a figure eight", "Tied snug. Can they feel their toes?"][n]));
  }
  function headB(n) {
    var o = Object.assign({}, A.who ? A.who(1) : { skin: K[1] }, { mood: n > 2 ? "ok" : "worry", shirt: "#2F6FA8" }), s = A.bust(o);

    if (n >= 1) s += '<rect x="196" y="58" width="42" height="34" rx="5" fill="#fff" stroke="#9AA7B0" stroke-width="3"/>';
    if (n >= 2) s += cloth("M110 104Q104 34 180 28T250 104Q180 84 110 104z") + '<path d="M112 98q68-20 136 0" stroke="#D8C592" stroke-width="7" fill="none"/>';
    if (n >= 3) s += '<path d="M168 82l22 14M190 82l-22 14" stroke="#7A6636" stroke-width="7" stroke-linecap="round"/>';
    return sv(s + cap(["A cut high on the forehead", "Clean pad on the cut", "Triangle over the head, edge folded", "Ends crossed behind, tied in front"][n]));
  }
  function armB(n) {
    var s = '<path d="M34 280q-4-150 80-164l60 4v160z" fill="#1F6B45" stroke="#12412A" stroke-width="4"/>' + line("M196 70L206 236", skin(3), 52) + '<path d="M156 40q50-8 74 18l4 34q-40-18-76 2z" fill="#1F6B45" stroke="#12412A" stroke-width="4"/>' + (n < 1 ? '<path d="M190 146l24 10" stroke="' + A.sore(skin(3)) + '" stroke-width="8" stroke-linecap="round"/>' : "");
    if (n >= 1) s += '<rect x="180" y="132" width="42" height="40" rx="5" fill="#fff" stroke="#9AA7B0" stroke-width="3"/>';
    if (n >= 2) [190, 172, 154, 136, 118].slice(0, n === 2 ? 2 : 5).forEach(function (y) { s += band("M" + (171 + (y - 118) * 0.05) + " " + y + "L" + (231 + (y - 118) * 0.05) + " " + (y - 8), 14); });
    if (n >= 4) s += '<path d="M194 146l18 14M212 146l-18 14" stroke="#7A6636" stroke-width="6"/>';
    return sv(s + cap(["A cut on the upper arm", "Clean pad, firm pressure", "Start below the pad", "Work up, each turn over half the last", "Tied over the pad. Check the fingers"][n]));
  }
  function collar(n) {
    var o = Object.assign({}, A.who ? A.who(4) : { skin: K[4] }, { mood: "pain" }), s = '<path d="M84 290V160q4-44 56-48h80q52 4 56 48v130z" fill="#C8453A" stroke="#7A2419" stroke-width="4"/><path d="M164 86h32v32h-32z" fill="' + o.skin + '"/>' + face(180, 58, 40, 4, { mood: n > 2 ? "ok" : "pain" }) + (n === 0 ? '<path d="M204 116q24-8 40 4" stroke="#F2B632" stroke-width="6" stroke-dasharray="6 7" fill="none"/>' : "");
    if (n < 1) s += line("M272 150L268 216 214 211", skin(4), 24) + A.reach(o.skin, 262, 215, 208, 210, { w: 19, plain: false, over: true });
    if (n === 1) s += cloth("M150 108L262 226 120 250z") + line("M272 150L268 214 212 201", skin(4), 24) + A.reach(o.skin, 262, 213, 206, 199, { w: 19, plain: false, over: true });
    if (n >= 2) s += line("M272 150L270 200", "#C8453A", 26) + A.reach(o.skin, 230, 206, 166, 192, { w: 18, plain: false }) + cloth("M144 108L286 206Q276 232 250 230L148 206 134 176z") + cloth("M212 104l14-2 50 90-14 6z");
    if (n >= 3) s += band("M86 176L276 172", 17);
    return sv(s + cap(["A hurt collarbone", "Triangle under the arm, point at the elbow", "Up and tied at the side of the neck", "A second bandage holds the arm still"][n]));
  }
  SS.add("p-bandage", SS.rehearse({ title: "Bandage rehearsal", kind: "Rehearsal", intro: "Four bandages, step by step. Grab a neckerchief and a willing friend, and copy along.", parts: [
    S("Sprained ankle", "They have to walk out, so the boot stays on for support.", ankle, [
      ["Where does the bandage start?", "Under the boot, in the arch", "Center it, so both ends are the same length.", [["Around the shin", "It has to support the joint, not the leg."], ["Take the boot off first", "On the trail, the boot is a good brace, and it may not go back on."]], 1],
      ["Both ends are up. Now?", "Cross them behind the ankle, then again in front", "That’s the start of a figure eight.", [["Tie them on top of the foot", "It holds the foot, but not the ankle."], ["Wrap round and round in one place", "It needs the figure eight to support the joint."]], 2],
      ["Keep going.", "Tuck each end under the strap by the heel, and pull back toward the front", "Now it’s holding the ankle from both sides.", [["Pull as tight as you can", "Snug, not tight. It’s going to swell."], ["Let the ends hang", "They’ll trip somebody."]], 3],
      ["Finish it.", "Tie it in front, then ask if they can feel and wiggle their toes", "Numb, cold or tingly means it’s too tight. Loosen it.", [["Tie it on the sole", "They’d walk on the knot."], ["Tie it and start walking", "Check the toes first, and again as you go."]], 4]
    ], ["Wrap a real ankle, over a boot or shoe", "Check the toes and say what you’re looking for", "Do it in under two minutes"]),
    S("Head", "They’re awake and talking. There’s a cut high on the forehead.", headB, [
      ["First?", "Gloves on, then a clean pad on the cut with light pressure", "Don’t press hard if the skull feels soft or dented.", [["Tie on the bandage", "The pad goes on first."], ["Ask them to stand up", "Let them sit. They might be dizzy."]], 1],
      ["Next, the triangle bandage.", "Fold the long edge and lay it across the forehead, with the point hanging down the back", "Just above the eyebrows, covering the pad.", [["Point in front, over the eyes", "They need to see."], ["Around the neck and up", "Nothing goes around the neck."]], 2],
      ["Now the two ends.", "Cross them behind the head, over the point, and tie them in front", "Tie the knot away from the cut, then tuck the point up into the folds.", [["Tie them under the chin", "That can make it hard to breathe or throw up."], ["Tie the knot right on the cut", "Ouch. Move it to the side."]], 3]
    ], ["Put a triangle bandage on a friend’s head", "Check that it stays on when they nod", "Name three signs that a head injury needs 911"]),
    S("Upper arm", "A gash on the outside of the arm, still bleeding a little.", armB, [
      ["First?", "Cover it with a clean pad and press", "Hold it until the bleeding slows.", [["Wrap it up quickly", "Pad and pressure first."], ["Wash off the pad and use it again", "Add another pad on top instead."]], 1],
      ["Where do you start the roller bandage?", "Below the pad, at the narrower part", "Two turns in place, so it’s anchored.", [["At the shoulder", "It would slide down."], ["Right on the pad", "Anchor it below first."]], 2],
      ["Now?", "Wrap up the arm, covering half of the last turn each time", "Keep the pressure even.", [["Leave gaps so it can breathe", "Gaps let the pad slip."], ["Make every turn tighter than the last", "Too tight cuts off the blood."]], 3],
      ["Last?", "Fasten it, then check the fingers", "Cold, numb, tingly, or blue or gray fingers mean it’s too tight.", [["Send them off to play", "Check the fingers first."], ["Add a tight cord on top", "That would act like a tourniquet, and this cut doesn’t need one."]], 4]
    ], ["Bandage a real upper arm", "Check the fingers past the bandage", "Do it again with a folded triangle in place of the roller"]),
    S("Collarbone", "They fell off a bike. They’re holding one arm against their chest.", collar, [
      ["How do you place the triangle?", "Under the hurt arm, with the point at the elbow and one end over the good shoulder", "Let them hold the arm wherever it hurts least.", [["Over the arm, point at the hand", "The point goes at the elbow, so it can make a pocket."], ["Pull the arm straight first", "Don’t move it more than you have to."]], 1],
      ["Now?", "Bring the bottom end up over the arm and tie it at the side of the neck", "Hand a little higher than the elbow. Tie it off the bone, and pad under the knot.", [["Tie it right behind the neck bone", "Knots press on the spine. Go to the side."], ["Leave the hand hanging lower than the elbow", "Raise the hand a little so it doesn’t swell."]], 2],
      ["The arm still swings when they move.", "Tie a second bandage around the arm and chest", "Under the good arm. Now it’s a sling and binder.", [["Tell them to hold still", "Every step would hurt."], ["Tie both arms down", "They need the good one."]], 3]
    ], ["Put a sling and binder on a friend", "Check that the fingers show and stay warm", "Explain what the second bandage does"])
  ] }));

  // ---------- moving someone ----------
  function room(s, smoke) { return '<rect width="360" height="280" fill="' + (smoke ? "#C9C4BC" : "#DCEAD2") + '"/><path d="M0 214h360v66H0z" fill="' + (smoke ? "#8A7A66" : "#A9C48A") + '"/>' + (smoke ? '<path d="M0 0h360v92q-40 26-80 6t-90 6-96-4T0 104z" fill="#6A6762" opacity=".75"/><path d="M300 92h52v124h-52z" fill="#EAF6FF" stroke="#5E3F28" stroke-width="6"/>' : "") + s; }
  function flat(x, i, blanket) { return (blanket ? '<path d="M' + (x - 128) + ' 236h196l14 12H' + (x - 134) + 'z" fill="#C8453A" stroke="#7A2419" stroke-width="3"/>' : "") + A.down(x - 112, 220, 0.85, A.who(i, { rot: 90, flip: 1, shirt: "#1F6B45", pants: "#4A6B8A" })); }
  function crouch(x, i, reachTo) { var X = x + 2, k = 0.86, g = (X - (x - 78)) / k; return A.kneeling(X, 241, k, A.who(i, { flip: 1, arm: 1.32, shirt: "#B4531A", pants: "#2F4A66", mood: "worry", neck: [24, -82], head: [10, 2, 20], hands: [[g, -44], [g - 2, -26]], elbow: [1, 1], hold: ["fist", "fist"] })); }
  function drag(two) { return function (n) {
    var s = n === 0 ? flat(150, 5) : n === 1 ? flat(150, 5) + crouch(214, 1, 180) + (two ? crouch(236, 3, 176) : "") : n === 2 ? flat(168, 5, two) + crouch(232, 1, 196) + (two ? crouch(254, 3, 196) : "") : flat(234, 5, two) + crouch(300, 1, 262) + (two ? crouch(322, 3, 262) : "");
    return sv(room(s, true) + cap((two ? ["Smoke is filling the room", "Low, one at each shoulder", "Blanket under them, both hold the head end", "Out the door together, then 911"] : ["Smoke is filling the room", "Stay low, at their head", "Grip the shirt, arms beside the head", "Straight back, out the door, then 911"])[n]));
  }; }
  function person(x, i, shirt, o) { o = o || {}; return A.doll(x, 240, A.who(i, Object.assign({ shirt: shirt, pants: "#2F4A66", weight: 0, tee: 1, mood: o.mood || "ok" }, o.lift ? { feet: [[-12, 0], [10, -16, 12]], knee: [1, -1] } : {}, o.d || {}))); }
  function assist(n) {
    var s = n === 0 ? person(130, 2, "#C8453A", { lift: 1, mood: "pain" }) + person(250, 0, "#F2B632") : A.assist(180, 240, 1, A.who(2, { shirt: "#C8453A", pants: "#2F4A66", mood: n === 3 ? "ok" : "pain" }), A.who(0, { shirt: "#F2B632", pants: "#4A5563" }), { noWrap: n < 2 });
    return sv(room(s) + cap(["Sprained ankle, awake, 25 yards to go", "On the hurt side, their arm over your shoulders", "Your other arm around their waist", "Step together at their pace"][n]));
  }
  function seat(n) {
    var s;
    if (n === 1) { var sq = [[-60, 92, 207, 92, 0], [250, -40, 250, 157, 3], [400, 200, 113, 200, 3], [70, 320, 70, 135, 0]];
      s = '<g transform="translate(20 -6)">' + [false, true].map(function (over) { return sq.map(function (a) { return A.reach(skin(a[4]), a[0], a[1], a[2], a[3], { w: 27, pose: "grip", plain: false, over: over }); }).join(""); }).join("") + '</g>'; s += '<text x="180" y="138" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#1B1F1D">four arms<tspan x="180" dy="19">make a square</tspan></text>'; }
    else if (n === 0) s = person(96, 0, "#2F6FA8") + person(180, 2, "#C8453A", { lift: 1, mood: "pain" }) + person(264, 3, "#1F6B45");
    else { var low = n === 2, dy = low ? 14 : 0, cr = function (x, i, sh, d) { return person(x, i, sh, { d: Object.assign({ hands: d > 0 ? [[34, -62 + dy], [40, -60 + dy]] : [[-40, -60 + dy], [-34, -62 + dy]], elbow: d > 0 ? [-1, -1] : [1, 1] }, low ? { hip: [0, -54], neck: [0, -110], feet: [[-14, 0], [14, 0]], knee: [1, -1] } : {}) }); };
      s = '<g transform="translate(180 ' + (240 + dy) + ')">' + A.sleeve([-16, -121], [-40, -128], [-66, -126], skin(2), "#C8453A", 1, true) + A.sleeve([16, -121], [40, -128], [66, -126], skin(2), "#C8453A", 1, true) + "</g>" + cr(120, 0, "#2F6FA8", 1) + cr(240, 3, "#1F6B45", -1) + A.doll(180, 240 + dy, A.who(2, { shirt: "#C8453A", tee: 1, pants: "#2F4A66", weight: 0, skipArm: [1, 1], hip: [0, -74], neck: [0, -132], feet: [[-9, -26], [9, -26]], thigh: 18, shin: 33, mood: "ok" })); }
    return sv(room(s) + cap(["Two of you, one sprained ankle", "Hold your own left wrist, then your partner’s right", "They sit back, arms around your shoulders", "Stand with your legs, step together"][n]));
  }
  SS.add("p-carry", SS.rehearse({ title: "Move them safely", kind: "Rehearsal", intro: "You’ll show these alone and with a partner. Learn the moves here, then try them on a soft surface.", note: "In a real fire, don’t go back in. Get out, call 911 and tell the firefighters where the person is. Practice with someone close to your own size, and stop if anything hurts.", parts: [
    S("Smoke, alone", "You’re in the room too. The person near you has passed out.", drag(false), [
      ["Smoke is filling the room. How do you move?", "Get down low and go to their head", "The air is cleaner near the floor.", [["Stand up so you can see", "The smoke and heat are worst up high."], ["Run for help and come back in", "Never go back in. Take them with you now if you can."]], 1],
      ["How do you hold them?", "Grip their shirt behind the shoulders and let your arms cradle their head", "This is the clothes drag. Pull in line with their body.", [["Take one arm and pull", "That can hurt a shoulder and lets the head bump."], ["Put them over your shoulder", "That lifts both of you up into the smoke."]], 2],
      ["Go.", "Walk backward, crouched, in a straight line to the door", "Once you’re out, stay out, and call 911.", [["Twist to look where you’re going", "Glance back, but keep their neck in line."], ["Stop and open a window first", "Get out. Air can also feed a fire."]], 3]
    ], ["Drag a partner 10 feet by the clothes drag, on grass or a mat", "Do it staying low the whole way", "Explain why you stay low and pull in a straight line"]),
    S("Smoke, two of you", "Same room, but your friend is with you, and there’s a blanket.", drag(true), [
      ["Where do you two go?", "Down low, one at each shoulder", "Agree on who calls the moves.", [["One at the head and one at the feet, lifting", "Lifting takes you up into the smoke, and it’s slow."], ["One pulls, one holds the door", "Two pulling is faster."]], 1],
      ["Use the blanket.", "Roll them toward you, tuck it under, and roll them back", "Then both of you grip it near the head.", [["Lay it over them", "It has to go under them to slide."], ["Skip checking and yank it under", "Roll them gently, keeping the head in line."]], 2],
      ["Go.", "“One, two, three,” and pull together, staying low", "Headfirst, in a straight line. Then get out and call 911.", [["Pull feet first over the doorstep", "The head would bounce."], ["Each go at your own speed", "Together, or they slide off."]], 3]
    ], ["Do a blanket drag with a partner", "Trade places so everyone gets a turn at each job", "Time yourselves, then do it more smoothly, not faster"]),
    S("Ankle, alone", "They’re awake and can hop. Camp is 25 yards away.", assist, [
      ["Which side do you stand on?", "The side with the hurt ankle", "You take the place of the sore foot.", [["The good side", "Then the weight still lands on the sore foot."], ["In front, holding hands", "They’d have nothing to lean on."]], 1],
      ["How do you hold them?", "Their arm over your shoulders, and your arm around their waist", "Hold the hand that comes over your shoulder.", [["Just hold their elbow", "One slip and they’re down."], ["Carry them on your hip", "Too heavy, and hard on your back."]], 2],
      ["Move out.", "Go at their pace, hurt foot and your inside foot together", "Rest when they need to.", [["Go fast to get it over with", "They set the pace."], ["Let them put all their weight on it to test it", "Don’t test it. Keep weight off."]], 3]
    ], ["Walk a partner 25 yards with the walking assist", "Do it on the other side", "Check in with them the whole way"]),
    S("Ankle, two of you", "Your friend is here to help. The person is awake and can hold on.", seat, [
      ["How do you make the seat?", "Each hold your own left wrist, then your partner’s right wrist", "Four hands make a square to sit on.", [["Hold hands loosely", "Wrists, held tight, or they fall through."], ["Each lift a leg", "They’d tip over backward."]], 1],
      ["Get them on.", "Squat down behind them, and have them sit back with an arm around each of you", "They hold on to your shoulders.", [["Bend over and scoop them up", "Your back will be sorry. Squat."], ["Have them jump on", "One bad landing makes it worse."]], 2],
      ["Lift.", "On “three,” push up with your legs, then walk in step", "Straight backs, small steps.", [["Lift with your back, fast", "Legs, not back."], ["Walk out of step so it’s natural", "In step, so the seat stays level."]], 3]
    ], ["Carry a partner 25 yards in a four-handed seat", "Set them down gently and check on them", "Explain why they have to be awake for this one"])
  ] }));

  // ---------- orient a map ----------
  SS.add("p-orient", SS.custom({ title: "Turn the map, not your head", kind: "Trainer", intro: "Your compass lies on the map with its edge along a north line and the dial set to N. Turn the map and compass together until the red needle sits in the orienting arrow. Do three.",
    mount: function (body, api) {
      var rot = 0, off, wins = 0, tries = 0, art = SS.svg(""), fb = SS.feedback(), row = h("p.pl-actions");
      function deg(x) { return ((x % 360) + 360) % 360; }
      function draw() {
        art.innerHTML = '<svg viewBox="0 0 420 330"><rect width="420" height="330" fill="#DCEAD2"/><g transform="translate(210 160)"><path d="M0-152l9 22H-9z" fill="#1E7145"/><g transform="rotate(' + off + ')"><text y="-138" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#1F6B45"></text></g><g transform="rotate(' + rot + ')"><rect x="-116" y="-116" width="232" height="232" fill="#FBF6E6" stroke="#6B5A41" stroke-width="3"/><path d="M-80-116V116M-27-116V116M27-116V116M80-116V116" stroke="#4B8FC4" stroke-width="1.5"/><path d="M-116 40q60-50 110-20T116-20" stroke="#2F6FA8" stroke-width="5" fill="none"/><path d="M-90-80q40-30 70 0t-10 44q-60 20-60-44zM-74-70q28-18 46 2t-10 26q-38 10-36-28z" fill="none" stroke="#A5672F" stroke-width="2"/><path d="M40 80l14-24 14 24z" fill="#1E7145"/><rect x="64" y="-84" width="18" height="16" fill="#222"/><text y="-96" text-anchor="middle" font-family="Arial" font-size="17" font-weight="700" fill="#17406B">N</text>' +
          '<rect x="-30" y="-62" width="60" height="124" rx="8" fill="#BFE0F5" fill-opacity=".72" stroke="#17406B" stroke-width="2.5"/><path d="M0-58v22M0-58l-6 9M0-58l6 9" stroke="#17406B" stroke-width="3" fill="none"/><circle r="28" cy="12" fill="#fff" stroke="#17406B" stroke-width="3"/><path d="M-6 34V0h-5L0-12 11 0H6v34z" fill="none" stroke="#C8453A" stroke-width="2.5"/></g>' +
          '<g transform="rotate(' + rot + ') translate(0 12) rotate(' + (off - rot) + ')"><path d="M0-23L6 0H-6z" fill="#D8342A" stroke="#7A1A12" stroke-width="1.5"/><path d="M0 23L6 0H-6z" fill="#fff" stroke="#33404A" stroke-width="1.5"/></g></g></svg>';
      }
      var sl = SS.slider("Turn the map", 0, 355, 5, 0, function (v) { return v + "°"; }, function (v) { rot = +v; fb.reset(); draw(); });
      function round() { off = 5 * (6 + Math.floor(Math.random() * 60)); rot = 0; sl.set(0); draw(); }
      function check() {
        var d = deg(rot - off); d = Math.min(d, 360 - d); tries++;
        if (d <= 7) { wins++; if (wins === 3) { row.remove(); sl.remove(); api.finish(3, tries, "<p>Now the map matches the land: a trail on your right on the map is on your right in real life. Keep it that way as you walk, even if the words are upside down.</p>", "Three maps lined up!", true); } else { fb.say(true, "Red in the shed. The top of the map now points north. Here’s another one."); round(); } }
        else if (d >= 173) fb.say(false, "The white end is in the arrow, so your map is backward. Turn it halfway around.");
        else fb.say(false, "Keep turning until the red end of the needle fits inside the red outline.");
      }
      row.appendChild(SS.btn("It’s lined up", check)); body.appendChild(art); body.appendChild(sl); body.appendChild(row); body.appendChild(fb); round();
      api._o = function () { sl.set(off); rot = off; check(); };
    }, selftest: function (host, assert, api) { for (var i = 0; i < 3; i++) api._o(); assert(host.querySelector(".pl-end"), "orient ends"); } }));

  // ---------- north star ----------
  SS.add("p-star", SS.custom({ title: "Find the North Star", kind: "Night sky", intro: "The Big Dipper turns through the night, but it always points the same way. Tap the North Star in three different skies.",
    mount: function (body, api) {
      var wins = 0, tries = 0, box = h("div.pl-scene"), fb = SS.feedback(), hint = false;
      var D = [[-10, 128], [22, 122], [28, 92], [-12, 90]], H = [[48, 78], [66, 62], [92, 58]]; // cup and handle; the pointers are -10,128 (bottom) and -12,90 (lip); Polaris is at 0,0
      function rnd() {
        var a = [0, 90, 180, 270][Math.floor(Math.random() * 4)] + Math.random() * 60 - 30, r = a * Math.PI / 180;
        function T(p) { return [240 + p[0] * Math.cos(r) - p[1] * Math.sin(r), 160 + p[0] * Math.sin(r) + p[1] * Math.cos(r)]; }
        var pts = D.concat(H).map(T), s = '<svg viewBox="0 0 480 320"><rect width="480" height="320" fill="#13233F"/><path d="M0 306q60-20 120-6t130-6 130 4 100-6v28H0z" fill="#0A1222"/>', k, P = T([0, 0]);
        for (k = 0; k < 46; k++) s += '<circle cx="' + (Math.random() * 480).toFixed(0) + '" cy="' + (Math.random() * 286).toFixed(0) + '" r="1.3" fill="#9FB4D8"/>';
        if (hint) { var q = pts[0], w = pts[3]; s += '<path d="M' + q + "L" + P + '" stroke="#F2B632" stroke-width="2" stroke-dasharray="5 7"/><path d="M' + [pts[4], pts[5], pts[6]].reverse().join("L") + "L" + [pts[2], pts[1], pts[0], pts[3], pts[2]].join("L") + '" fill="none" stroke="#6F8BC0" stroke-width="2"/>'; }
        pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#fff"/>'; });
        var other = [[-150, -40], [120, -70], [-96, 60]].map(function (p) { return [SS.clamp(240 + p[0], 30, 450), SS.clamp(160 + p[1], 30, 260)]; }).filter(function (p) { return pts.every(function (z) { return Math.hypot(z[0] - p[0], z[1] - p[1]) > 34; }) && Math.hypot(p[0] - P[0], p[1] - P[1]) > 50; });
        [P].concat(other).forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fff"/>'; });
        SS.clear(box); box.appendChild(SS.svg(s + "</svg>"));
        SS.shuffle([[P, 1]].concat(other.map(function (p) { return [p, 0]; }), [[pts[6], 2], [pts[4], 2]])).forEach(function (o, i) {
          var b = h("button.pl-hot", { type: "button", "aria-label": "Star " + (i + 1), style: { left: (o[0][0] - 20) / 4.8 + "%", top: (o[0][1] - 20) / 3.2 + "%", width: "8.4%", height: "12.5%" }, onclick: function () { tap(o[1], b); } });
          if (o[1] === 1) b.setAttribute("data-ok", "1"); box.appendChild(b);
        });
      }
      function tap(k, b) {
        tries++;
        if (k === 1) { wins++; if (wins === 3) { api.finish(3, tries, "<p>Face the North Star and you’re facing north. East is on your right, west on your left and south behind you. Too cloudy to see the Dipper? Wait for a gap, or use another method in the morning.</p>", "You can find north at night.", true); [].forEach.call(box.querySelectorAll("button"), function (x) { x.disabled = true; }); } else { fb.say(true, "That’s it. Go on to the next sky."); rnd(); } }
        else { b.classList.add("fine"); fb.say(false, k === 2 ? "That star is part of the Dipper’s handle. Look at the other end, at the front of the cup." : "Find the Dipper first. Take the two stars at the front of its cup, and follow the line they make about five times as far."); }
      }
      body.appendChild(box); body.appendChild(fb); body.appendChild(h("p.pl-actions", SS.btn("Show me the Dipper", function () { hint = true; rnd(); }, "btn-outline"))); rnd();
    }, selftest: function (host, assert) { for (var i = 0; i < 3; i++) host.querySelector('.pl-hot[data-ok="1"]').click(); assert(host.querySelector(".pl-end"), "star ends"); } }));

  // ---------- gps ----------
  SS.add("p-gps", SS.custom({ title: "Follow the GPS", kind: "Simulation", intro: "Save camp, pick the overlook, then walk there. The GPS gives you a bearing and a distance. The lake and the cliff aren’t on its little screen, so look at the map too.",
    mount: function (body, api) {
      var W = 9, HH = 6, me = [1, 4], goal = [7, 1], camp = null, steps = 0, bumps = 0, art = SS.svg(""), out = h("div.pl-stat"), fb = SS.feedback(), row = h("p.pl-actions"), stage = 0;
      var block = { "4,2": "lake", "4,3": "lake", "5,2": "lake", "5,3": "lake", "3,3": "lake", "6,0": "cliff", "6,1": "cliff" };
      function brg(a, b) { return Math.round(((Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI) + 360) % 360); }
      function draw() {
        var s = '<svg viewBox="0 0 450 300"><rect width="450" height="300" fill="#DCEAD2"/><path d="M0 50H450M0 100H450M0 150H450M0 200H450M0 250H450M50 0V300M100 0V300M150 0V300M200 0V300M250 0V300M300 0V300M350 0V300M400 0V300" stroke="#C4D6B4"/><path d="M156 156q30-60 84-52t58 26q14 60-50 66t-92-40z" fill="#5B9BC8" stroke="#2F6FA8" stroke-width="3"/><path d="M302 4l12 22-10 22 14 24-10 24" stroke="#6B4A2A" stroke-width="6" fill="none"/><path d="M312 10l14-6M314 34l14-6M316 60l14-6M314 84l14-6" stroke="#6B4A2A" stroke-width="3"/>';
        if (camp) s += '<path d="M' + (camp[0] * 50 + 10) + " " + (camp[1] * 50 + 42) + 'l15-28 15 28z" fill="#C8453A" stroke="#7A2419" stroke-width="2"/>';
        s += '<path d="M' + (goal[0] * 50 + 25) + " " + (goal[1] * 50 + 44) + 'V10" stroke="#33404A" stroke-width="4"/>'.replace("V10", "v-34") + '<path d="M' + (goal[0] * 50 + 25) + " " + (goal[1] * 50 + 10) + 'l20 8-20 8z" fill="#F2B632" stroke="#8A6414" stroke-width="2"/><circle cx="' + (me[0] * 50 + 25) + '" cy="' + (me[1] * 50 + 25) + '" r="10" fill="#17406B" stroke="#fff" stroke-width="4"/></svg>';
        art.innerHTML = s; SS.clear(out);
        out.appendChild(h("div", h("b", (32.7 + (HH - me[1]) * 0.0009).toFixed(4) + ", " + (-97.4 + me[0] * 0.0011).toFixed(4)), h("span", "you are here")));
        if (stage > 1) { out.appendChild(h("div", h("b", brg(me, goal) + "°"), h("span", "bearing to go"))); out.appendChild(h("div", h("b", Math.round(Math.hypot(goal[0] - me[0], goal[1] - me[1]) * 100) + " m"), h("span", "straight line"))); }
      }
      var DIR = [["NW", -1, -1], ["N", 0, -1], ["NE", 1, -1], ["W", -1, 0], ["E", 1, 0], ["SW", -1, 1], ["S", 0, 1], ["SE", 1, 1]];
      function step(d) {
        var t = [me[0] + d[1], me[1] + d[2]], b = block[t.join()];
        if (t[0] < 0 || t[1] < 0 || t[0] >= W || t[1] >= HH) { fb.say(false, "That’s off the map."); return; }
        if (b) { bumps++; fb.say(false, b === "lake" ? "That’s the lake. The GPS points straight across it, but you can’t walk there. Go around, and check the bearing again." : "That’s a cliff edge. A straight line on a GPS isn’t always a path."); return; }
        me = t; steps++; draw();
        if (me.join() === goal.join()) { SS.clear(row); fb.reset(); api.finish(bumps ? (bumps > 2 ? 1 : 2) : 3, 3, "<p>You walked " + steps + " legs. The bearing changed every time you moved, so keep checking it. To get home, pick your camp waypoint and follow that. Carry a map and compass too, because batteries die.</p>", "You made it to the overlook.", true); }
        else fb.say(null, "Moved " + d[0] + ". New bearing: " + brg(me, goal) + "°.");
      }
      function menu() {
        SS.clear(row);
        if (stage === 0) row.appendChild(SS.btn("Mark camp as a waypoint", function () { camp = me.slice(); stage = 1; draw(); menu(); fb.say(true, "Always save where you started, so the GPS can bring you back."); }));
        else if (stage === 1) row.appendChild(SS.btn("Go to: Overlook", function () { stage = 2; draw(); menu(); fb.say(null, "0° is north, 90° is east, 180° is south, 270° is west. Which way will you walk?"); }));
        else DIR.forEach(function (d) { row.appendChild(SS.btn("Walk " + d[0], function () { step(d); }, "btn-outline")); });
      }
      body.appendChild(art); body.appendChild(out); body.appendChild(row); body.appendChild(fb); draw(); menu();
      api._g = function (n) { step(DIR.filter(function (d) { return d[0] === n; })[0]); };
    }, selftest: function (host, assert, api) { function p(t) { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === t; })[0].click(); } p("Mark camp as a waypoint"); p("Go to: Overlook"); ["E", "E", "E", "E", "NE", "NE", "N"].forEach(function (d) { api._g(d); }); assert(host.querySelector(".pl-end"), "gps ends"); assert(SS.best("p-gps") === 3, "gps 3 stars"); } }));

  // ---------- food, gear and trash ----------
  SS.add("p-gear", SS.sort({ title: "Pack the kitchen box", intro: "Dinner is spaghetti with meat sauce and a salad for eight, on a two-burner stove. What do you need it for?", take: 10, bins: [{ id: "cook", label: "To cook" }, { id: "serve", label: "To serve" }, { id: "safe", label: "To stay clean and safe" }, { id: "no", label: "Leave it home" }], cards: [
    c("Big pot with a lid", "cook", "Pasta needs lots of water, and the lid helps it boil sooner."), c("Large skillet", "cook", "To brown the meat."), c("Long-handled spoon", "cook", "Keeps your hand away from the heat."), c("Strainer", "cook", "Or use the lid, with hot pads and a grown-up nearby."), c("Tongs or a pasta fork", "serve", "So nobody uses their fingers."), c("Salad bowl", "serve", "Keep it away from the raw meat."), c("Food thermometer", "safe", "Ground beef needs 160°F."), c("Two cutting boards", "safe", "One for raw meat, one for the salad."), c("Hand soap and water", "safe", "Before you cook, and after you touch raw meat."), c("Three washtubs, soap and sanitizer", "safe", "Wash, rinse, sanitize."), c("Dutch oven and charcoal", "no", "Great for cobbler, but tonight’s on the stove. It’s heavy."), c("Glass serving dish", "no", "It breaks, and glass in a campsite is bad news.")] }));
  SS.add("p-trash", SS.sort({ title: "Clean up camp", intro: "Dinner’s over. Where does each thing go?", take: 9, bins: [{ id: "pack", label: "Trash bag, pack it out" }, { id: "rec", label: "Rinse and recycle at home" }, { id: "water", label: "Strain, then scatter 200 feet from water" }], cards: [
    c("Plastic wrap from the ground beef", "pack", "Seal it in a bag. Raw meat juice draws animals and germs."), c("Leftover spaghetti", "pack", "Animals learn fast. Don’t bury it or burn it."), c("Empty soup cans", "rec", "Rinse, crush and carry them out."), c("Aluminum foil with burnt cheese on it", "pack", "It doesn’t burn up in a fire. Take it home."), c("Plastic water bottles", "rec", "Crush them flat and take them home."), c("Dishwater with a little biodegradable soap", "water", "Strain out the food bits first. The bits go in the trash."), c("Food bits from the strainer", "pack", "Small, but animals can smell them."), c("Orange peels", "pack", "They can take months or longer to break down."), c("Rinse water", "water", "Fling it wide so it soaks in. Never pour it in a stream.")] }));
})();
