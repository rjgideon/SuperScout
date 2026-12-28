/* Activities for the Squirrels Chief Scout's Acorn Award (UK, ages 4 to 6). Planning what counts, picture first. */
(function () {
  "use strict";
  SS.add('uk-sq-acorn-which', SS.match({
    title: 'Which challenge award?', intro: 'Tap an idea, then tap the challenge award it fits.', left: 'Idea', right: 'Challenge award',
    pairs: [
      ['<span class="pic">🖍️</span>Draw a picture of me', 'All About Me', 'Showing who you are is part of All About Me.'],
      ['<span class="pic">🌍</span>Find out about another country', 'All Around Us', 'Learning about another country is part of All Around Us.'],
      ['<span class="pic">👋</span>Welcome a new Squirrel', 'All Together', 'Helping someone new is part of All Together.'],
      ['<span class="pic">🔥</span>Sit round a campfire', 'All About Adventure', 'A campfire, real or pretend, is part of All About Adventure.']
    ]
  }));

  SS.add('uk-sq-acorn-count', SS.quiz({
    title: 'How many?', intro: 'What do you need for the Acorn Award?',
    qs: [
      { q: '<span class="pic">🏅</span>How many challenge awards?', a: ['All 4', 'Just 1', '10'], why: 'You need all four Squirrel challenge awards.' },
      { q: '<span class="pic">🎖️</span>How many activity badges?', a: ['2', '5', 'None'], why: 'Any two activity badges you choose.' },
      { q: '<span class="pic">🤔</span>Who chooses the badges?', a: ['You, with grown-ups', 'Nobody'], why: 'You pick badges you enjoy, with help from grown-ups.' },
      { q: '<span class="pic">🦫</span>Moved up to Beavers before you finished?', a: ['You can finish in your first term', 'It is too late'], why: 'The official page says you can finish in your first term at Beavers.' }
    ]
  }));
})();
