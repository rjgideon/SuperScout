/* Activities for the UK Scouts Expedition Challenge Award guide. Expedition and exploration rules (4 hours of travel
   a day; 90 minutes of travel and 5 hours of investigation) from the Scouts expeditions and explorations page. Kit
   list from the official award page. */
(function () {
  "use strict";
  SS.add('uk-sa-exp-which', SS.sort({
    title: 'Expedition or exploration?', intro: 'An expedition is a journey with a purpose. An exploration is a purpose with a journey. Which is each plan?', take: 8,
    bins: [{ id: 'exp', label: 'Expedition', hint: 'The journey is the big part' }, { id: 'expl', label: 'Exploration', hint: 'The investigation is the big part' }],
    cards: [
      { t: 'Walk 14 km each day across the hills, mapping streams as you go', bin: 'exp', why: 'At least 4 hours of travel each day, with a task along the way.' },
      { t: 'Canoe down a river for two days, counting kingfisher sightings', bin: 'exp', why: 'The journey by canoe is the main part, with a small task on it.' },
      { t: 'Cycle a long-distance route over two days, photographing old bridges', bin: 'exp', why: 'Travel by bike for 4 hours or more a day.' },
      { t: 'Take the train to a city, then spend the weekend investigating its old canals', bin: 'expl', why: 'A journey of 90 minutes or more, then hours of investigation.' },
      { t: 'Travel to a coastal town and survey how the sea defences work', bin: 'expl', why: 'The investigation of an area is the purpose.' },
      { t: 'Spend two days researching a nature reserve, after a bus ride there', bin: 'expl', why: 'At least 5 hours of investigation over the two days.' },
      { t: 'Hike from hostel to hostel on a long-distance path', bin: 'exp', why: 'A journey with a purpose.' },
      { t: 'Visit a village to record its history, interviewing people who live there', bin: 'expl', why: 'An investigation, built on research you do beforehand.' }
    ]
  }));

  SS.add('uk-sa-exp-plan', SS.sequence({
    title: 'From idea to route card', intro: 'Put the team\u2019s planning steps in order.',
    steps: [
      { t: 'Agree the purpose and the area with your leader', why: 'Everything else depends on where you\u2019re going and why.' },
      { t: 'Find the campsite or hostel for the night', why: 'The night away fixes the halfway point.' },
      { t: 'Draw the route on the map, with rest and meal stops', why: 'The award asks for rest and meal stops in the plan.' },
      { t: 'Work out distances and estimate the time for each leg', why: 'So you know when you\u2019ll arrive, and when you\u2019re running late.' },
      { t: 'Add escape routes for bad weather or an injury', why: 'A clear plan for if things go wrong.' },
      { t: 'Write the route card and give a copy to your leader', why: 'Your supervisors need to know where you\u2019ll be.' }
    ]
  }));

  SS.add('uk-sa-exp-kit', SS.sort({
    title: 'Team kit or personal kit?', intro: 'Sharing team kit keeps rucksacks lighter. Sort what each Scout carries and what the team shares.', take: 9,
    bins: [{ id: 'me', label: 'Each person carries their own' }, { id: 'team', label: 'Shared by the team' }],
    cards: [
      { t: 'Waterproof jacket and trousers', bin: 'me', why: 'Everyone needs their own wet-weather gear.' },
      { t: 'Sleeping bag and mat', bin: 'me', why: 'Personal, and needed by everyone.' },
      { t: 'Walking boots and spare socks', bin: 'me', why: 'Your own feet, your own boots.' },
      { t: 'Warm layer and hat', bin: 'me', why: 'Everyone gets cold when they stop.' },
      { t: 'Tent', bin: 'team', why: 'Split between tent-mates: one takes the flysheet, another the poles.' },
      { t: 'Stove and pans', bin: 'team', why: 'One set per cooking group.' },
      { t: 'Team first aid kit', bin: 'team', why: 'One good kit, and everyone knows who has it.' },
      { t: 'Map and compass', bin: ['me', 'team'], why: 'The team needs them, and it\u2019s good for everyone to have their own to keep track.' },
      { t: 'Your water bottle', bin: 'me', why: 'Everyone needs their own drink.' },
      { t: 'Camera for the task', bin: 'team', why: 'One camera, or phone, can record the task for everyone.' }
    ]
  }));
})();
