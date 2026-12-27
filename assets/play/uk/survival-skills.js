/* Activities for the UK Survival Skills guide. Shelter steps from the Scouts survival shelters activity, fire facts from the
   Scout Adventures fire lighting guide, knife rules from Scouts knife guidance, GOV.UK and Victorinox, signals from UKClimbing
   and the Scouts Signal and survive activity, kit from the Scouts DIY survival kit activity, water from Foraged filters. */
(function () {
  "use strict";
  SS.add('uk-sv-shelter', SS.sequence({
    title: 'Build a natural shelter', intro: 'Your patrol has two hours of daylight left. Put the build in order.',
    steps: [
      { t: 'Check the forecast and the wind direction, and pick a spot with materials nearby', why: 'The front faces away from the weather, and you won\u2019t carry leaf litter far.' },
      { t: 'Gather a long ridgepole, two forked sticks and plenty of wall sticks', why: 'No rotten wood. It has to carry the covering.' },
      { t: 'Make holes with a sharpened stick and wedge the forked sticks in', why: 'Firm supports stop the frame falling in.' },
      { t: 'Lock the ridgepole into the forks', why: 'The Y of each fork holds it in place.' },
      { t: 'Lean the wall sticks against the ridgepole', why: 'This is the frame the covering lies on.' },
      { t: 'Clear the ground underneath and lie down to check you fit', why: 'Easier to fix now than once it\u2019s covered.' },
      { t: 'Cover with bark, twigs and leafy branches', why: 'These hold the leaf litter up.' },
      { t: 'Pile leaf litter from the bottom up, at least 30 cm thick, and make a thick dry floor', why: 'Thick litter keeps rain and wind out. The floor keeps the cold ground away.' }
    ]
  }));

  SS.add('uk-sv-fire', SS.sort({
    title: 'Fire: use it or lose it?', intro: 'You\u2019re collecting for a fire on your survival exercise. Natural materials only. Sort each find.', take: 10,
    bins: [{ id: 'tinder', label: 'Tinder' }, { id: 'kind', label: 'Kindling' }, { id: 'fuel', label: 'Fuel' }, { id: 'no', label: 'Don\u2019t use' }],
    cards: [
      { t: 'Curls of papery birch bark', bin: 'tinder', why: 'Birch bark makes excellent tinder, even when damp.' },
      { t: 'Dead, dry twigs as thin as matchsticks', bin: 'kind', why: 'Kindling is about matchstick-thick.' },
      { t: 'Snapped dead pencil-thin sticks from under a bush', bin: 'kind', why: 'Small and dry. After rain, look under bushes and trees.' },
      { t: 'Dead, dry sticks as thick as your thumb', bin: 'fuel', why: 'Fuel is thumb-thick and up.' },
      { t: 'Dead branches as thick as your wrist, off the ground', bin: 'fuel', why: 'Bigger fuel goes on once the fire is going.' },
      { t: 'A paper bag from your lunch', bin: 'no', why: 'The badge says no man-made materials such as paper.' },
      { t: 'A firelighter cube', bin: 'no', why: 'Firelighters are man-made, so not for this badge.' },
      { t: 'A splash of meths to get it going', bin: 'no', why: 'Never use petrol, paraffin or meths to light or liven a fire.' },
      { t: 'Green branches cut from a living tree', bin: 'no', why: 'The fire guide says to gather dead, dry wood. Don\u2019t cut living trees.' },
      { t: 'A crisp packet', bin: 'no', why: 'Never burn plastic or foil.' },
      { t: 'Soggy sticks lying in a puddle', bin: 'no', why: 'Collect dead wood that isn\u2019t lying on wet ground.' }
    ]
  }));

  SS.add('uk-sv-knife', SS.quiz({
    title: 'Knife sense', intro: 'Pick the safest answer each time.', take: 7,
    qs: [
      { q: 'Which way do you cut?', a: ['Away from yourself and others', 'Towards your thumb for control', 'Whichever is quickest'], why: 'And never with your holding hand in the path of the blade.' },
      { q: 'A friend asks to borrow your open knife in a busy camp kitchen.', a: ['Close or sheath it first, then pass it slowly and carefully', 'Toss it over', 'Pass it blade first'], why: 'Don\u2019t pass an open knife in a busy place.' },
      { q: 'You\u2019ve finished whittling for now.', a: ['Close it or put it back in its sheath', 'Stick it in the log', 'Leave it open on the ground'], why: 'A knife not in use goes back in its sheath or gets closed.' },
      { q: 'Which knife can most people carry in public without a good reason?', a: ['A folding pocketknife with a blade of 3 inches or less that doesn\u2019t lock', 'Any knife under 6 inches', 'A lock knife'], why: 'That\u2019s the exception in UK knife law. Lock knives and fixed blades need a good reason.' },
      { q: 'At what angle does Victorinox say to sharpen a pocket knife?', a: ['15 to 20 degrees', '45 degrees', 'Flat on the stone'], why: 'Too steep or too shallow dulls the edge.' },
      { q: 'How do you move the blade on the sharpener?', a: ['Towards the cutting edge, base to tip, then the other side', 'Quickly back and forth', 'Only the tip'], why: 'Victorinox says to move towards the edge, not back and forth.' },
      { q: 'Your knife got wet in the rain.', a: ['Wipe it and dry it before putting it away', 'Leave it to air dry, open, overnight', 'Nothing, it\u2019s steel'], why: 'Wiping and drying stops rust.' }
    ]
  }));

  SS.add('uk-sv-signal', SS.match({
    title: 'Signal for help', intro: 'Match each tool to the right way to use it.', left: 'Tool', right: 'How to signal', take: 6,
    pairs: [
      ['Whistle', 'Six long blasts in a minute, pause a minute, repeat', 'The mountain distress signal.'],
      ['Rescuer\u2019s reply', 'Three blasts or flashes', 'You\u2019ve been heard.'],
      ['Torch at night', 'Six flashes, pause, repeat', 'Same pattern as the whistle.'],
      ['Mirror or foil', 'Flash sunlight towards an aircraft', 'Never into anyone\u2019s eyes.'],
      ['Rocks, logs, rucksacks', 'A ground symbol about 3 m wide and 10 m long', 'Big and heavy enough not to blow away.'],
      ['Phone with signal', 'Call 999 or 112', 'In the hills, ask for the Police, then Mountain Rescue.']
    ]
  }));

  SS.add('uk-sv-wait', SS.story({
    title: 'Mist on the moor', intro: 'Your patrol of four is on a practice expedition. A leader knows your route. Mist has come down, one of you has twisted an ankle, and it\u2019s 4 pm in November.',
    meters: [{ id: 'safe', label: 'Safety', start: 50 }, { id: 'found', label: 'Easy to find', start: 40 }],
    nodes: {
      start: { head: '4:00 pm', text: 'You have one bar of signal. What first?', choices: [
        { t: 'Call 999, ask for the Police then Mountain Rescue, and give your grid reference', to: 'move', ok: true, fb: 'Get help on the way while you have signal.', set: { safe: 15, found: 30 } },
        { t: 'Post a photo of the mist for your friends', to: 'move', ok: false, fb: 'Signal and battery are precious. Use them for the call.', set: { found: -10 } }] },
      move: { head: '4:15 pm', text: 'Rescue says they\u2019re coming. Someone wants to help the injured Scout limp down to the valley to save time.', choices: [
        { t: 'Stay put. Rescuers will search where you told them you are', to: 'shelter', ok: true, fb: 'Don\u2019t change position until Mountain Rescue contacts you.', set: { safe: 15, found: 20 } },
        { t: 'Head downhill together', to: 'shelter', ok: false, fb: 'You\u2019d be somewhere rescuers aren\u2019t looking, with an injury, in mist.', set: { safe: -20, found: -30 } }] },
      shelter: { head: '4:30 pm', text: 'It\u2019s getting colder and the wind is picking up. Rule of three: around three hours without shelter in extreme weather.', choices: [
        { t: 'Everyone into extra layers, sit on rucksacks out of the wind, foil blanket round the injured Scout', to: 'dark', ok: true, fb: 'Shelter and warmth first. Insulate from the cold ground.', set: { safe: 25 } },
        { t: 'Keep walking in circles to stay warm', to: 'dark', ok: false, fb: 'Wastes energy, and you might wander off. Get out of the wind and get insulated.', set: { safe: -20 } }] },
      dark: { head: '5:30 pm', text: 'It\u2019s dark. You can hear voices a long way off.', choices: [
        { t: 'Six long whistle blasts, pause a minute, repeat, and flash your torch', to: 'win', ok: true, fb: 'The distress signal. Listen for three blasts in reply.', set: { found: 30 } },
        { t: 'Shout until you\u2019re hoarse', to: 'lose', ok: false, fb: 'Six blasts is the recognised call for help, and a whistle saves your voice.', set: { found: -10 } }] },
      win: { end: true, win: true, headline: 'Three blasts in reply.', text: 'Mountain Rescue reach you at 6:10 pm. Warm, together and exactly where you said you\u2019d be. That\u2019s survival done right.' },
      lose: { end: true, headline: 'A longer, colder wait.', text: 'The team got there in the end, but a whistle and torch would have found you much sooner. Try again.' }
    }
  }));

  SS.add('uk-sv-kit', SS.sort({
    title: 'Survival tin: in or out?', intro: 'Your tin is about 10 cm square. What earns its place?', take: 9,
    bins: [{ id: 'in', label: 'In the tin' }, { id: 'ask', label: 'Only if your leader agrees' }, { id: 'out', label: 'Leave it out' }],
    cards: [
      { t: 'Whistle', bin: 'in', why: 'For the six-blast distress signal.' },
      { t: 'Foil glued inside the lid', bin: 'in', why: 'A signalling mirror that weighs nothing.' },
      { t: 'Foil blanket', bin: 'in', why: 'Warmth, and a shiny signal.' },
      { t: 'Small compass', bin: 'in', why: 'Helps you find your way.' },
      { t: 'Paracord with sealed ends', bin: 'in', why: 'Shelter lines and repairs.' },
      { t: 'Card with useful numbers and tips', bin: 'in', why: 'Handy when you can\u2019t think straight.' },
      { t: 'Stormproof matches or a fire steel', bin: 'ask', why: 'The Scouts activity says it\u2019s up to your group whether these suit.' },
      { t: 'A small knife', bin: 'ask', why: 'Knife law still applies, and it can\u2019t be used without opening the tin.' },
      { t: 'A can of lighter fluid', bin: 'out', why: 'No fuels. And it won\u2019t fit.' },
      { t: 'A games console', bin: 'out', why: 'Heavy, and no help when you\u2019re cold.' }
    ]
  }));
})();
