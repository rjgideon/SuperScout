/* Activities for the UK Explorers Space guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-space-light', SS.sort({
    title: 'Dark sky friendly?', intro: 'Sort each light.',
    bins: [{ id: 'good', label: 'Dark sky friendly' }, { id: 'bad', label: 'Adds light pollution' }],
    cards: [
      { t: 'A shielded light that points down', bin: 'good', why: 'Light goes where it’s needed.' },
      { t: 'A floodlight pointing up at a building all night', bin: 'bad', why: 'Light spills into the sky.' },
      { t: 'An outside light on a motion sensor', bin: 'good', why: 'It’s only on when needed.' },
      { t: 'Bright garden lights left on until morning', bin: 'bad', why: 'Wasted light hides the stars.' }
    ]
  }));
  SS.add('uk-ex-space-grow', SS.quiz({
    title: 'Farming in space', intro: 'Questions on growing food off Earth.',
    qs: [
      { q: 'What do astronauts on the ISS grow crops in instead of soil?', a: ['Small pillows of growing material', 'Moon dust', 'Nothing, plants can’t grow there'], why: 'NASA’s Veggie unit uses plant pillows.' },
      { q: 'Why grow food in space?', a: ['Fresh food for long missions, far from resupply', 'To sell to Earth', 'Plants make spacecraft faster'], why: 'Long trips to the Moon or Mars need fresh food.' },
      { q: 'Why can’t a Mars rover be steered live like a remote-control car?', a: ['Signals take minutes to travel each way', 'Mars has no air', 'It’s too heavy'], why: 'The delay means rovers must do some things on their own.' }
    ]
  }));
})();
