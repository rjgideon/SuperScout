/* Activities for the Beavers My Adventure challenge award (UK, ages 6 to 8). Picture first, planning games. Green Cross Code from RoSPA. */
(function () {
  "use strict";
  SS.add('uk-bv-adv-pick', SS.sort({
    title: 'Which part does it fit?', intro: 'Is it one of the adventurous activities, or one of the other outside activities?',
    bins: [{ id: 'adv', label: '🧗 Adventurous activity', hint: 'You need two' }, { id: 'out', label: '🌳 Other outside activity', hint: 'You need six' }],
    cards: [
      { t: '<span class="pic">🏹</span>Archery', bin: 'adv', why: 'Archery is on the adventurous list.' },
      { t: '<span class="pic">🧗</span>Climbing wall', bin: 'adv', why: 'Climbing and bouldering are adventurous activities.' },
      { t: '<span class="pic">🏊</span>Swimming', bin: 'adv', why: 'Swimming is on the adventurous list.' },
      { t: '<span class="pic">🏎️</span>Pedal go-karts', bin: 'adv', why: 'Pedal go-karts are on the adventurous list.' },
      { t: '<span class="pic">🏕️</span>Build a den', bin: 'out', why: 'Den building is one of the other outside activities.' },
      { t: '<span class="pic">🪁</span>Fly a kite you made', bin: 'out', why: 'Flying your own kite counts as an outside activity.' },
      { t: '<span class="pic">🗺️</span>Follow a trail', bin: 'out', why: 'Following a trail is an outside activity.' },
      { t: '<span class="pic">🏖️</span>Sand sculpture', bin: 'out', why: 'Building with sand, snow or mud is an outside activity.' }
    ]
  }));

  SS.add('uk-bv-adv-count', SS.quiz({
    title: 'How many do you need?', intro: 'Check your plan. How many of each?',
    qs: [
      { q: '<span class="pic">🧗</span>Adventurous activities', a: ['Two', 'Six', 'Ten'], why: 'You try two adventurous activities.' },
      { q: '<span class="pic">🌳</span>Other outside activities', a: ['Six', 'Two', 'One'], why: 'You take part in six other outside activities.' },
      { q: '<span class="pic">🥾</span>Rambles or nature walks', a: ['One', 'Six'], why: 'One walk with a purpose is the goal.' },
      { q: '<span class="pic">✅</span>Who says a part is done?', a: ['Your leader', 'Nobody'], why: 'Your leader agrees when each part counts.' }
    ]
  }));

  SS.add('uk-bv-adv-walk', SS.match({
    title: 'Give your walk a job', intro: 'Tap a walk, then tap the job you could do on it.', left: 'Walk', right: 'Job',
    pairs: [
      ['<span class="pic">🐦</span>Bird walk', 'Count the birds you see', 'A bird walk has a job: spot and count birds.'],
      ['<span class="pic">🍂</span>Leaf walk', 'Find five kinds of leaf', 'Looking for different leaves gives your walk a purpose.'],
      ['<span class="pic">🗺️</span>Map walk', 'Follow the map to the end', 'Following a map takes you somewhere on purpose.'],
      ['<span class="pic">🐛</span>Bug walk', 'Look under logs and stones', 'Look gently, then put the log back.']
    ]
  }));

  SS.add('uk-bv-adv-cross', SS.sequence({
    title: 'The Green Cross Code', intro: 'Put the steps in order.',
    steps: [
      { t: '🚸 Find a safe place to cross', why: 'A crossing is best, or a place where you can see all around.' },
      { t: '✋ Stop where you can see', why: 'Stop by the kerb where you can see what is coming.' },
      { t: '👀 Look all around and listen', why: 'You might hear traffic before you see it.' },
      { t: '🚗 Let traffic pass', why: 'If anything is coming, wait.' },
      { t: '➡️ Walk straight across', why: 'When it\u2019s safe, walk. Keep looking and listening. Never run.' }
    ]
  }));
})();
