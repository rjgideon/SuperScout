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

  // ---------- pictures rendered in Blender (tools/figures/fishing3d) ----------
  var FIG = ((document.currentScript && document.currentScript.src) || "").replace(/assets\/play\/[^\/]*$/, "") + "assets/fig/fishing-";
  function pic(name, w, h, alt) { return '<img src="' + FIG + name + '.webp" width="' + w + '" height="' + h + '" alt="' + (alt || "") + '" style="display:block;max-width:100%;height:auto;margin:0 auto" loading="lazy">'; }

  // ---------- gear ----------
  var REEL_ALT = { spincast: "A closed, cone-shaped reel on top of the rod, with a button at the back", spinning: "An open reel hanging under the rod, with a wire bail over the spool", baitcast: "A low reel on top of the rod, with an open spool and a handle with two knobs", fly: "A wide, flat reel at the very end of the handle, under the rod" };
  function reel(kind) { return pic("reel-" + kind + "-close", 200, 70, REEL_ALT[kind]); }
  SS.add("fi-gear", SS.match({
    title: "Name the outfit", intro: "Match each reel to its name and what it's good for.", left: "Reel", right: "Outfit", take: 4,
    pairs: [
      [reel("spincast"), "Spincast: push the button to cast", "A closed reel on top of the rod. The easiest to learn on."],
      [reel("spinning"), "Spinning: flip the bail, then cast", "An open reel hanging under the rod. Light lures and bait, for almost any fish."],
      [reel("baitcast"), "Baitcasting: your thumb controls the spool", "A revolving spool on top. Heavier lures and line, but it tangles if you don't slow it."],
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
  var LURE_ALT = { spinner: "A wire lure with a spinning metal blade, red beads and a treble hook", spoon: "A curved gold metal lure with a treble hook", crank: "A fish-shaped plastic lure with a clear lip and two treble hooks", jig: "A heavy round head with a purple soft curly tail", worm: "A long purple soft plastic worm with the hook tucked into it", popper: "A yellow floating lure with a flat front face and two treble hooks" };
  function lure(kind) { return pic("lure-" + kind, 200, 70, LURE_ALT[kind]); }
  // ---------- tie an improved clinch knot, step by step ----------
  function kpic(step) { return '<span style="display:block;margin:0 0 6px">' + pic("clinch-" + step, 220, 94, "") + "</span>"; }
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
