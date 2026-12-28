/* Activities for the UK Explorers Sports and Fitness guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-sf-access', SS.sort({
    title: 'More accessible?', intro: 'Sort each change to a game of football.',
    bins: [{ id: 'yes', label: 'Makes it more accessible' }, { id: 'no', label: 'Doesn’t help' }],
    cards: [
      { t: 'A ball with a bell inside', bin: 'yes', why: 'Helps visually impaired players track it.' },
      { t: 'Walking football rules, with no running', bin: 'yes', why: 'Opens the game to people who can’t run.' },
      { t: 'Making the pitch twice as long', bin: 'no', why: 'That makes it harder for most players.' },
      { t: 'Clear hand signals from the referee', bin: 'yes', why: 'Helps deaf players follow the game.' }
    ]
  }));
})();
