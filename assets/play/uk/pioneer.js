/* Activities for the UK Pioneer guide. Knot uses from the Scout Adventures simple knots guide and the Scouts Knot your average
   pioneer activity, lashings from the Scout Adventures lashings guide, safety from the Scouts pioneering safety tips, rope care
   from the Whipping into shape and Rope spaghetti activities, back splice from Animated Knots, levers from Oak National Academy. */
(function () {
  "use strict";
  SS.add('uk-pi-knots', SS.match({
    title: 'Which knot for the job?', intro: 'Match each knot to what it\u2019s best at.', left: 'Knot', right: 'Job', take: 8,
    pairs: [
      ['Clove hitch', 'Starting a lashing on a pole', 'Quick, but it can slip on its own.'],
      ['Timber hitch', 'Dragging a log', 'Holds well under strain.'],
      ['Round turn and two half hitches', 'Tying a guy line to a stake', 'Secure on a pole or ring.'],
      ['Reef knot', 'Joining two ends of the same size rope', 'Not for joining ropes under strain.'],
      ['Sheet bend', 'Joining a thick rope to a thin one', 'Made for unequal ropes.'],
      ['Figure of eight', 'A stopper that won\u2019t jam', 'Doubled, it makes a loop.'],
      ['Bowline', 'A loop that won\u2019t slip, for rescue', 'Important in rescue situations.'],
      ['Midshipman\u2019s hitch', 'An adjustable guy line', 'Grips but can be slid to tighten.']
    ]
  }));

  SS.add('uk-pi-diag', SS.sequence({
    title: 'Tie a diagonal lashing', intro: 'Two spars cross in a frame and want to spring apart. Put the lashing steps in order.',
    steps: [
      { t: 'Check both spars for damage and rot', why: 'A lashing is only as strong as the spars.' },
      { t: 'Tie a timber hitch round both spars, across the diagonal', why: 'The diagonal lashing starts with a timber hitch.' },
      { t: 'Wrap at least three turns the same way as the timber hitch', why: 'These pull the spars together.' },
      { t: 'Wrap at least three turns the other way, crossing to make an X', why: 'Now both diagonals are bound.' },
      { t: 'Frap three or four times between the spars', why: 'Frapping turns draw the whole joint tight.' },
      { t: 'Finish with a clove hitch on the handiest spar', why: 'A hitch that won\u2019t slip round the spar.' },
      { t: 'Ask a leader to check it before any load goes on', why: 'Every structure is checked before use.' }
    ]
  }));

  SS.add('uk-pi-safe', SS.sort({
    title: 'Safe to build?', intro: 'Your Troop is building a bridge at camp. Safe practice or a problem?', take: 10,
    bins: [{ id: 'ok', label: 'Safe practice' }, { id: 'no', label: 'Problem' }],
    cards: [
      { t: 'Checking every spar for cracks and rot before building', bin: 'ok', why: 'Damaged or rotten poles can snap.' },
      { t: 'Looking up for branches and cables before raising a tall frame', bin: 'ok', why: 'Overhead hazards matter for tall structures.' },
      { t: 'Re-checking every lashing in the morning', bin: 'ok', why: 'Ropes stretch overnight and go slack.' },
      { t: 'Carrying a long spar with a friend at each end', bin: 'ok', why: 'Never lift heavy or awkward things alone.' },
      { t: 'Taking it down slowly, with plenty of people holding it', bin: 'ok', why: 'Plan it so nothing falls or collapses.' },
      { t: 'The whole Troop climbing on for a photo', bin: 'no', why: 'A structure built for four at a time could fail with 25 on it.' },
      { t: 'Leaving a rope tied round a branch because the knot won\u2019t undo', bin: 'no', why: 'It\u2019s a strangling hazard.' },
      { t: 'Using a pole with soft, crumbly wood at one end', bin: 'no', why: 'Rot weakens it. Use a sound spar.' },
      { t: 'Leaving ropes and spars lying across the path after dark', bin: 'no', why: 'People walk or run into them at night.' },
      { t: 'Walking away from the finished bridge with nobody watching it', bin: 'no', why: 'Secure it or supervise it when it\u2019s not in use.' }
    ]
  }));

  SS.add('uk-pi-lever', SS.quiz({
    title: 'Lever sense', intro: 'You need to lift a heavy log to slide a roller under it. Pick the best answer.', take: 5,
    qs: [
      { q: 'What do you call the point a lever turns on?', a: ['The pivot, or fulcrum', 'The load', 'The effort'], why: 'The effort is your push. The load is what the lever moves.' },
      { q: 'Where should the pivot block go?', a: ['Close to the log', 'Close to your hands', 'Exactly in the middle'], why: 'The longer your side of the lever, the less effort you need.' },
      { q: 'What makes a good lever?', a: ['A strong, sound spar', 'The thinnest stick you can find', 'A rotten branch'], why: 'It has to take the force without snapping.' },
      { q: 'The log is very heavy. What next?', a: ['Get more people and a longer lever', 'Do it alone, faster', 'Stand on the lever and bounce'], why: 'Never lift heavy or awkward things alone.' },
      { q: 'Where do your feet and fingers go?', a: ['Well clear of the log and the roller', 'Under the log to guide it', 'On the roller'], why: 'If the lever slips, the log drops.' }
    ]
  }));

  SS.add('uk-pi-rope', SS.quiz({
    title: 'Rope care', intro: 'Whippings, splices and coils. Pick the best answer.', take: 6,
    qs: [
      { q: 'What does a whipping do?', a: ['Stops the rope end unravelling', 'Makes the rope longer', 'Joins two ropes'], why: 'Thin cord bound round the end stops it fraying.' },
      { q: 'Which whipping is the most secure?', a: ['Sailmaker\u2019s whipping', 'A bit of sticky tape', 'Tying a reef knot in the end'], why: 'It\u2019s easiest on three-strand rope.' },
      { q: 'What\u2019s the main risk with a heat-sealed end?', a: ['It can be hard and sharp, and cut a hand', 'It\u2019s too soft', 'It makes the rope weaker everywhere'], why: 'Sealed ends also crack with use, so whipping or splicing is usually better.' },
      { q: 'A back splice starts with which knot?', a: ['A crown knot', 'A bowline', 'A clove hitch'], why: 'The crown turns the strands back so they can be tucked in.' },
      { q: 'How many full rounds of tucks for a back splice?', a: ['About three', 'One', 'Twenty'], why: 'A back splice carries no load, so about three is enough.' },
      { q: 'A rope is badly frayed in the middle.', a: ['Don\u2019t use it. It can be cut in half and the new ends sealed', 'Use it, the ends are fine', 'Tie a knot over the frayed bit'], why: 'Rope damaged in the middle shouldn\u2019t be used.' },
      { q: 'How should rope be stored?', a: ['Coiled or hanked, so it doesn\u2019t tangle', 'In a heap in the corner', 'Left tied to the last project'], why: 'The next person can use it straight away.' }
    ]
  }));
})();
