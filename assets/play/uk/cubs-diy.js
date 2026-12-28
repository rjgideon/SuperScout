/* Activities for the Cubs DIY guide (UK, ages 8 to 10 and a half). Safety from RoSPA, woods from the Forestry Commission and a schools fact file. */
(function () {
  "use strict";
  SS.add('uk-cb-diy-kit', SS.match({
    title: 'Safety kit for the job', intro: 'Match the kit to what it protects.', left: 'Kit', right: 'Protects your',
    pairs: [
      ['<span class="pic">🥽</span>Goggles', 'Eyes', 'Goggles stop dust and bits flying into your eyes.'],
      ['<span class="pic">🧤</span>Gloves', 'Hands', 'Gloves help stop splinters and cuts.'],
      ['<span class="pic">🌫️</span>Dust mask', 'Breathing', 'A mask stops you breathing in fine dust, like MDF dust.'],
      ['<span class="pic">🥾</span>Safety shoes', 'Feet', 'Strong shoes protect your feet if something drops.']
    ]
  }));

  SS.add('uk-cb-diy-safe', SS.sort({
    title: 'Safe or not?', intro: 'Is this a safe way to work?',
    bins: [{ id: 'safe', label: '✅ Safe' }, { id: 'no', label: '⛔ Not safe' }],
    cards: [
      { t: '<span class="pic">📖</span>Read the instructions first', bin: 'safe', why: 'Instructions tell you how to use a tool safely.' },
      { t: '<span class="pic">🔌</span>Unplug before cleaning a drill', bin: 'safe', why: 'Always switch off and unplug first.' },
      { t: '<span class="pic">🧹</span>Tidy up after each job', bin: 'safe', why: 'A tidy space means fewer trips and cuts.' },
      { t: '<span class="pic">🐈</span>Pets in the workshop', bin: 'no', why: 'Keep pets away from the work.' },
      { t: '<span class="pic">🍶</span>Paint in an unlabelled bottle', bin: 'no', why: 'Keep chemicals in their own containers.' },
      { t: '<span class="pic">🔥</span>Touch the glue gun tip', bin: 'no', why: 'The tip and the glue are very hot.' },
      { t: '<span class="pic">🥽</span>Goggles on to drill', bin: 'safe', why: 'Drilling sends bits flying.' }
    ]
  }));

  SS.add('uk-cb-diy-wood', SS.quiz({
    title: 'Which wood or board?', intro: 'Pick the right one.',
    qs: [
      { q: '<span class="pic">🌲</span>Wood from a pine tree is…', a: ['Softwood', 'Hardwood'], why: 'Pine is a conifer, so it\u2019s a softwood.' },
      { q: '<span class="pic">🌳</span>Wood from an oak tree is…', a: ['Hardwood', 'Softwood'], why: 'Oak is a broadleaved tree, so it\u2019s a hardwood.' },
      { q: '<span class="pic">🥞</span>Thin layers glued with the grain crossing is…', a: ['Plywood', 'MDF'], why: 'Ply means layers.' },
      { q: '<span class="pic">💧</span>Which board swells if it gets wet?', a: ['Chipboard', 'Plywood'], why: 'Chipboard soaks up water and swells.' },
      { q: '<span class="pic">🪶</span>Balsa is very soft. It is a…', a: ['Hardwood', 'Softwood'], why: 'Hardwood and softwood are about the tree, not how hard the wood is.' }
    ]
  }));

  SS.add('uk-cb-diy-make', SS.sequence({
    title: 'Make it', intro: 'Put the making steps in order.',
    steps: [
      { t: '✏️ Draw the design with sizes', why: 'Plan first so you know what to cut.' },
      { t: '📏 Measure and mark the wood', why: 'Measure carefully. Check it twice.' },
      { t: '🪚 Saw the pieces, with the wood held still', why: 'An adult holds or clamps the wood.' },
      { t: '🔩 Join the pieces', why: 'Use two different ways, like nails and screws.' },
      { t: '🖌️ Sand it, then paint or varnish', why: 'A smooth surface gives a better finish.' }
    ]
  }));
})();
