/* Activities for Community Impact stage 1 (UK staged badge, written for ages 4 to 10½). Picture first.
   Steps and hours from the official stage 1 page. */
(function () {
  "use strict";
  SS.add('uk-st-ci-need', SS.match({
    title: 'A problem and a way to help', intro: 'Tap a problem, then tap a way your group could help.', left: 'Problem', right: 'Help',
    pairs: [
      ['<span class="pic">🗑️</span>Litter in the park', 'A litter pick with leaders', 'Cleaner parks are safer for people and animals.'],
      ['<span class="pic">💌</span>People feeling lonely', 'Make cards or visit with your group', 'A card can make someone\u2019s day.'],
      ['<span class="pic">🥫</span>Families short of food', 'Collect tins for a food bank', 'Food banks share food with people who need it.'],
      ['<span class="pic">🐝</span>Not many flowers for bees', 'Plant flowers', 'Flowers give bees food.']
    ]
  }));

  SS.add('uk-st-ci-steps', SS.sequence({
    title: 'The five steps', intro: 'Put the five steps of the badge in order.',
    steps: [
      { t: '🔍 Find a need', why: 'Look for problems in your community.' },
      { t: '🗺️ Make a plan', why: 'Choose one problem with your group.' },
      { t: '🤝 Take action', why: 'Help for at least four hours over three months.' },
      { t: '💭 Look back', why: 'Talk about what you learned and how you helped.' },
      { t: '📣 Tell others', why: 'Show people why it matters and how they can help.' }
    ]
  }));

  SS.add('uk-st-ci-time', SS.quiz({
    title: 'How long?', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">⏰</span>How many hours do you help, at least?', a: ['4 hours', '1 hour', '40 hours'], why: 'Stage 1 asks for at least four hours.' },
      { q: '<span class="pic">🗓️</span>Over how long?', a: ['3 months', '1 day', '3 years'], why: 'Stage 1 runs over three months.' },
      { q: '<span class="pic">🧩</span>Do you help on your own or with others?', a: ['With your group', 'All on my own'], why: 'You work as a team with your group.' },
      { q: '<span class="pic">📅</span>Is it better to spread it out?', a: ['Yes, a bit each month', 'No, all in one go'], why: 'The stage page says spreading it out makes more difference.' }
    ]
  }));
})();
