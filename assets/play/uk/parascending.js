/* Activities for the UK Parascending guide. Facts from the Scouts parascending activity guidance, the Scouts parascending
   activity page, the Scouts "perfect parascending parachutes" activity and EASA (how planes fly). Flying, harness fitting
   and landing rolls are taught by BHPA instructors; these are knowledge only. */
(function () {
  "use strict";
  SS.add('uk-para-team', SS.match({
    title: 'Who does what?', intro: 'Match each member of the launch and tow team to their job.', left: 'Role', right: 'Job', take: 6,
    pairs: [
      ['Launch marshal', 'Briefs the pilot, checks the harness and signals the launch', 'The launch marshal must have parascending experience.'],
      ['Wingtip holder', 'Helps the canopy fill with air at the launch', 'Scouts can do this job.'],
      ['Tensiometer reader', 'Calls out the tow line tension from a meter', 'One of the jobs the badge asks you to do.'],
      ['Observer', 'Relays signals and checks the area is clear', 'Another job for the badge.'],
      ['Driver', 'A qualified tow operator who handles the tow', 'Only a qualified tow operator drives.'],
      ['Log keeper', 'Keeps the record of flights', 'The third job you can do for the badge.']
    ]
  }));

  SS.add('uk-para-canopy', SS.sort({
    title: 'Round or ram-air?', intro: 'Sort each fact to the canopy it describes.', take: 6,
    bins: [{ id: 'round', label: 'Round canopy', hint: 'Dome shaped' }, { id: 'ram', label: 'Ram-air wing', hint: 'Rectangular' }],
    cards: [
      { t: 'The classic canopy for parascending', bin: 'round', why: 'Round canopies are commonly used for parascending.' },
      { t: 'Pilots land with a parachute landing fall', bin: 'round', why: 'A round-canopy pilot usually does a landing roll.' },
      { t: 'The kind you can make yourself from a plastic square and string', bin: 'round', why: 'The Scouts activity makes a round parachute.' },
      { t: 'Modern and rectangular in shape', bin: 'ram', why: 'Ram-air wings are the modern, square design.' },
      { t: 'More often used for paragliding', bin: 'ram', why: 'Some people use them for parascending too.' },
      { t: 'Steered and braked with control lines', bin: 'ram', why: 'The control lines act like brakes on each side.' }
    ]
  }));

  SS.add('uk-para-forces', SS.match({
    title: 'Four forces', intro: 'Match each force to where it comes from when you\u2019re parascending.', left: 'Force', right: 'Comes from', take: 4,
    pairs: [
      ['Lift', 'The canopy, pushing up', 'Lower pressure above, higher pressure below.'],
      ['Weight', 'Gravity, pulling you down', 'You, the harness and the canopy.'],
      ['Thrust', 'The tow line pulling you forward', 'A parascender has no engine: the tow vehicle does the work.'],
      ['Drag', 'Air resistance, holding you back', 'A parachute works by making lots of drag.']
    ]
  }));

  SS.add('uk-para-launch', SS.sequence({
    title: 'Ready to fly', intro: 'Put a parascending launch in order.',
    steps: [
      { t: 'The canopy is laid out facing into the wind and checked', why: 'Canopies are checked every day before flying.' },
      { t: 'The pilot is briefed, then fitted with a helmet and harness', why: 'Briefing first, so you know what happens next.' },
      { t: 'The launch marshal checks the harness', why: 'Every launch, every time.' },
      { t: 'The tow line is attached through a quick-release on the yoke', why: 'The quick-release lets the line come away if needed.' },
      { t: 'The launch marshal signals, and the vehicle moves off slowly', why: 'The tow line tightens and lifts the pilot.' },
      { t: 'The canopy lifts the pilot gently into the air', why: 'On Scout tows, up to about 150 feet.' },
      { t: 'The pilot is towed down to a gentle landing', why: 'Early flights end with a controlled tow-down.' }
    ]
  }));
})();
