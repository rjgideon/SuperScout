/* Activities for the UK Explorers Membership Award guide. */
(function () {
  "use strict";
  SS.add('uk-ex-mem-level', SS.sort({
    title: 'Local, national or international?', intro: 'Sort each part of Scouting.',
    bins: [{ id: 'local', label: 'Local' }, { id: 'nat', label: 'National' }, { id: 'int', label: 'International' }],
    cards: [
      { t: 'Your Explorer Unit', bin: 'local', why: 'Where you meet.' },
      { t: 'Your District', bin: 'local', why: 'Groups and Units near you.' },
      { t: 'The Scout Association', bin: 'nat', why: 'Scouts across the UK.' },
      { t: 'The World Organization of the Scout Movement', bin: 'int', why: 'Scouting worldwide.' },
      { t: 'A World Scout Jamboree', bin: 'int', why: 'Scouts from many countries camp together.' }
    ]
  }));
})();
