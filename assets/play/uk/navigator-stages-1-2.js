/* Activities for Navigator stages 1 and 2 (UK, ages 4 to 10). Picture first. Compass and grid facts from Ordnance Survey. */
(function () {
  "use strict";
  SS.add('uk-st-nav-key', SS.match({
    title: 'What does the symbol mean?', intro: 'Tap a picture, then tap what it means on a park map.', left: 'Symbol', right: 'Place',
    pairs: [
      ['<span class="pic">🚻</span>', 'Toilets', 'This symbol shows the toilets.'],
      ['<span class="pic">🅿️</span>', 'Car park', 'P is for parking.'],
      ['<span class="pic">⛺</span>', 'Campsite', 'A little tent shows a campsite.'],
      ['<span class="pic">ℹ️</span>', 'Information', 'Go here to ask for help.'],
      ['<span class="pic">🌲</span>', 'Trees', 'Trees show a wood.']
    ]
  }));

  SS.add('uk-st-nav-points', SS.sequence({
    title: 'Round the compass', intro: 'Start at north. Put the points in order, going round like a clock.',
    steps: [
      { t: '⬆️ North', why: 'North is at the top.' },
      { t: '➡️ East', why: 'East is to the right of north.' },
      { t: '⬇️ South', why: 'South is opposite north.' },
      { t: '⬅️ West', why: 'West is opposite east. "Naughty Elephants Squirt Water."' }
    ]
  }));

  SS.add('uk-st-nav-kit', SS.sort({
    title: 'Pack for a walk', intro: 'Tap Bring it or Leave it at home.',
    bins: [{ id: 'bring', label: '🎒 Bring it' }, { id: 'home', label: '🏠 Leave at home' }],
    cards: [
      { t: '<span class="pic">🧥</span>Rain jacket', bin: 'bring', why: 'In case it rains.' },
      { t: '<span class="pic">💧</span>Water bottle', bin: 'bring', why: 'Walking makes you thirsty.' },
      { t: '<span class="pic">🍎</span>Snack', bin: 'bring', why: 'Food gives you energy.' },
      { t: '<span class="pic">👟</span>Strong shoes', bin: 'bring', why: 'Walking boots or strong trainers are best.' },
      { t: '<span class="pic">🧴</span>Sun cream', bin: 'bring', why: 'For sunny days.' },
      { t: '<span class="pic">🩴</span>Flip-flops', bin: 'home', why: 'They slip and hurt your feet.' },
      { t: '<span class="pic">🧸</span>Big teddy', bin: 'home', why: 'Too heavy to carry far.' },
      { t: '<span class="pic">🎮</span>Games console', bin: 'home', why: 'You won\u2019t need it on a walk.' }
    ]
  }));

  SS.add('uk-st-nav-grid', SS.quiz({
    title: 'Grid square game', intro: 'Along the corridor, then up the stairs.',
    qs: [
      { q: '<span class="pic">🗺️</span>Which corner of the square do you use?', a: ['Bottom left', 'Top right'], why: 'Grid references use the bottom left corner.' },
      { q: '<span class="pic">➡️</span>Which number comes first?', a: ['The one along the bottom', 'The one up the side'], why: 'Along the corridor first, then up the stairs.' },
      { q: '<span class="pic">🔢</span>The square is 62 along and 33 up. What is it?', a: ['6233', '3362'], why: 'Along (62), then up (33): 6233.' },
      { q: '<span class="pic">🔢</span>Grid reference 1945. How far along?', a: ['19', '45'], why: 'The first two numbers go along.' }
    ]
  }));

  SS.add('uk-st-nav-signs', SS.match({
    title: 'Road sign shapes', intro: 'Tap a shape, then what it tells you.', left: 'Sign', right: 'Means',
    pairs: [
      ['<span class="pic">🔴</span>Circle', 'An order: you must or must not', 'Circles give orders.'],
      ['<span class="pic">🔺</span>Triangle', 'A warning: take care', 'Triangles warn of danger.'],
      ['<span class="pic">🟩</span>Green rectangle', 'Directions', 'Green and white signs mostly give directions.'],
      ['<span class="pic">🟫</span>Brown rectangle', 'Places to visit', 'Brown signs are for tourist places.']
    ]
  }));

  SS.add('uk-st-nav-eight', SS.quiz({
    title: 'Eight points', intro: 'Which point is in between?',
    qs: [
      { q: '<span class="pic">↗️</span>Between north and east', a: ['North-east', 'South-west'], why: 'North-east (NE) is between N and E.' },
      { q: '<span class="pic">↘️</span>Between south and east', a: ['South-east', 'North-west'], why: 'South-east (SE).' },
      { q: '<span class="pic">↙️</span>Between south and west', a: ['South-west', 'North-east'], why: 'South-west (SW).' },
      { q: '<span class="pic">↖️</span>Between north and west', a: ['North-west', 'South-east'], why: 'North-west (NW).' },
      { q: '<span class="pic">🧭</span>What is opposite north-east?', a: ['South-west', 'North-west'], why: 'Opposite points swap both halves.' }
    ]
  }));
})();
