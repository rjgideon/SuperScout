/* Activities for the Cubs Athletics guide (UK, ages 8 to 10 and a half). Warm-up from NHS inform, safety from Athletics Northern Ireland. */
(function () {
  "use strict";
  SS.add('uk-cb-ath-warm', SS.sort({
    title: 'Warm-up or cool-down?', intro: 'Tap when each one happens.',
    bins: [{ id: 'warm', label: '🔥 Warm-up (before)' }, { id: 'cool', label: '❄️ Cool-down (after)' }],
    cards: [
      { t: '<span class="pic">👟</span>Gentle jogging to start', bin: 'warm', why: 'Light activity gets your heart going before you run fast.' },
      { t: '<span class="pic">🔄</span>Arm circles and leg swings', bin: 'warm', why: 'Moving stretches get your muscles ready.' },
      { t: '<span class="pic">❤️</span>Getting your heart rate up', bin: 'warm', why: 'A warm-up sends more blood and oxygen to your muscles.' },
      { t: '<span class="pic">👣</span>Slowing down to a walk', bin: 'cool', why: 'A cool-down slows you down bit by bit.' },
      { t: '<span class="pic">⏱️</span>Holding a gentle stretch for 10 to 15 seconds', bin: 'cool', why: 'NHS inform suggests gentle stretches like this after exercise.' },
      { t: '<span class="pic">😮‍💨</span>Letting your breathing settle', bin: 'cool', why: 'Cooling down helps your body come back to rest.' }
    ]
  }));

  SS.add('uk-cb-ath-safe', SS.quiz({
    title: 'Safe or not?', intro: 'Pick the safe choice.',
    qs: [
      { q: '<span class="pic">👟</span>What goes on your feet?', a: ['Sports shoes', 'Flip-flops'], why: 'Proper shoes help you run and jump safely.' },
      { q: '<span class="pic">💍</span>You\u2019re wearing a bracelet', a: ['Take it off or cover it', 'Leave it dangling'], why: 'Jewellery can catch and hurt you.' },
      { q: '<span class="pic">🎾</span>Your ball landed in the throwing area', a: ['Wait until the leader says it\u2019s safe', 'Run in to get it'], why: 'Never cross the throwing area while others are throwing.' },
      { q: '<span class="pic">🥎</span>Before you throw', a: ['Check nobody is in the way', 'Just throw'], why: 'Check the area is clear before every throw.' }
    ]
  }));

  SS.add('uk-cb-ath-events', SS.match({
    title: 'Which event?', intro: 'Tap an event, then tap what you do.', left: 'Event', right: 'What you do',
    pairs: [
      ['<span class="pic">↔️</span>Shuttle run', 'Run 10 m and back again, six lengths in all', 'Six lots of 10 metres, turning at each end.'],
      ['<span class="pic">🪢</span>Skipping race', 'Skip with a rope for 50 m', 'Keep the rope turning as you go forward.'],
      ['<span class="pic">🥄</span>Egg and spoon', 'Carry an egg on a spoon for 25 m', 'Go steady so it doesn\u2019t fall.'],
      ['<span class="pic">🛍️</span>Sack race', 'Jump along in a sack for 25 m', 'Hold the sack up and hop.'],
      ['<span class="pic">🏟️</span>400 m run', 'Run 400 m at a steady pace', 'It\u2019s much longer than a sprint, so don\u2019t start too fast.']
    ]
  }));
})();
