/* Games for Cooking */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  var FOOD = [["Chicken thighs", 165, "All poultry: 165°F"], ["Hamburgers", 160, "Ground beef and pork: 160°F, because grinding mixes surface germs all the way through"], ["Pork chops", 145, "Whole cuts: 145°F, then rest 3 minutes"], ["Salmon fillet", 145, "Fish: 145°F, or until it flakes easily"], ["Leftover chili", 165, "Leftovers: 165°F all the way through"], ["Egg casserole with ham", 160, "Egg dishes: 160°F"], ["Beef steak", 145, "Whole cuts: 145°F, then rest 3 minutes"], ["Turkey burgers", 165, "Ground turkey is still poultry: 165°F"]];
  SS.add("ck-temp", SS.custom({
    title: "Pull it at the right temp", kind: "Kitchen game", intro: "Watch the thermometer and take each food off when it’s safe but not dried out. You get five foods.",
    mount: function (body, api) {
      var deck = SS.shuffle(FOOD).slice(0, 5), i = 0, score = 0, t = 70, timer = null, speed = 9, art = SS.svg(""), fb = SS.feedback(), ask = h("p.pl-ask"), d = SS.dots(5), last = 0;
      function draw() {
        var y = function (v) { return 190 - (v - 60) / 150 * 165; }, f = deck[Math.min(i, 4)], col = t < 140 ? "#D98A7A" : t < 170 ? "#B5784A" : "#6E4A2A";
        art.innerHTML = '<svg viewBox="0 0 480 215"><rect width="480" height="215" fill="#F4EFE0"/><path d="M30 150h270v14H30z" fill="#2E3B45"/><path d="M165 164v30M60 194h210" stroke="#2E3B45" stroke-width="8"/><path d="M70 150q0-54 95-54t95 54z" fill="' + col + '" stroke="#3A2A1A" stroke-width="3"/><g stroke="#3A2A1A" stroke-width="3" opacity="' + SS.clamp((t - 110) / 60, 0, .8) + '"><path d="M112 118l-10 26M150 106l-10 40M190 106l-10 40M228 118l-8 26"/></g>' + (t > 120 ? '<g stroke="#B9C4CC" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"><path d="M130 84q-10-16 0-32M170 78q-10-16 0-34M210 84q-10-16 0-32"/></g>' : "") + '<path d="M220 112L330 60" stroke="#66747F" stroke-width="5"/>' +
          '<rect x="396" y="14" width="24" height="182" rx="12" fill="#fff" stroke="#223" stroke-width="3"/><rect x="399" y="' + y(140) + '" width="18" height="' + (y(60) - y(140)) + '" fill="#F2B632" opacity=".35"/><rect x="401" y="' + y(t) + '" width="14" height="' + (194 - y(t)) + '" rx="7" fill="#C8453A"/><g font-family="Arial" font-size="13" fill="#223"><text x="426" y="' + (y(140) + 4) + '">140</text><text x="426" y="' + (y(200) + 4) + '">200</text><text x="426" y="' + (y(80) + 4) + '">80</text></g><rect x="306" y="96" width="82" height="42" rx="8" fill="#223"/><text x="347" y="124" text-anchor="middle" font-family="Arial" font-size="23" font-weight="700" fill="#7DFFB0">' + Math.round(t) + '°F</text><text x="165" y="24" text-anchor="middle" font-family="Arial" font-size="19" font-weight="700" fill="#3A2A1A">' + f[0] + "</text></svg>";
      }
      function stop() { clearInterval(timer); timer = null; }
      function start() { fb.reset(); t = 70; draw(); d.now(i); ask.textContent = deck[i][0] + ": take it off at the right moment."; b.textContent = "Take it off"; last = Date.now(); timer = setInterval(function () { if (!document.contains(body)) { stop(); return; } var n = Date.now(); t += speed * Math.min(.5, (n - last) / 1000); last = n; if (t >= 208) { t = 208; pull(); } else draw(); }, 80); }
      function pull() {
        stop(); draw(); var f = deck[i], over = t - f[1], ok = over >= 0 && over <= 15; if (ok) score++; d.mark(i, ok);
        fb.say(ok, over < 0 ? "At " + Math.round(t) + "°F germs can still be alive. " + f[2] + "." : ok ? f[2] + ". You stopped at " + Math.round(t) + "°F." : "It’s safe at " + Math.round(t) + "°F, but dry as a boot. " + f[2] + ".");
        i++; b.textContent = i === 5 ? "See how you did" : "Next food";
      }
      var b = SS.btn("Start cooking", function () { if (timer) { pull(); return; } if (i === 5) { row.remove(); ask.remove(); api.finish(score, 5, "<p>Color isn’t a safe test. A food thermometer in the thickest part is.</p>"); return; } start(); });
      var slow = SS.btn("Slower heat", function () { speed = speed === 9 ? 4 : 9; slow.textContent = speed === 9 ? "Slower heat" : "Normal heat"; slow.setAttribute("aria-pressed", speed === 4); }, "btn-outline");
      var row = h("p.pl-actions", b, slow); ask.textContent = "First up: " + deck[0][0]; body.appendChild(d); body.appendChild(ask); body.appendChild(art); body.appendChild(row); body.appendChild(fb); draw();
      api._t = { play: function () { start(); t = deck[i][1] + 3; pull(); }, btn: b };
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 5; i++) api._t.play(); api._t.btn.click(); assert(host.querySelector(".pl-end") && SS.best("ck-temp") === 3, "temp game ends with 3 stars"); }
  }));

  SS.add("ck-danger", SS.sort({
    title: "Keep it or toss it?", intro: "The danger zone is 40°F to 140°F. Two hours is the limit, or one hour when it’s hotter than 90°F.", take: 9, bins: [{ id: "k", label: "Keep it" }, { id: "t", label: "Toss it" }],
    cards: [
      c("Potato salad on a shady table for 45 minutes, 80°F day", "k", "Under two hours. Get it back in the cooler."), c("Burgers left on the table for 90 minutes on a 95°F day", "t", "Above 90°F, one hour is the limit."), c("Milk in a cooler that reads 38°F", "k", "40°F or below is safe."), c("Milk in a cooler that reads 52°F since last night", "t", "Hours in the danger zone. Out it goes."),
      c("Chili held steaming at 150°F for three hours", "k", "Hot food held at 140°F or hotter is fine."), c("Rice left in the pot overnight", "t", "Cooked rice grows germs that make a toxin. Reheating won’t remove it."), c("Chicken that smells fine but sat out five hours", "t", "Germs that make you sick don’t always change the smell."), c("Leftovers put in the fridge an hour after dinner", "k", "Good. Shallow containers cool fastest."),
      c("Raw bacon in a cooler with solid ice, 36°F", "k", "Cold enough. Keep it sealed and low."), c("Cooked chicken put back on the raw chicken plate", "t", "Raw juices got on it. Always use a clean plate.")
    ]
  }));

  SS.add("ck-coals", SS.custom({
    title: "Dutch oven coal lab", kind: "Simulation", intro: "You have a 12-inch camp Dutch oven. Set the coals for each job.",
    mount: function (body, api) {
      var J = [
        { n: "Bake a cobbler at 350°F", hint: "Baking needs most of the heat on top.", ok: function (a, b) { var s = a + b; return s < 22 ? "Too cool. It takes about 24 or 25 coals to reach 350°F in a 12-inch oven." : s > 28 ? "Too hot. It’ll burn at the edges." : a / b < 1.5 ? "Too many underneath. The bottom burns while the top stays gooey." : a / b > 3.6 ? "Not enough underneath. The bottom won’t cook." : ""; } },
        { n: "Roast a chicken with vegetables", hint: "Roasting wants even heat.", ok: function (a, b) { var s = a + b; return s < 20 ? "Too cool to roast." : s > 30 ? "Too hot." : Math.abs(a - b) > 4 ? "Roasting wants about the same number on top and underneath." : ""; } },
        { n: "Fry sausages with the lid off", hint: "Think of a stove burner.", ok: function (a, b) { return a > 0 ? "With the lid off, coals on the lid do nothing." : b < 12 ? "Too few. Sausages need real heat underneath." : b > 24 ? "That’s a grease fire waiting to happen." : ""; } }
      ], k = 0, a = 8, b = 8, tries = 0, art = SS.svg(""), ask = h("p.pl-ask"), fb = SS.feedback();
      function draw() {
        var s = '<svg viewBox="0 0 480 220"><rect width="480" height="220" fill="#3A4A3E"/><path d="M0 188h480v32H0z" fill="#6B5A41"/>', i, n;
        s += '<path d="M130 90h220v70q0 14-14 14H144q-14 0-14-14z" fill="#2B2B2D" stroke="#111" stroke-width="3"/><path d="M118 82h244v14H118z" fill="#3C3C40" stroke="#111" stroke-width="3"/><path d="M226 78q14-18 28 0" stroke="#3C3C40" stroke-width="7" fill="none"/><path d="M150 174l-6 14M330 174l6 14M240 174v14" stroke="#111" stroke-width="8"/>';
        for (i = 0; i < a; i++) { n = Math.min(12, a); s += '<rect x="' + (240 - Math.min(a, 12) * 9 + (i % 12) * 18 + (i >= 12 ? 6 : 0)) + '" y="' + (70 - Math.floor(i / 12) * 11) + '" width="16" height="11" rx="4" fill="#D9562B" stroke="#7A2A10" stroke-width="1.5"/>'; }
        for (i = 0; i < b; i++) s += '<rect x="' + (240 - Math.min(b, 12) * 9 + (i % 12) * 18 + (i >= 12 ? 6 : 0)) + '" y="' + (182 + Math.floor(i / 12) * 11) + '" width="16" height="11" rx="4" fill="#D9562B" stroke="#7A2A10" stroke-width="1.5"/>';
        art.innerHTML = s + '<text x="16" y="34" font-family="Arial" font-size="17" font-weight="700" fill="#fff">Lid: ' + a + '</text><text x="16" y="212" font-family="Arial" font-size="17" font-weight="700" fill="#fff">Under: ' + b + "</text></svg>";
      }
      var s1 = SS.slider("Coals on the lid", 0, 24, 1, a, String, function (v) { a = v; draw(); }), s2 = SS.slider("Coals underneath", 0, 24, 1, b, String, function (v) { b = v; draw(); });
      var go = SS.btn("Cook it", function () {
        tries++; var r = J[k].ok(a, Math.max(b, .01)); if (r) { fb.say(false, r + " " + J[k].hint); return; }
        k++; if (k === 3) { go.remove(); fb.reset(); api.finish(Math.max(1, 6 - tries + 0), 3, "<p>Coal charts don’t all agree. For 350°F in a 12-inch oven, one common rule puts 15 on top and 9 below, and Scout Life’s chart says 17 and 8. Wind, cold and coal size change it too, so check your food.</p>", "Three jobs, cooked right.", true); return; }
        fb.say(true, "Perfect heat. Next job!"); ask.textContent = J[k].n;
      });
      ask.textContent = J[0].n; draw(); body.appendChild(ask); body.appendChild(h("div.pl-panel", art, h("div", s1, s2, h("p.pl-actions", go)))); body.appendChild(fb);
      api._t = function (x, y) { a = x; b = y; go.click(); };
    },
    selftest: function (host, assert, api) { api._t(16, 9); api._t(13, 13); api._t(0, 16); assert(host.querySelector(".pl-end"), "coals end"); }
  }));

  SS.add("ck-time", SS.custom({
    title: "Everything ready at 6:00", kind: "Puzzle", intro: "Pick when to start each dish so all of dinner lands on the table hot at 6:00.",
    mount: function (body, api) {
      var D = [["Baked potatoes", 60, "#A97F54"], ["Roast chicken pieces", 45, "#C8733A"], ["Green beans", 15, "#3F7F5B"], ["Toast the rolls", 5, "#D9A441"]], st = [30, 30, 30, 30], tries = 0, art = SS.svg(""), fb = SS.feedback();
      function clock(m) { var x = 285 + m; return Math.floor(x / 60) + ":" + ("0" + x % 60).slice(-2); }
      function draw() {
        var X = function (m) { return 40 + m * 4.6; }, s = '<svg viewBox="0 0 460 190"><rect width="460" height="190" fill="#F4F7FA"/>';
        [15, 30, 45, 60, 75].forEach(function (m) { s += '<path d="M' + X(m) + ' 20V166" stroke="#C9D6E4" stroke-width="2"/><text x="' + X(m) + '" y="182" text-anchor="middle" font-family="Arial" font-size="13" fill="#223">' + clock(m) + "</text>"; });
        s += '<path d="M' + X(75) + ' 14V166" stroke="#C8453A" stroke-width="4"/>';
        D.forEach(function (d, i) { s += '<rect x="' + X(st[i]) + '" y="' + (26 + i * 35) + '" width="' + d[1] * 4.6 + '" height="26" rx="6" fill="' + d[2] + '"/><text x="' + (X(st[i]) + (d[1] > 30 ? 8 : -6)) + '" y="' + (44 + i * 35) + '" text-anchor="' + (d[1] > 30 ? "start" : "end") + '" font-family="Arial" font-size="13" font-weight="700" fill="' + (d[1] > 30 ? "#fff" : "#223") + '">' + d[0] + "</text>"; });
        art.innerHTML = s + "</svg>";
      }
      var sl = D.map(function (d, i) { return SS.slider(d[0] + ", " + d[1] + " minutes", 0, 90, 5, st[i], clock, function (v) { st[i] = v; draw(); }); });
      var go = SS.btn("Serve dinner", function () {
        tries++; var bad = D.map(function (d, i) { var e = st[i] + d[1] - 75; return e > 0 ? d[0] + " will be " + e + " minutes late" : e < -5 ? d[0] + " will be cold, done " + -e + " minutes early" : ""; }).filter(Boolean);
        if (bad.length) { fb.say(false, bad.join(". ") + "."); return; } go.remove(); fb.reset(); api.finish(tries < 3 ? 3 : tries < 5 ? 2 : 1, 3, "<p>Start with the slowest dish and work back from serving time. Add a few minutes for prep and for a stove that runs slow.</p>", "Dinner is served, and it’s all hot.", true);
      });
      body.appendChild(art); sl.forEach(function (x) { body.appendChild(x); }); body.appendChild(h("p.pl-actions", go)); body.appendChild(fb); draw(); api._t = function () { st = [15, 30, 60, 70]; go.click(); };
    },
    selftest: function (host, assert, api) { api._t(); assert(host.querySelector(".pl-end"), "time ends"); }
  }));

  SS.add("ck-methods", SS.match({
    title: "Ten ways to cook", intro: "Match the method to the clue.", left: "Method", right: "Clue", take: 6,
    pairs: [["Baking", "Dry, even heat all around, in an oven", "Muffins and bread."], ["Boiling", "Big rolling bubbles", "Pasta. At sea level water stops at 212°F."], ["Broiling", "Strong heat from above", "You control it by moving the rack."], ["Pan frying", "A little oil in a hot skillet", "Grilled cheese."], ["Simmering", "Small, lazy bubbles", "Chili and soup."], ["Microwaving", "Shakes the water inside the food", "Steamed vegetables in a safe dish."], ["Air frying", "A fan blows very hot air", "Crispy with little oil."], ["Grilling", "Heat from below through a grate", "Burgers."], ["Foil cooking", "A sealed packet on hot coals", "Seal it well and flip it."], ["Dutch oven", "Cast iron with coals on the lid", "Cobbler."]]
  }));

  SS.add("ck-math", SS.quiz({
    title: "Labels and recipes math", kind: "Kitchen math", intro: "Quick numbers every cook uses.", take: 7,
    qs: [
      { q: "One serving has 24 g of carbohydrate. You eat two.", a: ["48 g", "24 g", "12 g"], why: "Every number on the label is for one serving, so double it." },
      { q: "A bag has 3 servings of 150 calories, and you eat it all.", a: ["450 calories", "150 calories", "300 calories"], why: "3 × 150 = 450." },
      { q: "A recipe for 4 needs 1½ cups of rice. You’re cooking for 8.", a: ["3 cups", "2 cups", "6 cups"], why: "8 ÷ 4 = 2, so double everything." },
      { q: "A recipe for 6 uses 3 eggs. You’re feeding 4.", a: ["2 eggs", "3 eggs", "1 egg"], why: "4 ÷ 6 is two thirds, and two thirds of 3 is 2." },
      { q: "Food costs $96 for 8 Scouts.", a: ["$12 each", "$8 each", "$10 each"], why: "96 ÷ 8 = 12." },
      { q: "The label says 25% Daily Value of sodium per serving. What does that mean?", a: ["One serving gives a quarter of a day’s limit", "The food is one quarter salt", "You should eat four of them"], why: "As a guide, 5% or less is low and 20% or more is high." },
      { q: "An ingredient list says “whey (milk).” Why is milk named?", a: ["Labels must name major allergens", "Whey has no other name", "It’s an ad for milk"], why: "The label must name the food an allergen comes from, in the list or in a “Contains” line." },
      { q: "How many major food allergens must U.S. labels name?", a: ["Nine", "Seven", "Four"], why: "Milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soybeans and sesame. Sesame joined the list in 2023." }
    ]
  }));

  SS.add("ck-fire", SS.story({
    title: "Pan on fire!", kind: "Kitchen emergency", intro: "You’re frying chicken. Flames jump up from the oil.",
    nodes: {
      start: { text: "The fire is only in the pan. What’s first?", choices: [
        { t: "Slide a metal lid over the pan and turn off the burner", ok: true, to: "wait", fb: "A lid cuts off the air, and turning off the burner takes away the heat." },
        { t: "Pour water on it", fb: "Water sinks, turns to steam and throws burning oil all over the kitchen." },
        { t: "Carry the pan outside", fb: "Moving it splashes burning oil on you and gives the fire more air." }] },
      wait: { text: "The flames are gone under the lid.", choices: [
        { t: "Leave the lid on until the pan is completely cool", ok: true, to: "big", fb: "Hot oil can burst into flame again when air gets back in." },
        { t: "Lift the lid to check", fb: "Fresh air can start it right back up." }] },
      big: { text: "What if you had no lid, and the flames had reached the cabinets?", choices: [
        { t: "Get everyone out, close the door behind you, and call 911 from outside", ok: true, to: "end", fb: "A house can fill with smoke in minutes. Leave the fire to the fire department." },
        { t: "Look for the fire extinguisher in the garage", fb: "Only fight a small fire with an extinguisher that’s right there, and with a clear way out behind you." }] },
      end: { end: true, win: true, headline: "Fire out, nobody hurt.", text: "Keep a lid next to the stove whenever you cook with oil, and never walk away from it." }
    }
  }));
})();
