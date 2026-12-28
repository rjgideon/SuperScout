/* Activities for the Cubs Sports Enthusiast guide (UK, ages 8 to 10 and a half). Follows the badge's own parts; no sport facts needed. */
(function () {
  "use strict";
  SS.add('uk-cb-spt-follow', SS.sort({
    title: 'Which badge part is it?', intro: 'Sort each thing you might find out about your sport.',
    bins: [{ id: 'rules', label: '📏 Rules' }, { id: 'kit', label: '🎒 Equipment' }, { id: 'events', label: '🏆 Events' }],
    cards: [
      { t: '<span class="pic">🔢</span>How you score points', bin: 'rules', why: 'Scoring is part of the rules.' },
      { t: '<span class="pic">🟨</span>What a foul is', bin: 'rules', why: 'What isn\u2019t allowed is in the rules.' },
      { t: '<span class="pic">⏱️</span>How long a game lasts', bin: 'rules', why: 'The rules say how long a game is.' },
      { t: '<span class="pic">👟</span>Special shoes', bin: 'kit', why: 'Footwear is part of the kit.' },
      { t: '<span class="pic">⛑️</span>Pads or a helmet', bin: 'kit', why: 'Safety kit is equipment.' },
      { t: '<span class="pic">⚽</span>The ball', bin: 'kit', why: 'What you play with is equipment.' },
      { t: '<span class="pic">📅</span>The big final each year', bin: 'events', why: 'Finals are major events.' },
      { t: '<span class="pic">🌍</span>A world championship', bin: 'events', why: 'World competitions are major events.' }
    ]
  }));

  SS.add('uk-cb-spt-keepup', SS.quiz({
    title: 'Keeping up with your sport', intro: 'Pick the best answer.',
    qs: [
      { q: '<span class="pic">📓</span>What helps you remember three months of results?', a: ['A sports diary', 'Just trying to remember'], why: 'Writing results down helps you spot what changed.' },
      { q: '<span class="pic">🎟️</span>You haven\u2019t been to a live event. Can you still do the badge?', a: ['Yes, explain how you keep up', 'No, you must go'], why: 'The badge lets you explain how you keep up instead.' },
      { q: '<span class="pic">💬</span>A sports website has a chat. What do you do?', a: ['Ask a trusted grown-up first', 'Join in and share your name'], why: 'A trusted adult should help with anything online that has chat.' },
      { q: '<span class="pic">🗣️</span>How do you know you understand the rules?', a: ['Explain them so a grown-up follows', 'Read them once'], why: 'If you can explain it clearly, you\u2019ve got it.' }
    ]
  }));
})();
