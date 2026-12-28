/* Activities for the Cubs Hobbies guide (UK, ages 8 to 10½). Based on the requirements on the Cubs Hobbies badge page. */
(function () {
  "use strict";
  SS.add('uk-cb-hob-kinds', SS.sort({
    title: 'What kind of hobby?', intro: 'Sort these hobbies into groups.',
    bins: [{ id: 'make', label: '✂️ Making' }, { id: 'col', label: '🗂️ Collecting' }, { id: 'move', label: '⚽ Moving' }, { id: 'mus', label: '🎵 Music' }],
    cards: [
      { t: '<span class="pic">🧶</span>Knitting', bin: 'make', why: 'You make something with wool.' },
      { t: '<span class="pic">🧱</span>Building models', bin: 'make', why: 'You build something new.' },
      { t: '<span class="pic">🪙</span>Coins', bin: 'col', why: 'You collect and sort them.' },
      { t: '<span class="pic">🐚</span>Shells', bin: 'col', why: 'A collection you can label.' },
      { t: '<span class="pic">🛹</span>Skateboarding', bin: 'move', why: 'An active hobby. Wear a helmet and pads.' },
      { t: '<span class="pic">🏊</span>Swimming', bin: 'move', why: 'An active hobby, with a lifeguard or teacher.' },
      { t: '<span class="pic">🎹</span>Keyboard', bin: 'mus', why: 'Playing an instrument is a music hobby.' },
      { t: '<span class="pic">🥁</span>Drums', bin: 'mus', why: 'Practise a little often.' }
    ]
  }));

  SS.add('uk-cb-hob-kit', SS.sort({
    title: 'Kit, materials or safety?', intro: 'For a model-making hobby, sort each one.',
    bins: [{ id: 'kit', label: '🧰 Kit' }, { id: 'mat', label: '📄 Materials' }, { id: 'safe', label: '🦺 Safety rule' }],
    cards: [
      { t: '<span class="pic">✂️</span>Scissors', bin: 'kit', why: 'A tool you use again and again.' },
      { t: '<span class="pic">🖌️</span>Paintbrush', bin: 'kit', why: 'Kit you clean and keep.' },
      { t: '<span class="pic">📦</span>Card', bin: 'mat', why: 'It gets used up.' },
      { t: '<span class="pic">🎨</span>Paint', bin: 'mat', why: 'It gets used up.' },
      { t: '<span class="pic">🧼</span>Wash your hands after', bin: 'safe', why: 'Get paint and glue off before you eat.' },
      { t: '<span class="pic">🔪</span>A grown-up uses the craft knife', bin: 'safe', why: 'Sharp blades are a grown-up job.' }
    ]
  }));

  SS.add('uk-cb-hob-next', SS.match({
    title: 'Next steps', intro: 'Tap a hobby, then a good next goal.', left: 'Hobby', right: 'Next goal',
    pairs: [
      ['<span class="pic">🎸</span>Guitar', 'Learn a new song', 'A new song stretches your skills.'],
      ['<span class="pic">📚</span>Reading', 'Try a new kind of book', 'The library can help you find one.'],
      ['<span class="pic">♟️</span>Chess', 'Join a chess club', 'Playing new people helps you improve.'],
      ['<span class="pic">🐠</span>Fish keeping', 'Learn to test the water', 'Healthy water keeps fish healthy.']
    ]
  }));
})();
