/* Activities for the Cubs Our Skills challenge award (UK, ages 8 to 10 and a half). Planning games, picture first. */
(function () {
  "use strict";
  SS.add('uk-cb-oskl-which', SS.sort({
    title: 'Which part does it fit?', intro: 'Tap the part of Our Skills each idea could count for.',
    bins: [{ id: 'sport', label: '🏀 New sport' }, { id: 'health', label: '🍎 Being healthy' }, { id: 'make', label: '🎨 Creative' }, { id: 'home', label: '🏠 Home skill' }],
    cards: [
      { t: '<span class="pic">🎾</span>Try tennis', bin: 'sport', why: 'Tennis is one of the ideas on the official page.' },
      { t: '<span class="pic">🎵</span>Try dance', bin: 'sport', why: 'Dance counts as a new physical activity.' },
      { t: '<span class="pic">🥗</span>Plan a healthy meal', bin: 'health', why: 'Healthy eating helps you be healthy.' },
      { t: '<span class="pic">🫀</span>How your heart works', bin: 'health', why: 'Learning how the body works is one of the ideas.' },
      { t: '<span class="pic">📸</span>Photo story', bin: 'make', why: 'Photos that tell a story are creative.' },
      { t: '<span class="pic">✍️</span>Write a short story', bin: 'make', why: 'Writing is a creative thing to try.' },
      { t: '<span class="pic">🪡</span>Sew on a badge', bin: 'home', why: 'Sewing on a badge is one of the home skills.' },
      { t: '<span class="pic">🍽️</span>Lay the table', bin: 'home', why: 'Laying the table is a home skill.' }
    ]
  }));

  SS.add('uk-cb-oskl-kit', SS.match({
    title: 'What do you need?', intro: 'Tap a home skill, then tap what you need for it.', left: 'Skill', right: 'You need',
    pairs: [
      ['<span class="pic">🪡</span>Sew on a button', 'Needle and thread', 'A grown-up can show you how to thread the needle.'],
      ['<span class="pic">🚲</span>Oil a bike chain', 'Bike oil and a rag', 'The rag wipes off extra oil.'],
      ['<span class="pic">🥔</span>Peel potatoes', 'A peeler', 'Ask a grown-up to show you how first.'],
      ['<span class="pic">🪟</span>Clean a window', 'Cloth and soapy water', 'Then dry it so there are no streaks.'],
      ['<span class="pic">🍽️</span>Lay the table', 'Plates, cutlery and cups', 'One set for each person eating.']
    ]
  }));

  SS.add('uk-cb-oskl-solve', SS.sequence({
    title: 'Solving a problem', intro: 'Put the steps of a problem-solving challenge in order.',
    steps: [
      { t: '👂 Listen to the challenge', why: 'Make sure you know what you have to do.' },
      { t: '💡 Share ideas with your team', why: 'Lots of ideas help you find a good one.' },
      { t: '🛠️ Try one idea', why: 'Have a go and see what happens.' },
      { t: '🔁 Change it if it doesn\u2019t work', why: 'Most good ideas need a few tries.' },
      { t: '💬 Say what was hard and how you solved it', why: 'This is what your leader asks you for.' }
    ]
  }));
})();
