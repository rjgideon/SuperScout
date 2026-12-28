/* Activities for the UK Water Activities guide. Facts from the Scouts badge page (the list of standards), the RYA and
   RNLI (lifejackets and buoyancy aids), the RNLI (respect the water, calling for help, tides) and the Canal and River
   Trust (don't jump in). Every standard is taught and assessed by qualified instructors. */
(function () {
  "use strict";
  SS.add('uk-wact-match', SS.match({
    title: 'Which body runs it?', intro: 'Match each water sport to the organisation whose standard counts for the badge.', left: 'Sport', right: 'Standard from', take: 6,
    pairs: [
      ['Snorkelling', 'British Sub-Aqua Club: Snorkel Diver Award', 'BSAC also runs Try Dive and Adventure Diver.'],
      ['Windsurfing', 'RYA: National Youth Windsurfing Scheme Stage 1', 'The Royal Yachting Association runs windsurfing schemes.'],
      ['Water skiing', 'British Water Ski Federation: Cutting Edge Bronze', 'The official page lists the Cutting Edge Bronze Award.'],
      ['Kite sports', 'British Kite Sports Association: Level One', 'BKSA Level One counts.'],
      ['Fixed seat rowing', 'British Rowing: a Learn2Row course', 'In a fixed seat craft, like a gig or a skiff.'],
      ['Powerboating', 'RYA Level 2 Powerboat Award, or a Scout permit', 'A Scout Leadership Activity Permit also counts.']
    ]
  }));

  SS.add('uk-wact-pfd', SS.sort({
    title: 'Buoyancy aid or lifejacket?', intro: 'Sort each fact to the right kit.', take: 8,
    bins: [{ id: 'ba', label: 'Buoyancy aid', hint: 'Foam, for swimming in' }, { id: 'lj', label: 'Lifejacket', hint: 'More buoyancy' }],
    cards: [
      { t: 'Helps you float while you swim, but won\u2019t turn you face up', bin: 'ba', why: 'A buoyancy aid isn\u2019t designed to turn you the right way up.' },
      { t: 'Good for dinghy sailing, windsurfing and kayaking', bin: 'ba', why: 'Sports where you expect to go in and can help yourself.' },
      { t: 'If it rises more than about 50 mm when lifted at the shoulders, it\u2019s too loose', bin: 'ba', why: 'The RYA\u2019s fit check for a buoyancy aid.' },
      { t: 'Squashed foam means it needs replacing', bin: 'ba', why: 'Compressed foam floats less.' },
      { t: 'Level 150 and above are designed to turn an unconscious person onto their back', bin: 'lj', why: 'That\u2019s the big difference.' },
      { t: 'Good for motor boats and yachts, where you don\u2019t plan to go in', bin: 'lj', why: 'The RYA suggests lifejackets for these.' },
      { t: 'Can have a gas bottle that must be screwed in tight and checked', bin: 'lj', why: 'The RNLI says to check CO2 bottles every month.' },
      { t: 'Needs servicing by the maker or a qualified agent', bin: 'lj', why: 'Salt, sand and dirt shorten its life.' }
    ]
  }));

  SS.add('uk-wact-float', SS.sequence({
    title: 'Float to live', intro: 'You\u2019ve fallen into cold water and you\u2019re gasping. Put the RNLI\u2019s steps in order.',
    steps: [
      { t: 'Tilt your head back, ears in the water', why: 'This keeps your mouth and nose clear.' },
      { t: 'Relax and try to breathe normally', why: 'Cold water shock passes if you stay calm and float.' },
      { t: 'Move your hands to help you stay afloat', why: 'Small movements are enough.' },
      { t: 'Don\u2019t worry if your legs sink', why: 'We all float differently.' },
      { t: 'Spread your arms and legs to help you stay steady', why: 'A wider shape is more stable.' },
      { t: 'When your breathing settles, call for help or swim to safety if you can', why: 'Float first, then make your plan.' }
    ]
  }));

  SS.add('uk-wact-day', SS.story({
    title: 'Windsurfing taster', intro: 'Your Troop is off to a windsurfing taster at a sailing club. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'fun', label: 'Fun', start: 60 }],
    nodes: {
      start: { head: 'Packing', text: 'It\u2019s a warm day. A friend says shorts and a T-shirt will do, and nothing else. What do you say?', choices: [
        { t: '\u201cThe water\u2019s still cold. Bring warm layers and a change of clothes.\u201d', to: 'kit', ok: true, fb: 'UK waters average about 12\u00b0C, cold enough for cold water shock.', set: { safe: 15 } },
        { t: '\u201cYou\u2019ll be fine, it\u2019s hot.\u201d', to: 'kit', ok: false, fb: 'At a taster, expect to fall in. Dress for the water, not the air.', set: { safe: -15 } }] },
      kit: { head: 'Buoyancy aid', text: 'The instructor hands you a buoyancy aid. When you lift it at the shoulders, it rides right up to your ears.', choices: [
        { t: 'Tighten the straps, and ask for a smaller one if it still rides up', to: 'out', ok: true, fb: 'A buoyancy aid must fit snugly to work.', set: { safe: 15 } },
        { t: 'Leave it loose so it\u2019s comfy', to: 'out', ok: false, fb: 'A buoyancy aid that rides up won\u2019t hold you up properly.', set: { safe: -20 } }] },
      out: { head: 'On the water', text: 'You\u2019re getting the hang of it. The wind is carrying you towards the edge of the area the instructor set.', choices: [
        { t: 'Stop and signal to the instructor', to: 'help', ok: true, fb: 'Stay where the instructor can reach you. They\u2019ll show you how to get back.', set: { safe: 15, fun: 5 } },
        { t: 'Keep going, it\u2019s more fun out there', to: 'help', ok: false, fb: 'Outside the area, help takes longer to reach you.', set: { safe: -20, fun: 5 } }] },
      help: { head: 'Someone in trouble', text: 'From the jetty after your session, you see a swimmer struggling away from the club area. No one else has noticed.', choices: [
        { t: 'Shout for the club staff, and call 999 for the Coastguard if they\u2019re at sea', to: 'win', ok: true, fb: 'Raise the alarm. Don\u2019t go in after them.', set: { safe: 20 } },
        { t: 'Jump in and swim out to them', to: 'win', ok: false, fb: 'Now two people are in trouble. Call for help and leave the rescue to people trained and equipped for it.', set: { safe: -25 } }] },
      win: { end: true, win: true, headline: 'A great taster, done safely.', text: 'You dressed for the water, fitted your buoyancy aid, stayed in the area and raised the alarm the right way. Talk it through with your leader.' }
    }
  }));
})();
