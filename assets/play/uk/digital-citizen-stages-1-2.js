/* Activities for Digital Citizen stages 1 and 2 (UK staged badge, written for ages 4 to 10½). Picture first.
   Passwords from the NCSC three random words advice; kindness steps from Childline and Childnet. */
(function () {
  "use strict";
  SS.add('uk-st-dc-trail', SS.sort({
    title: 'Does it leave a trail?', intro: 'Some things leave information behind online. Tap where each one goes.',
    bins: [{ id: 'yes', label: '👣 Leaves a trail online' }, { id: 'no', label: '🌳 Doesn\u2019t go online' }],
    cards: [
      { t: '<span class="pic">🔍</span>A search', bin: 'yes', why: 'What you search for can be saved.' },
      { t: '<span class="pic">📷</span>Posting a photo', bin: 'yes', why: 'A posted photo can be seen and saved by others.' },
      { t: '<span class="pic">👍</span>A like', bin: 'yes', why: 'A like or click is information too.' },
      { t: '<span class="pic">🎮</span>An online game', bin: 'yes', why: 'Online games save your name and scores.' },
      { t: '<span class="pic">✉️</span>A message', bin: 'yes', why: 'Messages can be kept or shared.' },
      { t: '<span class="pic">📖</span>Reading a paper book', bin: 'no', why: 'A paper book isn\u2019t online.' },
      { t: '<span class="pic">⚽</span>Playing in the park', bin: 'no', why: 'Playing outside leaves no online trail.' },
      { t: '<span class="pic">🖍️</span>Drawing on paper', bin: 'no', why: 'Unless someone posts a photo of it.' }
    ]
  }));

  SS.add('uk-st-dc-pass', SS.quiz({
    title: 'Which password is strongest?', intro: 'Pick the best one each time.',
    qs: [
      { q: '<span class="pic">🔐</span>Which is stronger?', a: ['coffeetrainfish', 'password', '123456'], why: 'Three random words are long and hard to guess.' },
      { q: '<span class="pic">🐶</span>Is your pet\u2019s name a good password?', a: ['No, it\u2019s easy to guess', 'Yes, it\u2019s easy to remember'], why: 'People who know you might guess it.' },
      { q: '<span class="pic">🗝️</span>Who can know your password?', a: ['The grown-up who looks after it', 'My best friend', 'Anyone who asks'], why: 'Keep it secret, except from your trusted grown-up.' },
      { q: '<span class="pic">🔢</span>Is "onetwothree" good?', a: ['No, it\u2019s too easy', 'Yes, it\u2019s three words'], why: 'Words in an order everyone knows are easy to guess.' }
    ]
  }));

  SS.add('uk-st-dc-kind', SS.sort({
    title: 'Someone is unkind online', intro: 'Is it a good thing to do, or not?',
    bins: [{ id: 'good', label: '✅ Good idea' }, { id: 'bad', label: '⛔ Not a good idea' }],
    cards: [
      { t: '<span class="pic">💬</span>Tell a trusted grown-up', bin: 'good', why: 'A grown-up can help make it stop.' },
      { t: '<span class="pic">🚫</span>Block them', bin: 'good', why: 'Blocking stops them sending you more.' },
      { t: '<span class="pic">🚩</span>Report it', bin: 'good', why: 'Reporting helps the app take it down.' },
      { t: '<span class="pic">💛</span>Be kind to a friend who is upset', bin: 'good', why: 'Kindness helps people feel better.' },
      { t: '<span class="pic">☎️</span>Call Childline: 0800 1111', bin: 'good', why: 'It\u2019s free, and they listen.' },
      { t: '<span class="pic">💢</span>Send something mean back', bin: 'bad', why: 'Replying can make it worse.' },
      { t: '<span class="pic">🔁</span>Share the unkind post', bin: 'bad', why: 'Sharing spreads the hurt.' },
      { t: '<span class="pic">🙊</span>Keep it a secret', bin: 'bad', why: 'Tell someone. It is never your fault.' }
    ]
  }));

  SS.add('uk-st-dc-rights', SS.match({
    title: 'Rights online', intro: 'Tap a right, then tap what it could look like online.', left: 'Right', right: 'Online',
    pairs: [
      ['<span class="pic">🛡️</span>To be safe', 'A report button', 'Report buttons help keep people safe.'],
      ['<span class="pic">🎨</span>To play', 'Fun games for your age', 'Play is a right for every child.'],
      ['<span class="pic">💬</span>To say what you think', 'Leaving a kind comment', 'You can share your views, kindly.'],
      ['<span class="pic">📚</span>To find out things', 'A good website for learning', 'Good information helps you learn.']
    ]
  }));

  SS.add('uk-st-dc-fact', SS.sort({
    title: 'Fact or opinion?', intro: 'A fact can be checked. An opinion is what someone thinks.',
    bins: [{ id: 'fact', label: '📏 Fact' }, { id: 'op', label: '💭 Opinion' }],
    cards: [
      { t: '<span class="pic">🐱</span>Cats are the best pet', bin: 'op', why: 'Some people prefer dogs, or fish.' },
      { t: '<span class="pic">🐝</span>Bees make honey', bin: 'fact', why: 'You can check this in a book.' },
      { t: '<span class="pic">🍕</span>Pizza is the yummiest food', bin: 'op', why: 'That\u2019s what one person thinks.' },
      { t: '<span class="pic">🧊</span>Ice is frozen water', bin: 'fact', why: 'You can test it in a freezer.' },
      { t: '<span class="pic">🌧️</span>Rainy days are boring', bin: 'op', why: 'Some people love puddles.' },
      { t: '<span class="pic">🗓️</span>A week has 7 days', bin: 'fact', why: 'Count them on a calendar.' },
      { t: '<span class="pic">🎵</span>This is the best song ever', bin: 'op', why: '"Best" is usually an opinion.' }
    ]
  }));
})();
