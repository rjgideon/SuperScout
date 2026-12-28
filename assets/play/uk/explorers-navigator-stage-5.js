/* Activities for the UK Navigator stage 5 guide (Explorers). */
(function () {
  "use strict";
  SS.add('uk-ex-nav5-skills', SS.match({
    title: 'Navigation tricks', intro: 'Match each navigation technique to what it means.',
    left: 'Technique', right: 'What it means',
    pairs: [
      ['Handrail', 'Follow a line feature like a wall or stream', 'It does most of the work for you.'],
      ['Attack point', 'Go to an easy feature near a hard target first', 'Then navigate carefully for the last short stretch.'],
      ['Aiming off', 'Aim to one side of a target on a line feature', 'You know which way to turn when you hit the line.'],
      ['Ticking off', 'Notice features as you pass them', 'You always know where you are on the map.'],
      ['Pacing', 'Count double steps to measure distance', 'Know your count for 100 m.']
    ]
  }));
  SS.add('uk-ex-nav5-plan', SS.sequence({
    title: 'Plan the hill day', intro: 'Put the steps of planning a 20 km route in a sensible order.',
    steps: [
      { t: 'Agree the start, finish and terrain with the adult setting the route', why: 'They decide what is suitable for the group.' },
      { t: 'Split the route into legs and write grid references for each point', why: 'Legs make the plan easy to follow.' },
      { t: 'Measure bearing, distance and height gained for each leg', why: 'These come straight from the map.' },
      { t: 'Work out times with Naismith\u2019s rule, adjusted for your group', why: 'Distance and climb both take time.' },
      { t: 'Add escape routes and check the weather forecast', why: 'Plan how to get down quickly if needed.' },
      { t: 'Leave a copy of the route card with someone at base', why: 'They know where to look if you are late.' }
    ]
  }));
})();
