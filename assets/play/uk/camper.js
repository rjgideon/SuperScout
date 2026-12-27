/* Activities for the UK Camper guide. Distances (2 m between sleeping tents, 6 m for cooking tents) come from the
   Scout Adventures campsite factsheet. Food temperatures from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-ca-tent', SS.sequence({
    title: 'Lead the tent crew', intro: 'You\u2019re in charge of pitching a six-person dome tent with four Scouts. Put the jobs in a sensible order.',
    steps: [
      { t: 'Check the pitch: flat, no stones, not under a big tree', why: 'Fix the ground before anything is unpacked.' },
      { t: 'Unpack on a groundsheet and count every part', why: 'A missing pole is easy to sort out now and hard to sort out at dusk.' },
      { t: 'Give each Scout a job: poles, pegs, flysheet, checker', why: 'Leading means everyone has something to do.' },
      { t: 'Lay the tent out with the back into the wind', why: 'The door ends up sheltered.' },
      { t: 'Peg the corners square, pegs leaning away at about 45 degrees', why: 'Square corners keep the tent tight, and angled pegs hold.' },
      { t: 'Put up the poles, then the flysheet', why: 'Frame first. The flysheet keeps the rain off the inner.' },
      { t: 'Peg and tighten the guy lines evenly', why: 'Even tension stops flapping and keeps the inner and flysheet apart.' },
      { t: 'Walk round and check pegs, guys and zips', why: 'Check the work. That\u2019s part of leading too.' }
    ]
  }));

  SS.add('uk-ca-pitch', SS.sort({
    title: 'Good pitch or bad pitch?', intro: 'Your patrol is walking round a new campsite. For each spot, decide.', take: 10,
    bins: [{ id: 'good', label: 'Good place', hint: 'Pitch here' }, { id: 'bad', label: 'Find somewhere else', hint: 'There\u2019s a problem' }],
    cards: [
      { t: 'Level grass on a gentle rise, with a hedge to the west where the wind comes from', bin: 'good', why: 'Level, well drained and sheltered from the usual wind.' },
      { t: 'Soft, flat ground in a dip, with a line of dried mud round the edge', bin: 'bad', why: 'That mud line shows where water collects. A dip floods in heavy rain.' },
      { t: 'Right under a huge, spreading oak', bin: 'bad', why: 'Branches can fall, big trees draw lightning, and they drip long after the rain stops.' },
      { t: 'A flat ledge at the bottom of a crumbling rock face', bin: 'bad', why: 'Avoid anywhere rocks could fall.' },
      { t: 'Beside the river, so you can hear the water at night', bin: 'bad', why: 'Rivers rise fast after rain. Camp well back from water.' },
      { t: 'Sleeping tents 2 metres apart, backs into the wind', bin: 'good', why: 'Space between tents slows fire spreading and stops guy lines crossing.' },
      { t: 'The cooking tent squeezed in a metre from the sleeping tents', bin: 'bad', why: 'Cooking tents need to be at least 6 metres from all other tents.' },
      { t: 'The kitchen near the water tap, downwind of the tents', bin: 'good', why: 'Water close by, and smoke blows away from where people sleep.' },
      { t: 'Toilets right in the middle of camp, next to the kitchen', bin: 'bad', why: 'Toilets should be near enough to use but downwind, away from food.' },
      { t: 'The first aid tent in the centre, where everyone can find it', bin: 'good', why: 'Central and easy to reach.' },
      { t: 'Peaty, spongy ground on a moor', bin: 'bad', why: 'Peat holds water like a sponge, and fires can smoulder underground in it.' },
      { t: 'A flat field with a footpath running straight through it', bin: 'bad', why: 'Walkers will trip over guy lines all weekend. Pitch away from paths.' }
    ]
  }));

  SS.add('uk-ca-safe', SS.quiz({
    title: 'Is that safe at camp?', intro: 'Choose the best answer each time.', take: 6,
    qs: [
      { q: 'It\u2019s pouring. Where can the patrol cook?', a: ['Under an open-sided shelter or gazebo with plenty of air moving through', 'Inside the tent with the door zipped shut', 'In the tent porch with the door half closed'], why: 'Stoves give off carbon monoxide. Only cook where air moves freely, never where people sleep.' },
      { q: 'At 3 am a Scout has a headache, feels sick and dizzy, but has no temperature. A lantern was lit in the tent. What do you do?', a: ['Get everyone out into fresh air and wake a leader straight away', 'Give them water and let them sleep it off', 'Open the door a bit and go back to sleep'], why: 'Those are signs of carbon monoxide. Fresh air and help, fast. Call 999 if anyone is very unwell.' },
      { q: 'How do you stay warm on a cold night?', a: ['More layers, a hat, dry socks and a warmer sleeping bag', 'A camping heater in the tent', 'A hot barbecue tray by the door'], why: 'Never heat a tent with anything that burns.' },
      { q: 'Where do torches and phones go at night?', a: ['In a pocket of the tent where you can find them', 'Anywhere, you\u2019ll find them in the morning', 'On the grass outside'], why: 'You need a torch fast if someone needs help in the dark.' },
      { q: 'Your guy lines cross the path to the toilets.', a: ['Re-peg the tent or mark the lines so they can be seen', 'Leave them. People will learn', 'Take the guy lines off'], why: 'Tripping over a guy line at night is one of the most common camp injuries. The tent still needs its guys.' },
      { q: 'When must you wash your hands with soap?', a: ['After the toilet and before touching food', 'Only if they look dirty', 'Once a day'], why: 'Germs you can\u2019t see cause most camp tummy bugs.' },
      { q: 'Muddy boots, wet waterproofs and the mallet are all over the tent.', a: ['Boots and wet kit in the porch, the mallet back with the pegs', 'Leave it. Camp is meant to be messy', 'Throw it all outside'], why: 'A tidy tent keeps sleeping bags dry and stops people tripping.' }
    ]
  }));

  SS.add('uk-ca-food', SS.sort({
    title: 'The four Cs of food safety', intro: 'Each camp habit protects you mainly in one way. Which?', take: 10,
    bins: [{ id: 'clean', label: 'Cleaning' }, { id: 'cross', label: 'Keeping raw apart' }, { id: 'cook', label: 'Cooking' }, { id: 'chill', label: 'Chilling' }],
    cards: [
      { t: 'Wash hands with soap before handling food', bin: 'clean', why: 'Clean hands keep germs off food.' },
      { t: 'Hot, soapy washing-up water, changed when it gets greasy', bin: 'clean', why: 'Dirty water spreads germs instead of removing them.' },
      { t: 'Raw sausages sealed on the bottom of the cool box', bin: 'cross', why: 'Raw meat juice mustn\u2019t drip onto food that won\u2019t be cooked.' },
      { t: 'A separate board and knife for raw chicken', bin: 'cross', why: 'Bacteria from raw meat spread on boards and knives.' },
      { t: 'Never wash raw chicken before cooking it', bin: 'cross', why: 'Splashes spread bacteria round the kitchen. Cooking kills them.' },
      { t: 'Cut the thickest sausage open: no pink, steaming hot', bin: 'cook', why: 'Sausages and burgers must be cooked all the way through.' },
      { t: 'Cook over glowing embers, not tall flames', bin: 'cook', why: 'Flames burn the outside and leave the middle raw.' },
      { t: 'Reheat leftover stew only once, until it\u2019s steaming hot', bin: 'cook', why: 'Each cooling and reheating gives bacteria another chance.' },
      { t: 'Cool box in the shade with ice packs, lid shut', bin: 'chill', why: 'Chilled food should stay at 8\u00b0C or colder.' },
      { t: 'Throw away milk left out in the sun all afternoon', bin: 'chill', why: 'Chilled food left out more than 4 hours should be thrown away.' },
      { t: 'Put leftovers back in the cool box quickly', bin: 'chill', why: 'Bacteria grow fastest in warm food.' }
    ]
  }));

  SS.add('uk-ca-bin', SS.quiz({
    title: 'Where does it go?', intro: 'Sunday morning, and the patrol\u2019s rubbish needs sorting. The site has recycling and general waste bins.', take: 6,
    qs: [
      { q: 'Empty baked bean tins', a: ['Rinse them and put them in the recycling', 'Throw them on the fire', 'Bury them'], why: 'Rinsed tins don\u2019t attract wasps, and metal recycles well.' },
      { q: 'Crisp packets and cling film', a: ['General waste, bagged and tied', 'Burn them on the campfire', 'Leave them for the warden'], why: 'Never burn plastic. It gives off harmful smoke and leaves bits in the ashes.' },
      { q: 'Greasy bits caught in the grease trap', a: ['Scrape them into the rubbish bag', 'Tip them into the stream', 'Leave them in the trap'], why: 'Food bits attract animals and pollute water.' },
      { q: 'The field has no bins at all.', a: ['Take everything home', 'Leave it in a neat pile', 'Bury it'], why: 'Animals dig up buried rubbish. If you brought it, you take it away.' },
      { q: 'A full rubbish bag at night', a: ['Tied shut and stored off the ground, away from tents', 'Open by the kitchen for the morning', 'Inside a sleeping tent'], why: 'Foxes, crows and rats rip open bags left on the ground.' },
      { q: 'Before you leave, how do you check the area?', a: ['Walk across it in a line, picking up everything', 'A quick look from the minibus', 'Ask if anyone dropped anything'], why: 'A line sweep finds the tent peg and the sweet wrapper everyone missed.' }
    ]
  }));

  SS.add('uk-ca-menu', SS.quiz({
    title: 'Menu check', intro: 'Your patrol of six is planning a weekend menu. Pick the best answer.', take: 6,
    qs: [
      { q: 'What do you ask before choosing any food?', a: ['Allergies, intolerances, and religious, cultural and diet needs', 'Who likes pizza', 'What\u2019s cheapest'], why: 'Everyone has to be able to eat safely. Ask first, then plan.' },
      { q: 'Saturday lunch is on a hike. What fits?', a: ['Wraps, fruit and flapjack that need no cooking', 'Roast chicken', 'Soup cooked on a fire'], why: 'Match the meal to where you\u2019ll be.' },
      { q: 'Which meal suits an open fire best?', a: ['A one-pot stew on the embers', 'Ice cream', 'A three-tier cake'], why: 'Stews forgive uneven heat and feed a crowd.' },
      { q: 'How much pasta for six hungry Scouts?', a: ['About 100 to 125 g each, so 600 to 750 g', '50 g in total', '3 kg'], why: 'Work out a portion for one person, then multiply. Hiking appetites are big.' },
      { q: 'One Scout is vegan. What\u2019s best?', a: ['Plan meals everyone can share, or a vegan version cooked separately', 'They can just eat the bread', 'Pick the meat out'], why: 'Everyone should get a proper meal.' },
      { q: 'Chicken for Saturday night. How do you keep it safe until then?', a: ['Frozen, in a cool box with ice packs, then cooked on Saturday', 'In a bag in the tent', 'Raw, on the kitchen table'], why: 'Keep it cold until you cook it, and cook it all the way through.' }
    ]
  }));

  SS.add('uk-ca-fire', SS.sequence({
    title: 'Fire, start to finish', intro: 'Your leader has said yes to a fire in the fire pit. Put the steps in order.',
    steps: [
      { t: 'Check the site allows fires and the weather isn\u2019t hot and dry', why: 'Some sites and some weather mean no fires at all.' },
      { t: 'Clear the ground to bare earth, or use the pit or a fire tray', why: 'Grass, roots and peat can catch and smoulder.' },
      { t: 'Put a full bucket of water, or earth and a spade, beside it', why: 'Before there\u2019s any flame.' },
      { t: 'Gather dead, dry wood and sort it: tinder, kindling, fuel', why: 'You can\u2019t leave a fire to find more wood.' },
      { t: 'Light the tinder with a match or fire steel, never with fuel', why: 'Petrol, paraffin and meths cause serious burns.' },
      { t: 'Feed in kindling, then thicker fuel, a handful at a time', why: 'Small to big lets the fire breathe.' },
      { t: 'Cook on the glowing embers', why: 'Embers give steady heat.' },
      { t: 'Spread the ashes and soak them until they stop hissing', why: 'Feel for heat above the ashes. No heat, no hissing.' },
      { t: 'Replace the turf and leave no trace', why: 'Leave the site as you found it.' }
    ]
  }));
})();
