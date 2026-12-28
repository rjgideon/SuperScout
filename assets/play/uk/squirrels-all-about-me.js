/* Activities for the Squirrels All About Me challenge award (UK, ages 4 to 6). Choosing and planning, picture first. */
(function () {
  "use strict";
  SS.add('uk-sq-me-show', SS.quiz({
    title: 'Ways to show who you are', intro: 'Which one could you make about you?',
    qs: [
      { q: '<span class="pic">🖍️</span>You like drawing. What could you make?', a: ['A picture of me and my things', 'Nothing'], why: 'A picture can show who you are and what you like.' },
      { q: '<span class="pic">📖</span>You like stories. What could you do?', a: ['Tell a story about me', 'Stay quiet'], why: 'A story can tell your friends all about you.' },
      { q: '<span class="pic">🟫</span>You like mud. What could you make?', a: ['A mud statue', 'A sandwich'], why: 'A mud statue is one of the ideas on the official page.' },
      { q: '<span class="pic">💻</span>You like computers. What could you do?', a: ['Make something on the computer', 'Turn it off'], why: 'With a grown-up, you could make a picture on a computer.' }
    ]
  }));

  SS.add('uk-sq-me-help', SS.sort({
    title: 'Kind or not kind?', intro: 'Tap if it is kind and helpful.',
    bins: [{ id: 'kind', label: '💛 Kind' }, { id: 'not', label: '✋ Not kind' }],
    cards: [
      { t: '<span class="pic">🧺</span>Help tidy up', bin: 'kind', why: 'Tidying up helps everyone.' },
      { t: '<span class="pic">🤝</span>Help a new Squirrel join in', bin: 'kind', why: 'New friends feel happy when you include them.' },
      { t: '<span class="pic">🧩</span>Teach a friend a game', bin: 'kind', why: 'Teaching someone is a great way to help.' },
      { t: '<span class="pic">🍽️</span>Help set the table', bin: 'kind', why: 'That is a big help at home.' },
      { t: '<span class="pic">🧱</span>Knock down a friend\u2019s tower', bin: 'not', why: 'That would make your friend sad.' },
      { t: '<span class="pic">🚫</span>Say "you can\u2019t play"', bin: 'not', why: 'Leaving people out is not kind.' },
      { t: '<span class="pic">🎨</span>Share your crayons', bin: 'kind', why: 'Sharing is kind.' }
    ]
  }));

  SS.add('uk-sq-me-challenge', SS.sequence({
    title: 'My challenge', intro: 'Put the steps of a challenge in order.',
    steps: [
      { t: '🤔 Choose a challenge', why: 'Pick something you want to try.' },
      { t: '📅 Decide how long', why: 'A week? A month? Decide with a grown-up.' },
      { t: '💪 Keep going', why: 'Do it again and again, even when it is hard.' },
      { t: '🎉 Tell your Drey', why: 'Share how it went.' }
    ]
  }));
})();
