/* Activities for the Cubs Physical Recreation guide (UK, ages 8 to 10½). Activity levels and exercising safely from the NHS. */
(function () {
  "use strict";
  SS.add('uk-cb-prec-sport', SS.sort({
    title: 'Good sport?', intro: 'Is this a good sporting attitude?',
    bins: [{ id: 'yes', label: '🤝 Good sport' }, { id: 'no', label: '😠 Not a good sport' }],
    cards: [
      { t: '<span class="pic">👏</span>Say \u201cwell played\u201d', bin: 'yes', why: 'Win or lose, thank the other team.' },
      { t: '<span class="pic">📏</span>Play by the rules', bin: 'yes', why: 'Rules keep the game fair and safe.' },
      { t: '<span class="pic">🙌</span>Cheer on your team', bin: 'yes', why: 'Encouraging helps everyone play better.' },
      { t: '<span class="pic">🧩</span>Pass to someone who hasn\u2019t had a go', bin: 'yes', why: 'Including everyone makes it fun.' },
      { t: '<span class="pic">🗯️</span>Argue with the referee', bin: 'no', why: 'Accept the decision, even if you disagree.' },
      { t: '<span class="pic">🙈</span>Sulk when you lose', bin: 'no', why: 'Learn from it and try again next time.' },
      { t: '<span class="pic">🤥</span>Cheat to win', bin: 'no', why: 'A win by cheating isn\u2019t a real win.' }
    ]
  }));

  SS.add('uk-cb-prec-active', SS.quiz({
    title: 'Get moving', intro: 'Facts from the NHS about being active.',
    qs: [
      { q: '<span class="pic">⏱️</span>How much activity a day?', a: ['At least 60 minutes, across the week', '10 minutes'], why: 'The NHS says at least 60 minutes of moderate or vigorous activity a day.' },
      { q: '<span class="pic">🎤</span>Moderate activity test', a: ['You can talk but not sing', 'You can sing loudly'], why: 'Moderate activity makes you breathe faster and feel warmer.' },
      { q: '<span class="pic">🤸</span>Which builds muscles and bones?', a: ['Gymnastics and jumping', 'Sitting on the sofa'], why: 'Jumping, gymnastics, football and martial arts all help.' },
      { q: '<span class="pic">📺</span>After a long time sitting', a: ['Get up and move', 'Keep sitting'], why: 'Break up long times sitting or lying down.' }
    ]
  }));

  SS.add('uk-cb-prec-train', SS.sort({
    title: 'Training safely', intro: 'Safe way to train, or not?',
    bins: [{ id: 'yes', label: '✅ Safe' }, { id: 'no', label: '⚠️ Not safe' }],
    cards: [
      { t: '<span class="pic">🐢</span>Start slowly, build up', bin: 'yes', why: 'Increase bit by bit.' },
      { t: '<span class="pic">⛑️</span>Wear a helmet to cycle', bin: 'yes', why: 'Use protective equipment for sports like cycling.' },
      { t: '<span class="pic">🎯</span>Pick a sport for your age and skill', bin: 'yes', why: 'Choose activities that suit your age, ability and experience.' },
      { t: '<span class="pic">🏋️</span>Lift weights on your own', bin: 'no', why: 'Only use weights if a qualified adult trains and watches you.' },
      { t: '<span class="pic">🚀</span>Do the hardest thing on day one', bin: 'no', why: 'Start slowly and build up bit by bit.' },
      { t: '<span class="pic">🛹</span>Skateboard without pads', bin: 'no', why: 'Protective kit matters for skateboarding too.' }
    ]
  }));
})();
