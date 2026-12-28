/* Activities for the UK Athletics Plus guide. Warm-up and cool-down from the NHS and NHS inform pages; safety rules from
   Athletics Northern Ireland's track and field safety sheet; events, the two-and-one rule and the age totals from the
   Scouts Athletics Plus badge page. */
(function () {
  "use strict";
  SS.add('uk-ap-which', SS.sort({
    title: 'Warm-up or cool-down?', intro: 'Does each of these belong before your events or after them?', take: 8,
    bins: [{ id: 'warm', label: 'Warm-up', hint: 'Before' }, { id: 'cool', label: 'Cool-down', hint: 'After' }],
    cards: [
      { t: 'Light jogging to raise your heart rate', bin: 'warm', why: 'A warm-up raises your heart rate, so more oxygen reaches your muscles.' },
      { t: 'Leg swings before your 100 m', bin: 'warm', why: 'Moving stretches that match the event belong in the warm-up.' },
      { t: 'Arm circles before the shot put', bin: 'warm', why: 'Get the shoulders moving through their range before you throw.' },
      { t: 'Slow from a jog to a walk', bin: 'cool', why: 'Bring the intensity down gradually first.' },
      { t: 'Hold a gentle calf stretch for 10 to 15 seconds', bin: 'cool', why: 'NHS inform suggests 10 to 15 second stretches in the cool-down.' },
      { t: 'Let your heart rate come down gradually', bin: 'cool', why: 'That\u2019s the main job of a cool-down.' },
      { t: 'March on the spot for 3 minutes', bin: 'warm', why: 'The first part of the NHS warm-up.' },
      { t: 'Start your body\u2019s recovery', bin: 'cool', why: 'Cooling down begins recovery.' },
      { t: 'Get your nerves and muscles working together', bin: 'warm', why: 'A warm-up primes you to move efficiently.' }
    ]
  }));

  SS.add('uk-ap-safe', SS.sort({
    title: 'Safe or not?', intro: 'Competition day. Is each thing safe, or should someone stop it?', take: 10,
    bins: [{ id: 'safe', label: 'Safe', hint: 'Do this' }, { id: 'unsafe', label: 'Not safe', hint: 'Stop it' }],
    cards: [
      { t: 'Shouting a warning and checking the landing area before a discus throw', bin: 'safe', why: 'Check it\u2019s clear and warn everyone in sight, every throw.' },
      { t: 'Waiting your turn inside the discus cage to get a good view', bin: 'unsafe', why: 'Wait behind the cage, never in it with the thrower.' },
      { t: 'Cutting across the field while the javelin is being thrown', bin: 'unsafe', why: 'Never cross a throws area during long throws. Walk round.' },
      { t: 'Leaving your bag at the side, well away from the track', bin: 'safe', why: 'Never leave kit on or near the track or runways.' },
      { t: 'Putting your tracksuit top on the long jump runway', bin: 'unsafe', why: 'Never leave anything on a runway.' },
      { t: 'Racing with headphones in', bin: 'unsafe', why: 'You won\u2019t hear instructions or warnings.' },
      { t: 'Running through the finish line', bin: 'safe', why: 'Don\u2019t dive at it. Run through.' },
      { t: 'Trying the high jump flop onto a pile of gym mats with no coach', bin: 'unsafe', why: 'Only onto a proper landing bed, with a competent coach in charge.' },
      { t: 'Looking both ways before crossing the track', bin: 'safe', why: 'Runners coming round the bend can\u2019t stop instantly.' },
      { t: 'Throwing the cricket ball back towards the throwing line to save walking', bin: 'unsafe', why: 'Never throw towards people. Walk it back.' },
      { t: 'Turning your back on the throwing area to chat', bin: 'unsafe', why: 'Never turn your back on a throwing area in the infield.' }
    ]
  }));

  SS.add('uk-ap-jav', SS.sequence({
    title: 'Collecting a javelin', intro: 'Everyone has thrown. Put collecting the javelin safely in order.',
    steps: [
      { t: 'Wait until every athlete has thrown', why: 'Nobody goes out while anyone could still throw.' },
      { t: 'Wait for the coach to tell you to collect', why: 'The adult in charge says when it\u2019s safe.' },
      { t: 'Walk out, never run', why: 'Running near javelins in the ground is how people get hurt.' },
      { t: 'Approach your javelin from the side', why: 'Not from the tail end, which sticks up at an angle.' },
      { t: 'Push it upright, then pull it straight out of the ground', why: 'That\u2019s how Athletics Northern Ireland says to remove it.' },
      { t: 'Carry it upright, point down, in front of your body', why: 'And walk it back. Never throw it back to the line.' }
    ]
  }));

  SS.add('uk-ap-mix', SS.sort({
    title: 'Does this mix count?', intro: 'You need two track and one field event, or one track and two field. Does each choice of three count?', take: 8,
    bins: [{ id: 'yes', label: 'Counts', hint: 'Two and one' }, { id: 'no', label: 'Doesn\u2019t count', hint: 'Change one' }],
    cards: [
      { t: '100 m, 200 m and long jump', bin: 'yes', why: 'Two track, one field.' },
      { t: 'Shot, discus and 800 m', bin: 'yes', why: 'Two field, one track.' },
      { t: '100 m, 400 m and 1500 m', bin: 'no', why: 'Three track events. Swap one for a field event.' },
      { t: 'High jump, long jump and cricket ball', bin: 'no', why: 'Three field events. Swap one for a track event.' },
      { t: '200 m, high jump and shot', bin: 'yes', why: 'One track, two field.' },
      { t: '800 m, 1500 m and discus', bin: 'yes', why: 'Two track, one field.' },
      { t: 'Shot, discus and cricket ball', bin: 'no', why: 'All throws, so all field. You need at least one track event.' },
      { t: 'Long jump, 100 m and cricket ball', bin: 'yes', why: 'One track, two field.' }
    ]
  }));

  SS.add('uk-ap-points', SS.quiz({
    title: 'Enough points?', intro: 'Use the age totals from the badge page: under 11 needs 6, under 12 needs 9, under 13 needs 13, under 14 needs 17, under 15 needs 22.', take: 6,
    qs: [
      { q: 'A Scout under 12 scores 4, 3 and 2.', a: ['Enough: 9 points, and 9 are needed', 'Not enough', 'Only the best event counts'], why: '4 + 3 + 2 = 9, which meets the under 12 total.' },
      { q: 'A Scout under 13 scores 5, 4 and 3.', a: ['Not enough: 12 points, and 13 are needed', 'Enough', 'Enough, because two scores are over 3'], why: '5 + 4 + 3 = 12. One more point in any event would do it.' },
      { q: 'A Scout under 11 scores 3 in the 100 m and 3 in the long jump, and hasn\u2019t done a third event.', a: ['Not yet: they still need a third event', 'Done, because 6 points is the under 11 total', 'Done, because two events are enough'], why: 'The badge asks for three events, as well as the points.' },
      { q: 'A Scout under 14 scores 6, 6 and 5.', a: ['Enough: 17 points, and 17 are needed', 'Not enough', 'They need 22'], why: '6 + 6 + 5 = 17, the under 14 total. 22 is for under 15.' },
      { q: 'On the chart, how many points is a 100 m in 13.4 seconds?', a: ['10', '1', '5'], why: '13.4 seconds is the top row, worth 10 points.' },
      { q: 'On the chart, a long jump of 2.10 m is worth...', a: ['1 point', '10 points', 'Nothing'], why: '2.10 m is the bottom row of the long jump column: 1 point.' },
      { q: 'What should you do before every event on the day?', a: ['Warm up properly', 'Skip it to save energy', 'Only stretch after'], why: 'A warm-up helps prevent injury and makes exercise more effective.' }
    ]
  }));
})();
