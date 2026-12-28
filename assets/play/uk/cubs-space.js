/* Activities for the Cubs Space guide (UK, ages 8 to 10 and a half). Facts from Royal Museums Greenwich, Oak National Academy, The Schools' Observatory and the Natural History Museum. */
(function () {
  "use strict";
  SS.add('uk-cb-spc-earth', SS.quiz({
    title: 'Earth, Sun and Moon', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">🌍</span>Why do we have day and night?', a: ['The Earth spins round', 'The Sun switches off', 'The Moon covers the Sun'], why: 'The side facing the Sun has day. The side facing away has night.' },
      { q: '<span class="pic">🕛</span>How long does one spin of the Earth take?', a: ['24 hours', 'One week', 'One year'], why: 'One spin is one day: 24 hours.' },
      { q: '<span class="pic">☀️</span>How long does the Earth take to go round the Sun?', a: ['One year', 'One day', 'One month'], why: 'One trip round the Sun is a year.' },
      { q: '<span class="pic">🌑</span>What happens in a solar eclipse?', a: ['The Moon passes between the Sun and Earth', 'The Earth stops spinning'], why: 'The Moon\u2019s shadow falls on part of the Earth.' },
      { q: '<span class="pic">🕶️</span>Can you look at an eclipse with just your eyes?', a: ['No, use proper eclipse glasses', 'Yes, it\u2019s fine'], why: 'Never look straight at the Sun without proper filters.' }
    ]
  }));

  SS.add('uk-cb-spc-sats', SS.match({
    title: 'What do satellites do?', intro: 'Tap a job, then tap what it helps with.', left: 'Satellite job', right: 'Helps with',
    pairs: [
      ['<span class="pic">🌦️</span>Watch the clouds', 'Weather forecasts', 'Forecasts use data from weather satellites.'],
      ['<span class="pic">🧊</span>Measure sea ice and snow', 'Seeing how the planet changes', 'Satellites track snow, sea ice and plants over time.'],
      ['<span class="pic">📡</span>Bounce signals', 'Phones and TV', 'Signals go up to a satellite and back down far away.'],
      ['<span class="pic">🗺️</span>Send timing signals', 'Finding your way', 'Phones work out where they are using satellites.'],
      ['<span class="pic">🌡️</span>Measure the Earth\u2019s warmth', 'Studying the climate', 'They measure temperature and gases in the air.']
    ]
  }));

  SS.add('uk-cb-spc-rocks', SS.sort({
    title: 'Asteroid, comet or constellation?', intro: 'Sort each fact.',
    bins: [{ id: 'ast', label: '🪨 Asteroid' }, { id: 'com', label: '☄️ Comet' }, { id: 'con', label: '✨ Constellation' }],
    cards: [
      { t: '<span class="pic">🪨</span>A rocky body', bin: 'ast', why: 'Asteroids are rocky.' },
      { t: '<span class="pic">🔴</span>Most are between Mars and Jupiter', bin: 'ast', why: 'That\u2019s where most asteroids are.' },
      { t: '<span class="pic">🦖</span>One hit Earth 66 million years ago', bin: 'ast', why: 'An asteroid strike ended the age of the dinosaurs.' },
      { t: '<span class="pic">❄️</span>A giant dirty snowball', bin: 'com', why: 'Comets are made of ice and dust.' },
      { t: '<span class="pic">💨</span>Grows a tail near the Sun', bin: 'com', why: 'The ice melts and leaves a trail.' },
      { t: '<span class="pic">🏹</span>Orion, with his belt', bin: 'con', why: 'Orion is a pattern of stars.' },
      { t: '<span class="pic">🐻</span>The Great Bear', bin: 'con', why: 'The Plough is part of the Great Bear.' },
      { t: '<span class="pic">8️⃣</span>There are 88 official ones', bin: 'con', why: 'Astronomers agreed on 88.' }
    ]
  }));
})();
