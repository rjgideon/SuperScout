/* Activities for the UK Explorers Pioneering guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-pio-lash', SS.match({
    title: 'Which lashing?', intro: 'Match each job to the lashing that does it.',
    left: 'Job', right: 'Lashing',
    pairs: [
      ['Joining two poles at right angles', 'Square lashing', 'The everyday lashing for frames.'],
      ['Pulling together two poles that cross but don’t touch', 'Diagonal lashing', 'Used to stop a frame twisting.'],
      ['Joining two poles to make sheer legs or an A-frame', 'Sheer lashing', 'Lets the two poles open like scissors.']
    ]
  }));
  SS.add('uk-ex-pio-tri', SS.quiz({
    title: 'Why triangles?', intro: 'Engineering for your bridge.',
    qs: [
      { q: 'Why are triangles used in bridges and towers?', a: ['A triangle can’t change shape unless a side changes length', 'They use less rope', 'They look better'], why: 'A square can squash into a diamond. A triangle can’t.' },
      { q: 'Your lolly-stick bridge sags in the middle. What helps most?', a: ['Add diagonal pieces to make triangles', 'Add more rubber bands at the ends', 'Make it longer'], why: 'Diagonal bracing makes triangles and stops sagging.' },
      { q: 'Before anyone climbs on a camp structure, who checks it?', a: ['An adult', 'The person who built it', 'Nobody, if it looks fine'], why: 'An adult checks every structure before it’s used.' }
    ]
  }));
})();
