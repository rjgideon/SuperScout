// needs: art.js think.js practice.js
/* First Aid merit badge activities. Every treatment step was checked on December 24, 2026 against the Red Cross, American Heart Association,
   Mayo Clinic, MedlinePlus, CDC and other pages listed in the guide. */
(function () {
  "use strict";
  var h = SS.h, A = SS.art, K = A.skins, W = A.wrap, F = 'font-family="Source Sans 3,Arial,sans-serif"';
  function a(t, u) { return '<a href="' + u + '">' + t + "</a>"; }
  var RC = "https://www.redcross.org/take-a-class/resources/learn-first-aid/", AHA = a("American Heart Association 2024 first aid guidelines", "https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines");
  function rc(t, p) { return a("Red Cross: " + t, RC + p); }
  function P(d, s, w, f, x) { return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "") + "/>"; }
  function C(x, y, r, f, s, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '"' : "") + "/>"; }
  function R(x, y, w, ht, f, s, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (r || 0) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : "") + "/>"; }
  function T(x, y, s, z, f, w, an) { return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + (z || 15) + '" font-weight="' + (w || 700) + '" fill="' + (f || "#1B1F1D") + '" text-anchor="' + (an || "start") + '">' + s + "</text>"; }
  /* a style for a skin and hair pair, so one person looks the same in every scene */
  function look(skin, hair, o) { return Object.assign({ skin: skin, hair: hair, style: A.styleFor(skin, K.indexOf(skin) + hair.charCodeAt(1), hair), cloth: "#2F6FA8", pants: "#5B6B54" }, o); }
  /* thick rounded limbs: outlines first, then the fill, so joints blend. parts: [path, width, color] */
  function limb(parts) { return parts.map(function (p) { return P(p[0], A.dark(p[2]), p[1] + 5); }).join("") + parts.map(function (p) { return P(p[0], p[2], p[1]); }).join(""); }
  function face(x, y, r, skin, hair, o) {
    o = o || {}; var st = o.t || A.styleFor(skin, K.indexOf(skin) + hair.charCodeAt(1), hair);
    return '<g transform="translate(' + x + " " + y + ") rotate(" + (o.rot || 0) + ')">' + A.face(0, 0, r * 1.25, { skin: skin, hair: hair, style: st, cloth: "#2F6FA8", mood: o.eyes === "shut" ? "faint" : { ok: "ok", sad: "worry", open: "panic", flat: "think" }[o.mouth || "flat"] }) + "</g>";
  }
  function done(body, api, stars, head, html, again) {
    api.finish(stars >= 3 ? 1 : stars === 2 ? 0.7 : 0.3, 1, h("div", h("div", { html: html }), again || null), head);
  }

  // ---------- look-alikes ----------
  function bust(o, bg) { return W(A.bust(o), bg); }
  SS.add("fam-alike", SS.detect({
    title: "Look-alikes", intro: "Six people whose trouble looks like something else. You only have time for a few checks. Pick the ones that would tell the two apart, then decide.",
    cases: [
      { name: "Noon on the switchbacks", checks: 4, art: bust({ skin: K[2], hair: "#1E1510", style: "hijab", cloth: "#5B3A8E", shirt: "#2F6B50", mood: "worry" }, "#FBE6AE"),
        story: "It’s 88°F. Nadia has a headache and feels sick to the stomach. Everyone says, “Heat! Drink more water!” What else could it be?",
        clues: [
          { t: "How much has Nadia had to drink?", say: "Six big bottles since breakfast. “I’m not even thirsty. I just kept sipping.”", key: true },
          { t: "When did Nadia last pee, and what color?", say: "Four times this morning, as clear as tap water.", key: true },
          { t: "What has Nadia eaten?", say: "Half an apple. Nothing salty all day.", key: true },
          { t: "Is Nadia thinking clearly?", say: "Yes. Nadia knows the place and what day it is.", key: true },
          { t: "How heavy is the pack?", say: "About 18 pounds. It doesn’t help you decide." },
          { t: "Is Nadia’s skin hot?", say: "Normal, and a little sweaty. That could fit either one." }],
        stages: [
          { ask: "What fits best?", answers: [
            { t: "Too much water and not enough salt", ok: true, why: "Not thirsty, lots of clear urine and hardly any food point to overhydration. The salt in the blood is getting diluted. Doctors call it hyponatremia." },
            { t: "Dehydration from a hot morning", why: "Dehydrated people are thirsty and pass very little, dark urine. Nadia is the opposite." },
            { t: "Heat exhaustion that needs more water", why: "It feels the same from the inside, which is the trap. All that drinking and the clear urine tell a different story." }] },
          { ask: "So what do you do?", answers: [
            { t: "Rest in the shade, stop the water, offer salty snacks, and tell a leader", ok: true, why: "Right. More water would make it worse. Keep checking how clearly Nadia thinks." },
            { t: "Rest in the shade and have Nadia sip a liter of water slowly", why: "Good for most hot hikers, and harmful for this one. More water dilutes the blood further." },
            { t: "Send Nadia back to the tent for a nap until the headache fades", why: "Never leave Nadia alone. If confusion starts, someone has to see it." }] }],
        after: "Call 911 for confusion, throwing up again and again, a collapse or a seizure. To prevent it, drink when you’re thirsty and eat salty food on long, hot days.",
        src: a("AAFP: exercise-associated hyponatremia", "https://www.aafp.org/pubs/afp/issues/2021/0215/p252.html") + "; Red Cross wilderness first aid guide" },
      { name: "The long flag ceremony", checks: 3, art: bust({ skin: K[0], hair: "#6B4423", style: "long", shirt: "#B4531A", mood: "faint", pale: true }),
        story: "It’s hot, and everyone has been standing still for 20 minutes. Marcus folds up and lands on the grass.",
        clues: [
          { t: "What happened just before?", say: "The Scout in the next spot says, “Marcus got sweaty, looked washed out and said everything was turning gray.”", key: true },
          { t: "How long was Marcus out?", say: "About 15 seconds. Both eyes were open by the time you knelt down.", key: true },
          { t: "How is Marcus now?", say: "Marcus can tell you the day and the place. Mostly embarrassed.", key: true },
          { t: "Who was standing nearby?", say: "Two friends from the patrol. It doesn’t change what you do." },
          { t: "What’s in Marcus’s pockets?", say: "A pocketknife and a granola bar wrapper." },
          { t: "Does anything hurt?", say: "No. Marcus came down on grass, with no bumps and no neck or back pain." }],
        stages: [
          { ask: "Faint or seizure?", answers: [
            { t: "Marcus fainted", ok: true, why: "Marcus had a warning feeling, was out for seconds, and woke up clear. After a seizure, people are often sleepy and confused for up to 20 minutes." },
            { t: "Marcus had a seizure", why: "There was no stiffening or shaking, and Marcus woke right up and made sense." }] },
          { ask: "What do you do first?", answers: [
            { t: "Keep Marcus flat on the ground, prop up both legs, and loosen the collar", ok: true, why: "Lying flat helps blood reach the brain. If nothing is injured, prop the legs up about 12 inches." },
            { t: "Help Marcus stand, and walk around together until the dizziness goes", why: "Standing up too soon is how people faint a second time." },
            { t: "Sit Marcus up on a bench and bring a big drink of cold water", why: "Sitting up right away can bring it back, and nobody should drink until they’re fully awake." }] }],
        after: "Call 911 if someone doesn’t wake up within a minute, is hurt, or faints again. To prevent it, drink water, eat breakfast, sit down when you feel it coming, and tense your leg muscles while you stand.",
        src: a("Mayo Clinic: fainting", "https://www.mayoclinic.org/first-aid/fainting/basics/art-20056606") + "; " + rc("fainting", "fainting") },
      { name: "Movie night", checks: 3, art: '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">' + R(0, 0, 360, 200, "#D9E2EC") + R(0, 150, 360, 50, "#B9A27A") + R(248, 60, 96, 14, "#8A5A3B", "#5E3A20", 4) + R(256, 74, 12, 88, "#66747F", "#3E4A54", 2) + R(326, 74, 12, 88, "#66747F", "#3E4A54", 2) + A.down(38, 148, 1.12, look(K[3], "#2A1A10", { style: "long", shirt: "#8A5A9B", rot: 90, flip: 0, hands: [[-10, -96], [-16, -74]], elbow: [-1, -1], knee: [-1, 1], feet: [[-2, 0], [4, -6]] })) + P("M232 108l8-10M206 100l0-12M170 112l-10-8", "#A6321C", 3.5) + T(12, 26, "The bench leg is close to Zoe’s head", 15) + "</svg>",
        story: "Zoe slides off a seat in the third row. Zoe’s body is stiff, and now both arms and legs are jerking.",
        clues: [
          { t: "Look at your watch", say: "It started about a minute ago, and it’s still going.", key: true },
          { t: "What’s close to Zoe?", say: "The metal leg of a bench, inches from Zoe’s head, and a backpack.", key: true },
          { t: "Is Zoe wearing a medical ID?", say: "Yes, a bracelet that says EPILEPSY.", key: true },
          { t: "Call Zoe’s name", say: "No answer. Zoe’s eyes are open, but not looking at you." },
          { t: "What movie was on?", say: "A cartoon. It doesn’t matter now." },
          { t: "Did Zoe eat popcorn?", say: "Not yet. Hands and mouth are empty." }],
        stages: [
          { ask: "What do you do right now?", answers: [
            { t: "Move the bench and pack away, roll Zoe onto one side if you can, and keep timing", ok: true, why: "You can’t stop a seizure. You can keep it from hurting Zoe, and the time tells 911 what they need to know." },
            { t: "Hold Zoe’s arms and legs firmly so they don’t bang into anything", why: "Holding someone down can injure both of you. Move the things, not the person." },
            { t: "Slip a folded wallet between the teeth so Zoe can’t swallow the tongue", why: "Nobody can swallow their tongue. Things in the mouth break teeth and block breathing." }] },
          { ask: "Zoe has epilepsy, so when do you call 911?", answers: [
            { t: "If it passes 5 minutes, starts again, or Zoe is hurt or has trouble breathing", ok: true, why: "Also call if it happens in water, if it’s a first seizure, or if you aren’t sure." },
            { t: "Never, because people with epilepsy are used to having seizures", why: "Most stop by themselves, but a long or repeated one is an emergency for anybody." },
            { t: "Only if Zoe still feels sleepy a few minutes after it stops", why: "Sleepy and confused for up to 20 minutes is normal. Stay close, and keep Zoe on one side." }] }],
        after: "When the jerking stops, check breathing, keep Zoe on one side, stay until Zoe is fully awake and clear, and give some privacy.",
        src: rc("seizures", "seizures") + "; " + AHA },
      { name: "The pie judge at the county fair", checks: 4, art: bust({ skin: K[2], hair: "#8A8A8A", shirt: "#3E7FB1", mood: "worry", over: '<path d="M150 190q30 40 60 0" stroke="#C9D3DA" stroke-width="4" fill="none"/>' + R(170, 206, 22, 18, "#C9D3DA", "#66747F", 4) + '<g fill="#7DB9E8"><path d="M130 84q-5 10 0 13 5-3 0-13zM232 92q-5 10 0 13 5-3 0-13zM126 150q-5 10 0 13 5-3 0-13z"/></g>' }),
        story: "Pat, one of the pie judges, is swaying by your troop’s lemonade stand. Pat is slurring and grumpy, and people are whispering, “Drunk.”",
        clues: [
          { t: "Look at Pat’s necklace", say: "It’s a medical ID: TYPE 1 DIABETES.", key: true },
          { t: "When did Pat last eat?", say: "“Took my insulin at noon. The food line was too long.” It’s 2 o’clock.", key: true },
          { t: "Look at skin and hands", say: "Cool, sweaty skin, and shaking hands.", key: true },
          { t: "Can Pat hold a cup and swallow?", say: "Yes. Pat is awake, takes the cup and can swallow.", key: true },
          { t: "Ask the crowd what they think", say: "“Drunk,” says one. “Rude,” says another. Nobody actually checked." },
          { t: "Smell Pat’s breath", say: "Peppermint gum. That doesn’t settle it either way." }],
        stages: [
          { ask: "What fits best?", answers: [
            { t: "Low blood sugar", ok: true, why: "Insulin with no lunch drops blood sugar fast. The brain runs on sugar, so it looks a lot like being drunk." },
            { t: "Too much beer in the sun", why: "It can look the same. The ID, the insulin and the skipped lunch point the other way." },
            { t: "Heatstroke", why: "Confusion does fit, but the skin is cool, and the insulin and skipped meal explain it better." }] },
          { ask: "Pat is awake and can swallow. What do you give?", answers: [
            { t: "Half a cup of your regular lemonade, made with sugar", ok: true, why: "Fast sugar is the treatment. The CDC says about 15 grams, such as 4 ounces of juice or regular soda. The Red Cross says 20 grams." },
            { t: "A cold diet soda, because sugar is bad for people with diabetes", why: "Diet drinks have no sugar, so they do nothing. Right now sugar is exactly what Pat needs." },
            { t: "Nothing, until somebody finds the insulin", why: "Insulin lowers blood sugar even more. If you can’t tell high from low, sugar is the safe choice." }] },
          { ask: "Ten minutes later Pat is too sleepy to hold the cup.", answers: [
            { t: "Call 911, give nothing by mouth, and lay Pat on one side", ok: true, why: "Food or drink could cause choking now. The American Heart Association says to call if someone isn’t better in 10 minutes or can’t swallow." },
            { t: "Tip some lemonade into Pat’s mouth so the sugar gets in", why: "Someone who can’t stay awake can breathe it in. Never do this." },
            { t: "Let Pat sleep it off in the shade and check back later", why: "Pat could slip into a coma. This is a 911 call." }] }],
        after: "Prevention is theirs to manage, but you can help: know which friends have diabetes, stop for meals on time, and carry fast sugar.",
        src: a("CDC: treating low blood sugar", "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html") + "; " + rc("diabetic emergencies", "diabetic-emergencies") + "; " + AHA },
      { name: "Tire swing landing", checks: 3, art: W(A.arm(K[1]) + '<path d="M120 112q30-12 60 0" stroke="#A6321C" stroke-width="4" fill="none"/>' + '<ellipse cx="150" cy="140" rx="40" ry="22" fill="#B0407A" opacity=".28"/>'),
        story: "Leilani put out a hand to stop a fall. “It’s just a pulled muscle,” says Leilani, holding the sore forearm against one side.",
        clues: [
          { t: "What did you feel or hear?", say: "“There was a crack when I landed.”", key: true },
          { t: "Compare it with the other arm", say: "The sore arm has a slight bend halfway down. The other doesn’t.", key: true },
          { t: "Check the fingers", say: "Warm and normal in color. They all wiggle, but two of them tingle.", key: true },
          { t: "Ask Leilani to push hard against your hand", say: "Leilani tries and cries out. Leave this one out next time. Testing a sore arm’s strength can do more damage." },
          { t: "Which hand does Leilani write with?", say: "The left. It’s the right arm that hurts." },
          { t: "Has it been hurt before?", say: "Never. That doesn’t tell you much." }],
        stages: [
          { ask: "How do you treat it?", answers: [
            { t: "Like a broken bone", ok: true, why: "A crack, a bend and tingling all point to a fracture. When you can’t be sure, treat it as one." },
            { t: "Like a strain, with a snug wrap and gentle stretching", why: "A strain hurts in the muscle and has no bend and no crack. Stretching a break could be a disaster." }] },
          { ask: "What now?", answers: [
            { t: "Hold it still the way it is, slip off the bracelets, and call 911", ok: true, why: "A bent arm or numb, tingling fingers need emergency care. Splint it only if you have to go or help is far away." },
            { t: "Gently straighten the bend, then tie on a splint and a sling", why: "Straightening is a hospital job. You could pinch a nerve or a blood vessel." },
            { t: "Rub in some muscle cream and see how it feels tomorrow", why: "Tingling means a nerve or blood supply may be in trouble. That won’t wait for tomorrow." }] }],
        after: "A strain is a pulled muscle, and it usually gets better with rest, wrapped ice, a snug wrap and raising it. If a growing Scout can’t use the arm or leg, get it X-rayed.",
        src: rc("fractures", "fractures") + "; " + a("Mayo Clinic: fractures", "https://www.mayoclinic.org/first-aid/first-aid-fractures/basics/art-20056641") },
      { name: "Backstage, two minutes to go", checks: 4, art: bust({ skin: K[4], hair: "#1E1510", style: "locs", shirt: "#5B3A8E", mood: "panic" }, "#E9E2F2"),
        story: "Owen is about to speak to 300 people. Owen is breathing fast, with a tight chest. Jay holds out an inhaler: “Here, use mine!”",
        clues: [
          { t: "Listen to the breathing", say: "Fast, but quiet. No whistling sound on the way out.", key: true },
          { t: "Can Owen say a whole sentence?", say: "Yes: “I can’t do this, there are so many people out there.”", key: true },
          { t: "Has this happened before?", say: "“Before my piano recital. It went away.” Owen doesn’t have asthma.", key: true },
          { t: "How do Owen’s hands feel?", say: "“Tingly, and around my mouth too.”", key: true },
          { t: "Has Owen learned the speech?", say: "Every word. It’s a good one." },
          { t: "What’s on the inhaler’s label?", say: "Jay’s name. It was prescribed for Jay." }],
        stages: [
          { ask: "What fits best?", answers: [
            { t: "Fast breathing from fear", ok: true, why: "Quiet, fast breathing, whole sentences and tingling hands fit panic. Asthma usually wheezes and makes it hard to finish a sentence." },
            { t: "An asthma attack", why: "Owen isn’t wheezing, can talk, and has no asthma. If you weren’t sure, you’d get help." }] },
          { ask: "What helps?", answers: [
            { t: "Sit with Owen, talk softly, and breathe out slowly together, like blowing out a candle", ok: true, why: "A calm voice and slow breaths out through puckered lips let the body settle. It passes." },
            { t: "Tell Owen to just relax, because there’s nothing to be scared of", why: "“Just relax” hardly ever works. Say “You’re safe,” and that this feeling will pass." },
            { t: "Let Owen try two puffs from Jay’s inhaler, just in case", why: "Medicine is only for the person it was prescribed for." }] }],
        after: "Chest pain that doesn’t fade, blue or gray lips, wheezing or passing out means call 911. The first time someone breathes like this, have a doctor find out why.",
        src: a("MedlinePlus: hyperventilation", "https://medlineplus.gov/ency/article/003071.htm") + "; " + a("Mayo Clinic: helping with a panic attack", "https://www.mayoclinic.org/connected-care/how-to-help-someone-whos-having-a-panic-attack/cpt-20553946?p=1") + "; " + rc("asthma attack", "asthma-attack") }
    ]
  }));

  // ---------- tourniquet rehearsal (the practice band is never tightened on a person) ----------
  var FORE = "M-20 107C40 105 130 116 180 122C212 126 236 133 258 137V166C236 170 212 178 180 182C130 188 40 194 -20 192z";
  function tqArt(n, leg) {
    var sk = leg ? K[4] : K[1], X = leg ? 190 : 176, s = R(0, 0, 360, 280, "#E3F0EA");
    s += leg ? P("M-20 102L96 102C150 106 220 118 264 128C274 122 278 110 284 98C290 86 304 88 307 100C312 124 309 150 313 176C314 192 298 195 286 191C274 186 264 182 250 184C200 188 150 188 96 190L-20 196z", A.dark(sk), 5, sk) + P("M268 146q8 -6 14 2M291 108q7 -2 13 2", A.dark(sk), 2.5) + '<path d="M-10 92h70q12 54 0 114h-70z" fill="#5B6B54" stroke="' + A.dark("#5B6B54") + '" stroke-width="3"/>' + P("M100 122q12 24 0 48", A.dark(sk), 3)
      : P(FORE, A.dark(sk), 5, sk) + A.handAt(sk, 254, 151, 90, 0.43, { side: "back", spread: 0.35 }) + '<path d="' + FORE + '" fill="' + sk + '"/>' + '<path d="M-10 98h48q10 50 0 104h-48z" fill="#3E7CB1" stroke="#17406B" stroke-width="3"/>' + P("M72 128q10 20 0 40", A.dark(sk), 3);
    s += '<ellipse cx="236" cy="150" rx="16" ry="9" fill="#A6321C" stroke="#5E1F12" stroke-width="2.5"/>';
    if (n === 0) s += P("M226 156q-4 26 -2 44M238 158q2 34 0 58M248 156q5 20 4 34", "#A6321C", 6);
    if (n >= 1) s += '<path d="M' + (X - 13) + " " + (leg ? 108 : 114) + "h26q5 40 0 " + (leg ? 84 : 72) + "h-26q5-40 0-" + (leg ? 84 : 72) + 'z" fill="#22303A" stroke="#000" stroke-width="2"/>';
    if (n === 1) s += P("M" + X + " 98V74M" + (X - 7) + " 88l7 10 7-10", "#17406B", 4) + T(X, 66, "strap here", 16, "#17406B", 700, "middle");
    if (n >= 2) s += P("M" + (X - 6) + " " + (leg ? 190 : 184) + "l-10 34", "#22303A", 13);
    if (n === 2) s += P("M" + (X - 40) + " 196l-12 34m-4-12l4 12 11-7", "#B4531A", 4) + T(X - 62, 222, "pull it tight", 16, "#B4531A", 700, "end");
    if (n >= 3) s += '<g transform="rotate(' + (n === 3 ? -28 : 0) + " " + X + ' 124)">' + R(X - 32, 118, 64, 12, "#C9D3DA", "#66747F", 6, 2.5) + "</g>";
    if (n === 3) s += P("M" + (X - 36) + " 98A44 44 0 0 1 " + (X + 34) + " 92m-15-1l15 1 1-15", "#B4531A", 4);
    if (n >= 4) s += P("M" + (X + 26) + " 110v26", "#F2B632", 7);
    if (n >= 5) s += R(18, 40, 118, 34, "#fff", "#1B1F1D", 8) + T(77, 63, "On at 2:40", 17, "#1B1F1D", 700, "middle");
    if (n === 6) s += '<path d="M' + (X - 47) + " " + (leg ? 104 : 112) + "h24q5 42 0 " + (leg ? 88 : 74) + "h-24q5-42 0-" + (leg ? 88 : 74) + 'z" fill="#22303A" stroke="#000" stroke-width="2"/>' + R(X - 62, 116, 52, 12, "#C9D3DA", "#66747F", 6, 2.5);
    var c = leg ? ["Bleeding hard. Someone is calling 911", "Two to three inches above the wound", "Strap pulled as far as it will go", "Twist the rod until the bleeding stops", "Rod locked in its clip", "Time written down", "Still bleeding: a second one, closer to the heart"] : ["Bleeding hard. Someone is calling 911", "Two to three inches above the wound", "Strap pulled snug", "On a training limb: twist the rod", "Rod locked in its clip", "Time written down"];
    return SS.scene(s + SS.caption(c[n]));
  }
  SS.add("fam-tq", SS.rehearse({
    title: "Tourniquet rehearsal", kind: "Rehearsal", intro: "Get the order into your head here. Then do it on a partner, and stop before you tighten anything.",
    note: "Never tighten a tourniquet on a person for practice. It hurts, and it can do damage. Turn the rod only on a training arm, a rolled towel or a pool noodle.", parts: [
    SS.part("On an arm", "Kai was cutting a tent stake and the knife slipped. The forearm is bleeding hard, and someone is on the phone with 911. You have a manufactured tourniquet in the kit.", function (n) { return tqArt(n, false); }, [
      ["What do you try first?", "Hard, direct pressure with both hands", "Pressure stops most bleeding. The tourniquet is for when it can’t.", [["The tourniquet, since you’ve got one", "Use it when pressure fails, or when you can’t keep pressing."], ["Rinse the cut so you can see it", "That washes away the clot. Press first."]], 0],
      ["You’ve pressed hard, and it’s still pouring. Where does the strap go?", "Two to three inches above the cut, toward the shoulder", "Between the wound and the heart, on bare skin or flat cloth.", [["Right on top of the cut", "It has to squeeze the blood vessels before they reach the wound."], ["On the elbow, where it bends", "Never on a joint. If the spot falls on one, go above it."]], 1],
      ["The strap is around the arm.", "Pull the loose end tight and fasten it down", "Get all the slack out now, or you’ll twist forever. With a partner, stop here and just talk through the rest.", [["Leave it loose and let the rod do the work", "Then the rod runs out of turns before the bleeding stops."], ["Tie a knot in it, to be safe", "The fastener holds it. A knot only slows you down."]], 2],
      ["Now, on the training arm only.", "Twist the rod until the bleeding stops", "In real life it hurts a lot, and that’s expected. Tell them so.", [["Twist until it feels snug, like a bandage", "Snug isn’t enough. Blood can still get in and can’t get out."], ["Give it exactly three turns", "It isn’t about a number. You turn until the bleeding stops."]], 3],
      ["The bleeding stopped. You’re still holding the rod.", "Lock it in its clip", "Now it can’t unwind, and your hands are free.", [["Hold it until the ambulance comes", "Your hands will tire. That’s what the clip is for."], ["Unwind it a bit to ease the pain", "Never loosen it. That restarts the bleeding."]], 4],
      ["Last step?", "Write down the time where the medics will see it", "The time it went on helps the hospital decide what to do.", [["Cover it with a blanket so it isn’t scary", "Keep it in plain sight, so nobody misses it."], ["Take it off after ten minutes to check", "Only medical staff take it off."]], 5]
    ], ["Say the six steps out loud without looking", "Place one on a partner’s arm, and stop before you tighten it", "Turn the rod all the way on a rolled towel or a pool noodle"]),
    SS.part("On a leg", "A falling rock cut Noor’s lower leg. You’re pressing with all your weight, and blood is still soaking through.", function (n) { return tqArt(n, true); }, [
      ["You decide to use the tourniquet. Where?", "Two to three inches above the wound, and not on the knee", "If you ran out of room below the knee, you’d go above it.", [["Around the ankle, below the wound", "That’s the wrong side. The blood comes from above."], ["As high on the thigh as it will go", "Some teams do that when they can’t find the wound. You can see this one."]], 1],
      ["Then?", "Pull the strap tight, twist until it stops, clip it, and write the time", "Same four moves, every time.", [["Pull it tight and wait to see", "The strap alone won’t stop heavy bleeding in a leg."], ["Twist first, then pull the strap", "Slack first. Then the rod works."]], 5],
      ["The rod won’t turn any more, and it’s still bleeding.", "Put a second one just above the first, closer to the heart", "Legs are thick, so they need a second one more often than arms do.", [["Take the first off and start over", "It’s doing part of the job. Leave it."], ["Put the second one below the wound", "Both go on the heart side."]], 6],
      ["Noor says, “It hurts so much. Loosen it, please.”", "“I know it hurts. It’s saving you. I’m staying right here.”", "Tell the truth, stay with them, and keep them warm. Shock is the next danger.", [["Loosen it for just a minute", "That can restart deadly bleeding."], ["Give them pain pills and some water", "They may need surgery. Nothing by mouth."]], 6]
    ], ["Place one on a partner’s lower leg, and stop before you tighten it", "Point to where a second one would go, and say why", "Tell your counselor three times you would not use one"])
  ] }));

  // ---------- first aid kit ----------
  SS.add("fam-kit", SS.pack({
    title: "Pack the trail kit", intro: "You’re the medic for a patrol day hike. Your kit can weigh 16 ounces and cost $32. Pack it, then find out what kind of day it is.", note: "The weights and prices are made up for the game. Weigh your own kit and check real prices.",
    limits: [{ id: "oz", label: "Weight", max: 16, unit: "oz" }, { id: "d", label: "Cost", max: 32, unit: "$" }], go: "Hit the trail",
    items: [
      { id: "glove", t: "Disposable gloves", hint: "Two pairs, not latex", uses: { oz: 0.5, d: 1 } },
      { id: "gauze", t: "Gauze pads, roll and tape", hint: "Covers and holds", uses: { oz: 2, d: 4 } },
      { id: "strip", t: "Bandage strips", hint: "Twenty assorted", uses: { oz: 0.5, d: 3 } },
      { id: "mole", t: "Moleskin", hint: "Sheet and small scissors", uses: { oz: 1, d: 4 } },
      { id: "syr", t: "Irrigation syringe", hint: "Squirts clean water", uses: { oz: 1, d: 3 } },
      { id: "tri", t: "Two triangular bandages", hint: "Big cotton triangles", uses: { oz: 2, d: 4 } },
      { id: "wrap", t: "Elastic wrap", hint: "3 inches wide", uses: { oz: 2, d: 4 } },
      { id: "twz", t: "Fine-tipped tweezers", hint: "Pointed, metal", uses: { oz: 0.5, d: 4 } },
      { id: "blan", t: "Emergency blanket", hint: "Folds to a pocket size", uses: { oz: 2, d: 3 } },
      { id: "sug", t: "Glucose tablets", hint: "Tube of ten", uses: { oz: 1.5, d: 2 } },
      { id: "note", t: "Waterproof notepad and pencil", hint: "Weighs almost nothing", uses: { oz: 1, d: 2 } },
      { id: "splint", t: "Foam and metal splint", hint: "Rolls up", uses: { oz: 4, d: 9 } },
      { id: "cold", t: "Instant cold pack", hint: "Squeeze to start", uses: { oz: 5, d: 2 }, dud: "It’s heavy, and it works once. A bottle of creek water in a sock cools an ankle too." },
      { id: "per", t: "Hydrogen peroxide", hint: "Fizzes on cuts", uses: { oz: 5, d: 2 }, dud: "It irritates a wound. Clean, safe water works better, and you’re carrying that anyway." },
      { id: "snake", t: "Snakebite suction kit", hint: "Yellow pump and a blade", uses: { oz: 3, d: 12 }, dud: "Suction and cutting don’t remove venom and can do harm. A phone and a calm patient are the snakebite kit." },
      { id: "book", t: "Hardback first aid book", hint: "600 pages, full color", uses: { oz: 14, d: 10 }, dud: "Read it before the hike. On the trail it uses your whole weight limit." }],
    events: [
      { t: "Mile 1. Priya has a hot spot on one heel.", need: ["mole"], ok: "You stop right away and cut a moleskin donut. No blister.", bad: "With nothing to pad it, Priya limps, and by lunch it’s a real blister." },
      { t: "Mile 2. Tomás trips on gravel. One knee is full of grit.", need: ["syr", ["gauze", "strip"]], ok: "You flush the grit out with safe water, then cover it.", bad: "Either the grit stays in or the scrape stays open. That’s how trail scrapes get infected." },
      { t: "Lunch. A can lid slices Ben’s palm, and it’s bleeding steadily.", need: ["glove", "gauze"], ok: "Gloves on, gauze on, firm pressure. It stops, and you wrap it.", bad: "You’re either bare-handed in someone’s blood or pressing with a sweaty sock." },
      { t: "Mile 4. You find a tick on Ana’s neck.", need: ["twz"], ok: "Close to the skin, straight up, slow and steady. Out it comes.", bad: "Fingernails squash it, and the mouthparts stay in." },
      { t: "Mile 5. Kwame rolls an ankle. The ankle can take weight, but it’s swelling.", need: ["wrap"], ok: "A snug figure eight, a rest and a slow walk out. The toes stay warm.", bad: "Without support, every step out hurts more and swells more." },
      { t: "Mile 6. Mei falls and hurts a wrist. It may be broken.", need: ["tri"], ok: "A rolled magazine and jacket make the splint. One triangle ties it, and the other is the sling.", bad: "You can find something stiff on any trail. It’s the sling and ties that you’re missing." },
      { t: "While you wait for a ride, cold rain starts and Mei is shivering.", need: ["blan"], ok: "Blanket around Mei, pack underneath. Mei stays warm.", bad: "A hurt person who gets cold gets worse, and all you have are wet jackets." },
      { t: "One of your leaders has diabetes, and turns shaky and sweaty. They’re awake and can swallow.", need: ["sug"], ok: "Glucose tablets work fast. The shaking stops in about 10 to 15 minutes.", bad: "The snacks were gone an hour ago. Nobody has any sugar." },
      { t: "The medics ask what time each thing happened and what you did.", need: ["note"], ok: "It’s all on paper: times, signs and care. They thank you.", bad: "“Um, after lunch?” Details slip away fast when you’re stressed." }]
  }));

  // ---------- remote emergency ----------
  function ridge(o) {
    var s = '<svg viewBox="0 0 480 190">' + R(0, 0, 480, 190, o.night ? "#24344D" : o.rain ? "#A9B7C2" : "#DCEBF5") + '<path d="M0 118L70 60l58 44 74-74 92 84 66-46 120 60v104H0z" fill="' + (o.night ? "#1B2A3A" : "#7C98A8") + '"/><path d="M0 138q120-34 240-8t240-10v70H0z" fill="' + (o.night ? "#22382C" : "#6E9A6B") + '"/>';
    s += A.down(312, 158, 0.86, look(K[1], "#2A1A10", { shirt: "#B4531A", mood: "pain", pants: "#4A5563" })) + (o.bare ? "" : R(256, 148, 52, 9, "#C9B77C", "#7A683A", 3) + R(256, 161, 52, 9, "#C9B77C", "#7A683A", 3));
    if (o.tarp) s += '<path d="M112 116L214 78l116 34-10 6-104-26-96 30z" fill="#3E7CB1" stroke="#17406B" stroke-width="3"/>' + P("M122 118v58M322 114v58", "#5E3A20", 4);
    [[372, 0], [410, 2], [62, 3]].slice(0, o.few ? 1 : 3).forEach(function (p) { s += A.doll(p[0], 178, look(K[(p[1] + 2) % 5], "#2A1A10", { k: 0.47, shirt: ["#2F6B50", "#8A5A9B", "#3E7CB1", "#F2B632"][p[1]], mood: "think", turn: p[0] > 200 ? -0.7 : 0.7, weight: p[1] % 2 ? 1 : -1, pack: ["#7A5A3A", "#7A5A3A", "#A6321C", "#2F6FA8"][p[1]], hands: o.night && !p[1] ? [[-46, -112], [27, -74]] : null, elbow: o.night && !p[1] ? [1, -1] : null, hold: ["fist", "fist"] })); });
    if (o.rain) s += P("M40 20l-8 22M100 34l-8 22M170 12l-8 22M250 26l-8 22M330 10l-8 22M400 30l-8 22M450 14l-8 22M300 60l-8 22M60 70l-8 22", "#EAF2F8", 3);
    if (o.night) s += C(430, 34, 15, "#F6EFC8") + P("M352 126L306 100V152z", "none", 0, "#FFE9A8", 'opacity=".45"') + P("M350 126h-7", "#1B1F1D", 6);
    return s + R(8, 8, o.time.length * 9 + 20, 28, "#FFFFFF", "#1B1F1D", 8) + T(18, 28, o.time, 16) + "</svg>";
  }
  SS.add("fam-remote", SS.decide({
    title: "Four miles in", intro: "Rowan’s lower leg is broken, four miles up a trail with six Scouts and two leaders. The leaders ask what you’d do. Every choice buys something and costs something.", note: "The times, meters and points are made up for the game. Real rescues can take much longer.",
    meters: [{ id: "pt", label: "Rowan’s condition", start: 60 }, { id: "team", label: "Group strength", start: 65 }, { id: "ph", label: "Phone battery", start: 40 }, { id: "help", label: "Rescue on its way", start: 10 }],
    rounds: [
      { head: "The first ten minutes", art: ridge({ time: "3:10 PM", bare: true }), text: "Rowan is awake and in pain. The leg is swollen but not bleeding. Clouds are building. You have one bar of signal that comes and goes.", choices: [
        { t: "Take care of Rowan first: splint the leg, get a pad underneath, add a jacket", set: { pt: 20, help: -5 }, say: "The pain eases and Rowan calms down. It took 25 minutes, and nobody outside knows yet." },
        { t: "Call for help first while two others keep Rowan still and warm", set: { help: 25, ph: -10, pt: -5 }, flag: "early", say: "You get through for 40 seconds and give the trail name and the injury before it drops. The leg waits a while longer." },
        { t: "Send your fastest runner down the trail right now", set: { help: 15, team: -20 }, flag: "solo", say: "They’re moving within a minute. But one person alone on a wet trail, with no note, is now a second thing to worry about." }] },
      { head: "One bar", art: ridge({ time: "3:40 PM" }), text: function (m, f) { return f.early ? "Dispatch has your trail name. They need your exact spot, and the signal keeps dropping." : "You need to reach 911 with your exact spot. The signal keeps dropping."; }, choices: [
        { t: "Read out your coordinates in one short call, then text 911 the same facts", set: { help: 25, ph: -12 }, say: "The call breaks up, but you hear them read the numbers back. Text to 911 doesn’t work everywhere, so you don’t count on it alone." },
        { t: "Send two Scouts and a leader up the ridge, where the signal is better", set: { help: 35, team: -15, ph: -5 }, flag: "ridge", say: "Twenty minutes later there’s a clear, five-minute call. Three tired people come back wet." },
        { t: "Save the battery. A passing hiker agrees to carry a written note out", set: { help: 15, ph: 5 }, flag: "note", say: "The note has everything: place, injury, time, group size. You just can’t tell when anyone will read it." }] },
      { head: "Stay or go?", art: ridge({ time: "4:15 PM", rain: true }), text: "Rescuers think they need three to four hours. There’s a road one mile back that a truck could reach.", choices: [
        { t: "Stay here, put up the tarp and make camp around Rowan", set: { pt: 10, team: 5, help: -5 }, flag: "stay", say: "Nobody trips with a stretcher, and the leg stays still. The wait will be a long one." },
        { t: "Build a stretcher and carry Rowan to the road, trading off every few minutes", set: { help: 20, team: -30, pt: -12 }, flag: "carry", say: "You save the rescuers an hour. Carrying is brutal, though. Trip guides call for three teams of six to eight people, and you have eight in all." },
        { t: "Move only 100 yards, off the windy ridge and into the trees", set: { pt: 5, team: -8, help: 5 }, flag: "trees", say: "It’s a slow, careful carry. The trees cut the wind, and rescuers can still see your marker on the trail." }] },
      { head: "Who walks out?", art: ridge({ time: "4:45 PM", rain: true }), text: "Someone could meet the rescue team at the trailhead and lead them in.", choices: [
        { t: "One leader and two Scouts go, with a written note and a map", set: { help: 25, team: -12 }, flag: "guide", say: "They walk the crew straight to you. The group that stays is smaller, and everyone has to do more." },
        { t: "Everyone stays. Hang bright jackets where the trail forks instead", set: { team: 12, help: 5 }, say: "More hands and more warmth at camp. The rescuers have to find you by your markers and coordinates." },
        { t: "Send the four who are coldest down with one leader, so they get dry", set: { team: 5, help: 15, pt: -8 }, flag: "guide", say: "Four cold Scouts get out safely, and they can brief the crew. That leaves only three to care for Rowan." }] },
      { head: "Cold rain", art: function (m, f) { return ridge({ time: "6:00 PM", rain: true, tarp: true, few: f.guide }); }, text: "It’s 46°F and wet. Rowan is shivering and asks for the leftover chili.", choices: [
        { t: "Dry clothes, a sleeping bag, pads underneath, and no chili for now", set: { pt: 18, team: -5 }, say: "Shivering slows. Someone who may need surgery shouldn’t eat or drink, so the chili waits. Rowan forgives you eventually." },
        { t: "Get a fire going and rotate everybody through the warm spot", set: { pt: 8, team: 15, help: 3 }, say: "It takes an hour to start in the rain, but spirits rise, and the smoke helps people find you." },
        { t: "Have two people sit close on each side of Rowan and share warmth", set: { pt: 12, team: 2 }, say: "It works right away and costs nothing. The helpers get stiff, so you trade every 20 minutes." }] },
      { head: "Battery warning", art: function (m, f) { return ridge({ time: "7:20 PM", night: true, tarp: true, few: f.guide }); }, text: "Dispatch would like updates. It’s dark, and people are using the phone as a flashlight.", choices: [
        { t: "Agree on a call every 30 minutes, and switch the phone off in between", set: { ph: 12, help: 8, team: -3 }, say: "Dispatch likes a plan. You sit in the dark a bit more than you’d like." },
        { t: "Leave it on, so the rescuers can call back or find you", set: { help: 15, ph: -18 }, say: "Two useful calls come in. The battery drops fast in the cold." },
        { t: "Use the light for ten minutes to check Rowan’s toes and loosen the splint", set: { pt: 15, ph: -10 }, say: "Good thing you looked. The leg has swollen, and the ties were too tight. The color comes back to the toes." }] }],
    end: function (m, f) {
      var low = m.pt < 55 || m.team < 38 || m.ph < 5, good = m.pt >= 75 && m.team >= 45 && m.ph >= 10 && m.help >= 70;
      var t = "<p>" + (m.help >= 85 ? "Headlamps come up the trail at 7:50." : m.help >= 60 ? "Headlamps come up the trail a little after 9." : "It’s close to midnight when the first headlamp appears.") + " " + (m.pt >= 75 ? "Rowan is warm, and the paramedic says the leg looks well cared for." : m.pt >= 55 ? "Rowan is cold and sore, but stable." : "Rowan is very cold by now, and the paramedics move fast.") + " " + (m.team >= 50 ? "Your group still has the energy to help carry gear." : "Your group is worn out, and two of them need care too.") + (m.ph < 12 ? " The phone died before the last call." : "") + "</p><p>There was no perfect plan. The pattern to remember: care for the person, get a clear message out, keep the group safe and warm, and move a badly hurt person only as far as you must.</p>";
      return { stars: good ? 3 : low ? 1 : 2, head: good ? "Found fast, and in good shape." : low ? "Everyone got out, but it was rough." : "A long night, handled well.", html: t };
    }
  }));

  // ---------- nerves ----------
  SS.add("fam-nerves", SS.decide({
    title: "Wen’s first weekend", intro: "You’re the patrol leader. Wen is 11 and new. This weekend holds a first night away, a rappel and a campfire skit. You can’t make the nerves disappear, but you can help.", note: "The meters are made up for the game. Nobody’s feelings come with a number, and what helps one person may not help another.",
    meters: [{ id: "calm", label: "Wen’s calm", start: 50 }, { id: "trust", label: "Wen trusts you", start: 45 }, { id: "sure", label: "“I can do this”", start: 35 }],
    rounds: [
      { head: "Friday, 8 PM: missing home", text: "Wen has gone quiet and says, “My stomach hurts. I want to call home.”", choices: [
        { t: "“Lots of people feel this on night one. Want to help me with the lanterns?”", set: { calm: 12, trust: 8, sure: 5 }, say: "It helps to know it’s normal, and busy hands help more. Wen still wonders about that call." },
        { t: "Sit down and ask what the hardest part is, even though the game is starting", set: { trust: 20, calm: 5 }, flag: "listened", say: "It’s the dark, not the distance. You both miss capture the flag. Wen will remember that you stayed." },
        { t: "Find the Scoutmaster together and ask about a short call home", set: { calm: 15, trust: 6, sure: -6 }, flag: "adult", say: "Wen feels better, then a bit worse after hanging up. Leaders and families decide about calls, so asking was right." }] },
      { head: "Friday, 10 PM: lights out", text: "Your tent is next door. You hear sniffling.", choices: [
        { t: "Lend Wen your spare flashlight for the night", set: { calm: 14, sure: 6 }, say: function (m, f) { return f.listened ? "Because you asked, you knew it was the dark. It’s exactly the right thing." : "A lucky guess. The light helps a lot."; } },
        { t: "Talk through the tent wall about tomorrow’s pancakes until it’s quiet", set: { trust: 12, calm: 8 }, say: "Boring talk is oddly calming. You’ll be tired in the morning." },
        { t: "Teach slow breathing: in through the nose, out slowly like blowing on soup", set: { calm: 10, sure: 12 }, flag: "breathe", say: "It feels silly at first. Now Wen has a tool that works anywhere, even on a cliff." }] },
      { head: "Saturday, 9 AM: the rappel", text: "Forty feet of rock. Wen’s hands are shaking. “Do I have to?”", choices: [
        { t: "“No. It’s your choice. Want to watch me go and then decide?”", set: { trust: 15, calm: 10, sure: 4 }, flag: "choice", say: "Having a real choice takes the pressure down. Wen watches every move you make." },
        { t: "Ask the instructor to walk Wen through the gear and the backup rope", set: { calm: 8, sure: 16 }, say: "Knowing how it works shrinks the fear. The line behind you gets a little grumpy." },
        { t: "Rally the patrol: “We’re all cheering for you, Wen!”", set: { sure: 15, calm: -12, trust: -2 }, say: "It’s kind, and it’s also ten faces staring. Some people love a crowd. Wen isn’t sure." }] },
      { head: "Halfway over the edge", text: "Wen is clipped in and leaning back, then freezes. “I can’t.”", choices: [
        { t: "“Look at me. One slow breath. Now just move your left foot.”", set: { calm: 10, sure: 12 }, say: function (m, f) { return f.breathe ? "Wen does the soup breath from last night. One foot, then the other." : "One small step is easier than forty feet."; } },
        { t: "“You can come back up. Leaning out was the hard part, and you did it.”", set: { trust: 16, calm: 12, sure: -4 }, flag: "back", say: "Wen climbs back, relieved and a bit disappointed. After lunch, Wen asks to try the short wall." },
        { t: "Stay quiet and let the instructor do the talking", set: { calm: 8, sure: 8, trust: 2 }, say: "One calm voice beats three. That’s hard for a patrol leader to do, and it’s often right." }] },
      { head: "Saturday, 8 PM: the skit", text: "Wen has two lines at campfire and has practiced them nine times.", choices: [
        { t: "Rehearse once more together, on the real stage, before anyone arrives", set: { sure: 14, calm: 8 }, say: "The place feels familiar now. You skip dessert to make it happen." },
        { t: "“Forget a line? I’ll be right beside you to whisper it.”", set: { trust: 12, calm: 12 }, say: "A backup plan is a great calmer. Wen doesn’t need it, as it turns out." },
        { t: "Offer to trade: Wen runs the lights, and you take the lines", set: { calm: 16, sure: -10, trust: 4 }, say: "Huge relief. But Wen mouths both lines from the back row, and wishes a little." }] },
      { head: "Sunday morning", text: "The gear is packed. What do you do with the last ten minutes?", choices: [
        { t: "Ask Wen, “What was hard, and what helped?”", set: { sure: 14, trust: 8 }, say: "Naming what worked is how it becomes a plan for next time." },
        { t: "Tell a leader how the weekend went for Wen, good and hard", set: { calm: 8, trust: 6, sure: 4 }, flag: "adult", say: "Now an adult can keep an eye out too. You were never supposed to carry this by yourself." },
        { t: "Tell the whole patrol how brave Wen was", set: { sure: 14, calm: -6 }, say: "Wen looks at the ground and grins. For some people that’s a gift, and for others it’s a spotlight." }] }],
    end: function (m, f) {
      var n = [m.calm, m.trust, m.sure].filter(function (x) { return x >= 85; }).length, min = Math.min(m.calm, m.trust, m.sure), s = n >= 2 && min >= 65 ? 3 : min >= 52 ? 2 : 1;
      return { stars: s, head: s === 3 ? "“When’s the next campout?” Wen asks." : s === 2 ? "Wen had a good weekend, with some wobbles." : "Wen got through it. Next time could go easier.",
        html: "<p>" + (f.back ? "Backing off the rappel didn’t end it. Being allowed to stop is part of why Wen will try again. " : "") + (f.adult ? "You brought an adult in, which is always a good move when worry sticks around. " : "One thing you never tried: telling a leader. If someone’s worry doesn’t fade, or gets in the way of eating, sleeping or having fun, bring in an adult. ") + "</p><p>What helps with most stressful firsts: know what’s coming, practice in small steps, have a real choice, breathe out slowly, and have someone steady close by.</p>" };
    }
  }));

  // ---------- litter team ----------
  SS.add("fam-litter", SS.place({
    title: "Build the carry team", intro: "Your practice patient is lying on a stretcher you made. It’s 25 yards to the shelter. Eight people, eight jobs. Put each one where they help most.", note: "Matching heights within two inches is a rule for this game. In real life, get as close as you can, and trade often.", go: "Lift and carry",
    slots: [
      { id: "hl", label: "Head end, left", hint: "The heavy end", cap: 1 }, { id: "hr", label: "Head end, right", hint: "The heavy end", cap: 1 },
      { id: "ml", label: "Middle, left", cap: 1 }, { id: "mr", label: "Middle, right", cap: 1 },
      { id: "fl", label: "Foot end, left", cap: 1 }, { id: "fr", label: "Foot end, right", cap: 1 },
      { id: "lead", label: "At the head, hands free", hint: "Watches breathing, calls the moves", cap: 1 }, { id: "path", label: "Out in front", hint: "Clears the path, opens doors", cap: 1 }],
    cards: [
      { id: "jo", t: "Jo", hint: "5 ft 10, plays football" }, { id: "sam", t: "Sam", hint: "5 ft 9, rows crew" },
      { id: "ivy", t: "Ivy", hint: "5 ft 4, strong hiker" }, { id: "raj", t: "Raj", hint: "5 ft 5, swims" },
      { id: "bo", t: "Bo", hint: "5 ft 0, sturdy" }, { id: "lin", t: "Lin", hint: "4 ft 11, climbs" },
      { id: "max", t: "Max", hint: "5 ft 9, sprained wrist last week" }, { id: "dee", t: "Dee", hint: "5 ft 2, finished CPR and first aid class" }],
    sol: { jo: "hl", sam: "hr", ivy: "ml", raj: "mr", bo: "fl", lin: "fr", max: "path", dee: "lead" },
    check: function (at) {
      var H = { jo: 70, sam: 69, ivy: 64, raj: 65, bo: 60, lin: 59, max: 69, dee: 62 }, who = {}, k; for (k in at) if (at[k]) who[at[k]] = k;
      function level(x, y, n) { var p = who[x], q = who[y]; if (!p || !q) return { ok: false, t: "<strong>" + n + ":</strong> nobody is on one of the handles." }; var g = Math.abs(H[p] - H[q]); return { ok: g <= 2, t: "<strong>" + n + ":</strong> " + (g <= 2 ? "same height, so the stretcher stays level from side to side." : "one is " + g + " inches taller. The stretcher tips, and your patient slides.") }; }
      var str = ["jo", "sam"], hv = [who.hl, who.hr], full = Object.keys(who).length === 8;
      return [
        { ok: str.indexOf(hv[0]) >= 0 && str.indexOf(hv[1]) >= 0, t: "<strong>The heavy end:</strong> " + (str.indexOf(hv[0]) >= 0 && str.indexOf(hv[1]) >= 0 ? "head and chest weigh the most, and your two strongest carriers have them." : "most of a person’s weight is in the head and chest. Who are your two strongest?") },
        level("hl", "hr", "Head pair"), level("ml", "mr", "Middle pair"), level("fl", "fr", "Foot pair"),
        { ok: ["lead", "path"].indexOf(at.max) >= 0, t: "<strong>Max’s wrist:</strong> " + (["lead", "path"].indexOf(at.max) >= 0 ? "not lifting, so there won’t be a second patient." : at.max ? "a sprained wrist on a handle can let go without warning." : "Max still needs a job, and it shouldn’t be lifting.") },
        { ok: at.dee === "lead", t: "<strong>Who’s watching the patient?</strong> " + (at.dee === "lead" ? "Dee knows what normal breathing looks like, and gives one clear count: “Ready? Lift on three.”" : "The person at the head has to notice a change in breathing at once. Who has the training?") },
        { ok: full, t: "<strong>Everyone has a job:</strong> " + (full ? "all eight are ready." : "somebody is standing around with nothing to do.") }];
    },
    after: "<p>Before you lift for real, test the stretcher with a healthy person. Lift with your legs, keep your back straight, walk with short steps, and set down and trade before anyone’s grip gives out. This is for practice and for people with no sign of a neck or back injury.</p>"
  }));

  // ---------- glove removal under black light ----------
  SS.add("fam-gloves", SS.custom({
    title: "Black light glove test", kind: "Simulation", intro: "You just helped Rory with a bloody elbow. We brushed invisible practice germs on your gloves. Get cleaned up your own way. Then we turn on the black light and see where the germs went.",
    note: "Try this for real with washable paint, shaving cream or chocolate syrup on your gloves. Your counselor will want to see you do it.",
    mount: function (body, api) {
      var steps = [
        { ask: "You’re still holding gauze on Rory’s elbow, and your nose itches like mad.", c: [
          { t: "Wiggle your nose and put up with it", say: "It’s awful for a minute. Then it’s gone." },
          { t: "Give it a quick rub with the back of your glove", p: ["face"], say: "Ahh. That’s better.", why: "The back of a glove touches things too, and germs get in through your nose, mouth and eyes." },
          { t: "Ask your buddy to scratch it", say: "They think it’s hilarious, but they do it." }] },
        { ask: "Your phone buzzes on the table. It might be Rory’s family.", c: [
          { t: "Tap the screen once with your knuckle", p: ["phone"], say: "It’s Rory’s ride, ten minutes away.", why: "The phone goes home in your pocket, and you’ll hold it to your face tonight." },
          { t: "Ask your buddy to answer it", say: "It’s Rory’s ride, ten minutes away." },
          { t: "Let it ring until the gloves are off", say: "You’ll call back in two minutes." }] },
        { ask: "The elbow is bandaged. How does the first glove come off?", c: [
          { t: "Pinch the outside near the wrist and peel it down so it turns inside out", say: "It rolls off with the messy side tucked in." },
          { t: "Hook two gloved fingers inside the cuff and push it down", p: ["wrist"], say: "It slides right off. Easy.", why: "Those gloved fingers were dirty, and they slid along the bare skin inside your cuff." },
          { t: "Tug the fingertips loose one by one, then pull it off", p: ["table"], say: "It comes free with a loud snap.", why: "A stretched glove snaps back and flicks droplets at everything near it." }] },
        { ask: "Now you’re holding a used glove.", c: [
          { t: "Crumple it into your other hand, the one that still has a glove on", say: "It’s a small, sticky ball in your fist." },
          { t: "Lay it on the picnic table for a second", p: ["table"], say: "You set it down next to the napkins.", why: "That’s where everybody eats lunch." },
          { t: "Tuck it in your back pocket so it doesn’t blow away", p: ["pocket"], say: "No litter. Leave No Trace would approve.", why: "Your pocket is now the dirtiest place at camp, and your hand goes in there all day." }] },
        { ask: "One glove is left, and your other hand is bare.", c: [
          { t: "Slide two bare fingers under the cuff and roll it down over the ball", say: "The second glove wraps up the first one like a bag." },
          { t: "Pinch the outside with your bare fingers and pull fast", p: ["fingers"], say: "Off in half a second.", why: "The outside is the dirty side. Bare skin only ever touches the inside." },
          { t: "Bite the cuff and pull your hand out", p: ["face"], say: "It works. It tastes like a balloon.", why: "That’s a germ delivery service straight to your mouth." }] },
        { ask: "Now for the gloves and the bloody gauze.", c: [
          { t: "Seal it all in a plastic bag, then put the bag in the trash", say: "Zipped, labeled and gone." },
          { t: "Drop it in the open camp trash can", p: ["can"], say: "It lands on top of the paper plates.", why: "Somebody empties that can by hand, and raccoons and dogs may get there first." },
          { t: "Leave it by the first aid kit so a leader can deal with it", p: ["kit"], say: "You put it next to the clean bandages.", why: "The next person who needs a bandage will find your used ones first." }] },
        { ask: "Somebody hands you the trail mix.", c: [
          { t: "Wash with soap and running water for 20 seconds first", wash: true, say: "You hum “Happy Birthday” twice. The trail mix waits for you." },
          { t: "Your hands look perfectly clean, so dig in", p: ["snack"], say: "Peanuts, raisins and no chocolate left.", why: "Gloves can have holes too small to see. Always wash after you take them off, even when your hands look clean." },
          { t: "Wipe your hands on your shorts, then dig in", p: ["snack", "pocket"], say: "Good enough for trail mix, right?", why: "Wiping moves germs around. It doesn’t get rid of them." }] }];
      var S = { at: 0, p: {}, why: [], wash: false, uv: false }, art = SS.svg(""), stage = h("div.pl-stage", { tabindex: "-1" }), log = h("ul.pl-notes"), d = SS.dots(steps.length);
      var spot = { face: [150, 92], phone: [398, 196], wrist: [112, 192], fingers: [206, 200], table: [352, 214], pocket: [164, 258], can: [444, 246], kit: [310, 178], snack: [250, 196], buddy: [352, 118] };
      function glow(k) { var q = spot[k], s = "", i; for (i = 0; i < 9; i++) s += C(q[0] + Math.round(Math.cos(i * 2.4) * (5 + i * 1.7)), q[1] + Math.round(Math.sin(i * 2.4) * (4 + i * 1.3)), 3.2 + (i % 3), "#7CFF4F"); return "<g>" + C(q[0], q[1], 25, "#7CFF4F") .replace("/>", ' opacity=".28"/>') + s + "</g>"; }
      function draw() {
        var u = S.uv, g1 = S.at >= 3, g2 = S.at >= 5, bl = "#5AA7DD", sk = K[3], s = '<svg viewBox="0 0 480 300" role="img" aria-label="' + (u ? "Black light on. Germs glow on: " + (Object.keys(S.p).map(function (k) { return names[k]; }).join(", ") || "nothing") : "You at the picnic table after giving first aid") + '">' + R(0, 0, 480, 300, "#DDEBDD");
        s += '<path d="M0 60q60-36 120-10t120-8 120 6 120-14v80H0z" fill="#8FB58A"/>';
        s += A.doll(352, 270, look(K[2], "#1E1510", { k: 0.98, shirt: "#F2B632", weight: 0, turn: -0.5, legs: "none", hands: [[-30, -84], [20, -72]], elbow: [1, -1] })) + R(316, 176, 15, 13, "#fff", "#A9B4BC", 2, 1.5);
        s += A.doll(150, 306, look(sk, "#5A3A1E", { k: 1.42, weight: 0, shirt: "#2F6B50", pants: "#4A5563", mood: S.at > 6 ? "ok" : "think", skipArm: [1, 1] }));
        s += P("M157 236h14v16q-7 5-14 0z", "#2B3642", 2, "none");
        s += R(196, 206, 284, 14, "#B98A4E", "#7A5320", 4) + R(222, 220, 12, 80, "#9A6E38") + R(400, 220, 12, 80, "#9A6E38");
        s += A.tube("M128 146L104 178Q98 190 106 200L113 208", sk, 15, 1) + A.tube("M172 146L204 168Q214 178 210 192L209 200", sk, 15, 1) + A.tube("M128 146L112 168", "#2F6B50", 21, 1) + A.tube("M172 146L192 160", "#2F6B50", 21, 1);
        function hand(x, y, deg, flip, on) { return A.handAt(sk, x, y, deg, 0.27, { side: "back", spread: 0.7, plain: true, glove: on ? bl : "", flip: flip, line: 1.8 }); }
        s += hand(112, 204, 140, true, !g1) + hand(210, 196, 190, false, !g2);
        if (S.at === 3 || S.at === 4) s += C(206, 224, 8, "#3E7FB1", "#17406B", 2);
        s += R(384, 186, 30, 18, "#22303A", "#000", 4) + R(238, 188, 26, 18, "#C8733A", "#7D3A12", 3) + R(290, 166, 40, 38, "#fff", "#8C9AA6", 5) + P("M310 174v20M300 184h20", "#A6321C", 6) + P("M428 226h38l-5 62h-28z", "#3E4A54", 3, "#7F8D97");
        if (!u) s += '<g ' + F + ' font-size="14" font-weight="700" fill="#1B1F1D" text-anchor="middle"><text x="412" y="180">phone</text><text x="251" y="182">snack</text><text x="298" y="158">kit</text><text x="447" y="220">trash</text><text x="352" y="80">buddy</text></g>';
        if (u) s += R(0, 0, 480, 300, "#1A0B3D").replace("/>", ' opacity=".8"/>') + Object.keys(S.p).map(glow).join("") + '<g ' + F + ' font-size="15" font-weight="700" fill="#E8DFFF" text-anchor="middle"><text x="399" y="242">phone</text><text x="251" y="242">snack</text><text x="312" y="146">kit</text><text x="440" y="290">trash</text><text x="352" y="80">buddy</text><text x="150" y="28">you</text></g>';
        art.innerHTML = s + "</svg>";
      }
      var names = { face: "your face", phone: "your phone", wrist: "your wrist", fingers: "your bare fingers", table: "the picnic table", pocket: "your shorts", can: "the open trash can", kit: "the clean first aid kit", snack: "the trail mix", buddy: "your buddy" };
      function pick(c) {
        (c.p || []).forEach(function (k) { S.p[k] = true; }); if (c.why) S.why.push("<strong>" + c.t + ".</strong> " + c.why);
        if (c.wash) { S.wash = true; delete S.p.wrist; delete S.p.fingers; }
        S.at++; if (S.at === 7 && !c.wash && (S.p.fingers || S.p.wrist || S.p.phone || S.p.pocket)) S.p.buddy = true;
        log.appendChild(h("li", { html: "<strong>" + c.t + ".</strong> " + c.say })); draw(); show(true);
      }
      function show(move) {
        SS.clear(stage); d.now(S.at);
        if (S.at < steps.length) {
          stage.appendChild(h("p.pl-q", steps[S.at].ask));
          stage.appendChild(h("div.pl-choices", SS.shuffle(steps[S.at].c).map(function (c) { return h("button.pl-choice", { type: "button", onclick: function () { pick(c); } }, c.t); })));
        } else {
          stage.appendChild(h("p.pl-q", "All done. Everything looks clean. Is it?"));
          stage.appendChild(h("p.pl-actions", SS.btn("Turn on the black light", light)));
        }
        if (move) stage.focus({ preventScroll: true });
      }
      function light() {
        S.uv = true; draw(); SS.clear(stage); log.remove(); d.remove(); var n = Object.keys(S.p).length, st = n === 0 ? 3 : n <= 2 ? 2 : 1;
        done(body, api, st, n === 0 ? "Not one glowing spot. That’s clean work." : "Germs are glowing in " + n + (n === 1 ? " place." : " places."),
          n === 0 ? "<p>The dirty side only ever touched the dirty side, clean skin touched clean skin, and you washed anyway. That’s the whole method.</p>" :
            "<p>They got on " + Object.keys(S.p).map(function (k) { return names[k]; }).join(", ") + ".</p><ul>" + S.why.map(function (w) { return "<li>" + w + "</li>"; }).join("") + "</ul>" + (S.wash ? "<p>Washing saved your hands. It couldn’t save what you had already touched.</p>" : S.p.buddy ? "<p>You passed the trail mix to your buddy, so now they have some too.</p>" : ""));
      }
      body.appendChild(art); body.appendChild(d); body.appendChild(stage); body.appendChild(log); draw(); show();
      api._x = { S: S, steps: steps, light: light, choose: function (t) { var b = [].filter.call(stage.querySelectorAll(".pl-choice"), function (x) { return x.textContent === t; })[0]; b.click(); } };
    },
    selftest: function (host, assert, api) {
      var x = api._x; x.steps.forEach(function (s) { x.choose(s.c.filter(function (c) { return c.p; }).pop().t); }); x.light(); assert(SS.best("fam-gloves") === 1, "sloppy gloves get one star, got " + SS.best("fam-gloves"));
      api.restart(); x = api._x; x.steps.forEach(function (s) { x.choose(s.c.filter(function (c) { return !c.p; })[0].t); }); assert(Object.keys(x.S.p).length === 0, "clean run stays clean"); x.light(); assert(SS.best("fam-gloves") === 3, "clean gloves three stars");
    }
  }));

  // ---------- build a splint ----------
  SS.add("fam-splint", SS.custom({
    title: "Splint lab", kind: "Simulation", intro: "Help is far away and the hurt limb has to be kept still. Choose your materials, tap where the ties go, then test it. Things change after 20 minutes.",
    note: "Splint only when you must move someone or help is a long way off. If 911 is minutes away, keep the limb still with your hands and padding, and wait. The tightness scale is made up for the game. On a real person, you go by warmth, feeling and movement.",
    mount: function (body, api) {
      var cases = {
        arm: { name: "Forearm", story: "Mei fell off a bike three miles from the road. One forearm is swollen and hurts right in the middle. The skin isn’t broken. There’s a watch on that wrist.", ends: "fingers", up: "elbow", low: "wrist", skin: K[0], ring: "Take off the watch",
          rigid: [{ t: "A stick as long as your hand", a: 176, b: 256, short: true }, { t: "A magazine rolled around the arm, elbow to palm", a: 50, b: 352, ok: true }, { t: "A trekking pole at full length", a: 6, b: 474, long: true }] },
        leg: { name: "Lower leg", story: "Rowan slipped on creek rocks. The shin is swollen and very sore, with no open wound. The nearest road is hours away, and rain is coming.", ends: "toes", up: "knee", low: "ankle", skin: K[2], ring: "Loosen the boot laces",
          rigid: [{ t: "Two tent stakes, one on each side", a: 176, b: 256, short: true }, { t: "A foam sleeping pad wrapped from above the knee to past the foot", a: 40, b: 396, ok: true }, { t: "A canoe paddle down one side", a: 6, b: 474, long: true }] }
      }, key = "arm", won = {}, S, tabs = h("div.pl-tabs", { role: "group", "aria-label": "Choose a patient" }), art = SS.svg(""), ctl = h("div"), out = h("div", { "aria-live": "polite" }), story = h("p.pl-story"), tieX = [70, 150, 216, 282, 340];
      function fresh() { S = { pos: null, pad: null, rig: null, ties: {}, tight: 5, before: false, ring: false, phase: 0, tests: 0, late: null }; }
      function press() { return S.tight + (S.phase ? 3 : 0); }
      function flow() { var n = Object.keys(S.ties).filter(function (k) { return S.ties[k]; }).length; return !n ? 0 : press() >= 8 ? 2 : press() >= 7 ? 1 : 0; }
      function draw() {
        var c = cases[key], sk = c.skin, f = flow(), tip = f === 2 ? "#B9C3CE" : f === 1 ? "#D3C6BE" : sk, bend = S.pos === "fix" ? 0 : 8, s = '<svg viewBox="0 0 480 234" role="img" aria-label="' + c.name + ' with the splint so far">' + R(0, 0, 480, 234, "#E3F0EA");
        var sw = S.phase ? 12 : 4;
        if (key === "arm") {
          s += limb([["M-20 60L70 116", 76, sk], ["M70 118L80 118", 60, sk]]);
          var fa = "M70 88Q216 " + (84 + bend) + " 326 101V131Q216 " + (154 + bend) + " 70 148z";
          s += P(fa, A.dark(sk), 5, sk) + A.handAt(sk, 322, 116, 90, 0.5, { side: "back", spread: 0.35, tips: f ? tip : "" }) + '<path d="' + fa + '" fill="' + sk + '"/><circle cx="70" cy="117" r="35" fill="' + sk + '"/>';
          s += '<path d="M-10 -10h70l-14 90-60 10z" fill="#8A5A9B" stroke="' + A.dark("#8A5A9B") + '" stroke-width="3"/>'; if (!S.ring) s += P("M312 101v30", "#33404A", 12) + R(302, 105, 20, 22, "#9CCBEA", "#33404A", 5, 3);
        } else {
          s += limb([["M-20 118L80 116", 92, sk], ["M90 116L216 " + (116 + bend) + "L336 122", 66, sk]]) + '<path d="M322 84h52l12-26q30-6 34 14l4 92q-54 14-100-8z" fill="#7A5A3A" stroke="#4A3420" stroke-width="3"/>' + P("M386 66l22-8", S.ring ? "#C9B08A" : "#2A1A10", S.ring ? 4 : 6) + P("M376 88l40-10M376 108l44-8", S.ring ? "#C9B08A" : "#2A1A10", S.ring ? 3 : 6);
          s += '<path d="M-10 60h64q10 52 0 112h-64z" fill="#5B6B54" stroke="' + A.dark("#5B6B54") + '" stroke-width="3"/>' + limb([["M428 92l8 0", 15, tip], ["M430 110l8 0", 14, tip], ["M430 126l6 0", 13, tip], ["M428 142l5 0", 12, tip]]);
        }
        s += '<ellipse cx="216" cy="' + (112 + bend) + '" rx="' + (30 + sw) + '" ry="' + (20 + sw / 2) + '" fill="#B0407A" opacity=".33"/>';
        if (S.pad === "soft") s += '<path d="M92 82q124-22 250 0v72q-126 24-250 0z" fill="#9CCBEA" opacity=".62" stroke="#3E7FB1" stroke-width="2.5"/>';
        if (S.pad === "leaf") s += '<g fill="#8A9A3B" stroke="#56621E" stroke-width="1.5">' + [110, 142, 172, 206, 240, 270, 304].map(function (x, i) { return '<path d="M' + x + " " + (92 + (i % 3) * 20) + 'q14-14 28 0-14 14-28 0z"/>'; }).join("") + "</g>";
        if (S.rig != null) { var g = c.rigid[S.rig]; s += R(g.a, 146, g.b - g.a, g.ok ? 24 : 11, g.ok ? "#F2B632" : "#8A6A45", g.ok ? "#8A6410" : "#4A3420", 6, 3) + (g.ok ? R(g.a, 66, g.b - g.a, 18, "#F2B632", "#8A6410", 6, 3) : ""); }
        tieX.forEach(function (x, i) { if (S.ties[i]) { var w = 15 - press() * 0.6; s += P("M" + x + " 62q" + (6 - press()) + " 54 0 110", "#17406B", w + 4) + P("M" + x + " 62q" + (6 - press()) + " 54 0 110", "#3E7CB1", w); s += C(x, 62, 7, "#3E7CB1", "#17406B", 2.5); } });
        s += T(216, 24, "sore spot", 15, "#A6321C", 700, "middle") + P("M216 30v34", "#A6321C", 2.5) + T(key === "arm" ? 78 : 88, 200, c.up, 15, "#17406B", 700, "middle") + T(key === "arm" ? 316 : 346, 200, c.low, 15, "#17406B", 700, "middle") + T(472, 224, c.ends + (f === 2 ? ": cold, numb" : f === 1 ? ": cool, tingly" : ": warm, OK"), 15, f ? "#A6321C" : "#1E7145", 700, "end");
        if (S.phase) s += R(356, 6, 118, 28, "#fff", "#1B1F1D", 8) + T(415, 26, "20 min later", 15, "#1B1F1D", 700, "middle");
        art.innerHTML = s + "</svg>";
      }
      function group(q, list, cur, set) { return h("div", { style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 6px", fontWeight: "700" } }, q), h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" } }, list.map(function (x) { return h("button.pl-chip", { type: "button", style: { borderRadius: "12px", textAlign: "left" }, "aria-pressed": cur === x[0] ? "true" : "false", onclick: function () { set(x[0]); render(x[1]); } }, x[1]); }))); }
      function render(focus) {
        var c = cases[key]; SS.clear(tabs); Object.keys(cases).forEach(function (k) { tabs.appendChild(h("button.pl-tab" + (won[k] ? ".done" : ""), { type: "button", "aria-pressed": k === key ? "true" : "false", onclick: function () { key = k; fresh(); SS.clear(out); render(); } }, (won[k] ? "\u2713 " : "") + cases[k].name)); });
        story.textContent = c.story; SS.clear(ctl);
        if (!S.phase) {
          ctl.appendChild(group("Before you start", [["b", S.before ? "Checked: " + c.ends + " warm, can feel and move" : "Check the " + c.ends + ": warmth, feeling, movement"], ["r", c.ring]], null, function (x) { if (x === "b") S.before = true; else S.ring = true; }));
          [].forEach.call(ctl.lastChild.querySelectorAll("button"), function (b, i) { if (i ? S.ring : S.before) { b.setAttribute("aria-pressed", "true"); } });
          ctl.appendChild(group("The limb looks slightly bent", [["asis", "Leave it the way you found it"], ["fix", "Pull gently until it’s straight"]], S.pos, function (x) { S.pos = x; }));
          ctl.appendChild(group("Padding", [["none", "None, so it’s snug"], ["leaf", "Dry leaves from the trail"], ["soft", "A fleece jacket, folded smooth"]], S.pad, function (x) { S.pad = x; }));
          ctl.appendChild(group("Something stiff", c.rigid.map(function (g, i) { return [i, g.t]; }), S.rig, function (x) { S.rig = x; }));
          ctl.appendChild(h("div", { style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 6px", fontWeight: "700" } }, "Where do the ties go? Tap to add or remove."), h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" } }, ["By the " + c.up, "Above the sore spot", "On the sore spot", "Below the sore spot", "By the " + c.low].map(function (t, i) { return h("button.pl-chip", { type: "button", "aria-pressed": S.ties[i] ? "true" : "false", onclick: function () { S.ties[i] = !S.ties[i]; render(t); } }, t); }))));
        }
        ctl.appendChild(SS.slider("How tight are the ties?", 1, 9, 1, S.tight, function (v) { var q = v + (S.phase ? 3 : 0); return v + ": " + (q < 3 ? "loose" : q < 7 ? "snug" : q < 8 ? "tight" : "very tight"); }, function (v) { S.tight = v; draw(); }));
        ctl.appendChild(h("p.pl-actions", S.phase ? [SS.btn("Check again and finish", finish)] : [SS.btn("Test the splint", test)])); draw();
        if (focus) { var b = [].filter.call(ctl.querySelectorAll("button"), function (x) { return x.textContent === focus || (focus.indexOf("Check the ") === 0 && x.textContent.indexOf("Checked") === 0); })[0]; if (b) b.focus({ preventScroll: true }); }
      }
      function checks() {
        var c = cases[key], g = S.rig == null ? null : c.rigid[S.rig], up = S.ties[0] || S.ties[1], dn = S.ties[3] || S.ties[4], n = [0, 1, 2, 3, 4].filter(function (i) { return S.ties[i]; }).length;
        return [
          { ok: S.before, t: "<strong>Check first:</strong> " + (S.before ? "you know the " + c.ends + " were warm and could feel before you started." : "if the " + c.ends + " tingle later, you won’t know whether your splint did it. Check before and after.") },
          { ok: S.ring, t: "<strong>Swelling room:</strong> " + (S.ring ? "nothing tight is left on the limb." : key === "arm" ? "the watch is still on, and the wrist is swelling around it." : "the laces are still tight, and the foot is swelling inside the boot.") },
          { ok: S.pos === "asis", t: "<strong>Position:</strong> " + (S.pos === "asis" ? "splinted the way you found it." : S.pos ? "pulling on a broken bone can pinch nerves and blood vessels. Leave that to the hospital." : "decide what to do about the bend.") },
          { ok: S.pad === "soft", t: "<strong>Padding:</strong> " + (S.pad === "soft" ? "smooth and soft, with no hard edges on the bone." : S.pad === "leaf" ? "leaves crush flat, slip and scratch. After ten steps there’s no padding left." : "hard edges press on the bone. That hurts, and it can damage skin.") },
          { ok: !!(g && g.ok), t: "<strong>Length:</strong> " + (g ? g.ok ? "it reaches past the " + c.up + " and the " + c.low + ", so the break can’t wiggle." : g.short ? "it covers only the sore spot. The " + c.up + " and " + c.low + " still move, and so does the break." : "much too long. It catches on everything and pries at the injury." : "there’s nothing stiff in it yet.") },
          { ok: !!(up && dn && !S.ties[2]), t: "<strong>Ties:</strong> " + (S.ties[2] ? "one is right on the sore spot. Ouch." : up && dn ? "above and below the injury, with none on top of it." : n ? "you need at least one above and one below." : "nothing is holding it on.") },
          { ok: S.tight >= 3 && S.tight <= 6, t: "<strong>Tightness:</strong> " + (S.tight < 3 ? "it slides off as soon as " + (key === "arm" ? "Mei" : "Rowan") + " moves." : S.tight > 6 ? "the " + c.ends + " are already cool and tingly. Loosen it." : "snug, and the " + c.ends + " are still warm.") }];
      }
      function test() {
        S.tests++; var r = checks(), bad = r.filter(function (x) { return !x.ok; }).length; SS.clear(out);
        out.appendChild(h("ul.pl-checks", r.map(function (x) { return h("li." + (x.ok ? "ok" : "no"), { html: x.t }); })));
        if (!bad) { S.phase = 1; S.start = S.tight; SS.clear(out); render(); out.appendChild(h("div.pl-fb.info", { html: "<strong>It holds!</strong> You sit down to wait. Twenty minutes later the limb has swollen, and your ties didn’t get any longer. " + (flow() ? "“My " + cases[key].ends + " feel weird,” says " + (key === "arm" ? "Mei" : "Rowan") + "." : "How do the " + cases[key].ends + " look?") + " Adjust it if you need to, then check again." })); ctl.querySelector("input").focus({ preventScroll: true }); }
      }
      function finish() {
        SS.clear(out); var f = flow(), loose = press() < 4;
        if (f || loose) { S.slip = (S.slip || 0) + 1; out.appendChild(h("div.pl-fb.bad", { html: f ? "Press on a " + (key === "arm" ? "fingernail" : "toenail") + " and the color takes ages to come back. <strong>It’s still too tight for the swelling.</strong>" : "<strong>Now it slides.</strong> The splint isn’t holding anything still." })); return; }
        var sc = S.tests === 1 && !S.slip ? 3 : S.tests <= 3 ? 2 : 1; won[key] = Math.max(won[key] || 0, sc);
        var ks = Object.keys(cases), all = ks.every(function (k) { return won[k]; }), mine = key, next = ks.filter(function (k) { return !won[k]; })[0]; render(); SS.clear(ctl);
        out.appendChild(h("div.pl-fb.good", { html: "<strong>" + (mine === "arm" ? "Mei’s fingers are" : "Rowan’s toes are") + " warm again, and nothing moves that shouldn’t.</strong> Checking after 20 minutes is the step most people skip. Swelling turns a good splint into a tight one. " + (mine === "arm" ? "Add a sling, with the hand a little higher than the elbow." : "No walking on it. This is a carry-out or a rescue.") }));
        if (all) { var m = Math.min(won.arm, won.leg); done(body, api, m, m === 3 ? "Both splints passed the first time." : "Both limbs are splinted and safe.", "<p>Check, pad, span the joints, tie above and below, check again, and keep checking. Next, try it on a real friend with a real magazine.</p>"); }
        else out.appendChild(h("p.pl-actions", SS.btn("Next patient: " + cases[next].name, function () { key = next; fresh(); SS.clear(out); render(); body.scrollIntoView({ block: "nearest" }); })));
      }
      fresh(); body.appendChild(tabs); body.appendChild(story); body.appendChild(h("div.pl-panel", h("div", art), ctl)); body.appendChild(out); render();
      api._x = { S: function () { return S; }, set: function (o) { Object.keys(o).forEach(function (k) { S[k] = o[k]; }); render(); }, test: test, finish: finish, go: function (k) { key = k; fresh(); SS.clear(out); render(); }, checks: checks };
    },
    selftest: function (host, assert, api) {
      var x = api._x, good = function (n) { return { before: true, ring: true, pos: "asis", pad: "soft", rig: 1, ties: { 0: true, 3: true }, tight: n }; };
      x.test(); assert(!x.S().phase, "empty splint must fail"); x.go("arm"); x.set({ before: true, ring: true, pos: "fix", pad: "none", rig: 0, ties: { 2: true }, tight: 9 }); assert(x.checks().filter(function (r) { return r.ok; }).length === 2, "poor splint fails its checks");
      x.go("arm"); x.set(good(5)); x.test(); assert(x.S().phase === 1, "good splint passes"); x.finish(); assert(!host.querySelector(".pl-end") && /too tight/.test(host.textContent), "swelling makes it too tight"); x.set({ tight: 3 }); x.finish();
      x.go("leg"); x.set(good(4)); x.test(); x.set({ tight: 2 }); x.finish(); assert(host.querySelector(".pl-end") && SS.best("fam-splint") === 2, "a slip costs a star, got " + SS.best("fam-splint"));
      api.restart(); x = api._x; ["arm", "leg"].forEach(function (k) { x.go(k); x.set(good(5)); x.test(); x.set({ tight: 2 }); x.finish(); }); assert(SS.best("fam-splint") === 3, "careful splints earn three stars, got " + SS.best("fam-splint"));
    }
  }));

  // ---------- head-to-toe exam ----------
  SS.add("fam-exam", SS.custom({
    title: "What aren’t they telling you?", kind: "Head-to-toe exam", intro: "Three patients each point at one thing. Something else matters more. Tap the body to look and feel, tap a question to ask, then give the medics your report.",
    note: "Real exams go in the same order every time, head to toe, so nothing gets skipped. Ask first, say what you’re about to do, and check one part at a time. The points are made up for the game.",
    mount: function (body, api) {
      var Z = { head: [180, 46, "Head and eyes"], neck: [180, 106, "Neck, back of it"], chest: [180, 158, "Chest and breathing"], belly: [180, 216, "Belly"], hips: [180, 270, "Hips"], armR: [104, 184, "Right arm"], handR: [70, 262, "Right hand and wrist"], armL: [256, 184, "Left arm"], handL: [290, 262, "Left hand and wrist"], legR: [150, 344, "Right leg"], legL: [210, 344, "Left leg"], footR: [142, 446, "Right foot"], footL: [218, 446, "Left foot"] };
      var Q = { S: "How do you feel?", A: "Any allergies?", M: "Any medicines?", P: "Medical history?", L: "When did you last eat or drink?", E: "What happened?" };
      var N = { head: "No bumps. Pupils are the same size.", neck: "Not sore anywhere.", chest: "Rises evenly. Breathing is easy.", belly: "Soft. Nothing hurts.", hips: "Nothing hurts.", armR: "Fine.", armL: "Fine.", handR: "Warm. Good grip.", handL: "Warm. Good grip.", legR: "Fine.", legL: "Fine.", footR: "Warm. Can feel you and push.", footL: "Warm. Can feel you and push." };
      var PT = [
        { name: "Theo, 13", skin: K[0], hair: "#B5702A", shirt: "#B4531A", pants: "#4A5563", says: "“It’s just my wrist. Help me up?”", story: "You find Theo lying faceup below a rock ledge that’s taller than you are.",
          f: { handR: ["Swollen wrist. Theo won’t grip your hand.", 1], neck: ["Theo flinches. It’s sore in the middle, at the back.", 2], footR: ["“Your hand feels kind of fuzzy.” The toes tingle.", 2], footL: ["Same thing: tingling, and a weak push.", 2], legL: ["An old skateboard scar.", 1], E: ["“I slipped off the top and landed on my back.”", 2] }, a: { S: "“Okay, I guess. Embarrassed.”", A: "“Cats.”", M: "“Nope.”", P: "“Tonsils out in second grade.”", L: "“A sandwich at noon.”" },
          trap: ["Help Theo sit up so you can see the back", "Stop there. After a fall from higher than a person’s own height, sitting up could turn a neck injury into a lifelong one. Leave Theo the way you found them."],
          ask: "What do you do for Theo?", plan: [["Have Theo lie still while you hold the head, and call 911", 1, "A sore neck plus tingling feet means a possible spinal injury. The wrist can wait."], ["Splint the wrist, then help Theo walk slowly out to the road", 0, "The wrist is what Theo noticed. The tingling feet are what matter, and walking could make them much worse."], ["Roll Theo onto one side with a jacket under the head", 0, "Theo is awake and breathing well, so there’s no reason to move, and a good reason not to."]] },
        { name: "Amara, 15", skin: K[2], hair: "#1E1510", shirt: "#2F6B50", pants: "#5B6B54", says: "“I just skinned my knee.”", story: "Amara went over the handlebars. Amara is sitting against a tree, looks tired, and lies down when you ask.",
          f: { legR: ["Scraped knee with some gravel in it.", 1], belly: ["Hard and very sore on the left, with a bruise the shape of a handlebar.", 2], handL: ["Cool and damp. The pulse is fast and weak.", 2], armL: ["A mosquito bite.", 1], S: ["“Really thirsty. And kind of dizzy.”", 2], A: ["“Penicillin.” The hospital will want to know, once they’ve heard what’s wrong.", 1], E: ["“The handlebar got me in the stomach.”", 2] }, a: { M: "“No.”", P: "“Nothing big.”", L: "“Pancakes at eight.”" },
          trap: ["Give Amara a big drink of water for that thirst", "Thirst can be a sign of shock. Someone who may need surgery shouldn’t eat or drink, and Amara could throw up and choke."],
          ask: "What do you do for Amara?", plan: [["Lay Amara flat with knees bent, keep them warm, give nothing to eat or drink, and call 911", 1, "A hard, sore belly with cool, damp skin and a racing pulse may mean bleeding inside. Amara needs a hospital, fast."], ["Flush the gravel out, bandage the knee and let Amara rest a while", 0, "That treats the thing Amara told you about. The bleeding you can’t see is the real danger."], ["Prop Amara up, give water and a snack, and check again in 20 minutes", 0, "It feels kind, but food and water can do harm, and 20 minutes may be too long."]] },
        { name: "Dev, 58", skin: K[4], hair: "#8A8A8A", shirt: "#3E7CB1", pants: "#3E4A3A", says: "“Too much camp chili. Just a little indigestion.”", story: "Dev, a leader from another troop, sat down hard on a log, then lay back on the grass, and keeps rubbing one spot on the chest.",
          f: { chest: ["“It’s not a pain. More like a big dog sitting on me.” It has lasted ten minutes.", 2], armL: ["“That ache goes down to my elbow. My jaw, too.”", 2], handR: ["Cold and sweaty, though the day is cool.", 2], legR: ["An elastic knee brace. “Had it for years.”", 1], S: ["“Sick to my stomach. And I can’t catch my breath.”", 2], M: ["“Something for blood pressure.” The hospital will want to know, once they’ve heard what’s wrong.", 1] }, a: { A: "“None.”", P: "“High blood pressure.”", L: "“Chili, an hour ago.”", E: "“I was only stacking wood.”" },
          trap: ["Walk Dev to the car to lie down on the seat", "Walking makes a struggling heart work harder. Whatever this is, the right place to rest is right here."],
          ask: "What do you do for Dev?", plan: [["Call 911, keep Dev resting, and send someone running for the AED", 1, "Chest pressure that spreads to the arm and jaw, cold sweat and nausea can be a heart attack. An adult can ask Dev about chewing aspirin. If the breathing stops, start CPR."], ["Give Dev an antacid and see whether it settles in half an hour", 0, "Lots of people blame dinner. Half an hour of waiting can cost a lot of heart muscle."], ["Drive Dev to the hospital right now, since it’s only 20 minutes", 0, "If the heart stops in the car, nobody can help. The ambulance brings the hospital to Dev."]] }];
      var i = 0, pts = 0, max = 0, dots = SS.dots(3), stage = h("div.pl-stage", { tabindex: "-1" });
      function bodyArt(p, seen, found) {
        var s = '<svg viewBox="0 0 360 480" role="img" aria-label="' + p.name + ' lying down, seen from above">' + R(0, 0, 360, 480, "#CFE0C6") + R(48, 14, 264, 456, "#8FB3C9", "#5E8AA6", 22, 3);
        s += limb([["M150 296L146 420", 40, p.pants], ["M210 296L214 420", 40, p.pants], ["M118 150L98 206L76 250", 22, p.skin], ["M242 150L262 206L284 250", 22, p.skin]]) + limb([["M122 146L108 188", 32, p.shirt], ["M238 146L252 188", 32, p.shirt]]) + C(70, 264, 13, p.skin, A.dark(p.skin), 3) + C(290, 264, 13, p.skin, A.dark(p.skin), 3);
        s += '<path d="M116 146q8-20 36-22h56q28 2 36 22l-6 130q-58 14-116 0z" fill="' + p.shirt + '" stroke="' + A.dark(p.shirt) + '" stroke-width="3"/>' + R(166, 98, 28, 34, p.skin, A.dark(p.skin), 8, 2.5) + face(180, 58, 33, p.skin, p.hair, { mouth: "sad" }) + R(124, 424, 40, 34, "#3A2A20", "#1B1410", 12, 2) + R(198, 424, 40, 34, "#3A2A20", "#1B1410", 12, 2);
        Object.keys(Z).forEach(function (k) { var z = Z[k]; if (!seen[k]) s += C(z[0], z[1], 11, "#FFFFFF", "#17406B", 3).replace("/>", ' opacity=".72"/>'); else s += C(z[0], z[1], 13, found[k] ? "#F2B632" : "#1E7145", "#1B1F1D", 2) + (found[k] ? T(z[0], z[1] + 6, "!", 18, "#1B1F1D", 700, "middle") : P("M" + (z[0] - 6) + " " + z[1] + "l4 5 8-9", "#fff", 3)); });
        return s + "</svg>";
      }
      function run() {
        SS.clear(stage); dots.now(i); var p = PT[i], seen = {}, found = {}, order = [], trapped = false, scene = h("div.pl-scene", { style: { maxWidth: "400px" } }), art = SS.svg(""), notes = h("ul.pl-notes", { "aria-live": "polite" }), fb = SS.feedback(), cnt = h("p.pl-count");
        function draw() { art.innerHTML = bodyArt(p, seen, found); var n = Object.keys(seen).length; cnt.textContent = n + " of " + (Object.keys(Z).length + Object.keys(Q).length) + " checks done"; go.disabled = n < 5; }
        function look(k, b) {
          var g = p.f[k], label = Z[k] ? Z[k][2] : Q[k], txt = g ? g[0] : Z[k] ? N[k] : p.a[k];
          if (!seen[k]) { seen[k] = true; if (g) { found[k] = true; order.push(k); } if (Z[k]) b.setAttribute("aria-label", label + ": checked"); else b.classList.add("seen"); notes.insertBefore(h("li", { html: "<strong>" + label + (Z[k] ? ":" : "") + "</strong> " + txt }), notes.firstChild); draw(); }
          fb.say(null, "<strong>" + label + (Z[k] ? ":" : "") + "</strong> " + txt);
        }
        scene.appendChild(art);
        Object.keys(Z).forEach(function (k) { var z = Z[k], r = 25, b = h("button.pl-hot", { type: "button", "data-z": k, "aria-label": z[2], style: { left: (z[0] - r) / 3.6 + "%", top: (z[1] - r) / 4.8 + "%", width: r * 2 / 3.6 + "%", height: r * 2 / 4.8 + "%" }, onclick: function () { look(k, b); } }); scene.appendChild(b); });
        var ask = h("div.pl-clues", Object.keys(Q).map(function (k) { var b = h("button.pl-chip", { type: "button", "data-z": k, onclick: function () { look(k, b); } }, k + ": " + Q[k]); return b; }));
        var tb = h("button.pl-chip", { type: "button", "data-trap": "1", onclick: function () { trapped = true; tb.disabled = true; fb.say(false, p.trap[1]); } }, p.trap[0]); ask.appendChild(tb);
        var go = SS.btn("Give my report", report);
        stage.appendChild(h("p.pl-nodeh", p.name)); stage.appendChild(h("p.pl-story", p.story + " " + p.says));
        stage.appendChild(h("div.pl-panel", scene, h("div", cnt, ask, fb, h("p.pl-actions", go), notes))); draw();
        function report() {
          var sel = {}, need = Object.keys(p.f).filter(function (k) { return p.f[k][1] === 2; }), msg = h("p.pl-how", { "aria-live": "polite" }), send = SS.btn("Tell the medics", sent);
          SS.clear(stage); stage.appendChild(h("p.pl-nodeh", "“You’ve got ten seconds. What do we need to know?”")); stage.appendChild(h("p.pl-story", "Pick up to three things you found, most important first."));
          var list = h("div.pl-choices", order.map(function (k) { var b = h("button.pl-choice", { type: "button", "data-r": k, "aria-pressed": "false", onclick: function () { if (sel[k]) delete sel[k]; else if (Object.keys(sel).length < 3) sel[k] = true; else { upd(true); return; } b.setAttribute("aria-pressed", sel[k] ? "true" : "false"); b.classList.toggle("chosen", !!sel[k]); upd(); } }, h("strong", (Z[k] ? Z[k][2] + ":" : Q[k]) + " "), p.f[k][0]); return b; }));
          function upd(full) { var n = Object.keys(sel).length; msg.textContent = full ? "Three is all you have time for. Tap one to take it back first." : n + " of 3 picked."; send.disabled = !n; }
          if (!order.length) list.appendChild(h("p", "You didn’t find anything unusual to report."));
          stage.appendChild(list); stage.appendChild(msg); stage.appendChild(h("p.pl-actions", send)); upd(); if (!order.length) send.disabled = false; stage.focus({ preventScroll: true });
          function sent() {
            var hit = Object.keys(sel).filter(function (k) { return p.f[k][1] === 2; }), miss = need.filter(function (k) { return !found[k]; }), fluff = Object.keys(sel).length - hit.length;
            max += 4; pts += Math.min(2, hit.length) + (trapped ? 0 : 1); SS.clear(stage);
            stage.appendChild(h("div.pl-fb." + (hit.length >= 2 ? "good" : "info"), { html: (hit.length >= 3 ? "<strong>“Perfect. We’re on our way.”</strong> Every one of those changes what they do." : hit.length === 2 ? "<strong>“Good, that helps.”</strong> Two findings that matter." : hit.length ? "<strong>“Anything else?”</strong> Only one of those changes what they do." : "<strong>“Okay, sounds minor.”</strong> They’re picturing a much healthier patient than yours.") + (fluff && hit.length < 3 ? " The small stuff took up their ten seconds." : "") + (miss.length ? "<br>You never found: " + miss.map(function (k) { return (Z[k] ? Z[k][2].toLowerCase() : "“" + Q[k] + "”") + " (" + p.f[k][0] + ")"; }).join("; ") : "") }));
            var fb2 = SS.feedback(), first = true, box = h("div.pl-choices", SS.shuffle(p.plan).map(function (c) { var b = h("button.pl-choice", { type: "button", "data-ok": c[1] ? "1" : null, onclick: function () {
              if (b.disabled) return; b.classList.add(c[1] ? "ok" : "no"); fb2.say(!!c[1], c[2]); if (!c[1]) { first = false; b.disabled = true; return; }
              if (first) pts++; [].forEach.call(box.children, function (x) { x.disabled = true; }); dots.mark(i, first && hit.length >= 2 && !trapped); i++;
              var nb = SS.btn(i < PT.length ? "Next patient" : "See how you did", function () { if (i < PT.length) { run(); stage.focus({ preventScroll: true }); } else end(); }); stage.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true });
            } }, c[0]); return b; }));
            stage.appendChild(h("p.pl-q", p.ask)); stage.appendChild(box); stage.appendChild(fb2); stage.focus({ preventScroll: true });
          }
        }
        api._x = { look: function (k) { stage.querySelector('[data-z="' + k + '"]').click(); }, trap: function () { tb.click(); }, report: function (ks) { go.click(); ks.forEach(function (k) { stage.querySelector('[data-r="' + k + '"]').click(); }); [].filter.call(stage.querySelectorAll("button"), function (b) { return b.textContent === "Tell the medics"; })[0].click(); }, plan: function (ok) { [].filter.call(stage.querySelectorAll(".pl-choice"), function (b) { return !!b.getAttribute("data-ok") === ok && !b.disabled; })[0].click(); }, next: function () { [].filter.call(stage.querySelectorAll("button"), function (b) { return /^(Next patient|See how)/.test(b.textContent); })[0].click(); } };
      }
      function end() {
        SS.clear(body); var q = pts / max;
        api.finish(q >= 0.9 ? 1 : q >= 0.65 ? 0.7 : 0.3, 1, h("div", { html: "<p>" + pts + " of " + max + " points for finding, reporting and acting on what mattered.</p><p>Hurt people point at what hurts most. That’s not always what’s most dangerous. The letters on the questions spell <strong>SAMPLE</strong>: signs and symptoms, allergies, medicines, past history, last food and drink, and events.</p>" }), q >= 0.9 ? "Nothing gets past you." : q >= 0.65 ? "Good eyes. One or two things slipped by." : "They fooled you a few times. Slow down and check everything.");
      }
      body.appendChild(dots); body.appendChild(stage); run();
    },
    selftest: function (host, assert, api) {
      function play(good) { [["neck", "footR", "E", "handR", "legL"], ["belly", "handL", "S", "legR", "armL"], ["chest", "armL", "handR", "legR", "S"]].forEach(function (z, n) { var x = api._x; z.forEach(x.look); if (!good) x.trap(); x.report(good ? z.slice(0, 3) : [z[n === 2 ? 3 : 4]]); if (!good) x.plan(false); x.plan(true); x.next(); }); }
      play(false); assert(SS.best("fam-exam") === 1, "poor exam gets one star, got " + SS.best("fam-exam")); api.restart(); play(true); assert(SS.best("fam-exam") === 3, "thorough exam three stars, got " + SS.best("fam-exam"));
    }
  }));

  // ---------- triage after a storm ----------
  SS.add("fam-triage", SS.custom({
    title: "Who needs you first?", kind: "Triage simulation", intro: "A storm just dropped a huge limb on Camp Cedar. Six people need you, and the ambulance will take 12 minutes. Each check or treatment costs you one minute. Giving orders is free.",
    note: "Triage means sorting by who can’t wait, not by who is loudest. People change, so sorting never really stops. The minutes, and how fast each person gets worse, are made up for the game.",
    mount: function (body, api) {
      var ALL = {
        rosa: { n: "Rosa", x: 398, y: 84, far: "“MY ANKLE! SOMEBODY! OW!”", tag: "y", c: ["#8A5A9B", K[1], "#1E1510"], find: "Breathing fine, since Rosa is yelling. One ankle is swollen and can’t take any weight. No bleeding.", acts: [["Tell Rosa to keep still, and that help is coming", "Rosa calms down a little, and was never in danger."], ["Wrap the ankle neatly", "A tidy job, and it took a whole minute somebody else needed."]] },
        kofi: { n: "Kofi", x: 84, y: 92, far: "Slumped against a tree. Very quiet.", tag: "r", c: ["#3E7CB1", K[2], "#1E1510"], find: "Kofi felt faint and slid down, says a friend. Nothing hit them. No answer when you speak. Kofi’s chin is down on the chest, and each breath gurgles.", acts: [["Tip the head back, lift the chin, then roll Kofi onto one side", "The gurgle stops, and air moves in and out. Somebody should keep watching Kofi.", "open"], ["Shake Kofi and shout “Kofi!” until you get an answer", "Kofi doesn’t wake up, and the airway is still pinched shut."], ["Splash cool water on Kofi’s face", "Now Kofi is wet. The airway is still pinched shut."]] },
        lena: { n: "Lena", x: 250, y: 118, far: "Not talking. Holding one arm. The sleeve is soaked.", tag: "r", c: ["#F2B632", K[0], "#B5702A"], find: "A deep cut on the forearm. It’s bleeding fast and steadily through the sleeve. Lena answers you.", acts: [["Press hard on the cut with a folded shirt", "It slows down as long as someone keeps pressing. The moment you leave, it starts again.", "press"], ["Rinse it so you can see how deep it is", "Rinsing washes away the clot. It’s bleeding harder."], ["Tie a shoelace tight above the cut", "A thin lace cuts into the skin and doesn’t stop the bleeding. Use hard pressure, or a real tourniquet if you’re trained."]] },
        sam: { n: "Sam", x: 146, y: 206, far: "Walking in circles, holding an elbow.", tag: "g", c: ["#2F6B50", K[3], "#3A2A20"], find: "A scraped elbow. “I’m fine. Can I do something?”", acts: [["Clean and bandage the scrape", "It’s a nice bandage. The scrape could have waited an hour."]] },
        priya: { n: "Priya", x: 330, y: 196, far: "Walking. Says, “Wasps got me.”", tag: "r", c: ["#C8453A", K[4], "#1E1510"], find: "", acts: [["Help Priya use the epinephrine auto-injector and lie down", "Priya’s breathing eases within minutes. The hospital is still a must.", "epi"], ["Put a cold pack on the stings", "The bumps feel better. The throat doesn’t."], ["Have Priya sit and take slow, deep breaths", "It isn’t nerves. The airway is swelling."]] },
        dan: { n: "Dan", x: 430, y: 192, far: "Sitting in the mud, shivering.", tag: "y", c: ["#5B6B54", K[0], "#8A8A8A"], find: "Soaked and cold, with sore ribs. Dan, the camp ranger, is breathing well and talks in full sentences.", acts: [["Get a dry blanket around Dan and a pad underneath", "The shivering stops after a while. “Go help the kids,” says Dan."]] } };
      var S = { t: 0, called: 0, walk: false, chk: {}, now: null, open: 0, u: 0, epi: 0, help: { Mia: null, Jonah: null }, busy: {}, warned: false, vom: false, tag: {}, over: false }, LIM = 12;
      var art = SS.svg(""), clock = h("p.pl-count", { "aria-live": "polite" }), panel = h("div.pl-stage", { tabindex: "-1" }), fb = SS.feedback(), team = h("div");
      function hp(k) { if (k === "kofi") return S.open ? S.kh - (S.vom ? 1 : 0) : S.t >= 9 ? 0 : S.t >= 6 ? 1 : S.t >= 4 ? 2 : 3; if (k === "lena") return S.u >= 8 ? 0 : S.u >= 6 ? 1 : S.u >= 4 ? 2 : 3; if (k === "priya") { var v = (S.epi || S.t) - 5; return v >= 7 ? 0 : v >= 5 ? 1 : v >= 3 ? 2 : 3; } return 3; }
      function job(j) { return Object.keys(S.help).filter(function (n) { return S.help[n] === j; })[0]; }
      function reacting() { return S.t >= 5 && !S.epi; }
      function findText(k) { return k !== "priya" ? k === "kofi" && S.open ? "On one side and breathing quietly. Still not awake." : k === "lena" && job("press") ? job("press") + " is pressing hard, and the bleeding has slowed." : ALL[k].find : S.epi ? "Breathing easier after the epinephrine. The hives are fading." : reacting() ? "Hives are spreading up Priya’s neck, one lip is swollen, and you hear wheezing. Priya’s epinephrine auto-injector is in a pocket." : "Two wasp stings on the neck. A little shaky, breathing fine. “I’m okay for now.”"; }
      function person(k) {
        var p = ALL[k], x = p.x, y = p.y, c = p.c; if (S.walk && k === "sam") { x = 202; y = 244; } if (S.walk && k === "priya") { x = 290; y = 244; } p.px = x; p.py = y;
        var s = "", low = k === "kofi" && !S.open || k === "rosa" || k === "lena" || k === "dan";
        var L = look(c[1], c[2], { shirt: c[0], old: k === "dan", mood: k === "rosa" ? "panic" : k === "priya" && S.t >= 7 && !S.epi || low ? "worry" : "think" }), gy = y + 32;
        if (k === "kofi" && S.open) s = A.doll(x + 76, y + 10, Object.assign(L, { mood: "faint", rot: -90, k: 0.52, weight: 0, head: [0, 0, -14], feet: [[-2, 0, 0], [-24, -20, 0]], knee: [1, 1], hands: [[-46, -106], [-25, -121]], elbow: [1, -1] }));
        else if (k === "kofi") s = A.sitting(x, gy - 4, 0.52, Object.assign(L, { mood: "faint", head: [8, 6, 34], hands: [[14, -14], [18, -11]] }));
        else if (low) s = A.sitting(x - 4, gy - 4, 0.52, Object.assign(L, k === "lena" ? { hands: [[24, -48], [18, -44]], elbow: [1, 1] } : k === "rosa" ? { hands: [[12, -34], [18, -30]] } : {}));
        else s = A.doll(x, gy + 2, Object.assign(L, { k: 0.48, weight: k === "sam" ? 1 : -1 }));
        if (k === "lena") s += P("M" + (x + 1) + " " + (y + 5) + "l8 -1", "#A6321C", job("press") ? 3 : 6);
        if (k === "kofi") s = R(x - 30, y - 66, 17, 92, "#7A5A3A", "#4A3420", 5, 3) + C(x - 22, y - 70, 25, "#5E8A58", "#3E6A3C", 3) + s;
        var lab = p.n + (S.chk[k] ? "" : " ?"), w = lab.length * 8.4 + 14, ly = y + 34; if (k === "kofi" && S.open) x += 30; return s + R(x - w / 2, ly, w, 21, "#fff", S.now === k ? "#B4531A" : "#1B1F1D", 7, S.now === k ? 3.5 : 1.5) + T(x, ly + 16, lab, 15, "#1B1F1D", 700, "middle");
      }
      function draw() {
        var s = '<svg viewBox="0 0 480 310" role="img" aria-label="Camp map with six hurt people">' + R(0, 0, 480, 310, "#A9C79C") + '<path d="M0 0h480v30q-60 18-120 4t-120 6-120-6-120 4z" fill="#6D8F68"/><path d="M0 250q120-20 240 0t240-6v66H0z" fill="#C6B78E"/>';
        s += '<path d="M150 82l34-46 34 46z" fill="#E9A15B" stroke="#A0602A" stroke-width="3"/><path d="M296 74l30-42 30 42z" fill="#7DA7C9" stroke="#3E6B8E" stroke-width="3"/>' + P("M120 156Q210 168 304 150", "#4A3420", 19) + P("M120 156Q210 168 304 150", "#7A5A3A", 13) + P("M170 162l-14 26M222 164l12 24M270 156l18-22", "#7A5A3A", 6) + C(152, 190, 11, "#5E8A58") + C(238, 190, 10, "#5E8A58") + C(292, 130, 10, "#5E8A58");
        s += P("M246 288v-90", "#66747F", 5) + '<path d="M248 198h34l-8 9 8 9h-34z" fill="#C8453A"/>';
        Object.keys(ALL).sort(function (a, b) { return ALL[a].y - ALL[b].y; }).forEach(function (k) { s += person(k); });
        art.innerHTML = s + R(6, 6, 104, 27, "#fff", "#1B1F1D", 8) + T(58, 25, "Minute " + Math.min(S.t, LIM), 16, "#1B1F1D", 700, "middle") + "</svg>";
        clock.textContent = S.over ? "The ambulance is here." : LIM - S.t + " minutes until the ambulance" + (S.called ? "." : ", if somebody calls 911.");
      }
      function tick(msg, good) {
        S.t++; if (!job("press") && !S.press) S.u++; S.press = false;
        var extra = []; Object.keys(S.help).forEach(function (n) { if (S.help[n] === "call" && S.t >= S.busy[n]) { S.help[n] = null; extra.push(n + " is off the phone. The ambulance is coming, and " + n + " is free again."); } });
        if (S.open && !S.vom && !job("watch") && S.t - S.seen >= 5) { S.vom = true; extra.push("Kofi threw up, and nobody was watching. The airway got blocked for a while before anyone noticed."); }
        if (reacting() && job("walkers") && !S.warned) { S.warned = true; extra.push("<strong>" + job("walkers") + " yells: “Priya’s lip is swelling up!”</strong>"); }
        else if (S.t >= 8 && reacting() && !S.warned) { S.warned = true; extra.push("Priya has stopped talking. Priya is bent over, hands on knees."); }
        fb.say(good == null ? null : good, msg + (extra.length ? "<br>" + extra.join("<br>") : "")); if (S.t >= LIM) { S.over = true; S.now = null; }
        render();
      }
      function check(k) { S.now = k; S.chk[k] = true; if (k === "kofi") S.seen = S.t + 1; tick("<strong>You check " + ALL[k].n + ".</strong> " + "Look below for what you find."); }
      function act(k, i) { var x = ALL[k].acts[i], f = x[2], ok = false; if (f === "open") { S.kh = hp("kofi"); S.open = S.t + 1; S.seen = S.t + 1; ok = true; } if (f === "press") { S.press = true; ok = true; } if (f === "epi") { S.epi = S.t; ok = true; } tick("<strong>" + x[0] + ".</strong> " + x[1], ok ? true : null); }
      function order(j) { var n = Object.keys(S.help).filter(function (q) { return !S.help[q]; })[0]; if (!n) return; S.help[n] = j; if (j === "call") { S.called = S.t || 0.5; S.busy[n] = S.t + 3; } fb.say(null, "<strong>“" + n + ", " + { call: "call 911. Tell them Camp Cedar, six hurt, one not waking up.", press: "press right here, hard, and don’t let up.", watch: "watch Kofi’s chest and shout if anything changes.", walkers: "stay with the walkers and yell if anyone gets worse." }[j] + "”</strong>"); render(); }
      function render() {
        draw(); SS.clear(panel); SS.clear(team);
        if (S.over) return tags();
        var k = S.now;
        if (k) {
          panel.appendChild(h("p.pl-nodeh", ALL[k].n)); panel.appendChild(h("p.pl-story", { style: { marginTop: "4px" } }, findText(k)));
          var can = ALL[k].acts.map(function (x, i) { return [x, i]; }).filter(function (q) { return !(k === "kofi" && S.open) && !(k === "lena" && job("press")) && !(k === "priya" && (S.epi || !reacting())); });
          if (can.length) panel.appendChild(h("div.pl-choices", { style: { margin: "0 0 14px" } }, SS.shuffle(can).map(function (q) { return h("button.pl-choice", { type: "button", "data-a": k + q[1], onclick: function () { act(k, q[1]); } }, q[0][0], h("em", " (1 minute)")); })));
        }
        panel.appendChild(h("p.pl-ask", { style: { margin: "0 0 6px" } }, k ? "Or go to someone else (1 minute):" : "Where do you go first? Each one costs a minute."));
        var row = h("div.pl-choices", { style: { gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))" } });
        if (!S.walk) row.appendChild(h("button.pl-choice", { type: "button", "data-a": "walk", onclick: function () { S.walk = true; S.help.Sam = null; tick("<strong>“If you can walk, come to the flagpole!”</strong> Sam and Priya come over. Now you know two people can walk, and four can’t or won’t. Sam says, “I can help.”", true); } }, h("strong", "Shout to everyone: "), "“If you can walk, come to the flagpole!”"));
        Object.keys(ALL).forEach(function (q) { if (q === S.now) return; row.appendChild(h("button.pl-choice", { type: "button", "data-a": "check-" + q, onclick: function () { check(q); } }, h("strong", (S.chk[q] ? "Recheck " : "Check ") + ALL[q].n + ": "), q === "priya" && S.warned && !S.epi ? "Something’s wrong. Priya’s lip is swollen." : q === "kofi" && S.open ? "On one side." : q === "lena" && job("press") ? job("press") + " is pressing on the cut." : ALL[q].far)); });
        panel.appendChild(row);
        var J = [["call", "Call 911", !S.called], ["press", "Press on Lena’s cut", S.chk.lena && !job("press")], ["watch", "Watch Kofi breathe", S.open && !job("watch")], ["walkers", "Watch the walkers", S.walk && !job("walkers")]].filter(function (j) { return j[2]; }), free = Object.keys(S.help).filter(function (n) { return !S.help[n]; });
        var lab = { call: "on the phone with 911", press: "pressing on Lena’s cut", watch: "watching Kofi", walkers: "watching the walkers" };
        team.appendChild(h("p.pl-ask", { style: { margin: "12px 0 4px" } }, "Your helpers (orders are free)"));
        team.appendChild(h("ul", { style: { margin: "0 0 8px" } }, Object.keys(S.help).map(function (n) { var j = S.help[n]; return h("li", h("strong", n + ": "), j ? lab[j] : "ready", j && j !== "call" ? h("button.pl-hintb", { type: "button", style: { margin: "0 0 0 10px" }, onclick: function () { S.help[n] = null; if (j === "watch") S.seen = S.t; render(); } }, "call back") : null); })));
        team.appendChild(free.length && J.length ? h("div.pl-clues", J.map(function (j) { return h("button.pl-chip", { type: "button", "data-o": j[0], onclick: function () { order(j[0]); } }, free[0] + ": " + j[1]); })) : h("p.pl-how", free.length ? "No orders to give yet. Checking people gives you ideas." : "Everyone is busy."));
      }
      function tags() {
        var C3 = [["r", "Red: can’t wait"], ["y", "Yellow: can wait a while"], ["g", "Green: can wait a long time"]], go = SS.btn("Hand over to the medics", end); go.disabled = true;
        panel.appendChild(h("p.pl-nodeh", "“Who goes first?”")); panel.appendChild(h("p.pl-story", { style: { marginTop: "4px" } }, "Give everyone a color, from what you know right now."));
        Object.keys(ALL).forEach(function (k) { panel.appendChild(h("div", { style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 4px" } }, h("strong", ALL[k].n + ": "), S.chk[k] ? findText(k) : "Never checked. " + ALL[k].far), h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" }, role: "group", "aria-label": "Color for " + ALL[k].n }, C3.map(function (c) { return h("button.pl-chip", { type: "button", "data-t": k + c[0], "aria-pressed": "false", onclick: function (e) { S.tag[k] = c[0]; [].forEach.call(e.currentTarget.parentNode.children, function (b) { b.setAttribute("aria-pressed", b === e.currentTarget ? "true" : "false"); }); go.disabled = Object.keys(S.tag).length < 6; } }, c[1]); })))); });
        panel.appendChild(h("p.pl-actions", go));
      }
      function end() {
        var H = [hp("kofi"), hp("lena"), hp("priya")], sum = H[0] + H[1] + H[2], good = Object.keys(ALL).filter(function (k) { return S.tag[k] === ALL[k].tag; }).length, wrong = Object.keys(ALL).filter(function (k) { return S.tag[k] !== ALL[k].tag; });
        var st = Math.min.apply(null, H) >= 2 && good >= 5 && S.called && S.called <= 3 ? 3 : sum >= 5 && good >= 4 && S.called ? 2 : 1, W3 = ["in very bad shape", "in bad shape", "stable", "doing well"], nm = { r: "red", y: "yellow", g: "green" };
        SS.clear(panel); SS.clear(team); fb.reset(); clock.remove();
        done(body, api, st, st === 3 ? "Every person who couldn’t wait got you in time." : st === 2 ? "Most of them got help in time." : "The quiet ones ran out of time.",
          "<ul><li><strong>Kofi</strong> is " + W3[H[0]] + ". " + (S.open ? "Opening the airway took one minute." : "Nobody opened Kofi’s airway. It takes one minute.") + "</li><li><strong>Lena</strong> is " + W3[H[1]] + ". " + (S.u < 4 ? "Steady pressure saved Lena a lot of blood." : "Lena bled for " + S.u + " minutes. A helper’s hands could have done that job.") + "</li><li><strong>Priya</strong> is " + W3[H[2]] + ". " + (S.epi ? "You caught the reaction at minute " + S.epi + "." : "Priya walked and talked at first, so nobody looked again. People change.") + "</li><li><strong>911</strong> " + (S.called ? S.called <= 3 ? "was called early." : "was called at minute " + Math.round(S.called) + "." : "was never called. The ambulance only came because a neighbor heard the crash.") + "</li><li><strong>Colors:</strong> " + good + " of 6 match the medics’ choices." + (wrong.length ? " They chose " + wrong.map(function (k) { return nm[ALL[k].tag] + " for " + ALL[k].n; }).join(", ") + "." : "") + "</li></ul><p>" + (st < 3 ? "Rosa was the loudest. If you can yell, you can breathe. " : "") + "Real responders look at breathing, bleeding and blood flow, and whether someone can follow a simple request. Then they go around again.</p>");
      }
      body.appendChild(clock); body.appendChild(art); body.appendChild(fb); body.appendChild(panel); body.appendChild(team); render();
      api._x = { S: S, a: function (q) { var b = body.querySelector('[data-a="' + q + '"]'); if (!b) throw Error("no action " + q); b.click(); }, o: function (q) { var b = body.querySelector('[data-o="' + q + '"]'); if (!b) throw Error("no order " + q); b.click(); }, end: function (m) { Object.keys(m).forEach(function (k) { body.querySelector('[data-t="' + k + m[k] + '"]').click(); }); [].filter.call(body.querySelectorAll("button"), function (b) { return /Hand over/.test(b.textContent); })[0].click(); } };
    },
    selftest: function (host, assert, api) {
      var x = api._x, n = 0; ["check-rosa", "rosa1", "check-sam", "sam0", "check-dan", "dan0", "walk", "check-rosa", "rosa0", "check-lena", "lena0", "check-kofi"].forEach(function (q) { x.a(q); }); assert(x.S.over, "twelve minutes pass"); x.end({ rosa: "r", kofi: "y", lena: "r", sam: "g", priya: "g", dan: "y" }); assert(SS.best("fam-triage") === 1, "loudest first gets one star, got " + SS.best("fam-triage"));
      api.restart(); x = api._x; x.o("call"); x.a("walk"); x.o("walkers"); x.a("check-lena"); x.o("press"); x.a("check-kofi"); x.a("kofi0"); x.o("watch"); x.a("check-rosa"); x.a("check-dan"); x.a("check-priya"); x.a("priya0"); x.a("check-sam"); while (!x.S.over && n++ < 9) x.a(n % 2 ? "check-kofi" : "check-dan"); x.end({ rosa: "y", kofi: "r", lena: "r", sam: "g", priya: "r", dan: "y" }); assert(SS.best("fam-triage") === 3, "good triage gets three stars, got " + SS.best("fam-triage") + " " + host.textContent.slice(-500));
    }
  }));

  // ---------- gym rescue ----------
  SS.add("fam-aed", SS.custom({
    title: "Rescue in the gym", kind: "Team simulation", intro: "Coach Ortiz collapses at practice. You have four people and an AED in the lobby. The graph shows blood reaching the coach’s brain. It only moves while someone is pushing on the chest.",
    note: "The times are made up for the game, but the shape is real. A real class teaches you hand position, depth and breaths.",
    mount: function (body, api) {
      var PEOPLE = { You: ["took a CPR class last month", "#2F6B50", K[3], "#3A2A20"], Bea: ["fastest runner on the team", "#C8453A", K[4], "#1E1510"], Cole: ["custodian, knows the address and every door", "#5B6B54", K[0], "#8A8A8A"], Ty: ["strong, and took the same CPR class", "#5B3A8E", K[2], "#1E1510"] };
      var JOBS = [["push", "Push on the chest"], ["call", "Call 911 on speaker"], ["aed", "Get the AED from the lobby"], ["door", "Meet the ambulance at the door"]];
      var fetch = { You: 70, Bea: 45, Cole: 75, Ty: 65 }, learn = { You: 5, Ty: 5, Bea: 18, Cole: 20 };
      var S = { seg: [], shock: null, danger: false, who: {}, stageArt: "down", off: 0, started: false, notes: [], at: 0, crew: 420 }, art = SS.svg(""), stage = h("div.pl-stage", { tabindex: "-1" }), fb = h("div", { "aria-live": "polite" }), beat = null, down = false;
      function total() { return S.seg.reduce(function (a, s) { return a + s[0]; }, 0); }
      function add(d, flow) { S.seg.push([d, flow]); if (flow === 0 && S.started) S.off += d; }
      function clockText(t) { return Math.floor(t / 60) + ":" + ("0" + Math.round(t % 60)).slice(-2); }
      function draw() {
        var s = '<svg viewBox="0 0 480 330" role="img" aria-label="Gym floor and a graph of blood flow. Time ' + clockText(total()) + '">' + R(0, 0, 480, 186, "#DDE6EE") + R(0, 112, 480, 74, "#D9A766") + P("M0 140h480M0 164h480M80 112l-26 74M200 112l-14 74M330 112l12 74M430 112l24 74", "#C08C4C", 2) + P("M400 20v52M372 26h56v34h-56z", "#66747F", 4, "#fff") + P("M388 62h24", "#C8453A", 5);
        s += "<!--b-->" + A.down(384, 147, 1.2, look(K[1], "#8A5A2A", { style: "short", shirt: S.pads ? K[1] : "#3E7CB1", pants: "#3A4A57", hands: [[-2, -58], [-5, -57]], elbow: [1, 1] }));
        if (S.pads) s += R(240, 137, 20, 15, "#fff", "#17406B", 4, 2.5) + R(276, 126, 20, 13, "#fff", "#17406B", 4, 2.5) + P("M250 153Q268 182 330 176M286 139q12 30 46 33", "#1B1F1D", 2.5);
        if (S.aed) s += R(326, 164, 46, 20, "#F2B632", "#7A5A10", 5, 3) + T(349, 180, "AED", 14, "#1B1F1D", 700, "middle");
        if (S.who.push && S.stageArt !== "clear") { var p = PEOPLE[S.swap || S.who.push], cp = A.cpr(look(p[2], p[3], { shirt: p[1], old: p[3] === "#8A8A8A" }), 0, down ? 5 : 0), at = '<g transform="translate(154 21) scale(.706)">'; s = s.replace("<!--b-->", at + cp.behind + "</g>") + at + cp.over + "</g>"; }
        if (S.stageArt === "clear") s += T(236, 90, "Stand clear", 20, "#A6321C", 700, "middle") + P("M150 118q86-18 172 0", "#A6321C", 3, "none", 'stroke-dasharray="7 7"');
        var X = function (t) { return 44 + t / 480 * 424; }, base = 306, H = 72, t = 0, d = "M44 " + base, fl = "";
        s += R(0, 186, 480, 144, "#F7F9FB") + R(44, base - H * 0.95, 424, H * 0.35, "#E2F2E8") + P("M44 220V306H470", "#66747F", 2); S.seg.forEach(function (g) { var y = base - g[1] * H; if (g[0] >= 7 && g[1] === 0 && S.first != null && t >= S.first) fl += R(X(t), base - H, X(t + g[0]) - X(t), H, "#A6321C").replace("/>", ' opacity=".16"/>'); d += "L" + (X(t) + 1.5).toFixed(1) + " " + y.toFixed(1); t += g[0]; d += "L" + X(t).toFixed(1) + " " + y.toFixed(1); });
        s += fl + P(d, "#A6321C", 3.5); if (S.shock != null) s += P("M" + (X(S.shock) + 5) + " 218l-7 14h8l-5 14", "#B4531A", 4);
        [0, 120, 240, 360, 480].forEach(function (q) { s += T(X(q), 324, q / 60 + (q ? "" : " min"), 14, "#3A4654", 400, "middle"); });
        s += T(48, 208, "Blood reaching the brain", 15) + R(374, 191, 98, 25, "#1B1F1D", null, 6) + T(423, 209, "Time " + clockText(total()), 15, "#fff", 700, "middle");
        art.innerHTML = s + "</svg>";
      }
      function pump(on) { clearInterval(beat); beat = null; down = false; if (on && !SS.reduce) beat = setInterval(function () { if (!document.contains(art)) { clearInterval(beat); return; } down = !down; draw(); }, 280); }
      var R2 = [
        { ask: "Coach Ortiz drops during a drill. You tap and shout. No answer. Every few seconds there’s a snoring gasp.", c: [
          { t: "Gasping isn’t breathing. Treat it as cardiac arrest", say: "Right. Those gasps are a reflex, and they don’t count as breathing.", go: function () { add(10, 0); } },
          { t: "Watch a bit longer. The gasps may turn into breathing", say: "They get farther apart. Half a minute is gone, and no blood has moved.", go: function () { add(38, 0); } },
          { t: "Roll the coach onto one side to make breathing easier", say: "That’s for someone who’s breathing normally. Now you have to roll the coach back.", go: function () { add(42, 0); } }] },
        { jobs: true },
        { ask: function () { return S.who.aed + " is back with the AED and turns it on. “Attach pads to bare chest.”"; }, pre: function () { S.aed = true; }, c: [
          { t: "Keep pushing while someone else opens the shirt and sticks on the pads", say: "It’s crowded, but the pads go on around the pushing hands. Blood keeps moving.", go: function () { S.pads = true; add(18, 0.85); add(4, 0); } },
          { t: "Stop pushing for a moment so the pads go on straight", say: "Very neat pads. The graph fell to zero while you admired them.", go: function () { S.pads = true; add(28, 0); } },
          { t: "Finish two full minutes of pushing first, then use it", say: "Pushing buys time. Only the shock can fix this rhythm, and it just got later.", go: function () { S.pads = true; add(115, 0.72); add(4, 0); } }] },
        { ask: "“Check pads.” The coach’s chest is soaked with sweat, and one pad is peeling.", c: [
          { t: "Wipe the chest dry with a towel while the pushing goes on, then press the pad down", say: "Four seconds. Dry skin, good contact.", go: function () { add(6, 0.85); } },
          { t: "Hold the wet pad down hard with your hand", say: "It keeps losing contact, and nobody can touch the coach during a shock anyway. You end up drying the chest.", go: function () { add(26, 0); } },
          { t: "Ask everyone to back up so the skin can air-dry", say: "Sweat doesn’t dry that fast. You use a towel in the end.", go: function () { add(22, 0); } }] },
        { ask: "“Analyzing. Do not touch the patient.”", c: [
          { t: "“Everybody clear!” All hands off, just for this", say: "The pushing stops for ten seconds. The AED reads the heart and starts charging.", go: function () { add(10, 0); } },
          { t: "Keep pushing. Pauses are bad for the brain", say: "“Motion detected.” It can’t read a heart that’s being pushed on, so it starts over.", go: function () { add(20, 0.85); add(10, 0); } },
          { t: "Stop pushing, but hold the coach’s hand for comfort", say: "It’s kind, but touching the coach confuses the reading. It starts over.", go: function () { add(22, 0); } }] },
        { ask: "“Shock advised. Press the flashing button.” Ty is still kneeling against the coach’s leg.", pre: function () { S.stageArt = "clear"; }, c: [
          { t: "Look from head to toe, say “Clear!” again, then press it", say: "Ty scoots back. Shock delivered.", go: function () { add(4, 0); S.shock = total(); add(1, 0); } },
          { t: "Press it right away. Every second counts", say: "Ty jumps back just in time. That was luck. The person pressing the button is in charge of everyone’s safety.", go: function () { add(1, 0); S.shock = total(); S.danger = true; } },
          { t: "Go back to pushing and let the ambulance crew do the shock", say: "The AED tells you again and again. A minute and a half later, you press it.", go: function () { add(90, 0.7); add(6, 0); S.shock = total(); } }] },
        { ask: "Shock delivered. The coach’s body jerked, and now it’s still. Everyone looks at you.", pre: function () { S.stageArt = "down"; }, c: [
          { t: "Start pushing again right now", say: "A shocked heart needs help getting going. The blood is moving again.", go: function () { add(3, 0); add(60, 0.85); } },
          { t: "Feel for a pulse and wait to see if it worked", say: "Twenty-five seconds at zero. The AED will check for you in two minutes.", go: function () { add(27, 0); add(55, 0.85); } },
          { t: "Peel the pads off so there’s room for hands, then push", say: "The pads stay on until the crew takes over. You have to stick them back down.", go: function () { add(20, 0); add(55, 0.85); } }] },
        { ask: function () { return "Two minutes of pushing. " + (S.who.push === "You" ? "Your arms are shaking." : S.who.push + "’s arms are shaking.") + " The pushes are getting shallow."; }, c: [
          { t: "Swap pushers during the AED’s next check", say: "The new person’s hands are ready before the AED finishes. No extra pause at all.", go: function () { swap(); add(9, 0); add(95, 0.88); } },
          { t: "Don’t swap. Changing people means stopping", say: "Tired arms push less deeply, often without noticing. Look at the graph.", go: function () { add(9, 0); add(95, 0.5); } },
          { t: "Stop and work out who goes next", say: "The plan gets made while the coach’s brain waits. Decide the order before you need it.", go: function () { swap(); add(24, 0); add(80, 0.85); } }] }];
      function swap() { S.swap = ["You", "Ty", "Bea", "Cole"].filter(function (n) { return n !== S.who.push; })[0]; }
      function show(move) {
        SS.clear(stage); if (S.at >= R2.length) return end(); var r = R2[S.at]; if (r.pre) r.pre(); draw(); pump(S.started && S.stageArt !== "clear");
        if (r.jobs) return jobs(move);
        stage.appendChild(h("p.pl-q", typeof r.ask === "function" ? r.ask() : r.ask));
        var box = h("div.pl-choices", SS.shuffle(r.c).map(function (c) { return h("button.pl-choice", { type: "button", onclick: function () { [].forEach.call(box.children, function (b) { b.disabled = true; }); c.go(); S.notes.push("<strong>" + c.t + ".</strong> " + c.say); next(c.say, box, this); } }, c.t); })); stage.appendChild(box); if (move) stage.focus({ preventScroll: true });
      }
      function next(say, box, b) { if (b) b.classList.add("chosen"); draw(); SS.clear(fb); stage.appendChild(h("div.pl-fb.info", { html: say })); S.at++; var nb = SS.btn("Continue", function () { show(true); }); stage.appendChild(h("p.pl-actions", nb)); nb.focus({ preventScroll: true }); }
      function jobs(move) {
        var W3 = S.who; SS.clear(stage); stage.appendChild(h("p.pl-q", "Point at people and give each one a job. If you say “somebody call 911,” nobody does."));
        JOBS.forEach(function (j) { stage.appendChild(h("div", { style: { margin: "0 0 12px" } }, h("p", { style: { margin: "0 0 4px", fontWeight: "700" } }, j[1] + (W3[j[0]] ? ": " + W3[j[0]] : "")), h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" }, role: "group", "aria-label": j[1] }, Object.keys(PEOPLE).map(function (n) { var el = JOBS.filter(function (q) { return W3[q[0]] === n && q[0] !== j[0]; })[0]; return h("button.pl-chip", { type: "button", "data-j": j[0] + n, "aria-pressed": W3[j[0]] === n ? "true" : "false", style: el ? { opacity: ".6" } : {}, onclick: function () { if (el) W3[el[0]] = null; W3[j[0]] = n; jobs(); var f = stage.querySelector('[data-j="' + j[0] + n + '"]'); if (f) f.focus({ preventScroll: true }); } }, n); })))); });
        stage.insertBefore(h("ul", Object.keys(PEOPLE).map(function (n) { return h("li", h("strong", n + ": "), PEOPLE[n][0]); })), stage.children[1]);
        var ok = JOBS.every(function (j) { return W3[j[0]]; }), go = SS.btn("Go, go, go!", function () {
          var w = W3.push, f = fetch[W3.aed], d = learn[w]; S.first = total(); add(d, 0); S.started = true; S.crew = 420 + (W3.call === "Cole" ? 0 : 25);
          add(Math.max(10, f - d), d > 5 ? 0.7 : 0.88);
          var say = w + (w === "You" ? " start" : " starts") + " pushing after " + d + " seconds" + (d > 5 ? ", with the 911 operator talking " + (w === "Bea" ? "Bea" : w) + " through it" : ", hard and fast in the middle of the chest") + ". " + W3.aed + (W3.aed === "You" ? " get" : " gets") + " back with the AED in " + f + " seconds" + (f > 45 ? ". Somebody here is faster" : "") + ". " + (W3.call === "Cole" ? "Cole gives the exact address and which door to use." : W3.call + (W3.call === "You" ? " have" : " has") + " to hunt for the street address, and Cole knew it by heart.") + " " + W3.door + (W3.door === "You" ? " hold" : " holds") + " the door for the crew.";
          S.notes.push("<strong>Jobs.</strong> " + say); SS.clear(stage); next(say);
        }); go.disabled = !ok; stage.appendChild(h("p.pl-actions", go)); if (move) stage.focus({ preventScroll: true });
      }
      function end() {
        pump(false); draw(); var st = S.danger ? 1 : S.shock <= 150 && S.off <= 42 ? 3 : S.shock <= 230 && S.off <= 80 ? 2 : 1;
        done(body, api, st, st === 3 ? "That’s how a good team does it." : S.danger ? "Fast, but somebody could have been shocked." : st === 2 ? "You gave the coach a real chance." : "The coach needed more blood flow, sooner.",
          '<div class="pl-stat"><div><b>' + clockText(S.shock) + "</b><span>first shock</span></div><div><b>" + S.off + " sec</b><span>with nobody pushing</span></div></div><p>At " + clockText(Math.max(total(), S.crew - 90)) + ", " + S.who.door + " " + (S.who.door === "You" ? "lead" : "leads") + " the ambulance crew straight to you, and they take over. The heart association’s goal is a shock within 3 to 5 minutes of the collapse, because the chance of survival falls about 7 to 10 percent with each minute without one.</p><p>Even perfect CPR doesn’t always save someone. It always gives them a better chance than waiting. If something like this ever happens near you, talk about it afterward with an adult you trust.</p>" + (st < 3 ? "<p>Aim for a shock before 2:30, and less than 45 seconds with nobody pushing.</p>" : "") + '<details class="pl-log"><summary>Look back at your choices</summary><ul>' + S.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul></details>");
      }
      body.appendChild(art); body.appendChild(stage); body.appendChild(fb); show();
      api._x = { S: S, R: R2, pick: function (t) { [].filter.call(stage.querySelectorAll(".pl-choice"), function (b) { return b.textContent === t; })[0].click(); this.cont(); }, job: function (o) { Object.keys(o).forEach(function (k) { stage.querySelector('[data-j="' + k + o[k] + '"]').click(); }); [].filter.call(stage.querySelectorAll("button"), function (b) { return /^Go, go/.test(b.textContent); })[0].click(); this.cont(); }, cont: function () { [].filter.call(stage.querySelectorAll("button"), function (b) { return b.textContent === "Continue"; })[0].click(); } };
    },
    selftest: function (host, assert, api) {
      function play(n, jobs) { var x = api._x; x.R.forEach(function (r) { if (r.jobs) x.job(jobs); else x.pick(r.c[n].t); }); return x.S; }
      var s = play(1, { push: "Bea", call: "Ty", aed: "Cole", door: "You" }); assert(SS.best("fam-aed") === 1, "slow rescue one star, got " + SS.best("fam-aed") + " shock " + s.shock + " off " + s.off);
      api.restart(); s = play(0, { push: "You", call: "Cole", aed: "Bea", door: "Ty" }); assert(SS.best("fam-aed") === 3, "good rescue three stars, got " + SS.best("fam-aed") + " shock " + s.shock + " off " + s.off);
    }
  }));

})();
