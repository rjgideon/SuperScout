/* Activities for the UK Farming guide. Farm dangers from HSE, hygiene from GOV.UK farm visit advice,
   the farm year from the NSAT farming calendar, numbers from GOV.UK Agriculture in the UK 2024,
   hardy annuals from the RHS, welfare needs from the RSPCA (Animal Welfare Act 2006). */
(function () {
  "use strict";
  SS.add('uk-frm-safe', SS.sort({
    title: 'Safe on the farm?', intro: 'Your Troop is visiting a working farm. Sort each idea.', take: 10,
    bins: [{ id: 'ok', label: 'Good idea', hint: 'Safe and healthy' }, { id: 'no', label: 'Don\u2019t', hint: 'Risky' }],
    cards: [
      { t: 'Wash hands with soap and running water before the picnic', bin: 'ok', why: 'Germs from animals can be on hands that look clean.' },
      { t: 'Use hand gel instead of washing, to save time', bin: 'no', why: 'Gel and wipes don\u2019t replace soap and running water after touching animals.' },
      { t: 'Climb the big stack of straw bales for a photo', bin: 'no', why: 'Stacks can collapse. Never climb them or make dens in them.' },
      { t: 'Ask for a ride in the tractor cab', bin: 'no', why: 'It\u2019s against the law for under 13s to ride on farm self-propelled machines, and cabs aren\u2019t safe for passengers.' },
      { t: 'Stand where the farmer tells you while the cows are moved', bin: 'ok', why: 'Follow the farmer\u2019s directions when animals are being moved.' },
      { t: 'Walk across the slurry lagoon, the crust looks solid', bin: 'no', why: 'Slurry can look solid when it isn\u2019t. Keep right away.' },
      { t: 'Eat crisps while stroking the lambs', bin: 'no', why: 'Eat only in the picnic area, after washing.' },
      { t: 'Shut the gate behind you because it was shut when you came', bin: 'ok', why: 'Leave gates as you find them.' },
      { t: 'Clean your muddy boots, then wash your hands again', bin: 'ok', why: 'Mud from animal areas can carry germs.' },
      { t: 'Have a look in the locked cupboard of sheep medicines', bin: 'no', why: 'Animal medicines and chemicals can make people ill. They\u2019re locked away for a reason.' },
      { t: 'Go into the bull\u2019s field to get a closer look', bin: 'no', why: 'Even a playful bull can kill or badly hurt someone.' }
    ]
  }));

  SS.add('uk-frm-year', SS.sort({
    title: 'When on the farm?', intro: 'On a mixed farm in the north of England, when does each job usually happen?', take: 8,
    bins: [{ id: 'win', label: 'Winter' }, { id: 'spr', label: 'Spring' }, { id: 'sum', label: 'Summer' }, { id: 'aut', label: 'Autumn' }],
    cards: [
      { t: 'Lambing, often through the night', bin: 'spr', why: 'Lambing starts in March on many farms.' },
      { t: 'Shearing the sheep', bin: 'sum', why: 'Sheep are shorn in early summer.' },
      { t: 'Combine harvesters bring in the barley', bin: 'sum', why: 'Harvest starts in July and runs into autumn.' },
      { t: 'Rams put in with the ewes', bin: 'aut', why: 'Tupping in October means lambs in spring.' },
      { t: 'Sowing winter wheat', bin: 'aut', why: 'Winter wheat goes in during October and November.' },
      { t: 'Animals fed indoors because there\u2019s no grazing', bin: 'win', why: 'Grass stops growing in the cold.' },
      { t: 'Laying hedges and clearing ditches', bin: 'win', why: 'Winter is the time for this maintenance work.' },
      { t: 'Planting potatoes', bin: 'spr', why: 'Potatoes are planted in April and May.' },
      { t: 'Making hay and silage', bin: 'sum', why: 'June and July, when the grass is at its best.' }
    ]
  }));

  SS.add('uk-frm-change', SS.quiz({
    title: 'Farming by numbers', intro: 'Facts from the government\u2019s Agriculture in the UK 2024. Pick the right answer.', take: 5,
    qs: [
      { q: 'About how much of the UK\u2019s land is farmland?', a: ['About 69%', 'About 10%', 'About 25%'], why: 'The utilised agricultural area covered 69% of UK land in 2024.' },
      { q: 'How many farm holdings were there in the UK in 2024?', a: ['About 209,000', 'About 2,000', 'About 2 million'], why: '209 thousand, down about 4% from 2019.' },
      { q: 'Between 2019 and 2024, did the number of farms go up or down?', a: ['Down', 'Up', 'Stayed exactly the same'], why: 'It fell by 4.2%, from 219 thousand.' },
      { q: 'Farms of 100 hectares or more are about a fifth of all farms. How much of the farmland do they cover?', a: ['About three quarters', 'About a fifth', 'Almost none'], why: 'A few big farms cover most of the land.' },
      { q: 'About how many people worked on commercial farms in 2024?', a: ['About 453,000', 'About 4,500', 'About 45 million'], why: '453 thousand, and about two thirds were farmers, partners, directors and their spouses.' }
    ]
  }));

  SS.add('uk-frm-grow', SS.sort({
    title: 'What goes in your plot?', intro: 'Sort each plant into the badge\u2019s groups.', take: 9,
    bins: [{ id: 'ann', label: 'Hardy annual flower' }, { id: 'veg', label: 'Vegetable' }],
    cards: [
      { t: 'Sunflower', bin: 'ann', why: 'Sown, flowers and dies in one year.' },
      { t: 'Pot marigold (calendula)', bin: 'ann', why: 'One of the easiest hardy annuals to sow outside.' },
      { t: 'Nasturtium', bin: 'ann', why: 'A hardy annual the RHS names.' },
      { t: 'Poached egg plant', bin: 'ann', why: 'Yellow and white flowers, loved by bees.' },
      { t: 'Cosmos', bin: 'ann', why: 'Another on the RHS list.' },
      { t: 'Runner beans', bin: 'veg', why: 'A legume. Rotate them with the pea and bean family.' },
      { t: 'Potatoes', bin: 'veg', why: 'The potato family goes in its own bed in a rotation.' },
      { t: 'Carrots', bin: 'veg', why: 'A root crop.' },
      { t: 'Kale', bin: 'veg', why: 'A brassica, from the cabbage family.' },
      { t: 'Onions', bin: 'veg', why: 'The onion family has its own place in a rotation.' }
    ]
  }));

  SS.add('uk-frm-welfare', SS.match({
    title: 'Five welfare needs', intro: 'You\u2019re looking after a small flock of hens. Match each job to the welfare need it meets.', left: 'Job', right: 'Need', take: 5,
    pairs: [
      ['Fresh water every day and layers\u2019 pellets', 'Food and water', 'Clean water and the right food, every day.'],
      ['A dry, fox-proof hen house with clean bedding', 'Bed and shelter', 'Somewhere safe and comfortable to rest.'],
      ['Checking for mites and calling the vet when one looks ill', 'Health', 'Protection from pain, injury and disease.'],
      ['Space to scratch, peck and dust-bathe', 'Natural behaviour', 'Hens need to do what hens do.'],
      ['Keeping them as a group, not one on its own', 'Company', 'Hens are flock animals.']
    ]
  }));
})();
