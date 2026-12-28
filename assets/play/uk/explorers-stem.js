/* Activities for the UK Explorers S.T.E.M. guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-stem-energy', SS.quiz({
    title: 'Camp energy maths', intro: 'Energy (Wh) = power (W) × time (hours).',
    qs: [
      { q: 'A 5 W lamp on for 4 hours uses how much energy?', a: ['20 Wh', '9 Wh', '1.25 Wh'], why: '5 × 4 = 20.' },
      { q: 'Charging four phones uses about 15 Wh each. Total?', a: ['60 Wh', '19 Wh', '15 Wh'], why: '4 × 15 = 60.' },
      { q: 'Your power bank holds 100 Wh. Can it cover a 20 Wh lamp and 60 Wh of phones?', a: ['Yes, with 20 Wh to spare', 'No', 'Only the lamp'], why: '20 + 60 = 80, which is less than 100.' }
    ]
  }));
  SS.add('uk-ex-stem-turbine', SS.sequence({
    title: 'Inside a gas turbine', intro: 'Put the stages in order.',
    steps: [
      { t: 'Air is sucked in at the front', why: 'The intake.' },
      { t: 'The compressor squeezes the air', why: 'Squeezed air burns better.' },
      { t: 'Fuel burns in the squeezed air', why: 'The combustion chamber.' },
      { t: 'Hot gas spins the turbine blades', why: 'That spin drives the compressor and a generator or fan.' },
      { t: 'Exhaust leaves at the back', why: 'In a jet, this pushes the plane forward.' }
    ]
  }));
})();
