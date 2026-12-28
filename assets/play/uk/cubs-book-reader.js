/* Activities for the Cubs Book Reader guide (UK, ages 8 to 10 and a half). Review tips from BookTrust. */
(function () {
  "use strict";
  SS.add('uk-cb-book-fiction', SS.sort({
    title: 'Fiction or non-fiction?', intro: 'Is it a made-up story, or true facts? Tap where it goes.',
    bins: [{ id: 'fic', label: '🐉 Fiction', hint: 'Made-up story' }, { id: 'non', label: '🔬 Non-fiction', hint: 'True facts' }],
    cards: [
      { t: '<span class="pic">🧙</span>A wizard school adventure', bin: 'fic', why: 'Wizards are made up, so it\u2019s fiction.' },
      { t: '<span class="pic">🦖</span>A guide to real dinosaurs', bin: 'non', why: 'It tells you facts, so it\u2019s non-fiction.' },
      { t: '<span class="pic">🐻</span>A talking bear\u2019s holiday', bin: 'fic', why: 'Bears don\u2019t talk. It\u2019s a story.' },
      { t: '<span class="pic">🍳</span>A cookbook', bin: 'non', why: 'Recipes are real instructions.' },
      { t: '<span class="pic">🪐</span>Facts about the planets', bin: 'non', why: 'True facts about space.' },
      { t: '<span class="pic">💰</span>A pirate treasure hunt story', bin: 'fic', why: 'An invented adventure is fiction.' },
      { t: '<span class="pic">🗺️</span>An atlas', bin: 'non', why: 'Maps of real places are non-fiction.' }
    ]
  }));

  SS.add('uk-cb-book-care', SS.quiz({
    title: 'Book care', intro: 'Pick the best way to look after a book.',
    qs: [
      { q: '<span class="pic">🔖</span>You need to stop reading', a: ['Use a bookmark', 'Fold the page corner'], why: 'Folding corners damages the pages.' },
      { q: '<span class="pic">🍫</span>You\u2019re eating chocolate', a: ['Wash my hands before I read', 'Read with sticky fingers'], why: 'Sticky marks don\u2019t come off.' },
      { q: '<span class="pic">🌧️</span>It\u2019s raining on the walk home', a: ['Keep the book in my bag', 'Carry it in my hand'], why: 'Wet pages wrinkle and stick.' },
      { q: '<span class="pic">🐶</span>Your dog wants to play', a: ['Put the book up high', 'Leave it on the floor'], why: 'Pets can chew or tear books.' }
    ]
  }));

  SS.add('uk-cb-book-words', SS.match({
    title: 'Thesaurus words', intro: 'A thesaurus finds words that mean the same. Tap a word, then its match.', left: 'Word', right: 'Same meaning',
    pairs: [
      ['<span class="pic">😀</span>Happy', 'Cheerful', 'Both mean feeling good.'],
      ['<span class="pic">🐘</span>Big', 'Huge', 'Huge means very big.'],
      ['<span class="pic">🐇</span>Fast', 'Quick', 'Both mean speedy.'],
      ['<span class="pic">🥶</span>Cold', 'Chilly', 'Chilly means a bit cold.'],
      ['<span class="pic">🤫</span>Quiet', 'Silent', 'Silent means no sound at all.']
    ]
  }));

  SS.add('uk-cb-book-review', SS.sequence({
    title: 'Build a review', intro: 'Put BookTrust\u2019s review tips in order.',
    steps: [
      { t: '📖 Say what it\u2019s about, with no spoilers', why: 'A sentence or two is enough.' },
      { t: '👍 What you liked', why: 'A favourite character or part, or what made you laugh.' },
      { t: '👎 What you didn\u2019t like', why: 'Be honest, and say why.' },
      { t: '🎯 Who would enjoy it', why: 'Say what kind of reader would love it.' },
      { t: '⭐ A mark out of five, if you like', why: 'A rating is optional.' }
    ]
  }));
})();
