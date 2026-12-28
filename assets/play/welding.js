/* Games for Welding */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  function bead(w, hh, opt) {
    opt = opt || {}; var s = '<svg viewBox="0 0 300 96"><rect width="300" height="96" fill="#9AA3AB"/><path d="M0 48h300" stroke="#6F7880" stroke-width="2"/>', i, n = 13;
    if (opt.spatter) for (i = 0; i < 34; i++) s += '<circle cx="' + (10 + (i * 83) % 281) + '" cy="' + (i % 2 ? 6 + (i * 11) % 23 : 68 + (i * 7) % 23) + '" r="' + (1.6 + i % 3) + '" fill="#4A535B"/>';
    for (i = 0; i < n; i++) { var x = 24 + i * 21, k = opt.uneven ? w * (.55 + .7 * Math.abs(Math.sin(i * 1.7))) : w; s += '<ellipse cx="' + x + '" cy="48" rx="' + (opt.point ? 17 : 14) + '" ry="' + k + '" fill="' + (hh > 1 ? "#D3D9DE" : "#B4BCC3") + '" stroke="#5C656D" stroke-width="2"/>'; }
    if (hh > 1) s += '<path d="M20 ' + (48 - w * .35) + 'H280" stroke="#fff" stroke-width="4" opacity=".7"/>';
    if (opt.holes) for (i = 0; i < 12; i++) s += '<circle cx="' + (30 + i * 21) + '" cy="' + (43 + i * 7 % 11) + '" r="3.4" fill="#2B3137"/>';
    if (opt.burn) s += '<ellipse cx="205" cy="48" rx="24" ry="17" fill="#15191D"/><ellipse cx="205" cy="48" rx="30" ry="22" fill="none" stroke="#5B4A66" stroke-width="5"/>';
    return s + "</svg>";
  }
  SS.weldBead = bead;
  SS.add("wd-read", SS.quiz({
    title: "Read the bead", kind: "Inspector", intro: "Every weld tells you what went wrong. Look at the bead and name the cause.",
    qs: [
      { art: bead(16, 1), q: "Even ripples, the same width all along, blended into the metal.", a: ["Good weld", "Moved too fast", "No shielding gas"], why: "Steady speed, steady distance and the right settings." },
      { art: bead(7, 2, { point: true }), q: "Tall, narrow and ropey. It sits on top of the metal.", a: ["Moved too fast, or voltage too low", "Moved too slowly", "Too much voltage"], why: "The puddle never got wide enough to soak in. Slow down a little, or turn up the voltage to match the wire speed." },
      { art: bead(29, 1), q: "Very wide and thick, with metal piled up.", a: ["Moved too slowly", "Moved too fast", "Dirty metal"], why: "Going too slowly dumps in too much metal and heat." },
      { art: bead(16, 1, { holes: true }), q: "Little holes, like a sponge.", a: ["Porosity: no shielding, wind or dirty metal", "Moved too slowly", "Too much voltage"], why: "Air or dirt got into the melted metal. Check the gas, block the wind and clean to bright metal." },
      { art: bead(16, 1, { burn: true }), q: "A hole melted right through thin metal.", a: ["Burn-through: too hot or too slow", "Not enough heat", "The gas was on too low"], why: "Turn the heat down, move faster, or use short welds with time to cool." },
      { art: bead(15, 1, { spatter: true }), q: "The bead is fine, but tiny metal balls are stuck all over.", a: ["Spatter: check settings, distance and clean metal", "Porosity", "Perfect weld"], why: "Hold the gun closer, check the voltage and wire speed, and clean the metal and the work clamp spot." },
      { art: bead(20, 1, { uneven: true }), q: "Fat, thin, fat, thin.", a: ["Uneven travel speed", "Wrong wire size", "Too much gas"], why: "Brace your arm, get comfortable, and practice the move with the trigger off first." }
    ]
  }));

  // practice bead
  SS.add("wd-bead", SS.custom({
    title: "Run a practice bead", kind: "Skill simulation", intro: "Hold the torch button and keep a steady speed along the joint. Drag along the plate with a finger or mouse, or hold the right arrow key.",
    note: "Real welding also needs the right angle, distance and settings, and a counselor beside you.",
    mount: function (body, api) {
      var W = 480, x0 = 40, x1 = 440, pts, x, last, going, fb = SS.feedback(), art = SS.svg(""), gauge = h("p.pl-big", "Ready"), target = 62;
      function reset() { pts = []; x = x0; going = false; last = 0; gauge.textContent = "Ready"; draw(); }
      function width(v) { return SS.clamp(target / Math.max(v, 12) * 13, 4, 30); }
      function draw() {
        var s = '<svg viewBox="0 0 480 180"><rect width="480" height="180" fill="#3B444C"/><rect x="24" y="36" width="432" height="52" fill="#A3ACB3"/><rect x="24" y="92" width="432" height="52" fill="#98A1A8"/><path d="M24 90h432" stroke="#2B3137" stroke-width="3"/>';
        pts.forEach(function (p, i) { if (i % 2 === 0) s += '<ellipse cx="' + p[0] + '" cy="90" rx="8" ry="' + width(p[1]) + '" fill="#C9D0D6" stroke="#5C656D" stroke-width="1.5"/>'; });
        if (going) s += '<circle cx="' + x + '" cy="90" r="26" fill="#BFE3FF" opacity=".55"/><circle cx="' + x + '" cy="90" r="10" fill="#fff"/><g stroke="#FFD66B" stroke-width="2.5"><path d="M' + x + " 90l-18-24M" + x + " 90l22-20M" + x + " 90l26 14M" + x + ' 90l-12 28"/></g>';
        art.innerHTML = s + '<path d="M' + (x - 4) + ' 78L' + (x - 34) + ' 10" stroke="#111" stroke-width="13" stroke-linecap="round"/><path d="M' + (x - 2) + " 82L" + (x - 9) + ' 66" stroke="#C8733A" stroke-width="9"/></svg>';
      }
      function step(nx, now) {
        if (!going) return; nx = SS.clamp(nx, x0, x1); if (nx <= x) { return; } var dt = Math.max(1, now - last) / 1000, v = (nx - x) / dt;
        var pv = pts.length ? pts[pts.length - 1][1] : v, sm = pv * .7 + v * .3; for (var k = x; k < nx; k += 4) pts.push([k, sm]); x = nx; last = now;
        gauge.textContent = sm < target * .65 ? "Too slow" : sm > target * 1.5 ? "Too fast" : "Good speed"; draw(); if (x >= x1) done();
      }
      function done() {
        going = false; draw(); var g = pts.filter(function (p) { return p[1] >= target * .65 && p[1] <= target * 1.5; }).length, pct = Math.round(g / pts.length * 100), fast = pts.filter(function (p) { return p[1] > target * 1.5; }).length > pts.length / 3;
        pad.hidden = true; api.finish(pct, 100, "<p><strong>" + pct + "%</strong> of your bead was at a good speed. " + (pct >= 90 ? "Even ripples all the way." : fast ? "The thin spots are where you rushed." : "The fat spots are where you slowed down.") + "</p>", pct >= 90 ? "Smooth bead!" : pct >= 65 ? "Not bad. Try for a steadier hand." : "Everyone’s first bead looks like that.", true);
      }
      art.style.touchAction = "none"; art.style.cursor = "crosshair";
      function px(e) { var r = art.getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; }
      art.addEventListener("pointerdown", function (e) {
        if (x >= x1) return; if (Math.abs(px(e) - x) > 60) { fb.say(null, "Start at the torch."); return; } e.preventDefault(); going = true; last = performance.now(); fb.reset(); draw();
        function mv(ev) { step(px(ev), performance.now()); }
        function up() { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (x < x1) { going = false; draw(); fb.say(null, "You let go. Start again from the torch."); } }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
      var kt = null; function kstart() { if (kt || x >= x1) return; going = true; last = performance.now(); var sp = 20, kp = last; kt = setInterval(function () { if (!document.contains(art)) { kstop(); return; } var now = performance.now(), dt = Math.min(0.25, (now - kp) / 1000); kp = now; sp = Math.min(target, sp + 6); step(x + sp * dt, now); }, 50); } /* moves by the time that really passed, so a slow or busy device still lays a steady bead */
      function kstop() { clearInterval(kt); kt = null; if (x < x1 && x > x0) { going = false; draw(); } }
      var pad = h("p.pl-actions", (function () { var b = SS.btn("Hold to move", function () {}); b.style.touchAction = "none"; b.addEventListener("pointerdown", function (e) { e.preventDefault(); kstart(); window.addEventListener("pointerup", kstop, { once: true }); }); b.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter" || e.key === "ArrowRight") && !e.repeat) { e.preventDefault(); kstart(); } }); b.addEventListener("keyup", kstop); b.addEventListener("blur", kstop); return b; })(), SS.btn("New plate", reset, "btn-outline"));
      body.appendChild(h("p.pl-how", "Holding the button or the right arrow key moves the torch at a steady welding speed. Dragging is the harder way: you set the speed with your own hand.")); body.appendChild(art); body.appendChild(gauge); body.appendChild(pad); body.appendChild(fb); reset();
      api._t = function () { going = true; last = 0; for (var i = 1; i <= 100; i++) step(x0 + i * 4, i * 4 / target * 1000); };
    },
    selftest: function (host, assert, api) { api._t(); assert(host.querySelector(".pl-end") && SS.best("wd-bead") === 3, "steady bead gets three stars"); }
  }));

  SS.add("wd-gear", SS.sort({
    title: "Gear up", intro: "You’re dressing for the welding booth. Wear it or leave it?", take: 10, bins: [{ id: "y", label: "Wear it" }, { id: "n", label: "Leave it" }],
    cards: [
      c("Welding helmet with the right shade", "y", "Usually shade 10 to 13 for arc welding, depending on the current."), c("Safety glasses under the helmet", "y", "They protect you when the helmet is up and you chip slag."), c("Polyester sports shirt", "n", "It melts onto skin."), c("Leather welding gloves", "y", "Dry and with no holes."), c("Sunglasses instead of a helmet", "n", "Nowhere near dark enough. You’d get arc eye."),
      c("Flame-resistant or heavy cotton jacket, buttoned up", "y", "Sparks love open collars."), c("Pants with rolled cuffs", "n", "Cuffs catch sparks."), c("Leather boots under your pant legs", "y", "Sparks roll off instead of in."), c("Lighter in your pocket", "n", "A spark can set it off."), c("Running shoes with mesh tops", "n", "Sparks burn right through mesh."), c("Earplugs for grinding", "y", "They keep sparks out, too."), c("Oily shop gloves", "n", "Oil burns.")
    ]
  }));

  SS.add("wd-setup", SS.sequence({
    title: "Set up the MIG welder", intro: "Put the setup in a safe order.",
    steps: [
      { t: "Clear anything that burns from 35 feet around and find the extinguisher.", why: "If something can’t be moved, cover it with fire blankets." }, { t: "Chain the gas cylinder upright and attach the regulator.", why: "A falling cylinder can snap its valve and take off like a rocket." }, { t: "Open the cylinder valve slowly and set the gas flow.", why: "Stand to the side, not in front of the gauges." },
      { t: "Load the wire and feed it through the gun.", why: "Keep the gun pointed away from everyone." }, { t: "Clean a spot of bare metal and attach the work clamp.", why: "Paint and rust block the current." }, { t: "Set voltage and wire speed from the chart in the door.", why: "Match the metal’s thickness." }, { t: "Have your counselor inspect it, then lower your helmet and weld.", why: "Call out “Cover!” so people nearby look away." }
    ]
  }));

  function jt(s) { return '<svg viewBox="0 0 120 70" width="120" height="70"><rect width="120" height="70" rx="6" fill="#EEF3F8"/><g fill="#8E969C" stroke="#223" stroke-width="2">' + s + "</g></svg>"; }
  SS.add("wd-joints", SS.match({
    title: "Joints and terms", intro: "Match the picture or word to its meaning.", left: "Look for", right: "Meaning", take: 6,
    pairs: [
      [jt('<rect x="8" y="28" width="48" height="14"/><rect x="64" y="28" width="48" height="14"/><path d="M52 28q8-10 16 0v14q-8 8-16 0z" fill="#E9A23B"/>'), "Butt joint", "Edge to edge, in the same plane."],
      [jt('<rect x="16" y="48" width="88" height="12"/><rect x="54" y="8" width="12" height="40"/><path d="M42 48h12V36zM78 48H66V36z" fill="#E9A23B"/>'), "T joint", "One plate stands on the other, with a fillet weld on each side."],
      [jt('<rect x="8" y="38" width="66" height="12"/><rect x="46" y="26" width="66" height="12"/><path d="M34 38h12V26z" fill="#E9A23B"/><path d="M74 38v12l12-12z" fill="#E9A23B"/>'), "Lap joint", "One plate overlaps the other."],
      ["Slag", "Glassy crust you chip off a stick weld", "It protected the metal while it cooled."], ["Tack weld", "A tiny weld that holds parts in place", "Tack, check the fit, then weld."], ["Fillet weld", "A triangle-shaped weld in a corner", "Aim at about 45°."], ["Electrode", "Carries current to the arc", "In stick and MIG it melts and becomes filler."], ["Shielding gas", "Keeps air off the melted metal", "Wind can blow it away."]
    ]
  }));
})();
