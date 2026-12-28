/* Activities for the Beavers Animal Friend guide (UK, ages 6 to 8). Picture first, few words. Needs from PDSA's five welfare needs. */
(function () {
  "use strict";
  SS.add('uk-bv-anim-needs', SS.sort({
    title: 'What does a pet need?', intro: 'Tap where each card goes. Does a pet need it, or not?',
    bins: [{ id: 'need', label: '✅ A pet needs this' }, { id: 'no', label: '❌ Not good for a pet' }],
    cards: [
      { t: '<span class="pic">💧</span>Clean water', bin: 'need', why: 'Pets need clean, fresh water every day.' },
      { t: '<span class="pic">🥣</span>The right food', bin: 'need', why: 'Each kind of animal needs its own kind of food.' },
      { t: '<span class="pic">🏠</span>A safe home', bin: 'need', why: 'A pet needs a home with places to rest and hide.' },
      { t: '<span class="pic">🎾</span>Time to play', bin: 'need', why: 'Animals need to play and act like their kind of animal.' },
      { t: '<span class="pic">🩺</span>A vet when poorly', bin: 'need', why: 'A vet helps a pet that is ill or hurt.' },
      { t: '<span class="pic">🍫</span>Chocolate treats', bin: 'no', why: 'Human sweets aren\u2019t the right food for pets.' },
      { t: '<span class="pic">📦</span>A tiny box all day', bin: 'no', why: 'Pets need space to move about and explore.' },
      { t: '<span class="pic">📢</span>Loud noise all day', bin: 'no', why: 'Pets need quiet places to rest.' }
    ]
  }));

  SS.add('uk-bv-anim-food', SS.match({
    title: 'Who eats what?', intro: 'Tap an animal, then tap the food it eats.', left: 'Animal', right: 'Food',
    pairs: [
      ['<span class="pic">🐰</span>Rabbit', '🌿 Hay and greens', 'Rabbits eat lots of hay and some fresh greens.'],
      ['<span class="pic">🐟</span>Goldfish', '🫙 Fish flakes', 'Pet fish eat special fish food.'],
      ['<span class="pic">🐦</span>Garden bird', '🌻 Seeds', 'Many garden birds eat seeds.'],
      ['<span class="pic">🐱</span>Cat', '🥫 Cat food', 'Cats need food made for cats.']
    ]
  }));

  SS.add('uk-bv-anim-jobs', SS.quiz({
    title: 'Good animal helper', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">💧</span>The water bowl is empty', a: ['Fill it with clean water', 'Leave it'], why: 'Pets need water all the time.' },
      { q: '<span class="pic">🐶</span>You want to stroke a dog', a: ['Ask a grown-up first', 'Just grab it'], why: 'Ask first, so you and the animal stay safe.' },
      { q: '<span class="pic">🧼</span>You stroked the rabbit', a: ['Wash your hands', 'Eat a snack straight away'], why: 'Wash your hands after touching animals.' },
      { q: '<span class="pic">😴</span>The cat is asleep', a: ['Let it rest', 'Wake it up to play'], why: 'Animals need rest in a quiet place.' }
    ]
  }));
})();
