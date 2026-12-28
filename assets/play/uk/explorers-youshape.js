/* Activities for the UK Explorers YouShape Award guide. */
(function () {
  "use strict";
  SS.add('uk-ex-ys-goal', SS.sort({
    title: 'Is it a YouShape goal?', intro: 'A good goal is one clear thing for Explorers in your District, with a date. Sort these.',
    bins: [{ id: 'good', label: 'Good goal' }, { id: 'fix', label: 'Needs work' }],
    cards: [
      { t: 'Run a first aid skills night for three Units by March', bin: 'good', why: 'Clear, useful to others, with a date.' },
      { t: 'Make Explorers better', bin: 'fix', why: 'Too vague: better how?' },
      { t: 'Set up a District Explorer climbing session every month from April', bin: 'good', why: 'Specific and others will notice.' },
      { t: 'Do some stuff with my friends', bin: 'fix', why: 'No clear change or delivery.' },
      { t: 'Start an Explorer forum that meets each term to plan District events', bin: 'good', why: 'Changes how Explorers runs.' }
    ]
  }));
})();
