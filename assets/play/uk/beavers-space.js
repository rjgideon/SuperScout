/* Activities for the Beavers Space guide (UK, ages 6 to 8). Earth from the Natural History Museum; ISS life from ESA; rockets from NASA and ESA; planets from NASA Space Place. */
(function () {
  "use strict";
  SS.add('uk-bv-space-planets', SS.sequence({
    title: 'Planets near the Sun', intro: 'Put the six planets nearest the Sun in order, nearest first. Uranus and Neptune come after them.',
    steps: [
      { t: '<span class="pic">🪨</span>Mercury', why: 'Mercury is closest to the Sun.' },
      { t: '<span class="pic">🔥</span>Venus', why: 'Venus is the hottest planet.' },
      { t: '<span class="pic">🌍</span>Earth', why: 'Our home is third from the Sun.' },
      { t: '<span class="pic">🔴</span>Mars', why: 'Mars is fourth.' },
      { t: '<span class="pic">🟠</span>Jupiter', why: 'Jupiter is the biggest planet.' },
      { t: '<span class="pic">🪐</span>Saturn', why: 'Saturn has thousands of thin rings.' }
    ]
  }));

  SS.add('uk-bv-space-iss', SS.match({
    title: 'Life on the space station', intro: 'Tap a job, then tap how astronauts do it.', left: 'Job', right: 'In space',
    pairs: [
      ['<span class="pic">🛏️</span>Sleep', 'In a sleeping bag on the wall', 'The bags are fixed to the wall so they don\u2019t float away.'],
      ['<span class="pic">🧃</span>Drink', 'From a bag with a straw', 'Drinks and soup come in plastic bags.'],
      ['<span class="pic">🧽</span>Wash', 'With a wet towel', 'There is no shower on the space station.'],
      ['<span class="pic">🚲</span>Exercise', 'Strapped to a bike or running machine', 'Exercise keeps muscles strong.'],
      ['<span class="pic">🌅</span>See sunrise', 'About 15 times a day', 'The station goes round Earth very fast.']
    ]
  }));

  SS.add('uk-bv-space-rocket', SS.quiz({
    title: 'Rocket quiz', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">🚀</span>How does a rocket go up?', a: ['Hot gas pushes out the back', 'It flaps wings'], why: 'Pushing gas down pushes the rocket up.' },
      { q: '<span class="pic">🌕</span>Which rocket took people to land on the Moon?', a: ['Saturn V', 'A firework'], why: 'Saturn V launched the first Moon landing in 1969.' },
      { q: '<span class="pic">🛰️</span>What was Sputnik 1, launched in 1957?', a: ['The first satellite', 'A space station'], why: 'A rocket carried it, the world\u2019s first satellite.' },
      { q: '<span class="pic">🗺️</span>Ariane rockets come from…', a: ['Europe', 'The Moon'], why: 'Europe has built Ariane rockets since 1979.' }
    ]
  }));

  SS.add('uk-bv-space-earth', SS.sort({
    title: 'Is it true about Earth?', intro: 'Tap true or not true.',
    bins: [{ id: 'yes', label: '✅ True' }, { id: 'no', label: '❌ Not true' }],
    cards: [
      { t: '<span class="pic">🌊</span>Lots of Earth is water', bin: 'yes', why: 'About 70 out of 100 parts of the surface is water.' },
      { t: '<span class="pic">🌱</span>Things live on Earth', bin: 'yes', why: 'Earth is the only place we know of with life.' },
      { t: '<span class="pic">🛡️</span>The air protects us', bin: 'yes', why: 'It shields us from harmful rays from the Sun.' },
      { t: '<span class="pic">📅</span>Going round the Sun takes a year', bin: 'yes', why: 'One trip round the Sun is one year.' },
      { t: '<span class="pic">🧀</span>The Moon is made of cheese', bin: 'no', why: 'Not cheese! The Moon is a moon that goes round Earth.' },
      { t: '<span class="pic">☀️</span>The Sun goes round Earth', bin: 'no', why: 'Earth goes round the Sun.' }
    ]
  }));
})();
