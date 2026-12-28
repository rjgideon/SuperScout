/* Activities for the Squirrels All Together challenge award (UK, ages 4 to 6). Picture first. */
(function () {
  "use strict";
  SS.add('uk-sq-tog-team', SS.sort({
    title: 'Good team member?', intro: 'Tap if it helps the team.',
    bins: [{ id: 'yes', label: '👍 Helps the team' }, { id: 'no', label: '👎 Doesn\u2019t help' }],
    cards: [
      { t: '<span class="pic">🔄</span>Take turns', bin: 'yes', why: 'Taking turns is fair for everyone.' },
      { t: '<span class="pic">🖍️</span>Share the crayons', bin: 'yes', why: 'Sharing helps everyone join in.' },
      { t: '<span class="pic">👂</span>Listen to what to do', bin: 'yes', why: 'Following instructions helps the team.' },
      { t: '<span class="pic">🤲</span>Help a friend', bin: 'yes', why: 'Helping each other is what teams do.' },
      { t: '<span class="pic">🎁</span>Keep all the toys', bin: 'no', why: 'Then nobody else can play.' },
      { t: '<span class="pic">📢</span>Shout over everyone', bin: 'no', why: 'Then nobody can hear.' },
      { t: '<span class="pic">👟</span>Run off on your own', bin: 'no', why: 'Teams stay together.' }
    ]
  }));

  SS.add('uk-sq-tog-choose', SS.quiz({
    title: 'Choose for everyone', intro: 'Pick the kind choice.',
    qs: [
      { q: '<span class="pic">🎲</span>You choose a game. Some friends can\u2019t run fast.', a: ['A game everyone can play', 'A running race only'], why: 'A good choice lets everyone join in.' },
      { q: '<span class="pic">🍪</span>You choose a snack. A friend can\u2019t eat nuts.', a: ['A snack with no nuts', 'Peanut butter'], why: 'Think about what everyone can eat.' },
      { q: '<span class="pic">🤔</span>How do you know what friends want?', a: ['Ask them', 'Guess'], why: 'Asking is the best way to find out.' },
      { q: '<span class="pic">😢</span>A friend is sad about the choice. What do you do?', a: ['Talk and try their idea next time', 'Laugh'], why: 'Kind friends think about how others feel.' }
    ]
  }));

  SS.add('uk-sq-tog-welcome', SS.sequence({
    title: 'Welcome a new Squirrel', intro: 'Put the steps in order.',
    steps: [
      { t: '👋 Say hello', why: 'A smile and a hello helps them feel welcome.' },
      { t: '📛 Tell them names', why: 'Tell them who everyone is.' },
      { t: '🎯 Teach your favourite game', why: 'Now they can join in.' },
      { t: '🛡️ Help them stay safe', why: 'Show them the rules for your adventure.' }
    ]
  }));
})();
