/* Games for Electricity */
(function () {
  "use strict";
  var h = SS.h;

  SS.add("el-breaker", SS.custom({
    title: "Don’t trip the breaker", kind: "Simulation", intro: "This is one 20-amp kitchen circuit. Turn things on and watch the current. Finish all three goals.",
    mount: function (body, api) {
      var D = [["Toaster", 900], ["Coffee maker", 800], ["Microwave", 1000], ["Air fryer", 1500], ["Phone charger", 10], ["LED light", 9]], on = {}, st = "on", heat = 0, timer = null, G = [0, 0, 0], unplug = false;
      var art = SS.svg(""), fb = SS.feedback(), stat = h("div.pl-stat"), goals = h("ul"), row = h("div.pl-bank"), ctl = h("p.pl-actions");
      function watts() { return D.reduce(function (a, d, i) { return a + (on[i] ? d[1] : 0); }, 0); }
      function amps() { return watts() / 120; }
      function goal(i) { if (G[i]) return; G[i] = 1; drawGoals(); if (G[0] && G[1] && G[2]) { stop(); api.finish(3, 3, "<p>Watts ÷ volts = amps. Add up everything on the circuit before you plug in one more thing.</p>", "Breaker boss!", true); } }
      function drawGoals() { SS.clear(goals); ["Run at least 1,500 watts and stay at 16 amps or less", "Overload the circuit and see what the breaker does", "Reset it the right way"].forEach(function (g, i) { goals.appendChild(h("li", (G[i] ? "✓ " : "○ ") + g)); }); }
      function draw() {
        var a = st === "on" ? amps() : 0, c = a > 20 ? "#C8453A" : a > 16 ? "#E9A23B" : "#1E7145", y = st === "on" ? 60 : st === "trip" ? 92 : 124;
        art.innerHTML = '<svg viewBox="0 0 480 200"><rect width="480" height="200" fill="#EEF3F8"/><rect x="24" y="20" width="120" height="160" rx="8" fill="#5C6B78" stroke="#223" stroke-width="3"/><rect x="58" y="44" width="52" height="112" rx="6" fill="#223"/><rect x="64" y="' + y + '" width="40" height="26" rx="4" fill="' + (st === "on" ? "#7DBE5C" : st === "trip" ? "#E9A23B" : "#C8453A") + '"/><text x="84" y="40" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#fff">20 A</text><text x="84" y="174" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#fff">' + (st === "on" ? "ON" : st === "trip" ? "TRIPPED" : "OFF") + "</text>" +
          '<path d="M144 100H456" stroke="' + (st === "on" && a > 0 ? c : "#9AA7B2") + '" stroke-width="' + (6 + Math.min(a, 30) / 3) + '"/>' + D.map(function (d, i) { var x = 176 + i * 52; return '<path d="M' + x + ' 100v22" stroke="#66747F" stroke-width="4"/><rect x="' + (x - 21) + '" y="122" width="42" height="34" rx="6" fill="' + (on[i] && st === "on" ? "#FFD66B" : "#fff") + '" stroke="#223" stroke-width="2.5"/><text x="' + x + '" y="143" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#223">' + ["Toast", "Coffee", "Micro", "AirFry", "Phone", "Light"][i] + "</text>"; }).join("") + '<rect x="176" y="30" width="270" height="20" rx="10" fill="#fff" stroke="#223" stroke-width="2"/><rect x="178" y="32" width="' + Math.min(266, a / 30 * 266) + '" height="16" rx="8" fill="' + c + '"/><path d="M' + (178 + 16 / 30 * 266) + " 26v28M" + (178 + 20 / 30 * 266) + ' 26v28" stroke="#223" stroke-width="2"/><text x="' + (178 + 16 / 30 * 266) + '" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#223">16</text><text x="' + (178 + 20 / 30 * 266) + '" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#223">20 amps</text></svg>';
        SS.clear(stat); stat.appendChild(h("div", h("b", String(st === "on" ? watts() : 0)), h("span", "watts"))); stat.appendChild(h("div", h("b", a.toFixed(1)), h("span", "amps (watts ÷ 120)")));
        SS.clear(ctl);
        if (st === "trip") ctl.appendChild(SS.btn("Push it straight to ON", function () { fb.say(false, "It won’t catch. A tripped breaker has to go all the way to OFF first."); }, "btn-outline"));
        if (st === "trip") ctl.appendChild(SS.btn("Push it to OFF", function () { st = "off"; draw(); fb.say(null, "It’s off. Now what about those appliances?"); }));
        if (st === "off") ctl.appendChild(SS.btn("Push it to ON", function () { if (amps() > 20) { st = "on"; draw(); fb.say(false, "Everything is still running, so it’s overloaded again. Turn something off first."); check(); return; } st = "on"; draw(); fb.say(true, "Load down, breaker OFF, then ON. That’s the right way."); goal(2); }));
      }
      function stop() { clearTimeout(timer); timer = null; }
      function trip(msg) { st = "trip"; draw(); fb.say(null, msg); goal(1); }
      function check() {
        stop(); if (st !== "on") return; var a = amps();
        if (a > 40) trip("Snap! Far over the limit, a breaker trips almost at once.");
        else if (a > 20) { fb.say(null, "<strong>" + a.toFixed(1) + " amps is an overload.</strong> The wires and the breaker are heating up…"); timer = setTimeout(function () { if (document.contains(body) && st === "on" && amps() > 20) trip("Click. It tripped. We sped this up: a small overload can take minutes, or even over an hour, to trip a real breaker, and the wires get hot the whole time."); }, 2200); }
        else { if (a > 16) fb.say(null, "Under 20, but more than 80% of the breaker’s rating. Electricians don’t run a steady load that high."); else fb.reset(); if (watts() >= 1500 && a <= 16) goal(0); }
      }
      D.forEach(function (d, i) { var b = h("button.pl-chip", { type: "button", "aria-pressed": "false", onclick: function () { on[i] = !on[i]; b.setAttribute("aria-pressed", on[i] ? "true" : "false"); draw(); check(); } }, d[0] + ", " + d[1] + " W"); row.appendChild(b); });
      drawGoals(); draw(); [goals, art, row, stat, ctl, fb].forEach(function (x) { body.appendChild(x); });
      api._t = { trip: function () { stop(); trip("t"); } };
    },
    selftest: function (host, assert, api) {
      function t(s) { var b = [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent.indexOf(s) === 0; })[0]; if (!b) return assert(0, "no button " + s); b.click(); }
      t("Air fryer"); t("Toaster"); t("Microwave"); api._t.trip(); t("Push it to OFF"); t("Toaster"); t("Microwave"); t("Push it to ON"); assert(host.querySelector(".pl-end"), "breaker ends");
    }
  }));

  SS.add("el-three", SS.custom({
    title: "Three-way switch lab", kind: "Simulation", intro: "One light, two switches, like the top and bottom of the stairs. Predict what happens, then flip.",
    mount: function (body, api) {
      var a = 0, b = 0, n = 0, score = 0, art = SS.svg(""), fb = SS.feedback(), ask = h("p.pl-ask"), row = h("p.pl-actions"), pend = null, N = 5;
      function draw() {
        var on = a === b, y = function (s) { return s ? 128 : 52; }, C = function (x) { return x ? "#D9562B" : "#66747F"; };
        art.innerHTML = '<svg viewBox="0 0 480 190"><rect width="480" height="190" fill="#EEF3F8"/><g stroke-width="6" fill="none" stroke-linecap="round"><path d="M20 90H96" stroke="' + C(1) + '"/><path d="M150 52H330" stroke="' + C(a === 0) + '"/><path d="M150 128H330" stroke="' + C(a === 1) + '"/><path d="M384 90H424" stroke="' + C(on) + '"/><path d="M96 90L150 ' + y(a) + '" stroke="' + C(1) + '" stroke-width="9"/><path d="M384 90L330 ' + y(b) + '" stroke="' + C(on || (a === 0 && b === 0) || (a === 1 && b === 1)) + '" stroke-width="9"/></g><g fill="#223"><circle cx="96" cy="90" r="8"/><circle cx="150" cy="52" r="7"/><circle cx="150" cy="128" r="7"/><circle cx="330" cy="52" r="7"/><circle cx="330" cy="128" r="7"/><circle cx="384" cy="90" r="8"/></g>' + (on ? '<circle cx="444" cy="90" r="38" fill="#FFD66B" opacity=".5"/>' : "") + '<circle cx="444" cy="90" r="22" fill="' + (on ? "#FFD66B" : "#fff") + '" stroke="#223" stroke-width="3"/><path d="M430 76l28 28M458 76l-28 28" stroke="#223" stroke-width="2.5"/><g font-family="Arial" font-size="14" font-weight="700" fill="#223" text-anchor="middle"><text x="118" y="172">Switch A</text><text x="362" y="172">Switch B</text><text x="240" y="40">traveler 1</text><text x="240" y="150">traveler 2</text><text x="34" y="78">hot</text><text x="444" y="140">' + (on ? "ON" : "OFF") + "</text></g></svg>";
      }
      function next() {
        if (n === N) { api.finish(score, N, "<p>The light is on when both switches touch the same traveler wire. Flipping either one always changes it.</p>"); return; }
        pend = Math.random() < .5 ? "A" : "B"; ask.textContent = "Round " + (n + 1) + " of " + N + ". If you flip switch " + pend + ", what will the light do?"; SS.clear(row);
        [["Turn on", 1], ["Turn off", 0], ["Stay the same", 2]].forEach(function (o) { row.appendChild(SS.btn(o[0], function () { if (pend === "A") a = 1 - a; else b = 1 - b; var on = a === b ? 1 : 0; draw(); n++; if (o[1] === on) score++; fb.say(o[1] === on, on ? "Now both switches touch traveler " + (a + 1) + ", so there’s a complete path." : "The switches are on different travelers, so the path is broken."); SS.clear(row); var nb = SS.btn(n === N ? "See how you did" : "Next flip", function () { fb.reset(); if (n === N) { SS.clear(row); ask.textContent = ""; } next(); }); row.appendChild(nb); nb.focus({ preventScroll: true }); })); });
      }
      draw(); body.appendChild(art); body.appendChild(ask); body.appendChild(row); body.appendChild(fb); next(); api._t = function () { return a === b ? "Turn off" : "Turn on"; };
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 5; i++) { var w = api._t(); [].filter.call(host.querySelectorAll("button"), function (x) { return x.textContent === w; })[0].click(); host.querySelector(".pl-actions button").click(); } assert(host.querySelector(".pl-end") && SS.best("el-three") === 3, "three-way ends"); }
  }));

  SS.add("el-magnet", SS.custom({
    title: "Electromagnet workshop", kind: "Simulation", intro: "Change one thing at a time and see how many paper clips you can lift. Can you pick up 10 without overheating the wire?",
    mount: function (body, api) {
      var n = 20, cells = 1, core = "iron", art = SS.svg(""), out = h("p", { "aria-live": "polite" }), won = false;
      function draw() {
        var f = n * cells * (core === "iron" ? 1 : core === "wood" ? .02 : .02), clips = Math.floor(f / 20), hot = cells >= 3, s = '<svg viewBox="0 0 480 220"><rect width="480" height="220" fill="#EEF3F8"/>', i, w = Math.min(n, 100) / 100 * 150;
        s += '<rect x="150" y="70" width="220" height="16" rx="4" fill="' + (core === "iron" ? "#8E969C" : core === "wood" ? "#C9A15A" : "#EEF3F8") + '" stroke="#223" stroke-width="2.5"' + (core === "none" ? ' stroke-dasharray="6 5"' : "") + "/>";
        for (i = 0; i < n / 4; i++) s += '<ellipse cx="' + (190 + i * w / (n / 4)) + '" cy="78" rx="5" ry="16" fill="none" stroke="#C8733A" stroke-width="3"/>';
        s += '<path d="M186 90V170H110M' + (194 + w) + ' 90V190H40V130" stroke="#C8733A" stroke-width="3" fill="none"/>';
        for (i = 0; i < cells; i++) s += '<rect x="' + (40 + i * 24) + '" y="112" width="24" height="58" rx="4" fill="#223"/><rect x="' + (40 + i * 24) + '" y="112" width="24" height="16" fill="#E9A23B"/>';
        for (i = 0; i < Math.min(clips, 16); i++) s += '<rect x="' + (352 + (i % 4) * 14) + '" y="' + (90 + Math.floor(i / 4) * 24) + '" width="9" height="22" rx="4" fill="none" stroke="#17406B" stroke-width="2.5"/>';
        art.innerHTML = s + (hot ? '<text x="260" y="44" text-anchor="middle" font-family="Arial" font-size="16" font-weight="700" fill="#A6321C">The wire is getting hot!</text>' : "") + "</svg>";
        out.innerHTML = "<strong>" + clips + " paper clip" + (clips === 1 ? "" : "s") + ".</strong> " + (core !== "iron" ? "Without iron in the middle, the magnetic field is far weaker." : hot ? "Strong, but too much current heats the wire and drains the cells. Try more turns instead." : clips >= 10 ? "You did it with turns, not heat!" : "More turns or more current makes it stronger.");
        if (clips >= 10 && !hot && !won) { won = true; api.star(3); out.innerHTML += " <strong>Three stars!</strong>"; }
      }
      var s1 = SS.slider("Turns of wire", 10, 100, 10, n, String, function (v) { n = v; draw(); }), s2 = SS.slider("D cells", 1, 3, 1, cells, String, function (v) { cells = v; draw(); });
      var sel = h("select", { "aria-label": "Core", onchange: function () { core = sel.value; draw(); } }, [["iron", "Iron nail"], ["wood", "Wood stick"], ["none", "Nothing"]].map(function (o) { return h("option", { value: o[0] }, o[1]); }));
      body.appendChild(art); body.appendChild(out); body.appendChild(s1); body.appendChild(s2); body.appendChild(h("p", h("label", "Core ", sel))); draw(); api._t = function () { n = 100; cells = 2; draw(); };
    },
    note: "A model with rounded numbers. Real results depend on the wire, the nail and the battery. Disconnect between tests, because the wire heats up.",
    selftest: function (host, assert, api) { api._t(); assert(/10 paper clips/.test(host.textContent) && SS.best("el-magnet") === 3, "lifts ten"); }
  }));

  var room = '<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="380" fill="#F1E8D6"/><path d="M0 270h640v110H0z" fill="#C9A77A"/><path d="M0 270h640" stroke="#8A6A47" stroke-width="4"/><g><rect x="60" y="176" width="150" height="14" fill="#8A5A3B"/><path d="M72 190v84M198 190v84" stroke="#6B4A2A" stroke-width="9"/><rect x="84" y="112" width="70" height="60" rx="6" fill="#2E3B45"/><rect x="92" y="120" width="54" height="42" fill="#7DB9E8"/></g>' +
    '<g transform="translate(250 226)"><rect width="34" height="44" rx="4" fill="#fff" stroke="#66747F" stroke-width="3"/><path d="M12 12v6M22 12v6M12 28v6M22 28v6" stroke="#223" stroke-width="3"/></g><path d="M284 244h40" stroke="#223" stroke-width="5"/><rect x="322" y="236" width="86" height="18" rx="5" fill="#fff" stroke="#223" stroke-width="3"/><path d="M408 245h22" stroke="#223" stroke-width="5"/><rect x="430" y="236" width="86" height="18" rx="5" fill="#fff" stroke="#223" stroke-width="3"/><g fill="#223"><rect x="332" y="230" width="12" height="12"/><rect x="352" y="230" width="12" height="12"/><rect x="372" y="230" width="12" height="12"/><rect x="442" y="230" width="12" height="12"/><rect x="462" y="230" width="12" height="12"/><rect x="482" y="230" width="12" height="12"/></g>' +
    '<ellipse cx="330" cy="334" rx="130" ry="30" fill="#A9453A" stroke="#7D2A20" stroke-width="4"/><path d="M160 316Q240 300 330 320T520 330" stroke="#223" stroke-width="5" fill="none" stroke-dasharray="14 7"/>' +
    '<g transform="translate(540 60)"><path d="M0 60L20 0h40l20 60z" fill="#F2D04A" stroke="#8A6A00" stroke-width="3"/><path d="M40 60v90" stroke="#66747F" stroke-width="8"/><path d="M16 150h48" stroke="#66747F" stroke-width="9"/><path d="M-18 14q30-34 54-6l4 34q-40 10-58-28z" fill="#6C8EBF" stroke="#27405F" stroke-width="3"/></g><path d="M494 212h130v12H494z" fill="#8A5A3B"/><path d="M504 224v48M614 224v48" stroke="#6B4A2A" stroke-width="8"/>' +
    '<g transform="translate(396 60)"><rect width="50" height="50" rx="25" fill="#fff" stroke="#66747F" stroke-width="3"/><circle cx="25" cy="25" r="6" fill="#1E7145"/></g><g transform="translate(26 226)"><path d="M0 0l26 14-6 10 20 8" stroke="#B4531A" stroke-width="5" fill="none"/><path d="M16 4l6-9M24 12l9-5" stroke="#E9A23B" stroke-width="3"/><rect x="38" y="24" width="20" height="16" rx="3" fill="#223"/></g></svg>';
  SS.add("el-home", SS.spot({
    title: "Room inspection", intro: "Do your home safety inspection here first. Find <strong>four</strong> electrical hazards.", w: 640, h: 380, art: room,
    spots: [
      { x: 418, y: 244, r: 46, ok: true, name: "Power strip plugged into a power strip", why: "Daisy-chained strips overload the first one. Plug each into the wall." },
      { x: 330, y: 326, r: 46, ok: true, name: "Cord under the rug", why: "It can wear through where nobody sees, and heat can’t escape." },
      { x: 556, y: 86, r: 46, ok: true, name: "Shirt on a hot lamp", why: "Cloth on a hot bulb can catch fire." },
      { x: 56, y: 246, r: 36, ok: true, name: "Frayed cord", why: "Bare wire can shock you or start a fire. Unplug it and replace it." },
      { x: 421, y: 85, r: 34, ok: false, name: "Smoke alarm", why: "Its light is on. Test it every month." },
      { x: 118, y: 142, r: 38, ok: false, name: "Computer", why: "Nothing wrong here, as long as its cord is in good shape." },
      { x: 267, y: 222, r: 24, ok: false, name: "Wall outlet", why: "The cover is in place. Feel it: a warm outlet needs an electrician." }
    ]
  }));

  SS.add("el-line", SS.story({
    title: "Wires on the car", kind: "Survival story", intro: "Your family’s car slid into a pole. A power line is lying across the hood. Everyone’s OK.",
    nodes: {
      start: { text: "The line isn’t sparking. Your cousin reaches for the door.", choices: [
        { t: "“Stop! Stay in the car.”", ok: true, to: "call", fb: "A quiet line can still be live. As long as you’re inside and touch nothing outside, the current goes around you." },
        { t: "Let them out to look", fb: "The moment they touch the car and the ground together, the current can run through them." },
        { t: "Push the wire off with the ice scraper", fb: "Never touch a downed line with anything. Nothing in the car is safe for that." }] },
      call: { text: "What next?", choices: [
        { t: "Call 911, and warn people outside to stay at least 35 feet away", ok: true, to: "wait", fb: "The ground around the car can be live too. 911 will call the power company." },
        { t: "Honk until someone comes to help", fb: "That may bring a helper right into danger. Call, and wave people back." }] },
      wait: { text: "A neighbor runs up to open your door.", choices: [
        { t: "Shout, “Stay back! The car may be live!”", ok: true, to: "fire", fb: "They could be hurt just by touching the car." },
        { t: "Reach out for their hand", fb: "You’d connect the car to the ground through both of you." }] },
      fire: { text: "Now smoke pours from under the hood, and you see flames. You have to leave.", choices: [
        { t: "Cross your arms, jump clear with both feet together, land without touching the car, then shuffle away", ok: true, to: "end", fb: "Never touch the car and the ground at once. Small shuffling steps keep both feet at the same voltage." },
        { t: "Step out one foot at a time", fb: "One foot in the car and one on the ground makes you the path." },
        { t: "Jump and run with long strides", fb: "Voltage in the ground changes with distance, so long steps can send current up one leg and down the other." }] },
      end: { end: true, win: true, headline: "Everyone got out alive.", text: "Shuffle at least 35 feet away and don’t go back for anything. If there’s no fire, the right move is always to stay in the car until the power company says it’s safe." }
    }
  }));

  SS.add("el-terms", SS.match({
    title: "Talk like an electrician", intro: "Match the term to its job.", left: "Term", right: "What it does", take: 7,
    pairs: [["Volts", "The push that moves charge", ""], ["Amps", "How much charge flows each second", ""], ["Ohms", "How much something resists the flow", ""], ["Watts", "How fast energy is used", "Volts × amps."], ["Short circuit", "Current skips the load through an easy path", "It gets very hot, very fast."], ["Open circuit", "A break, so nothing flows", "A switch that’s off makes one on purpose."], ["GFCI", "Cuts power when current leaks, as through a person", "Look for its TEST and RESET buttons."], ["Transformer", "Raises or lowers AC voltage", "It only works with changing current."], ["Inverter", "Turns DC into AC", "Solar homes need one."], ["Rectifier", "Turns AC into DC", "Your phone charger has one."], ["Rheostat", "A resistor you can adjust", ""], ["Insulator", "Blocks current, like rubber", ""]].map(function (p) { p[2] = p[2] || "Right."; return p; })
  }));

  SS.add("el-bill", SS.custom({
    title: "Read the bill", kind: "Real-life math", intro: "Work out the energy cost. Subtract the readings, then multiply by the rate.",
    mount: function (body, api) {
      var n = 0, score = 0, first, fb = SS.feedback(), box = h("div");
      function round() {
        if (n === 3) { api.finish(score, 3); return; } first = true; var last = 40000 + Math.floor(Math.random() * 9000), used = 50 * (6 + Math.floor(Math.random() * 14)), rate = [12, 14, 15, 18, 20][Math.floor(Math.random() * 5)], ans = used * rate / 100; api._t = ans;
        SS.clear(box); box.appendChild(SS.svg('<svg viewBox="0 0 480 110"><rect width="480" height="110" fill="#EEF3F8"/><g font-family="Arial" fill="#223" text-anchor="middle"><text x="125" y="26" font-size="15">Last month</text><text x="355" y="26" font-size="15">Today</text></g><rect x="30" y="38" width="190" height="52" rx="8" fill="#223"/><rect x="260" y="38" width="190" height="52" rx="8" fill="#223"/><g font-family="monospace" font-size="32" font-weight="700" fill="#7DFFB0" text-anchor="middle"><text x="125" y="75">' + last + '</text><text x="355" y="75">' + (last + used) + "</text></g></svg>"));
        var inp = h("input", { type: "number", step: "0.01", min: "0", inputmode: "decimal", "aria-label": "Cost in dollars" }), go = SS.btn("Check", function () {
          var v = parseFloat(inp.value); if (Math.abs(v - ans) < .011) { if (first) score++; fb.say(true, used + " kWh × $" + (rate / 100).toFixed(2) + " = $" + ans.toFixed(2) + "."); n++; go.replaceWith(SS.btn(n === 3 ? "See how you did" : "Next bill", function () { fb.reset(); SS.clear(box); round(); })); inp.disabled = true; }
          else { fb.say(false, first ? "First find the kWh used: today’s reading minus last month’s." : "You used " + used + " kWh. Multiply that by $" + (rate / 100).toFixed(2) + "."); first = false; }
        });
        box.appendChild(h("p.pl-ask", "Bill " + (n + 1) + " of 3. The rate is " + rate + " cents per kWh. What did the energy cost?")); box.appendChild(h("p.pl-actions", h("label", "$ ", inp), go)); inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !inp.disabled) go.click(); });
      }
      body.appendChild(box); body.appendChild(fb); round();
    },
    selftest: function (host, assert, api) { for (var i = 0; i < 3; i++) { host.querySelector("input").value = api._t; var b = host.querySelectorAll(".pl-body button"); b[0].click(); host.querySelectorAll(".pl-body button")[0].click(); } assert(host.querySelector(".pl-end") && SS.best("el-bill") === 3, "bill ends"); }
  }));
})();
