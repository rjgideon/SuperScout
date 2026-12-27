/* Activities for the UK Fire Safety guide. Escape advice from GOV.UK Fire Kills and the Scottish Fire and Rescue Service;
   home precautions from GOV.UK and London Fire Brigade; extinguisher labels from Surrey Fire and Rescue; gas from SGN. */
(function () {
  "use strict";
  SS.add('uk-fs-escape', SS.story({
    title: 'The alarm at 2 am', intro: 'The smoke alarm on the landing wakes you. You can smell smoke. Your choices decide how this night ends.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'time', label: 'Time left', start: 70 }],
    nodes: {
      start: { head: 'Beeping in the dark', text: 'The alarm is screaming. Your bedroom door is shut. What do you do first?', choices: [
        { t: 'Shout \u201cFire!\u201d to wake everyone, and feel the door with the back of your hand', to: 'door', ok: true, fb: 'Warn everyone, then check the door before you open it.', set: { safe: 15 } },
        { t: 'Grab your phone charger, games console and school bag', to: 'door', ok: false, fb: 'Things can be replaced. Every second spent packing is a second of smoke.', set: { time: -30 } },
        { t: 'Fling the door open to see what\u2019s happening', to: 'door', ok: false, fb: 'If the fire is right outside, opening the door lets in heat and smoke. Feel it with the back of your hand first.', set: { safe: -20 } }] },
      door: { head: 'The door', text: 'The door feels cool. You open it carefully. The landing is hazy with smoke, thicker near the ceiling.', choices: [
        { t: 'Get down low and crawl to the stairs, covering your nose and mouth', to: 'out', ok: true, fb: 'The clearest air is low down, under the smoke.', set: { safe: 15 } },
        { t: 'Stand up and run through the smoke', to: 'out', ok: false, fb: 'Smoke and toxic gases can overcome you within a few minutes. Stay low.', set: { safe: -25 } }] },
      out: { head: 'Out of the front door', text: 'Your family meets at the lamppost, your agreed meeting place. Everyone is out. What now?', choices: [
        { t: 'Call 999, ask for the fire service, and give your full address', to: 'cat', ok: true, fb: 'Don\u2019t assume a neighbour has called.', set: { safe: 10 } },
        { t: 'Wait to see if it goes out by itself', to: 'cat', ok: false, fb: 'Fires spread fast. Call 999 as soon as you\u2019re out.', set: { time: -25 } }] },
      cat: { head: 'The cat', text: 'Your little brother is crying: the cat is still inside. Smoke is pouring from an upstairs window.', choices: [
        { t: 'Stay out, and tell the firefighters about the cat when they arrive', to: 'win', ok: true, fb: 'Never go back in. Firefighters have breathing kit and can search safely.', set: { safe: 15 } },
        { t: 'Run back in for the cat', to: 'lose', ok: false, fb: 'Going back in is one of the most dangerous things you can do. Get out, stay out.', set: { safe: -50 } }] },
      win: { end: true, win: true, headline: 'Everyone is safe.', text: 'You warned everyone, checked the door, stayed low, met at your meeting place, called 999 and stayed out. Firefighters bring the cat out in a blanket, a bit sooty and very cross. That plan you practised worked.' },
      lose: { end: true, headline: 'Stop. Go back to the meeting place.', text: 'Luckily a neighbour holds you back at the door. Never go back into a burning building for anyone or anything. Tell the firefighters instead. Try again.' }
    }
  }));

  SS.add('uk-fs-triangle', SS.sort({
    title: 'Which side of the fire triangle?', intro: 'Each way of putting out or preventing a fire takes away one side: heat, fuel or oxygen. Which one?', take: 9,
    bins: [{ id: 'heat', label: 'Takes away heat', hint: 'Cooling' }, { id: 'fuel', label: 'Takes away fuel', hint: 'Nothing left to burn' }, { id: 'oxy', label: 'Takes away oxygen', hint: 'Smothering' }],
    cards: [
      { t: 'Soaking the campfire ashes with water', bin: 'heat', why: 'Water cools the embers below burning temperature.' },
      { t: 'A water extinguisher on a burning wastepaper basket', bin: 'heat', why: 'Water cools paper and wood fires. Never use it on electrics or burning oil.' },
      { t: 'Putting a lid over a burning pan, heat off', bin: 'oxy', why: 'The lid stops air reaching the flames.' },
      { t: 'Stop, drop and roll', bin: 'oxy', why: 'Rolling on the ground smothers the flames.' },
      { t: 'A fire blanket over a small fire', bin: 'oxy', why: 'Blankets smother small fires.' },
      { t: 'A carbon dioxide extinguisher on a computer fire', bin: 'oxy', why: 'CO2 pushes away the oxygen around the fire.' },
      { t: 'Turning off the gas at the hob', bin: 'fuel', why: 'No gas, nothing to burn.' },
      { t: 'Clearing dry grass and twigs from around a fire pit', bin: 'fuel', why: 'Sparks have nothing nearby to catch.' },
      { t: 'Letting the campfire burn down before you put it out', bin: 'fuel', why: 'Burnt-out wood has nothing left to give.' }
    ]
  }));

  SS.add('uk-fs-home', SS.sort({
    title: 'Safe or risky?', intro: 'You\u2019re walking round home with your family, checking for fire risks. Sort each thing you spot.', take: 10,
    bins: [{ id: 'ok', label: 'Safe habit' }, { id: 'risk', label: 'Fire risk', hint: 'Fix it' }],
    cards: [
      { t: 'Wet school uniform drying on the electric heater', bin: 'risk', why: 'Never dry clothes on or near a heater.' },
      { t: 'A fireguard in front of the open fire', bin: 'ok', why: 'It stops sparks and hot embers flying into the room.' },
      { t: 'Four adapters plugged into one extension lead', bin: 'risk', why: 'Overloaded leads overheat. One plug per socket.' },
      { t: 'A plug that feels hot, with brown scorch marks', bin: 'risk', why: 'Warning signs. Unplug it and get it checked.' },
      { t: 'Candles in proper holders, put out before leaving the room', bin: 'ok', why: 'Never leave a lit candle alone.' },
      { t: 'Paper decorations draped over the fairy lights', bin: 'risk', why: 'Bulbs get hot. Keep them from touching paper or fabric.' },
      { t: 'Matches and lighters on a high shelf, out of children\u2019s reach', bin: 'ok', why: 'Children playing with matches start fires.' },
      { t: 'The tumble dryer left running overnight', bin: 'risk', why: 'Don\u2019t run washing machines, dryers or dishwashers while everyone sleeps.' },
      { t: 'Inside doors closed at bedtime', bin: 'ok', why: 'Closed doors slow a fire and keep smoke out of bedrooms.' },
      { t: 'A portable heater right next to the bed', bin: 'risk', why: 'Keep heaters at least a metre from bedding, curtains and furniture.' },
      { t: 'A Gas Safe registered engineer servicing the boiler', bin: 'ok', why: 'Never fit, repair or service gas appliances yourself.' },
      { t: 'A disposable barbecue binned while it\u2019s still warm', bin: 'risk', why: 'It must be completely cool first, or it can set the bin or grass on fire.' }
    ]
  }));

  SS.add('uk-fs-alarm', SS.quiz({
    title: 'Smoke alarm check', intro: 'Pick the best answer.', take: 5,
    qs: [
      { q: 'How many smoke alarms should a two-storey house have, at least?', a: ['One on every level, so at least two', 'One in the whole house', 'One in every cupboard'], why: 'Fit at least one smoke alarm on every level.' },
      { q: 'Where on the landing does it go?', a: ['On the ceiling, near the middle', 'On the floor', 'Behind a door'], why: 'Ceilings in hallways and landings, and in the middle of rooms.' },
      { q: 'Why not fit one in the kitchen?', a: ['Cooking and steam set it off by mistake', 'Kitchens never have fires', 'It\u2019s too noisy there'], why: 'Keep them out of kitchens and bathrooms.' },
      { q: 'How often should you test it?', a: ['Every month', 'Once a year', 'Only when it beeps'], why: 'Press the test button monthly.' },
      { q: 'It keeps giving a short beep every minute or so.', a: ['Change the battery now', 'Take the battery out to stop the noise', 'Ignore it'], why: 'That beep means the battery is low. Never leave a smoke alarm without a working battery.' },
      { q: 'Which extra alarm should a room with a gas fire, solid fuel fire or paraffin heater have?', a: ['A carbon monoxide alarm', 'A burglar alarm', 'An alarm clock'], why: 'London Fire Brigade advises a CO alarm in every room with one of these.' }
    ]
  }));

  SS.add('uk-fs-call', SS.sequence({
    title: 'The 999 call for a fire', intro: 'There\u2019s a fire in your kitchen. Put your actions in order.',
    steps: [
      { t: 'Shout \u201cFire!\u201d and get everyone out, closing doors behind you', why: 'Out first. Call from somewhere safe.' },
      { t: 'Dial 999 from outside', why: 'Don\u2019t assume someone else has called.' },
      { t: 'Ask for the fire service', why: 'The operator asks which service you need.' },
      { t: 'Give the full address, with the postcode if you know it', why: 'They need to find you fast.' },
      { t: 'Say what\u2019s on fire and whether anyone is still inside', why: 'Firefighters plan their rescue from this.' },
      { t: 'Stay on the line until they say you can hang up', why: 'They may need more information.' },
      { t: 'Stay out and meet the firefighters', why: 'Tell them anything new, like a missing person or pet.' }
    ]
  }));

  SS.add('uk-fs-extinguish', SS.match({
    title: 'Which extinguisher?', intro: 'Match each fire with the extinguisher (or action) for it.', left: 'Fire', right: 'Use', take: 6,
    pairs: [
      ['Burning paper in a wastepaper basket', 'Water (red label)', 'Water cools paper, wood and cloth fires.'],
      ['Spilt petrol on fire in a garage', 'Foam (cream label)', 'Foam works on burning liquids like petrol and paint. Never water.'],
      ['A computer on fire in an office', 'Carbon dioxide (black label)', 'CO2 is for electrical fires and burning liquids.'],
      ['A deep fat fryer on fire in a restaurant kitchen', 'Wet chemical', 'Made for burning cooking oil. At home, a fire blanket and getting out are safer.'],
      ['A small pan of oil just catching at home', 'Heat off if safe, fire blanket, never water', 'Never throw water over burning oil.'],
      ['Smoke pouring from upstairs at home', 'Get out, stay out, call 999', 'Leave real fires to firefighters.']
    ]
  }));

  SS.add('uk-fs-clothes', SS.quiz({
    title: 'Campfire and clothes on fire', intro: 'Pick the best answer.', take: 6,
    qs: [
      { q: 'A spark lands on your friend\u2019s sleeve and it catches. What do they do?', a: ['Stop, drop and roll', 'Run to the water tap', 'Wave their arm to blow it out'], why: 'Don\u2019t run. Get on the ground and roll to smother it.' },
      { q: 'What can you wrap round them to help?', a: ['A heavy coat or blanket', 'A plastic groundsheet', 'A paper towel'], why: 'Heavy material smothers flames.' },
      { q: 'The flames are out. Their arm is red and stinging.', a: ['Cool it under running water for 20 minutes', 'Put butter on it', 'Pop the blisters'], why: 'Cool for 20 minutes, then cover loosely with cling film.' },
      { q: 'Where\u2019s the best spot for the fire?', a: ['Clear ground, away from tents, with no branches above', 'Under a big tree for shelter', 'On peat, because it burns well'], why: 'Peat and roots can smoulder underground, and branches catch.' },
      { q: 'What do you keep right beside the fire?', a: ['A bucket of water, or earth and a shovel', 'The fuel bottle', 'Nothing'], why: 'Ready before the first match.' },
      { q: 'The fire is slow to get going. Someone suggests a splash of paraffin.', a: ['No. Never use fuels to light or liven a fire', 'Yes, but only a little', 'Yes, if you stand back'], why: 'Paraffin, petrol and meths cause serious burns. Use dry tinder and kindling.' },
      { q: 'Your patrol wants to go and play a game. The fire is still burning.', a: ['Someone stays with it, or it gets put out properly first', 'Leave it, it\u2019ll be fine', 'Throw on a big log so it lasts'], why: 'Never leave a fire unattended.' }
    ]
  }));
})();
