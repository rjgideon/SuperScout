/* Activities for the UK Explorer Belt guide. Rules from the official Explorer Belt page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-belt-prep', SS.quiz({
    title: 'Explorer Belt check', intro: 'Know the numbers before you plan.',
    qs: [
      { q: 'How long is the expedition?', a: ['Ten days', 'Five days', 'A month'], why: 'A ten-day expedition outside the UK.' },
      { q: 'How many hours of travel over the ten days?', a: ['At least 50', 'At least 10', 'At least 100'], why: 'At least 50 hours of travel.' },
      { q: 'How many projects?', a: ['One major and at least ten minor', 'Five minor', 'Just one'], why: 'One major project and at least ten minor ones.' },
      { q: 'You\u2019re 17. What kind of expedition?', a: ['An organised one with an in-country leadership team', 'Self-led, anywhere', 'You can\u2019t go until 18'], why: 'Those aged 16 to 18 join an organised expedition.' },
      { q: 'What\u2019s the smallest team that can finish?', a: ['Two, from a start of at least three', 'One', 'Five'], why: 'Teams start with at least three, and at least two must finish.' }
    ]
  }));
})();
