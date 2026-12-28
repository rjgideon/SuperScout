/* Activities for the UK Scouts Outdoor Challenge Award guide. Countryside Code from GOV.UK; knife, axe and saw
   rules from the Scouts safety pages; site parts from the official award page. */
(function () {
  "use strict";
  SS.add('uk-sa-out-code', SS.sort({
    title: 'Respect, protect or enjoy?', intro: 'Each habit follows one of the Countryside Code\u2019s three main points (its fourth part is the signs and symbols). Sort them.', take: 9,
    bins: [{ id: 'respect', label: 'Respect everyone' }, { id: 'protect', label: 'Protect the environment' }, { id: 'enjoy', label: 'Enjoy the outdoors' }],
    cards: [
      { t: 'Leave a farm gate the way you found it', bin: 'respect', why: 'Farmers close gates to keep animals in, or open them so they can reach food and water.' },
      { t: 'Stay on the marked path across a field', bin: 'respect', why: 'Keeping to paths respects the people who live and work there.' },
      { t: 'Let other walkers pass on a narrow path', bin: 'respect', why: 'Be considerate and share the space.' },
      { t: 'Take all your rubbish and food waste home', bin: 'protect', why: 'Litter harms wildlife and farm animals.' },
      { t: 'Only light a fire or barbecue where signs say you can', bin: 'protect', why: 'Fires can spread fast and damage the countryside.' },
      { t: 'Watch nesting birds from a distance', bin: 'protect', why: 'Don\u2019t damage or disturb nature.' },
      { t: 'Check the weather forecast before you set off', bin: 'enjoy', why: 'Plan ahead and check local conditions.' },
      { t: 'Tell someone at home where you\u2019re going', bin: 'enjoy', why: 'Someone knows to raise the alarm if you\u2019re late.' },
      { t: 'Check the route on a map the night before', bin: 'enjoy', why: 'Planning your route is part of enjoying the outdoors safely.' }
    ]
  }));

  SS.add('uk-sa-out-site', SS.sequence({
    title: 'Set up the patrol site', intro: 'You\u2019re leading your patrol as you set up camp. Put the jobs in a sensible order.',
    steps: [
      { t: 'Walk the area and agree where each part goes', why: 'Plan the layout before anything is unpacked.' },
      { t: 'Pitch the sleeping tents on flat, clear ground', why: 'Shelter first, in case the weather turns.' },
      { t: 'Set up the kitchen and fire or stove area away from the tents', why: 'Keeps smoke, sparks and fumes away from where people sleep.' },
      { t: 'Put up the food store off the ground, in the shade', why: 'Keeps food cool and away from animals.' },
      { t: 'Set up the kit store and put the tools away safely', why: 'A tidy store means nothing gets lost or trodden on.' },
      { t: 'Lay out the eating area and check the whole site with your leader', why: 'Checking the work is part of leading.' }
    ]
  }));

  SS.add('uk-sa-out-tools', SS.quiz({
    title: 'Blades at camp', intro: 'Choose the safe answer each time.', take: 5,
    qs: [
      { q: 'You\u2019re whittling a tent peg. Which way do you cut?', a: ['Away from yourself and anyone else', 'Towards your thumb for more control', 'Whichever way is quickest'], why: 'Cut away from yourself and others, in a clear space.' },
      { q: 'Where should your holding hand be?', a: ['Out of the line the blade will travel', 'Just in front of the blade to steady the wood', 'It doesn\u2019t matter with a sharp knife'], why: 'Never hold the wood with your hand in the blade\u2019s path.' },
      { q: 'A friend asks to borrow your knife in a busy area.', a: ['Sheath it, then pass it slowly', 'Throw it over gently', 'Pass it open, handle first, quickly'], why: 'If you\u2019re unsure, sheath it before you hand it over.' },
      { q: 'What should you wear on your feet when using an axe?', a: ['Boots', 'Trainers', 'Sandals'], why: 'Scouts guidance says boots rather than trainers.' },
      { q: 'You\u2019ve finished with the saw for now.', a: ['Fit the blade guard and put it back in the store', 'Leave it on the log for later', 'Stick it in the ground so it\u2019s easy to find'], why: 'Mask blades when not in use and store tools safely, never out overnight.' },
      { q: 'The axe is blunt.', a: ['Don\u2019t use it, and tell your leader', 'Use it anyway, just swing harder', 'Use the back of it instead'], why: 'Never use a blunt axe or saw.' }
    ]
  }));

  SS.add('uk-sa-out-pick', SS.match({
    title: 'Which of the ten tasks?', intro: 'Part 11 asks for four of ten tasks. Match what happened at camp to the task it covers.', take: 5,
    left: 'At camp', right: 'Task',
    pairs: [
      ['Raking leaves and clearing paths for the warden on Sunday morning', 'Service to the site for about an hour', 'About an hour of service to the campsite.'],
      ['Capture the flag in the woods after dark', 'Take part in a wide game', 'A wide game is a big outdoor game across a large area.'],
      ['Singing and sketches round the fire on Saturday night', 'Take part in a campfire', 'A campfire or other entertainment.'],
      ['Sleeping under a tarp shelter you built with your patrol', 'Build a bivouac and sleep in it', 'A bivouac is a simple shelter you build yourself.'],
      ['Being in charge of the patrol\u2019s Saturday dinner', 'Lead the cooking of a meal', 'Leading the cooking for the group.'],
      ['Showing a new Scout where heavy kit goes in a rucksack', 'Pack a rucksack correctly', 'Showing how to pack a rucksack with the right kit.']
    ]
  }));
})();
