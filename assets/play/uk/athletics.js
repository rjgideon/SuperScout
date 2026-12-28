/* Activities for the UK Athletics guide. Warm-up moves from the NHS warm-up page; cool-down from NHS inform; safety
   rules from Athletics Northern Ireland's track and field safety sheet; events from the Scouts badge page; the
   Sargent jump from Brian Mac Sports Coach. */
(function () {
  "use strict";
  SS.add('uk-at-warm', SS.sequence({
    title: 'The NHS warm-up', intro: 'Put the NHS six-minute warm-up in order, from gentle to fuller movements.',
    steps: [
      { t: 'March on the spot for 3 minutes, arms pumping', why: 'Gentle movement first raises your heart rate and warms the muscles.' },
      { t: 'Heel digs: 60 in 60 seconds', why: 'Works the legs a little harder, still on the spot.' },
      { t: 'Knee lifts: 30 in 30 seconds, knee to the opposite hand', why: 'Bigger leg movement, and it brings in the body and arms.' },
      { t: 'Shoulder rolls: 2 sets of 10 while marching', why: 'Loosens the shoulders and upper back, important for throws.' },
      { t: 'Knee bends: 10, going down no more than about 10 cm', why: 'A small squat to finish preparing the legs.' }
    ]
  }));

  SS.add('uk-at-when', SS.sort({
    title: 'Warm-up or cool-down?', intro: 'Each of these belongs at the start of a session or at the end. Which?', take: 8,
    bins: [{ id: 'warm', label: 'Warm-up', hint: 'Before the events' }, { id: 'cool', label: 'Cool-down', hint: 'After the events' }],
    cards: [
      { t: 'Raise your heart rate gently', bin: 'warm', why: 'A warm-up raises heart rate and blood flow so more oxygen gets to your muscles.' },
      { t: 'Let your heart rate come down gradually', bin: 'cool', why: 'That\u2019s what a cool-down is for.' },
      { t: 'Moving stretches, like leg swings, for the event you\u2019re about to do', bin: 'warm', why: 'Dynamic stretches in a warm-up help your joints move through their range.' },
      { t: 'Hold a calf stretch for 10 to 15 seconds', bin: 'cool', why: 'NHS inform suggests gentle held stretches of 10 to 15 seconds in the cool-down.' },
      { t: 'March on the spot with arms pumping', bin: 'warm', why: 'Part of the NHS warm-up.' },
      { t: 'Slow your jog down to a walk', bin: 'cool', why: 'Lower the intensity first, then stretch.' },
      { t: 'Get your nerves and muscles ready to work together', bin: 'warm', why: 'A warm-up primes you for smooth, quick movement.' },
      { t: 'Start your body\u2019s recovery', bin: 'cool', why: 'A cool-down starts recovery.' },
      { t: 'Gently stretch each main muscle group in turn', bin: 'cool', why: 'Calves, thighs, hips, back, shoulders and arms, held gently.' }
    ]
  }));

  SS.add('uk-at-safe', SS.sort({
    title: 'Safe on the field?', intro: 'Sports afternoon. Is each thing safe or not?', take: 10,
    bins: [{ id: 'safe', label: 'Safe', hint: 'Do this' }, { id: 'unsafe', label: 'Not safe', hint: 'Stop it' }],
    cards: [
      { t: 'Shouting a warning and checking the landing area before throwing', bin: 'safe', why: 'Check it\u2019s clear and warn people before every throw.' },
      { t: 'Running out to grab your javelin while others are still throwing', bin: 'unsafe', why: 'Wait until everyone has thrown and the adult in charge says go.' },
      { t: 'Carrying the javelin upright, point down', bin: 'safe', why: 'That\u2019s the safe way to carry it.' },
      { t: 'Standing in the cage to watch the discus thrower', bin: 'unsafe', why: 'Wait behind the cage, never in it with the thrower.' },
      { t: 'Cutting across the middle of the field while the shot is going', bin: 'unsafe', why: 'Walk round the outside. Never cross a throwing area in use.' },
      { t: 'Putting your long jump marker beside the runway', bin: 'safe', why: 'Markers go at the side, never on the runway.' },
      { t: 'Leaving your bag on the long jump runway', bin: 'unsafe', why: 'Runways must be clear. Someone could trip at full speed.' },
      { t: 'Diving across the finish line to win', bin: 'unsafe', why: 'The safety rules say run through the line. Don\u2019t dive or stumble across it.' },
      { t: 'Taking off your necklace before the high jump', bin: 'safe', why: 'Remove jewellery, or cover it if it can\u2019t come off.' },
      { t: 'Throwing the discus as it gets foggy, because there\u2019s only one go left', bin: 'unsafe', why: 'Never throw discus or javelin in bad light or fog.' },
      { t: 'Looking both ways before crossing the track', bin: 'safe', why: 'Runners can\u2019t stop instantly.' }
    ]
  }));

  SS.add('uk-at-events', SS.sort({
    title: 'Field, track or team?', intro: 'You need at least one event from each group. Sort them.', take: 10,
    bins: [{ id: 'field', label: 'Field events' }, { id: 'track', label: 'Track events' }, { id: 'team', label: 'Team events' }],
    cards: [
      { t: 'Discus', bin: 'field', why: 'A throw, so a field event.' },
      { t: 'Shot put', bin: 'field', why: 'A throw, so a field event.' },
      { t: 'Throwing a cricket ball', bin: 'field', why: 'A throw, so a field event.' },
      { t: 'High jump', bin: 'field', why: 'Jumps are field events too.' },
      { t: 'Sargent jump', bin: 'field', why: 'A standing vertical jump, measured on a wall.' },
      { t: '100 m', bin: 'track', why: 'A sprint on the track.' },
      { t: '1500 m', bin: 'track', why: 'The longest track event on the list.' },
      { t: '100 m hurdles', bin: 'track', why: 'A track race over hurdles.' },
      { t: '4 x 100 m relay', bin: 'team', why: 'Four runners share one race, so it\u2019s in the team group.' },
      { t: 'Team assault course', bin: 'team', why: 'A team event.' },
      { t: 'Assisted blindfold race', bin: 'team', why: 'One runner guides another, so it\u2019s a team event.' }
    ]
  }));

  SS.add('uk-at-quiz', SS.quiz({
    title: 'Beat your best', intro: 'The badge asks you to improve over several tries. Choose the best answer.', take: 5,
    qs: [
      { q: 'How do you show you improved at the long jump?', a: ['Record every try and compare them', 'Tell your leader you felt faster', 'Only write down your best'], why: 'A written record of each try shows the improvement.' },
      { q: 'Your 200 m times are timed on different watches by different people.', a: ['Use the same stopwatch and timer each time if you can', 'It doesn\u2019t matter', 'Count in your head instead'], why: 'Keep things the same so you\u2019re comparing fairly.' },
      { q: 'In the Sargent jump, what gets measured?', a: ['The gap between your standing reach mark and your jump mark', 'How far forward you land', 'How long you\u2019re in the air'], why: 'Chalk marks on the wall: standing reach, then jump reach. Measure the gap.' },
      { q: 'Your ankle starts to hurt on your third try.', a: ['Stop and tell your leader', 'Push through for a better score', 'Do two more quick tries first'], why: 'The NHS says stop straight away if something hurts.' },
      { q: 'It\u2019s been 20 minutes since your warm-up and you\u2019ve been sitting in the cold.', a: ['Warm up again briefly before your event', 'You warmed up once. That\u2019s enough', 'Go straight to a maximum effort'], why: 'You\u2019ve cooled off sitting still. The NHS says warm up for longer if you feel the need.' },
      { q: 'What\u2019s a good thing to change between tries?', a: ['One thing at a time, like your take-off foot', 'Everything at once', 'Nothing. Just try harder'], why: 'Change one thing, then you know what made the difference.' }
    ]
  }));
})();
