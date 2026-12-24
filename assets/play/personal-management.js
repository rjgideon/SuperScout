// needs: art.js think.js
/* Activities for Personal Management. Every price, rate and market in here is made up for the game, and the pages say so.
   Nothing a player sets is stored or sent, apart from the star count that play.js keeps in the browser. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D", GREEN = "#2F6B50", GOLD = "#F2B632", BLUE = "#17406B", RED = "#A6321C", ORANGE = "#B4531A", SKY = "#DCEBF5", PANEL = "#F7F5EF";
  var SKIN = ["#F2C9A5", "#8A5A3B", "#C98F62", "#5E3B26", "#E0AC7E"], HAIR = ["#2A1B14", "#15100E", "#8C4F22", "#3A2A20", "#B98A4A"], SHIRT = ["#2F6B50", "#B4531A", "#17406B", "#5B3A8E", "#A6321C"];

  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function n1(x) { return Math.round(x * 10) / 10; }
  function rect(x, y, w, hh, fill, extra) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(Math.max(0, w)) + '" height="' + n1(Math.max(0, hh)) + '" fill="' + fill + '" ' + (extra || "") + "/>"; }
  function pic(w, hh, inner, label) { return '<svg viewBox="0 0 ' + w + " " + hh + '" ' + (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + '><defs><pattern id="pmh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#7DBE5C"/><path d="M0 0V8" stroke="#1F4D3A" stroke-width="3"/></pattern><pattern id="pmr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="8" height="8" fill="#FBE6E0"/><path d="M0 0V8" stroke="#A6321C" stroke-width="3"/></pattern></defs>' + inner + "</svg>"; }
  function usd(n) { var r = Math.round(n); return (r < 0 ? "\u2212$" : "$") + String(Math.abs(r)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pct(n) { return (Math.round(n * 10) / 10) + "%"; }
  function mo(n) { return n + (n === 1 ? " month" : " months"); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function one(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function meter(label, v, max, shown, low) { var p = SS.clamp(v / max * 100, 0, 100); return h("div.pl-meter", h("span", label + ": " + shown), h("div.pl-mbar", { role: "img", "aria-label": label + " " + shown }, h("i", { style: { width: p + "%" }, "class": low ? "low" : "" }))); }
  function stat(list) { return h("div.pl-stat", list.map(function (x) { return h("div", h("b", x[0]), h("span", x[1])); })); }
  /* a friendly bust: x, y is the middle of the face */
  function face(x, y, s, i, mood) {
    var sk = SKIN[i % 5], hr = HAIR[(i * 2 + 1) % 5], sh = SHIRT[(i * 3 + 1) % 5];
    var m = mood === "sad" ? '<path d="M-7 12q7-6 14 0" stroke="' + INK + '" stroke-width="2.200" fill="none" stroke-linecap="round"/>' : mood === "wow" ? '<ellipse cy="11" rx="4" ry="5" fill="#5A1F18"/>' : mood === "flat" ? '<path d="M-6 11h12" stroke="' + INK + '" stroke-width="2.200" stroke-linecap="round"/>' : '<path d="M-8 8q8 9 16 0" stroke="' + INK + '" stroke-width="2.200" fill="none" stroke-linecap="round"/>';
    var H = SS.art.hairOn(0, 1, 23, SS.art.styleFor(sk, i, hr), hr, SHIRT[(i * 3 + 3) % 5]);
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + H.b + '<path d="M-38 62Q-36 32-10 30H10Q36 32 38 62z" fill="' + sh + '"/><rect x="-8" y="16" width="16" height="20" rx="7" fill="' + sk + '"/><circle cy="1" r="23" fill="' + sk + '"/>' + H.f + '<circle cx="-8" cy="1" r="2.400" fill="' + INK + '"/><circle cx="8" cy="1" r="2.400" fill="' + INK + '"/>' + m + "</g>";
  }
  function find(host, re) { return [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; }
  function press(host, re, assert) { var b = find(host, re); if (!b) { assert(false, "no button " + re); return false; } b.click(); return true; }

  // ---------- 1. thirteen weeks: set the plan, then live it ----------
  var GEAR = 140, SALE = 120, NEEDS = 8, EXPECT = 30, FREE = EXPECT - NEEDS;
  var EV = [
    { id: "rain", late: true, inc: -18, t: "It rains all week. No yard work, so $18 of income never shows up.", o: [
      { t: "Let the cushion cover the missing $18", c: 18, f: 0, say: "This is exactly what a cushion is for. The rest of the plan rolls on." },
      { t: "Earn $10 cleaning a neighbor’s garage instead", c: 8, f: -10, say: "Good hustle. You miss game night, but only $8 is missing now." }] },
    { id: "bday", t: "Your friend Odalys turns 14, and there’s a party on Saturday.", o: [
      { t: "Buy a gift for $15", c: 15, f: 8, say: "Odalys loves it. Birthdays happen every year, so they could have been in the budget." },
      { t: "Bake cookies and write a card, $4", c: 4, f: 6, say: "The cookies are gone in four minutes, and the card goes on the wall." },
      { t: "Say you’re busy and stay home", c: 0, f: -14, say: "It saves money and costs something else. You keep checking the time." }] },
    { id: "flat", t: "Your bike has a flat. The bike is how you get to your dog-walking job.", o: [
      { t: "Buy a tube for $8 and learn to change it", c: 8, f: 0, say: "It takes an hour and three videos. Next time will take ten minutes." },
      { t: "Have the shop do it for $20", c: 20, f: 3, say: "Done while you wait. You paid $12 for time and a sure thing." },
      { t: "Leave it flat and take the bus, $3 extra a week", c: 3, f: -3, bus: 3, say: "It looks cheapest today. But that $3 comes back every week from now on." }] },
    { id: "sale", t: "A jacket you like is 40% off, today only: $24, marked down from $40. You have a jacket.", o: [
      { t: "Grab it. That’s $16 saved", c: 24, f: 7, say: "Fun, and you spent $24. A sale only saves money on something you were going to buy anyway." },
      { t: "Take a photo and wait a week", c: 0, f: -2, say: "By next Friday you’ve nearly forgotten it. By the way, the sign still says today only." }] },
    { id: "over", late: true, win: 25, t: "A neighbor pays you $25 extra to clear a whole hedge." },
    { id: "gift", win: 20, t: "A relative mails you $20 with a note that says “for something good.”" },
    { id: "book", t: "You lost a library book. The fee is $12.", o: [
      { t: "Pay the $12 and clear it", c: 12, f: 0, say: "Annoying, and over. You can borrow books again today." },
      { t: "Ask if you can work off part of it, then pay $4", c: 4, f: -5, say: "You shelve books for two hours. Not every library offers this, but asking was free." }] },
    { id: "dogs", late: true, inc: -12, t: "The dog’s family goes on vacation. That’s $12 less this week.", o: [
      { t: "Let the cushion cover it", c: 12, f: 2, say: "Income that changes from week to week is normal. You planned for it." },
      { t: "Offer to water their plants for $8", c: 4, f: -3, say: "They say yes, and they’re glad you asked." }] },
    { id: "food", give: true, t: "The food pantry is collecting. They need money, and they need hands.", o: [
      { t: "Give $5", c: 5, f: 4, say: "Pantries can often stretch a dollar by buying in bulk." },
      { t: "Give two hours on Saturday", c: 0, f: 3, say: "You sort 200 cans. Time is a gift too." },
      { t: "Not this month", c: 0, f: 0, say: "That’s allowed. Giving is your choice, and it works best when it’s planned." }] },
    { id: "sub", t: "A free trial you forgot about turned into a $9 charge.", o: [
      { t: "Cancel it and ask for the money back", c: 0, f: -2, say: "It takes a polite message, written with a parent or guardian. This time they refund it. They don’t always." },
      { t: "Keep it. You might use it", c: 9, f: 3, bus: 2, say: "Small charges that repeat are easy to miss. This one is about $2 a week from now on." }] },
    { id: "movie", t: "The patrol is going to the movies.", o: [
      { t: "Go, with popcorn and a drink, $16", c: 16, f: 10, say: "Great night. The popcorn cost nearly as much as the film." },
      { t: "Go, but eat first, $9", c: 9, f: 8, say: "Same movie, same friends, $7 less." },
      { t: "Suggest a free movie night at someone’s place", c: 0, f: 5, say: "Five people come. Somebody brings a projector and somebody brings a dog." }] },
    { id: "quiet", t: "Nothing unusual happens. The plan just works, quietly." }
  ];
  SS.add("pm-weeks", SS.custom({
    title: "Thirteen weeks", kind: "Budget simulator", intro: "Indra gets no allowance. Walking a dog and doing yard work should bring in <strong>$30 a week</strong>, and Indra wants a sleeping bag and pad that cost <strong>$140</strong>. Set the budget first. Then live it, one week at a time.",
    note: "Prices and pay are made up for the game. Your own budget starts with your own numbers, even small ones.",
    mount: function (body, api) {
      var P = { goal: 6, cush: 6, fun: 6, give: 4 }, plan0 = null, wk = 0, M, line, planLine, act, raids, bus, order, got = 0;
      var stage = h("div.pl-stage", { tabindex: "-1" }); body.appendChild(stage);
      function reset() { M = { goal: 0, cush: 25, fun: 60, give: 0 }; line = [25]; planLine = [25]; act = { inc: 0, needs: 0, fun: 0, sur: 0, give: 0 }; raids = 0; bus = 0; got = 0; wk = 0; deal(); }
      function deal() {
        var early = SS.shuffle(EV.filter(function (e) { return !e.late; })), late = EV.filter(function (e) { return e.late; }), a = early.slice(0, 2), b = SS.shuffle(early.slice(2).concat(late)); order = a.concat(b);
        order.splice(10, 0, { id: "gear", t: "" });
      }
      function chart() {
        var W = 480, H = 236, x = function (i) { return 46 + i * 32; }, top = 330, y = function (v) { return 190 - v / top * 160; }, s = rect(0, 0, W, H, PANEL), i;
        [0, 100, 200, 300].forEach(function (v) { s += '<path d="M46 ' + n1(y(v)) + 'H466" stroke="#D9D4C7" stroke-width="1.500"/>' + txt(40, y(v) + 5, "$" + v, 14, "end", INK, 400); });
        for (i = 0; i <= 13; i++) if (i % 2 === 1 || i === 0) s += txt(x(i), 210, i ? i : "start", 14, "middle", INK, 400);
        s += txt(256, 230, "Week", 14, "middle", INK, 400);
        function path(l) { return l.map(function (v, k) { return (k ? "L" : "M") + n1(x(k)) + " " + n1(y(SS.clamp(v, 0, top))); }).join(""); }
        s += '<path d="' + path(planLine) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="7 6"/><path d="' + path(line) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4.500" stroke-linejoin="round"/>';
        var e = line.length - 1; s += '<circle cx="' + x(e) + '" cy="' + n1(y(line[e])) + '" r="7" fill="' + ORANGE + '" stroke="#fff" stroke-width="2"/>';
        s += '<path d="M58 20h28" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="7 6"/>' + txt(92, 25, "The plan", 15, "start") + '<path d="M170 20h28" stroke="' + ORANGE + '" stroke-width="4.500"/>' + txt(204, 25, "What really happened", 15, "start");
        return pic(W, H, s, "Money saved after week " + e + ": planned " + usd(planLine[e]) + ", actual " + usd(line[e]));
      }
      function meters() {
        return h("div.pl-meters", got ? meter("Sleeping bag", 1, 1, "bought!") : meter("Goal envelope", M.goal, GEAR, usd(M.goal) + " of $" + GEAR), meter("Cushion", M.cush, 60, usd(M.cush), M.cush < 12), meter("Fun and friends", M.fun, 100, Math.round(M.fun) + " of 100", M.fun < 35));
      }
      function planner(mid) {
        SS.clear(stage);
        var left = h("p.pl-big", { "aria-live": "polite" }), tip = h("p.pl-how"), go = SS.btn(mid ? "Use this plan from here" : "Start week 1", function () { if (!mid) { plan0 = { goal: P.goal, cush: P.cush, fun: P.fun, give: P.give }; } live(); });
        function draw() {
          var n = FREE - P.goal - P.cush - P.fun - P.give; go.disabled = n !== 0;
          left.textContent = n > 0 ? "$" + n + " still has no job" : n < 0 ? "Over by $" + -n : "Every dollar has a job";
          tip.textContent = n > 0 ? "Money with no job tends to disappear. Give it one." : n < 0 ? "Expenses are more than income. Trim something." : "At this rate the goal envelope reaches " + usd((mid ? M.goal : 0) + P.goal * (13 - wk)) + " by week 13, if nothing goes wrong.";
        }
        function s(k, label) { return SS.slider(label, 0, 22, 1, P[k], function (v) { return "$" + v + " a week"; }, function (v) { P[k] = v; draw(); }); }
        stage.appendChild(h("p.pl-nodeh", mid ? "Budget check after week " + wk : "First, the plan"));
        if (mid) { stage.appendChild(meters()); stage.appendChild(SS.svg(chart())); stage.appendChild(h("p", "Compare the two lines. Is the plan still right? You can move money between jobs, or keep it as it is.")); }
        else stage.appendChild(h("p", { html: "Expected income: <strong>$30</strong>. Needs come first: bus fare $6 and patrol dues $2. That leaves <strong>$22 a week</strong> to plan. Indra starts with $25 in the cushion." }));
        if (!mid) stage.appendChild(h("p", { html: "<strong>Three aims:</strong> get the $140 gear, never raid the goal envelope for a surprise, and finish with a life (Fun and friends at 40 or more)." }));
        stage.appendChild(h("div.pl-panel", h("div", s("goal", "Goal: sleeping bag and pad"), s("cush", "Cushion for surprises")), h("div", s("fun", "Fun, spent every week"), s("give", "Giving"))));
        stage.appendChild(left); stage.appendChild(tip); stage.appendChild(h("p.pl-actions", go)); draw(); if (mid) stage.focus({ preventScroll: true });
      }
      function pay(c, fromGive) {
        var out = []; if (!c) return "";
        if (fromGive && M.give > 0) { var g = Math.min(c, M.give); M.give -= g; c -= g; out.push(usd(g) + " from giving"); }
        var a = Math.min(c, M.cush); M.cush -= a; if (a) out.push(usd(a) + " from the cushion"); c -= a;
        if (c > 0) { raids++; var b = Math.min(c, M.goal); M.goal -= b; c -= b; out.push("<strong>" + usd(b) + " from the goal envelope</strong>"); if (c > 0) { M.cush -= c; out.push(usd(c) + " borrowed, to pay back"); } }
        return out.length ? " It came " + (out.length > 1 ? "out as " : "") + out.join(", and ") + "." : "";
      }
      function live() {
        var e = order[wk]; wk++;
        M.goal += P.goal; M.cush += P.cush; M.give += P.give; act.inc += EXPECT; act.needs += NEEDS; act.fun += P.fun; act.give += P.give;
        M.fun = SS.clamp(M.fun + SS.clamp((P.fun - 4) * 2, -8, 6), 0, 100);
        var extra = ""; if (bus) { extra = pay(bus); act.sur += bus; extra = "That choice from earlier costs another $" + bus + "." + extra; }
        if (M.fun < 25) { act.sur += 18; M.fun = 45; extra += " <strong>You’ve said no to everything for weeks, and you snap: $18 on snacks and an arcade.</strong>" + pay(18) + " A plan with no fun in it is hard to keep."; }
        SS.clear(stage); stage.appendChild(h("p.pl-nodeh", "Week " + wk + " of 13"));
        var box = h("div.pl-choices"), fb = SS.feedback(), top = h("div"); top.appendChild(meters()); stage.appendChild(top);
        var opts = e.o, story = e.t;
        if (e.id === "gear") {
          story = "The gear goes on sale this week: <strong>$" + SALE + " instead of $" + GEAR + "</strong>. You have " + usd(M.goal) + " in the goal envelope."; 
          opts = M.goal >= SALE ? [{ t: "Buy it now for $120", buy: SALE, f: 6, say: "You waited for the sale with the money ready. That’s how a sale really saves you $20." }, { t: "Hold on and see if it drops more", c: 0, f: 0, say: "It might. It also might go back to $140, and it does." }] : [{ t: "You’re " + usd(SALE - M.goal) + " short. Keep saving", c: 0, f: 0, say: "A sale only helps the person who has the money saved." }];
        } else if (e.win) {
          opts = [["Put it all toward the goal", "goal", 0, "A straight shot toward the sleeping bag."], ["Put it all in the cushion", "cush", 0, "Not exciting. Very useful the next time it rains."], ["Celebrate with it", "fun", 14, "A great afternoon. Extra money is easy to spend because it never felt planned."], ["Split it between goal and cushion", "split", 2, "Half for later, half for trouble."]].map(function (z) { return { t: z[0], win: z[1], f: z[2], say: z[3] }; });
        }
        stage.appendChild(h("p.pl-story", { html: (extra ? extra + " " : "") + story }));
        if (!opts) return after("");
        opts.forEach(function (c) {
          var b = h("button.pl-choice", { type: "button", "data-c": c.c || 0, onclick: function () {
            [].forEach.call(box.children, function (x) { x.disabled = true; }); b.classList.add("chosen");
            var how = "";
            if (e.inc) act.inc += e.inc + (e.inc * -1 - c.c); else if (c.c) act.sur += c.c;
            if (c.win) { act.inc += e.win; if (c.win === "split") { M.goal += e.win / 2; M.cush += e.win / 2; } else if (c.win === "fun") act.fun += e.win; else M[c.win] += e.win; }
            else if (c.buy) { M.goal -= c.buy; got = c.buy; } else how = pay(c.c, e.give);
            if (c.bus) bus += c.bus; M.fun = SS.clamp(M.fun + (c.f || 0), 0, 100);
            fb.say(null, c.say + how); after();
          } }, h("span", c.t)); box.appendChild(b);
        });
        stage.appendChild(box); stage.appendChild(fb);
        function after() {
          planLine.push(planLine[planLine.length - 1] + P.goal + P.cush + P.give); line.push(M.goal + M.cush + M.give + got);
          SS.clear(top); top.appendChild(meters()); stage.appendChild(SS.svg(chart()));
          var nb = SS.btn(wk === 13 ? "Compare the plan with what happened" : wk === 5 || wk === 9 ? "Stop for a budget check" : "Next week", function () { if (wk === 13) end(); else if (wk === 5 || wk === 9) planner(true); else { live(); stage.focus({ preventScroll: true }); } });
          stage.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true });
        }
      }
      function end() {
        if (!got && M.goal >= GEAR) { got = GEAR; M.goal -= GEAR; }
        var a = [!!got, raids === 0, M.fun >= 40], n = a.filter(Boolean).length, saved = M.goal + M.cush + M.give + got - 25, ps = (plan0.goal + plan0.cush + plan0.give) * 13;
        function row(l, p, r) { var d = r - p; return h("tr", h("td", l), h("td", usd(p)), h("td", usd(r)), h("td", d ? (d > 0 ? "+" : "\u2212") + usd(Math.abs(d)) : "same")); }
        SS.clear(stage);
        api.finish(n === 3 ? 1 : n === 2 ? 0.7 : 0.3, 1, h("div", h("ul.pl-checks", ["The sleeping bag and pad: " + (got ? "yours, for " + usd(got) + "." : "not yet. You’re " + usd(GEAR - M.goal) + " short."), "The goal envelope: " + (raids ? "raided " + one(raids, "time") + " because the cushion was too thin." : "never raided. The cushion did its job."), "Fun and friends: " + Math.round(M.fun) + " of 100." + (M.fun >= 40 ? "" : " A budget you can’t live with won’t last.")].map(function (t, i) { return h("li." + (a[i] ? "ok" : "no"), t); })),
          SS.svg(chart()), h("div.table-box", h("table", h("thead", h("tr", h("th", "13 weeks"), h("th", "First plan"), h("th", "Actual"), h("th", "Difference"))), h("tbody", row("Income", EXPECT * 13, act.inc), row("Needs", NEEDS * 13, act.needs), row("Fun", plan0.fun * 13, act.fun), row("Surprises", 0, act.sur), row("Saved or given", ps, saved)))),
          h("p", "Look at the last column. Which line was off the most, and was that the plan’s fault, or life’s? That question is requirement 2d.")), n === 3 ? "Thirteen weeks, three for three." : n === 2 ? "Two out of three. What would you plan differently?" : "The plan met real life, and real life won.", true);
      }
      reset(); planner(false);
      api._x = { set: function (o) { for (var k in o) P[k] = o[k]; planner(false); }, m: function () { return M; } };
    },
    selftest: function (host, assert, api) {
      function play(p, pick) {
        api._x.set(p); assert(press(host, /^Start week 1/, assert) !== false, "start");
        for (var k = 0; k < 60 && !host.querySelector(".pl-end"); k++) {
          var c = [].filter.call(host.querySelectorAll(".pl-choice"), function (x) { return !x.disabled; });
          if (c.length) { pick(c).click(); continue; }
          press(host, /^Next week|^Stop for|^Use this plan|^Compare the plan/, assert);
        }
        assert(host.querySelector(".pl-end"), "finishes");
      }
      function cheap(c) { return c.slice().sort(function (a, b) { return a.getAttribute("data-c") - b.getAttribute("data-c"); }).filter(function (x) { return !/busy|bus,|Hold on|cushion$|Celebrate/.test(x.textContent) || c.length === 1; })[0] || c[0]; }
      function dear(c) { return c.slice().sort(function (a, b) { return b.getAttribute("data-c") - a.getAttribute("data-c"); })[0]; }
      play({ goal: 2, cush: 0, fun: 20, give: 0 }, dear); assert(SS.best("pm-weeks") < 3, "spending it all must not win"); press(host, /Play again/, assert);
      play({ goal: 22, cush: 0, fun: 0, give: 0 }, dear); assert(SS.best("pm-weeks") < 3, "no cushion and no fun must not win"); press(host, /Play again/, assert);
      for (var i = 0; i < 5 && SS.best("pm-weeks") < 3; i++) { play({ goal: 10, cush: 5, fun: 6, give: 1 }, cheap); if (SS.best("pm-weeks") < 3) press(host, /Play again/, assert); }
      assert(SS.best("pm-weeks") === 3, "a balanced plan can earn three stars");
    }
  }));

  // ---------- 2. compound interest race ----------
  /* yearly values, with money added every month. comp false = simple interest: growth is paid only on what you put in */
  function grow(o) {
    var out = [{ put: o.once || 0, val: o.once || 0 }], put = o.once || 0, val = put, sim = 0, i = (o.rate || 0) / 1200, m, y;
    for (y = 1; y <= o.years; y++) {
      if (o.yearly) { if (o.comp === false) sim += put * o.rate / 100; else val *= 1 + o.rate / 100; }
      else for (m = 0; m < 12; m++) { if (o.comp === false) sim += put * i; else val *= 1 + i; if (y > o.from && y <= o.to) { put += o.add; val += o.add; } }
      out.push({ put: put, val: o.comp === false ? put + sim : val });
    }
    return out;
  }
  var RACE = [
    { name: "Double it", years: 12, text: "Put away <strong>$500 once</strong> and never add another dollar. The left side earns <strong>simple</strong> interest, paid only on the $500. The right side earns <strong>compound</strong> interest, paid on the $500 and on the interest already earned. Find the rate that turns the right side into <strong>$1,000 in 12 years</strong>.",
      names: ["Simple", "Compound"], slider: ["Interest rate a year", 1, 12, 0.5, 3, pct], sims: function (v) { return [grow({ once: 500, rate: v, years: 12, comp: false, yearly: true }), grow({ once: 500, rate: v, years: 12, yearly: true })]; }, year: function (y) { return "Year " + y; },
      judge: function (a, b) { var r = b / 1000; return r > 1.03 ? { t: "The compound side reached " + usd(b) + ". That’s more than double. Try a lower rate." } : r < 0.97 ? { t: "The compound side reached " + usd(b) + ". Not doubled yet. Try a higher rate." } : { ok: true, t: "Doubled! Investors use a shortcut called the <strong>rule of 72</strong>: divide 72 by the rate to get the years it takes to double. 72 ÷ 6 = 12. The simple side only got to " + usd(a) + "." }; }, hint: "Try the shortcut backward: 72 divided by 12 years is about the rate you need." },
    { name: "The head start", years: 50, text: "Amara saves <strong>$20 a month from age 15 to 25</strong>, then stops, and leaves it alone. Ben waits, then saves every month <strong>from 35 to 65</strong>. Both earn a pretend 6% a year. How much does Ben need to save each month to end up <strong>even with Amara at 65</strong>?",
      names: ["Amara, 10 years of saving", "Ben, 30 years of saving"], slider: ["Ben saves each month", 5, 80, 1, 10, function (v) { return "$" + v; }], sims: function (v) { return [grow({ add: 20, from: 0, to: 10, rate: 6, years: 50 }), grow({ add: v, from: 20, to: 50, rate: 6, years: 50 })]; }, year: function (y) { return "Age " + (15 + y); },
      judge: function (a, b, v) { var r = b / a; return r > 1.05 ? { t: "Ben ended with " + usd(b) + " and Amara with " + usd(a) + ". Ben saved more than needed." } : r < 0.95 ? { t: "Ben ended with " + usd(b) + ". Amara has " + usd(a) + ". Ben is at " + Math.round(r * 100) + "% of the way." } : { ok: true, t: "Even! Amara put in <strong>$2,400</strong>. Ben had to put in <strong>" + usd(v * 360) + "</strong> for the same result. Time did the rest of Amara’s work. If you’re reading this late, the lesson isn’t “too late.” It’s “start now.”" }; }, hint: "Ben’s total rises in step with the monthly amount. If Ben is at 50% of Amara, double it." },
    { name: "Keep up with prices", years: 20, text: "A cart of groceries costs <strong>$100</strong> today, and in this game prices rise <strong>3% a year</strong>. You put $100 away. What’s the <strong>lowest</strong> rate that still lets you buy the same cart in 20 years?",
      names: ["The same cart costs", "Your $100 becomes"], slider: ["Your savings rate a year", 0, 8, 0.5, 0.5, pct], sims: function (v) { return [grow({ once: 100, rate: 3, years: 20, yearly: true }), grow({ once: 100, rate: v, years: 20, yearly: true })]; }, year: function (y) { return "Year " + y; },
      judge: function (a, b) { return b < a * 0.99 ? { t: "The cart costs " + usd(a) + " and you have " + usd(b) + ". Your money grew and still lost ground. That’s <strong>inflation</strong>." } : b > a * 1.05 ? { t: "You can buy the cart, with " + usd(b - a) + " to spare. But the question was the lowest rate that keeps up." } : { ok: true, t: "Just even. A rate equal to inflation keeps your buying power, no more and no less. Below it, money in a very safe place still slowly buys less. That’s the quiet risk of playing it too safe for decades." }; }, hint: "What has to be true about two things that both start at $100 and end at the same number?" }
  ];
  SS.add("pm-race", SS.custom({
    title: "The compound interest race", kind: "Simulation", intro: "Set the dial, make your guess, then run the years and watch two piles grow. You see the answer only after you run it, so think first.",
    note: "The rates are pretend and never change here. Real savings rates move, and real investments go down as well as up.",
    mount: function (body, api) {
      var r = 0, runs = 0, v, S, at = 0, live = 0, fast = false, helped = 0, d = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" });
      function draw(y) {
        var R = RACE[r], W = 480, H = 292, top = Math.max(S[0][R.years].val, S[1][R.years].val, 1) * 1.02, s = rect(0, 0, W, H, PANEL), bw = 212 / (R.years + 1);
        [0, 1].forEach(function (k) {
          var x0 = 14 + k * 240, c = S[k][Math.min(y, R.years)]; s += rect(x0 - 4, 62, 220, 180, "#fff", 'rx="6" stroke="#D9D4C7"');
          for (var j = 0; j <= y && j <= R.years; j++) { var p = S[k][j], hp = p.put / top * 172, hv = Math.max(0, p.val - p.put) / top * 172; s += rect(x0 + j * bw, 238 - hp, bw * 0.84, hp, r === 2 && k === 0 ? "#B9C6D2" : GOLD, 'stroke="#B9801A" stroke-width=".6"') + rect(x0 + j * bw, 238 - hp - hv, bw * 0.84, hv, bw > 6 ? "url(#pmh)" : "#2E8B57"); }
          s += txt(x0 + 106, 26, R.names[k], R.names[k].length > 20 ? 15.500 : 17) + txt(x0 + 106, 52, usd(c.val), 23, "middle", BLUE);
        });
        s += txt(240, 262, R.year(y), 17) + rect(96, 272, 15, 13, GOLD, 'stroke="#B9801A"') + txt(116, 284, r === 2 ? "Started with" : "Put in", 15, "start") + rect(262, 272, 15, 13, bw > 6 ? "url(#pmh)" : "#2E8B57", 'stroke="#1F4D3A"') + txt(282, 284, r === 2 ? "Growth" : "Interest earned", 15, "start");
        return pic(W, H, s, R.names[0] + " " + usd(S[0][Math.min(y, R.years)].val) + ", " + R.names[1] + " " + usd(S[1][Math.min(y, R.years)].val) + " at " + R.year(y));
      }
      function load() {
        SS.clear(stage); d.now(r); var R = RACE[r], fb = SS.feedback(), act = h("p.pl-actions"), art = SS.svg(""), tries = 0; v = R.slider[4]; at = 0; S = R.sims(v);
        var sl = SS.slider(R.slider[0], R.slider[1], R.slider[2], R.slider[3], v, R.slider[5], function (x) { v = x; live++; at = 0; S = R.sims(v); art.innerHTML = draw(0); go.disabled = false; });
        var go = SS.btn("Run the years", function () {
          runs++; tries++; go.disabled = true; fb.reset(); S = R.sims(v); at = 0; var me = ++live, t0 = null, span = R.years > 30 ? 3200 : 1900;
          function fin() { at = R.years; art.innerHTML = draw(at); var j = R.judge(S[0][at].val, S[1][at].val, v); if (j.ok) { fb.say(true, j.t); d.mark(r, tries < 4); sl.input.disabled = true; SS.clear(act); var nb = SS.btn(r === 2 ? "See how you did" : "Next race: " + RACE[r + 1].name, function () { r++; if (r < 3) { load(); stage.focus({ preventScroll: true }); } else end(); }); act.appendChild(nb); nb.focus({ preventScroll: true }); } else { fb.say(null, j.t); if (tries > 1 && !hintB.parentNode) act.appendChild(hintB); go.disabled = false; } }
          if (SS.reduce || fast) return fin();
          (function tick(now) { if (me !== live || !document.contains(art)) return; if (now) { if (t0 == null) t0 = now; var y = Math.min(R.years, Math.floor((now - t0) / span * R.years)); if (y !== at) { at = y; art.innerHTML = draw(at); } if (now - t0 >= span) return fin(); } window.requestAnimationFrame(tick); })();
        });
        var hintB = SS.btn("Give me a hint", function () { helped++; fb.say(null, R.hint); }, "btn-outline");
        stage.appendChild(h("p.pl-nodeh", "Race " + (r + 1) + ": " + R.name)); stage.appendChild(h("p.pl-story", { html: R.text })); stage.appendChild(art); stage.appendChild(sl); act.appendChild(go); stage.appendChild(act); stage.appendChild(fb); art.innerHTML = draw(0);
      }
      function end() { SS.clear(body); api.finish(runs <= 6 ? 1 : runs <= 10 ? 0.7 : 0.3, 1, h("div", h("p", "Three races in " + one(runs, "run") + ". " + (runs <= 6 ? "You worked it out before you ran it." : "Try again, and use what the last run told you before you move the dial.")), h("ul", h("li", "Compound growth is slow at first and steep at the end, so time matters most."), h("li", "72 divided by the rate is roughly the years to double."), h("li", "Growth only helps if it beats rising prices."))), runs <= 6 ? "You think in decades." : "You got all three.", true); }
      body.appendChild(d); body.appendChild(stage); load();
      api._x = { fast: function () { fast = true; }, set: function (x) { var i = stage.querySelector("input"); i.value = x; i.dispatchEvent(new (body.ownerDocument.defaultView.Event)("input")); }, grow: grow };
    },
    selftest: function (host, assert, api) {
      var g = api._x.grow({ once: 100, rate: 5, years: 10, yearly: true }); assert(Math.abs(g[10].val - 162.89) < 0.01, "100 at 5% for 10 years is 162.89"); g = api._x.grow({ once: 100, rate: 5, years: 25, yearly: true, comp: false }); assert(Math.abs(g[25].val - 225) < 0.01, "simple 225");
      function go(l) { api._x.fast(); l.forEach(function (x) { api._x.set(x); press(host, /^Run the years/, assert); if (find(host, /^Next race|^See how/)) press(host, /^Next race|^See how/, assert); }); }
      go([1, 2, 3, 4, 5, 6, 10, 20, 30, 40, 36, 1, 2, 3]); assert(host.querySelector(".pl-end") && SS.best("pm-race") < 3, "guessing your way up must not earn three stars");
      press(host, /Play again/, assert); go([6, 20, 36, 3]); assert(SS.best("pm-race") === 3, "thinking first earns three stars");
    }
  }));

  // ---------- 3. the minimum payment trap ----------
  function minPay(b, i) { return Math.max(25, b * 0.01 + b * i); }
  /* pay: a number, or "min". teaser: [months at zero, rate after] */
  function payoff(bal, apr, pay, teaser) {
    var n = 0, tot = 0, path = [bal], b = bal;
    while (b > 0.005 && n < 600) { n++; var i = (teaser ? (n <= teaser[0] ? 0 : teaser[1]) : apr) / 1200, int = b * i, p = Math.min(b + int, pay === "min" ? minPay(b, i) : pay); tot += int; b = b + int - p; path.push(b); if (b >= bal * 1.5) return { months: 600, interest: tot, path: path, never: true }; }
    return { months: n, interest: tot, path: path, never: n >= 600 };
  }
  /* several debts, a fixed amount a month, extra goes to the first unpaid one in "order", or is split evenly */
  function dig(debts, budget, order) {
    var b = debts.map(function (d) { return d.bal; }), n = 0, tot = 0, path = [b.reduce(function (a, x) { return a + x; }, 0)], gone = {};
    while (b.some(function (x) { return x > 0.005; }) && n < 240) {
      n++; var left = budget; b = b.map(function (x, i) { var t = x * debts[i].apr / 1200; tot += t; return x + t; });
      b = b.map(function (x, i) { var p = Math.min(x, debts[i].min, left); left -= p; return x - p; });
      if (order === "even") { for (var k = 0; k < 5 && left > 0.005; k++) { var o = b.filter(function (x) { return x > 0.005; }).length; if (!o) break; var sh = left / o; b = b.map(function (x) { if (x <= 0.005) return x; var p = Math.min(x, sh); left -= p; return x - p; }); } }
      else order.forEach(function (i) { var p = Math.min(b[i], left); left -= p; b[i] -= p; });
      b.forEach(function (x, i) { if (x <= 0.005 && !gone[i]) gone[i] = n; }); path.push(b.reduce(function (a, x) { return a + x; }, 0));
    }
    return { months: n, interest: tot, path: path, gone: gone };
  }
  var LEVERS = [
    { id: "lunch", t: "Pack lunch twice a week", hint: "Frees $20 more a month", pay: 20 },
    { id: "sell", t: "Sell the bike in the closet", hint: "$250 now, straight to the card", off: 250 },
    { id: "call", t: "Call and ask for a lower rate", hint: "They might say no. This time, 22% becomes 16%", apr: 16 },
    { id: "move", t: "Move it to a new card", hint: "5% fee, 0% for 12 months, then 27%", move: true },
    { id: "adv", t: "Take a cash advance to pay it", hint: "5% fee, and a 29% rate", adv: true }
  ];
  var DEBTS = [{ n: "Credit card", bal: 800, apr: 27, min: 30 }, { n: "Store card", bal: 250, apr: 18, min: 25 }, { n: "Clinic bill", bal: 400, apr: 0, min: 25 }];
  SS.add("pm-min", SS.custom({
    title: "The minimum payment trap", kind: "Simulation", intro: "Three people owe money. The bill says they only <em>have</em> to pay a little. Find a payment plan each one can really live with, then run it and see the true price.",
    note: "The people, balances and rates are made up. The math is the real monthly math: interest is added first, then the payment comes off. The minimum here is 1% of the balance plus interest, or $25, whichever is more. That’s one common formula, and every card has its own.",
    mount: function (body, api) {
      var c = 0, tries = 0, d = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" }), clean = 0; body.appendChild(d); body.appendChild(stage);
      function chart(a, b, bal, aim, names) {
        var W = 480, H = 250, mx = Math.min(130, Math.max(b ? b.months : 0, a ? a.months : 0, aim + 4)), x = function (m) { return 58 + m / mx * 404; }, y = function (v) { return 196 - v / bal * 146; }, s = rect(0, 0, W, H, PANEL), st = mx > 72 ? 24 : mx > 30 ? 12 : 6, m;
        [0, 0.5, 1].forEach(function (f) { s += '<path d="M58 ' + n1(y(bal * f)) + 'H466" stroke="#D9D4C7" stroke-width="1.500"/>' + txt(52, y(bal * f) + 5, usd(bal * f), 14, "end", INK, 400); });
        for (m = 0; m <= mx; m += st) s += txt(x(m), 216, m, 14, "middle", INK, 400);
        s += txt(262, 240, "Months from now", 14, "middle", INK, 400) + '<path d="M' + n1(x(aim)) + ' 44V196" stroke="' + GREEN + '" stroke-width="2.500" stroke-dasharray="3 5"/>' + txt(x(aim), 40, "aim: " + aim, 14, x(aim) < 100 ? "start" : x(aim) > 420 ? "end" : "middle", "#1F4D3A");
        function path(p) { return p.path.slice(0, mx + 1).map(function (v, k) { return (k ? "L" : "M") + n1(x(k)) + " " + n1(y(Math.min(v, bal * 1.1))); }).join(""); }
        if (b) s += '<path d="' + path(b) + '" fill="none" stroke="' + RED + '" stroke-width="3.500" stroke-dasharray="8 6"/>';
        if (a) s += '<path d="' + path(a) + '" fill="none" stroke="' + BLUE + '" stroke-width="5"/>';
        s += (a ? '<path d="M66 18h26" stroke="' + BLUE + '" stroke-width="5"/>' + txt(98, 23, names[0], 15, "start") : "") + (b ? '<path d="M246 18h26" stroke="' + RED + '" stroke-width="3.500" stroke-dasharray="8 6"/>' + txt(278, 23, names[1], 15, "start") : "");
        return pic(W, H, s, "Balance over time." + (a ? " " + names[0] + ": gone in " + mo(a.months) + "." : "") + (b ? " " + names[1] + ": " + (b.never ? "never gone." : "gone in " + mo(b.months) + ".") : ""));
      }
      function next(ok) { d.mark(c, ok); c++; if (c < 3) { [one1, two, three][c](); stage.focus({ preventScroll: true }); } else end(); }
      function end() { SS.clear(body); api.finish(tries <= 5 ? 1 : tries <= 8 ? 0.7 : 0.3, 1, h("ul", h("li", "The minimum is set to be affordable, not to get you out."), h("li", "A little more each month cuts years, because it all goes to the balance."), h("li", "Paying the full balance by the due date usually means no interest on purchases at all."), h("li", "Can’t pay? Call the lender before you miss a payment. A nonprofit credit counselor can help too.")), tries <= 5 ? "Trap avoided, three times." : "Everyone is out of debt. It took " + tries + " plans.", true); }
      function head(i, name, mood, text) { SS.clear(stage); d.now(c); stage.appendChild(SS.svg(pic(480, 118, rect(0, 0, 480, 118, SKY) + face(70, 56, 1, i, mood) + '<path d="M122 22h340v76H142l-20 12 6-22z" fill="#fff" stroke="#17406B" stroke-width="2"/>' + text[0].map(function (l, k) { return txt(146, 50 + k * 24, l, 17, "start", INK, 600); }).join("")))); stage.appendChild(h("p.pl-nodeh", name)); stage.appendChild(h("p.pl-story", { html: text[1] })); }
      function one1() {
        head(1, "Kai’s laptop", "flat", [["“The bill says $25 minimum.", "That’s easy. What’s the problem?”"], "Kai put a <strong>$600</strong> laptop on a card at <strong>24% APR</strong>. After needs and savings, Kai has up to <strong>$90 a month</strong> free, and would like to keep some of it. <strong>Aim: gone within 12 months, with as much as possible left to live on.</strong>"]);
        var pay = 25, art = SS.svg(chart(null, payoff(600, 24, "min"), 600, 12, ["", "Minimum only"])), out = h("div"), fb = SS.feedback(), low = payoff(600, 24, "min"), act = h("p.pl-actions");
        out.appendChild(stat([[mo(low.months), "paying the minimum"], [usd(low.interest), "interest that way"]]));
        var sl = SS.slider("Kai pays each month", 25, 90, 1, 25, function (v) { return "$" + v; }, function (v) { pay = v; });
        act.appendChild(SS.btn("Run this plan", function () {
          tries++; var a = payoff(600, 24, pay); art.innerHTML = chart(a, low, 600, 12, ["Kai pays $" + pay, "Minimum only"]); SS.clear(out); out.appendChild(stat([[mo(a.months), "until it’s gone"], [usd(a.interest), "interest"], [usd(600 + a.interest), "what the laptop really cost"]]));
          if (a.months <= 12 && pay <= 64) { fb.say(true, "Gone in " + mo(a.months) + ", and Kai keeps $" + (90 - pay) + " a month. Paying only the minimum would have taken " + mo(low.months) + " and " + usd(low.interest) + " in interest."); done(this, act, true); }
          else if (a.months <= 12) fb.say(null, "It works, and it’s quick. But Kai can hit 12 months with less than $" + pay + ". If a plan is too tight, people drop it. Can you find a lighter one?");
          else fb.say(null, "That takes " + mo(a.months) + ". Each month the interest comes out first, about " + usd(600 * 0.02) + " at the start, and only the rest shrinks the balance.");
        }));
        [art, out, sl, act, fb].forEach(function (x) { stage.appendChild(x); });
      }
      function done(b, act, ok) { SS.clear(act); var nb = SS.btn(c === 2 ? "See how you did" : "Next person", function () { next(ok); }); act.appendChild(nb); nb.focus({ preventScroll: true }); }
      function two() {
        head(4, "Astrid’s car repair", "sad", [["“I owe $1,500. I can spare $45.", "I feel like I’m running in place.”"], "The card charges <strong>22% APR</strong>, and Astrid can spare <strong>$45 a month</strong>. <strong>Aim: gone within 28 months.</strong> Pick up to <strong>two</strong> changes. More than one pair works."]);
        var on = {}, low = payoff(1500, 22, 45), art = SS.svg(chart(low, payoff(1500, 22, "min"), 1500, 28, ["$45 a month", "Minimum only"])), out = h("div", stat([[mo(low.months), "at $45 a month"], [usd(low.interest), "interest"]])), fb = SS.feedback(), act = h("p.pl-actions");
        var row = h("div.pl-shelf", LEVERS.map(function (L) { var b = h("button.pl-item", { type: "button", "data-l": L.id, "aria-pressed": "false", onclick: function () { var n = Object.keys(on).length; if (!on[L.id] && n >= 2) { fb.say(null, "Two changes at most. Take one back first."); return; } if (on[L.id]) delete on[L.id]; else on[L.id] = L; b.setAttribute("aria-pressed", on[L.id] ? "true" : "false"); } }, h("strong", L.t), h("span", L.hint)); return b; }));
        act.appendChild(SS.btn("Run this plan", function () {
          tries++; var bal = 1500, pay = 45, apr = 22, tz = null, fee = 0; if (on.sell) bal -= 250; if (on.lunch) pay += 20; if (on.call) apr = 16; if (on.move) { fee = bal * 0.05; tz = [12, 27]; } else if (on.adv) { fee = bal * 0.05; apr = 29; }
          var a = payoff(bal + fee, apr, pay, tz), cost = a.interest + fee; art.innerHTML = chart(a, low, 1500, 28, ["The new plan", "$45 a month"]); SS.clear(out); out.appendChild(stat([[a.never ? "Never" : mo(a.months), "until it’s gone"], [usd(cost), "interest and fees"], [usd(low.interest - cost), "saved, compared with $45"]]));
          if (a.months <= 28) { fb.say(true, "Gone in " + mo(a.months) + ". " + (on.lunch && on.sell ? "A smaller balance and a bigger payment: both ends of the problem at once." : "The bigger monthly payment did most of the work.") + (on.move ? " The new card only helped because Astrid didn’t spend on it, and paid down a lot before 27% began." : "")); done(this, act, true); }
          else fb.say(null, "Not yet: " + mo(a.months) + ". " + (on.adv ? "A cash advance is just new debt at a higher rate, with a fee on top. It moved the wrong way." : !Object.keys(on).length ? "Pick something to change." : on.lunch ? "Good start. What would work together with it?" : "Those help, but the payment is still $45. What would raise the amount that hits the balance every month?"));
        }));
        [art, out, row, act, fb].forEach(function (x) { stage.appendChild(x); });
      }
      function three() {
        head(3, "Omari’s three bills", "wow", [["“Three bills, one paycheck.", "Which one do I hit first?”"], "Omari pays the minimum on all three every month, and has <strong>$130 a month</strong> in total. The question is where the extra goes. <strong>Aim: be free as soon as you can, in a way Omari would really stick with.</strong>"]);
        stage.appendChild(h("div.table-box", h("table", h("thead", h("tr", h("th", "Bill"), h("th", "Owed"), h("th", "APR"), h("th", "Minimum"))), h("tbody", DEBTS.map(function (x) { return h("tr", h("td", x.n), h("td", "$" + x.bal), h("td", x.apr + "%"), h("td", "$" + x.min)); })))));
        var opt = { rate: ["Highest rate first", [0, 1, 2]], small: ["Smallest debt first", [1, 2, 0]], big: ["Biggest debt with no interest first", [2, 1, 0]], even: ["Split the extra evenly", "even"] }, res = {}, art = SS.svg(""), fb = SS.feedback(), act = h("p.pl-actions");
        Object.keys(opt).forEach(function (k) { res[k] = dig(DEBTS, 130, opt[k][1]); });
        var row = h("div.pl-choices", ["even", "small", "big", "rate"].map(function (k) { return h("button.pl-choice", { type: "button", "data-o": k, onclick: function () {
          tries++; var a = res[k], best = res.rate, first = Math.min.apply(null, Object.keys(a.gone).map(function (z) { return a.gone[z]; })), diff = Math.round(a.interest - best.interest); art.innerHTML = chart(a, null, 1450, best.months, [opt[k][0], ""]);
          var t = "Free in " + mo(a.months) + ", with " + usd(a.interest) + " in interest. The first bill disappears in month " + first + ". ";
          if (k === "rate") { fb.say(true, t + "This order costs the least, because the 27% card is the one growing fastest. Smallest first costs about " + usd(res.small.interest - best.interest) + " more, but clears its first bill in month " + res.small.gone[1] + ", and some people need that win."); done(this, act, true); }
          else if (k === "small") { fb.say(true, t + "It costs about " + usd(diff) + " more than starting with the 27% card. Many people still choose it, because crossing off a whole bill early keeps them going. A plan you stick with beats a perfect one you quit."); done(this, act, true); }
          else fb.say(null, t + "That’s " + usd(diff) + " more interest than the cheapest order. " + (k === "big" ? "The clinic bill isn’t growing. While you attack it, the 27% card is." : "Splitting feels fair, but the extra gets too thin to finish anything quickly."));
        } }, opt[k][0]); })); stage.appendChild(row); stage.appendChild(art); stage.appendChild(fb); stage.appendChild(act);
      }
      one1(); api._x = { payoff: payoff, dig: dig };
    },
    selftest: function (host, assert, api) {
      var p = payoff(1000, 24, 100); assert(p.months === 12 && p.interest > 125 && p.interest < 132, "1000 at 24% paying 100: " + p.months + " " + p.interest);
      assert(dig(DEBTS, 130, [0, 1, 2]).interest <= dig(DEBTS, 130, [1, 2, 0]).interest, "highest rate first is cheapest");
      function set(v) { var i = host.querySelector("input[type=range]"); i.value = v; i.dispatchEvent(new (host.ownerDocument.defaultView.Event)("input")); }
      function lev(l) { [].forEach.call(host.querySelectorAll(".pl-item"), function (b) { if ((b.getAttribute("aria-pressed") === "true") !== (l.indexOf(b.getAttribute("data-l")) >= 0)) b.click(); }); }
      [25, 30, 35, 40, 90, 60].forEach(function (v) { set(v); press(host, /^Run this/, assert); }); press(host, /^Next person/, assert); [["call", "sell"], ["adv"], ["lunch", "sell"]].forEach(function (l) { lev([]); lev(l); press(host, /^Run this/, assert); }); press(host, /^Next person/, assert); host.querySelector('[data-o="even"]').click(); host.querySelector('[data-o="small"]').click(); press(host, /^See how/, assert);
      assert(host.querySelector(".pl-end") && SS.best("pm-min") < 3, "many poor plans must not earn three stars"); press(host, /Play again/, assert);
      set(58); press(host, /^Run this/, assert); press(host, /^Next person/, assert); lev(["lunch", "call"]); press(host, /^Run this/, assert); press(host, /^Next person/, assert); host.querySelector('[data-o="rate"]').click(); press(host, /^See how/, assert); assert(SS.best("pm-min") === 3, "three good plans earn three stars");
    }
  }));

  // ---------- 4. twenty pretend years in the market, and a hundred futures ----------
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function bell(r) { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); }
  var KINDS = [
    { id: "cash", t: "Insured savings", hint: "Grows a little, never drops", col: "#3E7CB1" },
    { id: "bond", t: "A mix of bonds", hint: "Loans that pay interest. Small ups and downs", col: "#7DA453" },
    { id: "all", t: "A fund of 500 companies", hint: "A tiny slice of each. Big ups and downs", col: "#F2B632" },
    { id: "one", t: "One company’s stock", hint: "Could soar. Could go to zero", col: "#B4531A" }
  ];
  /* one future: the value of the mix at the end of each year. sell = the year after which everything moves to savings */
  function future(mix, years, seed, sell) {
    var r = rng(seed), v = { cash: mix.cash * 100, bond: mix.bond * 100, all: mix.all * 100, one: mix.one * 100 }, out = [1000], dead = false, y;
    for (y = 1; y <= years; y++) {
      var m = bell(r), b = bell(r), o = bell(r), f = r();
      if (f < 0.015) dead = true;
      var g = { cash: 1.025, bond: Math.exp(0.038 + 0.05 * b), all: Math.exp(0.068 + 0.16 * m), one: dead ? 0 : Math.exp(0.018 + 0.16 * m + 0.36 * o) };
      KINDS.forEach(function (k) { v[k.id] *= g[k.id]; });
      if (sell === y) { var t = v.cash + v.bond + v.all + v.one; v = { cash: t, bond: 0, all: 0, one: 0 }; }
      out.push(v.cash + v.bond + v.all + v.one);
    }
    return out;
  }
  var GOALS = [
    { name: "Soren, 2 years", who: 0, years: 2, aim: 1000, need: 95, text: "Soren has $1,000 for a big trip <strong>in 2 years</strong>. The trip costs $1,000, and the date won’t move. <strong>Build a mix that has at least $1,000 in 95 of 100 futures.</strong>", win: "Two years is too short to wait out a bad market. When you know the date and need every dollar, safe and boring wins." },
    { name: "Priya, 10 years", who: 2, years: 10, aim: 1350, need: 70, text: "Priya is saving for a first apartment <strong>about 10 years from now</strong>. Savings alone only gets to $1,280. <strong>Build a mix that reaches $1,350 in at least 70 of 100 futures.</strong>", win: "Ten years gives you time for some ups and downs. A mix can grow more than savings without betting it all on one thing." },
    { name: "Kofi, 40 years", who: 3, years: 40, aim: 5000, need: 75, text: "Kofi is 25 and won’t touch this money <strong>for 40 years</strong>. It’s for retirement. <strong>Build a mix that reaches $5,000 in at least 75 of 100 futures.</strong>", win: "With 40 years, bad years have time to recover, and the money that takes more risk has time to be paid for it. It’s still never a sure thing." }
  ];
  SS.add("pm-market", SS.custom({
    title: "A hundred futures", kind: "Market simulation", intro: "Three people each have a <strong>pretend $1,000</strong>. Choose how to split it, live through one random future, then see how the same mix does in 100 of them.",
    note: "Pretend money, a made-up market and made-up companies. Real markets don’t follow a game’s rules, and nothing here is advice to buy anything.",
    mount: function (body, api) {
      var c = 0, tries = 0, fast = false, live = 0, base = Math.floor(Math.random() * 1e6), d = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" }), mix = { cash: 0, bond: 0, all: 0, one: 0 }; body.appendChild(d); body.appendChild(stage);
      function hits(m, G, s0) { var n = 0, low = 1e9, high = 0; for (var i = 0; i < 100; i++) { var e = future(m, G.years, s0 + i * 977)[G.years]; if (e >= G.aim) n++; low = Math.min(low, e); high = Math.max(high, e); } return { n: n, low: low, high: high }; }
      function line(p, upto, G) {
        var W = 480, H = 240, top = Math.max.apply(null, p.slice(0, upto + 1).concat([G.aim * 1.25, 1300])), x = function (y) { return 62 + y / G.years * 400; }, y = function (v) { return 194 - v / top * 150; }, s = rect(0, 0, W, H, PANEL), st = top > 60000 ? 20000 : top > 25000 ? 10000 : top > 12000 ? 5000 : top > 5000 ? 2000 : top > 2600 ? 1000 : 500, k;
        for (k = 0; k <= top; k += st) s += '<path d="M62 ' + n1(y(k)) + 'H466" stroke="#D9D4C7" stroke-width="1.500"/>' + txt(56, y(k) + 5, usd(k), 14, "end", INK, 400);
        s += '<path d="M62 ' + n1(y(G.aim)) + 'H466" stroke="' + GREEN + '" stroke-width="2.500" stroke-dasharray="4 5"/>' + '<path d="M66 18h28" stroke="' + GREEN + '" stroke-width="2.500" stroke-dasharray="4 5"/>' + txt(100, 23, "The goal: " + usd(G.aim), 15, "start", "#1F4D3A");
        s += '<path d="' + p.slice(0, upto + 1).map(function (v, i) { return (i ? "L" : "M") + n1(x(i)) + " " + n1(y(v)); }).join("") + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/><circle cx="' + n1(x(upto)) + '" cy="' + n1(y(p[upto])) + '" r="6.500" fill="' + BLUE + '" stroke="#fff" stroke-width="2"/>';
        s += txt(62, 216, "today", 14, "middle", INK, 400) + txt(462, 216, G.years + " years", 14, "end", INK, 400) + txt(262, 233, "Year " + upto + ": " + usd(p[upto]), 17, "middle", BLUE);
        return pic(W, H, s, "Value after " + upto + " years: " + usd(p[upto]) + ". The goal is " + usd(G.aim) + ".");
      }
      function grid(m, G, s0) {
        var s = rect(0, 0, 480, 214, "#fff"), i, list = []; for (i = 0; i < 100; i++) list.push(future(m, G.years, s0 + i * 977)[G.years]);
        list.sort(function (a, b) { return b - a; }); var n = list.filter(function (v) { return v >= G.aim; }).length;
        for (i = 0; i < 100; i++) { var X = 28 + (i % 20) * 22.300, Y = 24 + Math.floor(i / 20) * 26; s += list[i] >= G.aim ? '<circle cx="' + n1(X) + '" cy="' + Y + '" r="9" fill="' + GREEN + '"/><path d="M' + n1(X - 4) + " " + Y + 'l3 3.500 5-6.500" stroke="#fff" stroke-width="2.200" fill="none"/>' : '<circle cx="' + n1(X) + '" cy="' + Y + '" r="8" fill="#fff" stroke="' + RED + '" stroke-width="2.500"/>'; }
        s += txt(240, 172, n + " of 100 futures reached " + usd(G.aim), 18, "middle", n >= G.need ? "#1F4D3A" : RED) + txt(240, 199, "Worst: " + usd(list[99]) + "    Middle: " + usd(list[50]) + "    Best: " + usd(list[0]), 15.500, "middle", INK, 600);
        return { n: n, svg: pic(480, 214, s, n + " of 100 futures reached the goal. Worst " + usd(list[99]) + ", middle " + usd(list[50]) + ", best " + usd(list[0])) };
      }
      function load() {
        var G = GOALS[c]; SS.clear(stage); d.now(c); mix = { cash: 0, bond: 0, all: 0, one: 0 };
        stage.appendChild(SS.svg(pic(480, 104, rect(0, 0, 480, 104, SKY) + face(66, 50, .85, G.who, "") + txt(126, 46, G.name, 22, "start", BLUE) + txt(126, 74, "Needs " + usd(G.aim) + " in " + G.need + " of 100 futures", 17, "start"))));
        stage.appendChild(h("p.pl-story", { html: G.text }));
        var left = h("p.pl-big", { "aria-live": "polite" }), go = SS.btn("Live one future", run), zone = h("div"), outs = {};
        var rows = h("div.pl-panel", KINDS.map(function (k) {
          var o = outs[k.id] = h("b", "$0"), bar = h("div.pl-mbar", { "aria-hidden": "true" }, h("i", { style: { background: k.col, width: "0%" } }));
          function step(n) { return h("button.pl-chip", { type: "button", "data-k": k.id, "data-n": n, "aria-label": (n > 0 ? "Add $100 to " : "Take $100 from ") + k.t, onclick: function () { var t = total(); if (n > 0 && t >= 10 || n < 0 && !mix[k.id]) return; mix[k.id] += n; draw(); } }, n > 0 ? "+ $100" : "\u2212 $100"); }
          o.bar = bar; return h("div", h("p", { style: { margin: "0 0 4px" } }, h("strong", k.t), ": ", o, h("br"), h("span.pl-how", k.hint)), bar, h("p.pl-actions", { style: { marginTop: "8px" } }, step(-1), step(1)));
        }));
        function total() { return mix.cash + mix.bond + mix.all + mix.one; }
        function draw() { live++; SS.clear(zone); KINDS.forEach(function (k) { outs[k.id].textContent = "$" + mix[k.id] * 100; outs[k.id].bar.firstChild.style.width = mix[k.id] * 10 + "%"; }); var n = 10 - total(); left.textContent = n ? "$" + n * 100 + " left to place" : "All $1,000 is placed"; go.disabled = !!n; }
        stage.appendChild(rows); stage.appendChild(left); stage.appendChild(h("p.pl-actions", go)); stage.appendChild(zone); draw();
        function run() {
          tries++; go.disabled = true; SS.clear(zone); var me = ++live, seed = base + tries * 7919 + c * 31, m = { cash: mix.cash, bond: mix.bond, all: mix.all, one: mix.one }, p = future(m, G.years, seed), at = 0, stop = -1, i, sold = 0, alt = null, art = SS.svg(line(p, 0, G)), fb = SS.feedback(), act = h("p.pl-actions");
          if (G.years > 2) for (i = 1; i < G.years - 1; i++) if (p[i] < p[i - 1] * 0.88) { stop = i; break; }
          zone.appendChild(art); zone.appendChild(fb); zone.appendChild(act);
          play(stop > 0 ? stop : G.years, stop > 0 ? panic : see);
          function play(to, then) {
            if (SS.reduce || fast) { at = to; art.innerHTML = line(p, at, G); return then(); }
            var t0 = null, from = at, span = Math.max(700, (to - from) / G.years * 3600);
            (function tick(now) { if (me !== live || !document.contains(art)) return; if (now) { if (t0 == null) t0 = now; var y = Math.min(to, from + Math.floor((now - t0) / span * (to - from))); if (y !== at) { at = y; art.innerHTML = line(p, at, G); } if (now - t0 >= span) { at = to; art.innerHTML = line(p, at, G); return then(); } } window.requestAnimationFrame(tick); })();
          }
          function panic() {
            var was = p[at - 1], is = p[at]; fb.say(null, "<strong>Year " + at + " is rough.</strong> " + usd(was) + " just became " + usd(is) + ". The news is scary, and everyone has an opinion. What would you do?");
            var a = SS.btn("Hold on and leave it alone", function () { sold = 0; alt = future(m, G.years, seed, at); go2(); }), b = SS.btn("Sell it all and move to savings", function () { sold = at; alt = p; p = future(m, G.years, seed, at); go2(); }, "btn-outline"); act.appendChild(a); act.appendChild(b); a.focus({ preventScroll: true });
            function go2() { SS.clear(act); fb.reset(); play(G.years, see); }
          }
          function see() {
            var e = p[G.years], t = "This future ended at <strong>" + usd(e) + "</strong>" + (e >= G.aim ? ", above the goal." : ", below the goal.");
            if (alt) { var o = alt[G.years]; t += " If you had " + (sold ? "held on" : "sold") + " in the bad year, it would have been " + usd(o) + (sold ? (o > e ? ". Selling low meant missing the recovery." : ". This time selling helped. Nobody can know that on the day.") : (e >= o ? ". Holding paid off this time." : ". This time selling would have done better. Nobody can know that on the day.")); }
            fb.say(null, t + " But that’s one roll of the dice. Is it a good plan, or just luck?"); var b = SS.btn("Show 100 futures", many); act.appendChild(b); b.focus({ preventScroll: true });
          }
          function many() {
            SS.clear(act); var r = grid(m, G, base + 5000); zone.insertBefore(SS.svg(r.svg), fb); var ok = r.n >= G.need;
            if (ok) { fb.say(true, G.win + (m.one >= 4 ? " You carried a lot of one company, though. Try it without and compare the worst case." : "")); d.mark(c, true); var nb = SS.btn(c === 2 ? "See how you did" : "Next person", function () { c++; if (c < 3) { load(); stage.focus({ preventScroll: true }); } else end(); }); act.appendChild(nb); nb.focus({ preventScroll: true }); }
            else { fb.say(null, "Only " + r.n + " of 100. " + why(m, G, r.n)); go.disabled = false; }
          }
        }
      }
      function why(m, G) {
        if (m.one >= 3) return "A lot of this rides on one company. The game gives that company about the same average growth as the big fund, but its results are scattered all over, and a few go to zero. Spreading out is called <strong>diversification</strong>.";
        if (G.years === 2) return "In two years, a bad market has no time to recover. How much of this money can you really risk?";
        if (m.cash + m.bond >= 7) return "It’s steady, but it doesn’t grow enough to get there. Being too careful is a risk too, when the goal is far away.";
        return "Close. Shift $100 or $200 and look at the worst case as well as the count.";
      }
      function end() { SS.clear(body); api.finish(tries <= 5 ? 1 : tries <= 8 ? 0.7 : 0.3, 1, h("div", h("p", "Three people, three mixes, " + tries + " plans tested."), h("ul", h("li", "Judge a plan by all its futures, not by one lucky run."), h("li", "More possible return comes with more risk. No honest person can promise you one without the other."), h("li", "Time decides how much risk makes sense. Ask when you’ll need the money."), h("li", "Many companies are safer than one, even when the average growth is the same."))), tries <= 5 ? "You matched the risk to the time." : "Everyone has a plan. Next time, start from the date they need the money.", true); }
      load(); api._x = { fast: function () { fast = true; }, seed: function (s) { base = s; }, hits: hits, put: function (o) { KINDS.forEach(function (k) { while (mix[k.id] > 0) stage.querySelector('[data-k="' + k.id + '"][data-n="-1"]').click(); }); KINDS.forEach(function (k) { for (var i = 0; i < (o[k.id] || 0); i++) stage.querySelector('[data-k="' + k.id + '"][data-n="1"]').click(); }); } };
    },
    selftest: function (host, assert, api) {
      var X = api._x, s, bad = 0; X.fast();
      for (s = 0; s < 12; s++) { var z = 4000 * s + 17; if (X.hits({ cash: 10, bond: 0, all: 0, one: 0 }, GOALS[0], z).n < 95 || X.hits({ cash: 0, bond: 5, all: 5, one: 0 }, GOALS[1], z).n < 70 || X.hits({ cash: 0, bond: 0, all: 10, one: 0 }, GOALS[2], z).n < 75) bad++; if (X.hits({ cash: 0, bond: 0, all: 10, one: 0 }, GOALS[0], z).n >= 95 || X.hits({ cash: 10, bond: 0, all: 0, one: 0 }, GOALS[1], z).n >= 70 || X.hits({ cash: 0, bond: 0, all: 0, one: 10 }, GOALS[2], z).n >= 75 || X.hits({ cash: 0, bond: 0, all: 0, one: 10 }, GOALS[1], z).n >= 70) bad += 100; }
      assert(bad === 0, "fair plans pass and poor plans fail in every seed, got " + bad); X.seed(17);
      function run(m) { X.put(m); press(host, /^Live one future/, assert); if (find(host, /^Hold on/)) press(host, /^Hold on/, assert); press(host, /^Show 100/, assert); if (find(host, /^Next person|^See how/)) press(host, /^Next person|^See how/, assert); }
      [{ one: 10 }, { all: 10 }, { one: 5, all: 5 }, { cash: 10 }, { one: 10 }, { cash: 10 }, { bond: 5, all: 5 }, { one: 10 }, { cash: 10 }, { all: 10 }].forEach(run); assert(host.querySelector(".pl-end") && SS.best("pm-market") < 3, "wild guesses must not earn three stars");
      press(host, /Play again/, assert); api._x.fast(); X = api._x; X.seed(17); [{ cash: 10 }, { bond: 5, all: 5 }, { all: 9, bond: 1 }].forEach(run); assert(SS.best("pm-market") === 3, "matching risk to time earns three stars");
    }
  }));

  // ---------- 5. build your week, then live it ----------
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var SET = ["School, band until 5", "School", "School, troop meeting 7 to 8:30", "School, band until 5", "School, chores", "Campout, all day", "Home by noon, family dinner"];
  var ROOM = [3, 5, 2, 4, 3, 0, 4];   // half-hour blocks of free time
  var JOBS = [
    { id: "book", t: "Return the library book", n: 1, due: 1, must: true, hint: "Due Tue. The library is open Mon to Fri" },
    { id: "s1", t: "Science project: research", n: 2, due: 4, must: true, hint: "Project is due Fri morning" },
    { id: "s2", t: "Science project: build and write", n: 3, due: 3, must: true, hint: "After the research, by Thu night" },
    { id: "m1", t: "Study for math, part 1", n: 1, due: 3, must: true, hint: "Test on Fri. Two short sessions beat one long one" },
    { id: "m2", t: "Study for math, part 2", n: 1, due: 3, must: true, hint: "On a different day from part 1" },
    { id: "pack", t: "Pack for the campout", n: 2, due: 4, must: true, hint: "Leaves Sat at 8 AM" },
    { id: "mail", t: "Email the counselor for a time to meet", n: 1, due: 2, hint: "Counselors need a few days to answer" },
    { id: "game", t: "Online game with friends", n: 2, due: 6, hint: "They’re on Tue, Thu and Sun", fun: true },
    { id: "room", t: "Clean your room", n: 2, due: 6, hint: "Any day this week" },
    { id: "call", t: "Call a relative back", n: 1, due: 6, hint: "Any evening" }
  ];
  SS.add("pm-week", SS.custom({
    title: "Build your week", kind: "Plan it, then live it", intro: "Ten to-dos, and not many free hours. The set activities are already on the calendar. Fit in what matters, then live the week and see how the plan holds up when something changes.",
    note: "Each block is 30 minutes of free time after school, meals and sleep. This is a sample week. Yours will have different set activities, and requirement 8 uses your own.",
    mount: function (body, api) {
      var at = {}, pick = null, today = -1, room = ROOM.slice(), diary = [], did = {}, moved = {}, first = {}, tests = 0, phase = 0, stage = h("div.pl-stage", { tabindex: "-1" }), fb = h("div", { "aria-live": "polite" }); body.appendChild(stage); body.appendChild(fb);
      function J(id) { return JOBS.filter(function (x) { return x.id === id; })[0]; }
      function used(d) { return JOBS.reduce(function (a, j) { return a + (at[j.id] === d && !did[j.id] ? j.n : 0); }, 0); }
      function put(j, d) { at[j.id] = d; pick = null; draw(); var e = stage.querySelector('[data-j="' + j.id + '"]'); if (e) e.focus({ preventScroll: true }); }
      function blocks(n, full) { var s = ""; for (var i = 0; i < n; i++) s += i < full ? "\u25A0" : "\u25A1"; return s; }
      function chip(j) {
        if (did[j.id]) return h("div.pl-chip2", { style: { borderColor: "var(--good)", background: "var(--good-tint)" } }, h("strong", "\u2713 " + j.t));
        var b = h("button.pl-chip2", { type: "button", "data-j": j.id, "aria-pressed": pick === j ? "true" : "false", onclick: function (e) { e.stopPropagation(); pick = pick === j ? null : j; draw(); var x = stage.querySelector('[data-j="' + j.id + '"]'); if (x) x.focus({ preventScroll: true }); } }, h("strong", j.t), h("span", { "aria-label": j.n * 30 + " minutes" }, blocks(j.n, j.n) + " " + (j.n === 1 ? "30 min" : j.n / 2 + (j.n === 2 ? " hour" : " hours"))), at[j.id] == null || pick === j ? h("span", j.hint) : null);
        SS.drag(b, { targets: function () { return [].slice.call(stage.querySelectorAll(".pl-slot.free,.pl-tray2")); }, drop: function (t) { var d = t.getAttribute("data-d"); put(j, d == null ? undefined : +d); } }); return b;
      }
      function draw() {
        SS.clear(stage);
        stage.appendChild(h("p.pl-nodeh", phase === 0 ? "Sunday night: make the plan" : "Fix the rest of the week"));
        var tray = h("div.pl-tray2", { role: "group", "aria-label": "To-do list" }), left = JOBS.filter(function (j) { return at[j.id] == null && !did[j.id]; }); left.forEach(function (j) { tray.appendChild(chip(j)); });
        if (!left.length) tray.appendChild(h("span.pl-how", "Everything is on the calendar.")); if (pick && at[pick.id] != null) tray.appendChild(SS.btn("Take it off the calendar", function () { put(pick, undefined); }, "btn-outline"));
        stage.appendChild(h("p.pl-how", "Tap a to-do, then tap a day. Not everything has to fit. If something has to give, choose it on purpose.")); stage.appendChild(tray);
        stage.appendChild(h("div.pl-board", DAYS.map(function (n, d) {
          var past = d <= today, u = used(d), over = u > room[d];
          return h("div.pl-slot" + (past || !room[d] ? "" : ".free") + (pick && !past && room[d] ? ".open" : ""), { "data-d": d, style: past ? { opacity: ".75" } : null, onclick: function () { if (pick && !past && room[d]) put(pick, d); } }, h("div.pl-sloth", h("strong", n + (past ? " (done)" : "")), h("span", SET[d]), past ? null : h("span", { style: over ? { color: "var(--bad)", fontWeight: 700 } : null }, room[d] ? blocks(room[d], Math.min(u, room[d])) + (over ? " Over by " + (u - room[d]) * 30 + " min" : " " + (room[d] - u) * 30 + " min free") : "No free time")),
            JOBS.filter(function (j) { return at[j.id] === d; }).map(chip), pick && !past && room[d] && at[pick.id] !== d ? h("button.pl-puthere", { type: "button", "data-put": d, "aria-label": "Put " + pick.t + " on " + n, onclick: function (e) { e.stopPropagation(); put(pick, d); } }, "Put it here") : null);
        })));
        stage.appendChild(h("p.pl-actions", SS.btn(phase === 0 ? "Check my plan" : "Go on with the week", test)));
      }
      function check() {
        var r = [], over = DAYS.filter(function (_, d) { return used(d) > room[d]; });
        r.push({ ok: !over.length, t: over.length ? "<strong>Too full:</strong> " + over.join(", ") + ". Move something, or let it go." : "<strong>Room:</strong> nothing spills over its day." });
        JOBS.forEach(function (j) {
          if (did[j.id]) return; var d = at[j.id];
          if (j.must && d == null) r.push({ ok: false, t: "<strong>" + j.t + "</strong> isn’t on the calendar, and it has a deadline." });
          else if (d != null && d > (j.id === "s1" ? 3 : j.due)) r.push({ ok: false, t: "<strong>" + j.t + "</strong> is planned after its deadline." });
        });
        var s1 = did.s1 ? -1 : at.s1, s2 = at.s2; if (!did.s2 && s1 != null && s2 != null) { if (s1 > s2) r.push({ ok: false, t: "<strong>Science:</strong> the building comes before the research. Swap them." }); else r.push({ ok: true, t: "<strong>Science:</strong> research first, then build." }); }
        if (!did.m1 && !did.m2 && at.m1 != null && at.m1 === at.m2) r.push({ ok: false, t: "<strong>Math:</strong> both sessions are on the same day. Two days with sleep between them helps you remember more." });
        if (at.game != null && !did.game && [1, 3, 6].indexOf(at.game) < 0) r.push({ ok: false, t: "<strong>The game:</strong> your friends are only on Tuesday, Thursday and Sunday." });
        if (at.book != null && at.book > 1 && !did.book) r.push({ ok: false, t: "<strong>The book</strong> was due Tuesday." });
        return r;
      }
      function test() {
        tests++; var r = check(); SS.clear(fb);
        if (r.some(function (x) { return !x.ok; })) { fb.appendChild(h("ul.pl-checks", r.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), { html: x.t }); }))); return; }
        if (phase === 0) { JOBS.forEach(function (j) { first[j.id] = at[j.id]; }); phase = 1; live(0, 1); } else live(today + 1, 6);
      }
      function doDay(d) { JOBS.forEach(function (j) { if (at[j.id] === d && !did[j.id]) { did[j.id] = d + 1; } }); }
      function live(a, b) {
        SS.clear(stage); SS.clear(fb); for (var d = a; d <= b; d++) doDay(d); today = b;
        if (b === 1) {
          room[2] = 0; room[3] = 3; var hit = JOBS.filter(function (j) { return at[j.id] === 2 && !did[j.id]; }); hit.forEach(function (j) { moved[j.id] = 1; });
          stage.appendChild(h("p.pl-nodeh", "Tuesday night: something changes")); stage.appendChild(SS.svg(pic(480, 150, rect(0, 0, 480, 150, "#23324A") + '<circle cx="410" cy="36" r="17" fill="#F2E7B8"/>' + rect(40, 40, 170, 110, "#7A5A3B") + rect(62, 62, 46, 40, "#F2B632") + rect(142, 62, 46, 40, "#33425A") + face(330, 72, .9, 2, "wow") + '<path d="M226 60h34l12 14-12 14h-34z" fill="#fff"/>' + txt(244, 80, "!", 20, "middle", RED))));
          stage.appendChild(h("p.pl-story", { html: "A younger family member is home sick on Wednesday, and you’re the one who can sit with them. <strong>Wednesday’s free time is gone.</strong> Band also runs 30 minutes late on Thursday, so Thursday shrinks to 90 minutes." + (hit.length ? " You had planned: " + hit.map(function (j) { return j.t.toLowerCase(); }).join(", ") + "." : " You had nothing planned for Wednesday, so only Thursday needs a look.") }));
          stage.appendChild(h("p", "Monday and Tuesday went as planned. Now adjust the rest. That isn’t failing at the plan. That’s using it."));
          hit.forEach(function (j) { at[j.id] = undefined; }); var nb = SS.btn("Adjust the calendar", function () { phase = 1; draw(); stage.focus({ preventScroll: true }); }); stage.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true });
        } else end();
      }
      function end() {
        var must = JOBS.filter(function (j) { return j.must; }), m = must.filter(function (j) { return did[j.id]; }).length, all = JOBS.filter(function (j) { return did[j.id]; }).length; SS.clear(stage);
        // every must-do is done to get here, so the stars come from what else fit, and from how many checks it took
        var n = all >= 8 && did.mail && tests <= 5 ? 3 : all >= 7 ? 2 : 1;
        api.finish(n === 3 ? 1 : n === 2 ? 0.7 : 0.3, 1, h("div", h("p", "Every deadline met (" + m + " of " + must.length + "), and " + all + " of 10 to-dos done, in " + one(tests, "plan check") + "."), h("div.table-box", h("table", h("thead", h("tr", h("th", "To-do"), h("th", "Planned"), h("th", "Really done"))), h("tbody", JOBS.map(function (j) { var p = first[j.id], r = did[j.id]; return h("tr", h("td", j.t), h("td", p == null ? "left out" : DAYS[p]), h("td", r ? DAYS[r - 1] + (p != null && p !== r - 1 ? " (moved)" : "") : "not this week")); })))), h("p", "That table is what your daily diary is for: planned next to real. " + (did.mail ? "" : "The email to the counselor never went out. It takes 5 minutes, and it starts someone else’s clock, so it deserves an early spot. ") + "The best plans leave some blocks empty on purpose.")), n === 3 ? "A full week, and it bent without breaking." : "You made every deadline. Could more have fit?", true);
      }
      draw(); api._x = { plan: function (o) { JOBS.forEach(function (j) { if (!did[j.id]) at[j.id] = o[j.id]; }); draw(); }, check: check, room: room };
    },
    selftest: function (host, assert, api) {
      function go(a, b) { api._x.plan(a); press(host, /^Check my plan/, assert); if (!find(host, /^Adjust the/)) return false; press(host, /^Adjust the/, assert); api._x.plan(b); press(host, /^Go on with/, assert); return !!host.querySelector(".pl-end"); }
      assert(!go({ book: 2, s1: 3, s2: 1 }, {}), "missed deadlines must not pass"); assert(!go({ book: 0, s1: 0, s2: 1, m1: 1, m2: 1, pack: 4 }, {}), "both math sessions on one day must not pass");
      assert(go({ book: 0, s1: 0, s2: 1, m1: 1, m2: 3, pack: 4 }, { m2: 3, pack: 4 }), "a bare plan passes"); assert(SS.best("pm-week") < 3, "a bare plan must not earn three stars"); press(host, /Play again/, assert);
      assert(go({ mail: 0, s1: 0, s2: 1, m1: 1, book: 1, m2: 2, pack: 4, room: 6, call: 4, game: 3 }, { m2: 3, pack: 4, room: 6, call: 4, game: 3 }), "a fuller plan passes"); assert(SS.best("pm-week") === 3, "three stars");
    }
  }));

  // ---------- 6. the big buy ----------
  function tagCard(x, y, w, a, b, c, col) { return rect(x, y, w, 118, "#fff", 'rx="10" stroke="' + INK + '" stroke-width="2"') + rect(x, y, w, 30, col, 'rx="10"') + rect(x, y + 18, w, 12, col) + txt(x + w / 2, y + 21, a, 15.500, "middle", "#fff") + txt(x + w / 2, y + 66, b, 27, "middle", INK) + c.map(function (l, i) { return txt(x + w / 2, y + 89 + i * 19, l, 14, "middle", INK, 600); }).join(""); }
  var BUY = [
    { name: "The washer that quit", checks: 4, art: pic(480, 176, rect(0, 0, 480, 176, SKY) + tagCard(8, 34, 150, "Big store", "$649", ["new", "“sale ends tonight”"], BLUE) + tagCard(165, 34, 150, "Local shop", "$430", ["rebuilt", "delivery included"], GREEN) + tagCard(322, 34, 150, "Online", "$559", ["new", "“free shipping”"], ORANGE)),
      story: "Your family’s washer died. There are three offers, and the big store’s clock is ticking. You have time to check <strong>four</strong> things before anyone decides.",
      clues: [
        { t: "What’s the total to get it home and running?", key: true, say: "Big store: $649 plus $79 delivery, $35 hoses and $30 to haul the old one away, <strong>$793</strong>. Online: $559, dropped at the curb, plus $35 hoses and $120 for someone to carry and connect it, <strong>$714</strong>. Local shop: <strong>$430</strong>, connected and hauled away." },
        { t: "What happens if it breaks?", key: true, say: "New ones: one year of parts and labor from the maker. Local shop: one year in writing, and they come to you." },
        { t: "What will it cost to run?", key: true, say: "The yellow EnergyGuide labels say about $14 a year for the new ones. The rebuilt one is older, about $30 a year." },
        { t: "What do independent testers say?", key: true, say: "The library has the testing magazine. The online model scored well for cleaning. The big store’s model scored about average." },
        { t: "How many colors does it come in?", say: "White, and a darker white." },
        { t: "How famous is the brand?", say: "Very. Its ads are everywhere. That tells you about its ad budget." },
        { t: "What does the salesperson think?", say: "“This one’s flying out the door.” They’re paid when you buy, so listen, then check." }],
      stages: [
        { ask: "Which offer costs the least over the first five years, if nothing breaks?", answers: [
          { t: "The local shop’s rebuilt washer", ok: true, why: "$430 plus five years at $30 is $580. The online one is $714 plus $70, or $784. Now your family can weigh $204 of savings against an older machine." },
          { t: "The online washer with free shipping", why: "Free shipping ended at the curb. Add hoses, carrying and hookup and it’s $714 before the first load." },
          { t: "The big store’s washer on sale", why: "The tag said $649, but the total was $793, the highest of the three." }] },
        { ask: "The big store says the price is good tonight only. What’s the smart move?", answers: [
          { t: "Go home, compare the totals, decide tomorrow", ok: true, why: "A deadline is there to stop you from comparing. Sales on big appliances come around often, and this one wasn’t even the best total." },
          { t: "Buy tonight and return it if you’re wrong", why: "Returning a connected washer can mean pickup and restocking fees. Ask about returns before you buy, not after." },
          { t: "Put down a deposit to hold the sale price", why: "Deposits aren’t always refundable. That turns their deadline into your problem." }] }],
      after: "For requirement 1, get prices from at least two different sources, then write down the total for each: price, delivery, extras, running cost and warranty.", src: "FTC on judging reviews and sellers. Prices are made up." },
    { name: "The $150 laptop", checks: 4, art: pic(480, 190, rect(0, 0, 480, 190, "#E6EEF7") + rect(120, 8, 240, 176, "#fff", 'rx="18" stroke="' + INK + '" stroke-width="3"') + rect(136, 24, 208, 74, "#33425A", 'rx="6"') + rect(196, 36, 88, 46, "#8FB3D1", 'rx="4"') + '<path d="M184 88h112l8 6H176z" fill="#C9D6E4"/>' + txt(240, 122, "Laptop, like new", 17) + txt(240, 148, "$150", 24, "middle", "#1F4D3A") + txt(240, 172, "“First to pay gets it”", 15, "middle", INK, 600)),
      story: "The same laptop costs $900 new and about $500 used. A seller on an online marketplace is asking <strong>$150</strong>. It’s nearly everything you’ve saved. You can check <strong>four</strong> things.",
      clues: [
        { t: "How do they want to be paid?", key: true, say: "“Gift cards or a payment app, please. My bank is being weird.”" },
        { t: "Can we meet and turn it on first?", key: true, say: "“I’m traveling. I’ll ship it the minute you pay.”" },
        { t: "Search for the photo online", key: true, say: "The same photo is in a review from two years ago, by somebody else." },
        { t: "Look at the seller’s profile", key: true, say: "Joined last week. No reviews. Six laptops for sale, all $150." },
        { t: "Ask why it’s so cheap", say: "“Moving, need it gone today.” Maybe. It’s also what everybody says." },
        { t: "Read the description again", say: "“Like new, works great, no lowballers.” No model number and no battery health." },
        { t: "Ask if there’s a discount", say: "“$130 if you pay in ten minutes.”" }],
      stages: [
        { ask: "What’s your best read of this seller?", answers: [
          { t: "Probably a scam, so walk away", ok: true, why: "Gift cards, no meeting, a borrowed photo and a rush. Any one of them is a reason to stop. The FTC says to avoid paying by gift card, because it works like sending cash." },
          { t: "Risky, but the price is worth a gamble", why: "If the money leaves by gift card or app, it’s usually gone for good. That’s not a gamble with a prize at the end." },
          { t: "Fine, if they send a tracking number first", why: "Tracking numbers can be faked, or lead to an empty box in another town." }] },
        { ask: "You still need a laptop. What’s the best next move?", answers: [
          { t: "A tested, refurbished one with a return period", ok: true, why: "You pay more than $150, and you get a machine that turns on and a way to send it back. Ask who fixed it and how long the warranty lasts." },
          { t: "Another marketplace deal, paid by card this time", why: "Paying by card gives better protection, but you still haven’t seen it run. Meet in a public place with an adult and test it." },
          { t: "The $900 new one, so nothing can go wrong", why: "It would work, and it would empty your savings and then some. There’s a lot of ground between $150 and $900." }] }],
      after: "Never meet a seller alone. Bring a parent or guardian, meet where there are people, and pay after you’ve tested it.", src: "FTC on buying from an online marketplace." },
    { name: "4.9 stars", checks: 3, art: pic(480, 170, rect(0, 0, 480, 170, PANEL) + '<path d="M36 128L104 40l68 88z" fill="#2F6B50"/><path d="M104 40l22 88H84z" fill="#1F4D3A"/>' + rect(28, 128, 152, 8, "#B9801A") + rect(200, 20, 262, 130, "#fff", 'rx="10" stroke="#17406B" stroke-width="2"') + txt(216, 52, "Trailmoth 4 tent  $119", 18, "start") + [0, 1, 2, 3, 4].map(function (i) { return '<path transform="translate(' + (214 + i * 30) + ' 64) scale(1.200)" d="M12 2.600l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.9z" fill="#F2B632" stroke="#B9801A"/>'; }).join("") + txt(368, 85, "4.9", 18, "start") + txt(216, 118, "212 reviews", 16, "start", INK, 600) + txt(216, 140, "“Best tent EVER!!”", 16, "start", INK, 600)),
      story: "Your patrol needs a tent that can take a storm. This one has a near-perfect score. You have time for <strong>three</strong> checks.",
      clues: [
        { t: "Sort the reviews by date", key: true, say: "180 of the 212 five-star reviews were posted in the same four days." },
        { t: "Read the 2, 3 and 4-star reviews", key: true, say: "Five different people say the same thing: great in the backyard, leaked at the seams in real rain." },
        { t: "Look for an outside test", key: true, say: "An outdoor club sprayed ten tents with a hose for an hour. This one had a puddle. A $139 tent stayed dry." },
        { t: "Read the top five-star reviews", say: "“Amazing!!” “So amazing!” “Best amazing tent.” None of them mention camping." },
        { t: "Watch the company’s video", say: "A sunny field, a guitar and a very clean dog. It never rains." },
        { t: "Count the reviews", say: "212. A big number, but a number is easy to buy." }],
      stages: [
        { ask: "How much do you trust the 4.9?", answers: [
          { t: "Not much. The pattern looks bought", ok: true, why: "A flood of reviews in a few days, all praise and no details, is a warning sign. The reviews with specific problems tell you more than the average does." },
          { t: "Mostly. 212 people can’t all be wrong", why: "They can if many of them were paid. The dates are the clue." },
          { t: "Not at all. Every online review is fake", why: "Plenty are real. The ones that describe what happened, good and bad, are worth your time." }] },
        { ask: "What do you tell the patrol?", answers: [
          { t: "Test before we pay: borrow one, then decide on the $139 tent", ok: true, why: "Borrowing from the troop costs nothing, and a tent that keeps you dry for $20 more is the better buy. Quality is part of the price." },
          { t: "Get the $119 tent and a tarp to go over it", why: "It could work, but a tarp, poles and cord can cost more than the $20 you saved." },
          { t: "Buy the most expensive tent we can find", why: "Price and quality aren’t the same thing. The outside test is what tells you." }] }],
      after: "Good places to check quality: independent testing groups (many public libraries carry their magazines), expert reviews and people who’ve owned one for a year.", src: "FTC on how to evaluate online reviews. The tents and scores are made up." }
  ];
  SS.add("pm-buy", SS.detect({ title: "The big buy", intro: "Three things to buy, and not enough time to check everything. Pick the checks that matter most, then decide.", cases: BUY, note: "Shops, prices and reviews are made up for the game." }));

  // ---------- 7. insurance year ----------
  SS.add("pm-year", SS.pack({
    title: "A year of what-ifs", intro: "Meet a made-up household: two adults and two kids in a rented third-floor apartment. One adult earns most of the money. They own one 14-year-old car worth about $3,000. You have <strong>$420 a month</strong> for protection. Choose, then turn the calendar.",
    note: "The monthly prices are made up and much rounder than real ones. Real prices depend on where you live, your age, your health and more. A home with one adult, or with no car, would need a different list.",
    limits: [{ id: "usd", label: "Monthly budget", max: 420, unit: "$" }], go: "Start the year",
    items: [
      { id: "liab", t: "Auto: liability", hint: "Pays others when you cause a crash", uses: { usd: 70 } },
      { id: "coll", t: "Auto: collision", hint: "Fixes your own car after a crash", uses: { usd: 55 }, dud: "It never pays more than the car is worth, minus the deductible. On a $3,000 car, a few years of payments can cost more than the car. On a newer car it makes more sense, and a car loan usually requires it." },
      { id: "um", t: "Auto: uninsured motorist", hint: "Helps if the other driver has no insurance", uses: { usd: 12 } },
      { id: "hlow", t: "Health plan A", hint: "Higher monthly price, $500 deductible", uses: { usd: 310 } },
      { id: "hhigh", t: "Health plan B", hint: "Lower monthly price, $3,000 deductible", uses: { usd: 190 } },
      { id: "rent", t: "Renter’s insurance", hint: "Your belongings, and accidents in your home", uses: { usd: 16 } },
      { id: "term", t: "Term life, 20 years", hint: "Pays the family if the earner dies in that time", uses: { usd: 28 } },
      { id: "whole", t: "Whole life", hint: "Same payout, lasts for life, builds cash value", uses: { usd: 260 }, dud: "Whole life lasts a lifetime and builds cash value, and some families want that. At this budget it pushed out things you needed this year. Term gave the same payout for far less while the kids are young." },
      { id: "dis", t: "Disability insurance", hint: "Replaces part of a paycheck if you can’t work", uses: { usd: 40 } },
      { id: "jar", t: "Emergency savings", hint: "Not insurance. Money you keep", uses: { usd: 60 } },
      { id: "phone", t: "Phone insurance", hint: "$100 deductible, older phone", uses: { usd: 14 }, dud: "A year of payments plus the deductible was about the price of a replacement. Insure what would ruin you, and save for what would annoy you." },
      { id: "ext", t: "Extended warranties", hint: "On the toaster, headphones and TV", uses: { usd: 18 }, dud: "These items were cheap to replace, and new things usually come with a warranty for the first year anyway." },
      { id: "trip", t: "Trip insurance", hint: "Covers a canceled vacation", uses: { usd: 15 }, dud: "Nobody in this household had a trip booked this year." }
    ],
    events: [
      { t: "January: at a slick stop sign, you slide into another car. The repair is $6,400.", need: ["liab"], ok: "Liability pays for their car. It doesn’t pay for yours.", bad: "The other driver’s $6,400 bill is now yours. Most states require this coverage by law." },
      { t: "March: a pipe bursts upstairs. Water ruins two beds and a laptop.", need: ["rent"], ok: "The landlord’s insurance covers the building. Yours covers your things.", bad: "The landlord’s policy covers the building, not your belongings. $16 a month would have." },
      { t: "April: one of the kids breaks an arm. The full bill would be $9,000.", need: [["hlow", "hhigh"], ["hlow", "jar"]], ok: "The plan pays most of it, and you can cover your share up to the deductible.", bad: "You needed two things here: a health plan, and a way to pay your share. A high deductible only works with savings behind it." },
      { t: "June: a driver runs a red light, hits you and has no insurance. A passenger needs treatment.", need: ["um"], ok: "This is the exact hole that uninsured motorist coverage fills.", bad: "The person at fault can’t pay. $12 a month would have covered this one." },
      { t: "August: the main earner has back surgery and can’t work for four months.", need: ["dis"], ok: "Part of the paycheck keeps coming. Health insurance paid the hospital, and this pays the rent.", bad: "Health insurance pays doctors, not rent. Some jobs include disability coverage, so ask." },
      { t: "September: the car needs $350 of work, and the fridge dies in the same week.", need: ["jar"], ok: "No policy covers ordinary wear. The savings do.", bad: "No policy covers ordinary wear, and this went on a credit card." },
      { t: "October: a guest trips on your rug, breaks a wrist and asks you to pay.", need: ["rent"], ok: "Renter’s policies usually include liability too, so it helped twice in one year.", bad: "Renter’s policies usually include liability. Without one, this is between you and the hospital." },
      { t: "December: the yearly check of your plan. One question is left on the list: “If the main paycheck stopped for good, how would we stay in this home?”", need: [["term", "whole"]], ok: "The life insurance you chose is the answer. It could pay the rent, the food and the school costs while the family finds its feet.", bad: "Right now there’s no good answer. Life insurance is for the people who depend on an income. In this household, that’s three people." }
    ]
  }));

  // ---------- 8. credit report detective ----------
  function report(rows, title) { return pic(480, 60 + rows.length * 30, rect(0, 0, 480, 60 + rows.length * 30, "#E6EEF7") + rect(24, 10, 432, 40 + rows.length * 30, "#fff", 'rx="6" stroke="#17406B" stroke-width="2"') + rect(24, 10, 432, 32, BLUE, 'rx="6"') + txt(40, 32, title, 17, "start", "#fff") + rows.map(function (r, i) { return txt(40, 66 + i * 30, r[0], 15.500, "start", INK, 600) + txt(442, 66 + i * 30, r[1], 15.500, "end", r[2] || INK) + (i ? '<path d="M36 ' + (45 + i * 30) + 'H444" stroke="#D9D4C7"/>' : ""); }).join("")); }
  SS.add("pm-credit", SS.detect({
    title: "Credit report detective", intro: "Three people, three credit files. Choose what to look at, then work out what happened and what to do about it.",
    note: "People and numbers are made up. Real scoring formulas are private and there are several, so nobody can promise you an exact number of points.",
    cases: [
      { name: "Dana’s score fell", checks: 4, art: report([["Score in January", "712"], ["Score in June", "631", RED], ["Accounts", "2 cards, 1 car loan"]], "Dana, age 24"), story: "Dana wants to rent an apartment and is shocked by the drop. “I got a raise in spring. How can it be lower?” You can check <strong>four</strong> things.",
        clues: [
          { t: "Payment history", key: true, say: "The car loan shows one payment <strong>more than 30 days late</strong>, in March, during the move." },
          { t: "Balances and limits", key: true, say: "In January the card balance was $300. Now it’s <strong>$1,900 on a $2,000 limit</strong>." },
          { t: "Income", say: "Dana earns $4,000 a year more. Income isn’t part of a FICO score." },
          { t: "Who looked at the report", key: true, say: "Dana checked it twice, and that has no effect on the score. No new lenders have asked." },
          { t: "Age of the accounts", say: "The oldest card is six years old and still open. That helps a little." },
          { t: "Savings account", say: "It has $2,200. Bank balances don’t show in a score, but remember that number." }],
        stages: [
          { ask: "What most likely pulled the score down?", answers: [
            { t: "The late payment and the nearly full card", ok: true, why: "Payment history is about 35% of a FICO score, and amounts owed is about 30%. Both took a hit in the same few months." },
            { t: "The raise, which made Dana look like a risk", why: "Income isn’t in the score. A lender may ask about it separately." },
            { t: "Checking the report two times this year", why: "Looking at your own report never lowers your score. Look as often as you like." }] },
          { ask: "Dana has $2,200 in savings and pays 25% on the card. What’s the best first move?", answers: [
            { t: "Pay down most of the card and keep a small cushion", ok: true, why: "It cuts the interest, lowers how much of the limit is used, and leaves something for emergencies. Then set up automatic payments so nothing runs late again." },
            { t: "Close the card so it can’t be used again", why: "Closing it doesn’t erase the $1,900. It also takes away the unused limit, which can make the picture look worse." },
            { t: "Open two more cards to raise the total limit", why: "New applications can lower a score for a while, and now there are three bills to forget instead of one." }] }], src: "myFICO on what’s in a score, and the FTC on credit scores." },
      { name: "The card nobody opened", checks: 3, art: report([["Store card, opened 2019", "$2,140 owed", RED], ["Status", "Unpaid", RED], ["Address on file", "Not theirs", RED]], "Ravi, age 17"), story: "Ravi is 17 and has never had a loan. A guardian asks the credit bureaus whether Ravi has a file, and one does. You can check <strong>three</strong> things.",
        clues: [
          { t: "How old was Ravi in 2019?", key: true, say: "Ten." },
          { t: "Did Ravi ever live at that address?", key: true, say: "No. It’s in a state Ravi has never visited." },
          { t: "Do the other bureaus show it too?", key: true, say: "One more does. The third has nothing. Each bureau gets its own information, so all three need checking." },
          { t: "What did the card buy?", say: "Tires and a television. Ravi has neither." },
          { t: "Could it be a family joke?", say: "Nobody is laughing." }],
        stages: [
          { ask: "What’s the best explanation?", answers: [
            { t: "Someone used Ravi’s identity to open a card", ok: true, why: "A ten-year-old can’t open a store card. A child’s Social Security number is attractive to thieves because nobody checks it for years." },
            { t: "The bureau gives everyone a starter account", why: "Bureaus don’t hand out accounts. A file normally starts when a lender reports something about you." },
            { t: "Ravi signed up for a free game with a prize", why: "A game doesn’t create a store card with $2,140 of tires on it." }] },
          { ask: "What should Ravi and a guardian do first?", answers: [
            { t: "Report it at IdentityTheft.gov and dispute it with each bureau", ok: true, why: "The FTC’s site gives you a report and a step-by-step plan. Dispute it in writing with the bureaus and the store, and ask for a credit freeze. Placing one is free." },
            { t: "Pay the $2,140 so the record is clean", why: "It isn’t Ravi’s debt. Paying it could look like agreeing that it is." },
            { t: "Wait until Ravi is 18 and see if it goes away", why: "The thief can keep going, and Ravi’s first apartment or loan could be turned down." }] }], src: "FTC on protecting a child from identity theft." },
      { name: "The empty file", checks: 3, art: report([["Loans", "None"], ["Cards", "None"], ["Score", "Not enough information"]], "Jordan, age 19"), story: "Jordan has a job, pays every bill in cash and has never borrowed a cent. The landlord says there’s “no credit.” You can check <strong>three</strong> things.",
        clues: [
          { t: "Are there any late payments?", key: true, say: "None. There’s nothing at all, good or bad." },
          { t: "What does a score need?", key: true, say: "At least one account that has been open and reported for a while. Jordan has none." },
          { t: "Does the landlord accept other proof?", key: true, say: "“Sure. Pay stubs, and a letter from your last landlord.”" },
          { t: "Does Jordan have savings?", say: "$900. Good habit, but it doesn’t show up in a credit report." },
          { t: "Has Jordan ever been turned down?", say: "Not for a loan. Jordan has never asked for one." }],
        stages: [
          { ask: "What does “no credit” mean here?", answers: [
            { t: "Nobody has a record yet, good or bad", ok: true, why: "No credit and bad credit are different. Jordan simply hasn’t been measured, and there’s other proof to show." },
            { t: "Jordan must have missed a payment somewhere", why: "There are no payments in the file to miss." },
            { t: "Jordan earns too little to have a score", why: "Income isn’t part of it. Plenty of people with good pay have no file, and the other way around." }] },
          { ask: "Jordan wants to build a record safely. What works?", answers: [
            { t: "One card with a small limit, paid in full every month", ok: true, why: "On-time payments build the record, and paying in full means no interest on purchases. A credit union can explain secured cards, which need a deposit." },
            { t: "One card, always leaving a small balance unpaid", why: "This is a very common myth. Carrying a balance costs interest and doesn’t help the score." },
            { t: "Four cards at once, to build it four times as fast", why: "A burst of applications can lower a score, and four bills are easier to lose track of." }] }], src: "myFICO on what’s in a score, and on the balance myth." }
    ]
  }));

  // ---------- 9. borrow it? ----------
  function scene(kind) {
    var s = rect(0, 0, 480, 150, kind === "night" ? "#23324A" : SKY) + rect(0, 118, 480, 32, kind === "night" ? "#33425A" : "#C9CFC4");
    if (kind === "car") s += '<path d="M60 112V92l22-6 18-26h74l24 26 26 6v20z" fill="#B4531A" stroke="' + INK + '" stroke-width="2.500"/><path d="M106 64h28v22H92zM140 64h30l20 22h-50z" fill="#DCEBF5" stroke="' + INK + '" stroke-width="2"/><circle cx="96" cy="114" r="15" fill="#3A3F45"/><circle cx="194" cy="114" r="15" fill="#3A3F45"/><circle cx="96" cy="114" r="6" fill="#C9CFC4"/><circle cx="194" cy="114" r="6" fill="#C9CFC4"/><path d="M224 82q14-10 8-22M238 90q18-10 14-30" stroke="#8A96A0" stroke-width="5" fill="none" stroke-linecap="round"/>' + face(330, 74, .95, 3, "sad");
    if (kind === "doors") s += [["Payday loan", RED], ["Credit union", GREEN], ["Credit card", BLUE], ["Family", ORANGE]].map(function (d, i) { var x = 12 + i * 117; return rect(x, 42, 105, 78, "#F7F5EF", 'stroke="' + INK + '" stroke-width="2"') + rect(x, 20, 105, 28, d[1], 'rx="4"') + txt(x + 52, 39, d[0], 15, "middle", "#fff") + rect(x + 38, 66, 30, 54, d[1]) + '<circle cx="' + (x + 62) + '" cy="94" r="2.500" fill="#fff"/>'; }).join("");
    if (kind === "pay") s += '<rect x="42" y="34" width="190" height="82" rx="6" fill="#fff" stroke="#17406B" stroke-width="2.500"/>' + txt(137, 64, "Payday", 19) + txt(137, 96, "$560", 28, "middle", "#1F4D3A") + face(330, 74, .95, 3, "");
    if (kind === "phone") s += '<rect x="96" y="14" width="76" height="118" rx="12" fill="#1B1F1D"/><rect x="103" y="24" width="62" height="94" rx="4" fill="#8FB3D1"/><path d="M103 50l26 12-8 20 24 8-6 28M129 62l36-22M121 82l-18 14M145 90l20-6" stroke="#fff" stroke-width="2.500" fill="none"/>' + face(330, 74, .95, 3, "wow");
    if (kind === "night") s += '<circle cx="410" cy="34" r="16" fill="#F2E7B8"/>' + rect(40, 36, 190, 82, "#5E6B78") + [0, 1, 2].map(function (i) { return rect(56 + i * 58, 54, 42, 26, "#F2B632"); }).join("") + rect(112, 88, 46, 30, "#33425A") + face(330, 74, .95, 3, "flat");
    return pic(480, 150, s);
  }
  SS.add("pm-borrow", SS.decide({
    title: "Six hundred dollars by Monday", intro: "Sage, 19, has a first full-time job across town, $260 in the bank, and a car that just died. You decide. <strong>Breathing room</strong> is how well Sage is sleeping.",
    note: "Prices, pay and lenders are made up. The payday loan fee, $15 for each $100, is a common one in real life.",
    meters: [{ id: "cash", label: "Cash", start: 260, unit: "$", bar: false }, { id: "owed", label: "Owed", start: 0, unit: "$", bar: false, low: true }, { id: "calm", label: "Breathing room", start: 55 }],
    rounds: [
      { head: "Thursday: no car", art: scene("car"), text: "The mechanic says <strong>$600</strong>, and it can’t be ready before Monday. Two shifts to go this week, $70 each. How does Sage get there?", choices: [
        { t: "Ride with a coworker and pay for gas", set: { cash: -15 }, say: "You hear a lot about their fantasy league, and you’re on time both days." },
        { t: "Take two buses, 80 minutes each way", set: { cash: -8, calm: -6 }, say: "Cheapest, and long. You finish a whole library book." },
        { t: "Take the two days off without pay", set: { cash: -140, calm: 8 }, say: "You rest and you research. It also cost $140, more than some loans would have." }] },
      { head: "Friday: where does the money come from?", art: scene("doors"), text: "Sage can put in $200 and needs to borrow <strong>$400</strong>. Four doors, and each one has something going for it.", choices: [
        { t: "Payday loan: cash in 10 minutes, $60 fee, all due in 14 days", set: { cash: -200, owed: 460, calm: 4 }, flag: "pay", say: "Fast and friendly. But $60 to use $400 for two weeks works out to an <strong>APR of about 390%</strong>, and the whole $460 is due at once." },
        { t: "Credit union loan: 18% APR, six payments of about $70", set: { cash: -200, owed: 421, calm: -6 }, flag: "cu", say: "There’s a form, a pay stub and a two-day wait. The total cost of borrowing is about <strong>$21</strong>, and you know the date it ends." },
        { t: "Credit card: 26% APR, no paperwork, pay as you like", set: { cash: -200, owed: 400, calm: 2 }, flag: "card", say: "Easy, and it’s up to you when it ends. At $70 a month it costs about $32. At $25 a month it’s closer to $100." },
        { t: "Ask a cousin: no interest, but it’s family", set: { cash: -200, owed: 400, calm: -10 }, flag: "fam", say: "You write the amount and the dates on paper and both sign it. It costs $0, and Sunday dinner is a little awkward." }] },
      { head: "First payday", art: scene("pay"), when: function (m, f) { return f.pay; }, text: "The <strong>$560</strong> paycheck lands. Rent, food and gas need $320, and the payday lender wants <strong>$460</strong> today. That doesn’t add up.", choices: [
        { t: "Pay the lender and ask your roommate to wait for $200 of rent", set: { cash: -20, owed: -260, calm: -14 }, say: "A hard conversation. The 390% loan is gone, and now you owe one patient roommate $200." },
        { t: "Pay a new $60 fee to put it off for two weeks", set: { cash: 180, calm: -4 }, flag: "roll", say: "Easy today. You’ve now paid $60 more, and you still owe every bit of the $460. This is how a two-week loan turns into months." }] },
      { head: "First payday", art: scene("pay"), when: function (m, f) { return !f.pay; }, text: "The <strong>$560</strong> paycheck lands. Rent, food and gas need $320. What goes to the loan?", choices: [
        { t: "$25, and enjoy having some cash again", set: { cash: 215, owed: -17, calm: 6 }, say: function (m, f) { return f.fam ? "Your cousin says it’s fine. Their voice says it’s a little less fine." : f.cu ? "The credit union calls: the payment is $70. They let you catch up next time, once." : "It feels great, and about $8 of that $25 went to interest."; } },
        { t: "$70, the amount in the plan", set: { cash: 170, owed: -66, calm: 0 }, say: "Steady. Nothing exciting happened, and that’s how a good loan looks." },
        { t: "$200, and live on rice and beans", set: { cash: 40, owed: -196, calm: -12 }, say: "A big dent, and very little left if something breaks." }] },
      { head: "The next week", art: scene("phone"), text: "Sage’s phone meets a parking lot. The screen is cracked but it works. A repair is <strong>$90</strong>.", choices: [
        { t: "Fix it now for $90", set: { cash: -90, calm: 6 }, need: { cash: 90 }, say: "Done, and paid for once." },
        { t: "Four payments of $25, starting today", set: { cash: -25, owed: 75, calm: 3 }, need: { cash: 25 }, say: "Pay-later plans are loans too. This one adds $10 and one more due date to remember." },
        { t: "Put clear tape on it and wait", set: { calm: -5 }, say: "Not pretty. It still makes calls, and it can wait for a better month." }] },
      { head: "Saturday night", art: scene("night"), text: "The boss needs someone for an overnight inventory shift. It pays <strong>$130</strong>, and you’ve worked all week.", choices: [
        { t: "Take the whole shift", set: { cash: 130, calm: -14 }, say: "You count 4,000 boxes. By 4 AM the numbers are swimming." },
        { t: "Offer to split it with a coworker", set: { cash: 65, calm: -4 }, say: "They were hoping someone would say that." },
        { t: "Say no and sleep", set: { calm: 11 }, say: "You wake up at 10 feeling like a person again. Rest is part of keeping a job." }] },
      { head: "Second payday", art: scene("pay"), when: function (m, f) { return f.roll; }, text: "Another $560, minus $320 for living. The payday lender wants <strong>$460</strong> again.", choices: [
        { t: "Pay it all and be done", set: { cash: -220, owed: -460, calm: 10 }, need: { cash: 220 }, say: "Finished. That $400 cost you <strong>$120</strong> in four weeks." },
        { t: "Ask for a payment plan and pay $240", set: { cash: 0, owed: -240, calm: 4 }, say: "Some states require lenders to offer a plan with no extra fee, so ask, in writing. You’re more than halfway out." },
        { t: "Pay $60 to put it off again", set: { cash: 180, calm: -10 }, say: "That’s $180 in fees so far on a $400 loan, and you still owe $460." }] },
      { head: "Second payday", art: scene("pay"), when: function (m, f) { return !f.roll; }, text: function (m) { return "Another $560, minus $320 for living. Sage still owes about <strong>$" + Math.round(m.owed) + "</strong>. How much goes to it?"; }, choices: [
        { t: "$180, a big push", set: { cash: 60, owed: -178, calm: -3 }, say: "The end is close enough to see." },
        { t: "$90, and build up some cash too", set: { cash: 150, owed: -87, calm: 4 }, say: "Two jobs at once: less debt, and a cushion so the next surprise isn’t another loan." },
        { t: "$25, and keep the rest", set: { cash: 215, owed: -19, calm: 5 }, say: "Cash feels safe. The debt barely moved." }] }
    ],
    end: function (m, f) {
      var net = m.cash - m.owed, cost = f.pay ? (f.roll ? "$120 or more in fees" : "$60 in fees") : f.cu ? "about $21 in interest, if every payment is on time" : f.card ? "somewhere from $20 to $100 in interest, depending on how fast it’s paid" : "no interest, and a promise to keep";
      var good = net >= 0 && m.calm >= 40, ok = net >= -110 && m.calm >= 25;
      return { stars: good ? 3 : ok ? 2 : 1, head: good ? "The car runs, and Sage can breathe." : ok ? "Sage is getting there." : "Sage is still digging.",
        html: "<p>A month later, Sage has " + usd(m.cash) + " and owes " + usd(m.owed) + ". The $400 cost " + cost + ".</p><ul><li>Compare loans by <strong>APR</strong> and by the <strong>total</strong> you’ll pay back.</li><li>The easiest door is often the most expensive one.</li><li>Money from family is real money. Put it in writing.</li><li>The best loan was the one a $600 emergency fund would have replaced.</li></ul>" };
    }
  }));

  // ---------- 10. a project on paper ----------
  var PSLOT = [["w8", "8 weeks out"], ["w6", "6 weeks out"], ["w4", "4 weeks out"], ["w2", "2 weeks out"], ["w1", "The last week"], ["day", "The day"], ["after", "The week after"]];
  var POS = {}; PSLOT.forEach(function (s, i) { POS[s[0]] = i; });
  var PCARD = [["goal", "Write the goal", "“Repair 30 items and teach 10 people to fix something”"], ["ask", "Get permission for the hall", "The manager meets groups only once a month"], ["list", "List people, tools and parts", "Who can sew, solder or fix a bike?"], ["money", "Write the budget", "Parts, snacks, posters, hall fee"], ["helpers", "Sign up skilled helpers", "Adults need about a month’s notice"], ["flyer", "Put up posters", "They need the place, the date and the time"], ["parts", "Buy or borrow the parts", "Shipping can take 10 days"], ["shift", "Assign jobs and shifts", "You need to know who’s coming"], ["remind", "Remind everyone and check tools", "Close to the day, or people forget"], ["run", "Run the fix-it day", "Doors open at 9 AM"], ["thanks", "Send thank-you notes", "To helpers and to the hall"], ["review", "Compare plan and results", "Did you reach the goal? What did it cost?"]];
  SS.add("pm-plan", SS.place({
    title: "Fix-it day, on paper", kind: "Build the plan", intro: "A patrol wants to hold a day when neighbors bring broken lamps, bikes and backpacks, and volunteers fix them. Put the steps on a timeline that would really work. More than one plan passes.", go: "Walk through the plan",
    slots: PSLOT.map(function (s, i) { return { id: s[0], label: s[1], cap: i < 5 ? 3 : 2 }; }), cards: PCARD.map(function (c) { return { id: c[0], t: c[1], hint: c[2] }; }),
    sol: { goal: "w8", ask: "w8", list: "w8", money: "w6", helpers: "w6", flyer: "w4", parts: "w4", shift: "w2", remind: "w1", run: "day", thanks: "after", review: "after" },
    check: function (at) {
      function p(k) { return at[k] ? POS[at[k]] : -1; } var r = [], miss = PCARD.filter(function (c) { return !at[c[0]]; });
      function rule(ok, good, bad) { r.push({ ok: ok, t: ok ? good : bad }); } function all() { return [].every.call(arguments, function (k) { return p(k) >= 0; }); }
      rule(!miss.length, "<strong>Complete:</strong> every step has a place.", "<strong>Not placed yet:</strong> " + miss.map(function (c) { return c[1].toLowerCase(); }).join(", ") + ".");
      rule(all("goal", "list", "money") && p("goal") <= p("list") && p("list") <= p("money"), "<strong>Goal, then resources, then budget.</strong> You can’t price what you haven’t listed.", "<strong>Order of thinking:</strong> the goal tells you what to list, and the list tells you what it costs. Put them in that order.");
      rule(all("ask", "flyer") && p("ask") < p("flyer"), "<strong>Permission comes before posters.</strong> Nobody has to cross out a date.", "<strong>Posters:</strong> they name a hall that hasn’t said yes yet. Ask earlier, or post later.");
      rule(all("ask") && p("ask") <= 1, "<strong>The hall:</strong> if the manager says no, there’s time for a plan B.", "<strong>The hall:</strong> the manager meets groups once a month. Ask at least 6 weeks out.");
      rule(all("money", "parts") && p("money") < p("parts") && p("parts") <= 3, "<strong>Parts:</strong> bought after the budget, and here before the day.", "<strong>Parts:</strong> set the budget before you spend, and leave at least 10 days for shipping.");
      rule(all("helpers", "shift") && p("helpers") <= 2 && p("helpers") < p("shift") && p("shift") <= 4, "<strong>People:</strong> helpers get a month’s notice, then a clear job.", "<strong>People:</strong> skilled adults need about 4 weeks, and you can’t assign shifts before they’ve said yes.");
      rule(all("flyer") && p("flyer") >= 1 && p("flyer") <= 3, "<strong>Posters:</strong> up long enough to be seen.", "<strong>Posters:</strong> give neighbors at least 2 weeks to notice.");
      rule(p("remind") === 4 && p("run") === 5, "<strong>The last week and the day</strong> are ready to go.", "<strong>The last days:</strong> reminders work in the last week, and the event belongs on the day.");
      rule(p("thanks") >= 5 && p("review") === 6, "<strong>Afterward:</strong> thank people, then learn from the numbers.", "<strong>Afterward:</strong> you can’t compare results before you have them. Thank-you notes come at the end too."); return r;
    },
    after: "<p>You planned it backward: the date is fixed, so each step gets its place by how long it takes and what has to come first. That’s requirement 9 in small. Yours needs a goal, a timeline, a description, resources and a budget, and <strong>it stays on paper</strong>. Don’t hand in this example. Pick your own project.</p>"
  }));

  // ---------- 11. close the gap ----------
  var CARE = [
    { name: "Wren, two-year program", who: 4, text: "Wren, 16, wants to be a dental hygienist and has found a two-year program nearby. Tuition and fees are <strong>$4,200 a year</strong>, and instruments and books are $1,800. <strong>Aim: finish with $2,500 or less in loans, and a week you can survive.</strong>", yrs: 2, tuition: 4200, sup: 1800, home: 3600, away: 11000, aim: 2500, pay: 5200, cc: false },
    { name: "Tavita, four-year degree", who: 1, text: "Tavita, 16, wants to be a civil engineer. The state university is two hours away: <strong>$12,000 a year</strong> for tuition and fees, $1,200 for books, and $13,000 for a room and meals. <strong>Aim: loan payments of $375 a month or less after graduation, and a week you can survive.</strong>", yrs: 4, tuition: 12000, sup: 1200, home: 3600, away: 13000, aim: 33000, pay: 5800, cc: true }
  ];
  SS.add("pm-gap", SS.custom({
    title: "Close the gap", kind: "Career planner", intro: "Training for a career costs money, and few people have it all sitting in a jar. Fill the gap from several places at once. Whatever you can’t cover becomes a loan.",
    note: "All costs, pay, grants and rates are made up for the game. Scholarships are never a sure thing. Loan math: 6.5% a year, paid back over 10 years.",
    mount: function (body, api) {
      var c = 0, tries = 0, d = SS.dots(2), stage = h("div.pl-stage", { tabindex: "-1" }), v; body.appendChild(d); body.appendChild(stage);
      function plan(C, v) {
        var ccy = C.cc && v.cc ? 2 : 0, tu = ccy * 4200 + (C.yrs - ccy) * C.tuition, sup = C.sup * C.yrs, homeY = C.cc ? ccy : v.home ? C.yrs : 0, live = homeY * C.home + (C.yrs - homeY) * C.away, cost = tu + sup + live;
        var L = [["Grant", v.fafsa ? 2000 * C.yrs : 0, "#2F6B50"], ["Work", v.work * 450 * C.yrs, "#17406B"], ["Scholarships", v.apps * 150, "#5B3A8E"], ["Saved before", v.save * 24, "#B4531A"]], got = L.reduce(function (a, x) { return a + x[1]; }, 0), loan = Math.max(0, cost - got);
        return { tu: tu, sup: sup, live: live, cost: cost, parts: L, loan: loan, month: loan * 0.0113548, hours: 40 + v.work + Math.round(v.apps / 5) };
      }
      function art(P) {
        var W = 480, H = 292, y0 = 262, k = 216 / P.cost, s = rect(0, 0, W, H, PANEL), y = y0; s += txt(88, 24, "What it costs", 17) + txt(300, 24, "Where it comes from", 17);
        [["Tuition and fees", P.tu, "#3E7CB1"], ["Books and tools", P.sup, "#7DA453"], ["Room and food", P.live, "#F2B632"]].forEach(function (p) { var hh = p[1] * k; y -= hh; s += rect(24, y, 128, hh, p[2], 'stroke="#fff" stroke-width="1.500"') + (hh > 17 ? txt(88, y + hh / 2 + 5, p[0], 14.500, "middle", INK) : ""); });
        s += txt(88, 282, "Total " + usd(P.cost), 16); y = y0; var small = [];
        P.parts.forEach(function (p) { if (!p[1]) return; var hh = Math.min(p[1] * k, y - (y0 - 216)); if (hh <= 0) return; y -= hh; s += rect(212, y, 128, hh, p[2], 'stroke="#fff" stroke-width="1.500"'); if (hh > 17) s += txt(276, y + hh / 2 + 5, p[0], 14.500, "middle", "#fff"); else small.push([p[0], y + hh / 2]); });
        if (P.loan > 0) { var hh = P.loan * k; s += rect(212, y0 - 216, 128, hh, "url(#pmr)", 'stroke="' + RED + '" stroke-width="2.500" stroke-dasharray="6 4"'); s += hh > 26 ? rect(240, y0 - 216 + hh / 2 - 13, 72, 25, "#fff", 'rx="5"') + txt(276, y0 - 216 + hh / 2 + 6, "The gap", 15.500, "middle", RED) : txt(348, y0 - 216 + hh / 2 + 5, "The gap", 14.500, "start", RED); }
        small.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (t, i) { var yy = i && t[1] - small[i - 1][1] < 16 ? small[i - 1][1] + 16 : t[1]; t[1] = yy; s += txt(348, yy + 5, t[0], 14, "start", INK, 600); });
        s += txt(276, 282, "Loan " + usd(P.loan), 16, "middle", P.loan ? RED : "#1F4D3A"); return pic(W, H, s, "Total cost " + usd(P.cost) + ", loan " + usd(P.loan));
      }
      function load() {
        var C = CARE[c]; SS.clear(stage); d.now(c); v = { home: false, cc: false, fafsa: false, work: 0, apps: 0, save: 0 };
        stage.appendChild(SS.svg(pic(480, 92, rect(0, 0, 480, 92, SKY) + face(60, 42, .78, C.who, "") + txt(116, 40, C.name, 20, "start", BLUE) + txt(116, 66, "Starts in 24 months", 17, "start")))); stage.appendChild(h("p.pl-story", { html: C.text }));
        var out = h("div", SS.svg(art(plan(C, v)))), fb = SS.feedback(), act = h("p.pl-actions");
        function tog(k, a, b) { var x = h("button.pl-item", { type: "button", "data-t": k, "aria-pressed": "false", onclick: function () { v[k] = !v[k]; x.setAttribute("aria-pressed", v[k] ? "true" : "false"); } }, h("strong", a), h("span", b)); return x; }
        var toggles = h("div.pl-shelf", C.cc ? tog("cc", "Two years of community college first", "Live at home for those, then transfer. Check that credits count") : tog("home", "Live at home", "Room and food drop to $3,600 a year"), tog("fafsa", "Fill out the FAFSA", "Free federal form. In this game it brings a $2,000 grant each year"));
        var sl = h("div.pl-panel", h("div", SS.slider("Work during school, hours a week", 0, 30, 1, 0, function (x) { return x + " h"; }, function (x) { v.work = x; }), SS.slider("Save each month until then", 0, 60, 5, 0, function (x) { return "$" + x; }, function (x) { v.save = x; })), h("div", SS.slider("Scholarships you apply for", 0, 20, 1, 0, String, function (x) { v.apps = x; }), h("p.pl-how", "Each application averages $150 here, because most say no. Class and study take 40 hours a week. Over 58 hours in all, something breaks.")));
        act.appendChild(SS.btn("Add it up", function () {
          tries++; var P = plan(C, v), okL = P.loan <= C.aim, okH = P.hours <= 58; SS.clear(out); out.appendChild(SS.svg(art(P))); out.appendChild(stat([[usd(P.loan), "in loans"], ["$" + Math.round(P.month) + " a month", "for 10 years after"], [P.hours + " hours", "in a normal week"]]));
          if (okL && okH) { fb.say(true, c ? "It works. The payment is " + Math.round(P.month / C.pay * 100) + "% of the first job’s monthly pay in this game. No single source did it. Five of them did." : "It works. Living costs were bigger than tuition, so where Wren sleeps mattered more than anything else."); d.mark(c, true); SS.clear(act); var nb = SS.btn(c ? "See how you did" : "Next Scout", function () { c++; if (c < 2) { load(); stage.focus({ preventScroll: true }); } else end(); }); act.appendChild(nb); nb.focus({ preventScroll: true }); return; }
          var t = okL ? "" : "Still " + usd(P.loan - C.aim) + " over the loan aim. " + (!v.fafsa ? "There’s free money you haven’t asked for yet." : (C.cc ? !v.cc : !v.home) ? "Look at the tallest block on the left. What would shrink it?" : "The big pieces are in place. Now the small ones add up."); if (!okH) t += " And " + P.hours + " hours a week leaves no room for sleep or a bad day. Work less."; fb.say(null, t);
        })); [out, toggles, sl, act, fb].forEach(function (x) { stage.appendChild(x); });
      }
      function end() { SS.clear(body); api.finish(tries <= 4 ? 1 : tries <= 7 ? 0.7 : 0.3, 1, h("ul", h("li", "Order of attack: free money first (grants, scholarships), then earned money, then borrowed money."), h("li", "Shrinking the cost beats covering it. Look at the tallest block."), h("li", "An apprenticeship flips the picture: you’re paid while you learn."), h("li", "For requirement 10, find the real numbers for your own career.")), tries <= 4 ? "Two careers, funded." : "You closed both gaps in " + tries + " tries.", true); }
      load(); api._x = { plan: plan, set: function (o) { ["home", "cc", "fafsa"].forEach(function (k) { var b = stage.querySelector('[data-t="' + k + '"]'); if (b && !!o[k] !== v[k]) b.click(); }); var E = body.ownerDocument.defaultView.Event, r = stage.querySelectorAll("input[type=range]"); ["work", "save", "apps"].forEach(function (k, i) { r[i].value = o[k] || 0; r[i].dispatchEvent(new E("input")); }); } };
    },
    selftest: function (host, assert, api) {
      function go(o) { api._x.set(o); press(host, /^Add it up/, assert); if (find(host, /^Next Scout|^See how/)) press(host, /^Next Scout|^See how/, assert); }
      [{}, { work: 30, save: 60, apps: 20 }, { fafsa: true, work: 30 }, { fafsa: true, home: true }, { home: true, work: 18 }, { fafsa: true, home: true, work: 12, apps: 10, save: 50 }, {}, { cc: true }, { cc: true, fafsa: true, work: 15, apps: 12, save: 40 }].forEach(go); assert(host.querySelector(".pl-end") && SS.best("pm-gap") < 3, "guessing must not earn three stars");
      press(host, /Play again/, assert); [{ fafsa: true, home: true, work: 12, apps: 10, save: 30 }, { cc: true, fafsa: true, work: 15, apps: 12, save: 40 }].forEach(go); assert(SS.best("pm-gap") === 3, "two good plans earn three stars");
    }
  }));
})();
