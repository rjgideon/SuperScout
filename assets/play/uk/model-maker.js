/* Activities for the UK Model Maker guide. Targets from the Model Maker badge page on scouts.org.uk; flying rules from
   the CAA's page on registering to fly drones and model aircraft; scales and gauges from Gaugemaster; cutting rules
   from the Scouts knife safety tips. */
(function () {
  "use strict";
  SS.add('uk-mm-safe', SS.sort({
    title: 'Safe at the workbench', intro: 'You\u2019re building a kit at the kitchen table. Safe, or stop and change it?', take: 8,
    bins: [{ id: 'ok', label: 'Safe' }, { id: 'stop', label: 'Stop and change it' }],
    cards: [
      { t: 'Cutting a part off the sprue on a cutting mat, blade moving away from you', bin: 'ok', why: 'Cut away from yourself, on a mat.' },
      { t: 'Holding the part just in front of the blade to steady it', bin: 'stop', why: 'Never have your holding hand in the blade\u2019s path.' },
      { t: 'Reading the glue\u2019s label and opening a window as it says', bin: 'ok', why: 'Always do what the label says.' },
      { t: 'Leaving the knife out with the blade showing while you get a drink', bin: 'stop', why: 'Put blades away or cover them when you stop.' },
      { t: 'Using a soldering iron with an adult beside you', bin: 'ok', why: 'Hot tools need an adult with you.' },
      { t: 'Leaving tiny parts and paint pots where a younger brother or sister can reach them', bin: 'stop', why: 'Small parts and paints stay out of reach of young children and pets.' },
      { t: 'Using a dab of superglue with an adult nearby, away from your eyes', bin: 'ok', why: 'Superglue can stick skin very quickly. Use a little, carefully.' },
      { t: 'Spraying paint in a closed bedroom with the door shut', bin: 'stop', why: 'Follow the can\u2019s label, which usually means fresh air and an adult.' }
    ]
  }));

  SS.add('uk-mm-fly', SS.quiz({
    title: 'Flight targets and flying rules', intro: 'Choose the best answer.', take: 6,
    qs: [
      { q: 'How long must a hand-launched glider fly for the badge?', a: ['25 seconds', '10 seconds', '2 minutes'], why: 'From the official page.' },
      { q: 'A rubber-powered model needs to fly for how long?', a: ['30 seconds', '45 seconds', '15 seconds'], why: 'Engine-powered and tow-launched models need 45 seconds.' },
      { q: 'An engine-powered model may run its motor for no more than\u2026', a: ['15 seconds', '45 seconds', 'As long as you like'], why: 'Then it glides for the rest of the 45 seconds.' },
      { q: 'Your balsa glider weighs 40 g and you fly it outdoors. Does the CAA require a Flyer ID?', a: ['No, but the CAA strongly recommends one', 'Yes, always', 'Only on Sundays'], why: 'Under 100 g a Flyer ID isn\u2019t required, but is strongly recommended.' },
      { q: 'Your model weighs 180 g, with no camera. What does the CAA say you need to fly it outdoors?', a: ['A Flyer ID', 'Nothing at all', 'A pilot\u2019s licence'], why: '100 g to under 250 g needs a Flyer ID; an Operator ID too if it has a camera.' },
      { q: 'Where is a good place to fly?', a: ['A model club field or a big open space with permission, away from people, roads and power lines', 'A busy park on a Saturday afternoon', 'Next to the railway'], why: 'Space, permission and nothing to hit.' }
    ]
  }));

  SS.add('uk-mm-car', SS.quiz({
    title: 'Model car maths', intro: 'Work it out.', take: 4,
    qs: [
      { q: 'One lap of your slot car track is 6 metres. How many full laps make at least 122 metres?', a: ['21 laps', '12 laps', '20 laps'], why: '20 laps is 120 m, just short. 21 laps is 126 m.' },
      { q: 'One lap is 8 metres. How many full laps make at least 122 metres?', a: ['16 laps', '15 laps', '14 laps'], why: '15 laps is 120 m, short. 16 laps is 128 m.' },
      { q: 'How many times can a slot car leave the slot and still pass?', a: ['Four times at most', 'Never', 'Ten times'], why: 'Without stopping or leaving the slot more than four times.' },
      { q: 'How far must a free-running car run?', a: ['At least 18 metres', 'At least 122 metres', 'At least 1 metre'], why: 'And airscrew (propeller) drive is allowed.' }
    ]
  }));

  SS.add('uk-mm-scale', SS.match({
    title: 'Scales and gauges', intro: 'Match each model railway size to its scale and track gauge, from Gaugemaster\u2019s table.', left: 'Name', right: 'Scale and gauge', take: 4,
    pairs: [
      ['OO', '1:76 scale on 16.5 mm track', 'Same track as HO, bigger models.'],
      ['HO', '1:87 scale on 16.5 mm track', 'Smaller than OO on the same track.'],
      ['N (British)', '1:148 scale on 9 mm track', 'Small enough for a big layout in a small space.'],
      ['Z', '1:220 scale on 6 mm track', 'One of the smallest.']
    ]
  }));

  SS.add('uk-mm-boat', SS.sequence({
    title: 'Boat test day', intro: 'Your model boat is built. Put the test in a sensible order.',
    steps: [
      { t: 'Check it floats level in a bath or bowl at home', why: 'Fix any tilt before the real test.' },
      { t: 'Check the rudder is centred and the batteries are charged', why: 'A crooked rudder means a curved course.' },
      { t: 'Go to the model boat pond with an adult on a calm day', why: 'Never on your own, and wind pushes it off course.' },
      { t: 'Mark out 25 metres along the bank, with a friend at the far end', why: 'The badge asks for a straight course of at least 25 metres.' },
      { t: 'Launch it and run it straight to your friend', why: 'Stay back from the edge.' },
      { t: 'Bring it back with a pole or retrieval line, never by going in', why: 'Help without putting yourself in danger.' }
    ]
  }));
})();
