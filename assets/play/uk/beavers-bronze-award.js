/* Activities for the Beavers Chief Scout's Bronze Award guide (UK, ages 6 to 8). Picture first, few words. From the official award page. */
(function () {
  "use strict";
  SS.add('uk-bv-bronze-which', SS.sort({
    title: 'Challenge award or badge?', intro: 'Tap where each one goes.',
    bins: [{ id: 'ch', label: '🏅 Challenge award (do all 6)' }, { id: 'bd', label: '🎖️ Badge (pick any 4)' }],
    cards: [
      { t: '<span class="pic">🌍</span>My World', bin: 'ch', why: 'My World is one of the six challenge awards.' },
      { t: '<span class="pic">🛠️</span>My Skills', bin: 'ch', why: 'My Skills is a challenge award.' },
      { t: '<span class="pic">🌳</span>My Outdoors', bin: 'ch', why: 'My Outdoors is a challenge award.' },
      { t: '<span class="pic">🧭</span>My Adventure', bin: 'ch', why: 'My Adventure is a challenge award.' },
      { t: '<span class="pic">🤝</span>Teamwork', bin: 'ch', why: 'Teamwork is a challenge award.' },
      { t: '<span class="pic">⭐</span>Personal', bin: 'ch', why: 'Personal is a challenge award.' },
      { t: '<span class="pic">🍳</span>Cook', bin: 'bd', why: 'Cook is an activity badge. You can choose it.' },
      { t: '<span class="pic">🚀</span>Space', bin: 'bd', why: 'Space is an activity badge. You can choose it.' },
      { t: '<span class="pic">🚲</span>Cyclist', bin: 'bd', why: 'Cyclist is an activity badge. You can choose it.' }
    ]
  }));

  SS.add('uk-bv-bronze-count', SS.quiz({
    title: 'How many?', intro: 'Pick the right number.',
    qs: [
      { q: '<span class="pic">🏅</span>How many challenge awards?', a: ['All 6', '3', '1'], why: 'You need all six Beaver challenge awards.' },
      { q: '<span class="pic">🎖️</span>How many badges you choose?', a: ['4', '10', '1'], why: 'Any four activity or staged activity badges.' },
      { q: '<span class="pic">🤔</span>Who picks the badges?', a: ['You', 'Nobody'], why: 'You choose the four badges you want to do.' },
      { q: '<span class="pic">🐻</span>Moved up to Cubs before you finished?', a: ['Finish in your first Cub term', 'Start all over'], why: 'You can finish in your first term at Cubs.' }
    ]
  }));

  SS.add('uk-bv-bronze-plan', SS.sequence({
    title: 'My Bronze plan', intro: 'Put the steps in order.',
    steps: [
      { t: '📋 See what I have done', why: 'Start by finding out what is already finished.' },
      { t: '🤔 Pick what to do next', why: 'Choose one challenge award or badge.' },
      { t: '🙌 Do it with my Colony', why: 'Take part and try your best.' },
      { t: '✅ My leader says it is done', why: 'Leaders decide when a part is finished.' },
      { t: '🏅 Get the Bronze Award', why: 'When everything is done, you earn it!' }
    ]
  }));
})();
