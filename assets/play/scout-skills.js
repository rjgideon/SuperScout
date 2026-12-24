/* Games for Scout and Tenderfoot */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  SS.add("r-oath", SS.words({
    title: "Rebuild the Scout Oath", intro: "Some words fell out. Put them back in order.",
    lines: ["On my [honor] I will do my [best]", "to do my [duty] to God and my [country] and to obey the Scout [Law];", "to help other [people] at all times;", "to keep myself physically [strong], mentally [awake], and morally [straight]."],
    extra: ["friends", "smart", "Code"]
  }));

  SS.add("r-law", SS.match({
    title: "The Law in real life", intro: "Match each point of the Scout Law to someone living it.", left: "Point", right: "What it looks like", take: 6,
    pairs: [
      ["Trustworthy", "Admits, “I broke it,” when nobody saw", "Telling the truth when a lie would be easier is being trustworthy."],
      ["Loyal", "Sticks up for a friend who isn’t there", "Loyal Scouts stand by family, friends, troop and country."],
      ["Helpful", "Carries groceries for a neighbor and won’t take a tip", "Helping without expecting a reward."],
      ["Friendly", "Sits with the new kid at lunch", "A Scout is a friend to all."],
      ["Courteous", "Holds the door and says “thank you”", "Good manners make it easier for people to get along."],
      ["Kind", "Moves a turtle gently off the road, the way it was headed", "Kindness covers animals too. Only do it where there’s no traffic."],
      ["Obedient", "Follows a camp rule, then asks politely to change it", "If a rule seems unfair, try to change it the right way."],
      ["Cheerful", "Starts a song while the patrol packs up in the rain", "Looking for the bright side helps everyone."],
      ["Thrifty", "Fixes a torn tent bag instead of buying another", "Thrifty means careful with money, time and things."],
      ["Brave", "Says no when friends dare them to shoplift", "Brave is doing right even when others laugh."],
      ["Clean", "Skips a mean joke and picks up the campsite", "Clean in body, words and places."],
      ["Reverent", "Stays quiet while a friend prays in a different faith", "Reverent means faithful, and respectful of others’ beliefs."]
    ]
  }));

  SS.add("r-sign", SS.sort({
    title: "Sign, salute or handshake?", intro: "Which one fits the moment?", bins: [{ id: "sign", label: "Scout sign" }, { id: "salute", label: "Scout salute" }, { id: "shake", label: "Left handshake" }],
    cards: [
      c("The troop is about to say the Scout Oath", "sign", "Make the sign whenever you say the Oath or the Law."),
      c("A leader wants everyone to quiet down", "sign", "“Sign’s up!” When you see it, stop talking and make the sign too."),
      c("The flag is being raised and you’re in uniform", "salute", "In uniform, salute the flag. Out of uniform, put your right hand over your heart."),
      c("You’re in uniform for the Pledge of Allegiance", "salute", "Scouts in uniform salute during the Pledge."),
      c("You’re introduced to a Scout from another troop", "shake", "Scouts greet each other with the left hand, the one nearest the heart."),
      c("Your Scoutmaster congratulates you on earning Scout", "shake", "The left handshake is a sign of friendship and trust.")
    ]
  }));

  SS.add("r-lnt", SS.match({
    title: "Leave No Trace match-up", intro: "Match each principle to a Scout who’s doing it.", left: "Principle", right: "In action", take: 7,
    pairs: [
      ["Plan ahead and prepare", "Checks the weather and fire rules before leaving home", "Good plans prevent most problems."],
      ["Travel and camp on durable surfaces", "Pitches the tent on gravel instead of wildflowers", "Rock, gravel, sand, dry grass and snow stand up to feet."],
      ["Dispose of waste properly", "Packs out orange peels and twist ties", "Peels can take many months to break down. Pack them out."],
      ["Leave what you find", "Takes a photo of an arrowhead and leaves it there", "Let the next person discover it too."],
      ["Minimize campfire impacts", "Cooks on a stove and skips the fire", "A stove leaves no scar and uses no wood."],
      ["Respect wildlife", "Hangs the food bag and never feeds a squirrel", "Animals that learn to beg often end up hurt."],
      ["Be considerate of others", "Turns the music off and yields to a hiker coming uphill", "Everyone came to enjoy the place."]
    ]
  }));
  SS.add("r-lnt2", SS.sort({
    title: "Trace or no trace?", intro: "Would this leave a mark on the land or on someone’s day?", take: 9,
    bins: [{ id: "ok", label: "Leaves no trace" }, { id: "no", label: "Leaves a trace" }],
    cards: [
      c("Walking single file through the mud in the middle of the trail", "ok", "Walking around mud makes the trail wider. Wear boots and go through."),
      c("Cutting across a switchback to save time", "no", "Shortcuts start gullies when it rains."),
      c("Washing dishes in the creek with biodegradable soap", "no", "Even biodegradable soap harms streams. Carry water 200 feet away first."),
      c("Digging a cathole 6 to 8 inches deep, 200 feet from water", "ok", "That depth has the soil life that breaks waste down."),
      c("Building a new fire ring because the old one is far away", "no", "Use the ring that’s there, or a stove."),
      c("Picking a bouquet for your tent mate", "no", "Leave flowers to make seeds, and for others to enjoy."),
      c("Repacking food into reusable bags at home", "ok", "Less trash goes in, so less has to come out."),
      c("Tossing apple cores in the woods", "no", "They draw animals to people and take weeks to rot."),
      c("Putting a tent 200 feet or more from the lake", "ok", "Animals need to reach the water, and the shore is easy to damage."),
      c("Watching a deer from far away with binoculars", "ok", "If it changes what it’s doing because of you, you’re too close."),
      c("Playing a speaker on the trail so everyone can enjoy it", "no", "Many people came for the quiet."),
      c("Burning a foil wrapper in the campfire", "no", "Foil doesn’t burn up. Pack it out.")
    ]
  }));

  SS.add("r-pledge", SS.match({
    title: "What the Pledge means", intro: "Match the words to their plain meaning.", left: "Words", right: "Plain meaning",
    pairs: [
      ["I pledge allegiance", "I promise to be loyal", ""],
      ["to the Republic", "a country whose people elect leaders to make the laws", ""],
      ["one Nation under God", "words added in 1954 that people explain in different ways", "Say what it means to you and your family."],
      ["indivisible", "can’t be split apart", ""],
      ["with liberty", "with freedom", ""],
      ["and justice for all", "and fair treatment for every person", ""]
    ].map(function (p) { p[2] = p[2] || "Now try saying the whole Pledge using these meanings."; return p; })
  }));

  SS.add("r-who", SS.sort({
    title: "Whose job is it?", intro: "Scouts lead and adults coach. Who handles each of these?", take: 9,
    bins: [{ id: "spl", label: "Senior patrol leader" }, { id: "pl", label: "Patrol leader" }, { id: "plc", label: "Patrol leaders’ council" }, { id: "sm", label: "Scoutmaster" }],
    cards: [
      c("Runs the weekly troop meeting", "spl", "The Scouts elect the senior patrol leader to run meetings."),
      c("Leads the patrol leaders’ council", "spl", "The SPL is in charge when the council meets."),
      c("Makes your patrol’s duty roster for the campout", "pl", "Each patrol runs itself, led by its patrol leader."),
      c("Speaks up for your patrol when plans are made", "pl", "The patrol leader is your voice at the council."),
      c("Decides what next month’s outing will be", "plc", "The Scouts on the council plan the program together."),
      c("Picks the skills to teach at the next four meetings", "plc", "The council plans meetings as well as outings."),
      c("Trains and coaches the youth leaders", "sm", "Adults guide so the Scouts can lead."),
      c("Holds a conference with you before each rank", "sm", "Every rank includes a Scoutmaster conference."),
      c("Checks that your patrol mates know when to show up", "pl", "Patrol leaders keep their patrol in the loop.")
    ]
  }));

  SS.add("r-steps", SS.sequence({
    title: "The four steps of advancement", intro: "A Scout wants credit for the taut-line hitch. Put the steps in order.",
    steps: [
      { t: "You learn.", why: "A leader, a book or another Scout shows you, and you practice." },
      { t: "You are tested.", why: "You show a qualified leader that you can do it." },
      { t: "You are reviewed.", why: "At a board of review, for every rank after Scout." },
      { t: "You are recognized.", why: "You get your badge, usually at a court of honor too." }
    ]
  }));

  SS.add("r-whichknot", SS.sort({
    title: "Pick the right knot", intro: "Send each job to the knot that does it best.", take: 9,
    bins: [{ id: "sq", label: "Square knot" }, { id: "hh", label: "Two half-hitches" }, { id: "tl", label: "Taut-line hitch" }, { id: "bw", label: "Bowline" }, { id: "sb", label: "Sheet bend" }],
    cards: [
      c("Tie the ends of a triangle bandage together", "sq", "It lies flat, so it’s comfortable under an arm."),
      c("Tie up a bundle of firewood with one rope", "sq", "Two ends of the same rope, pulled snug around something."),
      c("Tie one end of a clothesline to a tree and leave it", "hh", "Quick, simple and tight against the post."),
      c("Hang a lantern line from a ring", "hh", "Two half-hitches are made for tying a rope to a ring or pole."),
      c("Tighten a tent line that sagged overnight", "tl", "Slide the hitch along the line and it holds again."),
      c("Set up a dining fly that you’ll adjust when the wind shifts", "tl", "Adjustable is what the taut-line is for."),
      c("Make a loop that won’t slip or shrink", "bw", "The bowline’s loop stays the same size."),
      c("Put a loop around someone’s waist in a rescue", "bw", "A loop that tightened would squeeze them."),
      c("Join a thin cord to a thick rope", "sb", "Bend the thick rope into a U and wrap the thin one around it."),
      c("Tie a rope to the corner of a tarp with no grommet", "sb", "Fold the corner like the thick rope and it won’t slip off.")
    ],
    note: "The first three are for Scout and Tenderfoot. The bowline and sheet bend come with Second Class."
  }));

  // square knot or granny
  function ropeArt(first, second) {
    var R = "#C8453A", B = "#2F6FA8", s = '<svg viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg"><rect width="520" height="190" fill="#F4EFE0"/>';
    function p(d, col) { return '<path d="' + d + '" fill="none" stroke="#3A2A1A" stroke-width="21" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="16" stroke-linecap="round"/>'; }
    function q(d, col) { return p(d, col).replace(/round/g, "butt"); }
    if (!first) return s + p("M20 95H215", R) + p("M500 95H305", B) + '<g font-family="Arial" font-size="17" font-weight="700" fill="#3A2A1A" text-anchor="middle"><text x="118" y="66">left end</text><text x="402" y="66">right end</text></g></svg>';
    if (!second) return s + (first === "R" ? p("M20 120Q180 120 260 82T330 34", R) + p("M500 120Q340 120 260 82T190 34", B) : p("M500 120Q340 120 260 82T190 34", B) + p("M20 120Q180 120 260 82T330 34", R)) + '<text x="260" y="176" text-anchor="middle" font-family="Arial" font-size="17" fill="#3A2A1A">The ends have traded sides. Cross them again.</text></svg>';
    var good = first !== second;
    if (good) // two flat interlocked loops, each rope's end lies beside its own long part
      return s + p("M500 82H350C295 82 285 52 230 52H218Q182 52 182 95Q182 138 218 138H230C285 138 295 108 350 108H500", B) + p("M20 82H170C225 82 235 52 290 52H302Q338 52 338 95Q338 138 302 138H290C235 138 225 108 170 108H20", R) +
        q("M200 55Q182 62 182 95Q182 128 200 135", B) + q("M364 82H350Q322 82 308 72", B) + q("M364 108H350Q322 108 308 118", B) + '<text x="260" y="180" text-anchor="middle" font-family="Arial" font-size="17" fill="#3A2A1A">Square: flat, and each end lies beside its own rope.</text></svg>';
    return s + p("M20 95H190Q250 60 300 80T330 160", R) + p("M500 95H330Q270 130 220 110T190 30", B) + p("M190 95Q240 128 290 100", R) + p("M330 95Q285 62 232 84", B) + '<text x="190" y="180" text-anchor="middle" font-family="Arial" font-size="17" fill="#3A2A1A">Granny: lumpy, and the ends stick out sideways.</text></svg>';
  }
  SS.ropeArt = ropeArt;
  SS.add("r-square", SS.custom({
    title: "Square or granny?", kind: "Knot lab",
    intro: "Tie the knot by choosing which end goes on top. Can you make a square knot both ways, and spot the granny?",
    mount: function (body, api) {
      var made = {}, art = SS.svg(ropeArt()), fb = SS.feedback(), first = null, row = h("p.pl-actions"), ask = h("p.pl-ask"), log = h("p");
      function tally() { log.textContent = "Knots tied: " + Object.keys(made).length + " of 3 (square starting right, square starting left, and one granny)"; }
      function start() {
        first = null; art.innerHTML = ropeArt(); ask.textContent = "First crossing: which end goes over?";
        SS.clear(row); row.appendChild(SS.btn("Right over left", function () { one("R"); })); row.appendChild(SS.btn("Left over right", function () { one("L"); }));
      }
      function one(k) {
        first = k; art.innerHTML = ropeArt(k); ask.textContent = "Tuck it under and pull snug. Second crossing: which end goes over?"; fb.reset();
        SS.clear(row); row.appendChild(SS.btn("Right over left", function () { two("R"); })); row.appendChild(SS.btn("Left over right", function () { two("L"); }));
        row.firstChild.focus({ preventScroll: true });
      }
      function two(k) {
        art.innerHTML = ropeArt(first, k); SS.clear(row);
        var sq = first !== k; made[sq ? "s" + first : "g"] = 1; tally();
        ask.textContent = sq ? "That’s a square knot." : "That’s a granny knot.";
        fb.say(sq ? true : null, sq ? "You switched sides the second time, so the knot lies flat and holds." : "Same side twice makes a granny. It can slip or jam. Now you know what one looks like, so you can catch it.");
        if (Object.keys(made).length === 3) { api.finish(1, 1, null, "You tied all three. Now try it with real rope!"); return; }
        var b = SS.btn("Tie another", start); row.appendChild(b); b.focus({ preventScroll: true });
      }
      tally(); start(); body.appendChild(art); body.appendChild(ask); body.appendChild(row); body.appendChild(fb); body.appendChild(log);
    },
    selftest: function (host, assert) {
      function press(t) { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === t; })[0].click(); }
      press("Right over left"); press("Left over right"); press("Tie another"); press("Left over right"); press("Right over left"); press("Tie another"); press("Right over left"); press("Right over left");
      assert(host.querySelector(".pl-end"), "three knots end the game");
    }
  }));

  // safety circle
  SS.add("r-circle", SS.custom({
    title: "Clear your safety circle", kind: "Practice",
    intro: "Move the Scout with the closed knife until nobody and nothing is inside the circle. Drag, or use the arrow keys or buttons.",
    mount: function (body, api) {
      var LV = [
        { me: [150, 150], r: 62, things: [["Alex", 215, 170], ["Sam", 120, 235], ["tent", 390, 80], ["tree", 300, 230]] },
        { me: [300, 160], r: 62, things: [["Alex", 250, 120], ["Sam", 350, 215], ["Kai", 330, 95], ["tree", 110, 70], ["tent", 80, 240]] },
        { me: [240, 150], r: 62, things: [["Alex", 170, 90], ["Sam", 205, 250], ["Kai", 330, 215], ["Rio", 420, 120], ["tree", 285, 60], ["tent", 70, 190]] }
      ], lv = 0, me, fb = SS.feedback(), svgBox = SS.svg(""), how = h("p.pl-ask"), checks = 0;
      svgBox.style.touchAction = "none";
      var pad = h("p.pl-actions", [["←", -12, 0, "Move left"], ["→", 12, 0, "Move right"], ["↑", 0, -12, "Move up"], ["↓", 0, 12, "Move down"]].map(function (d) { var b = SS.btn(d[0], function () { mv(me[0] + d[1], me[1] + d[2]); }, "btn-outline"); b.setAttribute("aria-label", d[3]); return b; }),
        SS.btn("Turn and check my circle", check));
      var SK = { You: "#8A5A3B", Alex: "#F2C9A5", Sam: "#6B4329", Kai: "#E0AC7E", Rio: "#A9714B" }, HR = { You: "#1E1510", Alex: "#B5702A", Sam: "#1E1510", Kai: "#2A1A10", Rio: "#5A3A1E" };
      function person(n, x, y, col) { return '<g transform="translate(' + x + " " + y + ')"><circle r="17" fill="' + col + '" stroke="#223" stroke-width="2.5"/><circle r="9" fill="' + SK[n] + '" stroke="#223" stroke-width="2"/><path d="M-8-1a8 8 0 0 1 16 0q-8-5-16 0z" fill="' + HR[n] + '"/><text y="34" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#223">' + n + "</text></g>"; }
      function inside() { return LV[lv].things.filter(function (t) { return Math.hypot(t[1] - me[0], t[2] - me[1]) < LV[lv].r + (t[0] === "tent" ? 34 : 18); }); }
      function draw(bad) {
        var L = LV[lv], s = '<svg viewBox="0 0 480 300"><rect width="480" height="300" fill="#CFE3BE"/><g fill="#BBD5A6"><ellipse cx="70" cy="60" rx="60" ry="20"/><ellipse cx="380" cy="270" rx="80" ry="22"/></g>';
        L.things.forEach(function (t) {
          if (t[0] === "tent") s += '<g transform="translate(' + t[1] + " " + t[2] + ')"><path d="M-38 22L0-26L38 22z" fill="#D9793B" stroke="#223" stroke-width="2.5"/><path d="M-9 22L0-4L9 22z" fill="#7A3E17"/></g>';
          else if (t[0] === "tree") s += '<g transform="translate(' + t[1] + " " + t[2] + ')"><circle r="24" fill="#3F7F5B" stroke="#223" stroke-width="2.5"/><circle r="6" fill="#6B4A2A"/></g>';
          else s += person(t[0], t[1], t[2], "#6C8EBF");
        });
        s += '<circle cx="' + me[0] + '" cy="' + me[1] + '" r="' + L.r + '" fill="' + (bad ? "#C8453A" : "#F2B632") + '" fill-opacity=".28" stroke="' + (bad ? "#C8453A" : "#9A6B00") + '" stroke-width="3" stroke-dasharray="8 6"/>' + person("You", me[0], me[1], "#1F6B45") + '<path d="M' + (me[0] + 17) + " " + me[1] + "h" + (L.r - 20) + '" stroke="' + SK.You + '" stroke-width="7" stroke-linecap="round"/><rect x="' + (me[0] + L.r - 14) + '" y="' + (me[1] - 4) + '" width="18" height="8" rx="4" fill="#A6321C"/></svg>';
        svgBox.innerHTML = s;
      }
      function mv(x, y) { me = [SS.clamp(x, 25, 455), SS.clamp(y, 25, 262)]; fb.reset(); draw(); }
      function check() {
        checks++; var b = inside(); draw(b.length);
        if (b.length) { fb.say(false, "Your arm could reach " + b.map(function (t) { return t[0] === "tent" || t[0] === "tree" ? "the " + t[0] : t[0]; }).join(" and ") + ". Move to open ground."); return; }
        lv++;
        if (lv === LV.length) { fb.reset(); pad.remove(); api.finish(Math.max(1, 9 - (checks - 3) * 2), 9, "<p>Check again every time you start to cut. If someone walks in, stop and close the blade.</p>", "Clear! Now you can open the blade.", true); return; }
        fb.say(true, "Clear all the way around. Next site!"); me = LV[lv].me.slice(); label(); draw();
      }
      function label() { how.textContent = "Site " + (lv + 1) + " of " + LV.length; }
      svgBox.addEventListener("pointerdown", function (e) {
        function at(ev) { var r = svgBox.getBoundingClientRect(); mv((ev.clientX - r.left) / r.width * 480, (ev.clientY - r.top) / r.height * 300); }
        if (lv >= LV.length) return; at(e); e.preventDefault(); wrap.focus({ preventScroll: true });
        function up() { window.removeEventListener("pointermove", at); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); }
        window.addEventListener("pointermove", at); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
      var K = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
      var wrap = h("div", { tabindex: "0", role: "group", "aria-label": "Campsite map. Use arrow keys to move.", onkeydown: function (e) { if (K[e.key] && lv < LV.length) { e.preventDefault(); mv(me[0] + K[e.key][0], me[1] + K[e.key][1]); } } }, svgBox);
      me = LV[0].me.slice(); label(); draw(); body.appendChild(how); body.appendChild(wrap); body.appendChild(pad); body.appendChild(fb);
      api._t = { set: mv, check: check, free: function () { for (var x = 30; x < 455; x += 5) for (var y = 30; y < 262; y += 5) { me = [x, y]; if (!inside().length) return [x, y]; } } };
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 3; i++) { var f = api._t.free(); assert(f, "free spot on level " + i); api._t.set(f[0], f[1]); api._t.check(); } assert(host.querySelector(".pl-end"), "circle ends"); }
  }));

  SS.add("r-rrr", SS.sort({
    title: "Recognize, Resist, Report", intro: "Which of the three R’s is this Scout using?",
    bins: [{ id: "a", label: "Recognize", hint: "Something’s wrong here" }, { id: "b", label: "Resist", hint: "Say no, get away" }, { id: "c", label: "Report", hint: "Tell someone you trust" }],
    cards: [
      c("“This online friend keeps asking what school I go to. That’s weird.”", "a", "Noticing that something is off is the first step."),
      c("“An adult told me to keep a secret from my family. That’s a red flag.”", "a", "Safe adults don’t ask kids to keep secrets from the people who take care of them."),
      c("“No. I’m leaving,” and they walk away", "b", "You’re allowed to say no to anyone, even an adult."),
      c("Blocks a stranger who asked for a photo", "b", "Cutting off contact is a way to resist. Save the message to show an adult first if you can."),
      c("Tells a parent or guardian about the messages that night", "c", "Telling is never tattling when someone’s safety is involved."),
      c("The first adult didn’t listen, so they tell another", "c", "Keep telling until someone helps."),
      c("Yells, pulls away and runs to a crowded store", "b", "Making noise and getting to other people is a strong way to resist."),
      c("“My stomach feels tight when they’re around.”", "a", "Trust that feeling. You don’t need proof to get away and tell.")
    ],
    note: "It is never your fault. If you’re in danger right now, call <strong>911</strong>."
  }));

  // ---------- Tenderfoot ----------
  SS.add("r-pack", SS.sort({
    title: "Load the pack", intro: "Where does each thing ride best?", take: 10,
    bins: [{ id: "bot", label: "Bottom", hint: "Light, for camp only" }, { id: "mid", label: "Middle, close to your back", hint: "Heavy" }, { id: "top", label: "Top or outside pocket", hint: "Needed on the trail" }],
    cards: [
      c("Sleeping bag in a dry bag", "bot", "Big, light, and not needed until bedtime."),
      c("Extra camp clothes in a plastic bag", "bot", "You won’t need them until camp."),
      c("The patrol’s food bag", "mid", "Food is usually the heaviest thing you carry. Keep it close to your spine."),
      c("Cook pot and full fuel bottle", "mid", "Heavy, so close to your back. Keep fuel upright and away from food."),
      c("Four quarts of extra water for a dry camp", "mid", "Water weighs about 2 pounds a quart."),
      c("The tent body and poles", "mid", "Heavy things go near the middle. Split a tent with your buddy to share the load."),
      c("Rain jacket", "top", "When rain hits, you want it in ten seconds."),
      c("First-aid kit", "top", "Never bury it."),
      c("Trail mix and a water bottle", "top", "Snack and sip while you walk."),
      c("Map and compass", "top", "Keep them where you can check often."),
      c("Headlamp", "top", "If it gets dark, you’ll need it to find everything else.")
    ]
  }));

  var site = '<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="400" fill="#CFE6F2"/><path d="M0 150Q120 90 240 130T640 90V400H0z" fill="#A9CB8F"/><path d="M0 235Q180 200 340 230T640 205V400H0z" fill="#8FBB74"/>' +
    '<path d="M430 400Q470 300 560 262T640 250V400z" fill="#7DB9E8" stroke="#4F8FBF" stroke-width="3"/><path d="M455 380q20-6 40 0M520 330q20-6 40 0M570 290q18-6 34 0" stroke="#fff" stroke-width="3" fill="none"/>' +
    '<path d="M150 400Q190 330 250 300T300 232" stroke="#B79B6C" stroke-width="30" fill="none" opacity=".85"/><path d="M150 400Q190 330 250 300T300 232" stroke="#8A7147" stroke-width="4" stroke-dasharray="6 9" fill="none"/>' +
    '<g><rect x="78" y="90" width="20" height="150" fill="#6B4A2A"/><path d="M88 120L40 96M88 140L140 100M88 105L70 60" stroke="#6B4A2A" stroke-width="8" stroke-linecap="round"/><path d="M140 100l24-26M150 104l30 2" stroke="#6B4A2A" stroke-width="5" stroke-linecap="round"/></g>' +
    '<g transform="translate(112 236)"><path d="M-44 26L0-34L44 26z" fill="#D9793B" stroke="#223" stroke-width="3"/><path d="M-11 26L0-6L11 26z" fill="#7A3E17"/></g>' +
    '<g transform="translate(256 312)"><path d="M-44 26L0-34L44 26z" fill="#6C8EBF" stroke="#223" stroke-width="3"/><path d="M-11 26L0-6L11 26z" fill="#27405F"/></g>' +
    '<g transform="translate(424 322)"><path d="M-44 26L0-34L44 26z" fill="#C8A33B" stroke="#223" stroke-width="3"/><path d="M-11 26L0-6L11 26z" fill="#6B5310"/></g>' +
    '<g transform="translate(362 196)"><path d="M-40 24L0-30L40 24z" fill="#3F7F5B" stroke="#223" stroke-width="3"/><path d="M-10 24L0-4L10 24z" fill="#173F2A"/></g>' +
    '<g transform="translate(540 176)"><path d="M-8 60v-60h16v60z" fill="#6B4A2A"/><path d="M0-70L-44 10H44z" fill="#2F6B50"/><path d="M0-40L-52 34H52z" fill="#3F7F5B"/></g>' +
    '<g transform="translate(330 354)"><ellipse rx="34" ry="13" fill="#8C8C86" stroke="#555" stroke-width="3"/><path d="M-9 0Q-14-20 0-34Q14-20 9 0z" fill="#F2892B"/></g><g transform="translate(40 330)"><rect x="-22" y="-14" width="52" height="26" rx="4" fill="#C9553D" stroke="#223" stroke-width="3"/><path d="M-10-14q14-16 28 0" fill="none" stroke="#223" stroke-width="3"/><circle cx="44" cy="8" r="7" fill="#E9C46A" stroke="#223" stroke-width="2"/><path d="M-30 14l-8-10" stroke="#223" stroke-width="3"/></g></svg>';
  SS.add("r-site", SS.spot({
    title: "Campsite inspector", intro: "Your patrol just got here. Find the <strong>five</strong> things that need to change before dark.", w: 640, h: 400, art: site,
    spots: [
      { x: 108, y: 96, r: 46, ok: true, name: "Dead branches over a tent", why: "These are called widowmakers. Wind can drop them without warning, so move the tent." },
      { x: 256, y: 312, r: 44, ok: true, name: "Tent in a dry streambed", why: "Rain miles away can fill it with fast water." },
      { x: 432, y: 312, r: 42, ok: true, name: "Tent right beside the water", why: "Camp at least 200 feet (about 80 big steps) from lakes and streams." },
      { x: 330, y: 366, r: 24, ok: true, name: "Fire with no one watching", why: "Never leave a fire alone, and keep it well away from tents. This one is next to the blue tent." },
      { x: 48, y: 332, r: 40, ok: true, name: "Open food left out", why: "It calls in raccoons, ants and bears. Lock it up or hang it." },
      { x: 362, y: 192, r: 42, ok: false, name: "The green tent", why: "It sits on a flat rise, away from the water and the streambed." },
      { x: 540, y: 160, r: 48, ok: false, name: "The healthy evergreen", why: "It’s alive, and no tent is under it." }
    ]
  }));

  SS.add("r-dishes", SS.sequence({
    title: "Dish line", intro: "Dinner’s over. Put the cleanup in order.",
    steps: [
      { t: "Heat water while you eat.", why: "Hot water is ready when you are." },
      { t: "Scrape food scraps into the trash bag.", why: "Cleaner dishes, cleaner wash water." },
      { t: "Wash in hot, soapy water.", why: "Start with the cleanest dishes and end with the greasy pot." },
      { t: "Rinse in clean, hot water.", why: "Leftover soap can upset stomachs." },
      { t: "Sanitize in the last pot.", why: "Use the sanitizer your leaders approve, mixed as the label says." },
      { t: "Air-dry on a clean surface.", why: "A dirty towel puts germs back." },
      { t: "Strain the dishwater and scatter it 200 feet from water.", why: "Pack out the bits you strained." }
    ]
  }));

  SS.add("r-tools", SS.sort({
    title: "Safe or stop?", intro: "You’re watching the ax yard. Let them keep going, or stop them?", take: 9,
    bins: [{ id: "ok", label: "Looks safe" }, { id: "no", label: "Stop them!" }],
    cards: [
      c("Whittling with the blade moving away from their body", "ok", "Away from you, with fingers behind the edge."),
      c("Passing an open knife to a friend blade first", "no", "Close it, or hand it over handle first."),
      c("Splitting wood on a chopping block with a clear circle", "ok", "The block catches the ax if it misses."),
      c("Splitting wood held up by a friend’s hands", "no", "Never have anyone hold the wood."),
      c("Ax left stuck in the ground while they get water", "no", "Sheath it. Dirt dulls the edge and someone could trip on it."),
      c("Sawing with the other hand well away from the blade", "ok", "Saws can jump at the start of a cut."),
      c("Using a dull knife because it’s “safer”", "no", "Dull blades need more force and slip more."),
      c("Closing the knife before walking to the next log", "ok", "Never walk with an open blade."),
      c("Cutting a green branch off a living tree for kindling", "no", "Only dead and down wood. Green wood burns badly anyway."),
      c("Checking for branches overhead before swinging an ax", "ok", "A snagged ax can come straight back at you."),
      c("Chopping in flip-flops", "no", "Sturdy closed boots, always.")
    ]
  }));

  // plants
  function leaf(n, kind) {
    var g = { ivy: "#4E9A4A", oak: "#6BA04A", sumac: "#4E8F3E", creeper: "#3F8A4C", straw: "#5BAA52", stag: "#5E8F3A" }[kind], s = "", d = "#2E5A2A";
    function blade(x, y, a, L, W, lob) {
      var p;
      if (lob === "oak") p = "M0 0Q" + W + " " + (-L * .12) + " " + W * .55 + " " + (-L * .3) + "Q" + W * 1.35 + " " + (-L * .5) + " " + W * .5 + " " + (-L * .66) + "Q" + W * .7 + " " + (-L * .95) + " 0 " + (-L) + "Q" + -W * .7 + " " + (-L * .95) + " " + -W * .5 + " " + (-L * .66) + "Q" + -W * 1.35 + " " + (-L * .5) + " " + -W * .55 + " " + (-L * .3) + "Q" + -W + " " + (-L * .12) + " 0 0z";
      else if (lob === "saw") { p = "M0 0"; for (var i = 1; i <= 6; i++) { var w = W * Math.sin(Math.PI * i / 7) * 1.05; p += "L" + w + " " + (-L * i / 7 + 3) + "L" + w * .82 + " " + (-L * i / 7 - 2); } p += "L0 " + -L; for (i = 6; i >= 1; i--) { w = W * Math.sin(Math.PI * i / 7) * 1.05; p += "L" + -w * .82 + " " + (-L * i / 7 - 2) + "L" + -w + " " + (-L * i / 7 + 3); } p += "z"; }
      else p = "M0 0C" + W * 1.3 + " " + (-L * .25) + " " + W * .9 + " " + (-L * .7) + " 0 " + -L + "C" + -W * .9 + " " + (-L * .7) + " " + -W * 1.3 + " " + (-L * .25) + " 0 0z";
      return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><path d="' + p + '" fill="' + g + '" stroke="' + d + '" stroke-width="2" stroke-linejoin="round"/><path d="M0 0V' + -L * .9 + '" stroke="' + d + '" stroke-width="1.5"/></g>';
    }
    if (kind === "ivy" || kind === "oak" || kind === "straw") {
      s += '<path d="M110 172V118" stroke="' + (kind === "ivy" ? "#A6553A" : d) + '" stroke-width="4"/>' + (kind === "ivy" ? '<path d="M110 118V84" stroke="#A6553A" stroke-width="3"/>' : "");
      var lob = kind === "oak" ? "oak" : kind === "straw" ? "saw" : "";
      s += blade(108, 118, -78, 78, kind === "straw" ? 36 : 26, lob) + blade(112, 118, 78, 78, kind === "straw" ? 36 : 26, lob) + blade(110, kind === "ivy" ? 86 : 118, 0, kind === "ivy" ? 74 : 84, kind === "straw" ? 38 : 28, lob);
    } else if (kind === "creeper") { s += '<path d="M110 172V108" stroke="' + d + '" stroke-width="4"/>'; [-100, -52, 0, 52, 100].forEach(function (a) { s += blade(110, 108, a, 82, 22, "saw"); }); }
    else { s += '<path d="M110 176V40" stroke="' + (kind === "sumac" ? "#C0392B" : "#8A6A4A") + '" stroke-width="4"/>'; var k = kind === "sumac" ? 5 : 7; for (var i = 0; i < k; i++) { var y = 160 - i * (118 / (k - 1)); s += blade(109, y, -66, 62, kind === "sumac" ? 12 : 8, kind === "stag" ? "saw" : "") + blade(111, y, 66, 62, kind === "sumac" ? 12 : 8, kind === "stag" ? "saw" : ""); } s += blade(110, 42, 0, 36, 11, kind === "stag" ? "saw" : ""); }
    return '<svg viewBox="0 0 220 180" style="max-width:300px;margin:0 auto"><rect width="220" height="180" fill="#F2F7EA"/>' + s + "</svg>";
  }
  SS.leaf = leaf;
  SS.add("r-plants", SS.quiz({
    title: "Touch it or not?", kind: "Plant ID", intro: "Look at the leaves. What is it, and what do you do?",
    qs: [
      { art: leaf(3, "ivy"), q: "A vine with three smooth leaflets. The middle one has a longer stem.", a: ["Poison ivy. Don’t touch.", "Virginia creeper. It’s harmless.", "Wild strawberry"], why: "Leaves of three, let them be. The longer middle stem is a good clue." },
      { art: leaf(3, "oak"), q: "Three leaflets with rounded lobes, and fuzzy underneath.", a: ["Poison oak. Don’t touch.", "A baby oak tree", "Poison sumac"], why: "Real oak leaves grow one at a time. Three together with rounded lobes means poison oak." },
      { art: leaf(11, "sumac"), q: "A shrub in a swamp with smooth-edged leaflets in pairs and a reddish stem.", a: ["Poison sumac. Stay back.", "Staghorn sumac. It’s harmless.", "Poison ivy"], why: "7 to 13 smooth leaflets in a wet place is poison sumac. Its berries are pale and hang down." },
      { art: leaf(15, "stag"), q: "A roadside shrub on a dry hill with many saw-toothed leaflets and red berries that point up.", a: ["Staghorn sumac. It isn’t the poison one.", "Poison sumac", "Poison oak"], why: "Dry ground, jagged edges and upright red berries point to the harmless sumacs." },
      { art: leaf(5, "creeper"), q: "A climbing vine with five toothed leaflets.", a: ["Virginia creeper. It isn’t poison ivy.", "Poison ivy", "Poison oak"], why: "Five leaflets, not three. Its sap can still bother some people’s skin, so look and don’t handle." },
      { q: "You just brushed against poison ivy. What’s first?", a: ["Rinse with soapy, lukewarm water right away", "Wait to see if a rash shows up", "Rub it with leaves"], why: "The oil soaks in fast. The sooner you wash, the better." },
      { q: "Back home, what else needs washing?", a: ["Clothes, boots, tools and the dog", "Nothing else", "Only your socks"], why: "The oil stays on things and can give you a rash later." },
      { q: "Can your tent mate catch your rash from the blisters?", a: ["No, but they can get it from oil on your gear", "Yes, the blister fluid spreads it"], why: "The fluid has no plant oil in it. Unwashed gear does." }
    ]
  }));

  SS.add("r-kit", SS.match({
    title: "Open the kit", intro: "Match the item to the job.", left: "Item", right: "Job", take: 7,
    pairs: [
      ["Moleskin", "Pad a hot spot before it turns into a blister", "Use it as soon as you feel rubbing."],
      ["Gauze pad and tape", "Cover a scrape too big for a bandage strip", "Tape the edges down."],
      ["Fine tweezers", "Pull out a tick or a splinter", "Pointed tips grip close to the skin."],
      ["Disposable gloves", "Protect you both when there’s blood", "Gloves go on first."],
      ["Mouth barrier", "Give rescue breaths more safely", "For people trained in CPR."],
      ["Soap or hand sanitizer", "Clean your hands before you help", "Soap and water is best when hands are dirty."],
      ["Pencil and paper", "Write down the time and what you did", "Rescuers will ask."],
      ["Scissors", "Cut tape, gauze or clothing", "Blunt tips are safest."],
      ["Adhesive bandages", "Cover a small cut once it’s clean", "Change it every day or if it gets wet."]
    ]
  }));

  SS.add("r-lost", SS.story({
    title: "Lost!", kind: "Choose your path", intro: "You stepped off the trail to take a photo. Now nothing looks familiar.",
    meters: [{ id: "e", label: "Energy", start: 80 }, { id: "f", label: "Chance of being found", start: 60 }],
    nodes: {
      start: { head: "3:40 PM", text: "Trees in every direction. Your heart is pounding. What’s first?", choices: [
        { t: "Stop, sit down and take a drink", ok: true, to: "think", set: { e: 5, f: 10 }, fb: "S is for Stop, or stay calm. Panic is the real danger right now." },
        { t: "Run back the way you think you came", fb: "Running burns energy and can take you farther away.", set: { e: -20, f: -20 } },
        { t: "Climb a tree to look around", fb: "A fall out here would be much worse than being lost.", set: { f: -10 } }] },
      think: { head: "T and O: think and observe", text: "You feel calmer. You remember crossing a creek about ten minutes ago. You have a map, a whistle, a rain jacket and half a sandwich.", choices: [
        { t: "Look at the map and listen for the creek or voices", ok: true, to: "plan", set: { f: 10 }, fb: "Check what you know before you move a step." },
        { t: "Follow any path that goes downhill", fb: "Downhill can end at a cliff or a swamp. Don’t move without a reason.", set: { e: -15, f: -15 } },
        { t: "Eat everything now so it doesn’t get heavy", fb: "Save some. You don’t know how long this will take.", set: { e: -5 } }] },
      plan: { head: "P: plan", text: "You can’t hear the creek and you aren’t sure where you are on the map.", choices: [
        { t: "Stay put next to the big rock and make it easy to find me", ok: true, to: "signal", set: { f: 15 }, fb: "Searchers find people who stay in one place much faster." },
        { t: "Walk in a straight line until I hit a road", fb: "Without a compass bearing, people drift in circles.", set: { e: -20, f: -20 } }] },
      signal: { head: "4:15 PM", text: "How do you call for help?", choices: [
        { t: "Three whistle blasts, a pause, then again", ok: true, to: "dusk", set: { f: 15 }, fb: "Three of anything means help. A whistle carries farther than your voice and takes less energy." },
        { t: "Shout until my voice gives out", fb: "Your voice goes before your whistle does.", set: { e: -10 } },
        { t: "One long whistle blast", fb: "One blast is easy to miss or mistake. Three is the signal.", set: {} }] },
      dusk: { head: "6:00 PM", text: "It’s cooling off and a light rain starts.", choices: [
        { t: "Put on the rain jacket, sit on my pack, and spread something bright where it can be seen", ok: true, to: "end", set: { e: 5, f: 15 }, fb: "Dry and off the cold ground, and visible. That’s exactly right." },
        { t: "Save the jacket in case it gets worse", fb: "Once you’re wet, you’ll get cold fast. Put it on before you’re soaked.", set: { e: -20 } },
        { t: "Start hiking again to stay warm", fb: "Walking in the dark is how people get hurt. Move your arms and legs right where you are.", set: { e: -15, f: -20 } }] },
      end: { end: true, win: true, head: "6:40 PM", headline: "Found, dry and fine.", text: "Three whistle blasts answer yours. Your buddy told the leaders right where you were last seen, and they walked straight to your rock." }
    }
  }));

  SS.add("r-hike", SS.sort({
    title: "Hike rules", intro: "Good move or bad move?", take: 8,
    bins: [{ id: "ok", label: "Good move" }, { id: "no", label: "Bad move" }],
    cards: [
      c("Walking on the left side of the road, facing traffic", "ok", "You see what’s coming and can step off."),
      c("Walking three across so you can talk", "no", "Single file on roads."),
      c("Putting the slowest hiker near the front", "ok", "The group stays together and nobody gets left."),
      c("Wearing a reflective vest at dusk", "ok", "Drivers see reflective material long before dark clothing."),
      c("Earbuds in on a road hike", "no", "You need to hear cars."),
      c("Leaving a trip plan with someone at home", "ok", "If you’re late, someone knows where to look."),
      c("Going ahead alone to save time", "no", "Stay with your buddy."),
      c("Turning back when a storm builds", "ok", "The trail will still be there next week."),
      c("Crossing private land without asking", "no", "Get permission first."),
      c("Road hiking after dark when a trail would do", "no", "Avoid roads at night if you can.")
    ]
  }));

  // one-minute tester
  SS.add("r-minute", SS.custom({
    title: "One-minute counter", kind: "Tool", intro: "Have a buddy tap for each good rep while the clock runs. Your scores stay on this device.",
    mount: function (body, api) {
      var KEY = "superscout:reps", data; try { data = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { data = []; }
      var left = 60, n = 0, t = null, mode = "Pushups";
      var clock = h("p.pl-big", { "aria-live": "off" }, "60"), count = h("p.pl-big", "0 reps"), list = h("ul"), note = h("p", { role: "status" });
      var sel = h("select", { "aria-label": "Exercise", onchange: function () { mode = sel.value; } }, ["Pushups", "Sit-ups or curl-ups"].map(function (x) { return h("option", x); }));
      var tap = SS.btn("Count a rep", function () { if (t) { n++; count.textContent = n + " reps"; } }); tap.disabled = true; tap.style.minHeight = "84px"; tap.style.minWidth = "200px"; tap.style.fontSize = "22px";
      var go = SS.btn("Start the clock", function () { if (t) { stop(false); return; } n = 0; left = 60; count.textContent = "0 reps"; tap.disabled = false; go.textContent = "Stop early"; note.textContent = "Go!"; var end = Date.now() + 60000; tap.focus({ preventScroll: true }); t = setInterval(function () { left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); clock.textContent = left; if (!left) stop(true); }, 200); });
      function stop(full) { clearInterval(t); t = null; tap.disabled = true; go.textContent = "Start the clock"; clock.textContent = "60"; if (full) { data.push([new Date().toLocaleDateString(), mode, n]); try { localStorage.setItem(KEY, JSON.stringify(data.slice(-20))); } catch (e) {} note.textContent = "Time! " + n + " " + mode.toLowerCase() + ". Write it in your handbook."; api.star(3); } else note.textContent = "Stopped, not saved."; draw(); }
      function draw() { SS.clear(list); data.slice(-8).forEach(function (d) { list.appendChild(h("li", d[0] + ": " + d[2] + " " + d[1].toLowerCase())); }); wipe.hidden = !data.length; }
      var wipe = SS.btn("Clear my scores", function () { data = []; try { localStorage.removeItem(KEY); } catch (e) {} draw(); }, "btn-outline");
      body.appendChild(h("p", h("label", "Exercise ", sel))); body.appendChild(h("div.pl-stat", h("div", h("span", "Seconds left"), clock), h("div", h("span", "Count"), count)));
      body.appendChild(h("p.pl-actions", go, tap)); body.appendChild(note); body.appendChild(list); body.appendChild(h("p.pl-actions", wipe)); draw();
    },
    selftest: function (host, assert) { var b = host.querySelectorAll("button"); b[0].click(); b[1].click(); assert(/1 reps/.test(host.textContent), "counts"); b[0].click(); assert(/Stopped/.test(host.textContent), "stops"); }
  }));

  SS.add("r-flag", SS.quiz({
    title: "Flag detail", kind: "Quiz", intro: "You’re on the color guard. What’s right?",
    qs: [
      { q: "How do you raise the flag?", a: ["Briskly", "Slowly and solemnly", "Any speed is fine"], why: "Up briskly, down slowly and with ceremony." },
      { q: "It’s a day of mourning. How do you put the flag at half-staff?", a: ["Raise it to the top for a moment, then lower it halfway", "Raise it only halfway", "Hang it upside down"], why: "And before you take it down for the day, raise it to the top once more." },
      { q: "You hang the flag flat on a wall. Where do the stars go?", a: ["Top left, as people look at it", "Top right, as people look at it", "Bottom left"], why: "The blue field goes at the top, on the flag’s own right, which is the viewer’s left." },
      { q: "When may a flag stay up all night?", a: ["When it’s lit", "Never", "Only on holidays"], why: "The custom is sunrise to sunset, or all day and night with a light on it." },
      { q: "Rain is starting and your flag is cotton.", a: ["Take it down", "Leave it, rain won’t hurt it", "Lower it to half-staff"], why: "Only an all-weather flag should fly in bad weather." },
      { q: "Several flags go up on separate poles. Which goes first?", a: ["The U.S. flag, and it comes down last", "The state flag", "They all go together"], why: "First up, last down." },
      { q: "On Memorial Day, how long is the flag at half-staff?", a: ["Until noon", "All day", "Until sunset the next day"], why: "At noon it goes to the top until sunset." },
      { q: "A flag is too worn to fly. What now?", a: ["Retire it with respect, usually by burning in a ceremony", "Put it in the trash", "Cut it up for rags"], why: "Many troops and American Legion posts hold retirement ceremonies." },
      { q: "You finish folding. What should show?", a: ["Only blue with stars", "Red and white stripes", "Half and half"], why: "Start the triangle folds from the striped end." }
    ], take: 8
  }));

  SS.add("r-edge", SS.sort({
    title: "Which part of EDGE?", intro: "You’re teaching a new Scout the square knot. Which step is this?", take: 8,
    bins: [{ id: "e1", label: "Explain" }, { id: "d", label: "Demonstrate" }, { id: "g", label: "Guide" }, { id: "e2", label: "Enable" }],
    cards: [
      c("“The square knot joins two ends of the same size rope.”", "e1", "Telling them what it is and why it matters."),
      c("“Here are the steps we’ll go through.”", "e1", "Explain comes first, so they know what to watch for."),
      c("You tie it slowly while they watch", "d", "They see every move."),
      c("You tie it again and name each step out loud", "d", "Still you doing, them watching."),
      c("They try it while you say, “Now left over right”", "g", "They do it, with your help."),
      c("You point out that they made a granny, and they fix it", "g", "Coaching while they practice."),
      c("They tie it alone while you keep quiet", "e2", "Now they own the skill."),
      c("You ask them to use it to tie up a sleeping pad", "e2", "Using it for real without help makes it stick.")
    ]
  }));
})();
