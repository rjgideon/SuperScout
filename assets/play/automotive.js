/* Games for Automotive Maintenance */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // jumper cables: connect 4 clamps by tapping (or dragging) a clamp onto a point
  SS.add("au-jump", SS.custom({
    title: "Hook up the jumper cables", kind: "Simulation", intro: "The car on the left won’t start. Pick a clamp, then pick where it goes. Drag works too. Order matters!",
    note: "Practice only. Some hybrids and EVs must not be jumped, so check the owner’s manual, and have an adult with you.",
    mount: function (body, api) {
      var P = { dp: [118, 96, "Dead battery, positive (+)"], dn: [178, 96, "Dead battery, negative (−)"], gp: [342, 96, "Good battery, positive (+)"], gn: [402, 96, "Good battery, negative (−)"], me: [60, 168, "Bare metal bolt on the dead car’s engine"] };
      var ORDER = [["red", "dp"], ["red", "gp"], ["black", "gn"], ["black", "me"]], step = 0, slips = 0, placed = [], pick = null, off = false, fb = SS.feedback(), art = h("div.pl-scene"), pic = SS.svg(""), ask = h("p.pl-ask"), tray = h("div.pl-bank"), act = h("p.pl-actions");
      function draw() {
        var s = '<svg viewBox="0 0 480 220"><rect width="480" height="220" fill="#DDE6EE"/><path d="M20 60h200v130H20zM260 60h200v130H260z" fill="#5C6B78"/><path d="M10 190h220v14H10zM250 190h220v14H250z" fill="#2B3137"/><text x="120" y="50" text-anchor="middle" font-family="Arial" font-size="16" font-weight="700" fill="#A6321C">DEAD</text><text x="360" y="50" text-anchor="middle" font-family="Arial" font-size="16" font-weight="700" fill="#1E7145">GOOD</text><path d="M96 82h104v66H96zM320 82h104v66H320z" fill="#223"/>';
        [["dp", "#C8453A", "+"], ["dn", "#111", "−"], ["gp", "#C8453A", "+"], ["gn", "#111", "−"]].forEach(function (t) { var p = P[t[0]]; s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="' + t[1] + '" stroke="#fff" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] + 7) + '" text-anchor="middle" font-family="Arial" font-size="20" font-weight="700" fill="#fff">' + t[2] + "</text>"; });
        s += '<path d="M40 148h40v40H40z" fill="#8E969C"/><path d="M52 160l8-5 8 5v10l-8 5-8-5z" fill="#D5DADE" stroke="#223" stroke-width="2"/>';
        function cable(a, b, col, y) { return '<path d="M' + a[0] + " " + a[1] + "Q" + (a[0] + b[0]) / 2 + " " + y + " " + b[0] + " " + b[1] + '" stroke="' + col + '" stroke-width="7" fill="none" stroke-linecap="round"/>'; }
        var has = function (k) { return placed.indexOf(k) >= 0; };
        if (has("dp")) s += cable(P.dp, has("gp") ? P.gp : [240, 206], "#E0503A", has("gp") ? 6 : 200);
        if (has("gn")) s += cable(P.gn, has("me") ? P.me : [240, 212], "#111", has("me") ? 250 : 214);
        placed.forEach(function (k) { s += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="17" fill="none" stroke="#F2B632" stroke-width="5"/>'; });
        pic.innerHTML = s + "</svg>";
      }
      function prompt() { ask.textContent = off ? "It’s running! Now take the cables off. Which clamp comes off first?" : step < 4 ? "Clamp " + (step + 1) + " of 4: which one, and where?" : "All four are on. What now?"; }
      function place(k) {
        if (step >= 4 || off) return; if (!pick) { fb.say(null, "Pick a red or black clamp first."); return; }
        var w = ORDER[step];
        if (pick === w[0] && k === w[1]) { placed.push(k); step++; draw(); fb.say(true, ["Red goes on the dead battery’s positive post first.", "The other red clamp goes on the good battery’s positive post.", "Black goes on the good battery’s negative post.", "Bare metal, away from the battery. The last connection can spark, and a battery can give off gas that burns."][step - 1]); unpick(); prompt(); if (step === 4) four(); return; }
        slips++;
        fb.say(false, placed.indexOf(k) >= 0 ? "That spot already has a clamp." : pick === "red" && k !== "dp" && k !== "gp" ? "Red is for positive posts only. Red on negative can make a dangerous short circuit." : pick === "black" && (k === "dp" || k === "gp") ? "Black never goes on a positive post." : k === "dn" ? "It would work electrically, but the last spark would be right at the battery. Find bare metal instead." : step === 0 ? "Start with red, on the dead battery." : step === 1 ? "Finish the red cable first." : step === 2 ? "Black starts at the good battery." : "Not there."); unpick();
      }
      function unpick() { pick = null; [].forEach.call(tray.children, function (b) { b.setAttribute("aria-pressed", "false"); }); }
      function four() {
        tray.hidden = true; SS.clear(act);
        SS.shuffle([["Start the good car, wait a few minutes, then try the dead one", 1], ["Start the dead car right away", 0], ["Touch the clamps together to test for a spark", 0]]).forEach(function (o) { act.appendChild(SS.btn(o[0], function () { if (!o[1]) { slips++; fb.say(false, o[0][0] === "T" ? "Never. That’s a short circuit, and it can burn you." : "Give the good car a few minutes to put some charge into the dead battery."); return; } off = true; prompt(); fb.say(true, "The engine turns over and catches."); five(); })); });
      }
      function five() { SS.clear(act); SS.shuffle([["Black, from the bare metal", 1], ["Red, from the dead battery", 0], ["Red, from the good battery", 0]]).forEach(function (o) { act.appendChild(SS.btn(o[0], function () { if (!o[1]) { slips++; fb.say(false, "Take them off in reverse: the last one on is the first one off."); return; } SS.clear(act); fb.reset(); api.finish(Math.max(1, 6 - slips), 6, "<p><strong>On:</strong> red to dead, red to good, black to good, black to bare metal. <strong>Off:</strong> the exact reverse. Drive for a while to charge the battery, and have it tested.</p>", "Vroom! You got them going.", true); })); }); }
      Object.keys(P).forEach(function (k) { var b = h("button.pl-hot", { type: "button", "aria-label": P[k][2], "data-k": k, style: { left: (P[k][0] - 24) / 480 * 100 + "%", top: (P[k][1] - 24) / 220 * 100 + "%", width: 10 + "%", height: 48 / 220 * 100 + "%" }, onclick: function () { place(k); } }); art.appendChild(b); }); art.insertBefore(pic, art.firstChild);
      ["red", "black"].forEach(function (col) { var b = h("button.pl-chip", { type: "button", "aria-pressed": "false", onclick: function () { unpick(); pick = col; b.setAttribute("aria-pressed", "true"); } }, col === "red" ? "Red clamp (+)" : "Black clamp (−)"); b.style.borderColor = col === "red" ? "#C8453A" : "#111"; SS.drag(b, { targets: function () { return [].slice.call(art.querySelectorAll(".pl-hot")); }, drop: function (t) { pick = col; place(t.getAttribute("data-k")); } }); tray.appendChild(b); });
      draw(); prompt(); [ask, art, tray, act, fb].forEach(function (x) { body.appendChild(x); });
    },
    selftest: function (host, assert) {
      function chip(t) { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent.indexOf(t) === 0; })[0].click(); } function at(k) { host.querySelector('[data-k="' + k + '"]').click(); }
      chip("Red clamp"); at("dp"); chip("Red clamp"); at("gp"); chip("Black clamp"); at("gn"); chip("Black clamp"); at("me"); chip("Start the good"); chip("Black, from"); assert(host.querySelector(".pl-end") && SS.best("au-jump") === 3, "jump ends");
    }
  }));

  function lamp(col, s) { return '<svg viewBox="0 0 90 60" width="90" height="60"><rect width="90" height="60" rx="8" fill="#15191D"/><g fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + s + "</g></svg>"; }
  var RD = "#FF5A4A", YE = "#FFC93C", GN = "#5FD38A", BL = "#5BB4FF";
  SS.add("au-lights", SS.sort({
    title: "Dashboard alert!", intro: "A light just came on. How fast do you need to act?", take: 8, bins: [{ id: "r", label: "Stop soon and safely" }, { id: "y", label: "Get it checked soon" }, { id: "g", label: "Just information" }],
    cards: [
      c(lamp(RD, '<path d="M20 26h22l10-8M20 26v14h30l14-16-6-4-10 8"/><path d="M72 34q-5 7 0 9q5-2 0-9z" fill="' + RD + '"/>') + " Oil pressure", "r", "Pull over safely and shut the engine off. Without oil pressure it can be ruined in minutes."),
      c(lamp(RD, '<path d="M45 12v22M45 18h8M45 26h8"/><circle cx="45" cy="38" r="5" fill="' + RD + '"/><path d="M22 48q6-5 12 0t12 0 12 0 10 0"/>') + " Engine temperature", "r", "It’s overheating. Pull over, shut it off, and never open a hot radiator cap."),
      c(lamp(RD, '<path d="M24 20h42v26H24zM32 20v-6M58 20v-6M31 32h8M51 32h8M55 28v8"/>') + " Charging system", "r", "The battery isn’t being charged, so the car may die soon. Head for a safe place to stop."),
      c(lamp(RD, '<circle cx="45" cy="30" r="15"/><path d="M45 21v11M45 38v1M22 16q-9 14 0 28M68 16q9 14 0 28"/>') + " Brake system", "r", "First check that the parking brake is off. If it stays on, stop driving."),
      c(lamp(YE, '<path d="M24 26h8v-6h18l6 8h8v16h-8l-6 4H36l-6-6h-6zM18 26v14M38 14h10"/>') + " Check engine, steady", "y", "Have the code read soon. If it’s <strong>flashing</strong>, slow down and stop driving: the engine is misfiring badly."),
      c(lamp(YE, '<path d="M28 44q-10-20 4-30M62 44q10-20-4-30M28 44h34"/><path d="M45 20v12M45 38v1"/>') + " Tire pressure", "y", "Check all the tires when they’re cold, and look for a nail."),
      c(lamp(YE, '<circle cx="45" cy="30" r="17"/><text x="45" y="35" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="' + YE + '" stroke="none">ABS</text>') + " ABS", "y", "Regular brakes still work, but the anti-skid system may not. Get it checked."),
      c(lamp(BL, '<path d="M50 14q-22 0-22 16t22 16zM58 18h14M58 26h14M58 34h14M58 42h14"/>') + " High beams", "g", "Blue means your high beams are on. Dim them for oncoming cars."),
      c(lamp(GN, '<path d="M20 30l16-13v8h12v10H36v8z" fill="' + GN + '"/>') + " Turn signal", "g", "Your blinker is on. If it blinks extra fast, a bulb may be out."),
      c(lamp(GN, '<path d="M26 44a22 22 0 1 1 38 0M45 34l10-10"/>') + " Cruise control", "g", "It’s holding your speed.")
    ]
  }));

  SS.add("au-stroke", SS.custom({
    title: "Inside a four-stroke engine", kind: "Animation", intro: "Turn the crank and watch one cylinder work. Then name the strokes.",
    mount: function (body, api) {
      var N = [["Intake", "The intake valve opens and the piston moves down, pulling in air and fuel."], ["Compression", "Both valves close and the piston moves up, squeezing the mixture."], ["Power", "The spark lights the mixture, and the burning gas pushes the piston down."], ["Exhaust", "The exhaust valve opens and the piston moves up, pushing out burned gas."]], ang = 60, art = SS.svg(""), cap = h("p", { "aria-live": "polite" }), t = null, q = 0, score = 0, fb = SS.feedback(), quiz = h("div");
      function pic(a) {
        var k = Math.floor(a / 180) % 4, rad = (a % 360) * Math.PI / 180, cx = 150, cy = 230, r = 32, px = cx + Math.sin(rad) * r, py = cy - Math.cos(rad) * r, L = 86, y = py - Math.sqrt(L * L - (px - cx) * (px - cx)), inn = k === 0, ex = k === 3, spark = k === 2 && a % 180 < 45, gas = ["#A9D3EE", "#7DB9E8", "#F2892B", "#A9A49A"][k];
        return '<svg viewBox="0 0 300 290"><rect width="300" height="290" fill="#EEF3F8"/><rect x="104" y="56" width="92" height="' + Math.max(2, y - 56) + '" fill="' + gas + '"/><path d="M98 50v132M202 50v132" stroke="#5C6B78" stroke-width="12"/><path d="M92 50h116" stroke="#5C6B78" stroke-width="12"/><path d="M70 22h40v22H70zM190 22h40v22h-40z" fill="' + "#C9D6E4" + '"/><g stroke="#223" stroke-width="5"><path d="M124 ' + (inn ? 20 : 10) + "V" + (inn ? 68 : 54) + "M110 " + (inn ? 68 : 54) + 'h28"/><path d="M176 ' + (ex ? 20 : 10) + "V" + (ex ? 68 : 54) + "M162 " + (ex ? 68 : 54) + 'h28"/></g><path d="M150 26v28" stroke="#fff" stroke-width="9"/><path d="M150 26v32" stroke="#66747F" stroke-width="4"/>' + (spark ? '<path d="M150 58l-10 14 8 2-8 14M150 58l12 14-8 2 10 12" stroke="#fff" stroke-width="4" fill="none"/>' : "") +
          '<rect x="106" y="' + y + '" width="88" height="36" rx="4" fill="#8E969C" stroke="#223" stroke-width="3"/><path d="M106 ' + (y + 10) + "h88M106 " + (y + 18) + 'h88" stroke="#223" stroke-width="2"/><path d="M150 ' + (y + 20) + "L" + px + " " + py + '" stroke="#5C656D" stroke-width="13" stroke-linecap="round"/><circle cx="150" cy="230" r="44" fill="none" stroke="#B9C4CC" stroke-width="4"/><path d="M150 230L' + px + " " + py + '" stroke="#223" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="230" r="9" fill="#223"/><g font-family="Arial" font-size="13" font-weight="700" fill="#223"><text x="36" y="38">air + fuel</text><text x="234" y="38">exhaust</text></g></svg>';
      }
      function draw() { art.innerHTML = pic(ang); var k = Math.floor(ang / 180) % 4; cap.innerHTML = "<strong>" + (k + 1) + ". " + N[k][0] + ".</strong> " + N[k][1]; }
      var sl = SS.slider("Turn the crank", 0, 719, 5, ang, function (v) { return (Math.floor(v / 180) % 4 + 1) + " of 4"; }, function (v) { ang = v; draw(); });
      var go = SS.btn("Run it", function () { if (t) { clearInterval(t); t = null; go.textContent = "Run it"; return; } go.textContent = "Stop"; t = setInterval(function () { if (!document.contains(art)) { clearInterval(t); return; } ang = (ang + 5) % 720; sl.set(ang); draw(); }, 45); });
      function ask() { if (t) go.click(); SS.clear(quiz); if (q === 4) { api.finish(score, 4, "<p>Intake, compression, power, exhaust. Two full turns of the crank for one push of power.</p>"); return; } var k = order[q], b = h("div.pl-choices", [0, 1, 2, 3].map(function (i) { return h("button.pl-choice", { type: "button", onclick: function () { var ok = i === k; if (ok) score++; fb.say(ok, N[k][1]); q++; SS.clear(b); var nb = SS.btn(q === 4 ? "See how you did" : "Next", function () { fb.reset(); ask(); }); b.appendChild(nb); nb.focus({ preventScroll: true }); } }, N[i][0]); })); quiz.appendChild(h("p.pl-q", "Which stroke is this?")); var im = SS.svg(pic(k * 180 + 70)); im.style.maxWidth = "240px"; quiz.appendChild(im); quiz.appendChild(b); api._t = N[k][0]; }
      var order = SS.shuffle([0, 1, 2, 3]); art.style.maxWidth = "360px"; art.style.margin = "0 auto";
      [art, cap, sl, h("p.pl-actions", go, SS.btn("Quiz me", ask, "btn-outline")), quiz, fb].forEach(function (x) { body.appendChild(x); }); draw();
    },
    selftest: function (host, assert, api) { [].filter.call(host.querySelectorAll("button"), function (b) { return b.textContent === "Quiz me"; })[0].click(); for (var i = 0; i < 4; i++) { [].filter.call(host.querySelectorAll(".pl-choice"), function (b) { return b.textContent === api._t; })[0].click(); host.querySelector(".pl-choices button").click(); } assert(SS.best("au-stroke") === 3, "stroke quiz"); }
  }));

  function tread(cols, extra) { var s = '<svg viewBox="0 0 220 120" width="220" height="120"><rect width="220" height="120" rx="8" fill="#2B3137"/>'; cols.forEach(function (on, i) { for (var r = 0; r < 5; r++) s += '<rect x="' + (12 + i * 40) + '" y="' + (6 + r * 23) + '" width="34" height="18" rx="3" fill="' + (on ? "#8E969C" : "#3F474E") + '"/>'; }); return s + (extra || "") + "</svg>"; }
  SS.add("au-wear", SS.quiz({
    title: "Read the tires", kind: "Tire detective", intro: "Dark blocks are worn away. What caused it?",
    qs: [
      { art: tread([1, 1, 0, 1, 1]), q: "Worn down the middle.", a: ["Too much air", "Too little air", "Bad alignment"], why: "Too much pressure makes the tire ride on its center." },
      { art: tread([0, 1, 1, 1, 0]), q: "Worn on both edges.", a: ["Too little air", "Too much air", "Bad balance"], why: "A soft tire sags, so its shoulders carry the load." },
      { art: tread([0, 0, 1, 1, 1]), q: "Worn on one side only.", a: ["Bad alignment", "Too much air", "Old rubber"], why: "The wheel leans or points a little wrong. Get an alignment." },
      { art: tread([1, 1, 1, 1, 1], '<ellipse cx="60" cy="40" rx="20" ry="14" fill="#3F474E"/><ellipse cx="130" cy="84" rx="20" ry="14" fill="#3F474E"/><ellipse cx="180" cy="30" rx="18" ry="13" fill="#3F474E"/>'), q: "Random dips and smooth spots, and it rumbles.", a: ["Worn suspension parts", "Too little air", "It’s a snow tire"], why: "This is called cupping. The tire is bouncing instead of rolling smoothly." },
      { q: "You put a penny in the tread with Lincoln’s head down. You can see the top of his head.", a: ["Time for new tires", "The tires are fine", "Add air"], why: "The tread is at or below 2/32 of an inch, too little to grip a wet road." },
      { q: "Where do you find the right pressure for your car?", a: ["The sticker on the driver’s door frame", "The number on the tire’s sidewall", "It’s always 32 psi"], why: "The sidewall shows the most the tire can hold, not what your car needs." },
      { q: "When should you check the pressure?", a: ["When the car has sat for three hours or more", "Right after a long drive", "Only when a light comes on"], why: "Driving warms the air and raises the reading. The dash light comes on only when a tire is already quite low." }
    ]
  }));

  SS.add("au-fluids", SS.match({
    title: "Under the hood", intro: "Match the fluid to its job.", left: "Fluid", right: "Job", take: 6,
    pairs: [["Engine oil", "Keeps metal parts from grinding and carries off heat", "Check it with the dipstick."], ["Coolant", "Moves heat from the engine to the radiator", "Poisonous to pets and kids. Never dump it."], ["Brake fluid", "Pushes the pads when you press the pedal", "Low fluid can mean worn pads or a leak."], ["Transmission fluid", "Helps shift gears and cools them", "Every maker has its own type."], ["Power steering fluid", "Makes the wheel easy to turn", "Many newer cars use an electric motor instead."], ["Washer fluid", "Cleans bugs off the windshield", "Plain water can freeze."], ["Gear oil", "Protects the gears in a differential", "Thick, often 75W-90."]]
  }));

  SS.add("au-wheel", SS.sequence({
    title: "Change a flat", intro: "You’re on flat ground, off the road, with the hazard lights on. What’s the order?",
    steps: [
      { t: "Set the parking brake and chock a wheel on the other end.", why: "The car can’t roll off the jack." }, { t: "Loosen the lug nuts a half turn.", why: "The ground keeps the wheel from spinning." }, { t: "Jack it up at the lift point in the manual.", why: "The wrong spot can bend the body or slip. Never put any part of you under the car." }, { t: "Take off the lug nuts and pull off the flat.", why: "Keep the nuts together so none roll away." },
      { t: "Put on the spare and hand-tighten the nuts in a star pattern.", why: "The star pattern seats the wheel evenly." }, { t: "Lower the car, then tighten the nuts all the way in a star.", why: "Use a torque wrench if you have one." }, { t: "Check the spare’s pressure, and follow its speed limit.", why: "Many small spares are limited to 50 mph." }
    ]
  }));

  SS.add("au-mile", SS.custom({
    title: "What does a mile cost?", kind: "Tool", intro: "For option (a). Set the yearly numbers for a vehicle you’re thinking about, and see where the money goes.",
    mount: function (body, api) {
      var v = { miles: 12000, mpg: 28, fuel: 3.1, ins: 1800, maint: 700, dep: 2500, reg: 100 }, used = {}, out = h("div", { "aria-live": "polite" });
      function m(x) { return "$" + Math.round(x).toLocaleString(); }
      function draw() {
        var f = v.miles / v.mpg * v.fuel, P = [["Fuel", f, "#C8733A"], ["Insurance", v.ins, "#2F6FA8"], ["Upkeep and tires", v.maint, "#1E7145"], ["Value lost", v.dep, "#8A5A9B"], ["Fees", v.reg, "#66747F"]], t = P.reduce(function (a, p) { return a + p[1]; }, 0); SS.clear(out);
        out.appendChild(h("div.pl-stat", h("div", h("b", "$" + (t / v.miles).toFixed(2)), h("span", "per mile")), h("div", h("b", m(t)), h("span", "a year"))));
        P.forEach(function (p) { out.appendChild(h("div", { style: { margin: "0 0 6px" } }, h("span", p[0] + " " + m(p[1])), h("div.pl-mbar", h("i", { style: { width: p[1] / t * 100 + "%", background: p[2] } })))); }); if (Object.keys(used).length >= 3) api.star(3);
      }
      function s(k, l, a, b, st, f) { return SS.slider(l, a, b, st, v[k], f, function (x) { v[k] = x; used[k] = 1; draw(); }); }
      body.appendChild(h("div.pl-panel", h("div", s("miles", "Miles a year", 2000, 25000, 500, function (x) { return x.toLocaleString(); }), s("mpg", "Miles per gallon", 10, 60, 1, String), s("fuel", "Fuel price", 2, 6, .05, function (x) { return "$" + x.toFixed(2); }), s("ins", "Insurance", 400, 5000, 50, m), s("maint", "Upkeep and tires", 100, 3000, 50, m), s("dep", "Value lost each year", 0, 9000, 100, m), s("reg", "Registration and fees", 0, 800, 10, m)), out)); draw();
    },
    selftest: function (host, assert) { assert(/\$0\.54/.test(host.textContent), "cost per mile"); }
  }));
})();
