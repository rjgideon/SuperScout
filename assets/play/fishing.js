// needs: art.js firstaid.js plants.js firstaid-more.js
/* Activities for the Fishing guide. Facts follow MedlinePlus on fishhooks, Take Me Fishing on releasing fish, state
   wildlife agencies on knots, lures and bait; see tools/badges/fishing.txt. */
(function () {
  "use strict";
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- first aid ----------
  SS.add("fi-aid", SS.sim({ title: "Lakeside first aid", kind: "First aid simulation", intro: "A hook in a hand, a sting, too much sun and a cold, wet afternoon. Care for each one, then practice on a real partner.", tools: SS.tools, scenes: ["hook", "sting", "heatex", "sunburn", "hypo"].map(function (k) { return SS.cases[k]; }) }));

  // ---------- hook: remove it or not ----------
  SS.add("fi-hook", SS.sort({
    title: "Out here, or at the doctor?", intro: "For each hook, decide: can it come out at the lake, or does it stay in for a doctor? Removal at the lake is for a trained adult.", take: 8,
    bins: [{ id: "here", label: "Can come out here" }, { id: "doc", label: "Leave it in, get medical care" }],
    cards: [
      c("In the arm, and the barb never went under the skin", "here", "Back it out the way it went in."),
      c("In the arm, just under the skin, past the barb", "here", "A trained adult can use the string method or push it through and cut the barb."),
      c("In the eyelid", "doc", "Anything in or near an eye is an emergency. Cover it with a cup that doesn't touch it, and go to the emergency room."),
      c("Buried deep in the palm", "doc", "Pad around it so it can't move, and go to a clinic, where they can numb it."),
      c("In a knuckle, over the joint", "doc", "Joints and tendons can be damaged. Leave it in."),
      c("Near a big vein on the wrist", "doc", "Don't risk the blood vessel. Leave it for medical care."),
      c("A treble hook with two points in the skin", "doc", "Several points make it much harder. Cut the line, pad it, and get care."),
      c("Snagged in a sleeve, not the skin", "here", "Cut or back it out of the fabric. No first aid needed, but check the skin."),
      c("In the earlobe", "doc", "The string method needs skin held firm against something flat. An earlobe can't be, so leave it for a doctor.")
    ]
  }));

  // ---------- safety practices ----------
  SS.add("fi-safe", SS.sort({
    title: "Safe on the bank?", intro: "Sort what this crew is doing at the lake.", take: 10,
    bins: [{ id: "safe", label: "Safe practice" }, { id: "risk", label: "Asking for trouble" }],
    cards: [
      c("Looking behind before every cast", "safe", "Hooks catch faces and ears on the backcast."),
      c("Wearing a life jacket in the canoe", "safe", "Always, in any boat."),
      c("Casting while a friend stands right behind you", "risk", "Keep friends out of your casting zone."),
      c("Using pliers to take a hook out of a fish's mouth", "safe", "Fingers stay away from the hook and the teeth."),
      c("Fishing alone on a steep, slippery rock without telling anyone", "risk", "Fish with a buddy, and tell someone where you'll be."),
      c("Packing up at the first rumble of thunder", "safe", "A rod is a long conductor. Wait 30 minutes after the last thunder."),
      c("Leaving a tangle of line and hooks on the dock", "risk", "Someone steps on the hook, or a bird gets tangled. Pack it out."),
      c("Wearing sunglasses and a hat", "safe", "They protect your eyes from hooks and from the sun."),
      c("Walking with the hook dangling from the rod tip", "risk", "Hook it onto the hook keeper, or a guide, and walk with the tip forward and up."),
      c("Carrying a small first aid kit in the tackle box", "safe", "Cuts and hooks happen. Be ready."),
      c("Wading in fast water in big rubber boots", "risk", "Boots fill with water. Stay out of fast water, and wear a life jacket near it.")
    ]
  }));

  // ---------- gear ----------
  function reel(kind) {
    var s = '<svg viewBox="0 0 200 70" width="200" height="70"><rect width="200" height="70" rx="6" fill="#F4F6F8"/>';
    if (kind === "spincast") s += '<path d="M10 44H190" stroke="#33404A" stroke-width="4"/><path d="M70 40Q70 14 100 14L142 28V38Q100 42 70 40Z" fill="#5E6B75" stroke="#1B1F1D" stroke-width="1.5"/><rect x="58" y="32" width="12" height="7" rx="3" fill="#C8453A"/>';
    if (kind === "spinning") s += '<path d="M10 20H190" stroke="#33404A" stroke-width="4"/><path d="M96 20v12" stroke="#33404A" stroke-width="4"/><ellipse cx="96" cy="46" rx="22" ry="16" fill="#33404A"/><rect x="116" y="36" width="18" height="22" rx="3" fill="#9AA5AE" stroke="#1B1F1D"/><path d="M114 38q20 -20 40 0" fill="none" stroke="#C9D2DA" stroke-width="3"/>';
    if (kind === "bait") s += '<path d="M10 44H190" stroke="#33404A" stroke-width="4"/><rect x="66" y="16" width="70" height="28" rx="12" fill="#2F6FA8" stroke="#1B1F1D" stroke-width="1.5"/><rect x="82" y="22" width="38" height="16" rx="3" fill="#9AA5AE"/>';
    if (kind === "fly") s += '<path d="M10 20H190" stroke="#33404A" stroke-width="4"/><circle cx="30" cy="40" r="20" fill="#4A535C" stroke="#1B1F1D" stroke-width="1.5"/><circle cx="30" cy="40" r="7" fill="#9AA5AE"/><path d="M60 46q60 -30 120 0" fill="none" stroke="#E8743B" stroke-width="3"/>';
    return s + "</svg>";
  }
  SS.add("fi-gear", SS.match({
    title: "Name the outfit", intro: "Match each reel to its name and what it's good for.", left: "Reel", right: "Outfit", take: 4,
    pairs: [
      [reel("spincast"), "Spincast: push the button to cast", "A closed reel on top of the rod. The easiest to learn on."],
      [reel("spinning"), "Spinning: flip the bail, then cast", "An open reel hanging under the rod. Light lures and bait, for almost any fish."],
      [reel("bait"), "Baitcasting: your thumb controls the spool", "A revolving spool on top. Heavier lures and line, but it tangles if you don't slow it."],
      [reel("fly"), "Fly: the heavy line carries the fly", "The reel sits at the very end of the handle, under the rod."]
    ]
  }));

  // ---------- knots ----------
  SS.add("fi-knots", SS.match({
    title: "Which knot?", intro: "Match each job to the knot for it.", left: "Job", right: "Knot", take: 5,
    pairs: [
      ["Tie fresh line onto an empty reel", "Arbor knot", "Two overhand knots: one around the line, one in the tag end, snugged down on the spool."],
      ["Tie on a hook with five turns around the line", "Improved clinch knot", "Through the eye, five turns, back through the first loop and then the big loop."],
      ["Tie on a lure with doubled line, extra strong", "Palomar knot", "Double the line through the eye, overhand knot, pass the loop over the lure."],
      ["Join braided line to a clear leader", "Uni to uni knot", "Overlap the two lines and tie a uni knot with each one around the other."],
      ["One knot for a hook, lure or swivel, tied with wraps inside a loop", "Uni knot", "Make a loop, wrap the tag through it several times, and slide it down to the eye."]
    ]
  }));

  // ---------- lures ----------
  function lure(kind) {
    var s = '<svg viewBox="0 0 200 70" width="200" height="70"><rect width="200" height="70" rx="6" fill="#DCEBF5"/>';
    var hook = function (x, y) { return '<path d="M' + x + " " + y + "v12q0 8 -7 8t-7 -8" + '" fill="none" stroke="#33404A" stroke-width="2"/>'; };
    if (kind === "spinner") s += '<path d="M30 35H150" stroke="#4A535C" stroke-width="2"/><ellipse cx="70" cy="28" rx="16" ry="8" fill="#C9D2DA" stroke="#4A535C" stroke-width="1.5" transform="rotate(-20 70 28)"/><circle cx="96" cy="35" r="5" fill="#C8453A"/><circle cx="108" cy="35" r="5" fill="#C8453A"/><path d="M118 35h20" stroke="#E8743B" stroke-width="6"/>' + hook(148, 35);
    if (kind === "spoon") s += '<path d="M40 35Q80 14 140 30Q80 52 40 35Z" fill="#E0B451" stroke="#8A6A20" stroke-width="2"/><path d="M60 34Q90 26 120 31" stroke="#C8453A" stroke-width="4" fill="none"/>' + hook(148, 34);
    if (kind === "crank") s += '<path d="M44 34Q60 18 110 20Q140 24 140 34Q140 46 110 48Q60 50 44 34Z" fill="#6FA04B" stroke="#2F5A1E" stroke-width="2"/><path d="M44 34L24 44L30 30Z" fill="#E8EDF1" stroke="#4A535C"/><circle cx="58" cy="30" r="4" fill="#1B1F1D"/>' + hook(90, 48) + hook(130, 46);
    if (kind === "jig") s += '<circle cx="60" cy="35" r="12" fill="#2B3238"/><circle cx="56" cy="32" r="3" fill="#F2C14E"/><path d="M70 35Q110 22 150 38Q110 30 72 40Z" fill="#8E44AD"/><path d="M72 36Q110 46 152 32" stroke="#8E44AD" stroke-width="4" fill="none"/>' + '<path d="M60 23v-8" stroke="#33404A" stroke-width="2"/>';
    if (kind === "worm") s += '<path d="M30 40Q50 20 80 36T130 34Q150 30 170 40" stroke="#5B3A8E" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M28 38h10" stroke="#33404A" stroke-width="2"/>';
    if (kind === "popper") s += '<path d="M150 34Q140 18 90 20Q50 22 44 34Q50 46 90 48Q140 50 150 34Z" fill="#F2C14E" stroke="#8A6A20" stroke-width="2"/><ellipse cx="46" cy="34" rx="4" ry="11" fill="#C8453A"/><circle cx="60" cy="29" r="4" fill="#1B1F1D"/><path d="M10 38h30" stroke="#fff" stroke-width="3"/>' + hook(110, 48);
    return s + "</svg>";
  }
  // ---------- tie an improved clinch knot, step by step ----------
  function kpic(step) {
    var B = "#2F6FA8", R = "#C8453A", D = "#33404A", s = '<svg viewBox="0 0 150 64" width="220" height="94" style="display:block;max-width:100%;height:auto;margin:0 0 6px" aria-hidden="true"><rect width="150" height="64" rx="6" fill="#F4F6F8"/>';
    s += '<path d="M0 50 Q8 50 14 40" fill="none" stroke="' + D + '" stroke-width="4"/><circle cx="22" cy="32" r="8" fill="none" stroke="' + D + '" stroke-width="4"/>';
    var tight = step >= 5, x0 = tight ? 34 : 42, gap = tight ? 4 : 9;
    s += '<path d="M22 32 H146" stroke="' + B + '" stroke-width="3"/>';
    if (step === 1) s += '<path d="M22 32 Q20 42 34 42 H112" fill="none" stroke="' + R + '" stroke-width="3"/>';
    if (step >= 2) {
      s += '<path d="M22 32 Q22 41 ' + x0 + ' 41" fill="none" stroke="' + R + '" stroke-width="3"/>';
      for (var i = 0; i < 5; i++) s += '<ellipse cx="' + (x0 + i * gap) + '" cy="32" rx="' + (tight ? 2.4 : 3.5) + '" ry="9" fill="none" stroke="' + R + '" stroke-width="2.6"/>';
      var end = x0 + 4 * gap + 4;
      if (step === 2) s += '<path d="M' + end + ' 38 Q' + (end + 14) + ' 46 ' + (end + 26) + ' 52" fill="none" stroke="' + R + '" stroke-width="3"/>';
      if (step === 3) s += '<path d="M' + end + ' 38 Q' + (end + 22) + ' 58 70 58 Q40 58 31 40 L31 28" fill="none" stroke="' + R + '" stroke-width="3"/>';
      if (step === 4) s += '<path d="M' + end + ' 38 Q' + (end + 22) + ' 58 70 58 Q40 58 31 40 L31 26 Q44 10 80 12" fill="none" stroke="' + R + '" stroke-width="3"/>';
      if (step === 5) s += '<path d="M30 26 Q34 14 52 14" fill="none" stroke="' + R + '" stroke-width="3"/><path d="M118 22 l14 10 -14 10" fill="none" stroke="' + D + '" stroke-width="2.5"/><path d="M60 10 q6 -6 10 0 q4 6 10 0" fill="none" stroke="#5FA8D8" stroke-width="2"/>';
      if (step === 6) s += '<path d="M30 26 L34 22" stroke="' + R + '" stroke-width="3"/><path d="M40 12 l8 8 M48 12 l-8 8" stroke="' + D + '" stroke-width="2"/>';
    }
    return s + "</svg>";
  }
  SS.add("fi-clinch", SS.sequence({
    title: "Tie an improved clinch knot", intro: "The blue line goes to the reel, and the red end is the tag end you tie with. Put the pictures in order, then tie it for real.",
    steps: [
      { t: kpic(1) + "Pass the line through the eye of the hook and pull about 6 inches through", why: "You need a long tag end to make the wraps." },
      { t: kpic(2) + "Wrap the tag end around the standing line 5 times", why: "Five turns grip the line. Fewer can slip." },
      { t: kpic(3) + "Bring the tag end back and push it through the small loop just above the eye", why: "This loop is right next to the eye, below the first wrap." },
      { t: kpic(4) + "Then tuck the tag end through the big loop you just made", why: "That extra tuck is the “improved” part. It locks the knot." },
      { t: kpic(5) + "Wet the knot, then pull the standing line so the wraps slide down snug", why: "Spit or water stops friction from heating and weakening the line." },
      { t: kpic(6) + "Trim the tag end, leaving about 1/8 inch", why: "A short stub won't catch weeds, but leaves a little to spare." }
    ]
  }));

  SS.add("fi-lures", SS.match({
    title: "Name the lure", intro: "Match each lure to its name and how you'd fish it.", left: "Lure", right: "How to fish it", take: 6,
    pairs: [
      [lure("spinner"), "Spinner: reel just fast enough to keep the blade turning", "The spinning blade flashes and thumps. Great for trout and panfish."],
      [lure("spoon"), "Spoon: let it wobble and flutter like a hurt minnow", "A curved piece of metal. Cast and reel, or let it flutter down."],
      [lure("crank"), "Crankbait: the lip makes it dive as you reel", "Change your speed, and bump it off rocks and logs."],
      [lure("jig"), "Jig: let it sink, then hop it along the bottom", "A weighted head with a soft tail. Works for nearly every fish."],
      [lure("worm"), "Plastic worm: point hidden, crawled slowly through weeds", "Rigged weedless, it slides over plants without snagging."],
      [lure("popper"), "Topwater popper: twitch it so it splashes on the surface", "It floats. Wait for the splash of a strike before you set the hook."]
    ]
  }));

  // ---------- release ----------
  SS.add("fi-release", SS.sequence({
    title: "Let it go", intro: "You've caught a bass you're going to release. Put the steps in order.",
    steps: [
      { t: "Wet your hands, or use a rubber net", why: "Dry hands and towels strip the slime that protects the fish." },
      { t: "Keep it in the water, or lift it only briefly", why: "Every second out of the water is a second without air." },
      { t: "Hold it level, gently, with fingers away from the gills and eyes", why: "Squeezing or hanging it by the jaw can hurt it." },
      { t: "Back the hook out with pliers", why: "If it's swallowed deep, cut the line close to the mouth instead." },
      { t: "Hold it upright in the water, facing into any current", why: "Water flows over the gills and the fish gets its strength back." },
      { t: "Let it swim away on its own", why: "When it kicks free, it's ready." }
    ]
  }));

  // ---------- sportsmanship ----------
  SS.add("fi-sport", SS.sort({
    title: "Good sport?", intro: "Sort each choice at the lake.", take: 10,
    bins: [{ id: "good", label: "Good sportsmanship" }, { id: "poor", label: "Poor sportsmanship" }],
    cards: [
      c("Cutting through a farmer's pasture because it's a shortcut to the creek", "poor", "That's trespassing. Ask first, every time."),
      c("Picking up an old tangle of someone else's line", "good", "Leave the spot cleaner than you found it. Loose line kills birds and turtles."),
      c("Keeping one fish more than the daily limit, since nobody's checking", "poor", "Follow the rules when nobody's watching. Limits keep fishing good for everyone."),
      c("Giving the angler already there plenty of room", "good", "Don't crowd a spot someone else is fishing."),
      c("Dumping leftover minnows into the lake", "poor", "Released bait can spread disease and invasive species. Put it in the trash."),
      c("Releasing an undersized fish gently and quickly", "good", "That's the rule, done right."),
      c("Shouting and playing music loud on the bank", "poor", "Other people came for the quiet, and noise spooks fish."),
      c("Buying a license before the trip", "good", "It's the law, and the money pays for stocking and access."),
      c("Packing out every hook, wrapper and bait cup", "good", "Dispose of waste properly: what you bring in, you take out."),
      c("Wading through a stream where fish are guarding their nests", "poor", "Respect wildlife. Stay off spawning beds.")
    ]
  }));
})();
