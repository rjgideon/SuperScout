/* Activities for the UK Hikes Away guide. What counts comes from the Hikes Away badge page on scouts.org.uk; the Code
   from GOV.UK's Countryside Code; weather from the Met Office mountain forecast guide; kit and emergencies from
   Ordnance Survey's mountain safety guide. */
(function () {
  "use strict";
  SS.add('uk-ha-counts', SS.sort({
    title: 'Does it count for Scouts?', intro: 'A Scout hike or journey needs at least four hours of activity and a purpose agreed with your leader. Which of these count?', take: 8,
    bins: [{ id: 'yes', label: 'Counts', hint: 'Four hours and an agreed purpose' }, { id: 'no', label: 'Doesn\u2019t count yet', hint: 'Something is missing' }],
    cards: [
      { t: 'A five-hour walk to find the source of a stream, agreed with your leader the week before', bin: 'yes', why: 'Long enough, with a clear purpose your leader agreed.' },
      { t: 'A two-hour stroll round the park after school', bin: 'no', why: 'Scouts need at least four hours of activity.' },
      { t: 'A four-hour canoe trip down a river to visit an old lock, planned with your leaders', bin: 'yes', why: 'Journeys don\u2019t have to be on foot. A canoe trip is one of the official examples.' },
      { t: 'Six hours wandering about with friends, no plan, no leader involved', bin: 'no', why: 'The purpose has to be agreed with your leader.' },
      { t: 'A dusk-to-dawn hike with your troop, spotting owls and bats', bin: 'yes', why: 'A dusk-to-dawn hike is one of the official Scout examples.' },
      { t: 'A day cycle ride with your group to survey the wildlife along a canal', bin: 'yes', why: 'A cycle ride with a purpose counts as a journey.' },
      { t: 'A three-hour hill walk with a great view at the top', bin: 'no', why: 'Three hours is the Cubs\u2019 minimum. Scouts need four.' },
      { t: 'Riding along a bridleway on horseback for four hours to visit a castle', bin: 'yes', why: 'Exploring a bridleway on horseback is an official example.' },
      { t: 'Watching a hiking film for four hours', bin: 'no', why: 'Nice try. It has to be a real hike or journey.' }
    ]
  }));

  SS.add('uk-ha-plan', SS.sequence({
    title: 'Plan a hike', intro: 'Your patrol is planning a Saturday hike. Put the jobs in a sensible order.',
    steps: [
      { t: 'Agree the purpose with your leader', why: 'The purpose shapes the route, so it comes first.' },
      { t: 'Choose a route that suits the season and the slowest walker', why: 'Fit the route to the group and the time of year.' },
      { t: 'Work out the timing and an escape route', why: 'Know how long it should take and how to cut it short.' },
      { t: 'Leave the plan with your InTouch contact', why: 'Someone at home knows where you are and when you\u2019re due back.' },
      { t: 'Check the forecast the day before and again that morning', why: 'Forecasts change. Check close to the start.' },
      { t: 'Pack and check kit, food and water', why: 'Pack for the weather you now know is coming.' },
      { t: 'Walk, count the group at every stop', why: 'Stay together all the way.' },
      { t: 'Tell your contact you\u2019re back, and fill in your log', why: 'Close the InTouch plan and count the hike.' }
    ]
  }));

  SS.add('uk-ha-weather', SS.quiz({
    title: 'What does the forecast mean for us?', intro: 'Choose the best answer each time.', take: 5,
    qs: [
      { q: 'The valley forecast says light winds. You\u2019re heading up to 700 metres.', a: ['Check the mountain forecast too: winds can be much stronger on the tops', 'Light winds in the valley means light winds everywhere', 'Wind doesn\u2019t matter on a walk'], why: 'The Met Office says winds can rise sharply with height even when valleys are calm.' },
      { q: 'It says 6\u00b0C but "feels like" \u22122\u00b0C on the summit.', a: ['Pack hat, gloves and warm layers, and plan a sheltered lunch spot', 'Ignore "feels like". The real temperature is 6\u00b0C', 'Wear shorts. You\u2019ll warm up walking'], why: 'Wind chill cools you as if it\u2019s much colder. Dress for the "feels like" figure.' },
      { q: 'Low cloud is forecast over the tops all day.', a: ['Pick a lower route, or one you can follow with clear features', 'Go anyway and hope it clears', 'Leave the map at home since you can\u2019t see anything'], why: 'In cloud you might see 50 metres or less, and finding the way gets hard.' },
      { q: 'It rained hard all night. What should you think about?', a: ['Muddy paths, slippery rocks and streams that may be too high to cross', 'Nothing, the rain has stopped', 'Wearing trainers so they dry faster'], why: 'Think about what the ground will be like, not just the sky.' },
      { q: 'Halfway round, the weather turns much worse than forecast.', a: ['Use the escape route or turn back, even if it\u2019s disappointing', 'Push on. You\u2019ve come this far', 'Split up so the fastest can get help'], why: 'The Countryside Code and Ordnance Survey both say: don\u2019t hesitate to turn back. And never split up to save time.' },
      { q: 'It\u2019s a winter hike. When should you start?', a: ['Early, so you finish in daylight', 'After lunch, when it\u2019s warmer', 'It doesn\u2019t matter'], why: 'Winter days are short. The Met Office says set off early to make the most of the daylight.' }
    ]
  }));

  SS.add('uk-ha-kit', SS.sort({
    title: 'Pack for four hours', intro: 'A four-hour autumn hike on hills and farmland. Pack it or leave it?', take: 10,
    bins: [{ id: 'pack', label: 'Pack it', hint: 'Useful or essential' }, { id: 'leave', label: 'Leave it', hint: 'Not needed or not safe' }],
    cards: [
      { t: 'Waterproof jacket and trousers', bin: 'pack', why: 'Weather changes fast on hills.' },
      { t: 'Map in a waterproof case and a compass', bin: 'pack', why: 'A paper map needs no battery or signal.' },
      { t: 'Torch and a spare', bin: 'pack', why: 'Hikes can run late, especially in autumn and winter.' },
      { t: 'Whistle', bin: 'pack', why: 'Six long blasts a minute is the signal for help.' },
      { t: 'Enough food and water for the day, plus extra', bin: 'pack', why: 'Eat and drink regularly, and carry spare in case you\u2019re out longer.' },
      { t: 'Hat and gloves', bin: 'pack', why: 'Even outside winter, the tops can be cold and windy.' },
      { t: 'Small first aid kit and your own medicines', bin: 'pack', why: 'Blisters and scrapes are common, and you need your own medicines with you.' },
      { t: 'Brand-new boots, never worn before', bin: 'leave', why: 'New boots rub. Wear them in on short walks first.' },
      { t: 'A games console', bin: 'leave', why: 'Extra weight, and the battery is better saved for a phone.' },
      { t: 'A big glass bottle of squash', bin: 'leave', why: 'Heavy and can break. Use a plastic or metal bottle.' },
      { t: 'A charged phone and a power pack', bin: 'pack', why: 'For emergencies. One charged phone in the group is a minimum.' }
    ]
  }));

  SS.add('uk-ha-code', SS.sort({
    title: 'Respect, protect, enjoy', intro: 'The Countryside Code has four parts. These habits belong to the first three. Which part does each one belong to?', take: 9,
    bins: [{ id: 'respect', label: 'Respect everyone' }, { id: 'protect', label: 'Protect the environment' }, { id: 'enjoy', label: 'Enjoy the outdoors' }],
    cards: [
      { t: 'Leave gates as you find them', bin: 'respect', why: 'An open or closed gate may matter to the farmer.' },
      { t: 'Use the stile instead of climbing the wall', bin: 'respect', why: 'The Code says use gates and stiles rather than climbing over boundaries.' },
      { t: 'Walk facing the traffic on a lane with no pavement', bin: 'respect', why: 'You see cars coming, and they see you.' },
      { t: 'Give the cows a wide berth', bin: 'respect', why: 'Give livestock plenty of room.' },
      { t: 'Take every wrapper and apple core home', bin: 'protect', why: 'Litter harms animals, and dropping it is a crime.' },
      { t: 'Only have a barbecue where signs allow it', bin: 'protect', why: 'Fires spread fast on dry moors and heaths.' },
      { t: 'Keep away from ground-nesting birds', bin: 'protect', why: 'The Code asks you not to disturb wildlife, and names ground-nesting birds.' },
      { t: 'Check the route, map and weather before setting off', bin: 'enjoy', why: 'Planning is part of enjoying it safely.' },
      { t: 'Tell someone where you\u2019re going and when you\u2019ll be back', bin: 'enjoy', why: 'Phone signal is patchy in the countryside.' },
      { t: 'Check tide times before a coastal walk', bin: 'enjoy', why: 'So you don\u2019t get cut off by the sea.' }
    ]
  }));

  SS.add('uk-ha-story', SS.story({
    title: 'The mist comes down', intro: 'You\u2019re on a five-hour moorland hike with your patrol and a leader. Your choices decide how it goes.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'team', label: 'Teamwork', start: 60 }],
    nodes: {
      start: { head: '10:00 am', text: 'The car park. Sam is the slowest walker and is already a bit worried about keeping up. Where does Sam walk?', choices: [
        { t: 'Near the front, so Sam sets the pace', to: 'lunch', ok: true, fb: 'The slowest person sets the pace. Nobody gets left behind.', set: { team: 20 } },
        { t: 'At the back, so the rest can go faster', to: 'lunch', ok: false, fb: 'That\u2019s how people get strung out and lost. Let the slowest set the pace.', set: { team: -20, safe: -10 } }] },
      lunch: { head: '12:30 pm', text: 'Lunch by a cairn. Cloud is rolling in from the west and the far hills have vanished.', choices: [
        { t: 'Count everyone, put on layers and check the map for the escape route', to: 'mist', ok: true, fb: 'Get ready before the weather arrives.', set: { safe: 20 } },
        { t: 'Have a long lunch. It\u2019ll probably blow over', to: 'mist', ok: false, fb: 'Hoping doesn\u2019t change the weather. Be ready to turn back.', set: { safe: -15 } }] },
      mist: { head: '1:00 pm', text: 'Now you can see about 50 metres. The path splits and nobody is sure which way.', choices: [
        { t: 'Stop together, tell the leader and check the map and compass before moving', to: 'ankle', ok: true, fb: 'Stopping to work it out beats walking the wrong way in mist.', set: { safe: 15, team: 10 } },
        { t: 'The fastest two run ahead to find out', to: 'ankle', ok: false, fb: 'Never split the group, least of all in mist.', set: { safe: -25, team: -15 } }] },
      ankle: { head: '1:30 pm', text: 'On the escape route down, Priya slips and twists an ankle badly. They can\u2019t put weight on it. You\u2019re far from a road.', choices: [
        { t: 'Keep Priya warm and sheltered while the leader calls 999 for the Police and Mountain Rescue', to: 'wait', ok: true, fb: 'Police first, then Mountain Rescue. Give your location, what\u2019s wrong and your number.', set: { safe: 20 } },
        { t: 'Half carry Priya down without telling anyone', to: 'wait', ok: false, fb: 'That risks a second injury. Get help and stay put.', set: { safe: -25 } }] },
      wait: { head: '2:00 pm', text: 'Help is on the way. The phone signal keeps dropping. What now?', choices: [
        { t: 'Stay where you are, keep everyone warm and fed, and use the whistle signal if needed', to: 'win', ok: true, fb: 'Stay put until rescuers contact you. Six long blasts a minute if you need to be found.', set: { safe: 15, team: 15 } },
        { t: 'Start walking towards the road to meet them', to: 'lost', ok: false, fb: 'Rescuers are coming to where you said you were. Moving makes you harder to find.', set: { safe: -30 } }] },
      win: { end: true, win: true, headline: 'Everyone home safe.', text: 'You kept together, turned back in time and handled the emergency calmly. That\u2019s what a good hike looks like, even when it goes wrong.' },
      lost: { end: true, headline: 'Harder to find.', text: 'Most of it went well, but once help is called, stay where you said you\u2019d be. Try again.' }
    }
  }));
})();
