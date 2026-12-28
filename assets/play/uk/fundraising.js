/* Activities for the UK Fundraising guide. Collection ages from the Fundraising Regulator's Code,
   raffle rules from the Gambling Commission, charity checks from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-fun-ok', SS.sort({
    title: 'Fine, or check first?', intro: 'Your patrol has lots of ideas. Sort each one.', take: 10,
    bins: [{ id: 'ok', label: 'Go for it', hint: 'With your leader\u2019s say-so' }, { id: 'no', label: 'Not like that', hint: 'Breaks a rule or needs changing' }],
    cards: [
      { t: 'A sponsored litter pick on the local park, with leaders', bin: 'ok', why: 'Sponsor forms and adult supervision make this a classic.' },
      { t: 'Two 13-year-olds rattle a bucket on the high street', bin: 'no', why: 'Under 16s mustn\u2019t do street collections, and street collections need a council licence.' },
      { t: 'Knocking on doors around the estate asking for cash', bin: 'no', why: 'Under 16s mustn\u2019t do house-to-house collections in England and Wales.' },
      { t: 'A bake sale at the Group\u2019s open evening, with allergens labelled', bin: 'ok', why: 'A good one. Label what\u2019s in each bake.' },
      { t: 'A raffle at the quiz night, tickets sold only on the night', bin: 'ok', why: 'Tickets sold at the event, during it, fits the Gambling Commission\u2019s rules for event raffles.' },
      { t: 'Selling raffle tickets online for a week before the quiz night', bin: 'no', why: 'For an event raffle, tickets can only be sold at the event while it\u2019s on.' },
      { t: 'You count the takings on your own and take them home', bin: 'no', why: 'Under 16s shouldn\u2019t be in overall charge of money. An adult handles it, with a second person checking.' },
      { t: 'Checking the charity\u2019s number on the charity register', bin: 'ok', why: 'That\u2019s how you know it\u2019s a real registered charity.' },
      { t: 'Posting photos of other Scouts on the fundraising page without asking', bin: 'no', why: 'Get permission before taking or sharing photos of young people.' },
      { t: 'An adult sets up an online giving page linked to the charity', bin: 'ok', why: 'Scouts encourages online fundraising, with an adult setting it up.' }
    ]
  }));

  SS.add('uk-fun-pitch', SS.quiz({
    title: 'Which reason raises more?', intro: 'Pick the stronger message each time.', take: 5,
    qs: [
      { q: 'For new tents:', a: ['\u201cOur tents leak. \u00a3300 buys two new ones so 30 Scouts can camp this summer.\u201d', '\u201cPlease give to our Scouts.\u201d', '\u201cWe need money for stuff.\u201d'], why: 'Who it helps, what it buys and why now.' },
      { q: 'For a hospice:', a: ['\u201cEvery \u00a320 pays for an hour of nursing care for a local family.\u201d', '\u201cCharities are good, so give.\u201d', '\u201cDonate or you\u2019re mean.\u201d'], why: 'Specific, honest and kind. Never pressure or guilt people.' },
      { q: 'What makes a reason honest?', a: ['It only promises what the money will really do', 'It makes the problem sound as bad as possible', 'It leaves out the cause so people are curious'], why: 'People trust a clear, true message.' },
      { q: 'How long should it be?', a: ['A sentence or two, short enough for a poster', 'A full page', 'One word'], why: 'Short and clear gets read.' },
      { q: 'What helps people decide how much to give?', a: ['Saying what a small amount buys, like \u201c\u00a35 buys a peg set\u201d', 'Not mentioning money at all', 'Asking for \u00a3100 each'], why: 'It shows that even small gifts matter.' }
    ]
  }));

  SS.add('uk-fun-sum', SS.quiz({
    title: 'Do the maths', intro: 'Work out the fundraising numbers.', take: 5,
    qs: [
      { q: 'You sell 60 cakes at \u00a32. Ingredients cost \u00a325. How much did you raise after costs?', a: ['\u00a395', '\u00a3120', '\u00a3145'], why: '60 \u00d7 \u00a32 = \u00a3120, minus \u00a325 costs = \u00a395.' },
      { q: 'Your target is \u00a3100. How many people giving \u00a35 is that?', a: ['20', '10', '50'], why: '\u00a3100 \u00f7 \u00a35 = 20.' },
      { q: 'A sponsored walk: 12 sponsors pledge \u00a32 per km and you walk 10 km. Total?', a: ['\u00a3240', '\u00a324', '\u00a3120'], why: '12 \u00d7 \u00a32 \u00d7 10 = \u00a3240.' },
      { q: 'Posters cost \u00a36 and you raise \u00a3156. What do you put in your report?', a: ['Raised \u00a3156, costs \u00a36, \u00a3150 after costs', 'Raised \u00a3162', 'Raised \u00a3156, no costs'], why: 'The badge asks you to compare the cost with what you raised.' },
      { q: 'You\u2019ve raised \u00a370 of your \u00a3100 target with a week to go. What\u2019s a good next step?', a: ['Remind your sponsors and add one small extra event', 'Give up', 'Change the target to \u00a370 and say you hit it'], why: 'Be honest in your report, and give it a last push.' }
    ]
  }));
})();
