/* Activities for the UK Explorers Moving On Award guide. Rules from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-move-opt', SS.quiz({
    title: 'Moving On check', intro: 'Which of these count for part 2?',
    qs: [
      { q: 'You\u2019re 17 and go to three joint Explorer and Network events. Does it count?', a: ['Yes', 'No, you must be 18'], why: 'Three joint Explorer and Network events is option A.' },
      { q: 'You turn 18 and start as an adult volunteer with Cubs, beginning the checks and training. Does it count?', a: ['Yes', 'No'], why: 'Becoming an adult volunteer after 18 is part of option B.' },
      { q: 'When should you explore your options?', a: ['In the six months before you leave Explorers', 'In your first week in Explorers', 'After you\u2019ve left'], why: 'The official page says the six months before you leave.' }
    ]
  }));
})();
