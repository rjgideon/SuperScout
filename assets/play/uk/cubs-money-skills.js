/* Activities for the Cubs Money Skills guide (UK, ages 8 to 10½). Exchange from the Post Office, ad rules from the ASA, scams from Childnet and MoneyHelper, banknote checks from the Bank of England. */
(function () {
  "use strict";
  SS.add('uk-cb-money-swap', SS.sequence({
    title: 'Changing money for camp', intro: 'A Scout from abroad is coming to camp in the UK. Put their steps in order.',
    steps: [
      { t: '🧮 Work out how much they\u2019ll need', why: 'Plan first: snacks, the camp shop, souvenirs.' },
      { t: '🔎 Compare exchange rates and fees', why: 'Different places give different amounts of pounds.' },
      { t: '🏤 Change the money somewhere good value', why: 'Airports are usually the most expensive place to change money.' },
      { t: '💷 Count the pounds they get', why: 'Check it\u2019s the right amount before leaving.' },
      { t: '🏕️ Keep it safe at camp', why: 'A leader can help look after it.' }
    ]
  }));

  SS.add('uk-cb-money-why', SS.sort({
    title: 'What\u2019s making me want it?', intro: 'Sort each reason for buying something.',
    bins: [{ id: 'ad', label: '📺 Adverts' }, { id: 'friends', label: '💬 Friends' }, { id: 'values', label: '💚 Beliefs and values' }],
    cards: [
      { t: '<span class="pic">📺</span>A cool advert for trainers', bin: 'ad', why: 'Adverts are made to make you want things.' },
      { t: '<span class="pic">📱</span>A game advert that pops up', bin: 'ad', why: 'Online ads count as adverts too.' },
      { t: '<span class="pic">🎒</span>Everyone at school has one', bin: 'friends', why: 'That\u2019s peer pressure.' },
      { t: '<span class="pic">🎮</span>My friend got it, so I want it', bin: 'friends', why: 'Friends can change what we want.' },
      { t: '<span class="pic">🐾</span>Buying things not tested on animals', bin: 'values', why: 'Caring about animals changes choices.' },
      { t: '<span class="pic">🌍</span>Choosing less plastic', bin: 'values', why: 'Caring about the planet changes choices.' },
      { t: '<span class="pic">💝</span>Giving part away, as my faith teaches', bin: 'values', why: 'Many faiths encourage giving to others.' }
    ]
  }));

  SS.add('uk-cb-money-scam', SS.quiz({
    title: 'Scam or safe?', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">🎁</span>\u201cYou won free game coins! Click here\u201d', a: ['Don\u2019t click. Tell a trusted adult', 'Click quickly before it goes'], why: 'If it seems too good to be true, it probably is.' },
      { q: '<span class="pic">🔑</span>A message asks for your password', a: ['Never share it. Tell an adult', 'Send it if they ask nicely'], why: 'Your bank will never ask for your PIN or password.' },
      { q: '<span class="pic">⏰</span>\u201cAct NOW or lose your account!\u201d', a: ['Stop and ask an adult', 'Do what it says right away'], why: 'Scammers rush you so you don\u2019t have time to think.' },
      { q: '<span class="pic">✏️</span>An email full of spelling mistakes from \u201cyour bank\u201d', a: ['It\u2019s a warning sign', 'Banks always write like that'], why: 'Big companies check their spelling.' }
    ]
  }));

  SS.add('uk-cb-money-note', SS.match({
    title: 'Check the note', intro: 'Tap a check, then tap what you look for.', left: 'Check', right: 'Look for',
    pairs: [
      ['<span class="pic">🪟</span>See-through window', 'A portrait and the value', 'Bank of England is printed twice round the edge too.'],
      ['<span class="pic">✨</span>Tilt the hologram', 'The value changes to \u201cPounds\u201d', 'It\u2019s a silver patch below the main window.'],
      ['<span class="pic">📄</span>Feel the note', 'Raised print', 'You can feel the ink on \u201cBank of England\u201d.'],
      ['<span class="pic">👑</span>Above the window', 'A 3D crown', 'The crown looks three-dimensional.']
    ]
  }));
})();
