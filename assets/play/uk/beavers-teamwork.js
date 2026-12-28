/* Activities for the Beavers Teamwork challenge award (UK, ages 6 to 8). Picture first, about helping and sharing ideas. */
(function () {
  "use strict";
  SS.add('uk-bv-team-help', SS.sort({
    title: 'Helpful or not?', intro: 'Which of these help your team?',
    bins: [{ id: 'yes', label: '👍 Helps the team' }, { id: 'no', label: '👎 Doesn\u2019t help' }],
    cards: [
      { t: '<span class="pic">👂</span>Listening to others', bin: 'yes', why: 'Listening helps everyone share ideas.' },
      { t: '<span class="pic">🧹</span>Helping tidy up', bin: 'yes', why: 'Tidying up together is helpful.' },
      { t: '<span class="pic">🖍️</span>Sharing the crayons', bin: 'yes', why: 'Sharing means everyone can join in.' },
      { t: '<span class="pic">🤝</span>Helping someone stuck', bin: 'yes', why: 'Helping a friend makes the team stronger.' },
      { t: '<span class="pic">📢</span>Shouting over others', bin: 'no', why: 'Then nobody can hear the ideas.' },
      { t: '<span class="pic">🚫</span>Not letting others play', bin: 'no', why: 'Everyone should get a turn.' },
      { t: '<span class="pic">🏆</span>Taking all the turns', bin: 'no', why: 'Taking turns is fairer.' }
    ]
  }));

  SS.add('uk-bv-team-chew', SS.sequence({
    title: 'A Log Chew', intro: 'Put the steps in order.',
    steps: [
      { t: '⭕ Come together as a Colony', why: 'Everyone gets to join in.' },
      { t: '❓ Hear the question', why: 'Like: how should our sleepover run?' },
      { t: '💡 Share your idea', why: 'Your idea matters.' },
      { t: '👂 Listen to other ideas', why: 'Good ideas come from everyone.' },
      { t: '✋ Choose together', why: 'The Colony decides as a team.' }
    ]
  }));
})();
