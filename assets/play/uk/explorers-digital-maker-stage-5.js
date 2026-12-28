/* Activities for the UK Digital Maker stage 5 guide (Explorers). */
(function () {
  "use strict";
  SS.add('uk-ex-dm5-cycle', SS.sequence({
    title: 'From problem to project', intro: 'Ava\u2019s Unit hut gets too cold and nobody notices until the meeting. Put her project steps in order.',
    steps: [
      { t: 'Ask the leaders what goes wrong with the hut heating', why: 'Start with the people who have the problem.' },
      { t: 'Write the problem in one sentence', why: '\u201cNobody knows the hut is cold until Explorers arrive.\u201d' },
      { t: 'Sketch ideas and choose a temperature sensor that sends an alert', why: 'Design before you build.' },
      { t: 'Build a simple version with a micro:bit and test it for a week', why: 'Get something working early.' },
      { t: 'Fix the false alarms the leaders reported', why: 'Testing shows what to improve.' },
      { t: 'Write a step-by-step guide so another Unit can build one', why: 'Sharing is part of stage 5.' }
    ]
  }));
})();
