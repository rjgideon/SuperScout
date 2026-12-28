/* Activities for the Cubs Gardener guide (UK, ages 8 to 10½). Seasons from the RHS and a School Food Matters calendar; tool safety from RHS School Gardening; minibeasts from Scouts and the RSPB. */
(function () {
  "use strict";
  SS.add('uk-cb-gard-season', SS.quiz({
    title: 'When does it grow?', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">🍅</span>Tomatoes can\u2019t take frost. Where do they start?', a: ['Indoors in spring', 'Outside in January'], why: 'Tender plants start under cover and go out when it\u2019s warmer.' },
      { q: '<span class="pic">🫘</span>When are runner beans picked?', a: ['August to October', 'December'], why: 'They\u2019re planted out in May and picked late summer to autumn.' },
      { q: '<span class="pic">🥕</span>Where are carrot seeds sown?', a: ['Straight into the ground', 'In a pot, then moved'], why: 'Carrots go straight where they will grow.' },
      { q: '<span class="pic">☀️</span>Why is spring a good time to sow?', a: ['Days get longer and warmer', 'It\u2019s the coldest time'], why: 'Plants need light and warmth to grow.' }
    ]
  }));

  SS.add('uk-cb-gard-safe', SS.sort({
    title: 'Safe gardener?', intro: 'Is it safe or not safe?',
    bins: [{ id: 'ok', label: '✅ Safe' }, { id: 'no', label: '❌ Not safe' }],
    cards: [
      { t: '<span class="pic">🧤</span>Wearing gloves', bin: 'ok', why: 'Gloves protect your hands.' },
      { t: '<span class="pic">🪣</span>Tools back in the bucket', bin: 'ok', why: 'Then no one trips on them or treads on a rake.' },
      { t: '<span class="pic">🧼</span>Washing hands after', bin: 'ok', why: 'Soil can carry germs.' },
      { t: '<span class="pic">🧹</span>Brushing tools clean', bin: 'ok', why: 'Clean tools last longer.' },
      { t: '<span class="pic">🔧</span>Using a broken tool', bin: 'no', why: 'Tell an adult instead.' },
      { t: '<span class="pic">🌼</span>Nibbling a daffodil bulb', bin: 'no', why: 'Some plants and bulbs are poisonous if eaten.' },
      { t: '<span class="pic">🩹</span>Digging soil with a cut on your hand', bin: 'no', why: 'Keep soil away from cuts. Cover it and wear gloves.' }
    ]
  }));

  SS.add('uk-cb-gard-bugs', SS.match({
    title: 'Bug hotel guests', intro: 'Tap a minibeast, then where it likes to stay.', left: 'Minibeast', right: 'Likes',
    pairs: [
      ['<span class="pic">🐝</span>Solitary bee', 'Hollow stems and bamboo', 'Solitary bees nest in tubes.'],
      ['<span class="pic">🐞</span>Ladybird', 'Dry leaves and pine cones', 'Ladybirds tuck into dry, snug places.'],
      ['<span class="pic">🪲</span>Beetle', 'Sticks and logs', 'Beetles and woodlice like logs.'],
      ['<span class="pic">🕷️</span>Spider', 'An old plant pot', 'Spiders hide in old terracotta pots.'],
      ['<span class="pic">🐸</span>Frog', 'Cool, damp stones and tiles', 'Frogs and toads like cool, damp gaps.']
    ]
  }));

  SS.add('uk-cb-gard-help', SS.sort({
    title: 'How do they help?', intro: 'What does each minibeast do for a garden?',
    bins: [{ id: 'pol', label: '🌸 Pollinates flowers' }, { id: 'soil', label: '🌱 Feeds the soil' }, { id: 'food', label: '🐦 Food for animals' }],
    cards: [
      { t: '<span class="pic">🐝</span>Bee', bin: 'pol', why: 'Bees carry pollen from flower to flower.' },
      { t: '<span class="pic">🦋</span>Butterfly', bin: 'pol', why: 'Butterflies pollinate too.' },
      { t: '<span class="pic">🪱</span>Worm', bin: 'soil', why: 'Worms eat dead plants and put goodness back in the soil.' },
      { t: '<span class="pic">🐛</span>Caterpillar', bin: 'food', why: 'Birds eat caterpillars and other bugs.' },
      { t: '<span class="pic">🦟</span>Gnat', bin: 'food', why: 'Bats catch small flying insects.' }
    ]
  }));
})();
