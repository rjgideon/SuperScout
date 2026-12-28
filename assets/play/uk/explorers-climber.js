/* Activities for the UK Explorers Climber guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-climb-grade', SS.match({
    title: 'Which grade system?', intro: 'Match each grade to the kind of climbing it belongs to.',
    left: 'Grade', right: 'Type',
    pairs: [
      ['6A', 'Bouldering, Font grade', 'Font grades use a capital letter.'],
      ['V3', 'Bouldering, V grade', 'V grades start at V0.'],
      ['6a+', 'Indoor route or sport climb', 'French sport grades are lowercase, with + for in-between steps.']
    ]
  }));
  SS.add('uk-ex-climb-check', SS.sort({
    title: 'Safe to climb?', intro: 'Sort what you see before a climb.',
    bins: [{ id: 'ok', label: 'Good to go' }, { id: 'stop', label: 'Stop and fix it' }],
    cards: [
      { t: 'Helmet on and strap done up', bin: 'ok', why: 'Snug and fastened.' },
      { t: 'Screwgate karabiner with the gate screwed shut', bin: 'ok', why: 'That’s how it should be.' },
      { t: 'Harness waist belt sitting below the hips', bin: 'stop', why: 'It should sit above the hips so you can’t slip out.' },
      { t: 'A fuzzy, stiff section in the rope', bin: 'stop', why: 'That could be damage. Show the instructor.' },
      { t: 'Figure of eight knot finished and checked by your partner', bin: 'ok', why: 'Buddy checks catch mistakes.' }
    ]
  }));
})();
