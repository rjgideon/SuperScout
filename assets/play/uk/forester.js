/* Activities for the UK Forester guide. Tree ID clues from the Woodland Trust; planting from the Woodland Trust
   planting and care guides; forest lifecycle from Forestry England; threats from Forest Research and GOV.UK;
   tool care from Scouts axe and saw guidance; hedge dates from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-fo-trees', SS.sort({
    title: 'Broadleaf or conifer?', intro: 'You\u2019ve found these clues on a walk. Which group does each one point to?', take: 10,
    bins: [{ id: 'broad', label: 'Broadleaf', hint: 'Flat leaves' }, { id: 'conifer', label: 'Conifer', hint: 'Needles or scales, cones' }],
    cards: [
      { t: 'Acorns on the ground under a spreading tree', bin: 'broad', why: 'Acorns are oak fruits. Oak is a broadleaf.' },
      { t: 'Long needles growing in pairs', bin: 'conifer', why: 'Pines carry their needles in pairs or bunches.' },
      { t: 'Conkers in spiky green cases', bin: 'broad', why: 'Horse chestnut, a broadleaf with hand-shaped leaves.' },
      { t: 'Soft needles in little clusters, turning yellow in autumn', bin: 'conifer', why: 'Larch: a conifer that drops its needles in winter.' },
      { t: 'Flat, tiny scales pressed along the twigs', bin: 'conifer', why: 'Cypresses have scales instead of needles.' },
      { t: 'Winged seeds that spin like helicopters', bin: 'broad', why: 'Sycamore and maple seeds. Both are broadleaves.' },
      { t: 'Feather-shaped leaves with black buds in winter', bin: 'broad', why: 'Ash: compound leaves and black buds.' },
      { t: 'Woody cones hanging from the branches', bin: 'conifer', why: 'Cones are how conifers carry their seeds.' },
      { t: 'A red, soft \u201cberry\u201d on a dark tree with flat needles', bin: 'conifer', why: 'Yew. Its red \u201cberry\u201d is really a modified cone.' },
      { t: 'Smooth grey bark and pointed buds sticking out from the twig', bin: 'broad', why: 'Beech buds stick out at an angle.' }
    ]
  }));

  SS.add('uk-fo-key', SS.quiz({
    title: 'Follow the key', intro: 'Use the clues to work through a simple key. Pick the best answer each time.', take: 5,
    qs: [
      { q: 'What\u2019s usually the first question in a tree key?', a: ['Needles or scales, or flat leaves?', 'How tall is it?', 'Who planted it?'], why: 'The biggest difference comes first, then the key gets more detailed.' },
      { q: 'A leaf has several small leaflets in pairs along one stalk. What kind is it?', a: ['Compound, feather-shaped (pinnate)', 'Simple and lobed', 'A needle'], why: 'Leaflets along a central stalk make a pinnate compound leaf, like ash or rowan.' },
      { q: 'An oak leaf has deep wavy lobes. Is it simple or compound?', a: ['Simple', 'Compound', 'Neither'], why: 'Lobed leaves are still one whole leaf, so they\u2019re simple.' },
      { q: 'It\u2019s January and there are no leaves. What can you use?', a: ['Buds and twigs: their shape, colour and arrangement', 'Nothing until spring', 'The height of the tree only'], why: 'Winter keys use buds. Ash buds are black; willow buds lie flat against the twig.' },
      { q: 'You reach the end of the key and get \u201celm\u201d. How do you check?', a: ['Compare with a picture and description, e.g. an uneven leaf base', 'Trust it, keys are never wrong', 'Ask a friend to guess'], why: 'Always check your answer against more than one feature.' },
      { q: 'You aren\u2019t sure which of two answers fits.', a: ['Follow both paths and see which result fits all your clues', 'Pick one at random', 'Give up'], why: 'Checking both ways is how careful naturalists use keys.' }
    ]
  }));

  SS.add('uk-fo-plant', SS.sequence({
    title: 'Plant a tree that lives', intro: 'It\u2019s a dry December day and you have a bare-root sapling. Put the jobs in order.',
    steps: [
      { t: 'Check you have the landowner\u2019s permission and a spot with room to grow', why: 'Away from buildings, paths and cables.' },
      { t: 'Keep the roots damp and out of the wind until you plant', why: 'Dry roots are the fastest way to lose a young tree.' },
      { t: 'Cut the grass short and pull weeds round the spot', why: 'Less competition for water.' },
      { t: 'Open a slit or hole deep enough for straight roots', why: 'Bent roots grow badly.' },
      { t: 'Set the tree at the depth it grew in the nursery', why: 'Not buried deeper, not left sitting high.' },
      { t: 'Push soil back and firm it gently with your heel', why: 'No air pockets around the roots.' },
      { t: 'Fit a guard and press it into the soil', why: 'Protects it from rabbits and deer.' },
      { t: 'Water it in, then keep weeds off it for 2 to 3 years', why: 'Aftercare matters most in the first few years.' }
    ]
  }));

  SS.add('uk-fo-threat', SS.match({
    title: 'What damaged this tree?', intro: 'A forester shows you some damage. Match each sign to its cause.', left: 'Sign', right: 'Cause', take: 6,
    pairs: [
      ['Whole trees lying flat with their root plates torn up after a storm', 'Wind (windthrow)', 'Wet soil and exposed upland or western sites make windthrow more likely.'],
      ['Soft new spring shoots blackened and dead in a hollow', 'Late spring frost', 'Cold air settles in hollows, and new growth is tender.'],
      ['Bark stripped high on the trunk of a 20-year-old beech, with paired tooth marks', 'Grey squirrels', 'They favour young broadleaves, often 10 to 40 years old.'],
      ['Ragged, torn-off shoot tips on young trees about a metre high', 'Deer browsing', 'Deer have no top front teeth, so they tear rather than snip.'],
      ['Bark rubbed off a sapling at about knee to shoulder height', 'Deer fraying with antlers', 'Male deer rub their antlers on young stems.'],
      ['Scorched ground and blackened trunks near a path, after a dry spring', 'Wildfire', 'Most UK wildfires are started by people, often near paths and campfires.']
    ]
  }));

  SS.add('uk-fo-tools', SS.quiz({
    title: 'Tool sense', intro: 'Choose the safest, best answer.', take: 6,
    qs: [
      { q: 'You need to cut through a branch as thick as your arm.', a: ['A bow saw', 'Secateurs', 'A full-size axe you can barely lift'], why: 'Pick a tool that suits the job and your ability.' },
      { q: 'Your axe head wobbles slightly on the handle.', a: ['Don\u2019t use it. Tell your leader', 'Use it gently', 'Tape it'], why: 'Check tools for damage first. A loose head can fly off.' },
      { q: 'Why is a blunt axe more dangerous than a sharp one?', a: ['It\u2019s more likely to slip or bounce off the wood', 'It\u2019s heavier', 'It isn\u2019t'], why: 'Scouts guidance warns that dull tools slip or bounce.' },
      { q: 'What should you wear?', a: ['Boots, no scarf or lanyard, long hair tied back', 'Trainers and a scarf', 'Sandals, it\u2019s summer'], why: 'Loose items can catch, and trainers don\u2019t protect your feet.' },
      { q: 'You\u2019re having a short break.', a: ['Mask the saw and wedge the axe firmly in the chopping block, handle out of the way', 'Stick the axe in the ground', 'Leave the saw on the path'], why: 'Never leave an axe in the ground, and keep handles out of the walkway.' },
      { q: 'End of the day. What happens to the tools?', a: ['Clean, dry, masked and locked away', 'Left out overnight under a tree', 'Thrown in a pile'], why: 'Store them dry and locked, and sharpen axes after use.' },
      { q: 'Someone walks up while you\u2019re sawing.', a: ['Stop until they\u2019re well clear', 'Keep going, they\u2019ll move', 'Wave the saw at them'], why: 'Nobody should be in reach of a working tool.' }
    ]
  }));

  SS.add('uk-fo-hedge', SS.sequence({
    title: 'Lay a hedge', intro: 'It\u2019s February on a farm hedge, with an experienced hedge layer. Put the job in order.',
    steps: [
      { t: 'Check it\u2019s the right season and the landowner agrees', why: 'Farm hedges in England can\u2019t be cut from 1 March to 31 August, though laying is allowed up to 30 April.' },
      { t: 'Put on thick gloves and check the first aid kit', why: 'Hawthorn and blackthorn are spiky.' },
      { t: 'Clear brambles, dead wood, rubbish and old wire', why: 'You need to see the stems you\u2019re working with.' },
      { t: 'Cut a stem low down, nearly all the way through', why: 'The uncut strip is a hinge that keeps it alive.' },
      { t: 'Lay the stem over at about 45 degrees', why: 'All in the same direction along the hedge.' },
      { t: 'Drive upright stakes along the middle of the hedge', why: 'They hold the laid stems in place.' },
      { t: 'Weave long hazel binders along the tops of the stakes', why: 'Binders lock it together.' },
      { t: 'Trim the stakes level, tidy up and clean the tools', why: 'A neat finish, and tools ready for next time.' }
    ]
  }));
})();
