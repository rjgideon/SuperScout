/* Activities for the Cubs Environmental Conservation guide (UK, ages 8 to 10½). Recycling from Recycle Now; water and energy and solar from the Energy Saving Trust. */
(function () {
  "use strict";
  SS.add('uk-cb-env-bin', SS.sort({
    title: 'Which bin?', intro: 'Most councils take these in the recycling. Check your own council\u2019s list too.',
    bins: [{ id: 'rec', label: '♻️ Recycling bin' }, { id: 'gen', label: '🗑️ Ordinary bin' }, { id: 'drop', label: '🏪 Take it somewhere' }],
    cards: [
      { t: '<span class="pic">🥫</span>Empty tin can', bin: 'rec', why: 'Metal food and drink cans are recyclable at home in most places.' },
      { t: '<span class="pic">🍶</span>Rinsed glass jar', bin: 'rec', why: 'Glass jars and bottles go in the recycling. Give them a quick rinse.' },
      { t: '<span class="pic">📦</span>Cardboard box', bin: 'rec', why: 'Take out any bubble wrap or polystyrene first.' },
      { t: '<span class="pic">🧴</span>Plastic bottle', bin: 'rec', why: 'Plastic bottles are collected by most councils.' },
      { t: '<span class="pic">🧻</span>Used tissue', bin: 'gen', why: 'Tissues and wet wipes can\u2019t be recycled.' },
      { t: '<span class="pic">🍷</span>Broken drinking glass', bin: 'drop', why: 'Drinking glass isn\u2019t the same as jar glass. A grown-up can take it to a household recycling centre.' },
      { t: '<span class="pic">🍳</span>Old frying pan', bin: 'drop', why: 'Give it away or take it to a recycling centre for scrap metal.' },
      { t: '<span class="pic">🛍️</span>Plastic carrier bag', bin: 'drop', why: 'Many supermarkets collect carrier bags at the front of the store.' }
    ]
  }));

  SS.add('uk-cb-env-save', SS.quiz({
    title: 'Saver or waster?', intro: 'Pick the choice that saves water or energy.',
    qs: [
      { q: '<span class="pic">🪥</span>Brushing your teeth', a: ['Turn the tap off while you brush', 'Leave the tap running'], why: 'That saves a typical home about 9,000 litres of water a year.' },
      { q: '<span class="pic">🚿</span>Having a shower', a: ['Three to five minutes', 'Twenty minutes'], why: 'Shorter showers save water and the energy to heat it.' },
      { q: '<span class="pic">📺</span>Finished watching TV', a: ['Switch it off at the plug', 'Leave it on standby'], why: 'Standby still uses electricity.' },
      { q: '<span class="pic">🫖</span>Making one cup of tea', a: ['Boil just enough water', 'Fill the kettle to the top'], why: 'Boiling extra water wastes energy.' },
      { q: '<span class="pic">💡</span>Leaving your room', a: ['Lights off', 'Lights on'], why: 'Switching off lights you\u2019re not using saves energy.' }
    ]
  }));

  SS.add('uk-cb-env-solar', SS.sort({
    title: 'Solar panels: good or bad?', intro: 'Is each one a good point or a bad point about solar panels?',
    bins: [{ id: 'good', label: '👍 Good point' }, { id: 'bad', label: '👎 Bad point' }],
    cards: [
      { t: '<span class="pic">☀️</span>Sunlight is free', bin: 'good', why: 'Once the panels are in, the sunshine costs nothing.' },
      { t: '<span class="pic">🌍</span>No smoke or fumes', bin: 'good', why: 'They make clean electricity from sunlight.' },
      { t: '<span class="pic">💷</span>Lower bills', bin: 'good', why: 'Less electricity bought means a smaller bill.' },
      { t: '<span class="pic">🌙</span>Nothing at night', bin: 'bad', why: 'No sunlight, no electricity, unless you store some in a battery.' },
      { t: '<span class="pic">☁️</span>Less on cloudy days', bin: 'bad', why: 'They still work, but make less.' },
      { t: '<span class="pic">🏷️</span>Costly to put in', bin: 'bad', why: 'A home system costs thousands of pounds.' }
    ]
  }));

  SS.add('uk-cb-env-proj', SS.match({
    title: 'Project kit', intro: 'Tap a project, then the thing you\u2019d need for it.', left: 'Project', right: 'You need',
    pairs: [
      ['<span class="pic">🌳</span>Plant a tree', 'A spade and a young tree', 'An adult helps dig the hole.'],
      ['<span class="pic">🐦</span>Bird feeder', 'Seeds and string', 'Hang it from a branch and keep it topped up.'],
      ['<span class="pic">🧤</span>Litter pick', 'Gloves and a litter picker', 'Never touch sharp things. Tell an adult.'],
      ['<span class="pic">🪷</span>Clear a pond', 'Wellies and a grown-up beside you', 'Water can be deep and slippery. Stay with an adult.']
    ]
  }));
})();
