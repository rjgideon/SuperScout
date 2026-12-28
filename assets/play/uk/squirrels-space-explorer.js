/* Activities for the Squirrels Space Explorer guide (UK, ages 4 to 6). Picture first, few words.
   Planets from NASA and Royal Museums Greenwich, Moon phases and craters from NASA, astronaut life from RMG and ESA Kids. */
(function () {
  "use strict";
  SS.add('uk-sq-space-planets', SS.sort({
    title: 'Rocky or giant?', intro: 'Tap the kind of planet.',
    bins: [{ id: 'rock', label: '🪨 Rocky planet' }, { id: 'giant', label: '🎈 Giant planet' }],
    cards: [
      { t: '<span class="pic">🌍</span>Earth', bin: 'rock', why: 'Earth is rocky. We live on it.' },
      { t: '<span class="pic">🔴</span>Mars', bin: 'rock', why: 'Mars is a rocky planet.' },
      { t: '<span class="pic">⚫</span>Mercury', bin: 'rock', why: 'Mercury is rocky and closest to the Sun.' },
      { t: '<span class="pic">🟡</span>Venus', bin: 'rock', why: 'Venus is a rocky planet.' },
      { t: '<span class="pic">🟠</span>Jupiter', bin: 'giant', why: 'Jupiter is a gas giant, the biggest planet.' },
      { t: '<span class="pic">🪐</span>Saturn', bin: 'giant', why: 'Saturn is a gas giant too.' },
      { t: '<span class="pic">🔵</span>Neptune', bin: 'giant', why: 'Neptune is an ice giant. It is the planet furthest from the Sun.' }
    ]
  }));

  SS.add('uk-sq-space-moon', SS.sequence({
    title: 'The Moon grows', intro: 'Put the Moon shapes in order, from new Moon to full Moon.',
    steps: [
      { t: '🌑 New Moon', why: 'We can hardly see it.' },
      { t: '🌒 Thin crescent', why: 'A thin bright slice appears.' },
      { t: '🌓 Half Moon', why: 'Half of it looks bright.' },
      { t: '🌔 Nearly full', why: 'Most of it looks bright.' },
      { t: '🌕 Full Moon', why: 'All of the side we see is lit by the Sun.' }
    ]
  }));

  SS.add('uk-sq-space-astro', SS.quiz({
    title: 'Life in space', intro: 'How do astronauts do it?',
    qs: [
      { q: '<span class="pic">🥤</span>How do astronauts drink?', a: ['From a bag with a straw', 'From an open cup'], why: 'Water would float away from a cup.' },
      { q: '<span class="pic">🛏️</span>How do they sleep?', a: ['In a sleeping bag tied to the wall', 'In a bunk bed'], why: 'Tying it down stops them floating about.' },
      { q: '<span class="pic">🌙</span>Does the Moon make its own light?', a: ['No, the Sun lights it', 'Yes'], why: 'Moonlight is sunlight bouncing off the Moon.' },
      { q: '<span class="pic">☄️</span>What made the Moon\u2019s craters?', a: ['Space rocks crashing into it', 'Giant footprints'], why: 'Rocks from space hit the Moon and left holes.' }
    ]
  }));
})();
