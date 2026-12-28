/* Activities for the UK Sports Enthusiast guide. The six parts come from the Scouts Sports Enthusiast badge page; the
   governing bodies and sports councils from Sport Wales's page on recognising sports and national governing bodies.
   The rest is general advice on explaining a sport and checking sports news, with no facts about any one sport. */
(function () {
  "use strict";
  SS.add('uk-se-plan', SS.sort({
    title: 'Which part of the badge?', intro: 'You\u2019re getting ready to talk to your leader. Which of the six parts does each note belong to?', take: 9,
    bins: [
      { id: 'rules', label: 'Rules', hint: 'How it\u2019s played' },
      { id: 'levels', label: 'Levels', hint: 'Local to international' },
      { id: 'people', label: 'People', hint: 'Stars and experts' },
      { id: 'kit', label: 'Equipment', hint: 'What you need' },
      { id: 'event', label: 'Big moment', hint: 'Recent event' },
      { id: 'follow', label: 'Following it', hint: 'Keeping up' }
    ],
    cards: [
      { t: 'What happens when a player is offside', bin: 'rules', why: 'Fouls and penalties are part of the rules.' },
      { t: 'The county league my club plays in', bin: 'levels', why: 'Local and regional competitions are levels of achievement.' },
      { t: 'The coach who changed how my team trains', bin: 'people', why: 'Coaches and experts count as personalities, not just players.' },
      { t: 'Why goalkeepers wear gloves', bin: 'kit', why: 'Talk about what equipment is for, not just what it is.' },
      { t: 'Last summer\u2019s world championship final', bin: 'event', why: 'A recent major event or championship.' },
      { t: 'The podcast I listen to every week', bin: 'follow', why: 'How you keep up to date.' },
      { t: 'How many points a try is worth', bin: 'rules', why: 'Scoring is part of the rules.' },
      { t: 'Whether it\u2019s in the Paralympic Games', bin: 'levels', why: 'The international level.' },
      { t: 'A para athlete whose comeback from injury inspired me', bin: 'people', why: 'Inspiration can be about how someone trains or bounces back.' },
      { t: 'Sports wheelchairs and how they differ from everyday ones', bin: 'kit', why: 'Adapted equipment is part of the kit story.' },
      { t: 'The first time a new rule was used in a big match', bin: 'event', why: 'A landmark in the sport.' },
      { t: 'Checking the governing body website for news', bin: 'follow', why: 'Official sources are a good way to keep up.' }
    ]
  }));

  SS.add('uk-se-rules', SS.sequence({
    title: 'Explaining a sport to a newcomer', intro: 'Put these in the order that makes a sport easiest to understand for someone who has never seen it.',
    steps: [
      { t: 'The aim: how you win', why: 'Everything else makes more sense once people know the goal.' },
      { t: 'Where it\u2019s played and how long a game lasts', why: 'Pitch, court or track, and halves, sets or rounds.' },
      { t: 'Who plays: how many on each side, and the main roles', why: 'Now they can picture the game.' },
      { t: 'How you score, and what each score is worth', why: 'The heart of following a match.' },
      { t: 'What isn\u2019t allowed, and what happens if someone breaks a rule', why: 'Fouls and penalties come after the basics.' },
      { t: 'Who the officials are and how they decide', why: 'Referees, umpires, judges and video review.' }
    ]
  }));

  SS.add('uk-se-levels', SS.sort({
    title: 'Climb the ladder', intro: 'Put each place to compete on the right rung. (These are general examples; your sport will have its own names.)', take: 8,
    bins: [
      { id: 'local', label: 'Local', hint: 'Near you' },
      { id: 'national', label: 'National', hint: 'Across the country' },
      { id: 'inter', label: 'International', hint: 'Countries against each other' }
    ],
    cards: [
      { t: 'Your school sports day', bin: 'local', why: 'Local level.' },
      { t: 'A junior club league in your town', bin: 'local', why: 'Local clubs and leagues are where most people start.' },
      { t: 'A national championship', bin: 'national', why: 'The best in the country compete.' },
      { t: 'Being picked for your country\u2019s national team', bin: 'inter', why: 'A national team plays other countries.' },
      { t: 'The Olympic or Paralympic Games', bin: 'inter', why: 'The biggest international multi-sport events.' },
      { t: 'A national cup that clubs from all over the country enter', bin: 'national', why: 'National level.' },
      { t: 'A world championship', bin: 'inter', why: 'International level.' },
      { t: 'A friendly match against the next village\u2019s team', bin: 'local', why: 'Local level.' },
      { t: 'The top league in your country', bin: 'national', why: 'National level.' }
    ]
  }));

  SS.add('uk-se-news', SS.story({
    title: 'Transfer rumour', intro: 'A big story about your favourite team is going round. How do you find out if it\u2019s true?',
    meters: [{ id: 'facts', label: 'Getting it right', start: 50 }],
    nodes: {
      start: { head: 'Breaking?', text: 'A fan account you follow posts that your team\u2019s best player is leaving tomorrow. Your friends are already sharing it.', choices: [
        { t: 'Wait, and check the club\u2019s own website and a trusted news site', to: 'check', ok: true, fb: 'Official sources first. Fan accounts aren\u2019t always right.', set: { facts: 20 } },
        { t: 'Share it straight away so you\u2019re first', to: 'shared', ok: false, fb: 'Being first matters less than being right.', set: { facts: -25 } }] },
      shared: { head: 'Oops', text: 'An hour later the account deletes the post. It was a rumour. A friend asks where you heard it.', choices: [
        { t: 'Say you shared it too fast, delete your post and check sources next time', to: 'check', ok: true, fb: 'Owning a mistake is good sportsmanship off the pitch too.', set: { facts: 15 } },
        { t: 'Leave it up and say it might still happen', to: 'lose', ok: false, fb: 'Leaving a false story up keeps it spreading.', set: { facts: -20 } }] },
      check: { head: 'Checking', text: 'The club\u2019s website says nothing. A news site says the player is \u201cbeing watched\u201d by another club, quoting no one by name.', choices: [
        { t: 'Treat it as a rumour, not a fact, until the club confirms it', to: 'win', ok: true, fb: 'Unnamed sources and \u201cbeing watched\u201d aren\u2019t the same as a done deal.', set: { facts: 20 } },
        { t: 'Decide it\u2019s definitely happening', to: 'lose', ok: false, fb: 'Nothing has been confirmed.', set: { facts: -20 } }] },
      win: { end: true, win: true, headline: 'You kept your facts straight.', text: 'That\u2019s exactly what to tell your leader for part 6: how you follow your sport, and how you check what you read.' },
      lose: { end: true, headline: 'Rumour wins this time.', text: 'Check the club\u2019s own site or the governing body before you believe or share a story. Try again.' }
    }
  }));
})();
