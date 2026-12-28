/* Activities for the UK Explorers Action Sports guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-as-kit', SS.sort({
    title: 'Ready to ride?', intro: 'Sort each check before a skate or BMX session.',
    bins: [{ id: 'ok', label: 'Good to go' }, { id: 'fix', label: 'Fix it first' }],
    cards: [
      { t: 'Helmet fitted and strap done up', bin: 'ok', why: 'A snug, fastened helmet.' },
      { t: 'Loose wheel nut on your board', bin: 'fix', why: 'Tighten it before you ride.' },
      { t: 'Brakes checked on your BMX', bin: 'ok', why: 'Brakes first, every time.' },
      { t: 'Riding in flip-flops', bin: 'fix', why: 'Wear flat, grippy shoes.' },
      { t: 'Wrist guards on for a beginner session', bin: 'ok', why: 'Wrists are often hurt in falls.' }
    ]
  }));
})();
