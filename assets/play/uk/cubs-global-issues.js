/* Activities for the Cubs Global Issues guide (UK, ages 8 to 10½). Clean water from UNICEF UK; grab bag from North Northamptonshire Council; reduce, reuse, recycle from Recycle Now. */
(function () {
  "use strict";
  SS.add('uk-cb-glob-water', SS.quiz({
    title: 'Why clean water matters', intro: 'What do you know about clean water?',
    qs: [
      { q: '<span class="pic">🚰</span>What can dirty water spread?', a: ['Illnesses like cholera', 'Nothing at all'], why: 'Dirty water spreads diseases such as cholera and typhoid.' },
      { q: '<span class="pic">🏫</span>Why might a child miss school?', a: ['To fetch water from far away', 'Because water is boring'], why: 'In some places children spend hours collecting water.' },
      { q: '<span class="pic">🏥</span>Where does UNICEF help bring safe water?', a: ['Homes, schools and health centres', 'Only swimming pools'], why: 'Safe water matters most where people live, learn and get well.' }
    ]
  }));

  SS.add('uk-cb-glob-rrr', SS.sort({
    title: 'Reduce, reuse or recycle?', intro: 'Which one is each idea?',
    bins: [{ id: 'red', label: '✋ Reduce' }, { id: 'reu', label: '🔁 Reuse' }, { id: 'rec', label: '♻️ Recycle' }],
    cards: [
      { t: '<span class="pic">🚰</span>Bring a refillable bottle', bin: 'red', why: 'No bottle to throw away.' },
      { t: '<span class="pic">🍱</span>Snacks in a lunchbox', bin: 'red', why: 'Less wrapping to bin.' },
      { t: '<span class="pic">🫙</span>Jam jar for paint pots', bin: 'reu', why: 'Using it again before it\u2019s thrown away.' },
      { t: '<span class="pic">📦</span>Old boxes for models', bin: 'reu', why: 'Crafts give boxes a second life.' },
      { t: '<span class="pic">🥫</span>Rinse cans for the bin', bin: 'rec', why: 'Clean cans can be recycled.' },
      { t: '<span class="pic">📰</span>Paper in the recycling', bin: 'rec', why: 'Paper and card can be made into new paper.' }
    ]
  }));

  SS.add('uk-cb-glob-bag', SS.sort({
    title: 'Pack a grab bag', intro: 'A flood is coming. What goes in your grab bag?',
    bins: [{ id: 'in', label: '🎒 In the bag' }, { id: 'out', label: '🏠 Leave it' }],
    cards: [
      { t: '<span class="pic">💧</span>Drinking water', bin: 'in', why: 'Clean water may be hard to find.' },
      { t: '<span class="pic">🔦</span>Torch and batteries', bin: 'in', why: 'The power may go off.' },
      { t: '<span class="pic">🧥</span>Warm clothes', bin: 'in', why: 'You may be outside or somewhere cold.' },
      { t: '<span class="pic">💊</span>Medicine you need', bin: 'in', why: 'People must keep taking their medicine.' },
      { t: '<span class="pic">🩹</span>First aid kit', bin: 'in', why: 'For small injuries.' },
      { t: '<span class="pic">🎮</span>Games console', bin: 'out', why: 'Heavy and needs power. Not important.' },
      { t: '<span class="pic">🧸</span>Every toy you own', bin: 'out', why: 'Too much to carry. Maybe one small comfort toy.' }
    ]
  }));
})();
