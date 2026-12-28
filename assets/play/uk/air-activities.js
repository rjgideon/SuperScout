/* Activities for the UK Air Activities guide (stages 3 and 4). Knowledge and decisions only: flying is learned with
   qualified instructors. Facts from NASA Glenn (lift, angle of attack, stall, control surfaces, elevator and pitch),
   SKYbrary (circuit, Morse identifiers), CAA (Drone Code, Skyway Code, distress and urgency signals),
   Met Office (wind measurement, METARs) and the Scouts stage pages (flight time sums). */
(function () {
  "use strict";
  SS.add('uk-aa-stall', SS.quiz({
    title: 'Lift and the stall', intro: 'You\u2019re explaining wings to your patrol. Pick the best answer each time.', take: 5,
    qs: [
      { q: 'What is the angle of attack?', a: ['The tilt of the wing against the oncoming air', 'The angle of the plane\u2019s nose to the ground', 'How steeply the plane is turning'], why: 'It\u2019s measured between the wing and the air flowing at it, not the ground.' },
      { q: 'For small angles, what happens to lift if you tilt the wing a little more?', a: ['Lift goes up', 'Lift goes down', 'Nothing changes'], why: 'NASA says lift rises almost in step with angle for small angles.' },
      { q: 'What is a stall?', a: ['The wing is tilted so far that the air breaks away and lift suddenly drops', 'The engine stops', 'The plane runs out of fuel'], why: 'A stall is about airflow over the wing. Gliders, with no engine at all, can stall.' },
      { q: 'Which of these is most likely to lead to a stall?', a: ['Flying slower and slower while raising the nose to stay level', 'Flying fast and level', 'Lowering the nose gently'], why: 'To keep enough lift when slow, the pilot raises the nose, and the angle of attack climbs towards the stall.' },
      { q: 'How does a pilot get out of a stall?', a: ['Lower the nose so the angle of attack drops', 'Pull back harder', 'Turn sharply'], why: 'Reducing the angle lets the air flow smoothly over the wing again.' }
    ]
  }));

  SS.add('uk-aa-controls', SS.match({
    title: 'Which control?', intro: 'Match each control surface to what it does.', left: 'Control surface', right: 'What it does', take: 4,
    pairs: [
      ['Ailerons', 'Roll: tip the wings side to side', 'One goes up and the other goes down, so one wing lifts more.'],
      ['Elevators', 'Pitch: nose up or nose down', 'Bend them up and the tail goes down, so the nose comes up.'],
      ['Rudder', 'Yaw: swing the nose left or right', 'It\u2019s the hinged back edge of the fin.'],
      ['Flaps', 'More lift at low speed, for take-off and landing', 'They\u2019re lowered on take-off and landing, not used to steer.']
    ]
  }));

  SS.add('uk-aa-time', SS.quiz({
    title: 'Flight time sums', intro: 'Your plane flies at 90 knots through the air. Ground speed = airspeed minus headwind, or plus tailwind. Time = distance \u00f7 ground speed.', take: 5,
    qs: [
      { q: 'No wind. How long to fly 60 nautical miles?', a: ['40 minutes', '60 minutes', '30 minutes'], why: '60 \u00f7 90 = 0.67 hours. 0.67 \u00d7 60 = 40 minutes.' },
      { q: 'A 15 knot headwind. What\u2019s your ground speed?', a: ['75 knots', '105 knots', '90 knots'], why: 'A headwind pushes against you: 90 \u2212 15 = 75.' },
      { q: 'So how long for the 60 nautical miles with that headwind?', a: ['48 minutes', '40 minutes', '36 minutes'], why: '60 \u00f7 75 = 0.8 hours, which is 48 minutes.' },
      { q: 'A 30 knot tailwind. How long now?', a: ['30 minutes', '60 minutes', '45 minutes'], why: '90 + 30 = 120 knots. 60 \u00f7 120 = 0.5 hours, which is 30 minutes.' },
      { q: 'You\u2019re planning fuel. Which wind do you plan for?', a: ['The headwind, because it makes the trip longest', 'The tailwind, because it\u2019s quickest', 'No wind, it averages out'], why: 'Plan for the slowest case, so you never run short.' }
    ]
  }));

  SS.add('uk-aa-drone', SS.sort({
    title: 'Drone Code check', intro: 'A friend has a new drone. For each plan, is it within the CAA\u2019s Drone Code, or not?', take: 8,
    bins: [{ id: 'ok', label: 'Within the code', hint: 'Fine, if all else checks out' }, { id: 'no', label: 'Against the code', hint: 'Don\u2019t fly' }],
    cards: [
      { t: 'Fly at 100 metres over an empty field, with the drone always in sight', bin: 'ok', why: 'The limit is 120 metres.' },
      { t: 'Fly up to 200 metres to film the whole valley', bin: 'no', why: 'Stay below 120 metres (400 feet).' },
      { t: 'Hover over the crowd at a summer festival', bin: 'no', why: 'Never fly over crowds, whatever size the drone is.' },
      { t: 'Film the planes landing from just inside the airport fence', bin: 'no', why: 'Airports have flight restriction zones. Entering one without permission is against the law.' },
      { t: 'Check maps and local signs for restrictions before flying', bin: 'ok', why: 'The code says to check before every flight, including byelaws on local signs.' },
      { t: 'Keep flying to film a fire engine at an emergency', bin: 'no', why: 'Stop at once near an emergency unless the emergency services say otherwise.' },
      { t: 'Land straight away when you hear an air ambulance coming', bin: 'ok', why: 'Watch for low-flying aircraft and keep clear of them.' },
      { t: 'Fly a 1 kg drone 10 metres over strangers in the park', bin: 'no', why: 'Bigger drones must stay 50 metres sideways from people who aren\u2019t part of the flight.' }
    ]
  }));

  SS.add('uk-aa-circuit', SS.sequence({
    title: 'Round the circuit', intro: 'Put the legs of a circuit in order, from take-off to touchdown.',
    steps: [
      { t: 'Take off into the wind', why: 'Aircraft normally take off and land into the wind.' },
      { t: 'Upwind leg: climb straight ahead', why: 'Also called the departure leg.' },
      { t: 'Turn onto the crosswind leg', why: 'Now flying across the wind.' },
      { t: 'Downwind leg: fly alongside the runway and call \u201cdownwind\u201d', why: 'Parallel to the runway. Controllers may ask you to extend it to make space.' },
      { t: 'Turn onto the base leg and call \u201cturning base\u201d', why: 'A right-angle turn towards the line of the runway.' },
      { t: 'Turn onto final, lined up with the runway', why: 'Getting ready to touch down.' },
      { t: 'Land into the wind', why: 'Into the wind means a lower ground speed, so a shorter landing run.' }
    ]
  }));

  SS.add('uk-aa-radio', SS.quiz({
    title: 'Mayday or pan-pan?', intro: 'Pick the right call for each situation (as studied, never used in play on a real radio).', take: 4,
    qs: [
      { q: 'The engine has stopped over the hills and the pilot needs help now.', a: ['MAYDAY', 'PAN PAN', 'No call needed'], why: 'Grave and immediate danger, help needed now: that\u2019s distress.' },
      { q: 'A passenger is unwell and the pilot wants to land soon, but the plane is fine.', a: ['PAN PAN', 'MAYDAY', 'No call needed'], why: 'Urgent and about someone on board, but no immediate danger: that\u2019s urgency.' },
      { q: 'A warning light means the plane should land soon, though it\u2019s flying normally.', a: ['PAN PAN', 'MAYDAY', 'No call needed'], why: 'Forced to land, but no immediate help needed.' },
      { q: 'Why do pilots check a beacon\u2019s Morse code before using it?', a: ['To be sure it\u2019s the right beacon and it\u2019s working', 'To get the weather', 'To talk to the control tower'], why: 'SKYbrary says the pilot must identify the station before using it.' }
    ]
  }));
})();
