/* Activities for the UK Nights Away guide. Stage totals from the Nights Away stage pages on scouts.org.uk. Kit, packing,
   warmth and homesickness tips from the Scouts kit list, packing tips and first camp pages. */
(function () {
  "use strict";
  SS.add('uk-na-count', SS.quiz({
    title: 'Count the nights', intro: 'Work out each Scout\u2019s total, and which stage it reaches. Stages: 1, 2, 3, 4, 5, 10, 15, 20, 35, 50, 75, 100, 125, 150, 175, 200 nights.', take: 5,
    qs: [
      { q: 'Amira goes on a Friday to Sunday camp. How many nights is that?', a: ['2', '3', '1'], why: 'Count nights, not days: Friday night and Saturday night.' },
      { q: 'Sam has 4 nights from Cubs and Scouts so far, then goes on a 6-night summer camp. What total do they reach?', a: ['10 nights: stage 6', '6 nights: stage 5', '6 nights: start again from zero'], why: 'Nights from earlier stages count towards your total. 4 + 6 = 10.' },
      { q: 'Jo has 18 nights. How many more to reach the next stage?', a: ['2, to reach 20', '17, to reach 35', '7, to reach 25'], why: 'After 15 comes 20 nights.' },
      { q: 'Kai spends a week at a holiday cottage with their family. Does it count?', a: ['No: nights away count at Scouting activities', 'Yes, every night away from home counts', 'Only if they slept in a tent'], why: 'The badge is for nights away at Scouting activities.' },
      { q: 'Your Troop sleeps over in your meeting place. Does it count?', a: ['Yes: a night away doesn\u2019t have to be in a tent or even outside', 'No, only tents count', 'Only if it\u2019s a long way from home'], why: 'The official page says you could sleep in your meeting place, a lodge or even a museum.' }
    ]
  }));

  SS.add('uk-na-pack', SS.sort({
    title: 'Pack it or leave it?', intro: 'You\u2019re packing for a weekend camp. For each item, decide.', take: 10,
    bins: [{ id: 'pack', label: 'Pack it' }, { id: 'leave', label: 'Leave it at home', hint: 'Or hand it to a leader' }],
    cards: [
      { t: 'Head torch with spare batteries', bin: 'pack', why: 'You\u2019ll need it in the tent and on the way to the toilets at night.' },
      { t: 'Warm socks just for sleeping in', bin: 'pack', why: 'Dry socks at bedtime help you stay warm.' },
      { t: 'Waterproof jacket and trousers, at the top of the bag', bin: 'pack', why: 'Waterproofs go at the top, ready to grab when it rains.' },
      { t: 'A labelled bin bag for wet and muddy clothes', bin: 'pack', why: 'It keeps mud and damp away from your dry kit.' },
      { t: 'A roll mat or sleeping mat', bin: 'pack', why: 'Cold and damp come up from the ground. A mat keeps you off it.' },
      { t: 'A rucksack liner or dry bag', bin: 'pack', why: 'Very few rucksacks are fully waterproof.' },
      { t: 'Your games console', bin: 'leave', why: 'Electronics can get lost or broken, and you\u2019ll be busy anyway.' },
      { t: 'Spray deodorant', bin: 'leave', why: 'Aerosols can set off asthma or smoke alarms.' },
      { t: 'Your favourite jeans for the hike', bin: 'leave', why: 'Jeans get heavy and cold when they\u2019re wet.' },
      { t: 'A packet of paracetamol from home', bin: 'leave', why: 'Leaders keep common medicines. Any medicine you need goes to them, labelled.' },
      { t: 'A yoga mat to sleep on', bin: 'leave', why: 'A yoga mat isn\u2019t thick enough to keep the cold ground away.' },
      { t: 'Your grandparent\u2019s watch', bin: 'leave', why: 'Leave precious things at home, where they can\u2019t get lost.' }
    ]
  }));

  SS.add('uk-na-warm', SS.quiz({
    title: 'A cold night', intro: 'It\u2019s autumn camp and the temperature is dropping. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'You\u2019re cold in your sleeping bag at midnight. What helps?', a: ['Put on another dry layer, a hat or warm socks', 'Ask to light the stove in the tent', 'Sleep in the damp clothes you wore today'], why: 'Layers are the answer. Never heat a tent with anything that burns.' },
      { q: 'Why not use a camping gas heater in the tent?', a: ['It gives off carbon monoxide, which can kill', 'It uses up the gas', 'It\u2019s too noisy'], why: 'The Scouts packing advice says never use stoves, barbecues or gas heaters to warm a tent.' },
      { q: 'You can feel the cold coming up from the ground.', a: ['Put a mat or extra layer underneath you', 'Put more blankets on top only', 'Sleep on the bare groundsheet'], why: 'Cold and damp come up from the ground, so insulation underneath matters as much as on top.' },
      { q: 'Your socks got soaked on the evening walk.', a: ['Bag them and put on dry sleeping socks', 'Wear them to bed so they dry', 'Put them inside your sleeping bag to dry'], why: 'Damp makes you cold. Wet kit goes in its bag, away from your sleeping bag.' },
      { q: 'Your sleeping bag is a summer one and next month\u2019s camp is in November.', a: ['Ask your leader about a warmer bag, and pack extra layers', 'It\u2019s fine, sleeping bags are all the same', 'Bring the same bag and hope for a mild night'], why: 'Sleeping bags are made for different seasons. Talk to your leader before the camp.' }
    ]
  }));

  SS.add('uk-na-homesick', SS.story({
    title: 'The first night', intro: 'It\u2019s your first Troop camp. It\u2019s been a great day, but now it\u2019s dark and quiet. Make the calls.',
    meters: [{ id: 'mood', label: 'How you feel', start: 40 }],
    nodes: {
      start: { head: 'Lights out', text: 'Everyone else is asleep. You suddenly miss home and feel a lump in your throat. What do you do?', choices: [
        { t: 'Remind yourself it\u2019s normal to feel this way, and that it\u2019s only two nights', to: 'still', ok: true, fb: 'Homesickness is common, especially on a first trip, and it passes.', set: { mood: 15 } },
        { t: 'Decide you have to go home right now', to: 'still', ok: false, fb: 'It feels big in the dark, but the trip is short. Try something that helps first.', set: { mood: -10 } }] },
      still: { head: 'Still awake', text: 'An hour later you\u2019re still awake and still feeling low.', choices: [
        { t: 'Quietly go and tell a leader how you feel', to: 'morning', ok: true, fb: 'That\u2019s exactly what leaders are there for, day or night.', set: { mood: 20 } },
        { t: 'Keep it to yourself so nobody thinks you\u2019re a baby', to: 'morning', ok: false, fb: 'Lots of people feel this way. Telling a leader is the brave thing to do.', set: { mood: -10 } }] },
      morning: { head: 'Breakfast', text: 'You got some sleep. The patrol is off to build a raft this morning.', choices: [
        { t: 'Get stuck in and grab a job on the raft', to: 'friend', ok: true, fb: 'Joining in is the best way to enjoy it, and the time flies.', set: { mood: 20 } },
        { t: 'Sit out and wait for the day to end', to: 'friend', ok: false, fb: 'Sitting alone gives you more time to miss home. Joining in usually helps.', set: { mood: -10 } }] },
      friend: { head: 'The next night', text: 'You\u2019re feeling better. Then you notice a younger Scout sitting quietly by the tent, not joining the campfire.', choices: [
        { t: 'Go over, have a chat and invite them to sit with your patrol', to: 'win', ok: true, fb: 'You know how it feels. A friendly face can make someone\u2019s night.', set: { mood: 10 } },
        { t: 'Leave them alone, it\u2019s not your problem', to: 'win', ok: false, fb: 'A quick chat could make a big difference. If they seem very upset, tell a leader.', set: { mood: -5 } }] },
      win: { end: true, win: true, headline: 'Two nights on your list.', text: 'You felt homesick, talked to a leader, got stuck in, and helped someone else. That\u2019s two nights towards your Nights Away badge, and the next trip will feel easier.' }
    }
  }));
})();
