/* Activities for the Beavers My Outdoors challenge award (UK, ages 6 to 8). Picture first, planning games. Cuts from the NHS. */
(function () {
  "use strict";
  SS.add('uk-bv-out-camp', SS.sort({
    title: 'Camp jobs', intro: 'Which of these are camp jobs on the list? You need to do two.',
    bins: [{ id: 'yes', label: '✅ On the list' }, { id: 'no', label: '❌ Not on the list' }],
    cards: [
      { t: '<span class="pic">⛺</span>Help put up a tent', bin: 'yes', why: 'Helping with the tent is one of the jobs.' },
      { t: '<span class="pic">🪵</span>Collect wood', bin: 'yes', why: 'Collecting wood and helping build a fire is a job.' },
      { t: '<span class="pic">🎵</span>Sing round the fire', bin: 'yes', why: 'Singing songs round a fire counts.' },
      { t: '<span class="pic">🍽️</span>Wash up after dinner', bin: 'yes', why: 'Washing up is a camp job.' },
      { t: '<span class="pic">🛏️</span>Set up your bed', bin: 'yes', why: 'Setting up your bed and sleeping bag counts.' },
      { t: '<span class="pic">📺</span>Watch television', bin: 'no', why: 'That is not one of the camp jobs.' },
      { t: '<span class="pic">🎮</span>Play a video game', bin: 'no', why: 'A wide game outdoors counts. A video game doesn\u2019t.' }
    ]
  }));

  SS.add('uk-bv-out-aid', SS.sequence({
    title: 'A small cut', intro: 'Put the steps in order.',
    steps: [
      { t: '📣 Tell an adult', why: 'Always tell an adult when someone is hurt.' },
      { t: '🧻 Press with a clean cloth', why: 'Gentle pressure helps stop the bleeding.' },
      { t: '💧 Rinse with clean water', why: 'Clean water washes dirt away.' },
      { t: '🩹 Cover with a plaster', why: 'A plaster keeps the cut clean.' }
    ]
  }));

  SS.add('uk-bv-out-wild', SS.match({
    title: 'Where do they live?', intro: 'Tap a creature, then tap where it might live.', left: 'Creature', right: 'Home',
    pairs: [
      ['<span class="pic">🐦</span>Bird', 'A nest in a tree or hedge', 'Many birds build nests in trees and hedges.'],
      ['<span class="pic">🐸</span>Frog', 'A pond', 'Frogs lay their eggs in ponds.'],
      ['<span class="pic">🐌</span>Snail', 'Under damp leaves', 'Snails like damp, shady places.'],
      ['<span class="pic">🐝</span>Bee', 'Near flowers', 'Bees visit flowers for food.'],
      ['<span class="pic">🐟</span>Fish', 'A river or lake', 'Fish live in water.']
    ]
  }));
})();
