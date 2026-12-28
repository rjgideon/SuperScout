/* Activities for the UK Equestrian guide. Handling from British Equestrian's "your first lesson"; saddling and bridling
   from the University of Bristol clinical skills sheets; grooming from Horse and Hound's grooming guide; tack care from
   Horse and Hound's tack cleaning guide; laminitis, worms, grass, poisonous plants, ragwort, roads, hats and body
   protectors from the British Horse Society. */
(function () {
  "use strict";
  SS.add('uk-eq-safe', SS.sort({
    title: 'Safe around ponies?', intro: 'First visit to the yard. Is each of these safe, or not?', take: 8,
    bins: [{ id: 'safe', label: 'Safe', hint: 'Do this' }, { id: 'unsafe', label: 'Not safe', hint: 'Don\u2019t' }],
    cards: [
      { t: 'Waiting where the staff ask until they say it\u2019s safe', bin: 'safe', why: 'Don\u2019t head into fields or near horses until you know it\u2019s safe.' },
      { t: 'Walking up to the pony\u2019s shoulder, talking softly', bin: 'safe', why: 'That way it sees and hears you coming.' },
      { t: 'Walking up behind a pony to stroke its tail', bin: 'unsafe', why: 'Never approach from behind. A startled pony may kick.' },
      { t: 'Holding your palm out flat for the pony to sniff', bin: 'safe', why: 'A flat palm is the safe way to say hello.' },
      { t: 'Standing with your feet right next to its hooves', bin: 'unsafe', why: 'Keep your feet well clear to avoid trodden toes.' },
      { t: 'Tying the lead rope to a fixed metal ring with a tight knot', bin: 'unsafe', why: 'Use a quick-release knot to a loop of string that will break if the pony panics.' },
      { t: 'Wearing a hat and sturdy boots on the yard', bin: 'safe', why: 'Protective kit when working with horses.' },
      { t: 'Ducking under the pony\u2019s neck to get to the other side', bin: 'unsafe', why: 'Don\u2019t walk under the neck or behind the horse when changing sides.' },
      { t: 'Running and shouting across the yard', bin: 'unsafe', why: 'Sudden noise and movement can startle horses.' }
    ]
  }));

  SS.add('uk-eq-saddle', SS.sequence({
    title: 'Saddling up', intro: 'Put the steps for putting on a saddle in order. (Your instructor shows you how for real.)',
    steps: [
      { t: 'Tie the pony up with a quick-release knot', why: 'So it\u2019s held safely while you work.' },
      { t: 'Check the saddle has its pad (numnah) and girth', why: 'Everything ready before you lift.' },
      { t: 'From the near side, lift the saddle on just in front of the withers', why: 'Approach on the pony\u2019s left.' },
      { t: 'Slide it back into place, no further back than the last rib', why: 'That\u2019s where the Bristol vet school sheet says it should sit.' },
      { t: 'Check the pad lies flat with no creases', why: 'Creases can rub.' },
      { t: 'Walk round to the off side, never behind, and let the girth down', why: 'Check the pad on that side too.' },
      { t: 'Fasten the girth and pull the buckle guards down', why: 'Buckle guards protect the saddle flap.' },
      { t: 'Check two to three fingers fit between the withers and the saddle', why: 'Then ask your instructor to check before you mount.' }
    ]
  }));

  SS.add('uk-eq-groom', SS.match({
    title: 'The grooming kit', intro: 'Match each tool to its job.', left: 'Tool', right: 'Job', take: 6,
    pairs: [
      ['Hoof pick', 'Clears mud and stones from the sole, avoiding the frog', 'The frog is the soft V-shaped part. Be gentle near it.'],
      ['Rubber curry comb', 'Lifts dirt and loose hair, in circles', 'Work from the top of the neck towards the quarters.'],
      ['Dandy brush', 'Flicks loosened dirt off the coat', 'Good for ponies that live out.'],
      ['Body brush', 'Removes grease as well as dirt', 'Better for stabled ponies, not ones living out in winter.'],
      ['Metal curry comb', 'Cleans the dandy brush', 'Never used on the pony itself.'],
      ['Mane comb', 'Brushes out knots in the mane and tail', 'Start at the bottom of the tail.'],
      ['Sponge', 'Washes mud off wet legs', 'Dry mud is easier to brush off.']
    ]
  }));

  SS.add('uk-eq-tack', SS.sequence({
    title: 'Cleaning tack', intro: 'Put a full tack clean in the right order.',
    steps: [
      { t: 'Check for wear and tear, especially stitching and fixings', why: 'Safety first: worn tack can break while you ride.' },
      { t: 'Take the bridle apart, and remove stirrups, leathers and girth', why: 'Note which holes things were on.' },
      { t: 'Dry wipe hair, dust and dried mud off', why: 'Otherwise a wet sponge just rubs mud into the leather.' },
      { t: 'Clean the leather with a damp sponge and leather cleaner; scrub the bit in warm water', why: 'Never use leather cleaner on the bit.' },
      { t: 'Let it air dry, away from heaters and direct sun', why: 'Heat makes leather shrink and crack.' },
      { t: 'Apply a little conditioner', why: 'Too much attracts dirt.' },
      { t: 'Put it back together with every runner and keeper in place', why: 'Then it\u2019s ready, and safe, for the next ride.' }
    ]
  }));

  SS.add('uk-eq-health', SS.quiz({
    title: 'Horse health', intro: 'Facts from the British Horse Society.', take: 6,
    qs: [
      { q: 'A pony has a hot hoof wall and a strong pulse at the foot. What could it be, and what do you do?', a: ['Possible laminitis: tell an adult and call the vet immediately', 'Tiredness: ride it gently', 'Nothing to worry about'], why: 'The BHS says laminitis should always be treated as an emergency.' },
      { q: 'Does every pony with laminitis rock back onto its hind legs?', a: ['No, fewer than half show that stance', 'Yes, always', 'Only ponies, not horses'], why: 'Look for heat, a strong digital pulse, a short stride and shifting weight too.' },
      { q: 'Which can more than double the risk of laminitis?', a: ['Being overweight', 'Being groomed daily', 'Living with sheep'], why: 'The BHS says excess weight gain can more than double the risk.' },
      { q: 'How is worming decided today?', a: ['By testing, such as faecal worm egg counts', 'By dosing every horse on a fixed timetable', 'It isn\u2019t needed'], why: 'Worms in the UK are resistant to every type of wormer, so treatment follows testing.' },
      { q: 'How often should droppings be picked up from a field?', a: ['At least twice a week', 'Once a year', 'Never: harrow them in instead'], why: 'Picking up removes eggs. Harrowing spreads larvae.' },
      { q: 'Which worm is the most common threat to horses?', a: ['Small redworm', 'Earthworm', 'Tapeworm only'], why: 'The BHS names small redworm as the most common threat.' }
    ]
  }));

  SS.add('uk-eq-plants', SS.sort({
    title: 'Field check', intro: 'Walking round the field: is each find a problem to deal with, or a good sign?', take: 9,
    bins: [{ id: 'danger', label: 'Problem', hint: 'Deal with it' }, { id: 'good', label: 'Good sign', hint: 'Well managed' }],
    cards: [
      { t: 'Yellow, daisy-like ragwort growing by the fence', bin: 'danger', why: 'Ragwort damages the liver. Pull it out, roots and all, wearing gloves.' },
      { t: 'Sycamore seedlings sprouting in the grass', bin: 'danger', why: 'Linked to atypical myopathy.' },
      { t: 'Acorns scattered under an oak tree', bin: 'danger', why: 'Acorns, oak leaves and branches can poison horses.' },
      { t: 'Hedge clippings from a yew dumped over the fence', bin: 'danger', why: 'Yew can kill almost instantly, and clippings stay poisonous.' },
      { t: 'A pile of cut ragwort left drying in the field', bin: 'danger', why: 'Wilted ragwort tastes less bitter and stays poisonous.' },
      { t: 'Foxgloves in the hedge bottom', bin: 'danger', why: 'Foxglove affects the heart and stays poisonous when dead.' },
      { t: 'The field next door is resting, ready for a change', bin: 'good', why: 'Resting and rotating fields helps the grass and cuts worms.' },
      { t: 'Droppings picked up twice a week', bin: 'good', why: 'Removes worm eggs from the grass.' },
      { t: 'Thistles and docks taking over half the field', bin: 'danger', why: 'Weeds crowd out good grass, which can be a sign of poor management or overgrazing.' },
      { t: 'Plenty of good grass and only a few horses', bin: 'good', why: 'Not overstocked.' }
    ]
  }));

  SS.add('uk-eq-road', SS.story({
    title: 'Out on the lane', intro: 'Your instructor says you\u2019re ready for a short ride on a quiet lane with the group.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }],
    nodes: {
      start: { head: 'Getting ready', text: 'It\u2019s a grey afternoon. What do you wear?', choices: [
        { t: 'Hat, body protector, a hi-vis tabard, and hi-vis leg bands on the pony', to: 'car', ok: true, fb: 'Hi-vis on both of you is what the BHS recommends.', set: { safe: 20 } },
        { t: 'Hat only; it\u2019s not dark yet', to: 'car', ok: false, fb: 'Grey light makes riders hard to see. Hi-vis on you and the pony.', set: { safe: -20 } }] },
      car: { head: 'A car behind', text: 'A car comes up behind and slows right down. It waits, then passes slowly and wide.', choices: [
        { t: 'Make eye contact and thank the driver', to: 'turn', ok: true, fb: 'The BHS says to thank drivers who make any effort for you.', set: { safe: 10 } },
        { t: 'Ignore it', to: 'turn', ok: false, fb: 'The BHS says make eye contact and thank drivers who make an effort.', set: { safe: -5 } }] },
      turn: { head: 'Turning off', text: 'You need to turn into the bridleway on the right.', choices: [
        { t: 'Look, give a clear hand signal, and follow your instructor\u2019s lead', to: 'phone', ok: true, fb: 'Clear signals show drivers what you\u2019re going to do.', set: { safe: 15 } },
        { t: 'Just turn', to: 'phone', ok: false, fb: 'Drivers can\u2019t read your mind. Signal first.', set: { safe: -20 } }] },
      phone: { head: 'Buzz', text: 'Your phone buzzes in your pocket.', choices: [
        { t: 'Leave it; the phone is for emergencies only', to: 'win', ok: true, fb: 'Stay alert, eyes and ears open.', set: { safe: 10 } },
        { t: 'Check it quickly', to: 'win', ok: false, fb: 'Using a phone while riding on the road isn\u2019t safe.', set: { safe: -15 } }] },
      win: { end: true, win: true, headline: 'Home safe.', text: 'Hi-vis, thanking drivers, clear signals and full attention: that\u2019s road safety for riders. Drivers should pass at no more than 10 mph and at least 2 metres away.' }
    }
  }));

  SS.add('uk-eq-kit', SS.match({
    title: 'Why the kit?', intro: 'Match each piece of safety kit to the reason for it.', left: 'Kit', right: 'Why', take: 5,
    pairs: [
      ['Riding hat that meets a safety standard', 'Protects your head if you fall', 'Replace it after a fall, especially if it hit the ground.'],
      ['Body protector (BETA level 3)', 'Protects your body if you fall or get kicked', 'The BHS recommends level 3.'],
      ['Boots with a small heel', 'Stop your foot slipping through the stirrup', 'British Equestrian\u2019s advice for your first lesson.'],
      ['Hi-vis tabard and leg bands', 'Help drivers see you on the road', 'Ideally on both you and the horse.'],
      ['A properly fitted hat, not second-hand', 'Damage to a used hat may not show', 'Get it fitted by a BETA-trained fitter.']
    ]
  }));
})();
