/* Activities for the UK Explorers Caving guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-cave-form', SS.sequence({
    title: 'How a cave forms', intro: 'Put the steps in order.',
    steps: [
      { t: 'Rain soaks up carbon dioxide from the air and soil', why: 'It becomes a weak acid.' },
      { t: 'The acid seeps into cracks in the limestone', why: 'Joints and layers are the weak spots.' },
      { t: 'It slowly dissolves the rock, widening cracks into passages', why: 'This takes a very long time.' },
      { t: 'Streams flow through and come out at springs', why: 'Like Cheddar and Wookey Hole.' },
      { t: 'Older passages are left dry as water finds lower routes', why: 'That’s why caves have levels.' }
    ]
  }));
  SS.add('uk-ex-cave-resp', SS.sort({
    title: 'Responsible caver?', intro: 'Sort each choice.',
    bins: [{ id: 'yes', label: 'Responsible' }, { id: 'no', label: 'Not responsible' }],
    cards: [
      { t: 'Looking at formations without touching them', bin: 'yes', why: 'Touching can stop them growing or break them.' },
      { t: 'Taking a small stalactite as a souvenir', bin: 'no', why: 'Never remove anything.' },
      { t: 'Moving quietly past roosting bats', bin: 'yes', why: 'Disturbing them can harm them.' },
      { t: 'Taking all your rubbish out with you', bin: 'yes', why: 'Leave nothing behind.' },
      { t: 'Going in without telling anyone your plan', bin: 'no', why: 'Always leave a call-out time with someone.' }
    ]
  }));
})();
