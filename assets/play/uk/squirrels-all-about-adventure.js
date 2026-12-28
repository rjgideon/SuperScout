/* Activities for the Squirrels All About Adventure challenge award (UK, ages 4 to 6). Planning and choosing, picture first. */
(function () {
  "use strict";
  SS.add('uk-sq-adv-pack', SS.sort({
    title: 'Pack for a rainy walk', intro: 'It is a rainy day. Tap if you would pack it or leave it at home.',
    bins: [{ id: 'pack', label: '🎒 Pack it' }, { id: 'home', label: '🏠 Leave it at home' }],
    cards: [
      { t: '<span class="pic">🧥</span>Raincoat', bin: 'pack', why: 'A raincoat keeps you dry.' },
      { t: '<span class="pic">🥾</span>Boots', bin: 'pack', why: 'Boots are good for wet, muddy paths.' },
      { t: '<span class="pic">💧</span>Water bottle', bin: 'pack', why: 'You get thirsty when you walk.' },
      { t: '<span class="pic">🍎</span>Snack', bin: 'pack', why: 'Don\u2019t forget the snacks!' },
      { t: '<span class="pic">🧤</span>Gloves', bin: 'pack', why: 'Gloves keep your hands warm.' },
      { t: '<span class="pic">📺</span>Television', bin: 'home', why: 'Far too big. Look at the world outside instead.' },
      { t: '<span class="pic">🩴</span>Flip-flops', bin: 'home', why: 'Flip-flops get wet and slippy on a muddy walk.' },
      { t: '<span class="pic">🧸</span>Big teddy', bin: 'home', why: 'Your teddy can wait at home, safe and dry.' }
    ]
  }));

  SS.add('uk-sq-adv-outside', SS.match({
    title: 'What do you need?', intro: 'Tap an activity, then tap the thing that helps.', left: 'Activity', right: 'You need',
    pairs: [
      ['<span class="pic">⭐</span>Stargazing', '🌙 A dark, clear night', 'Stars are easiest to see when it is dark and the sky is clear.'],
      ['<span class="pic">🐛</span>Bug hunt', '🔍 A magnifying glass', 'It helps you see tiny bugs up close.'],
      ['<span class="pic">🐸</span>Pond dipping', '🥅 A net and a grown-up', 'Dip a net, and keep a grown-up right beside you.'],
      ['<span class="pic">⛺</span>Put up a tent', '🌱 Flat ground', 'Tents go on flat ground, never on stones or gravel.'],
      ['<span class="pic">☁️</span>Cloud watching', '🌤️ A sky with clouds', 'Lie back and look for shapes in the clouds.']
    ]
  }));

  SS.add('uk-sq-adv-plan', SS.sequence({
    title: 'Our adventure', intro: 'Put the adventure in order.',
    steps: [
      { t: '🗺️ Choose an adventure', why: 'First decide what to do.' },
      { t: '🎒 Pack your bag', why: 'Then get ready with the right things.' },
      { t: '🥾 Go on the adventure', why: 'Now the fun part!' },
      { t: '🔥 Sit round the campfire', why: 'Real or pretend, it is time to rest together.' },
      { t: '💬 Share your best bit', why: 'Talk about what you did and what you liked.' }
    ]
  }));
})();
