/* Activities for the Cubs Personal challenge award (UK, ages 8 to 10 and a half). Example challenges from the official page. */
(function () {
  "use strict";
  SS.add('uk-cb-pers-good', SS.sort({
    title: 'Is it a good challenge?', intro: 'Imagine a Cub who can already tie their shoes but finds mornings hard. Tap where each idea fits for them.',
    bins: [{ id: 'easy', label: '😴 Too easy', hint: 'They can already do it.' }, { id: 'good', label: '💪 Good challenge', hint: 'Hard, but they can do it with effort.' }],
    cards: [
      { t: '<span class="pic">🪥</span>Brush teeth twice a day for two weeks', bin: 'good', why: 'It takes remembering every day.' },
      { t: '<span class="pic">👟</span>Tie their shoes once', bin: 'easy', why: 'They can already do it, so it\u2019s not a challenge.' },
      { t: '<span class="pic">🎒</span>Bring the right kit every week for a term', bin: 'good', why: 'Hard for someone who finds mornings hard.' },
      { t: '<span class="pic">🐟</span>Feed the pet every morning for a week', bin: 'good', why: 'A good challenge for someone who rushes in the morning.' },
      { t: '<span class="pic">📺</span>Watch a film', bin: 'easy', why: 'That\u2019s fun, but not a challenge.' },
      { t: '<span class="pic">⏰</span>Get dressed before breakfast all week', bin: 'good', why: 'Hard for them, but they can do it.' }
    ]
  }));

  SS.add('uk-cb-pers-where', SS.match({
    title: 'Home, school or Cubs?', intro: 'Challenges can be about any part of your life. Tap a challenge, then where it happens.', left: 'Challenge', right: 'Where',
    pairs: [
      ['<span class="pic">🐕</span>Feed your pet every morning', 'Home', 'Pets are looked after at home.'],
      ['<span class="pic">🤝</span>Look after a new Cub', 'Cubs', 'This happens at Pack meetings.'],
      ['<span class="pic">🏕️</span>Try all the food at camp', 'Cub camp', 'An example from the official page.'],
      ['<span class="pic">📚</span>Read to the class', 'School', 'A challenge can be about school too.']
    ]
  }));

  SS.add('uk-cb-pers-steps', SS.sequence({
    title: 'Your challenge, step by step', intro: 'Put the steps in order.',
    steps: [
      { t: '🤔 Think of something you find hard', why: 'A challenge should stretch you.' },
      { t: '💬 Agree it with your leader', why: 'Your leader also picks your second challenge.' },
      { t: '📅 Do it for as long as you agreed', why: 'Keep going, even on hard days.' },
      { t: '🗣️ Tell your leader how it went', why: 'They decide when it\u2019s done.' }
    ]
  }));
})();
