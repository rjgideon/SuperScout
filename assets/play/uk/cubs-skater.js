/* Activities for the Cubs Skater guide (UK, ages 8 to 10 and a half). Safety tips from RoSPA. */
(function () {
  "use strict";
  SS.add('uk-cb-skt-kit', SS.sort({
    title: 'Safe or not?', intro: 'Sort each idea.',
    bins: [{ id: 'safe', label: '✅ Safe' }, { id: 'no', label: '❌ Not safe' }],
    cards: [
      { t: '<span class="pic">⛑️</span>Wear a helmet that fits', bin: 'safe', why: 'A helmet helps protect your head.' },
      { t: '<span class="pic">🦵</span>Knee and elbow pads', bin: 'safe', why: 'Pads make injuries fewer and less bad.' },
      { t: '<span class="pic">🔧</span>Check wheels before you go', bin: 'safe', why: 'Loose or broken parts can make you fall.' },
      { t: '<span class="pic">🛣️</span>Skate in the road', bin: 'no', why: 'Never skate in the road.' },
      { t: '<span class="pic">🛹</span>Two on one board', bin: 'no', why: 'Only one person per board.' },
      { t: '<span class="pic">🚌</span>Hold on to a bus for a ride', bin: 'no', why: 'Never hitch a ride on a car, bus or bike.' },
      { t: '<span class="pic">👀</span>Look out for others', bin: 'safe', why: 'Watch for other people and give them space.' }
    ]
  }));

  SS.add('uk-cb-skt-fall', SS.quiz({
    title: 'Falling well', intro: 'What\u2019s the safer choice?',
    qs: [
      { q: '<span class="pic">〰️</span>You start to wobble. What do you do?', a: ['Crouch down low', 'Stand up taller'], why: 'Crouching means less far to fall.' },
      { q: '<span class="pic">⬇️</span>You\u2019re falling. How do you land?', a: ['On padded parts, and roll', 'On stiff, straight arms'], why: 'Rolling on fleshy, padded parts is safer than landing on your arms.' },
      { q: '<span class="pic">⛑️</span>When should you wear your helmet?', a: ['Every time', 'Only for tricks'], why: 'Falls can happen any time, even going slowly.' },
      { q: '<span class="pic">🛹</span>You want to learn a jump. Where do you start?', a: ['Small steps, in a skate park', 'The biggest ramp first'], why: 'Build up tricks in stages, in a place made for it.' }
    ]
  }));

  SS.add('uk-cb-skt-moves', SS.sequence({
    title: 'Learning a new move', intro: 'Put the steps in order.',
    steps: [
      { t: '⛑️ Put on helmet and pads', why: 'Kit on before you start.' },
      { t: '🔧 Check your kit', why: 'Look for loose parts and worn wheels.' },
      { t: '🐢 Try it slowly', why: 'Start small and slow.' },
      { t: '🔁 Practise lots', why: 'Careful practice builds the skill.' },
      { t: '⭐ Show your leader', why: 'Show it when you can do it safely.' }
    ]
  }));
})();
