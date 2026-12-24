// needs: art.js think.js
/* Activities for Citizenship in the Nation. Invented people, places, bills and states, except where a real case or law is named.
   No current officeholders and no side taken: the games are about how the machinery works. */
(function () {
  "use strict";
  var h = SS.h, INK = "#1B1F1D", BLUE = "#17406B", GOLD = "#F2B632", GREEN = "#1F6B45", RED = "#A6321C";
  var SKIN = ["#F2C9A5", "#C98F62", "#8A5A3B", "#E0AC7E", "#A8734A", "#6B4530"], HAIR = ["#2A1B14", "#5B3A1E", "#15100E", "#8C4F22", "#8A8F94"], TOP = ["#3E7CB1", "#1F6B45", "#5B3A8E", "#B4531A", "#17406B", "#A6321C", "#7A6A1E"];
  function n1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, size, anchor, fill, w) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-family="Source Sans 3, Arial, sans-serif" font-size="' + (size || 15) + '" font-weight="' + (w || 700) + '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || INK) + '">' + s + "</text>"; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + s + ')">' + inner + "</g>"; }
  function svg(w, hh, inner) { return '<svg viewBox="0 0 ' + w + " " + hh + '" aria-hidden="true">' + inner + "</svg>"; }
  function limb(d, col, w) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (w || 8) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* a person, feet at 0,0 and about 64 tall. o: {s skin, h hair, c top, chair} */
  function person(x, y, s, o, armL, armR, flat) {
    var legs = o.chair ? limb("M-3 -24L10 -20L12 -6", "#3A4A57", 8) + '<circle cx="-4" cy="-9" r="11" fill="none" stroke="#3A4A57" stroke-width="3"/><path d="M-14 -40V-20H6" stroke="#3A4A57" stroke-width="3" fill="none"/>' : limb("M-5 -24L-6 -3M5 -24L6 -3", "#3A4A57", 9);
    var H = SS.art.hairOn(0, -60, 11, o.t || SS.art.styleFor(o.s, TOP.indexOf(o.c) + 1, o.h), o.h, o.cloth || TOP[(TOP.indexOf(o.c) + 3) % 7]);
    return g(x, y, s, H.b + legs + limb("M-9 -44L" + (armL || "-15 -27"), o.s, 7) + limb("M9 -44L" + (armR || "15 -27"), o.s, 7) + '<rect x="-11" y="-49" width="22" height="28" rx="8" fill="' + o.c + '"/><circle cx="0" cy="-60" r="11" fill="' + o.s + '"/>' + H.f + '<circle cx="-4" cy="-59" r="1.500" fill="' + INK + '"/><circle cx="4" cy="-59" r="1.500" fill="' + INK + '"/><path d="M-3.500 -54.500q3.500 ' + (flat ? 0 : 3) + ' 7 0" stroke="' + INK + '" stroke-width="1.500" fill="none"/>');
  }
  function who(i) { return { s: SKIN[i % 6], h: HAIR[(i * 2 + 1) % 5], c: TOP[(i * 3 + 1) % 7] }; }
  /* little buildings, base at 0,0 */
  function capitol(x, y, s) { return g(x, y, s, '<path d="M-46 0v-22h92V0z" fill="#F7F5EF" stroke="' + INK + '" stroke-width="2.500"/><path d="M-16 -22v-16h32v16z" fill="#F7F5EF" stroke="' + INK + '" stroke-width="2.500"/><path d="M-15 -38Q-14 -60 0 -62Q14 -60 15 -38z" fill="#DCEBF5" stroke="' + INK + '" stroke-width="2.500"/><path d="M0 -62v-9" stroke="' + INK + '" stroke-width="3"/><path d="M-36 -18V-3M-26 -18V-3M-8 -18V-3M8 -18V-3M26 -18V-3M36 -18V-3" stroke="' + BLUE + '" stroke-width="4"/>'); }
  function whouse(x, y, s) { return g(x, y, s, '<path d="M-46 0v-34h92V0z" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/><path d="M-20 -34L0 -50L20 -34z" fill="#F7F5EF" stroke="' + INK + '" stroke-width="2.500"/><path d="M-15 -32V-2M-5 -32V-2M5 -32V-2M15 -32V-2" stroke="' + BLUE + '" stroke-width="4"/><path d="M-39 -26h10v9h-10zM29 -26h10v9H29zM-39 -12h10v8h-10zM29 -12h10v8H29z" fill="#9FC1DC"/><path d="M0 -50v-14h13v8H0" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>'); }
  function court(x, y, s) { return g(x, y, s, '<path d="M-46 0v-6h92v6zM-42 -36h84v6h-84z" fill="#E9E3D3" stroke="' + INK + '" stroke-width="2.500"/><path d="M-46 -36L0 -58L46 -36z" fill="#F7F5EF" stroke="' + INK + '" stroke-width="2.500"/><path d="M-34 -29V-7M-20 -29V-7M-7 -29V-7M7 -29V-7M20 -29V-7M34 -29V-7" stroke="' + BLUE + '" stroke-width="6"/><circle cx="0" cy="-44" r="4" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.500"/>'); }
  function scroll(x, y, s) { return g(x, y, s, '<path d="M-13 -20h26v34h-26z" fill="#FFFBEF" stroke="' + INK + '" stroke-width="2.500"/><path d="M-8 -12H8M-8 -5H8M-8 2H4" stroke="#7D8FA3" stroke-width="2.500"/><circle cx="6" cy="9" r="4" fill="' + RED + '"/>'); }
  function tick(x, y, ok, r) { r = r || 11; return '<g transform="translate(' + n1(x) + " " + n1(y) + ") scale(" + r / 11 + ')"><circle r="11" fill="' + (ok ? GREEN : RED) + '" stroke="#fff" stroke-width="2"/><path d="' + (ok ? "M-5 0l4 4 7-8" : "M-4 -4l8 8M4 -4l-8 8") + '" stroke="#fff" stroke-width="3" fill="none"/></g>'; }
  /* buttons that act like a set of radio choices */
  function pickRow(label, opts, cur, fn, disabled) {
    return h("div", { role: "group", "aria-label": label, style: { margin: "8px 0" } }, h("strong", { style: { display: "block", marginBottom: "5px" } }, label), h("div.pl-clues", { style: { margin: "0" } }, opts.map(function (o, i) {
      return h("button.pl-chip", { type: "button", "aria-pressed": cur === i ? "true" : "false", disabled: disabled && cur !== i, onclick: function () { fn(i); } }, o);
    })));
  }
  /* after a big change of screen, bring the new heading into view and put the keyboard there */
  function look(body) { var t = body.querySelector("[tabindex='-1']"); if (t) { t.style.outline = "none"; t.style.scrollMarginTop = "150px"; t.focus(); } }
  function clickText(host, re) { var b = [].filter.call(host.querySelectorAll("button"), function (x) { return re.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); return !!b; }

  // ---------- 1. pass a law ----------
  var BLOC = [
    { id: "T", name: "Trail country", H: 105, S: 22, c: 12, bh: 69, bs: 68, want: "Wants more money and fewer closed trails" },
    { id: "B", name: "Budget watchers", H: 90, S: 20, c: 11, bh: 52, bs: 50, want: "Hates new borrowing, likes an end date" },
    { id: "S", name: "States-first group", H: 85, S: 22, c: 7, bh: 41, bs: 33, want: "Wants each state to decide, not Washington" },
    { id: "C", name: "City parks group", H: 90, S: 18, c: 4, bh: 47, bs: 48, want: "Doesn’t want families charged a fee" },
    { id: "U", name: "Undecided members", H: 65, S: 18, c: 6, bh: 41, bs: 43, want: "Listening to calls and letters from home" }
  ];
  var DIAL = [
    { label: "How much money?", o: ["$20 million", "$40 million", "$60 million"], e: [{ T: -14, B: 10, C: -10 }, {}, { T: 12, B: -22, S: -6, C: 12, U: -4 }] },
    { label: "Who picks the bridges?", o: ["Washington", "Shared", "Each state"], e: [{ S: -16, C: 6, B: -2 }, { S: 8, U: 6 }, { S: 24, C: -12, T: -5, B: 2 }] },
    { label: "Who pays?", o: ["A new trail fee", "Cut another program", "Borrow it"], e: [{ B: 12, C: -16, T: -5, U: -2 }, { B: 6, T: -2, C: -4, U: 2 }, { B: -24, S: -6, C: 6, T: 4 }] }
  ];
  var BSTEP = 9, BSTART = 10;
  function bSup(s, b, ch) {
    var x = ch === "S" ? b.bs : b.bh;
    DIAL.forEach(function (d, i) { x += d.e[s.d[i]][b.id] || 0; });
    x += BSTEP * (s.p[b.id] || 0);
    if (s.sun) x += { B: 12, S: 5, T: -6 }[b.id] || 0;
    if (s.rider) x += b.id === "U" ? 16 : 0;
    if (s.rumor) x += { U: -14, T: -8 }[b.id] || 0;
    return SS.clamp(x, 5, 95);
  }
  function bYes(s, ch) { return BLOC.reduce(function (a, b) { return a + Math.round(b[ch] * bSup(s, b, ch === "S" ? "S" : "H") / 100); }, 0); }
  function bText(s) { return s.d.join("") + (s.sun ? "s" : "") + (s.rider ? "r" : ""); }
  function bBridges(s) { return Math.round([30, 60, 90][s.d[0]] * (s.d[1] === 2 ? 0.8 : 1) * (s.sun ? 0.8 : 1)); }
  function bVeto(s) { return s.d[0] === 2 || s.d[2] === 2; }
  var BST = [["write", "Write"], ["c", "Committee"], ["H", "House"], ["S", "Senate"], ["P", "President"], ["J", "Courts"]];
  function bTrack(at) {
    var s = '<rect width="480" height="118" fill="#DCEBF5"/><path d="M0 92h480v26H0z" fill="#BFD8B8"/><path d="M36 92H444" stroke="#8A7B5C" stroke-width="14" stroke-linecap="round"/><path d="M36 92H444" stroke="#fff" stroke-width="2" stroke-dasharray="9 8"/>';
    BST.forEach(function (b, i) {
      var x = 40 + i * 80; s += i === 0 ? scroll(x, 60, 1.1) : i === 1 ? g(x, 80, 1, '<rect x="-26" y="-22" width="52" height="9" rx="4" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/><path d="M-20 -13V0M20 -13V0" stroke="#5E3F28" stroke-width="4"/>' + [-16, 0, 16].map(function (q, k) { return '<circle cx="' + q + '" cy="-32" r="7" fill="' + SKIN[k * 2] + '"/>'; }).join("")) : i < 4 ? capitol(x, 82, 0.62) : i === 4 ? whouse(x, 82, 0.66) : court(x, 82, 0.66);
      s += txt(x, 113, b[1], 14, "middle", INK, i === at ? 700 : 600);
      if (i < at) s += tick(x + 22, 22, true, 9);
      if (i === at) s += '<path d="M' + (x - 9) + " 3h18l-9 12z" + '" fill="' + RED + '" stroke="#fff" stroke-width="1.500"/>';
    });
    return svg(480, 118, s);
  }
  function hemi(total, per, yes, need, label) {
    var rows = 5, n = Math.round(total / per), seats = [], k, i, sum = 0, R = [62, 82, 102, 122, 142];
    R.forEach(function (r) { sum += r; });
    var left = n;
    for (k = 0; k < rows; k++) { var c = k === rows - 1 ? left : Math.round(n * R[k] / sum); left -= c; for (i = 0; i < c; i++) seats.push({ r: R[k], a: Math.PI * (1 - i / (c - 1)) }); }
    seats.sort(function (a, b) { return b.a - a.a || a.r - b.r; });
    var on = yes === null ? -1 : Math.round(yes / per), s = '<rect width="480" height="206" fill="#F7F5EF"/>';
    seats.forEach(function (q, j) { var x = 240 + Math.cos(q.a) * q.r * 1.35, y = 166 - Math.sin(q.a) * q.r; s += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (n > 90 ? 7 : 7.5) + '" fill="' + (j < on ? GREEN : "#fff") + '" stroke="' + (j < on ? "#0F4327" : "#7D8FA3") + '" stroke-width="2"/>'; });
    var na = Math.PI * (1 - need / total); s += '<path d="M' + n1(240 + Math.cos(na) * 52 * 1.35) + " " + n1(166 - Math.sin(na) * 52) + "L" + n1(240 + Math.cos(na) * 156 * 1.35) + " " + n1(166 - Math.sin(na) * 156) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="7 5"/>';
    s += txt(240, 160, yes === null ? "" : String(yes), 34, "middle", yes >= need ? GREEN : RED) + txt(240, 184, "yes votes, " + need + " needed", 15) + txt(16, 200, label, 15, "start");
    s += '<circle cx="372" cy="195" r="6" fill="' + GREEN + '"/>' + txt(382, 200, "yes", 14, "start") + '<circle cx="424" cy="195" r="6" fill="#fff" stroke="#7D8FA3" stroke-width="2"/>' + txt(434, 200, "no", 14, "start");
    return svg(480, 206, s);
  }
  SS.add("cn-bill", SS.custom({
    title: "Pass a law", kind: "Strategy simulation",
    intro: "Sixty footbridges on national trails are closed because they’re rotting. You’re a new member of the House with an idea: the <strong>Safe Bridges Act</strong>. Get it through both chambers, past the President and past the courts, without giving away the bridges.",
    note: "The bill, the five groups and all their numbers are made up for this game. The steps and the vote counts you need (218 of 435, 60 of 100 to end debate, two-thirds to override) are the real ones when every member votes.",
    mount: function (body, api) {
      var s = { d: [1, 0, 2], p: {}, left: BSTART, st: "write", okH: null, okS: null, sun: false, rider: false, rumor: false, rumorSeen: false, over: false, tries: 0, trail: [] }, msg = null, over = false, begun = false;
      var NEED = { c: [40, 21, 1, "Committee"], H: [435, 218, 5, "House"], S: [100, 60, 1, "Senate"] };
      function log(t) { s.trail.push(t); }
      function need(ch) { return s.over ? (ch === "H" ? 290 : 67) : NEED[ch][1]; }
      function idx() { return { write: 0, c: 1, H: 2, S: 3, P: 4, J: 5 }[s.st]; }
      function head() {
        return { write: "Your desk: write the bill", c: "Committee: where most bills stop", H: s.over ? "Override vote: the House" : s.okS !== null ? "Back to the House: same words, please" : "The House floor", S: s.over ? "Override vote: the Senate" : s.okS !== null ? "Back to the Senate: same words, please" : "The Senate floor", P: "The President’s desk" }[s.st];
      }
      function story() {
        if (s.st === "write") return "Set the three dials, and watch how each group in Congress leans. The White House has already said what it can live with: <strong>no more than $40 million, and no borrowing.</strong> You can ignore that, but a veto needs two-thirds of both chambers to override. You begin with " + BSTART + " persuasion points, and they have to last to the end.";
        if (s.st === "c") return "A House committee of 40 members holds hearings and marks up your bill. If it never comes out of committee, it never gets a vote. The Budget watchers make an offer: put in an end date, so the program stops after five years unless Congress renews it.";
        if (s.st === "H") return s.over ? "The President sent it back. You need two-thirds of the House, 290 votes, for exactly the same text." : s.okS !== null ? "The Senate passed different words. A bill can’t go to the President until <strong>both chambers pass the same text</strong>, so the House has to vote on this version. Change it again, and the Senate has to vote again too." : "All 435 members can vote. You need 218. Some undecided members offer their votes for one extra line: <strong>“Nobody may post complaints about a closed trail while on federal land.”</strong> They say it’s for safety.";
        if (s.st === "S") return s.over ? "The House did it. Now you need 67 senators." : s.okS !== null ? "The House changed the words, so the Senate has to agree to this version." : "Every state has two senators, whatever its size, so the balance is different here. A simple majority can pass a bill, but one side can keep debating. It takes <strong>60 votes</strong> to end the debate, so 60 is your real target. The States-first group is powerful here.";
        return "";
      }
      function sameText() { return s.okH !== null && s.okH === s.okS; }
      function spend(id) { if (s.left < 1) return; s.left--; s.p[id] = (s.p[id] || 0) + 1; msg = null; draw("p" + id); }
      function setDial(i, v) { if (s.d[i] === v) return; if (s.st !== "write") { if (s.left < 1 || s.over) return; s.left--; } s.d[i] = v; msg = null; draw("d" + i + v); }
      function vote() {
        var ch = s.st, N = NEED[ch], y = bYes(s, ch), ok = y >= need(ch);
        if (!ok) {
          if (s.left > 0) { s.left--; msg = "<strong>It falls short: " + y + " yes, " + need(ch) + " needed.</strong> You pull the bill back before it dies, and that costs you 1 point. Win over a group, or change the bill."; draw(); return; }
          return end(false, ch);
        }
        if (ch === "c") { log("Out of committee, " + y + " to " + (N[0] - y)); s.st = "H"; msg = "<strong>The committee sends it to the floor.</strong>"; return draw(); }
        log((ch === "H" ? "House" : "Senate") + (s.over ? " override" : "") + ": " + y + " yes");
        if (s.over) { if (ch === "H") { s.st = "S"; msg = "<strong>" + y + " votes in the House.</strong> One chamber to go."; return draw(); } return courts(); }
        if (ch === "H") { s.okH = bText(s); } else s.okS = bText(s);
        if (sameText()) { s.st = "P"; return draw(); }
        s.st = ch === "H" ? "S" : "H"; msg = "<strong>It passes the " + N[3] + " with " + y + " votes.</strong>";
        if (ch === "H" && !s.rumorSeen) return rumor();
        draw();
      }
      function rumor() {
        SS.clear(body); s.rumorSeen = true;
        body.appendChild(SS.svg(bTrack(3))); body.appendChild(h("p.pl-nodeh", { tabindex: "-1" }, "Breaking news, sort of"));
        body.appendChild(h("p.pl-story", { html: "It passed the House. That night a post goes around: “Safe Bridges Act will CLOSE half of all trails!” It isn’t true. But phones are ringing in Senate offices, and both the Undecided members and Trail country are getting nervous." }));
        var box = h("div.pl-choices",
          h("button.pl-choice", { type: "button", disabled: s.left < 1, onclick: function () { s.left--; msg = "<strong>You publish the bill’s full text, with the false line and the true one side by side.</strong> The calls slow down. It cost you a day and 1 point."; draw(); } }, "Answer it with the bill’s real text (1 point)"),
          h("button.pl-choice", { type: "button", onclick: function () { s.rumor = true; msg = "<strong>You decide it isn’t worth answering.</strong> By morning it has been shared 40,000 times. Undecided members and Trail country both lean away."; draw(); } }, "Ignore it. Save your strength for the vote"));
        body.appendChild(box); look(body);
      }
      function courts() {
        s.st = "J";
        if (!s.rider) return end(true);
        SS.clear(body); body.appendChild(SS.svg(bTrack(5))); body.appendChild(h("p.pl-nodeh", { tabindex: "-1" }, "See you in court")); look(body);
        body.appendChild(h("p.pl-story", { html: "It’s law. Three weeks later, a hiker posts, “Closed AGAIN? Fix it!” and gets a $300 fine. The hiker sues. The judge reads your extra line next to the First Amendment and strikes the line down. Nothing gets built while the case drags on for two summers." }));
        body.appendChild(h("p.pl-actions", SS.btn("See how you did", function () { end(true); })));
      }
      function end(ok, where) {
        over = true; SS.clear(body); body.appendChild(SS.svg(bTrack(ok ? 6 : idx())));
        var br = bBridges(s), three = ok && br >= 55 && !s.rider;
        var list = h("details.pl-log", h("summary", "The path your bill took"), h("ul", s.trail.map(function (t) { return h("li", t); })));
        if (!ok) return api.finish(0.3, 1, h("div", h("p", "Your bill stopped in the " + NEED[where][3].toLowerCase().replace("house", "House").replace("senate", "Senate") + ". Most bills do stop somewhere, and many good laws failed several times before they passed."), h("p", "Look at which group you never won over. Was there one dial that would have brought them in?"), list), "Not this year.");
        api.finish(three ? 1 : 0.7, 1, h("div",
          h("p", { html: "<strong>" + br + " bridges</strong> will be " + (br > 60 ? "repaired or replaced, more than the 60 you set out to fix." : "repaired out of the 60 that are closed.") }),
          h("p", s.over ? "You did it the hardest way there is, over a veto. By December 18, 2026, only 113 of 2,600 presidential vetoes had ever been overridden." : "The President signed it. You gave up something to get there, and so did everybody else."),
          s.rider ? h("p", "But that extra line about complaints was unconstitutional, and it cost you two years. Votes you buy with a bad clause can turn out to be expensive.") : null,
          br < 55 ? h("p", "It’s a law, but a small one. Could you have kept more of the bridges and still found the votes?") : null,
          h("p", three ? "Now try a different route: could you win with $60 million?" : "Different combinations work. Try another."), list),
          three ? "It’s the law of the land." : "It’s a law, with a dent in it.");
      }
      function draw(focus) {
        SS.clear(body); body.appendChild(SS.svg(bTrack(idx()))); body.appendChild(h("p.pl-nodeh", { tabindex: "-1" }, head()));
        if (begun && !focus) look(body); begun = true;
        if (s.st === "P") return president();
        body.appendChild(h("p.pl-story", { html: story() }));
        if (msg) body.appendChild(h("div.pl-fb.info", { role: "status", html: msg }));
        body.appendChild(h("p.pl-count", { "aria-live": "polite" }, "Persuasion points left: " + s.left));
        var write = s.st === "write", ch = write ? "H" : s.st;
        DIAL.forEach(function (d, i) { var r = pickRow(d.label + (write || s.over ? "" : " (1 point to change)"), d.o, s.d[i], function (v) { setDial(i, v); }, s.over || (!write && s.left < 1)); [].forEach.call(r.querySelectorAll("button"), function (b, v) { b.setAttribute("data-f", "d" + i + v); }); body.appendChild(r); });
        if (s.st === "c" && !s.sun) body.appendChild(h("p.pl-actions", SS.btn("Take the offer: add a five-year end date", function () { s.sun = true; msg = "<strong>Added.</strong> The Budget watchers warm up. Some long repairs will never get finished, so expect about a fifth fewer bridges."; draw(); }, "btn-outline")));
        if (s.st === "H" && !s.over && s.okS === null && !s.rider) body.appendChild(h("p.pl-actions", SS.btn("Take the offer: add the line about complaints", function () { s.rider = true; msg = "<strong>Added.</strong> Sixteen percent more of the Undecided members lean yes. One staff lawyer looks unhappy."; draw(); }, "btn-outline")));
        body.appendChild(SS.svg(hemi(NEED[ch][0], NEED[ch][2], bYes(s, ch), need(ch), "Whip count: " + NEED[ch][3])));
        body.appendChild(h("div.pl-shelf", { style: { gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,230px),1fr))" } }, BLOC.map(function (b) {
          var v = bSup(s, b, ch === "S" ? "S" : "H");
          return h("div", { style: { border: "2px solid #C9D6E4", borderRadius: "12px", padding: "10px 12px", background: "#fff" } }, h("div.pl-meter", h("span", b.name + ": " + v + "%"), h("div.pl-mbar", { role: "img", "aria-label": b.name + " " + v + " percent support" }, h("i", { style: { width: v + "%" }, "class": v < 50 ? "low" : "" }))),
            h("p", { style: { margin: "6px 0", fontSize: "15.5px", lineHeight: "1.35" } }, b[ch] + " votes here. " + b.want + "."),
            write ? null : h("button.btn.btn-small.btn-outline", { type: "button", "data-f": "p" + b.id, "aria-label": "Persuade " + b.name + ", 1 point", disabled: s.left < 1 || v >= 95, onclick: function () { spend(b.id); } }, "Persuade (1 point)"));
        })));
        body.appendChild(h("p.pl-actions", write ? SS.btn("Introduce the bill", function () { s.st = "c"; msg = null; draw(); }) : SS.btn("Call the vote", vote), write || s.left > 0 ? null : SS.btn("Give up on this Congress", function () { end(false, s.st); }, "btn-outline")));
        if (focus) { var f = body.querySelector('[data-f="' + focus + '"]'); if (f && !f.disabled) f.focus({ preventScroll: true }); }
      }
      function president() {
        var v = bVeto(s), acts = h("p.pl-actions");
        if (!v) { log("Signed by the President"); body.appendChild(h("p.pl-story", { html: "No borrowing, and $40 million or less. The President signs it, with cameras clicking. (A President has 10 days, not counting Sundays, to sign a bill or send it back.)" })); acts.appendChild(SS.btn("It’s a law. Now what?", courts)); }
        else {
          log("Vetoed by the President");
          body.appendChild(h("p.pl-story", { html: "<strong>Veto.</strong> “I said " + (s.d[0] === 2 ? "no more than $40 million" : "no borrowing") + ",” says the message to Congress. You need 290 votes in the House and 67 in the Senate to make it law anyway. Right now you’d get <strong>" + bYes(s, "H") + "</strong> and <strong>" + bYes(s, "S") + "</strong>. You have " + s.left + (s.left === 1 ? " point." : " points.") }));
          acts.appendChild(SS.btn("Try to override", function () { s.over = true; s.st = "H"; msg = null; draw(); }));
          acts.appendChild(SS.btn("Change the bill and start the votes again", function () { s.okH = null; s.okS = null; s.st = "H"; msg = "A changed bill is a new bill. Set the dials, then get both chambers to pass it."; draw(); }, "btn-outline"));
        }
        body.appendChild(acts);
      }
      draw();
      api._x = { s: s, spend: spend, dial: setDial, vote: vote, over: function () { return over; } };
    },
    selftest: function (host, assert, api) {
      function run(d, p, o) {
        var x = api._x, i, guard = 0; d.forEach(function (v, k) { x.dial(k, v); }); clickText(host, /^Introduce/);
        if (o.sun) clickText(host, /^Take the offer/); (p.c || []).forEach(x.spend); x.vote(); while (!x.over() && x.s.st === "c" && guard++ < 15) x.vote();
        if (x.over() || x.s.st !== "H") return; if (o.rider) clickText(host, /^Take the offer/); (p.H || []).forEach(x.spend); x.vote();
        if (/Breaking/.test(host.textContent)) clickText(host, o.ignore ? /^Ignore/ : /^Answer/);
        (p.S || []).forEach(x.spend); while (!x.over() && (x.s.st === "S" || x.s.st === "H" || x.s.st === "c") && guard++ < 20) x.vote();
        if (/Veto\./.test(host.textContent)) { clickText(host, /^Try to override/); (p.V || []).forEach(x.spend); while (!x.over() && guard++ < 30) x.vote(); }
        clickText(host, /^It’s a law/); clickText(host, /^See how/);
      }
      run([2, 0, 2], {}, { ignore: true }); assert(host.querySelector(".pl-end") && SS.best("cn-bill") === 1, "a big borrowed bill with no persuading must fail");
      clickText(host, /^Play again/); run([1, 1, 1], { H: [], S: ["S", "S", "S", "U"] }, { rider: true }); assert(host.querySelector(".pl-end") && SS.best("cn-bill") === 2, "the unconstitutional line must cost the third star, got " + SS.best("cn-bill"));
      clickText(host, /^Play again/); run([1, 1, 1], { S: ["S", "S", "S", "U"] }, {}); assert(host.querySelector(".pl-end") && SS.best("cn-bill") === 3, "a real compromise earns three stars");
    }
  }));

  // ---------- 2. the balance machine ----------
  var ACT = [
    { id: "cong", name: "Congress", sub: "Makes the laws", tools: ["law", "money", "over", "no", "imp", "amend"] },
    { id: "pres", name: "President", sub: "Carries out the laws", tools: ["veto", "enf", "nom", "pard"] },
    { id: "ct", name: "Courts", sub: "Say what the law means", tools: ["strike", "order"] },
    { id: "ppl", name: "The people", sub: "That’s you", tools: ["vote", "write", "sue", "press"] }
  ];
  var TOOL = {
    law: ["Pass a new law", "A new law takes both chambers and a signature, and it has to fit this problem. Here it doesn’t."],
    money: ["Refuse to fund it", "There’s nothing here for Congress to stop paying for."],
    over: ["Override a veto", "There’s no veto to override."],
    no: ["Vote no on a nominee", "Nobody has been nominated here. The Senate can only say no to a name it has been sent."],
    imp: ["Impeach and remove", "That’s for “Treason, Bribery, or other high Crimes and Misdemeanors.” Disagreeing with someone isn’t one of those."],
    amend: ["Propose an amendment", "That takes two-thirds of both chambers and then three-fourths of the states. There’s a much smaller tool for this job."],
    veto: ["Veto a bill", "A veto works only on a bill that Congress has just passed."],
    enf: ["Investigate and prosecute", "Nobody here is accused of breaking a criminal law."],
    nom: ["Nominate a judge", "One day a new judge may see it differently, but this needs an answer now, and a judge isn’t supposed to promise one."],
    pard: ["Grant a pardon", "A pardon forgives a federal crime. It doesn’t settle who had the power to do this."],
    strike: ["Strike down a law", "There’s no law here that breaks the Constitution."],
    order: ["Rule an order unlawful", "The President hasn’t given an order here for a judge to review."],
    vote: ["Vote at the next election", "Worth doing, always, but nobody in this story answers to voters soon enough."],
    write: ["Write to Congress", "Congress isn’t the one that can fix this."],
    sue: ["Bring a lawsuit", "You’d need to be harmed by something a court can fix. That’s missing here."],
    press: ["Report it in the news", "Reporting helps when something is hidden. This is already on every front page."]
  };
  var BAL = [
    { heavy: "pres", name: "The midnight order", text: "Bakers all over the country go on strike. At midnight, the <strong>President</strong> orders the Army to take over every bread factory. No law gives the President that power, and Congress was never asked.",
      ok: { order: "A factory owner sues, and the Court says the President can’t take property without a law from Congress.", sue: "Yes. Judges can’t go looking for problems. Someone who was harmed has to bring a case, and a factory owner just did.", money: "Running a thousand bakeries costs money, and only Congress can spend it. The ovens go cold.", law: "Congress passes a law on how to handle strikes like this one, and it doesn’t include taking factories." },
      no: { write: "Congress can fix this, by refusing the money or passing a law, but a letter is slow and the ovens are being taken tonight. Look for the tool itself.", strike: "Close, but there’s no <em>law</em> to strike down. That’s exactly the trouble: this was an order, with no law behind it.", imp: "Impeachment is possible for a grave abuse of power, but it’s slow, and it needs two-thirds of the Senate. Try the everyday tools first.", press: "It’s already the top story everywhere. What’s missing is someone with the power to say stop." },
      real: "In 1952, President Truman ordered the government to take over steel mills during a strike. The Supreme Court ruled against the order, 6 to 3 (Youngstown Sheet & Tube Co. v. Sawyer)." },
    { heavy: "cong", name: "The hush-up bill", text: "<strong>Congress</strong> is tired of being made fun of. It passes a bill that makes it a crime to publish anything “insulting” about Congress. The bill is on its way to the White House.",
      ok: { veto: "The President sends it back, unsigned. Now Congress needs two-thirds of both chambers.", strike: "Even if it’s signed, the first writer who is charged can fight it, and the Court can hold it up against the First Amendment.", vote: "All 435 House seats are up every two years, and so is about a third of the Senate. Voters remember this kind of thing.", write: "Your representative hears from 4,000 people in a week, and decides that a thicker skin is cheaper.", sue: "A cartoonist who is charged under the law goes to court, and that opens the door for a judge to rule." },
      no: { over: "That would help the bill along. You’re trying to stop it.", press: "The papers are already full of it, while they still can be. Who has the power to act on the story?" },
      real: "The Sedition Act of 1798 made it a crime to print “false, scandalous, and malicious writing” about the government. It was very unpopular, and it ran out in 1801, after voters had chosen a new President and Congress." },
    { heavy: "pres", name: "A friend in a robe", text: "There’s an empty seat on a federal court, a job for life. The <strong>President</strong> picks an old friend who has never worked as a lawyer or a judge.",
      ok: { no: "The Constitution calls it “Advice and Consent.” The Senate holds a hearing, asks hard questions, and votes no.", write: "Senators count their mail before a vote like this one. Say who you are and what worries you.", press: "A reporter reads the friend’s record and prints it. Now the Senate has better questions to ask." },
      no: { nom: "The President already did the nominating. The check belongs to somebody else.", veto: "The veto is the President’s own tool. It can’t be used against the President.", order: "Choosing a nominee is the President’s job under the Constitution, so there’s no unlawful order. The check sits in the Senate.", vote: "The next election is two years off, and a judge’s job lasts for life." },
      real: "Presidents nominate, and the Senate decides. Now and then the Senate votes a nominee down, but it’s more common for a weak nomination to be withdrawn before the vote." },
    { heavy: "ct", name: "The judge with a price", text: "A <strong>federal judge</strong> has been taking envelopes of cash to decide cases. Federal judges serve “during good Behaviour,” so the President can’t fire them, and nobody can vote them out.",
      ok: { imp: "The House impeaches, which means it brings the charges. The Senate holds the trial, and two-thirds vote to remove the judge.", enf: "Bribery is a crime, whoever does it. The Justice Department investigates and brings charges. (Even a conviction doesn’t take away the job, though. That needs impeachment.)", press: "A local reporter lines up the dates of the envelopes with the dates of the rulings. That’s how many of these stories begin." },
      no: { write: "The House is already the one that brings charges against a judge. A letter can push for that, but the tool that works is the impeachment itself. Look in Congress’s box.", vote: "Federal judges aren’t elected, so that they can rule without fearing the voters. The cost is that you can’t vote out a bad one.", law: "It’s already against the law. The question is who can act on it.", sue: "You could appeal your own case, but a lawsuit can’t take a judge off the bench." },
      real: "Impeachment of a judge is rare, but it’s real. Bribery is one of the reasons named in the Constitution itself." },
    { heavy: "ct", name: "Too young to vote?", text: "Congress passes a law that lets 18-year-olds vote in every election. The <strong>Supreme Court</strong> says Congress can set the age for federal elections, but the Constitution doesn’t let it set the age for state elections. Most of the country wants 18.",
      ok: { amend: "If the Constitution is the problem, the Constitution can be changed. Two-thirds of each chamber propose it, and the states ratify it.", write: "An amendment needs votes in Congress and in at least 38 state legislatures. Thousands of young people wrote, called and turned up.", vote: "In the end, people elected by voters decide on an amendment, in Congress and in every state." },
      no: { law: "Congress tried a law. The Court said a law can’t do this part. What’s stronger than a law?", strike: "The Court has already spoken. One branch of the government has to answer it, or the people do.", nom: "New judges might see it differently in 20 years. The 18-year-olds would be 38.", imp: "Judges aren’t removed because people dislike a ruling. That would make every judge afraid of Congress." },
      real: "This is the true story of the 26th Amendment. The ruling came in December 1970. By July 1971, enough states had ratified the change. It took less than four months, the fastest ever." },
    { heavy: "pres", name: "The flood money", text: "Congress passes flood repairs, 400 to 20 in the House and 91 to 6 in the Senate. The <strong>President</strong> vetoes the bill and says it costs too much. This time the President did nothing wrong: a veto is a proper check. But Congress still wants the bill. What proper answers does it have?",
      ok: { over: "Two-thirds of each chamber is enough, and Congress has far more than that. The bill becomes law without a signature.", law: "Congress can pass a cheaper version that the President will sign. Quiet, quick and very common.", write: "People in the flooded towns write to their members: “Don’t give up on this one.” That helps to hold the votes together." },
      no: { strike: "The veto is in the Constitution. No court will strike it down.", order: "Vetoing a bill is one of the President’s own powers. There’s nothing unlawful to rule on.", imp: "Using a power that the Constitution gives you isn’t a crime.", money: "Congress wants to spend this money. Not spending it is what the veto already did." },
      real: "Checks run in both directions. Congress has overridden 113 of 2,600 vetoes (Senate count, December 18, 2026), so most vetoes end with a new bill or no bill." }
  ];
  function balArt(c, got) {
    var tilt = got.length === 0 ? 13 : got.length === 1 ? 6.5 : 0, B = { cong: capitol, pres: whouse, ct: court }, s = '<rect width="480" height="250" fill="#DCEBF5"/><path d="M0 214h480v36H0z" fill="#BFD8B8"/><path d="M240 132L206 222h68z" fill="#8A7B5C" stroke="' + INK + '" stroke-width="3"/>';
    var others = ["cong", "pres", "ct"].filter(function (k) { return k !== c.heavy; });
    s += '<g transform="rotate(' + -tilt + ' 240 132)"><path d="M44 126h392v12H44z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/>' + B[c.heavy](112, 126, tilt > 8 ? 1.35 : tilt ? 1.15 : 0.95) + B[others[0]](312, 126, 0.78) + B[others[1]](392, 126, 0.78);
    got.forEach(function (t, i) { s += '<rect x="' + (274 + i * 82) + '" y="140" width="78" height="26" rx="6" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>' + txt(313 + i * 82, 158, "check " + (i + 1), 15, "middle", GREEN); });
    s += "</g>" + '<circle cx="240" cy="132" r="9" fill="' + INK + '"/>' + txt(240, 243, got.length === 2 ? "Level again" : got.length ? "Better. One more check." : "Out of balance", 17);
    return svg(480, 250, s);
  }
  SS.add("cn-balance", SS.custom({
    title: "The balance machine", kind: "Simulation",
    intro: "Six times, the machine tips. Each time, find <strong>two different checks</strong> that would really work, from anywhere in the four toolboxes. The people have a toolbox, too.",
    note: "The first five stories are close to real events or real rules. Read what really happened after each one.",
    mount: function (body, api) {
      var i = 0, slips = 0, got, open = 0, bad, d = SS.dots(BAL.length), pic = SS.svg(""), head = h("p.pl-nodeh"), story = h("p.pl-story", { tabindex: "-1" }), tabs = h("div.pl-tabs", { role: "group", "aria-label": "Whose toolbox?" }), box = h("div.pl-clues"), fb = SS.feedback(), tail = h("div");
      function load() { got = []; bad = {}; var c = BAL[i]; d.now(i); head.textContent = (i + 1) + ". " + c.name; story.innerHTML = c.text; fb.reset(); SS.clear(tail); pic.innerHTML = balArt(c, got); paint(); }
      function paint(f) {
        SS.clear(tabs); SS.clear(box);
        ACT.forEach(function (a, k) { tabs.appendChild(h("button.pl-tab", { type: "button", "data-a": a.id, "aria-pressed": k === open ? "true" : "false", onclick: function () { open = k; paint(); tabs.children[k].focus({ preventScroll: true }); } }, a.name)); });
        box.appendChild(h("p.pl-how", { style: { width: "100%", margin: "0" } }, ACT[open].sub + ". Which tool fits?"));
        ACT[open].tools.forEach(function (t) { box.appendChild(h("button.pl-chip" + (got.indexOf(t) >= 0 || bad[t] ? ".seen" : ""), { type: "button", "data-t": t, disabled: got.length > 1 || got.indexOf(t) >= 0 || bad[t], onclick: function () { use(t); } }, (got.indexOf(t) >= 0 ? "✓ " : bad[t] ? "✕ " : "") + TOOL[t][0])); });
        if (f) { var b = box.querySelector("button:not([disabled])"); if (b) b.focus({ preventScroll: true }); }
      }
      function use(t) {
        var c = BAL[i]; if (got.length > 1 || bad[t] || got.indexOf(t) >= 0) return;
        if (c.ok[t]) {
          got.push(t); pic.innerHTML = balArt(c, got); fb.say(true, "<strong>" + TOOL[t][0] + ".</strong> " + c.ok[t]); paint(got.length < 2);
          if (got.length === 2) {
            d.mark(i, !Object.keys(bad).length); var left = Object.keys(c.ok).filter(function (k) { return got.indexOf(k) < 0; });
            tail.appendChild(h("p", { html: "<strong>" + ["It really happened.", "It really happened.", "How it works.", "How it works.", "It really happened.", "The numbers."][i] + "</strong> " + c.real }));
            if (left.length) tail.appendChild(h("p.pl-how", "Also possible here: " + left.map(function (k) { return TOOL[k][0].toLowerCase().replace("congress", "Congress"); }).join(", ") + "."));
            var b = SS.btn(i < BAL.length - 1 ? "Next case" : "See how you did", function () { i++; if (i < BAL.length) { load(); story.style.outline = "none"; story.style.scrollMarginTop = "260px"; story.focus(); } else end(); }); tail.appendChild(h("p.pl-actions", b)); b.focus({ preventScroll: true });
          }
        } else { slips++; bad[t] = true; fb.say(false, (c.no && c.no[t]) || TOOL[t][1]); paint(true); }
      }
      function end() { SS.clear(body); api.finish(Math.max(0, 12 - slips), 12, h("div", h("p", "You found 12 checks that work, with " + (slips ? slips + (slips === 1 ? " tool that didn’t fit." : " tools that didn’t fit.") : "no wrong tools at all.")), h("p", "Did you notice how often the people’s toolbox worked? Lawsuits, letters, votes and news stories are what set the other checks moving.")), slips < 2 ? "You could run this machine." : "The machine is level.", true); }
      [d, head, pic, story, tabs, box, fb, tail].forEach(function (x) { body.appendChild(x); }); load();
      api._x = { use: use };
    },
    selftest: function (host, assert, api) {
      BAL.forEach(function (c) { assert(TOOL && Object.keys(c.ok).length > 2, "three or more answers for " + c.name); Object.keys(c.ok).concat(Object.keys(c.no)).forEach(function (t) { assert(TOOL[t], "tool " + t); assert(!(c.ok[t] && c.no[t]), "both ok and no: " + t); }); });
      BAL.forEach(function (c) { Object.keys(TOOL).filter(function (t) { return !c.ok[t]; }).slice(0, 3).forEach(api._x.use); Object.keys(c.ok).slice(0, 2).forEach(api._x.use); clickText(host, /^Next case|^See how/); });
      assert(host.querySelector(".pl-end") && SS.best("cn-balance") < 3, "guessing must not earn three stars");
      clickText(host, /^Play again/);
      BAL.forEach(function (c) { Object.keys(c.ok).slice(-2).forEach(function (t) { var a = ACT.filter(function (x) { return x.tools.indexOf(t) >= 0; })[0]; host.querySelector('[data-a="' + a.id + '"]').click(); host.querySelector('[data-t="' + t + '"]').click(); }); clickText(host, /^Next case|^See how/); });
      assert(SS.best("cn-balance") === 3, "right tools earn three stars");
    }
  }));

  // ---------- 3. Philadelphia, 1787 ----------
  var PH = [
    { id: "a", label: "How are seats in Congress shared?", o: ["By population, in both houses", "One vote for each state", "House by population, Senate equal"],
      say: ["Virginia’s plan. Large states cheer. Delaware starts to pack.", "New Jersey’s plan. Small states cheer. Virginia and Pennsylvania ask why 60,000 people should count the same as 750,000.", "Nobody’s first choice. Almost everybody can live with it."], ps: 0, holds: [2, 1, 2] },
    { id: "b", label: "Who chooses the President?", o: ["Congress", "The voters directly", "Electors chosen in each state"],
      say: ["Simple, but then the President owes the job to Congress. How would one check the other?", "A few delegates like it. Others say the country is too big for voters to know the candidates, and Southern delegates know that it would give them less say.", "Complicated, and it mixes population with states. It answers more worries than it creates."], holds: [1, 2, 2] },
    { id: "c", label: "How strong is the national government?", o: ["It may only ask the states for money", "It gets a list of powers, and no more", "It can cancel any state law it dislikes"],
      say: ["That’s how it has worked since 1781. The country can’t pay its soldiers or its debts.", "Tax, trade between states, defense, money. The states keep the rest.", "Madison wanted this. Most of the room thinks it’s a king in new clothes."], holds: [0, 2, 1] },
    { id: "d", label: "How can the plan be changed later?", o: ["Every state must agree", "Two-thirds propose, three-fourths ratify", "Congress can change it alone"],
      say: ["One small state can block everything. That already happened under the old plan.", "Hard, but not impossible.", "Fast, and dangerous. This year’s majority could rewrite everyone’s rights."], holds: [0, 2, 0] }
  ];
  /* leanings: [a, b, c, d] for each option */
  var ST = [
    { id: "NH", n: "New Hampshire", big: 0, a: [-2, 2, 2], b: [0, 0, 1], c: [0, 1, -2], d: [0, 1, -1], r: 0, w: "Small, arriving late, wants to be heard" },
    { id: "MA", n: "Massachusetts", big: 1, a: [2, -3, 0], b: [0, 1, 1], c: [-1, 1, -2], d: [0, 1, -1], r: 2, w: "Large, and worried about rights" },
    { id: "CT", n: "Connecticut", big: 0, a: [-2, 1, 3], b: [1, -1, 1], c: [0, 1, -2], d: [0, 1, -1], r: 0, w: "In the middle, wants a deal" },
    { id: "NY", n: "New York", big: 0, a: [-1, 2, 0], b: [0, 0, 0], c: [2, 0, -3], d: [1, 0, -2], r: 2, w: "Doesn’t want to lose its power to tax goods at its port" },
    { id: "NJ", n: "New Jersey", big: 0, a: [-3, 3, 2], b: [1, -1, 1], c: [0, 1, -1], d: [0, 1, -1], r: 0, w: "Small. Equal votes or nothing" },
    { id: "PA", n: "Pennsylvania", big: 1, a: [3, -3, 0], b: [-1, 2, 1], c: [-2, 2, 0], d: [-1, 1, 0], r: 0, w: "Large, wants a strong nation" },
    { id: "DE", n: "Delaware", big: 0, a: [-4, 3, 2], b: [1, -1, 1], c: [0, 1, -1], d: [1, 1, -1], r: 0, w: "Smallest in people. Has orders not to give up its equal vote" },
    { id: "MD", n: "Maryland", big: 0, a: [-2, 2, 1], b: [0, -1, 1], c: [0, 1, -2], d: [0, 1, -1], r: 1, w: "Split down the middle" },
    { id: "VA", n: "Virginia", big: 1, a: [3, -3, -1], b: [0, -1, 1], c: [-2, 1, 1], d: [-1, 1, -1], r: 2, w: "Largest of all. Wrote the first plan" },
    { id: "NC", n: "North Carolina", big: 1, a: [2, -2, 0], b: [0, -1, 1], c: [0, 0, -2], d: [0, 1, -1], r: 3, w: "Expects to grow. Wants rights written down" },
    { id: "SC", n: "South Carolina", big: 1, a: [2, -2, 0], b: [1, -2, 1], c: [0, 1, -3], d: [0, 1, -1], r: 0, w: "Expects to grow. Guards state power" },
    { id: "GA", n: "Georgia", big: 1, a: [1, -1, 0], b: [0, -1, 1], c: [0, 1, -1], d: [0, 1, -1], r: 0, w: "Few people, big hopes, wants help with defense" }
  ];
  function phLean(s, st) { return PH.reduce(function (t, p) { return t + (st.pick[p.id] == null ? 0 : s[p.id][st.pick[p.id]]); }, 0); }
  function phArt(st, rat) {
    var s = '<rect width="480" height="330" fill="#E9E3D3"/><path d="M0 0h480v58H0z" fill="#9DB4A6"/>';
    [60, 180, 300, 420].forEach(function (x) { s += '<path d="M' + (x - 22) + ' 8h44v42h-44z" fill="#DCEBF5" stroke="#F7F5EF" stroke-width="4"/><path d="M' + x + " 8v42M" + (x - 22) + ' 29h44" stroke="#F7F5EF" stroke-width="3"/>'; });
    ST.forEach(function (q, i) {
      var x = 62 + (i % 4) * 119, y = 118 + Math.floor(i / 4) * 88, L = phLean(q, st), lit = rat ? rat[q.id] : L > 0;
      s += '<path d="M' + (x - 50) + " " + (y - 8) + "h100v38h-100z" + '" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 50) + " " + (y - 8) + 'h100v7h-100z" fill="#2F6B50"/>';
      s += '<rect x="' + (x - 5) + '" y="' + (y - 29) + '" width="10" height="21" fill="#FFFBEF" stroke="' + INK + '" stroke-width="1.500"/>' + (lit ? '<path d="M' + x + " " + (y - 50) + "q9 11 0 20q-9 -9 0 -20z" + '" fill="' + GOLD + '" stroke="#B4531A" stroke-width="2"/>' : '<path d="M' + x + " " + (y - 30) + "q-5 -6 0 -11t0 -9" + '" stroke="#7D8FA3" stroke-width="2.500" fill="none"/>');
      s += '<path d="M' + (x + 18) + " " + (y - 10) + "q4 -16 16 -20q-2 12 -14 20z" + '" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/><path d="M' + (x - 40) + " " + (y - 14) + 'l20 -3 4 6-20 3z" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>';
      s += txt(x, y + 20, q.id + (lit ? " yes" : " no"), 17, "middle", "#fff");
    });
    return svg(480, 330, s);
  }
  SS.add("cn-philly", SS.custom({
    title: "Philadelphia, 1787", kind: "Build a compromise",
    intro: "Twelve states sent delegates. (Rhode Island stayed home.) The old government can’t pay its bills, and the room is hot. Build a plan that <strong>at least 7 delegations</strong> will accept, that will really work, and that <strong>9 states</strong> will ratify afterward.",
    note: "The four questions and the options were really argued over. The states’ scores are simplified for the game, and in the real hall some delegations were missing for many of the votes.",
    mount: function (body, api) {
      var st = { pick: {} }, votes = 0, who1 = null;
      function count() { return ST.filter(function (s) { return phLean(s, st) > 0; }).length; }
      function full() { return PH.every(function (p) { return st.pick[p.id] != null; }); }
      function draw(f) {
        SS.clear(body);
        body.appendChild(SS.svg(phArt(st))); body.appendChild(h("p.pl-count", { "aria-live": "polite" }, "Candles lit: " + count() + " of 12. You need 7. Votes left: " + (4 - votes)));
        PH.forEach(function (p) {
          var r = pickRow(p.label, p.o, st.pick[p.id] == null ? -1 : st.pick[p.id], function (v) { st.pick[p.id] = v; draw(p.id + v); });
          [].forEach.call(r.querySelectorAll("button"), function (b, v) { b.setAttribute("data-f", p.id + v); });
          if (st.pick[p.id] != null) r.appendChild(h("p.pl-how", { style: { margin: "4px 0 0" } }, p.say[st.pick[p.id]]));
          body.appendChild(r);
        });
        var info = h("p.pl-how", { "aria-live": "polite" }, who1 ? who1.n + ": " + who1.w + "." : "Tap a state to hear what its delegates want.");
        body.appendChild(h("div.pl-clues", { role: "group", "aria-label": "Ask a delegation" }, ST.map(function (s) { return h("button.pl-chip", { type: "button", "aria-label": "Ask " + s.n, onclick: function () { who1 = s; var L = phLean(s, st); info.textContent = s.n + ": " + s.w + ". " + (full() ? (L > 2 ? "They like this plan." : L > 0 ? "They’d sign, without joy." : L === 0 ? "They can’t make up their minds, and that counts as no." : "They won’t sign this.") : ""); } }, s.id); })));
        body.appendChild(info);
        var go = SS.btn("Call the vote", vote); go.disabled = !full(); body.appendChild(h("p.pl-actions", go)); body.appendChild(h("div", { "class": "ph-out" }));
        if (f) { var b = body.querySelector('[data-f="' + f + '"]'); if (b) b.focus({ preventScroll: true }); }
      }
      function vote() {
        votes++; var y = count(), out = body.querySelector(".ph-out");
        if (y < 7) {
          if (votes >= 4) return fail("The delegates go home.", "Four votes, and never seven states. The Articles of Confederation limp on. Some delegates talk about three separate countries.");
          draw(); out = body.querySelector(".ph-out"); out.appendChild(h("div.pl-fb.bad", { role: "status", html: "<strong>" + y + " to " + (12 - y) + ".</strong> Not enough. Ask the states that said no what they need, and then change one thing at a time." })); return;
        }
        ratify(y);
      }
      function ratify(y) {
        SS.clear(body); body.appendChild(SS.svg(phArt(st))); body.appendChild(h("p.pl-nodeh", { tabindex: "-1" }, "Signed, " + y + " delegations to " + (12 - y) + ". Now sell it at home"));
        body.appendChild(h("p.pl-story", { html: "Each state holds its own convention, and nine must say yes. All over the country, people read your plan and ask the same thing: <strong>“Where are our rights?”</strong> Freedom of speech, jury trials, religion: none of it is written down. What do you say?" }));
        body.appendChild(h("div.pl-choices",
          h("button.pl-choice", { type: "button", onclick: function () { done(y, 0); } }, "“You don’t need a list. The government only has the powers we wrote down.”"),
          h("button.pl-choice", { type: "button", onclick: function () { done(y, 1); } }, "“Ratify it now, and we’ll add a list of rights as the first amendments.”"),
          h("button.pl-choice", { type: "button", onclick: function () { done(y, 2); } }, "“You’re right. Let’s send everyone back to Philadelphia and start again.”"))); look(body);
      }
      function room() { return h("div", h("p", { html: "<strong>What this game left out, on purpose.</strong> No women, no Native people and no Black people were delegates. In the 1790 census, nearly 700,000 people, more than one in six, were enslaved. The real delegates also made deals about those people without asking them: three-fifths of the enslaved people in a state were counted for its seats in the House, Congress couldn’t end the trade in human beings before 1808, and people who escaped had to be sent back." }), h("p", "Those weren’t clever compromises about how to count votes. They took freedom from people who had no vote at all, and it took a civil war and three amendments to undo them. That’s worth talking about with your counselor.")); }
      function fail(head, t) { SS.clear(body); body.appendChild(SS.svg(phArt(st))); api.finish(0.3, 1, h("div", h("p", t), room()), head); }
      function done(y, r) {
        if (r === 2) return fail("The second convention never agrees.", "By the time everyone is back, half the states have new demands. Madison feared exactly this, and so did many others: open it all up again, and you may end with nothing.");
        var yes = {}, n = 0; ST.forEach(function (s) { var L = phLean(s, st) + (r === 1 ? s.r * 0.7 : -s.r); yes[s.id] = L > 0; if (L > 0) n++; });
        var weak = PH.filter(function (p) { return p.holds[st.pick[p.id]] === 0; }), pop = st.pick.b === 0;
        SS.clear(body); body.appendChild(SS.svg(phArt(st, yes)));
        if (n < 9) return api.finish(0.3, 1, h("div", h("p", { html: "Only <strong>" + n + " of 12</strong> state conventions said yes, and you need nine. " + (r === 0 ? "Without a promise about rights, the states that were worried stayed worried." : "The plan was signed by states that barely liked it, and at home they changed their minds.") }), room()), "Signed, but not ratified.");
        api.finish(weak.length ? 0.7 : 1, 1, h("div", h("p", { html: "<strong>" + n + " of 12</strong> conventions say yes. " + (r === 1 ? "Your promise mattered. Congress sent out 12 amendments in 1789, and ten of them were ratified by December 15, 1791: the Bill of Rights." : "It was close, because the people who wanted their rights in writing never forgave you.") }),
          weak.length ? h("p", { html: "But ten years later it’s falling apart: " + weak.map(function (p) { return p.id === "c" ? "a government that can only <em>ask</em> for money still can’t pay its debts" : st.pick.d === 0 ? "nothing can be fixed, because one state always says no" : "each new Congress rewrites the rules to suit itself"; }).join(", and ") + ". Winning the vote isn’t the same as building something that works." }) : h("p", "And it still works. " + (st.pick.a === 2 ? "You found what Connecticut’s delegates found: a House for the people and a Senate for the states." : "It isn’t the plan they really chose, so your country would look a little different.") + (pop ? " You did let Congress choose the President, so keep an eye on that balance." : "")), room()),
          weak.length ? "Ratified, but wobbly." : "A more perfect union.");
      }
      draw(); api._x = { st: st, set: function (o) { st.pick = o; draw(); }, count: count, votes: function () { return votes; } };
    },
    selftest: function (host, assert, api) {
      var x = api._x, wins = 0, a, b, c, d; for (a = 0; a < 3; a++) for (b = 0; b < 3; b++) for (c = 0; c < 3; c++) for (d = 0; d < 3; d++) { x.st.pick = { a: a, b: b, c: c, d: d }; if (x.count() >= 7) wins++; }
      assert(wins >= 3 && wins <= 30, "some plans, not most, get seven states: " + wins);
      x.set({ a: 0, b: 0, c: 2, d: 2 }); for (var k = 0; k < 4; k++) clickText(host, /^Call the vote/); assert(host.querySelector(".pl-end") && SS.best("cn-philly") === 1, "a one-sided plan fails");
      clickText(host, /^Play again/); api._x.set({ a: 2, b: 2, c: 1, d: 1 }); clickText(host, /^Call the vote/); clickText(host, /^“Ratify it now/); assert(host.querySelector(".pl-end") && SS.best("cn-philly") === 3, "the real compromise earns three stars");
    }
  }));

  // ---------- 4. who gets a ballot? ----------
  var DOOR = ["Shut", "Blocked in practice", "Open"];
  var FOLK = [
    { n: "A white man who owns a farm", d: "Virginia", o: { s: SKIN[0], h: HAIR[1], c: TOP[1], t: "short" } },
    { n: "A white man who rents a room and owns no land", d: "New York", o: { s: SKIN[0], h: HAIR[4], c: TOP[3], t: "bald" } },
    { n: "A Black man who grows cotton", d: "Georgia", o: { s: SKIN[5], h: HAIR[2], c: TOP[0], t: "fade" } },
    { n: "A white woman who runs a print shop", d: "Massachusetts", o: { s: SKIN[0], h: HAIR[3], c: TOP[2], t: "bun" } },
    { n: "A Black woman who teaches school", d: "Georgia", o: { s: SKIN[2], h: HAIR[2], c: TOP[5], t: "coils" } },
    { n: "A Navajo sheep rancher on the reservation", d: "New Mexico", o: { s: SKIN[4], h: HAIR[2], c: TOP[4], t: "bun" } },
    { n: "A shopkeeper who was born in China", d: "California", o: { s: SKIN[3], h: HAIR[2], c: TOP[6], t: "short" } },
    { n: "A 19-year-old student", d: "Massachusetts", o: { s: SKIN[1], h: HAIR[0], c: TOP[3], t: "curls" } }
  ];
  /* truth[i] = accepted door states for each person at that stop; the first is the one shown afterwards */
  var STOPS = [
    { y: "1789", flash: ["The new Constitution lets each state decide who votes. Most states say: free, white, male, at least 21, and the owner of enough land or property."],
      truth: [[2], [0], [0], [0], [0], [0], [0], [0]], why: { 0: "Land, sex, race and age: this farmer passes every test the state has. Only a small part of the population did.", 1: "New York asks voters to own property, so renters are out. The states dropped these rules one by one over the next 60 years or so.", 3: "Nearly every state says men only. New Jersey was different: some women who owned property could vote there until a law in 1807 took it away.", 2: "Most Black people in Georgia are enslaved, and the law gives them almost no rights.", 4: "Shut out twice: by race and by sex. Most Black people in Georgia are enslaved.", 5: "The United States treats Native nations as separate nations, so their members aren’t citizens.", 6: "A 1790 law will open citizenship to “free white” people only.", 7: "Too young. The age is 21 almost everywhere, and it will stay there for a very long time." } },
    { y: "1870", flash: ["Nearly every state has dropped the rule about owning property.", "The 14th Amendment (1868): “All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens.”", "The 15th Amendment: the right to vote can’t be denied “on account of race, color, or previous condition of servitude.”"],
      truth: [[2], [2], [2, 1], [0], [0], [0], [0], [0]], why: { 1: "No more property test in New York for this renter.", 2: "The 15th Amendment opens this door. Black men vote in large numbers across the South and win seats in Congress. Many are threatened or killed for it, so “blocked in practice” is a fair answer in some places.", 3: "Read it again: race, color, servitude. Not one word about sex. Many suffragists were furious.", 4: "The race test is gone, but the 15th Amendment doesn’t mention sex, so this door stays shut.", 5: "Officials decide that people who belong to a Native nation aren’t covered by the 14th Amendment.", 6: "A law still keeps people born in China from becoming citizens, and only citizens are protected here.", 7: "Nothing here is about age." } },
    { y: "1920", flash: ["The 19th Amendment: the right to vote can’t be denied “on account of sex.”", "Meanwhile, Georgia and other Southern states have added poll taxes, and reading tests that a local clerk grades as they like. The aim is to keep Black voters away."],
      truth: [[2], [2], [1], [2], [1, 0], [0], [0], [0]], why: { 2: "The 15th Amendment still says yes. The poll tax, the unfair test and the threat of violence say no. A right on paper isn’t the same as a ballot in your hand.", 3: "After more than 70 years of marches, petitions and arrests, the door is open.", 4: "On paper, two amendments now protect this teacher. But Georgia turned all women away in November 1920, saying they hadn’t registered six months ahead, so “shut” is a fair answer too. After that, the poll tax, the tests and the threats kept most Black women from voting.", 5: "Most Native people get citizenship from a law in 1924. And even then, New Mexico keeps the door shut.", 6: "Still not allowed to become a citizen. (In 1898, the Supreme Court ruled that a child born here to parents from China was a citizen.)", 7: "Still 21." } },
    { y: "1965", flash: ["1943: Congress lets people born in China become citizens.", "1948: a court strikes down New Mexico’s rule that kept Native people on reservations from voting.", "1964: the 24th Amendment bans a poll tax in federal elections.", "1965: the Voting Rights Act outlaws unfair literacy tests, and sends federal officials to sign up voters."],
      truth: [[2], [2], [2], [2], [2], [2], [2], [0]], why: { 2: "A quarter of a million new Black voters signed up by the end of 1965. Ninety-five years after the 15th Amendment, there was finally a law with teeth.", 4: "Two amendments, plus a law that enforces them. It took all three to open this door.", 5: "Miguel Trujillo of Isleta Pueblo, a World War II veteran, went to court in 1948 and won.", 6: "Once this shopkeeper becomes a citizen, the door is open.", 7: "Old enough to be drafted for the war in Vietnam, and too young to vote on it. Except in a few states, the age is still 21." } },
    { y: "1971", flash: ["The 26th Amendment: citizens “who are eighteen years of age or older” can’t be denied the vote “on account of age.”"],
      truth: [[2], [2], [2], [2], [2], [2], [2], [2]], why: { 7: "The states ratified it in less than four months, the fastest ever." } }
  ];
  function doorArt(p, st) {
    var s = '<rect width="150" height="112" fill="#E9E3D3"/><path d="M0 100h150v12H0z" fill="#A9B8A0"/><path d="M74 12h58v88H74z" fill="' + (st === 2 ? "#FFE9A8" : "#5E3F28") + '" stroke="' + INK + '" stroke-width="3"/>';
    if (st === 0) s += '<path d="M78 16h50v84H78z" fill="#8A5A3B" stroke="' + INK + '" stroke-width="2"/><circle cx="120" cy="62" r="3.500" fill="' + GOLD + '"/>' + tick(103, 40, false, 13) + person(38, 101, 1.05, p.o, null, null, 1);
    else if (st === 1) s += '<path d="M78 16l30 7v70l-30 7z" fill="#8A5A3B" stroke="' + INK + '" stroke-width="2"/><path d="M104 58l8 5 7-5 8 5 6-4" stroke="#59646C" stroke-width="5" fill="none"/><path d="M103 26l13 23H90z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2"/><path d="M103 33v8M103 44v2" stroke="' + INK + '" stroke-width="3"/>' + person(48, 101, 1.05, p.o, null, "19 -40", 1);
    else s += '<path d="M132 12l14 7v76l-14 5z" fill="#8A5A3B" stroke="' + INK + '" stroke-width="2"/>' + person(102, 101, 1.05, p.o, null, "18 -50") + '<path d="M114 38h13v15h-13z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + tick(36, 48, true, 15);
    return svg(150, 112, s);
  }
  SS.add("cn-vote", SS.custom({
    title: "Who gets a ballot?", kind: "Time machine",
    intro: "Eight people, one polling place, five stops in time. At each stop, read the news, and then change <strong>only the doors you think have changed</strong>. Read the words closely: what do they say, and what don’t they say?",
    note: "The people are invented, but the rules are real, and they varied a lot from state to state. Everyone except the student is over 21 and lives at the time of that stop. The words “man” and “woman” are here because the laws used them to keep people out.",
    mount: function (body, api) {
      var at = 0, door = [0, 0, 0, 0, 0, 0, 0, 0], prev = door.slice(), right = 0, wrong = 0, all = 0, d = SS.dots(STOPS.length), stage = h("div", { tabindex: "-1" });
      STOPS.reduce(function (p, s) { var n = s.truth.map(function (t) { return t[0]; }); n.forEach(function (v, i) { if (v !== p[i]) all++; }); return n; }, door);
      body.appendChild(d); body.appendChild(stage); show();
      function card(p, i, live) {
        var pic = SS.svg(doorArt(p, door[i])), lab = h("span.pl-cost", DOOR[door[i]]), b = h(live ? "button.pl-item" : "div.pl-item", live ? { type: "button", "data-i": i, "aria-label": lbl(), onclick: function () { door[i] = (door[i] + 1) % 3; pic.innerHTML = doorArt(p, door[i]); lab.textContent = DOOR[door[i]]; b.setAttribute("aria-label", lbl()); } } : { style: { cursor: "default" } }, pic, h("strong", p.n), h("span", p.d), lab);
        function lbl() { return p.n + ", " + p.d + ". Door: " + DOOR[door[i]] + ". Press to change."; }
        return b;
      }
      function show() {
        var S = STOPS[at]; SS.clear(stage); d.now(at); prev = door.slice();
        stage.appendChild(h("p.pl-nodeh", "Next stop: " + S.y)); stage.appendChild(h("ul.pl-notes", S.flash.map(function (f) { return h("li", f); })));
        stage.appendChild(h("p.pl-how", "Tap a door to change it: shut, then blocked in practice, then open. “Blocked in practice” means that the law says yes, but people are still kept from voting."));
        stage.appendChild(h("div.pl-shelf", FOLK.map(function (p, i) { return card(p, i, true); })));
        stage.appendChild(h("p.pl-actions", SS.btn("Step out of the time machine", check)));
      }
      function check() {
        var S = STOPS[at], notes = [], ok = 0, open;
        FOLK.forEach(function (p, i) {
          var fine = S.truth[i].indexOf(door[i]) >= 0, moved = S.truth[i].indexOf(prev[i]) < 0 || S.truth[i][0] !== prev[i];
          if (fine && moved) right++; if (!fine && !moved) wrong++;
          if (fine) ok++;
          if (S.why[i] && (!fine || moved)) notes.push(h("li." + (fine ? "ok" : "no"), { html: "<strong>" + p.n + ".</strong> " + (fine ? "" : "You had this door as " + DOOR[door[i]].toLowerCase() + ". ") + S.why[i] }));
          door[i] = S.truth[i][0];
        });
        d.mark(at, ok === 8); open = door.filter(function (x) { return x === 2; }).length;
        SS.clear(stage); stage.appendChild(h("p.pl-nodeh", { tabindex: "-1" }, S.y + ": " + open + " of 8 can walk in and vote"));
        stage.appendChild(h("div.pl-shelf", FOLK.map(function (p, i) { return card(p, i, false); })));
        stage.appendChild(h("p.pl-count", { role: "status" }, "You read " + ok + " of 8 doors correctly.")); stage.appendChild(h("ul.pl-checks", notes));
        var b = SS.btn(at < STOPS.length - 1 ? "Travel to " + STOPS[at + 1].y : "Come home", function () { at++; if (at < STOPS.length) { show(); stage.style.outline = "none"; stage.focus({ preventScroll: true }); stage.scrollIntoView({ block: "start" }); } else end(); }); stage.appendChild(h("p.pl-actions", b)); look(stage);
      }
      function end() {
        SS.clear(body); api.finish(Math.max(0, right - wrong), all, h("div",
          h("p", all + " doors changed on this trip. You caught " + right + " of them" + (wrong ? ", and moved " + wrong + " that hadn’t changed yet." : ".")),
          h("ul", h("li", "“We the People” meant fewer people in 1789 than it does now. The words stayed, and the meaning grew."), h("li", "An amendment does exactly what its words say. The 15th left out sex, and that cost 50 years."), h("li", "A right that isn’t enforced can be a door with a chain on it."), h("li", "None of it happened by itself. People marched, sued, wrote and voted."))), right - wrong >= all * 0.9 ? "You read the fine print of history." : "Some doors opened later than you’d think.", true);
      }
      api._x = { door: door, set: function (v) { v.forEach(function (x, i) { door[i] = x; }); }, check: check };
    },
    selftest: function (host, assert, api) {
      function run(f) { STOPS.forEach(function (S) { f(S); clickText(host, /^Step out/); clickText(host, /^Travel to|^Come home/); }); }
      run(function () {}); assert(host.querySelector(".pl-end") && SS.best("cn-vote") === 1, "changing nothing earns one star");
      clickText(host, /^Play again/); run(function () { api._x.set([2, 2, 2, 2, 2, 2, 2, 2]); }); assert(SS.best("cn-vote") < 3, "opening every door isn’t the answer");
      clickText(host, /^Play again/); run(function (S) { S.truth.forEach(function (t, i) { for (var k = 0; k < 3 && api._x.door[i] !== t[0]; k++) host.querySelectorAll("button.pl-item")[i].click(); }); }); assert(host.querySelector(".pl-end") && SS.best("cn-vote") === 3, "reading every door right earns three stars");
    }
  }));

  // ---------- 5. road trip ----------
  var PL = {
    H: { n: "Troop hall", x: 58, y: 300, lx: 58, ly: 332 },
    D: { n: "Old Depot", x: 128, y: 246, lx: 128, ly: 276, opt: "a", sign: "“On the National Register of Historic Places since 1978”", stay: 40, open: [600, 720], call: "Volunteers open the museum from 10 to 12 only. No booking needed.", shut: "The museum is dark. A card in the window says 10 to 12. You read the outside sign, but there’s nobody to teach you anything." },
    P: { n: "Pancake House", x: 196, y: 206, lx: 238, ly: 238, decoy: "“Historic since 1987!” says the sign, and the pancakes are excellent. But calling yourself historic doesn’t put you on the National Register.", sign: "“Historic since 1987!”", stay: 30, call: "“Are we on the National what? No, hon, but we do have blueberry.”" },
    C: { n: "State Capitol", x: 268, y: 172, lx: 290, ly: 204, opt: "b", sign: "Dome visible for miles", stay: 60, hours: [600, 660, 720, 780, 840, 900], book: true, call: "Group tours start every hour, on the hour, from 10 to 3, but only for groups that reserve. You reserve. Any hour works.", nobook: 780 },
    Y: { n: "City Hall", x: 204, y: 146, lx: 194, ly: 124, decoy: "A nice mayor and a nice tour. But City Hall belongs to the city. It isn’t a state capitol, and it isn’t a federal facility. (Save it for Citizenship in the Community.)", sign: "Mayor’s office, water bills, dog licenses", stay: 30, call: "“We’re the city government. Happy to show you around any time.”" },
    W: { n: "Weather Service", x: 330, y: 262, lx: 336, ly: 292, opt: "c", sign: "National Weather Service forecast office", stay: 60, hours: [780], book: true, call: "It’s part of a federal agency. Tours are by appointment only. You get the 1:00 slot.", nobook: -1, shut: "It’s a secure building, and nobody is expecting you. “Did you call ahead?” asks the voice on the speaker." },
    T: { n: "Fish hatchery", x: 418, y: 196, lx: 418, ly: 226, opt: "c", sign: "National Fish Hatchery, U.S. Fish and Wildlife Service", stay: 50, open: [540, 930], call: "Run by the U.S. Fish and Wildlife Service. Open 9 to 3:30, just walk in.", shut: "The gate closed at 3:30. Forty thousand trout are inside, laughing at you." },
    S: { n: "State nature center", x: 232, y: 70, lx: 214, ly: 48, decoy: "Great owls. But it’s run by the state, and this option needs a federal facility.", sign: "“Your state wildlife agency at work”", stay: 30, call: "“We’re the state agency, not the federal one. People mix us up all the time.”" },
    F: { n: "Fort Harlan", x: 84, y: 112, lx: 76, ly: 84, opt: "a", sign: "National Historic Landmark", stay: 75, hours: [630, 750, 870], call: "Guided tours at 10:30, 12:30 and 2:30. No booking.", shut: "The last tour left at 2:30." },
    M: { n: "Red Bluff", x: 424, y: 66, lx: 410, ly: 42, opt: "d", sign: "National monument", stay: 60, call: "“We’d love to see you! But if you’re doing the ‘choose a monument and research it’ option, you can do that from home. We’ll mail you a brochure.”" }
  };
  var ROAD = [["H", "D", 15, 12], ["D", "P", 20, 18], ["P", "C", 25, 22], ["C", "Y", 10, 5], ["C", "W", 20, 15], ["H", "W", 70, 58], ["W", "T", 30, 25], ["C", "T", 45, 38], ["C", "F", 60, 50], ["H", "F", 75, 60], ["C", "S", 30, 24], ["F", "S", 40, 32], ["C", "M", 85, 72], ["T", "M", 65, 55]];
  var ASK = {
    a: [["What happened here, and to whom?", 1], ["What is still the way it was, and what was rebuilt?", 1], ["Why was it put on the list?", 1], ["Is it haunted?", 0], ["What does the gift shop sell most?", 0], ["How many steps are there?", 0]],
    b: [["What’s special about the building itself?", 1], ["What work gets done here, and by whom?", 1], ["What big moments happened in these rooms?", 1], ["Where does the governor eat lunch?", 0], ["How much does the dome weigh?", 0], ["Has a movie been filmed here?", 0]],
    c: [["What do people here do all day? Can we see it?", 1], ["What does this office do for our area?", 1], ["How does it help the rest of the country?", 1], ["Who has the best parking spot?", 0], ["What’s the oldest thing in the building?", 0], ["Do you get free snacks?", 0]]
  };
  var OPTN = { a: "a landmark or National Register site", b: "a capitol tour", c: "a federal facility tour", d: "a national monument" };
  function clock(m) { var hh = Math.floor(m / 60), mm = Math.round(m % 60); return ((hh + 11) % 12 + 1) + ":" + (mm < 10 ? "0" : "") + mm; }
  var WAYS = (function () { var k = Object.keys(PL), D = {}; k.forEach(function (a) { D[a] = {}; k.forEach(function (b) { D[a][b] = a === b ? { t: 0, m: 0, p: [a] } : { t: 1e9, m: 1e9 }; }); }); ROAD.forEach(function (r) { D[r[0]][r[1]] = { t: r[2], m: r[3], p: [r[0], r[1]] }; D[r[1]][r[0]] = { t: r[2], m: r[3], p: [r[1], r[0]] }; }); k.forEach(function (x) { k.forEach(function (a) { k.forEach(function (b) { if (D[a][x].t + D[x][b].t < D[a][b].t) D[a][b] = { t: D[a][x].t + D[x][b].t, m: D[a][x].m + D[x][b].m, p: D[a][x].p.concat(D[x][b].p.slice(1)) }; }); }); }); return D; })();
  function mapArt(pos, trail, done) {
    var s = '<rect width="480" height="344" fill="#DDE8CF"/><path d="M0 0h480v30Q400 20 360 34T230 14 90 32 0 20z" fill="#B9CFA4"/><path d="M356 344Q344 300 372 250T452 160 480 120V344z" fill="#9CC4DE" opacity=".8"/>';
    ROAD.forEach(function (r) { var a = PL[r[0]], b = PL[r[1]]; s += '<path d="M' + a.x + " " + a.y + "L" + b.x + " " + b.y + '" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M' + a.x + " " + a.y + "L" + b.x + " " + b.y + '" stroke="#8A8F94" stroke-width="3" stroke-linecap="round"/>'; });
    for (var i = 1; i < trail.length; i++) s += '<path d="M' + PL[trail[i - 1]].x + " " + PL[trail[i - 1]].y + "L" + PL[trail[i]].x + " " + PL[trail[i]].y + '" stroke="#B4531A" stroke-width="5" stroke-dasharray="3 8" stroke-linecap="round"/>';
    Object.keys(PL).forEach(function (k) {
      var p = PL[k], w = p.n.length * 7.7 + 12;
      if (k === "C") s += capitol(p.x, p.y + 14, 0.5); else if (k === "M") s += '<path d="M' + (p.x - 28) + " " + (p.y + 12) + 'l8 -26h34l10 26z" fill="#C8693C" stroke="' + INK + '" stroke-width="2"/><path d="M' + (p.x - 24) + " " + (p.y - 2) + 'h44" stroke="#8C4F22" stroke-width="3"/>'; else if (k === "T") s += '<ellipse cx="' + p.x + '" cy="' + p.y + '" rx="17" ry="9" fill="#5B9BC8" stroke="' + INK + '" stroke-width="2"/><path d="M' + (p.x + 13) + " " + p.y + 'l13 -8v16z" fill="#5B9BC8" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (p.x - 9) + '" cy="' + (p.y - 2) + '" r="2" fill="' + INK + '"/>'; else if (k === "W") s += '<path d="M' + (p.x - 16) + " " + (p.y + 11) + 'v-15h32v15z" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + p.x + '" cy="' + (p.y - 13) + '" r="10" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; else if (k === "F") s += '<path d="M' + (p.x - 24) + " " + (p.y + 12) + "v-22h9v6h8v-6h14v6h8v-6h9v22z" + '" fill="#A9A28F" stroke="' + INK + '" stroke-width="2"/>'; else s += '<path d="M' + (p.x - 14) + " " + (p.y + 11) + "v-14l14 -12 14 12v14z" + '" fill="' + { H: GREEN, D: "#B4531A", P: GOLD, Y: "#E9E3D3", S: "#8AA97B" }[k] + '" stroke="' + INK + '" stroke-width="2"/>';
      s += '<rect x="' + (p.lx - w / 2) + '" y="' + (p.ly - 15) + '" width="' + w + '" height="20" rx="5" fill="#fff" opacity=".93"/>' + txt(p.lx, p.ly, p.n, 15);
      if (done[k]) s += tick(p.x + 22, p.y - 16, done[k] === 1, 9);
    });
    var v = PL[pos]; s += '<g transform="translate(' + (v.x - 24) + " " + (v.y - 22) + ')"><path d="M0 0h24l8 8v9H0z" fill="' + BLUE + '" stroke="#fff" stroke-width="2"/><path d="M20 3h4l5 5h-9z" fill="#DCEBF5"/><circle cx="7" cy="17" r="4" fill="' + INK + '" stroke="#fff"/><circle cx="24" cy="17" r="4" fill="' + INK + '" stroke="#fff"/></g>';
    return svg(480, 344, s);
  }
  SS.add("cn-trip", SS.custom({
    title: "Two out of four", kind: "Plan a day, then drive it",
    intro: "Requirement 7 says to do two of the four options. Your patrol has the troop van and one Friday: out at <strong>9:00</strong>, home by <strong>4:00</strong>, with enough fuel for <strong>180 miles</strong>. Finish two <strong>different</strong> options. Signs can fool you, and so can opening hours.",
    note: "This state, its hours and its roads are made up. The idea is real: call ahead, and find out who runs the place. No van? The same planning works for a bus, a bike or a walk.",
    mount: function (body, api) {
      var t = 540, fuel = 180, pos = "H", trail = ["H"], calls = 3, known = {}, booked = {}, done = {}, got = {}, waste = 0, holes = 0, gone = false, log = [], msg = "", begun = false;
      function stage(extra) {
        SS.clear(body);
        body.appendChild(h("div", { tabindex: "-1" }, SS.svg(mapArt(pos, trail, done)))); if (begun) look(body); begun = true;
        body.appendChild(h("div.pl-stat", { "aria-live": "polite" }, h("div", h("b", clock(t)), h("span", "on the clock")), h("div", h("b", String(fuel)), h("span", "miles of fuel")), h("div", h("b", Object.keys(got).length + " of 2"), h("span", "different options"))));
        if (msg) body.appendChild(h("div.pl-fb.info", { role: "status", html: msg }));
        if (extra) body.appendChild(extra);
      }
      function menu() {
        var calling = !gone;
        stage();
        if (calling) {
          body.appendChild(h("p.pl-story", { html: calls ? "It’s Thursday afternoon. You have time for <strong>" + calls + "</strong> more phone " + (calls === 1 ? "call" : "calls") + ". Who do you call?" : "No more time to call. Look at what you know, and plan your route." }));
          body.appendChild(h("div.pl-clues", Object.keys(PL).filter(function (k) { return k !== "H"; }).map(function (k) { return h("button.pl-chip" + (known[k] ? ".seen" : ""), { type: "button", "data-call": k, disabled: !calls || known[k], onclick: function () { call(k); } }, (known[k] ? "✓ " : "Call ") + PL[k].n); })));
          var kn = Object.keys(known); if (kn.length) body.appendChild(h("ul.pl-notes", kn.map(function (k) { return h("li", { html: "<strong>" + PL[k].n + ":</strong> " + PL[k].call }); })));
          body.appendChild(h("p.pl-actions", SS.btn("It’s Friday. Load the van", function () { gone = true; msg = ""; menu(); })));
          return;
        }
        body.appendChild(h("p.pl-story", pos === "H" && trail.length === 1 ? "Where to first? Tap a place." : "Where next?"));
        body.appendChild(h("div.pl-shelf", Object.keys(PL).filter(function (k) { return k !== pos; }).map(function (k) {
          var w = WAYS[pos][k], can = fuel >= w.m + WAYS[k].H.m || k === "H";
          return h("button.pl-item", { type: "button", "data-go": k, disabled: !can || (done[k] && k !== "H"), onclick: function () { go(k); } }, h("strong", k === "H" ? "Go home" : PL[k].n), PL[k].sign ? h("span", PL[k].sign) : null, known[k] && !PL[k].decoy ? h("span", "You called: " + { D: "open 10 to 12", C: "reserved, every hour from 10 to 3", W: "your slot is 1:00", T: "open 9 to 3:30", F: "tours 10:30, 12:30, 2:30", M: "research it from home" }[k]) : null, h("span.pl-cost", w.t + " min, " + w.m + " miles" + (can ? "" : ". Not enough fuel to get back")));
        })));
      }
      function call(k) { calls--; known[k] = true; booked[k] = true; msg = "<strong>" + PL[k].n + ":</strong> " + PL[k].call; menu(); }
      function go(k) {
        var w = WAYS[pos][k]; t += w.t; fuel -= w.m; trail = trail.concat(w.p.slice(1)); pos = k; var p = PL[k];
        if (k === "H") return end();
        if (p.decoy) { t += p.stay; waste++; done[k] = 2; log.push(p.n + ": didn’t count"); msg = "<strong>" + clock(t) + ".</strong> " + p.decoy; return menu(); }
        var start = t;
        if (p.open) { if (t < p.open[0]) start = p.open[0]; if (start > p.open[1] - 20) start = null; }
        if (p.hours) { if (p.book && !booked[k]) start = p.nobook > 0 && t <= p.nobook ? p.nobook : null; else { var nx = p.hours.filter(function (x) { return x >= t; })[0]; start = nx === undefined ? null : nx; } }
        if (start === null) { waste++; done[k] = 2; t += 10; log.push(p.n + ": closed to you"); msg = "<strong>" + p.n + ", " + clock(t) + ".</strong> " + (p.shut || (booked[k] ? "The last tour has gone." : "“Group tours need a reservation,” says the guard. “There was one public tour, at 1:00. You just missed it.”")); return menu(); }
        var wait = start - t; t = start + p.stay;
        ask(k, wait > 5 ? "You wait " + Math.round(wait) + " minutes for the doors to open. " : "");
      }
      function ask(k, pre) {
        var p = PL[k], picks = {}, n = 0, q = SS.shuffle(ASK[p.opt]);
        if (p.opt === "d") { done[k] = 1; got.d = k; msg = ""; return menu(); }
        msg = "<strong>" + p.n + ", " + clock(t) + ".</strong> " + pre + "The tour is ending, and the guide says, “Three questions, please.” Which three will help you explain this visit to your counselor?";
        var go2 = SS.btn("Ask these three", function () {
          var good = q.filter(function (x, i) { return picks[i] && x[1]; }).length, miss = 3 - good; t += miss * 15; holes += miss; done[k] = 1; var again = got[p.opt]; got[p.opt] = got[p.opt] || k; log.push(p.n + ": " + OPTN[p.opt]);
          msg = (miss ? "<strong>Fun answers, but " + (miss === 1 ? "one hole" : miss + " holes") + " in your notes.</strong> You go back in to ask what the requirement really wants, and it takes " + miss * 15 + " more minutes. " : "<strong>Good notes.</strong> ") + { a: "You can tell what you learned: what happened, what’s original, and why it matters.", b: "You can explain the building, its function and its history, all three parts.", c: "You can explain what you saw, what it does here, and how it serves the nation." }[p.opt] + (again ? " But you’ve already done this same option today, and requirement 7 wants two different ones." : "");
          menu();
        }); go2.disabled = true;
        stage(h("div", h("div.pl-choices", q.map(function (x, i) { var b = h("button.pl-choice", { type: "button", "data-g": x[1], "aria-pressed": "false", onclick: function () { if (!picks[i] && n >= 3) return; picks[i] = !picks[i]; n += picks[i] ? 1 : -1; b.setAttribute("aria-pressed", picks[i] ? "true" : "false"); b.classList.toggle("chosen", !!picks[i]); go2.disabled = n !== 3; } }, x[0]); return b; })), h("p.pl-actions", go2)));
      }
      function end() {
        var n = Object.keys(got).length, late = t > 960; SS.clear(body); body.appendChild(SS.svg(mapArt("H", trail, done)));
        var st = n >= 2 && !late && waste === 0 && holes < 2 ? 1 : n >= 2 && t <= 1020 ? 0.7 : 0.3;
        api.finish(st, 1, h("div", h("p", "Home at " + clock(t) + (late ? ", which is " + Math.round(t - 960) + " minutes late" : ", on time") + ", with " + fuel + " miles of fuel to spare. Options finished: " + (n ? Object.keys(got).map(function (k) { return OPTN[k]; }).join(" and ") : "none") + "."),
          waste ? h("p", waste + (waste === 1 ? " stop" : " stops") + " got you nothing. Who runs the place? Is it open? Does it take groups? One phone call answers all three.") : null,
          holes > 1 ? h("p", "Your notes had holes in them. Read the requirement in the van, and write your three questions before you go in.") : null,
          h("p", { html: n < 2 ? "Two landmarks are still one option. And don’t forget option (d): you can research a national monument from a library or your kitchen table, with no fuel at all." : "You could also mix one visit with option (d), a national monument you research from home. That’s the cheapest plan on the map." }),
          h("details.pl-log", h("summary", "Your day"), h("ul", log.map(function (l) { return h("li", l); })))), st === 1 ? "Two options, and home for dinner." : n >= 2 ? "Done, but the day got away from you." : "You’ll need another Friday.");
      }
      menu(); api._x = { state: function () { return { t: t, got: got, waste: waste }; } };
    },
    selftest: function (host, assert, api) {
      function call(k) { host.querySelector('[data-call="' + k + '"]').click(); }
      function go(k, bad) { var b = host.querySelector('[data-go="' + k + '"]'); if (!b || b.disabled) { assert(false, "can’t go to " + k); return; } b.click(); var q = [].slice.call(host.querySelectorAll("[data-g]")); if (q.length) { q.filter(function (x) { return x.getAttribute("data-g") === (bad ? "0" : "1"); }).slice(0, 3).forEach(function (x) { x.click(); }); clickText(host, /^Ask these/); } }
      function load() { clickText(host, /^It’s Friday/); }
      load(); ["P", "Y", "W", "H"].forEach(function (k) { go(k); }); assert(host.querySelector(".pl-end") && SS.best("cn-trip") === 1, "decoys and a closed door earn one star");
      clickText(host, /^Play again/); load(); ["D", "C", "H"].forEach(function (k) { go(k, true); }); assert(SS.best("cn-trip") < 3, "no phone calls and silly questions don’t earn three stars, got " + SS.best("cn-trip"));
      clickText(host, /^Play again/); call("C"); call("W"); load(); ["C", "W", "H"].forEach(function (k) { go(k); }); assert(host.querySelector(".pl-end") && SS.best("cn-trip") === 3, "a planned day earns three stars, got " + SS.best("cn-trip") + " at " + api._x.state().t);
    }
  }));

  // ---------- 6. is it protected? ----------
  function scene(kind) {
    var s = '<rect width="480" height="190" fill="#EFE9DA"/><path d="M0 160h480v30H0z" fill="#C9BFA6"/>', A = who(1), B = who(3), C = who(4), D = who(6), E = { s: SKIN[5], h: HAIR[2], c: TOP[0] };
    if (kind === "class" || kind === "pledge") {
      s += '<path d="M120 22h240v78H120z" fill="#2F6B50" stroke="#7A5A3B" stroke-width="6"/>';
      if (kind === "pledge") { s += '<path d="M46 20v120" stroke="#8A7B5C" stroke-width="5"/><path d="M48 24q22 -8 44 0v34q-22 8 -44 0z" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M48 32q22 -8 44 0M48 41q22 -8 44 0M48 50q22 -8 44 0" stroke="' + RED + '" stroke-width="4" fill="none"/><path d="M48 24q11 -4 20 -3v18q-10 0 -20 2z" fill="' + BLUE + '"/>'; s += person(190, 160, 1.1, A, null, "-2 -36") + person(304, 160, 1.1, E, null, "-2 -36") + person(246, 172, 1, B).replace(/L-6 -3/, "L-12 -20").replace(/L6 -3/, "L14 -20") + '<path d="M222 152h52v8h-52z" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/>'; }
      else { s += txt(240, 58, "Homework: chapter 5", 17, "middle", "#fff") + person(150, 162, 1.15, A) + person(240, 162, 1.15, B) + person(330, 162, 1.15, E); [150, 240, 330].forEach(function (x, i) { s += '<path d="M' + (x - 36) + ' 134h72v9h-72z" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/>'; if (i === 1) s += '<path d="M' + (x - 21) + ' 116l11 5" stroke="' + INK + '" stroke-width="9"/>' + '<path d="M266 85l-38 30" stroke="' + GOLD + '" stroke-width="3" fill="none"/>' + txt(286, 80, "armband", 15, "middle", "#fff"); }); }
    } else if (kind === "court") s += '<path d="M160 24h160v14H160z" fill="#7A5A3B"/>' + person(240, 104, 1.05, { s: SKIN[3], h: HAIR[4], c: "#1B1F1D" }) + '<path d="M150 78h180v44H150z" fill="#8A5A3B" stroke="' + INK + '" stroke-width="3"/>' + person(110, 172, 1.2, who(0), null, null, 1) + '<path d="M60 140h130v10H60z" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M150 118h30v22h-30z" fill="none" stroke="#7D8FA3" stroke-width="2.500" stroke-dasharray="5 4"/>' + txt(165, 135, "?", 18) + person(378, 172, 1.2, C) + '<path d="M320 140h130v10H320z" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/>';
    else if (kind === "police") s += '<path d="M150 118h180v11H150z" fill="#7D8FA3" stroke="' + INK + '" stroke-width="2"/><path d="M166 129v32M314 129v32" stroke="#59646C" stroke-width="6"/>' + person(104, 166, 1.2, D, null, null, 1) + person(376, 166, 1.2, { s: SKIN[1], h: HAIR[2], c: BLUE }) + '<circle cx="386" cy="124" r="5" fill="' + GOLD + '" stroke="' + INK + '"/><rect x="224" y="92" width="34" height="26" rx="4" fill="#1B1F1D"/><circle cx="234" cy="101" r="3.500" fill="' + RED + '"/>' + txt(241, 84, "recording", 14) + '<path d="M204 16h72" stroke="#F2B632" stroke-width="8" stroke-linecap="round"/>';
    else if (kind === "bag") s += '<path d="M60 26h110v134H60z" fill="#9FC1DC" stroke="' + INK + '" stroke-width="3"/><path d="M96 26v134M133 26v134" stroke="' + INK + '" stroke-width="2"/>' + person(222, 164, 1.2, B, null, null, 1) + person(394, 164, 1.2, C, "-26 -36") + '<path d="M276 132h70v11h-70z" fill="#A97F54" stroke="' + INK + '" stroke-width="2"/><path d="M286 143v20M336 143v20" stroke="#5E3F28" stroke-width="6"/><path d="M290 132v-28q0 -12 12 -12h18q12 0 12 12v28z" fill="#B4531A" stroke="' + INK + '" stroke-width="2.500"/><path d="M296 118h30v14h-30zM304 92q0 -9 7 -9t7 9" fill="none" stroke="' + INK + '" stroke-width="2.500"/>';
    else s += '<rect x="176" y="14" width="128" height="166" rx="14" fill="#1B1F1D"/><rect x="184" y="26" width="112" height="142" rx="5" fill="#fff"/><circle cx="202" cy="44" r="9" fill="#5B3A8E"/><path d="M218 40h62M218 50h40" stroke="#7D8FA3" stroke-width="5"/><path d="M194 66h92v44h-92z" fill="#E6EEF7" stroke="#7D8FA3" stroke-width="2" stroke-dasharray="6 4"/>' + txt(240, 94, "Removed", 17, "middle", RED) + '<path d="M194 124h92M194 138h70M194 152h84" stroke="#C9D6E4" stroke-width="6"/>' + person(96, 166, 1.2, { s: SKIN[2], h: HAIR[2], c: TOP[2] }, null, null, 1) + txt(392, 80, "Pixit", 24, "middle", BLUE) + txt(392, 102, "photo app", 15);
    return svg(480, 190, s);
  }
  SS.add("cn-rights", SS.detect({
    title: "Is it protected?", kind: "Investigate the case",
    intro: "Six people say, “That’s my constitutional right.” Small details decide who is right. You can ask only three questions in each case, so ask the ones that a judge would ask.",
    verb: "Ask", cases: [
      { name: "1. The black armband", art: scene("class"), checks: 3, story: "Ayo wears a plain black armband to class to protest a war. The principal says, “Take it off or go home.” Ayo says it’s free speech.",
        clues: [{ t: "Did it disrupt class or school?", say: "No. A few students talked about it in the hallway. Lessons went on.", key: true }, { t: "Is this a public school?", say: "Yes, it’s run by the city.", key: true }, { t: "Does the school ban all buttons and badges?", say: "No. Other students wear campaign buttons, and nobody minds.", key: true }, { t: "Is Ayo right about the war?", say: "People disagree. A judge wouldn’t decide this part." }, { t: "Does Ayo get good grades?", say: "Mostly A’s and B’s." }, { t: "Did Ayo’s parents agree?", say: "Yes, they knew about it." }],
        stages: [{ ask: "Is the armband protected?", answers: [{ t: "Yes. It’s quiet speech, and it didn’t disrupt the school", ok: true, why: "The Supreme Court said this in 1969, 7 to 2, in <em>Tinker v. Des Moines</em>. Students don’t “shed their constitutional rights” at the schoolhouse gate." }, { t: "No. The principal is in charge of what happens at school", why: "Partly true, and that’s why it’s tempting. But a public school is part of the government, so it needs more than “I don’t like it.”" }, { t: "No. Wearing something isn’t the same as speaking", why: "The Court treated the armbands as a form of speech. You can say something without making a sound." }] },
          { ask: "Which one change could flip the answer?", answers: [{ t: "Students marched through class shouting, and lessons stopped", ok: true, why: "Right. A school may stop speech that substantially disrupts schoolwork or invades the rights of others." }, { t: "Most of the class disagreed with the armband", why: "Unpopular opinions are the ones that need protection most. Disagreeing isn’t disrupting." }, { t: "The armband was red instead of black", why: "The color might change the message, but not the rule." }] }] },
      { name: "2. The empty spot in the Pledge", art: scene("pledge"), checks: 3, story: "Every morning, the class stands for the Pledge of Allegiance. Mei sits quietly and doesn’t say it. The teacher writes Mei up for being disrespectful.",
        clues: [{ t: "Is it a public school?", say: "Yes.", key: true }, { t: "Did Mei stop others from saying it?", say: "No. Mei sat still and said nothing.", key: true }, { t: "What was the punishment for?", say: "Only for not standing and not speaking.", key: true }, { t: "Why won’t Mei say it?", say: "“That’s between me and my conscience.” Mei doesn’t have to give a reason." }, { t: "Do most students say it?", say: "All of them, except Mei." }, { t: "Is it a school rule?", say: "Yes, it’s in the handbook. But a school rule can’t beat the Constitution." }],
        stages: [{ ask: "Can the school punish Mei?", answers: [{ t: "No. The government can’t force anyone to declare a belief", ok: true, why: "In 1943, in the middle of a world war, the Supreme Court ruled 6 to 3 in <em>West Virginia v. Barnette</em> that public schools can’t make students salute the flag." }, { t: "Yes. It’s written in the school handbook", why: "The Constitution is higher than any handbook. That’s what “supreme Law of the Land” means." }, { t: "Yes, unless Mei can name a religious reason", why: "The students in the real case had one, but the Court based its ruling on free speech, which covers everybody." }] },
          { ask: "Your troop says the Pledge at meetings. What’s a fair way to use this idea?", answers: [{ t: "Say it with meaning, and don’t mock someone who quietly doesn’t", ok: true, why: "You can love the flag and protect a neighbor’s right to stay silent. The justices who ruled this way were defending what the flag stands for." }, { t: "Tell the quiet one that they don’t belong here", why: "The First Amendment limits the government, so it isn’t a court case. But a Scout is friendly, courteous and kind." }, { t: "Stop saying the Pledge, so nobody feels left out", why: "The case protects those who say it, too. Nobody has to stop." }] }] },
      { name: "3. Alone at the defense table", art: scene("court"), checks: 3, story: "Clarence is charged with breaking into a pool hall, a felony. With no money to pay a lawyer, Clarence asks the judge to appoint one. The judge says no, and Clarence has to run the defense alone.",
        clues: [{ t: "How serious is the charge?", say: "A felony. Clarence could go to prison for five years.", key: true }, { t: "Can Clarence really not pay?", say: "Really. There’s no money for one.", key: true }, { t: "Is it a criminal case, or a lawsuit about money?", say: "Criminal. The state is on the other side, with a trained prosecutor.", key: true }, { t: "Does Clarence look guilty?", say: "That’s for a jury to decide, after a fair trial." }, { t: "Has Clarence read some law books?", say: "A few. The prosecutor has read hundreds." }, { t: "Is the judge a kind person?", say: "Very polite. It doesn’t matter." }],
        stages: [{ ask: "Was the judge right to say no?", answers: [{ t: "No. The state must provide a lawyer in a case like this", ok: true, why: "In 1963, every justice agreed, in <em>Gideon v. Wainwright</em>. Clarence Earl Gideon had sent the Court a handwritten petition from prison. At a new trial, with a lawyer, the jury said “not guilty.”" }, { t: "Yes. You have a right to a lawyer, if you can pay for one", why: "Before 1963, many states worked that way. The Court said that a fair trial can’t depend on your bank account." }, { t: "Yes. The Sixth Amendment is only about federal courts", why: "That used to be the rule. The 14th Amendment is what carried this right to the states." }] },
          { ask: "Which one change could flip the answer?", answers: [{ t: "A neighbor was suing Clarence over a broken fence", ok: true, why: "Right. The Sixth Amendment covers criminal cases. In most lawsuits between people, nobody has to give you a lawyer." }, { t: "Clarence had been in trouble before", why: "A record doesn’t cancel your rights. The next trial has to be fair, too." }, { t: "The evidence against Clarence looked very strong", why: "A lawyer’s job is to test the evidence. Strong evidence isn’t a verdict." }] }] },
      { name: "4. Two hours in a small room", art: scene("police"), checks: 3, story: "Police arrest Teo and ask questions for two hours. Teo confesses. In court, Teo’s lawyer says the confession can’t be used.",
        clues: [{ t: "Was Teo free to leave?", say: "No. Teo was under arrest, and the door was locked.", key: true }, { t: "Did anyone say, “You have the right to remain silent”?", say: "No. Not before the questions, and not after.", key: true }, { t: "Were police asking, or did Teo just start talking?", say: "They asked, over and over.", key: true }, { t: "Did Teo do it?", say: "Maybe. It isn’t the question the judge has today." }, { t: "Were the police rude?", say: "No. They brought Teo a sandwich." }, { t: "Did Teo sign the confession?", say: "Yes, on every page. It said nothing about knowing any rights." }],
        stages: [{ ask: "Can the prosecutor use the confession to prove the case?", answers: [{ t: "No. In custody, you have to be told your rights before questions", ok: true, why: "That’s <em>Miranda v. Arizona</em>, 1966, decided 5 to 4. You must hear that you can stay silent, that what you say can be used against you, and that you can have a lawyer, even if you can’t pay." }, { t: "Yes. Teo signed it, and nobody threatened anyone", why: "A signature doesn’t show that Teo knew there was a choice. The warnings come first." }, { t: "No, and the whole case has to be thrown out", why: "Half right. The confession is out, but other evidence can still be used." }] },
          { ask: "Which one change could flip the answer?", answers: [{ t: "Teo walked in, free to go, and blurted it out before any question", ok: true, why: "Right. The warnings are needed when someone is both <strong>in custody</strong> and <strong>being questioned</strong>." }, { t: "The crime was a very serious one", why: "The Fifth Amendment has no exception for terrible crimes." }, { t: "Teo seemed like a smart person who knew the rules", why: "The Court wanted a clear rule, not a guess about what each person knows." }] }] },
      { name: "5. The backpack", art: scene("bag"), checks: 3, story: "A vice principal opens Sam’s backpack and searches it. Sam says, “You need a warrant! Fourth Amendment!”",
        clues: [{ t: "Why this backpack?", say: "A teacher had just seen Sam put a vape pen in it, in the restroom.", key: true }, { t: "Who did the search?", say: "The vice principal of a public school. No police.", key: true }, { t: "How far did the search go?", say: "The one bag, the pocket where the pen went.", key: true }, { t: "Was something found?", say: "Yes. But a search isn’t made legal by what turns up." }, { t: "Did Sam say yes?", say: "No. Sam said no, loudly." }, { t: "What brand is the backpack?", say: "Blue, with a carabiner. No help." }],
        stages: [{ ask: "Was the search legal?", answers: [{ t: "Yes. A school needs a good reason, but not a warrant", ok: true, why: "In <em>New Jersey v. T.L.O.</em> (1985), the Court said that the Fourth Amendment does apply in public schools, but “reasonable” is enough. Here there was a real reason, and the search stayed small." }, { t: "No. Nobody may search you without a warrant from a judge", why: "That’s the general idea for police and your home, but it has exceptions, and public school is one." }, { t: "Yes. Students have no Fourth Amendment rights at school", why: "They do. The Court said so in the same case. They’re just easier to outweigh at school." }] },
          { ask: "Which one change could flip the answer?", answers: [{ t: "There was no reason at all, just a hunch that Sam is trouble", ok: true, why: "Right. A hunch isn’t a reasonable ground. A search has to be fair at the start, and stay fair in how far it goes." }, { t: "The bag turned out to hold only gym socks", why: "If the reason was good, finding nothing doesn’t make the search illegal, just as finding something doesn’t make it legal." }, { t: "Sam was 18 instead of 15", why: "Age isn’t what matters here. The place and the reason are." }] }] },
      { name: "6. The post that vanished", art: scene("app"), checks: 3, story: "Zuri posts a rant about the new park rules on Pixit, a photo app. Pixit takes it down. Zuri: “That’s censorship! First Amendment!”",
        clues: [{ t: "Who took the post down?", say: "Pixit, a private company, on its own.", key: true }, { t: "Did any government office ask for that?", say: "No. No official had even seen it.", key: true }, { t: "What do Pixit’s own rules say?", say: "“We remove posts with insults.” Zuri agreed to them when joining.", key: true }, { t: "Was Zuri right about the park?", say: "Good points, bad spelling. It doesn’t change the answer." }, { t: "How many followers does Zuri have?", say: "Eleven." }, { t: "Have other apps left it up?", say: "Yes, one did. Every company sets its own rules." }],
        stages: [{ ask: "Did Pixit break the First Amendment?", answers: [{ t: "No. The First Amendment limits the government, not a private app", ok: true, why: "Look at its first word: “<strong>Congress</strong> shall make no law…” You may still think that Pixit was unfair, and you can say so, or use another app." }, { t: "Yes. Free speech means that nobody can take down your words", why: "This is the most common mistake about the Bill of Rights. It protects you from the government, not from a company, a club or a friend." }, { t: "Yes, because so many people use the app", why: "People do argue about how big companies should treat speech, and about new laws for them. But a company doesn’t become the government by being popular." }] },
          { ask: "Which one change could flip the answer?", answers: [{ t: "The mayor deletes only the critical comments from the city’s official page", ok: true, why: "Now it could be the government choosing which opinions are allowed. In 2024, the Supreme Court said to ask two things: did the official have the power to speak for the government on this, and was the official using it?" }, { t: "Pixit took down a post that praised the park", why: "Still a private company. It could take down praise, too." }, { t: "Zuri’s post had gotten a million likes", why: "Popularity doesn’t change who is allowed to remove it." }] }] }
    ]
  }));

  // ---------- 7. read the room ----------
  function stageArt(o) {
    var s = '<rect width="480" height="180" fill="' + o.sky + '"/>', i;
    s += o.back || ""; s += '<path d="M170 128h140v52H170z" fill="#A97F54" stroke="' + INK + '" stroke-width="3"/>' + person(240, 128, 1.1, o.who, "-22 -40", "20 -52") + '<path d="M222 100h36v28h-36z" fill="#7A5A3B" stroke="' + INK + '" stroke-width="2.500"/>';
    for (i = 0; i < 13; i++) { var x = 14 + i * 38, y = 164 + (i % 2) * 8; if (x > 150 && x < 326) y += 12; s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + HAIR[(i * 3) % 5] + '"/><path d="M' + (x - 17) + " 190q17 -20 34 0" + '" fill="' + TOP[(i * 2) % 7] + '"/>'; }
    return svg(480, 180, s + '<rect x="8" y="8" width="' + (o.t.length * 8.6 + 16) + '" height="26" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.500"/>' + txt(16, 26, o.t, 16, "start"));
  }
  SS.add("cn-speech", SS.detect({
    title: "Read the room", kind: "Speech detective",
    intro: "A famous line can fool you if you don’t know who said it, to whom, and what had just happened. You get one line from each speech, and time for three checks. Then say what the speaker meant.",
    cases: [
      { name: "“You may rejoice, I must mourn.”", art: stageArt({ sky: "#DCEBF5", t: "Rochester, New York, 1852", who: { s: SKIN[2], h: HAIR[2], c: "#1B1F1D", t: "coils" }, back: '<path d="M352 60h110v90H352z" fill="#C9BFA6" stroke="' + INK + '" stroke-width="2"/><path d="M370 80h16v26h-16zM398 80h16v26h-16zM426 80h16v26h-16z" fill="#9FC1DC"/>' }), checks: 3,
        story: "It’s a Fourth of July celebration, and the speaker has just told a friendly crowd that the holiday is theirs, not the speaker’s own.",
        clues: [{ t: "Who is speaking?", say: "Frederick Douglass, who escaped from slavery in 1838 and became one of the best-known speakers in the country.", key: true }, { t: "What had just happened?", say: "The Fugitive Slave Act of 1850. Even in free states, people had to help return those who had escaped.", key: true }, { t: "How does the speech end?", say: "“I do not despair of this country.” Douglass also calls the Constitution a “GLORIOUS LIBERTY DOCUMENT.”", key: true }, { t: "What does a short video about it say?", say: "“Douglass HATES the Fourth of July!” It has two million views and quotes one sentence." }, { t: "What was the weather like?", say: "The page you found doesn’t say." }, { t: "Who invited the speaker?", say: "An antislavery society in Rochester. These were friends of the cause." }],
        stages: [{ ask: "What did Douglass want these listeners to face?", answers: [{ t: "A country that celebrates freedom is holding millions of people in slavery", ok: true, why: "It was the gap between the promise and the practice. Even friends of the cause can get comfortable, and Douglass didn’t let them." }, { t: "The holiday is a mistake, and people should stop celebrating it", why: "Read more than one line. Douglass praises the signers for courage, and wants everyone to be able to share the day." }, { t: "The Constitution protects slavery, so it should be thrown out", why: "Some abolitionists said exactly that. In this speech, Douglass argues the opposite." }] },
          { ask: "A friend says, “So Douglass had given up on America.” What’s the best answer?", answers: [{ t: "The ending: “I do not despair of this country”", ok: true, why: "Going back to the speaker’s own words beats any summary. Always read the last paragraph." }, { t: "Douglass agreed to speak, so it can’t have been that bad", why: "Showing up proves very little. Critics give speeches, too." }, { t: "The crowd clapped loudly at the end", why: "That tells you about the crowd, not about the speaker." }] }] },
      { name: "“Four score and seven years ago”", art: stageArt({ sky: "#E3DCCB", t: "Gettysburg, Pennsylvania, 1863", who: { s: SKIN[0], h: HAIR[2], c: "#1B1F1D", t: "short" }, back: [360, 396, 432].map(function (x) { return '<path d="M' + x + " 140v-28q11 -14 22 0v28z" + '" fill="#F7F5EF" stroke="' + INK + '" stroke-width="2"/>'; }).join("") + '<path d="M0 140h480" stroke="#8AA97B" stroke-width="10"/>' }), checks: 3,
        story: "“…our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.”",
        clues: [{ t: "Do the math on the date", say: "A score is 20. Four score and seven is 87. 1863 minus 87 is 1776.", key: true }, { t: "Where were they standing?", say: "At a new cemetery, four and a half months after a battle with more than 51,000 killed, wounded, captured or missing.", key: true }, { t: "What had President Lincoln done that January?", say: "Signed the Emancipation Proclamation. It declared enslaved people free in the states that were in rebellion.", key: true }, { t: "Who else spoke that day?", say: "Edward Everett, for about two hours. President Lincoln took about two minutes." }, { t: "How many copies are left?", say: "Five in President Lincoln’s own handwriting, with small differences between them." }, { t: "What did people wear?", say: "Black, mostly. It was November." }],
        stages: [{ ask: "Why count back to 1776, and not to the Constitution in 1787?", answers: [{ t: "To begin the nation with the promise that all are created equal", ok: true, why: "The Constitution of 1787 had made deals with slavery. The Declaration had made a promise. President Lincoln told the country which one to live up to." }, { t: "Because the Constitution wasn’t in force yet in 1787", why: "True, it took effect later. But that isn’t why. Look at the words right after the date." }, { t: "Because the war had started in 1776", why: "A different war. The Civil War began in 1861." }] },
          { ask: "What did President Lincoln ask the living to do?", answers: [{ t: "Finish the work, so that government by the people doesn’t die out", ok: true, why: "“…that government of the people, by the people, for the people, shall not perish from the earth.” The dead had done their part." }, { t: "Make peace at once, so that nobody else has to die", why: "Many people did want that in 1863. But the speech asks for the opposite: “the unfinished work.”" }, { t: "Remember this speech for as long as the nation lasts", why: "The speech says that the world will “little note, nor long remember” it. That part turned out to be wrong." }] }] },
      { name: "“Four essential human freedoms”", art: stageArt({ sky: "#CBD8E3", t: "The U.S. Capitol, January 1941", who: { s: SKIN[0], h: HAIR[4], c: BLUE, t: "short" }, back: '<g opacity=".9">' + capitol(396, 140, 1.1) + "</g>" }), checks: 3,
        story: "“In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms.” The four: freedom of speech, freedom of worship, freedom from want, freedom from fear.",
        clues: [{ t: "Was the United States at war?", say: "Not yet. Pearl Harbor was 11 months away, and many Americans wanted to stay out.", key: true }, { t: "What was happening in Europe?", say: "Germany had taken France and most of its neighbors. London was being bombed.", key: true }, { t: "What was President Franklin Roosevelt asking Congress for?", say: "Weapons and supplies for countries that were fighting back. Congress passed the Lend-Lease Act two months later.", key: true }, { t: "Are the four freedoms in the Constitution?", say: "Speech and religion are, in the First Amendment. The other two aren’t." }, { t: "Did anyone paint them?", say: "Yes. Four famous magazine paintings came out in 1943." }, { t: "What kind of speech was it?", say: "The yearly message to Congress, now called the State of the Union." }],
        stages: [{ ask: "What was the President trying to convince people of?", answers: [{ t: "Helping others defend freedom is our business, even at peace", ok: true, why: "The country was divided. The four freedoms gave people a reason that was bigger than one country’s borders." }, { t: "Congress should declare war on Germany right away", why: "It didn’t ask for war. It asked for supplies for those who were already fighting." }, { t: "The Constitution needs four new amendments", why: "They were goals for the world, not new laws." }] },
          { ask: "Which is the best evidence that the speech mattered later?", answers: [{ t: "The Universal Declaration of Human Rights (1948) uses the four freedoms", ok: true, why: "Its opening speaks of “freedom of speech and belief and freedom from fear and want.” Eleanor Roosevelt led the group that wrote it." }, { t: "It’s on many lists of the best speeches ever given", why: "Lists tell you that people like it. Look for something that it changed." }, { t: "Millions of people listened to it on the radio", why: "That shows that it was heard, not that it mattered later." }] }] },
      { name: "“Fear, Ignorance, Bigotry, and Smear”", art: stageArt({ sky: "#E9E3D3", t: "The U.S. Senate, June 1950", who: { s: SKIN[0], h: HAIR[4], c: "#5B3A8E", t: "curls" }, back: '<path d="M340 40h120v14H340zM350 54v90M374 54v90M426 54v90M450 54v90" stroke="#C9BFA6" stroke-width="10" fill="#C9BFA6"/>' }), checks: 3,
        story: "Senator Margaret Chase Smith of Maine, a Republican, said that these four were no way for the Republican Party to win.",
        clues: [{ t: "What was going on that year?", say: "Senator Joseph McCarthy was saying that Communists were hiding in the State Department. It was never proved.", key: true }, { t: "Which party was Senator McCarthy in?", say: "Republican, the same party as Senator Smith.", key: true }, { t: "Who else was criticized in the speech?", say: "The Democrats, too. The Senator wanted to beat them with “proved cases,” and not with “unproved charges.”", key: true }, { t: "How long was the speech?", say: "About 15 minutes." }, { t: "What did a fan letter say?", say: "“Bravo!” Letters in favor ran about 8 to 1." }, { t: "Did it stop Senator McCarthy?", say: "Not right away. The Senate censured him in 1954, four years later." }],
        stages: [{ ask: "What difficulty was Senator Smith talking about?", answers: [{ t: "People were being accused without proof, and others were afraid to speak", ok: true, why: "The speech, called the Declaration of Conscience, defends the right to criticize, to hold unpopular beliefs, to protest and to think independently." }, { t: "Communism wasn’t a real danger, and people should relax", why: "The speech says the opposite. The Senator took the threat seriously and disliked the methods." }, { t: "The other party was the only one to blame", why: "It was aimed first at the speaker’s own party. That’s what made it unusual." }] },
          { ask: "Why did it take courage to give this speech?", answers: [{ t: "It called out a powerful senator from the speaker’s own party", ok: true, why: "Six other Republican senators signed the statement. Senator McCarthy mocked them all as “Snow White and the Six Dwarfs.”" }, { t: "Senators weren’t allowed to disagree in public", why: "They were, and they do it every day. The rules weren’t the problem. The pressure was." }, { t: "It was the first speech ever given on television", why: "It wasn’t. The risk was political." }] }] }
    ]
  }));

  // ---------- 8. news desk ----------
  function phone(o) {
    var s = '<rect width="480" height="210" fill="#E6EEF7"/><rect x="62" y="8" width="356" height="194" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M62 42v-22q0 -12 12 -12h332q12 0 12 12v22z" fill="' + o.bar + '"/>' + txt(78, 32, o.site, 17, "start", "#fff");
    o.head.forEach(function (l, i) { s += txt(78, 70 + i * 24, l, 20, "start"); });
    var y = 78 + o.head.length * 24 - 10; s += txt(78, y + 8, o.by, 14, "start", "#5A655F", 600);
    return svg(480, 210, s + o.pic(y + 18));
  }
  SS.add("cn-news", SS.detect({
    title: "Sunday night news desk", kind: "Check it before it goes in your log",
    intro: "Tomorrow you start your five days of news. Your cousin has sent you four “great stories.” For each one, you have time for three checks. Which stories belong in your log, and as what?",
    note: "The stories and the news outlets are invented.",
    cases: [
      { name: "1. The map ban", checks: 3, art: phone({ bar: RED, site: "Nation-Alert-24", head: ["BREAKING: Congress BANS", "paper maps in all parks!!!"], by: "2 hours ago, 88,000 shares", pic: function (y) { return '<path d="M78 ' + y + "h320v" + (192 - y) + 'h-320z" fill="#DDE8CF"/><path d="M200 ' + (y + 8) + "l30 6 30 -6 30 6v46l-30 -6 -30 6 -30 -6z" + '" fill="#FFFBEF" stroke="' + INK + '" stroke-width="2"/><path d="M196 ' + (y + 4) + "l100 56M296 " + (y + 4) + 'l-100 56" stroke="' + RED + '" stroke-width="7"/>'; } }), story: "It looks important, and it makes you angry. That’s two reasons to slow down.",
        clues: [{ t: "Open a new tab and look up the outlet", say: "Two library guides list Nation-Alert-24 as a site that makes stories up for ad money.", key: true }, { t: "See if any other newsroom has the story", say: "Nothing. If Congress really did this, dozens of reporters would have it.", key: true }, { t: "Search for the bill on congress.gov", say: "No such bill. There’s one about scanning old park maps so that more people can use them.", key: true }, { t: "Read the comments", say: "“Unbelievable!!” “I knew it!!” Not one of them has read a bill." }, { t: "Look at how professional the site looks", say: "Very slick: logo, weather, stock prices. Anyone can buy that look for a few dollars." }, { t: "Read the site’s “About us” page", say: "“The nation’s most trusted source.” It would say that, wouldn’t it?" }],
        stages: [{ ask: "What do you do with it?", answers: [{ t: "Leave it out, and tell your cousin what you found", ok: true, why: "You left the page to find out about the page. Fact-checkers call that lateral reading, and it often takes less than a minute." }, { t: "Put it in the log with “not sure if true” next to it", why: "A log of news needs news. If three checks fail, it isn’t a story. It’s a rumor." }, { t: "Share it now and check later, because it’s urgent", why: "That’s how it got 88,000 shares. Urgent is exactly what it’s built to feel like." }] }] },
      { name: "2. “A terrible idea”", checks: 3, art: phone({ bar: BLUE, site: "The Lakeland Courier", head: ["The new park fee is", "a terrible idea"], by: "Opinion, by Dana Whitlock, columnist", pic: function (y) { return person(120, y + 64, 0.95, who(4)) + '<path d="M170 ' + (y + 12) + "h220M170 " + (y + 28) + "h200M170 " + (y + 44) + 'h214" stroke="#B8C4D0" stroke-width="7" stroke-linecap="round"/>'; } }), story: "A real newspaper, a real writer, strong words.",
        clues: [{ t: "Look for a label", say: "Small letters above the headline say “Opinion.”", key: true }, { t: "Look for what the other side says", say: "One line: “Some people claim the fee would fix the trails.” Nobody who supports it is quoted.", key: true }, { t: "Check one of the facts in it", say: "“Visits rose 12 percent last year.” The park service’s own table says 12 percent. That fact is good.", key: true }, { t: "Decide whether you agree", say: "You do, mostly. That doesn’t change what kind of writing it is." }, { t: "Look up the paper", say: "Printed since 1891, with a corrections page and a list of staff." }, { t: "Count the exclamation points", say: "None. Opinions can be calm." }],
        stages: [{ ask: "What is this?", answers: [{ t: "Opinion that uses facts to argue for one side", ok: true, why: "Good opinion writing is honest about being opinion, and gets its facts right. This does both." }, { t: "News, because a real newspaper printed it", why: "Newspapers print news, opinion, ads, puzzles and comics. Read the label, not only the name at the top." }, { t: "Fake news, because it takes a side", why: "Taking a side isn’t lying. Calling every opinion “fake” makes it harder to spot the real fakes." }] },
          { ask: "Can you use it for your five days?", answers: [{ t: "Yes, next to a news report on the same issue, labeled as opinion", ok: true, why: "The requirement is about the main news stories. An opinion can show you what people argue about, once you know what happened." }, { t: "Yes, by itself. It has facts in it", why: "It has the facts that help one side. What did it leave out?" }, { t: "No. Throw it away, because opinions are useless", why: "Knowing what people think, and why, is part of understanding an issue." }] }] },
      { name: "3. Five reasons families love it", checks: 3, art: phone({ bar: "#1F6B45", site: "Metro Daily News", head: ["5 reasons families love", "solar camping tents"], by: "Presented by SunHut", pic: function (y) { return '<path d="M78 ' + y + "h320v" + (192 - y) + 'h-320z" fill="#DCEBF5"/><path d="M170 ' + (y + 66) + "l68 -58 68 58z" + '" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/><path d="M238 ' + (y + 8) + "v58" + '" stroke="' + INK + '" stroke-width="2"/><circle cx="352" cy="' + (y + 22) + '" r="13" fill="#F2B632"/>'; } }), story: "It’s on a major news site, in the same type as the news stories. It’s fun to read.",
        clues: [{ t: "Read the line under the headline", say: "“Presented by SunHut.” In smaller print at the bottom: “Paid content. Our newsroom was not involved.”", key: true }, { t: "Find out who SunHut is", say: "They sell solar camping tents.", key: true }, { t: "Look for anything bad about the tents", say: "Not one word. All five reasons end with a “Shop now” button.", key: true }, { t: "Check whether the news site is real", say: "It is. It has won prizes for its reporting." }, { t: "Look at the photos", say: "Beautiful. Everyone is smiling, and nobody has a mosquito bite." }, { t: "Read reader reviews of the tents", say: "Mixed. Good question, but not the one you need answered." }],
        stages: [{ ask: "What is this, and does it go in the log?", answers: [{ t: "An ad dressed up as an article. Leave it out", ok: true, why: "Who paid, and what do they want you to do? Those two questions catch almost every ad in disguise." }, { t: "News, because the site is a trusted one", why: "The site is real, and it even told you the truth, in small print. Somebody else paid for this page." }, { t: "Opinion, because it says “love”", why: "An opinion writer picks a side because they believe it. This writer was paid by the seller." }] }] },
      { name: "4. Two numbers", checks: 3, art: phone({ bar: "#17406B", site: "Two alerts, one storm", head: ["“2 million without power”", "“1.4 million without power”"], by: "Two well-known news services", pic: function (y) { return '<path d="M78 ' + y + "h320v" + (192 - y) + 'h-320z" fill="#59646C"/><path d="M110 ' + (y + 66) + "v-50M360 " + (y + 66) + "v-50M90 " + (y + 22) + "h40M340 " + (y + 22) + 'h40" stroke="#E9E3D3" stroke-width="6"/><path d="M130 ' + (y + 22) + "q50 34 80 20M260 " + (y + 44) + "q40 6 80 -22" + '" stroke="#E9E3D3" stroke-width="3" fill="none"/><path d="M246 ' + (y + 4) + "l-20 30h16l-8 28 28 -38h-17l11 -20z" + '" fill="' + GOLD + '"/>'; } }), story: "Same storm, same evening, two newsrooms you trust. Is one of them lying?",
        clues: [{ t: "Compare the times", say: "The first is from 6:10 in the evening. The second is from 10:45, after crews had worked for four hours.", key: true }, { t: "See where each number came from", say: "Both name the same source: a count that adds up reports from the power companies.", key: true }, { t: "Look for an update or a correction", say: "The first story now says: “Updated 10:50: about 1.4 million.”", key: true }, { t: "Ask which one your family likes better", say: "Your cousin likes one, and your neighbor likes the other. They’re both sure." }, { t: "Take the average", say: "1.7 million, a number that was never true at any moment." }, { t: "Check which headline is bigger", say: "The first. Bigger type isn’t better evidence." }],
        stages: [{ ask: "What’s going on?", answers: [{ t: "Both were right when they were written, and the storm’s effect changed", ok: true, why: "Early numbers in fast news change. Good newsrooms say when, say who told them, and fix it in public." }, { t: "The one that changed its number made a mistake", why: "Updating isn’t the same as being wrong. Be more careful with a source that never corrects anything." }, { t: "You can’t trust either, because they disagree", why: "You found the reason in three checks: the time. Giving up on all news is as risky as believing all of it." }] },
          { ask: "How do you write it in your log?", answers: [{ t: "The latest number, with the time and the source", ok: true, why: "“About 1.4 million homes and businesses at 10:45 p.m., from power company reports.” Now anyone can check you." }, { t: "The larger number, because it’s more dramatic", why: "It makes a better story, and a worse record." }, { t: "“Between 1 and 2 million,” to be safe", why: "Vague isn’t safe. You had a better number, and you knew when it was true." }] }] }
    ]
  }));

  // ---------- 9. six promises ----------
  var PRE = [
    { id: "u", label: "“form a more perfect Union”", hint: "States working as one country" }, { id: "j", label: "“establish Justice”", hint: "Fair laws and fair courts" }, { id: "t", label: "“insure domestic Tranquility”", hint: "Peace and order at home" },
    { id: "d", label: "“provide for the common defence”", hint: "Protection from attack" }, { id: "w", label: "“promote the general Welfare”", hint: "Things that help everyone live well" }, { id: "l", label: "“secure the Blessings of Liberty”", hint: "Freedom, for us and for those who come after us" }
  ];
  var SIT = [
    { id: "road", t: "Your bus to camp crosses three states on one highway", to: ["u", "w"], why: "One road system joins the states (Union), and everyone gets to use it (Welfare)." },
    { id: "money", t: "A dollar earned in Maine buys lunch in Hawaii", to: ["u", "w"], why: "Under the old Articles, states printed their own money. One currency is Union at work, and it helps everyone trade (Welfare)." },
    { id: "water", t: "Two states argue over a river, and a court settles it", to: ["u", "j", "t"], why: "A fair hearing is Justice. States that settle it in court are a Union. No fighting is Tranquility." },
    { id: "lawyer", t: "Someone who can’t pay gets a lawyer for a criminal trial", to: ["j", "l"], why: "A trial that’s fair for rich and poor is Justice. It also protects someone’s freedom (Liberty)." },
    { id: "wage", t: "A cook gets back pay that the boss had kept", to: ["j", "w"], why: "Enforcing the law for a worker is Justice, and fair pay helps families live well (Welfare)." },
    { id: "guard", t: "The National Guard fills sandbags as a river rises", to: ["t", "w", "d"], why: "Keeping a town safe and calm is Tranquility, helping people is Welfare, and the Guard is part of the country’s defense, too." },
    { id: "911", t: "Officers from three agencies plan a safe July 4 parade", to: ["t", "u"], why: "Order in the streets, without spoiling the fun, is Tranquility. Agencies that work together show Union." },
    { id: "radar", t: "An Air Force crew watches the sky on a holiday night", to: ["d"], why: "Somebody is awake so that you can sleep. That’s the common defense." },
    { id: "coast", t: "A Coast Guard cutter patrols the harbor entrance", to: ["d", "t"], why: "The Coast Guard is one of the armed forces (Defense), and it also keeps order on the water (Tranquility)." },
    { id: "food", t: "An inspector shuts a plant that packed spoiled meat", to: ["w", "j"], why: "You ate breakfast today without fear. That’s general Welfare. Treating every plant by the same rules is Justice." },
    { id: "paper", t: "A student newspaper prints an article against a new law", to: ["l"], why: "Criticizing the government without fear is a blessing of Liberty." },
    { id: "park", t: "A canyon is protected for people who aren’t born yet", to: ["l", "w"], why: "“To ourselves and our Posterity” means people in the future (Liberty). It’s also good for everyone now (Welfare)." }
  ];
  SS.add("cn-preamble", SS.place({
    title: "Six promises", kind: "Match life to the Preamble",
    intro: "Twelve things that happen in real life, six purposes in the Preamble. Put <strong>two under each purpose</strong>. Many cards fit in more than one place, so you’ll have to choose, and be able to say why.",
    slots: PRE.map(function (p) { return { id: p.id, label: p.label, hint: p.hint, cap: 2 }; }), cards: SIT, go: "Test my choices",
    check: function (at) {
      var out = SIT.map(function (c) { var s = at[c.id], ok = c.to.indexOf(s) >= 0; return { ok: ok, t: "<strong>" + c.t + ".</strong> " + (ok ? c.why : s ? "Hard to defend there. Who is being helped, and how? Think about " + (c.to.length > 1 ? "one of its other possible homes." : "what this is really for.") : "Not placed yet.") }; });
      PRE.forEach(function (p) { var n = SIT.filter(function (c) { return at[c.id] === p.id; }).length; if (n !== 2) out.push({ ok: false, t: "<strong>" + p.label + "</strong> has " + n + (n === 1 ? " card." : " cards.") + " It needs two. Which card in a full box could also belong here?" }); });
      return out;
    },
    sol: { road: "u", money: "u", water: "j", lawyer: "j", wage: "w", guard: "t", "911": "t", radar: "d", coast: "d", food: "w", paper: "l", park: "l" },
    after: "<p>Now make it yours, because that’s what requirement 2 asks. For each purpose, name one thing your own family used this week, and one thing in your town. If two purposes fit, say why you picked the one you did.</p>"
  }));

  // ---------- 10. one page to Congress ----------
  SS.add("cn-letter", SS.pack({
    title: "One page to Congress", kind: "Pack a letter, then mail it",
    intro: "Should the country stop changing its clocks twice a year? Congress decides that, so it’s a good subject for practice, whichever side you’re on. You have one page: <strong>18 lines</strong>. Choose what goes in, and then follow your letter through the office.",
    note: "The office is invented. The Senate really does ask you to include your return mailing address. Pick your own issue for requirement 8, and write it in your own words.",
    limits: [{ id: "l", label: "Space", max: 18, unit: "lines" }], go: "Seal it and send it",
    items: [
      { id: "addr", t: "Your name, home address and the date", hint: "At the top, neat", uses: { l: 3 } },
      { id: "hello", t: "A polite greeting and a thank-you", hint: "“Dear Senator…”", uses: { l: 2 } },
      { id: "ask", t: "One clear request in the first paragraph", hint: "“Please vote for…” or “against…”", uses: { l: 2 } },
      { id: "bill", t: "The name or number of the bill", hint: "You looked it up", uses: { l: 1 } },
      { id: "story", t: "A story about the week the clocks changed at your house", hint: "Five good sentences", uses: { l: 5 } },
      { id: "short", t: "The same story, cut to its best three sentences", hint: "It hurt to cut the dog", uses: { l: 3 } },
      { id: "fact", t: "One number, and where it came from", hint: "With the source named", uses: { l: 3 } },
      { id: "poll", t: "What you learned by asking 20 people in your town", hint: "You did the asking", uses: { l: 2 } },
      { id: "other", t: "A fair line about the other side, and your answer to it", hint: "They have reasons, too", uses: { l: 3 } },
      { id: "reply", t: "A line that asks for a written answer", hint: "Your counselor will want to see it", uses: { l: 1 } },
      { id: "five", t: "Four more issues, while you have their attention", hint: "Taxes, whales, homework…", uses: { l: 8 }, dud: "Offices sort mail by subject. A letter about five things gets filed under none of them." },
      { id: "copy", t: "A ready-made letter from a website, pasted in", hint: "Fast, and it sounds smart", uses: { l: 5 }, dud: "The office got 900 with the same words. They get counted, but they don’t get remembered. And your counselor asked for your views." },
      { id: "quote", t: "A long quotation about time", hint: "Very wise", uses: { l: 4 }, dud: "They want to hear from you, not from a philosopher." },
      { id: "mad", t: "HOW ANGRY YOU ARE, in capital letters", hint: "It felt good", uses: { l: 2 }, dud: "Strong views are welcome. Shouting makes a reader defend the other side." },
      { id: "fans", t: "A paragraph about how wonderful the senator is", hint: "Everyone likes praise", uses: { l: 4 }, dud: "One polite line is plenty. Space is for your point." },
      { id: "priv", t: "Your birthday, your school and your daily schedule", hint: "So that they know you", uses: { l: 2 }, dud: "Never put more private information in a letter than it needs. Your name and mailing address are enough." }
    ],
    events: [
      { t: "The mail room opens your envelope.", need: ["addr"], ok: "A home address in the state. You’re one of the people this office works for, so in it goes.", bad: "No address. They can’t tell if you live here, and they couldn’t answer you if they wanted to. It goes in the “unknown” tray." },
      { t: "An intern has two minutes to sort it.", need: ["bill"], ok: "The intern types the bill’s name, and your letter lands with the right person.", bad: "“Is this about clocks? Watches? Time zones?” It goes into a pile called “General.”" },
      { t: "The staff member asks, “So what do they want?”", need: ["ask"], ok: "It’s in the first paragraph. One more mark in the column with your view on it.", bad: "They read it twice and still aren’t sure if you’re for it or against it." },
      { t: "Three hundred letters say the same thing. Which ones get passed along?", need: [["story", "short"]], ok: "Yours does. Nobody else has written about what happened at your house.", bad: "Yours is clear and correct, and a lot like the other 299." },
      { t: "“Is that true?” asks the policy advisor.", need: [["fact", "poll"]], ok: "You said where it came from, so they can check it in a minute. It checks out.", bad: "“Everyone knows it’s bad” isn’t something a senator can say on the floor." },
      { t: "The senator is leaning the other way.", need: ["other"], ok: "“This one gets why I’m worried,” says the senator, and reads your answer twice.", bad: "Your letter never mentions the reason the senator disagrees, so it doesn’t change anything." },
      { t: "The senator picks one letter to read aloud at a meeting.", need: ["hello"], ok: "Polite, short and clear. It’s yours.", bad: "It starts with no greeting and ends with no thanks. They choose another one." },
      { t: "Six weeks later.", need: ["reply"], ok: "A reply comes in the mail. It doesn’t promise anything, but it explains the senator’s view. You show both letters to your counselor.", bad: "Nothing comes. You didn’t ask for an answer. (Even when you do, it can take weeks, or never come. The requirement says to show any response, so you’re still fine.)" }
    ]
  }));
})();
