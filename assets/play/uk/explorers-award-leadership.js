/* Activities for the UK Explorers Leadership Challenge Award guide. Award rules from the official Explorers challenge award pages on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-lead-event', SS.story({
    title: 'Running the District games night', intro: 'You\u2019re leading a District games night for 40 Scouts, with five other Explorers helping. Your choices decide how it goes.',
    meters: [{ id: 'team', label: 'Team spirit', start: 60 }, { id: 'night', label: 'How the night goes', start: 60 }],
    nodes: {
      start: { head: 'Three weeks before', text: 'You have lots of ideas and five helpers. How do you start?', choices: [
        { t: 'Ask the helpers and a few Scouts what games they\u2019d enjoy, then agree a plan together', to: 'jobs', ok: true, fb: 'Asking first gets better ideas and makes people care about the night.', set: { team: 15, night: 10 } },
        { t: 'Write the whole plan yourself and send it round', to: 'jobs', ok: false, fb: 'It\u2019s quick, but people feel left out and may not turn up keen.', set: { team: -20 } }] },
      jobs: { head: 'Sharing the jobs', text: 'Jodie is great at games but hates speaking in front of crowds. Ali loves the microphone.', choices: [
        { t: 'Give Jodie a game station to run and Ali the welcome and scores', to: 'clash', ok: true, fb: 'Good leaders match jobs to people\u2019s strengths.', set: { team: 15, night: 10 } },
        { t: 'Make Jodie do the welcome so she gets over her nerves', to: 'clash', ok: false, fb: 'Stretching people is fine, but agree it with them first. Forcing it on the night can go badly.', set: { team: -15, night: -10 } }] },
      clash: { head: 'A disagreement', text: 'Two helpers argue in the group chat about whether to include a dodgeball game.', choices: [
        { t: 'Call them both, hear each side, then decide with the safety rules in mind and explain why', to: 'night', ok: true, fb: 'Listen, decide, explain. That keeps trust even if someone doesn\u2019t get their way.', set: { team: 15 } },
        { t: 'Ignore it and hope it sorts itself out', to: 'night', ok: false, fb: 'Arguments in a group chat tend to grow. Step in early and kindly.', set: { team: -20 } }] },
      night: { head: 'On the night', text: 'Halfway through, one game is running ten minutes late and Scouts are getting restless.', choices: [
        { t: 'Cut that game short, tell everyone the new plan and keep things moving', to: 'after', ok: true, fb: 'Changing the plan calmly is part of leading. Tell people clearly.', set: { night: 15 } },
        { t: 'Let it run on and drop the last game without telling anyone', to: 'after', ok: false, fb: 'Surprises frustrate your helpers. Share changes as you make them.', set: { night: -10, team: -10 } }] },
      after: { head: 'Afterwards', text: 'The night is over. What now?', choices: [
        { t: 'Thank the helpers, ask what went well and what to change, and note it for your record', to: 'win', ok: true, fb: 'Reflecting and thanking people is how you and the team get better.', set: { team: 10 } },
        { t: 'Go straight home. It\u2019s done', to: 'meh', ok: false, fb: 'You miss the chance to learn, and your record for the award has a gap.', set: { team: -10 } }] },
      win: { end: true, win: true, headline: 'A night people will want to repeat.', text: 'You asked first, used people\u2019s strengths, settled a clash fairly, adapted on the night and reflected afterwards. That covers several Experience Principles too.' },
      meh: { end: true, headline: 'Good night, missed lesson.', text: 'The night went fine, but leading includes looking back with your team. Try again and finish strong.' }
    }
  }));
  SS.add('uk-ex-lead-rules', SS.quiz({
    title: 'Know the rules of the award', intro: 'Every Explorers challenge award works the same way. How well do you know it?',
    qs: [
      { q: 'How long do you have to finish your challenge?', a: ['Within six months of starting', 'One full year', 'As long as you like'], why: 'The official page says to choose a challenge you can complete within six months of starting.' },
      { q: 'How many of the six Experience Principles must your plan cover?', a: ['All six, with at least one thing under each', 'Any three', 'Only the ones that fit'], why: 'You plan at least one thing under each of the six principles. A challenge can lean on some more than others.' },
      { q: 'How must you record your progress?', a: ['Any way you like, such as a logbook, photos, video or a blog', 'Only in the official logbook', 'In a written essay'], why: 'The format is your choice. Scouts suggests anything from a logbook to video, audio, photos or a scrapbook.' },
      { q: 'Who do you share your evidence with?', a: ['Your leaders or fellow Explorers', 'Scouts headquarters', 'Nobody, it\u2019s private'], why: 'You share it with your leaders or other Explorers, showing how you covered each principle.' },
      { q: 'Can one activity count under more than one principle?', a: ['Yes', 'No, each needs a separate activity'], why: 'Scouts\u2019 guidance says one activity can show more than one area.' },
      { q: 'What can a finished challenge award also count towards?', a: ['The International, Community and Values part of the top awards', 'Your Hikes Away badge', 'Nothing else'], why: 'Completed challenge awards can count towards the ICV list for the Chief Scout\u2019s and King\u2019s Scout Awards.' }
    ]
  }));
})();
