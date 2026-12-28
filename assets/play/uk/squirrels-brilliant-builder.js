/* Activities for the Squirrels Brilliant Builder guide (UK, ages 4 to 6). Animal homes from Trees for Life; den tips from the Woodland Trust and Scouts. */
(function () {
  "use strict";
  SS.add('uk-sq-build-strong', SS.quiz({
    title: 'Which is stronger?', intro: 'Think like a builder. Which one will hold up better?',
    qs: [
      { q: '<span class="pic">🧱</span>A tower', a: ['Wide at the bottom', 'Thin at the bottom'], why: 'A wide bottom stops it falling over.' },
      { q: '<span class="pic">📄</span>Paper', a: ['Folded or rolled up', 'Flat and floppy'], why: 'Folding or rolling paper makes it stiffer. Try it!' },
      { q: '<span class="pic">📚</span>Something heavy', a: ['Put it in the middle', 'Put it on the edge'], why: 'In the middle, the weight is spread out.' },
      { q: '<span class="pic">🏗️</span>Big blocks and small blocks', a: ['Big ones at the bottom', 'Small ones at the bottom'], why: 'Big blocks underneath make a steady base.' }
    ]
  }));

  SS.add('uk-sq-build-steps', SS.sequence({
    title: 'Build a home for a toy', intro: 'Put the steps in order.',
    steps: [
      { t: '🧸 Pick a toy', why: 'Who is the home for?' },
      { t: '✏️ Draw your design', why: 'Architects plan before they build.' },
      { t: '📦 Get your things', why: 'Blocks, boxes, cushions or things from nature.' },
      { t: '🔨 Build it', why: 'Follow your drawing.' },
      { t: '🏠 Put your toy inside', why: 'Does it fit? Well done!' }
    ]
  }));

  SS.add('uk-sq-build-homes', SS.match({
    title: 'Animal builders', intro: 'Tap an animal, then tap the home it makes.', left: 'Animal', right: 'Home',
    pairs: [
      ['<span class="pic">🐿️</span>Squirrel', 'Drey', 'A drey is a ball of twigs and leaves, high in a tree.'],
      ['<span class="pic">🦫</span>Beaver', 'Lodge', 'Beavers build lodges from sticks and mud.'],
      ['<span class="pic">🦡</span>Badger', 'Sett', 'Badgers dig setts under the ground.'],
      ['<span class="pic">🐦</span>Bird', 'Nest', 'Birds build nests for their eggs.'],
      ['<span class="pic">🦦</span>Otter', 'Holt', 'An otter\u2019s holt is often under tree roots by a river.']
    ]
  }));
})();
