// needs: art.js
/* First aid care simulations. Every step was checked against the page named in "src". */
(function () {
  'use strict';
  var A = SS.art, K = A.skins, B = A.badges, W = A.wrap, SORE = A.sore;
  function a(t, u) { return '<a href="' + u + '">' + t + '</a>'; }
  var RC = 'https://www.redcross.org/take-a-class/resources/learn-first-aid/', MC = 'https://www.mayoclinic.org/first-aid/', ML = 'https://medlineplus.gov/ency/article/';
  function rc(t, p) { return a('Red Cross: ' + t, RC + p); }
  var C = {};

  C.scrape = { name: 'Skinned knee', title: 'A trip on the trail', story: 'Your buddy tripped on a root. Their knee is scraped, dirty and bleeding a little.',
    tools: ['gloves', 'gauze', 'rinse', 'soap', 'bandage', 'ointment', 'peroxide', 'butter'],
    art: function (d) { return W(A.knee(K[1]) + (d.bandage ? A.gauze(202, 110, 74, 58, 6) + '<path d="M160 86l84 48M160 134l84-48" stroke="#F4E3C8" stroke-width="9" opacity=".85"/>' : A.scrape(202, 110, d.rinse, K[1]) + (d.gauze && !d.rinse ? A.gauze(202, 110, 66, 50, 6) : '') + (d.rinse && !d.soap ? A.water(200, 82, 60) : '') + (d.soap && !d.ointment ? '<g fill="#fff" stroke="#BBD3E0" stroke-width="2"><circle cx="160" cy="80" r="8"/><circle cx="246" cy="142" r="9"/><circle cx="152" cy="138" r="6"/><circle cx="250" cy="84" r="6"/></g>' : '') + (d.ointment ? '<ellipse cx="202" cy="110" rx="24" ry="15" fill="#FFF6C8" opacity=".65"/>' : '')) + B([d.gloves && 'Gloves on'])); },
    steps: [
      { need: 'gloves', ask: 'You\u2019re about to touch blood. What comes first?', say: 'Gloves protect both of you. No gloves? Wash your hands first.' },
      { need: 'gauze', ask: 'It\u2019s bleeding. Now what?', say: 'Gentle, steady pressure with clean gauze or cloth stops most small wounds within a few minutes.' },
      { need: 'rinse', ask: 'The bleeding stopped, but there\u2019s grit in it.', say: 'Rinse under clean running water. That is the best way to wash out dirt and lower the risk of infection. Use drinking-quality water on the trail.' },
      { need: 'soap', ask: 'What about the skin around it?', say: 'Wash around the wound with soap, and keep the soap out of the wound itself because it stings and irritates.' },
      { need: 'ointment', ask: 'Clean! What helps it heal?', say: 'A thin layer of antibiotic ointment or petroleum jelly keeps it moist. Skip it if the person is allergic.' },
      { need: 'bandage', ask: 'Last step before you hike on.', say: 'Cover it to keep it clean, and change the bandage every day or when it gets wet or dirty.' }],
    early: { bandage: 'Bandage it now and you\u2019ll trap the dirt inside.', ointment: 'Clean it first.', rinse: 'Protect yourself and slow the bleeding first.' },
    after: 'Watch for infection over the next days: more pain, warmth, swelling, pus, or a spreading area that turns red or darker than the skin around it. Get help for a cut that is deep, gaping, still dirty, or won\u2019t stop bleeding.', src: a('Mayo Clinic: cuts and scrapes', MC + 'first-aid-cuts/basics/art-20056711') + '; ' + rc('wounds', 'wounds') };

  C.blister = { name: 'Heel blister', title: 'New boots, mile three', story: 'A sore bubble has formed on your friend\u2019s heel. It isn\u2019t broken and doesn\u2019t hurt much. You have two miles to go.',
    tools: ['rest', 'soap', 'moleskin', 'dressing', 'pop', 'match', 'walkoff', 'rub'],
    no: { walkoff: 'Every step rubs it more. Stop now, while it\u2019s small.' },
    art: function (d) { return W(A.foot(K[5]) + (d.dressing ? A.gauze(96, 208, 58, 54, 0) + '<path d="M68 184h58M68 232h58" stroke="#F4E3C8" stroke-width="8"/>' : (d.moleskin ? '<path d="M66 208a30 27 0 1 0 60 0 30 27 0 1 0-60 0m17 0a13 12 0 1 1 26 0 13 12 0 1 1-26 0" fill="#E8C9A8" stroke="#A97F54" stroke-width="2.5" fill-rule="evenodd"/>' : '<ellipse cx="96" cy="208" rx="22" ry="19" fill="' + SORE(K[5]) + '" opacity=".5"/>') + '<ellipse cx="96" cy="208" rx="12" ry="10" fill="#FBE8D2" stroke="#D08A62" stroke-width="2.5"/>') + B([d.rest && 'Boot off, resting', d.soap && 'Skin clean'])); },
    steps: [
      { need: 'rest', ask: 'What do you do first?', say: 'Stop as soon as you feel a hot spot. Take off the boot and sock and look.' },
      { need: 'soap', ask: 'Boot\u2019s off. Next?', say: 'Wash your hands and clean the skin gently.' },
      { need: 'moleskin', ask: 'How do you take the pressure off?', say: 'Cut moleskin about an inch bigger than the blister, with a hole the size of the blister, and set it around the bubble like a donut.' },
      { need: 'dressing', ask: 'One more layer.', say: 'Cover it with gauze. Then fix the cause: smooth out the sock, retie the boot and keep checking it.' }],
    after: 'Leave a blister closed if you can. If it\u2019s so painful that it must be drained, an adult should do it with clean hands and a sterilized needle, and leave the skin on top.', src: a('Mayo Clinic: blisters', MC + 'first-aid-blisters/basics/art-20056691') };

  C.burn = { name: 'Minor burn', title: 'Hot pan handle', story: 'A Scout grabbed a hot skillet. Their palm stings and feels hot and tender, with no blisters.',
    tools: ['water', 'rings', 'dressing', 'butter', 'ice', 'jelly', 'pop', 'adult'],
    no: { jelly: 'Grease of any kind holds the heat in a fresh burn.', pop: 'There\u2019s no blister here, and you should never pop one.' },
    art: function (d) { return W(A.palm(K[0]) + (d.dressing ? A.gauze(182, 196, 104, 84, 0) : A.burn(182, 196, 46, 34, false, K[0]) + (d.water ? A.water(170, 160, 70) : '')) + (d.rings || d.dressing ? '' : '<path d="M187 96h32" stroke="#D9952A" stroke-width="7"/>') + B([d.water && 'Cooled 10+ minutes', d.rings && 'Ring off'])); },
    steps: [
      { need: 'water', ask: 'Every second counts. What first?', say: 'Cool running water, right away. The Red Cross says 5 to 20 minutes, so aim for at least 10. It pulls the heat out and eases the pain.' },
      { need: 'rings', ask: 'The hand may swell. What do you take care of?', say: 'Take off rings, watches and tight things near the burn before it swells. Leave anything that\u2019s stuck to the skin.' },
      { need: 'dressing', ask: 'How do you protect it?', say: 'Cover it loosely with a clean, dry, non-stick dressing. Don\u2019t stick a bandage onto the burn.' },
      { need: 'adult', ask: 'Who needs to know?', say: 'Tell an adult leader. Burns on the hands, face, feet, joints or groin, and any large, deep or blistered burn, should be seen by a professional.' }],
    early: { dressing: 'Cool it first, or you\u2019ll wrap the heat in.' },
    after: 'Call 911 for deep or large burns, burns to the face or airway, and any electrical or chemical burn.', src: rc('burns', 'burns') };

  C.sting = { name: 'Bee sting', title: 'Stung on the arm', story: 'A bee got your patrol mate. The stinger is still in. They\u2019ve never had an allergic reaction before.',
    tools: ['nailpull', 'soap', 'cold', 'keepcalm', 'rub', 'suck', 'ice', 'match'], no: { suck: 'There\u2019s nothing to suck out. Just get the stinger out fast.', rub: 'Rubbing spreads the soreness and can press the stinger in.' },
    art: function (d) { return W(A.arm(K[2]) + '<ellipse cx="170" cy="146" rx="22" ry="17" fill="' + SORE(K[2]) + '" opacity=".45"/><ellipse cx="170" cy="143" rx="13" ry="9" fill="#fff" opacity=".22"/>' + (d.nailpull ? '' : '<path d="M170 146l5-14" stroke="#2A1A10" stroke-width="4" stroke-linecap="round"/><circle cx="176" cy="129" r="5" fill="#8A6A2A"/>') + (d.cold ? A.cold(170, 146, -6) : '') + B([d.nailpull && 'Stinger out', d.soap && 'Washed', d.keepcalm && 'Watching for a reaction'])); },
    steps: [
      { need: 'nailpull', ask: 'What\u2019s most urgent?', say: 'Get the stinger out as soon as you can with a clean fingernail or tweezers. Speed matters more than the method, because it keeps pumping venom.' },
      { need: 'soap', ask: 'Stinger\u2019s out. Next?', say: 'Wash the spot with soap and water.' },
      { need: 'cold', ask: 'It\u2019s swelling and sore.', say: 'A cold pack wrapped in a thin, dry cloth eases pain and swelling.' },
      { need: 'keepcalm', ask: 'What do you do for the next half hour?', say: 'Stay with them and watch. Hives all over, a swollen face or tongue, or trouble breathing means a severe reaction: help with their epinephrine and call 911.' }],
    after: 'A sting inside the mouth or near the eye always needs medical care.', src: rc('insect stings', 'insect-bites-and-stings') + '; ' + a('American Heart Association 2024 first aid guidelines', 'https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines') };

  C.tick = { name: 'Tick', title: 'Evening tick check', story: 'You find a tick attached behind your tentmate\u2019s knee.',
    tools: ['tweezers', 'soap', 'info', 'adult', 'match', 'jelly', 'rub', 'squeeze'], no: { squeeze: 'The longer it feeds, the higher the risk of disease. Take it out now.', match: 'A hot match burns skin, not problems. Pull the tick out.', jelly: 'Smothering can take hours while the tick keeps feeding.' },
    art: function (d) { return W(A.knee(K[0]) + (d.tweezers ? '<circle cx="214" cy="200" r="7" fill="#E0503A" opacity=".6"/>' : '<g transform="translate(214 200)"><g stroke="#2A1A10" stroke-width="2.5"><path d="M-10-4l-9-6M-11 1h-10M-10 6l-8 6M10-4l9-6M11 1h10M10 6l8 6"/></g><ellipse cy="2" rx="11" ry="13" fill="#5A3A1E" stroke="#2A1A10" stroke-width="2"/><circle cy="-12" r="5" fill="#2A1A10"/></g>') + (d.tweezers && !d.info ? '<g transform="translate(300 196)"><ellipse rx="9" ry="11" fill="#5A3A1E"/></g>' : '') + (d.info ? '<rect x="286" y="170" width="30" height="42" rx="6" fill="#fff" fill-opacity=".7" stroke="#66747F" stroke-width="2.5"/><ellipse cx="301" cy="196" rx="8" ry="10" fill="#5A3A1E"/>' : '') + B([d.soap && 'Bite washed', d.adult && 'Adult told'])); },
    steps: [
      { need: 'tweezers', ask: 'How do you get it off?', say: 'Grip it with fine-tipped tweezers as close to the skin as you can, and pull straight up, slowly and steadily. Don\u2019t twist.' },
      { need: 'info', name: 'Seal the tick in a container', ask: 'What do you do with the tick?', say: 'Seal it in a small container or bag. If someone gets sick later, a doctor may want to see it.' },
      { need: 'soap', ask: 'And the bite?', say: 'Wash the bite and your hands with soap and warm water.' },
      { need: 'adult', name: 'Tell an adult', ask: 'Who should know?', say: 'Tell a leader and your parent or guardian. Watch for a growing rash of any color, fever or aches for several weeks. In areas with Lyme disease, call a doctor within 72 hours about a tick that is swollen with blood.' }],
    after: 'If the mouthparts break off and won\u2019t come out easily, see a health care provider.', src: rc('tick bites', 'tick-bites') + '; ' + a('American Heart Association 2024 first aid guidelines', 'https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines') };

  C.snake = { name: 'Snakebite', title: 'Copperhead on the path', story: 'A snake bit a Scout above the ankle and slid away. There are two fang marks, and it\u2019s starting to swell.',
    tools: ['scene', 'phone', 'rings', 'still', 'soap', 'suck', 'tourniquet', 'ice', 'walkoff', 'pullout'], no: { pullout: 'Don\u2019t go after the snake. A second bite makes two patients. Remember its color and shape instead.', tourniquet: 'A tourniquet can cost someone their leg. It does not help a snakebite.', ice: 'Ice doesn\u2019t help a snakebite and may do harm.', walkoff: 'Walking pumps venom around. Keep them still, and carry them if you must move.' },
    art: function (d) { return W(A.foot(K[1]) + '<ellipse cx="128" cy="120" rx="' + (d.still ? 26 : 22) + '" ry="22" fill="#B0407A" opacity=".35"/>' + '<circle cx="120" cy="118" r="4" fill="#8E1F1F"/><circle cx="136" cy="118" r="4" fill="#8E1F1F"/>' + (d.rings ? '' : '<path d="M94 152h68" stroke="#3E7FB1" stroke-width="7"/><text x="184" y="157" font-family="Arial" font-size="13" fill="#223">ankle band</text>') + (d.soap ? A.gauze(128, 118, 60, 46, 0) : '') + B([d.scene && 'Safe distance', d.phone && '911 called', d.still && 'Calm and still'])); },
    steps: [
      { need: 'scene', name: 'Move away from the snake', ask: 'What\u2019s first?', say: 'Get everyone well away from the snake. Don\u2019t try to catch or kill it.' },
      { need: 'phone', ask: 'Now what?', say: 'Call 911 for any venomous or unknown snakebite, even if they feel fine. The real treatment, antivenom, is at the hospital.' },
      { need: ['rings', 'still'], name: 'Take off tight things, keep still', ask: 'Help is coming. Two things to do for the leg.', mid: 'What else will slow the trouble?', say: 'Remove bands, jewelry and tight shoes before it swells, and keep the person calm with the leg still.' },
      { need: 'soap', name: 'Wash and cover', ask: 'The bite itself?', say: 'Wash it with soap and water and cover it with a clean, dry dressing. Mark the edge of the swelling and write the time.' }],
    after: 'Sources differ on leg position. The Red Cross says to keep the bite lower than the heart; Mayo Clinic says about heart level. Both agree: keep it still, and don\u2019t raise it high.', src: rc('venomous snakebites', 'venomous-snake-bites') + '; ' + a('Mayo Clinic: snakebites', MC + 'first-aid-snake-bites/basics/art-20056681') };

  C.nose = { name: 'Nosebleed', title: 'Dodgeball to the face', story: 'A ball bumped a Scout\u2019s nose. It\u2019s bleeding from one side, and they\u2019re alert.',
    tools: ['gloves', 'leanfwd', 'pinch', 'time', 'leanback', 'press', 'ice', 'drinkwater'], no: { press: 'Pushing cloth into the nose can restart the bleeding. Pinch from the outside.', drinkwater: 'Not while it\u2019s bleeding.' },
    art: function (d) { return W(A.bust(A.who(0, { shirt: '#2F6B50', mood: d.time ? 'ok' : 'worry', tilt: d.leanfwd ? 7 : 0, over: (d.time ? '' : '<path d="M187 152q2 ' + (d.pinch ? 6 : 12) + ' 0 ' + (d.pinch ? 8 : 22) + '" stroke="#C0392B" stroke-width="6" fill="none" stroke-linecap="round"/>') + (d.pinch ? '<g stroke-linecap="round"><path d="M232 186L194 148" stroke="#6E4A28" stroke-width="22"/><path d="M232 186L194 148" stroke="#C98F62" stroke-width="17"/><path d="M212 200L172 150" stroke="#6E4A28" stroke-width="20"/><path d="M212 200L172 150" stroke="#C98F62" stroke-width="15"/></g>' : '') })) + B([d.gloves && 'Gloves on', d.leanfwd && 'Leaning forward', d.time && '10 to 15 minutes'])); },
    steps: [
      { need: 'gloves', ask: 'You\u2019re going to help. First?', say: 'Protect yourself from blood. If they can pinch their own nose, even better.' },
      { need: 'leanfwd', ask: 'How should they sit?', say: 'Sitting up and leaning a little forward lets the blood drain out instead of down the throat.' },
      { need: 'pinch', ask: 'How do you stop it?', say: 'Pinch the soft part of the nose, below the bone, closed. They breathe through their mouth.' },
      { need: 'time', name: 'Hold for 10 to 15 minutes', ask: 'How do you know when to let go?', say: 'Watch the clock: hold 10 to 15 minutes without letting go to check.' }],
    after: 'Get emergency help if it\u2019s still bleeding after 15 minutes, is gushing, or came with a head, neck or back injury.', src: rc('nosebleeds', 'nosebleeds') };

  C.frost = { name: 'Frostbite', title: 'Lost glove at the Klondike derby', story: 'A Scout\u2019s fingertips are numb, hard and waxy, and they look grayer than the rest of the hand. You\u2019ve reached a warm cabin and won\u2019t be going back out.',
    tools: ['dry', 'lukewarm', 'dressing', 'adult', 'rub', 'hotwater', 'match', 'pop'], no: { match: 'Numb fingers can\u2019t feel a burn. Never use a flame, stove or heater.' },
    art: function (d) { var tip = d.lukewarm ? A.mix(A.palmside(K[4]), SORE(K[4]), 0.3) : A.mix(A.palmside(K[4]), '#DCE0DF', 0.75); return W(A.palm(K[4]) + (d.dressing ? '<g fill="#fff" stroke="#A9B4BC" stroke-width="2.5"><rect x="98" y="50" width="38" height="66" rx="18" transform="rotate(-9 117 83)"/><rect x="142" y="28" width="38" height="66" rx="18"/><rect x="184" y="34" width="38" height="66" rx="18" transform="rotate(3 203 67)"/><rect x="228" y="62" width="36" height="60" rx="17" transform="rotate(10 246 92)"/></g>' : '<g fill="' + tip + '" stroke="#9FB3C2" stroke-width="2"><ellipse cx="119" cy="80" rx="15" ry="20"/><ellipse cx="160" cy="54" rx="15" ry="20"/><ellipse cx="204" cy="60" rx="15" ry="20"/><ellipse cx="245" cy="90" rx="14" ry="18"/></g>') + (d.lukewarm && !d.dressing ? '<path d="M0 60q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v230H0z" fill="#7DB9E8" opacity=".38"/>' : '') + B([d.dry && 'Wet glove and ring off', d.lukewarm && 'Warm and soft again'])); },
    steps: [
      { need: 'dry', name: 'Take off wet things', ask: 'You\u2019re indoors. What first?', say: 'Take off wet gloves and any jewelry on that hand.' },
      { need: 'lukewarm', ask: 'How do you warm the fingers?', say: 'Soak them in warm water, about 99 to 104\u00b0F, which feels like body temperature and not hot, until the feeling, warmth and usual color come back. It will sting.' },
      { need: 'dressing', ask: 'They\u2019re warm and soft again, and sore.', say: 'Loosely cover with dry, clean gauze, and put some between the fingers.' },
      { need: 'adult', ask: 'Are you done?', say: 'Have a professional look at frostbite. Blisters, skin that has turned hard and black, or signs of hypothermia mean call 911.' }],
    after: 'If there\u2019s any chance the skin could freeze again, wait to thaw it. Freezing twice does far more damage. No water? Use warm skin, like an armpit. Color changes can be hard to see on brown or black skin, so go by numb, cold, hard and waxy.', src: rc('frostbite', 'frostbite') + '; ' + a('Mayo Clinic: frostbite', 'https://www.mayoclinic.org/diseases-conditions/frostbite/symptoms-causes/syc-20372656') };

  C.sunburn = { name: 'Sunburn', title: 'Forgot the sunscreen', story: 'After a day on the lake, a Scout\u2019s face feels hot, tight and sore. No fever, no blisters.',
    tools: ['shade', 'wetcloth', 'aloe', 'sips', 'moresun', 'butter', 'ice', 'rub'],
    art: function (d) { return W((d.shade ? '<rect width="360" height="280" fill="#BFD8CB"/><path d="M0 0h360v46q-20 16-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#3F7F5B"/>' : '<rect width="360" height="280" fill="#FCE9B0"/><circle cx="318" cy="42" r="28" fill="#F2B632"/>') + A.bust({ skin: K[1], hair: '#3A2A20', style: 'curls', shirt: '#3E7FB1', red: true, mood: d.aloe ? 'ok' : 'worry', over: d.wetcloth && !d.aloe ? '<path d="M116 92q64-34 128 0v22q-64-26-128 0z" fill="#9CCBEA" stroke="#3E7FB1" stroke-width="3"/>' : '' }) + (d.sips ? '<path d="M262 206h38l-6 56h-26z" fill="#BFE0F5" stroke="#3E7FB1" stroke-width="3"/>' : '') + B([d.shade && 'Out of the sun', d.aloe && 'Lotion on'])); },
    steps: [
      { need: 'shade', ask: 'What first?', say: 'Get out of the sun. The burn keeps getting worse until you do.' },
      { need: 'wetcloth', name: 'Cool, wet cloth', ask: 'It feels hot.', say: 'Lay a cloth soaked in cool tap water on the skin for about 10 minutes, several times a day.' },
      { need: 'aloe', ask: 'What soothes it?', say: 'Aloe or a plain lotion without alcohol helps.' },
      { need: 'sips', name: 'Extra water', ask: 'And from the inside?', say: 'Sunburn dries you out, so drink extra water for the next day.' }],
    after: 'Get medical help for large blisters, fever, chills, confusion or signs of infection. People of every skin color can burn. On light skin it looks pink or red, but on brown or black skin you may see no change, so go by heat and pain. Next time: sunscreen, hat, shirt and shade.', src: a('Mayo Clinic: sunburn', MC + 'first-aid-sunburn/basics/art-20056643') + '; ' + a('NHS: sunburn', 'https://www.nhs.uk/conditions/sunburn/') };

  C.choke = { name: 'Choking', title: 'Hot dog trouble', story: 'At lunch a Scout stands up suddenly, hands at their throat. No sound is coming out.',
    tools: ['asks', 'phone', 'backblows', 'thrusts', 'drinkwater', 'liedown', 'wait', 'leanback'], no: { liedown: 'Keep them standing while they\u2019re awake. Lying down is for CPR if they pass out.', wait: 'If they could cough or talk, you\u2019d let them cough. Silence means the airway is blocked. Act now.', leanback: 'Leaning back lets the food slide deeper.', drinkwater: 'Water can\u2019t get past the blockage and could make it worse.' },
    art: function (d) { var ok = d.thrusts, now = ok ? K[4] : A.mix(K[4], '#8C8797', 0.4), edge = A.dark(now); return W(A.bust(A.who(5, { skin: now, cloth: '#2F6B50', shirt: '#B4531A', mood: ok ? 'ok' : 'panic', tilt: d.backblows && !ok ? 14 : 0, over: ok ? '' : '<g stroke-linecap="round"><path d="M96 262L164 204" stroke="' + edge + '" stroke-width="28"/><path d="M96 262L164 204" stroke="' + now + '" stroke-width="22"/><path d="M264 262L196 204" stroke="' + edge + '" stroke-width="28"/><path d="M264 262L196 204" stroke="' + now + '" stroke-width="22"/></g>' })) + (ok ? '<path d="M206 166q40-6 70 22" stroke="#223" stroke-width="2.5" stroke-dasharray="5 6" fill="none"/><ellipse cx="290" cy="200" rx="15" ry="10" fill="#C8453A" stroke="#7D2A20" stroke-width="2.5"/>' : '') + B([d.asks && 'Can\u2019t speak or cough', d.phone && '911 called', d.backblows && '5 back blows'])); },
    steps: [
      { need: 'asks', ask: 'You think they\u2019re choking. Check fast.', say: 'They nod but can\u2019t talk, cough or breathe. Say you\u2019re going to help. If they can cough hard, let them keep coughing.' },
      { need: 'phone', name: 'Have someone call 911', ask: 'Someone\u2019s standing next to you. What do you tell them?', say: 'Point at one person: \u201cYou, call 911 and get an adult!\u201d You start helping right away.' },
      { need: 'backblows', ask: 'Start care.', say: 'Bend them forward at the waist, brace their chest with one arm, and give 5 firm blows between the shoulder blades with the heel of your hand.' },
      { need: 'thrusts', ask: 'Still blocked!', say: 'Stand behind them, make a fist just above the navel, cover it with your other hand and pull in and up, 5 times. It pops out!' }],
    after: 'Keep switching between 5 back blows and 5 abdominal thrusts until it clears. If they pass out, lower them down and start CPR. This back-blows-first order is the current Red Cross method, and the American Heart Association adopted it in 2025. Use chest thrusts for someone pregnant or too large to reach around.', src: rc('choking', 'adult-child-choking') + '; ' + a('American Heart Association, 2025 guidelines', 'https://newsroom.heart.org/facts/cpr-cardiopulmonary-resuscitation-and-updated-guidelines-2025') };

  C.eye = { name: 'Speck in the eye', title: 'Sawdust and wind', story: 'A bit of sawdust blew into a Scout\u2019s eye. It\u2019s loose on the surface, and the eye is watering.',
    tools: ['soap', 'eyewash', 'adult', 'rub', 'tweezers', 'pullout', 'ointment'], no: { tweezers: 'Never use tweezers on an eye.', ointment: 'Don\u2019t put creams in an eye.', rub: 'Rubbing can scratch the eye.' }, early: { eyewash: 'Good plan, but look at your hands first.' },
    art: function (d) { return W('<path d="M20 150Q180 20 340 150 180 272 20 150z" fill="#fff" stroke="' + A.dark(K[1]) + '" stroke-width="5"/><circle cx="180" cy="146" r="58" fill="#6B8E4E" stroke="#3C5427" stroke-width="4"/><circle cx="180" cy="146" r="26" fill="#1B1F1D"/><circle cx="164" cy="128" r="9" fill="#fff"/>' + (d.eyewash ? '<g stroke="#5AA7DD" stroke-width="9" stroke-linecap="round" opacity=".6"><path d="M210 10v90M240 10v110M270 10v130"/></g>' : '<path d="M36 146l40-10M324 146l-40-12M60 176l36-6M300 178l-34-8" stroke="#D9462B" stroke-width="3" opacity=".6"/><path d="M252 116l12 5-3 10-13-4z" fill="#8A5A2B"/>') + '<path d="M20 150Q180 20 340 150" fill="none" stroke="#3A2A20" stroke-width="9"/>' + B([d.soap && 'Hands washed', d.eyewash && 'Speck gone']), '#E3B48C'); },
    steps: [
      { need: 'soap', name: 'Wash your hands', ask: 'Before you touch anything near an eye?', say: 'Clean hands first, so you don\u2019t add more dirt.' },
      { need: 'eyewash', ask: 'How do you get the speck out?', say: 'Rinse with clean, gently flowing water while they blink. Tilt the head so the hurt eye is lower and the water runs away from the good eye.' },
      { need: 'adult', name: 'Know when to get help', ask: 'It feels better. What if it hadn\u2019t?', say: 'If it still hurts, looks red, or vision is blurry, they need medical care.' }],
    after: 'Something <strong>stuck</strong> in the eye is an emergency. Don\u2019t remove it or press on it. Cover it with a paper cup, loosely cover the other eye so both stay still, and get help. For a chemical splash, flush for at least 15 minutes and call 911.', src: a('MedlinePlus: eye emergencies', ML + '000054.htm') + '; ' + rc('eye injuries', 'eye-injury') };

  C.bite = { name: 'Animal bite', title: 'The stray dog', story: 'A stray dog bit a Scout\u2019s forearm and ran off. The skin is broken and bleeding a little.',
    tools: ['scene', 'gloves', 'press', 'soap', 'dressing', 'adult', 'pullout', 'peroxide', 'wait'], no: { pullout: 'Don\u2019t chase the dog. Remember what it looked like and where it went.', wait: 'Rabies is nearly always deadly once symptoms start, but treatment in time prevents it. Don\u2019t wait.' },
    art: function (d) { return W(A.arm(K[5]) + (d.dressing ? A.gauze(150, 150, 84, 66, 0) + '<path d="M104 122l92 56M104 178l92-56" stroke="#F4E3C8" stroke-width="9"/>' : '<g fill="#B02A20"><circle cx="132" cy="134" r="5"/><circle cx="148" cy="130" r="5"/><circle cx="164" cy="134" r="5"/><circle cx="136" cy="168" r="5"/><circle cx="152" cy="172" r="5"/><circle cx="168" cy="167" r="5"/></g>' + (d.press ? '' : '<path d="M150 176v18M166 170v15" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/>') + (d.soap ? A.water(142, 122, 66) : '')) + B([d.scene && 'Dog is gone', d.gloves && 'Gloves on'])); },
    steps: [
      { need: 'scene', ask: 'First?', say: 'Make sure the dog is gone and everyone is safe.' },
      { need: 'gloves', ask: 'Now you can help.', say: 'Gloves on.' },
      { need: 'press', name: 'Press to stop bleeding', ask: 'It\u2019s bleeding.', say: 'Direct pressure with a clean cloth.' },
      { need: 'soap', name: 'Wash with soap and water', ask: 'Bites are full of germs.', say: 'Wash the wound itself well with soap and running water. For animal bites, this is one of the best defenses against infection and rabies.' },
      { need: 'dressing', ask: 'Protect it.', say: 'Cover it with a clean dressing.' },
      { need: 'adult', name: 'Get medical care and report it', ask: 'What must happen today?', say: 'Any bite that breaks the skin needs medical care. They may need rabies or tetanus shots. Report the animal: what it looked like, how it acted and where it went.' }],
    after: 'Call 911 for a bite from a wild or stray animal, a deep or large wound, or heavy bleeding. Bats are a special worry, because their bites can be too small to see.', src: rc('animal bites', 'animal-bites') };

  C.nail = { name: 'Stepped on a nail', title: 'Barefoot by the shed', story: 'A Scout stepped on a rusty nail. It came out by itself. There\u2019s a small, deep hole and a little blood.',
    tools: ['gloves', 'gauze', 'rinse', 'dressing', 'adult', 'peroxide', 'wait', 'suck'], no: { wait: 'It looks tiny, but deep holes trap germs.', suck: 'No cutting. Rinse it out instead.' },
    art: function (d) { return W(A.sole(K[4]) + (d.dressing ? A.gauze(182, 122, 70, 60, 0) : '<circle cx="182" cy="122" r="7" fill="#8E1F1F"/><circle cx="182" cy="122" r="15" fill="#E0503A" opacity=".35"/>' + (d.gauze && !d.rinse ? A.gauze(182, 122, 56, 48, 8) : '') + (d.rinse ? A.water(170, 96, 60) : '')) + '<path d="M300 250l-34-20" stroke="#8A5A3B" stroke-width="7"/><path d="M262 222l8 14" stroke="#8A5A3B" stroke-width="6"/>' + B([d.gloves && 'Gloves on', d.adult && 'Tetanus shot checked'])); },
    steps: [
      { need: 'gloves', ask: 'First?', say: 'Gloves on before touching blood.' },
      { need: 'gauze', ask: 'It\u2019s bleeding a little.', say: 'Press gently until it stops.' },
      { need: 'rinse', ask: 'Rust and dirt went in too.', say: 'Rinse it well under clean running water.' },
      { need: 'dressing', ask: 'Protect it.', say: 'Cover it with a clean bandage.' },
      { need: 'adult', ask: 'It looks small. Is that all?', say: 'No. A deep, dirty puncture needs medical care, and a tetanus shot if the last one was more than five years ago.' }],
    after: 'If the nail, or anything else, is still stuck deep in the wound, leave it in. Pad around it and get help.', src: a('Mayo Clinic: cuts and scrapes', MC + 'first-aid-cuts/basics/art-20056711') + '; ' + a('Mayo Clinic: objects in the skin', MC + 'first-aid/basics/art-20056604') };

  C.hook = { name: 'Fishhook', title: 'Bad cast', story: 'A fishhook is buried in a Scout\u2019s palm past the barb. It isn\u2019t near a joint you can see, but it\u2019s deep.',
    tools: ['soap', 'pad', 'dressing', 'adult', 'pullout', 'suck', 'rub', 'match'], no: { suck: 'Never cut it out.', pullout: 'The barb rips tissue on the way back. A deep hook comes out at the clinic, where they can numb it.' },
    art: function (d) { return W(A.palm(K[2]) + '<path d="M190 200q-4 26 18 26t20-24v-52" fill="none" stroke="#66747F" stroke-width="6" stroke-linecap="round"/><circle cx="228" cy="144" r="7" fill="none" stroke="#66747F" stroke-width="5"/><circle cx="190" cy="200" r="7" fill="#8E1F1F"/>' + (d.pad ? '<path d="M150 210a58 44 0 1 0 116 0 58 44 0 1 0-116 0m18 0a40 28 0 1 1 80 0 40 28 0 1 1-80 0" fill="#fff" stroke="#A9B4BC" stroke-width="2.5" fill-rule="evenodd"/>' : '') + (d.dressing ? '<path d="M112 184h34M112 238h34M270 184h28M270 238h28" stroke="#F4E3C8" stroke-width="13"/>' : '') + B([d.soap && 'Skin around it clean', d.adult && 'Heading to the clinic'])); },
    steps: [
      { need: 'soap', ask: 'Line\u2019s been cut free. Now?', say: 'Gently clean the skin around the hook. Don\u2019t push on it.' },
      { need: 'pad', ask: 'How do you keep it from moving?', say: 'Build up gauze around the hook, like a donut, so nothing bumps or presses on it.' },
      { need: 'dressing', name: 'Tape the padding', ask: 'Hold it in place.', say: 'Tape or wrap the padding without pressing on the hook.' },
      { need: 'adult', ask: 'Now?', say: 'Get medical care to remove it, and check whether they need a tetanus shot.' }],
    after: 'A hook that is only just under the skin can sometimes be removed by a trained adult. A hook in or near an <strong>eye</strong> is an emergency: cover it with a cup that doesn\u2019t touch it, and go to the emergency room.', src: a('MedlinePlus: fishhook removal', ML + '000055.htm') };

  C.burn2 = { name: 'Blistering burn', title: 'Boiling water spill', story: 'Boiling water splashed a Scout\u2019s forearm. It\u2019s very painful, swelling and starting to blister.',
    tools: ['water', 'rings', 'dressing', 'adult', 'pop', 'butter', 'ice', 'jelly'], no: { jelly: 'No grease of any kind on a fresh burn.' },
    art: function (d) { return W(A.arm(K[2]) + (d.dressing ? A.gauze(140, 150, 130, 84, 0) : A.burn(140, 150, 58, 34, true, K[2]) + (d.water ? A.water(130, 110, 60) : '')) + (d.rings ? '' : '<path d="M206 118v68" stroke="#33404A" stroke-width="15"/><rect x="196" y="138" width="20" height="28" rx="5" fill="#9CCBEA" stroke="#33404A" stroke-width="3"/>') + B([d.water && 'Cooled 10 to 20 minutes', d.rings && 'Watch off'])); },
    steps: [
      { need: 'water', ask: 'Go!', say: 'Cool running water for 10 to 20 minutes. Keep the rest of them warm.' },
      { need: 'rings', ask: 'Swelling is coming.', say: 'Take off the watch and anything tight, unless it\u2019s stuck.' },
      { need: 'dressing', ask: 'Those blisters?', say: 'Leave them whole. Cover loosely with a clean, dry, non-stick dressing.' },
      { need: 'adult', ask: 'Next?', say: 'A burn that blisters needs medical care. A large one, or one on the face, hands, feet, joints or groin, is a 911 call.' }],
    after: 'Blisters mean a second-degree (partial-thickness) burn. A deep burn may look white or charred and may not hurt, because the nerves are damaged. That\u2019s an emergency.', src: rc('burns', 'burns') };

  C.heatex = { name: 'Heat exhaustion', title: 'Noon on the ridge', story: 'It\u2019s 94\u00b0F. A Scout feels dizzy and sick, with a headache and cool, sweaty skin. They answer your questions clearly.',
    tools: ['shade', 'dry', 'wetcloth', 'sips', 'rest', 'chug', 'salt', 'walkoff', 'blanket'], no: { blanket: 'They need to lose heat, not keep it.', walkoff: 'Pushing on can turn this into heatstroke.', dry: 'Loosen tight clothes if you like, but do the rest first.' },
    art: function (d) { return W((d.shade ? '<rect width="360" height="280" fill="#BFD8CB"/><path d="M0 0h360v46q-20 16-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#3F7F5B"/>' : '<rect width="360" height="280" fill="#FCE3A0"/><circle cx="318" cy="42" r="28" fill="#F2B632"/>') + A.bust({ skin: K[5], pale: !d.sips, hair: '#1E1510', style: 'braids', cloth: '#F2B632', shirt: '#7A8F5A', mood: d.rest ? 'ok' : 'worry', over: (d.wetcloth ? '<path d="M116 92q64-34 128 0v20q-64-26-128 0z" fill="#9CCBEA" stroke="#3E7FB1" stroke-width="3"/>' : '') + (d.rest ? '' : '<g fill="#7DB9E8"><path d="M130 84q-5 10 0 13 5-3 0-13zM232 92q-5 10 0 13 5-3 0-13zM126 150q-5 10 0 13 5-3 0-13zM236 152q-5 10 0 13 5-3 0-13z"/></g>') }) + (d.sips ? '<path d="M262 206h38l-6 56h-26z" fill="#BFE0F5" stroke="#3E7FB1" stroke-width="3"/>' : '') + B([d.shade && 'In the shade', d.wetcloth && 'Cooling down', d.rest && 'Resting'])); },
    tools2: 1,
    steps: [
      { need: 'shade', ask: 'Where do you start?', say: 'Get them out of the heat to a cool, shady, breezy place. Loosen tight clothing.' },
      { need: 'wetcloth', ask: 'How do you cool them?', say: 'Cool, wet cloths on the skin, and fan them.' },
      { need: 'sips', ask: 'They\u2019re alert and can swallow.', say: 'Small sips of a cool sports drink. Water is fine if that\u2019s what you have.' },
      { need: 'rest', ask: 'They feel better in 20 minutes. Back on the trail?', say: 'No. They rest for several hours after symptoms stop. Keep watching them.' }],
    after: 'Confusion, fainting, vomiting, or not getting better means call 911. It may be heatstroke.', src: rc('heat exhaustion', 'heat-exhaustion') };

  C.heatst = { name: 'Heatstroke', title: 'They aren\u2019t making sense', story: 'After a hot, hard hike a Scout is stumbling and confused. Their skin feels very hot. They don\u2019t know where they are.',
    tools: ['phone', 'shade', 'icebath', 'wetcloth', 'keepcalm', 'chug', 'wait', 'blanket', 'salt'], no: { chug: 'Someone who is confused can choke on a drink. Nothing by mouth.', wait: 'Heatstroke can kill. Every minute of high body heat does damage.', blanket: 'That traps heat.', wetcloth: 'That helps if you have nothing better, but there\u2019s a lake right here. Cold water works fastest.' },
    art: function (d) { return W((d.shade ? '<rect width="360" height="280" fill="#BFD8CB"/>' : '<rect width="360" height="280" fill="#FCD98A"/><circle cx="318" cy="42" r="28" fill="#F2B632"/>') + A.bust({ skin: K[4], hair: '#1E1510', style: 'locs', shirt: '#4A6B8A', red: !d.keepcalm, mood: d.keepcalm ? 'ok' : 'faint' }) + (d.icebath ? '<path d="M0 196q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v90H0z" fill="#5AA7DD" opacity=".8"/><g fill="#EAF6FD" stroke="#7DB9E8" stroke-width="2"><rect x="40" y="212" width="28" height="22" rx="4" transform="rotate(12 54 223)"/><rect x="292" y="222" width="30" height="22" rx="4" transform="rotate(-10 307 233)"/><rect x="230" y="246" width="26" height="20" rx="4"/></g>' : '') + B([d.phone && '911 called', d.shade && 'Out of the sun', d.icebath && 'Cooling 15+ minutes'])); },
    steps: [
      { need: 'phone', ask: 'Hot AND confused. What does that tell you?', say: 'This is heatstroke, a life-threatening emergency. Call 911, or send someone, right now.' },
      { need: 'shade', ask: 'While help is coming?', say: 'Get them out of the sun and take off extra gear.' },
      { need: 'icebath', ask: 'What cools a person fastest?', say: 'Cold water up to the neck, with an adult holding their head safely above water, for about 15 minutes or until they\u2019re thinking clearly.' },
      { need: 'keepcalm', ask: 'They\u2019re starting to answer you.', say: 'Stay with them, watch their breathing, and keep cooling until help takes over.' }],
    after: 'No lake or tub? Use everything you have: a cold shower or hose, ice packs, wet cloths and hard fanning. Keep going at least 20 minutes. Sweating doesn\u2019t rule out heatstroke; confusion is the warning sign that matters.', src: rc('heatstroke', 'heat-stroke') };

  C.shock = { name: 'Shock', title: 'After a bad fall from a bike', story: 'A Scout crashed. The bleeding is under control, but now they\u2019re sweaty and restless, with cool, clammy skin and fast, weak breathing.',
    tools: ['phone', 'liedown', 'blanket', 'keepcalm', 'drinkwater', 'walkoff', 'raise', 'chug'], no: { raise: 'Not after an injury. Raising the feet is only for someone with no sign of trauma, and only if it\u2019s comfortable.', drinkwater: 'Nothing to eat or drink. They could vomit and choke.', chug: 'Nothing to eat or drink.' },
    art: function (d) { return W(d.liedown ? A.lying({ skin: K[2], pale: !d.keepcalm, hair: '#1E1510', style: 'coils', shirt: '#4A6B8A', blanket: d.blanket }) + B([d.phone && '911 called', d.keepcalm && 'Watching breathing']) : A.bust({ skin: K[2], pale: true, hair: '#1E1510', style: 'coils', shirt: '#4A6B8A', mood: 'worry' }) + B([d.phone && '911 called'])); },
    steps: [
      { need: 'phone', ask: 'What do these signs mean, and what do you do?', say: 'It\u2019s shock: the body isn\u2019t getting enough blood where it\u2019s needed. Call 911.' },
      { need: 'liedown', ask: 'Position?', say: 'Help them lie flat on their back.' },
      { need: 'blanket', ask: 'They\u2019re cold and clammy.', say: 'Keep them from getting chilled, under them as well as on top. Don\u2019t overheat them.' },
      { need: 'keepcalm', ask: 'Until help arrives?', say: 'Stay, talk calmly and keep checking breathing. Fear and pain make shock worse.' }],
    after: 'Skin in shock can look pale, gray or bluish. On brown or black skin, look inside the lips and at the palms and the soles of the feet. Shock can follow bleeding, a bad burn, an allergic reaction or a serious illness. Treat the cause if you can, such as pressing on a wound.', src: rc('shock', 'shock') + '; ' + a('St John Ambulance: shock', 'https://www.sja.org.uk/first-aid-advice/shock/') };

  C.dehyd = { name: 'Dehydration', title: 'Empty bottle since breakfast', story: 'A Scout is thirsty and cranky with a dry mouth. They say their urine is dark. They\u2019re alert.',
    tools: ['shade', 'sips', 'rest', 'chug', 'salt', 'walkoff', 'leanback'], no: { walkoff: 'They\u2019ll sweat out even more.', leanback: 'That won\u2019t help here.' },
    art: function (d) { return W((d.shade ? '<rect width="360" height="280" fill="#BFD8CB"/><path d="M0 0h360v46q-20 16-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#3F7F5B"/>' : '<rect width="360" height="280" fill="#FCE9B0"/><circle cx="318" cy="42" r="28" fill="#F2B632"/>') + A.bust({ skin: K[3], hair: '#1E1510', glasses: true, shirt: '#8A5A9B', mood: d.rest ? 'ok' : 'worry' }) + (d.sips ? '<path d="M262 206h38l-6 56h-26z" fill="#BFE0F5" stroke="#3E7FB1" stroke-width="3"/>' : '') + B([d.shade && 'In the shade', d.sips && 'Sipping', d.rest && 'Resting'])); },
    steps: [
      { need: 'shade', ask: 'Start here.', say: 'Stop in the shade so they lose less water.' },
      { need: 'sips', ask: 'How should they drink?', say: 'Small, frequent sips of water or a sports drink.' },
      { need: 'rest', ask: 'Then?', say: 'Rest until they feel normal and are drinking and urinating well.' }],
    after: 'Dizziness, very little urine, vomiting or signs of shock mean it\u2019s serious: call 911. Pale yellow urine is a good sign that you\u2019re drinking enough.', src: rc('dehydration', 'dehydration') };

  C.hypo = { name: 'Hypothermia', title: 'Soaked in 45-degree rain', story: 'A Scout fell in a creek an hour ago. They\u2019re shivering hard, mumbling and clumsy, but awake.',
    tools: ['shade', 'dry', 'blanket', 'warmdrink', 'keepcalm', 'rub', 'hotwater', 'walkoff', 'icebath'], no: { hotwater: 'Warming too fast can upset the heart\u2019s rhythm.', icebath: 'They\u2019re already dangerously cold!', shade: 'Shelter from wind and rain is right, but not a cool place. Look for what gets them dry.', walkoff: 'They\u2019re clumsy and worn out. Get them sheltered and dry.' },
    art: function (d) { return W((d.dry ? '<rect width="360" height="280" fill="#E9DFC8"/><path d="M0 0h360v60L180 10 0 60z" fill="#B98A4E"/>' : '<rect width="360" height="280" fill="#A9BCC9"/><g stroke="#5E7F96" stroke-width="4" stroke-linecap="round"><path d="M30 20l-10 26M90 50l-10 26M300 30l-10 26M330 90l-10 26M50 120l-10 26M270 10l-10 26"/></g>') + A.bust({ skin: K[0], pale: !d.warmdrink, hair: '#B5702A', style: 'long', shirt: d.dry ? '#F2B632' : '#3B5873', mood: d.warmdrink ? 'ok' : 'worry', over: d.blanket ? '<path d="M60 300q2-92 86-100 34 22 68 0 84 8 86 100z" fill="#C8453A" stroke="#8E2C24" stroke-width="3"/><path d="M112 96q8-66 68-68t68 68q-30-30-68-30t-68 30z" fill="#4A6B8A" stroke="#2C4258" stroke-width="3"/>' : '' }) + (d.warmdrink ? '<path d="M258 212h44v24q0 14-14 14h-16q-14 0-14-14zM302 218h8q8 0 8 7t-8 8h-8" fill="#E9A15B" stroke="#8A4E1E" stroke-width="3"/><path d="M270 204q-5-5 0-10M288 204q-5-5 0-10" stroke="#8A4E1E" stroke-width="3" fill="none"/>' : '') + B([d.dry && 'Out of the wind, dry clothes', d.blanket && 'Bundled up'])); },
    steps: [
      { need: 'dry', name: 'Get sheltered and into dry clothes', ask: 'What\u2019s pulling heat out of them fastest?', say: 'Wet clothes and wind. Get them into a tent or shelter and swap the wet clothes for dry ones.' },
      { need: 'blanket', ask: 'Next?', say: 'Wrap them in blankets or a sleeping bag, with a hat and something under them. Warm them slowly.' },
      { need: 'warmdrink', ask: 'They\u2019re awake and can swallow.', say: 'Small sips of something warm without caffeine, like broth.' },
      { need: 'keepcalm', ask: 'Now?', say: 'Stay with them and keep checking. Handle them gently.' }],
    after: 'If shivering stops but they\u2019re still cold, or they\u2019re confused, very sleepy or stiff, call 911. That\u2019s severe hypothermia.', src: rc('hypothermia', 'hypothermia') };

  C.hyper = { name: 'Hyperventilation', title: 'Breathing too fast', story: 'After a scare on the climbing wall, a Scout is breathing very fast, and their fingers tingle. They\u2019ve had this before when anxious.',
    tools: ['keepcalm', 'breathe', 'adult', 'bag', 'walkoff', 'drinkwater', 'epi'], no: { walkoff: 'Help them settle first.' },
    art: function (d) { return W(A.bust(A.who(2, { shirt: '#F2B632', mood: d.breathe ? 'ok' : 'panic' })) + (d.breathe ? '<path d="M214 168q40-6 60 0t50 0M214 178q40-4 60 2t50 0" stroke="#5AA7DD" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<path d="M216 160l22-10M220 172h26M216 184l22 10" stroke="#C8453A" stroke-width="4" stroke-linecap="round"/>') + B([d.keepcalm && 'Quiet place, calm voice', d.breathe && 'Breathing slows'])); },
    steps: [
      { need: 'keepcalm', ask: 'What do they need first?', say: 'A quiet spot and your calm voice: \u201cI\u2019m here. You\u2019re doing fine.\u201d' },
      { need: 'breathe', ask: 'How can you help the breathing?', say: 'Breathe with them. In through the nose, then out slowly through pursed lips, like blowing out a candle.' },
      { need: 'adult', name: 'Tell an adult', ask: 'It\u2019s easing. Anything else?', say: 'Tell a leader. If it\u2019s the first time, it doesn\u2019t pass, or there\u2019s pain, fever or bleeding, they need medical care right away.' }],
    after: 'Fast breathing can also come from asthma, a heart problem or an injury, so don\u2019t assume it\u2019s only nerves.', src: a('MedlinePlus: hyperventilation', ML + '003071.htm') };

  C.nobreath = { name: 'Not breathing', title: 'Collapsed at the campfire', story: 'An adult leader collapses. You and another Scout are closest.',
    tools: ['scene', 'check', 'phone', 'cpr', 'aed', 'wait', 'drinkwater', 'recovery', 'keepcalm'], no: { recovery: 'That\u2019s for someone who IS breathing. This person isn\u2019t.', wait: 'Brain cells start dying within minutes.', keepcalm: 'They can\u2019t hear you. Act.' },
    art: function (d) { return W(A.lying({ skin: K[1], pale: !d.aed, hair: '#8B8B8B', style: 'bald', shirt: '#B9A27A', over: (d.cpr && !d.aed ? '<g stroke-linecap="round"><path d="M176 40L158 146" stroke="#5E3F28" stroke-width="22"/><path d="M176 40L158 146" stroke="#8A5A3B" stroke-width="17"/><path d="M132 40L152 146" stroke="#5E3F28" stroke-width="22"/><path d="M132 40L152 146" stroke="#8A5A3B" stroke-width="17"/></g><path d="M196 96v34M188 122l8 9 8-9" stroke="#C8453A" stroke-width="5" fill="none"/>' : '') + (d.aed ? '<rect x="236" y="92" width="58" height="44" rx="6" fill="#3B8A5A" stroke="#1E4A30" stroke-width="3"/><path d="M268 98l-12 17h9l-3 14 14-20h-9z" fill="#fff"/><path d="M236 122q-50-10-90 34M240 128q-30 0-50 38" stroke="#223" stroke-width="3" fill="none"/><rect x="138" y="152" width="18" height="13" rx="3" fill="#fff" stroke="#223" stroke-width="2"/><rect x="180" y="164" width="18" height="13" rx="3" fill="#fff" stroke="#223" stroke-width="2"/>' : '') }) + B([d.scene && 'Scene is safe', d.phone && '911 on speaker'])); },
    steps: [
      { need: 'scene', ask: 'Before you run in?', say: 'Look for danger: fire, wires, falling branches. All clear.' },
      { need: 'check', ask: 'Reach them. Now?', say: 'Tap and shout, \u201cAre you OK?\u201d No answer. They\u2019re not breathing, only gasping. Gasping is not breathing.' },
      { need: 'phone', name: 'Call 911 and send for an AED', ask: 'Two of you are there.', say: 'One calls 911 on speaker and sends someone for an AED. The other starts CPR.' },
      { need: 'cpr', ask: 'Your hands are free.', say: 'Center of the chest, hard and fast: at least 2 inches deep, 100 to 120 a minute. Trained? 30 pushes, then 2 breaths. Not trained? Keep pushing.' },
      { need: 'aed', ask: 'The AED is here!', say: 'Turn it on and do what it says. Pads on bare skin, everyone clear for the shock, then straight back to CPR.' }],
    after: 'Keep going until help takes over, the person moves or breathes normally, or you\u2019re too tired to go on. Practice the beat in the CPR rhythm trainer.', src: a('Red Cross: CPR steps', 'https://www.redcross.org/take-a-class/cpr/performing-cpr/cpr-steps') + '; ' + rc('adult cardiac arrest', 'adult-cardiac-arrest') };

  C.stroke = { name: 'Stroke', title: 'Something\u2019s wrong at dinner', story: 'While talking with you, an adult in your family gets a crooked smile, and their words slur.',
    tools: ['check', 'phone', 'time', 'keepcalm', 'drinkwater', 'wait', 'walkoff', 'epi'], no: { wait: 'Some stroke treatments only work in the first few hours. Never wait it out.', drinkwater: 'A stroke can make swallowing unsafe. Nothing to eat or drink.' }, early: { phone: 'You\u2019re right to think of 911. Take ten seconds for the FAST check so you can tell them what you see.' },
    art: function (d) { return W(A.bust({ skin: K[3], hair: '#3A2A20', style: 'bun', shirt: '#4A6B8A', droop: true, mood: 'worry' }) + (d.check ? '<g font-family="Arial" font-size="15" font-weight="700" fill="#1F4D3A"><text x="244" y="60">Face droops</text><text x="244" y="84">Arm drifts</text><text x="244" y="108">Slurred words</text><text x="244" y="132">Time: call!</text></g>' : '') + B([d.phone && '911 called', d.time && 'Started 6:42 PM'])); },
    steps: [
      { need: 'check', name: 'FAST check', ask: 'What quick check do you do?', say: 'FAST. <strong>F</strong>ace: smile, one side droops. <strong>A</strong>rms: raise both, one drifts down. <strong>S</strong>peech: slurred. <strong>T</strong>ime to call. Any one of these is enough.' },
      { need: 'phone', ask: 'All three signs. Now?', say: 'Call 911 right away, even if the signs go away.' },
      { need: 'time', ask: 'What will the paramedics ask?', say: 'When did it start? Note the time they were last normal. It decides which treatments are possible.' },
      { need: 'keepcalm', ask: 'Until they arrive?', say: 'Stay with them, keep them comfortable and watch their breathing. If they get drowsy or drool, roll them onto their side.' }],
    after: 'A stroke can happen at any age. Some groups teach BE FAST, adding <strong>B</strong>alance and <strong>E</strong>yes (sudden trouble with either).', src: rc('stroke', 'stroke') };

  C.bleed = { name: 'Severe bleeding', title: 'Ax accident', story: 'An ax glanced off a log into a Scout\u2019s forearm. Blood is flowing steadily and soaking the sleeve.',
    tools: ['gloves', 'phone', 'press', 'gauze', 'blanket', 'peek', 'rinse', 'ointment', 'pullout'], no: { rinse: 'Don\u2019t wash a badly bleeding wound. Stop the bleeding first.', ointment: 'That\u2019s for small, clean wounds. This is life-threatening.', gauze: 'Gentle pressure isn\u2019t enough here. Use your body weight.', pullout: 'Nothing is stuck in it, and if something were, you\u2019d leave it in.' },
    art: function (d) { return W(A.arm(K[1]) + (d.press ? A.gauze(140, 146, 92, 70, 0) + '<ellipse cx="140" cy="146" rx="20" ry="13" fill="#C0392B" opacity=".55"/>' + (d.blanket ? '<path d="M94 118h92v58H94z" fill="#E8C9A8" stroke="#B4834F" stroke-width="3"/><path d="M94 132h92M94 147h92M94 162h92" stroke="#B4834F" stroke-width="2"/>' : '<g stroke-linecap="round"><path d="M120 20L134 122" stroke="#5E3F28" stroke-width="26"/><path d="M120 20L134 122" stroke="#8FC7E8" stroke-width="20"/><path d="M172 20L150 122" stroke="#5E3F28" stroke-width="26"/><path d="M172 20L150 122" stroke="#8FC7E8" stroke-width="20"/></g>') : A.cut(140, 146, -12, 3) + '<ellipse cx="146" cy="222" rx="34" ry="8" fill="#C0392B" opacity=".7"/>') + B([d.gloves && 'Gloves on', d.phone && '911 on speaker', d.press && 'Pressure held'])); },
    steps: [
      { need: 'phone', ask: 'There\u2019s already half a soda can of blood. What now?', say: 'That much, or blood that spurts or won\u2019t stop, is life-threatening. Get someone to call 911 while you act.' },
      { need: 'gloves', ask: 'Two seconds to protect yourself.', say: 'Gloves on if they\u2019re right there. Don\u2019t waste time hunting for them.' },
      { need: 'press', ask: 'Stop the bleeding.', say: 'Clean cloth right on the wound, arm on something firm, and push hard with both hands.' },
      { need: 'blanket', name: 'Wrap it and treat for shock', ask: 'The bleeding has stopped.', say: 'Wrap a bandage over the dressing, keep them lying down and warm, and watch for shock.' }],
    after: 'If hard pressure isn\u2019t working on an arm or leg, someone <strong>trained</strong> should use a tourniquet. Ask your troop about a Stop the Bleed class.', src: rc('life-threatening bleeding', 'bleeding-life-threatening-external') };

  C.poison = { name: 'Swallowed poison', title: 'A little kid and the cleaner', story: 'Your little cousin drank from a bottle of cleaner. They\u2019re awake, crying and breathing fine.',
    tools: ['info', 'poison', 'keepcalm', 'vomit', 'drinkwater', 'wait', 'chug'], no: { drinkwater: 'Nothing to drink unless Poison Help says so.', chug: 'Nothing to drink unless Poison Help says so.', wait: 'Some poisons do harm long before anyone feels sick.' }, early: { poison: 'Yes, right away, but grab the bottle on your way to the phone. They\u2019ll ask what it is.' },
    art: function (d) { return W(A.bust({ skin: K[2], hair: '#1E1510', style: 'puffs', shirt: '#7DBE5C', mood: d.keepcalm ? 'ok' : 'worry', over: d.keepcalm ? '' : '<g fill="#7DB9E8"><path d="M150 134q-6 12 0 16 6-4 0-16zM210 134q-6 12 0 16 6-4 0-16z"/></g>' }) + '<g transform="translate(290 ' + (d.info ? 190 : 214) + ')"><path d="M-18 0h36v62h-36zM-9 0v-16h18V0" fill="#fff" stroke="#223" stroke-width="3"/><rect x="-18" y="16" width="36" height="28" fill="#C8453A"/><path d="M0 20l10 18h-20z" fill="#F2D27A" stroke="#223" stroke-width="1.5"/></g>' + B([d.info && 'Label in hand', d.poison && '1-800-222-1222'])); },
    steps: [
      { need: 'info', ask: 'They\u2019re awake and breathing. What do you grab?', say: 'Take the cleaner away and keep the container. You\u2019ll need the name, how much is gone, when it happened, and the child\u2019s age and weight.' },
      { need: 'poison', ask: 'Who do you call?', say: 'Poison Help, 1-800-222-1222, free, day and night. Get an adult on the line and do exactly what they say.' },
      { need: 'keepcalm', ask: 'While you\u2019re on the phone?', say: 'Stay with them and watch their breathing.' }],
    after: 'If the person has trouble breathing, has a seizure, is very sleepy or won\u2019t wake up, call <strong>911</strong> first.', src: rc('poison exposure', 'poison-exposure') };

  C.allergy = { name: 'Allergic reaction', title: 'There were peanuts in it', story: 'A minute after a bite of a cookie, a Scout has hives (raised, itchy bumps), a swelling lip and wheezy breathing. They carry prescribed epinephrine.',
    tools: ['epi', 'phone', 'liedown', 'keepcalm', 'drinkwater', 'wait', 'walkoff', 'ointment'], no: { wait: 'This is anaphylaxis. It can close the airway in minutes.', ointment: 'Cream can\u2019t treat a whole-body reaction.' }, early: { phone: 'Right, 911 is next. The medicine is what buys time, so help them use it first, or have someone else call at the same moment.' },
    art: function (d) { return W(A.bust({ skin: K[4], hair: '#1E1510', style: 'short', shirt: '#2F6B50', mood: d.phone ? 'worry' : 'panic', over: '<g fill="' + A.mix(K[4], '#F0C6A6', 0.35) + '" stroke="' + SORE(K[4]) + '" stroke-width="3" opacity="' + (d.liedown ? 0.35 : 0.95) + '"><circle cx="140" cy="150" r="6"/><circle cx="128" cy="136" r="5"/><circle cx="222" cy="148" r="6"/><circle cx="234" cy="134" r="5"/><circle cx="170" cy="200" r="5"/><circle cx="192" cy="206" r="6"/></g>' }) + (d.epi ? '<g transform="translate(290 220) rotate(24)"><rect x="-13" y="-34" width="26" height="62" rx="8" fill="#F2B632" stroke="#8A5A0E" stroke-width="3"/><path d="M0 28v14" stroke="#C8453A" stroke-width="6"/></g>' : '') + B([d.epi && 'Epinephrine given', d.phone && '911 called', d.liedown && 'Resting'])); },
    steps: [
      { need: 'epi', ask: 'Hives plus trouble breathing. What helps?', say: 'Help them use their own epinephrine right away. An auto-injector goes into the outer middle of the thigh, through clothes if needed, and is held for 3 seconds or as its label says. Some people carry a nasal spray instead.' },
      { need: 'phone', ask: 'They\u2019re breathing easier.', say: 'Call 911 anyway. Epinephrine can wear off before the reaction is over.' },
      { need: 'liedown', name: 'Help them get comfortable', ask: 'Position?', say: 'Lying down is best if they feel faint. If it\u2019s hard to breathe, let them sit up.' },
      { need: 'keepcalm', ask: 'Now what?', say: 'Stay with them. If they\u2019re not better in 5 to 10 minutes and help hasn\u2019t come, they may need a second dose.' }],
    after: 'Cooks can prevent this: ask about allergies before you plan the menu, read every label and keep the allergen out of the patrol kitchen.', src: rc('anaphylaxis', 'allergic-reaction-anaphylaxis') };

  C.kcut = { name: 'Knife cut', title: 'Slipped while chopping carrots', story: 'A Scout sliced a fingertip. It\u2019s bleeding steadily, but it isn\u2019t deep.',
    tools: ['gloves', 'gauze', 'rinse', 'ointment', 'bandage', 'peroxide', 'peek', 'butter'],
    art: function (d) { return W(A.palm(K[5]) + (d.bandage ? '<g transform="translate(161 62)"><rect x="-21" y="-20" width="42" height="40" rx="12" fill="#E8B98C" stroke="#B4834F" stroke-width="2.5"/><rect x="-21" y="-9" width="42" height="18" fill="#F4D7B8"/></g>' : A.cut(161, 60, 10, d.gauze ? 0 : 2) + (d.gauze && !d.rinse ? A.gauze(161, 60, 46, 40, 8) : '') + (d.rinse && !d.ointment ? A.water(152, 44, 34) : '') + (d.ointment ? '<ellipse cx="161" cy="60" rx="15" ry="8" fill="#FFF6C8" opacity=".75"/>' : '')) + B([d.gloves && 'Gloves on'])); },
    steps: [
      { need: 'gloves', ask: 'Food aside, knife down. Now?', say: 'Gloves on, or let them press on it themselves.' },
      { need: 'gauze', ask: 'It\u2019s dripping.', say: 'Press with clean gauze or cloth and hold. Raise the hand if it keeps bleeding.' },
      { need: 'rinse', ask: 'It stopped.', say: 'Rinse under clean running water.' },
      { need: 'ointment', ask: 'Then?', say: 'A thin layer of ointment.' },
      { need: 'bandage', ask: 'Ready to cook again?', say: 'Bandage it, and put a clean glove over the bandage before touching food. Throw out any food that got blood on it, and wash the board and knife.' }],
    after: 'Get help if it won\u2019t stop bleeding, gapes open, is deep, or the finger is numb.', src: a('Mayo Clinic: cuts and scrapes', MC + 'first-aid-cuts/basics/art-20056711') };

  C.eshock = { name: 'Electric shock', title: 'Frayed cord', story: 'In the shop, a helper is frozen with one hand on a machine with a damaged cord.',
    tools: ['poweroff', 'phone', 'check', 'cpr', 'grab', 'drinkwater', 'rinse', 'wait'], no: { rinse: 'Water and electricity don\u2019t mix!', wait: 'They can\u2019t let go by themselves.' },
    art: function (d) { return W(A.lying({ skin: K[3], pale: !d.cpr, hair: '#1E1510', style: 'long', shirt: '#7A8F5A', over: d.cpr ? '<g stroke-linecap="round"><path d="M176 40L158 146" stroke="#5E3F28" stroke-width="22"/><path d="M176 40L158 146" stroke="#C98F62" stroke-width="17"/><path d="M132 40L152 146" stroke="#5E3F28" stroke-width="22"/><path d="M132 40L152 146" stroke="#C98F62" stroke-width="17"/></g>' : '' }) + (d.poweroff ? '' : '<path d="M210 178q40-50 100-60" stroke="#223" stroke-width="7" fill="none"/><path d="M232 96l-10 22h12l-8 22 24-30h-12l8-14z" fill="#F2B632" stroke="#8A5A0E" stroke-width="2"/>') + B([d.poweroff && 'Power is OFF', d.phone && '911 called'])); },
    steps: [
      { need: 'poweroff', ask: 'Your first move?', say: 'Cut the power at the switch, plug or breaker. If you can\u2019t, push the source away with something dry that doesn\u2019t conduct, such as wood, plastic or cardboard.' },
      { need: 'phone', ask: 'They\u2019ve collapsed. Power\u2019s off.', say: 'Now it\u2019s safe to go to them. Get someone to call 911.' },
      { need: 'check', ask: 'Next?', say: 'Tap, shout and check breathing. No response, no normal breathing.' },
      { need: 'cpr', ask: 'So?', say: 'Start CPR and send for the AED. Electricity can stop the heart.' }],
    after: 'Anyone who has had a shock should be checked by a professional, even if they feel fine. With high-voltage wires, stay at least 20 feet back, and 35 feet from a downed line.', src: a('Mayo Clinic: electrical shock', MC + 'first-aid-electrical-shock/basics/art-20056695') };

  C.arceye = { name: 'Arc eye', title: 'Gritty eyes at midnight', story: 'Hours after watching someone weld without a helmet, a Scout\u2019s eyes burn, water and feel full of sand.',
    tools: ['contacts', 'darkroom', 'cold', 'adult', 'rub', 'eyewash', 'moresun', 'ointment'], no: { eyewash: 'Nothing is in there to wash out. It\u2019s a sunburn on the front of the eye.', ointment: 'Never put skin ointment in an eye.' },
    art: function (d) { return W((d.darkroom ? '<rect width="360" height="280" fill="#4A5560"/>' : '') + A.bust({ skin: K[1], hair: '#2A1A10', style: 'fade', shirt: '#7D3A12', mood: d.cold ? 'faint' : 'worry', over: d.cold ? '<rect x="124" y="106" width="112" height="32" rx="12" fill="#9CCBEA" stroke="#3E7FB1" stroke-width="3"/>' : '<g fill="#E0503A" opacity=".5"><ellipse cx="154" cy="122" rx="16" ry="11"/><ellipse cx="206" cy="122" rx="16" ry="11"/></g>' }) + B([d.contacts && 'Contacts out', d.darkroom && 'Lights off'])); },
    steps: [
      { need: 'contacts', ask: 'First?', say: 'Take out contact lenses if they wear them, and don\u2019t rub.' },
      { need: 'darkroom', ask: 'Light hurts.', say: 'Rest in a dark room. Sunglasses help if they have to move around.' },
      { need: 'cold', name: 'Cool cloth over closed eyes', ask: 'And the pain?', say: 'A cool, damp cloth over closed eyes.' },
      { need: 'adult', ask: 'Then?', say: 'Tell an adult and call a doctor. It usually heals in a day or two. Vision loss, or pain that lasts, needs care right away.' }],
    after: 'Arc eye shows up hours later, so you can hurt your eyes without knowing it. Always use the right helmet, and never look at someone else\u2019s arc.', src: a('Cleveland Clinic: photokeratitis', 'https://my.clevelandclinic.org/health/articles/ultraviolet-keratitis') };

  C.fumes = { name: 'Fumes', title: 'Dizzy in the shop', story: 'A Scout welding in a closed shop feels dizzy, with a headache and a sweet, metallic taste.',
    tools: ['freshair', 'rest', 'adult', 'walkoff', 'wait', 'bag', 'chug'], no: { walkoff: 'Stop work completely.', wait: 'Each breath makes it worse.', bag: 'They need clean air, not used air.' },
    art: function (d) { return W((d.freshair ? '<rect width="360" height="280" fill="#CDE7F5"/><path d="M0 230h360v50H0z" fill="#9DBF8A"/><circle cx="310" cy="46" r="24" fill="#F2B632"/>' : '<rect width="360" height="280" fill="#8E969C"/><g fill="#C9CED2" opacity=".7"><ellipse cx="70" cy="60" rx="66" ry="26"/><ellipse cx="290" cy="90" rx="70" ry="28"/><ellipse cx="110" cy="220" rx="80" ry="26"/></g>') + A.bust({ skin: K[2], hair: '#1E1510', style: 'fade', aid: true, shirt: '#4A6B8A', pale: !d.rest, mood: d.rest ? 'ok' : 'worry' }) + B([d.freshair && 'Outside', d.rest && 'Resting'])); },
    steps: [
      { need: 'freshair', ask: 'Go!', say: 'Get them out to fresh air, and stop the work so nobody else breathes it.' },
      { need: 'rest', ask: 'Outside now.', say: 'Sit down and rest. Loosen tight gear.' },
      { need: 'adult', ask: 'Feeling a bit better. Done?', say: 'Tell the counselor and get medical advice. Fever and chills hours later can be metal fume fever. Trouble breathing or passing out means 911.' }],
    after: 'Never weld galvanized or coated metal without the right training and exhaust. If someone collapses in a closed space full of gas, don\u2019t rush in. Call 911.', src: a('OSHA welding rules (ventilation)', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.252') };

  C.sprain = { name: 'Ankle sprain', title: 'Rolled it on a rock', story: 'Three miles from the trailhead a Scout rolled an ankle. It\u2019s swelling, but they can wiggle their toes and nothing looks out of place.',
    tools: ['rest', 'cold', 'wrapankle', 'raise', 'walkoff', 'rub', 'hotwater', 'tourniquet'], no: { hotwater: 'Heat brings more swelling in the first two days.' },
    art: function (d) { return W((d.raise ? '<g transform="rotate(-8 180 200)">' : '<g>') + A.foot(K[3]) + '<ellipse cx="128" cy="172" rx="34" ry="28" fill="#A85A9B" opacity="' + (d.wrapankle ? 0 : 0.35) + '"/>' + (d.wrapankle ? '<g stroke="#D9B48C" stroke-width="17" fill="none"><path d="M90 128h78M90 146h78M88 164l84 8M90 186l92 0M112 164l64 62M176 182l34 48"/></g><g stroke="#A97F54" stroke-width="2" fill="none"><path d="M90 137h78M89 155h80M100 176h80"/></g>' : '') + (d.cold && !d.wrapankle ? A.cold(128, 160, -4) : '') + '</g>' + (d.raise ? '<rect x="180" y="226" width="130" height="50" rx="12" fill="#B4531A" stroke="#7D3A12" stroke-width="3"/>' : '') + B([d.rest && 'Off the foot', d.wrapankle && 'Toes warm, not numb'])); },
    steps: [
      { need: 'rest', ask: 'Think R.I.C.E. What does the R tell you to do?', say: '<strong>Rest.</strong> Stop, and get the weight off it.' },
      { need: 'cold', ask: 'Next is I. What helps the swelling?', say: '<strong>Ice.</strong> A cold pack wrapped in a thin cloth, no more than 20 minutes at a time. A cold creek works too.' },
      { need: 'wrapankle', ask: 'Then C. How do you support it?', say: '<strong>Compression.</strong> A snug figure-eight wrap. If toes go numb, tingly or cold, or turn blue or gray, it\u2019s too tight.' },
      { need: 'raise', ask: 'Last is E. Where should the foot go?', say: '<strong>Elevation.</strong> Prop it above heart level when you can.' }],
    after: 'Can\u2019t put weight on it, looks crooked, or is numb? Treat it as a broken bone: splint it as you found it and get help.', src: a('Mayo Clinic: sprains', MC + 'first-aid-sprain/basics/art-20056622') + '; ' + rc('muscle, bone and joint injuries', 'muscle-bone-joint-injury') };

  function game(ids) { return ids.map(function (k) { return C[k]; }); }
  SS.cases = C;
  var NOTE = 'Skin gives clues, but they look different on different people. Feel for heat, cold and swelling, and ask what hurts. On brown or black skin, check for a gray or blue color inside the lips, on the palms and on the soles of the feet.';
  SS.add('fa-everyday', SS.sim({ title: 'Trail medic: everyday injuries', kind: 'First aid simulation', note: NOTE, intro: 'Ten patients need you. Pick what to do, in the right order, and watch what happens. Wrong moves lower your care quality.', tools: SS.tools, scenes: game(['scrape', 'blister', 'burn', 'sting', 'tick', 'snake', 'nose', 'frost', 'sunburn', 'choke']) }));
  SS.add('fa-serious', SS.sim({ title: 'Trail medic: tougher cases', kind: 'First aid simulation', note: NOTE, intro: 'These patients need quick thinking. Read the signs, then act in the right order.', tools: SS.tools, scenes: game(['eye', 'bite', 'nail', 'hook', 'burn2', 'heatex', 'heatst', 'shock', 'dehyd', 'hypo', 'hyper']) }));
  SS.add('fa-hurry', SS.sim({ title: 'Hurry cases', kind: 'Emergency simulation', note: NOTE, intro: 'Four emergencies where minutes matter. What do you do first?', tools: SS.tools, scenes: game(['nobreath', 'stroke', 'bleed', 'poison']) }));
  SS.add('fa-kitchen', SS.sim({ title: 'Kitchen medic', kind: 'First aid simulation', note: NOTE, intro: 'Things go wrong in kitchens, at home and at camp. Treat each one.', tools: SS.tools, scenes: game(['burn', 'burn2', 'kcut', 'choke', 'allergy']) }));
  SS.add('fa-shop', SS.sim({ title: 'Shop medic', kind: 'First aid simulation', note: NOTE, intro: 'Practice the first aid that welders need to know.', tools: SS.tools, scenes: game(['eshock', 'arceye', 'burn2', 'fumes']) }));
  SS.add('fa-power', SS.sim({ title: 'Shock rescue', kind: 'Emergency simulation', note: NOTE, intro: 'Someone is being shocked. Save them without becoming the second victim.', tools: SS.tools, scenes: game(['eshock']) }));
  SS.add('fa-trail', SS.sim({ title: 'Off-trail medic', kind: 'First aid simulation', note: NOTE, intro: 'You\u2019re running through brush, far from the parking lot. Handle what comes up.', tools: SS.tools, scenes: game(['scrape', 'blister', 'sting', 'tick', 'snake', 'heatex', 'heatst', 'hypo']) }));
  SS.add('fa-wild', SS.sim({ title: 'Backcountry medic', kind: 'First aid simulation', note: NOTE, intro: 'Help is hours away. Take care of each patient with what you carried in.', tools: SS.tools, scenes: game(['sprain', 'hypo', 'heatst', 'dehyd', 'shock', 'eye', 'bite', 'allergy', 'snake', 'blister']) }));
})();
