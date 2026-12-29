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
  var PAINT = { red: "#E43B2E", yellow: "#F5CF2B", blue: "#2D63B8", white: "#FFFFFF", black: "#1B1F1D", orange: "#F07D24", green: "#3E9E4A", violet: "#7B4BA6" };
  var NAME = { red: "Red", yellow: "Yellow", blue: "Blue", white: "White", black: "Black", orange: "Orange", green: "Green", violet: "Violet" };
  // what two paints make: [name, color, kind]
  var MIX = {
    "red+yellow": ["orange", "#F07D24", "secondary"], "blue+yellow": ["green", "#3E9E4A", "secondary"], "blue+red": ["violet", "#7B4BA6", "secondary"],
    "orange+red": ["red-orange", "#EA5B28", "tertiary"], "orange+yellow": ["yellow-orange", "#F4A72A", "tertiary"], "green+yellow": ["yellow-green", "#9BC23C", "tertiary"],
    "blue+green": ["blue-green", "#2E8A86", "tertiary"], "blue+violet": ["blue-violet", "#5050AE", "tertiary"], "red+violet": ["red-violet", "#B23A6E", "tertiary"],
    "green+red": ["a dull brown", "#7A5A3A", "neutral"], "blue+orange": ["a dull gray-brown", "#7A6A5E", "neutral"], "violet+yellow": ["a dull brown", "#8A7350", "neutral"],
    "black+white": ["gray", "#8C949C", "neutral"]
  };
  function mix(a, b) {
    if (a === b) return [a, PAINT[a], "same"];
    var k = [a, b].sort().join("+");
    if (MIX[k]) return MIX[k];
    if (a === "white" || b === "white") { var c = a === "white" ? b : a; return ["a tint of " + c, tintOf(PAINT[c], 0.55), "tint"]; }
    if (a === "black" || b === "black") { c = a === "black" ? b : a; return ["a shade of " + c, tintOf(PAINT[c], -0.5), "shade"]; }
    return ["a muddy brown", "#6E5A44", "mud"];
  }
  function tintOf(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(v) { return Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)); }
    return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
  }
  var GOALS = [
    { want: "green", head: "Mix green for the pine trees", why: "Blue and yellow are primaries; mixed, they make the secondary color green." },
    { want: "violet", head: "Mix violet for the sunset clouds", why: "Red and blue make violet, the third secondary." },
    { want: "red-orange", head: "Mix red-orange for the campfire", why: "A primary plus the secondary next to it on the wheel makes a tertiary: red plus orange." },
    { want: "a tint of red", head: "Make pink for a flower", why: "Pink is a tint: red with white added." },
    { want: "a shade of blue", head: "Make navy for a night sky", why: "Navy is a shade: blue with black added." },
    { want: "neutral", head: "Make a dull brown for tree bark, from two colors that aren't black or white", why: "Complements, straight across the wheel, gray each other out: red and green, blue and orange, or yellow and violet." }
  ];
  function swatch(col, w) { return '<svg viewBox="0 0 120 70" width="' + (w || 120) + '" role="img" aria-label="A blob of paint"><path d="M14 36Q10 12 40 10Q70 4 98 14Q116 24 106 46Q96 64 60 62Q20 64 14 36Z" fill="' + col + '" stroke="#4A535C" stroke-width="2"/></svg>'; }
  SS.add("ar-color", SS.custom({
    title: "Mix the paint", kind: "Try it", intro: "Six colors for a camp painting. Pick two paints to mix, and see what you get.",
    mount: function (body, api) {
      var n = 0, score = 0, stage = h("div"), fb = SS.feedback();
      body.appendChild(stage); body.appendChild(fb);
      function round() {
        SS.clear(stage); fb.reset();
        if (n === GOALS.length) { api.finish(score, GOALS.length, "<p>Primaries make secondaries, a primary and its neighbor make a tertiary, white makes tints, black makes shades, and complements dull each other down. Try it with real paint.</p>"); return; }
        var g = GOALS[n], first = null, tries = 0, res = h("div", { style: "text-align:center;min-height:90px" }), q = h("p.pl-q"), ch = h("div.pl-choices");
        stage.appendChild(h("p.pl-nodeh", (n + 1) + " of " + GOALS.length + ": " + g.head));
        stage.appendChild(res); stage.appendChild(q); stage.appendChild(ch);
        function pick() {
          q.textContent = first ? "Mix " + NAME[first].toLowerCase() + " with:" : "First paint:";
          SS.clear(ch);
          Object.keys(PAINT).forEach(function (k) {
            ch.appendChild(h("button.pl-choice", { type: "button", "data-k": k, style: "border-left:14px solid " + PAINT[k], onclick: function () {
              if (!first) { first = k; res.innerHTML = swatch(PAINT[k], 90); pick(); return; }
              tries++;
              var m = mix(first, k), ok = m[2] !== "same" && (g.want === "neutral" ? m[2] === "neutral" && m[0] !== "gray" : m[0] === g.want);
              res.innerHTML = swatch(m[1]) + "<p>" + NAME[first] + " + " + NAME[k].toLowerCase() + " = <strong>" + m[0] + "</strong></p>";
              first = null;
              if (ok) {
                if (tries === 1) score++;
                fb.say(true, g.why); SS.clear(ch); q.textContent = "";
                var nb = SS.btn(n === GOALS.length - 1 ? "See how you did" : "Next color", function () { n++; round(); }); ch.appendChild(nb); nb.focus({ preventScroll: true });
              } else { fb.say(false, m[2] === "same" ? "That's the same paint twice, so nothing got mixed. Make it from two different paints." : "That's not it yet. " + (m[2] === "mud" ? "Mixing two secondaries turns muddy." : "") + " Try again."); pick(); }
            } }, NAME[k]));
          });
        }
        pick();
      }
      round();
      api._play = function () {
        var ans = [["blue", "yellow"], ["red", "blue"], ["red", "orange"], ["red", "white"], ["blue", "black"], ["red", "green"]];
        for (var i = 0; i < ans.length; i++) { body.querySelector('[data-k="' + ans[i][0] + '"]').click(); body.querySelector('[data-k="' + ans[i][1] + '"]').click(); body.querySelector(".pl-choices .btn").click(); }
      };
    },
    selftest: function (host, assert, api) {
      assert(mix("yellow", "blue")[0] === "green", "blue and yellow make green");
      assert(mix("orange", "green")[2] === "mud", "two secondaries make mud");
      var d = document.createElement("div"); SS.games["ar-color"].mount(d, { finish: function () {} });
      d.querySelector('[data-k="green"]').click(); d.querySelector('[data-k="green"]').click();
      assert(!d.querySelector(".pl-choices .btn"), "green plus green does not count as mixing green");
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
    { head: "A lone pine on a hill", text: "Where should the tree go so it's the strong focal point, not stiff and centered?",
      opts: [["Dead center", 80, 45, false, "Centered, it looks stiff, and the picture feels split in half."], ["On a third, left side", 53, 30, true, "On a third line where two cross: the eye goes straight to it, and the picture feels alive."], ["Tucked in the corner", 14, 80, false, "Squeezed into a corner, the tree feels like it's falling out of the picture."]] },
    { head: "Sunset over the lake", text: "The sky is the star tonight. Where should the horizon go?",
      opts: [["Across the middle", 0, 45, false, "A horizon in the middle cuts the picture in two equal halves, and neither wins."], ["On the bottom third", 0, 60, true, "Low horizon, big sky: two thirds of the picture for the sunset."], ["Near the very top", 0, 12, false, "That leaves only a sliver of the sky you wanted to show."]] },
    { head: "A bird flying right", text: "Where should the bird go?",
      opts: [["On the left third, flying into the space", 53, 30, true, "Room in front of a moving subject gives it somewhere to go."], ["On the right third, about to leave", 107, 30, false, "Flying out of the frame makes the picture feel like it's ending."], ["Dead center", 80, 45, false, "Centered works sometimes, but here it wastes the sense of motion."]] }
  ];
  function focusArt(n, o) {
    var s = '<svg viewBox="0 0 160 90" role="img" aria-label="A picture to compose"><rect width="160" height="90" fill="' + (n === 1 ? "#F29A62" : "#BFE0EF") + '"/>';
    s += '<path d="M53 0V90M107 0V90M0 30H160M0 60H160" stroke="#fff" stroke-width=".8" stroke-dasharray="3 3" opacity=".8"/>';
    if (n === 0) s += '<path d="M0 90V70Q80 56 160 70V90z" fill="#7FAE5A"/>' + (o ? '<path d="M' + o[1] + " " + (o[2] + 18) + "l-10 0l10 -26l10 26z" + '" fill="#2F6B4A"/><path d="M' + o[1] + " " + (o[2] + 18) + 'v6" stroke="#6E4A2A" stroke-width="3"/>' : "");
    if (n === 1) { var y = o ? o[2] : 45; s += '<circle cx="110" cy="' + (y - 6) + '" r="10" fill="#F5CF2B"/><path d="M0 ' + y + 'H160V90H0z" fill="#2D63B8"/><path d="M80 ' + (y + 4) + 'h40M90 ' + (y + 10) + 'h24" stroke="#F5CF2B" stroke-width="2"/>'; }
    if (n === 2) s += '<path d="M0 90V78H160V90z" fill="#7FAE5A"/>' + (o ? '<path d="M' + (o[1] - 10) + " " + o[2] + "q5 -8 10 0q5 -8 10 0" + '" fill="none" stroke="#1B1F1D" stroke-width="2.5"/><path d="M' + (o[1] + 8) + " " + (o[2] - 1) + 'l6 -1" stroke="#E8743B" stroke-width="2"/>' : "");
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
