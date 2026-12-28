/* Activities for the Cubs Athletics Plus guide (UK, ages 8 to 10 and a half). Points from the official badge page. */
(function () {
  "use strict";
  SS.add('uk-cb-athp-score', SS.quiz({
    title: 'Points maths', intro: 'Use the table to work out the points.',
    qs: [
      { q: '<span class="pic">⏱️</span>50 m sprint in 10 seconds', a: ['2 points', '3 points', '1 point'], why: '10 seconds is the 2 point time. 9 seconds gets 3.' },
      { q: '<span class="pic">🏏</span>Cricket ball thrown 25 m', a: ['3 points', '2 points', '1 point'], why: '25 metres is the 3 point distance.' },
      { q: '<span class="pic">📏</span>Long jump of 2 m', a: ['1 point', '2 points', '3 points'], why: '2 metres gets 1 point. 2.5 metres gets 2.' },
      { q: '<span class="pic">➕</span>Best four are 3, 2, 2 and 1', a: ['8 points: earned!', '7 points: not yet'], why: '3 + 2 + 2 + 1 = 8. You need 8 or more.' },
      { q: '<span class="pic">➕</span>Best four are 2, 2, 2 and 1', a: ['7 points: not yet', '8 points: earned!'], why: '2 + 2 + 2 + 1 = 7. One more point needed.' }
    ]
  }));

  SS.add('uk-cb-athp-better', SS.sort({
    title: 'Which is better?', intro: 'For each event, is a bigger number better, or a smaller one?',
    bins: [{ id: 'low', label: '⬇️ Smaller is better' }, { id: 'high', label: '⬆️ Bigger is better' }],
    cards: [
      { t: '<span class="pic">👟</span>50 m sprint time', bin: 'low', why: 'Fewer seconds means you ran faster.' },
      { t: '<span class="pic">🪢</span>Skipping race time', bin: 'low', why: 'A quicker time scores more points.' },
      { t: '<span class="pic">🔁</span>Relay time', bin: 'low', why: 'The team with the smallest time is fastest.' },
      { t: '<span class="pic">🏏</span>Cricket ball throw', bin: 'high', why: 'Further throws score more.' },
      { t: '<span class="pic">🦘</span>Long jump', bin: 'high', why: 'A longer jump scores more.' },
      { t: '<span class="pic">⬆️</span>High jump', bin: 'high', why: 'Higher is better.' },
      { t: '<span class="pic">🧱</span>Sargent jump', bin: 'high', why: 'A bigger gap on the wall means a higher jump.' }
    ]
  }));
})();
