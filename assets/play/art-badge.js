/* Activities for the Art guide. Elements, principles, color mixing and media follow the Art pamphlet (2025 printing);
   see tools/badges/art.txt. */
(function () {
  "use strict";
  var h = SS.h;

  // ---------- elements ----------
  function tile(body) { return '<svg viewBox="0 0 160 90" width="160" height="90"><rect width="160" height="90" rx="6" fill="#FBF8F1"/>' + body + "</svg>"; }
  var EL = {
    line: '<path d="M14 24L40 10L66 30L92 8L118 28L146 12" fill="none" stroke="#1B1F1D" stroke-width="3"/><path d="M14 56Q50 30 80 56T146 56" fill="none" stroke="#1B1F1D" stroke-width="5"/><path d="M14 78H146" stroke="#1B1F1D" stroke-width="1.5"/>',
    value: [0, 1, 2, 3, 4, 5, 6].map(function (i) { var v = Math.round(245 - i * 36); return '<rect x="' + (10 + i * 20.5) + '" y="25" width="20" height="40" fill="rgb(' + v + "," + v + "," + v + ')" stroke="#1B1F1D" stroke-width=".5"/>'; }).join(""),
    shape: '<rect x="14" y="22" width="40" height="40" fill="#3A8FD0"/><path d="M80 62L100 22L120 62Z" fill="#E8743B"/><path d="M128 40Q132 18 146 30Q156 48 140 62Q122 66 128 40Z" fill="#2F7D5B"/>',
    form: '<defs><radialGradient id="arfs" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#F7D9B4"/><stop offset="1" stop-color="#9A5A2A"/></radialGradient></defs><circle cx="46" cy="46" r="28" fill="url(#arfs)"/><path d="M96 34L118 22L146 34L124 46Z" fill="#C9D2DA"/><path d="M96 34V66L124 78V46Z" fill="#7F8C96"/><path d="M124 46V78L146 66V34Z" fill="#4A535C"/>',
    space: '<rect x="40" y="8" width="80" height="74" fill="#1B1F1D"/><path d="M40 8h22q-12 16 0 26q10 10 -2 22q-12 14 2 26H40zM120 8H98q12 16 0 26q-10 10 2 22q12 14 -2 26h22z" fill="#FBF8F1"/>',
    color: [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3, b = a + Math.PI / 3; return '<path d="M80 45L' + (80 + 36 * Math.cos(a)).toFixed(1) + " " + (45 + 36 * Math.sin(a)).toFixed(1) + "A36 36 0 0 1 " + (80 + 36 * Math.cos(b)).toFixed(1) + " " + (45 + 36 * Math.sin(b)).toFixed(1) + 'Z" fill="' + ["#E43B2E", "#F07D24", "#F5CF2B", "#3E9E4A", "#2D63B8", "#7B4BA6"][i] + '"/>'; }).join(""),
    texture: (function () { var s = '<rect x="10" y="10" width="140" height="70" rx="4" fill="#8C6A48"/>'; for (var i = 0; i < 14; i++) s += '<path d="M' + (16 + i * 10) + ' 12q' + (i % 2 ? 6 : -6) + " 20 0 34t0 32" + '" fill="none" stroke="#5E4128" stroke-width="2.5"/>'; return s; })()
  };
  SS.add("ar-elements", SS.match({
    title: "Name the element", intro: "Each little picture shows off one element of art. Match it to its name.", left: "Picture", right: "Element", take: 7,
    pairs: [
      [tile(EL.line), "Line", "Zigzag, curved, thick and thin. Lines lead the eye and can feel calm or busy."],
      [tile(EL.value), "Value", "Light to dark, in steps. Shading with value makes flat drawings look round."],
      [tile(EL.shape), "Shape", "Flat areas: two geometric shapes and one free-form one."],
      [tile(EL.form), "Form", "A sphere and a cube that look solid, because light and dark show their depth."],
      [tile(EL.space), "Space", "Look at the white: the negative space makes two faces around the black shape."],
      [tile(EL.color), "Color", "The color wheel: primaries, with the secondaries between them."],
      [tile(EL.texture), "Texture", "It looks like rough bark you could feel with your fingers."]
    ]
  }));

  // ---------- color mixing ----------
  // Only the paints that come in a basic set: the three primaries, white and black. Drag a blob of paint onto the
  // palette, then stir with a finger or the mouse until the dabs blend. Every color has to be mixed from these five.
  var PAINT = { red: "#E43B2E", yellow: "#F5CF2B", blue: "#2D63B8", white: "#FFFFFF", black: "#1B1F1D" };
  var NAME = { red: "Red", yellow: "Yellow", blue: "Blue", white: "White", black: "Black" };
  var WELLS = ["red", "yellow", "blue", "white", "black"], MAXDABS = 8;
  // red-yellow-blue to screen color, by blending the corners of the color cube (after Gossett and Chen)
  var CUBE = [[1, 1, 1], [1, 0, 0], [1, 1, 0], [1, 0.5, 0], [0.163, 0.373, 0.6], [0.5, 0, 0.5], [0, 0.66, 0.2], [0.2, 0.094, 0]];
  function hex(c) { return "#" + c.map(function (v) { var x = Math.max(0, Math.min(255, Math.round(v * 255))); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function lerp(a, b, f) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * f; }); }
  function colorOf(m) {
    var c = m.red + m.yellow + m.blue, w = m.white, k = m.black, t = c + w + k;
    if (!t) return null;
    var out;
    if (c) {
      var top = Math.max(m.red, m.yellow, m.blue), r = m.red / top, y = m.yellow / top, b = m.blue / top;
      out = [0, 1, 2].map(function (i) {
        function at(R, Y, B) { return CUBE[(R ? 1 : 0) + (Y ? 2 : 0) + (B ? 4 : 0)][i]; }
        var x00 = at(0, 0, 0) * (1 - r) + at(1, 0, 0) * r, x10 = at(0, 1, 0) * (1 - r) + at(1, 1, 0) * r,
          x01 = at(0, 0, 1) * (1 - r) + at(1, 0, 1) * r, x11 = at(0, 1, 1) * (1 - r) + at(1, 1, 1) * r;
        return (x00 * (1 - y) + x10 * y) * (1 - b) + (x01 * (1 - y) + x11 * y) * b;
      });
    } else out = k && !w ? [0.11, 0.12, 0.11] : [1, 1, 1];
    if (c && w) out = lerp(out, [1, 1, 1], 0.8 * w / (c + w));
    if (k && (c || w)) out = lerp(out, [0.11, 0.12, 0.11], 0.75 * k / t);
    return hex(out);
  }
  // What a mix is called, and what kind of mix it is: [name, kind]
  function nameOf(m) {
    var hues = ["red", "yellow", "blue"].filter(function (k) { return m[k] > 0; }), c = m.red + m.yellow + m.blue, w = m.white, k = m.black;
    if (!c) return !w && !k ? null : w && k ? ["gray", "gray"] : w ? ["white", "base"] : ["black", "base"];
    var hue, kind;
    if (hues.length === 3) {
      var low = Math.min(m.red, m.yellow, m.blue) / c;
      hue = low >= 0.2 ? "brown" : "muddy brown"; kind = "neutral";
    } else if (hues.length === 1) { hue = hues[0]; kind = "primary"; }
    else {
      var a = hues[0], b = hues[1], big = m[a] >= m[b] ? a : b, small = big === a ? b : a, share = m[big] / c;
      var SEC = { "red+yellow": "orange", "blue+yellow": "green", "blue+red": "violet" }[hues.slice().sort().join("+")];
      if (share <= 0.6) { hue = SEC; kind = "secondary"; }
      else if (share < 0.8) { hue = big + "-" + SEC; kind = "tertiary"; }
      else { hue = big + " with a touch of " + small; kind = "nearly " + big; }
    }
    if (w && k) return ["a dull " + hue, "tone"];
    if (w) return [hue === "red" ? "pink (a tint of red)" : "a tint of " + hue, "tint"];
    if (k) return [hue === "blue" ? "navy (a shade of blue)" : "a shade of " + hue, "shade"];
    return [hue, kind];
  }
  function blank() { return { red: 0, yellow: 0, blue: 0, white: 0, black: 0 }; }
  function only(m, keys) { return Object.keys(m).every(function (k) { return keys.indexOf(k) >= 0 || m[k] === 0; }); }
  var GOALS = [
    { head: "Mix green for the pine trees", ok: function (m) { return nameOf(m)[0] === "green"; },
      hint: "Green is a secondary color: two primaries, about the same amount of each.", why: "Blue and yellow are primaries; mixed, they make the secondary color green." },
    { head: "Mix violet for the sunset clouds", ok: function (m) { return nameOf(m)[0] === "violet"; },
      hint: "Violet is the secondary between red and blue on the color wheel.", why: "Red and blue make violet, the third secondary." },
    { head: "Mix red-orange for the campfire flames", ok: function (m) { return nameOf(m)[0] === "red-orange"; },
      hint: "Red-orange is a tertiary: mix orange first, then stir in more red. About two dabs of red to one of yellow.", why: "A primary plus the secondary next to it makes a tertiary: orange plus more red." },
    { head: "Make pink for a flower", ok: function (m) { return only(m, ["red", "white"]) && m.red > 0 && m.white > 0; },
      hint: "Pink is a tint. A tint is a color with white added.", why: "Pink is a tint: red with white added." },
    { head: "Make navy for a night sky", ok: function (m) { return only(m, ["blue", "black"]) && m.blue > 0 && m.black > 0; },
      hint: "Navy is a shade. A shade is a color with black added.", why: "Navy is a shade: blue with black added." },
    { head: "Make brown for the tree bark, without black or white", ok: function (m) { return nameOf(m)[0] === "brown" && !m.white && !m.black; },
      hint: "Mixing a color with its complement, the color across the wheel, dulls it toward brown. Orange and blue are complements.", why: "All three primaries together are the same as a color plus its complement, like orange plus blue, so they dull each other to brown." }
  ];
  function swatch(col, w) { return '<svg viewBox="0 0 120 70" width="' + (w || 120) + '" role="img" aria-label="A blob of paint"><path d="M14 36Q10 12 40 10Q70 4 98 14Q116 24 106 46Q96 64 60 62Q20 64 14 36Z" fill="' + col + '" stroke="#4A535C" stroke-width="2"/></svg>'; }
  var WELL_X = [40, 100, 160, 220, 280], MIX_C = [160, 152], MIX_R = [112, 62];
  SS.add("ar-color", SS.custom({
    title: "Mix the paint", kind: "Try it",
    intro: "Six colors for a camp painting, from just five paints: red, yellow, blue, white and black. Drag paint onto the palette, then stir it with your finger or mouse until it blends.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback(), me = this;
      body.appendChild(stage); body.appendChild(fb);
      var mixed, loose, stir, tries, svg, readout, useBtn, drag = null, stirring = false, last = null, NS = "http://www.w3.org/2000/svg";
      function all() { var m = blank(); for (var k in m) m[k] = mixed[k] + loose.reduce(function (a, d) { return a + (d.k === k ? 1 : 0); }, 0); return m; }
      function count() { var m = all(); return m.red + m.yellow + m.blue + m.white + m.black; }
      function pt(e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 320 / (r.width || 320), (e.clientY - r.top) * 240 / (r.height || 240)]; }
      function inMix(p) { var dx = (p[0] - MIX_C[0]) / MIX_R[0], dy = (p[1] - MIX_C[1]) / MIX_R[1]; return dx * dx + dy * dy <= 1; }
      function draw() {
        var s = '<rect width="320" height="240" rx="12" fill="#F4F6F8"/>';
        s += '<path d="M48 110Q40 84 76 82Q130 74 200 78Q290 82 296 140Q300 204 200 214Q110 222 60 196Q22 170 48 110Z" fill="#D9B98A" stroke="#8C6A48" stroke-width="2"/><ellipse cx="58" cy="152" rx="9" ry="8" fill="#F4F6F8" stroke="#8C6A48" stroke-width="1.5"/>';
        s += '<ellipse cx="' + MIX_C[0] + '" cy="' + MIX_C[1] + '" rx="' + (MIX_R[0] - 24) + '" ry="' + (MIX_R[1] - 14) + '" fill="#FBF8F1" stroke="#C9B08A" stroke-dasharray="4 4"/>';
        WELLS.forEach(function (k, i) {
          s += '<g class="ar-well" data-well="' + k + '" tabindex="0" role="button" aria-label="Add a dab of ' + k + '" style="cursor:grab"><circle cx="' + WELL_X[i] + '" cy="30" r="19" fill="' + PAINT[k] + '" stroke="#4A535C" stroke-width="2"/><text x="' + WELL_X[i] + '" y="64" text-anchor="middle" font-size="12" fill="#2B3238">' + NAME[k] + "</text></g>";
        });
        var before = colorOf(mixed), after = colorOf(all()), nm = mixed.red + mixed.yellow + mixed.blue + mixed.white + mixed.black;
        if (before || (after && stir > 0)) {
          var col = before && after && stir > 0 ? hex(lerp(rgb(before), rgb(after), stir)) : (before || after);
          var rr = 22 + 4 * Math.min(nm + loose.length * stir, MAXDABS);
          s += '<path d="M' + (MIX_C[0] - rr) + " " + MIX_C[1] + "q0 -" + (rr * 0.7) + " " + rr + " -" + (rr * 0.72) + "q" + rr + " 0 " + rr + " " + (rr * 0.7) + "q0 " + (rr * 0.66) + " -" + rr + " " + (rr * 0.7) + "q-" + rr + " 0 -" + rr + " -" + (rr * 0.68) + 'z" fill="' + col + '" stroke="#4A535C" stroke-width="1.5"/>';
          if (stir > 0 && stir < 1) loose.forEach(function (d, j) {
            // streaks of each new paint swirling through the puddle, fading as it blends
            for (var i = 0; i < 3; i++) { var a = stir * 9 + j * 2.1 + i * 2.09, rx = rr * (0.35 + 0.18 * i), x0 = MIX_C[0] + Math.cos(a) * rx, y0 = MIX_C[1] + Math.sin(a) * rx * 0.6, x1 = MIX_C[0] + Math.cos(a + 1.4) * rx, y1 = MIX_C[1] + Math.sin(a + 1.4) * rx * 0.6;
              s += '<path d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + "A" + rx.toFixed(1) + " " + (rx * 0.6).toFixed(1) + " 0 0 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + '" fill="none" stroke="' + PAINT[d.k] + '" stroke-width="' + (5 - 3 * stir).toFixed(1) + '" stroke-linecap="round" opacity="' + (0.9 * (1 - stir)).toFixed(2) + '"/>'; }
          });
        }
        loose.forEach(function (d) {
          var x = d.x + (MIX_C[0] - d.x) * stir, y = d.y + (MIX_C[1] - d.y) * stir;
          s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (13 - 6 * stir).toFixed(1) + '" fill="' + PAINT[d.k] + '" stroke="#4A535C" stroke-width="1.5" opacity="' + (1 - stir).toFixed(2) + '"/>';
        });
        if (drag && drag.p) s += '<circle cx="' + drag.p[0] + '" cy="' + drag.p[1] + '" r="14" fill="' + PAINT[drag.k] + '" stroke="#4A535C" stroke-width="2" opacity=".9" pointer-events="none"/>';
        if (!count()) s += '<text x="160" y="157" text-anchor="middle" font-size="13" fill="#8C6A48">Drag paint here</text>';
        else if (loose.length && (nm || loose.length > 1)) s += '<text x="160" y="226" text-anchor="middle" font-size="13" fill="#4A535C">' + (stir > 0 ? "Keep stirring…" : "Now stir: drag around on the palette") + "</text>";
        svg.innerHTML = s;
        var m = all(), nmx = nameOf(m);
        readout.innerHTML = !count() ? "" : loose.length && (nm || loose.length > 1) ? "Not mixed yet" : "You have: <strong>" + nmx[0] + "</strong>";
        useBtn.disabled = !count() || (loose.length > 0 && (nm > 0 || loose.length > 1));
      }
      function rgb(hx) { var v = parseInt(hx.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]; }
      function addDab(k, p) {
        if (count() >= MAXDABS) { fb.say(false, "The palette is full. Wipe it and start again."); return; }
        fb.reset();
        var a = Math.random() * Math.PI * 2, q = p && inMix(p) ? p : [MIX_C[0] + Math.cos(a) * 60, MIX_C[1] + Math.sin(a) * 28];
        if (!mixed.red && !mixed.yellow && !mixed.blue && !mixed.white && !mixed.black && !loose.length) { mixed[k]++; }
        else { if (stir > 0) settle(); loose.push({ k: k, x: q[0], y: q[1] }); }
        draw();
      }
      function settle() { if (stir >= 1) { loose.forEach(function (d) { mixed[d.k]++; }); loose = []; stir = 0; } }
      function stirBy(d) { if (!loose.length) return; stir = Math.min(1, stir + d); if (stir > 0.85) stir = 1; if (stir >= 1) settle(); draw(); }
      me.addDab = addDab; me.stirBy = stirBy;
      function round() {
        SS.clear(stage); fb.reset();
        if (n === GOALS.length) { api.finish(score, GOALS.length, "<p>From five paints you mixed six colors. Primaries make secondaries, a primary and its neighbor make a tertiary, white makes tints, black makes shades, and complements dull each other toward brown.</p>"); return; }
        var g = GOALS[n]; tries = 0; mixed = blank(); loose = []; stir = 0;
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + GOALS.length + ": " + g.head));
        svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 320 240"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "A palette with five paints to drag and mix");
        svg.style.cssText = "width:100%;max-width:420px;display:block;margin:0 auto;touch-action:none;user-select:none";
        readout = h("p", { style: "text-align:center;min-height:1.5em", "aria-live": "polite" });
        var row = h("div.pl-choices");
        useBtn = SS.btn("Paint with this color", function () {
          var m = all(); tries++;
          if (g.ok(m)) {
            if (tries === 1) score++;
            fb.say(true, g.why); SS.clear(row);
            var nb = SS.btn(n === GOALS.length - 1 ? "See how you did" : "Next color", function () { n++; round(); }); row.appendChild(nb); nb.focus({ preventScroll: true });
          } else fb.say(false, "That's " + nameOf(m)[0] + ". " + g.hint + " Wipe the palette, or add more paint and stir again.");
        });
        var stirBtn = SS.btn("Can't drag? Stir it", function () { stirBy(1); }), wipe = SS.btn("Wipe the palette", function () { mixed = blank(); loose = []; stir = 0; fb.reset(); draw(); });
        stirBtn.classList.add("btn-outline"); wipe.classList.add("btn-outline");
        row.appendChild(useBtn); row.appendChild(stirBtn); row.appendChild(wipe);
        stage.appendChild(svg); stage.appendChild(readout); stage.appendChild(row);
        svg.addEventListener("pointerdown", function (e) {
          var w = e.target.closest && e.target.closest("[data-well]"), p = pt(e);
          if (w) { drag = { k: w.getAttribute("data-well"), p: p, moved: 0 }; }
          else if (inMix(p)) { stirring = true; last = p; }
          try { svg.setPointerCapture(e.pointerId); } catch (err) {}
          e.preventDefault(); draw();
        });
        svg.addEventListener("pointermove", function (e) {
          var p = pt(e);
          if (drag) { drag.moved += Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]); drag.p = p; draw(); }
          else if (stirring && last) { var d = Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (inMix(p)) stirBy(d / 220); }
        });
        function up(e) {
          if (drag) { var d = drag; drag = null; if (d.moved < 6 || inMix(d.p)) addDab(d.k, d.moved < 6 ? null : d.p); else draw(); }
          stirring = false; last = null;
        }
        svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", function () { drag = null; stirring = false; draw(); });
        svg.addEventListener("keydown", function (e) { var w = e.target.closest && e.target.closest("[data-well]"); if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); addDab(w.getAttribute("data-well")); } });
        draw();
      }
      round();
      api._play = function () {
        var recipe = [["blue", "yellow"], ["red", "blue"], ["red", "yellow", "|", "red"], ["red", "white"], ["blue", "black"], ["red", "yellow", "blue"]];
        recipe.forEach(function (r) {
          r.forEach(function (k) { if (k === "|") stirBy(1); else addDab(k); });
          stirBy(1); useBtn.click(); body.querySelector(".pl-choices .btn").click();
        });
      };
    },
    selftest: function (host, assert, api) {
      function m(o) { var x = blank(); for (var k in o) x[k] = o[k]; return x; }
      assert(nameOf(m({ blue: 1, yellow: 1 }))[0] === "green", "blue and yellow make green");
      assert(nameOf(m({ red: 2, yellow: 1 }))[0] === "red-orange", "two red to one yellow makes red-orange");
      assert(nameOf(m({ red: 1, yellow: 1, blue: 1 }))[0] === "brown", "all three primaries make brown");
      assert(nameOf(m({ red: 1, white: 1 }))[0].indexOf("pink") === 0, "red and white make pink");
      assert(GOALS[0].ok(m({ blue: 1, yellow: 1 })) && !GOALS[0].ok(m({ blue: 1 })), "only a real mix counts as green");
      assert(Object.keys(PAINT).join() === "red,yellow,blue,white,black", "no ready-made secondary paints in the set");
      api._play(); assert(SS.best("ar-color") === 3, "perfect play earns three stars");
    }
  }));

  // ---------- principles ----------
  var PR = {
    rhythm: (function () { var s = ""; for (var i = 0; i < 8; i++) s += '<rect x="' + (12 + i * 18) + '" y="24" width="8" height="54" fill="#8C6A48"/>'; return s + '<path d="M8 40H152M8 60H152" stroke="#8C6A48" stroke-width="4"/>'; })(),
    balance: '<path d="M80 8V84" stroke="#C9D2DA" stroke-dasharray="4 4"/><path d="M80 44Q50 8 22 22Q12 44 40 54Q20 70 46 80Q70 76 80 52Z" fill="#E8743B"/><path d="M80 44Q110 8 138 22Q148 44 120 54Q140 70 114 80Q90 76 80 52Z" fill="#E8743B"/><circle cx="40" cy="32" r="6" fill="#1B1F1D"/><circle cx="120" cy="32" r="6" fill="#1B1F1D"/>',
    proportion: '<path d="M0 82H160" stroke="#7FAE5A" stroke-width="6"/><path d="M40 82V40" stroke="#6E4A2A" stroke-width="10"/><circle cx="40" cy="28" r="26" fill="#2F7D5B"/><path d="M110 82v-12h16v12z" fill="#A0673F"/><path d="M106 70l12 -10l12 10z" fill="#C8453A"/>',
    variety: '<circle cx="24" cy="26" r="12" fill="#E43B2E"/><rect x="50" y="14" width="22" height="22" fill="#2D63B8"/><path d="M96 38l12 -24l12 24z" fill="#F5CF2B"/><path d="M130 24l14 -8v16z" fill="#7B4BA6"/><rect x="18" y="52" width="34" height="14" rx="7" fill="#3E9E4A"/><circle cx="80" cy="62" r="16" fill="#F07D24"/><path d="M110 70q10 -22 30 -6" fill="none" stroke="#1B1F1D" stroke-width="4"/>',
    emphasis: (function () { var s = ""; for (var x = 0; x < 8; x++) for (var y = 0; y < 4; y++) if (!(x === 5 && y === 1)) s += '<circle cx="' + (14 + x * 19) + '" cy="' + (14 + y * 21) + '" r="5" fill="#9AA5AE"/>'; return s + '<circle cx="109" cy="35" r="13" fill="#E43B2E"/>'; })(),
    unity: (function () { var s = ""; for (var i = 0; i < 9; i++) s += '<path d="M' + (16 + i * 15) + " " + (70 - (i % 3) * 18) + 'q8 -20 0 -30q-8 10 0 30z" fill="' + ["#2F7D5B", "#3E9E4A", "#6BB25A"][i % 3] + '"/>'; return s + '<path d="M8 76H152" stroke="#2F7D5B" stroke-width="3"/>'; })()
  };
  SS.add("ar-principles", SS.match({
    title: "Spot the principle", intro: "Each little picture leans on one principle of design. Match it to its name.", left: "Picture", right: "Principle", take: 6,
    pairs: [
      [tile(PR.rhythm), "Rhythm", "The same fence post, repeated at even spaces, moves your eye along."],
      [tile(PR.balance), "Balance", "Symmetrical: one side mirrors the other."],
      [tile(PR.proportion), "Proportion", "The giant tree next to the tiny cabin shows how big the tree really is."],
      [tile(PR.variety), "Variety", "Different shapes, sizes and colors keep it interesting."],
      [tile(PR.emphasis), "Emphasis", "One bigger, brighter dot pulls your eye there first."],
      [tile(PR.unity), "Unity", "Similar leaf shapes in related greens: everything belongs together."]
    ]
  }));

  // ---------- where the eye goes ----------
  var SCENES = [
    { head: "A lone pine on a hill", text: "Where should the tree go so your eye goes right to it?",
      opts: [["Dead center", 80, 45, false, "Centered, it looks stiff, and the picture feels split in half."], ["On a third, left side", 53, 30, true, "On a third line where two cross: the eye goes straight to it, and the picture feels alive."], ["Tucked in the corner", 6, 0, false, "Squeezed into a corner, the tree feels like it's falling out of the picture."]] },
    { head: "Sunset over the lake", text: "The sky is the star tonight. Where should the horizon go?",
      opts: [["Across the middle", 0, 45, false, "A horizon in the middle cuts the picture in two equal halves, and neither wins."], ["On the bottom third", 0, 60, true, "Low horizon, big sky: two thirds of the picture for the sunset."], ["Near the very top", 0, 12, false, "That leaves only a sliver of the sky you wanted to show."]] },
    { head: "A bird flying right", text: "Where should the bird go?",
      opts: [["On the left third, flying into the space", 53, 30, true, "Room in front of a moving subject gives it somewhere to go."], ["On the right third, about to leave", 107, 30, false, "Flying out of the frame makes the picture feel like it's ending."], ["Dead center", 80, 45, false, "Centered works sometimes, but here it wastes the sense of motion."]] }
  ];
  var FOCUS_ID = 0;
  function pine(x, g) {
    // a painted pine: three tiers of branches, a light edge on the sunny side, a trunk and a soft shadow
    var s = '<ellipse cx="' + (x + 3) + '" cy="' + (g + 1) + '" rx="11" ry="2" fill="#3E6B32" opacity=".45"/><path d="M' + x + " " + g + 'v-7" stroke="#6E4A2A" stroke-width="3"/>';
    [[5, 26, 17], [14, 21, 15], [22, 15, 14]].forEach(function (t) {
      var b = g - t[0], w = t[1] / 2, top = b - t[2];
      s += '<path d="M' + (x - w) + " " + b + "Q" + (x - w * 0.4) + " " + (b - 3) + " " + x + " " + top + "Q" + (x + w * 0.4) + " " + (b - 3) + " " + (x + w) + " " + b + 'Q' + x + " " + (b + 2) + " " + (x - w) + " " + b + 'z" fill="#2B5E40"/>';
      s += '<path d="M' + x + " " + top + "Q" + (x + w * 0.45) + " " + (b - 4) + " " + (x + w) + " " + b + "Q" + (x + w * 0.5) + " " + (b + 0.5) + " " + (x + 1) + " " + (b - 1) + 'z" fill="#4A8A5C" opacity=".8"/>';
    });
    return s;
  }
  function cloud(x, y, k) { return '<g fill="#fff" opacity=".75"><ellipse cx="' + x + '" cy="' + y + '" rx="' + 14 * k + '" ry="' + 4 * k + '"/><ellipse cx="' + (x - 5 * k) + '" cy="' + (y - 3 * k) + '" rx="' + 7 * k + '" ry="' + 4 * k + '"/><ellipse cx="' + (x + 4 * k) + '" cy="' + (y - 4 * k) + '" rx="' + 6 * k + '" ry="' + 4.5 * k + '"/></g>'; }
  function focusArt(n, o) {
    var id = "arfc" + (++FOCUS_ID), s = '<svg viewBox="0 0 160 90" role="img" aria-label="A picture to compose"><defs>';
    if (n === 0) {
      s += '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBE6"/><stop offset="1" stop-color="#F4EEDB"/></linearGradient>';
      s += '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86B35A"/><stop offset="1" stop-color="#557F38"/></linearGradient></defs>';
      s += '<rect width="160" height="90" fill="url(#' + id + 's)"/>' + cloud(122, 16, 1) + cloud(30, 22, 0.7);
      s += '<path d="M0 62L18 50L30 55L46 42L62 54L80 47L98 56L118 44L136 53L160 46V70H0z" fill="#A9BCCB" opacity=".8"/>';
      s += '<path d="M0 68Q30 58 60 64Q100 56 160 62V80H0z" fill="#A7C886"/>';
      s += '<path d="M0 90V70Q80 56 160 70V90z" fill="url(#' + id + 'g)"/>';
      for (var i = 0; i < 16; i++) { var gx = 6 + i * 10 + (i % 3) * 2, gt = gx / 160, gy = 70 - 28 * gt * (1 - gt) + 5 + (i % 4) * 4; s += '<path d="M' + gx + " " + gy + "l1 -3l1 3l1 -2" + '" fill="none" stroke="#3E6B32" stroke-width=".7"/>'; }
      if (o) { var t = o[1] / 160; s += pine(o[1], 70 - 28 * t * (1 - t) + 1); }
    }
    if (n === 1) {
      var y = o ? o[2] : 45;
      s += '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34417A"/><stop offset=".55" stop-color="#C9566B"/><stop offset="1" stop-color="#F6A85E"/></linearGradient>';
      s += '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C56A63"/><stop offset=".35" stop-color="#47507F"/><stop offset="1" stop-color="#1F2850"/></linearGradient>';
      s += '<radialGradient id="' + id + 'u"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".35" stop-color="#FFD36B" stop-opacity=".9"/><stop offset="1" stop-color="#F6A85E" stop-opacity="0"/></radialGradient></defs>';
      s += '<rect width="160" height="' + y + '" fill="url(#' + id + 's)"/>';
      s += '<path d="M0 ' + (y * 0.45) + 'q30 -4 60 0q30 3 70 -1" stroke="#F3B6A0" stroke-width="2" fill="none" opacity=".5"/><path d="M20 ' + (y * 0.62) + 'q40 -3 90 1" stroke="#F8C58E" stroke-width="1.5" fill="none" opacity=".5"/>';
      s += '<circle cx="110" cy="' + (y - 4) + '" r="22" fill="url(#' + id + 'u)"/><circle cx="110" cy="' + (y - 4) + '" r="8" fill="#FFF1C2"/>';
      s += '<path d="M0 ' + y + "L0 " + (y - 4) + "Q8 " + (y - 7) + " 16 " + (y - 4) + "L26 " + (y - 3) + "Q34 " + (y - 8) + " 44 " + (y - 3) + "L60 " + (y - 1) + "H160V" + y + 'z" fill="#3A2C4C"/>';
      s += '<rect y="' + y + '" width="160" height="' + (90 - y) + '" fill="url(#' + id + 'w)"/>';
      for (var j = 0; j < 7; j++) { var ry = y + 3 + j * 4, rw = 16 - j * 1.6; if (ry < 89) s += '<path d="M' + (110 - rw / 2 + (j % 2) * 2) + " " + ry + "h" + rw + '" stroke="#FFD98A" stroke-width="1.4" opacity="' + (0.85 - j * 0.1).toFixed(2) + '"/>'; }
      for (j = 0; j < 5; j++) { var wy = y + 6 + j * 7; if (wy < 88) s += '<path d="M' + (12 + j * 23) + " " + wy + "h10" + '" stroke="#8C93B8" stroke-width=".8" opacity=".6"/>'; }
    }
    if (n === 2) {
      s += '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB8DE"/><stop offset="1" stop-color="#E6F2F4"/></linearGradient>';
      s += '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC46A"/><stop offset="1" stop-color="#5E8A3A"/></linearGradient></defs>';
      s += '<rect width="160" height="90" fill="url(#' + id + 's)"/>' + cloud(40, 18, 1.1) + cloud(118, 40, 0.8) + cloud(140, 12, 0.6);
      var tr = ""; for (var k = 0; k < 18; k++) { var tx = k * 9.4, th = 5 + (k * 7) % 6; tr += '<ellipse cx="' + tx + '" cy="' + (77 - th / 2) + '" rx="6" ry="' + (th / 2 + 2) + '"/>'; }
      s += '<g fill="#4F7A55" opacity=".85">' + tr + '</g>';
      s += '<path d="M0 90V78Q40 75 80 78T160 77V90z" fill="url(#' + id + 'g)"/>';
      for (k = 0; k < 9; k++) s += '<circle cx="' + (8 + k * 17) + '" cy="' + (83 + (k % 3) * 2) + '" r="1.1" fill="' + ["#F5CF2B", "#fff", "#E86A8A"][k % 3] + '"/>';
      if (o) {
        var bx = o[1], by = o[2];
        s += '<path d="M' + (bx - 14) + " " + (by - 5) + "Q" + (bx - 7) + " " + (by - 9) + " " + (bx - 1) + " " + (by - 1) + "Q" + (bx + 4) + " " + (by - 10) + " " + (bx + 12) + " " + (by - 7) + "Q" + (bx + 5) + " " + (by - 5) + " " + (bx + 1) + " " + (by + 1) + 'z" fill="#2B3238"/>';
        s += '<ellipse cx="' + (bx + 1) + '" cy="' + (by + 1) + '" rx="7" ry="2.6" fill="#F4F6F8" stroke="#2B3238" stroke-width=".8"/><circle cx="' + (bx + 7) + '" cy="' + by + '" r="2.2" fill="#F4F6F8" stroke="#2B3238" stroke-width=".8"/>';
        s += '<path d="M' + (bx + 9) + " " + by + 'l3.5 .8l-3.5 .8z" fill="#E8743B"/><circle cx="' + (bx + 7.6) + '" cy="' + (by - 0.5) + '" r=".6" fill="#1B1F1D"/><path d="M' + (bx - 6) + " " + (by + 1) + 'l-4 -1.5v3z" fill="#F4F6F8" stroke="#2B3238" stroke-width=".6"/>';
      }
    }
    s += '<path d="M53 0V90M107 0V90M0 30H160M0 60H160" stroke="#fff" stroke-width=".8" stroke-dasharray="3 3" opacity=".75"/>';
    return s + "</svg>";
  }
  SS.add("ar-focus", SS.custom({
    title: "Where does it go?", kind: "Try it", intro: "Three pictures. Try each placement and see how it changes the picture, then pick the one that works. The dotted lines split it into thirds.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === SCENES.length) { api.finish(score, SCENES.length, "<p>Off center, on a third, with room to move: that's emphasis and balance working together. Try it in your own drawings and photos.</p>"); return; }
        var t = SCENES[n], tries = 0, pic = SS.svg(focusArt(n, null)), ch = h("div.pl-choices");
        pic.style.maxWidth = "380px"; pic.style.margin = "0 auto";
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + SCENES.length + ": " + t.head)); stage.appendChild(h("p", t.text)); stage.appendChild(pic); stage.appendChild(ch);
        t.opts.forEach(function (o, k) {
          ch.appendChild(h("button.pl-choice", { type: "button", "data-k": "o" + k, onclick: function () {
            tries++; pic.innerHTML = focusArt(n, o);
            if (o[3]) { if (tries === 1) score++; fb.say(true, o[4]); SS.clear(ch); var nb = SS.btn(n === SCENES.length - 1 ? "See how you did" : "Next picture", function () { n++; round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true }); }
            else fb.say(false, o[4] + " Try another spot.");
          } }, o[0]));
        });
      }
      round();
      api._play = function () { for (var i = 0; i < SCENES.length; i++) { var k = SCENES[i].opts.map(function (o) { return o[3]; }).indexOf(true); body.querySelector('[data-k="o' + k + '"]').click(); body.querySelector(".pl-choices .btn").click(); } };
    },
    selftest: function (host, assert, api) { api._play(); assert(SS.best("ar-focus") === 3, "perfect play earns three stars"); }
  }));

  // ---------- media ----------
  SS.add("ar-media", SS.match({
    title: "Which medium?", intro: "Match each tip to the medium it's about.", left: "Tip", right: "Medium", take: 7,
    pairs: [
      ["Can't be erased, so sketch lightly in pencil first", "Pen and ink", "Dip pens make thick and thin lines as you press harder or softer."],
      ["See-through: work light to dark and save the white paper for highlights", "Watercolor", "Colors also dry lighter than they look wet."],
      ["Grades from hard and light to soft and dark", "Pencil", "H for hard, B for black. HB sits in the middle."],
      ["Sticks of pure color you blend with a finger, then fix with spray outdoors", "Pastels", "Fixative fumes are strong, so spray with lots of fresh air."],
      ["Dries so slowly you can keep changing it for days", "Oil paints", "Brushes clean up with solvent, used with good airflow."],
      ["Dries fast and hard, and cleans up with water while wet", "Acrylics", "Wash brushes before the paint dries on them."],
      ["Smudgy and dark; a kneaded eraser lifts out highlights", "Charcoal", "Great for big, dramatic darks."],
      ["Layers let you try things without ruining what's there", "Computer drawing", "A stylus makes it feel like a pencil."]
    ]
  }));
})();
