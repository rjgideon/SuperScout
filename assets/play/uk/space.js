/* Activities for the UK Space guide. Body changes from ESA "Living in space" and NASA; distances from NASA's glossary, the
   ASDC light year sheet and Royal Museums Greenwich; black holes from NASA and UCL; technology from NASA, ESA and the CSA. */
(function () {
  "use strict";
  SS.add('uk-sp-body', SS.match({
    title: 'Six months in orbit', intro: 'Match each change in an astronaut\u2019s body to its cause or its fix.', left: 'What happens', right: 'Why, or what helps', take: 6,
    pairs: [
      ['Puffy face and blocked nose', 'Fluids shift towards the head', 'Without gravity pulling them down, blood and fluids move up the body.'],
      ['Growing 5 to 8 cm taller', 'The spine stretches out', 'It can cause backache, and the height goes back on Earth.'],
      ['Feeling sick for the first few days', 'The inner ear sends confusing signals', 'Half or more of space travellers get it. The brain learns to rely on the eyes.'],
      ['Bones getting weaker', 'Up to about 1% of bone mass a month', 'Bone is lost faster than it\u2019s rebuilt.'],
      ['Muscles shrinking', 'About two hours of exercise a day', 'Treadmill, cycle and the ARED resistance machine.'],
      ['Running on the treadmill without floating off', 'A harness pulls them down', 'So the legs take some weight.']
    ]
  }));

  SS.add('uk-sp-light', SS.sequence({
    title: 'Nearest to furthest', intro: 'Put these in order of how long their light takes to reach you. Shortest first.',
    steps: [
      { t: 'The Sun', why: 'About 8.3 light minutes.' },
      { t: 'Proxima Centauri, the nearest star after the Sun', why: '4.2 light years.' },
      { t: 'Polaris, the North Star', why: 'About 431 light years.' },
      { t: 'Sagittarius A*, the black hole at the centre of our galaxy', why: 'About 27,000 light years.' },
      { t: 'The most distant places Hubble has seen', why: 'More than 13.4 billion light years.' }
    ]
  }));

  SS.add('uk-sp-tech', SS.sort({
    title: 'Which machine did it?', intro: 'Four machines, many jobs. Sort each job to the machine that does it.', take: 10,
    bins: [{ id: 'hub', label: 'Hubble' }, { id: 'webb', label: 'Webb' }, { id: 'rf', label: 'Rosalind Franklin' }, { id: 'arm', label: 'Canadarm2' }],
    cards: [
      { t: 'Launched by the space shuttle in 1990', bin: 'hub', why: 'Hubble went up on Discovery.' },
      { t: 'Orbits about 483 km above the Earth', bin: 'hub', why: 'Above the air, for a clear view.' },
      { t: 'Found moons round Pluto', bin: 'hub', why: 'One of many Hubble discoveries.' },
      { t: 'Launched on Christmas Day 2021', bin: 'webb', why: '25 December 2021, on an Ariane 5.' },
      { t: 'A 6.5-metre mirror that sees in infrared', bin: 'webb', why: 'Infrared lets it study the first galaxies.' },
      { t: 'Works about 1.5 million km from Earth', bin: 'webb', why: 'At a point called L2.' },
      { t: 'Built at Stevenage in the UK', bin: 'rf', why: 'By Airbus, in a special clean room.' },
      { t: 'Will drill up to 2 metres under Mars', bin: 'rf', why: 'To look for signs of past or present life.' },
      { t: 'Catches visiting cargo spacecraft', bin: 'arm', why: 'Then berths them to the station.' },
      { t: 'Walks end over end along the space station', bin: 'arm', why: 'It moves between fixtures on the outside.' },
      { t: 'Helped build the International Space Station', bin: 'arm', why: 'The 17-metre arm did heavy lifting during assembly.' }
    ]
  }));

  SS.add('uk-sp-black', SS.quiz({
    title: 'Black hole detective', intro: 'You can\u2019t see a black hole directly. How would you find one?', take: 5,
    qs: [
      { q: 'Why can\u2019t light escape from close to a black hole?', a: ['Its gravity is too strong', 'It\u2019s too cold', 'Light is soaked up by dust'], why: 'A huge mass packed into a tiny space gives gravity so strong that nothing escapes.' },
      { q: 'How do some black holes form?', a: ['A very massive star runs out of fuel and explodes', 'Two planets crash', 'A comet freezes solid'], why: 'After the supernova, a black hole can be left behind.' },
      { q: 'Stars are whizzing round a spot that looks empty. What might be there?', a: ['A black hole', 'Nothing at all', 'A hole in the telescope'], why: 'Tracking stars round the centre of our galaxy revealed a black hole there, and won a Nobel Prize in 2020.' },
      { q: 'Why can a black hole give off X-rays?', a: ['Gas swirling round it gets incredibly hot', 'The black hole itself shines', 'X-rays bounce off it'], why: 'The gas outside the event horizon glows.' },
      { q: 'What did the Event Horizon Telescope do?', a: ['Joined radio telescopes round the world into one Earth-sized telescope', 'Flew to a black hole', 'Used one giant mirror in space'], why: 'It imaged M87\u2019s black hole in 2019 and Sagittarius A* in 2022.' },
      { q: 'What are gravitational waves?', a: ['Ripples in space, for example when black holes collide', 'Sound waves in space', 'Waves on the sea caused by the Moon'], why: 'Detectors on Earth pick them up.' }
    ]
  }));

  SS.add('uk-sp-north', SS.sequence({
    title: 'Find north by the stars', intro: 'A clear night, a leader with you, and no compass. Put the steps in order.',
    steps: [
      { t: 'Get away from bright lights and look to the northern half of the sky', why: 'The Plough is easier to see in the dark.' },
      { t: 'Find the Plough: seven bright stars like a saucepan', why: 'It\u2019s part of Ursa Major, the Great Bear.' },
      { t: 'Find the two pointer stars at the end of the bowl, away from the handle', why: 'Merak and Dubhe.' },
      { t: 'Follow the line from Merak through Dubhe, out of the top of the bowl', why: 'The pointers always point to Polaris, whichever way up the Plough is.' },
      { t: 'Stop at Polaris, the North Star', why: 'Not very bright, but on its own at the end of the Little Bear\u2019s tail.' },
      { t: 'Face it: that\u2019s north', why: 'Polaris sits almost straight above the North Pole.' }
    ]
  }));

  SS.add('uk-sp-mission', SS.story({
    title: 'Mission to another star', intro: 'You\u2019re in charge of a mission to a planet 4.2 light years away. Your choices keep the crew healthy and the mission on track.',
    meters: [{ id: 'crew', label: 'Crew health', start: 60 }, { id: 'ship', label: 'Ship and supplies', start: 60 }],
    nodes: {
      start: { head: 'Before launch', text: 'Space on the ship is tight. What do you pack most of?', choices: [
        { t: 'Kit to recycle water and air, and seeds to grow food', to: 'year1', ok: true, fb: 'On a journey of years, you can\u2019t carry it all. Recycling and growing keep you going.', set: { ship: 20 } },
        { t: 'As much tinned food as will fit', to: 'year1', ok: false, fb: 'It\u2019ll run out long before you arrive, and there\u2019s nothing left over for spares.', set: { ship: -20 } }] },
      year1: { head: 'Year one', text: 'The crew\u2019s legs feel weak and their bones are thinning. What do you do?', choices: [
        { t: 'Exercise every day on a treadmill with a harness and a resistance machine', to: 'fault', ok: true, fb: 'Astronauts exercise about two hours a day. It slows muscle and bone loss.', set: { crew: 20 } },
        { t: 'Rest more to save energy', to: 'fault', ok: false, fb: 'Without gravity, rest makes muscle and bone loss worse.', set: { crew: -25 } }] },
      fault: { head: 'Year two', text: 'A pump fails. You need help from Earth. How long until you hear back?', choices: [
        { t: 'Years. Fix it ourselves with the spares and manuals', to: 'arrive', ok: true, fb: 'Far from home, messages are slow. A crew that can repair things survives.', set: { ship: 15 } },
        { t: 'A few minutes. Call mission control and wait', to: 'arrive', ok: false, fb: 'Radio travels at the speed of light. Far out, a reply could take years.', set: { ship: -20, crew: -10 } }] },
      arrive: { head: 'Arrival', text: 'You reach the new planet. It might have air, it might not. First move?', choices: [
        { t: 'Send a rover down first to test the air, ground and water', to: 'win', ok: true, fb: 'Robots go first. That\u2019s how we explore Mars today.', set: { crew: 15 } },
        { t: 'Everyone lands straight away and takes their helmets off', to: 'lose', ok: false, fb: 'Never assume. Test first.', set: { crew: -40 } }] },
      win: { end: true, win: true, headline: 'Mission success.', text: 'Your crew is healthy, your ship is working and your rover is sending back data. Careful planning got you across the gap between the stars.' },
      lose: { end: true, headline: 'The mission is in trouble.', text: 'The air on the planet can\u2019t be breathed. Explorers test before they trust. Try again.' }
    }
  }));
})();
