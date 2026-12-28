/* Activities for the Cubs Water Activities guide (UK, ages 8 to 10 and a half). Safety from RLSS UK and the RNLI. Water skills are left to a qualified instructor. */
(function () {
  "use strict";
  SS.add('uk-cb-wtr-code', SS.sequence({
    title: 'The water safety code', intro: 'Put the five steps in order.',
    steps: [
      { t: '🤔 Stop and think', why: 'Look for dangers and read the signs first.' },
      { t: '🤝 Stay together', why: 'Go with others, and swim where there are lifeguards.' },
      { t: '📞 Call 999', why: 'Don\u2019t go in after someone. At the coast ask for the Coastguard.' },
      { t: '🛟 Float', why: 'If you fall in, float on your back and call for help.' },
      { t: '🎯 Throw', why: 'Throw something that floats to someone in trouble.' }
    ]
  }));

  SS.add('uk-cb-wtr-flags', SS.match({
    title: 'Beach flags', intro: 'Tap a flag, then tap what it means.', left: 'Flag', right: 'Meaning',
    pairs: [
      ['<span class="pic">🟥🟨</span>Red and yellow', 'Lifeguards are here. Swim between these', 'Red and yellow flags mark the safest place to swim and bodyboard.'],
      ['<span class="pic">🏁</span>Black and white squares', 'Surfboard zone. Don\u2019t swim here', 'This zone is for surfboards and other craft.'],
      ['<span class="pic">🟥</span>Red', 'Danger. Don\u2019t go in the water', 'A red flag means conditions are dangerous.'],
      ['<span class="pic">🧡</span>Orange windsock', 'No inflatables', 'Strong or offshore winds can blow inflatables out to sea.']
    ]
  }));

  SS.add('uk-cb-wtr-pick', SS.quiz({
    title: 'Safe in the water', intro: 'Pick the safe choice.',
    qs: [
      { q: '<span class="pic">📋</span>Who teaches you to snorkel or surf?', a: ['A qualified instructor', 'A friend who\u2019s tried it'], why: 'A qualified instructor teaches the skills and keeps you safe.' },
      { q: '<span class="pic">🆘</span>A friend is struggling in the water. What do you do?', a: ['Call for help and throw something that floats', 'Jump in after them'], why: 'Going in yourself can put you in danger too.' },
      { q: '<span class="pic">🥶</span>You fall in and the cold takes your breath away. What helps?', a: ['Float on your back and stay calm', 'Swim hard straight away'], why: 'Floating gives you time to catch your breath and call for help.' },
      { q: '<span class="pic">🦺</span>Your instructor gives you a buoyancy aid. What do you do?', a: ['Wear it and let them check it', 'Leave it on the beach'], why: 'Always wear the kit your instructor gives you.' }
    ]
  }));
})();
