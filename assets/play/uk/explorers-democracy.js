/* Activities for the UK Explorers Democracy guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-dem-who', SS.match({
    title: 'Who decides what?', intro: 'Match each decision to who usually makes it in England.',
    left: 'Decision', right: 'Who',
    pairs: [
      ['Bin collections and local libraries', 'Your local council', 'Councils run many local services.'],
      ['National laws and taxes', 'The UK Parliament', 'Parliament makes UK-wide laws.'],
      ['Ideas from young people to their council', 'A youth council or forum', 'Youth councils give young people a voice locally.']
    ]
  }));
  SS.add('uk-ex-dem-quiz', SS.quiz({
    title: 'Democracy check', intro: 'Quick questions.',
    qs: [
      { q: 'Where can 16 and 17-year-olds already vote in their parliament’s elections?', a: ['Scotland and Wales', 'Nowhere in the UK', 'Only England'], why: 'Scotland and Wales lowered the age for their own elections.' },
      { q: 'What would the 2026 Bill do?', a: ['Bring votes at 16 to all UK elections', 'Raise the voting age to 21', 'End local elections'], why: 'It proposes votes at 16 for all UK elections.' },
      { q: 'What’s this badge about?', a: ['Understanding decisions and having your say', 'Joining a political party', 'Telling people how to vote'], why: 'Scouts says it isn’t about promoting parties.' }
    ]
  }));
})();
