/* Activities for the UK Nautical Skills guide (stages 3 and 4). Safety, decisions and knowledge only: boat handling
   is learned afloat with a qualified instructor. Facts from RYA (man overboard, lifejackets), Paddle UK (Paddlesafer),
   RNLI (cold water shock, throwing a line), Scouts activity pages (knots, mooring, throw bags, rules of the nautical
   road), legislation.gov.uk (IRPCS rules 12 to 18) and Trinity House (lateral marks). */
(function () {
  "use strict";
  SS.add('uk-ns-overboard', SS.sequence({
    title: 'Person overboard!', intro: 'You\u2019re crewing a boat and your friend slips over the side. Put the crew\u2019s actions in order.',
    steps: [
      { t: 'Shout \u201cPerson overboard!\u201d', why: 'The first step is raising the alarm, so the whole crew knows.' },
      { t: 'One person points at them and never looks away', why: 'A head in the water is very easy to lose sight of.' },
      { t: 'Throw something that floats towards them', why: 'It marks the spot and helps them stay up.' },
      { t: 'The person in charge brings the boat back, slowly, upwind of them', why: 'Approaching from upwind lets the boat drift gently to them as it slows.' },
      { t: 'Engine in neutral or off once alongside', why: 'A turning propeller is a serious danger to someone in the water.' },
      { t: 'Help them aboard, then get them warm and checked', why: 'They may be cold and shocked, even if they say they\u2019re fine.' }
    ]
  }));

  SS.add('uk-ns-knots', SS.match({
    title: 'Knot for the job', intro: 'Match each job to the best knot.', left: 'The job', right: 'Knot', take: 4,
    pairs: [
      ['Tie a dinghy to a post where it will pull hard', 'Round turn and two half hitches', 'The turns take the strain, then the hitches lock it.'],
      ['Make a loop that won\u2019t slip, to drop over a mooring post', 'Bowline', 'A fixed loop. Just don\u2019t tie or untie it under strain.'],
      ['Quickly fix a rope to a rail, or start a lashing', 'Clove hitch', 'Quick and handy, but less secure on its own.'],
      ['Stop the end of a rope slipping through a fitting', 'Figure of eight', 'A stopper knot, from stage 2.']
    ]
  }));

  SS.add('uk-ns-float', SS.sort({
    title: 'Buoyancy aid or lifejacket?', intro: 'Sort each statement.', take: 6,
    bins: [{ id: 'ba', label: 'Buoyancy aid', hint: 'Foam, help to float' }, { id: 'lj', label: 'Lifejacket', hint: 'Turns you face up' }],
    cards: [
      { t: 'Made of foam, so it always floats', bin: 'ba', why: 'A buoyancy aid uses foam. Most lifejackets inflate.' },
      { t: 'Designed to turn an unconscious person face up', bin: 'lj', why: 'That\u2019s what a lifejacket is for. A buoyancy aid won\u2019t do it.' },
      { t: 'Best for dinghy sailing, kayaking and windsurfing', bin: 'ba', why: 'You expect to go in, and you need to move and swim.' },
      { t: 'Often inflates by itself when it gets wet', bin: 'lj', why: 'Automatic lifejackets are triggered by water or pressure.' },
      { t: 'Used on yachts and motor boats where you don\u2019t expect to go in', bin: 'lj', why: 'The RYA says lifejackets suit boats where going in isn\u2019t expected.' },
      { t: 'Too big if it rides up more than about 5 cm when pulled at the shoulders', bin: 'ba', why: 'That\u2019s the RYA\u2019s fit test for a buoyancy aid.' },
      { t: 'Check the gas bottle is screwed in tight', bin: 'lj', why: 'A loose gas bottle is a common reason inflatable lifejackets fail.' }
    ]
  }));

  SS.add('uk-ns-throw', SS.sequence({
    title: 'Throw the line', intro: 'Someone is in the water six metres from the bank. You have a throw bag. Put the steps in order.',
    steps: [
      { t: 'Check above you for branches or power lines, and stand firm and low', why: 'You need room to throw and a steady stance so you\u2019re not pulled in.' },
      { t: 'Shout to get their attention and tell them a line is coming', why: 'They need to be ready to grab it.' },
      { t: 'Hold the loose end in your other hand', why: 'Otherwise the whole rope goes with the bag.' },
      { t: 'Throw so the line lands across them', why: 'Across them means they can grab the rope wherever it lands.' },
      { t: 'Tell them to hold on and roll onto their back', why: 'On their back, with the rope over their shoulder, keeps their face clear of the water.' },
      { t: 'Brace, then pull them in with both hands', why: 'The rope jerks tight when they grab it.' }
    ]
  }));

  SS.add('uk-ns-rules', SS.quiz({
    title: 'Who gives way?', intro: 'You\u2019re on the water. Pick the right answer each time.', take: 6,
    qs: [
      { q: 'Two motor boats are heading straight at each other. What do both do?', a: ['Turn to starboard and pass port side to port side', 'Turn to port', 'The bigger one keeps going'], why: 'IRPCS rule 14: both alter course to starboard.' },
      { q: 'A motor boat and a sailing dinghy are on a collision course. Who gives way?', a: ['The motor boat', 'The sailing dinghy', 'Whoever is slower'], why: 'Power gives way to sail.' },
      { q: 'Two sailing dinghies on opposite tacks. Who gives way?', a: ['The one with the wind on its port side', 'The one with the wind on its starboard side', 'The faster one'], why: 'The starboard tack boat has right of way.' },
      { q: 'You\u2019re catching up with a slower boat. Who keeps clear?', a: ['You, the overtaking boat', 'The boat in front', 'Neither'], why: 'The overtaking boat keeps clear until well past.' },
      { q: 'What does a red can-shaped buoy mark, in UK waters?', a: ['A port hand mark: keep it on your port side going with the buoyage', 'A starboard hand mark', 'A safe place to anchor'], why: 'In IALA system A, red cans are port hand marks.' },
      { q: 'And a green cone-shaped buoy?', a: ['A starboard hand mark', 'A port hand mark', 'A wreck'], why: 'Starboard hand marks are green, with a cone top mark, point up.' }
    ]
  }));

  SS.add('uk-ns-trip', SS.story({
    title: 'Three hours afloat', intro: 'Your patrol is on a three-hour trip afloat with your leaders and instructor. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'comfort', label: 'Comfort', start: 60 }],
    nodes: {
      start: { head: 'Packing', text: 'It\u2019s sunny now, but you\u2019ll be out for three hours. What goes in your dry bag?', choices: [
        { t: 'A warm layer, waterproof, water, a snack and sun cream', to: 'brief', ok: true, fb: 'Weather on the water can change, and the sun is stronger there.', set: { comfort: 20 } },
        { t: 'Just your phone: it\u2019s sunny', to: 'brief', ok: false, fb: 'Three hours is a long time. Spare warm clothes and water matter if you get wet or cold.', set: { comfort: -20 } }] },
      brief: { head: 'The briefing', text: 'The instructor shows the route on the map and says where you can land if needed. Some of the patrol are chatting.', choices: [
        { t: 'Listen, and ask what to do if the group gets split up', to: 'check', ok: true, fb: 'Knowing the plan is part of the safety rules.', set: { safe: 15 } },
        { t: 'Chat: you\u2019ll just follow everyone', to: 'check', ok: false, fb: 'If something goes wrong, you need to know the plan yourself.', set: { safe: -15 } }] },
      check: { head: 'On the beach', text: 'Your buoyancy aid feels a bit loose, but everyone is ready to go.', choices: [
        { t: 'Do up every strap and ask the instructor to check the fit', to: 'wind', ok: true, fb: 'A loose buoyancy aid can ride up over your face in the water.', set: { safe: 20 } },
        { t: 'Leave it: you\u2019re a good swimmer', to: 'wind', ok: false, fb: 'Good swimmers still get cold water shock. Fit it properly.', set: { safe: -20 } }] },
      wind: { head: 'Halfway', text: 'The wind picks up and a friend at the back is getting tired and falling behind.', choices: [
        { t: 'Call to the instructor and wait together', to: 'win', ok: true, fb: 'Stay as a group. The instructor can help and change the plan.', set: { safe: 15, comfort: 5 } },
        { t: 'Push on so you\u2019re not late back', to: 'win', ok: false, fb: 'Leaving someone behind splits the group, which is when things go wrong.', set: { safe: -20 } }] },
      win: { end: true, win: true, headline: 'Back on shore together.', text: 'You packed for the conditions, knew the plan, checked your kit and kept the group together. Tell your leader what went well and what you\u2019d change.' }
    }
  }));
})();
