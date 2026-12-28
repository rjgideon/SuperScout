/* Activities for the Cubs Cyclist guide (UK, ages 8 to 10 and a half). Scouts M check, Bikeability, the Highway Code and THINK!. */
(function () {
  "use strict";
  SS.add('uk-cb-cyc-kit', SS.quiz({
    title: 'Helmet check', intro: 'Is this helmet on right?',
    qs: [
      { q: '<span class="pic">⛑️</span>The helmet sits…', a: ['Level, just above your eyebrows', 'Tipped back on your head'], why: 'Level and low protects your forehead.' },
      { q: '<span class="pic">✌️</span>The side straps make…', a: ['A V under each ear', 'A loose loop'], why: 'The V keeps the helmet in place.' },
      { q: '<span class="pic">☝️</span>Under the chin strap fits…', a: ['One or two fingers', 'Your whole hand'], why: 'Snug, but not tight.' },
      { q: '<span class="pic">📏</span>Your forehead is…', a: ['Covered by the helmet', 'Showing under the helmet'], why: 'If your forehead shows, it isn\u2019t protected.' }
    ]
  }));

  SS.add('uk-cb-cyc-puncture', SS.sequence({
    title: 'Fix a puncture', intro: 'Put the steps in order.',
    steps: [
      { t: '🔧 Take the wheel off and let the air out', why: 'A flat tyre is easier to take off.' },
      { t: '🪛 Lever the tyre off and pull out the tube', why: 'Start opposite the valve.' },
      { t: '💧 Find the hole: listen, feel, or look for bubbles in water', why: 'Pump the tube up a little to find the leak.' },
      { t: '🩹 Roughen it, then stick on a patch', why: 'Sandpaper helps the patch stick.' },
      { t: '👆 Check inside the tyre for glass or thorns', why: 'Or the same thing will puncture it again.' },
      { t: '🔁 Put it back and pump to the right pressure', why: 'The pressure is printed on the tyre.' }
    ]
  }));

  SS.add('uk-cb-cyc-weather', SS.match({
    title: 'Weather and what to do', intro: 'Match the weather to the safe thing to do.', left: 'Weather', right: 'What to do',
    pairs: [
      ['<span class="pic">🌧️</span>Rain', 'Slow down, leave more space', 'Cars need at least double the distance to stop on wet roads.'],
      ['<span class="pic">💨</span>Strong wind', 'Hold on, watch at bridges', 'Gusts can push cyclists off course on open roads and bridges.'],
      ['<span class="pic">🌙</span>Getting dark', 'Lights on', 'A white light at the front and a red one at the back.'],
      ['<span class="pic">🌫️</span>Gloomy and grey', 'Bright or reflective clothes', 'They help drivers see you.']
    ]
  }));

  SS.add('uk-cb-cyc-mcheck', SS.sort({
    title: 'M check: ready to ride?', intro: 'Is this bike ready, or does it need fixing first?',
    bins: [{ id: 'ok', label: '✅ Ready' }, { id: 'fix', label: '🔧 Fix it first' }],
    cards: [
      { t: '<span class="pic">🛞</span>Tyres firm when squeezed', bin: 'ok', why: 'Firm tyres are right.' },
      { t: '<span class="pic">🛞</span>A pin stuck in the tyre', bin: 'fix', why: 'Take it out and check for a puncture.' },
      { t: '<span class="pic">✋</span>Brakes stop the wheel', bin: 'ok', why: 'Each brake should stop its wheel.' },
      { t: '<span class="pic">✋</span>Brake lever hits the handlebar', bin: 'fix', why: 'The brakes need adjusting by an adult.' },
      { t: '<span class="pic">⛓️</span>Chain dry and rusty', bin: 'fix', why: 'Clean it and give it a little oil.' },
      { t: '<span class="pic">🔦</span>Lights work and point down', bin: 'ok', why: 'Lights should point at the ground just ahead and behind.' },
      { t: '<span class="pic">💺</span>Saddle wobbles', bin: 'fix', why: 'The saddle must be tight.' },
      { t: '<span class="pic">🦶</span>Pedals spin smoothly', bin: 'ok', why: 'Smooth, tight pedals are good.' }
    ]
  }));
})();
