/* Activities for the Cubs Scientist guide (UK, ages 8 to 10 and a half). Facts from the RSC, Scouts activities and the BHF. */
(function () {
  "use strict";
  SS.add('uk-cb-sci-method', SS.sequence({
    title: 'Be a scientist', intro: 'Put the steps of an experiment in order.',
    steps: [
      { t: '❓ Ask a question', why: 'What do you want to find out?' },
      { t: '🤔 Guess what will happen', why: 'A guess you can test is called a prediction.' },
      { t: '🧪 Do the experiment', why: 'Change one thing at a time, so it\u2019s a fair test.' },
      { t: '📝 Write down what happened', why: 'Notes and drawings help you remember.' },
      { t: '💡 Say what you found out', why: 'Was your guess right? Why do you think so?' }
    ]
  }));

  SS.add('uk-cb-sci-react', SS.quiz({
    title: 'Reactions quiz', intro: 'What do you think happens?',
    qs: [
      { q: '<span class="pic">🫧</span>Vinegar meets bicarbonate of soda. What does it make?', a: ['A gas called carbon dioxide', 'Salt', 'Nothing at all'], why: 'The fizzing is carbon dioxide gas.' },
      { q: '<span class="pic">↩️</span>Can you turn that fizz back into vinegar and bicarb?', a: ['No, it\u2019s a change you can\u2019t undo', 'Yes, just wait'], why: 'New materials are made, so it can\u2019t be undone.' },
      { q: '<span class="pic">🥬</span>What colour is red cabbage indicator with bicarbonate of soda?', a: ['Blue', 'Red', 'It stays purple'], why: 'Bicarbonate of soda is an alkali and turns it blue.' },
      { q: '<span class="pic">🥤</span>Is it OK to drink cabbage indicator?', a: ['No, never drink experiments', 'Yes, it\u2019s only cabbage'], why: 'Never drink an experiment, even one made from food.' }
    ]
  }));

  SS.add('uk-cb-sci-energy', SS.match({
    title: 'Make it work', intro: 'Tap an experiment, then tap what makes it work.', left: 'Experiment', right: 'What you need',
    pairs: [
      ['<span class="pic">🧭</span>Simple compass', 'A needle stroked with a magnet', 'Stroking the needle one way with a magnet makes it a magnet too.'],
      ['<span class="pic">💡</span>Light a bulb', 'A battery, wires and a switch', 'The switch opens and closes the circuit.'],
      ['<span class="pic">🚀</span>Bottle rocket', 'Vinegar and bicarb make gas', 'The gas builds up and pushes the cork out.'],
      ['<span class="pic">🍡</span>Strong tower', 'Spaghetti and marshmallows', 'Test it, change one thing, and test again to make it stronger.']
    ]
  }));

  SS.add('uk-cb-sci-living', SS.sort({
    title: 'What does a plant need?', intro: 'You grow cress in different ways. Sort what happens.',
    bins: [{ id: 'grow', label: '🌱 Grows well' }, { id: 'poor', label: '🥀 Grows badly' }],
    cards: [
      { t: '<span class="pic">☀️</span>Light and water', bin: 'grow', why: 'Plants need light and water to grow strong and green.' },
      { t: '<span class="pic">🌑</span>Water but no light', bin: 'poor', why: 'Seeds kept in the dark are likely to grow patchy and pale.' },
      { t: '<span class="pic">🏜️</span>Light but no water', bin: 'poor', why: 'Seeds with no water are unlikely to grow at all.' },
      { t: '<span class="pic">🪟</span>On a sunny windowsill, watered', bin: 'grow', why: 'Light and water: just what it needs.' },
      { t: '<span class="pic">📦</span>Shut in a dark box', bin: 'poor', why: 'In the dark it grows pale. It needs light to grow green.' },
      { t: '<span class="pic">🚱</span>Never watered', bin: 'poor', why: 'With no water, it\u2019s unlikely to grow well.' }
    ]
  }));
})();
