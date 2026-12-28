/* Activities for the Squirrels Explore Outdoors guide (UK, ages 4 to 6). Sun safety from the NHS; outdoor manners from the Countryside Code. */
(function () {
  "use strict";
  SS.add('uk-sq-out-wear', SS.match({
    title: 'Dress for the weather', intro: 'Tap the weather, then tap what to wear.', left: 'Weather', right: 'Wear',
    pairs: [
      ['<span class="pic">🌧️</span>Rain', 'Waterproof coat', 'A waterproof coat keeps you dry.'],
      ['<span class="pic">☀️</span>Hot sun', 'Sun hat and sun cream', 'The NHS says cover up and use sun cream in strong sun.'],
      ['<span class="pic">❄️</span>Cold', 'Woolly hat and gloves', 'Hats and gloves keep you warm.'],
      ['<span class="pic">🌱</span>Muddy ground', 'Wellies', 'Wellies keep your feet dry in mud.']
    ]
  }));

  SS.add('uk-sq-out-pack', SS.sort({
    title: 'Pack your bag', intro: 'What goes in your bag for a trip outdoors?',
    bins: [{ id: 'yes', label: '🎒 Pack it' }, { id: 'no', label: '🏠 Leave at home' }],
    cards: [
      { t: '<span class="pic">💧</span>Water bottle', bin: 'yes', why: 'Exploring makes you thirsty.' },
      { t: '<span class="pic">🍎</span>Snack', bin: 'yes', why: 'A snack gives you energy.' },
      { t: '<span class="pic">🧥</span>Spare jumper', bin: 'yes', why: 'The weather can change.' },
      { t: '<span class="pic">🧭</span>Compass', bin: 'yes', why: 'A compass shows you which way is north.' },
      { t: '<span class="pic">📺</span>Television', bin: 'no', why: 'Far too big. Look at the world instead!' },
      { t: '<span class="pic">🛏️</span>Your bed', bin: 'no', why: 'You\u2019ll be home before bedtime.' },
      { t: '<span class="pic">🧸</span>Every toy you own', bin: 'no', why: 'Your bag would be too heavy.' }
    ]
  }));

  SS.add('uk-sq-out-code', SS.quiz({
    title: 'Be a good explorer', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">🚪</span>You go through a field gate', a: ['Leave it how you found it', 'Leave it wide open'], why: 'Gates can keep animals safe in their field.' },
      { q: '<span class="pic">🍌</span>You finish your snack', a: ['Take the rubbish home', 'Drop it on the ground'], why: 'Take your rubbish home or put it in a bin.' },
      { q: '<span class="pic">🐑</span>You see sheep in a field', a: ['Give them lots of space', 'Run up to them'], why: 'Give animals space and don\u2019t feed them.' },
      { q: '<span class="pic">🌸</span>You see pretty flowers', a: ['Look, and leave them', 'Pick them all'], why: 'Leave plants as you find them.' }
    ]
  }));
})();
