/* Activities for Emergency Aid stages 1 and 2 (UK, ages 4 to 10). Picture first. Steps from the British Red Cross and NHS. */
(function () {
  "use strict";
  SS.add('uk-st-ea-help', SS.quiz({
    title: 'What do you do first?', intro: 'Someone is hurt. Pick the best thing to do.',
    qs: [
      { q: '<span class="pic">🚗</span>A friend is hurt on a busy road', a: ['Shout for a grown-up and stay safe', 'Run into the road'], why: 'Look for danger first. Don\u2019t get hurt too.' },
      { q: '<span class="pic">🩹</span>A friend falls and is badly hurt', a: ['Get a grown-up', 'Walk away'], why: 'A grown-up can help and call 999.' },
      { q: '<span class="pic">📞</span>No grown-up is near', a: ['Call 999', 'Wait and do nothing'], why: '999 sends help fast. 112 works too.' },
      { q: '<span class="pic">🎮</span>Calling 999 for fun', a: ['Never', 'Sometimes'], why: '999 is only for real emergencies.' }
    ]
  }));

  SS.add('uk-st-ea-call', SS.sort({
    title: 'What do you say on a 999 call?', intro: 'Tap Say it or Not needed.',
    bins: [{ id: 'say', label: '📞 Say it' }, { id: 'no', label: '🤐 Not needed' }],
    cards: [
      { t: '<span class="pic">🚑</span>Which service', bin: 'say', why: 'They ask: ambulance, fire or police?' },
      { t: '<span class="pic">📍</span>Where you are', bin: 'say', why: 'So help can find you. A road name or landmark helps.' },
      { t: '<span class="pic">❓</span>What happened', bin: 'say', why: 'So they know what help to send.' },
      { t: '<span class="pic">☎️</span>A phone number', bin: 'say', why: 'So they can call you back.' },
      { t: '<span class="pic">🐶</span>Your pet\u2019s name', bin: 'no', why: 'They don\u2019t need that.' },
      { t: '<span class="pic">🍕</span>What you had for tea', bin: 'no', why: 'Keep the call about the emergency.' },
      { t: '<span class="pic">📺</span>Your best TV show', bin: 'no', why: 'Stay on the emergency.' }
    ]
  }));

  SS.add('uk-st-ea-steps', SS.sequence({
    title: 'Help with a bad cut', intro: 'Put the steps in order.',
    steps: [
      { t: '⚠️ Look for danger', why: 'Keep yourself safe first.' },
      { t: '🧣 Press hard on the cut with a clean cloth', why: 'Pressing slows the blood.' },
      { t: '📞 Call 999, or get a grown-up to call', why: 'Help is on the way.' },
      { t: '✋ Keep pressing until help comes', why: 'Don\u2019t stop pressing.' }
    ]
  }));

  SS.add('uk-st-ea-burn', SS.quiz({
    title: 'Help with a burn', intro: 'Pick the right answer.',
    qs: [
      { q: '<span class="pic">🚰</span>What goes on a burn first?', a: ['Cold running water', 'Butter or cream'], why: 'Cool it under cold running water. Never put butter or cream on a burn.' },
      { q: '<span class="pic">⏱️</span>How long?', a: ['At least 20 minutes', '1 minute'], why: 'The British Red Cross says at least 20 minutes.' },
      { q: '<span class="pic">🛍️</span>Then cover it with…', a: ['Cling film or a clean plastic bag', 'A fluffy towel'], why: 'Cover it loosely so nothing sticks.' },
      { q: '<span class="pic">👕</span>Something is stuck to the burn', a: ['Leave it', 'Pull it off'], why: 'Don\u2019t pull off anything stuck to a burn.' }
    ]
  }));
})();
