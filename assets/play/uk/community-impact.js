/* Activities for the UK Community Impact guide (stages 2 to 4). The five steps, the months and the hours come from the
   stage pages on scouts.org.uk; the themes from Scouts' A Million Hands page; the film and photo permissions from the
   "Community impact: the movie" activity. */
(function () {
  "use strict";
  SS.add('uk-ci-steps', SS.sequence({
    title: 'The five steps', intro: 'Every stage of Community Impact follows the same five steps. Put them in order.',
    steps: [
      { t: 'Identify need: find out what issues your community faces', why: 'Start by listening and looking, before deciding anything.' },
      { t: 'Plan action: choose one issue and what you want to change', why: 'At stages 2 to 4 you plan it with people outside Scouts who care about the cause.' },
      { t: 'Take action: put in your hours over the months your stage needs', why: '12 hours over 6 months, 24 over 9, or 48 over 12, spread out.' },
      { t: 'Learn and make more change: talk about what changed and what next', why: 'Looking back shows what worked and how to help more people.' },
      { t: 'Tell the world: explain why it matters and how others can help', why: 'Sharing spreads the change beyond your section.' }
    ]
  }));

  SS.add('uk-ci-need', SS.sort({
    title: 'Finding out what\u2019s needed', intro: 'Your Troop wants to help older people in your town who feel lonely. Which ways of finding out are good ones?', take: 10,
    bins: [{ id: 'good', label: 'Good way to find out' }, { id: 'bad', label: 'Not a good way', hint: 'Guessing, unsafe or unfair' }],
    cards: [
      { t: 'Ask the staff at a local care home what would help', bin: 'good', why: 'People who work with the community know what\u2019s needed.' },
      { t: 'Visit with your leaders and ask residents what they\u2019d enjoy', bin: 'good', why: 'The people you\u2019re helping are the real experts. Plan with them, not just for them.' },
      { t: 'Decide in the Scout hut what old people probably like', bin: 'bad', why: 'Guessing from outside often gets it wrong. Ask.' },
      { t: 'Knock on strangers\u2019 doors on your own to ask if they\u2019re lonely', bin: 'bad', why: 'Never go to strangers\u2019 homes alone. Work in groups, with adults.' },
      { t: 'Read what a local charity says about loneliness in your area', bin: 'good', why: 'Reports and facts show how big the issue is.' },
      { t: 'Talk to a group that already runs a lunch club', bin: 'good', why: 'They\u2019ve tried things already and can tell you what works.' },
      { t: 'Pick whatever gets the most likes online', bin: 'bad', why: 'Popular isn\u2019t the same as needed.' },
      { t: 'Run a survey your leaders have checked, with families in your Group', bin: 'good', why: 'A checked survey gathers lots of views safely.' },
      { t: 'Assume every older person is lonely and needs help', bin: 'bad', why: 'People are all different. Don\u2019t assume; find out.' },
      { t: 'Look at the council\u2019s list of local community groups', bin: 'good', why: 'It helps you find partners already working on it.' }
    ]
  }));

  SS.add('uk-ci-plan', SS.story({
    title: 'The brook path project', intro: 'Your Troop has chosen the litter along the brook path near the school. You\u2019re working on stage 3.',
    meters: [{ id: 'impact', label: 'Impact', start: 40 }],
    nodes: {
      start: { head: 'Setting the goal', text: 'The patrol leaders are writing the goal. Which one do you pick?', choices: [
        { t: '\u201cClear the brook path once a month, and ask the council for two more bins\u201d', to: 'partner', ok: true, fb: 'Clear and checkable. You\u2019ll know later if it worked.', set: { impact: 15 } },
        { t: '\u201cSave the planet\u201d', to: 'partner', ok: false, fb: 'Too big to check. Try something you can measure.', set: { impact: -10 } }] },
      partner: { head: 'Who to work with', text: 'Stage 3 asks you to plan with a group of people not involved in Scouting. Who do you approach?', choices: [
        { t: 'The residents\u2019 group that walks the path every day', to: 'plan', ok: true, fb: 'They care about the path and know where the rubbish collects.', set: { impact: 20 } },
        { t: 'Nobody, the Troop can do it alone', to: 'plan', ok: false, fb: 'At stages 3 and 4 you need a non-Scouts group. They make it last longer, too.', set: { impact: -15 } }] },
      plan: { head: 'Making the plan', text: 'At the first meeting, the residents say the worst part is under the bridge, where the bank is steep.', choices: [
        { t: 'Ask your leaders to check that area and plan it safely', to: 'hours', ok: true, fb: 'Leaders do the risk assessment. Steep banks and water need care.', set: { impact: 15 } },
        { t: 'Send the youngest Scouts down the bank first', to: 'hours', ok: false, fb: 'Safety first. Leaders check risky spots, and some jobs are for adults.', set: { impact: -15 } }] },
      hours: { head: 'Fitting in 24 hours', text: 'You need at least 24 hours of your own over nine months. How do you do it?', choices: [
        { t: 'A couple of hours every few weeks, and log each session', to: 'tell', ok: true, fb: 'Spreading your time out makes more difference, and the path stays clean.', set: { impact: 20 } },
        { t: 'One giant 24-hour litter pick in month one', to: 'tell', ok: false, fb: 'The rubbish comes back. The badge asks you to take action over the whole period.', set: { impact: -10 } }] },
      tell: { head: 'Telling the world', text: 'Nine months on, the path is cleaner and the council added a bin. How do you share it?', choices: [
        { t: 'A short film with residents explaining why it matters and how people can help', to: 'win', ok: true, fb: 'Why it matters, what you did, and one thing people can do.', set: { impact: 20 } },
        { t: 'Post photos of everyone without asking', to: 'tell2', ok: false, fb: 'Always get permission before sharing photos of people.', set: { impact: -10 } }] },
      tell2: { head: 'Try again', text: 'You\u2019ve taken the photos down. What now?', choices: [
        { t: 'Ask permission first, and let camera-shy helpers do voiceovers or captions', to: 'win', ok: true, fb: 'Everyone can take part, and everyone has agreed.', set: { impact: 10 } }] },
      win: { end: true, win: true, headline: 'The brook path is cleaner.', text: 'A clear goal, a partner who cares, safe plans, steady hours and a story worth sharing. Next step: talk with your section about what you learned and how to reach more people.' }
    }
  }));

  SS.add('uk-ci-action', SS.quiz({
    title: 'Does it count?', intro: 'You\u2019re keeping your log of hours. Choose the best answer each time.', take: 6,
    qs: [
      { q: 'How many hours do you need for stage 3?', a: ['At least 24, over nine months', '12, over six months', '48, over twelve months'], why: 'Stage 2 is 12 over 6 months, stage 3 is 24 over 9, stage 4 is 48 over 12.' },
      { q: 'You spent an hour designing a poster about the food bank collection. Does it count?', a: ['Yes, if it works towards your goal', 'No, only physical work counts', 'Only if a leader made it'], why: 'Raising awareness is action too.' },
      { q: 'Your log is missing three sessions from last month.', a: ['Write them in now with the dates, and check with your leader', 'Make up some extra hours to be safe', 'Ignore it'], why: 'Keep an honest log. A Scout is to be trusted.' },
      { q: 'Who should be working with you at stage 4?', a: ['Your section and a group of non-Scouts, preferably from the community', 'Just you', 'Only your leaders'], why: 'Stages 3 and 4 ask for a non-Scouts group too.' },
      { q: 'A food bank asks you to help on the same Saturday every month.', a: ['Great: regular action over the whole period is what the badge wants', 'Too much, do it once', 'Only if it\u2019s on camp'], why: 'Spreading your time out makes more difference.' },
      { q: 'You\u2019re bored of the project halfway through.', a: ['Talk to your patrol and partners about new ways to help', 'Give up and start a new badge', 'Stop logging hours'], why: 'Mixing up the tasks keeps it going. You might find a better idea.' },
      { q: 'Writing to your MP to ask for a change: is it action?', a: ['Yes, campaigning for change counts', 'No, that\u2019s just writing', 'Only for adults'], why: 'Asking decision makers for change can do more than one person ever could alone.' }
    ]
  }));

  SS.add('uk-ci-tell', SS.sort({
    title: 'Tell the world well', intro: 'You\u2019re planning how to share your project. Which ideas help?', take: 9,
    bins: [{ id: 'good', label: 'Helps' }, { id: 'bad', label: 'Doesn\u2019t help', hint: 'Unclear or unfair' }],
    cards: [
      { t: 'Start with why the issue matters, in two sentences', bin: 'good', why: 'People care when they understand why.' },
      { t: 'End with one clear thing people can do', bin: 'good', why: 'Donate, volunteer, sign or come along. Make it easy.' },
      { t: 'A 20-minute video of everyone saying thank you', bin: 'bad', why: 'Keep it short. The Scouts film activity aims for one to three minutes.' },
      { t: 'Ask the people you helped to say what changed for them', bin: 'good', why: 'Their words show the real impact.' },
      { t: 'Share photos of people without asking them', bin: 'bad', why: 'Always get permission, and parents\u2019 and carers\u2019 consent for photos of Scouts.' },
      { t: 'Make it all about how great your Troop is', bin: 'bad', why: 'The issue and the people matter more than the Scouts.' },
      { t: 'Let helpers who don\u2019t want to be filmed do captions or voiceovers', bin: 'good', why: 'Everyone can take part in a way that suits them.' },
      { t: 'Ask your leaders to post it on the Group\u2019s social media', bin: 'good', why: 'Leaders manage Scout accounts and check permissions.' },
      { t: 'Describe the people you helped as sad or helpless', bin: 'bad', why: 'Treat people with respect. Describe the issue, not people as victims.' },
      { t: 'Give a talk at a local council meeting', bin: 'good', why: 'Decision makers can help change things for good.' }
    ]
  }));
})();
