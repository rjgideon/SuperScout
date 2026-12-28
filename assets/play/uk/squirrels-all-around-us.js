/* Activities for the Squirrels All Around Us challenge award (UK, ages 4 to 6). Picture first. */
(function () {
  "use strict";
  SS.add('uk-sq-around-places', SS.match({
    title: 'What is it for?', intro: 'Tap a place, then tap what you do there.', left: 'Place', right: 'What for',
    pairs: [
      ['<span class="pic">📚</span>Library', 'Borrow books', 'You can borrow books from a library and bring them back.'],
      ['<span class="pic">🛝</span>Park', 'Play outside', 'Parks have space to run and play.'],
      ['<span class="pic">🚒</span>Fire station', 'Fire engines wait', 'Firefighters and their fire engines are ready to help.'],
      ['<span class="pic">🛒</span>Shop', 'Buy food', 'Shops sell food and other things.'],
      ['<span class="pic">🏫</span>School', 'Learn', 'Children go to school to learn.']
    ]
  }));

  SS.add('uk-sq-around-family', SS.sequence({
    title: 'The Scout family', intro: 'Put the sections in order, youngest first.',
    steps: [
      { t: '🐿️ Squirrels', why: 'Squirrels are the youngest, aged 4 to 6.' },
      { t: '🦫 Beavers', why: 'Beavers come next, aged 6 to 8.' },
      { t: '🐺 Cubs', why: 'Cubs are aged 8 to 10\u00bd.' },
      { t: '⚜️ Scouts', why: 'Scouts are aged 10\u00bd to 14.' },
      { t: '🧭 Explorers', why: 'Explorers are aged 14 to 18.' }
    ]
  }));

  SS.add('uk-sq-around-world', SS.sort({
    title: 'Is it an around-the-world idea?', intro: 'Which ideas help you learn about another country?',
    bins: [{ id: 'yes', label: '🌍 Yes' }, { id: 'no', label: '🏠 Not really' }],
    cards: [
      { t: '<span class="pic">🍜</span>Try food from there', bin: 'yes', why: 'Trying new foods is one of the ideas on the official page.' },
      { t: '<span class="pic">✉️</span>Talk to Scouts there', bin: 'yes', why: 'With your leaders, you could contact Scouts in another country.' },
      { t: '<span class="pic">🏯</span>Make a model of a building', bin: 'yes', why: 'Making a model of something from another country is an idea on the page.' },
      { t: '<span class="pic">🗺️</span>Find it on a map', bin: 'yes', why: 'A map or globe shows where the country is.' },
      { t: '<span class="pic">😴</span>Have a nap', bin: 'no', why: 'Naps are nice, but you won\u2019t learn about a country.' },
      { t: '<span class="pic">🧦</span>Tidy your socks', bin: 'no', why: 'Good job, but it is not about another country.' }
    ]
  }));
})();
