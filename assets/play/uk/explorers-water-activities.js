/* Activities for the UK Explorers Water Activities guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-wat-cold', SS.quiz({
    title: 'Cold water', intro: 'Cold water is the big hidden danger on UK waters.',
    qs: [
      { q: 'Below what temperature does water count as cold?', a: ['15°C', '5°C', '25°C'], why: 'The RNLI says water below 15°C can seriously affect breathing and movement.' },
      { q: 'You fall in unexpectedly. What first?', a: ['Relax and float until your breathing settles', 'Swim hard for the bank straight away', 'Take your buoyancy aid off'], why: 'Float first. The gasping passes within a minute.' },
      { q: 'A friend is struggling near the bank. Best help?', a: ['Reach with a paddle or throw a line, staying on the bank', 'Jump in after them', 'Run for help and leave them'], why: 'Reach or throw, don’t go.' }
    ]
  }));
  SS.add('uk-ex-wat-plan', SS.sequence({
    title: 'Plan the trip', intro: 'Put planning a river journey in order.',
    steps: [
      { t: 'Agree the trip with your leader and a qualified instructor', why: 'No water activity without the right person.' },
      { t: 'Check the forecast, wind and river levels', why: 'Conditions decide whether you go.' },
      { t: 'Plan the route, breaks and get-out points', why: 'Know where you can stop early.' },
      { t: 'Check kit: buoyancy aids, helmets, spare clothes, first aid', why: 'Kit checks before you launch.' },
      { t: 'Do the trip and log it', why: 'Then review it with the group.' }
    ]
  }));
})();
