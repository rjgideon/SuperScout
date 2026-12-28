// needs: art.js fp-prints.js
/* Activities for the Fingerprinting guide. The ridge drawings come from fp-prints.js, which tools/figures/fingerprinting.py makes. */
(function () {
  "use strict";
  var h = SS.h, FP = window.FP;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  var INK = "#2A2F36";

  // ---------- history ----------
  SS.add("fp-time", SS.sequence({
    title: "Fingerprint timeline", intro: "From clay seals to computer searches. Put these in the order they happened.",
    steps: [
      { t: "Fingerprints pressed into clay seals and contracts", why: "Ancient Babylon and China used them as a mark, like a signature, long before anyone studied them." },
      { t: "Herschel has people put handprints on contracts in India", why: "1858. William Herschel, a British official, used them so people couldn’t deny what they had signed." },
      { t: "Faulds suggests ink prints could catch criminals", why: "1880. Henry Faulds, a doctor in Japan, wrote about it in the journal Nature." },
      { t: "Galton publishes the book Finger Prints", why: "1892. Francis Galton argued prints don’t change and are never repeated, and sorted them into arches, loops and whorls." },
      { t: "Scotland Yard starts filing prints with the Henry system", why: "1901. The system was built in India by Azizul Haque, Hem Chandra Bose and Edward Henry." },
      { t: "The FBI sets up its Identification Division", why: "1924. Fingerprint cards from across the country were brought together in Washington, D.C." },
      { t: "The FBI’s NGI system replaces its older computer search", why: "2014. Next Generation Identification searches fingerprints, palm prints and more, much faster." }
    ]
  }));

  // ---------- civil and criminal ----------
  SS.add("fp-civil", SS.sort({
    title: "Civil or criminal?", intro: "Every set of prints is taken for a reason. Sort each one by why it was taken.", take: 8,
    bins: [{ id: "civ", label: "Civil identification", hint: "Jobs, licenses, service, travel" }, { id: "crim", label: "Criminal identification", hint: "Arrests and crime scenes" }],
    cards: [
      c("A new teacher gets printed for a background check", "civ", "Nobody is accused of anything. The check is part of getting the job."),
      c("Prints taken when someone is arrested", "crim", "Arrest prints go into criminal files, with the charge."),
      c("A print lifted from a broken window after a burglary", "crim", "A print left at a crime scene is called a latent print. Police search it against criminal files."),
      c("Someone joins the military", "civ", "Service members are printed to confirm who they are."),
      c("A nurse applies for a state license", "civ", "Many licenses that involve trust, like nursing, need a background check."),
      c("A youth coach volunteers and gets checked", "civ", "Checks like this protect kids. They're civil."),
      c("Prints on a stolen car are compared with a suspect’s", "crim", "This is evidence for a criminal case."),
      c("A person applies to live in the U.S. permanently", "civ", "Immigration paperwork uses civil prints to confirm identity."),
      c("A detective searches a crime scene print against files", "crim", "That’s a one-to-many search of criminal records.")
    ]
  }));

  // ---------- AFIS and access ----------
  SS.add("fp-search", SS.sort({
    title: "Search everyone, or check one?", intro: "A police system searches a print against millions to find who it is. A lock checks one finger against the few it already knows. Which is which?", take: 8,
    bins: [{ id: "many", label: "Search the files (AFIS)", hint: "Who is this?" }, { id: "one", label: "Check at the door (biometric lock)", hint: "Are you who you say?" }],
    cards: [
      c("Your phone unlocks with your thumb", "one", "The phone only compares your finger with the few prints you saved on it."),
      c("A crime scene print is searched against the state’s records", "many", "The examiner doesn’t know who left it, so the computer searches everyone and returns a short list."),
      c("A lab door opens for staff who enrolled their fingers", "one", "It checks you against the people allowed in, then opens or stays shut."),
      c("An airport gate compares your face with your passport photo", "one", "That’s a one-to-one check. Biometrics aren’t only fingerprints."),
      c("A background check searches FBI files for a match", "many", "The person gives their name, but the search runs on their prints, so a fake name won’t hide a record."),
      c("A laptop asks for your fingerprint to sign in", "one", "It stores a coded template of your print, and checks only you."),
      c("The computer returns ten possible matches, and a trained examiner compares them by eye", "many", "AFIS suggests candidates. A person makes the identification."),
      c("A school lunch line pays with a finger scan", "one", "It checks you against the students enrolled.")
    ]
  }));

  // ---------- tokens, passwords and biometrics ----------
  SS.add("fp-keys", SS.sort({
    title: "Have, know or are?", intro: "There are three ways to prove who you are: something you <strong>have</strong>, something you <strong>know</strong> and something you <strong>are</strong>. Sort each one.", take: 9,
    bins: [{ id: "have", label: "Something you have", hint: "a token" }, { id: "know", label: "Something you know", hint: "a password" }, { id: "are", label: "Something you are", hint: "a biometric" }],
    cards: [
      c("A house key", "have", "Anyone holding it gets in, which is why you keep it safe."),
      c("A badge you tap at the door", "have", "Lose it, and someone else can tap in."),
      c("A code texted to your phone", "have", "It proves you have your phone."),
      c("Your locker combination", "know", "Easy to change if someone learns it."),
      c("A PIN for a debit card", "know", "Together with the card, it’s two kinds at once."),
      c("A long passphrase", "know", "Strong if it’s long and only yours."),
      c("Your fingerprint", "are", "You can’t forget it, but if it’s copied you can’t change it either."),
      c("Your face", "are", "Phones and airports use it."),
      c("The pattern in the colored part of your eye", "are", "That’s an iris scan."),
      c("Your voice saying a set phrase", "are", "Some banks use voice checks on the phone.")
    ]
  }));

  // ---------- read the pattern ----------
  function fingerArt(key, flip, show) {
    var p = FP.prints[key], s = '<svg viewBox="0 0 200 240" role="img" aria-label="A fingerprint to classify"><rect width="200" height="240" fill="#FFFDF8"/>';
    s += '<g transform="' + (flip ? "translate(200 0) scale(-1 1)" : "") + '"><path d="' + p.d + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
    if (show) {
      p.deltas.forEach(function (d) { s += '<path d="M' + d[0] + " " + (d[1] - 9) + 'l8 14h-16z" fill="#2F6FA8" stroke="#fff" stroke-width="2"/>'; });
      if (p.cores.length) { var cx = 0, cy = 0; p.cores.forEach(function (q) { cx += q[0]; cy += q[1]; }); if (key === "double") p.cores.forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" fill="#C0392B" stroke="#fff" stroke-width="2"/>'; }); else s += '<circle cx="' + cx / p.cores.length + '" cy="' + cy / p.cores.length + '" r="6" fill="#C0392B" stroke="#fff" stroke-width="2"/>'; }
    }
    return s + "</g></svg>";
  }
  // a real hand, palm toward you, with the fingertip ringed. A.palm draws a palm with the thumb on the left, which is a left hand seen palm side. Mirrored, it is a right hand.
  function handArt(left, n) {
    var A = SS.art, sk = A.skins[n % A.skins.length], t = A.tips[0];
    var s = '<svg viewBox="0 0 360 300" role="img" aria-label="' + (left ? "Your left hand, palm toward you, thumb on the left" : "Your right hand, palm toward you, thumb on the right") + '"><g transform="' + (left ? "" : "translate(360 0) scale(-1 1)") + '">';
    s += A.palm(sk) + '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="24" fill="none" stroke="#C0392B" stroke-width="5"/></g>';
    s += '<text x="180" y="296" font-family="Arial" font-size="26" font-weight="700" text-anchor="middle" fill="#1B1F1D">' + (left ? "Left hand" : "Right hand") + "</text></svg>";
    return s;
  }
  var NAMES = { arch: "Plain arch", tented: "Tented arch", radial: "Radial loop", ulnar: "Ulnar loop", whorl: "Plain whorl", pocket: "Central pocket loop", double: "Double loop" };
  var WHY = {
    arch: "Ridges come in one side, rise in the middle and leave the other side. No core, no delta.",
    tented: "Like an arch, but the middle shoots up in a sharp point, like a tent pole.",
    radial: "The loop opens toward your <strong>thumb</strong>. The radius is the forearm bone on the thumb side.",
    ulnar: "The loop opens toward your <strong>little finger</strong>. The ulna is the forearm bone on the little-finger side. This is the most common pattern of all.",
    whorl: "Ridges circle all the way round, and a line from one delta to the other crosses the circles.",
    pocket: "It looks like a loop with a small whorl tucked inside. A line between the deltas passes under the circles without touching them.",
    double: "Two loops wrapped around each other, like an S. Two cores, two deltas."
  };
  // print, mirrored?, left hand (thumb on the left)?, answer. An unmirrored loop opens to the left.
  var ROUNDS = [["loop", false, true, "radial"], ["arch", false, true, "arch"], ["whorl", false, false, "whorl"], ["loop", false, false, "ulnar"], ["tented", false, true, "tented"], ["loop", true, true, "ulnar"], ["pocket", false, true, "pocket"], ["double", false, false, "double"], ["loop", true, false, "radial"]];
  SS.add("fp-read", SS.custom({
    title: "Read the ridges", kind: "Investigate", intro: "Fingerprint examiners classify a print by finding its <strong>deltas</strong> (where ridges split around a triangle) and its <strong>core</strong> (the center). Count the deltas first, then name the pattern. Each print is shown the way you’d see it on your own finger, palm toward you.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === ROUNDS.length) { api.finish(score, ROUNDS.length * 2, "<p>Arches have no delta, loops have one and whorls have two. Now try it with your own fingers and a magnifying glass. Press a fingertip on a pencil-shaded square of paper first, so the ridges show.</p>"); return; }
        var r = ROUNDS[n], art = SS.svg(fingerArt(r[0], r[1], false)), want = FP.prints[r[0]].deltas.length;
        art.style.cssText = "flex:1 1 160px;max-width:230px";
        var hand = SS.svg(handArt(r[2], n)); hand.style.maxWidth = "150px";
        stage.appendChild(h("p.pl-nodeh", "Print " + (n + 1) + " of " + ROUNDS.length));
        stage.appendChild(h("div", { style: "display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center" }, art, h("div", { style: "flex:0 1 160px" }, hand, h("p", { style: "font-size:16px;margin:.25rem 0 0" }, r[2] ? "Your left hand, palm toward you. The thumb is on the left." : "Your right hand, palm toward you. The thumb is on the right."))));
        var q = h("p.pl-q", "How many deltas do you see?"), ch = h("div.pl-choices");
        stage.appendChild(q); stage.appendChild(ch);
        [0, 1, 2].forEach(function (k) {
          ch.appendChild(h("button.pl-choice", { type: "button", "data-k": k, onclick: function () {
            var ok = k === want; if (ok) score++;
            fb.say(ok, (ok ? "" : "Look again. ") + (want === 0 ? "No deltas here: the ridges flow straight across." : want === 1 ? "One delta, marked in blue." : "Two deltas, one on each side.") + " The core is red.");
            art.innerHTML = fingerArt(r[0], r[1], true);
            SS.clear(ch); name();
          } }, k === 0 ? "None" : k === 1 ? "One" : "Two"));
        });
        function name() {
          q.textContent = "Now name the pattern.";
          Object.keys(NAMES).forEach(function (k) {
            ch.appendChild(h("button.pl-choice", { type: "button", "data-k": k, onclick: function () {
              var ok = k === r[3]; if (ok) score++;
              fb.say(ok, (ok ? "<strong>" + NAMES[k] + ".</strong> " : "This one is a <strong>" + NAMES[r[3]].toLowerCase() + "</strong>. ") + WHY[r[3]] + (!ok && (k === "radial" || k === "ulnar") && (r[3] === "radial" || r[3] === "ulnar") ? " Check which side your thumb is on." : ""));
              SS.clear(ch); n++;
              var nb = SS.btn(n === ROUNDS.length ? "See how you did" : "Next print", round); ch.appendChild(nb); nb.focus({ preventScroll: true });
            } }, NAMES[k]));
          });
        }
      }
      round();
      api._play = function () { // perfect play, for the self-test
        for (var i = 0; i < ROUNDS.length; i++) {
          var r = ROUNDS[i], want = String(FP.prints[r[0]].deltas.length);
          [].filter.call(body.querySelectorAll(".pl-choice"), function (b) { return b.getAttribute("data-k") === want; })[0].click();
          [].filter.call(body.querySelectorAll(".pl-choice"), function (b) { return b.getAttribute("data-k") === r[3]; })[0].click();
          body.querySelector(".pl-choices button").click();
        }
      };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("fp-read") === 3, "perfect play earns three stars"); }
  }));

  // ---------- compare a latent print ----------
  function crop(d, win, opts) {
    var x = win[0], y = win[1], w = win[2], id = "fpm" + Math.random().toString(36).slice(2, 8), s = '<svg viewBox="' + x + " " + y + " " + w + " " + w + '" role="img" aria-label="' + (opts.label || "A close-up of ridges") + '">';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + (opts.latent ? "#F6F0E4" : "#FFFFFF") + '"/>';
    if (opts.latent) s += '<defs><mask id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="#fff"/>' + opts.smudge.map(function (b) { return '<circle cx="' + (x + b[0] * w) + '" cy="' + (y + b[1] * w) + '" r="' + b[2] * w + '" fill="#000"/>'; }).join("") + "</mask></defs>";
    s += '<path d="' + d + '" fill="none" stroke="' + (opts.latent ? "#5B4A3A" : INK) + '" stroke-width="2.6" stroke-linecap="round"' + (opts.latent ? ' mask="url(#' + id + ')"' : "") + "/></svg>";
    return s;
  }
  function whole(d, win, label) {
    return '<svg viewBox="0 0 200 240" role="img" aria-label="' + label + '"><rect width="200" height="240" fill="#fff"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><rect x="' + win[0] + '" y="' + win[1] + '" width="' + win[2] + '" height="' + win[2] + '" fill="none" stroke="#C0392B" stroke-width="3" stroke-dasharray="6 4"/></svg>';
  }
  // which card left the latent, and smudges that hide part of it
  var CASES = [
    { name: "The fence post", story: "A partial print was dusted on a painted fence post where a bike was stolen. Four people had permission to be near it. Their inked cards are below.", src: 2, smudge: [[0.15, 0.2, 0.16], [0.85, 0.9, 0.2], [0.9, 0.15, 0.1]] },
    { name: "The water bottle", story: "A print was lifted from a water bottle left at the scene. Four cards are on file. All four are plain whorls, so the pattern alone can’t tell them apart.", src: 1, smudge: [[0.1, 0.85, 0.18], [0.92, 0.45, 0.14], [0.45, 0.05, 0.1]] }
  ];
  SS.add("fp-match", SS.custom({
    title: "Whose print is it?", kind: "Investigate", intro: "Compare a print from a scene with four inked cards, ridge by ridge. Look for where ridges <strong>end</strong> and where they <strong>fork</strong>, and whether the same details sit in the same places. On a real case the examiner also has to find where on the finger the piece fits. Here the dashed box shows you.",
    mount: function (body, api) {
      var ci = 0, right = 0, total = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function caseView() {
        SS.clear(stage); fb.reset();
        if (ci === CASES.length) { api.finish(right, total, "<p>Examiners call this <strong>ACE-V</strong>: Analyze the latent print, Compare it with the card, Evaluate whether the details agree, then a second examiner Verifies it independently. There’s no set number of matching points in the U.S. The details must agree, with no difference that can’t be explained.</p>"); return; }
        var K = CASES[ci], data = FP.cases[ci], seen = {}, said = {};
        stage.appendChild(h("p.pl-nodeh", K.name));
        stage.appendChild(h("p.pl-story", K.story));
        var lat = SS.svg(crop(data.prints[K.src], data.win, { latent: true, smudge: K.smudge, label: "The partial print from the scene, smudged in places" }));
        lat.style.maxWidth = "240px";
        var cmp = h("div", { "aria-live": "polite" }, h("p", "Pick a card to compare it with."));
        cmp.style.cssText = "flex:1 1 140px;min-width:0"; lat.style.maxWidth = "100%";
        stage.appendChild(h("div", { style: "display:flex;gap:10px;align-items:flex-start" }, h("div", { style: "flex:1 1 140px;min-width:0" }, h("p", h("strong", "From the scene")), lat), cmp));
        var cards = h("div.pl-choices");
        ["A", "B", "C", "D"].forEach(function (L, i) {
          var b = h("button.pl-choice", { type: "button", "data-i": i, onclick: function () { open(i); } }, "Card " + L);
          cards.appendChild(b);
        });
        stage.appendChild(cards);
        var out = h("div"); stage.appendChild(out);
        function open(i) {
          var L = "ABCD".charAt(i);
          SS.clear(cmp); seen[i] = 1;
          var big = SS.svg(crop(data.prints[i], data.win, { label: "The same spot on card " + L })); big.style.maxWidth = "100%";
          var small = SS.svg(whole(data.prints[i], data.win, "Card " + L + ", the whole print, with the dashed box")); small.style.maxWidth = "90px";
          cmp.appendChild(h("p", h("strong", "Card " + L + ", same spot")));
          cmp.appendChild(big); cmp.appendChild(small);
          var row = h("p.pl-actions");
          [["same", "Same finger"], ["diff", "Different finger"]].forEach(function (o) {
            row.appendChild(SS.btn(o[1], function () {
              said[i] = o[0];
              [].forEach.call(cards.children, function (b, j) { b.textContent = "Card " + "ABCD".charAt(j) + (said[j] ? (said[j] === "same" ? ": same" : ": different") : ""); });
              if (Object.keys(said).length === 4) verdict();
              else fb.say(null, "Noted. Check every card before you decide, the way an examiner would.");
            }));
          });
          cmp.appendChild(row);
        }
        function verdict() {
          var good = 0;
          for (var i = 0; i < 4; i++) { var truth = i === K.src ? "same" : "diff"; if (said[i] === truth) good++; }
          total += 4; right += good;
          var L = "ABCD".charAt(K.src);
          fb.say(good === 4, good === 4 ? "Verified. A second examiner agrees: card " + L + " left this print, and the other three don’t match." : "A second examiner disagrees on " + (4 - good) + " card" + (4 - good > 1 ? "s" : "") + ". Card " + L + " is the match. Open it again and find two ridge endings that line up with the print from the scene.");
          var big = SS.svg(crop(data.prints[K.src], data.win, { label: "The same spot on card " + L })); big.style.maxWidth = "100%";
          SS.clear(cmp); cmp.appendChild(h("p", h("strong", "Card " + L + ", the match"))); cmp.appendChild(big);
          SS.clear(cards); SS.clear(out); ci++;
          var nb = SS.btn(ci === CASES.length ? "See how you did" : "Next case", caseView); out.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true });
        }
        api._case = function () { for (var i = 0; i < 4; i++) { open(i); cmp.querySelectorAll("button")[i === K.src ? 0 : 1].click(); } };
      }
      caseView();
      api._play = function () { for (var k = 0; k < CASES.length; k++) { api._case(); stage.querySelector(".pl-actions button").click(); } };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("fp-match") === 3, "right calls earn three stars"); }
  }));

  // ---------- lift your own prints ----------
  SS.add("fp-tape", SS.sequence({
    title: "Pencil and tape prints", intro: "Requirement 4b in order. Then do it for real with a soft pencil, clear tape and white paper.",
    steps: [
      { t: "Wash and dry your hands", why: "Oil and dirt blur the ridges." },
      { t: "Rub a soft pencil over scrap paper until you have a dark, shiny square", why: "A soft lead, like 2B or softer, leaves plenty of graphite." },
      { t: "Roll one fingertip across the square, nail edge to nail edge", why: "Rolling coats the whole pad, not just the middle." },
      { t: "Press the sticky side of clear tape onto the fingertip", why: "Press firmly, then peel slowly so the graphite stays on the tape." },
      { t: "Stick the tape onto white paper and smooth it flat", why: "Bubbles hide ridges, so press from the middle out." },
      { t: "Label it: which hand, which finger", why: "A print with no label is a mystery. Examiners always record which finger." }
    ]
  }));
})();
