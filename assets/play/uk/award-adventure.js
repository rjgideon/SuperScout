/* Activities for the UK Scouts Adventure Challenge Award guide. Activity list and requirement parts from the
   official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-sa-adv-area', SS.sort({
    title: 'Where does the adventure happen?', intro: 'Every activity here is on the award\u2019s list of ideas. Sort them, then pick two you\u2019ve never tried.', take: 9,
    bins: [{ id: 'water', label: 'On or in water' }, { id: 'land', label: 'On land or underground' }, { id: 'air', label: 'In the air' }],
    cards: [
      { t: 'Canoeing', bin: 'water', why: 'A paddle sport on rivers, lakes or the sea.' },
      { t: 'Pulling', bin: 'water', why: 'Pulling is rowing a boat as a crew.' },
      { t: 'Dragon boating', bin: 'water', why: 'A big crew paddles a long boat in time to a drum.' },
      { t: 'Sub-aqua', bin: 'water', why: 'Sub-aqua means diving underwater with breathing kit.' },
      { t: 'Caving or potholing', bin: 'land', why: 'Exploring underground passages with an instructor.' },
      { t: 'Night hiking', bin: 'land', why: 'A walk after dark, with torches and a planned route.' },
      { t: 'Pony trekking', bin: 'land', why: 'Riding along tracks and trails.' },
      { t: 'Orienteering', bin: 'land', why: 'Finding control points with a map, often against the clock.' },
      { t: 'Gliding', bin: 'air', why: 'Flying in an aircraft with no engine, with an instructor.' },
      { t: 'Paragliding', bin: 'air', why: 'Flying under a fabric wing, launched from a hill.' },
      { t: 'Stunt kiting', bin: 'air', why: 'Steering a two-line kite through tricks. You stay on the ground but the kite is the adventure.' }
    ]
  }));

  SS.add('uk-sa-adv-part', SS.match({
    title: 'Which part does it cover?', intro: 'Match each thing a Scout did to the part of the award it counts towards.',
    left: 'What they did', right: 'Award part',
    pairs: [
      ['Went sailing for the first time at summer camp', 'Part 1: four activities, two new', 'A new activity counts towards the four.'],
      ['Showed the instructor how to check a buoyancy aid and capsized safely', 'Part 2: skill and safety in one activity', 'Showing growing skill and safe use of kit.'],
      ['Found out that boats can disturb nesting birds, and kept to the marked channel', 'Part 3: environmental issues', 'Learn the harm, then act to reduce it.'],
      ['Found a local sailing club\u2019s youth session and went along', 'Part 4: research, then action', 'Research followed by action.']
    ]
  }));

  SS.add('uk-sa-adv-plan', SS.sequence({
    title: 'Plan your Adventure Challenge', intro: 'Put a sensible plan for the whole award in order.',
    steps: [
      { t: 'Tell your leader you\u2019re working on the award', why: 'Then activities you already do with the Troop can count.' },
      { t: 'Pick four activities, at least two of them new to you', why: 'Part 1 needs four, with two new ones.' },
      { t: 'Do them on at least two different occasions, and log each one', why: 'The award asks for more than one occasion. A log is your proof.' },
      { t: 'Choose one to get better at, and learn its kit and safety rules', why: 'Part 2 is about growing skill in one activity.' },
      { t: 'Find out how it affects the environment and act on it', why: 'Part 3.' },
      { t: 'Research a club or course and go along', why: 'Part 4: research, then action.' }
    ]
  }));
})();
