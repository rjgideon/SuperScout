/* Activities for the UK Explorers Hobbies guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-hob-goal', SS.sort({
    title: 'Good goal?', intro: 'A good goal is specific, measurable and has a date. Sort these.',
    bins: [{ id: 'good', label: 'Good goal' }, { id: 'vague', label: 'Too vague' }],
    cards: [
      { t: 'Finish a 1,000-piece puzzle by the end of March', bin: 'good', why: 'Specific, measurable, dated.' },
      { t: 'Get better at guitar', bin: 'vague', why: 'Better by how much, by when?' },
      { t: 'Learn three new songs and play them at the April Unit night', bin: 'good', why: 'Clear target and date.' },
      { t: 'Do more drawing', bin: 'vague', why: 'How much more?' }
    ]
  }));
})();
