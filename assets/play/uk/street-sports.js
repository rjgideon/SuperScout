/* Activities for the UK Street Sports guide. Safety rules, protection, kit checks and how to fall from RoSPA's safety tips
   for users of skateboarding areas; bearing, truck, wheel and grip tape care from SkateHut's skateboard maintenance guide. */
(function () {
  "use strict";
  SS.add('uk-sts-check', SS.sequence({
    title: 'The pre-session check', intro: 'You\u2019re at the park. Put a sensible board check in order, from the board itself to your own kit.',
    steps: [
      { t: 'Look over the board for loose or broken parts and sharp edges', why: 'RoSPA\u2019s first board check.' },
      { t: 'Spin each wheel to check it\u2019s in good condition and rolls freely', why: 'A wheel that drags may have grit in it or a bearing that needs cleaning.' },
      { t: 'Stand on it and lean toes to heels to check the trucks feel even', why: 'If it dips more on one side, adjust that truck.' },
      { t: 'Check the grip tape still grips', why: 'If your foot slides, it\u2019s time to re-grip.' },
      { t: 'Put on and fasten your helmet, wrist guards, elbow and knee pads', why: 'All of it, every session.' },
      { t: 'Walk the area and check the surface for holes, bumps and loose bits', why: 'RoSPA says over half of skateboarding injuries come from uneven surfaces.' }
    ]
  }));

  SS.add('uk-sts-wear', SS.sort({
    title: 'Ride, fix or replace?', intro: 'You\u2019ve found something during your check. Is it fine to ride, something to fix, or a part that\u2019s finished?', take: 9,
    bins: [
      { id: 'ok', label: 'Fine to ride', hint: 'Go' },
      { id: 'fix', label: 'Fix or adjust first', hint: 'Then ride' },
      { id: 'replace', label: 'Replace it', hint: 'It\u2019s done' }
    ],
    cards: [
      { t: 'The board dips more on one side when you lean', bin: 'fix', why: 'Adjust the looser truck until both sides feel the same.' },
      { t: 'The board feels like it\u2019s on a bungee cord', bin: 'fix', why: 'The bearings need cleaning.' },
      { t: 'Grit in one wheel', bin: 'fix', why: 'Take the wheel off and clean it out. Keep the washers safe.' },
      { t: 'A crack right through the board', bin: 'replace', why: 'A broken part isn\u2019t safe to ride. Replace it.' },
      { t: 'Your helmet no longer fastens', bin: 'replace', why: 'Protective kit that doesn\u2019t fit or fasten won\u2019t protect you.' },
      { t: 'Wheels spin freely and the trucks feel even', bin: 'ok', why: 'That\u2019s what you want to find.' },
      { t: 'Grip tape worn so smooth your feet slide off', bin: 'replace', why: 'When grip is clearly gone, re-grip.' },
      { t: 'A sharp, splintered edge on the deck', bin: 'replace', why: 'RoSPA says check for sharp edges. A splintered deck can cut you.' },
      { t: 'Pads, helmet and wrist guards all fit and fasten', bin: 'ok', why: 'Ready to go.' },
      { t: 'A loose nut you can tighten with the right tool', bin: 'fix', why: 'Tighten it, then check again.' }
    ]
  }));

  SS.add('uk-sts-fall', SS.quiz({
    title: 'How to fall', intro: 'Everyone falls when they\u2019re learning. RoSPA has advice on falling better.', take: 5,
    qs: [
      { q: 'You feel yourself losing balance. What first?', a: ['Crouch down, so you have less far to fall', 'Stand up straight and stiff', 'Lean back to slow down'], why: 'Getting low means a shorter fall.' },
      { q: 'What should you try to land on?', a: ['The fleshy parts of your body, then roll', 'Your outstretched hands', 'Your knees, kept straight'], why: 'Rolling spreads the impact. Stiff arms are how wrists break.' },
      { q: 'Should you tense up as you fall?', a: ['No, try to stay relaxed', 'Yes, as hard as you can', 'Only your arms'], why: 'Relaxed bodies take falls better than tense ones.' },
      { q: 'The board is about to shoot out from under you.', a: ['Jump off the board before you fall off it', 'Hold on with your feet', 'Grab a friend'], why: 'One of RoSPA\u2019s tips for young skaters.' },
      { q: 'You want to try a hard new trick.', a: ['Build up to it gradually, practising carefully in a purpose-built area', 'Try it on the road outside', 'Try it once with no pads to feel it properly'], why: 'Learn complicated tricks gradually, in a purpose-built area.' },
      { q: 'What does wearing pads and a helmet do?', a: ['Cuts the number and severity of injuries, though it doesn\u2019t stop every break', 'Makes you completely injury-proof', 'Nothing useful'], why: 'Protection really helps, but still skate within your ability.' }
    ]
  }));

  SS.add('uk-sts-park', SS.sort({
    title: 'Safe and responsible?', intro: 'Is each of these a good idea, or not?', take: 10,
    bins: [{ id: 'yes', label: 'Good idea', hint: 'Do it' }, { id: 'no', label: 'Bad idea', hint: 'Don\u2019t' }],
    cards: [
      { t: 'Skating at the skatepark with a friend', bin: 'yes', why: 'A purpose-built area, and you\u2019re not alone.' },
      { t: 'Skating down a busy pavement to get to school faster', bin: 'no', why: 'RoSPA says never skate on footpaths or roads.' },
      { t: 'Holding on to the back of a friend\u2019s bike for a tow', bin: 'no', why: 'Never hold on to a car, bus or bike for a ride.' },
      { t: 'Two people on one board for a laugh', bin: 'no', why: 'One person per board.' },
      { t: 'Telling a parent or carer which park you\u2019re going to', bin: 'yes', why: 'Tell someone where you\u2019re going.' },
      { t: 'Skating along the edge of the canal', bin: 'no', why: 'Never skate near water.' },
      { t: 'Checking out a new park before dropping in', bin: 'yes', why: 'Check new facilities before using them.' },
      { t: 'Skating the corridors of the shopping centre', bin: 'no', why: 'Never skate inside buildings.' },
      { t: 'Watching how the park works before joining in', bin: 'yes', why: 'Skateparks have an unwritten code. Watching first helps you learn it.' },
      { t: 'Wearing a helmet that meets BS EN1078 with wrist, elbow and knee pads', bin: 'yes', why: 'That\u2019s RoSPA\u2019s advice for young skaters.' },
      { t: 'Leaving your drinks cans on the ramp', bin: 'no', why: 'Rubbish on a ramp is a trip hazard, and it\u2019s disrespectful. Take it home.' }
    ]
  }));
})();
