/* Activities for the UK Nature guide. Record parts from the National Biodiversity Network; visitor behaviour from
   the Countryside Code (GOV.UK); State of Nature figures as reported by the Natural History Museum. */
(function () {
  "use strict";
  SS.add('uk-na-record', SS.sort({
    title: 'Is it a useful record?', intro: 'A good wildlife record says what, where, when and who. Which of these notes would a recording scheme be able to use?', take: 8,
    bins: [{ id: 'good', label: 'Useful record', hint: 'Has what, where, when and who' }, { id: 'miss', label: 'Something missing', hint: 'Needs more' }],
    cards: [
      { t: 'Robin, 2 seen, Oak Lane allotments, 14 March, recorded by Patrol Kestrel', bin: 'good', why: 'What, where, when and who are all there, plus how many.' },
      { t: 'Saw a cool bird somewhere near school', bin: 'miss', why: 'No species, no exact place and no date.' },
      { t: 'Common frog, pond by the car park in Hill Park, 3 April', bin: 'miss', why: 'Who recorded it? The name of the recorder is part of every record.' },
      { t: 'Bluebells, lots, Fox Wood north path, 28 April, recorded by Sam', bin: 'good', why: 'Everything needed, and \u201clots\u201d is a useful extra.' },
      { t: 'A big spider, yesterday, recorded by Alex', bin: 'miss', why: 'Which spider, and where? A photo would help someone identify it.' },
      { t: 'Grey heron, River Lea by the footbridge, 9 June, 7 am, recorded by Jo', bin: 'good', why: 'A clear, complete record.' },
      { t: 'Hedgehog, the garden', bin: 'miss', why: 'Whose garden, which town, and when?' },
      { t: 'Seven-spot ladybird, 5, school field, 20 May, recorded by Riya, photo attached', bin: 'good', why: 'Complete, with a photo for checking.' }
    ]
  }));

  SS.add('uk-na-code', SS.quiz({
    title: 'Countryside Code: what would you do?', intro: 'Your Troop is out exploring. Choose the best answer.', take: 6,
    qs: [
      { q: 'You reach a field gate that\u2019s closed.', a: ['Go through and close it behind you', 'Leave it open for the people behind', 'Climb over the hedge instead'], why: 'Leave gates as you find them. Farmers set them for a reason.' },
      { q: 'The marked path is very muddy.', a: ['Stay on it, even if it\u2019s muddy', 'Walk across the crop next to it', 'Make a new path round it'], why: 'Stay on marked paths unless wider access is allowed.' },
      { q: 'Ducks and a horse come over looking for food.', a: ['Enjoy watching, but don\u2019t feed them', 'Give them your sandwiches', 'Chase them off'], why: 'Don\u2019t feed livestock, horses or wild animals.' },
      { q: 'A bird keeps flying up and calling from long grass near you in spring.', a: ['Move away quietly. It may have a nest on the ground', 'Look for the nest', 'Get closer for a photo'], why: 'Take care not to disturb birds that nest on the ground.' },
      { q: 'You finish lunch and there\u2019s no bin.', a: ['Take your litter home', 'Hide it under a bush', 'Bury it'], why: 'Leave no trace. Dropping litter is a criminal offence.' },
      { q: 'You see a small fire burning with nobody near it.', a: ['Keep away and call 999', 'Try to stamp it out alone', 'Ignore it'], why: 'The Countryside Code says to call 999 if you see an unattended fire.' },
      { q: 'You want to park the minibus.', a: ['Somewhere that doesn\u2019t block gateways or driveways', 'Across a field gate', 'In a passing place'], why: 'Always leave access, including for emergency vehicles.' }
    ]
  }));

  SS.add('uk-na-help', SS.sort({
    title: 'Helping or harming?', intro: 'Sort these actions by what they do for wildlife.', take: 8,
    bins: [{ id: 'help', label: 'Helps wildlife' }, { id: 'harm', label: 'Harms wildlife' }],
    cards: [
      { t: 'Planting a hedge of native shrubs along a field', bin: 'help', why: 'Hedges give food, shelter and safe routes between habitats.' },
      { t: 'Cutting a farm hedge in May', bin: 'harm', why: 'Birds nest in hedges. In England, farm hedges can\u2019t be cut from 1 March to 31 August.' },
      { t: 'A barbecue lit on dry heath in a heatwave', bin: 'harm', why: 'Most UK wildfires are started by people.' },
      { t: 'Recording what you see and sharing it with a recording scheme', bin: 'help', why: 'Records help experts track which species are doing well or badly.' },
      { t: 'Dropping a crisp packet in a hedge', bin: 'harm', why: 'Litter can trap animals, and dropping it is an offence.' },
      { t: 'A volunteer group restoring a village pond', bin: 'help', why: 'Local groups and volunteers protect and restore places.' },
      { t: 'Turning a wildflower meadow into intensive farmland', bin: 'harm', why: 'The State of Nature report names this as the biggest cause of wildlife loss on land.' },
      { t: 'Keeping a dog on a lead on open access land in nesting season', bin: 'help', why: 'The Countryside Code asks for leads there from 1 March to 31 July.' },
      { t: 'Thinning a dark plantation so light reaches the ground', bin: 'help', why: 'Forestry England says more light means more kinds of plants and wildlife.' },
      { t: 'Picking armfuls of wild flowers to take home', bin: 'harm', why: 'They can\u2019t set seed. Take a photo instead.' }
    ]
  }));

  SS.add('uk-na-next', SS.match({
    title: 'Pick your next step', intro: 'Each Scout wants something different from nature. Match them to a good next step.', left: 'The Scout says', right: 'A good next step', take: 5,
    pairs: [
      ['\u201cI loved seeing things grow.\u201d', 'Sow wildflower seeds in a pot or patch', 'Growing plants is one way to connect more with nature.'],
      ['\u201cI want to know the birds I heard.\u201d', 'Learn a few common birdsongs, one a week', 'Learning more builds on what you found.'],
      ['\u201cI felt calm sitting by the stream.\u201d', 'Spend ten minutes outdoors somewhere green each week', 'Time outdoors is a next step in its own right.'],
      ['\u201cI was cross about all the litter.\u201d', 'Organise a litter pick with your patrol', 'Joining or starting a project helps nature directly.'],
      ['\u201cI want my records to be useful.\u201d', 'Join a recording project with a parent or carer\u2019s say-so', 'Shared records reach national schemes and local record centres.']
    ]
  }));
})();
