/* Activities for the UK Nautical Skills stages 5 and 6 guide (Explorers). */
(function () {
  "use strict";
  SS.add('uk-ex-naut-rules', SS.quiz({
    title: 'Rules of the road', intro: 'Test the basic rules for meeting other boats.',
    qs: [
      { q: 'Two powered boats meet head-on. What do both do?', a: ['Turn to starboard', 'Turn to port', 'Stop and wait'], why: 'Both turn right, so they pass port side to port side.' },
      { q: 'You hear one short blast from a ship. What does it mean?', a: ['It is turning to starboard', 'It is turning to port', 'It is going astern'], why: 'One short blast: altering course to starboard.' },
      { q: 'Five or more short blasts mean...', a: ['I\u2019m not sure what you\u2019re doing', 'Help', 'Welcome aboard'], why: 'It is the doubt signal: the other boat isn\u2019t sure you are keeping clear.' },
      { q: 'You are overtaking a slower boat. Who keeps clear?', a: ['You do', 'The slower boat', 'Whoever is bigger'], why: 'The overtaking boat always keeps clear.' },
      { q: 'A big ship is in a narrow channel. What should your dinghy do?', a: ['Keep out of its way', 'Hold your course, sail has priority', 'Follow close behind'], why: 'Small boats must not get in the way of ships that can only use the channel.' }
    ]
  }));
  SS.add('uk-ex-naut-mayday', SS.sort({
    title: 'Mayday or Pan-pan?', intro: 'Sort each problem into the right call.',
    bins: [{ id: 'may', label: 'Mayday' }, { id: 'pan', label: 'Pan-pan' }],
    cards: [
      { t: 'The boat is on fire', bin: 'may', why: 'Grave and immediate danger.' },
      { t: 'Someone has fallen overboard', bin: 'may', why: 'A life is in immediate danger.' },
      { t: 'The engine has failed but you are anchored safely', bin: 'pan', why: 'Serious, but no immediate danger to life.' },
      { t: 'The boat is sinking', bin: 'may', why: 'Grave and immediate danger.' },
      { t: 'A crew member is unwell but not in danger', bin: 'pan', why: 'Urgent help needed, but no immediate danger to life.' }
    ]
  }));
})();
