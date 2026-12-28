/* Activities for the Cubs Pioneer guide (UK, ages 8 to 10 and a half). Knot uses from the Scout Adventures simple knots guide. */
(function () {
  "use strict";
  SS.add('uk-cb-pion-knots', SS.match({
    title: 'Which knot does the job?', intro: 'Tap a job, then tap the knot for it.', left: 'Job', right: 'Knot',
    pairs: [
      ['<span class="pic">🎀</span>Join two same ropes', 'Reef knot', 'A reef knot joins two ends of the same kind and size.'],
      ['<span class="pic">🛑</span>Stop a rope slipping', 'Figure of eight', 'A figure of eight is a stopper knot.'],
      ['<span class="pic">🧶</span>Join a thick and a thin rope', 'Sheet bend', 'A sheet bend joins ropes of different thickness.'],
      ['<span class="pic">⭕</span>A loop that won\u2019t slip', 'Bowline', 'A bowline makes a loop that holds its size.'],
      ['<span class="pic">🪵</span>Start a lashing', 'Clove hitch', 'Lashings often start with a clove hitch.']
    ]
  }));

  SS.add('uk-cb-pion-game', SS.sort({
    title: 'Knot or hitch?', intro: 'A knot joins or ties rope to itself. A hitch ties rope to something else. Sort them.',
    bins: [{ id: 'knot', label: '🪢 Knot' }, { id: 'hitch', label: '🪵 Hitch' }],
    cards: [
      { t: '<span class="pic">🎀</span>Reef knot', bin: 'knot', why: 'It joins two rope ends together.' },
      { t: '<span class="pic">8️⃣</span>Figure of eight', bin: 'knot', why: 'It\u2019s a stopper knot in the rope itself.' },
      { t: '<span class="pic">🧶</span>Sheet bend', bin: 'knot', why: 'It joins two ropes.' },
      { t: '<span class="pic">⭕</span>Bowline', bin: 'knot', why: 'It makes a loop in the end of the rope.' },
      { t: '<span class="pic">🪵</span>Clove hitch', bin: 'hitch', why: 'It ties a rope round a pole or post.' },
      { t: '<span class="pic">🔄</span>Round turn and two half hitches', bin: 'hitch', why: 'It fixes a rope firmly to a post or ring.' },
      { t: '<span class="pic">🐄</span>Cow hitch', bin: 'hitch', why: 'It fixes a rope to a pole or ring.' }
    ]
  }));

  SS.add('uk-cb-pion-build', SS.sequence({
    title: 'Build it safely', intro: 'Put the building steps in order.',
    steps: [
      { t: '📝 Plan what to build', why: 'Count the poles and pick your lashings first.' },
      { t: '🔍 Check ropes and poles', why: 'Frayed rope or cracked poles can break.' },
      { t: '🪵 Carry long poles in twos', why: 'Two people stop poles swinging into anyone.' },
      { t: '🪢 Tie your lashings tight', why: 'Tight lashings stop the build wobbling.' },
      { t: '✅ A leader checks it', why: 'A leader checks it\u2019s steady before anyone uses it.' },
      { t: '🧹 Coil and tidy the ropes', why: 'Loose ropes and poles trip people up.' }
    ]
  }));
})();
