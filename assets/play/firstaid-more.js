// needs: art.js firstaid.js
/* More first aid patients, one for each kind of trouble in First Aid requirements 1d, 3 to 6, 9, 11 and 13.
   Each case follows the text and sources in tools/badges/first-aid.txt. Change both together.
   Case: [name, title, story, picture, steps [need, ask, say, badge, name], wrong tools, {no}, after, sources] */
(function () {
  "use strict";
  var A = SS.art, K = A.skins, C = SS.cases, T = SS.tools, SORE = A.sore;
  function a(t, u) { return '<a href="' + u + '">' + t + "</a>"; }
  var RC = "https://www.redcross.org/take-a-class/resources/learn-first-aid/", MC = "https://www.mayoclinic.org/first-aid/", ML = "https://medlineplus.gov/ency/article/", CC = "https://my.clevelandclinic.org/health/", CDC = "https://www.cdc.gov/";
  function rc(t, p) { return a("Red Cross: " + t, RC + p); }
  function mc(t, p) { return a("Mayo Clinic: " + t, MC + p); }
  function ml(t, p) { return a("MedlinePlus: " + t, ML + p); }
  function cc(t, p) { return a("Cleveland Clinic: " + t, CC + p); }
  function cdc(t, p) { return a("CDC: " + t, CDC + p); }

  // ---------- things to use ----------
  function tool(id, label, art, no) { T[id] = { label: label, no: no, icon: '<svg viewBox="0 0 48 48" fill="none" stroke="#223" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + art + "</svg>" }; }
  var HEAD = '<circle cx="14" cy="24" r="9" fill="#C98F62"/>', DROP = '<path d="M24 6q13 16 13 24a13 13 0 0 1-26 0q0-8 13-24z" fill="#8CC5EC"/>';
  tool("tilt", "Tilt the head, lift the chin", '<circle cx="22" cy="28" r="11" fill="#A9714B"/><path d="M10 12h20M30 12l-5-5M30 12l-5 5M34 40V26M34 26l-5 5M34 26l5 5" stroke="#3B8A5A" stroke-width="3"/>');
  tool("inhaler", "Their own inhaler", '<path d="M14 6h14v20H14z" fill="#9CCBEA"/><path d="M12 26h18v8h10v8H12z" fill="#2F6FA8"/>', "An inhaler is for the person it was prescribed to, for asthma.");
  tool("situp", "Help them sit upright", '<circle cx="22" cy="10" r="6" fill="#8A5A3B"/><path d="M22 18v14h14v8" stroke="#4A6B8A" stroke-width="8"/><path d="M12 42V22"/>');
  tool("sugar", "Juice or glucose tablets", '<rect x="8" y="14" width="16" height="26" rx="2" fill="#F2A33A"/><path d="M16 14l4-9"/><circle cx="34" cy="22" r="6" fill="#fff"/><circle cx="34" cy="35" r="6" fill="#fff"/>', "Fast sugar is for low blood sugar, in someone awake enough to swallow.");
  tool("naloxone", "Naloxone nasal spray", '<path d="M20 6h8v12h-8z" fill="#fff"/><path d="M12 18h24v6H12z" fill="#C8453A"/><path d="M19 24h10v18H19z" fill="#fff"/>', "Naloxone is for a possible opioid overdose.");
  tool("clear", "Move hard things away", '<rect x="6" y="20" width="16" height="16" rx="2" fill="#B98A4E"/><path d="M28 28h14M42 28l-6-6M42 28l-6 6" stroke="#3B8A5A" stroke-width="3"/>');
  tool("cushion", "Something soft under the head", HEAD + '<path d="M6 34h36v8H6z" fill="#C8453A"/>');
  tool("holddown", "Hold them down", '<path d="M8 30h32v9H8z" fill="#4A6B8A"/><path d="M16 8v18M32 8v18M16 26l-5-6M16 26l5-6M32 26l-5-6M32 26l5-6" stroke="#C8453A" stroke-width="3"/>', "Never hold someone down during a seizure. You could both be hurt.");
  tool("spoon", "Put something in the mouth", '<ellipse cx="14" cy="16" rx="8" ry="10" fill="#C9D3DA"/><path d="M19 23l18 18" stroke-width="4"/>', "Nothing goes in the mouth. It can break teeth or block the airway, and nobody can swallow their tongue.");
  tool("headstill", "Hold the head still", '<circle cx="24" cy="24" r="11" fill="#E0AC7E"/><path d="M6 14q6 10 0 20M42 14q-6 10 0 20" stroke="#8A5A3B" stroke-width="7"/>');
  tool("straighten", "Straighten the neck", '<circle cx="24" cy="12" r="7" fill="#E0AC7E"/><path d="M24 20v20" stroke-width="5"/><path d="M8 24l8-8M40 24l-8-8" stroke="#C8453A" stroke-width="3"/>', "Hold it the way you found it. Pulling or straightening can hurt the spine.");
  tool("triangle", "Tie on a triangular bandage", '<path d="M5 12h38L24 40z" fill="#fff"/><path d="M10 15h28" stroke="#AAB"/>');
  tool("loose", "Cover it loosely, no pressing", '<path d="M7 20q17-14 34 0v12q-17 8-34 0z" fill="#fff"/><path d="M14 8l4 5M34 8l-4 5M24 5v6" stroke="#3B8A5A"/>');
  tool("goggles", "Sunglasses that block UV", '<rect x="4" y="16" width="17" height="14" rx="6" fill="#33404A"/><rect x="27" y="16" width="17" height="14" rx="6" fill="#33404A"/><path d="M21 21h6"/>');
  tool("warmskin", "Warm it with your own skin", '<path d="M10 40q-4-18 8-24M38 40q4-18-8-24" stroke="#A9714B" stroke-width="9"/><path d="M20 36q-3-3 0-7M27 36q-3-3 0-7" stroke="#C8453A"/>');
  tool("snow", "Rub it with snow", '<circle cx="24" cy="24" r="14" fill="#fff"/><path d="M24 12v24M14 18l20 12M34 18L14 30" stroke="#5AA7DD"/>', "Rubbing hurts frozen skin, and snow makes it colder.");
  tool("fire", "Hold it near the campfire", '<path d="M24 42c-10 0-15-8-9-17 2 4 4 4 5 3-3-8 2-15 6-20 0 9 12 12 9 24-1 6-5 10-11 10z" fill="#F2A33A"/>', "Numb skin can't feel a burn. Never warm it by a fire or heater.");
  tool("brush", "Brush off the dry powder", '<path d="M8 34h22v8H8z" fill="#E8D49A"/><path d="M30 34L42 10" stroke="#8A5A3B" stroke-width="5"/><path d="M12 28l-3-6M20 28l-1-7"/>');
  tool("calamine", "Calamine lotion", '<path d="M16 16h16v26H16z" fill="#F6C9D8"/><path d="M19 16V7h10v9" fill="#fff"/><path d="M20 26h8"/>', "Calamine is for an itchy rash, after it's washed.");
  tool("burnplant", "Burn the plants", '<path d="M24 42V24M24 28Q10 26 12 12q12 4 12 16M24 24q0-14 14-14 0 14-14 16" fill="#7DBE5C"/><path d="M8 42q3-6 0-10M40 42q-3-6 0-10" stroke="#C8453A"/>', "The smoke carries the oil and can hurt your lungs. Never burn these plants.");
  tool("poisonhelp", "Ask Poison Help", T.poison ? T.poison.icon.replace(/^<svg[^>]*>|<\/svg>$/g, "") : "");
  tool("askfour", "Ask how they feel", '<path d="M5 8h38v22H22l-8 9v-9H5z" fill="#fff"/><path d="M13 16h22M13 22h15"/>');
  tool("linewalk", "Walk heel to toe in a line", '<path d="M4 38h40" stroke-dasharray="4 5"/><path d="M8 32h11q3 0 3-4l-6-2-2-6H8zM26 32h11q3 0 3-4l-6-2-2-6h-6z" fill="#8A5A3B"/>');
  tool("godown", "Go down now", '<path d="M4 10l14 14 8-6 18 22H4z" fill="#A9B4BC"/><path d="M30 8l12 14M42 22v-9M42 22h-9" stroke="#C8453A" stroke-width="3"/>');
  tool("climb", "Keep going up slowly", '<path d="M4 40L20 14l10 14 6-8 8 20z" fill="#A9B4BC"/><path d="M10 24L22 6M22 6h-8M22 6v8" stroke="#C8453A" stroke-width="3"/>', "Going higher with symptoms can turn it deadly.");
  tool("stop", "Stop and rest here", '<path d="M16 5h16l11 11v16L32 43H16L5 32V16z" fill="#C8453A"/><path d="M14 24h20" stroke="#fff" stroke-width="5"/>');
  tool("stopwater", "Stop the water", '<path d="M15 10h18l-3 30H18z" fill="#BFE0F5"/><path d="M7 41L41 7" stroke="#C8453A" stroke-width="4"/>');
  tool("salty", "Salty snack", '<path d="M10 14h28l-4 28H14z" fill="#E9A15B"/><path d="M12 14q2-8 6-4 4-7 8-1 5-5 10 5" fill="#F4E9A8"/>');
  tool("stretch", "Stretch and rub it gently", '<path d="M6 40h34" /><path d="M8 34L30 28 40 16" stroke="#6B4329" stroke-width="7"/><path d="M34 34h9M43 34l-4-4M43 34l-4 4" stroke="#3B8A5A" stroke-width="3"/>');
  tool("theirmeds", "Their own heart medicine", '<path d="M15 14h18v28H15z" fill="#F2A33A"/><rect x="13" y="7" width="22" height="8" fill="#fff"/><path d="M19 24h10v10H19z" fill="#fff"/>');
  tool("cup", "Tape a paper cup over it", '<path d="M14 40L10 12h28l-4 28z" fill="#fff"/><path d="M11 18h26" stroke="#C8453A"/>');
  tool("othereye", "Cover the other eye too", '<path d="M5 24q19-20 38 0-19 18-38 0z" fill="#fff"/><path d="M8 12h32v24H8z" fill="#fff" opacity=".85"/>');
  tool("flush15", "Rinse for 15 minutes or more", DROP + '<text x="24" y="35" font-size="13" font-weight="700" fill="#223" stroke="none" text-anchor="middle" font-family="Arial">15</text>');
  tool("crown", "Pick it up by the white part", '<path d="M12 8q12-6 24 0 4 10-1 18l-3 16q-4 0-5-10h-6q-1 10-5 10l-3-16q-5-8-1-18z" fill="#fff"/><path d="M4 14h8M36 14h8" stroke="#3B8A5A" stroke-width="4"/>');
  tool("root", "Scrub the root clean", '<path d="M12 8q12-6 24 0 4 10-1 18l-3 16q-4 0-5-10h-6q-1 10-5 10l-3-16q-5-8-1-18z" fill="#fff"/><path d="M4 34h10M34 34h10" stroke="#C8453A" stroke-width="4"/>', "The root has living cells the tooth needs. Don't touch or scrub it.");
  tool("socket", "Set it back in the socket", '<path d="M4 30h40v12H4z" fill="#E5836B"/><path d="M16 6q8-4 16 0 2 8-1 13l-2 11q-3 0-3-7h-4q0 7-3 7l-2-11q-3-5-1-13z" fill="#fff"/>');
  tool("milk", "Keep it in cow's milk", '<path d="M14 18l4-10h12l4 10v24H14z" fill="#fff"/><path d="M14 28h20v14H14z" fill="#DDEBF5"/><path d="M14 18h20"/>');
  tool("tapwater", "Keep it in water", '<path d="M14 10h20l-3 32H17z" fill="#BFE0F5"/><path d="M15 18h18" stroke="#3E8FCB"/>', "Water harms the living cells on the root. Milk or their own saliva is better.");
  tool("bitegauze", "Bite gently on gauze", '<path d="M6 14q18-10 36 0v6H6zM6 34q18 10 36 0v-6H6z" fill="#F6C9BC"/><rect x="14" y="20" width="20" height="8" rx="4" fill="#fff"/>');
  tool("washhands", "Wash your hands for 20 seconds", '<path d="M8 32q10-14 16-8 6-6 16 8-8 10-16 6-8 4-16-6z" fill="#A9714B"/><circle cx="16" cy="12" r="4" fill="#DDF1FB"/><circle cx="28" cy="8" r="3" fill="#DDF1FB"/><circle cx="35" cy="15" r="4" fill="#DDF1FB"/>');
  tool("stopmeds", "Medicine to stop it", '<rect x="8" y="18" width="32" height="12" rx="6" fill="#fff"/><path d="M24 18v12h10a6 6 0 0 0 0-12z" fill="#C8453A"/>', "Don't give medicine for this unless a doctor says to.");
  tool("kneesbent", "Lie down with knees bent", '<circle cx="8" cy="30" r="5" fill="#C98F62"/><path d="M14 33h14l6-14 7 14" stroke="#4A6B8A" stroke-width="7"/><path d="M3 41h42"/>');
  tool("pressbelly", "Press on the sore spot", '<path d="M8 32q16-12 32 0v10H8z" fill="#C98F62"/><path d="M24 6v18M24 24l-6-6M24 24l6-6" stroke="#C8453A" stroke-width="4"/>', "Pressing hurts and can make it worse. Let them point instead.");
  tool("food", "Give them something to eat", '<path d="M8 26h32q-2 14-16 14T8 26z" fill="#fff"/><path d="M12 26q4-12 12-12t12 12" fill="#E9A15B"/>', "No food or drink. They may need surgery, or could choke.");
  tool("breaths", "2 rescue breaths", '<circle cx="13" cy="30" r="9" fill="#6B4329"/><circle cx="34" cy="16" r="9" fill="#F2C9A5"/><path d="M27 22l-6 5" stroke="#3E8FCB" stroke-width="4"/>');
  tool("getout", "Get trained help to bring them out", '<path d="M4 32q5-5 10 0t10 0 10 0 10 0M4 40q5-5 10 0t10 0 10 0 10 0" stroke="#3E8FCB"/><circle cx="24" cy="14" r="9" fill="none" stroke="#C8453A" stroke-width="6"/>');
  tool("sleepoff", "Let them sleep it off", '<circle cx="12" cy="30" r="6" fill="#C98F62"/><path d="M20 34h22" stroke="#4A6B8A" stroke-width="8"/><path d="M24 8h8l-8 10h8M36 4h6l-6 7h6"/>', "People die this way. Their breathing can stop while they sleep.");
  tool("coffee", "Coffee and a cold shower", '<path d="M8 18h24v14q0 8-8 8h-8q-8 0-8-8zM32 21h5q4 0 4 5t-9 6" fill="#8A5A3B"/>', "Neither one works. Only time and a hospital help.");
  tool("wrapfirm", "Snug elastic wrap", '<path d="M6 24h36" stroke="#A9714B" stroke-width="16"/><path d="M12 15l6 18M20 15l6 18M28 15l6 18" stroke="#F4E3C8" stroke-width="5"/>');
  tool("prop", "Rest it and raise it", '<path d="M4 40h40"/><rect x="24" y="24" width="18" height="15" rx="4" fill="#B4531A"/><path d="M6 32l28-14" stroke="#A9714B" stroke-width="8"/>');
  tool("letgo", "Cool it with water first", T.water.icon.replace(/^<svg[^>]*>|<\/svg>$/g, ""));
  tool("dressred", "Tell the doctor by tonight", '<rect x="8" y="14" width="32" height="25" rx="4" fill="#fff"/><path d="M24 20v13M17.5 26.500h13" stroke="#C8453A" stroke-width="5"/>');

  // ---------- pictures ----------
  function B(d, st) { return A.badges(st.filter(function (s) { return s[3] && [].concat(s[0]).every(function (n) { return d[n]; }); }).map(function (s) { return s[3]; }).slice(-3)); }
  /* o: {who, shirt, mood, fix (tool that makes them feel better), pale, over(d, fixed), tilt(d)} */
  function bust(o) { return function (d, st) { var ok = !!d[o.fix]; return A.wrap((o.bg ? o.bg(d) : "") + A.bust(A.who(o.who, { shirt: o.shirt, pale: o.pale && !ok, red: o.red && !ok, mood: ok ? o.end || "ok" : o.mood || "worry", tilt: o.tilt ? o.tilt(d) : 0, over: o.over ? o.over(d, ok) : "" })) + (o.top ? o.top(d, ok) : "") + B(d, st)); }; }
  function lying(o) { return function (d, st) { var ok = !!d[o.fix], p = A.who(o.who); return A.wrap((o.bg || "") + A.lying({ skin: p.skin, hair: p.hair, style: p.style, cloth: p.cloth, glasses: p.glasses, aid: p.aid, rescuer: d.cpr && !d.aed ? A.who(o.who === 8 ? 0 : 8, { shirt: "#B4531A" }) : null, pale: o.pale && !ok, shirt: o.shirt, feetUp: o.up && d[o.up], blanket: d.blanket, over: o.over ? o.over(d, ok) : "" }) + B(d, st)); }; }
  /* on their side, face toward us */
  function side(i, shirt, x) { return A.recovery(A.who(i, { shirt: shirt })) + (x || ""); }
  function limb(kind, i, f) { return function (d, st) { return A.wrap(A[kind](K[i]) + f(d, K[i]) + B(d, st)); }; }
  function spot(x, y, rx, ry, skin, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + SORE(skin) + '" opacity="' + (o || 0.5) + '"/>'; }
  function words(x, y, list) { return '<g font-family="\'Source Sans 3\', Arial, sans-serif" font-size="16" font-weight="700" fill="#1F4D3A">' + list.map(function (t, i) { return '<text x="' + x + '" y="' + (y + i * 21) + '">' + t + "</text>"; }).join("") + "</g>"; }
  function drops(x, y) { return '<g fill="#7DB9E8" stroke="#3E7FB1" stroke-width="2">' + [[0, 0], [118, 12], [-8, 46], [126, 58]].map(function (p) { return '<path d="M' + (x + p[0]) + " " + (y + p[1]) + 'q7 10 0 15-7-5 0-15z"/>'; }).join("") + "</g>"; }
  function drink(col) { return '<path d="M214 196h34l-5 46h-24z" fill="' + (col || "#BFE0F5") + '" stroke="#33404A" stroke-width="3"/><path d="M236 196l8-30" stroke="#C8453A" stroke-width="5" stroke-linecap="round"/>'; }
  var SNOW = A.backdrop("snow");

  function add(key, c) {
    var wrong = c[5], st = c[4], early = c[9] || {};
    C[key] = { name: c[0], title: c[1], story: c[2], tools: st.reduce(function (l, s) { return l.concat(s[0]); }, []).concat(wrong).filter(function (x, i, l) { return l.indexOf(x) === i; }), no: c[6] || {}, early: early,
      art: function (d) { return c[3](d, st); }, steps: st.map(function (s) { return { need: s[0], ask: s[1], say: s[2], name: s[4], mid: s[5] }; }), after: c[7], src: c[8] };
  }

  // ---------- 1d ----------
  add("snore", ["Won't wake up", "Snoring by the tent", "A Scout is flat on their back and won't wake up. Nobody saw a fall, and there's no sign of an injury. You hear a snoring, gurgling sound.", function (d, st) { return A.wrap((d.recovery ? side(3, "#1E7145") : A.lying(A.who(3, { shirt: "#1E7145", over: d.tilt ? '<path d="M44 128q-26 12-26 40M18 168l-7-9M18 168l9-6" stroke="#1E7145" stroke-width="5" fill="none" stroke-linecap="round"/>' : "" }))) + B(d, st)); }, [
    ["scene", "What's first, always?", "Look for danger before you go in. All clear.", null],
    ["check", "Now find out what you have.", "Tap and shout. No answer. Look, listen and feel for 5 to 10 seconds: the chest moves, but it's noisy.", "Breathing, but noisy"],
    ["tilt", "Snoring means the airway is partly blocked. Open it.", "One hand on the forehead, two fingers under the bony part of the chin, and tip the head back. That lifts the tongue off the back of the throat.", "Airway open"],
    ["phone", "The snoring stopped. Who needs to know?", "Anyone who won't wake up needs 911. Send someone if you can.", "911 called"],
    ["recovery", "They're breathing normally now. How do you leave them?", "On their side, so that the tongue and any vomit fall away from the airway. Keep checking the breathing until help takes over.", "On their side"]], ["cpr", "drinkwater", "cushion", "wait"], { cpr: "They're breathing. CPR is for someone who isn't, or who only gasps.", cushion: "A pillow bends the neck forward and closes the airway more.", drinkwater: "Never give a drink to someone who won't wake up." },
    "If the neck, back, hip or pelvis may be hurt, tip the head as little as you can, and don't roll them unless they're vomiting or in danger.", rc("unresponsive and breathing", "unresponsive-and-breathing-person")]);
  add("struggle", ["Can't catch a breath", "Hunched over at the trailhead", "A hiker is awake, leaning forward, and can only say two or three words at a time.", bust({ who: 7, shirt: "#2F6FA8", mood: "panic", fix: "breathe", end: "worry", tilt: function (d) { return d.situp ? 0 : 12; } }), [
    ["askfour", "Check the airway and breathing. How?", "\"Are you choking?\" They shake their head and answer in short bits, so some air is moving. Look and listen for wheezing.", "Air is moving"],
    ["phone", "They can hardly speak. Next?", "Trouble breathing is always a 911 call.", "911 called"],
    ["situp", "How should they sit?", "However breathing is easiest, which is usually upright and leaning a little forward. Loosen tight clothes and pack straps.", "Sitting up"],
    ["breathe", "What can you do until help comes?", "Stay close, breathe slowly with them, and ask if they carry an inhaler or epinephrine. Keep checking.", "Coached, watched"]], ["liedown", "thrusts", "walkoff", "cpr"], { liedown: "Flat on the back makes breathing harder.", thrusts: "They can talk, so nothing is blocking the airway completely." },
    "If they stop breathing or only gasp, start CPR.", rc("asthma attack", "asthma-attack")]);

  // ---------- 3 ----------
  add("bruise", ["Bruise", "Elbow, meet picnic table", "The skin isn't broken, but the forearm is sore and starting to swell.", limb("arm", 3, function (d, s) { return '<ellipse cx="164" cy="146" rx="32" ry="21" fill="#5B2A5E" opacity=".5"/><ellipse cx="164" cy="146" rx="18" ry="12" fill="#3E1B44" opacity=".45"/>' + (d.wrapfirm ? '<path d="M118 112h92v72h-92z" fill="#F4E3C8" stroke="#B4834F" stroke-width="3"/><path d="M118 130h92M118 148h92M118 166h92" stroke="#B4834F" stroke-width="2"/>' : d.cold ? A.cold(164, 146, 6) : ""); }), [
    ["prop", "What does the arm need?", "Stop using it, and prop it up on a pack.", "Resting, raised"],
    ["cold", "How do you slow the swelling?", "A cold pack in a thin towel, for up to 20 minutes at a time. Do it several times a day for the first day or two.", "Cold, 20 minutes"],
    ["wrapfirm", "It's still puffy.", "A snug elastic wrap helps with swelling. Check the fingers: warm, pink inside the nails, no tingling.", "Wrapped, fingers fine"]], ["ice", "rub", "pop", "walkoff"], { pop: "Never cut or poke a bruise or a lump of blood." },
    "Get help if it's very swollen, if a lump forms, or if it still hurts after three days. A big, hard, painful area, or a bruise on the belly or head with other signs, means 911.", mc("bruises", "first-aid-bruise/basics/art-20056663")]);
  add("chem", ["Chemical burn", "The drain cleaner spilled", "Dry drain cleaner is all over a helper's sleeve and forearm. The skin under it stings.", limb("arm", 0, function (d, s) { return spot(168, 146, 40, 24, s, 0.4) + (d.brush ? "" : '<g fill="#fff" stroke="#9AA7B1" stroke-width="1.5">' + [[128, 132], [146, 150], [160, 126], [176, 158], [190, 136], [204, 152], [150, 168], [182, 120]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="9" height="8"/>'; }).join("") + "</g>") + (d.flush15 && !d.loose ? A.water(166, 78, 56) : "") + (d.loose ? A.gauze(166, 146, 104, 70, 0) : ""); }), [
    ["gloves", "Before you touch them?", "Gloves on, or you'll have two people with burns.", "Gloves on"],
    ["brush", "It's a dry powder.", "Brush it off first, away from both of you. Some powders burn harder when they get wet. Then take off the sleeve and anything else it touched.", "Powder off", "Brush it off, sleeve off"],
    ["flush15", "Now the water.", "Lots of cool running water. The Red Cross says at least 15 minutes, and Mayo Clinic says at least 20.", "Rinsed a long time"],
    ["loose", "The stinging has faded.", "Cover it loosely with something clean and dry. Keep the container, so you can say what it was.", "Covered"],
    ["poison", "Who can tell you what to do about this one?", "Poison Help knows the product: 1-800-222-1222. Call 911 for a burn that's large, deep, or on the face, hands, feet or groin.", "Poison Help called"]], ["water", "ointment", "butter", "wait"], { water: "Water before you've brushed off dry powder can make it react. Brush first.", ointment: "Nothing goes on a chemical burn but water and then a clean cover." },
    "In an eye, start rinsing at once and don't stop until help takes over.", mc("chemical burns", "first-aid-chemical-burns/basics/ART-20056667?p=1") + "; " + rc("burns", "burns")]);
  add("elec", ["Electrical burn", "Sparks behind the stage", "A volunteer got a shock from a damaged cord. They're awake, sitting back from it, with a small burn on one palm. The cord is still plugged in.", function (d, st) { return A.wrap(A.palm(K[4]) + '<ellipse cx="182" cy="206" rx="15" ry="11" fill="#3A2A20" opacity=".8"/>' + spot(182, 206, 26, 20, K[4], 0.35) + (d.loose ? A.gauze(182, 206, 88, 70, 0) : d.water ? A.water(184, 130, 60) : "") + (d.poweroff ? "" : '<path d="M20 70q40-30 60 10t50-6" stroke="#33404A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M118 40l-10 18h14l-10 18" stroke="#F2A33A" stroke-width="5" fill="none"/>') + B(d, st)); }, [
    ["poweroff", "What do you do before you touch them?", "Cut the power at the breaker or the plug. A person or a floor can still be live.", "Power off"],
    ["phone", "It's only a small mark. Do you call?", "Yes. The mark can be tiny and the damage inside big, and the heart can be upset later.", "911 called"],
    ["check", "What do you check?", "Breathing and alertness, over and over. Be ready to start CPR. Look for a second mark where the current came out.", "Breathing, two marks"],
    ["water", "Now the burn.", "Cool running water for at least 15 minutes, well away from the cord.", "Burn cooled"],
    ["loose", "Last?", "Cover it loosely with something clean and dry. Everyone who gets a shock should see a doctor.", "Covered"]], ["grab", "ice", "butter", "wait"], { wait: "Heart trouble can show up after the shock. Don't wait." },
    "Stay at least 20 feet from a downed power line, and let the power company shut it off.", mc("electrical shock", "first-aid-electrical-shocks/basics/art-20056695")]);
  add("snoweye", ["Snow blindness", "Bright day, no goggles", "After a sunny day on the snow, a skier's eyes are watering, gritty and sore, and light hurts.", bust({ who: 1, shirt: "#C8453A", fix: "wetcloth", bg: function (d) { return d.darkroom ? '<rect width="360" height="280" fill="#4B5A66"/>' : SNOW; }, over: function (d, ok) { return ok ? '<path d="M112 100q68-12 136 0v44q-68 10-136 0z" fill="#9CCBEA" stroke="#3E7FB1" stroke-width="3"/>' : '<path d="M150 136v14M210 136v14" stroke="#5AA7DD" stroke-width="5" stroke-linecap="round"/>'; } }), [
    ["darkroom", "It's a sunburn of the eyes. Where should they be?", "Out of the light. Go indoors or into a dark tent.", "Out of the light"],
    ["contacts", "Anything to take out?", "Contact lenses, with clean hands. And no rubbing.", "Contacts out"],
    ["wetcloth", "What helps the pain?", "A cool, damp cloth over closed eyes.", "Cool cloth", "Cool cloth over closed eyes"],
    ["goggles", "How do you keep it from happening again?", "Wraparound sunglasses or goggles that block 99% to 100% of UV, even on cloudy days, on snow, sand and water.", "Goggles tomorrow"]], ["rub", "moresun", "pullout", "hotwater"], { rub: "Rubbing scratches eyes that are already sore." },
    "It usually clears within two days. See a doctor for lost vision or pain that lasts longer.", cc("ultraviolet keratitis", "articles/ultraviolet-keratitis"), {  }]);
  add("trench", ["Immersion foot", "Three days of wet boots", "It never froze, but these feet have been wet since Friday. They're numb, swollen and blotchy.", limb("foot", 1, function (d, s) { return '<ellipse cx="200" cy="212" rx="74" ry="24" fill="#8C8797" opacity="' + (d.lukewarm ? 0.12 : 0.45) + '"/>' + (d.dry ? "" : '<g stroke="#5AA7DD" stroke-width="5" stroke-linecap="round"><path d="M150 236v10M196 240v10M244 238v10"/></g><path d="M84 40h90v110H84z" fill="#6B7A82" stroke="#33404A" stroke-width="3"/>'); }), [
    ["dry", "What comes first?", "Boots and wet socks off.", "Wet socks off", "Boots and wet socks off"],
    ["soap", "And then?", "Wash them gently and pat them completely dry, toes too.", "Clean and dry", "Wash and dry them"],
    ["lukewarm", "How do you warm them?", "Slowly, in warm water, never hot. They're too numb to feel a burn.", "Warmed slowly"],
    ["raise", "Can they hike out?", "Feet up, and stay off them.", "Feet up"],
    ["adult", "Is that the end of it?", "No. They need medical care, because damaged skin can get infected.", "Getting care"]], ["fire", "rub", "walkoff", "hotwater"], {},
    "Prevent it with dry socks at midday and at bedtime. It can happen at 60°F.", a("CDC NIOSH: cold-related illnesses", CDC + "niosh/cold-stress/about/related-illness.html")]);
  add("frostnip", ["Frostnip", "Numb fingertips at the sled race", "The fingertips tingled, and now they're numb. The skin is still soft.", function (d, st) { return A.wrap(A.palm(K[2], d.warmskin ? "" : A.mix(A.palmside(K[2]), "#C9D3DA", 0.7)) + (d.blanket ? '<path d="M92 260V96q0-50 86-50t86 50v164z" fill="#C8453A" stroke="#8E2C24" stroke-width="4"/><path d="M92 226h172" stroke="#F0B8A8" stroke-width="8"/>' : "") + B(d, st)); }, [
    ["freshair", "The first move?", "Get out of the wind and cold.", "Out of the wind", "Get out of the cold"],
    ["rings", "Before they swell?", "Wet gloves and rings off.", "Rings, wet gloves off", "Wet gloves and rings off"],
    ["warmskin", "How do you warm them?", "Skin to skin works for frostnip: fingers in their own armpits. Feeling comes back with some tingling.", "Feeling is back"],
    ["blanket", "Back outside later?", "Dry mittens, and check each other's fingers and faces. Frostnip is the last warning before frostbite.", "Dry mittens", "Dry mittens on"]], ["snow", "fire", "rub", "hotwater"], {},
    "Hard, waxy skin, or feeling that doesn't come back, is frostbite. Treat it that way and get medical care.", mc("frostbite", "first-aid-frostbite/basics/art-20056653")]);
  add("rope", ["Rope burn", "The line ran", "A Scout grabbed a running rope. The palm is hot, raw and stinging.", function (d, st) { return A.wrap(A.palm(K[1]) + (d.bandage ? '<path d="M120 170h118v44H120z" fill="#F4E3C8" stroke="#B4834F" stroke-width="3" transform="rotate(-8 178 192)"/>' : '<path d="M136 178q46 16 86-7" stroke="' + SORE(K[1]) + '" stroke-width="20" opacity=".6" fill="none" stroke-linecap="round"/>' + (d.jelly ? '<path d="M136 178q46 16 86-7" stroke="#FFF6C8" stroke-width="12" opacity=".6" fill="none"/>' : "")) + (d.letgo && !d.soap ? A.water(180, 112, 60) : "") + B(d, st)); }, [
    ["letgo", "It's still hot from the friction.", "Cool running water first, the way you'd treat any burn.", "Cooled"],
    ["soap", "Bits of rope are in it.", "Wash it gently, and pat it dry.", "Washed, patted dry", "Wash it gently"],
    ["jelly", "It's clean and raw.", "A thin layer of petroleum jelly keeps it from sticking.", "Petroleum jelly"],
    ["bandage", "Finish.", "Cover it like a scrape and change it every day. Next time: gloves, and let go of a running rope.", "Covered"]], ["peroxide", "ice", "pop", "rub"], {},
    "Chafing from clothes or a pack gets the same care. Stop the rubbing, wash, dry, and add a thin layer of jelly.", cc("chafing", "diseases/23517-chafing"), { jelly: "Cool it and clean it first, or you'll seal in the heat and dirt." }]);
  add("splinter", ["Splinter", "Old dock, bare hands", "A sliver of wood is stuck in the palm. One end is sticking out.", function (d, st) { return A.wrap(A.palm(K[5]) + (d.bandage ? A.strip(176, 190, 84, 20) : spot(176, 190, 16, 12, K[5], 0.4) + (d.tweezers ? "" : '<path d="M168 196l26-22" stroke="#5E3F28" stroke-width="6" stroke-linecap="round"/>')) + B(d, st)); }, [
    ["washhands", "Before you start?", "Clean hands first.", null],
    ["soap", "And the skin around it?", "Wash it with soap and water, and pat it dry.", "Skin clean"],
    ["tweezers", "Now get it out.", "Clean tweezers, close to the skin, and pull at the same angle it went in.", "Out in one piece"],
    ["rinse", "It's out.", "Wash it again. Squeeze lightly to let it bleed a drop.", "Rinsed"],
    ["bandage", "Last?", "Cover it, and watch for infection.", "Covered"]], ["match", "pop", "rub", "gloves"], { pop: "Digging makes a bigger hole. Leave a deep one for a professional." },
    "Leave it for a professional if it's deep, near the eye, or won't come out.", mc("object in the skin", "first-aid-splinters/basics/art-20056604")]);
  add("ivy", ["Poison ivy", "Three leaves, too late", "A Scout just walked through a patch of poison ivy in shorts. There's no rash yet.", limb("knee", 2, function (d, s) { return (d.soap ? "" : '<g fill="#5E8F3C" stroke="#33561D" stroke-width="2">' + [[150, 150], [172, 138], [192, 154]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + 'q-16-22 6-34 18 14-6 34z"/>'; }).join("") + "</g>") + (d.wetcloth ? "" : d.soap ? "" : '<path d="M150 200l60-20M156 220l58-18" stroke="#F2E9B0" stroke-width="5" opacity=".7"/>') + (d.calamine ? '<path d="M176 190q26 10 44-4M186 226q18 6 34-4M192 258q14 4 26-2" stroke="#F6C9D8" stroke-width="13" stroke-linecap="round" fill="none"/>' : ""); }), [
    ["soap", "The oil is on the skin right now.", "Wash right away with dish soap or rubbing alcohol and lots of water. The sooner the better.", "Oil washed off", "Wash with dish soap now"],
    ["dry", "What else has oil on it?", "Clothes, boots, trekking poles, the dog. Wash them all, with gloves on.", "Gear washed", "Change and wash the clothes"],
    ["wetcloth", "Next day: itchy streaks and bumps.", "Cool, damp cloths calm the itch. On lighter skin the rash looks red, and on darker skin it can look darker or purplish.", "Cool cloths", "Cool, damp cloths"],
    ["calamine", "It still itches.", "Calamine or hydrocortisone cream. No scratching.", "Calamine on"]], ["burnplant", "hotwater", "rub", "pop"], { pop: "Leave the blisters alone. The skin keeps germs out." },
    "Go to the ER for trouble breathing, a swollen face, or a rash on the eyes, mouth or genitals.", a("American Academy of Dermatology: poison ivy, oak and sumac", "https://www.aad.org/public/everyday-care/itchy-skin/poison-ivy/treat-rash")]);
  add("spider", ["Spider bite", "Something in the woodpile", "A Scout reached into the firewood and felt a pinch. A small black spider with a red mark ran off.", limb("arm", 4, function (d, s) { return spot(214, 146, 17, 13, s, 0.5) + '<circle cx="211" cy="144" r="2.500" fill="#2A1A10"/><circle cx="218" cy="147" r="2.500" fill="#2A1A10"/>' + (d.cold ? A.cold(210, 146, 4) : ""); }), [
    ["soap", "Start with the skin.", "Wash it with soap and water.", "Washed"],
    ["cold", "It aches.", "A cold pack wrapped in a cloth.", "Cold pack"],
    ["prop", "And the arm?", "Keep it raised and still.", "Raised, still"],
    ["adult", "The spider looked like a black widow.", "Get medical care for a black widow or brown recluse bite, even if it seems small now.", "Getting care"],
    ["phone", "Now there are belly cramps and sweating.", "Cramps, trouble breathing, or feeling sick all over means 911.", "911 called"]], ["suck", "tourniquet", "match", "wait"], { tourniquet: "Never for a bite.", wait: "Black widow and brown recluse bites can get worse over hours." },
    "Shake out gloves and boots, and look before you reach into a woodpile.", rc("spider bites", "spider-bites"), { phone: "Not yet. Start with simple care and watch closely." }]);
  add("scorpion", ["Scorpion sting", "Bare feet at night", "Something stung a camper's foot on the way to the latrine. It burns and tingles.", limb("foot", 5, function (d, s) { return spot(262, 208, 18, 12, s, 0.5) + (d.cold ? A.cold(262, 206, 6) : ""); }), [
    ["soap", "First?", "Wash it with soap and water.", "Washed"],
    ["cold", "It burns.", "A cold pack wrapped in a cloth.", "Cold pack"],
    ["keepcalm", "They're scared.", "Stay calm and stay with them. Most scorpion stings hurt but aren't dangerous.", "Calm, watched"],
    ["poison", "Who do you ask about it?", "Get medical care or call Poison Help, 1-800-222-1222, above all for a child.", "Poison Help called"]], ["suck", "ice", "tourniquet", "walkoff"], {},
    "Call 911 for twitching, eyes that roll around, drooling, or trouble breathing.", rc("scorpion stings", "scorpion-bites")]);

  // ---------- 5 ----------
  add("asthma", ["Asthma attack", "Smoke from the fire ring", "A Scout with asthma is wheezing, sitting hunched forward, and can only get out a few words.", bust({ who: 9, shirt: "#F2B632", mood: "panic", fix: "inhaler", over: function (d, ok) { return d.inhaler ? '<path d="M176 180h16v-26h20v40h-36z" fill="#2F6FA8" stroke="#17406B" stroke-width="3"/>' : ""; } }), [
    ["freshair", "Smoke set it off. What first?", "Move them away from the trigger, out of the smoke.", "Away from the smoke", "Get away from the smoke"],
    ["situp", "How should they sit?", "Upright, and leaning a little forward if that feels better. Loosen tight clothes.", "Sitting up"],
    ["inhaler", "What do they need now?", "Their own quick-relief inhaler, with a spacer if they have one. Shake it, breathe all the way out, seal the lips, press while breathing in slowly, and hold for 5 to 10 seconds.", "Inhaler used"],
    ["breathe", "Give it a chance to work.", "Stay calm and breathe slowly with them. Follow their action plan.", "Coached"]], ["liedown", "bag", "walkoff", "drinkwater"], { liedown: "Lying flat makes it harder to breathe.", bag: "Never. They need more air, not less." },
    "Call 911 if the inhaler doesn't help, they don't have one, they can hardly speak, their lips turn blue or gray, or they get sleepy.", rc("asthma attack", "asthma-attack")]);
  add("smoke", ["Carbon monoxide", "Everyone in the cabin has a headache", "It's freezing out. Two Scouts brought a camp stove inside a cabin to warm up. You open the door. Both are dizzy and sick to the stomach, but awake and able to walk.", bust({ who: 6, shirt: "#1E7145", fix: "freshair", bg: function (d) { return d.freshair ? A.backdrop("air") : '<rect width="360" height="280" fill="#8E7A62"/><path d="M0 60h360M0 130h360M0 200h360" stroke="#6E5C46" stroke-width="4"/>'; } }), [
    ["scene", "Stop at the door. Why?", "Carbon monoxide has no color or smell. Several people sick at once is the clue. If you stay in, you're next.", "Stayed out"],
    ["freshair", "They can hear you.", "Shout for them to come out now, into fresh air. Leave the stove where it is.", "Both outside"],
    ["phone", "They say they feel better.", "Call 911 anyway. Carbon monoxide stays in the blood.", "911 called"],
    ["check", "Until help comes?", "Count heads, watch their breathing, and be ready to start CPR.", "Breathing watched"]], ["wait", "drinkwater", "walkoff", "blanket"], { blanket: "Warmth can wait. Air comes first, and then a car or another building can keep them warm." },
    "Never bring a stove, lantern, heater or grill into a tent, trailer, cabin or garage. If someone inside can't walk out, stay out and tell the firefighters.", ml("carbon monoxide poisoning", "002804.htm")]);
  add("ams", ["Mountain sickness", "First night at 9,500 feet", "You drove up from sea level today. Tonight a Scout has a headache and doesn't want dinner.", bust({ who: 3, shirt: "#B4531A", fix: "adult", bg: function () { return '<rect width="360" height="280" fill="#CFE0EC"/><path d="M0 220L80 90l50 70 60-110 90 130 40-50 40 60v90H0z" fill="#8FA3B0"/>'; } }), [
    ["askfour", "Find out more.", "Ask about headache, stomach, tiredness and dizziness. A headache plus one of the others, after going up, points to altitude sickness.", "Headache, no appetite"],
    ["linewalk", "Is it the dangerous kind?", "Have them walk heel to toe. A straight line and clear thinking are good signs. Stumbling or confusion is an emergency.", "Walks straight"],
    ["stop", "Tomorrow's plan was to go higher.", "Not until the symptoms are gone. Rest here.", "Not going higher"],
    ["adult", "Who needs to know?", "Tell a leader and check them through the night. If it gets worse, or isn't better, go down at least 1,000 feet.", "Leader knows", "Tell a leader"]], ["climb", "walkoff", "wait", "chug"], { chug: "Extra water doesn't cure altitude sickness.", wait: "Don't only wait. Ask, test and tell someone." },
    "Being fit doesn't protect you. Climb slowly, and sleep no more than about 1,650 feet higher each night above 9,800 feet.", a("CDC Yellow Book: high-altitude travel", CDC + "yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html")]);
  add("hace", ["High camp emergency", "Walking as if drunk", "At 12,000 feet, a friend who had a headache yesterday is confused this morning and can't walk a straight line.", bust({ who: 8, shirt: "#5B3A6E", mood: "faint", fix: "godown", end: "worry", tilt: function (d) { return d.godown ? 0 : -9; }, bg: function () { return SNOW + '<path d="M0 230L90 80l60 90 70-130 80 120 60 50v60H0z" fill="#9FB1BD"/>'; } }), [
    ["linewalk", "One quick test.", "Heel to toe: they stagger. With confusion, that means the brain is swelling.", "Can't walk straight"],
    ["godown", "What saves them?", "Going down, right now, day or night. Someone holds on to them the whole way.", "Heading down"],
    ["phone", "What else, at the same time?", "Call for rescue, and use oxygen if anyone has it.", "Rescue called", "Call for rescue"],
    ["keepcalm", "Can they walk down alone if the trail is easy?", "Never. Stay with them and keep checking.", "Never alone"]], ["stop", "climb", "wait", "sleepoff"], { stop: "Resting here isn't enough any more. Every hour up high makes it worse.", sleepoff: "They may not wake up. Go down now." },
    "Being short of breath at rest, with a cough or blue or gray lips, is the lung kind. The answer is the same: go down now, with as little effort as possible.", a("CDC Yellow Book: high-altitude travel", CDC + "yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html")]);

  // ---------- 6 ----------
  add("faint", ["Fainting", "Long line at the flag ceremony", "It's warm, and everyone has stood still for a long time. The Scout beside you looks washed out and says, \"Everything's going gray.\" Then they fold up.", lying({ who: 5, shirt: "#B9A27A", pale: true, fix: "raise", up: "raise" }), [
    ["check", "They're down. What first?", "Breathing? Yes. Hurt from the fall? No.", "Breathing, not hurt"],
    ["liedown", "How should they lie?", "Flat on their back.", "Flat"],
    ["raise", "How do you get blood back to the brain?", "Nothing is injured, so prop the legs up about 12 inches.", "Legs raised"],
    ["shade", "What else helps?", "Loosen the neckerchief and belt, and give them shade and air.", "Clothes loosened", "Loosen clothes, make shade"],
    ["keepcalm", "They're awake within a minute and want to jump up.", "Slowly. Lie a while, then sit, then stand, with you right there.", "Getting up slowly"]], ["drinkwater", "walkoff", "cpr", "leanback"], { cpr: "They're breathing.", drinkwater: "Not until they're fully awake and sitting up." },
    "Call 911 if they don't wake up within a minute, are hurt, or faint again. If you aren't sure why it happened, get them checked.", mc("fainting", "fainting/basics/art-20056606")]);
  add("low", ["Low blood sugar", "Shaky at mile four", "A friend with diabetes is sweaty, shaky and cranky. They skipped lunch. They're awake and answering you.", bust({ who: 2, shirt: "#1E7145", fix: "sugar", over: function (d, ok) { return ok ? drink("#F2A33A") : drops(118, 70); } }), [
    ["askfour", "What do you find out?", "\"Do you have diabetes? Have you eaten? Can you swallow?\" Yes, no, yes.", "Can swallow", "Ask three questions"],
    ["sugar", "What do they need?", "Fast sugar: 4 ounces of juice or regular soda, or 3 to 4 glucose tablets. Not diet soda.", "Sugar given"],
    ["time", "And then?", "Look at your watch. Check again in 10 to 15 minutes, and give more if they're still low.", "Checking in 15", "Time 15 minutes"],
    ["salty", "They feel better.", "Now a real snack, so it doesn't drop again.", "Snack", "Give a snack"]], ["walkoff", "recovery", "epi", "wait"], {},
    "It can look exactly like being drunk. If they can't swallow, pass out or have a seizure, give nothing by mouth. Call 911 and roll them onto their side.", cdc("treating low blood sugar", "diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"), { salty: "Fast sugar first. A snack takes too long to work." }]);
  add("seizure", ["Seizure", "On the dining hall floor", "A Scout stiffens, slides off the bench, and starts to jerk.", function (d, st) { return A.wrap((d.recovery ? side(0, "#2F6FA8") : A.lying(A.who(0, { shirt: "#2F6FA8", over: '<path d="M96 122l-10-12M150 128l-4-15M206 132l5-14M262 146l10-12" stroke="#C8453A" stroke-width="5" stroke-linecap="round"/>' }))) + (d.clear ? "" : '<rect x="286" y="60" width="16" height="112" fill="#8A5A3B" stroke="#4E3115" stroke-width="3"/><rect x="236" y="54" width="112" height="14" rx="4" fill="#A9714B" stroke="#4E3115" stroke-width="3"/>') + (d.cushion && !d.recovery ? '<rect x="28" y="192" width="100" height="24" rx="11" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/>' : "") + B(d, st)); }, [
    ["time", "Before anything else?", "Look at your watch. Five minutes is the line for 911, and it'll feel longer than it is.", "Timed from 12:04"],
    ["clear", "They could hit something.", "Slide the bench and table away, and move people back.", "Space cleared"],
    ["cushion", "And the head?", "Something soft under it, like a folded jacket.", "Head cushioned"],
    ["recovery", "The jerking eases.", "Turn them on their side, so spit or vomit can run out. Check the breathing.", "On their side"],
    ["keepcalm", "They're awake, but confused.", "Stay, talk quietly, and tell them what happened. Being sleepy or confused for up to 20 minutes is normal.", "You stayed"]], ["holddown", "spoon", "drinkwater", "cpr"], { drinkwater: "Nothing by mouth until they're fully awake.", cpr: "Check breathing first, after the jerking stops." },
    "Call 911 if it lasts more than 5 minutes, another one starts, it's their first or you don't know, it happens in water, or they're hurt, pregnant or have trouble breathing.", rc("seizures", "seizures"), { recovery: "Make the space safe first, then turn them as soon as you can." }]);
  add("overdose", ["Overdose", "Can't be woken up", "You find an older teen on a couch at a party. They're snoring in a strange, gurgling way, and nobody can wake them. There are empty bottles and a pill nobody can name.", function (d, st) { return A.wrap((d.recovery ? side(8, "#5B6B54") : A.lying(A.who(8, { pale: !d.naloxone, shirt: "#5B6B54" }))) + B(d, st)); }, [
    ["check", "Is this just sleep?", "Tap and shout: nothing. Breathing: slow, but there. Lips and nail beds look gray.", "Won't wake, slow breaths"],
    ["phone", "You're not sure what they took.", "You don't have to know. Call 911 and tell the truth about what you saw.", "911 called"],
    ["naloxone", "Someone has a naloxone kit.", "Give it as the package shows. It won't hurt someone who didn't take opioids.", "Naloxone given"],
    ["recovery", "They're still breathing by themselves.", "On their side, so they can't choke if they throw up.", "On their side"],
    ["keepcalm", "Your friends want to leave them to rest.", "Stay and watch every breath. Naloxone can wear off. If breathing stops, start CPR.", "Watching every breath"]], ["sleepoff", "coffee", "vomit", "walkoff"], { vomit: "They could choke. Never make someone throw up." },
    "Too much alcohol alone can do this. Many states have laws that may protect the person who calls for help.", cdc("responding to an overdose", "stop-overdose/response/")]);
  add("blackout", ["Underwater blackout", "Too quiet at the bottom", "A strong swimmer was seeing how far they could go underwater. Now they aren't moving. The lifeguard has pulled them onto the deck.", lying({ who: 8, shirt: "#C98F62", pale: true, fix: "never", bg: '<path d="M0 0h360v110H0z" fill="#8CC5EC"/><path d="M0 104q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="5" fill="none"/>', over: function (d) { return d.aed ? '<rect x="236" y="96" width="58" height="42" rx="6" fill="#3B8A5A" stroke="#1F4D3A" stroke-width="3"/><path d="M236 118q-60 10-84 42M250 138q-20 14-44 26" stroke="#33404A" stroke-width="3" fill="none"/>' : ""; } }), [
    ["check", "Check them.", "No answer. No breathing for 5 to 10 seconds.", "Not breathing"],
    ["phone", "The lifeguard points at you.", "Call 911 and bring the AED.", "911 called"],
    ["breaths", "Their body ran out of oxygen. How does CPR start?", "With 2 rescue breaths, if you're trained. The Red Cross teaches breaths first after drowning.", "2 breaths"],
    ["cpr", "And then?", "30 pushes and 2 breaths, over and over.", "30 and 2"],
    ["aed", "The AED is here.", "Dry the chest, turn it on, and do what it says. Go straight back to CPR.", "AED on"]], ["recovery", "wait", "thrusts", "blanket"], { recovery: "That's for someone who's breathing.", blanket: "Warmth comes later. They need air first.", thrusts: "Don't push on the belly to get water out. It wastes time and can make them vomit." },
    "Breathing fast and deep before a dive turns off the body's alarm. One breath, one trip, then rest, and never alone.", cdc("dangerous underwater breath-holding", "mmwr/preview/mmwrhtml/mm6419a3.htm"), { cpr: "Breaths come first here, if you're trained to give them.", aed: "Start CPR while someone gets it." }]);
  add("coldshock", ["Cold water shock", "Through the dock railing, in April", "A friend has fallen off the dock into 50°F water. They're gasping. You're on the dock, with a pole and a ring buoy.", bust({ who: 1, shirt: "#C8453A", mood: "panic", fix: "getout", end: "worry", top: function (d) { return d.getout ? (d.blanket ? "" : "") : '<path d="M0 214q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v70H0z" fill="#5B9BC8"/>'; }, over: function (d) { return d.blanket ? '<path d="M60 300q2-92 86-100 34 22 68 0 84 8 86 100z" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/>' : ""; } }), [
    ["breathe", "What do you shout?", "\"Float! Hold on to something! Slow your breathing.\" The gasping passes in 2 to 3 minutes.", "Floating, breathing", "Tell them to float and breathe"],
    ["getout", "How do you get them out?", "Reach with the pole or throw the ring. Don't jump in. Call for the lifeguard or an adult.", "Out of the water", "Reach or throw"],
    ["check", "They're on the dock.", "Awake and breathing. If they weren't breathing, you'd start CPR with breaths.", "Awake, breathing"],
    ["dry", "What's next?", "Wet clothes off.", "Wet clothes off"],
    ["blanket", "And then?", "Dry layers and a blanket. Warm them slowly.", "Wrapped"],
    ["adult", "They say they're fine.", "Anyone who needed rescue care gets checked at a hospital.", "Going to be checked"]], ["hotwater", "rub", "walkoff", "chug"], {},
    "Shock from the cold can happen in water as warm as 77°F. Wear the life jacket.", a("National Weather Service: cold water", "https://weather.gov/safety/coldwater")]);
  add("bolt", ["Lightning strike", "Two people down on the ball field", "Lightning hit the field. One player is sitting up, crying. One isn't moving. The storm has moved off, and you can't hear thunder.", lying({ who: 9, shirt: "#F2B632", pale: true, fix: "never", bg: '<rect width="360" height="200" fill="#7C8B97"/><path d="M286 0l-34 56h26l-30 62 66-78h-28l24-40z" fill="#F2D27A" stroke="#B4834F" stroke-width="3"/>', over: function (d) { return d.aed ? '<rect x="236" y="96" width="58" height="42" rx="6" fill="#3B8A5A" stroke="#1F4D3A" stroke-width="3"/><path d="M236 118q-60 10-84 42M250 138q-20 14-44 26" stroke="#33404A" stroke-width="3" fill="none"/>' : ""; } }), [
    ["scene", "Is it safe to go out there?", "No thunder now. If it were still storming, you'd get to safety first.", "Storm has passed"],
    ["check", "Who do you go to first?", "The one who isn't answering. A struck person holds no charge, so you can touch them right away. No answer, no breathing.", "Not breathing", "Go to the one who isn't moving"],
    ["phone", "Next?", "911 now, on speaker.", "911 called"],
    ["cpr", "And your hands?", "Start CPR. After lightning, it can bring people back.", "CPR started"],
    ["aed", "Someone runs up with the AED.", "Turn it on and follow it. Then check the other player for burns and shock. Everyone goes to the hospital.", "AED on"]], ["poweroff", "wait", "recovery", "keepcalm"], { poweroff: "There's nothing to shut off. Lightning is over in an instant.", keepcalm: "The one crying is breathing. Go to the quiet one first." },
    "When thunder roars, go indoors, and wait 30 minutes after the last thunder. Tents and picnic shelters don't protect you.", cdc("lightning safety", "lightning/safety/index.html")]);

  // ---------- 9 ----------
  add("headcut", ["Head wound", "Low branch, fast bike", "There's a cut above the hairline. It's bleeding a lot, the way heads do. They're awake, the skull feels firm, and their neck doesn't hurt.", bust({ who: 3, shirt: "#2F6FA8", fix: "triangle", over: function (d, ok) { return d.triangle ? '<path d="M112 98q6-64 68-64t68 64q-68-20-136 0z" fill="#fff" stroke="#9AA7B1" stroke-width="3"/><path d="M112 98q68-20 136 0" stroke="#9AA7B1" stroke-width="7" fill="none"/><path d="M246 92l24 14-22 8" fill="#fff" stroke="#9AA7B1" stroke-width="3"/>' : d.press ? A.gauze(150, 62, 62, 44, -18) : '<path d="M136 66l30-12" stroke="#B02A20" stroke-width="7" stroke-linecap="round"/><path d="M144 66q-6 18-2 34M158 60q-2 20 2 30" stroke="#C0392B" stroke-width="5" fill="none" stroke-linecap="round"/>'; } }), [
    ["gloves", "Ready?", "Gloves on.", "Gloves on"],
    ["still", "Where do you want them?", "Lying down or resting back, with the head kept still.", "Resting, head still"],
    ["press", "The skull feels firm.", "Press firmly with clean gauze for 15 minutes, without peeking. If it soaks through, add more on top.", "Pressed 15 minutes"],
    ["triangle", "It's slowing. Hold the pad on.", "Fold the long edge of the triangle, set it on the forehead with the point down the back, cross the ends behind, and tie in front. Snug, and never around the throat.", "Bandage tied"],
    ["askfour", "You're done with the outside. What about the inside?", "Ask about headache, throwing up, blurry sight and memory. Any danger sign means 911.", "Watching for concussion", "Ask about concussion signs"]], ["peek", "tourniquet", "rinse", "leanback"], { rinse: "Don't wash a deep or heavily bleeding head wound. Stop the bleeding." },
    "Bleeding from the scalp looks worse than it is. How they act matters more.", ml("head injury first aid", "000028.htm") + "; " + a("HealthLink BC: bleeding from a head wound", "https://healthlinkbc.ca/healthwise/how-stop-bleeding-head-wound")]);
  add("softskull", ["Dented skull", "Fall from the climbing tower", "The wound is bleeding, but when you look closely the skull is dented under it. Clear fluid is running from one ear.", lying({ who: 7, shirt: "#1E7145", pale: true, fix: "never", over: function (d) { return (d.loose ? '<g transform="rotate(-14 62 146)">' + A.gauze(62, 146, 62, 34, 0) + "</g>" : '<path d="M48 146l22-10" stroke="#B02A20" stroke-width="7" stroke-linecap="round"/>') + (d.headstill ? A.headHeld("#8A5A3B") : ""); } }), [
    ["phone", "What does a dent or clear fluid tell you?", "The skull may be broken. Call 911 now.", "911 called"],
    ["headstill", "They fell from high up.", "Suspect the neck too. Hold the head still, the way you found it.", "Head held still"],
    ["loose", "It's still bleeding.", "Cover it with thick, clean gauze, loosely. Pressing could push bone inward.", "Covered, no pressure"],
    ["blanket", "And the fluid from the ear?", "Let it drain. Don't plug it. Keep them warm where they lie, and watch the breathing.", "Kept warm", "Let it drain, keep them warm"]], ["press", "triangle", "walkoff", "liedown"], { press: "Not on a soft or dented skull. Cover it loosely.", triangle: "A tight bandage presses on the dent.", liedown: "They're already down. Don't move them." },
    "The same goes when you can see bone, or something is stuck in the wound: cover it, don't press.", ml("head injury first aid", "000028.htm")]);
  add("neck", ["Neck or back injury", "Shallow end of the lake", "Someone dove into shallow water. Friends helped them to the beach before you came. They're lying still and say their neck hurts and their hands tingle.", lying({ who: 0, shirt: "#B4531A", fix: "never", over: function (d) { return d.headstill ? A.headHeld("#E0AC7E") : ""; } }), [
    ["still", "How do you come up to them?", "From the front, where they can see you: \"Don't move. Don't nod. Just say yes or no.\"", "Told to stay still", "Come from the front: \"Don't move\""],
    ["phone", "Neck pain and tingling.", "Call 911.", "911 called"],
    ["headstill", "What do your hands do?", "Kneel at the top of the head, a hand on each side, and hold it the way you found it. Someone will need to trade with you.", "Head held still"],
    ["check", "What do you keep checking?", "Breathing, over and over. If it stops, CPR comes first.", "Breathing fine"],
    ["blanket", "They're wet and shivering.", "Cover them where they lie. Don't lift them to put something underneath.", "Covered"]], ["straighten", "situp", "cushion", "recovery"], { situp: "Sitting up could damage the spine. Keep them down and still.", cushion: "A pillow bends the neck. Leave the head where it is.", recovery: "Only roll them if they're vomiting or in danger, and then as one piece, with helpers." },
    "Move them only for danger, for CPR, or if they're vomiting. The person at the head gives the count, and head, neck and back turn together.", mc("spinal injury", "first-aid-spinal-injury/basics/art-20056677") + "; " + rc("head, neck and spinal injury", "head-neck-spinal-injury")]);

  // ---------- 11 ----------
  add("overwater", ["Too much water", "Nine bottles by noon", "A hiker has been drinking and drinking all morning and hasn't eaten. They're bloated, sick to the stomach and have a headache. They aren't thirsty.", bust({ who: 6, shirt: "#5B3A6E", fix: "salty" }), [
    ["askfour", "It looks like heat illness. What do you ask?", "\"How much did you drink? What did you eat? Are you thirsty?\" Nine bottles, nothing, no.", "Lots of water, no food"],
    ["shade", "Where do you want them?", "In the shade, resting.", "Resting in shade"],
    ["stopwater", "They reach for the bottle again.", "Stop the water. It has thinned out the salt in their blood.", "No more water"],
    ["salty", "What helps?", "Salty snacks, if they're awake and can swallow.", "Salty snack"],
    ["keepcalm", "Then?", "Stay and watch. Confusion, a seizure, collapsing, or throwing up again and again means 911.", "Watching closely"]], ["chug", "salt", "walkoff", "sips"], { sips: "More water makes this one worse.", chug: "More water makes this one worse." },
    "Drink when you're thirsty, and eat salty food on long, hot days.", a("American Family Physician: exercise-associated hyponatremia", "https://www.aafp.org/pubs/afp/issues/2021/0215/p252.html")]);
  add("cramp", ["Heat cramps", "Knotted calf", "On a hot climb, a Scout grabs a calf that has turned into a hard, painful knot.", limb("knee", 5, function (d, s) { return '<ellipse cx="212" cy="222" rx="26" ry="38" fill="' + SORE(s) + '" opacity="' + (d.stretch ? 0.12 : 0.4) + '"/>' + (d.stretch ? "" : '<path d="M254 190l14-8M258 214h17M254 238l14 8" stroke="#C8453A" stroke-width="5" stroke-linecap="round"/>'); }), [
    ["stop", "First?", "Stop. A cramp is the body asking for a break.", "Stopped"],
    ["shade", "Where?", "In the shade, to cool down.", "In the shade"],
    ["sips", "What do they drink?", "Sips of a sports drink, or water if that's all there is.", "Sports drink", "Sips of a sports drink"],
    ["stretch", "And the muscle?", "Stretch it slowly and rub it gently until the knot lets go.", "Stretched"]], ["salt", "walkoff", "icebath", "pop"], { icebath: "Cold tubs are for heatstroke." },
    "Start again only when the cramps are gone. Get medical help if they last more than an hour. Severe pain with weakness and cola-colored urine needs a doctor right away.", a("CDC NIOSH: heat-related illnesses", CDC + "niosh/heat-stress/about/illnesses.html")]);
  add("coldchest", ["Chest pain in the cold", "Shoveling out the church lot", "An adult volunteer stops shoveling and leans on the handle. There's pressure in their chest and an ache in one arm.", bust({ who: 3, shirt: "#33404A", mood: "pain", fix: "never", bg: function () { return SNOW; }, over: function (d) { return (d.blanket ? '<path d="M60 300q2-92 86-100 34 22 68 0 84 8 86 100z" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/>' : "") + '<g stroke-linecap="round"><path d="M92 288L172 236" stroke="#1E1510" stroke-width="28"/><path d="M92 288L172 236" stroke="#33404A" stroke-width="22"/></g>'; } }), [
    ["rest", "What do you say?", "\"Stop. Sit down.\" Get them out of the wind.", "Sitting, out of the wind"],
    ["phone", "They say it's only the cold air.", "You can't tell from outside. Treat it as a heart attack and call 911.", "911 called"],
    ["aed", "Who else can help?", "Send one person, by name, for the AED. Have it ready, but don't use it unless they stop responding.", "AED on the way", "Send for the AED"],
    ["theirmeds", "They reach for a pill bottle.", "Help them take their own prescribed medicine, and nobody else's.", "Own medicine"],
    ["blanket", "While you wait?", "Keep them warm and still, and watch their breathing.", "Warm and still"]], ["walkoff", "wait", "drinkwater", "cpr"], { cpr: "They're awake and talking. Be ready, but don't start." },
    "Cold makes blood vessels tighten, so the heart works harder. Small loads, lots of breaks, and a scarf over the mouth.", a("American Heart Association: cold weather and your heart", "https://heart.org/en/health-topics/consumer-healthcare/what-is-cardiovascular-disease/cold-weather-and-cardiovascular-disease")]);

  // ---------- 13 ----------
  add("eyestuck", ["Something stuck in an eye", "Chip from a hatchet", "A wood chip is stuck in the eye itself. Blinking hasn't moved it.", bust({ who: 9, shirt: "#5B6B54", mood: "pain", fix: "never", over: function (d) { return (d.cup ? '<path d="M128 98h52l-7 50h-38z" fill="#fff" stroke="#9AA7B1" stroke-width="3"/><path d="M112 122h22M174 122h20" stroke="#E8DCC6" stroke-width="10"/>' : '<path d="M150 120l-14-16" stroke="#8A5A3B" stroke-width="6" stroke-linecap="round"/>') + (d.othereye ? A.gauze(208, 122, 46, 38, 0) : ""); } }), [
    ["still", "They want to rub it.", "Hands away, and keep still. Don't press on the eye.", "Hands off"],
    ["cup", "How do you protect it?", "Put a paper cup over it, so nothing touches the chip, and tape the cup in place.", "Cup over it"],
    ["othereye", "Why touch the good eye?", "Eyes move together. Covering the other one loosely keeps both still.", "Both eyes resting"],
    ["adult", "Now?", "Emergency care, right away. Lead them, since they can't see.", "On the way to the ER", "Get emergency care"]], ["pullout", "tweezers", "rub", "eyewash"], { eyewash: "Rinsing is for loose specks. This one is stuck.", tweezers: "Never pull something out of an eye." },
    "Wear safety glasses when you chop, hammer, drill or mow.", ml("eye emergencies", "000054.htm") + "; " + rc("eye injury", "eye-injury")]);
  add("eyechem", ["Chemical in an eye", "Splash from the sanitizer bucket", "Dish sanitizer splashed into a Scout's eye. It burns, and they've squeezed it shut.", bust({ who: 4, shirt: "#2F6FA8", mood: "pain", fix: "flush15", end: "worry", over: function (d) { return d.flush15 ? '<path d="M214 30q-6 50-8 92M224 30q0 60-4 96" stroke="#5AA7DD" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>' : '<path d="M194 122h24" stroke="#2A2A2A" stroke-width="5" stroke-linecap="round"/>'; } }), [
    ["flush15", "Every second counts.", "Hold the lids open under gently running water, for at least 15 minutes. Turn the head so it runs away from the other eye.", "Rinsing, lids open"],
    ["contacts", "It's still running.", "Contact lenses out, if they come easily while you rinse.", "Contacts out"],
    ["phone", "Someone is free to help.", "Have them call 911 and find the bottle while you keep rinsing.", "911, bottle found"]], ["info", "rub", "cup", "wait"], { info: "Don't leave to look for the bottle. Rinse now, and send someone else.", cup: "Covering it traps the chemical. Rinse." },
    "Don't stop early because it feels better.", ml("eye emergencies", "000054.htm"), { phone: "Yes, but water first. Don't wait even a minute." }]);
  function mouth(o) { return bust({ who: o.who, shirt: o.shirt, mood: "pain", fix: o.fix, top: function (d) { return d[o.fix] ? "" : '<g transform="translate(300 176)"><path d="M-14-24q14-6 28 0 5 12-1 21l-4 21q-5 0-6-12h-6q-1 12-6 12l-4-21q-6-9-1-21z" fill="#fff" stroke="#66747F" stroke-width="3"/></g>'; } }); }
  add("tooth", ["Knocked-out tooth", "Elbow in the pick-up game", "A 14-year-old's front tooth is lying on the grass. The best chance to save it is within about 30 minutes.", mouth({ who: 0, shirt: "#C8453A", fix: "socket" }), [
    ["crown", "How do you pick it up?", "By the crown, the white chewing part. Never touch the root.", "Held by the crown"],
    ["milk", "There's dirt on it.", "Rinse it for a moment with milk or their own saliva. No scrubbing, no soap, no tap water.", "Quick rinse", "Quick rinse in milk"],
    ["socket", "They're awake and willing.", "Set it back in the socket, facing the right way, if it goes in easily. If it doesn't, keep it wet in milk.", "Back in place"],
    ["bitegauze", "Hold it there.", "Bite gently on gauze. That also slows the bleeding.", "Biting on gauze"],
    ["adult", "And now?", "To a dentist or an ER, right now.", "On the way to a dentist", "Go to a dentist now"]], ["root", "tapwater", "soap", "wait"], { soap: "Soap kills the living cells on the root." },
    "A mouthguard prevents most of these.", mc("tooth loss", "first-aid-tooth-loss/basics/art-20056635")]);
  add("babytooth", ["Baby tooth", "Same bump, younger kid", "Now it's a 5-year-old, and the tooth is a baby tooth.", mouth({ who: 1, shirt: "#F2B632", fix: "bitegauze" }), [
    ["bitegauze", "Their mouth is bleeding.", "Rolled gauze to bite on, gently.", "Biting on gauze"],
    ["cold", "The lip is puffing up.", "A wrapped cold pack on the outside.", "Cold pack"],
    ["adult", "What about the tooth?", "Tell their parent, and call the dentist. Leave the tooth out, because pushing it in could hurt the adult tooth underneath.", "Dentist called", "Tell a parent, call the dentist"]], ["socket", "root", "leanback", "walkoff"], { socket: "Never put a baby tooth back in. The adult tooth is growing right there.", leanback: "Lean forward, so they don't swallow blood." },
    "A chipped tooth: save the piece in milk, rinse with warm water, and see a dentist soon.", ml("broken or knocked-out tooth", "000058.htm")]);
  add("foodpois", ["Food poisoning", "The potato salad sat out", "Four people who ate the same lunch are throwing up. This Scout is awake, and miserable.", bust({ who: 8, shirt: "#1E7145", mood: "worry", fix: "sips", over: function (d, ok) { return ok ? drink() : ""; } }), [
    ["rest", "What does the Scout need?", "A place to rest, near a toilet or with a bucket.", "Resting"],
    ["sips", "They're losing water fast.", "Small sips, often: water, a sports drink or oral rehydration mix.", "Small sips"],
    ["washhands", "What about you?", "Wash your hands for a full 20 seconds after helping, every time.", "Hands washed"],
    ["adult", "Four people, one lunch.", "Tell a leader, keep anyone sick out of the kitchen, and save the food label. Someone needs to track it.", "Leader told", "Tell a leader"]], ["chug", "stopmeds", "food", "walkoff"], { food: "Wait until they want it. Then keep it plain." },
    "Get medical help for blood, a fever of 101°F or higher, or signs of dehydration. Call 911 for blurred sight, weak muscles, trouble breathing or confusion.", mc("foodborne illness", "first-aid-food-borne-illness/basics/art-20056689")]);
  add("belly", ["Belly pain", "It moved to the right side", "Last night it hurt near the belly button. This morning it's low on the right side, and every bump in the road hurts.", bust({ who: 5, shirt: "#4A6B8A", mood: "pain", fix: "never", top: function () { return '<circle cx="146" cy="262" r="13" fill="none" stroke="#C8453A" stroke-width="5"/>'; } }), [
    ["askfour", "What do you find out?", "Where, since when, and what else. Have them point. Pain that moves to the lower right and gets worse is the pattern for appendicitis.", "Moved, getting worse", "Ask, and let them point"],
    ["kneesbent", "How do they lie?", "On their back with knees bent, or however it hurts least.", "Knees bent"],
    ["blanket", "And while you arrange a ride?", "Keep them warm and quiet.", "Kept warm"],
    ["adult", "Can it wait until the campout ends?", "No. Get medical care now.", "Going now"]], ["pressbelly", "food", "stopmeds", "wait"], { wait: "A swollen appendix can burst." },
    "Call 911 for sudden sharp pain, a hard belly, blood, pain after a hit to the belly, trouble breathing, or signs of shock.", ml("appendicitis", "000256.htm")]);

  // ---------- games ----------
  function G(l) { return l.map(function (k) { if (!C[k]) throw new Error("no case " + k); return C[k]; }); }
  var NOTE = "Skin gives clues, but they look different on different people. Feel for heat, cold and swelling, and ask what hurts. On darker skin, check for a gray or blue color inside the lips, on the palms and on the soles of the feet.";
  var X = " Then do it again on a real partner, out loud.";
  SS.add("fm-air", SS.sim({ title: "Open the airway", kind: "First aid simulation", note: NOTE, tools: T, intro: "Three people with breathing trouble. Check, decide, act." + X, scenes: G(["snore", "struggle", "nobreath"]) }));
  SS.add("fm-burns", SS.sim({ title: "Burn unit", kind: "First aid simulation", note: NOTE, tools: T, intro: "Five burns, and each one starts differently." + X, scenes: G(["burn", "burn2", "chem", "elec", "sunburn"]) }));
  SS.add("fm-cold", SS.sim({ title: "Cold skin, sore eyes", kind: "First aid simulation", note: NOTE, tools: T, intro: "Four things that cold and bright snow can do to you." + X, scenes: G(["snoweye", "trench", "frostnip", "frost"]) }));
  SS.add("fm-skin", SS.sim({ title: "Bumps, rubs and holes", kind: "First aid simulation", note: NOTE, tools: T, intro: "The everyday wounds of camp, one at a time." + X, scenes: G(["bruise", "rope", "blister", "splinter", "nail", "hook"]) }));
  SS.add("fm-bugs", SS.sim({ title: "Bitten, stung and itchy", kind: "First aid simulation", note: NOTE, tools: T, intro: "Plants, ticks, bees, spiders and a scorpion." + X, scenes: G(["ivy", "tick", "sting", "spider", "scorpion"]) }));
  SS.add("fm-bites", SS.sim({ title: "Teeth and fangs", kind: "First aid simulation", note: NOTE, tools: T, intro: "One bite from a dog, one from a snake." + X, scenes: G(["bite", "snake"]) }));
  SS.add("fm-blood", SS.sim({ title: "Stop the bleeding", kind: "First aid simulation", note: NOTE, tools: T, intro: "From a drip to a flood. How hard you press is the difference." + X, scenes: G(["nose", "scrape", "bleed"]) }));
  SS.add("fm-breath", SS.sim({ title: "Short of breath", kind: "First aid simulation", note: NOTE, tools: T, intro: "Six breathing emergencies, one for each kind in requirement 5 and one extra for altitude." + X, scenes: G(["choke", "asthma", "allergy", "smoke", "ams", "hace"]) }));
  SS.add("fm-out", SS.sim({ title: "They won't answer", kind: "First aid simulation", note: NOTE, tools: T, intro: "Six reasons people pass out, or come close." + X, scenes: G(["faint", "low", "seizure", "overdose", "blackout", "coldshock"]) }));
  SS.add("fm-zap", SS.sim({ title: "Lightning or live wire?", kind: "First aid simulation", note: NOTE, tools: T, intro: "One you can touch right away. One you can't." + X, scenes: G(["bolt", "eshock"]) }));
  SS.add("fm-head", SS.sim({ title: "Head, skull and neck", kind: "First aid simulation", note: NOTE, tools: T, intro: "Three injuries that start with the head. Pressing helps one and harms another." + X, scenes: G(["headcut", "softskull", "neck"]) }));
  SS.add("fm-heat", SS.sim({ title: "Too hot, too cold", kind: "First aid simulation", note: NOTE, tools: T, intro: "Seven patients from both ends of the thermometer. Two of them look alike and need opposite care." + X, scenes: G(["dehyd", "overwater", "cramp", "heatex", "heatst", "coldchest", "hypo"]) }));
  SS.add("fm-odds", SS.sim({ title: "Eyes, teeth and trouble inside", kind: "First aid simulation", note: NOTE, tools: T, intro: "Everything in requirement 13." + X, scenes: G(["eye", "eyestuck", "eyechem", "tooth", "babytooth", "foodpois", "belly", "stroke"]) }));
  SS.add("fm-hike", SS.sim({ title: "Thirteen on the trail", kind: "First aid simulation", note: NOTE, tools: T, intro: "All thirteen problems the Hiking badge names. Do a few at a time." + X, scenes: G(["hypo", "frost", "dehyd", "heatex", "heatst", "sunburn", "hyper", "ams", "sprain", "blister", "sting", "tick", "snake"]) }));
  SS.add("fm-camp", SS.sim({ title: "Sick call at camp", kind: "First aid simulation", note: NOTE, tools: T, intro: "All the problems the Camping badge names. Do a few at a time." + X, scenes: G(["hypo", "frost", "heatex", "heatst", "dehyd", "ams", "sting", "tick", "snake", "blister", "hyper"]) }));
  SS.add("fm-ride", SS.sim({ title: "Roadside medic", kind: "First aid simulation", note: NOTE, tools: T, intro: "Cuts, scrapes and everything else the Cycling badge names, apart from the concussion in the activity above. Do a few at a time." + X, scenes: G(["scrape", "bleed", "blister", "sunburn", "heatex", "heatst", "hypo", "frost", "dehyd", "sting", "tick", "snake"]) }));
})();
