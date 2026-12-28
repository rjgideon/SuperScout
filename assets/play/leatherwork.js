// needs: art.js firstaid.js plants.js firstaid-more.js
/* Activities for the Leatherwork guide. Facts follow tools/badges/leatherwork.txt and its sources. */
(function () {
  "use strict";
  var h = SS.h, A = SS.art;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // ---------- first aid ----------
  SS.add("lw-aid", SS.sim({ title: "Leather shop medic", kind: "First aid simulation", intro: "A slipped knife, a punch through a finger, a swallowed chemical, a splash on the skin. These patients come from other places, but the care is the same in a leather shop. Then practice on a real partner.", tools: SS.tools, scenes: ["kcut", "nail", "poison", "chem"].map(function (k) { return SS.cases[k]; }) }));

  // ---------- spot the hazards ----------
  var sk = A.skins[1];
  function bench() {
    var s = '<svg viewBox="0 0 480 300" role="img" aria-label="A leather workbench seen from above, with tools, a dye bottle, a glue can and a sandwich on it"><rect width="480" height="300" fill="#C89B6A"/>';
    for (var y = 18; y < 300; y += 26) s += '<path d="M0 ' + y + "q120 6 240 0t240 0" + '" stroke="#B4875A" stroke-width="2" fill="none"/>';
    s += '<path d="M0 292H480" stroke="#7A5A3A" stroke-width="6"/>';
    // cutting mat with leather, knife cutting toward the hand
    s += '<rect x="24" y="120" width="210" height="150" rx="6" fill="#3F7D5A"/><path d="M24 150h210M24 180h210M24 210h210M24 240h210M54 120v150M84 120v150M114 120v150M144 120v150M174 120v150M204 120v150" stroke="#5E9A77" stroke-width="1"/>';
    s += '<path d="M44 136h170v118H44z" fill="#D9A672" stroke="#8A5A3B" stroke-width="2"/><path d="M196 150Q150 180 110 212" stroke="#8A5A3B" stroke-width="2" stroke-dasharray="5 4" fill="none"/>';
    s += '<g transform="translate(182 150) rotate(48)"><rect x="-8" y="-40" width="16" height="44" rx="5" fill="#9AA5AE" stroke="#4A535C" stroke-width="2"/><path d="M-8 -40h16l-4 -10h-8z" fill="#C9D2DA" stroke="#4A535C"/><path d="M-3 4h6l-3 9z" fill="#E8EDF1" stroke="#4A535C"/></g>';
    s += A.handAt(sk, 92, 238, 50, 0.32, { side: "back", spread: 0.4 });
    // tipped dye bottle and puddle at the edge
    s += '<ellipse cx="420" cy="92" rx="44" ry="20" fill="#5B1E22" opacity=".85"/><path d="M450 96q10 40 6 70" stroke="#5B1E22" stroke-width="7" stroke-linecap="round" opacity=".8"/>';
    s += '<g transform="translate(384 72) rotate(-25)"><rect x="-14" y="-30" width="28" height="44" rx="6" fill="#7A2E2E" stroke="#3A1515" stroke-width="2"/><rect x="-8" y="14" width="16" height="8" fill="#3A1515"/></g><circle cx="356" cy="40" r="8" fill="#1B1F1D"/>';
    // open glue can and a sandwich beside it
    s += '<circle cx="300" cy="64" r="30" fill="#B7BFC6" stroke="#4A535C" stroke-width="3"/><circle cx="300" cy="64" r="24" fill="#E9D27A"/><path d="M300 64l34 -36" stroke="#8A5A3B" stroke-width="5"/>';
    s += '<path d="M232 30l50 4-30 40z" fill="#F1D59A" stroke="#A97E3E" stroke-width="2"/><path d="M234 34l44 4" stroke="#6FA04B" stroke-width="4"/>';
    // utility knife at the edge, blade out
    s += '<g transform="translate(300 270) rotate(-8)"><rect x="-40" y="-8" width="64" height="16" rx="5" fill="#F2C14E" stroke="#4A535C" stroke-width="2"/><path d="M24 -6l26 6-26 6z" fill="#E8EDF1" stroke="#4A535C" stroke-width="2"/></g>';
    // safe things: mallet, ruler, sponge bowl, closed bottle
    s += '<g transform="translate(330 170)"><rect x="-24" y="-16" width="48" height="32" rx="12" fill="#E8E2D6" stroke="#4A535C" stroke-width="2"/><rect x="24" y="-5" width="70" height="10" rx="4" fill="#8A5A3B"/></g>';
    s += '<rect x="250" y="210" width="200" height="22" fill="#E8EDF1" stroke="#4A535C" stroke-width="2"/><path d="M260 210v8M280 210v12M300 210v8M320 210v12M340 210v8M360 210v12M380 210v8M400 210v12M420 210v8M440 210v12" stroke="#4A535C" stroke-width="1.5"/>';
    s += '<circle cx="60" cy="56" r="34" fill="#E8EDF1" stroke="#4A535C" stroke-width="2"/><circle cx="60" cy="56" r="26" fill="#9CCBEA"/><rect x="46" y="44" width="28" height="22" rx="5" fill="#F2C14E"/>';
    s += '<circle cx="150" cy="56" r="18" fill="#2F5E8A" stroke="#17324D" stroke-width="2"/><circle cx="150" cy="56" r="9" fill="#17324D"/>';
    return s + "</svg>";
  }
  SS.add("lw-bench", SS.spot({
    title: "What's wrong at this bench?", intro: "Four things on this workbench could hurt someone. Find them, and leave the safe ones alone.", art: bench(), w: 480, h: 300,
    spots: [
      { x: 140, y: 190, r: 44, ok: true, name: "Cutting toward a hand", why: "The blade is heading straight at the fingers holding the leather. Keep your other hand out of the knife's path, beside or behind the cut, never in front of it." },
      { x: 410, y: 90, r: 46, ok: true, name: "Spilled, open dye", why: "Cap bottles between uses and stand them up. Spirit dyes stain skin, and their fumes can catch fire, so wipe spills and air the room." },
      { x: 270, y: 54, r: 46, ok: true, name: "Lunch next to the glue", why: "Never eat or drink at the bench. Contact cement and dye can get on your food and hands. Wash up first, and eat somewhere else." },
      { x: 310, y: 268, r: 40, ok: true, name: "Knife with the blade out, at the edge", why: "Retract or cover a blade the moment you put it down, and keep tools back from the edge so nothing falls onto feet." },
      { x: 340, y: 170, r: 34, ok: false, name: "Poly mallet", why: "A poly or rawhide mallet is the right tool for stamps and punches. A metal hammer would damage them." },
      { x: 350, y: 221, r: 30, ok: false, name: "Ruler", why: "A metal ruler is a safe straightedge for cuts, as long as your fingers stay on top of it." },
      { x: 60, y: 56, r: 34, ok: false, name: "Sponge and water", why: "That's how you case, or dampen, vegetable-tanned leather before tooling." },
      { x: 150, y: 56, r: 22, ok: false, name: "Capped bottle", why: "Closed and standing up. That's how every bottle should be." }
    ]
  }));

  // ---------- leather for the job ----------
  SS.add("lw-pick", SS.match({
    title: "Which leather for the job?", intro: "Match each project to the leather that suits it.", left: "Project", right: "Leather", take: 6,
    pairs: [
      ["A belt with a carved design", "Vegetable-tanned, 8 to 10 ounce", "Veg-tan takes tooling and holds the design. A belt needs to be thick and firm."],
      ["A soft jacket in a bright color", "Chrome-tanned", "Chrome tanning makes soft leather that comes in many colors. It won't hold a carved design."],
      ["Work boots for wet days", "Oil-tanned", "Oils and waxes worked in make it supple and help it shed water."],
      ["A fuzzy lining for a bag", "Split leather, sueded", "The inner layer of a split hide, brushed to a soft nap."],
      ["A drum head", "Rawhide", "Rawhide is cleaned and dried but not tanned, so it dries stiff and tight."],
      ["A small key fob to stamp", "Vegetable-tanned, 6 to 8 ounce", "Thinner veg-tan stamps well and is easy to cut for small pieces."],
      ["A wallet's inside pockets", "Vegetable- or chrome-tanned, 2 to 3 ounce", "Thin leather keeps a wallet from getting bulky."]
    ]
  }));

  // ---------- tooling order ----------
  SS.add("lw-tool", SS.sequence({
    title: "Tool a design", intro: "Put the steps for a carved and stamped key fob in order. Then do it for real on a scrap first.",
    steps: [
      { t: "Case the leather: dampen veg-tan with a sponge until the color returns almost to dry", why: "Leather that's just damp enough takes and holds impressions. Too wet, and they fade." },
      { t: "Transfer the pattern: trace it with a stylus through tracing film", why: "The stylus leaves a light line on the damp grain." },
      { t: "Cut the lines with a swivel knife, about half the leather's thickness", why: "Pull the knife toward you along the line with the blade upright, keeping your other hand out of its path." },
      { t: "Bevel and stamp, striking the tools with a poly or rawhide mallet", why: "Beveling pushes down one side of each cut, so the design stands up." },
      { t: "Let it dry completely", why: "Dye goes on evenly only when the leather is dry." },
      { t: "Dye, then let it dry again", why: "Wear gloves, and work where there's plenty of fresh air." },
      { t: "Apply a finish", why: "A top coat seals the dye and protects the leather." },
      { t: "Punch the hole and set the snap or rivet", why: "Last, so the hardware doesn't get dye or finish on it." }
    ]
  }));

  // ---------- braid it ----------
  var COL = ["#8A5A3B", "#2F6FA8", "#D9A066"];
  SS.add("lw-braid", SS.custom({
    title: "Three-strand plait", kind: "Try it", intro: "The basic plait: an outside strand crosses over the middle one, first from one side, then the other. Build twelve crossings. Watch what happens if you take the same side twice.",
    mount: function (body, api) {
      var order = [0, 1, 2], steps = [], right = 0, wrongs = 0, art = SS.svg(""), fb = SS.feedback(), N = 12;
      function draw() {
        var s = '<svg viewBox="0 0 220 360" role="img" aria-label="A three-strand plait, ' + steps.length + ' crossings long"><rect width="220" height="360" fill="#F4F6F8"/><rect x="70" y="8" width="80" height="12" rx="3" fill="#4A535C"/>';
        var pos = [0, 1, 2], X = [80, 110, 140], y = 20, dy = 26;
        for (var i = 0; i < 3; i++) s += '<path d="M' + X[i] + " 20v6" + '" stroke="' + COL[i] + '" stroke-width="12" stroke-linecap="round"/>';
        y = 26;
        steps.forEach(function (st, k) {
          var a = st === "L" ? 0 : 2, outer = pos[a], mid = pos[1], bad = k > 0 && st === steps[k - 1];
          // the middle strand goes under, drawn first; the outer strand crosses over it
          s += '<path d="M' + X[1] + " " + y + "C" + X[1] + " " + (y + dy / 2) + " " + X[a] + " " + (y + dy / 2) + " " + X[a] + " " + (y + dy) + '" stroke="' + COL[mid] + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
          s += '<path d="M' + X[2 - a] + " " + y + "V" + (y + dy) + '" stroke="' + COL[pos[2 - a]] + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
          s += '<path d="M' + X[a] + " " + y + "C" + X[a] + " " + (y + dy / 2) + " " + X[1] + " " + (y + dy / 2) + " " + X[1] + " " + (y + dy) + '" stroke="#1B1F1D" stroke-width="15" fill="none" stroke-linecap="round" opacity=".35"/><path d="M' + X[a] + " " + y + "C" + X[a] + " " + (y + dy / 2) + " " + X[1] + " " + (y + dy / 2) + " " + X[1] + " " + (y + dy) + '" stroke="' + COL[outer] + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
          if (bad) s += '<circle cx="' + (X[1] + (a ? 22 : -22)) + '" cy="' + (y + dy / 2) + '" r="10" fill="none" stroke="#C0392B" stroke-width="3"/>';
          var t = pos[a]; pos[a] = pos[1]; pos[1] = t; y += dy;
        });
        art.innerHTML = s + "</svg>";
      }
      function go(side) {
        if (steps.length >= N) return;
        var ok = !steps.length || steps[steps.length - 1] !== side; if (ok) right++; else wrongs++;
        steps.push(side); draw();
        fb.say(ok, ok ? (steps.length === N ? "Twelve crossings. Tie it off or set an end cap." : "Good. Now the other side.") : "Same side twice just swaps those two strands back, and the plait unravels into a twist. Alternate sides.");
        if (steps.length === N) { lb.disabled = rb.disabled = true; api.finish(right, N, "<p>Keep an even pull on every crossing so the plait stays the same width. The four-strand round braid in the guide works the same way: one rule, repeated from alternating sides.</p>"); }
      }
      var lb = SS.btn("Left over middle", function () { go("L"); }), rb = SS.btn("Right over middle", function () { go("R"); });
      art.style.maxWidth = "220px"; art.style.margin = "0 auto";
      body.appendChild(art); body.appendChild(h("p.pl-actions", lb, rb)); body.appendChild(fb); draw();
      api._play = function () { for (var i = 0; i < N; i++) (i % 2 ? rb : lb).click(); };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("lw-braid") === 3, "alternating sides earns three stars"); }
  }));

  // ---------- leather or synthetic ----------
  SS.add("lw-vs", SS.sort({
    title: "Leather or synthetic?", intro: "Requirement 5c asks for the advantages and disadvantages of each. Sort each point to the material it favors.", take: 8,
    bins: [{ id: "lea", label: "Favors leather" }, { id: "syn", label: "Favors synthetic" }],
    cards: [
      c("Lasts for decades with care", "lea", "Good leather can outlive its owner, and can be repaired and reconditioned."),
      c("Breathes, so shoes are less sweaty", "lea", "Leather lets moisture vapor pass through."),
      c("Molds to your foot or hand over time", "lea", "That's why a baseball glove gets better with use."),
      c("Costs less to buy", "syn", "Synthetics are usually cheaper up front."),
      c("Shrugs off a soaking with little care", "syn", "Many synthetics need no conditioning after getting wet."),
      c("No animal products", "syn", "Some people choose synthetics for that reason."),
      c("Can be carved and stamped", "lea", "Vegetable-tanned leather holds tooled designs. Synthetics don't."),
      c("Often lighter for the same job", "syn", "Many synthetic boots and gloves weigh less."),
      c("Ages to a richer color", "lea", "Veg-tan darkens in sunlight and with handling, called a patina.")
    ]
  }));
})();
