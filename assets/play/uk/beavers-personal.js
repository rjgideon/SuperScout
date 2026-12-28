/* Activities for the Beavers Personal Challenge award (UK, ages 6 to 8). Planning games, picture first. */
(function () {
  "use strict";
  SS.add('uk-bv-pers-good', SS.sort({
    title: 'Is it a good challenge?', intro: 'A good challenge is a bit hard, takes effort, and you can do it. Sort these ideas.',
    bins: [{ id: 'good', label: '💪 Good challenge', hint: 'Hard, but you can do it' }, { id: 'easy', label: '😴 Too easy' }, { id: 'no', label: '⛔ Not safe or not possible' }],
    cards: [
      { t: '<span class="pic">🪥</span>Brush teeth twice a day for two weeks', bin: 'good', why: 'Remembering every day for two weeks takes effort.' },
      { t: '<span class="pic">🐱</span>Feed my pet every morning for a week', bin: 'good', why: 'You have to remember every single morning.' },
      { t: '<span class="pic">🧣</span>Bring my scarf every week for a term', bin: 'good', why: 'A whole term of remembering is a real challenge.' },
      { t: '<span class="pic">🤝</span>Look after a new Beaver', bin: 'good', why: 'Helping someone new takes kindness and patience.' },
      { t: '<span class="pic">📺</span>Watch one cartoon', bin: 'easy', why: 'That\u2019s fun, but it takes no effort.' },
      { t: '<span class="pic">🛋️</span>Sit on the sofa', bin: 'easy', why: 'Too easy. A challenge should stretch you.' },
      { t: '<span class="pic">🚀</span>Fly to the Moon by Friday', bin: 'no', why: 'A good challenge is something you really can do.' },
      { t: '<span class="pic">🔥</span>Light a fire on my own', bin: 'no', why: 'Never on your own. Fires always need a grown-up.' }
    ]
  }));

  SS.add('uk-bv-pers-plan', SS.sequence({
    title: 'Plan your challenge', intro: 'Put the steps in order.',
    steps: [
      { t: '💭 Think what feels a bit hard', why: 'Your challenge is about you.' },
      { t: '🗣️ Agree it with your leader', why: 'You pick one and your leader picks one.' },
      { t: '📅 Do it, day by day', why: 'Keep trying, even when it\u2019s tricky.' },
      { t: '⭐ Tell your leader how it went', why: 'Your leader agrees when it\u2019s done.' }
    ]
  }));
})();
