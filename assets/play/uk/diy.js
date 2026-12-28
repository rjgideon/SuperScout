/* Activities for the UK DIY guide. Practice only: shut-offs, isolating and repairs are done with a skilled adult, and
   electrical work is for a registered electrician. Facts from HSE (hazard pictograms, safety signs, work near
   electricity), RoSPA (DIY safety), Thames Water (stop valve), IET and Electrical Safety First (consumer units, DIY),
   National Gas (gas emergency), Which? and Northumbrian Water (sinks), WaterSafe (cisterns), Home Group (lightbulbs). */
(function () {
  "use strict";
  SS.add('uk-dy-signs', SS.match({
    title: 'Read the label', intro: 'Match each hazard symbol or sign to what it means.', left: 'You see', right: 'It means', take: 6,
    pairs: [
      ['A flame in a red-bordered diamond', 'Flammable', 'Keep it away from heat, sparks and flames.'],
      ['A skull and crossbones in a red-bordered diamond', 'Toxic: can seriously harm you', 'HSE calls this acute toxicity.'],
      ['An exclamation mark in a red-bordered diamond', 'A less serious health hazard', 'Still read the label and use the protection it says.'],
      ['A yellow triangle with a black picture', 'Warning: there\u2019s a danger here', 'Yellow triangles warn of a hazard.'],
      ['A red circle with a line across', 'Prohibition: don\u2019t do this', 'No smoking is a common one.'],
      ['A blue circle with a white picture', 'Mandatory: you must do this', 'For example, eye protection must be worn.']
    ]
  }));

  SS.add('uk-dy-kit', SS.sort({
    title: 'Kit up', intro: 'You\u2019re helping with a DIY job. Which protection does each task need most?', take: 8,
    bins: [{ id: 'eyes', label: 'Goggles', hint: 'Flying bits and splashes' }, { id: 'hands', label: 'Gloves', hint: 'Cuts and chemicals' }, { id: 'lungs', label: 'Dust mask', hint: 'Dust in the air' }, { id: 'ears', label: 'Ear defenders', hint: 'Loud noise' }],
    cards: [
      { t: 'Drilling into a brick wall, with bits flying', bin: 'eyes', why: 'Goggles protect your eyes from flying bits.' },
      { t: 'Using a cleaner whose label says it can splash and burn eyes', bin: 'eyes', why: 'Read the label: it tells you what protection to wear.' },
      { t: 'Carrying rough timber full of splinters', bin: 'hands', why: 'Gloves stop splinters and cuts.' },
      { t: 'Handling broken tiles with sharp edges', bin: 'hands', why: 'Sharp edges cut. Gloves help.' },
      { t: 'Sanding a wall smooth before painting', bin: 'lungs', why: 'Sanding makes fine dust you don\u2019t want to breathe in.' },
      { t: 'Sweeping up after plastering', bin: 'lungs', why: 'Plaster dust hangs in the air.' },
      { t: 'Using a loud power sander for half an hour', bin: 'ears', why: 'Loud tools for a long time can harm your hearing.' },
      { t: 'Cutting with a noisy circular saw (the adult is cutting, you\u2019re helping hold)', bin: 'ears', why: 'Everyone near a loud tool needs ear protection.' }
    ]
  }));

  SS.add('uk-dy-gas', SS.sequence({
    title: 'You smell gas', intro: 'You come home and smell gas in the kitchen. Put your actions in order.',
    steps: [
      { t: 'Don\u2019t touch any light switches, on or off', why: 'National Gas says don\u2019t turn electrical switches on or off.' },
      { t: 'No flames: don\u2019t strike a match or light anything', why: 'A flame could set the gas alight.' },
      { t: 'Open the doors and windows', why: 'Let the gas escape.' },
      { t: 'Turn the gas off at the meter\u2019s control handle (unless the meter is in a cellar)', why: 'That stops more gas coming in.' },
      { t: 'Go outside', why: 'Get yourself and everyone else out of the building.' },
      { t: 'From outside, call the gas emergency number, 0800 111 999', why: 'It\u2019s free and open 24 hours. Call from outside, away from the gas.' }
    ]
  }));

  SS.add('uk-dy-isolate', SS.sequence({
    title: 'One circuit off', intro: 'A skilled adult is going to replace a light fitting. Put the steps for isolating the circuit in order.',
    steps: [
      { t: 'Find the right circuit breaker from the labels in the consumer unit', why: 'There\u2019s one breaker for each circuit.' },
      { t: 'Switch that breaker off', why: 'That cuts the power to just that circuit.' },
      { t: 'Lock it off if you can, and keep the key', why: 'HSE says make sure it can\u2019t be turned back on without your say-so.' },
      { t: 'Put a note on the consumer unit and tell everyone in the house', why: 'The official badge page says others must know work is being done.' },
      { t: 'Check it\u2019s dead: try the light switch', why: 'Electrical Safety First suggests testing that the power really is off.' },
      { t: 'When the job\u2019s done, switch back on, take the note down and tell everyone', why: 'Don\u2019t leave people wondering why the lights don\u2019t work.' }
    ]
  }));

  SS.add('uk-dy-fix', SS.quiz({
    title: 'Little emergencies', intro: 'Things go wrong at home. Choose the best answer each time.', take: 6,
    qs: [
      { q: 'A pipe under the sink starts spraying water. What first?', a: ['Turn off the water at the inside stop valve (clockwise)', 'Wrap it in tape while it sprays', 'Call a friend for ideas'], why: 'Stop the water first. Then catch it and get a proper repair.' },
      { q: 'The kitchen sink is blocked. What do you try first?', a: ['A plunger, with water covering its cup', 'Pour in boiling oil', 'Mix bleach and vinegar'], why: 'Plunging clears many blockages. Never mix bleach with acids like vinegar: it can make a toxic gas.' },
      { q: 'What should never go down the sink?', a: ['Fat, oil and grease', 'Cold tap water', 'Washing-up water'], why: 'Fat hardens in pipes and causes blockages. Let it cool and put it in the bin.' },
      { q: 'The toilet keeps running into the overflow. What\u2019s likely?', a: ['The water level is too high: the float needs adjusting', 'The toilet is too small', 'Nothing, that\u2019s normal'], why: 'The water should sit just below the overflow pipe.' },
      { q: 'A ceiling bulb has blown. What first?', a: ['Switch off, and turn the power off at the consumer unit', 'Unscrew it straight away', 'Turn the light on to check'], why: 'Never change a bulb with the power on. Then let it cool.' },
      { q: 'The breaker keeps tripping when you reset it. What now?', a: ['Stop resetting it, and get a registered electrician', 'Keep trying until it stays on', 'Tape the switch up'], why: 'Resetting on a fault again and again can damage the device.' }
    ]
  }));

  SS.add('uk-dy-plan', SS.story({
    title: 'Shelves for the Scout hut', intro: 'Your patrol is putting up shelves in the hut store, with a skilled adult. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'job', label: 'Good job', start: 60 }],
    nodes: {
      start: { head: 'Planning', text: 'You\u2019re keen to start. What first?', choices: [
        { t: 'Agree the job with the adult and the leader in charge of the hut, and list what you need', to: 'wall', ok: true, fb: 'The official page says to agree projects with a skilled adult. And it isn\u2019t your building.', set: { job: 15 } },
        { t: 'Grab a drill and start', to: 'wall', ok: false, fb: 'Plan first: permission, materials, tools and risks.', set: { job: -15, safe: -10 } }] },
      wall: { head: 'Where to drill', text: 'The best spot is right above a light switch.', choices: [
        { t: 'Check with a cable detector, and keep away from the line straight up from the switch', to: 'kit', ok: true, fb: 'Wiring runs straight up, down or across from switches and sockets.', set: { safe: 20 } },
        { t: 'Drill there: it\u2019s the neatest place', to: 'kit', ok: false, fb: 'That\u2019s exactly where a cable is likely to run. Hidden cables cause many DIY accidents.', set: { safe: -25 } }] },
      kit: { head: 'Kit', text: 'The adult hands you the drill to make a hole in the brick, with their help. What do you put on?', choices: [
        { t: 'Goggles, and the ear protection the adult suggests', to: 'ladder', ok: true, fb: 'Drilling sends bits flying, and drills are loud.', set: { safe: 15 } },
        { t: 'Nothing, it\u2019s only one hole', to: 'ladder', ok: false, fb: 'One bit of brick dust in the eye is enough. Goggles on.', set: { safe: -15 } }] },
      ladder: { head: 'Up high', text: 'The top shelf needs a step ladder.', choices: [
        { t: 'Check the ladder first, and have someone hold it', to: 'win', ok: true, fb: 'RoSPA says check a ladder\u2019s condition and have someone hold it.', set: { safe: 15, job: 10 } },
        { t: 'Stand on a chair instead, it\u2019s quicker', to: 'win', ok: false, fb: 'Chairs tip. Use a sound ladder with someone holding it.', set: { safe: -20 } }] },
      win: { end: true, win: true, headline: 'Shelves up, nobody hurt.', text: 'You planned it, found the safe place to drill, wore the right kit and used the ladder properly. Tell your leader what you\u2019d do differently next time.' }
    }
  }));
})();
