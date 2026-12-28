/* Activities for the Chess guide: a tappable board, piece moves, openings and traps from the score sheet,
   forced mates against a defending king, the king and pawn ending, draws, tactics and tournaments.
   Every opening and trap line was checked move by move with the python-chess library (Dec 28, 2026).
   The king and pawn ending is solved in the browser when it opens, so the computer side always plays its best. */
(function () {
  "use strict";
  var h = SS.h;
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }
  var FILES = "abcdefgh";
  function nm(s) { return FILES.charAt(s % 8) + (Math.floor(s / 8) + 1); }
  function sq(n) { return FILES.indexOf(n.charAt(0)) + 8 * (+n.charAt(1) - 1); }
  function fileOf(s) { return s % 8; }
  function rankOf(s) { return Math.floor(s / 8); }
  function parse(str) { var p = {}; str.split(" ").forEach(function (t) { if (t) p[sq(t.slice(2))] = t.slice(0, 2); }); return p; }
  var NAMES = { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" };

  // ---------- pieces ----------
  var SHAPE = {
    P: '<circle cx="22.5" cy="13" r="6"/><path d="M17.5 20h10l3.5 13h-17z"/>',
    R: '<path d="M12 8h4.5v4h3.5V8h5v4h3.5V8H33v9l-3.500 3v13h-15V20L12 17z"/>',
    B: '<circle cx="22.5" cy="6" r="2.700"/><path d="M22.5 9c5 4.500 8 9 8 14 0 4-3.500 6-8 6s-8-2-8-6c0-5 3-9.500 8-14z"/><path d="M16 29h13l2 4H14z"/>',
    N: '<path d="M14 33c0-7 2-11.500 8-15.500-2.500.500-5.500 2-7.500 4-1.500 1.300-4 .5-4-1.500 1.500-5 5.500-9.500 9.500-11.500l1.500-3.500 2.500 3c7.500 2 11.500 9 11.500 17v8z"/>',
    Q: '<path d="M9 12l5 18h17l5-18-7 9-6.500-12L16 21z"/><circle cx="9" cy="11" r="2.500"/><circle cx="22.5" cy="8" r="2.500"/><circle cx="36" cy="11" r="2.500"/><circle cx="16" cy="20" r="1.800"/><circle cx="29" cy="20" r="1.800"/>',
    K: '<path d="M22.5 4v9M18.5 8h8" fill="none" stroke-width="2.500"/><path d="M13.5 30c-4.500-6-3.500-12.500 2.500-13.500 3-.5 5.500 1.500 6.500 5 1-3.500 3.500-5.500 6.500-5 6 1 7 7.500 2.500 13.500z"/>'
  };
  var DETAIL = { B: '<path d="M25 14l-4.500 6"/>', N: '<circle cx="19" cy="15" r="1.300"/>', K: '<path d="M14 26h17"/>', Q: '<path d="M14.500 26h16"/>', R: '<path d="M15 24h15"/>', P: "" };
  function piece(p) {
    var w = p.charAt(0) === "w", t = p.charAt(1);
    return '<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="' + (w ? "#FBF7EE" : "#2A2D31") + '" stroke="' + (w ? "#1B1F1D" : "#0D0F11") + '" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round">' + SHAPE[t] +
      '<rect x="11" y="33" width="23" height="5" rx="2"/></g><g fill="none" stroke="' + (w ? "#1B1F1D" : "#E8E2D6") + '" stroke-width="1.500" stroke-linecap="round">' + DETAIL[t] + "</g></svg>";
  }
  function say(p) { return (p.charAt(0) === "w" ? "white " : "black ") + NAMES[p.charAt(1)]; }

  // ---------- a board of 64 buttons ----------
  var css = false;
  function addCss() {
    if (css) return; css = true;
    document.head.appendChild(h("style", ".ch-board{display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:400px;margin:.5rem auto;border:3px solid #5A3E2B;border-radius:4px;touch-action:manipulation}" +
      ".ch-board button{position:relative;border:0;margin:0;padding:0;aspect-ratio:1/1;min-width:0;cursor:pointer;display:block}.ch-board button svg{display:block;width:100%;height:100%}" +
      ".ch-board .ch-l{background:#EEDAB7}.ch-board .ch-d{background:#B4845B}.ch-board button:focus-visible{outline:3px solid #1B1F1D;outline-offset:-3px;z-index:1}" +
      ".ch-board .ch-last{background-image:linear-gradient(rgba(242,193,78,.5),rgba(242,193,78,.5))}.ch-board .ch-sel{box-shadow:inset 0 0 0 4px #F2C14E}" +
      ".ch-board .ch-pick{box-shadow:inset 0 0 0 4px #2F6FA8}.ch-board .ch-good{box-shadow:inset 0 0 0 4px #1E7145}.ch-board .ch-bad{box-shadow:inset 0 0 0 4px #C0392B}" +
      ".ch-board .ch-dot::after{content:'';position:absolute;left:36%;top:36%;width:28%;height:28%;border-radius:50%;background:rgba(23,64,107,.5)}" +
      ".ch-board .ch-f,.ch-board .ch-r{position:absolute;font:700 10px/1 Arial,sans-serif;color:#3D2A1C;pointer-events:none}.ch-board .ch-f{right:2px;bottom:2px}.ch-board .ch-r{left:2px;top:2px}" +
      ".ch-ask{font-weight:700;font-size:1.15rem;text-align:center;margin:.25rem 0}.ch-log{font-family:monospace;font-size:1rem;margin:.25rem 0;min-height:1.4em}"));
  }
  function Board(onTap) {
    addCss();
    var el = h("div.ch-board", { role: "group", "aria-label": "Chessboard" }), btn = {}, pos = {}, marks = {};
    for (var r = 7; r >= 0; r--) for (var f = 0; f < 8; f++) (function (s) {
      var b = h("button", { type: "button", "class": (f + r) % 2 ? "ch-l" : "ch-d", "data-sq": nm(s), onclick: function () { onTap(s); } });
      btn[s] = b; el.appendChild(b);
    })(r * 8 + f);
    function draw() {
      for (var s = 0; s < 64; s++) {
        var b = btn[s], f = fileOf(s), r = rankOf(s);
        b.className = ((f + r) % 2 ? "ch-l" : "ch-d") + (marks[s] ? " " + marks[s] : "");
        b.innerHTML = (pos[s] ? piece(pos[s]) : "") + (r === 0 ? '<span class="ch-f" aria-hidden="true">' + FILES.charAt(f) + "</span>" : "") + (f === 0 ? '<span class="ch-r" aria-hidden="true">' + (r + 1) + "</span>" : "");
        b.setAttribute("aria-label", nm(s) + (pos[s] ? ", " + say(pos[s]) : "") + (marks[s] === "ch-dot" ? ", you can move here" : marks[s] === "ch-sel" ? ", selected" : marks[s] === "ch-pick" ? ", chosen" : ""));
      }
    }
    return { el: el, set: function (p, m) { pos = p; marks = m || {}; draw(); }, mark: function (m) { marks = m || {}; draw(); }, btn: btn };
  }
  // the same board as a picture, for diagrams
  function picture(p, o) {
    o = o || {};
    var s = '<svg viewBox="0 0 330 330" role="img" aria-label="' + (o.d || "A chess diagram") + '"><rect width="330" height="330" fill="#5A3E2B"/>';
    for (var q = 0; q < 64; q++) {
      var x = 5 + fileOf(q) * 40, y = 5 + (7 - rankOf(q)) * 40;
      s += '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="' + ((fileOf(q) + rankOf(q)) % 2 ? "#EEDAB7" : "#B4845B") + '"/>';
      if ((o.hi || []).indexOf(q) >= 0) s += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="36" height="36" fill="none" stroke="#F2C14E" stroke-width="4"/>';
      if (p[q]) s += '<g transform="translate(' + x + " " + y + ') scale(.889)">' + piece(p[q]).replace('<svg viewBox="0 0 45 45" aria-hidden="true">', "").replace("</svg>", "") + "</g>";
    }
    (o.arrows || []).forEach(function (a) {
      var x1 = 25 + fileOf(a[0]) * 40, y1 = 25 + (7 - rankOf(a[0])) * 40, x2 = 25 + fileOf(a[1]) * 40, y2 = 25 + (7 - rankOf(a[1])) * 40, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      var col = a[2] || "#C0392B", ex = x2 - ux * 14, ey = y2 - uy * 14;
      s += '<path d="M' + x1 + " " + y1 + "L" + ex + " " + ey + '" stroke="' + col + '" stroke-width="6" stroke-linecap="round" opacity=".85"' + (a[3] ? ' stroke-dasharray="8 7"' : "") + "/>";
      s += '<path d="M' + (x2 - ux * 4) + " " + (y2 - uy * 4) + "L" + (ex - uy * 9) + " " + (ey + ux * 9) + "L" + (ex + uy * 9) + " " + (ey - ux * 9) + 'z" fill="' + col + '" opacity=".9"/>';
    });
    return s + "</svg>";
  }

  // ---------- rules ----------
  var KD = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], ND = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  function step(s, d) { var f = fileOf(s) + d[0], r = rankOf(s) + d[1]; return f < 0 || f > 7 || r < 0 || r > 7 ? -1 : r * 8 + f; }
  function rays(t) { return t === "R" ? KD.slice(0, 4) : t === "B" ? KD.slice(4) : KD; }
  // squares a piece attacks (sliders stop at the first piece, which they attack)
  function attacks(p, s) {
    var t = p[s].charAt(1), col = p[s].charAt(0), out = [];
    if (t === "K" || t === "N") (t === "K" ? KD : ND).forEach(function (d) { var x = step(s, d); if (x >= 0) out.push(x); });
    else if (t === "P") [-1, 1].forEach(function (df) { var x = step(s, [df, col === "w" ? 1 : -1]); if (x >= 0) out.push(x); });
    else rays(t).forEach(function (d) { var x = s; while ((x = step(x, d)) >= 0) { out.push(x); if (p[x]) break; } });
    return out;
  }
  function attacked(p, s, by) { for (var k in p) if (p[k].charAt(0) === by && attacks(p, +k).indexOf(s) >= 0) return true; return false; }
  function without(p, s) { var q = Object.assign({}, p); delete q[s]; return q; }
  // where the piece on s may go. o: {ep: square a pawn may capture en passant onto, castle: 'KQ' sides allowed by rights}
  function targets(p, s, o) {
    o = o || {};
    var me = p[s].charAt(0), foe = me === "w" ? "b" : "w", t = p[s].charAt(1), out = [];
    if (t === "P") {
      var dir = me === "w" ? 1 : -1, one = step(s, [0, dir]);
      if (one >= 0 && !p[one]) { out.push(one); var two = step(s, [0, 2 * dir]); if (rankOf(s) === (me === "w" ? 1 : 6) && !p[two]) out.push(two); }
      attacks(p, s).forEach(function (x) { if ((p[x] && p[x].charAt(0) === foe) || x === o.ep) out.push(x); });
      return out;
    }
    out = attacks(p, s).filter(function (x) { return !p[x] || p[x].charAt(0) === foe; });
    if (t === "K") {
      var q = without(p, s);
      out = out.filter(function (x) { return !attacked(without(q, x), x, foe); });
      if (o.castle && !attacked(p, s, foe)) {
        var home = me === "w" ? 0 : 56;
        if (s === home + 4) {
          if (o.castle.indexOf("K") >= 0 && p[home + 7] === me + "R" && !p[home + 5] && !p[home + 6] && !attacked(p, home + 5, foe) && !attacked(p, home + 6, foe)) out.push(home + 6);
          if (o.castle.indexOf("Q") >= 0 && p[home] === me + "R" && !p[home + 1] && !p[home + 2] && !p[home + 3] && !attacked(p, home + 3, foe) && !attacked(p, home + 2, foe)) out.push(home + 2);
        }
      }
    }
    return out;
  }
  function apply(p, from, to, ep) {
    var q = Object.assign({}, p), pc = q[from];
    delete q[from];
    if (pc.charAt(1) === "K" && Math.abs(to - from) === 2) { var home = rankOf(from) * 8, rk = to > from ? home + 7 : home, rt = to > from ? home + 5 : home + 3; q[rt] = q[rk]; delete q[rk]; }
    if (pc.charAt(1) === "P" && to === ep && !p[to]) delete q[to + (pc.charAt(0) === "w" ? -8 : 8)];
    q[to] = pc.charAt(1) === "P" && (rankOf(to) === 7 || rankOf(to) === 0) ? pc.charAt(0) + "Q" : pc;
    return q;
  }
  SS.chess = { parse: parse, targets: targets, apply: apply, attacked: attacked, nm: nm, sq: sq };

  // ---------- 1. where can it go? ----------
  var MOVES = [
    { p: "wRd4 wPd6 bNg4 wKh1 bKa8", s: "d4", ask: "Tap every square the rook can move to.", why: "Rooks slide along ranks and files. Your own pawn on d6 blocks it, and it can capture the knight on g4 but not go past it." },
    { p: "wBc1 wPb2 bPf4 wKe1 bKe8", s: "c1", ask: "Tap every square the bishop can move to.", why: "Bishops slide diagonally and stay on one color all game. Your pawn on b2 blocks one diagonal, and it can capture on f4." },
    { p: "wNb1 wPd2 wKe1 bKe8", s: "b1", ask: "Tap every square the knight can move to.", why: "A knight jumps in an L: two squares one way, one to the side. It jumps over pieces, but can't land on its own pawn on d2." },
    { p: "wQe4 wPe6 bBb7 wKg1 bKa8", s: "e4", ask: "Tap every square the queen can move to.", why: "The queen moves like a rook and a bishop together. Count how far each line goes before something stops it." },
    { p: "wPe2 bNd3 wPf3 wKe1 bKe8", s: "e2", ask: "Tap every square the pawn can move to.", why: "On its first move a pawn may go one or two squares straight ahead. It captures one square diagonally forward, so it can take the knight on d3." },
    { p: "wPe5 bPd5 wKg1 bKg8", s: "e5", ep: "d6", ask: "Black just played d7 to d5. Tap every square your pawn can move to.", why: "That's <strong>en passant</strong>. When a pawn jumps two squares and lands beside yours, you may capture it as if it had moved one, but only on your very next move." },
    { p: "wKe1 wRa1 wRh1 bRf8 bKg8", s: "e1", castle: "KQ", ask: "Neither your king nor your rooks have moved. Tap every square the king can move to.", why: "The black rook watches f1 and f2. The king can't step there, and can't castle kingside, because it would pass through an attacked square. Queenside castling to c1 is fine." },
    { p: "wKe4 bRe8 bKa1 wPd4", s: "e4", ask: "Your king is in check from the rook. Tap every square it can escape to.", why: "Move out of the rook's file, but not onto a square the rook or another piece attacks. The other ways out of check are to block the line or capture the checking piece." }
  ];
  SS.add("ch-moves", SS.custom({
    title: "Where can it go?", kind: "Try it", intro: "Tap all the squares the gold piece can move to, then check. Tap a square again to take it back.",
    mount: function (body, api) {
      var n = 0, score = 0, pick = {}, R, want, fb = SS.feedback(), ask = h("p.ch-ask"), go, board = Board(function (s) { if (!go || go.disabled || s === sq(R.s)) return; pick[s] = !pick[s]; paint(); });
      function paint() { var m = {}; m[sq(R.s)] = "ch-sel"; for (var k in pick) if (pick[k]) m[k] = "ch-pick"; board.mark(m); }
      function round() {
        fb.reset(); if (n === MOVES.length) { api.finish(score, MOVES.length, "<p>Now show your counselor each piece on a real board, including castling, en passant, promotion and getting out of check.</p>"); go.remove(); return; }
        R = MOVES[n]; pick = {}; var p = parse(R.p);
        want = targets(p, sq(R.s), { ep: R.ep ? sq(R.ep) : -1, castle: R.castle });
        ask.textContent = (n + 1) + " of " + MOVES.length + ": " + R.ask; board.set(p); paint(); go.disabled = false; go.textContent = "Check";
      }
      go = SS.btn("Check", function () {
        if (go.textContent !== "Check") { n++; round(); return; }
        var got = Object.keys(pick).filter(function (k) { return pick[k]; }).map(Number), miss = want.filter(function (x) { return got.indexOf(x) < 0; }), extra = got.filter(function (x) { return want.indexOf(x) < 0; }), ok = !miss.length && !extra.length;
        if (ok) score++;
        var m = {}; m[sq(R.s)] = "ch-sel"; want.forEach(function (x) { m[x] = "ch-good"; }); extra.forEach(function (x) { m[x] = "ch-bad"; }); board.mark(m);
        fb.say(ok, (ok ? "" : "The green squares are right" + (extra.length ? ", and the red ones aren't" : "") + ". ") + R.why);
        go.textContent = n === MOVES.length - 1 ? "See how you did" : "Next piece";
      });
      body.appendChild(ask); body.appendChild(board.el); body.appendChild(h("p.pl-actions", go)); body.appendChild(fb); round();
      api._play = function () { for (var i = 0; i < MOVES.length; i++) { want.forEach(function (x) { board.btn[x].click(); }); go.click(); go.click(); } };
    },
    selftest: function (host, assert, api) {
      var p = parse("wKe1 wRa1 wRh1 bRf8 bKg8"); assert(targets(p, sq("e1"), { castle: "KQ" }).map(nm).sort().join() === "c1,d1,d2,e2", "castling rules");
      api._play(); assert(SS.best("ch-moves") === 3, "every piece right gives three stars");
    }
  }));

  // ---------- 2. set up the board ----------
  var START = "wRa1 wNb1 wBc1 wQd1 wKe1 wBf1 wNg1 wRh1 bRa8 bNb8 bBc8 bQd8 bKe8 bBf8 bNg8 bRh8";
  (function () { for (var f = 0; f < 8; f++) START += " wP" + FILES.charAt(f) + "2 bP" + FILES.charAt(f) + "7"; })();
  var WRONG = parse(START); WRONG[sq("d1")] = "wK"; WRONG[sq("e1")] = "wQ"; WRONG[sq("b8")] = "bB"; WRONG[sq("c8")] = "bN"; delete WRONG[sq("h2")]; WRONG[sq("h3")] = "wP";
  function at(n) { return { x: 25 + fileOf(sq(n)) * 40, y: 25 + (7 - rankOf(sq(n))) * 40 }; }
  SS.add("ch-setup", SS.spot({
    title: "Fix the setup", intro: "Your little brother set up the board for you. Find the four mistakes, and leave the right things alone.",
    art: picture(WRONG, { d: "A chessboard set up with some mistakes" }), w: 330, h: 330,
    spots: [
      Object.assign(at("e1"), { r: 24, ok: true, name: "Queen on e1", why: "The white queen starts on d1, a light square. Queen on her own color." }),
      Object.assign(at("d1"), { r: 24, ok: true, name: "King on d1", why: "The king goes on e1, next to the queen on the other side." }),
      Object.assign(at("b8"), { r: 24, ok: true, name: "Bishop on b8", why: "Knights go next to the rooks, then bishops. This bishop and knight are swapped." }),
      Object.assign(at("h3"), { r: 22, ok: true, name: "Pawn on h3", why: "All eight pawns start on the second rank. This one has already moved." }),
      Object.assign(at("h1"), { r: 22, ok: false, name: "Light square in the corner", why: "Right: each player has a light square at their right-hand corner. Light on right." }),
      Object.assign(at("d8"), { r: 22, ok: false, name: "Black queen on d8", why: "Right: the black queen is on a dark square, her own color." }),
      Object.assign(at("a1"), { r: 22, ok: false, name: "Rook in the corner", why: "Right: rooks start in the corners." })
    ]
  }));

  // ---------- 3 and 4. play from the score sheet ----------
  function line(s) { return s.split(" ").map(function (t) { var a = t.split(":"); return [a[0], sq(a[1].slice(0, 2)), sq(a[1].slice(2, 4))]; }); }
  function replay(o) { // the mount and self-test for playing games from a score sheet
    return {
      mount: function (body, api) {
        var gi = 0, ply, pos, from, score = 0, total = 0, miss, last = {}, ask = h("p.ch-ask"), log = h("p.ch-log", { "aria-live": "polite" }), fb = SS.feedback(), act = h("p.pl-actions"), G;
        var board = Board(function (s) {
          if (!G || ply >= G.moves.length) return;
          var mv = G.moves[ply], col = ply % 2 ? "b" : "w";
          if (from == null || (pos[s] && pos[s].charAt(0) === col)) { if (pos[s] && pos[s].charAt(0) === col) { from = s; var m = Object.assign({}, last); m[s] = "ch-sel"; board.mark(m); } return; }
          if (from === mv[1] && s === mv[2]) { if (!miss) score++; total++; play(); return; }
          if (!miss) { miss = true; }
          fb.say(false, "<strong>" + mv[0] + "</strong> means " + spell(mv) + ". " + (from !== mv[1] ? "That's a different piece." : "Same piece, different square.")); from = null; board.mark(last);
        });
        function spell(mv) { var p = pos[mv[1]], t = p.charAt(1); if (t === "K" && Math.abs(mv[2] - mv[1]) === 2) return "castling: the king moves two squares toward the rook, and the rook jumps over it"; return "the " + NAMES[t] + (/x/.test(mv[0]) ? " captures on " : " moves to ") + nm(mv[2]); }
        function play() {
          var mv = G.moves[ply]; pos = apply(pos, mv[1], mv[2]); last = {}; last[mv[1]] = "ch-last"; last[mv[2]] = "ch-last"; from = null; miss = false; fb.reset();
          log.textContent = G.moves.slice(0, ply + 1).map(function (m, i) { return (i % 2 ? "" : (i / 2 + 1) + ". ") + m[0]; }).join(" ");
          ply++; board.set(pos, last); prompt();
        }
        function prompt() {
          if (ply === G.moves.length) {
            ask.textContent = G.name + ": done";
            fb.say(true, G.note); SS.clear(act);
            var nb = SS.btn(gi === o.games.length - 1 ? "See how you did" : "Next: " + o.games[gi + 1].name, function () { gi++; start(); }); act.appendChild(nb); nb.focus({ preventScroll: true });
            return;
          }
          var mv = G.moves[ply];
          ask.innerHTML = G.name + ": " + (ply % 2 ? "Black" : "White") + " plays <strong>" + mv[0] + "</strong>";
          if (G.say && G.say[ply]) fb.say(null, G.say[ply]);
        }
        function start() {
          SS.clear(act);
          if (gi === o.games.length) { api.finish(score, total, o.end); return; }
          G = o.games[gi]; ply = 0; pos = parse(START); last = {}; from = null; miss = false; log.textContent = ""; board.set(pos); prompt();
        }
        body.appendChild(ask); body.appendChild(board.el); body.appendChild(log); body.appendChild(fb); body.appendChild(act); start();
        api._play = function () { for (var g = 0; g < o.games.length; g++) { var M = G.moves; for (var i = 0; i < M.length; i++) { board.btn[M[i][1]].click(); board.btn[M[i][2]].click(); } act.querySelector("button").click(); } };
      },
      selftest: function (host, assert, api) { api._play(); assert(SS.best(o.id) === 3, "playing every move from the score sheet gives three stars"); }
    };
  }
  var OPEN = [
    { name: "Ruy Lopez", moves: line("e4:e2e4 e5:e7e5 Nf3:g1f3 Nc6:b8c6 Bb5:f1b5 a6:a7a6 Ba4:b5a4 Nf6:g8f6 O-O:e1g1 Be7:f8e7"), say: { 4: "Bb5 attacks the knight that guards e5. That's the Ruy Lopez, also called the Spanish Opening.", 8: "O-O is castling kingside: the king goes two squares toward the rook, and the rook jumps over it." }, note: "White took the center, brought out knights and a bishop, and castled early. Every move followed an opening principle." },
    { name: "French Defense", moves: line("e4:e2e4 e6:e7e6 d4:d2d4 d5:d7d5 Nc3:b1c3 Nf6:g8f6 Bg5:c1g5 Be7:f8e7 e5:e4e5 Nfd7:f6d7"), say: { 1: "e6 prepares d5, to challenge White's center.", 9: "Nfd7: two black knights could reach d7, so the f tells you which one moves." }, note: "Black built a solid pawn chain. The cost is the light-squared bishop on c8, stuck behind its own pawns." },
    { name: "Queen's Gambit Declined", moves: line("d4:d2d4 d5:d7d5 c4:c2c4 e6:e7e6 Nc3:b1c3 Nf6:g8f6 Bg5:c1g5 Be7:f8e7 e3:e2e3 O-O:e8g8"), say: { 2: "c4 offers a pawn, the gambit. If Black takes it, White can win back the center.", 3: "e6 declines the gambit and keeps the strong pawn on d5." }, note: "Both sides develop and castle, and the fight is over the d5 pawn." },
    { name: "Sicilian Defense", moves: line("e4:e2e4 c5:c7c5 Nf3:g1f3 d6:d7d6 d4:d2d4 cxd4:c5d4 Nxd4:f3d4 Nf6:g8f6 Nc3:b1c3 a6:a7a6"), say: { 1: "c5 fights for d4 from the side, without copying White.", 5: "cxd4: the pawn on c5 captures on d4. Pawns capture diagonally." }, note: "Black traded a side pawn for White's center pawn. This line with a6 is called the Najdorf." }
  ];
  var R1 = replay({ id: "ch-openings", games: OPEN, end: "<p>Opening principles show up in every one: take the center, develop knights and bishops, castle early, and don't move the queen out too soon or one piece over and over.</p>" });
  SS.add("ch-openings", SS.custom({ title: "Four openings from the score sheet", kind: "Try it", intro: "Read each move in algebraic notation and play it on the board, for both sides. Tap the piece, then the square. The first five moves of each opening are in requirement 4c.", mount: R1.mount, selftest: R1.selftest }));
  var TRAPS = [
    { name: "Scholar's Mate", moves: line("e4:e2e4 e5:e7e5 Bc4:f1c4 Nc6:b8c6 Qh5:d1h5 Nf6:g8f6 Qxf7#:h5f7"), say: { 5: "Black attacks the queen with Nf6, but misses the real threat on f7." }, note: "The f7 pawn was guarded only by the king. Black could have defended with g6 or Qe7 instead of Nf6." },
    { name: "Fool's Mate", moves: line("f3:f2f3 e5:e7e5 g4:g2g4 Qh4#:d8h4"), note: "The fastest checkmate possible. Moving the f and g pawns opened the line from h4 to the king, and nothing can block it." },
    { name: "Légal Mate", moves: line("e4:e2e4 e5:e7e5 Nf3:g1f3 d6:d7d6 Bc4:f1c4 Bg4:c8g4 Nc3:b1c3 g6:g7g6 Nxe5:f3e5 Bxd1:g4d1 Bxf7+:c4f7 Ke7:e8e7 Nd5#:c3d5"), say: { 8: "Nxe5 leaves the queen hanging, on purpose.", 9: "Black grabs the queen. Greed is the trap." }, note: "Black won the queen and lost the game. Three minor pieces mated the king, which its own pieces boxed in." },
    { name: "Fried Liver Attack", moves: line("e4:e2e4 e5:e7e5 Nf3:g1f3 Nc6:b8c6 Bc4:f1c4 Nf6:g8f6 Ng5:f3g5 d5:d7d5 exd5:e4d5 Nxd5:f6d5 Nxf7:g5f7 Kxf7:e8f7 Qf3+:d1f3 Ke6:f7e6 Nc3:b1c3"), say: { 9: "Nxd5 is the slip. Na5 here is Black's usual safer move.", 10: "Nxf7 gives up the knight to drag the king out." }, note: "The black king is stuck in the middle of the board, and White brings everything at it." },
    { name: "Noah's Ark Trap", moves: line("e4:e2e4 e5:e7e5 Nf3:g1f3 Nc6:b8c6 Bb5:f1b5 a6:a7a6 Ba4:b5a4 d6:d7d6 d4:d2d4 b5:b7b5 Bb3:a4b3 Nxd4:c6d4 Nxd4:f3d4 exd4:e5d4 Qxd4:d1d4 c5:c7c5 Qd5:d4d5 Be6:c8e6 Qc6+:d5c6 Bd7:e6d7 Qd5:c6d5 c4:c5c4"), say: { 14: "Qxd4 grabs a pawn and walks into the trap.", 15: "c5 attacks the queen and starts closing the net around the bishop." }, note: "The pawns on a6, b5 and c4 have trapped White's bishop on b3, like animals in an ark. It can't escape and will be lost." }
  ];
  var R2 = replay({ id: "ch-traps", games: TRAPS, end: "<p>Every trap punishes a habit: bringing the queen out early, opening the king, or grabbing material without asking what your opponent wants.</p>" });
  SS.add("ch-traps", SS.custom({ title: "Five traps to know", kind: "Try it", intro: "Play both sides of each trap from the score sheet, for requirement 4d. Watch for the move that springs it, so it never happens to you.", mount: R2.mount, selftest: R2.selftest }));

  // ---------- 5c. force checkmate ----------
  function whiteMoves(p) {
    var out = [], bk = +Object.keys(p).filter(function (k) { return p[k] === "bK"; })[0];
    Object.keys(p).forEach(function (k) {
      k = +k; if (p[k].charAt(0) !== "w") return;
      attacks(p, k).forEach(function (x) {
        if (p[x] && p[x].charAt(0) === "w") return; if (x === bk) return;
        if (p[k] === "wK" && KD.some(function (d) { return step(x, d) === bk; })) return;
        out.push([k, x]);
      });
    });
    return out;
  }
  function blackMoves(p) {
    var bk = +Object.keys(p).filter(function (k) { return p[k] === "bK"; })[0], q = without(p, bk);
    return attacks(p, bk).filter(function (x) { return !attacked(Object.assign({}, without(q, x), (function () { var o = {}; o[x] = "bK"; return o; })()), x, "w"); });
  }
  SS.chess.blackMoves = blackMoves; SS.chess.whiteMoves = whiteMoves;
  function bkOf(p) { return +Object.keys(p).filter(function (k) { return p[k] === "bK"; })[0]; }
  function edge(s) { return Math.min(fileOf(s), 7 - fileOf(s)) + Math.min(rankOf(s), 7 - rankOf(s)); }
  function defend(p) {
    var ms = blackMoves(p);
    var take = ms.filter(function (x) { return p[x]; }); if (take.length) return take[0];
    var best = null, bv = -1e9;
    ms.forEach(function (x) { var q = apply(p, bkOf(p), x), v = edge(x) * 10 + blackMoves(q).length * 2 + (x % 3); if (v > bv) { bv = v; best = x; } });
    return best;
  }
  var MATES = [
    { name: "Two rooks", p: "wKe1 wRa1 wRh1 bKe5", tip: "Use the rooks like a ladder: one cuts off a rank, the other checks on the next one. Keep them far from the king." },
    { name: "Queen", p: "wKe1 wQd1 bKe5", tip: "Use the queen to shrink the king's box a knight's move away, then bring your king up to help. Watch for stalemate: always leave the black king a square until you check." },
    { name: "One rook", p: "wKe1 wRa1 bKe5", tip: "The rook alone can't mate. Cut the king off with the rook, march your king up, and check when the kings face each other." }
  ];
  SS.add("ch-mate", SS.custom({
    title: "Force checkmate", kind: "Try it", intro: "Requirement 5c's three positions. You're White and you move first. The black king runs for the middle and grabs any piece you leave unguarded. Mate it before the fifty-move rule calls a draw.",
    mount: function (body, api) {
      var mi = 0, pos, from = null, moves = 0, wins = 0, last = {}, done = false, ask = h("p.ch-ask"), log = h("p.ch-log", { "aria-live": "polite" }), fb = SS.feedback(), act = h("p.pl-actions");
      var board = Board(function (s) {
        if (done) return;
        if (pos[s] && pos[s].charAt(0) === "w") { from = s; var m = Object.assign({}, last); m[s] = "ch-sel"; whiteMoves(pos).forEach(function (mv) { if (mv[0] === s) m[mv[1]] = "ch-dot"; }); board.mark(m); return; }
        if (from == null) return;
        if (!whiteMoves(pos).some(function (mv) { return mv[0] === from && mv[1] === s; })) { fb.say(false, "That piece can't go there" + (pos[from] === "wK" ? ": kings may never stand next to each other." : ".")); return; }
        move(from, s);
      });
      function move(a, b) {
        var cap = !!pos[b], t = pos[a].charAt(1); pos = apply(pos, a, b); from = null; moves++;
        var bk = bkOf(pos), check = attacked(without(pos, bk), bk, "w") || attacked(pos, bk, "w"), reply = blackMoves(pos), mark = (t === "K" ? "K" : t) + (cap ? "x" : "") + nm(b);
        last = {}; last[a] = "ch-last"; last[b] = "ch-last";
        if (!reply.length) { done = true; board.set(pos, last); log.textContent = "Move " + moves + ": " + mark + (check ? "#" : ""); return over(check); }
        var x = defend(pos), took = pos[x]; pos = apply(pos, bk, x); last[bk] = "ch-last"; last[x] = "ch-last"; board.set(pos, last);
        log.textContent = "Move " + moves + ": " + mark + (check ? "+" : "") + " " + (took ? "Kx" : "K") + nm(x);
        var left = Object.keys(pos).filter(function (k) { return /w[QR]/.test(pos[k]); }).length;
        if (!left) { done = true; fb.say(false, "The black king took your last " + NAMES[took.charAt(1)] + ". Without it there's no mate: a draw. Keep pieces guarded or far from the king."); retry(); return; }
        if (took) fb.say(null, "The king took your undefended " + NAMES[took.charAt(1)] + ". You can still mate, but it's harder.");
        else fb.reset();
        if (moves >= 50) { done = true; fb.say(false, "Fifty moves with no capture or pawn move: a draw. Try a more direct plan."); retry(); }
      }
      function over(mate) {
        if (mate) { wins++; fb.say(true, "Checkmate in " + moves + " moves. " + (moves <= 20 ? "Clean and quick." : "Next time, try it in fewer.")); }
        else { fb.say(false, "<strong>Stalemate.</strong> The king isn't in check but has nowhere to go, so it's a draw. Leave it a square until you can check."); retry(); return; }
        SS.clear(act); var nb = SS.btn(mi === MATES.length - 1 ? "See how you did" : "Next position", function () { mi++; start(); }); act.appendChild(nb); nb.focus({ preventScroll: true });
      }
      function retry() { SS.clear(act); act.appendChild(SS.btn("Try this one again", start)); }
      function start() {
        SS.clear(act); fb.reset(); done = false; moves = 0; from = null; last = {};
        if (mi === MATES.length) { api.finish(wins, MATES.length, "<p>Set up all three on a real board and show your counselor. The same patterns win real games.</p>"); return; }
        var M = MATES[mi]; pos = parse(M.p); ask.textContent = (mi + 1) + " of 3: " + M.name; log.textContent = M.tip; board.set(pos);
      }
      body.appendChild(ask); body.appendChild(board.el); body.appendChild(log); body.appendChild(fb); body.appendChild(act); start();
      api._move = function (a, b) { from = sq(a); board.btn[sq(b)].click(); }; api._pos = function () { return pos; }; api._done = function () { return done; };
    },
    /* Plays all three positions with a box-shrinking plan against the real defender: each must end in checkmate. */
    selftest: function (host, assert, api) {
      function box(p) { // squares the black king could reach if White passed forever
        var bk = bkOf(p), seen = {}, todo = [bk], n = 0; seen[bk] = 1;
        while (todo.length) { var x = todo.pop(); n++; KD.forEach(function (d) { var y = step(x, d); if (y < 0 || seen[y]) return; var q = without(p, bk); q[y] = "bK"; if (p[y] && p[y].charAt(0) === "w") return; if (attacked(q, y, "w")) return; seen[y] = 1; todo.push(y); }); }
        return n;
      }
      // the defender always answers the same way, so a best-first search over White's moves finds a mate
      function plan(p0) {
        var open = [[0, p0, []]], seen = {}, n = 0;
        while (open.length && n++ < 40000) {
          open.sort(function (a, b) { return a[0] - b[0]; }); var cur = open.shift(), p = cur[1];
          var ws = whiteMoves(p);
          for (var i = 0; i < ws.length; i++) {
            var q = apply(p, ws[i][0], ws[i][1]), r = blackMoves(q), bk = bkOf(q);
            if (!r.length) { if (attacked(q, bk, "w")) return cur[2].concat([ws[i]]); continue; }
            if (r.some(function (x) { return q[x]; })) continue;
            var after = apply(q, bk, defend(q)), key = JSON.stringify(after); if (seen[key]) continue; seen[key] = 1;
            var wk = +Object.keys(after).filter(function (k) { return after[k] === "wK"; })[0], b2 = bkOf(after);
            open.push([box(after) * 4 + 2 * Math.max(Math.abs(fileOf(wk) - fileOf(b2)), Math.abs(rankOf(wk) - rankOf(b2))) + cur[2].length, after, cur[2].concat([ws[i]])]);
          }
        }
        return null;
      }
      for (var m = 0; m < 3; m++) {
        var line2 = plan(api._pos());
        assert(!!line2, "a mate exists from position " + (m + 1));
        (line2 || []).forEach(function (mv) { if (!api._done()) api._move(nm(mv[0]), nm(mv[1])); });
        assert(/Checkmate/.test(host.textContent), "position " + (m + 1) + " ends in checkmate (" + (line2 || []).length + " moves)");
        var nb = host.querySelector(".pl-actions button"); if (nb) nb.click();
      }
      assert(SS.best("ch-mate") === 3, "three mates give three stars");
    }
  }));

  // ---------- 5d. king and pawn ----------
  // Solve king and pawn against king for a pawn on the e-file: win[stm][wk*64+bk][pawn rank] = moves to a safe promotion, 0 = draw
  var KPK = null;
  function kpk() {
    if (KPK) return KPK;
    var W = new Int16Array(4096 * 8), B = new Int16Array(4096 * 8), E = 4, i, j;
    var ADJ = new Uint8Array(4096), NB = [];
    for (i = 0; i < 64; i++) { NB.push(KD.map(function (d) { return step(i, d); }).filter(function (x) { return x >= 0; })); for (j = 0; j < 64; j++) ADJ[i * 64 + j] = Math.max(Math.abs(fileOf(i) - fileOf(j)), Math.abs(rankOf(i) - rankOf(j))) <= 1 ? 1 : 0; }
    function qline(q, t, wk) { // does a queen on q attack t, with only the white king able to block?
      var df = fileOf(t) - fileOf(q), dr = rankOf(t) - rankOf(q);
      if (t === q || !(df === 0 || dr === 0 || Math.abs(df) === Math.abs(dr))) return false;
      var sf = df > 0 ? 1 : df < 0 ? -1 : 0, sr = dr > 0 ? 1 : dr < 0 ? -1 : 0, x = q;
      while ((x = x + sf + 8 * sr) !== t) if (x === wk) return false;
      return true;
    }
    function qsafe(wk, bk, q) { // black to move after the pawn queens on q: safe if the queen can't be taken and it isn't stalemate
      if (ADJ[bk * 64 + q] && !ADJ[wk * 64 + q]) return false;
      if (qline(q, bk, wk)) return true;
      var n = NB[bk];
      for (var k = 0; k < n.length; k++) { var t = n[k]; if (ADJ[wk * 64 + t]) continue; if (t === q) continue; if (!qline(q, t, wk)) return true; }
      return false;
    }
    var it = 0, ch = true;
    while (ch && it < 300) {
      ch = false; it++;
      for (var wk = 0; wk < 64; wk++) for (var bk = 0; bk < 64; bk++) {
        if (wk === bk || ADJ[wk * 64 + bk]) continue;
        for (var r = 1; r < 7; r++) {
          var ps = r * 8 + E, idx = (wk * 64 + bk) * 8 + r, k, t, v;
          if (wk === ps || bk === ps) continue;
          if (!W[idx]) {
            var win = false, nw = NB[wk];
            for (k = 0; k < nw.length && !win; k++) { t = nw[k]; if (t === ps || ADJ[t * 64 + bk]) continue; v = B[(t * 64 + bk) * 8 + r]; if (v && v < it) win = true; }
            var one = ps + 8;
            if (!win && one !== wk && one !== bk) {
              if (r === 6) win = qsafe(wk, bk, one);
              else { v = B[(wk * 64 + bk) * 8 + r + 1]; if (v && v < it) win = true; }
            }
            if (win) { W[idx] = it; ch = true; }
          }
          if (!B[idx]) {
            var nb = NB[bk], any = false, all = true, pa = ps + 7, pb = ps + 9, pf = fileOf(ps);
            for (k = 0; k < nb.length; k++) {
              t = nb[k]; if (ADJ[wk * 64 + t]) continue;
              if ((t === pa && pf > 0) || (t === pb && pf < 7)) continue;
              any = true; v = t === ps ? 0 : W[(wk * 64 + t) * 8 + r];
              if (!(v && v < it)) { all = false; break; }
            }
            if (any && all) { B[idx] = it; ch = true; }
          }
        }
      }
    }
    KPK = { W: W, B: B };
    return KPK;
  }
  function kstate(p) { var wk, bk, ps; for (var k in p) { if (p[k] === "wK") wk = +k; if (p[k] === "bK") bk = +k; if (p[k] === "wP") ps = +k; } return { wk: wk, bk: bk, ps: ps, i: ps == null ? -1 : (wk * 64 + bk) * 8 + rankOf(ps) }; }
  function kWhite(p) { // white's moves as [from, to]
    var s = kstate(p), out = [];
    KD.forEach(function (d) { var t = step(s.wk, d); if (t >= 0 && t !== s.ps && Math.max(Math.abs(fileOf(t) - fileOf(s.bk)), Math.abs(rankOf(t) - rankOf(s.bk))) > 1) out.push([s.wk, t]); });
    var one = s.ps + 8; if (one !== s.wk && one !== s.bk) { out.push([s.ps, one]); if (rankOf(s.ps) === 1 && s.ps + 16 !== s.wk && s.ps + 16 !== s.bk) out.push([s.ps, s.ps + 16]); }
    return out;
  }
  function kWins(p) { var s = kstate(p); return s.i >= 0 && kpk().B[s.i] > 0; } // black to move, white wins
  var PAWN = [
    { who: "w", ask: "White to move. Win: get the pawn to e8 and make a queen that Black can't take.", tip: "Take the opposition: put your king straight across from Black's, two squares away, with Black to move." },
    { who: "b", ask: "Same position, but Black to move. You're Black: hold the draw.", tip: "Answer every king move by facing White's king, with one square between. Stay in front of the pawn." }
  ];
  SS.add("ch-pawn", SS.custom({
    title: "King and pawn: who has the move?", kind: "Try it", intro: "Requirement 5d: White king d4, pawn e3, Black king e6. The same position wins or draws depending on whose turn it is. The computer plays the other side perfectly.",
    mount: function (body, api) {
      var gi = 0, pos, from = null, done, good = 0, seen = {}, last = {}, plies, ask = h("p.ch-ask"), log = h("p.ch-log", { "aria-live": "polite" }), fb = SS.feedback(), act = h("p.pl-actions");
      var board = Board(function (s) {
        if (done) return; var G = PAWN[gi];
        if (G.who === "w") {
          if (pos[s] && pos[s].charAt(0) === "w") { from = s; var m = Object.assign({}, last); m[s] = "ch-sel"; kWhite(pos).forEach(function (mv) { if (mv[0] === s) m[mv[1]] = "ch-dot"; }); board.mark(m); return; }
          if (from == null || !kWhite(pos).some(function (mv) { return mv[0] === from && mv[1] === s; })) return;
          wMove(from, s);
        } else {
          var bk = kstate(pos).bk, ms = blackMoves(pos);
          if (ms.indexOf(s) < 0) { fb.say(false, "The king can't go there."); return; }
          bMove(bk, s);
        }
      });
      function key() { var s = kstate(pos); return s.wk + "," + s.bk + "," + s.ps; }
      function result(win, why) { done = true; var G = PAWN[gi], ok = G.who === "w" ? win : !win; if (ok) good++; fb.say(ok, why); SS.clear(act); var nb = SS.btn(gi === PAWN.length - 1 ? "See how you did" : "Now the other side", function () { gi++; start(); }); act.appendChild(nb); act.appendChild(SS.btn("Try again", start)); nb.focus({ preventScroll: true }); }
      function wMove(a, b) {
        pos = apply(pos, a, b); from = null; plies++; last = {}; last[a] = "ch-last"; last[b] = "ch-last";
        var s = kstate(pos);
        if (s.ps == null || pos[b] === "wQ") { board.set(pos, last); var p = {}; p[s.wk] = "wK"; p[b] = "wQ"; p[s.bk] = "bK"; var bk = s.bk, adjQ = Math.max(Math.abs(fileOf(bk) - fileOf(b)), Math.abs(rankOf(bk) - rankOf(b))) <= 1, guard = Math.max(Math.abs(fileOf(s.wk) - fileOf(b)), Math.abs(rankOf(s.wk) - rankOf(b))) <= 1; if (adjQ && !guard) return result(false, "The new queen is taken at once. Draw."); if (!blackMoves(p).length && !attacked(p, bk, "w")) return result(false, "Stalemate: Black has no move but isn't in check. Draw."); return result(true, "A new queen, safe from the king. White wins from here."); }
        var ms = blackMoves(pos);
        if (!ms.length) { board.set(pos, last); return result(false, "Stalemate: Black can't move and isn't in check. Draw."); }
        var K = kpk(), best = null, bv = -1;
        ms.forEach(function (t) { var v = t === s.ps ? 1e4 : (K.W[(s.wk * 64 + t) * 8 + rankOf(s.ps)] || 5e3); if (v > bv) { bv = v; best = t; } });
        if (best === s.ps) { pos = apply(pos, s.bk, best); board.set(pos, last); return result(false, "The black king took the pawn. Draw."); }
        pos = apply(pos, s.bk, best); last[s.bk] = "ch-last"; last[best] = "ch-last"; board.set(pos, last); log.textContent = "Black: K" + nm(best);
        var k = key(); seen[k] = (seen[k] || 0) + 1; if (seen[k] >= 3) return result(false, "The same position three times: a draw by repetition.");
        if (plies > 40) return result(false, "Too many moves without a result. Call it a draw, and try a sharper plan.");
        if (K.W[kstate(pos).i] > 0) fb.reset(); else fb.say(null, "From here Black can hold the draw. Play on, or try again and look for a stronger move.");
      }
      function bMove(a, b) {
        var s = kstate(pos);
        if (b === s.ps) { pos = apply(pos, a, b); board.set(pos); return result(false, "You took the pawn. Draw!"); }
        pos = apply(pos, a, b); plies++; last = {}; last[a] = "ch-last"; last[b] = "ch-last"; board.set(pos, last);
        // white's turn: best move by the solved table, or the move that leaves Black the most ways to go wrong
        var K = kpk(), ms = kWhite(pos), best = null, bv = 1e9;
        ms.forEach(function (mv) {
          var q = apply(pos, mv[0], mv[1]), t = kstate(q), v;
          if (t.ps == null || rankOf(mv[1]) === 7) { var bk = t.bk, sq8 = mv[1]; v = Math.max(Math.abs(fileOf(bk) - fileOf(sq8)), Math.abs(rankOf(bk) - rankOf(sq8))) <= 1 && Math.max(Math.abs(fileOf(t.wk) - fileOf(sq8)), Math.abs(rankOf(t.wk) - rankOf(sq8))) > 1 ? 9e8 : 0; }
          else { var bms = blackMoves(q); if (!bms.length) v = 9e8; else v = K.B[t.i] > 0 ? K.B[t.i] : 1000 - bms.filter(function (x) { return x !== t.ps && K.W[(t.wk * 64 + x) * 8 + rankOf(t.ps)] > 0; }).length; }
          if (v < bv) { bv = v; best = mv; }
        });
        var pawn = pos[best[0]] === "wP"; pos = apply(pos, best[0], best[1]); last[best[0]] = "ch-last"; last[best[1]] = "ch-last"; board.set(pos, last);
        log.textContent = "White: " + (pawn ? nm(best[1]) + (rankOf(best[1]) === 7 ? "=Q" : "") : "K" + nm(best[1]));
        if (rankOf(best[1]) === 7 && pawn) { var t = kstate(pos), q8 = best[1], adjQ = Math.max(Math.abs(fileOf(t.bk) - fileOf(q8)), Math.abs(rankOf(t.bk) - rankOf(q8))) <= 1, guard = Math.max(Math.abs(fileOf(t.wk) - fileOf(q8)), Math.abs(rankOf(t.wk) - rankOf(q8))) <= 1; if (!adjQ || guard) return result(true, "White made a queen your king can't reach. That loses. Try to keep facing White's king."); }
        if (!blackMoves(pos).length) return result(false, "Stalemate: you can't move and aren't in check. Draw!");
        var k = key(); seen[k] = (seen[k] || 0) + 1; if (seen[k] >= 3) return result(false, "The same position three times: a draw by repetition. You held it!");
        if (plies > 30) return result(false, "White can't make progress. That's a draw. You held it!");
      }
      function start() {
        SS.clear(act); fb.reset(); done = false; from = null; seen = {}; plies = 0; last = {};
        if (gi === PAWN.length) { api.finish(good, PAWN.length, "<p>The key idea is the <strong>opposition</strong>: kings face each other with one square between, and whoever does not have to move holds it.</p>"); return; }
        var G = PAWN[gi]; pos = parse("wKd4 wPe3 bKe6"); ask.textContent = G.ask; log.textContent = G.tip; board.set(pos);
      }
      body.appendChild(ask); body.appendChild(board.el); body.appendChild(log); body.appendChild(fb); body.appendChild(act); start();
      api._w = function (a, b) { from = sq(a); board.btn[sq(b)].click(); }; api._b = function (b) { board.btn[sq(b)].click(); }; api._pos = function () { return pos; }; api._done = function () { return done; }; api._next = function () { act.querySelector("button").click(); };
    },
    /* Plays the winning side by the table, then the drawing side, and checks both results. */
    selftest: function (host, assert, api) {
      var K = kpk(), g = 0;
      assert(K.B[(sq("e4") * 64 + sq("e6")) * 8 + 2] > 0, "1.Ke4 wins with Black to move");
      assert(!K.B[(sq("d4") * 64 + sq("e6")) * 8 + 2] && K.W[(sq("d4") * 64 + sq("e6")) * 8 + 2] > 0, "the start wins with White to move and draws with Black to move");
      while (!api._done() && g++ < 60) { var p = api._pos(), best = null; kWhite(p).forEach(function (mv) { var q = apply(p, mv[0], mv[1]), t = kstate(q); if (best) return; if (t.ps == null) { best = mv; return; } if (rankOf(mv[1]) === 7 && p[mv[0]] === "wP") { best = mv; return; } if (K.B[t.i] > 0) best = mv; }); var bb = null, bv = 1e9; kWhite(p).forEach(function (mv) { var q = apply(p, mv[0], mv[1]), t = kstate(q); var v = rankOf(mv[1]) === 7 && p[mv[0]] === "wP" ? 0 : K.B[t.i] > 0 ? K.B[t.i] : 1e9; if (v < bv) { bv = v; bb = mv; } }); api._w(nm(bb[0]), nm(bb[1])); }
      assert(/White wins from here/.test(host.textContent), "White wins with the table's moves");
      api._next(); g = 0;
      while (!api._done() && g++ < 60) { var p2 = api._pos(), s = kstate(p2), ms = blackMoves(p2), pick = ms.filter(function (t) { return t === s.ps || !(K.W[(s.wk * 64 + t) * 8 + rankOf(s.ps)] > 0); })[0]; api._b(nm(pick)); }
      assert(/You held it|Draw!/.test(host.textContent), "Black holds the draw");
    }
  }));

  // ---------- draws ----------
  SS.add("ch-draws", SS.sort({
    title: "Is it a draw?", intro: "There are five ways a game can end in a draw. Sort each game by how it ended.", take: 9,
    bins: [{ id: "stale", label: "Stalemate" }, { id: "rep", label: "Threefold repetition" }, { id: "fifty", label: "Fifty-move rule" }, { id: "mat", label: "Not enough to mate" }, { id: "agree", label: "Both agree" }],
    cards: [
      c("Black has only a king, isn't in check, and every square it could go to is attacked", "stale", "It's Black's move and there's no legal move, but no check. That's stalemate, a draw."),
      c("A king trapped in the corner, not in check, with a pawn blocked in front of it and no other moves", "stale", "No legal move and no check is stalemate, even with pieces left."),
      c("The same position comes up for the third time, with the same player to move", "rep", "The player whose move would repeat it can claim a draw."),
      c("A queen keeps checking the king back and forth, and it can't escape the checks", "rep", "Perpetual check usually ends as threefold repetition."),
      c("Fifty moves by each side with no capture and no pawn move", "fifty", "Either player can claim a draw."),
      c("King against king", "mat", "Neither side can ever checkmate."),
      c("King and bishop against king", "mat", "A bishop and king can't force mate. Neither can a knight and king."),
      c("One player offers a draw on their own turn, and the other says yes", "agree", "Make your move, then offer. Your opponent can accept or play on."),
      c("Both players shake hands on a draw in a position they both think is even", "agree", "A draw by agreement.")
    ]
  }));

  // ---------- tactics ----------
  function tac(str, arrows, hi, d) { return picture(parse(str), { arrows: arrows.map(function (a) { return [sq(a[0]), sq(a[1]), a[2], a[3]]; }), hi: (hi || []).map(sq), d: d }).replace('<svg viewBox="0 0 330 330"', '<svg viewBox="0 0 330 330" width="165" height="165"'); }
  SS.add("ch-tactics", SS.match({
    title: "Name that tactic", intro: "Match each picture to the tactic it shows. The arrows show the attack.", left: "Position", right: "Tactic", take: 5,
    pairs: [
      [tac("wNc7 bKe8 bRa8 wKg1", [["c7", "e8"], ["c7", "a8"]], ["c7"], "A white knight on c7 attacks the black king and rook at once"), "Fork", "One piece attacks two at once. The king must move, and the knight takes the rook."],
      [tac("wBb5 bNc6 bKe8 wKg1", [["b5", "e8"]], ["c6"], "A white bishop attacks a knight that stands in front of the black king"), "Pin", "The knight can't move, or its own king would be in check."],
      [tac("wRe1 bKe5 bQe8 wKg1", [["e1", "e8"]], ["e5", "e8"], "A white rook checks the black king with the black queen behind it"), "Skewer", "Like a pin, but the more valuable piece is in front. When the king moves, the rook takes the queen."],
      [tac("wBb2 wNd4 bQg7 bKg8 wKg1", [["d4", "f5", "#2F6FA8", 1], ["b2", "g7"]], ["d4"], "A knight steps off the long diagonal, revealing a bishop's attack on the queen"), "Discovered attack", "Moving one piece uncovers an attack by another behind it."],
      [tac("wRe1 wNd6 bKe8 wKg1", [["d6", "e8"], ["e1", "e8"]], ["d6"], "A knight gives check and uncovers a rook's check at the same time"), "Double check", "Two pieces give check at once. Blocking or capturing can't stop both, so the king must move."]
    ]
  }));

  // ---------- tournaments ----------
  SS.add("ch-tourney", SS.match({
    title: "Tournament words", intro: "Requirement 6 asks you to explain how tournaments run. Match each word to what it means.", left: "Word", right: "Meaning", take: 7,
    pairs: [
      ["Swiss system", "Everyone plays every round. You're paired with someone on the same score, and never the same opponent twice.", "Good for big events, because only a few rounds are needed."],
      ["Round robin", "Every player plays every other player once.", "Fair but long: 8 players need 7 rounds."],
      ["Pairings", "The list of who plays whom, and with which color, posted before each round.", "Directors also balance White and Black for each player."],
      ["Time control", "How much time each player has on the clock, like 30 minutes plus 5 seconds a move.", "Run out of time and you lose, unless your opponent can't possibly mate."],
      ["Touch-move", "If you touch one of your pieces on purpose, you must move it.", "Say “I adjust” before you straighten a piece."],
      ["Scoring", "A win scores 1, a draw ½ and a loss 0.", "The player with the most points wins."],
      ["Rating", "A number that goes up when you beat players and down when you lose, more for upsets.", "US Chess ratings let directors pair players of similar strength."]
    ]
  }));
})();
