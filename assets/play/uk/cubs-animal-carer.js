/* Activities for the Cubs Animal Carer guide (UK, ages 8 to 10 and a half). Welfare needs from PDSA, hedgehog food and hedges from the Woodland Trust, litter from the RSPCA. */
(function () {
  "use strict";
  SS.add('uk-cb-anim-needs', SS.match({
    title: 'What does a pet need?', intro: 'Tap a need, then tap the care that meets it.', left: 'Need', right: 'Care',
    pairs: [
      ['<span class="pic">🥣</span>Diet', 'The right food and clean water', 'PDSA says clean water should always be there.'],
      ['<span class="pic">🏠</span>Home', 'A cosy place to rest and hide', 'Pets need room to move and somewhere to hide.'],
      ['<span class="pic">🎾</span>Behaviour', 'Time to play, run, dig or climb', 'Animals need to act the way their kind does.'],
      ['<span class="pic">🐇</span>Company', 'Living with, or apart from, other animals', 'Some animals need a friend. Some like to live alone.'],
      ['<span class="pic">🩺</span>Health', 'A trip to the vet when ill or hurt', 'Pets should be kept safe from pain and treated when ill.']
    ]
  }));

  SS.add('uk-cb-anim-food', SS.quiz({
    title: 'Good care or not?', intro: 'Pick the best thing to do.',
    qs: [
      { q: '<span class="pic">🧼</span>You just cleaned the hamster cage', a: ['Wash my hands with soap', 'Go straight to eat a snack'], why: 'The NHS says wash your hands after touching animals or their cages.' },
      { q: '<span class="pic">💧</span>The water bowl is empty', a: ['Fill it with clean water now', 'Wait until tomorrow'], why: 'Pets need clean water all the time.' },
      { q: '<span class="pic">🤒</span>Your pet won\u2019t eat and seems ill', a: ['Tell a grown-up, who may call the vet', 'Ignore it'], why: 'A vet can help an ill or hurt animal.' },
      { q: '<span class="pic">🦔</span>A hedgehog visits the garden', a: ['Put out water in a shallow dish', 'Put out a bowl of milk'], why: 'The Woodland Trust says milk can make hedgehogs ill. Water is best.' }
    ]
  }));

  SS.add('uk-cb-anim-help', SS.sort({
    title: 'Helps wildlife or harms it?', intro: 'Tap where each card goes.',
    bins: [{ id: 'help', label: '💚 Helps wildlife' }, { id: 'harm', label: '⚠️ Harms wildlife' }],
    cards: [
      { t: '<span class="pic">🌳</span>Planting a hedge', bin: 'help', why: 'Hedges give food and shelter, and paths for animals to travel.' },
      { t: '<span class="pic">🚮</span>Taking litter home or to a bin', bin: 'help', why: 'The RSPCA asks us to keep our litter until we can bin it.' },
      { t: '<span class="pic">🚯</span>Dropping litter', bin: 'harm', why: 'Animals can get tangled in litter or eat it.' },
      { t: '<span class="pic">🎣</span>Leaving fishing line behind', bin: 'harm', why: 'Birds and mammals get tangled in old hooks and line.' },
      { t: '<span class="pic">🐦</span>Bird food in a cold winter', bin: 'help', why: 'Food is hard for birds to find in winter.' },
      { t: '<span class="pic">🥫</span>Leaving tins and cans in the park', bin: 'harm', why: 'The RSPCA says hedgehogs and foxes get hurt by tins and cans.' },
      { t: '<span class="pic">🪺</span>Stomping round nests in spring', bin: 'harm', why: 'Take care near wild places, most of all in nesting season.' }
    ]
  }));
})();
