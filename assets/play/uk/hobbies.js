/* Activities for the UK Hobbies guide. Rules about which hobbies count come from the Scouts Hobbies page. */
(function () {
  "use strict";
  SS.add('uk-hob-pick', SS.quiz({
    title: 'Does it count?', intro: 'Choose the best answer each time.', take: 5,
    qs: [
      { q: 'Ali already has the Musician badge. Can Ali use guitar practice for Option 1?', a: ['No, pick something without a badge Ali already has', 'Yes, any hobby counts', 'Only if Ali plays a new song'], why: 'Option 1 is a hobby you don\u2019t already have an activity badge for.' },
      { q: 'Does reading count as a hobby?', a: ['Yes, the official page says it can', 'No, only physical hobbies count', 'Only reading Scout books'], why: 'A hobby is something you do regularly in your free time for enjoyment, and reading can count.' },
      { q: 'How long do you keep your record for?', a: ['At least four months', 'One week', 'One year'], why: 'Both options take at least four months.' },
      { q: 'Can you earn more than one Hobbies badge?', a: ['Yes', 'No, only one ever', 'Only after age 14'], why: 'The official tips say so.' },
      { q: 'Who do you talk to about your collection in Option 2?', a: ['Your Patrol Leader or your Troop', 'Nobody', 'Only your family'], why: 'Explain why you chose it and what you like about it.' }
    ]
  }));

  SS.add('uk-hob-log', SS.sort({
    title: 'Useful record or not?', intro: 'Which log entries actually help?', take: 7,
    bins: [{ id: 'good', label: 'Useful entry' }, { id: 'weak', label: 'Not much use' }],
    cards: [
      { t: '12 Mar, 40 min: baked bread. Too dense, next time knead longer', bin: 'good', why: 'Date, time, what happened and what to change.' },
      { t: 'Did stuff', bin: 'weak', why: 'No date, nothing about what you did or learned.' },
      { t: 'A photo of each origami model with the date on it', bin: 'good', why: 'Pictures show progress clearly.' },
      { t: 'Writing four months of entries the night before you see your leader', bin: 'weak', why: 'Write as you go. That\u2019s what makes it a record.' },
      { t: 'Monthly goal: juggle three balls for 30 catches. Got to 22', bin: 'good', why: 'A goal and an honest result.' },
      { t: 'One entry in February, then nothing until June', bin: 'weak', why: 'A hobby is something you do regularly.' },
      { t: 'Chess club scores, with a note on one thing you learned each week', bin: 'good', why: 'Results and learning together.' }
    ]
  }));

  SS.add('uk-hob-talk', SS.sequence({
    title: 'Plan your collection talk', intro: 'Put your five-minute talk in a good order.',
    steps: [
      { t: 'Hold up your favourite piece to grab attention', why: 'Start with something to look at.' },
      { t: 'Say what you collect and how you started', why: 'The story behind it.' },
      { t: 'Explain how you sort and label your collection', why: 'Shows the care you\u2019ve taken.' },
      { t: 'Show the rarest or strangest piece and its story', why: 'Everyone loves a surprise.' },
      { t: 'Say why you chose it and what you like about it', why: 'The badge asks for exactly this.' },
      { t: 'Ask for questions', why: 'Leave time for your audience.' }
    ]
  }));
})();
