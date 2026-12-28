/* Activities for the UK Explorers Exploration guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-expl-row', SS.match({
    title: 'Which path?', intro: 'Match each waymark colour to its path.',
    left: 'Waymark', right: 'Path',
    pairs: [
      ['Yellow arrow', 'Footpath: walkers only', 'Yellow means walkers.'],
      ['Blue arrow', 'Bridleway: walkers, riders, cyclists', 'Blue adds horses and bikes.'],
      ['Purple arrow', 'Restricted byway: no motor vehicles', 'Purple adds horse-drawn vehicles.'],
      ['Red arrow', 'Byway open to all traffic', 'Red allows motor vehicles too.']
    ]
  }));
  SS.add('uk-ex-expl-cycle', SS.sort({
    title: 'Can you cycle here?', intro: 'Sort each path.',
    bins: [{ id: 'yes', label: 'You can cycle' }, { id: 'no', label: 'No cycling' }],
    cards: [
      { t: 'A bridleway', bin: 'yes', why: 'Cyclists may use bridleways, giving way to walkers and riders.' },
      { t: 'A restricted byway', bin: 'yes', why: 'Allowed.' },
      { t: 'A byway open to all traffic', bin: 'yes', why: 'Allowed.' },
      { t: 'A public footpath', bin: 'no', why: 'Footpaths are for walkers.' }
    ]
  }));
})();
