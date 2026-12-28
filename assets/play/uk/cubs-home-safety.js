/* Activities for the Cubs Home Safety guide (UK, ages 8 to 10½). Gas from National Gas, pipes from the Met Office, 105 from UK Power Networks, accidents from RoSPA, 101 from Dorset Police, 111 from the NHS. */
(function () {
  "use strict";
  SS.add('uk-cb-hsafe-what', SS.quiz({
    title: 'What would you do?', intro: 'Something has gone wrong at home. Pick the best first move.',
    qs: [
      { q: '<span class="pic">🔥</span>You smell gas in the kitchen', a: ['Tell an adult, open windows, no flames or switches', 'Switch the light on to look', 'Light a match to check'], why: 'A spark or flame could set gas alight. The adult calls 0800 111 999.' },
      { q: '<span class="pic">💧</span>Water is pouring from a pipe', a: ['Tell an adult so they turn off the stop tap', 'Mop it up and say nothing', 'Unplug the wet TV'], why: 'The stop tap stops the water. Never touch electrics that have got wet.' },
      { q: '<span class="pic">💡</span>All the lights go off', a: ['Find a torch and tell an adult', 'Poke the plug sockets', 'Call 999'], why: 'An adult can report a power cut on 105. It\u2019s not a 999 call unless someone is in danger.' },
      { q: '<span class="pic">🔌</span>Water has dripped onto a socket', a: ['Keep away and tell an adult', 'Dry it with your hand', 'Switch it on to test it'], why: 'Water and electricity are dangerous together. An adult switches it off at the fuse box.' }
    ]
  }));

  SS.add('uk-cb-hsafe-stop', SS.match({
    title: 'Stop the accident', intro: 'Tap a danger, then tap what stops it.', left: 'Danger', right: 'Stops it',
    pairs: [
      ['<span class="pic">🪜</span>Falling downstairs', 'A stair gate for a toddler', 'RoSPA says falls are the most common accidents to children.'],
      ['<span class="pic">☕</span>Hot drink scald', 'Keep hot drinks out of reach', 'Hot drinks cause most scalds to children under five.'],
      ['<span class="pic">💊</span>Swallowing medicine', 'Store it up high or locked away', 'Medicines and cleaners are the main causes of poisoning.'],
      ['<span class="pic">🍇</span>Choking on a grape', 'Cut grapes into quarters', 'Small round foods can block a little child\u2019s airway.'],
      ['<span class="pic">🔥</span>A house fire', 'A smoke alarm, tested often', 'A working alarm gives you time to get out.']
    ]
  }));

  SS.add('uk-cb-hsafe-numbers', SS.match({
    title: 'Which number?', intro: 'Tap a problem, then tap the number to call.', left: 'Problem', right: 'Number',
    pairs: [
      ['<span class="pic">🚒</span>Fire in the house', '999', 'A fire is an emergency. Get out, then call 999.'],
      ['<span class="pic">🤒</span>Feeling ill, not an emergency', '111', 'NHS 111 helps when you need medical help fast but it\u2019s not life-threatening.'],
      ['<span class="pic">🚲</span>Bike stolen last week', '101', 'Police 101 is for things that aren\u2019t happening right now.'],
      ['<span class="pic">💡</span>Power cut', '105', '105 reaches the people who look after the power lines.'],
      ['<span class="pic">⚠️</span>A smell of gas', '0800 111 999', 'The gas emergency line is free and open all day and night.']
    ]
  }));
})();
