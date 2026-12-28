/* Activities for the Beavers Global Issues guide (UK, ages 6 to 8). Energy Saving Trust, Fairtrade, WWF and UNICEF UK. */
(function () {
  "use strict";
  SS.add('uk-bv-glob-energy', SS.sort({
    title: 'Save or waste?', intro: 'Does this save energy or waste it?',
    bins: [{ id: 'save', label: '💡 Saves energy' }, { id: 'waste', label: '🔥 Wastes energy' }],
    cards: [
      { t: '<span class="pic">💡</span>Light off when you leave', bin: 'save', why: 'Turn lights off, even for a short time.' },
      { t: '<span class="pic">🔌</span>Off at the plug', bin: 'save', why: 'Standby still uses power.' },
      { t: '<span class="pic">🚿</span>Shorter shower', bin: 'save', why: 'Less hot water means less energy.' },
      { t: '<span class="pic">☕</span>Boil just enough water', bin: 'save', why: 'Only boil what you need.' },
      { t: '<span class="pic">🏠</span>Lights on in an empty room', bin: 'waste', why: 'Nobody needs them on.' },
      { t: '<span class="pic">📺</span>TV on standby all night', bin: 'waste', why: 'Switch it off at the plug.' },
      { t: '<span class="pic">🛁</span>Very long hot shower', bin: 'waste', why: 'Heating lots of water takes lots of energy.' }
    ]
  }));

  SS.add('uk-bv-glob-fair', SS.quiz({
    title: 'Fair trade', intro: 'What do you know about Fairtrade?',
    qs: [
      { q: '<span class="pic">🌾</span>What does Fairtrade try to do?', a: ['Give farmers a fairer income', 'Make food taste sweeter'], why: 'It aims for a better deal for farmers and workers.' },
      { q: '<span class="pic">🔍</span>How can you spot it?', a: ['Look for the Fairtrade Mark', 'It is always blue'], why: 'The Fairtrade Mark is on the packet.' },
      { q: '<span class="pic">🍌</span>Can bananas be Fairtrade?', a: ['Yes', 'No'], why: 'Bananas, tea, coffee and chocolate can all be Fairtrade.' },
      { q: '<span class="pic">🍫</span>What is chocolate made from?', a: ['Cocoa', 'Carrots'], why: 'Chocolate is made from cocoa.' }
    ]
  }));

  SS.add('uk-bv-glob-animals', SS.match({
    title: 'Why are they in danger?', intro: 'Tap an animal, then tap its problem.', left: 'Animal', right: 'Problem',
    pairs: [
      ['<span class="pic">🐻\u200d❄️</span>Polar bear', 'Sea ice is melting', 'Polar bears hunt seals from the sea ice.'],
      ['<span class="pic">🐢</span>Sea turtle', 'Plastic in the sea', 'Turtles can think floating plastic is jellyfish.'],
      ['<span class="pic">🦏</span>White rhino', 'Hunted for its horn', 'Poaching for horn is the main danger.'],
      ['<span class="pic">🐅</span>Tiger', 'Forests cut down', 'Tigers have lost most of the land they once lived in.'],
      ['<span class="pic">🦍</span>Mountain gorilla', 'Can catch our colds', 'Gorillas can get ill from human germs. Their numbers are growing again.']
    ]
  }));

  SS.add('uk-bv-glob-filter', SS.sequence({
    title: 'Make a water filter', intro: 'Put the steps in order.',
    steps: [
      { t: '✂️ A grown-up cuts the bottle', why: 'Cutting plastic is a grown-up job.' },
      { t: '🔄 Turn the top upside down', why: 'The neck becomes a funnel.' },
      { t: '☁️ Push cotton wool into the neck', why: 'This is the last layer the water goes through.' },
      { t: '🧻 Add kitchen roll, then pebbles', why: 'Each layer catches bits of dirt.' },
      { t: '🟤 Pour in muddy water', why: 'Watch it drip through.' },
      { t: '🚫 Look, but never drink it', why: 'It looks clearer, but germs can still be in it.' }
    ]
  }));
})();
