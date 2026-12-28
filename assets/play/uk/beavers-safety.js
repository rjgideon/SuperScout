/* Activities for the Beavers Safety guide (UK, ages 6 to 8). Green Cross Code from RoSPA; home dangers from RoSPA; fire from GOV.UK Fire Kills; water from RoSPA; 999 from NWAS and Childline; level crossings from Network Rail. */
(function () {
  "use strict";
  SS.add('uk-bv-safe-cross', SS.sequence({
    title: 'The Green Cross Code', intro: 'Put the steps in order.',
    steps: [
      { t: '<span class="pic">🦓</span>Find a safe place to cross', why: 'A crossing is best, where you can see all around.' },
      { t: '<span class="pic">🛑</span>Stop before the kerb', why: 'Stop where you can see traffic coming.' },
      { t: '<span class="pic">👀</span>Look all around and listen', why: 'Traffic can come from any way. You may hear it before you see it.' },
      { t: '<span class="pic">🚗</span>If traffic is coming, let it pass', why: 'Never run across.' },
      { t: '<span class="pic">➡️</span>Walk straight across, still looking', why: 'Keep looking and listening as you go.' }
    ]
  }));

  SS.add('uk-bv-safe-home', SS.sort({
    title: 'Danger or safe?', intro: 'Tap whether each one could hurt someone.',
    take: 'Spot it, then tell a grown-up.',
    bins: [{ id: 'danger', label: '⚠️ Danger' }, { id: 'safe', label: '✅ Safe' }],
    cards: [
      { t: '<span class="pic">🧱</span>Toys left on the stairs', bin: 'danger', why: 'Someone could trip and fall.' },
      { t: '<span class="pic">☕</span>Hot drink near the edge', bin: 'danger', why: 'Hot drinks can scald.' },
      { t: '<span class="pic">💊</span>Medicine left out', bin: 'danger', why: 'Medicines go locked away, out of reach.' },
      { t: '<span class="pic">🧴</span>Cleaning spray on the floor', bin: 'danger', why: 'Cleaning things can make you ill.' },
      { t: '<span class="pic">🔵</span>Marbles near a baby', bin: 'danger', why: 'Babies can choke on small things.' },
      { t: '<span class="pic">🔒</span>Medicine in a locked cupboard', bin: 'safe', why: 'Locked away is the safe place.' },
      { t: '<span class="pic">🧺</span>Toys tidied in a box', bin: 'safe', why: 'Clear stairs and floors stop trips.' },
      { t: '<span class="pic">🚧</span>Gate at the top of the stairs', bin: 'safe', why: 'A stair gate stops little ones falling.' }
    ]
  }));

  SS.add('uk-bv-safe-fire', SS.sequence({
    title: 'If there\u2019s a fire', intro: 'Put the steps in order.',
    steps: [
      { t: '<span class="pic">🔔</span>Hear the alarm', why: 'A smoke alarm or fire alarm warns everyone.' },
      { t: '<span class="pic">🚪</span>Get out fast. Leave your things', why: 'Never stop for toys or bags.' },
      { t: '<span class="pic">⬇️</span>Keep low if there\u2019s smoke', why: 'The air is clearer near the floor.' },
      { t: '<span class="pic">🌳</span>Meet outside and stay out', why: 'Never go back in.' },
      { t: '<span class="pic">📞</span>Call 999', why: 'Call once you are outside and safe.' }
    ]
  }));

  SS.add('uk-bv-safe-quiz', SS.quiz({
    title: 'Water, 999 and trains', intro: 'Pick the safe answer.',
    qs: [
      { q: '<span class="pic">🌊</span>You want to go near a river.', a: ['Go with a grown-up', 'Go on your own'], why: 'Stay together. Always go near water with an adult.' },
      { q: '<span class="pic">💦</span>You fall in the water.', a: ['Float on your back', 'Splash and shout'], why: 'Float until you can breathe calmly, then call for help.' },
      { q: '<span class="pic">📞</span>On a 999 call, what do they ask first?', a: ['Which service you need', 'Your favourite colour'], why: 'Say police, fire, ambulance or coastguard.' },
      { q: '<span class="pic">🚦</span>Level crossing lights start flashing.', a: ['Stop and wait', 'Run across quickly'], why: 'Stop as soon as the lights come on.' },
      { q: '<span class="pic">🚆</span>A train has gone by. The barrier is still down.', a: ['Keep waiting', 'Go now'], why: 'Another train may be coming. Wait until the barrier is fully up.' }
    ]
  }));
})();
