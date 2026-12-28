/* Activities for the UK Activity Plus guide. The excluded badges and example targets come from the
   Scouts Activity Plus page. */
(function () {
  "use strict";
  SS.add('uk-apl-which', SS.sort({
    title: 'Can it have a Plus?', intro: 'Sort these badges.', take: 9,
    bins: [{ id: 'yes', label: 'Plus allowed' }, { id: 'no', label: 'No Plus' }],
    cards: [
      { t: 'Meteorologist', bin: 'yes', why: 'The official page even gives an example target for it.' },
      { t: 'Hikes Away', bin: 'no', why: 'One of the six the official page lists.' },
      { t: 'Nights Away', bin: 'no', why: 'Listed as not eligible.' },
      { t: 'Camper', bin: 'yes', why: 'Any activity badge not on the list can have a Plus.' },
      { t: 'Athletics', bin: 'no', why: 'Athletics and Athletics Plus are both excluded.' },
      { t: 'Community Impact', bin: 'no', why: 'Listed as not eligible.' },
      { t: 'Time on the Water', bin: 'no', why: 'Listed as not eligible.' },
      { t: 'Chef', bin: 'yes', why: 'Not on the excluded list.' },
      { t: 'Musician', bin: 'yes', why: 'Not on the excluded list.' },
      { t: 'Athletics Plus', bin: 'no', why: 'Listed as not eligible.' }
    ]
  }));

  SS.add('uk-apl-target', SS.quiz({
    title: 'Which target is better?', intro: 'Pick the stronger Activity Plus target each time.', take: 5,
    qs: [
      { q: 'Meteorologist Plus', a: ['Keep a daily weather diary for four months with my own rain gauge', 'Do some more weather', 'Look at the forecast'], why: 'Specific, longer than the badge, and easy to check.' },
      { q: 'Chef Plus', a: ['Plan, cook and serve a three-course meal for six people on a budget I agree with my leader', 'Cook something', 'Make toast every day'], why: 'Clearly more than the badge asked, and checkable.' },
      { q: 'Paddle Sports Plus', a: ['Gain a recognised paddling qualification or permit with my leader\u2019s help', 'Go paddling once', 'Watch a paddling video'], why: 'The official page suggests permits or a governing body qualification.' },
      { q: 'When do you agree the target?', a: ['Before you start', 'After you\u2019ve finished', 'Never, just do it'], why: 'The badge says agree it with your leader before you go for it.' },
      { q: 'Your camp was cancelled and you can\u2019t finish on time. What now?', a: ['Talk to your leader about adjusting the target or the date', 'Say you did it anyway', 'Give up'], why: 'Targets can be talked about. Honesty matters.' }
    ]
  }));
  SS.add('uk-apl-steps', SS.sequence({
    title: 'From badge to Plus', intro: 'Put the steps for a Meteorologist Plus in order.',
    steps: [
      { t: 'Earn the Meteorologist activity badge', why: 'You need to hold the badge first.' },
      { t: 'Check Meteorologist isn’t on the list of badges without a Plus', why: 'Only six badges are excluded.' },
      { t: 'Write a target: a daily weather diary for four months', why: 'Clearly more than the badge asked.' },
      { t: 'Agree it with your leader, with a check-in date', why: 'Agreed before you start.' },
      { t: 'Keep the diary, and check in part way', why: 'Evidence as you go.' },
      { t: 'Show your leader the finished diary', why: 'That’s the last step of the badge.' }
    ]
  }));
})();
