/* Activities for the UK Snowsports guide, stages 3 and 4. The slope code from the FIS code of conduct; accidents and
   piste maps from the Ski Club of Great Britain; cold and heat from NHS pages; hazards from the Met Office mountain
   forecast guide and the BMC; kit and being stranded from Ordnance Survey's mountain safety guide. */
(function () {
  "use strict";
  SS.add('uk-sn-code', SS.match({
    title: 'The slope code', intro: 'Match each situation on the slope to the FIS rule that covers it.', left: 'On the slope', right: 'The rule', take: 8,
    pairs: [
      ['You\u2019re coming up fast behind a beginner', 'The people in front have priority: choose a line that keeps them safe', 'Rule 3: the person behind chooses a safe line.'],
      ['The run is icy and busy today', 'Slow down to suit the snow, the weather and the crowd', 'Rule 2: control your speed for the conditions.'],
      ['You want to pass a slower skier', 'Leave them enough room to move either way', 'Rule 4: overtake with plenty of space.'],
      ['You\u2019ve stopped and want to set off again', 'Look up and down the slope first', 'Rule 5: look before you start or join a run.'],
      ['You fell just below a bump where nobody can see you', 'Move off the run as quickly as you can', 'Rule 6: don\u2019t stay in narrow or hidden places.'],
      ['You need to walk back up for a lost glove', 'Walk at the edge of the run', 'Rule 7: climbing or walking, keep to the side.'],
      ['A sign says a run is closed', 'Obey it, even if it looks fine', 'Rule 8: respect signs and markings.'],
      ['You see someone crash and lie still', 'Stop and help', 'Rule 9: everyone has a duty to help at an accident.'],
      ['You saw an accident happen', 'Give your name and address, even as a witness', 'Rule 10: everyone involved swaps details.']
    ]
  }));

  SS.add('uk-sn-accident', SS.sequence({
    title: 'Accident on the run', intro: 'A snowboarder has crashed in the middle of a blue run and is lying still. Put the steps in order.',
    steps: [
      { t: 'Stop safely at the side, above them, where others can see you', why: 'Keep yourself safe first. Stopping below them puts you in the way.' },
      { t: 'Cross your skis or stand your board upright in the snow, a little above them', why: 'It warns people coming down to steer round.' },
      { t: 'Send a friend further up the slope to warn people, if you can', why: 'A second warning helps on a busy run or below a bump.' },
      { t: 'Check they\u2019re breathing, and press firmly on any bleeding', why: 'Breathing and bleeding come first in first aid.' },
      { t: 'Call the resort\u2019s emergency number from the piste map', why: 'Give the run name, the nearest marker, how many are hurt and what the injuries are.' },
      { t: 'Keep them warm, and give them nothing to eat or drink', why: 'Lying in snow chills people fast. The Ski Club\u2019s advice is to give them nothing to eat or drink.' },
      { t: 'Note names, the time, the place and the conditions', why: 'The code says everyone involved, and witnesses, swap details.' }
    ]
  }));

  SS.add('uk-sn-cold', SS.sort({
    title: 'Too cold, too hot, too dry', intro: 'Each card is a sign or a fix. Which condition is it about?', take: 10,
    bins: [{ id: 'frost', label: 'Frostbite', hint: 'Skin freezing' }, { id: 'hypo', label: 'Hypothermia', hint: 'Whole body too cold' }, { id: 'heat', label: 'Heat exhaustion or heatstroke', hint: 'Overheating' }, { id: 'dry', label: 'Dehydration', hint: 'Not enough water' }],
    cards: [
      { t: 'Fingertips that are numb and feel hard and firm', bin: 'frost', why: 'Firm, numb skin is a frostbite sign. On darker skin tones colour changes are harder to see, so feel matters.' },
      { t: 'Warm it gently in warm, not hot, water. Never rub it', bin: 'frost', why: 'NHS advice for frostbite: warm gently, never rub, never use direct heat.' },
      { t: 'Tuck cold hands into your armpits', bin: 'frost', why: 'A gentle, safe way to warm hands with early frostbite.' },
      { t: 'Shivering, slurred speech and seeming confused', bin: 'hypo', why: 'Classic hypothermia signs. It\u2019s an emergency: call 999.' },
      { t: 'Blue or grey lips. On darker skin tones, check the palms and soles', bin: 'hypo', why: 'The NHS says colour changes on darker skin show more on palms and soles.' },
      { t: 'Swap wet clothes for dry and wrap them up, head covered', bin: 'hypo', why: 'Stop heat loss first. No hot baths or hot water bottles.' },
      { t: 'Hot skin that isn\u2019t sweating, and confusion', bin: 'heat', why: 'That\u2019s heatstroke, an emergency. Call 999 and cool them.' },
      { t: 'Heavy sweating and pale, clammy skin after hard work in spring sun', bin: 'heat', why: 'Heat exhaustion. Cool them down; they should feel better within 30 minutes.' },
      { t: 'Dark, strong-smelling pee and a headache', bin: 'dry', why: 'Dehydration signs. Drink little and often through the day.' },
      { t: 'Cold air dries you out, so drink even when you don\u2019t feel hot', bin: 'dry', why: 'You can dehydrate on snow without noticing.' },
      { t: 'Dry mouth, dizziness and feeling very tired', bin: 'dry', why: 'More dehydration signs from the NHS list.' }
    ]
  }));

  SS.add('uk-sn-kit', SS.sort({
    title: 'Kit for the trip', intro: 'Your troop is off to the mountains. Where does each item belong?', take: 9,
    bins: [{ id: 'always', label: 'Every session', hint: 'Even a single lesson' }, { id: 'day', label: 'Add for a day on the hill', hint: 'Or a cross-country trip' }, { id: 'off', label: 'Off-piste only', hint: 'With a qualified guide' }, { id: 'no', label: 'Leave it behind', hint: 'Not useful or not safe' }],
    cards: [
      { t: 'Helmet', bin: 'always', why: 'Wear it every time.' },
      { t: 'Goggles or wraparound sunglasses', bin: 'always', why: 'Snow reflects strong sunlight into your eyes.' },
      { t: 'Sun cream, SPF 30 or more', bin: 'always', why: 'The NHS says at least SPF 30 with 4-star UVA protection.' },
      { t: 'Gloves or mittens', bin: 'always', why: 'Hands get cold and wet fast.' },
      { t: 'Piste map', bin: 'day', why: 'For finding your way, and it has the emergency number on it.' },
      { t: 'Spare warm layer and extra food and water', bin: 'day', why: 'If you get stuck or the weather turns, they keep you going.' },
      { t: 'Whistle and torch', bin: 'day', why: 'To signal for help: six long blasts a minute.' },
      { t: 'Avalanche transceiver, shovel and probe', bin: 'off', why: 'For off-piste, with a guide, and only if you know how to use them.' },
      { t: 'A hot water bottle for warming frozen fingers', bin: 'no', why: 'The NHS says never warm frostbite with a hot water bottle, fire or radiator. Warm, not hot, water or body heat instead.' }
    ]
  }));

  SS.add('uk-sn-map', SS.quiz({
    title: 'Piste map check', intro: 'Questions about reading a ski resort map.', take: 6,
    qs: [
      { q: 'In most of Europe, what colour is a beginner run?', a: ['Green', 'Black', 'Red', 'Yellow'], why: 'Green, then blue, red and black. Austria and Switzerland start at blue.' },
      { q: 'Which colour is the hardest marked run?', a: ['Black', 'Red', 'Blue', 'Green'], why: 'Black runs are for experts.' },
      { q: 'A blue run here felt much harder than a blue at your last resort. Why?', a: ['Grades vary between resorts and with the conditions', 'Someone painted the signs wrong', 'Blue always means steep', 'You were on the wrong map'], why: 'The Ski Club says grades are not a fixed measure.' },
      { q: 'Where will you usually find the resort\u2019s emergency number?', a: ['On the piste map', 'Only at the hotel', 'On the lift ticket\u2019s barcode', 'Nowhere'], why: 'The ski patrol\u2019s emergency number is usually printed on the piste map.' },
      { q: 'The weather is turning. Which lifts often close first?', a: ['The high ones', 'The ones near the car park', 'The magic carpets', 'None, ever'], why: 'High lifts often close first, so plan a way down that doesn\u2019t need them.' },
      { q: 'You\u2019re not sure where you are. What helps you find it on the map?', a: ['The run you\u2019re on, the lift you came off and landmarks', 'Guessing from the colour of the snow', 'The time of day', 'How tired you feel'], why: 'Runs, lifts and landmarks are all marked on the map.' }
    ]
  }));

  SS.add('uk-sn-stranded', SS.story({
    title: 'The lifts close', intro: 'You\u2019re cross-country skiing in Scotland with your patrol, a leader and an instructor. Your choices decide how it goes.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'warm', label: 'Warmth', start: 60 }],
    nodes: {
      start: { head: '1:00 pm', text: 'The forecast said cloud would come in later. Now the wind is rising and snow is starting.', choices: [
        { t: 'Tell the leader and turn back along the planned shorter route', to: 'cold', ok: true, fb: 'Weather changes fast in the mountains. Turning back early is good sense.', set: { safe: 20 } },
        { t: 'Push on to the far end. It might clear', to: 'cold', ok: false, fb: 'Hoping doesn\u2019t change the weather. Use your plan B.', set: { safe: -20 } }] },
      cold: { head: '2:00 pm', text: 'Alex is shivering hard and fumbling with their bindings. Their gloves are soaked.', choices: [
        { t: 'Stop out of the wind, swap in dry gloves and a spare layer, and share hot drink and food', to: 'ankle', ok: true, fb: 'Stop the heat loss and give warm drinks and sugary food. Watch for confusion.', set: { warm: 25 } },
        { t: 'Tell Alex to keep going and warm up by moving', to: 'ankle', ok: false, fb: 'Shivering and fumbling are early hypothermia signs. Deal with them now.', set: { warm: -25 } }] },
      ankle: { head: '2:45 pm', text: 'Jo falls on an icy bend and can\u2019t stand on one leg. It\u2019s getting darker.', choices: [
        { t: 'The leader calls 999, asks for the Police, then Mountain Rescue, and gives a grid reference', to: 'wait', ok: true, fb: 'Police first, then Mountain Rescue. Say where you are, what\u2019s wrong, how many and your number.', set: { safe: 20 } },
        { t: 'Try to carry Jo out without calling anyone', to: 'wait', ok: false, fb: 'That risks another injury and nobody knows where you are. Call for help.', set: { safe: -25 } }] },
      wait: { head: '3:15 pm', text: 'Help is coming. The wind is cold and the light is fading.', choices: [
        { t: 'Stay put, huddle out of the wind, sit on rucksacks and put on every spare layer', to: 'signal', ok: true, fb: 'Stay where you told them, and keep everyone off the snow and out of the wind.', set: { warm: 25, safe: 10 } },
        { t: 'Ski off towards the road to meet the rescuers', to: 'lost', ok: false, fb: 'Rescuers are coming to where you said you were. Moving makes you harder to find.', set: { safe: -30 } }] },
      signal: { head: '4:00 pm', text: 'You hear voices in the distance but they can\u2019t see you in the snow.', choices: [
        { t: 'Six long whistle blasts in a minute, a minute\u2019s pause, then again, and flash a torch', to: 'win', ok: true, fb: 'That\u2019s the mountain distress signal.', set: { safe: 15 } },
        { t: 'Everyone shouts at once until you\u2019re hoarse', to: 'win', ok: false, fb: 'A whistle carries much further and lasts longer than shouting.', set: { safe: -5 } }] },
      win: { end: true, win: true, headline: 'Found and warm.', text: 'You turned back in time, warmed Alex up, called for help properly and stayed put. That\u2019s how a stranded group gets home safe.' },
      lost: { end: true, headline: 'Harder to find.', text: 'Once help is called, stay where you said you\u2019d be. Try again.' }
    }
  }));

  SS.add('uk-sn-hazards', SS.sort({
    title: 'Mountain hazards', intro: 'Where would you most likely meet each hazard?', take: 8,
    bins: [{ id: 'any', label: 'On any mountain slope', hint: 'Marked runs too' }, { id: 'off', label: 'Mainly off the marked runs', hint: 'Off-piste and backcountry' }],
    cards: [
      { t: 'Strong wind making it feel far colder', bin: 'any', why: 'The Met Office gives a "feels like" temperature for wind chill on high ground.' },
      { t: 'Low cloud: you can hardly see the next marker', bin: 'any', why: 'Poor visibility from cloud or snow is one of the mountain forecast\u2019s hazards.' },
      { t: 'Snow glare and strong sunshine', bin: 'any', why: 'Snow reflects sunlight. Goggles and sun cream every time.' },
      { t: 'Icy patches above the freezing level', bin: 'any', why: 'Above the freezing level the ground is frozen and snow settles.' },
      { t: 'Avalanche on a steep, untracked slope after fresh snow and wind', bin: 'off', why: 'Slopes of 30 to 45 degrees after new snow and wind are the riskiest.' },
      { t: 'A cornice: an overhang of snow at the top of a slope', bin: 'off', why: 'Cornices can break off, especially when strong sun weakens them.' },
      { t: 'Other skiers going too fast', bin: 'any', why: 'People are a hazard on busy runs. The slope code is there for this.' },
      { t: 'Hidden rocks and gullies under fresh snow', bin: 'off', why: 'Off the groomed runs, nobody has checked or marked the ground.' }
    ]
  }));
})();
