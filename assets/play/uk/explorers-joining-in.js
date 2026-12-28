/* Activities for the UK Explorers Joining In Award guide. Rules from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-join-count', SS.quiz({
    title: 'Which number next?', intro: 'Joining In badges count years in Scouts, whatever the section.',
    qs: [
      { q: 'Sam joined Beavers at 6 and is now 14, starting Explorers. Roughly which badge is next?', a: ['Year 8 or 9, carrying on the count', 'Year 1, starting again', 'None, Explorers don\u2019t get them'], why: 'The numbers carry on from earlier sections.' },
      { q: 'How often can you get a new badge?', a: ['Every 12 months from when you first joined', 'Every term', 'Once only'], why: 'One every 12 months.' },
      { q: 'How many can you get while in Explorers?', a: ['Up to four', 'One', 'Ten'], why: 'Up to four, one a year.' }
    ]
  }));
})();
