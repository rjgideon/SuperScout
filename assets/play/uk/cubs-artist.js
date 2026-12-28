/* Activities for the Cubs Artist guide (UK, ages 8 to 10 and a half). Art terms from Tate. */
(function () {
  "use strict";
  SS.add('uk-cb-art-types', SS.sort({
    title: 'Still life or landscape?', intro: 'Tap where each picture idea belongs.',
    bins: [{ id: 'still', label: '🍎 Still life' }, { id: 'land', label: '⛰️ Landscape' }],
    cards: [
      { t: '<span class="pic">🍐</span>A bowl of pears', bin: 'still', why: 'Fruit on a table doesn\u2019t move. That\u2019s a still life.' },
      { t: '<span class="pic">💐</span>Flowers in a vase', bin: 'still', why: 'Flowers are a classic still life.' },
      { t: '<span class="pic">🫖</span>A teapot and cups', bin: 'still', why: 'Objects set out on a table make a still life.' },
      { t: '<span class="pic">🌊</span>Waves on a beach', bin: 'land', why: 'Natural scenery like the sea is a landscape.' },
      { t: '<span class="pic">🌲</span>A forest in autumn', bin: 'land', why: 'Trees and hills are landscape subjects.' },
      { t: '<span class="pic">🏔️</span>Snowy mountains', bin: 'land', why: 'A wide view of nature is a landscape.' },
      { t: '<span class="pic">🐚</span>Shells on a cloth', bin: 'still', why: 'Shells don\u2019t move, so this is a still life.' }
    ]
  }));

  SS.add('uk-cb-art-poster', SS.quiz({
    title: 'Poster check', intro: 'Pick the better poster idea.',
    qs: [
      { q: '<span class="pic">🔠</span>The words', a: ['Big and easy to read from far away', 'Tiny writing all over'], why: 'People walk past posters. Big words get read.' },
      { q: '<span class="pic">📅</span>What to include', a: ['What, when and where', 'Just the word \u201cCubs\u201d'], why: 'People need to know where to go and when.' },
      { q: '<span class="pic">🖼️</span>The picture', a: ['One bold picture', 'Twenty tiny pictures'], why: 'One strong picture catches the eye.' },
      { q: '<span class="pic">✏️</span>Before you start', a: ['Sketch a plan on scrap paper', 'Start in pen and hope'], why: 'A quick plan saves mistakes.' }
    ]
  }));

  SS.add('uk-cb-art-video', SS.sequence({
    title: 'Making a video', intro: 'Put the steps in a good order.',
    steps: [
      { t: '💡 Pick a subject you like', why: 'You\u2019ll make a better video about something you enjoy.' },
      { t: '📝 Plan the beginning, middle and end', why: 'A plan tells you what to film.' },
      { t: '🙋 Ask anyone you film if that\u2019s OK', why: 'Always ask before you film a person.' },
      { t: '🎥 Film your shots', why: 'Hold the camera steady.' },
      { t: '✂️ Edit and add a title', why: 'Cut the bits you don\u2019t need.' },
      { t: '👀 Show a trusted adult before sharing', why: 'A grown-up checks it before it goes anywhere.' }
    ]
  }));
})();
