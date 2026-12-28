/* Activities for the Air Activities staged badge, stages 1 and 2 (UK, any section, written for ages 4 to 10). Picture first.
   Parts from NASA Glenn, forces from the Smithsonian, airfield safety from Scouts guidance. */
(function () {
  "use strict";
  SS.add('uk-st-air-kinds', SS.match({
    title: 'Kinds of aircraft', intro: 'Tap an aircraft, then tap what makes it special.', left: 'Aircraft', right: 'What it has',
    pairs: [
      ['<span class="pic">✈️</span>Aeroplane', 'Wings and engines', 'Aeroplanes have fixed wings, and engines push them along.'],
      ['<span class="pic">🚁</span>Helicopter', 'Spinning blades on top', 'The blades spin round to lift it straight up.'],
      ['<span class="pic">🪁</span>Glider', 'Long wings, no engine', 'A glider rides on the air without an engine.'],
      ['<span class="pic">🎈</span>Hot air balloon', 'A big bag of hot air', 'Hot air is lighter than cold air, so the balloon floats up.']
    ]
  }));

  SS.add('uk-st-air-parts', SS.match({
    title: 'Parts of a plane', intro: 'Tap a part, then tap what it does.', left: 'Part', right: 'What it does', take: 5,
    pairs: [
      ['<span class="pic">🪽</span>Wings', 'Make most of the lift', 'Wings hold the plane up in the air.'],
      ['<span class="pic">💺</span>Fuselage', 'The body with seats inside', 'The fuselage holds the plane together and carries people and bags.'],
      ['<span class="pic">🧭</span>Cockpit', 'Where the pilots sit', 'The cockpit is at the front.'],
      ['<span class="pic">⚙️</span>Engines', 'Push the plane forward', 'Engines or propellers make the thrust.'],
      ['<span class="pic">↔️</span>Rudder', 'Turns the tail left and right', 'The rudder is the moving part of the tail fin.'],
      ['<span class="pic">↕️</span>Elevators', 'Tip the nose up or down', 'Elevators are on the small back wings of the tail.']
    ]
  }));

  SS.add('uk-st-air-forces', SS.quiz({
    title: 'The four forces', intro: 'Which force is it?',
    qs: [
      { q: '<span class="pic">⬆️</span>Pushes the plane up', a: ['Lift', 'Drag', 'Weight'], why: 'Lift pushes up. The wings make most of it.' },
      { q: '<span class="pic">⬇️</span>Pulls the plane down', a: ['Weight', 'Thrust', 'Lift'], why: 'Weight is gravity pulling down.' },
      { q: '<span class="pic">➡️</span>Pushes the plane forward', a: ['Thrust', 'Drag', 'Weight'], why: 'Thrust comes from the engines.' },
      { q: '<span class="pic">⬅️</span>Air pushing back', a: ['Drag', 'Lift', 'Thrust'], why: 'Drag slows the plane down.' },
      { q: '<span class="pic">🛫</span>To take off, lift must be…', a: ['More than weight', 'Less than weight'], why: 'Lift has to beat weight for the plane to climb.' }
    ]
  }));

  SS.add('uk-st-air-safe', SS.sort({
    title: 'Safe at the airfield?', intro: 'Is it safe, or not safe?',
    bins: [{ id: 'safe', label: '✅ Safe' }, { id: 'no', label: '⛔ Not safe' }],
    cards: [
      { t: '<span class="pic">👣</span>Stay with my group', bin: 'safe', why: 'Leaders can keep you safe when you stay together.' },
      { t: '<span class="pic">🛤️</span>Walk on the path round the edge', bin: 'safe', why: 'Keep to the edge. Don\u2019t cut across the airfield.' },
      { t: '<span class="pic">👂</span>Listen to the people in charge', bin: 'safe', why: 'They know which runways are in use.' },
      { t: '<span class="pic">🌀</span>Touch a propeller', bin: 'no', why: 'Never touch one, even if it is still. It can start to turn.' },
      { t: '<span class="pic">🛬</span>Cross the runway as a plane lands', bin: 'no', why: 'Never cross when a plane is landing or taking off.' },
      { t: '<span class="pic">💨</span>Stand behind a jet engine', bin: 'no', why: 'Jet engines blow hard behind and suck in air at the front.' },
      { t: '<span class="pic">⛽</span>Play near the fuel', bin: 'no', why: 'Fuel can catch fire. Keep well away.' }
    ]
  }));

})();
