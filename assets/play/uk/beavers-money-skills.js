/* Activities for the Beavers Money Skills guide (UK, ages 6 to 8). Coins and notes from the Royal Mint and Bank of England; history from the Bank of England's "Payments through time". */
(function () {
  "use strict";
  SS.add('uk-bv-money-value', SS.sequence({
    title: 'Smallest to biggest', intro: 'Put the money in order, from worth the least to worth the most.',
    steps: [
      { t: '<span class="pic">🪙</span>1p', why: 'One penny is the smallest amount.' },
      { t: '<span class="pic">🪙</span>10p', why: 'Ten pennies make 10p.' },
      { t: '<span class="pic">🪙</span>50p', why: 'Fifty pence is half of £1.' },
      { t: '<span class="pic">🪙</span>£2', why: 'A £2 coin is worth two pounds.' },
      { t: '<span class="pic">💷</span>£5 note', why: 'The £5 is the smallest note.' },
      { t: '<span class="pic">💷</span>£20 note', why: 'A £20 note is worth four £5 notes.' }
    ]
  }));

  SS.add('uk-bv-money-want', SS.sort({
    title: 'Want, need or share?', intro: 'Tap where each one goes.',
    note: 'Needs come first. Wants are nice. Sharing helps others.',
    bins: [{ id: 'need', label: '🏠 Need' }, { id: 'want', label: '🎁 Want' }, { id: 'share', label: '💝 Share or give' }],
    cards: [
      { t: '<span class="pic">🍎</span>Food', bin: 'need', why: 'Everyone needs food to grow and stay well.' },
      { t: '<span class="pic">💧</span>Water', bin: 'need', why: 'You need water every day.' },
      { t: '<span class="pic">🧥</span>Warm coat', bin: 'need', why: 'In cold weather you need a coat.' },
      { t: '<span class="pic">🧸</span>New teddy', bin: 'want', why: 'A toy is fun, but you can live without it.' },
      { t: '<span class="pic">🍬</span>Sweets', bin: 'want', why: 'Sweets are a treat, not a need.' },
      { t: '<span class="pic">🎮</span>Video game', bin: 'want', why: 'Games are fun to have. That makes them a want.' },
      { t: '<span class="pic">🥫</span>Tin for a food bank', bin: 'share', why: 'Giving food helps people who need it.' },
      { t: '<span class="pic">🖍️</span>Lending your crayons', bin: 'share', why: 'Sharing with a friend is kind.' }
    ]
  }));

  SS.add('uk-bv-money-time', SS.sequence({
    title: 'Money through time', intro: 'Put these in order, from longest ago to today.',
    steps: [
      { t: '<span class="pic">🪵</span>Tally sticks', why: 'Notched wooden sticks kept track of what people owed.' },
      { t: '<span class="pic">📜</span>First paper banknotes', why: 'The Bank of England gave out notes over 300 years ago.' },
      { t: '<span class="pic">💯</span>100 pence in a pound', why: 'The UK changed to this in 1971.' },
      { t: '<span class="pic">💳</span>Paying with a card', why: 'Debit cards came to Britain in 1987.' },
      { t: '<span class="pic">📶</span>Tap to pay', why: 'The first tap-to-pay (contactless) cards came in 2007.' }
    ]
  }));

  SS.add('uk-bv-money-coins', SS.quiz({
    title: 'Money quiz', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">🪙</span>How many pence make £1?', a: ['100', '10', '50'], why: '100 pence make one pound.' },
      { q: '<span class="pic">💷</span>Which is a note, not a coin?', a: ['£10', '£2', '50p'], why: '£5, £10, £20 and £50 are notes.' },
      { q: '<span class="pic">🪙</span>Which is worth more?', a: ['20p', '5p'], why: '20p is four times as much as 5p.' },
      { q: '<span class="pic">💷</span>What are notes made of today?', a: ['Thin plastic (polymer)', 'Wood'], why: 'All Bank of England notes are now polymer.' }
    ]
  }));
})();
