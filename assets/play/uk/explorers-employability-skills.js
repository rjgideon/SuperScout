/* Activities for the UK Explorers Employability Skills guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-emp-star2', SS.sequence({
    title: 'STAR in order', intro: 'Put this mock interview answer in STAR order.',
    steps: [
      { t: 'Situation: our Unit’s fundraising stall had no float on the morning of the fete', why: 'Set the scene.' },
      { t: 'Task: I was in charge of the money', why: 'Say what you had to do.' },
      { t: 'Action: I asked a leader to change a note, and set up a card reader we already had', why: 'Say what you did.' },
      { t: 'Result: we opened on time and took more than last year', why: 'Say how it turned out.' }
    ]
  }));
  SS.add('uk-ex-emp-soft', SS.sort({
    title: 'Soft or hard skill?', intro: 'Hard skills are specific and testable. Soft skills are how you work with people and problems.',
    bins: [{ id: 'soft', label: 'Soft skill' }, { id: 'hard', label: 'Hard skill' }],
    cards: [
      { t: 'Keeping calm when a plan falls apart', bin: 'soft', why: 'That’s resilience.' },
      { t: 'Listening to a customer’s complaint', bin: 'soft', why: 'Communication.' },
      { t: 'Turning up on time every shift', bin: 'soft', why: 'Reliability.' },
      { t: 'Typing 60 words a minute', bin: 'hard', why: 'A measurable skill.' },
      { t: 'Using a spreadsheet formula', bin: 'hard', why: 'A specific technical skill.' },
      { t: 'Holding a food hygiene certificate', bin: 'hard', why: 'A qualification.' }
    ]
  }));
})();
