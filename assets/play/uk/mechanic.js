/* Activities for the UK Mechanic guide (motor car option in full). Practice only: every check is done on a real car
   with an adult, following its handbook. Facts from Haynes (four-stroke engine), the RAC (clutch, screenwash, coolant,
   bulbs, wipers, tyre pressure, changing a wheel, tyre law), evo (differentials), RoSPA and Kwik Fit (tyres),
   the Highway Code annex 6 and GOV.UK (MOT). */
(function () {
  "use strict";
  SS.add('uk-mx-engine', SS.sequence({
    title: 'Four strokes', intro: 'Put the strokes of a four-stroke engine in order, starting as the piston begins to move down.',
    steps: [
      { t: 'Intake: the piston moves down and draws air and fuel in through the inlet valve', why: 'The first stroke fills the cylinder.' },
      { t: 'Compression: valves shut, the piston moves up and squeezes the mix', why: 'With both valves closed, the mix is squeezed into a small space.' },
      { t: 'The mix is lit near the top of the stroke', why: 'This happens in the combustion chamber, just as compression ends.' },
      { t: 'Power: the burning mix expands and pushes the piston down', why: 'This is the only stroke that makes power.' },
      { t: 'Exhaust: the piston moves up and pushes the burnt gas out through the exhaust valve', why: 'Then the cycle starts again with intake.' }
    ]
  }));

  SS.add('uk-mx-bonnet', SS.match({
    title: 'What does it do?', intro: 'Match each part or fluid to its job.', left: 'Part', right: 'Its job', take: 5,
    pairs: [
      ['Clutch', 'Links the engine to the gearbox, and unlinks it when you press the pedal', 'So you can change gear or stop without stalling.'],
      ['Differential', 'Lets the wheels on an axle turn at different speeds on a bend', 'The outer wheel travels further and faster than the inner one.'],
      ['Coolant (antifreeze)', 'Carries heat away, and stops freezing and corrosion', 'It also raises the boiling point.'],
      ['Screenwash', 'Clears dirt, insects, salt and oily film from the windscreen', 'Plain water does a worse job and can freeze.'],
      ['Flywheel', 'The spinning surface the clutch disc presses against', 'It also keeps the engine turning briefly when the clutch is disengaged.']
    ]
  }));

  SS.add('uk-mx-tyres', SS.quiz({
    title: 'Tyre check', intro: 'You\u2019re checking the family car\u2019s tyres with a parent or carer. Choose the best answer.', take: 6,
    qs: [
      { q: 'When should you check the pressures?', a: ['When the tyres are cold, before driving', 'Straight after a long drive', 'Only when one looks flat'], why: 'Tyres that have just been driven give wrong readings.' },
      { q: 'Where do you find the right pressure?', a: ['Sticker in the driver\u2019s door frame, the fuel cap or the handbook', 'On the side of the tyre, the biggest number', 'Any garage pump\u2019s default setting'], why: 'The car maker sets the pressure, and it may differ for a full load.' },
      { q: 'What is the legal minimum tread for a car tyre?', a: ['1.6 mm across the central three-quarters, all the way round', '3 mm anywhere on the tyre', '1 mm in the middle'], why: 'That\u2019s the law. RoSPA advises changing at about 3 mm.' },
      { q: 'You put a 20p coin in the tread and can see its outer band. What does that mean?', a: ['The tread may be near or below the legal limit: get it checked', 'The tyre is fine', 'The pressure is too high'], why: 'If the outer band is hidden, the tread is above the legal limit.' },
      { q: 'One front tyre is new and the other is badly worn. Why is that a problem?', a: ['Uneven grip: the car can pull to one side when braking', 'It\u2019s only a problem for looks', 'It isn\u2019t, as long as both are legal'], why: 'Tyres with different tread on one axle grip unevenly. Replace in pairs.' },
      { q: 'How much could you be fined for one illegal tyre?', a: ['Up to \u00a32,500 and 3 penalty points', '\u00a350, no points', 'Nothing, it\u2019s just advice'], why: 'That\u2019s for each illegal tyre.' }
    ]
  }));

  SS.add('uk-mx-wheel', SS.sequence({
    title: 'Change a wheel', intro: 'Put the steps for removing and refitting a wheel in order.',
    steps: [
      { t: 'Flat, safe ground: handbrake on, in gear or park, engine off, hazards on, everyone out', why: 'Never jack a car on a slope or where traffic puts you at risk.' },
      { t: 'Chock the wheel diagonally opposite', why: 'It stops the car rolling.' },
      { t: 'Loosen the wheel nuts while the car is on the ground', why: 'The RAC says it\u2019s easier and safer while the car is on the ground.' },
      { t: 'Jack up slowly at the handbook\u2019s jacking point', why: 'Other places may not take the weight.' },
      { t: 'Remove the nuts and the wheel, and lay it flat', why: 'A wheel lying flat can\u2019t roll away.' },
      { t: 'Fit the wheel and do the nuts up by hand', why: 'They\u2019re tightened properly once the tyre is back on the ground.' },
      { t: 'Lower until it touches, then tighten in a star pattern', why: 'Tighten them gradually, in a diagonal or star pattern.' },
      { t: 'Lower fully, remove the jack and check the nuts again', why: 'A torque wrench set to the maker\u2019s figure is best.' }
    ]
  }));

  SS.add('uk-mx-mot', SS.sort({
    title: 'Does the MOT check it?', intro: 'An MOT checks important parts meet the legal standard. It isn\u2019t a service. Sort each item.', take: 10,
    bins: [{ id: 'yes', label: 'MOT checks it', hint: 'Safety and the law' }, { id: 'no', label: 'Not part of the MOT', hint: 'Service or extras' }],
    cards: [
      { t: 'Tyre tread depth', bin: 'yes', why: 'Tyres and wheels are checked for condition, size, type and tread.' },
      { t: 'Seatbelts', bin: 'yes', why: 'They must be present, working and securely attached.' },
      { t: 'Wipers and washers', bin: 'yes', why: 'They must give the driver a clear view of the road.' },
      { t: 'Number plates', bin: 'yes', why: 'Checked for condition, colour and correct characters.' },
      { t: 'Brakes', bin: 'yes', why: 'Condition, operation and performance are all checked.' },
      { t: 'The horn', bin: 'yes', why: 'It must work and suit the vehicle.' },
      { t: 'The condition of the clutch', bin: 'no', why: 'The MOT doesn\u2019t cover the engine, clutch or gearbox.' },
      { t: 'The condition of the gearbox', bin: 'no', why: 'That\u2019s for a service, not the MOT.' },
      { t: 'The spare wheel', bin: 'no', why: 'Spare wheels and tyres aren\u2019t inspected.' },
      { t: 'The radio', bin: 'no', why: 'Entertainment isn\u2019t on the list.' }
    ]
  }));
})();
