/* Activities for the Beavers My Skills challenge award (UK, ages 6 to 8). Planning games, picture first. */
(function () {
  "use strict";
  SS.add('uk-bv-skl-make', SS.sort({
    title: 'Which part does it fit?', intro: 'Sort each idea into the part of the award it fits.',
    bins: [{ id: 'healthy', label: '🍎 Fit and healthy' }, { id: 'creative', label: '🎨 Be creative' }, { id: 'life', label: '🏠 Everyday skills' }],
    cards: [
      { t: '<span class="pic">🪥</span>Brushing your teeth', bin: 'healthy', why: 'Looking after your teeth is a healthy activity.' },
      { t: '<span class="pic">⚽</span>A ball game', bin: 'healthy', why: 'Exercise keeps your body fit.' },
      { t: '<span class="pic">🥦</span>Good food game', bin: 'healthy', why: 'Learning about food is a healthy activity.' },
      { t: '<span class="pic">🖌️</span>Paint a picture', bin: 'creative', why: 'Painting is creative.' },
      { t: '<span class="pic">🎶</span>Make up a dance', bin: 'creative', why: 'Making up a dance is creative.' },
      { t: '<span class="pic">🥁</span>Play an instrument', bin: 'creative', why: 'Music is creative.' },
      { t: '<span class="pic">👟</span>Tie your laces', bin: 'life', why: 'Tying laces is an everyday skill.' },
      { t: '<span class="pic">🛏️</span>Make your bed', bin: 'life', why: 'Making your bed is an everyday skill.' },
      { t: '<span class="pic">⏰</span>Set an alarm clock', bin: 'life', why: 'Setting an alarm is an everyday skill.' }
    ]
  }));

  SS.add('uk-bv-skl-life', SS.quiz({
    title: 'Can I do it alone?', intro: 'Some skills need an adult with you.',
    qs: [
      { q: '<span class="pic">🕯️</span>Lighting a candle', a: ['With an adult beside me', 'On my own'], why: 'Flames always need an adult with you.' },
      { q: '<span class="pic">👟</span>Tying my laces', a: ['On my own', 'Only with an adult'], why: 'You can do this yourself once you\u2019ve practised.' },
      { q: '<span class="pic">🧁</span>Decorating cakes', a: ['With an adult nearby', 'On my own with the oven'], why: 'An adult does the oven. You can decorate.' },
      { q: '<span class="pic">🧣</span>Rolling my scarf', a: ['On my own', 'Only with an adult'], why: 'You can roll your own scarf.' }
    ]
  }));

  SS.add('uk-bv-skl-mission', SS.sequence({
    title: 'Solve a mission', intro: 'Put the team steps in order.',
    steps: [
      { t: '👂 Listen to the mission', why: 'Know what you need to do first.' },
      { t: '💡 Share ideas', why: 'Everyone\u2019s ideas count.' },
      { t: '🔧 Try one idea', why: 'Have a go together.' },
      { t: '🔁 If it fails, try another', why: 'Keep going. Problems take a few tries.' },
      { t: '🎉 Finish together', why: 'Well done, team!' }
    ]
  }));
})();
