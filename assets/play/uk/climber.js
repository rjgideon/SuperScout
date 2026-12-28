/* Activities for the UK Climber guide. Knowledge only: tying in, belaying and abseiling are learned in person with a
   qualified instructor. Facts from the BMC (indoor basics, rope markings, grades, care and retiring kit, respect the rock,
   nesting birds), Petzl (helmets) and the Scouts' climbing essentials page (the calls). */
(function () {
  "use strict";
  SS.add('uk-cb-rope', SS.match({
    title: 'Which rope?', intro: 'Match each kind of rope to how it\u2019s used.', left: 'Rope', right: 'Used for', take: 4,
    pairs: [
      ['Single rope', 'On its own: made for rock climbing, the kind used at walls', 'Single ropes are used alone, and suit straighter routes.'],
      ['Half ropes', 'In pairs, clipped separately, for trad and long routes', 'The BMC recommends them for trad climbing, mountaineering and long routes with abseils.'],
      ['Twin ropes', 'In pairs, both clipped every time', 'The BMC says light half ropes have virtually replaced them.'],
      ['Walking rope (about 8 mm)', 'Not for rock or mountain climbing', 'These thin ropes are not suitable for climbing.']
    ]
  }));

  SS.add('uk-cb-tiein', SS.sequence({
    title: 'Ready to climb', intro: 'Put the steps before a top-rope climb in order. Your instructor checks every one for real.',
    steps: [
      { t: 'Check your helmet for cracks or dents, and that the buckle works', why: 'A damaged helmet won\u2019t protect you. Stickers can hide damage, so look closely.' },
      { t: 'Put the helmet on: front, back and sides covered, chin strap snug', why: 'It should stay put and not slide around.' },
      { t: 'Put on the harness around your waist and legs, as its instructions say', why: 'Every harness is a little different. Follow its instructions and your instructor.' },
      { t: 'Tie in with a figure of eight knot through the waist and leg loops', why: 'The rope goes through both, then the knot is pulled tight.' },
      { t: 'Check the tail is at least 30 cm', why: 'The BMC says leave at least 30 cm. A much longer tail can be stood on.' },
      { t: 'Partner check: you and your belayer check each other\u2019s harness and knot', why: 'The BMC says climbers check each other\u2019s harnesses and knots as a matter of course.' },
      { t: 'Instructor checks you both, then you start the calls', why: 'Nobody climbs until the instructor has checked.' }
    ]
  }));

  SS.add('uk-cb-calls', SS.sequence({
    title: 'Call it', intro: 'A top-rope climb, from start to finish. Put the calls in order.',
    steps: [
      { t: 'Climber: \u201cTake in.\u201d', why: 'The climber asks the belayer to pull the slack through.' },
      { t: 'Climber: \u201cThat\u2019s me.\u201d', why: 'The rope is snug now.' },
      { t: 'Belayer: \u201cOn belay. Climb when ready.\u201d', why: 'The belayer is ready.' },
      { t: 'Climber: \u201cClimbing.\u201d  Belayer: \u201cOK.\u201d', why: 'The climb starts, and the belayer has heard.' },
      { t: 'Climber, at the top: \u201cTake.\u201d  Belayer: \u201cOK.\u201d', why: 'The belayer holds the climber on the rope.' },
      { t: 'Climber: \u201cLower.\u201d  Belayer: \u201cLowering.\u201d', why: 'The climber is lowered back down.' },
      { t: 'Climber: \u201cSafe.\u201d', why: 'Both feet are on the ground.' },
      { t: 'Belayer: \u201cOff belay.\u201d', why: 'The rope comes out of the belay device. Now the climber can untie.' }
    ]
  }));

  SS.add('uk-cb-safe', SS.quiz({
    title: 'Wall or crag?', intro: 'Choose the safest answer each time.', take: 5,
    qs: [
      { q: 'The registration form asks whether you can belay. You\u2019ve watched it done once.', a: ['Say no. You haven\u2019t been taught yet', 'Say yes, it looked easy', 'Leave it blank'], why: 'The BMC says: if you don\u2019t know how to belay, admit it now.' },
      { q: 'Where does a belayer stand?', a: ['Sideways to the climb, so the braking hand is free', 'Facing away, to watch the door', 'Wherever is comfiest'], why: 'Standing sideways stops your hip getting in the way of your braking hand.' },
      { q: 'You\u2019ve been bouldering for an hour and your arms are shaking. What now?', a: ['Stop and rest: most injuries happen when people are tired', 'One more hard problem', 'Climb faster to finish quicker'], why: 'The BMC says stop before exhaustion.' },
      { q: 'A gritstone crag is wet after rain. Should you climb?', a: ['No: sandstone and gritstone are fragile when wet', 'Yes, with extra chalk', 'Yes, if you\u2019re careful'], why: 'Climbing wet sandstone or grit damages the rock.' },
      { q: 'Someone falls and is badly hurt at a crag in the hills. What do you call?', a: ['999 or 112: ask for the police, then Mountain Rescue', '999: ask for the fire service', 'A friend with a car'], why: 'Mountain Rescue is called through the police. Stay where you are until the team contacts you.' }
    ]
  }));

  SS.add('uk-cb-crag', SS.sort({
    title: 'Respect the rock', intro: 'A day climbing at a crag. Sort each thing your group does.', take: 8,
    bins: [{ id: 'good', label: 'Respects the crag', hint: 'Leave it as you found it' }, { id: 'bad', label: 'Harms it', hint: 'Rethink' }],
    cards: [
      { t: 'Parking in the marked car park, and having a back-up plan if it\u2019s full', bin: 'good', why: 'Never block gates, entrances or traffic.' },
      { t: 'Brushing off tick marks and chalky holds before leaving', bin: 'good', why: 'Chalk spoils the climbing for others.' },
      { t: 'Backing off a route when birds start alarm calling and circling', bin: 'good', why: 'Those are signs of disturbance. Back off until the birds settle.' },
      { t: 'Taking your finger tape and banana skins home', bin: 'good', why: 'Take all litter home, even the bits that rot.' },
      { t: 'Climbing a wet gritstone route because it\u2019s the last day', bin: 'bad', why: 'Gritstone is fragile when wet.' },
      { t: 'Hopping over a stone wall as a short cut to the crag', bin: 'bad', why: 'Use agreed paths, gates and stiles.' },
      { t: 'Clearing scrub from the bottom of a route in April', bin: 'bad', why: 'Don\u2019t clear trees or scrub from 1 March to 31 August: birds may be nesting.' },
      { t: 'Using loads of chalk on every hold, just in case', bin: 'bad', why: 'Use as little chalk as you can.' }
    ]
  }));

  SS.add('uk-cb-kit', SS.sort({
    title: 'Keep it or retire it?', intro: 'You\u2019re helping check the group\u2019s climbing kit. Decide for each item.', take: 8,
    bins: [{ id: 'keep', label: 'Fine to use', hint: 'Store it well' }, { id: 'retire', label: 'Retire it', hint: 'Tell your instructor' }],
    cards: [
      { t: 'A harness, washed in warm water with mild soap and dried', bin: 'keep', why: 'That\u2019s how the BMC says to clean one, following the maker\u2019s instructions.' },
      { t: 'A rope stored in a cool, dark, dry cupboard', bin: 'keep', why: 'Cool, dark and dry keeps sunlight off it.' },
      { t: 'A sling rinsed in fresh water after a sea-cliff trip', bin: 'keep', why: 'Rinsing off sea water is what you should do.' },
      { t: 'A harness that someone spilled petrol on in the minibus', bin: 'retire', why: 'Replace a harness contaminated with oil, petrol or similar.' },
      { t: 'A sling with frayed stitching', bin: 'retire', why: 'Damaged stitching means it\u2019s discarded.' },
      { t: 'A helmet with a crack under a sticker', bin: 'retire', why: 'Check the shell inside and out. Stickers can hide damage.' },
      { t: 'A harness with a badly worn belay loop', bin: 'retire', why: 'Wear on the belay loop is a reason to replace it.' },
      { t: 'A sling that held a big fall but looks fine', bin: 'retire', why: 'Slings should be discarded after a severe fall, even with no damage you can see.' }
    ]
  }));
})();
