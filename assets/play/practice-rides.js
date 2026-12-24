// needs: art.js think.js cycling.js practice.js
/* Rehearsals for the Cycling skills a Scout has to show or demonstrate: 4c, 4d, 5, 6A1 and 6B1 to 6B2. The steps follow tools/badges/cycling.txt. */
(function () {
  "use strict";
  var B = SS.bikeArt, S = SS.part, sv = SS.scene, cap = SS.caption, g = B.g, line = B.line, rect = B.rect, circ = B.circ, INK = B.ink, GO = "#1E7145", NO = "#C8453A";
  function N(list) { return function (n) { var p = list[Math.min(n, list.length - 1)]; return sv(p[0]() + cap(p[1])); }; }
  function arrow(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), q = function (d) { return [x2 - Math.cos(a + d) * 12, y2 - Math.sin(a + d) * 12]; }; return line([[x1, y1], [x2, y2]], c || GO, 5) + line([q(0.55), [x2, y2], q(-0.55)], c || GO, 5); }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (c || "#B4531A") + '" stroke-width="4" stroke-dasharray="9 6"/>'; }

  // ---------- 4c and 4d: the work stand ----------
  var RED = { col: "#9A3B2E" };
  function shop(x, o) { return rect(0, 0, 360, 280, "#F7F5EF") + rect(0, 240, 360, 40, "#D9D4C7") + line([[118, 240], [118, 80]], "#7A858D", 7) + line([[84, 240], [152, 240]], "#7A858D", 9) + g(86, 160, 1.72, B.bike(Object.assign({}, RED, o))) + (x || ""); }
  function rim(o) { var gap = o.gap || 0, l = 150 - gap - (o.off || 0), r = 210 + gap - (o.off || 0) * 0.2; return rect(0, 0, 360, 280, "#F7F5EF") + '<path d="M152 116V74q28-46 56 0v42z" fill="#33404A"/><path d="M164 158l12 92M196 158l-12 92" stroke="#9AA6AE" stroke-width="3"/><path d="M150 114h60l-6 48h-48z" fill="#C9D3DA" stroke="#66747F" stroke-width="3"/>' + line([[l - 34, 60], [l - 28, 130], [l - 22, 186]], "#7A858D", 13) + line([[r + 34, 60], [r + 28, 130], [r + 22, 186]], "#7A858D", 13) + rect(l - 22, (o.low || 0) + 124, 26, 30, NO, 4, ' stroke="#7A2419" stroke-width="2"') + rect(r - 4, (o.low || 0) + 124, 26, 30, NO, 4, ' stroke="#7A2419" stroke-width="2"') + line([[l - 34, 60], [r + 34, 48]], "#5A6570", 4) + circ(r + 34, 54, 10, "#F2B632", ' stroke="' + INK + '" stroke-width="2"') + (o.x || ""); }
  var brake = N([
    [function () { return rim({ gap: 20 }); }, "The lever pulls almost to the bar"],
    [function () { return rim({ gap: 20, x: ring(124, 139, 28) + ring(236, 139, 28) }); }, "Pads flat on the rim, not on the tire"],
    [function () { return rim({ gap: 11, x: arrow(284, 74, 284, 34) }); }, "Barrel adjuster out a little: pads move in"],
    [function () { return rim({ gap: 5, x: arrow(230, 26, 300, 26) }); }, "Ran out? Pull more cable through"],
    [function () { return rim({ gap: 4 }); }, "Both touch together, and the wheel spins free"]]);
  function cogs(x, o) { var s = rect(0, 0, 360, 280, "#F7F5EF"); [86, 74, 62, 50, 40].forEach(function (r, i) { s += rect(96 + i * 26, 128 - r, 13, r * 2, i === o.on ? "#F2B632" : "#9AA6AE", 4, ' stroke="#5A6570" stroke-width="2"'); }); var cx = 102 + (o.at == null ? o.on : o.at) * 26; return s + line([[cx, 40], [cx, 222]], INK, 7, ' stroke-dasharray="9 5"') + rect(cx - 9, 216, 18, 26, "#33404A", 5) + circ(290, 192, 15, "#F2B632", ' stroke="' + INK + '" stroke-width="3"') + line([[300, 200], [340, 226]], "#5A6570", 5) + rect(262, 60, 54, 34, "#fff", 6, ' stroke="#66747F" stroke-width="2"') + line([[276, 68], [276, 86]], "#5A6570", 5) + line([[300, 68], [300, 86]], "#5A6570", 5) + (x || ""); }
  var gears = N([
    [function () { return shop(ring(86, 170, 44)); }, "Back wheel off the ground, pedals by hand"],
    [function () { return cogs("", { on: 2, at: 2.5 }); }, "One click, but the chain hangs back and clatters"],
    [function () { return cogs(arrow(276, 168, 306, 168) + B.tag(290, 154, "quarter turn out", 13), { on: 2, at: 2 }); }, "Out a quarter turn: it climbs right away"],
    [function () { return cogs(arrow(306, 168, 276, 168) + B.tag(284, 154, "in, if slow to drop", 12), { on: 3, at: 3 }); }, "Slow to drop to a smaller cog? Turn it in"],
    [function () { return cogs(ring(288, 77, 38, NO) + line([[262, 51], [314, 103]], NO, 6), { on: 3 }); }, "Leave the two limit screws alone"]]);
  var LUBE = [[[130, 172, 48], "The chain"], [[92, 176, 34], "Derailleur pivots and little wheels"], [[240, 50, 26], "Lever and brake pivots"], [[128, 76, 28], "Seat post"], [[260, 160, 58], "Rims, discs, pads and tires"]];
  function lube(n) { var z = LUBE[Math.min(n, 4)]; return sv(shop(ring(z[0][0], z[0][1], z[0][2], n === 4 ? NO : null)) + cap(z[1])); }
  SS.add("bk-wrench", SS.rehearse({ title: "At the work stand", kind: "Rehearsal", intro: "Fix lazy brakes, tune sloppy shifting, and find every point that needs oil or grease. Then do it on your own bike.", note: "This is for rim brakes and derailleurs. Disc, drum and coaster brakes and hub gears are adjusted differently, so get someone who knows that kind to show you.", parts: [
    S("Rim brakes", "The brake lever comes almost all the way to the bar before anything happens.", brake, [
      ["What do you look at first?", "The pads: flat on the metal rim, not on the tire, and not worn smooth", "No grooves left means new pads. Adjusting can’t fix that.", [["The brake lever’s color and tape", "Start where the stopping happens, at the pads."], ["The tire tread", "Worth a check, but not the reason the lever is loose."]], 1],
      ["The pads are fine, but they sit far from the rim. What do you turn?", "The barrel adjuster, out a little", "That tightens the cable and moves the pads closer. Then squeeze and check.", [["The wheel’s axle nut", "That holds the wheel on. Leave it tight."], ["The limit screws", "Those are on the derailleur."]], 2],
      ["The adjuster is almost all the way out, and the lever still pulls too far.", "Turn it back in, and pull more cable through at the brake", "Loosen the bolt, pull a little cable through, tighten it, and squeeze hard to test.", [["Keep turning it until it comes off", "Then nothing holds the cable."], ["Oil the pads", "Never. Oil on pads means no brakes."]], 3],
      ["How do you know it’s right?", "Both pads touch at the same time, and the wheel spins without rubbing", "Last test: walk beside the bike and squeeze. It should stop at once.", [["The lever won’t move at all", "That’s too tight. The pads will drag."], ["One pad touches first", "Even them up, or the rim gets pushed sideways."]], 4]
    ], ["Point to the pads, the cable, the barrel adjuster and the cable bolt on a real bike", "Make a brake a little worse, then bring it back", "Say each change before you make it: which part, which way, how much"]),
    S("Derailleur", "Every shift to a bigger cog comes late, with a clatter.", gears, [
      ["How do you set up?", "Get the back wheel off the ground, and turn the pedals by hand", "A stand, or a friend lifting the saddle. Keep fingers away from the chain and spokes.", [["Ride around while you turn the adjuster", "You can’t see the chain, or the road."], ["Turn the bike and shift without pedaling", "The chain moves over only when it’s turning."]], 0],
      ["What’s the test?", "Shift one click. Does the chain move exactly one cog, right away?", "It hangs back. The cable is probably a little loose.", [["Shift through all the gears as fast as you can", "One click at a time shows you where the trouble is."], ["Take the chain off and count the cogs", "The chain has to be on to test it."]], 1],
      ["It’s slow to climb to a bigger cog. Which way?", "Barrel adjuster out, a quarter turn, then try again", "Out is counterclockwise. It tightens the cable.", [["Three full turns out", "Small steps. You’d go right past it."], ["In, a quarter turn", "That loosens the cable and makes this problem worse."]], 2],
      ["Now it climbs well, but it’s slow to drop to a smaller cog.", "Turn it in a little", "A bit less than you turned it out.", [["Turn it out some more", "Then it won’t want to come down at all."], ["Push the chain over with your finger", "Fingers and turning chains don’t mix."]], 3],
      ["There are two small screws on the derailleur. Do you turn those, too?", "No, leave the limit screws alone unless someone who knows is helping", "They keep the chain from falling off the end, into the spokes or the frame.", [["Yes, tighten both all the way", "Then it can’t reach the end cogs."], ["Yes, take them out and clean them", "Then nothing stops the chain at the end."]], 4]
    ], ["Shift through every cog on a stand and listen", "Loosen the adjuster half a turn, then fix it", "Explain to someone why you change only one thing at a time"]),
    S("Oil and grease", "The bike is clean, and there’s cardboard under it. What goes where?", lube, [
      ["The chain?", "Chain lube, one drop on each roller, wait, then wipe off the outside", "About once a week if you ride a lot, and after any wet ride.", [["Thick bearing grease, all over", "It would pick up dirt and make grinding paste."], ["Lube, and leave it dripping", "Wipe the outside. What’s left there only collects dirt."]], 1],
      ["The derailleur’s pivots and little wheels?", "A drop of light oil, when you do the chain", "Move it back and forth so the oil works in.", [["Nothing, they never move", "They move with every shift."], ["A thin coat of grease", "Too thick for those little pivots."]], 2],
      ["The pivots on the levers and brake arms?", "A drop of light oil, wiped, well away from pads and rims", "When they feel stiff or squeak.", [["Spray oil over the whole brake", "It’ll get on the pads and rim. No brakes."], ["Chain lube on the brake pads, too", "Never on the pads."]], 3],
      ["The metal seat post?", "A thin coat of grease, about once a year", "It keeps the post from getting stuck. Carbon parts use a special paste.", [["Light oil, every ride", "It would slip, and it wouldn’t last."], ["Nothing, it doesn’t turn", "It can still rust in place."]], 4],
      ["Which parts never get any?", "Rims, discs, brake pads and tires", "Finish by checking that all of them are clean and dry.", [["The chain and derailleur", "Those need it the most."], ["The wheel bearings", "They use bearing grease, about once a year, put in by someone who knows how."]], 4]
    ], ["Touch every point with a dry rag and say what goes there and how often", "Clean and oil a real chain, then wipe it", "Show that the rims, discs and pads stayed clean"])
  ] }));

  // ---------- 5: the empty lot ----------
  function lot(x, bg) { return rect(0, 0, 360, 280, "#D9EAF5") + rect(0, 226, 360, 54, bg || "#8D979E") + x; }
  function side(x, o, more) { return g(x, 187, 1.14, B.ride(Object.assign({ i: 1, shirt: "#1E7145", shirt2: "#175A37" }, o))) + (more || ""); }
  function straddle(x, crank) { var p = B.tube, hip = [50, -52]; return g(x, 187, 1.14, B.bike({ crank: crank }) + p([[hip[0], hip[1]], [44, -10], [38, 30]], "#3B4A56", 11) + p([[35, 32], [47, 33]], "#8A4B2E", 6.5) + p([[56, -96], [60, -112]], B.skin[1], 8) + p([[50, -54], [56, -98]], "#1E7145", 21) + (crank < 0 ? p([[hip[0], hip[1]], [74, -34], [57, -10]], "#526675", 11) + p([[54, -9], [66, -8]], "#8A4B2E", 6.5) : p([[hip[0], hip[1]], [60, -10], [56, 30]], "#526675", 11) + p([[53, 32], [65, 33]], "#8A4B2E", 6.5)) + B.headSide(60, -122, 1) + p([[56, -96], [70, -76], [90, -62]], B.skin[1], 7) + p([[56, -96], [67, -80]], "#1E7145", 10) + p([[90, -62], [91, -62]], B.skin[1], 8.5)); }
  var start = N([
    [function () { return lot(straddle(110, 90)); }, "Both feet down, standing over the frame"],
    [function () { return lot(straddle(110, -40)); }, "One pedal up and forward, ready to push"],
    [function () { return lot(rect(150, 0, 70, 226, "#8D979E") + g(186, 150, 1.4, B.riderTop(0, 0, 0, { i: 1, shirt: "#1E7145", look: true })) + arrow(176, 176, 146, 214)); }, "Look back over your shoulder"],
    [function () { return lot(side(120, { crank: 20 }, arrow(290, 196, 334, 196))); }, "Press down, and sit as you roll"]]);
  var stop = N([
    [function () { return lot(side(60, { crank: 0 }) + rect(318, 222, 8, 14, "#fff")); }, "A chalk line is coming up"],
    [function () { return lot(side(120, { crank: 0 }) + rect(318, 222, 8, 14, "#fff") + ring(236, 108, 24)); }, "Both brakes, squeezed smoothly"],
    [function () { return lot(straddle(150, 90) + rect(318, 222, 8, 14, "#fff")); }, "Off the saddle, one foot down, on the line"],
    [function () { return lot(side(110, { crank: 0, hip: [8, -70], sh: [48, -88] }) + '<path d="M300 226q18-34 44 0z" fill="#F07F2E" stroke="#A34A10" stroke-width="3"/>' + arrow(118, 70, 78, 76)); }, "Emergency: squeeze both hard, hips back"],
    [function () { return lot(side(110, { crank: 0, hip: [8, -70], sh: [48, -88] }) + '<path d="M300 226q18-34 44 0z" fill="#F07F2E" stroke="#A34A10" stroke-width="3"/>' + B.tag(180, 34, "Straight up, no skid", 15)); }, "Not locked: a rolling wheel still steers"]]);
  function top(x, o) { return rect(0, 0, 360, 280, "#A9B2B8") + line([[130, 0], [130, 280]], "#fff", 4, ' stroke-dasharray="14 10"') + line([[230, 0], [230, 280]], "#fff", 4, ' stroke-dasharray="14 10"') + (x || "") + g(o.x || 180, o.y || 160, 1.7, B.riderTop(0, 0, o.deg || 0, { i: 1, shirt: "#1E7145", look: o.look, sig: o.sig })); }
  var FR = '<circle cx="84" cy="224" r="13" fill="#C98F62" stroke="#1B1F1D" stroke-width="2"/>' ;
  var scan = N([
    [function () { return top("", {}); }, "Straight line, loose arms, eyes far ahead"],
    [function () { return top(FR + B.tag(76, 196, "3 fingers?", 13), { look: true }); }, "Look back without drifting"],
    [function () { return top("", { sig: "left" }); }, "Arm straight out, held long enough to see"],
    [function () { return top(FR, { look: true }); }, "Both hands on, and look once more"],
    [function () { return top(arrow(92, 96, 44, 76), { x: 124, y: 110, deg: -40 }); }, "Slow first, look through the turn, and go"]]);
  SS.add("bk-drill", SS.rehearse({ title: "Empty lot drills", kind: "Rehearsal", intro: "Say each skill in order here. Then ride it, helmet on, in an empty lot.", note: "Ride a trike, a handcycle or a recumbent? Your start, stop and signals may work another way. Work out with your counselor how you’ll show each one.", parts: [
    S("Mount and start", "Helmet buckled. You’re about to roll.", start, [
      ["Where do you stand?", "Over the frame, both feet flat, brakes on", "Over the frame, not up on the saddle.", [["On the saddle, on tiptoes", "You’ll tip before you’re moving."], ["Beside the bike, running", "Save that for after your counselor has seen the steady way."]], 0],
      ["Where does the first pedal go?", "Up and a little forward, so your first push is a strong one", "Turn it backward with your foot until it’s there.", [["All the way down", "Then there’s nothing left to push."], ["Straight back", "A push there goes nowhere."]], 1],
      ["Ready to go?", "Look back first", "Every start, every time, even in an empty lot.", [["Look at your feet", "Your feet know where the pedals are. Look for traffic."], ["Go, since you can’t hear a car", "Electric cars and other bikes are quiet."]], 2],
      ["Now?", "Press down on the pedal, and sit as the bike rolls", "The push lifts you onto the saddle.", [["Sit first, then look for the pedal", "You’ll wobble. Push, then sit."], ["Kick along the ground until you’re fast", "One strong push is steadier."]], 3]
    ], ["Ten starts in a row with no wobble", "Start with the other foot", "Start on a small slope"]),
    S("Stop, and stop fast", "You’re rolling toward a chalk line at an easy speed.", stop, [
      ["How do you stop on the line?", "Squeeze both brakes smoothly", "Both together. Slower is easier, so start early.", [["Grab only the front brake", "Too hard, and the back wheel lifts."], ["Drag your feet", "Your shoes aren’t brakes."]], 1],
      ["You’ve almost stopped.", "Step forward off the saddle, and put one foot down", "Front wheel on the line. Set your pedal for the next start.", [["Stay on the saddle and tip over sideways", "Step off it, over the frame."], ["Jump off", "One foot, calmly."]], 2],
      ["Now a cone appears right in front. Emergency stop!", "Squeeze both brakes hard, and slide your hips back", "Braking throws you forward. Moving back keeps both tires pressed down.", [["Swerve without looking", "You could swing in front of a car. Stop first."], ["Lean forward over the bars", "The back wheel will lift."]], 3],
      ["The back wheel starts to skid.", "Ease off that brake a tiny bit, and keep the bike straight up", "A wheel that rolls grips better than one that slides.", [["Squeeze harder", "It’s already locked. More won’t help."], ["Turn the bars", "Turning in a skid puts you on the ground."]], 4]
    ], ["Stop with your front wheel on a line, five times", "Do an emergency stop at walking speed, then a little faster", "Shorten the distance bit by bit"]),
    S("Scan, signal, turn", "You’re riding between two chalk lines, and you want to turn left.", scan, [
      ["What keeps you in a straight line?", "Loose arms, and eyes far ahead", "You steer where you look.", [["Watch your front wheel", "You’ll weave. Look up."], ["Grip hard and lock your elbows", "Every bump goes into the steering."]], 0],
      ["First move of the turn?", "Look back over your left shoulder without drifting", "A friend holds up fingers. Say how many.", [["Signal first, then look", "Look first. The gap may not be there."], ["Glance down at the lane line", "You’re looking for cars, not paint."]], 1],
      ["It’s clear. Next?", "Hold your left arm straight out", "Long enough to be seen. If you can’t ride with one hand yet, look back, slow down, and tell your counselor how you’ll show drivers.", [["A quick flick of the hand", "Drivers won’t catch it."], ["Point at the driver", "Point where you’re going."]], 2],
      ["And before you move?", "Both hands on the bar, and look once more", "Look, signal, look, turn.", [["Turn while you’re still signaling", "You need both hands for the turn and the brakes."], ["Close your eyes and trust them", "Never trust. Look."]], 3],
      ["The turn itself?", "Slow down before it, outside pedal down, and look where you want to go", "Brake before the turn, not in it.", [["Speed up to get it over with", "Slow is steady."], ["Inside pedal down", "It could hit the ground when you lean."]], 4]
    ], ["Ride between two chalk lines a foot apart", "Look back and call out the number of fingers, five times on each side", "Ride figure eights, big ones and then smaller ones", "Shift down before a hill or a stop, not on it"])
  ] }));

  // ---------- 6A1: the street, from above ----------
  var ROAD = "#8D979E", PEOPLE = '<circle cx="0" cy="0" r="8" fill="#6B4329" stroke="#1B1F1D" stroke-width="2"/><path d="M-10 8h20l-2 10h-16z" fill="#5B3A6E" stroke="#1B1F1D" stroke-width="1.5"/>';
  function me(x, y, deg, o) { return g(x, y, 1.12, B.riderTop(0, 0, deg || 0, Object.assign({ i: 1, shirt: "#F2B632" }, o))); }
  function dash(p, c) { return line(p, c || "#F9D84A", 4, ' stroke-dasharray="12 9"'); }
  function corner(x) { return rect(0, 0, 360, 280, "#A9C79B") + rect(110, 0, 150, 280, ROAD) + rect(0, 52, 360, 86, ROAD) + dash([[185, 146], [185, 280]]) + dash([[185, 0], [185, 44]]) + dash([[0, 95], [102, 95]]) + dash([[268, 95], [360, 95]]) + line([[190, 146], [256, 146]], "#fff", 5) + (x || ""); }
  var left = N([
    [function () { return corner(me(244, 222)); }, "You want to turn left. Light traffic"],
    [function () { return corner(me(244, 214, 0, { look: true })); }, "Look back early"],
    [function () { return corner(me(236, 204, 0, { sig: "left" })); }, "Signal, look again"],
    [function () { return corner(me(202, 186, -8) + arrow(244, 226, 212, 212)); }, "Move over in steps, toward the center"],
    [function () { return corner(me(200, 130) + B.car(146, 32, 180, "#4A78A8")); }, "Wait at the center. Oncoming cars go first"],
    [function () { return corner(me(62, 72, -90)); }, "Finish on the right side of the new street"]]);
  var box = N([
    [function () { return corner(me(246, 226) + B.car(210, 236, 0, "#4A78A8") + B.car(146, 30, 180, "#C8453A")); }, "Cars both ways, and no gap to move over"],
    [function () { return corner(me(246, 96) + B.car(210, 226, 0, "#4A78A8")); }, "Straight across, on the right"],
    [function () { return corner(me(278, 34, -90) + B.car(210, 226, 0, "#4A78A8")); }, "Stop at the far corner and turn the bike"],
    [function () { return corner(me(278, 34, -90, { look: true }) + B.car(300, 116, 90, "#5B8C5A") + B.car(58, 74, -90, "#C8453A")); }, "Look all four ways, and wait for your light"],
    [function () { return corner(me(178, 34, -90) + B.car(210, 196, 0, "#4A78A8")); }, "Cross the second street. Walk, or ride if allowed"]]);
  var right = N([
    [function () { return corner(me(244, 226)); }, "You want to turn right"],
    [function () { return corner(me(244, 214, 0, { sig: "right" })); }, "Look, signal, stay in the right part of the lane"],
    [function () { return corner(me(244, 172) + g(276, 128, 1, PEOPLE) + rect(268, 178, 5, 40, "#5A6570") + '<path d="M260 160h20l7 7v14l-7 7h-20l-7-7v-14z" fill="#C8453A" stroke="#fff" stroke-width="2"/>'); }, "Slow or stop. Cars on the left, walkers on the right"],
    [function () { return corner(me(318, 120, 90)); }, "Tight and smooth, no swinging wide"]]);
  function turnlane(x) { return rect(0, 0, 360, 280, "#A9C79B") + rect(80, 0, 126, 280, ROAD) + '<path d="M204 280V186L264 150V0h-60z" fill="' + ROAD + '"/>' + rect(0, 28, 360, 56, ROAD) + dash([[126, 92], [126, 280]]) + line([[204, 92], [204, 150]], "#fff", 4) + '<path d="M232 150v-18q0-10 14-10M240 114l8 8-8 8" stroke="#fff" stroke-width="5" fill="none"/><path d="M166 150v-34M158 124l8-10 8 10" stroke="#fff" stroke-width="5" fill="none"/>' + (x || ""); }
  var only = N([
    [function () { return turnlane(me(190, 224)); }, "You’re going straight. A right-turn-only lane is ahead"],
    [function () { return turnlane(me(190, 218, 0, { look: true })); }, "Look back, well before it starts"],
    [function () { return turnlane(me(170, 206, 0, { sig: "left" })); }, "Signal, and take the lane that goes straight"],
    [function () { return turnlane(me(166, 170) + B.car(218, 206, 26, "#4A78A8", { s: 0.8, sig: "right" })); }, "Turning cars cross behind you, into their lane"],
    [function () { return turnlane(me(166, 60) + B.car(234, 130, 0, "#4A78A8", { s: 0.8, sig: "right" })); }, "Straight through, seen by everybody"]]);
  function parked(x, o) { o = o || {}; return rect(0, 0, 360, 280, "#A9C79B") + rect(60, 0, 220, 280, ROAD) + dash([[140, 0], [140, 280]]) + rect(280, 0, 14, 280, "#D8D4C8") + B.car(256, 214, 0, "#5B8C5A") + (o.empty ? "" : B.car(256, 128, 0, "#C8453A", { door: o.door, who: 2, brake: o.brake })) + B.car(256, 42, 0, "#4A78A8") + (x || ""); }
  var doors = N([
    [function () { return parked(me(214, 222)); }, "Too close. A door could reach you"],
    [function () { return parked(me(186, 190) + arrow(196, 232, 236, 232, NO) + B.tag(128, 240, "3 ft or more", 14)); }, "A full door’s width out"],
    [function () { return parked(me(186, 206), { brake: true }); }, "Someone’s inside, and the brake lights are on"],
    [function () { return parked(me(180, 168), { door: true }); }, "The door opens. You had room"],
    [function () { return parked(me(186, 100) + arrow(186, 66, 186, 26), { empty: true }); }, "Straight past the empty space, no weaving"]]);
  function rails(x) { function r(d) { return line([[0, 34 + d], [360, 166 + d]], "#4B5A46", 8) + line([[0, 34 + d], [360, 166 + d]], "#C9D3DA", 4); } var ties = ""; for (var i = 0; i < 12; i++) ties += line([[12 + i * 31, 30 + i * 11.4], [3 + i * 31, 74 + i * 11.4]], "#6B4329", 8); return rect(0, 0, 360, 280, "#A9C79B") + ties + rect(120, 0, 150, 280, ROAD) + dash([[195, 0], [195, 280]]) + r(0) + r(28) + rect(286, 176, 5, 60, "#5A6570") + line([[272, 160], [306, 186]], "#fff", 9) + line([[306, 160], [272, 186]], "#fff", 9) + (x || ""); }
  var track = N([
    [function () { return rails(me(248, 220)); }, "The rails cross the road on a slant"],
    [function () { return rails(me(248, 218, 0, { look: true }) + B.tag(120, 226, "Look. Listen. Both ways.", 14)); }, "Slow down, earbuds out, look and listen"],
    [function () { return rails(me(214, 192, -20, { look: true }) + arrow(250, 236, 226, 218)); }, "Look back, then swing out"],
    [function () { return rails(me(228, 126, 20) + arrow(238, 92, 252, 54)); }, "Square to the rails, level pedals, no brakes"],
    [function () { return rails(me(248, 30)); }, "Across, and back to your line"]]);
  SS.add("bk-road", SS.rehearse({ title: "Road test rehearsal", kind: "Rehearsal", intro: "These are the parts of the road test, seen from above. Talk through each one, then chalk it in an empty lot before you ride it with your counselor.", note: "The real test is on a real street with your counselor. Any time it doesn’t feel right, stop, get off and walk.", parts: [
    S("Left from the center", "Two-way street, light traffic. You’re turning left.", left, [
      ["When do you start?", "Early, with a look back over your left shoulder", "Half a block ahead, not at the corner.", [["At the corner", "Too late to move over safely."], ["As soon as you hear no cars", "Listening isn’t looking."]], 1],
      ["There’s a gap. Next?", "Signal left, and look again", "Look, signal, look, move.", [["Swing straight over to the center", "Tell people first, and check again."], ["Ring your bell and go", "A bell doesn’t tell drivers where you’re going."]], 2],
      ["How do you get to the center line?", "Smoothly, one step at a time", "If the gap closes, hold your line and wait.", [["Cut across at a sharp angle", "Drivers can’t guess where you’ll end up."], ["Stop in the middle of the lane", "Keep rolling in a line that people can read."]], 3],
      ["You’re at the center, and a car is coming toward you.", "Wait, and let everyone coming at you go first", "Look at the crosswalk on the new street, too.", [["Go. They’ll slow down", "They have the right of way."], ["Wave them to stop", "Don’t direct traffic. Wait."]], 4],
      ["Clear. Where do you finish?", "On the right side of the new street", "Not on the wrong side, and not cutting the corner.", [["In the nearest lane, on the left", "That’s head-on into traffic."], ["On the sidewalk", "You’re a vehicle. Finish in your lane."]], 5]
    ], ["Say it out loud: look, signal, look, move, wait, turn", "Ride it in chalk lanes while a buddy walks the part of the oncoming car", "Tell your counselor when you’d give up this turn"]),
    S("Left in heavy traffic", "Three cars in a row haven’t left a gap, and the corner is close.", box, [
      ["What now?", "Give up on the lane, and ride straight across on the right", "Changing your mind early is a skill.", [["Push over anyway", "No gap means no."], ["Stop in the road and wait", "Keep moving, and use the corner."]], 1],
      ["You’re across. Then?", "Stop at the far corner, out of the way, and turn the bike to the left", "Some cities paint a box for you to wait in.", [["Turn left right away, from where you are", "You’d ride across lanes of moving cars."], ["Go back and try again", "You’re already halfway there."]], 2],
      ["You’re facing the second street. What’s next?", "Look all four ways, and wait for that street’s green light or walk signal", "Your first light doesn’t count for this crossing.", [["Go on the light you just used", "It’s turning red for this direction."], ["Follow the first person who steps out", "Look for yourself."]], 3],
      ["It’s your turn.", "Cross the second street, on foot or riding, the way your counselor asked for", "The merit badge pamphlet has you walk the bike.", [["Ride diagonally to save time", "Straight across, where drivers look."], ["Sprint between cars", "Wait for your light."]], 4]
    ], ["Walk this turn at a real corner before you ride it", "Do it in a chalk intersection", "Ask your counselor whether they want to see you walk or ride it"]),
    S("Right turn", "There’s a stop sign at the corner.", right, [
      ["How do you come up to it?", "Look back, signal right, and stay in the right part of the lane", "Never slip up along the right side of a truck or bus.", [["Move left so you can swing around", "A car could come up on your right."], ["Hug the curb in the gutter", "Glass, grates and a seam live there."]], 1],
      ["What do you look for at the corner?", "Stop, look left for cars and right for people about to cross", "Walkers go first.", [["Only cars from the left", "Someone may be stepping off the curb."], ["Nothing. A right turn is always free", "A stop sign means stop for bikes, too."]], 2],
      ["Now the turn.", "Keep it tight and smooth, into the right side of the street", "Don’t swing wide into the other lane.", [["Swing out wide to keep your speed", "Then you’re facing oncoming cars."], ["Cut over the sidewalk", "People are standing there."]], 3]
    ], ["Ride right turns around a chalk corner without crossing the line", "Say what you see on the left and the right before you go"]),
    S("Right-turn-only lane", "You’re going straight, but a lane for right turns is about to open beside you.", only, [
      ["When do you act?", "Before the turn lane begins, with a look back", "Early is easy. Late is scary.", [["When you reach the light", "By then you’re in the wrong lane."], ["After a car honks", "Be ahead of it."]], 1],
      ["There’s a gap.", "Signal, and move into the lane that goes straight", "A bike lane between the two? That’s your spot.", [["Stay in the turn lane, since it’s empty", "It tells every driver that you’re turning."], ["Ride on the line between the lanes", "Take a lane, or the bike lane, not the paint."]], 2],
      ["A car wants to turn right.", "Hold your line. It crosses behind you into its own lane", "That’s how you stop a right hook.", [["Speed up and block it", "Let it go behind you."], ["Move right to let it pass", "That puts you right in its path."]], 3],
      ["Green light.", "Ride straight through, watching for cars turning left across your path", "They may be looking past you.", [["Turn right after all, then turn around", "You’re in the right place. Go straight."], ["Look only at your front wheel", "Look up, and look around."]], 4]
    ], ["Chalk two lanes with arrows and ride it five times", "Find a corner with your counselor that has one of these lanes and little traffic"]),
    S("Along parked cars", "A long row of parked cars is on your right.", doors, [
      ["Where do you ride?", "A full door’s width out, at least 3 feet", "More when there’s room.", [["Close to the cars, out of the way", "A door opens in half a second."], ["In the opposite lane", "Stay on your own side."]], 1],
      ["What are you reading as you go?", "Heads, brake lights, exhaust and turned wheels", "Any one of them means that somebody may open a door or pull out.", [["The license plates", "They won’t tell you who’s about to move."], ["Your speedometer", "Eyes up."]], 2],
      ["A driver’s head moves.", "Slow down, cover your brakes, and check behind you", "You had the room, so the door missed you.", [["Swerve left at once", "Look first. A car may be passing you."], ["Speed up to get past", "Slower gives you choices."]], 3],
      ["There’s an empty space, then more cars.", "Keep straight on, and don’t duck into the gap", "If you weave in, you vanish. Then you pop out in front of someone.", [["Slide in to let cars pass", "Coming back out is the dangerous part. Pull over and stop if you need to let a line go by."], ["Stop in the gap and wait", "Hold your line."]], 4]
    ], ["Ride a line of cones or chalk marks 3 feet from a curb", "Call out each clue on a real row of parked cars: head, brake light, turned wheel"]),
    S("Railroad tracks", "A marked crossing. No lights are flashing, and the road is dry.", track, [
      ["What do you do before you reach it?", "Slow down, earbuds out, look and listen both ways", "If lights flash or a gate moves, stop well back. Never go around a gate.", [["Speed up to get across faster", "You need time to see and hear a train."], ["Look one way, then ride", "Trains run both ways."]], 1],
      ["The rails cross on a slant. What’s the danger?", "The groove can grab a wheel, so look back and swing out to cross them square", "No room, or wet rails? Get off and walk, stepping over the rails.", [["Nothing. Ride straight along your line", "At a slant, the groove can swallow your tire."], ["Cross along the rail", "That’s the worst angle of all."]], 2],
      ["You’re on the rails.", "Stay loose, stand on level pedals, and don’t brake or turn", "Steel is slippery.", [["Brake, to be careful", "Brake before, never on the rails."], ["Turn the bars to line up better", "Line up before you get there."]], 3],
      ["You’re across.", "Check behind you, and go back to your line", "If a train had just passed, you’d have waited until you could see both ways. There could be a second one.", [["Stop just past the rails to look around", "Get well clear first."], ["Go back and do it again for practice", "Never practice on the tracks. Use chalk lines."]], 4]
    ], ["Cross two slanted chalk lines in an empty lot: look back, swing out, cross square", "Practice the walking way, too", "Cross real tracks only at a marked crossing, with your counselor there"])
  ] }));

  // ---------- 6B: dirt ----------
  function dirt(x, deg, more) { return rect(0, 0, 360, 280, "#DDEBD3") + '<path d="M0 90q50-60 90-20 40-70 100-10 60-50 110 0 30-30 60 0v220H0z" fill="#B7D0A3"/>' + '<g transform="translate(0 ' + -Math.abs(deg || 0) * 0.9 + ') rotate(' + (deg || 0) + ' 180 226)">' + rect(-120, 226, 600, 200, "#B08A5E") + x + "</g>" + (more || ""); }
  function mtb(x, o, tilt, more) { return g(x, 187, 1.14, '<g transform="rotate(' + (tilt || 0) + ' 0 0)">' + B.ride(Object.assign({ i: 3, shirt: "#C8453A", shirt2: "#8E2C24", crank: 0, fat: 8 }, o)) + "</g>") + (more || ""); }
  var NEU = { hip: [34, -78], sh: [61, -100] }, RDY = { hip: [14, -66], sh: [54, -88] }, BACK = { hip: [4, -60], sh: [46, -82] }, FWD = { hip: [46, -78], sh: [74, -103] };
  function front(bikeTilt, bodyTilt) { return g(180, 226, 1.25, '<g transform="rotate(' + bikeTilt + ')">' + rect(-6, -56, 12, 56, INK, 6) + line([[0, -56], [0, -92]], "#17406B", 6) + line([[-34, -92], [34, -92]], INK, 6) + line([[-20, -22], [20, -22]], "#5A6570", 5) + "</g>" + '<g transform="rotate(' + bodyTilt + ')">' + B.tube([[-9, -86], [-22, -56], [-18, -26]], "#526675", 12) + B.tube([[9, -86], [22, -56], [18, -26]], "#526675", 12) + B.tube([[0, -120], [0, -132]], B.skin[3], 9) + '<path d="M-14 -88Q0 -82 14 -88L18 -118Q17 -127 0 -127T-18 -118z" fill="#C8453A" stroke="#7A2419" stroke-width="1"/>' + SS.art.face(0, -148, 19, B.who(3, { helmet: "#F2B632", mood: "ok" })) + '</g>' + (function () { var a = bikeTilt * Math.PI / 180, b = bodyTilt * Math.PI / 180, r = function (x, y, t) { return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; }; return [-1, 1].map(function (k) { var s = r(15 * k, -122, b), hnd = r(32 * k, -92, a); return line([s, [(s[0] + hnd[0]) / 2 + 13 * k, (s[1] + hnd[1]) / 2 + 4], hnd], B.skin[3], 8) + B.tube([s, [s[0] + (hnd[0] - s[0]) * 0.35 + 6 * k, s[1] + (hnd[1] - s[1]) * 0.35 + 2]], "#C8453A", 11); }).join(""); })()); }
  var pos = N([
    [function () { return dirt(mtb(120, NEU)); }, "Neutral: standing, knees and elbows a little bent"],
    [function () { return dirt(mtb(120, RDY)); }, "Ready: lower, hips back, a finger on each brake"],
    [function () { return dirt(front(20, 0)); }, "Side to side: the bike leans, you stay up"],
    [function () { return dirt(mtb(120, BACK, 0, arrow(250, 60, 306, 60))); }, "Push the bike ahead of you"],
    [function () { return dirt(mtb(120, FWD, 0, arrow(306, 60, 250, 60))); }, "Then pull it back under you, like rowing"],
    [function () { return dirt(front(24, 9)); }, "Corner: bike leans more than you do"]]);
  var hill = N([
    [function () { return dirt(mtb(96, {}), -4); }, "A climb is coming, and you’re still spinning easily"],
    [function () { return dirt(mtb(110, { hip: [30, -72], sh: [60, -96] }), -13); }, "Seated, slid forward, chest low"],
    [function () { return dirt(mtb(110, { hip: [44, -84], sh: [72, -108] }), -20); }, "Stand for a few strokes on the short, steep bit"],
    [function () { return dirt(mtb(110, NEU), 5); }, "Over the top: look at the whole hill first"],
    [function () { return dirt(mtb(110, BACK), 19); }, "Crouched, hips back and low, both brakes gently"]]);
  function log(x) { return circ(x, 214, 13, "#8B5A2B", ' stroke="#4E3115" stroke-width="3"') + circ(x, 214, 5, "#C79A66"); }
  var over = N([
    [function () { return dirt(mtb(60, NEU) + log(300)); }, "A log across the trail"],
    [function () { return dirt(mtb(60, RDY) + log(300) + arrow(218, 238, 270, 238)); }, "Straight at it, level pedals"],
    [function () { return dirt(mtb(120, BACK, -15) + log(268)); }, "Front wheel light, up and over"],
    [function () { return dirt(mtb(210 - 60, FWD) + log(212)); }, "Weight forward, and let the back wheel roll up"],
    [function () { return dirt(log(180) + mtb(214 - 10, NEU)); }, "Over, and eyes on the trail ahead"]]);
  var rough = N([
    [function () { return dirt(mtb(110, RDY) + '<path d="M250 226q10-20 26-6 14-22 30 0 10-10 24 6z" fill="#8E999F" stroke="#5A6570" stroke-width="3"/>'); }, "Rocks: ready position, a bit of speed"],
    [function () { var s = ""; for (var i = 0; i < 26; i++) s += circ(14 + i * 13.4, 229 + (i * 7) % 9, 4, i % 2 ? "#8E999F" : "#C9D3DA"); return dirt(mtb(110, NEU) + s); }, "Gravel: loose hands, light brakes, wide turns"],
    [function () { return dirt(mtb(80, NEU) + '<path d="M286 230q6-12 14-3 6-12 16 2" stroke="#6B4329" stroke-width="9" fill="none" stroke-linecap="round"/><g stroke="#5AA7DD" stroke-width="3"><path d="M40 20l-6 16M120 34l-6 16M210 16l-6 16M300 30l-6 16"/></g>'); }, "Wet roots: slow down first, cross them square"],
    [function () { return dirt(g(96, 187, 1.14, B.bike({ col: "#17406B" })) + SS.art.doll(66, 226, B.who(3, { view: "side", k: 1.08, shirt: "#C8453A", pants: "#526675", helmet: "#F2B632", arm: 1.9, feet: [[-18, 0], [16, 0]], hands: [[98, -106], [101, -108]], elbow: [-1, -1] })) + '<path d="M318 226v60h60v-60z" fill="#7DA8C4"/>'); }, "Can’t see a safe way through? Walk it"]]);
  SS.add("bk-dirt", SS.rehearse({ title: "Trail skills rehearsal", kind: "Rehearsal", intro: "Get the positions in your head, then on smooth grass, then on the trail with your counselor.", note: "On a trike, handcycle or recumbent, agree with your counselor on how you’ll show each one. Slow down before every turn, because a wheel can lift.", parts: [
    S("Body positions", "You’re coasting across a field, on level pedals.", pos, [
      ["The ground is easy. What’s your neutral position?", "Standing on level pedals, knees and elbows a little bent, weight on your feet", "Heavy feet, light hands. The bike can bounce without bouncing you.", [["Sitting down, arms locked straight", "Every bump goes right through you."], ["Leaning hard on the bars", "The front wheel can’t find its own way."]], 0],
      ["Rocks ahead. How do you get ready?", "Go lower: hips back, chest down, elbows out, a finger on each brake, eyes well ahead", "The ready position.", [["Stand up as tall as you can", "Low is steady."], ["Look down at your front wheel", "Look where you’ll be in a few seconds."]], 1],
      ["Your counselor calls, “Side to side!”", "Lean the bike left and right under you while your body stays up", "That’s bike and body separation.", [["Lean your body and keep the bike straight", "It’s the other way around."], ["Swerve left and right", "The bike leans. Your path stays straight."]], 2],
      ["“Forward and back!”", "Push the bike ahead of you, then pull it back, like rowing", "It gets each wheel over a bump.", [["Rock your head back and forth", "The bike moves. Your arms and legs do it."], ["Pedal forward, then backward", "Level pedals the whole time."]], 4],
      ["Here comes a corner.", "Slow down before it, look through to the exit, lean the bike more than your body, and press on the outside foot", "On a trike or handcycle, slow down more and just steer.", [["Brake hard in the middle of the turn", "A braking wheel slides. Slow down before."], ["Look at the tree you don’t want to hit", "You go where you look."]], 5]
    ], ["Hold neutral and ready while you coast, ten seconds each", "Have a buddy call out positions in a random order", "Ride a slow figure eight on grass, leaning the bike under you"]),
    S("Up and down", "The trail goes up, gets steep, then drops away.", hill, [
      ["When do you shift?", "Before the climb starts, one or two gears easier, while the pedals still turn fast", "Shift late and the chain grinds under your weight.", [["Halfway up, when it gets hard", "Too late. You’ll stall."], ["Not at all. Push harder", "You’ll be walking soon."]], 0],
      ["It’s a long climb.", "Stay seated, slide toward the front of the saddle, and keep your chest low", "Weight stays on the back wheel, so it grips.", [["Stand the whole way", "You’ll tire, and the wheel can slip."], ["Sit far back and lean back", "The front wheel will wander and lift."]], 1],
      ["A short, steep push.", "Stand for a few strokes, pushing smoothly", "If the back wheel spins, sit or slide back, and don’t stomp.", [["Shift to the hardest gear", "You’ll stop dead."], ["Stand and stomp as hard as you can", "On loose dirt, the wheel just spins."]], 2],
      ["You’re at the top. What comes before you roll down?", "Look at the whole hill, and slow down first", "Too steep for you today? Walk it. Every good rider does.", [["Let go and hope", "Know what’s down there first."], ["Follow the rider ahead, close behind", "If they stop, you’ll hit them."]], 3],
      ["It’s steep and rough on the way down.", "Crouch with your hips back and low, and use both brakes gently", "A locked wheel can’t steer, and it digs a rut in the trail.", [["Sit down and squeeze the front brake", "That’s how riders go over the bars."], ["Lock the back wheel and slide", "You can’t steer, and it tears up the trail."]], 4]
    ], ["Shift before a small hill, five times, without a crunch", "Climb seated, then stand for three strokes, then sit again", "Coast down a smooth slope in the crouch, with room to stop at the bottom"]),
    S("Over a log", "An ankle-high log lies across the trail. You stopped and looked, and the other side is clear.", over, [
      ["How do you line up?", "Straight at it, never at an angle, on level pedals", "At an angle, the tire slides along the log.", [["At a slant, so it’s less steep", "Your wheel will slide out."], ["One pedal down, to push off it", "The low pedal will hit the log."]], 1],
      ["Your front wheel is almost there.", "Shift your weight back, and lift or push the front wheel up", "Push the bike ahead of you.", [["Brake as you touch it", "You’ll stop, and tip over the front."], ["Lean on the bars", "That pins the wheel to the ground."]], 2],
      ["The front wheel lands on the far side.", "Move your weight forward, and let the back wheel roll over", "The same rowing move as on the grass.", [["Stay far back", "The back wheel will hit hard and stop you."], ["Sit down", "The saddle will kick you."]], 3],
      ["You’re over.", "Back to neutral, eyes on the trail ahead", "And if it had looked bad, getting off and lifting the bike over is just as correct.", [["Look back at the log", "The next thing is in front of you."], ["Stop right behind it", "The rider behind you is coming over."]], 4]
    ], ["Roll over a stick, then a branch, then an ankle-high log", "Practice getting off, lifting the bike over and staying on the trail", "Tell your counselor how you decide between riding and walking"]),
    S("Rocks, gravel, roots", "Three kinds of trouble in the next hundred yards.", rough, [
      ["Rocks. What are your eyes on?", "The smooth line, not the rock you’re afraid of", "Ready position and a bit of speed. Too slow, and every rock stops you.", [["The biggest rock", "You’ll ride right into it."], ["Your hands", "Look ahead."]], 0],
      ["Loose gravel.", "Loose hands, light brakes, no sharp turns", "Let the bike wander a little.", [["Grip hard and brake hard", "The front wheel will slide out."], ["Turn quickly to get off it", "Sharp turns on gravel put you down."]], 1],
      ["Wet roots at an angle across the trail.", "Slow down first, then cross them square without braking or turning", "They’re as slick as wet rails.", [["Brake while you’re on top of them", "The wheel slides right away."], ["Ride along the root", "Your tire will slip off sideways."]], 2],
      ["There’s a rocky drop, and you can’t see the bottom.", "Get off and walk it", "Nobody loses points for that. A drop, a road or a tree right behind it always means walk.", [["Go fast, so you clear it", "You don’t know what’s down there."], ["Ride around it, off the trail", "That widens the trail and kills plants. Walk it."]], 3]
    ], ["Ride a patch of gravel with loose hands and no brakes", "Cross roots square, dry ones first", "Pick a line through rocks on foot, then ride it"])
  ] }));
})();
