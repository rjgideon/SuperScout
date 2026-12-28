/* Activities for the Beavers Experiment guide (UK, ages 6 to 8). Explanations from Scouts activity pages and the Royal Society of Chemistry. */
(function () {
  "use strict";
  SS.add('uk-bv-sci-guess', SS.quiz({
    title: 'What will happen?', intro: 'Make a guess, then see if you were right.', take: 'A guess before an experiment is called a prediction.',
    qs: [
      { q: '<span class="pic">🌈</span>You spin a disc coloured like a rainbow, fast', a: ['It looks white', 'It turns black'], why: 'White light is made of all the colours. Spinning blends them together.' },
      { q: '<span class="pic">🌋</span>You pour vinegar on bicarbonate of soda', a: ['It fizzes and bubbles', 'Nothing happens'], why: 'They make a gas called carbon dioxide. That\u2019s the fizz.' },
      { q: '<span class="pic">🌼</span>A white flower stands in blue water for a few days', a: ['The petals turn blue', 'The flower turns red'], why: 'Water travels up little tubes in the stem to the petals.' },
      { q: '<span class="pic">🌱</span>Cress seeds on damp cotton wool by a sunny window', a: ['Sprouts in a day or two', 'Nothing ever grows'], why: 'Seeds need water and light to grow.' }
    ]
  }));

  SS.add('uk-bv-sci-steps', SS.sequence({
    title: 'How to do an experiment', intro: 'Put the steps in order.',
    steps: [
      { t: '❓ Ask a question', why: 'What do you want to find out?' },
      { t: '💭 Make a guess', why: 'Say what you think will happen.' },
      { t: '🧪 Try it', why: 'Do the experiment with a leader.' },
      { t: '👀 Watch carefully', why: 'What really happened?' },
      { t: '📣 Tell others', why: 'Share what you found out, and why you think it happened.' }
    ]
  }));

  SS.add('uk-bv-sci-why', SS.match({
    title: 'Why did it happen?', intro: 'Tap an experiment, then tap the reason.', left: 'Experiment', right: 'Why',
    pairs: [
      ['<span class="pic">🍅</span>Ketchup packet sinks', 'Squeezing squashes its air bubble', 'Less space for the air makes the packet sink. Let go and it floats up.'],
      ['<span class="pic">🌋</span>Volcano fizzes', 'A gas is made', 'Vinegar and bicarbonate of soda make carbon dioxide gas.'],
      ['<span class="pic">🌼</span>Petals change colour', 'Water goes up the stem', 'Coloured water travels up tiny tubes to the petals.'],
      ['<span class="pic">🌈</span>Spinner looks white', 'Colours blend together', 'Your eyes can\u2019t keep up, so the colours mix.']
    ]
  }));
})();
