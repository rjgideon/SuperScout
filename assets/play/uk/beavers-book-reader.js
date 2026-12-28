/* Activities for the Beavers Book Reader guide (UK, ages 6 to 8). Picture first, few words. Book care from Nal'ibali. */
(function () {
  "use strict";
  SS.add('uk-bv-book-care', SS.sort({
    title: 'Kind to books?', intro: 'Is it good for a book, or bad for a book?',
    bins: [{ id: 'good', label: '👍 Good for books' }, { id: 'bad', label: '👎 Bad for books' }],
    cards: [
      { t: '<span class="pic">🧼</span>Clean hands', bin: 'good', why: 'Clean, dry hands keep pages nice.' },
      { t: '<span class="pic">🔖</span>Use a bookmark', bin: 'good', why: 'A bookmark keeps your place without folding the page.' },
      { t: '<span class="pic">📚</span>Put it on the shelf', bin: 'good', why: 'Books stay safe on a shelf or in a box.' },
      { t: '<span class="pic">🤏</span>Turn pages gently', bin: 'good', why: 'Gentle turning stops pages tearing.' },
      { t: '<span class="pic">🧃</span>Drink next to it', bin: 'bad', why: 'Drinks can spill and spoil a book.' },
      { t: '<span class="pic">🍯</span>Sticky fingers', bin: 'bad', why: 'Sticky hands leave marks on pages.' },
      { t: '<span class="pic">🌧️</span>Leave it in the rain', bin: 'bad', why: 'Water makes pages wrinkly.' },
      { t: '<span class="pic">✏️</span>Scribble on pages', bin: 'bad', why: 'Draw on your own paper, not in the book.' }
    ]
  }));

  SS.add('uk-bv-book-cover', SS.quiz({
    title: 'What goes on a cover?', intro: 'Pick the best answer.',
    qs: [
      { q: '<span class="pic">🔤</span>Which words go on the front?', a: ['The title', 'Page 37'], why: 'The title tells you which book it is.' },
      { q: '<span class="pic">🖼️</span>What should the picture show?', a: ['Something from the story', 'Something random'], why: 'The picture gives a clue about the story.' },
      { q: '<span class="pic">✍️</span>Who wrote the book?', a: ['The author', 'The reader'], why: 'The author\u2019s name goes on the cover too.' },
      { q: '<span class="pic">🌈</span>How do you make it eye-catching?', a: ['Bright colours and a big picture', 'Lots of tiny writing'], why: 'Bold colours and pictures catch people\u2019s eye.' }
    ]
  }));
})();
