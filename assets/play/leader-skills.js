/* Games and planners for Star, Life and Eagle */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  function addMonths(d, n) { var x = new Date(d.getFullYear(), d.getMonth() + n, 1), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; }
  SS.addMonths = addMonths;
  SS.add("r-dates", SS.custom({
    title: "How soon could I get there?", kind: "Planner", intro: "Pick the date of your last board of review to see the earliest dates for the ranks ahead. Add your 18th birthday to see how much room you have.",
    note: "These are the shortest times the rules allow, and they count only the months of being active and serving in a position. Merit badges, service and the Eagle project take time too.",
    mount: function (body, api) {
      function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
      function parse(s) { var p = s.split("-"); return p.length === 3 ? new Date(+p[0], p[1] - 1, +p[2]) : null; }
      function show(d) { return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }); }
      var sel = h("select", { onchange: draw }, ["First Class", "Star", "Life"].map(function (x) { return h("option", x); })), inp = h("input", { type: "date", value: iso(new Date()), onchange: draw }), b18 = h("input", { type: "date", onchange: draw }), out = h("div", { "aria-live": "polite" });
      [inp, b18].forEach(function (i) { i.style.font = "inherit"; i.style.minHeight = "44px"; i.style.maxWidth = "100%"; });
      function draw() {
        SS.clear(out); var d = parse(inp.value); if (!d || isNaN(d)) { out.appendChild(h("p", "Pick a date to start.")); return; }
        var at = sel.selectedIndex, plan = [["Star", 4], ["Life", 6], ["Eagle", 6]].slice(at), lim = b18.value ? parse(b18.value) : null, cur = d, li = [];
        plan.forEach(function (p) { cur = addMonths(cur, p[1]); li.push(h("li", h("strong", p[0] + ": "), show(cur) + " (" + p[1] + " months later)")); });
        out.appendChild(h("p.pl-ask", "Earliest possible dates")); out.appendChild(h("ol.pl-recap", li));
        if (lim) { var spare = (lim.getFullYear() - cur.getFullYear()) * 12 + lim.getMonth() - cur.getMonth() - (lim.getDate() < cur.getDate() ? 1 : 0); out.appendChild(h("p", { html: spare >= 0 ? "<strong>You have about " + spare + " month" + (spare === 1 ? "" : "s") + " to spare</strong> before you turn 18. Every requirement except the board of review has to be done by then." : "<strong>That runs past your 18th birthday.</strong> Talk with your Scoutmaster right away about what’s possible. If you have a disability, ask about registering beyond the usual age." })); }
        api.star(3);
      }
      body.appendChild(h("div.pl-panel", h("div", h("p", h("label", "My rank now ", sel)), h("p", h("label", "Date of that board of review ", inp)), h("p", h("label", "My 18th birthday (optional, stays on this page) ", b18))), out)); draw();
    },
    selftest: function (host, assert) { var i = host.querySelector("input[type=date]"); i.value = "2026-03-10"; i.dispatchEvent(new (host.ownerDocument.defaultView.Event)("change")); assert(/July 10, 2026|7\/10\/2026/.test(host.textContent), "Star is July 10"); var a = SS.addMonths(new Date(2026, 7, 31), 6); assert(a.getMonth() === 1 && a.getDate() === 28, "month end"); }
  }));

  var EB = ["First Aid", "Citizenship in the Community", "Citizenship in the Nation", "Citizenship in the World", "Communication", "Cooking", "Personal Fitness", ["Emergency Preparedness", "Lifesaving"], ["Environmental Science", "Sustainability"], "Personal Management", ["Swimming", "Hiking", "Cycling"], "Camping", "Family Life"];
  SS.add("r-badges", SS.custom({
    title: "Merit badge scoreboard", kind: "Planner", intro: "Tap every badge you’ve earned and set your number of other badges. It does the “or” math for you. Your list is saved only on this device.",
    mount: function (body, api) {
      var KEY = "superscout:badges", st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; } st.got = st.got || {}; st.other = st.other || 0;
      var out = h("div", { "aria-live": "polite" }), wrap = h("div");
      function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
      function draw() {
        var req = 0, extra = 0, need = [];
        EB.forEach(function (g) { var L = [].concat(g), n = L.filter(function (x) { return st.got[x]; }).length; if (n) { req++; extra += n - 1; } else need.push(L.join(" or ")); });
        var tot = req + extra + st.other; SS.clear(out);
        out.appendChild(h("div.pl-stat", h("div", h("b", req + " of 13"), h("span", "Eagle-required")), h("div", h("b", String(extra + st.other)), h("span", "count as electives")), h("div", h("b", tot + " of 21"), h("span", "total"))));
        [["Star", 6, 4], ["Life", 11, 7], ["Eagle", 21, 13]].forEach(function (r) { var a = Math.max(0, r[2] - req), b = Math.max(0, r[1] - tot); out.appendChild(h("p", { html: "<strong>" + r[0] + ":</strong> " + (!a && !b ? "✓ you have the badges" : "you need " + Math.max(a, b) + " more" + (a ? ", with at least " + a + " Eagle-required" : "")) })); });
        if (need.length && need.length < 13) out.appendChild(h("details", h("summary", "Eagle-required badges you still need"), h("ul", need.map(function (x) { return h("li", x); }))));
      }
      EB.forEach(function (g) { var L = [].concat(g), row = h("div.pl-bank", { style: { margin: "6px 0" } }); L.forEach(function (n, i) { if (i) row.appendChild(h("span", { style: { alignSelf: "center" } }, "or")); var b = h("button.pl-chip", { type: "button", "aria-pressed": st.got[n] ? "true" : "false", onclick: function () { if (st.got[n]) delete st.got[n]; else st.got[n] = 1; b.setAttribute("aria-pressed", st.got[n] ? "true" : "false"); save(); draw(); api.star(3); } }, n); row.appendChild(b); }); wrap.appendChild(row); });
      wrap.style.display = "flex"; wrap.style.flexWrap = "wrap"; wrap.style.columnGap = "18px"; body.appendChild(wrap);
      body.appendChild(SS.slider("Other badges I’ve earned", 0, 20, 1, st.other, String, function (v) { st.other = v; save(); draw(); })); body.appendChild(out); draw();
    },
    selftest: function (host, assert) { function t(n) { [].filter.call(host.querySelectorAll(".pl-chip"), function (b) { return b.textContent === n; })[0].click(); } t("Swimming"); t("Hiking"); assert(/1 of 13/.test(host.textContent) && /2 of 21/.test(host.textContent), "or group counts once"); t("Swimming"); t("Hiking"); }
  }));

  SS.add("r-jobs", SS.match({
    title: "Who does what?", intro: "Match the troop position to a real task.", left: "Position", right: "Task", take: 7,
    pairs: [
      ["Senior patrol leader", "Runs the troop meeting and the patrol leaders’ council", "Elected by the Scouts."], ["Troop guide", "Teaches a new Scout patrol its first skills", "Often works with the newest Scouts."], ["Quartermaster", "Checks tents in and out and gets a stove fixed", "In charge of the troop’s gear."],
      ["Scribe", "Keeps attendance and notes from the council", "The troop’s record keeper."], ["Historian", "Takes photos and keeps the troop’s story", "Saves the past for future Scouts."], ["Librarian", "Lends out merit badge pamphlets", "Tracks what’s borrowed and returned."],
      ["Den chief", "Helps a Cub Scout den at its meetings", "Works with a den leader."], ["Chaplain aide", "Leads a grace and helps plan the Scouts’ Own service", "Supports everyone’s beliefs."], ["Outdoor ethics guide", "Teaches Leave No Trace before a campout", "Helps the troop take care of the outdoors."],
      ["Webmaster", "Keeps the troop website current and safe", "Protects Scouts’ personal details too."], ["Instructor", "Teaches lashings to any patrol that asks", "Knows a skill well enough to teach it."], ["Bugler", "Plays the calls at camp", "Counts for Star and Life, but not Eagle."]
    ]
  }));
  SS.add("r-counts", SS.sort({
    title: "Does the position count?", intro: "Where does each one count?", bins: [{ id: "all", label: "Star, Life and Eagle" }, { id: "sl", label: "Star and Life only" }, { id: "no", label: "Doesn’t count" }],
    cards: [
      c("Patrol leader", "all", "Counts for all three."), c("Assistant patrol leader", "no", "A great way to learn, but it doesn’t count for any rank."), c("Bugler", "sl", "Bugler is left off the Eagle list."), c("Quartermaster", "all", "Counts for all three."),
      c("A leadership project your Scoutmaster approves", "sl", "Fine for Star and Life. Eagle needs a real position."), c("Den chief", "all", "Counts for all three."), c("Outdoor ethics guide", "all", "Counts for all three."), c("Cooking for your patrol on one campout", "no", "Good service, but it isn’t a position of responsibility.")
    ]
  }));

  SS.add("r-conserve", SS.sort({
    title: "Conservation hours?", intro: "Life needs six hours of service, with at least three in conservation. Which of these are conservation?", bins: [{ id: "y", label: "Conservation" }, { id: "n", label: "Other service" }],
    cards: [
      c("Pulling invasive vines at a nature center", "y", "Helps native plants recover."), c("Sorting cans at a food bank", "n", "Wonderful service, just not conservation."), c("Building erosion bars on a trail", "y", "Keeps soil on the hill and out of the creek."), c("Planting native trees by a stream", "y", "Shade and roots protect the water."),
      c("Setting up chairs for a blood drive", "n", "Helps people directly."), c("Building bat boxes", "y", "Gives wildlife a home."), c("Reading to kids at the library", "n", "Counts toward the other three hours."), c("Pulling trash out of a creek", "y", "Protects water and animals.")
    ], note: "Your Scoutmaster decides what counts, so ask before you start."
  }));

  SS.add("r-project", SS.sort({
    title: "Could this be an Eagle project?", intro: "Think about who benefits and whether the Scout leads.", take: 8, bins: [{ id: "y", label: "Good start" }, { id: "n", label: "Needs a rethink" }],
    cards: [
      c("Plan and lead volunteers building raised garden beds for a school", "y", "It helps a school, and there’s plenty to plan and lead."),
      c("Raise $2,000 and give it to a charity", "n", "A project can’t be only a fundraiser. You can raise money to buy materials."),
      c("Build new shelves for your own council’s Scout camp", "n", "It has to help an organization other than Scouting America."),
      c("Paint a store owner’s shop to help the business", "n", "Projects can’t be for a business’s benefit."),
      c("Collect and sort coats for a shelter with a team you recruit", "y", "Drives can work when they take real planning and leadership."),
      c("Mow the church lawn, which someone does every week anyway", "n", "Routine labor usually isn’t enough, unless the scale takes real planning."),
      c("Lead a crew marking and mapping an old community cemetery", "y", "Lots of planning, a clear benefit and a team to lead."),
      c("Build everything alone over a weekend", "n", "It has to show leadership of others. Even a small team counts."),
      c("Restore a worn trail bridge for a city park, with the city’s engineer advising", "y", "Get expert help for anything that has to hold weight."),
      c("Start building now and get the approvals later", "n", "All the approvals come before any work begins.")
    ]
  }));
  SS.add("r-projorder", SS.sequence({
    title: "Eagle project, start to finish", intro: "Put the steps in order.",
    steps: [
      { t: "Earn Life Scout.", why: "Project work has to come after your Life board of review." },
      { t: "Find a need and talk with the group it would help.", why: "A school, a place of worship or a community group." },
      { t: "Write the proposal in the project workbook.", why: "The basic idea, safety, and how you’ll pay for it." },
      { t: "Get the proposal approved.", why: "By the group it helps, your unit leader, your committee, and the council or district." },
      { t: "Make the final plan and gather people and supplies.", why: "Some fundraising needs council approval first." },
      { t: "Lead the project.", why: "Direct the work, solve problems and keep everyone safe." },
      { t: "Write the report and get the final signatures.", why: "What happened, what changed and what you learned." }
    ]
  }));
})();
