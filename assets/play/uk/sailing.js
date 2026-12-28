/* Activities for the UK Sailing guide (stages 3 and 4). Theory, safety and decisions only: sailing is learned on the
   water with a qualified instructor. Facts from RYA (points of sail, man overboard), RNLI (cold water shock),
   Paddle UK (stay with your craft), The Yacht Market (five essentials), legislation.gov.uk (IRPCS rules 12 to 18),
   Scouts activity pages, and the Met Office (Beaufort scale, synoptic charts, tides). */
(function () {
  "use strict";
  SS.add('uk-sl-capsize', SS.sequence({
    title: 'Over she goes', intro: 'A gust catches you and the dinghy capsizes. Put the first steps in order.',
    steps: [
      { t: 'Let the gasp pass: float and get your breathing under control', why: 'Cold water shock makes you gasp. Wait until your breathing settles before you do anything.' },
      { t: 'Hold on to the boat', why: 'Stay with the boat. It floats and is easy to see.' },
      { t: 'Check your crewmate is all right', why: 'Call out to them. If they\u2019re under the sail or can\u2019t answer, tell your instructor at once.' },
      { t: 'Follow the righting drill your instructor taught', why: 'Each boat has its own drill. Use the one you practised.' },
      { t: 'Climb back in, sort the ropes and carry on, or signal for help', why: 'If you\u2019re cold or tired, tell your instructor. They\u2019re there to help.' }
    ]
  }));

  SS.add('uk-sl-five', SS.match({
    title: 'The five essentials', intro: 'Match each problem to the essential that fixes it.', left: 'The problem', right: 'The essential', take: 5,
    pairs: [
      ['The front edge of the sail is flapping', 'Sail setting: pull the sail in until the flutter stops', 'Let out until it just flutters, then in just enough to stop it.'],
      ['The boat is heeling right over and trying to turn into the wind', 'Balance: get your weight out to keep it upright', 'Heeling away from the wind makes the boat luff up.'],
      ['The bow is digging in while you sail downwind', 'Trim: move your weight back', 'Forward helps upwind, back helps downwind.'],
      ['You\u2019re sliding sideways while sailing towards the wind', 'Centreboard: put it down', 'The board grips the water and stops the sideways slide.'],
      ['You\u2019re sailing a long way round to the next buoy', 'Course made good: take the shortest or quickest way', 'Choose the best route to where you want to be.']
    ]
  }));

  SS.add('uk-sl-points', SS.quiz({
    title: 'Points of sail', intro: 'Imagine the wind coming from straight ahead. Pick the best answer each time.', take: 5,
    qs: [
      { q: 'Can you sail straight into the wind?', a: ['No, that\u2019s the no-go zone', 'Yes, if the sail is tight', 'Yes, with the centreboard up'], why: 'About 40 degrees off the wind is about as close as you can get.' },
      { q: 'How do you get to a buoy that\u2019s directly upwind?', a: ['Zigzag, tacking through the wind each time', 'Sail straight at it', 'Gybe all the way'], why: 'That zigzag is called beating to windward.' },
      { q: 'Which is the fastest and easiest point of sail?', a: ['Beam reach, with the wind on the side', 'Run, with the wind behind', 'Close hauled'], why: 'The RYA calls the beam reach the fastest and easiest.' },
      { q: 'You bear away from close hauled to a broad reach. What do you do with the sails?', a: ['Ease them out', 'Pull them in tighter', 'Leave them'], why: 'Turning away from the wind, you ease the sheets.' },
      { q: 'Why is a dead run tricky?', a: ['It can be unstable and hard to steer', 'It\u2019s too slow', 'It\u2019s in the no-go zone'], why: 'That\u2019s why sailors often use a training run, with the wind slightly to one side.' }
    ]
  }));

  SS.add('uk-sl-words', SS.match({
    title: 'Speak sailor', intro: 'Match each word to its meaning.', left: 'Word', right: 'Meaning', take: 5,
    pairs: [
      ['Windward', 'The side nearer the wind', 'Wind-ward: towards the wind.'],
      ['Leeward', 'The side further from the wind', 'The sheltered side, away from the wind.'],
      ['Bear away', 'Turn away from the wind', 'And ease the sails out.'],
      ['Tack', 'Turn the bow through the wind', 'Used to zigzag upwind.'],
      ['Gybe', 'Turn the stern through the wind', 'The boom swings across. Call it first.'],
      ['Starboard tack', 'Wind coming over the right-hand side', 'Starboard tack boats have right of way over port tack.']
    ]
  }));

  SS.add('uk-sl-rules', SS.quiz({
    title: 'Who keeps clear?', intro: 'Two boats are getting close. Who must keep out of the way?', take: 6,
    qs: [
      { q: 'You\u2019re on port tack. Another dinghy is on starboard tack. Who keeps clear?', a: ['You, on port tack', 'The starboard tack boat', 'Whoever is bigger'], why: 'Rule 12: the boat with the wind on its port side keeps out of the way.' },
      { q: 'Two dinghies on the same tack. You\u2019re to windward. Who keeps clear?', a: ['You, the windward boat', 'The leeward boat', 'Neither'], why: 'Rule 12: the windward boat keeps clear of the leeward one.' },
      { q: 'You\u2019re catching up a slower dinghy from behind.', a: ['You keep clear until well past', 'The slower boat moves over', 'Whoever is on starboard tack'], why: 'Rule 13: the overtaking boat keeps clear, whatever the tacks.' },
      { q: 'A motor boat is crossing your path while you sail.', a: ['Usually the motor boat keeps clear of you', 'You must always keep clear', 'Both stop'], why: 'Rule 18: power gives way to sail, except in special cases like overtaking.' },
      { q: 'A big ship is in a narrow channel that it can\u2019t leave.', a: ['You keep out of its way', 'It gives way, because you\u2019re sailing', 'Sound your horn and hold course'], why: 'Small boats mustn\u2019t get in the way of a vessel that can only use the channel.' },
      { q: 'You\u2019re the stand-on boat, but the other boat isn\u2019t turning.', a: ['Act yourself to avoid the collision', 'Hold course: it\u2019s their job', 'Speed up'], why: 'Rule 17: the stand-on boat must act if the give-way boat alone can\u2019t prevent a collision.' }
    ]
  }));

  SS.add('uk-sl-chart', SS.sort({
    title: 'Read the weather', intro: 'You\u2019re checking the forecast and chart before sailing. Does each sign mean go and enjoy it, or think again?', take: 7,
    bins: [{ id: 'go', label: 'Likely a good day', hint: 'Check with your instructor' }, { id: 'think', label: 'Think again', hint: 'Talk to your instructor' }],
    cards: [
      { t: 'Isobars packed tightly together over your area', bin: 'think', why: 'Close isobars mean strong winds.' },
      { t: 'Isobars spread far apart over your area', bin: 'go', why: 'Wide spacing means lighter winds.' },
      { t: 'A blue line with triangles heading your way', bin: 'think', why: 'A cold front usually brings cloud, rain and a change in the wind.' },
      { t: 'Forecast: force 3, gentle breeze', bin: 'go', why: '7 to 10 knots. A good wind for learning.' },
      { t: 'Forecast: force 7, near gale', bin: 'think', why: '28 to 33 knots, rough to very rough sea. Not for training dinghies.' },
      { t: 'Forecast: force 2 now, rising to force 6 this afternoon', bin: 'think', why: 'Plan for the strongest wind you\u2019ll meet, not the wind at the start.' }
    ]
  }));
})();
