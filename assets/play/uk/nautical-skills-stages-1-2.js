/* Activities for the Nautical Skills staged badge, stages 1 and 2 (UK, written for ages 4 to 10). Picture first. Sources: Paddle UK, RNLI, RYA, HM Coastguard. */
(function () {
  "use strict";
  SS.add('uk-st-naut-craft', SS.match({
    title: 'Which paddle or sail?', intro: 'Tap a boat, then tap what moves it.', left: 'Boat', right: 'What moves it',
    pairs: [
      ['<span class="pic">🛶</span>Canoe', 'Paddle with one blade', 'A canoe paddle has a blade at just one end.'],
      ['<span class="pic">🛶</span>Kayak', 'Paddle with two blades', 'A kayak paddle has a blade at each end.'],
      ['<span class="pic">⛵</span>Sailing dinghy', 'Wind in the sail', 'Sails turn wind into movement.'],
      ['<span class="pic">🚤</span>Motor boat', 'An engine', 'A motor boat has an engine, so nobody paddles.']
    ]
  }));

  SS.add('uk-st-naut-safety', SS.quiz({
    title: 'Safety kit', intro: 'What is it for?',
    qs: [
      { q: '<span class="pic">🦺</span>Buoyancy aid', a: ['Helps me float', 'Keeps me dry', 'Makes me go faster'], why: 'A buoyancy aid helps you float. Do it up so it fits snugly.' },
      { q: '<span class="pic">🛟</span>Lifebelt', a: ['Thrown to someone in the water', 'A seat in the boat'], why: 'A lifebelt floats. You hold on to it in the water.' },
      { q: '<span class="pic">🦺</span>Buoyancy aid with the zip open', a: ['Not safe. Do it up', 'Fine'], why: 'Undone, it can slip up or come off in the water.' },
      { q: '<span class="pic">🪢</span>Throw bag', a: ['A rope thrown to someone', 'A bag for snacks'], why: 'The thrower holds one end and throws the bag of rope.' }
    ]
  }));

  SS.add('uk-st-naut-overboard', SS.sequence({
    title: 'Someone falls in!', intro: 'Put the steps in order.',
    steps: [
      { t: '📣 Shout for help', why: 'Tell your instructor straight away.' },
      { t: '➡️ Point at them', why: 'Pointing helps everyone see where they are.' },
      { t: '🔍 Keep watching them', why: 'Don\u2019t look away, so nobody loses sight of them.' },
      { t: '🛟 The grown-up throws something that floats', why: 'Your instructor uses a throw bag or lifebelt. You never jump in.' }
    ]
  }));

  SS.add('uk-st-naut-clothes', SS.sort({
    title: 'Good for the water?', intro: 'Tap where each one goes.',
    bins: [{ id: 'yes', label: '👍 Good to wear' }, { id: 'no', label: '👎 Not good' }],
    cards: [
      { t: '<span class="pic">🦺</span>Buoyancy aid', bin: 'yes', why: 'You always wear one on the water.' },
      { t: '<span class="pic">👖</span>Jeans', bin: 'no', why: 'Jeans hold water, so they stay wet and cold.' },
      { t: '<span class="pic">👟</span>Old trainers', bin: 'yes', why: 'Old trainers or water shoes keep your feet safe.' },
      { t: '<span class="pic">🧢</span>Cap or hat', bin: 'yes', why: 'A cap in summer, a woolly hat when it\u2019s cool.' },
      { t: '<span class="pic">🧴</span>Sun cream', bin: 'yes', why: 'The sun is stronger on the water, whatever the weather.' },
      { t: '<span class="pic">🧥</span>Waterproof jacket', bin: 'yes', why: 'A hooded waterproof keeps wind and splashes off.' },
      { t: '<span class="pic">🤿</span>Wetsuit', bin: 'yes', why: 'A wetsuit keeps you warmer if you get wet.' }
    ]
  }));
})();
