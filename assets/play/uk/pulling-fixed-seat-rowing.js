/* Activities for the UK Pulling (Fixed Seat Rowing) guide. Facts from the Scouts "fixed seat knowing" activity (boat
   parts, crew roles), Leander Sea Scouts (pulling orders and parts), Royal Museums Greenwich (port and starboard, round
   turn and two half hitches), the RYA and RNLI (lifejackets, buoyancy aids, throwing a line). Rowing is learned on the
   water with a qualified instructor. */
(function () {
  "use strict";
  SS.add('uk-pull-parts', SS.match({
    title: 'Name that part', intro: 'Match each part of a pulling boat to what it does.', left: 'Part', right: 'What it is', take: 7,
    pairs: [
      ['Thwart', 'A seat the crew sit on', 'Thwarts are the crew\u2019s seats.'],
      ['Crutch', 'Holds the oar while you row', 'Also called a gate or oarlock.'],
      ['Footboard', 'What you push your feet against', 'You push against it during the drive.'],
      ['Rudder', 'Steers the boat from the stern', 'The coxswain steers with it.'],
      ['Loom', 'The part of the oar you hold', 'The inboard part of the oar.'],
      ['Blade', 'The flat end of the oar that goes in the water', 'The blade does the work in the water.'],
      ['Bow painter', 'The rope at the bow for tying up', 'The bow rower uses it to make the boat fast.'],
      ['Fender', 'A cushion hung over the side', 'It protects the boat when alongside.']
    ]
  }));

  SS.add('uk-pull-pfd', SS.quiz({
    title: 'Float right', intro: 'Buoyancy aids and lifejackets. Choose the best answer.', take: 4,
    qs: [
      { q: 'Which is designed to turn an unconscious person onto their back?', a: ['A lifejacket of level 150 or above', 'Any buoyancy aid', 'Both, equally'], why: 'A buoyancy aid helps you float but won\u2019t turn you face up.' },
      { q: 'You lift your buoyancy aid at the shoulders and it rises a long way. What now?', a: ['Tighten it, or try a smaller size', 'It\u2019s fine, loose is comfier', 'Take it off'], why: 'If it rises more than about 50 mm, it\u2019s too big or too loose.' },
      { q: 'Your buoyancy aid has crotch straps. What do you do with them?', a: ['Fasten them properly', 'Tuck them away unfastened', 'Cut them off'], why: 'The RYA says they should always be fastened, not left loose.' },
      { q: 'The foam in a buoyancy aid feels squashed flat. Is it OK?', a: ['No, squashed foam floats less: replace it', 'Yes, it\u2019s just worn in', 'Only for good swimmers'], why: 'Compressed foam means less buoyancy.' }
    ]
  }));

  SS.add('uk-pull-throw', SS.sequence({
    title: 'Throw a line', intro: 'Someone is in the water near your boat. Put the RNLI\u2019s steps in order.',
    steps: [
      { t: 'Shout to get their attention and say you\u2019re throwing a line', why: 'They need to be ready to catch it.' },
      { t: 'Hold the tail end in your other hand', why: 'So you aren\u2019t pulled in, and don\u2019t lose the line.' },
      { t: 'Throw so the line lands across them', why: 'Across their body is easiest to grab.' },
      { t: 'Tell them to hold on, roll onto their back and put the line over their shoulder', why: 'Clear instructions, one at a time.' },
      { t: 'Pull them in with both hands', why: 'Steady pulling, and tell them to roll onto their front just before they reach the side.' }
    ]
  }));

  SS.add('uk-pull-orders', SS.match({
    title: 'Boat orders', intro: 'The coxswain calls the orders. Match each one to what the crew does.', left: 'Order', right: 'Crew does', take: 7,
    pairs: [
      ['Give way together', 'Everyone pulls, in time with stroke', 'This gets the boat moving.'],
      ['Easy all', 'Pull less hard so the boat slows', 'Easy port or easy starboard helps turn.'],
      ['Back water', 'Push on the oars instead of pulling', 'The boat goes backwards.'],
      ['Hold water', 'Hold the oars upright in the water to stop', 'An emergency order: obey at once.'],
      ['Way enough', 'Stop after one more stroke and bring the oars in', 'Used when coming alongside.'],
      ['In bow', 'The bow rower gets the boat hook or painter ready', 'Given well before coming alongside.'],
      ['Eyes in the boat', 'Stop looking around and pay attention', 'Gets everyone\u2019s attention back.'],
      ['Trail oars', 'Let the oars trail alongside, blades towards the stern', 'An emergency order to avoid an obstruction.']
    ]
  }));

  SS.add('uk-pull-lookout', SS.quiz({
    title: 'Bowman on lookout', intro: 'You\u2019re bowman. Report from the boat\u2019s point of view: port is left and starboard is right when facing the bow.', take: 4,
    qs: [
      { q: 'A moored boat is straight in front of the bow. What do you report?', a: ['Moored boat, dead ahead', 'Moored boat, behind', 'Moored boat, port'], why: 'Dead ahead means straight in front of the bow.' },
      { q: 'You\u2019re rowing, facing the stern. A swimmer is on your own left. Which side of the boat is that?', a: ['Starboard', 'Port', 'Dead ahead'], why: 'Rowers face backwards, so their left is the boat\u2019s right: starboard.' },
      { q: 'Why report from the boat\u2019s point of view, not your own?', a: ['So the coxswain knows exactly where the hazard is', 'It sounds more official', 'It doesn\u2019t matter'], why: 'Everyone in the boat faces different ways. Port and starboard never change.' },
      { q: 'When should you report a hazard?', a: ['As soon as you see it, clearly and loudly', 'Only if it\u2019s close', 'After the coxswain asks'], why: 'Early reports give the coxswain time to steer.' }
    ]
  }));
})();
