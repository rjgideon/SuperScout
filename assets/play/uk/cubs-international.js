/* Activities for the Cubs International guide (UK, ages 8 to 10½). Emblem meanings from WOSM and the UK Scouts emblem sheet. */
(function () {
  "use strict";
  SS.add('uk-cb-intl-emblem', SS.match({
    title: 'Read the World Scout Badge', intro: 'Tap a part of the badge, then tap what it means.', left: 'Part', right: 'Meaning',
    pairs: [
      ['<span class="pic">⚜️</span>Fleur-de-lys', 'Points the right way, like a compass', 'World Scouting says it shows the right path, and its three points are three duties.'],
      ['<span class="pic">⭐</span>Two stars', 'Truth and knowledge', 'Their 10 points stand for the 10 parts of the first Scout Law.'],
      ['<span class="pic">➰</span>The rope', 'All Scouts joined together', 'The rope goes all the way round: one movement.'],
      ['<span class="pic">🪢</span>Reef knot', 'Strength', 'A reef knot holds tight, like Scouts worldwide.'],
      ['<span class="pic">🟣</span>Purple', 'Leadership and service', 'White in the badge stands for purity.']
    ]
  }));

  SS.add('uk-cb-intl-eat', SS.sort({
    title: 'What will you find out?', intro: 'Your food project asks four questions. Which question does each clue answer?',
    bins: [{ id: 'when', label: '🕰️ When?' }, { id: 'how', label: '🥢 How?' }, { id: 'sit', label: '🪑 Where they sit' }, { id: 'what', label: '🍲 What?' }],
    cards: [
      { t: '<span class="pic">🌙</span>Dinner late in the evening', bin: 'when', why: 'That tells you when people eat.' },
      { t: '<span class="pic">☀️</span>The big meal at midday', bin: 'when', why: 'In some places the main meal is lunch.' },
      { t: '<span class="pic">🥢</span>Eating with chopsticks', bin: 'how', why: 'That\u2019s how the food gets to your mouth.' },
      { t: '<span class="pic">🍴</span>Knife and fork', bin: 'how', why: 'Another way of eating.' },
      { t: '<span class="pic">🧺</span>Sitting on a mat on the floor', bin: 'sit', why: 'That\u2019s about how people sit.' },
      { t: '<span class="pic">🪑</span>Everyone round one big table', bin: 'sit', why: 'Also about sitting.' },
      { t: '<span class="pic">🍚</span>Rice with most meals', bin: 'what', why: 'That\u2019s what people eat.' },
      { t: '<span class="pic">🎂</span>A special dish for festivals', bin: 'what', why: 'Food for special days is part of what people eat.' }
    ]
  }));

  SS.add('uk-cb-intl-fest', SS.quiz({
    title: 'Sharing a festival well', intro: 'You\u2019re joining in a festival from another country. What\u2019s the best thing to do?',
    qs: [
      { q: '<span class="pic">❓</span>You don\u2019t know why it\u2019s celebrated', a: ['Find out, or ask someone who celebrates it', 'Guess and make it up'], why: 'Knowing the reason is part of the badge.' },
      { q: '<span class="pic">🍲</span>You\u2019re offered festival food you\u2019ve not tried', a: ['Try a little, or say \u201cno, thank you\u201d politely', 'Say it looks yucky'], why: 'Being kind about other people\u2019s food matters.' },
      { q: '<span class="pic">🎶</span>There\u2019s a song you don\u2019t know', a: ['Listen and join in when you can', 'Talk loudly over it'], why: 'Joining in shows respect.' },
      { q: '<span class="pic">🌍</span>Someone says everyone in that country does it', a: ['Remember not everyone there is the same', 'Believe it'], why: 'Every country has lots of different people and customs.' }
    ]
  }));
})();
