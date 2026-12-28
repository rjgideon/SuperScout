/* Activities for the Squirrels Get Creative guide (UK, ages 4 to 6). Picture first, few words. */
(function () {
  "use strict";
  SS.add('uk-sq-art-tools', SS.match({
    title: 'What do you use?', intro: 'Tap a job, then tap what you could use.', left: 'Job', right: 'Use',
    pairs: [
      ['<span class="pic">🎨</span>Paint a picture', 'Paintbrush', 'A brush puts the paint on.'],
      ['<span class="pic">✂️</span>Cut out a shape', 'Child scissors', 'Use child-safe scissors with a grown-up.'],
      ['<span class="pic">🖍️</span>Draw a dinosaur', 'Crayons', 'Crayons are great for drawing.'],
      ['<span class="pic">🏺</span>Make a model', 'Play dough or clay', 'You can squash and shape dough.']
    ]
  }));

  SS.add('uk-sq-art-teach', SS.sequence({
    title: 'Teach an action song', intro: 'Put the steps in order.',
    steps: [
      { t: '🎵 Pick a song', why: 'Choose one you know, or make one up.' },
      { t: '🗣️ Sing it slowly', why: 'Slow singing is easier to learn.' },
      { t: '👐 Show the actions', why: 'Do each move so your friend can copy.' },
      { t: '🔁 Try it together', why: 'Practise a few times.' },
      { t: '🎉 Sing it all the way through', why: 'You taught a song. Well done!' }
    ]
  }));

  SS.add('uk-sq-art-nature', SS.sort({
    title: 'Nature art: OK to use?', intro: 'Can you use this for your nature picture?',
    bins: [{ id: 'yes', label: '✅ Use it' }, { id: 'no', label: '🚫 Leave it' }],
    cards: [
      { t: '<span class="pic">🍂</span>Fallen leaves', bin: 'yes', why: 'Leaves on the ground are great for art.' },
      { t: '<span class="pic">🪵</span>Fallen twigs', bin: 'yes', why: 'Twigs that have fallen are fine to use.' },
      { t: '<span class="pic">🌰</span>Conkers on the ground', bin: 'yes', why: 'Conkers make good patterns.' },
      { t: '<span class="pic">🟤</span>Mud for painting', bin: 'yes', why: 'Mud paint is fun. Wash your hands after.' },
      { t: '<span class="pic">🌳</span>Branches on a living tree', bin: 'no', why: 'Don\u2019t break living trees.' },
      { t: '<span class="pic">🌷</span>Flowers in someone\u2019s garden', bin: 'no', why: 'They belong to someone else.' },
      { t: '<span class="pic">🍄</span>Mushrooms', bin: 'no', why: 'Some mushrooms are harmful. Never touch them.' }
    ]
  }));
})();
