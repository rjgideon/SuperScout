/* Activities for the UK Geocaching guide. GPS facts from GPS.gov; grid and datum facts from Ordnance Survey; cache types,
   code of conduct and hiding rules from the GAGB; Countryside Code and Highway Code from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-gc-gps', SS.sort({
    title: 'Space, control or user?', intro: 'GPS has three segments. Which one does each thing belong to?', take: 8,
    bins: [{ id: 'space', label: 'Space segment' }, { id: 'ctl', label: 'Control segment' }, { id: 'user', label: 'User segment' }],
    cards: [
      { t: 'About 24 working satellites', bin: 'space', why: 'The US keeps at least 24 working, most of the time.' },
      { t: 'Going round the Earth twice a day, about 20,200 km up', bin: 'space', why: 'That\u2019s medium Earth orbit.' },
      { t: 'Broadcasting their position and the exact time', bin: 'space', why: 'One-way signals for anyone to receive.' },
      { t: 'Tracking the satellites and correcting their clocks', bin: 'ctl', why: 'Ground stations keep the system accurate.' },
      { t: 'Uploading fresh navigation data to the satellites', bin: 'ctl', why: 'Part of the control segment\u2019s job.' },
      { t: 'Run by the US Space Force', bin: 'ctl', why: 'It operates the space and control segments.' },
      { t: 'Your handheld receiver', bin: 'user', why: 'It picks up the signals and works out your position.' },
      { t: 'Calculating your position in three dimensions, and the time', bin: 'user', why: 'That\u2019s done in the receiver.' }
    ]
  }));

  SS.add('uk-gc-receiver', SS.sequence({
    title: 'Go to a waypoint', intro: 'You\u2019ve been given a grid reference for a trig point. Put the steps in order.',
    steps: [
      { t: 'Set the position format to British National Grid', why: 'The format must match the coordinates you\u2019ve been given.' },
      { t: 'Go into the open and wait for a good satellite fix', why: 'Trees and buildings block the sky.' },
      { t: 'Create a new waypoint and type in the grid reference', why: 'Check every figure twice.' },
      { t: 'Find the same point on your paper map', why: 'If they don\u2019t agree, you may have mistyped.' },
      { t: 'Choose \u201cGo to\u201d and follow the arrow and distance', why: 'Keep looking up for paths and hazards, not just at the screen.' },
      { t: 'When it says you\u2019ve arrived, compare with the real trig point', why: 'That\u2019s how you check its accuracy.' }
    ]
  }));

  SS.add('uk-gc-coords', SS.sort({
    title: 'Grid or latitude and longitude?', intro: 'Which coordinate system does each describe?', take: 8,
    bins: [{ id: 'os', label: 'OS National Grid' }, { id: 'll', label: 'Latitude and longitude' }],
    cards: [
      { t: 'Only covers Great Britain', bin: 'os', why: 'It\u2019s a national system.' },
      { t: 'Works anywhere on Earth', bin: 'll', why: 'Angles from the Equator and from Greenwich.' },
      { t: 'Two letters for a 100 km square, like SU', bin: 'os', why: 'Each big square has its own letters.' },
      { t: 'Eastings first, then northings', bin: 'os', why: 'Along the corridor, then up the stairs.' },
      { t: 'Angles on a curved model of the Earth', bin: 'll', why: 'A point on an ellipsoid that fits the globe.' },
      { t: 'A flat grid of squares on a map projection', bin: 'os', why: 'A simple two-dimensional system.' },
      { t: 'What GPS uses, with the WGS84 model', bin: 'll', why: 'WGS84 is the datum for GPS positioning.' },
      { t: 'Based on the OSGB36 model, using Airy\u2019s 1830 ellipsoid', bin: 'os', why: 'An older model made for Britain.' }
    ]
  }));

  SS.add('uk-gc-route', SS.quiz({
    title: 'Route planner', intro: 'You\u2019re planning a 4 km route with 10 waypoints. Pick the best answer.', take: 6,
    qs: [
      { q: 'On a 1:25 000 map, how long is 4 km?', a: ['16 cm', '4 cm', '40 cm'], why: '4 cm on the map is 1 km, so 4 km is 16 cm.' },
      { q: 'On a 1:50 000 map, how long is 4 km?', a: ['8 cm', '16 cm', '2 cm'], why: '2 cm is 1 km.' },
      { q: 'Which makes the best waypoint?', a: ['A footbridge where two paths meet', 'The middle of an open field', 'A parked car'], why: 'Pick features you can recognise on the ground and on the map.' },
      { q: 'Part of the route is a lane with no pavement. Where do you walk?', a: ['On the right, facing oncoming traffic, in single file', 'On the left, with the traffic', 'In the middle'], why: 'Highway Code rule 2.' },
      { q: 'A sharp right-hand bend is coming up on that lane.', a: ['Cross to the left before it, then back after', 'Stay right and hurry', 'Walk in the middle so drivers see you'], why: 'So oncoming drivers can see you sooner.' },
      { q: 'The GPS batteries die halfway round. What saves the day?', a: ['The map, compass and route card you also brought', 'Guessing', 'Waiting for someone to find you'], why: 'Always carry the map and compass too.' }
    ]
  }));

  SS.add('uk-gc-code', SS.sort({
    title: 'Good cacher or bad cacher?', intro: 'Sort each action.', take: 10,
    bins: [{ id: 'ok', label: 'Good practice' }, { id: 'no', label: 'Don\u2019t do it' }],
    cards: [
      { t: 'Leaving a farm gate as you found it', bin: 'ok', why: 'Countryside Code: leave gates and property as you find them.' },
      { t: 'Taking your litter home, and picking up some extra', bin: 'ok', why: 'Leave the area as you found it or better.' },
      { t: 'Climbing a wall to reach a cache over a fence', bin: 'no', why: 'Know your limits, and respect property.' },
      { t: 'Signing the log quietly while dog walkers pass by', bin: 'ok', why: 'Be discreet, so muggles don\u2019t find and spoil it.' },
      { t: 'Pulling apart a dry-stone wall to search it', bin: 'no', why: 'Don\u2019t damage the area. Lift, look, replace.' },
      { t: 'Putting the cache back exactly where you found it', bin: 'ok', why: 'The next finder needs it there.' },
      { t: 'Keeping a travelling item meant to move on', bin: 'no', why: 'The GAGB says that\u2019s as good as stealing.' },
      { t: 'Posting a photo of the hiding place in your online log', bin: 'no', why: 'Don\u2019t spoil the hunt for others.' },
      { t: 'Keeping to the path unless there\u2019s wider access', bin: 'ok', why: 'Countryside Code: follow local signs and keep to marked paths.' },
      { t: 'Trampling a fresh trail through the undergrowth to the cache', bin: 'no', why: 'Avoid leaving tracks to the cache.' }
    ]
  }));

  SS.add('uk-gc-find', SS.story({
    title: 'The three-stage multi', intro: 'Your patrol is on a multi-cache with a leader. Each stage leads to the next.',
    meters: [{ id: 'progress', label: 'Progress', start: 40 }],
    nodes: {
      start: { head: 'Stage 1', text: 'The GPS says you\u2019re there, but you\u2019re standing under thick trees and the distance keeps jumping between 3 and 15 metres.', choices: [
        { t: 'Step into the open, let it settle, then search a few metres around', to: 'two', ok: true, fb: 'Sky blockage hurts accuracy. Give it a clear view, then use your eyes.', set: { progress: 20 } },
        { t: 'Dig around in the ground where the arrow points', to: 'two', ok: false, fb: 'Caches are never buried. Search gently, then put everything back.', set: { progress: -10 } }] },
      two: { head: 'Stage 2', text: 'Stage 1 had the next coordinates. You type them in, but they land in a lake.', choices: [
        { t: 'Check the format and each figure against the clue', to: 'three', ok: true, fb: 'A mistyped figure or the wrong format is the usual culprit.', set: { progress: 20 } },
        { t: 'Wade in', to: 'three', ok: false, fb: 'Never go into water for a cache. Recheck the numbers first.', set: { progress: -20 } }] },
      three: { head: 'Final', text: 'You find the box under a log beside a busy path. People are walking past.', choices: [
        { t: 'Wait for a quiet moment, sign the log, trade fairly and put it back exactly', to: 'win', ok: true, fb: 'Discreet, fair and tidy. The next finder will be glad.', set: { progress: 30 } },
        { t: 'Take it out onto the path to show everyone', to: 'lose', ok: false, fb: 'People who see where it is may spoil it.', set: { progress: -20 } }] },
      win: { end: true, win: true, headline: 'Found it!', text: 'Log it online without giving away the hiding place, and note how accurate the GPS was at each stage.' },
      lose: { end: true, headline: 'Cache muggled.', text: 'A week later, the cache has gone. Be discreet when you find one. Try again.' }
    }
  }));

  SS.add('uk-gc-hide', SS.sort({
    title: 'Good hide or not allowed?', intro: 'You\u2019re hiding a cache with a leader. Is each idea OK?', take: 10,
    bins: [{ id: 'ok', label: 'Fine' }, { id: 'no', label: 'Not allowed or a bad idea' }],
    cards: [
      { t: 'A labelled box in a hollow tree, with the landowner\u2019s permission', bin: 'ok', why: 'Permission, a label and a sensible spot.' },
      { t: 'Buried under the turf so nobody finds it by accident', bin: 'no', why: 'Geocaches should never be buried.' },
      { t: 'A packet of sweets as a swap item', bin: 'no', why: 'No food or drink of any kind.' },
      { t: 'Inside the fence at a railway station', bin: 'no', why: 'Not within the boundary of a Network Rail station.' },
      { t: 'On the railings right next to a primary school', bin: 'no', why: 'Not next to a school or playground.' },
      { t: 'Down a rabbit hole', bin: 'no', why: 'Not in animal burrows or runs.' },
      { t: 'A box labelled as a geocache, with a contact for your Group', bin: 'ok', why: 'Anyone who finds it knows it\u2019s harmless.' },
      { t: 'In a culvert under a road', bin: 'no', why: 'The GAGB names culverts as unsuitable.' },
      { t: 'A spot that floods every winter', bin: 'no', why: 'Think about flooding, leaves and brambles across the seasons.' },
      { t: 'Small swap toys that are safe for a child', bin: 'ok', why: 'Contents must be suitable for a child to find.' }
    ]
  }));
})();
