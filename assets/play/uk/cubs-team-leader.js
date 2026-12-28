/* Activities for the Cubs Team Leader challenge award (UK, ages 8 to 10 and a half). Picture first. */
(function () {
  "use strict";
  SS.add('uk-cb-tlead-lead', SS.sequence({
    title: 'Lead an activity', intro: 'Put the steps for leading your Six in order.',
    steps: [
      { t: '📢 Tell everyone what you\u2019re doing', why: 'Everyone needs to know the goal.' },
      { t: '🧩 Give everyone a job', why: 'Then nobody is left out.' },
      { t: '👀 Check everyone is OK', why: 'A good leader watches out for the team.' },
      { t: '🏁 Finish the activity', why: 'Keep going together until it\u2019s done.' },
      { t: '👏 Say well done', why: 'Thank your team for their help.' }
    ]
  }));

  SS.add('uk-cb-tlead-new', SS.quiz({
    title: 'Welcome a new Cub', intro: 'Pick the best thing to do.',
    qs: [
      { q: '<span class="pic">🚪</span>A new Cub arrives and looks shy.', a: ['Say hello and tell them your name', 'Wait for them to talk first'], why: 'A friendly hello helps them feel welcome.' },
      { q: '<span class="pic">🎲</span>A game is starting.', a: ['Invite them into your group', 'Leave them to watch'], why: 'Joining in is the best way to make friends.' },
      { q: '<span class="pic">❓</span>They don\u2019t know the rules.', a: ['Explain them simply', 'Tell them to work it out'], why: 'Short, simple rules help them join in.' },
      { q: '<span class="pic">🚻</span>They need the toilet.', a: ['Show them where it is', 'Say you don\u2019t know'], why: 'Showing them around helps them feel at home.' }
    ]
  }));

  SS.add('uk-cb-tlead-teach', SS.sequence({
    title: 'Teach a skill', intro: 'Put the steps for teaching a skill in order.',
    steps: [
      { t: '🎯 Say what you\u2019re going to teach', why: 'Then they know what to look for.' },
      { t: '🐢 Show it slowly', why: 'Slow is easier to follow.' },
      { t: '✋ Let them try', why: 'People learn by doing.' },
      { t: '🤝 Help if they get stuck', why: 'Give a tip, but don\u2019t do it for them.' },
      { t: '⭐ Watch them do it on their own', why: 'Now you know they\u2019ve learned it.' }
    ]
  }));
})();
