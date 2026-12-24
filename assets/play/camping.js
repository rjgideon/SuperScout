// needs: think.js art.js practice.js
/* Activities for the Camping guide. Distances in the camp map come from real rules (200 feet, 100 yards).
   Speeds, temperatures, weights and prices inside the games are made up, and each game says so. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D";
  var SKIN = ["#8A5A3B", "#F2C9A5", "#C98F62", "#5E3A26", "#E0AC7E", "#A8734A"], HAIR = ["#15100E", "#5B3A1E", "#2A1B14", "#15100E", "#8C4F22", "#3A2A20"];
  function n1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function tag(x, y, s, size) { var z = size || 15, w = s.length * z * 0.54 + 14; return '<rect x="' + n1(x - w / 2) + '" y="' + n1(y - z - 1) + '" width="' + n1(w) + '" height="' + (z + 9) + '" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + txt(x, y + 2, s, z); }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  function line(d, col, w, op) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (w || 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op || 1) + '"/>'; }
  function pine(x, y, s, col) { return g(x, y, s, '<path d="M0 0V-10" stroke="#5E3F28" stroke-width="6"/><path d="M-20-8L0-38 20-8zM-16-24L0-52 16-24zM-11-40L0-64 11-40z" fill="' + (col || "#2F6B50") + '" stroke="#1F4D3A" stroke-width="1.5" stroke-linejoin="round"/>'); }
  function snag(x, y, s) { return g(x, y, s, line("M0 0L-5 -58M-3 -24L-20 -38M-4 -36L11 -50M-4 -46L-14 -56", "#8C8377", 6)); }
  function tent(x, y, s, col) { return g(x, y, s, '<path d="M-30 0L0-36 30 0z" fill="' + (col || "#D9722E") + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-9 0L0-24 9 0z" fill="' + INK + '" opacity=".75"/>'); }
  function rain(w, hh, n, seed) { var s = "", i, x, y; for (i = 0; i < n; i++) { x = (i * 73 + seed * 31) % w; y = (i * 47 + seed * 53) % hh; s += "M" + x + " " + y + "l-4 13"; } return line(s, "#DCEBF5", 2.2, .85); }
  function gusts(y0, gap, n, w) { var s = "", i; for (i = 0; i < n; i++) s += "M" + (20 + (i * 67) % 90) + " " + (y0 + i * gap) + "q" + w * .2 + " -14 " + w * .4 + " 0t" + w * .35 + " 0"; return line(s, "#fff", 3.5, .8); }
  function hit(host, re, assert) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); else assert(false, "no button " + re); return b; }

  // ---------- 1. pitch camp on a real piece of ground ----------
  var FT = 2.5; // feet per map unit
  var CREEK = [[402, -5], [392, 50], [404, 110], [388, 170], [396, 230], [380, 290], [388, 350], [372, 445]];
  var FLOW = "M" + CREEK[0].join(" ") + CREEK.slice(1, -1).map(function (c, i) { var n = CREEK[i + 2]; return "Q" + c.join(" ") + " " + (c[0] + n[0]) / 2 + " " + (c[1] + n[1]) / 2; }).join("") + "L" + CREEK[CREEK.length - 1].join(" ");
  var PATH = [[-5, 402], [80, 412], [170, 404], [260, 414], [370, 408], [485, 414]];
  var SITE = {
    A: { x: 322, y: 300, t: "Soft green meadow", see: "Smooth, flat and beautiful, with the creek chattering right beside it. Your boots sink in a little and leave prints." },
    B: { x: 228, y: 322, t: "Gravel flat", see: "Open, level gravel and packed dirt. The trees around it have full green tops. There’s nothing overhead but sky." },
    C: { x: 128, y: 246, t: "Quiet pine grove", see: "Flat, with a deep bed of needles. Two of the trees have no bark and no needles, and a few big limbs lie on the ground." },
    D: { x: 62, y: 330, t: "Sheltered hollow", see: "Out of the wind and very cozy. The ground is a shallow bowl. The grass lies flat, and there’s a ring of dried mud around the edge." },
    E: { x: 60, y: 62, t: "The bald knob", see: "The best view for miles. Bare rock and short grass, and every bush leans the same way." },
    F: { x: 205, y: 186, t: "Old fire ring", see: "Hard, bare ground that campers have used for years, with a cold fire ring. Healthy oaks stand around it. One has a stout limb." },
    G: { x: 292, y: 104, t: "Big living oak", see: "One strong, live limb sticks far out from the trunk, about 20 feet up. The ground under it is stony and slants." },
    H: { x: 346, y: 186, t: "Creekside rocks", see: "Flat rocks make perfect seats and shelves, and water is six steps away. Somebody left an orange peel here." },
    I: { x: 172, y: 48, t: "Sunny brush patch", see: "Out of sight behind brush, in full sun. Your trowel slides into dark, loose soil. It slopes a little." },
    J: { x: 286, y: 236, t: "Grassy slope", see: "Nice grass and a nice breeze. You set your water bottle down on its side, and it rolls away." },
    K: { x: 44, y: 170, t: "Young pines", see: "Thick little pines, all thinner than your arm. Dark, soft soil under them. You can’t see any other spot from here." },
    L: { x: 318, y: 384, t: "Sandy wash", see: "Easy digging in loose sand, near the bridge. Little ripples in the sand all point toward the creek." },
    M: { x: 128, y: 128, t: "Dry grass bench", see: "A level shelf with short, dry grass. The nearest trees are green, straight and well back." }
  };
  var BRIDGE = '<path d="M358 400h40v18h-40z" fill="#B98A55" stroke="#1B1F1D" stroke-width="2"/>';
  function near(p, poly) { var best = 1e9, i, a, b, t, dx, dy; for (i = 0; i < poly.length - 1; i++) { a = poly[i]; b = poly[i + 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; t = SS.clamp(((p.x - a[0]) * dx + (p.y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); best = Math.min(best, Math.hypot(p.x - a[0] - t * dx, p.y - a[1] - t * dy)); } return best * FT; }
  function apart(a, b) { return Math.hypot(SITE[a].x - SITE[b].x, SITE[a].y - SITE[b].y) * FT; }
  function r10(x) { return Math.round(x / 10) * 10; }
  var JOBS = [{ id: "tent", t: "Tents", hint: "Where you all sleep" }, { id: "kit", t: "Kitchen and dishes", hint: "Cooking, eating, wash water" }, { id: "hang", t: "Food hang", hint: "Food, trash, toothpaste" }, { id: "hole", t: "Cathole area", hint: "Bathroom, one hole each time" }];
  var NIGHT = [
    { id: "sup", t: "7:00 PM. Supper and dishes.", f: function (p) {
      var w = near(SITE[p.kit], CREEK);
      if (p.kit === "C") return [false, "A dead limb creaks over the stove. The adult leader moves everyone out from under it, pot and all."];
      if (p.kit === "E") return [false, "The wind on the knob blows the stove out four times. Supper is cold noodles."];
      if ("GIJK".indexOf(p.kit) >= 0) return [false, { G: "The stove won’t sit level on the slanting stones. Supper slides off, and now it’s on the ground right under the big oak.", I: "Dry brush all around a hot stove. The adult leader takes one look and says to stop until you find bare ground.", J: "The stove tips, and the pot rolls downhill after your water bottle. A kitchen needs level, bare ground.", K: "Little pines crowd in on every side, and their needles would burn like paper. The adult leader says no flame here." }[p.kit]];
      if (p.kit === "L" || p.kit === "D") return [false, p.kit === "L" ? "Hikers walk right through supper, and your wash water runs down the sand into the creek." : "Wash water has nowhere to go in a bowl. By dark you’re cooking in greasy mud."];
      return w < 200 ? [false, "The kitchen is about " + r10(w) + " feet from the creek. Greasy, soapy water runs downhill into everyone’s drinking water. Even biodegradable soap needs 200 feet of soil first."] : [true, "You strain the dishwater, pack out the bits and scatter the rest. The creek is about " + r10(w) + " feet away, and it stays clean."];
    }, at: "kit" },
    { id: "wind", t: "Midnight. The wind picks up.", f: function (p) {
      if (p.tent === "C") return [false, "Crack. A limb from one of the bare trees lands where nobody happens to be. Falling limbs can kill. No bark and no needles was the clue."];
      if (p.tent === "E") return [false, "Nothing blocks the wind on a bald knob. Poles bend flat, and with thunder around, a high, open spot is the worst place to be."];
      if (p.tent === "G") return [false, "The tents slant on the stones all night, right under the limb that holds up everybody’s food."];
      return [true, "The rainflies hum, the stakes hold, and there’s nothing dead overhead to fall."];
    }, at: "tent" },
    { id: "rain", t: "2:00 AM. An inch of rain.", f: function (p) {
      if (p.tent === "D") return [false, "That ring of dried mud was the high-water mark. The hollow fills like a bathtub, and the tents are in it."];
      if (p.tent === "A" || p.tent === "H" || p.tent === "L") return [false, "The creek comes up over its bank in the dark. You move four tents by headlamp."];
      if (p.tent === "J") return [false, "Everyone slides to the bottom of the tent, and rain runs down the hill and under the floor. The rolling bottle was the clue."];
      return [true, "Water soaks in or runs off to the side. You hear it, roll over, and go back to sleep."];
    }, at: "tent" },
    { id: "bear", t: "3:30 AM. A bear comes through.", f: function (p) {
      var a = apart(p.tent, p.hang), b = apart(p.tent, p.kit);
      if ("FGC".indexOf(p.hang) < 0) return [false, "There’s no strong limb there, so the food hangs at nose height. The bear eats well. Bears that learn to get human food may end up being killed."];
      if (p.hang === "C") return [false, "The dead limb snaps under the food bags. Breakfast is served, but not to you."];
      if (a < 300) return [false, "The bear is after the food bags, and they’re only about " + r10(a) + " feet from your tents. You want at least 300 feet, which is 100 yards."];
      if (b < 300) return [false, "It sniffs around the kitchen, about " + r10(b) + " feet from where you sleep. Smells stay after the dishes are done. Aim for 300 feet or more."];
      return [true, "It sniffs the kitchen, looks up at the bags, and wanders off. It never comes within 100 yards of the tents."];
    }, at: "hang" },
    { id: "hole", t: "6:30 AM. Everybody has to go.", f: function (p) {
      var s = SITE[p.hole], w = near(s, CREEK), t = near(s, PATH), c = Math.min(apart(p.hole, p.tent), apart(p.hole, p.kit));
      if ("BFGHE".indexOf(p.hole) >= 0) return [false, "Clang. The trowel hits rock and packed ground. You need dark, loose soil to dig 6 to 8 inches down."];
      if (w < 200) return [false, "It’s only about " + r10(w) + " feet from the creek. The first rain carries it all straight into the water."];
      if (t < 200) return [false, "It’s about " + r10(t) + " feet from the trail. Two day hikers say good morning."];
      if (c < 200) return [false, "It’s about " + r10(c) + " feet from " + (apart(p.hole, p.tent) < apart(p.hole, p.kit) ? "the tents" : "the kitchen") + ". Too close for smells, flies and privacy. Go 200 feet."];
      if (p.hole === "C") return [false, "Nobody wants to crouch under two dead trees in the morning breeze. Hazard trees are a hazard for every job."];
      if (p.hole === "D") return [false, "The hollow is full of rainwater, so every hole is a puddle."];
      return [true, "Deep, dark soil, out of sight, and more than 200 feet from water, trail and camp. Each hole gets filled and hidden."];
    }, at: "hole" },
    { id: "go", t: "9:00 AM. You pack up and look back.", f: function (p) {
      var w = near(SITE[p.tent], CREEK);
      if (p.tent === "A") return [false, "Four yellow rectangles and a maze of prints in a soft meadow, about " + r10(w) + " feet from the creek. That can take a season or longer to heal."];
      if (w < 200) return [false, "You slept about " + r10(w) + " feet from the water, so the deer that drink here at dawn stayed away. Keep 200 feet back."];
      if ("BMFE".indexOf(p.tent) < 0) return [false, "Flattened plants, scuffed soil and a new path. Tents belong on rock, gravel, dry grass, snow or a spot that’s already worn."];
      return [true, "Gravel, dry grass and worn ground bounce back. Nobody could tell that you were here."];
    }, at: "tent" }
  ];
  function runNight(p) { return NIGHT.map(function (e) { return e.f(p); }); }
  var JCOL = { tent: "#D9722E", kit: "#17406B", hang: "#A6321C", hole: "#5B3A8E" };
  function jicon(id) {
    if (id === "tent") return '<path d="M-11 8L0-10 11 8z" fill="#fff"/><path d="M-3 8L0 0 3 8z" fill="#D9722E"/>';
    if (id === "kit") return '<path d="M-9-2H9V4a5 5 0 0 1-5 5H-4a5 5 0 0 1-5-5zM9 0h5M-4-6q-2-3 0-6M4-6q-2-3 0-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>';
    if (id === "hang") return '<path d="M-10-10H10M0-10V-3" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M-6-3H6L8 10H-8z" fill="#fff"/>';
    return '<path d="M0-12V0M-4-12H4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-5 0H5V5Q0 14-5 5z" fill="#fff"/>';
  }
  function campMap(p, sel, ev) {
    var s = '<svg viewBox="0 0 480 440" role="img" aria-label="Map of a camp area from above, about 1,200 feet across. A creek runs down the right side, a trail crosses the bottom, and a bare hill is at the top left."><rect width="480" height="440" fill="#C6D6A4"/>', k, a, i;
    s += '<path d="M-5-5H190Q200 60 150 110T-5 175z" fill="#D8D7AE"/><path d="M-5-5H130Q136 50 100 84T-5 118z" fill="#E3DDBE"/><path d="M20 62Q24 26 62 24T104 60 62 98 20 62z" fill="#CFC8B4" stroke="#B3AA92" stroke-width="1.5"/>';
    s += line("M190-5Q200 60 150 110T-5 175M130-5Q136 50 100 84T-5 118M262-5Q262 90 210 140T90 214-5 236", "#A8946A", 1.6, .8);
    s += '<ellipse cx="62" cy="332" rx="50" ry="36" fill="#A9BE86" stroke="#8C7B55" stroke-width="1.6" stroke-dasharray="5 4"/><ellipse cx="322" cy="300" rx="36" ry="46" fill="#9CCB78"/><ellipse cx="228" cy="324" rx="42" ry="26" fill="#DAD3C2"/><ellipse cx="205" cy="190" rx="34" ry="24" fill="#CDBD9C"/><ellipse cx="318" cy="386" rx="34" ry="14" fill="#EBDDB0"/>';
    s += line(FLOW, "#3E7CB1", 24) + line(FLOW, "#6FAFD8", 13) + line("M398 30q6 14 2 26M392 130q-6 14-2 26M384 262q-4 12 0 24M386 330q0 12-4 22", "#fff", 2.5, .8);
    [[150, 300], [180, 232], [250, 272], [330, 130], [120, 360], [200, 360], [300, 170], [240, 110], [430, 150], [450, 240], [430, 390], [100, 292]].forEach(function (t) { s += line("M" + t[0] + " " + t[1] + "l-3-8M" + t[0] + " " + t[1] + "v-10M" + t[0] + " " + t[1] + "l3-8", "#8BA868", 2); });
    s += line("M" + PATH.map(function (c) { return c.join(" "); }).join("L"), "#8C6B45", 5, 1).replace("/>", ' stroke-dasharray="10 9"/>') + BRIDGE;
    [[250, 60], [330, 40], [90, 212], [158, 214], [180, 260], [270, 176], [440, 112], [452, 190], [430, 280], [455, 350], [330, 236], [30, 256], [108, 380], [186, 362], [236, 30], [282, 350], [350, 60], [440, 30], [172, 170], [242, 204], [14, 200], [78, 192]].forEach(function (t, j) { s += pine(t[0], t[1], .42 + (j % 3) * .06); });
    [[30, 160], [48, 152], [60, 166]].forEach(function (t) { s += pine(t[0], t[1], .26); });
    s += snag(108, 238, .62) + snag(152, 246, .58) + '<circle cx="292" cy="82" r="20" fill="#4C8A4F" stroke="#1F4D3A" stroke-width="1.5"/><circle cx="222" cy="166" r="13" fill="#4C8A4F" stroke="#1F4D3A" stroke-width="1.5"/><circle cx="190" cy="196" r="6" fill="#6B6257" stroke="' + INK + '" stroke-width="1.5"/>';
    if (ev) s += '<rect width="480" height="440" fill="#0E1C2E" opacity="' + ({ sup: .18, wind: .5, rain: .52, bear: .5, hole: .1, go: 0 })[ev.id] + '"/>';
    if (sel && !ev) { a = SITE[sel]; s += '<circle cx="' + a.x + '" cy="' + a.y + '" r="80" fill="#fff" opacity=".18"/><circle cx="' + a.x + '" cy="' + a.y + '" r="80" fill="none" stroke="#17406B" stroke-width="3"/><circle cx="' + a.x + '" cy="' + a.y + '" r="120" fill="none" stroke="#A6321C" stroke-width="3" stroke-dasharray="8 7"/>'; }
    if (ev && ev.id === "wind") s += gusts(60, 62, 6, 300);
    if (ev && ev.id === "rain") { s += '<ellipse cx="62" cy="334" rx="46" ry="30" fill="#5B9BC8"/>' + line(FLOW, "#5B9BC8", 52, .85) + BRIDGE + rain(480, 440, 90, 3); }
    for (k in SITE) {
      a = SITE[k]; var on = JOBS.filter(function (j) { return p[j.id] === k; })[0], big = k === sel;
      if (on) s += '<g transform="translate(' + a.x + " " + a.y + ')"><circle r="19" fill="' + JCOL[on.id] + '" stroke="#fff" stroke-width="3"/>' + jicon(on.id) + (ev ? "" : '<circle cx="15" cy="-15" r="10" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + txt(15, -10, k, 14)) + "</g>";
      else if (!ev) s += '<circle cx="' + a.x + '" cy="' + a.y + '" r="' + (big ? 17 : 14) + '" fill="' + (big ? "#F2B632" : "#fff") + '" stroke="' + INK + '" stroke-width="2"/>' + txt(a.x, a.y + 5.5, k, 16);
    }
    if (ev && ev.id === "bear") { a = SITE[p.hang]; s += g(a.x - 40, a.y + 26, .8, '<ellipse cx="0" cy="0" rx="26" ry="15" fill="#3A2A20" stroke="' + INK + '" stroke-width="2"/><circle cx="24" cy="-9" r="11" fill="#3A2A20" stroke="' + INK + '" stroke-width="2"/><circle cx="18" cy="-19" r="4" fill="#3A2A20"/><circle cx="29" cy="-19" r="4" fill="#3A2A20"/><ellipse cx="33" cy="-6" rx="6" ry="4" fill="#B98A55"/><circle cx="26" cy="-11" r="1.800" fill="#fff"/><path d="M-16 10v12M-4 12v11M8 12v11M17 9v12" stroke="#3A2A20" stroke-width="7" stroke-linecap="round"/>'); }
    if (ev) { a = SITE[p[ev.at]]; s += '<circle cx="' + a.x + '" cy="' + a.y + '" r="29" fill="none" stroke="#F2B632" stroke-width="5"/>'; }
    if (!ev) s += '<rect x="5" y="419" width="164" height="18" rx="5" fill="#fff" opacity=".92"/><path d="M12 428h80M12 422v12M92 422v12" stroke="' + INK + '" stroke-width="3"/>' + txt(130, 433, "200 feet", 14) + '<path d="M452 60V28M444 38l8-12 8 12" stroke="' + INK + '" stroke-width="3.500" fill="none" stroke-linecap="round"/>' + tag(436, 330, "Creek", 14) + tag(222, 392, "Trail", 14) + txt(452, 78, "N", 16);
    return s + "</svg>";
  }
  SS.add("ca-camp", SS.custom({
    title: "One night at Kettle Creek", kind: "Plan it, then live with it", intro: "Your patrol has two hours of light left. Walk the ground, decide where everything goes, and then sleep there. The night will test your plan.",
    note: "Distances on this map are measured with real rules: 200 feet from water and trails, and 100 yards (300 feet) between tents and food where there are bears. Your real camp may have its own rules, and those come first.",
    mount: function (body, api) {
      var p = {}, sel = null, runs = 0, seen = {}, stage = h("div"); body.appendChild(stage);
      function plan() {
        SS.clear(stage); sel = null;
        var pic = SS.svg(campMap(p, sel)), layer = h("div.pl-scene", pic), info = h("div", { "aria-live": "polite" }), list = h("ul.pl-found"), go = SS.btn("Sleep here tonight", live);
        function draw() {
          pic.innerHTML = campMap(p, sel); SS.clear(info); SS.clear(list);
          if (sel) {
            info.appendChild(h("p.pl-nodeh", sel + ". " + SITE[sel].t)); info.appendChild(h("p.pl-story", SITE[sel].see));
            info.appendChild(h("div.pl-bank", JOBS.map(function (j) { return h("button.pl-chip", { type: "button", "data-j": j.id, "aria-pressed": p[j.id] === sel ? "true" : "false", onclick: function () { if (p[j.id] === sel) p[j.id] = null; else { JOBS.forEach(function (o) { if (p[o.id] === sel) p[o.id] = null; }); p[j.id] = sel; } draw(); var b = info.querySelector('[data-j="' + j.id + '"]'); if (b) b.focus({ preventScroll: true }); } }, (p[j.id] === sel ? "✓ " : "Put here: ") + j.t); })));
          } else info.appendChild(h("p.pl-how", "Tap a letter to walk there and look around. The solid ring reaches 200 feet, and the dashed ring reaches 300."));
          JOBS.forEach(function (j) { list.appendChild(h("li", h("strong", j.t + ": "), p[j.id] ? p[j.id] + ", " + SITE[p[j.id]].t.toLowerCase() : "not placed yet. " + j.hint + ".")); });
          go.disabled = JOBS.some(function (j) { return !p[j.id]; });
        }
        Object.keys(SITE).forEach(function (k) { var a = SITE[k]; layer.appendChild(h("button.pl-hot", { type: "button", "data-s": k, "aria-label": "Spot " + k + ", " + a.t, style: { left: (a.x - 21) / 4.8 + "%", top: (a.y - 21) / 4.4 + "%", width: 42 / 4.8 + "%", height: 42 / 4.4 + "%" }, onclick: function () { sel = k; seen[k] = 1; draw(); } })); });
        [layer, info, list, h("p.pl-actions", go)].forEach(function (x) { stage.appendChild(x); }); draw();
      }
      function live() {
        runs++; SS.clear(stage); var R = runNight(p), i = 0, good = 0, pic = SS.svg(""), d = SS.dots(NIGHT.length), log = h("ol.pl-log2"), next = SS.btn("What happens next?", step), act = h("p.pl-actions", next);
        [d, pic, act, log].forEach(function (x) { stage.appendChild(x); }); step();
        function step() {
          var e = NIGHT[i], r = R[i]; if (r[0]) good++; d.mark(i, r[0]); pic.innerHTML = campMap(p, null, e);
          log.insertBefore(h("li." + (r[0] ? "ok" : "no"), h("strong", e.t), " " + r[1]), log.firstChild); i++;
          if (i < NIGHT.length) { next.textContent = i === NIGHT.length - 1 ? "Last one" : "What happens next?"; next.focus({ preventScroll: true }); return; }
          act.remove();
          api.finish(good, NIGHT.length, h("div", h("p", good === 6 ? "More than one plan works here. Can you find another good spot for the tents?" : "Your camp passed " + good + " of 6 tests. Go back, look again, and move what failed."), h("p.pl-actions", SS.btn("Move things and try again", plan))), good === 6 ? "Dry, quiet and clean. That’s a camp." : good > 3 ? "You got through it, with a few surprises." : "A long night. Now you know this ground better.", true);
        }
      }
      plan(); api._x = { run: runNight };
    },
    selftest: function (host, assert, api) {
      function play(q) { for (var k in q) { host.querySelector('[data-s="' + q[k] + '"]').click(); var b = host.querySelector('[data-j="' + k + '"]'); if (b.getAttribute("aria-pressed") !== "true") b.click(); } hit(host, /^Sleep here/, assert); for (var j = 0; j < 5; j++) hit(host, /^What happens next|^Last one/, assert); }
      var keys = Object.keys(SITE), wins = [], a, b, c, d;
      for (a = 0; a < 13; a++) for (b = 0; b < 13; b++) for (c = 0; c < 13; c++) for (d = 0; d < 13; d++) { if (a === b || a === c || a === d || b === c || b === d || c === d) continue; var q = { tent: keys[a], kit: keys[b], hang: keys[c], hole: keys[d] }; if (api._x.run(q).every(function (r) { return r[0]; })) wins.push(q); }
      if (api._x.log) api._x.log(wins); assert(wins.length >= 2 && wins.length < 40, "number of winning camps: " + wins.length); api._x.wins = wins; 
      play({ tent: "A", kit: "H", hang: "F", hole: "L" }); assert(host.querySelector(".pl-end") && SS.best("ca-camp") < 3, "a pretty creekside camp must not get three stars");
      hit(host, /^Move things/, assert); play(wins[0]); assert(SS.best("ca-camp") === 3, "a sound camp earns three stars");
    }
  }));

  // ---------- 2. which nights count? ----------
  var LOGS = [
    { who: "Amina’s first year", say: "Amina joined in the spring and kept a tidy log. How many of these nights count toward the 20?", rows: [
      { t: "Council summer camp", s: "6 nights in a row. The camp’s wall tents were already set up.", n: 6, a: 6, long: 1, w: "This is Amina’s one long-term trip, so up to 6 nights count. A tent that’s provided and already up is fine." },
      { t: "October troop campout", s: "Friday to Sunday, in a tent that Amina and a buddy pitched.", n: 2, a: 2, w: "Friday night and Saturday night. A weekend is two nights, even though it feels like three days." },
      { t: "Museum lock-in", s: "1 night on the floor under the whale skeleton, with the troop.", n: 1, a: 0, w: "A great night, but indoor lock-ins don’t count." },
      { t: "December cabin weekend", s: "2 nights with the troop, in bunks, with a wood stove.", n: 2, a: 0, w: "Cabins don’t count, even on a Scouting trip." }] },
    { who: "Mateo’s two summers", say: "Mateo has been to camp twice. Watch the second one.", rows: [
      { t: "Summer camp, first year", s: "6 nights in a row in tents.", n: 6, a: 6, long: 1, w: "One long-term trip counts for up to 6 nights." },
      { t: "Summer camp, second year", s: "6 nights in a row in tents.", n: 6, a: 2, long: 1, w: "Every long-term trip after the first one counts for 2 nights, however long it was." },
      { t: "Spring camporee", s: "Friday to Sunday. Mateo pitched the tent.", n: 2, a: 2, w: "A district event is a designated Scouting activity, so both nights count." },
      { t: "Hammock night", s: "1 night on a patrol campout, in a hammock hung safely outdoors.", n: 1, a: 1, w: "A safely strung hammock outdoors counts just like a tent." },
      { t: "Backyard with cousins", s: "2 nights in a tent Mateo pitched.", n: 2, a: 0, w: "The tent is right, but the event isn’t. It has to be a designated Scouting activity." }] },
    { who: "Keoni goes big", say: "Keoni’s crew did a ten-night trek. Does that finish half the requirement in one trip?", rows: [
      { t: "Mountain trek", s: "10 nights in a row, tents pitched every evening.", n: 10, a: 6, long: 1, w: "Six is the most that one long-term trip can give you, even when it lasts ten nights." },
      { t: "Summer camp", s: "7 nights in a row in tents.", n: 7, a: 2, long: 1, w: "It’s an additional long-term trip, so it adds 2." },
      { t: "The rainy weekend", s: "Friday in a tent. Saturday it poured, and the troop slept in the lodge.", n: 2, a: 1, w: "Count it night by night. Friday was in the tent, and Saturday was under a roof." },
      { t: "Troop canoe trip", s: "Friday to Monday. Two nights in a tent, one in an open-front lean-to.", n: 3, a: 3, w: "A lean-to or other three-sided shelter with an open front counts, and so do the tent nights." }] },
    { who: "Ingrid says, “I’m done!”", say: "Ingrid counted 38 nights and wants a signature on requirement 9a. Is Ingrid done?", rows: [
      { t: "National jamboree", s: "9 nights in a row in a tent.", n: 9, a: 6, long: 1, w: "The first long-term trip: 6 at most." },
      { t: "Summer camp", s: "6 nights in a row in tents.", n: 6, a: 2, long: 1, w: "An additional long-term trip: 2." },
      { t: "Winter camp", s: "5 nights in a row in a heated cabin.", n: 5, a: 0, long: 1, w: "It’s long-term, but it was all indoors, so there’s nothing to count." },
      { t: "Five troop weekends", s: "2 nights each, all in tents Ingrid pitched.", n: 10, a: 10, w: "Five weekends at 2 nights each. Weekend campouts are what really fills this requirement." },
      { t: "Family trip to a national park", s: "7 nights in the family tent.", n: 7, a: 0, w: "Wonderful, but not a designated Scouting activity." },
      { t: "Patrol overnight", s: "1 night on a tarp under the stars, on a patrol campout with two adult leaders along.", n: 1, a: 1, w: "Sleeping under the open sky counts." }] }
  ];
  function longSet(rows, v) { return rows.map(function (r, i) { return r.long && r.a ? v[i] : null; }).filter(function (x) { return x != null; }).sort(function (a, b) { return b - a; }); }
  function rowsOk(rows, v) { // either long-term trip may be "the one", as long as it lasted long enough
    var want = longSet(rows, rows.map(function (r) { return r.a; })).join(), same = longSet(rows, v).join() === want;
    return rows.map(function (r, i) { return r.long && r.a ? v[i] === r.a || (same && v[i] <= Math.min(6, r.n)) : v[i] === r.a; });
  }
  function strip(n) {
    var s = '<svg viewBox="0 0 480 74" role="img" aria-label="' + n + ' of 20 nights filled in">', i, x;
    for (i = 0; i < 20; i++) { x = 6 + i * 23.5; s += '<rect x="' + x + '" y="8" width="20" height="34" rx="4" fill="' + (i < n ? "#17406B" : "#fff") + '" stroke="' + INK + '" stroke-width="1.500"/>' + (i < n ? '<path d="M' + (x + 13) + " 15a7 7 0 1 0 3 12a8 8 0 0 1-3-12z" + '" fill="#F2B632"/>' : ""); }
    return s + txt(240, 64, n >= 20 ? "20 nights. Requirement 9a is done." : n + " counted, " + (20 - n) + " to go", 16) + "</svg>";
  }
  function stepper(label, max, val, cb) {
    var out = h("strong", { "aria-live": "polite", style: { minWidth: "34px", textAlign: "center", fontSize: "22px" } }, String(val)), v = val;
    function set(x) { v = SS.clamp(x, 0, max); out.textContent = v; cb(v); }
    var el = h("span.pl-moves", { style: { alignItems: "center" } }, h("button", { type: "button", "aria-label": "One fewer night: " + label, "data-dn": "1", onclick: function () { set(v - 1); } }, "−"), out, h("button", { type: "button", "aria-label": "One more night: " + label, "data-up": "1", onclick: function () { set(v + 1); } }, "+"));
    el.set = set; el.lock = function () { [].forEach.call(el.querySelectorAll("button"), function (b) { b.disabled = true; }); }; return el;
  }
  SS.add("ca-nights", SS.custom({
    title: "Does that night count?", kind: "Night counter", intro: "Four Scouts hand you their camping logs. Work out how many nights each trip is worth, then check your count. After that, try your own numbers.",
    note: "These Scouts and trips are made up. The rule is requirement 9a. Your counselor and your troop’s records have the last word.",
    mount: function (body, api) {
      var i = 0, pts = 0, of = LOGS.reduce(function (a, l) { return a + l.rows.length; }, 0), stage = h("div.pl-stage", { tabindex: "-1" }), d = SS.dots(LOGS.length); body.appendChild(d); body.appendChild(stage);
      function show() {
        var L = LOGS[i], v = L.rows.map(function () { return 0; }), first = true, bar = SS.svg(strip(0)), fb = SS.feedback(), act = h("p.pl-actions"); SS.clear(stage); d.now(i);
        var steps = [], lis = L.rows.map(function (r, k) {
          var why = h("div"), st = stepper(r.t, r.n, 0, function (x) { v[k] = x; bar.innerHTML = strip(Math.min(20, v.reduce(function (a, b) { return a + b; }, 0))); }), li = h("li.pl-row", { style: { flexWrap: "wrap" } }, h("span.pl-rowt", { style: { minWidth: "200px" } }, h("strong", r.t), h("br"), r.s, why), st);
          steps.push(st); li.why = why; return li;
        });
        var check = SS.btn("Check my count", function () {
          var ok = rowsOk(L.rows, v), good = ok.filter(Boolean).length;
          if (first) { pts += good; first = false; d.mark(i, good === ok.length); }
          lis.forEach(function (li, k) { li.classList.toggle("ok", ok[k]); li.classList.toggle("no", !ok[k]); li.why.innerHTML = ok[k] ? "<em>" + L.rows[k].w + "</em>" : "<em>Look again at this one.</em>"; });
          if (good < ok.length) { fb.say(null, good + " of " + ok.length + " trips are right. Think about where they slept, whose event it was, and how long the trip lasted."); if (!act.querySelector(".btn-outline")) act.appendChild(SS.btn("Show me", function () { L.rows.forEach(function (r, k) { steps[k].set(r.a); }); check.click(); }, "btn-outline")); return; }
          steps.forEach(function (s) { s.lock(); }); var tot = v.reduce(function (a, b) { return a + b; }, 0);
          fb.say(null, "<strong>" + tot + " nights count.</strong> " + (tot === 19 ? "So close! One more night outdoors with the troop, and 9a is finished." : 20 - tot + " to go, which is " + Math.ceil((20 - tot) / 2) + " more weekends."));
          SS.clear(act); var n = SS.btn(i === LOGS.length - 1 ? "Now try my own numbers" : "Next Scout", function () { i++; if (i < LOGS.length) { show(); stage.focus({ preventScroll: true }); } else mine(); }); act.appendChild(n); n.focus({ preventScroll: true });
        });
        act.appendChild(check);
        [h("p.pl-nodeh", L.who), h("p.pl-story", L.say), h("ol.pl-seq", { style: { listStyle: "none" } }, lis), bar, act, fb].forEach(function (x) { stage.appendChild(x); });
      }
      function calc(a, b, c) { return Math.min(6, a) + 2 * b + c; }
      function mine() {
        SS.clear(stage); var a = 0, b = 0, c = 0, bar = SS.svg(strip(0)), out = h("p.pl-story", { "aria-live": "polite" });
        function draw() { var t = calc(a, b, c); bar.innerHTML = strip(Math.min(20, t)); out.innerHTML = "<strong>" + Math.min(6, a) + "</strong> from your longest trip, plus <strong>" + 2 * b + "</strong> from other long trips, plus <strong>" + c + "</strong> from short campouts: <strong>" + t + "</strong>." + (t >= 20 ? " You’re there. Bring your records." : " You need " + (20 - t) + " more, or about " + Math.ceil((20 - t) / 2) + " weekends."); }
        function row(t, s, max, cb) { return h("li.pl-row", { style: { flexWrap: "wrap" } }, h("span.pl-rowt", { style: { minWidth: "200px" } }, h("strong", t), h("br"), s), stepper(t, max, 0, function (x) { cb(x); draw(); })); }
        [h("p.pl-nodeh", "My own count"), h("p.pl-how", "Leave out cabins, lock-ins, hotels and family trips. Nothing you enter is saved."), h("ol.pl-seq", row("Longest long-term trip", "Nights in a row outdoors", 14, function (x) { a = x; }), row("Other long-term trips", "How many trips, not nights", 7, function (x) { b = x; }), row("Short campouts", "Total nights outdoors", 20, function (x) { c = x; })), bar, out].forEach(function (x) { stage.appendChild(x); }); draw();
        api.finish(pts, of, null, pts / of >= .9 ? "You could keep the troop’s camping records." : "Now you know where the traps are.");
      }
      show(); api._x = { calc: calc, ok: rowsOk };
    },
    selftest: function (host, assert, api) {
      function total(L) { return L.rows.reduce(function (a, r) { return a + r.a; }, 0); }
      assert(LOGS.map(total).join() === "8,11,12,19", "totals " + LOGS.map(total).join());
      assert(LOGS[3].rows.reduce(function (a, r) { return a + r.n; }, 0) === 38, "Ingrid’s claim"); assert(api._x.calc(10, 1, 3) === 11 && api._x.calc(4, 0, 2) === 6, "calculator");
      assert(api._x.ok(LOGS[2].rows, [2, 6, 1, 3]).every(Boolean), "either long trip may be the six"); assert(!api._x.ok(LOGS[2].rows, [6, 6, 1, 3]).every(Boolean), "not two sixes");
      function play(all) { LOGS.forEach(function (L) { [].forEach.call(host.querySelectorAll(".pl-row"), function (li, k) { for (var j = 0; j < (all ? L.rows[k].n : L.rows[k].a); j++) li.querySelector("[data-up]").click(); }); hit(host, /^Check my count/, assert); if (all) hit(host, /^Show me/, assert); hit(host, /^Next Scout|^Now try/, assert); }); }
      play(true); assert(host.querySelector(".pl-end") && SS.best("ca-nights") < 3, "counting every night must not earn three stars"); hit(host, /^Play again/, assert); play(false); assert(SS.best("ca-nights") === 3, "right counts earn three stars");
    }
  }));

  // ---------- 3. layer up, layer down ----------
  var LAYERS = [
    { id: "base", t: "Wool or synthetic base layer", w: 1 }, { id: "hood", t: "Favorite cotton hoodie", w: 3 }, { id: "fleece", t: "Fleece jacket", w: 3 }, { id: "puffy", t: "Puffy jacket", w: 4.5 }, { id: "shell", t: "Rain jacket", w: 1 }, { id: "hat", t: "Warm hat and gloves", w: 1.5 }
  ];
  var DAY = [
    { t: "6:30 AM. Camp, before sunrise", s: "28°F and still. You’re eating oatmeal and rolling up a frosty tent.", temp: 28, lo: 8, hi: 12, sky: "#33456B", go: "Break camp" },
    { t: "8:00 AM. The switchbacks", s: "36°F, sunny, no wind. Steep trail, full pack, 1,000 feet of climbing.", temp: 36, lo: .9, hi: 2.6, sky: "#BFDDF0", go: "Climb" },
    { t: "10:30 AM. The shady side", s: "38°F in the shade. The trail goes flat and easy, and a light breeze blows.", temp: 38, lo: 3.4, hi: 5.6, sky: "#C9DCE6", go: "Keep walking" },
    { t: "12:00 PM. Lunch on the summit", s: "33°F with a 25-mile-per-hour wind. You’ll sit here for half an hour.", temp: 33, lo: 8, hi: 13, wind: 1, sky: "#9CC4E0", go: "Eat lunch" },
    { t: "2:00 PM. Down in the drizzle", s: "42°F and a steady, light rain. Walking downhill, not working very hard.", temp: 42, lo: 3.4, hi: 7, rain: 1, sky: "#8FA3AE", go: "Hike down" },
    { t: "4:30 PM. Setting up camp", s: "40°F. The rain stopped. You’re pitching tents and carrying water.", temp: 40, lo: 5, hi: 8.6, sky: "#B8C9CF", go: "Make camp" },
    { t: "8:00 PM. Stories", s: "31°F and clear. You’ll sit on a cold log for an hour.", temp: 31, lo: 9, hi: 13, sky: "#22314F", go: "Sit down" }
  ];
  /* wet 0 to 100. Returns what the hour does to you. Pure, so it can be tested. */
  function hour(S, on, wet) {
    var ins = 0, i = 0, drop, damp = wet, why = [];
    LAYERS.forEach(function (l) { if (on[l.id]) ins += l.id === "hood" && wet > 20 ? .5 : l.w; });
    if (S.wind && !on.shell) { ins *= .5; i = 1; }
    if (S.rain && !on.shell) { wet += 45; ins *= .7; why.push("rain"); }
    if (wet > 60) ins -= 2; else if (wet > 30) ins -= 1;
    drop = ins < S.lo ? -1 : ins > S.hi ? 1 : 0; if (drop < 0 && ins < S.lo - 2.5) drop = -2; if (drop > 0 && ins > S.hi + 2.5) drop = 2;
    if (drop > 0) wet += 18 * drop + (on.shell && !S.rain ? 10 : 0) + (on.hood ? 14 : 0);
    else if (!S.rain) wet -= on.hood ? 4 : on.base ? 22 : 12;
    if (S.rain && on.shell && drop < 1) wet -= 0;
    return { feel: drop, wet: SS.clamp(Math.round(wet), 0, 100), windy: i && ins < S.lo, was: damp };
  }
  function camper(on, S, feel, wet) {
    var sk = SKIN[2], s = '<svg viewBox="0 0 480 300" role="img" aria-label="A Scout dressed for this part of the day"><rect width="480" height="300" fill="' + S.sky + '"/>', body = "#7A8C98", arm = sk, w = 0;
    var night = /33456B|22314F/.test(S.sky);
    s += night ? '<circle cx="70" cy="44" r="16" fill="#F7F5EF"/>' + [[130, 30], [200, 60], [400, 34], [440, 80], [330, 50]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="2" fill="#fff"/>'; }).join("") : S.rain ? "" : '<circle cx="70" cy="50" r="22" fill="#F2B632"/>';
    s += '<path d="M0 220L90 130 150 180 250 90 350 190 410 140 480 200V300H0z" fill="' + (night ? "#26364F" : "#8FA9A0") + '"/><path d="M225 113l25-23 28 27-14-3-12 8-12-9z" fill="#fff"/><path d="M0 238Q240 214 480 240V300H0z" fill="' + (night ? "#2F4A3E" : S.wind ? "#A79F8E" : "#7FA06A") + '"/>';
    if (!S.wind) s += pine(60, 250, 1.3, night ? "#22443A" : 0) + pine(424, 252, 1.5, night ? "#22443A" : 0);
    if (S.temp === 31) s += '<path d="M330 262h64" stroke="#5E3F28" stroke-width="12" stroke-linecap="round"/><path d="M362 254q-22-20-4-44 4 14 12 10 0-16 8-22 22 34 4 56z" fill="#F2B632" stroke="#B4531A" stroke-width="3"/>';
    if (S.wind) s += gusts(40, 50, 4, 300); 
    s += '<ellipse cx="240" cy="276" rx="52" ry="9" fill="#000" opacity=".2"/>' + line("M226 200V266M254 200V266", "#4A5C45", 24) + line("M222 270H232M250 270H260", "#3A2A20", 15);
    if (on.base) { body = "#5B7A93"; arm = body; } if (on.hood) { body = "#8C6BA8"; arm = body; } if (on.fleece) { body = "#2F6B50"; arm = body; } if (on.puffy) { body = "#C8453A"; arm = body; w = 6; } if (on.shell) { body = "#F2B632"; arm = body; w = Math.max(w, 3); }
    s += line("M214 142L190 182 200 212M266 142L290 182 280 212", arm, 18 + w) + '<circle cx="200" cy="216" r="8" fill="' + (on.hat ? "#17406B" : sk) + '"/><circle cx="280" cy="216" r="8" fill="' + (on.hat ? "#17406B" : sk) + '"/>';
    s += '<path d="M' + (212 - w) + ' 136Q240 124 ' + (268 + w) + " 136L" + (266 + w) + " 208H" + (214 - w) + 'z" fill="' + body + '" stroke="' + INK + '" stroke-width="2"/>';
    if (on.puffy && !on.shell) s += line("M209 156H271M209 174H271M209 192H271", "#8F2B1C", 2.5); if (on.fleece && !on.puffy && !on.shell || on.shell) s += line("M240 131V207", INK, 2.5); if (on.hood && !on.fleece && !on.puffy && !on.shell) s += '<path d="M222 182h36l6 18h-48z" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="232" y="116" width="16" height="18" rx="6" fill="' + sk + '"/><circle cx="240" cy="96" r="28" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.500"/><path d="M212 96A28 28 0 0 1 268 96Q258 78 240 80Q222 78 212 96z" fill="' + HAIR[2] + '"/>';
    if (on.hat) s += '<path d="M210 90Q210 60 240 60T270 90z" fill="#17406B" stroke="' + INK + '" stroke-width="2"/><path d="M208 84h64v10h-64z" fill="#F2B632" stroke="' + INK + '" stroke-width="1.500"/><circle cx="240" cy="58" r="7" fill="#F2B632"/>'; else if (on.shell && (S.rain || S.wind)) s += '<path d="M208 104Q204 60 240 60T272 104L264 108Q266 74 240 74T216 108z" fill="#F2B632" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="230" cy="99" r="3" fill="' + INK + '"/><circle cx="250" cy="99" r="3" fill="' + INK + '"/>' + (feel == null || feel === 0 ? line("M231 110q9 7 18 0", INK, 2.5) : feel < 0 ? line("M231 113l4-4 4 4 4-4 4 4", INK, 2.5) : '<ellipse cx="240" cy="112" rx="6" ry="5" fill="#5A1F18"/>');
    if (feel < 0) s += line("M176 130q-7 7 0 14t0 14M304 130q7 7 0 14t0 14", "#fff", 3.5); if (feel > 0) s += '<path d="M262 78q-7 10 0 13 7-3 0-13zM214 74q-7 10 0 13 7-3 0-13zM278 102q-7 10 0 13 7-3 0-13z" fill="#8FC3E3" stroke="#17406B" stroke-width="1.500"/>';
    if (wet > 30) s += '<path d="M226 150q-5 8 0 10 5-2 0-10zM252 168q-5 8 0 10 5-2 0-10zM230 186q-5 8 0 10 5-2 0-10z" fill="#17406B" opacity=".8"/>';
    if (S.rain) s += rain(480, 260, 60, 2);
    return s + tag(424, 30, S.temp + "°F", 18) + "</svg>";
  }
  var FEEL = { "-2": "Teeth chattering", "-1": "A bit chilly", 0: "Just right", 1: "Warm and sticky", 2: "Dripping with sweat" };
  SS.add("ca-layers", SS.custom({
    title: "Dress for the next hour", kind: "Layering simulation", intro: "One Scout, one fall day, seven kinds of weather and work. Before each part of the day, tap to put layers on or take them off. Sweat from one hour chills you in the next.",
    note: "The warmth numbers behind this game are made up so that the pattern is clear. Real people run warm or cold, so learn your own settings on short hikes.",
    mount: function (body, api) {
      var i = 0, wet = 0, pts = 0, on = { base: true }, d = SS.dots(DAY.length), top = h("p.pl-nodeh"), story = h("p.pl-story"), pic = SS.svg(""), meters = h("div.pl-meters"), bank = h("div.pl-bank", { role: "group", "aria-label": "Layers" }), act = h("p.pl-actions"), fb = SS.feedback(), locked = false;
      function bars() { SS.clear(meters); meters.appendChild(h("div.pl-meter", h("span", "Dampness in your clothes"), h("div.pl-mbar", { role: "img", "aria-label": "Dampness " + wet + " out of 100" }, h("i", { style: { width: Math.max(2, wet) + "%", background: wet > 30 ? "#A6321C" : "#3E7CB1" } })))); }
      function draw(feel) {
        pic.innerHTML = camper(on, DAY[i], feel, wet); SS.clear(bank); bars();
        LAYERS.forEach(function (l) { bank.appendChild(h("button.pl-chip", { type: "button", "data-l": l.id, disabled: locked, "aria-pressed": on[l.id] ? "true" : "false", onclick: function () { on[l.id] = !on[l.id]; draw(); bank.querySelector('[data-l="' + l.id + '"]').focus({ preventScroll: true }); } }, (on[l.id] ? "✓ " : "+ ") + l.t)); });
      }
      function load() { locked = false; var S = DAY[i]; d.now(i); top.textContent = S.t; story.textContent = S.s; fb.reset(); SS.clear(act); act.appendChild(SS.btn(S.go, go)); draw(); }
      function go() {
        var S = DAY[i], R = hour(S, on, wet), a = Math.abs(R.feel), why, before = wet; wet = R.wet; locked = true; pts += a === 0 ? 2 : a === 1 ? 1 : 0; d.mark(i, !a); draw(R.feel);
        if (R.feel > 0) why = "Your body makes a lot of heat when it works, and there was nowhere for it to go. Now your clothes are damp." + (on.shell && !S.rain ? " The rain jacket held the sweat in, too." : "") + " Start a climb feeling a little cool.";
        else if (R.feel < 0) why = R.windy ? "The wind blew the warm air right out of your layers. A rain jacket is also a wind jacket." : S.rain && !on.shell ? "The drizzle soaked in, and wet layers can’t hold much warm air." : before > 30 ? "Those layers would have been enough if they were dry. Damp clothes steal heat, and you got damp earlier." : on.hood && before > 20 ? "Cotton soaks up sweat and holds it against you. A damp hoodie is worse than no hoodie." : "You stopped working, so your body stopped making extra heat. Put layers on before you get cold, not after.";
        else why = S.wind ? "The shell stops the wind, and the layers under it hold the heat." : S.rain ? "Dry on the outside, and not soaked with sweat inside." : i === 1 ? "You felt chilly for the first five minutes. That’s how you know it’s right." : "Warm, dry and ready for whatever’s next.";
        fb.say(null, "<strong>" + FEEL[R.feel] + ".</strong> " + why); SS.clear(act);
        var b = SS.btn(i === DAY.length - 1 ? "How did the day go?" : "Next part of the day", function () { i++; if (i < DAY.length) load(); else end(); }); act.appendChild(b); b.focus({ preventScroll: true });
      }
      function end() { SS.clear(body); api.finish(pts, 14, h("ul", h("li", "Change layers when your work changes, not when you’re already soaked or shivering."), h("li", "Keep the rain jacket near the top of the pack. It blocks wind as well as rain."), h("li", "Cotton is fine on a hot, dry day. In cold or wet weather, leave it at home.")), pts >= 13 ? "Comfortable from frost to firelight." : pts >= 10 ? "Mostly comfortable, with a few bad hours." : "A long, damp day. Try changing layers more often.", true); }
      [d, top, story, pic, meters, bank, act, fb].forEach(function (x) { body.appendChild(x); }); load(); api._x = { hour: hour };
    },
    selftest: function (host, assert, api) {
      var best = null, N = LAYERS.length;
      function rec(i, wet, pts, path) { if (best && best.pts === 14) return; if (i === DAY.length) { if (!best || pts > best.pts) best = { pts: pts, path: path }; return; } for (var m = 0; m < 1 << N; m++) { var on = {}; LAYERS.forEach(function (l, k) { if (m >> k & 1) on[l.id] = true; }); if (on.hood) continue; var R = api._x.hour(DAY[i], on, wet); if (R.feel === 0) rec(i + 1, R.wet, pts + 2, path.concat([on])); } }
      function play(path) { for (var i = 0; i < DAY.length; i++) { LAYERS.forEach(function (l) { var b = host.querySelector('[data-l="' + l.id + '"]'); if ((b.getAttribute("aria-pressed") === "true") !== !!path(i)[l.id]) b.click(); }); [].filter.call(host.querySelectorAll(".pl-actions button"), function (b) { return b.textContent === DAY[i].go; })[0].click(); hit(host, /^Next part|^How did/, assert); } }
      rec(0, 0, 0, []); assert(best && best.pts === 14, "a comfortable day is possible");
      play(function () { return { base: 1, fleece: 1 }; }); assert(host.querySelector(".pl-end") && SS.best("ca-layers") < 3, "never changing must not earn three stars"); hit(host, /^Play again/, assert);
      play(function () { return { base: 1, fleece: 1, puffy: 1, shell: 1, hat: 1 }; }); assert(SS.best("ca-layers") < 3, "wearing everything must not earn three stars"); hit(host, /^Play again/, assert);
      if (best) play(function (i) { return best.path[i]; }); assert(SS.best("ca-layers") === 3, "changing layers earns three stars");
    }
  }));

  // ---------- 4. load the pack, then walk ----------
  var ITEMS = [
    { id: "bag", t: "Sleeping bag in a dry bag", s: "Sleeping bag", w: 3, v: 5, c: "#3E7CB1" }, { id: "cloth", t: "Extra clothes", s: "Clothes", w: 2.5, v: 2, c: "#8C6BA8" }, { id: "food", t: "Your share of patrol food", s: "Food", w: 6, v: 3, c: "#B4531A" },
    { id: "cook", t: "Pot and stove", s: "Pot, stove", w: 3, v: 2, c: "#5A6670" }, { id: "fuel", t: "Fuel canister", s: "Fuel", w: 1, v: 1, c: "#A6321C" }, { id: "tent", t: "Half of the tent", s: "Tent", w: 3.5, v: 3, c: "#2F6B50" },
    { id: "water", t: "Two liters of water", s: "Water", w: 4.4, v: 2, c: "#17406B" }, { id: "rain", t: "Rain jacket", s: "Rain jacket", w: 1, v: 1, c: "#8A6A00" }, { id: "aid", t: "First aid kit", s: "First aid", w: 1, v: 1, c: "#7A2418" },
    { id: "snack", t: "Map and trail lunch", s: "Map, lunch", w: 1, v: 1, c: "#1F4D3A" }, { id: "light", t: "Headlamp", s: "Headlamp", w: .3, v: 1, c: "#4A4038" }
  ];
  var ZONE = { // x,y,w,h on the picture; bx = inches out from your back, by = inches above your hips
    top: { t: "Top, under the lid", x: 150, y: 58, w: 190, h: 76, cap: 4, bx: 5, by: 20 }, back: { t: "Middle, against your back", x: 150, y: 140, w: 92, h: 144, cap: 6, bx: 3, by: 12 }, front: { t: "Middle, away from your back", x: 248, y: 140, w: 92, h: 144, cap: 5, bx: 10, by: 12 },
    bottom: { t: "Bottom", x: 150, y: 290, w: 190, h: 98, cap: 7, bx: 5, by: 2 }, out: { t: "Outside pockets", x: 352, y: 150, w: 92, h: 128, cap: 4, bx: 10, by: 10 }
  };
  function balance(at) { var w = 0, x = 0, y = 0; ITEMS.forEach(function (i) { var z = ZONE[at[i.id]]; if (!z) return; w += i.w; x += i.w * z.bx; y += i.w * z.by; }); return { w: Math.round(w * 10) / 10, x: w ? x / w : 0, y: w ? y / w : 0 }; }
  function quick(at, id) { return at[id] === "top" || at[id] === "out"; }
  var HIKE = [
    { t: "Mile 0. Pack on, first steps.", f: function (at) { var b = balance(at); return b.x > 6.5 ? [false, "The heavy things ride far from your spine, so the pack pulls you backward. You lean over like a question mark to stay up. Move heavy gear in against your back."] : b.y > 12.3 ? [false, "The weight is so high that the pack sways when you do. On a log crossing, that sway is what tips you."] : b.y < 7.5 ? [false, "The weight hangs low and drags on your shoulders with every step."] : [true, "The weight sits close to your spine, and your hips carry most of it. You stand up straight."]; } },
    { t: "Mile 1. Your mouth is dry.", f: function (at) { return quick(at, "water") ? [true, "A quick drink without taking the pack off. People who can reach water drink more of it."] : [false, "The water is buried, so you decide to wait. An hour later you have a headache."]; } },
    { t: "Mile 2. The sky opens up.", f: function (at) { return quick(at, "rain") ? [true, "Rain jacket on in half a minute, lid shut, moving again."] : [false, "You kneel in the mud and unpack half your gear to find the rain jacket. Now you’re wet, and so is everything you unpacked."]; } },
    { t: "Mile 3. Leila has a hot spot on one heel.", f: function (at) { return quick(at, "aid") ? [true, "Moleskin on in two minutes. No blister today."] : [false, "The kit is somewhere under the pot. Leila says, “It’s fine, keep going.” By camp it’s a blister the size of a quarter."]; } },
    { t: "Noon. Lunch on a warm rock.", f: function (at) { return quick(at, "snack") ? [true, "Lunch comes out, the map comes out, and nothing else has to."] : [false, "Lunch is under everything, and so is the map. Your patrol eats while you repack."]; } },
    { t: "5:30 PM. You unpack the food.", f: function (at) { return at.fuel === at.food ? [false, "The fuel canister spent all day pressed against supper. A leaky valve or bottle ruins food and can make people sick. Give fuel its own place, never above the food."] : at.fuel === "top" || at.fuel === at.snack ? [false, "The fuel rode above or beside your food. If it leaks, it runs down onto supper. Fuel goes below food, and never touching it."] : [true, "The fuel rode apart from the food, and never above it. Supper smells like supper."]; } },
    { t: "6:00 PM. Camp, in the rain, at dusk.", f: function (at) { return !quick(at, "light") ? [false, "You feel around in the dark for a headlamp. It’s in there somewhere."] : at.tent === "bottom" ? [false, "The tent is at the very bottom, so your sleeping bag has to come out into the rain first."] : [true, "Headlamp on, tent up first, and the sleeping bag never sees a raindrop."]; } }
  ];
  function packArt(at, hot) {
    var s = '<svg viewBox="0 0 480 410" role="img" aria-label="A backpack cut open from the side. Your back is on the left."><rect width="480" height="410" fill="#EEF4F7"/>', k;
    s += '<path d="M0 60Q70 40 92 110T108 260Q112 320 96 410H0z" fill="#8FA3AE"/>' + line("M104 96Q124 86 138 100M112 300Q128 318 142 312", "#B4531A", 14) + txt(46, 210, "Your", 16, "middle", INK) + txt(46, 230, "back", 16, "middle", INK);
    s += '<rect x="138" y="24" width="214" height="374" rx="30" fill="#D9722E" stroke="' + INK + '" stroke-width="3"/><path d="M138 62Q240 6 352 62" fill="none" stroke="' + INK + '" stroke-width="2.500"/><path d="M352 142h84a14 14 0 0 1 14 14V272a14 14 0 0 1-14 14H352z" fill="#C2601F" stroke="' + INK + '" stroke-width="3"/>';
    for (k in ZONE) {
      var z = ZONE[k], y = z.y + z.h; s += '<rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" rx="8" fill="' + (hot === k ? "#FFE9A8" : "#FFF7EC") + '" stroke="' + (hot === k ? "#B4531A" : "#8C6B45") + '" stroke-width="2"/>';
      if (!ITEMS.some(function (i) { return at[i.id] === k; })) { var L = { top: ["Top"], back: ["Against", "your back"], front: ["Away from", "your back"], bottom: ["Bottom"], out: ["Outside", "pockets"] }[k]; L.forEach(function (t, j) { s += txt(z.x + z.w / 2, z.y + z.h / 2 + 5 + (j - (L.length - 1) / 2) * 18, t, 15, "middle", "#6B5A45", 600); }); }
      ITEMS.forEach(function (i) { if (at[i.id] !== k) return; var hh = i.v / z.cap * z.h; y -= hh; s += '<rect x="' + (z.x + 3) + '" y="' + n1(y + 1.5) + '" width="' + (z.w - 6) + '" height="' + n1(hh - 3) + '" rx="5" fill="' + i.c + '"/>' + txt(z.x + z.w / 2, y + hh / 2 + 5, i.s, Math.min(15, hh - 3), "middle", "#fff"); });
    }
    return s + "</svg>";
  }
  function walker(at, ok, step) {
    var b = balance(at), a = step === 0 ? SS.clamp((b.x - 6) * 26, 0, 38) + (b.y > 12.3 ? 14 : 0) : 5, wet = step === 2 || step === 6, dark = step === 6, sk = SKIN[1];
    var s = '<svg viewBox="0 0 480 250" role="img" aria-label="A hiker on the trail"><rect width="480" height="250" fill="' + (dark ? "#3B4A63" : wet ? "#90A4AF" : "#CFE6F3") + '"/><path d="M0 170L110 90 190 150 300 70 420 160 480 120V250H0z" fill="' + (dark ? "#2A374C" : "#9DB6A6") + '"/><path d="M0 206Q240 190 480 204V250H0z" fill="' + (dark ? "#3B4A3A" : "#8FAE74") + '"/>' + pine(70, 214, 1.2) + pine(420, 214, 1.4) + pine(380, 210, .9);
    s += '<ellipse cx="236" cy="224" rx="46" ry="7" opacity=".25"/>' + line("M236 158L222 190 216 220M238 158L256 188 250 220", "#4A5C45", 16) + line("M214 222h12M249 222h12", "#3A2A20", 11);
    s += '<g transform="rotate(' + n1(a) + ' 238 160)"><path d="M' + "178 88h38a8 8 0 0 1 8 8v52a10 10 0 0 1-10 10H186a12 12 0 0 1-12-12V94z" + '" fill="#D9722E" stroke="' + INK + '" stroke-width="2.500"/><path d="M174 104h50" stroke="' + INK + '" stroke-width="2"/><rect x="224" y="86" width="28" height="78" rx="13" fill="#17406B" stroke="' + INK + '" stroke-width="2"/>' + line("M242 98L262 124 280 120", sk, 9) + line("M234 92Q250 100 246 124", "#B4531A", 5) + '<circle cx="242" cy="66" r="18" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.500"/><path d="M224 66a18 18 0 0 1 34-8q-12-2-18 2t-6 14z" fill="' + HAIR[1] + '"/><circle cx="250" cy="66" r="2.200" fill="' + INK + '"/>' + (ok ? line("M247 74q5 3 8 0", INK, 2) : line("M247 76q5-4 8 0", INK, 2)) + (dark && quick(at, "light") ? '<circle cx="259" cy="56" r="4" fill="#F2B632"/><path d="M262 56L440 20V110z" fill="#F2B632" opacity=".28"/>' : "") + "</g>";
    if (step === 0) s += '<path d="M150 224V60" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 6"/>' + tag(150, 40, a > 12 ? "Leaning to fight the pack" : "Standing tall", 15); if (wet) s += rain(480, 250, 55, step);
    return s + "</svg>";
  }
  SS.add("ca-pack", SS.custom({
    title: "Pack it, then hike it", kind: "Packing simulation", intro: "Eleven things have to go in this pack. Decide where each one rides. Then walk five miles with your choices.",
    note: "The weights are samples for the game. Weigh your own pack at home, and ask your counselor what’s right for your size.",
    mount: function (body, api) {
      var at = {}, pick = null, stage = h("div"); body.appendChild(stage);
      function used(k, not) { return ITEMS.reduce(function (a, i) { return a + (at[i.id] === k && i.id !== not ? i.v : 0); }, 0); }
      function plan() {
        SS.clear(stage); var pic = SS.svg(packArt(at)), layer = h("div.pl-scene", pic), tray = h("div.pl-tray2", { role: "group", "aria-label": "Gear" }), msg = h("p.pl-how", { "aria-live": "polite" }), go = SS.btn("Start hiking", live);
        function item(id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; }
        function draw(m) {
          pic.innerHTML = packArt(at); SS.clear(tray); var left = 0;
          ITEMS.forEach(function (i) {
            if (!at[i.id]) left++;
            var b = h("button.pl-chip2", { type: "button", "data-c": i.id, "aria-pressed": pick === i.id ? "true" : "false", onclick: function () { pick = pick === i.id ? null : i.id; draw(); tray.querySelector('[data-c="' + i.id + '"]').focus({ preventScroll: true }); } }, h("strong", (at[i.id] ? "✓ " : "") + i.t), h("span", i.w + " lb" + (at[i.id] ? " · " + ZONE[at[i.id]].t.toLowerCase() : "")));
            SS.drag(b, { targets: function () { return [].slice.call(layer.querySelectorAll("[data-z]")); }, drop: function (t) { pick = i.id; put(t.getAttribute("data-z")); } }); tray.appendChild(b);
          });
          go.disabled = left > 0; msg.textContent = m || (pick ? "Now tap a part of the pack for: " + item(pick).t : left ? "Tap a piece of gear, then tap the part of the pack where it should ride. " + left + " to go." : "All packed: " + balance(at).w + " pounds. Move anything you like, or start hiking.");
        }
        function put(k) { if (!pick) { draw(ZONE[k].t + ". Pick a piece of gear first."); return; } if (used(k, pick) + item(pick).v > ZONE[k].cap) { draw("It won’t fit there. Take something out, or try another part of the pack."); return; } at[pick] = k; pick = null; draw(); }
        Object.keys(ZONE).forEach(function (k) { var z = ZONE[k]; layer.appendChild(h("button", { type: "button", "data-z": k, "aria-label": z.t, style: { position: "absolute", background: "transparent", border: "0", borderRadius: "10px", cursor: "pointer", left: z.x / 4.8 + "%", top: z.y / 4.1 + "%", width: z.w / 4.8 + "%", height: z.h / 4.1 + "%" }, onclick: function () { put(k); } })); });
        [tray, msg, layer, h("p.pl-actions", go)].forEach(function (x) { stage.appendChild(x); }); draw();
      }
      function live() {
        SS.clear(stage); var i = 0, good = 0, d = SS.dots(HIKE.length), pic = SS.svg(""), log = h("ol.pl-log2"), next = SS.btn("Keep walking", step), act = h("p.pl-actions", next); [d, pic, act, log].forEach(function (x) { stage.appendChild(x); }); step();
        function step() {
          var r = HIKE[i].f(at); if (r[0]) good++; d.mark(i, r[0]); pic.innerHTML = walker(at, r[0], i); log.insertBefore(h("li." + (r[0] ? "ok" : "no"), h("strong", HIKE[i].t), " " + r[1]), log.firstChild); i++;
          if (i < HIKE.length) { next.focus({ preventScroll: true }); return; }
          act.remove(); api.finish(good, HIKE.length, h("div", h("p", "Your packing worked at " + good + " of 7 moments."), h("p.pl-actions", SS.btn("Repack and hike again", plan))), good === 7 ? "That pack is ready for inspection." : good > 4 ? "A decent pack with something in the wrong place." : "Your pack fought you all day. Repack it.", true);
        }
      }
      plan(); api._x = { bal: balance };
    },
    selftest: function (host, assert, api) {
      function play(q) { for (var k in q) { host.querySelector('[data-c="' + k + '"]').click(); host.querySelector('[data-z="' + q[k] + '"]').click(); } hit(host, /^Start hiking/, assert); for (var j = 0; j < 6; j++) hit(host, /^Keep walking/, assert); }
      play({ tent: "bottom", water: "bottom", cloth: "bottom", bag: "front", food: "top", snack: "top", cook: "back", fuel: "back", rain: "back", aid: "back", light: "back" }); assert(host.querySelector(".pl-end") && SS.best("ca-pack") < 3, "a careless pack must not earn three stars");
      hit(host, /^Repack/, assert); hit(host, /^Start hiking/, assert); for (var j = 0; j < 6; j++) hit(host, /^Keep walking/, assert); hit(host, /^Play again/, assert);
      play({ bag: "bottom", cloth: "bottom", food: "back", cook: "back", tent: "front", fuel: "front", water: "out", rain: "out", aid: "out", snack: "top", light: "top" }); assert(SS.best("ca-pack") === 3, "a well-packed bag earns three stars");
      var b = api._x.bal({ bag: "bottom", cloth: "bottom", food: "front", cook: "back", tent: "back", fuel: "out", water: "out", rain: "top", aid: "top", snack: "top", light: "top" }); assert(b.x > 6.5, "heavy food far from the back must pull: " + b.x);
    }
  }));

  // ---------- 5. duty roster ----------
  var CREW = [
    { id: "priya", t: "Priya", hint: "Patrol leader. Has cooked for the patrol before.", cook: 1 }, { id: "mateo", t: "Mateo", hint: "Knows the stove and likes to teach.", cook: 1 }, { id: "ines", t: "Ines", hint: "Good cook. Wrist in a splint that has to stay dry.", cook: 1 },
    { id: "theo", t: "Theo", hint: "First campout ever. Wants to learn to cook." }, { id: "noor", t: "Noor", hint: "Peanut allergy." }, { id: "keoni", t: "Keoni", hint: "Away Saturday, 10 AM to 2 PM, helping at a trail project." }, { id: "sam", t: "Sam", hint: "Washed dishes three times on the last campout." }
  ];
  var MEALS = [["sb", "Saturday breakfast", "Oatmeal and fruit"], ["sl", "Saturday lunch", "Peanut butter wraps"], ["ss", "Saturday supper", "Chili and cornbread"], ["ub", "Sunday breakfast", "Pancakes and eggs"]], TASK = [["c", "Cook"], ["h", "Helper"], ["d", "Cleanup"]];
  function roster(p) { // p = {"sb-c": "priya"}
    var out = [], keys = [], byWho = {}, dbl = [], cooks = {}, name = {}; CREW.forEach(function (c) { byWho[c.id] = []; cooks[c.id] = c.cook; name[c.id] = c.t; });
    MEALS.forEach(function (m) { TASK.forEach(function (t) { keys.push(m[0] + "-" + t[0]); }); });
    var empty = keys.filter(function (k) { return !p[k]; }).length; keys.forEach(function (k) { if (p[k]) byWho[p[k]].push(k); });
    out.push({ ok: !empty, t: empty ? "<strong>Holes in the roster:</strong> " + empty + (empty === 1 ? " job has" : " jobs have") + " no name." : "<strong>Every job has a name.</strong> Nobody can say, “I thought you were doing it.”" });
    CREW.forEach(function (c) { var ms = byWho[c.id].map(function (k) { return k.slice(0, 2); }); if (ms.some(function (m, i) { return ms.indexOf(m) !== i; })) dbl.push(c.t); });
    var over = CREW.filter(function (c) { return byWho[c.id].length > 2; }), none = CREW.filter(function (c) { return !byWho[c.id].length; });
    out.push({ ok: !over.length && !none.length && !dbl.length, t: over.length ? "<strong>Not a fair share:</strong> " + over[0].t + " has " + byWho[over[0].id].length + " jobs. Two is plenty." : none.length ? "<strong>Left out:</strong> " + none[0].t + " has nothing to do. That includes patrol leaders and new Scouts." : dbl.length ? "<strong>Two places at once:</strong> " + dbl[0] + " has two jobs at the same meal." : "<strong>Fair:</strong> everyone has one or two jobs, the patrol leader too." });
    var raw = MEALS.filter(function (m) { return !cooks[p[m[0] + "-c"]] && !cooks[p[m[0] + "-h"]]; });
    out.push({ ok: !raw.length, t: raw.length ? "<strong>Nobody at the stove knows how:</strong> " + raw[0][1] + " needs at least one person who has cooked before." : "<strong>Skill:</strong> every meal has someone who has cooked before." });
    var th = byWho.theo.some(function (k) { return /-[ch]$/.test(k) && (cooks[p[k.slice(0, 3) + "c"]] || cooks[p[k.slice(0, 3) + "h"]]); });
    out.push({ ok: th, t: th ? "<strong>Theo gets to learn,</strong> next to somebody who can teach." : "<strong>Theo came to learn to cook.</strong> New Scouts who only get dishes don’t always come back. Put Theo beside a cook." });
    var pn = byWho.noor.some(function (k) { return k.slice(0, 2) === "sl"; });
    out.push({ ok: !pn, t: pn ? "<strong>Allergy:</strong> Saturday lunch means peanut butter on hands, knives and wash water. Keep Noor away from that job. Better yet, change the lunch." : "<strong>Allergy:</strong> Noor isn’t handling peanut butter. Even better, change that lunch so Noor can eat with everybody." });
    var aw = byWho.keoni.some(function (k) { return k.slice(0, 2) === "sl"; }), wr = byWho.ines.some(function (k) { return /-d$/.test(k); });
    out.push({ ok: !aw && !wr, t: aw ? "<strong>Nobody’s home:</strong> Keoni is at the trail project during Saturday lunch." : wr ? "<strong>Ines’s splint</strong> has to stay dry, and cleanup means a sink full of water." : "<strong>Real life:</strong> the roster works around Keoni’s project and Ines’s splint." });
    var dish = CREW.filter(function (c) { return byWho[c.id].filter(function (k) { return /-d$/.test(k); }).length > 1; }), sam = byWho.sam.length && byWho.sam.every(function (k) { return /-d$/.test(k); });
    out.push({ ok: !dish.length && !sam, t: dish.length ? "<strong>Dishes again?</strong> " + dish[0].t + " has cleanup twice." : sam ? "<strong>Dishes again?</strong> Sam did three cleanups last time, and this roster gives Sam nothing else." : "<strong>Jobs rotate,</strong> so nobody is stuck with the greasy pot." });
    return out;
  }
  SS.add("ca-roster", SS.custom({
    title: "The Otter Patrol duty roster", kind: "Build the plan", intro: "Seven Scouts, four meals, twelve jobs. Read about everyone first, because the details matter. There’s more than one good answer.",
    note: "Your requirement is a roster for a campout you’re really going on. Use this one to practice the thinking, then ask your own patrol the same questions.",
    mount: function (body, api) {
      var p = {}, pick = null, tries = 0, crew = h("div.pl-tray2", { role: "group", "aria-label": "Patrol members" }), grid = h("div.pl-board"), msg = h("p.pl-how", { "aria-live": "polite" }), fb = h("div", { "aria-live": "polite" }), act;
      function count(id) { return Object.keys(p).filter(function (k) { return p[k] === id; }).length; }
      function name(id) { return CREW.filter(function (c) { return c.id === id; })[0].t; }
      function draw() {
        SS.clear(crew); SS.clear(grid);
        CREW.forEach(function (c) { crew.appendChild(h("button.pl-chip2", { type: "button", "data-c": c.id, "aria-pressed": pick === c.id ? "true" : "false", onclick: function () { pick = pick === c.id ? null : c.id; draw(); crew.querySelector('[data-c="' + c.id + '"]').focus({ preventScroll: true }); } }, h("strong", c.t + " · " + count(c.id) + (count(c.id) === 1 ? " job" : " jobs")), h("span", c.hint))); });
        MEALS.forEach(function (m) {
          grid.appendChild(h("div.pl-slot", h("div.pl-sloth", h("strong", m[1]), h("span", m[2])), TASK.map(function (t) {
            var k = m[0] + "-" + t[0]; return h("button.pl-chip2", { type: "button", "data-k": k, "aria-label": m[1] + ", " + t[1] + ": " + (p[k] ? name(p[k]) : "empty"), style: p[k] ? { borderColor: "var(--good)", background: "var(--good-tint)" } : { borderStyle: "dashed" }, onclick: function () { if (pick) p[k] = p[k] === pick ? undefined : pick; else if (p[k]) p[k] = undefined; else { msg.textContent = "Tap a Scout first, then tap a job."; return; } draw(); grid.querySelector('[data-k="' + k + '"]').focus({ preventScroll: true }); } }, h("span", t[1]), h("strong", p[k] ? name(p[k]) : "Who?"));
          })));
        });
        msg.textContent = pick ? name(pick) + " is ready for a job. Tap one or more jobs. Tap " + name(pick) + " again to stop." : "Tap a Scout, then tap jobs for them. Tap a filled job to empty it.";
      }
      function test() {
        tries++; var r = roster(p), good = r.filter(function (x) { return x.ok; }).length; SS.clear(fb); fb.appendChild(h("ul.pl-checks", r.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), { html: x.t }); })));
        if (good === r.length) { act.remove(); pick = null; [].forEach.call(body.querySelectorAll(".pl-chip2"), function (b) { b.disabled = true; }); api.finish(tries < 3 ? 1 : tries < 5 ? .7 : .3, 1, h("p", "Post a roster like this where everyone can see it, and bring a spare copy. Paper gets wet."), tries === 1 ? "Your roster works the first time!" : "Your roster works. It took " + tries + " tries."); }
      }
      act = h("p.pl-actions", SS.btn("Post the roster", test)); [crew, msg, grid, act, fb].forEach(function (x) { body.appendChild(x); }); draw(); api._x = { check: roster };
    },
    selftest: function (host, assert, api) {
      function fill(q) { for (var k in q) { var c = host.querySelector('[data-c="' + q[k] + '"]'); if (c.getAttribute("aria-pressed") !== "true") c.click(); host.querySelector('[data-k="' + k + '"]').click(); host.querySelector('[data-c="' + q[k] + '"]').click(); } hit(host, /^Post the roster/, assert); }
      var lazy = { "sb-c": "priya", "sb-h": "mateo", "sb-d": "theo", "sl-c": "priya", "sl-h": "noor", "sl-d": "theo", "ss-c": "mateo", "ss-h": "ines", "ss-d": "sam", "ub-c": "ines", "ub-h": "keoni", "ub-d": "sam" };
      fill(lazy); assert(!host.querySelector(".pl-end"), "the lazy roster must fail"); hit(host, /^Post the roster/, assert); hit(host, /^Post the roster/, assert); for (var k in lazy) host.querySelector('[data-k="' + k + '"]').click();
      var A = { "sb-c": "priya", "sb-h": "theo", "sb-d": "noor", "sl-c": "mateo", "sl-h": "sam", "sl-d": "theo", "ss-c": "ines", "ss-h": "noor", "ss-d": "keoni", "ub-c": "keoni", "ub-h": "ines", "ub-d": "priya" };
      var B = { "sb-c": "mateo", "sb-h": "sam", "sb-d": "keoni", "sl-c": "priya", "sl-h": "theo", "sl-d": "mateo", "ss-c": "ines", "ss-h": "keoni", "ss-d": "noor", "ub-c": "theo", "ub-h": "ines", "ub-d": "sam" };
      assert(api._x.check(B).every(function (x) { return x.ok; }), "a second roster also works");
      fill(A); assert(host.querySelector(".pl-end") && SS.best("ca-roster") < 3, "many tries must not earn three stars"); hit(host, /^Play again/, assert); fill(A); assert(SS.best("ca-roster") === 3, "a good roster earns three stars");
    }
  }));

  // ---------- 6. plan a trek on a contour map ----------
  /* height in feet at a map point. The map is 480 by 420, and 100 units are one mile. */
  function up(x, y) {
    function hill(cx, cy, a, rx, ry, turn) { var c = Math.cos(turn || 0), s = Math.sin(turn || 0), dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; return a * Math.exp(-(u * u + v * v)); }
    var creek = 1e9, i, a, b, t, dx, dy; for (i = 0; i < BROOK.length - 1; i++) { a = BROOK[i]; b = BROOK[i + 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; t = SS.clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); creek = Math.min(creek, Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy)); }
    return 900 + .35 * (420 - y) + 160 * (1 - Math.exp(-creek * creek / 2600)) + hill(178, 142, 1500, 74, 58, -.5) + hill(300, 282, 1080, 58, 50, .3) + hill(60, 60, 500, 70, 60) + hill(246, 222, 360, 70, 60, .7);
  }
  var BROOK = [[470, -5], [462, 70], [440, 130], [446, 200], [424, 262], [414, 318], [372, 362], [300, 392], [214, 398], [190, 425]];
  var NODE = {
    S: { x: 48, y: 372, t: "Trailhead" }, A: { x: 128, y: 322, t: "First junction" }, P: { x: 178, y: 142, t: "Hawk Peak" }, Q: { x: 186, y: 264, t: "Rock spring" }, N: { x: 250, y: 214, t: "The saddle" },
    D: { x: 334, y: 142, t: "Upper junction" }, V: { x: 246, y: 366, t: "Creek trail" }, F: { x: 398, y: 336, t: "The ford" }, B: { x: 340, y: 404, t: "The footbridge" }, E: { x: 462, y: 236, t: "Beaver pond" }, C: { x: 410, y: 72, t: "Camp" }
  };
  var LEG = [["S", "A"], ["A", "P", [[118, 262], [140, 204]]], ["A", "Q", [[150, 288]]], ["Q", "N"], ["N", "P", [[216, 182]]], ["N", "D", [[288, 172]]], ["P", "D", [[238, 128], [290, 124]]], ["D", "C", [[370, 98]]], ["A", "V", [[180, 356]]], ["V", "F", [[320, 362], [366, 350]]], ["V", "B", [[290, 398]]], ["B", "E", [[410, 398], [456, 330]]], ["F", "E", [[440, 290]]], ["E", "C", [[470, 180], [446, 120]]]];
  function legOf(a, b) { return LEG.filter(function (l) { return l[0] === a && l[1] === b || l[0] === b && l[1] === a; })[0]; }
  function ptsOf(a, b) { var l = legOf(a, b), p = [[NODE[l[0]].x, NODE[l[0]].y]].concat(l[2] || [], [[NODE[l[1]].x, NODE[l[1]].y]]); return l[0] === a ? p : p.slice().reverse(); }
  function survey(route) {
    var mi = 0, climb = 0, prof = [], last = null, at = {}; function push(x, y) { var e = up(x, y); if (last && e > last.e) climb += e - last.e; if (last) mi += Math.hypot(x - last.x, y - last.y) / 100; last = { x: x, y: y, e: e }; prof.push([mi, e]); }
    push(NODE[route[0]].x, NODE[route[0]].y); at[route[0]] = [0, 0];
    for (var i = 1; i < route.length; i++) { var p = ptsOf(route[i - 1], route[i]); for (var k = 1; k < p.length; k++) for (var s = 1; s <= 12; s++) push(p[k - 1][0] + (p[k][0] - p[k - 1][0]) * s / 12, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * s / 12); at[route[i]] = [mi, climb]; }
    return { mi: Math.round(mi * 10) / 10, climb: Math.round(climb / 10) * 10, prof: prof, at: at, mins: mi * 30 + climb * .03 };
  }
  function clock(m) { m = Math.round(m / 5) * 5; var hr = Math.floor(m / 60), mm = m % 60; return (hr % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + (hr < 12 ? " AM" : " PM"); }
  var CONT = null;
  function contours() { // marching squares, once
    if (CONT) return CONT; var st = 10, thin = "", bold = "", lv, x, y;
    for (lv = 1000; lv <= 2800; lv += 100) { var d = ""; for (y = 0; y < 420; y += st) for (x = 0; x < 480; x += st) {
      var c = [[x, y], [x + st, y], [x + st, y + st], [x, y + st]], v = c.map(function (p) { return up(p[0], p[1]) - lv; }), cut = []; for (var i = 0; i < 4; i++) { var j = (i + 1) % 4; if ((v[i] > 0) !== (v[j] > 0)) { var f = v[i] / (v[i] - v[j]); cut.push(n1(c[i][0] + (c[j][0] - c[i][0]) * f) + " " + n1(c[i][1] + (c[j][1] - c[i][1]) * f)); } }
      if (cut.length > 1) d += "M" + cut[0] + "L" + cut[1]; if (cut.length > 3) d += "M" + cut[2] + "L" + cut[3]; } if (lv % 500 === 0) bold += d; else thin += d; }
    return CONT = '<path d="' + thin + '" stroke="#B07B45" stroke-width="1.100" fill="none"/><path d="' + bold + '" stroke="#8A5524" stroke-width="2.600" fill="none"/>';
  }
  function lab(x, y, s) { return '<rect x="' + (x - 18) + '" y="' + (y - 11) + '" width="36" height="15" fill="#EFF3DF"/>' + txt(x, y + 2, s, 14, "middle", "#7A4417", 700); }
  function trekMap(route, extra, T) {
    var s = '<svg viewBox="0 0 480 420" role="img" aria-label="Contour map. A high peak is left of center, a lower hill is right of center, a saddle lies between them, and a creek curves around the right and bottom."><rect width="480" height="420" fill="#DCE8C8"/>' + contours();
    s += line("M" + BROOK[0].join(" ") + BROOK.slice(1, -1).map(function (c, i) { var n = BROOK[i + 2]; return "Q" + c.join(" ") + " " + (c[0] + n[0]) / 2 + " " + (c[1] + n[1]) / 2; }).join("") + "L190 425", "#3E7CB1", 5) + '<ellipse cx="444" cy="222" rx="13" ry="20" fill="#8FC3E3" stroke="#3E7CB1" stroke-width="2"/><circle cx="196" cy="256" r="5" fill="#3E7CB1"/>';
    LEG.forEach(function (l) { var shut = T && T.shut && legOf(T.shut[0], T.shut[1]) === l, p = ptsOf(l[0], l[1]); s += '<path d="M' + p.map(function (q) { return q.join(" "); }).join("L") + '" stroke="' + (shut ? "#A6321C" : INK) + '" stroke-width="2.600" stroke-dasharray="7 5" fill="none"/>'; if (shut) { var m = p[Math.floor(p.length / 2)]; s += line("M" + (m[0] - 9) + " " + (m[1] - 9) + "l18 18m0-18l-18 18", "#A6321C", 6); } });
    for (var i = 1; i < route.length; i++) s += line("M" + ptsOf(route[i - 1], route[i]).map(function (q) { return q.join(" "); }).join("L"), "#5B3A8E", 7, .75);
    s += lab(178, 178, "2500") + lab(96, 190, "1500") + lab(330, 328, "1500") + lab(300, 100, "1500") + (extra || "");
    for (var k in NODE) { var n = NODE[k], on = route.indexOf(k) >= 0; s += k === "P" ? '<path d="M178 126l16 26h-32z" fill="' + (on ? "#5B3A8E" : "#fff") + '" stroke="' + INK + '" stroke-width="2.500"/>' : k === "C" ? tent(410, 84, .62) : '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (k === "S" ? 9 : 8) + '" fill="' + (on ? "#5B3A8E" : "#fff") + '" stroke="' + INK + '" stroke-width="2.500"/>'; }
    s += tag(62, 403, "Trailhead", 14) + tag(178, 116, "Hawk Peak", 14) + tag(222, 290, "Spring", 14) + tag(304, 222, "Saddle", 14) + tag(380, 322, "Ford", 14) + tag(350, 386, "Bridge", 14) + tag(418, 52, "Camp", 14);
    return s + '<rect x="6" y="6" width="152" height="46" rx="6" fill="#fff" opacity=".93"/><path d="M14 20h100M14 14v12M114 14v12" stroke="' + INK + '" stroke-width="3"/>' + txt(120, 25, "1 mi", 14, "start") + txt(14, 45, "Lines every 100 feet", 14, "start", INK, 600) + '<path d="M22 100V64M15 74l7-11 7 11" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + txt(22, 118, "N", 15) + "</svg>";
  }
  function profile(R) {
    var W = 480, x, d = "M30 150"; R.prof.forEach(function (p) { d += "L" + n1(30 + p[0] / 9 * 430) + " " + n1(150 - (p[1] - 900) / 1800 * 120); });
    x = n1(30 + R.mi / 9 * 430); return '<svg viewBox="0 0 ' + W + ' 178" role="img" aria-label="Side view of your route: ' + R.mi + " miles with " + R.climb + ' feet of climbing"><rect width="480" height="178" fill="#EEF4F7"/><path d="' + d + "L" + x + ' 150z" fill="#9DB6A6" stroke="#1F4D3A" stroke-width="3" stroke-linejoin="round"/><path d="M30 150H462" stroke="' + INK + '" stroke-width="2"/>' + txt(30, 170, "Trailhead", 14, "start") + txt(462, 170, "9 miles", 14, "end") + txt(240, 20, R.mi + " miles, " + R.climb.toLocaleString("en-US") + " feet of climbing", 16) + "</svg>";
  }
  var TREKS = [
    { name: "October, short day", start: 780, text: "The van reached the trailhead late. You start walking at <strong>1:00 PM</strong>, and the sun sets at 5:50. You want tents up in daylight, so <strong>be in camp by 4:45</strong>. Thunderstorms are likely on high ground after 2:30, and last night’s rain has the ford running <strong>waist deep</strong>.",
      f: function (r, R) { var o = []; o.push(R.start + R.mins <= 1005 ? [1, "In camp at about " + clock(R.start + R.mins) + ", with daylight to spare for tents and supper."] : [0, "You’d reach camp at about " + clock(R.start + R.mins) + ". That’s pitching tents in the dark."]); o.push(r.indexOf("P") >= 0 ? [0, "You’d be on Hawk Peak at about " + clock(R.start + R.at.P[0] * 30 + R.at.P[1] * .03) + ", the highest thing around, as the storms arrive."] : [1, "You stay off the summit while storms are likely."]); o.push(r.indexOf("F") >= 0 ? [0, "Waist-deep moving water can sweep a person away. Never cross that with a pack. Use a bridge or another route."] : [1, "No dangerous water to cross."]); return o; } },
    { name: "June, heavy packs", start: 540, text: "You start at <strong>9:00 AM</strong> with a long day ahead. Arlo is coming back from a knee injury, and the physical therapist said <strong>no more than 700 feet of climbing</strong> in a day. The rock spring is dry, so your route must <strong>touch the creek trail or the pond</strong> to refill bottles. Snowmelt has the ford running fast and cold.",
      f: function (r, R) { return [R.climb <= 700 ? [1, "About " + R.climb + " feet of climbing in all. Longer in miles, but kinder to a knee."] : [0, "About " + R.climb.toLocaleString("en-US") + " feet of climbing. Look for a way where you cross fewer brown lines, even if it’s longer."], r.indexOf("V") >= 0 || r.indexOf("E") >= 0 ? [1, "You pass the creek, where you can filter water on the way."] : [0, "There’s no water on this route while the spring is dry."], r.indexOf("F") >= 0 ? [0, "Fast, icy water at the ford. The footbridge is less than a mile away."] : [1, "Dry feet all day."]]; } },
    { name: "September, going for the top", start: 510, shut: ["A", "Q"], text: "You start at <strong>8:30 AM</strong> in perfect weather. The patrol wants to <strong>climb at least 1,000 feet to the top of a mountain</strong>, because that’s one of the choices in requirement 9b. A ranger says to be <strong>off the summit by noon</strong>. The spring trail is closed by fallen trees (marked with a red X).",
      f: function (r, R) { var t = R.at.P ? R.start + R.at.P[0] * 30 + R.at.P[1] * .03 : 0; return [R.at.P ? [1, "You stand on Hawk Peak, about " + Math.round(R.at.P[1] / 10) * 10 + " feet above the lowest part of your walk."] : [0, "This route never reaches the top of a mountain."], !R.at.P ? [0, "Look for the closed rings with the highest number in the middle."] : t <= 690 ? [1, "You’re on top at about " + clock(t) + ", with time for a photo before you head down."] : [0, "You’d reach the top at about " + clock(t) + ". Too late for the ranger’s advice. Is there a more direct way up?"], R.mins < 330 ? [1, "Then it’s downhill to camp by about " + clock(R.start + R.mins) + "."] : [0, "That’s a very long day with full packs."]]; } }
  ];
  SS.add("ca-trek", SS.custom({
    title: "Read the lines, pick the route", kind: "Map simulation", intro: "Three trips to the same camp, on three very different days. Build a route on the contour map by tapping from point to point. Lines close together mean steep.",
    note: "Hiking time here uses a simple planning rule for a young patrol with packs: 30 minutes for each mile, plus 30 minutes for each 1,000 feet you climb. The map and its places are made up.",
    mount: function (body, api) {
      var i = 0, pts = 0, tries = 0, route = ["S"], stage = h("div.pl-stage", { tabindex: "-1" }), d = SS.dots(4); body.appendChild(d); body.appendChild(stage);
      function trip() {
        var T = TREKS[i], fb = h("div", { "aria-live": "polite" }); SS.clear(stage); d.now(i); tries = 0; route = ["S"];
        var pic = SS.svg(""), layer = h("div.pl-scene", pic), msg = h("p.pl-how", { "aria-live": "polite" }), side = h("div"), act = h("p.pl-actions"), done = false;
        var go = SS.btn("Check this plan", test), undo = SS.btn("Back up one", function () { if (route.length > 1) route.pop(); draw(); }, "btn-outline");
        function nexts() { var last = route[route.length - 1]; return LEG.filter(function (l) { return l.indexOf(last) >= 0 && !(T.shut && legOf(T.shut[0], T.shut[1]) === l); }).map(function (l) { return l[0] === last ? l[1] : l[0]; }).filter(function (k) { return typeof k === "string" && route.indexOf(k) < 0; }); }
        function draw() {
          var last = route[route.length - 1], n = last === "C" || done ? [] : nexts(), R = survey(route);
          pic.innerHTML = trekMap(route, n.map(function (k) { return '<circle cx="' + NODE[k].x + '" cy="' + NODE[k].y + '" r="17" fill="none" stroke="#B4531A" stroke-width="4"/>'; }).join(""), T);
          [].forEach.call(layer.querySelectorAll(".pl-hot"), function (b) { b.disabled = n.indexOf(b.getAttribute("data-n")) < 0; });
          msg.innerHTML = "<strong>" + route.map(function (k) { return NODE[k].t; }).join(" → ") + "</strong><br>" + (last === "C" ? "That’s " + R.mi + " miles. How much climbing do you think it is? Check the plan and see." : R.mi + " miles so far. Tap a circled point to go there."); go.disabled = last !== "C" || done; undo.disabled = route.length < 2 || done;
        }
        Object.keys(NODE).forEach(function (k) { var a = NODE[k]; layer.appendChild(h("button.pl-hot", { type: "button", "data-n": k, "aria-label": "Go to " + a.t, style: { left: (a.x - 22) / 4.8 + "%", top: (a.y - 22) / 4.2 + "%", width: 44 / 4.8 + "%", height: 44 / 4.2 + "%" }, onclick: function () { if (nexts().indexOf(k) < 0) return; route.push(k); draw(); } })); });
        function test() {
          tries++; var R = survey(route); R.start = T.start; var r = T.f(route, R), good = r.every(function (x) { return x[0]; }); SS.clear(side); SS.clear(fb); side.appendChild(SS.svg(profile(R)));
          fb.appendChild(h("ul.pl-checks", r.map(function (x) { return h("li." + (x[0] ? "ok" : "no"), x[1]); })));
          if (!good) { fb.appendChild(h("p.pl-how", "Back up and try another way. The side view above shows where this route climbs.")); return; }
          done = true; pts += tries === 1 ? 2 : tries < 4 ? 1 : 0; d.mark(i, tries === 1); draw(); SS.clear(act); var b = SS.btn(i === 2 ? "One last problem" : "Next trip", function () { i++; if (i < 3) trip(); else fog(); stage.focus({ preventScroll: true }); }); act.appendChild(b); b.focus({ preventScroll: true });
        }
        act.appendChild(go); act.appendChild(undo); [h("p.pl-nodeh", "Trip " + (i + 1) + ". " + T.name), h("p.pl-story", { html: T.text }), msg, layer, act, side, fb].forEach(function (x) { stage.appendChild(x); }); draw(); api._x = X; X.tap = function (k) { layer.querySelector('[data-n="' + k + '"]').click(); };
      }
      function fog() {
        SS.clear(stage); d.now(3); var brg = 180, n = 0, want = bearing("D", "C"), pic = SS.svg(""), fb = SS.feedback(), act = h("p.pl-actions"), done = false;
        function draw() { var a = brg * Math.PI / 180, x = NODE.D.x, y = NODE.D.y; pic.innerHTML = trekMap(["D"], '<path d="M' + x + " " + y + "l" + n1(Math.sin(a) * 125) + " " + n1(-Math.cos(a) * 125) + '" stroke="#5B3A8E" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="30" fill="none" stroke="#5B3A8E" stroke-width="2"/>'); }
        var sl = SS.slider("Bearing", 0, 359, 1, 180, function (v) { return v + "°"; }, function (v) { if (!done) { brg = v; draw(); } });
        function test() {
          n++; var off = Math.abs((brg - want + 540) % 360 - 180);
          if (off <= 5) { done = true; pts += n === 1 ? 2 : n < 4 ? 1 : 0; d.mark(3, n === 1); fb.say(true, "About " + want + " degrees, which is northeast. You follow the needle from tree to tree, and a tent appears out of the fog."); SS.clear(act); sl.input.disabled = true; var b = SS.btn("See how you did", function () { SS.clear(body); api.finish(pts, 8, h("ul", h("li", "The best route depends on the day: light, weather, water, and who’s with you."), h("li", "Close lines are steep. A dip between two high places is a saddle, and it’s often the easiest way across."), h("li", "Longer and flatter can be faster than shorter and steeper."), h("li", "Leave your route and return time with an adult at home.")), pts >= 8 ? "You could lead this patrol to camp." : "Good map work. Try for the right route on the first plan.", true); }); act.appendChild(b); b.focus({ preventScroll: true }); return; }
          fb.say(false, Math.abs(off - 180) < 8 ? "That’s the way back. You’re reading the bearing from camp to the junction, exactly opposite." : "Your line misses camp by about " + off + " degrees. " + (off * 1.0 / 57.3 * dist("D", "C") * 5280 / 100 > 500 ? "Over this distance, that puts you more than " + Math.floor(off / 57.3 * dist("D", "C") * 52.8 / 100) * 100 + " feet off to one side." : "Turn the dial a little more."));
        }
        act.appendChild(SS.btn("Walk this bearing", test));
        [h("p.pl-nodeh", "Last problem. Fog"), h("p.pl-story", "You’re at the upper junction, and fog hides everything past 50 feet. Snow covers the trail. Turn the bearing until the line on the map points from the junction to camp. Your compass is already set for local declination."), pic, sl, act, fb].forEach(function (x) { stage.appendChild(x); }); draw(); X.want = want; X.set = function (v) { brg = v; draw(); };
      }
      function dist(a, b) { return Math.hypot(NODE[a].x - NODE[b].x, NODE[a].y - NODE[b].y); }
      function bearing(a, b) { return Math.round((Math.atan2(NODE[b].x - NODE[a].x, NODE[a].y - NODE[b].y) * 180 / Math.PI + 360) % 360); }
      var X = { survey: survey }; api._x = X; trip();
    },
    selftest: function (host, assert, api) {
      var all = []; (function walk(r) { var last = r[r.length - 1]; if (last === "C") { all.push(r); return; } LEG.forEach(function (l) { var k = l[0] === last ? l[1] : l[1] === last ? l[0] : null; if (k && r.indexOf(k) < 0) walk(r.concat([k])); }); })(["S"]);
      function wins(T) { return all.filter(function (r) { if (T.shut) for (var i = 1; i < r.length; i++) if (legOf(r[i - 1], r[i]) === legOf(T.shut[0], T.shut[1])) return false; var R = survey(r); R.start = T.start; return T.f(r, R).every(function (x) { return x[0]; }); }); }
      var W = TREKS.map(wins); if (api._x.log) api._x.log(all.map(function (r) { var R = survey(r); return r.join("") + " " + R.mi + "mi " + R.climb + "ft " + Math.round(R.mins) + "min"; }), W); W.forEach(function (w, i) { assert(w.length >= 1 && w.length < all.length / 2, "trip " + (i + 1) + " winners " + JSON.stringify(w) + " of " + all.length); });
      function play(routes, b) { routes.forEach(function (rs) { rs.forEach(function (r, j) { while (!/Back up one/.test(host.textContent) === false && host.querySelector(".btn-outline") && !host.querySelector(".btn-outline").disabled) host.querySelector(".btn-outline").click(); r.slice(1).forEach(function (k) { api._x.tap(k); }); hit(host, /^Check this plan/, assert); }); hit(host, /^Next trip|^One last/, assert); }); (b || []).concat([api._x.want]).forEach(function (v) { api._x.set(v == null ? api._x.want : v); hit(host, /^Walk this/, assert); }); hit(host, /^See how/, assert); }
      var direct = ["S", "A", "P", "D", "C"]; if (W.every(function (w) { return w.length; })) { play([[direct, W[0][0]], [direct, W[1][0]], [W[2][0]]], [180]); assert(host.querySelector(".pl-end") && SS.best("ca-trek") < 3, "always taking the straight line must not earn three stars"); hit(host, /^Play again/, assert); play([[W[0][0]], [W[1][0]], [W[2][0]]]); assert(SS.best("ca-trek") === 3, "good routes earn three stars"); }
    }
  }));

  // ---------- pitch it: a rehearsal for the hands-on part of 6a ----------
  function pitchArt(n) {
    var s = '<rect width="360" height="280" fill="#DCEBF5"/><path d="M0 128Q90 110 180 122T360 116V280H0z" fill="#B9CF9A"/>' + pine(26, 134, .8) + pine(334, 128, .7) + line("M296 62h40M306 76h34M280 90h42M280 90l9-7M280 90l9 7", "#fff", 4, .95) + txt(318, 50, "wind", 14, "middle", "#17406B"), stake = function (x, y, d) { return line("M" + x + " " + y + "l" + d * 9 + " -13", "#A6321C", 5); };
    if (n === 0) s += line("M120 214l22-8M196 226l18 6M236 200l16-10", "#6B4A2E", 5) + '<ellipse cx="166" cy="206" rx="8" ry="5" fill="#8C8377" stroke="' + INK + '" stroke-width="1.5"/>';
    if (n >= 1) s += n === 1 ? '<path d="M92 226L126 184H252L286 226z" fill="#4F6F8C" stroke="' + INK + '" stroke-width="2.5"/>' : '<path d="M84 228L122 180H256L294 228z" fill="#4F6F8C" opacity=".0"/>';
    if (n === 2) s += '<path d="M80 228L120 180H258L298 228z" fill="#D9722E" stroke="' + INK + '" stroke-width="2.5"/><path d="M80 228L120 180 134 180 112 228z" fill="#8A4318"/>' + txt(196, 210, "tent, flat", 15, "middle", INK);
    if (n >= 3) {
      s += '<path d="M80 228Q92 104 190 100T298 228z" fill="' + (n >= 5 ? "#2F6B50" : "#D9722E") + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M96 228Q112 158 132 150 146 176 150 228z" fill="' + INK + '" opacity=".75"/>';
      s += line("M82 226Q120 96 204 100T296 226M118 196Q170 96 220 104T262 200", n >= 5 ? "#1F4D3A" : "#F2B632", n >= 5 ? 3 : 5);
    }
    if (n >= 4) s += stake(72, 238, -1) + stake(306, 238, 1) + line("M82 228L70 232M298 228L308 232", INK, 2.5);
    if (n >= 5) s += line("M112 142L40 236M270 142L346 236", INK, 2.2) + stake(38, 242, -1) + stake(348, 242, 1);
    return SS.scene(s + SS.caption(["Looked up, looked down, picked up sticks", "Ground cloth down", "Tent on top, door away from the wind", "Poles in, and up it goes", "Corners staked, tops leaning out", "Fly on, lines snug, air space all around"][n]));
  }
  SS.add("ca-pitch", SS.rehearse({ title: "Pitch it with a buddy", kind: "Rehearsal", intro: "You and another Scout have a dome tent, a ground cloth and 20 minutes of daylight. Say each step out loud, the way you’d do it with a real buddy.",
    note: "This is one kind of dome. Your tent’s own directions come first, because some tents have to be staked before the poles go up.", parts: [SS.part("Dome tent", "You’ve picked a level, durable spot, and nothing is out of the bag yet.", pitchArt, [
      ["What do you do before you unroll anything?", "Look up for dead limbs, then pick up sticks and stones", "One stone can poke a hole in the floor, or in your sleep.", [["Dig a small ditch around the spot for the rain", "Digging scars the ground. A spot that drains well does the job."], ["Pull up the plants so that the ground is smooth", "Leave the ground as you found it. Move only the loose things."]], 0],
      ["Next is the ground cloth. How big should it end up?", "A little smaller than the tent floor, with any extra folded under", "Now the rain that runs off the tent lands on soil, not on the cloth.", [["A little bigger, so your boots have a dry place", "Rain lands on the edge and runs right under you."], ["Exactly as it came, whatever sticks out", "Fold it. An edge that sticks out catches rain like a bowl."]], 1],
      ["Your buddy spreads out the tent. Which way does the door face?", "Away from the wind", "Rain stays out when you open it, and the wind can’t fill the tent like a balloon.", [["Into the wind, for fresh air", "The first gust with the door open lifts the whole tent."], ["Toward the campfire, for the warmth", "Sparks melt holes in tents. Keep well away from any fire."]], 2],
      ["The poles are together. How do you raise it?", "One of you on each side, bend the poles together, slowly", "You push the poles gently, and your buddy guides them into the corners. Talk the whole time.", [["Pull each pole through its sleeve from the far end", "The sections come apart inside the sleeve. Push, don’t pull."], ["One of you bends a pole fast while the other films it", "A pole that’s bent hard from one side can snap."]], 3],
      ["It stands up by itself. What about stakes?", "Stake each corner, with the top of the stake leaning away from the tent", "Pull the floor square and snug first. A slant of about 45 degrees holds best.", [["Skip them, since a dome stands on its own", "An empty dome is a kite."], ["Stake each corner, with the top leaning toward the tent", "The first strong tug slides it right out."]], 4],
      ["Last, the fly. How should it sit?", "Snug, with a gap between the fly and the tent wall", "Damp air can escape, and rain can’t soak through where the two would touch.", [["Loose, resting right on the tent wall", "Where they touch, water comes through."], ["Tight on the windy side, and loose on the other", "It flaps all night. Snug each line a little, then go around again."]], 5]
    ], ["Pitch a real tent with another Scout, out loud", "Swap jobs and do it again", "Take it down, shake it out, and hang it up until it’s dry"])] }));

  // ---------- 7. a weekend of food ----------
  var FOOD = [
    { id: "eggs", k: "b", t: "Egg and pork sausage tacos", cost: 22, cold: 1, meat: 1, hint: "$22 · needs the cooler · pork" }, { id: "oats", k: "b", t: "Oatmeal, raisins and seeds", cost: 10, hint: "$10 · dry box" }, { id: "yog", k: "b", t: "Yogurt and granola cups", cost: 18, cold: 1, milk: 1, hint: "$18 · needs the cooler · milk" }, { id: "cakes", k: "b", t: "Just-add-water pancakes, bananas", cost: 12, hint: "$12 · dry box · no milk in this mix" },
    { id: "turk", k: "l", t: "Turkey wraps and apples", cost: 24, cold: 1, meat: 1, hint: "$24 · needs the cooler · meat" }, { id: "ramen", k: "l", t: "Noodles with dried vegetables", cost: 12, stove: 1, hint: "$12 · light · vegetable broth · boils on a small stove" }, { id: "melt", k: "l", t: "Grilled cheese and soup", cost: 16, cold: 1, milk: 1, hint: "$16 · needs the cooler · milk" }, { id: "tuna", k: "l", t: "Tuna or bean pouches, pita, carrots", cost: 18, hint: "$18 · dry box · no cooking · each Scout picks" }, { id: "salad", k: "l", t: "Black bean and corn salad, chips", cost: 14, hint: "$14 · heavy cans · no cooking" },
    { id: "chick", k: "s", t: "Raw chicken foil packs", cost: 30, cold: 1, meat: 1, hint: "$30 · needs the cooler · meat" }, { id: "curry", k: "s", t: "Lentil curry and rice", cost: 16, hint: "$16 · dry box" }, { id: "mac", k: "s", t: "Mac and cheese with broccoli", cost: 14, milk: 1, hint: "$14 · dry box · milk" }, { id: "spag", k: "s", t: "Spaghetti, jar of tomato sauce", cost: 15, hint: "$15 · dry box" }
  ];
  // who is at the table: each group rules out some cards, and one menu can work for everybody
  var TABLE = [
    { b: "Kavya: milk allergy", say: "<strong>Kavya is allergic to milk.</strong>", no: ["milk"], ok: "everyone, Kavya too, can eat every meal. You still read the labels.", bad: function (f) { return f.t + ": there’s milk in it. Don’t make Kavya eat something separate when the whole patrol could share a meal that’s safe."; } },
    { b: "Rosa: vegetarian", say: "<strong>Rosa is vegetarian,</strong> and eats eggs and milk, but no meat or fish.", no: ["meat"], ok: "Rosa can eat every meal with everybody else, and picks a bean pouch, not tuna.", bad: function (f) { return f.t + ": Rosa would have to pick around the meat. Choose a meal the whole patrol can share."; } },
    { b: "Sam: halal", say: "<strong>Sam eats halal food,</strong> which rules out pork, and other meat unless it’s halal. This store’s meat isn’t marked halal.", no: ["meat"], ok: "Sam can eat every meal. Sam’s family helped you check the packages.", bad: function (f) { return f.t + " won’t work for Sam. The meat here isn’t marked halal. Find a halal butcher, or pick a meal without meat."; } },
    { b: "Theo: kosher", say: "<strong>Theo keeps kosher.</strong> This store’s meat isn’t marked kosher, and Theo doesn’t mix meat with milk.", no: ["meat"], ok: "Theo can eat every meal. You looked for kosher marks, and asked Theo’s family about pots and pans.", bad: function (f) { return f.t + " won’t work for Theo. The meat here isn’t marked kosher. Order some that is, or pick a meal without meat."; } },
    { b: "All four", say: "<strong>All four are coming:</strong> Kavya (milk allergy), Rosa (vegetarian), Sam (halal) and Theo (kosher). This store’s meat isn’t marked halal or kosher.", no: ["milk", "meat"], ok: "one menu, and nobody sits out. This is easier than cooking four suppers.", bad: function (f) { return f.t + (f.meat ? ": there’s meat in it that Rosa, Sam and Theo don’t eat." : ": there’s milk in it, and Kavya is allergic.") + " Look for a meal that all eight can share."; } }
  ], who = 0;
  SS.add("ca-menu", SS.place({
    title: "Seven meals, one cooler", intro: "Eight Scouts, Friday noon to Sunday afternoon. You have <strong>$112</strong> and one small cooler. The ice is fresh on Friday and <strong>melted by Saturday noon</strong>. Saturday’s lunch is a <strong>trail meal</strong> from your packs, cooked on a lightweight stove. Then choose who’s at the table.",
    note: "Prices are samples for the game. People keep food rules in different ways, so ask each Scout or their family. Read the label on every package when someone has an allergy.",
    slots: [{ id: "fl", label: "Friday lunch", hint: "On arrival", cap: 1 }, { id: "fs", label: "Friday supper", cap: 1 }, { id: "sb", label: "Saturday breakfast", cap: 1 }, { id: "sl", label: "Saturday trail lunch", hint: "Cooked 4 miles from camp", cap: 1 }, { id: "ss", label: "Saturday supper", cap: 1 }, { id: "ub", label: "Sunday breakfast", cap: 1 }, { id: "ul", label: "Sunday lunch", cap: 1 }],
    cards: FOOD, go: "Shop and go",
    check: function (at) {
      var by = {}, slots = ["fl", "fs", "sb", "sl", "ss", "ub", "ul"], nm = { fl: "Friday lunch", fs: "Friday supper", sb: "Saturday breakfast", sl: "the trail lunch", ss: "Saturday supper", ub: "Sunday breakfast", ul: "Sunday lunch" }, cost = 0; FOOD.forEach(function (f) { if (at[f.id]) { by[at[f.id]] = f; cost += f.cost; } });
      var empty = slots.filter(function (s) { return !by[s]; }), odd = slots.filter(function (s) { return by[s] && by[s].k !== s.charAt(1); }), warm = slots.slice(3).filter(function (s) { return by[s] && by[s].cold; }), T = TABLE[who], bar = slots.filter(function (s) { return by[s] && T.no.some(function (k) { return by[s][k]; }); }), tr = by.sl;
      return [
        { ok: !empty.length && !odd.length, t: empty.length ? "<strong>Hungry patrol:</strong> nothing is planned for " + nm[empty[0]] + "." : odd.length ? "<strong>Wrong meal:</strong> " + by[odd[0]].t.toLowerCase() + " for " + nm[odd[0]] + "? The requirement asks for two breakfasts, three lunches and two suppers." : "<strong>All seven meals are planned:</strong> two breakfasts, three lunches, two suppers." },
        { ok: cost <= 112 && !empty.length, t: "<strong>Money:</strong> $" + cost + " of $112" + (cost > 112 ? ". Something has to change. Cooler food often costs more." : ", or about $" + (Math.round(cost / 8 * 100) / 100).toFixed(2) + " for each Scout.") },
        { ok: !warm.length, t: warm.length ? "<strong>Food safety:</strong> " + by[warm[0]].t + " would sit in a warm cooler until " + nm[warm[0]] + ". Perishable food above 40°F for more than two hours goes in the trash. Eat cooler food first." : "<strong>Food safety:</strong> cooler food gets eaten first, while there’s still ice." },
        { ok: !bar.length, t: "<strong>Everyone eats:</strong> " + (bar.length ? T.bad(by[bar[0]]) : T.ok) },
        { ok: !!tr && !!tr.stove, t: tr && tr.stove ? "<strong>Trail meal:</strong> light, dry, and hot in minutes on a small stove." : "<strong>Trail meal:</strong> " + (tr ? tr.t + " isn’t a light meal cooked on a backpacking stove." : "Saturday lunch is empty.") + " At least one of your real meals must be a trail meal that needs a lightweight stove." }
      ];
    },
    sol: { salad: "fl", spag: "fs", eggs: "sb", ramen: "sl", curry: "ss", oats: "ub", tuna: "ul" },
    after: "<p>On a <strong>backpacking</strong> trip, the chicken, the cans and the jar would all stay home, because you carry every ounce. On a <strong>float trip</strong>, weight matters less, but everything has to survive a dunking.</p><p>Now pick another table at the top. How much of your menu still works?</p>"
  }));
  var MENU = SS.games["ca-menu"], menuMount = MENU.mount;
  MENU.mount = function (body, api) {
    var say = h("p.pl-story", { "aria-live": "polite", html: TABLE[who].say });
    body.appendChild(h("div.pl-tabs", { role: "group", "aria-label": "Who is at the table?" }, TABLE.map(function (t, i) { return h("button.pl-tab", { type: "button", "aria-pressed": String(i === who), onclick: function () { who = i; api.restart(); var b = body.querySelectorAll(".pl-tab")[i]; if (b) b.focus({ preventScroll: true }); } }, t.b); })));
    body.appendChild(say); menuMount(body, api);
  };

  // ---------- 8. which tent for which trip ----------
  var TRIP = {
    back: { l: "Backpacking, 6 miles in", ok: { hybrid: "Light enough to split between two packs, and the netting and rainfly handle bugs and rain." }, no: { tarp: "Light, but there’s no floor and no netting. The mosquitoes have been told you’re coming.", dome: "It would work, but 9 pounds is a lot to carry for six miles.", wall: "Forty-five pounds of canvas. Nobody makes it past the parking lot.", winter: "You’d carry extra pounds for snow that isn’t coming, and roast inside.", aframe: "It would keep you dry, but there’s a lighter tent on the rack.", ham: "You’re camping above the last trees. There’s nothing to hang it from." } },
    star: { l: "Dry desert, warm night", ok: { tarp: "No rain, no bugs, lots of stars. A tarp gives you shade and a dry spot, and it weighs almost nothing." }, no: { ham: "Good idea, wrong place. The tallest thing out here is a bush.", winter: "It’s a warm night. You’d sleep in an oven.", wall: "Far more tent than one warm night needs.", hybrid: "It would work, but another trip needs it more.", dome: "It would work, but another trip needs it more.", aframe: "The stakes won’t hold in loose sand. Something simpler will do." } },
    week: { l: "A week at camp, with cots", ok: { wall: "Straight walls, headroom for cots, and room to stand up. Weight doesn’t matter when a truck brings it." }, no: { dome: "It holds sleeping bags on the ground, not two cots and two trunks.", tarp: "A whole week with no walls and no floor gets old by Tuesday.", hybrid: "You can’t even sit up straight, and it’s for seven days.", winter: "It’s July. That tent is built to hold heat in.", aframe: "The slanted walls leave no room for cots.", ham: "Camp gave you cots, and there are no trees in the site." } },
    snow: { l: "Windy ridge in January", ok: { winter: "Strong poles and solid walls stand up to wind and a load of snow." }, no: { hybrid: "Thin poles and mesh walls. Snow blows right through the netting, and a heavy load could flatten it.", dome: "Three-season poles can bend or snap under wet snow.", tarp: "A shelter with no walls on a windy ridge in January is asking a lot of your sleeping bag.", wall: "Tall, flat walls catch wind like a sail.", aframe: "It might stand, but snow piles up on it, and there’s a tent made for this.", ham: "Cold air moves under a hammock all night. Without special insulation, that’s the coldest bed here." } },
    pad: { l: "Gravel pad where stakes won’t go in", ok: { dome: "It stands up on its own poles. You weigh down the corners from inside, and tie the lines to rocks." }, no: { aframe: "An A-frame needs its stakes pulled tight. On hard gravel, it falls over.", tarp: "No stakes, no trees, no tarp.", hybrid: "This one needs stakes to stretch out. The stakes bend on hard gravel.", wall: "It needs big stakes and ropes, and the ground says no.", winter: "It would stand up, but save it for the trip that needs it.", ham: "The only posts here hold up a sign." } }
  };
  SS.add("ca-tent", SS.place({
    title: "Gear closet: one tent left", intro: "Five trips leave this month, and the troop’s gear closet has seven shelters. You’re the quartermaster. Send each trip out with one that fits.",
    note: "Weights are samples for the game. Real tents vary a lot, so check the tag or use a scale.",
    slots: [{ id: "back", label: "Backpacking", hint: "6 miles in, above the trees. Rain and mosquitoes likely.", cap: 1 }, { id: "star", label: "Desert overnight", hint: "Warm, dry, no bugs. Soft sand, no trees.", cap: 1 }, { id: "week", label: "Week at summer camp", hint: "Two Scouts, two cots. A truck brings the gear.", cap: 1 }, { id: "snow", label: "January ridge", hint: "Snow and strong wind.", cap: 1 }, { id: "pad", label: "Gravel tent pad", hint: "Car camping. Stakes just bend.", cap: 1 }],
    cards: [{ id: "tarp", t: "Tarp and cord", hint: "1.5 lb. No floor, no walls." }, { id: "aframe", t: "Older A-frame", hint: "6 lb. Two poles. Stands only when it’s staked." }, { id: "dome", t: "Freestanding dome", hint: "9 lb. Holds its shape without stakes." }, { id: "wall", t: "Canvas wall tent", hint: "45 lb. Straight sides, stand-up room." }, { id: "hybrid", t: "Light hybrid tent", hint: "4 lb. Mesh, rainfly, vestibule. Needs stakes." }, { id: "winter", t: "Four-season tent", hint: "10 lb. Strong poles, solid walls. Stands alone." }, { id: "ham", t: "Hammock and fly", hint: "3 lb. Needs two strong, live trees." }],
    check: function (at) { return Object.keys(TRIP).map(function (s) { var T = TRIP[s], c = Object.keys(at).filter(function (k) { return at[k] === s; })[0]; return { ok: !!(c && T.ok[c]), t: "<strong>" + T.l + ":</strong> " + (c ? T.ok[c] || T.no[c] : "This group is sleeping under the van.") }; }); },
    go: "Send them out", sol: { hybrid: "back", tarp: "star", wall: "week", winter: "snow", dome: "pad" },
    after: "<p>If your closet has only one kind of tent, change the trip or the spot to fit it. A plain three-season tent in good shape covers most Scout campouts.</p>"
  }));

  // ---------- 9. stove counter ----------
  function bench(kind, night) {
    var s = '<svg viewBox="0 0 480 190" role="img" aria-label="' + { can: "A small stove screwed on top of a round fuel canister", liq: "A low stove joined by a hose to a red fuel bottle with a pump", two: "A two-burner stove joined to a tank of propane", rain: "A tent in heavy rain with a stove beside its open door" }[kind] + '"><rect width="480" height="190" fill="' + (night ? "#33456B" : kind === "rain" ? "#90A4AF" : "#DCEBF5") + '"/><path d="M0 132Q240 120 480 132V190H0z" fill="' + (night ? "#E8EEF2" : "#A9BE86") + '"/>';
    function flame(x, y) { return '<path d="M' + x + " " + y + "q-9-9-2-19 2 6 6 5 0-7 4-10 10 14 2 24z" + '" fill="#3E7CB1"/>'; }
    if (kind === "can") s += '<path d="M200 118h80v30a10 10 0 0 1-10 10h-60a10 10 0 0 1-10-10z" fill="#5A6670" stroke="' + INK + '" stroke-width="2.500"/><path d="M200 118q40-16 80 0z" fill="#8A96A0" stroke="' + INK + '" stroke-width="2.500"/>' + line("M240 110V88M212 76H268M222 88l-8-12M258 88l8-12", INK, 5) + flame(238, 92) + '<rect x="206" y="32" width="68" height="40" rx="5" fill="#B7BFC6" stroke="' + INK + '" stroke-width="2.500"/>' + line("M274 44h34", INK, 5);
    if (kind === "liq") s += line("M180 156l16-26M260 156l-16-26M176 156h88M186 132V92M254 132V92", INK, 5) + '<rect x="200" y="112" width="40" height="20" rx="5" fill="#8A96A0" stroke="' + INK + '" stroke-width="2.500"/>' + flame(218, 112) + '<rect x="182" y="50" width="76" height="40" rx="5" fill="#B7BFC6" stroke="' + INK + '" stroke-width="2.500"/>' + line("M240 126Q300 170 340 142", "#5A6670", 5) + '<rect x="338" y="124" width="96" height="32" rx="14" fill="#A6321C" stroke="' + INK + '" stroke-width="2.500"/>' + line("M330 140h12", INK, 9) + (night ? tag(90, 40, "5°F", 18) : "");
    if (kind === "two") s += '<path d="M120 96h190v36H120z" fill="#2F6B50" stroke="' + INK + '" stroke-width="2.500"/><path d="M120 96V44h190v52" fill="#4C8A6A" stroke="' + INK + '" stroke-width="2.500"/>' + line("M138 96h64M226 96h64", INK, 6) + flame(168, 94) + flame(256, 94) + '<circle cx="190" cy="116" r="7" fill="#fff" stroke="' + INK + '"/><circle cx="240" cy="116" r="7" fill="#fff" stroke="' + INK + '"/>' + line("M310 118q30 4 46-10", "#5A6670", 6) + '<rect x="352" y="86" width="46" height="72" rx="16" fill="#D9722E" stroke="' + INK + '" stroke-width="2.500"/><rect x="366" y="74" width="18" height="14" fill="#8A96A0" stroke="' + INK + '" stroke-width="2"/>' + line("M124 132v28M306 132v28", "#5E3F28", 7) + '<rect x="108" y="130" width="214" height="9" fill="#B98A55" stroke="' + INK + '" stroke-width="2"/>';
    if (kind === "rain") s += tent(210, 156, 3) + '<g transform="translate(330 156) scale(.5)">' + '<path d="M-40-34h80v26a10 10 0 0 1-10 10h-60a10 10 0 0 1-10-10z" fill="#5A6670" stroke="#1B1F1D" stroke-width="3"/><path d="M-28-46h56M0-40v-6" stroke="#1B1F1D" stroke-width="6"/></g>' + rain(480, 190, 60, 4);
    return s + "</svg>";
  }
  SS.add("ca-stove", SS.detect({
    title: "The stove counter", intro: "Four groups come to you for a stove. Ask the right questions before you hand one over, because you only have time for a few.",
    cases: [
      { name: "Three nights in July", art: bench("can"), checks: 3, story: "“We’re five Scouts and two adults, backpacking 14 miles. Which stove do we want?”", clues: [
        { t: "What’s on the menu?", say: "Oatmeal, noodles, instant rice. Everything just needs boiling water.", key: true }, { t: "How cold will the nights be?", say: "Lows around 50°F.", key: true }, { t: "Who’s carrying it?", say: "Everybody carries their own gear and a share of the group’s. Every ounce counts.", key: true }, { t: "What color tents?", say: "Orange. They’re very proud of them." }, { t: "Any birthdays on the trip?", say: "Rafael turns 14 on Saturday. There will be no cake." }],
        stages: [{ ask: "Which stove goes with them?", answers: [
          { t: "A small canister stove", ok: true, why: "Light, simple and quick to boil water in mild weather. It screws onto the canister, and there’s no priming." },
          { t: "A liquid fuel stove", why: "It works fine, but it’s heavier and takes more practice. In 50°F weather, you’d carry that for nothing." },
          { t: "A two-burner propane stove", why: "Great pancakes, terrible backpacking. The stove and tank weigh more than two sleeping bags." },
          { t: "A can stove made from a soda can", why: "Popular online, but Scouting America doesn’t allow homemade stoves." }] },
        { ask: "They have two spare canisters. Where do those spend the night?", answers: [
          { t: "Upright, away from tents and flames", ok: true, why: "Spare fuel stays in its original container, secured, and well away from tents, buildings and anything hot." },
          { t: "In a tent, so that they stay warm", why: "Never keep fuel where people sleep. A small leak in a closed tent is a big problem." },
          { t: "By the fire ring, ready for breakfast", why: "Heat raises the pressure inside. Coals can stay hot all night." }] }] },
      { name: "January, melting snow", art: bench("liq", 1), checks: 3, story: "“It’s a snow campout. We’ll melt snow for all our water.”", clues: [
        { t: "What’s the forecast low?", say: "5°F on Saturday night.", key: true }, { t: "How long will the stove run?", say: "Hours. Melting snow for ten people takes a lot of fuel.", key: true }, { t: "Who knows how to run it?", say: "Dana, an adult leader, has used one for years and will supervise.", key: true }, { t: "Is there cell service?", say: "One bar, if you stand on the picnic table." }, { t: "What’s for dessert?", say: "Snow with maple syrup." }],
        stages: [{ ask: "Which stove?", answers: [
          { t: "A liquid fuel stove burning white gas", ok: true, why: "You pump up the pressure by hand, so it still burns hot when it’s far below freezing." },
          { t: "A canister stove", why: "The colder the canister, the lower the pressure. Near 5°F, many canister stoves fade to a weak flame or nothing." },
          { t: "A campfire, no stove at all", why: "A fire is slow, and dry wood may be under two feet of snow. For drinking water, take something you can count on." }] },
        { ask: "The stove runs dry with the pot half melted. What now?", answers: [
          { t: "Shut it off, let it cool, then refill", ok: true, why: "Let it cool all the way, move away from flames, and refill with the adult there. Wipe up spills and wait before you light it." },
          { t: "Refill it fast while the pot’s still warm", why: "White gas gives off vapor that a hot burner can light. Never refuel a hot stove." },
          { t: "Pour in some gasoline from the van", why: "Car gasoline isn’t recommended for stoves in Scouting, and a stove should burn only the fuel its maker names." }] }] },
      { name: "Pancakes for fourteen", art: bench("two"), checks: 2, story: "“We’re camping right next to the parking lot, and we’re making pancakes for the whole crowd.”", clues: [
        { t: "How far do you carry it?", say: "About 30 feet, from the van to a table.", key: true }, { t: "How many pans at once?", say: "Two griddles, for an hour or more.", key: true }, { t: "What kind of syrup?", say: "There are strong feelings about this. Two kinds." }, { t: "How early is breakfast?", say: "7:00 AM. Nobody is happy about it." }],
        stages: [{ ask: "Which stove?", answers: [
          { t: "The two-burner propane stove", ok: true, why: "Wide, steady and easy to turn down low. Weight doesn’t matter when you carry it 30 feet." },
          { t: "Two little canister stoves", why: "A wide griddle on a tiny burner heats in one spot and tips easily, and you’d need more canisters than you can carry." },
          { t: "A liquid fuel stove", why: "Many of them love to roar and hate to simmer. Your pancakes would be black outside and raw inside." }] },
        { ask: "You hook up the tank, and you smell gas and hear a hiss at the hose. What do you do?", answers: [
          { t: "Shut the valve and keep flames away", ok: true, why: "Close the valve, let the gas clear, and tell an adult. Then tighten the connection and test it with soapy water. Bubbles mean it still leaks." },
          { t: "Light it quickly before more gas leaks", why: "That lights the leak. The gas collects low and waits for a spark." },
          { t: "Hold a match near it to find the leak", why: "You’d find it. Only soapy water is a safe way to look for a leak." }] }] },
      { name: "Lunch in a downpour", art: bench("rain"), checks: 2, story: "It’s pouring. Two Scouts have a stove at their tent door. “We’ll just cook in the vestibule. We’ll leave the zipper open.”", clues: [
        { t: "What’s the tent made of?", say: "Coated nylon. It can melt and burn in seconds.", key: true }, { t: "What else is there to eat?", say: "Tuna pouches, crackers, apples and cheese.", key: true }, { t: "Is the soup any good?", say: "It’s the best soup. That isn’t the point." }, { t: "When did it start raining?", say: "Twenty minutes ago. The radar looks clear by two o’clock." }],
        stages: [{ ask: "What do you tell them?", answers: [
          { t: "Eat the cold lunch and save the soup", ok: true, why: "No flames in or near tents, ever. That means the vestibule, too. Pack one meal that needs no cooking for exactly this moment." },
          { t: "It’s fine if someone watches the stove", why: "Watching doesn’t stop nylon from burning. It also doesn’t stop carbon monoxide, which you can’t see or smell." },
          { t: "Go inside, where the wind can’t reach it", why: "That’s the most dangerous spot of all. Burning fuel in a closed space makes carbon monoxide, which can kill." }] },
        { ask: "In the next site, a group did cook inside. Two of them have headaches and feel dizzy. What first?", answers: [
          { t: "Get everyone out into fresh air", ok: true, why: "Headache and dizziness around burning fuel mean carbon monoxide until proven otherwise. Everybody out, then call 911. Don’t go back in for gear." },
          { t: "Have them lie down and drink water", why: "It sounds like dehydration, but resting in that tent keeps them breathing the gas. Fresh air first, then 911." },
          { t: "Open a vent and see if it passes", why: "That isn’t enough, and people with carbon monoxide poisoning get too confused to save themselves." }] }] }
    ]
  }));

  // ---------- 10. why were you cold? ----------
  function sleeper(o) {
    var sk = SKIN[o.k], hr = HAIR[o.k], s = '<svg viewBox="0 0 480 220" role="img" aria-label="A Scout awake in a sleeping bag inside a tent at night"><rect width="480" height="220" fill="#22314F"/><path d="M0 182H480V220H0z" fill="#5E4A33"/><path d="M0 182Q240 176 480 182V192H0z" fill="#4C6B42"/>' + [[40, 30], [90, 60], [420, 26], [452, 70], [380, 44]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="2" fill="#fff"/>'; }).join("");
    s += '<path d="M40 184L240 28 440 184z" fill="#D9A066" stroke="' + INK + '" stroke-width="3"/><path d="M66 180L240 44 414 180z" fill="#F3E0C4"/>';
    if (o.drip) s += [[150, 122], [190, 92], [280, 86], [330, 124], [360, 146], [228, 66]].map(function (c) { return '<path d="M' + c[0] + " " + c[1] + 'q-6 9 0 12 6-3 0-12z" fill="#3E7CB1"/>'; }).join("") + '<ellipse cx="342" cy="180" rx="30" ry="4" fill="#3E7CB1"/>';
    if (o.pad) s += '<rect x="112" y="172" width="250" height="10" rx="4" fill="#2F6B50" stroke="' + INK + '" stroke-width="1.500"/>';
    var y = o.pad ? 172 : 182, th = o.thin ? 26 : 40; s += '<path d="M176 ' + y + "H338Q362 " + y + " 362 " + (y - th / 2) + " 362 " + (y - th) + " 330 " + (y - th) + "H196Q150 " + (y - th - 6) + " 150 " + (y - 14) + "Q152 " + y + " 176 " + y + 'z" fill="' + (o.c || "#17406B") + '" stroke="' + INK + '" stroke-width="2.500"/>' + (o.thin ? "" : line("M214 " + (y - th + 2) + "V" + (y - 3) + "M250 " + (y - th + 2) + "V" + (y - 3) + "M286 " + (y - th + 2) + "V" + (y - 3) + "M320 " + (y - th + 2) + "V" + (y - 3), "#0E2A47", 2));
    s += o.buried ? '<ellipse cx="172" cy="' + (y - 20) + '" rx="13" ry="11" fill="' + INK + '"/><path d="M160 ' + (y - 16) + "a12 9 0 0 0 24 0z" + '" fill="' + sk + '"/><path d="M178 ' + (y - 18) + 'q30-12 44 2t34 0" stroke="#8FC3E3" stroke-width="5" fill="none" opacity=".9"/>' : '<circle cx="146" cy="' + (y - 21) + '" r="19" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.500"/><path d="M127 ' + (y - 21) + "a19 19 0 0 1 32-14q-14 2-18 10t-8 14z" + '" fill="' + hr + '"/><circle cx="148" cy="' + (y - 23) + '" r="2.500" fill="' + INK + '"/><circle cx="159" cy="' + (y - 23) + '" r="2.500" fill="' + INK + '"/>' + line("M148 " + (y - 11) + "l4-3 4 3 4-3", INK, 2);
    if (o.under) s += line("M200 210V190M194 196l6-8 6 8M240 210V190M234 196l6-8 6 8M280 210V190M274 196l6-8 6 8M320 210V190M314 196l6-8 6 8", "#8FC3E3", 4);
    return s + tag(424, 210, o.temp, 16) + "</svg>";
  }
  SS.add("ca-sleep", SS.detect({
    title: "The 2 AM mystery", intro: "Four Scouts, four campouts, four cold and miserable nights. Shine a light on the clues, find the cause, and fix it for the next night.",
    cases: [
      { name: "Jun is cold from below", art: sleeper({ k: 2, under: 1, temp: "34°F" }), checks: 3, story: "Jun has a thick bag, a warm hat and dry socks. “My back and hips are freezing, but my front is fine.”", clues: [
        { t: "Feel under the bag", say: "Tent floor, then dirt. There’s nothing else there.", key: true }, { t: "Read the bag’s tag", say: "20°F. It should be plenty for tonight.", key: true }, { t: "Squeeze the bag under Jun", say: "It’s mashed flat, like a pancake.", key: true }, { t: "Check the stakes", say: "All tight. Jun did a good job." }, { t: "Ask what Jun ate", say: "Two bowls of chili and a brownie." }],
        stages: [{ ask: "What’s stealing the heat?", answers: [{ t: "The cold ground under the bag", ok: true, why: "Your weight squeezes the air out of the bottom of the bag, so it can’t insulate. The ground takes your heat all night." }, { t: "A bag that isn’t warm enough", why: "The tag says 20°F, and Jun’s front is warm. A warmer bag would get mashed flat in the same place." }, { t: "Wind blowing through the tent", why: "Wind would chill the top side first, and the stakes and fly are tight." }] },
          { ask: "Best fix for tomorrow night, on no budget?", answers: [{ t: "Put a foam pad under the bag", ok: true, why: "A closed-cell foam pad costs little, never pops, and can be borrowed from the troop. In a pinch, spread out a spare blanket or an emptied pack." }, { t: "Put a second blanket on top", why: "Jun’s top side is already warm. The heat is leaving through the floor." }, { t: "Move closer to the campfire", why: "Never sleep close to a fire. Sparks melt tents and bags." }] }] },
      { name: "Wyatt’s damp bag", art: sleeper({ k: 0, pad: 1, buried: 1, temp: "24°F", c: "#5B3A8E" }), checks: 3, story: "Wyatt slept warm on Friday. On Saturday, in the same bag, Wyatt shivered. “I even put my whole head inside!”", clues: [
        { t: "Feel inside the hood", say: "It’s damp and clammy, most of all around the face.", key: true }, { t: "Where’s Wyatt’s hat?", say: "In the bottom of the pack. “I didn’t need it. My head was in the bag.”", key: true }, { t: "Did the bag get aired out?", say: "No. It stayed stuffed in its sack all day.", key: true }, { t: "Check the pad", say: "It’s a good foam pad, in the right place." }, { t: "Ask about the hike", say: "Seven miles. There was a very good view." }],
        stages: [{ ask: "What went wrong?", answers: [{ t: "Breath made the insulation damp", ok: true, why: "Every breath carries water. Two nights of breathing into the bag, and no drying in between, left it damp. Damp insulation holds less warm air." }, { t: "The bag wore out after one night", why: "Bags last for years. This one needs drying, not replacing." }, { t: "The bag was a bad brand", why: "It worked on Friday. When something changes overnight, look for what changed." }] },
          { ask: "What should Wyatt do tonight?", answers: [{ t: "Wear a hat, and keep nose and mouth out", ok: true, why: "Pull the hood snug around your face and leave a hole to breathe through. Air the bag out in the sun every day." }, { t: "Wear every piece of clothing to bed", why: "Dry layers can help, but clothes that are damp from hiking make it worse, and too many squash the bag from inside." }, { t: "Sleep with a stove running in the tent", why: "Never. A flame in a tent means fire and carbon monoxide." }] }] },
      { name: "Greta borrowed a bag", art: sleeper({ k: 3, pad: 1, thin: 1, temp: "29°F", c: "#B4531A" }), checks: 3, story: "Greta borrowed a light bag from a cousin and is cold all over. It’s 9:30 PM, so there’s still time to do something.", clues: [
        { t: "Read the bag’s tag", say: "Rated to 45°F. It’s made for summer.", key: true }, { t: "What’s in the pack?", say: "Dry long underwear, a fleece, wool socks, a hat and a hard plastic water bottle.", key: true }, { t: "Is Greta shivering hard?", say: "Just chilly. Talking clearly, joking, hands work fine.", key: true }, { t: "What color is the bag?", say: "Sunset orange. It’s the best-looking bag here." }, { t: "Check for holes in the tent", say: "None. The fly is on." }],
        stages: [{ ask: "What’s the main problem?", answers: [{ t: "The bag is rated for warmer nights", ok: true, why: "A 45°F bag on a 29°F night won’t do it alone. Plan for a bag rated a bit colder than the lowest temperature you expect." }, { t: "The tent is leaking warm air", why: "A tent stops wind and rain, but it isn’t much warmer than outside. Your bag and pad do that job." }, { t: "Greta just isn’t tough enough", why: "Being cold isn’t a character flaw. It’s a gear problem, and it can turn into a health problem." }] },
          { ask: "What helps most tonight?", answers: [{ t: "Dry layers, a hat and a warm bottle", ok: true, why: "Put on the dry long underwear, fleece, socks and hat. An adult can help fill a leakproof bottle with hot water to wrap in a sock. Tell a leader, who may have a spare blanket." }, { t: "Tough it out and try to sleep", why: "People who say nothing are the ones who get into trouble. Tell a leader now, while it’s easy to fix." }, { t: "Do jumping jacks until sweaty", why: "A little movement before bed helps. Sweat makes you damp, and then you’re colder than before." }] }] },
      { name: "Rain inside the tent?", art: sleeper({ k: 4, pad: 1, drip: 1, temp: "38°F", c: "#2F6B50" }), checks: 3, story: "Tomás wakes up with drops falling on the pillow." + " “The tent leaks! We need a new one.” Outside, the sky is full of stars.", clues: [
        { t: "Feel the ground outside", say: "Bone dry. It hasn’t rained at all.", key: true }, { t: "Look at the vents", say: "Every vent and zipper is shut tight, “to keep the heat in.”", key: true }, { t: "Touch the inside of the fly", say: "Covered in tiny drops, everywhere, not only at the seams.", key: true }, { t: "Count the stakes", say: "Eight. Two extra are in the bag." }, { t: "Ask how old the tent is", say: "Three years. It’s the troop’s newest one." }],
        stages: [{ ask: "Where did the water come from?", answers: [{ t: "From the people breathing inside it", ok: true, why: "Warm, damp breath hits cold fabric and turns to drops. It’s called condensation, and it looks just like a leak." }, { t: "From a leaky seam in the fly", why: "A leak needs rain, and the ground is dry. A leak also drips from one spot, not everywhere." }, { t: "From dew that soaked in through the floor", why: "The drops are on the ceiling, and the ground is bone dry." }] },
          { ask: "What will keep them drier tomorrow?", answers: [{ t: "Open the vents, even though it’s cold", ok: true, why: "Moving air carries the damp away. It feels wrong, but a dry tent with a vent open is warmer than a wet one that’s sealed." }, { t: "Cover the vents with a tarp", why: "That traps even more damp air. The tent has to breathe." }, { t: "Spray the tent with waterproofing", why: "It isn’t leaking. You’d make a stuffy tent and a strong smell." }] }],
        after: "Before you pack up, wipe the fly and let the tent dry. Put away damp, it grows mildew. If you have to pack it wet, hang it up as soon as you’re home." }
    ]
  }));

  // ---------- 11. weather turns ----------
  function sky(o) {
    var s = '<svg viewBox="0 0 480 210" role="img" aria-label="' + o.d + '"><rect width="480" height="210" fill="' + o.c + '"/><path d="M0 160L80 90 150 140 236 52 330 150 400 104 480 158V210H0z" fill="' + (o.n ? "#2A374C" : "#7F9A92") + '"/>';
    function cloud(x, y, k, col) { return g(x, y, k, '<path d="M-60 20H60Q84 20 78 0 72-18 50-14 44-44 12-40-8-60-30-38-60-42-62-14-84-8-78 10-72 20-60 20z" fill="' + col + '"/>'); }
    if (o.sun) s += '<circle cx="410" cy="42" r="22" fill="#F2B632"/>'; if (o.puff) s += cloud(120, 46, .5, "#fff") + cloud(290, 38, .42, "#fff");
    if (o.tower) s += cloud(300, 84, 1, "#C9D3DB") + cloud(300, 50, .9, "#E3E9ED") + '<path d="M230 104h142v10H222z" fill="#55636E"/>' + cloud(90, 60, .6, "#E3E9ED"); if (o.storm) s += cloud(100, 50, 1.2, "#4A5560") + cloud(270, 42, 1.3, "#3E4851") + cloud(420, 52, 1.1, "#4A5560") + '<path d="M330 66l-18 34h16l-14 36 36-46h-18l16-24z" fill="#F2B632" stroke="#8A6A00" stroke-width="1.500"/>';
    s += '<path d="M0 176Q240 160 480 178V210H0z" fill="' + (o.n ? "#35463A" : "#8FAE74") + '"/>'; if (o.creek) s += line("M0 200Q120 180 230 196T480 186", "#3E7CB1", o.creek) + line("M20 198Q120 184 210 194M300 194Q360 186 440 188", "#fff", 2.5, .8);
    s += pine(40, 186, 1.1) + pine(446, 184, 1.2) + pine(96, 184, .8); if (o.tents) s += tent(210, 184, .9) + tent(286, 186, .9, "#17406B"); if (o.van) s += '<path d="M330 184v-26q0-8 8-8h52l16 18h12v16z" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/><circle cx="350" cy="186" r="8" fill="' + INK + '"/><circle cx="398" cy="186" r="8" fill="' + INK + '"/>'; if (o.rain) s += rain(480, 200, 60, o.rain);
    return s + "</svg>";
  }
  SS.add("ca-weather", SS.decide({
    title: "Go, wait or bail", intro: "You’re the senior Scout on a weekend at Hawk Lake, and the adult leaders want to hear your thinking first. No choice is free. Get everyone home safe, and try to bring home some good stories too.",
    meters: [{ id: "safe", label: "Safety", start: 70 }, { id: "fun", label: "Morale", start: 60 }, { id: "gas", label: "Energy", start: 70 }],
    rounds: [
      { head: "Thursday night", art: sky({ c: "#BFDDF0", d: "A sunny sky with small clouds", sun: 1, puff: 1, van: 1 }), text: "The forecast for the lake says 60% chance of thunderstorms on Saturday, mostly after noon, and a low of 41°F. The troop has waited two months for this trip.", choices: [
        { t: "Go, and move the summit hike to Saturday at dawn", set: { safe: 8, gas: -10, fun: 4 }, flag: "early", say: "People groan about the 5:30 wake-up. But storms in the mountains often build after noon, and now the plan fits the forecast." },
        { t: "Go, keep the plan, and watch the sky", set: { fun: 10, safe: -14 }, say: "Everyone’s happy. The hike still starts at ten, though, which puts you up high in the riskiest hours." },
        { t: "Go, but trade the summit for a low lake loop", set: { safe: 14, fun: -14 }, flag: "low", say: "It’s the calmest plan, with shelter near by. A few people were really counting on that summit." }] },
      { head: "Friday, packing the van", art: sky({ c: "#BFDDF0", d: "A van being packed on a sunny day", sun: 1, van: 1 }), text: "There’s room for one more thing. Two people packed only cotton sweatshirts.", choices: [
        { t: "Load the big tarp and rope", set: { safe: 4, fun: 6, gas: -4 }, flag: "tarp", say: "It’s heavy and dull, and it could be the best room in camp if it rains." },
        { t: "Load the bin of loaner fleece and rain jackets", set: { safe: 10, fun: -2 }, flag: "warm", say: "The two cotton-wearers pick out fleece. Nobody makes a fuss, because the bin is for everybody." },
        { t: "Load the games and the guitar", set: { fun: 14, safe: -6 }, say: "Morale is a real thing on a wet weekend. So are wet sweatshirts." }] },
      { head: "Saturday, 10:40 AM", when: function (m, f) { return !f.low; }, art: sky({ c: "#A9C6DA", d: "Tall clouds with flat, dark bottoms growing over a peak", tower: 1 }), text: function (m, f) { return f.early ? "You’ve been to the top and you’re heading down. The puffy clouds have grown into towers with flat, dark bottoms. A side trail leads to a waterfall, 30 minutes extra." : "You’re 40 minutes from the top. The puffy clouds have grown into towers with flat, dark bottoms, and the wind just turned cool."; }, choices: [
        { t: "Head straight down now", set: { safe: 16, fun: -8 }, say: "Tall, dark, building clouds and a cool gust mean a storm is on its way. Turning around early almost always feels silly at the time." },
        { t: "Take 15 more minutes, then turn around", set: { safe: -8, fun: 5 }, say: "It’s a fair compromise on paper. On the ground, 15 minutes up is also 15 more minutes down." },
        { t: "Finish what you came for, but move fast", set: { safe: -30, fun: 14, gas: -18 }, flag: "push", say: "You get the photo. You also hear the first thunder while you’re the tallest things around." }] },
      { head: "Saturday, 1:15 PM", art: sky({ c: "#6F7F8C", d: "A dark storm with lightning over camp", storm: 1, tents: 1, rain: 2 }), text: "Thunder. You’re back near camp, in the open. The vans are a quarter mile away by an easy trail.", choices: [
        { t: "Leave everything and walk to the vans", set: { safe: 24, fun: -6, gas: -8 }, flag: "vans", say: "A hard-topped vehicle is real protection. Sleeping bags get damp, and it doesn’t matter." },
        { t: "Zip up tents first, then go to the vans", set: { safe: 6, fun: 4, gas: -6 }, flag: "vans", say: "The gear stays dry. Four minutes in the open with thunder overhead is a real price, though. Next time, close the tents before you hike." },
        { t: "Stay and wait it out under the tarp or in tents", set: { safe: -34, fun: 6 }, flag: "tent", say: "It feels cozy, but tents, tarps and open shelters give no protection from lightning. The National Weather Service says to get to a vehicle, even one that’s a quarter mile away." }] },
      { head: "Saturday, 2:20 PM", art: sky({ c: "#9DB0BC", d: "Clearing sky after rain, with vans", puff: 1, van: 1, rain: 1 }), text: "The last thunder was ten minutes ago. The sun is peeking out, and lunch never happened.", choices: [
        { t: "Wait until 30 minutes after the last thunder", set: { safe: 14, fun: -8, gas: -6 }, say: "It’s a long 20 minutes in a steamy van. Lightning can strike well away from the rain, and every new rumble starts the clock again." },
        { t: "Hand out trail mix and wait 30 minutes", set: { safe: 10, fun: 2, gas: -2 }, flag: "snack", say: "Your trail mix for tomorrow is gone, so there’ll be less on Sunday. Nobody’s cranky now, though." },
        { t: "Send two people back to start lunch now", set: { safe: -16, fun: 8, gas: 12 }, say: "Hot soup sooner. But ten minutes isn’t long enough, and now two people are out there while the rest watch." }] },
      { head: "Saturday, 9:30 PM", art: sky({ c: "#22314F", d: "Night at camp, with a creek running high near the tents", n: 1, creek: 20, tents: 1, rain: 3 }), text: "Rain again, hard. The weather radio says <strong>flash flood watch</strong>. The creek was ankle deep at supper. Now it’s knee deep and brown, about 60 feet from the nearest tent.", choices: [
        { t: "Move all the tents to the bench up the hill", set: { safe: 22, fun: -14, gas: -18 }, say: "Forty minutes of wet, muddy work in the dark, and plenty of complaints. By morning, there’s a stick caught in the grass where the first tent stood." },
        { t: "Move people into the vans to sleep", set: { safe: 20, fun: -12, gas: -14 }, say: "Safe and quick, and nobody sleeps well sitting up. One night in a van also won’t count toward your 20." },
        { t: "Set a lookout who checks the creek each hour", set: { safe: -14, gas: -12, fun: 4 }, flag: "watch", say: "It’s better than nothing. But flash floods can rise in minutes, not hours, and a tired lookout is easy to surprise." }] },
      { head: "Sunday, 8:00 AM", art: sky({ c: "#C9DCE6", d: "A cool gray morning at camp", puff: 1, tents: 1, creek: 12 }), text: function (m, f) { return (f.warm ? "Cool and gray, 43°F. Micah took a wet fall in the creek mud and is shivering" : "Cool and gray, 43°F. Micah slept in a wet cotton sweatshirt and is shivering") + ", clumsy with a zipper, and unusually quiet. There’s a two-hour cleanup project planned with the ranger."; }, choices: [
        { t: "Stop everything and warm Micah up first", set: { safe: 18, gas: -6, fun: -2 }, flag: "care", say: "Dry clothes, a hat, a sleeping bag, and sips of warm broth. Shivering, clumsy hands and going quiet can be early signs of hypothermia. In half an hour, Micah is telling jokes." },
        { t: "Start the project. Moving will warm Micah up", set: { safe: -22, fun: 6, gas: -8 }, say: "It sounds sensible, but wet clothes keep stealing heat. Fumbling hands mean it’s already started. An adult leader stops the work and gets Micah dry." },
        { t: "Skip the project and drive everybody home", set: { safe: 10, fun: -14, gas: 8 }, flag: "care", say: "Micah warms up in the van with dry clothes and the heater. The ranger understands. You offer to come back in the spring." }] }
    ],
    stop: function (m) { return m.safe <= 15 ? { stars: 1, head: "The adult leaders stop the trip.", html: "<p>Too many risks piled up, one on top of another. That’s how most outdoor accidents happen. It’s rarely one huge mistake.</p>" } : null; },
    end: function (m, f) {
      if (m.safe >= 80 && m.fun >= 34 && f.care && !f.tent && !f.push) return { stars: 3, head: "Safe, tired, and already planning the next one.", html: "<p>You changed the plan to fit the weather every time it changed, and people still had a good weekend. Ending a trip early, or skipping a summit, can be the best call of the weekend.</p>" };
      if (m.safe >= 55) return { stars: 2, head: "Everyone’s home, and some of that was luck.", html: "<p>" + (f.tent ? "You waited out lightning in a place that gives no protection." : f.push ? "You were up high when the thunder started." : m.fun < 34 ? "You kept people safe, but morale got pretty low. Could you do both?" : "A few of your calls left little room for error.") + " Look back at your choices. Which one would you change first?</p>" };
      return { stars: 1, head: "Home, but that was close.", html: "<p>The weather gave you signs, and the plan didn’t change fast enough. Try again, and act on the first sign, not the third.</p>" };
    }
  }));
})();
