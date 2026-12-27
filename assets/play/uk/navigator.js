/* Activities for the UK Navigator (stages 3 and 4) guide. Facts from the Ordnance Survey map reading guide, OS Maps guides,
   the Scouts navigation stations activity and the BMC navigation techniques page. */
(function () {
  "use strict";
  SS.add('uk-nv-grid', SS.quiz({
    title: 'Grid reference check', intro: 'Pick the right answer each time. Eastings run along the bottom of the map, northings up the side.', take: 6,
    qs: [
      { q: 'Which number comes first in a grid reference?', a: ['The easting: along the corridor', 'The northing: up the stairs', 'Whichever is bigger'], why: 'Along the corridor, then up the stairs. Eastings first, always.' },
      { q: 'A four-figure reference such as 62 33 names what?', a: ['A 1 km grid square', 'A single building', 'A 10 km square'], why: 'Four figures give the square, read from its bottom-left corner.' },
      { q: 'A church sits 5 tenths along and 3 tenths up square 62 33. What\u2019s its six-figure reference?', a: ['625 333', '623 335', '6253 33'], why: 'Add the tenths along to the easting (62 becomes 625) and the tenths up to the northing (33 becomes 333).' },
      { q: 'How big an area does a six-figure reference name?', a: ['A 100 m square', 'A 1 km square', 'A 1 m square'], why: 'Tenths of a 1 km square are 100 m.' },
      { q: 'Why add the two letters, like NX, when you phone for help?', a: ['The same numbers repeat in every 100 km square of Britain', 'It\u2019s the code for the county', 'The letters show the map scale'], why: 'The letters say which 100 km square, so the reference can only mean one place.' },
      { q: 'You have a compass with a romer. What does it help with?', a: ['Measuring the tenths of a grid square instead of guessing', 'Finding magnetic north', 'Measuring height'], why: 'Use the romer scale that matches your map, and read off the extra digits.' },
      { q: 'On an OS Explorer map (1:25 000), how far apart are the grid lines?', a: ['4 cm, which is 1 km', '2 cm, which is 1 km', '1 cm, which is 1 km'], why: '1:25 000 is 4 cm to 1 km. On a 1:50 000 Landranger map, a kilometre is 2 cm.' },
      { q: 'On a 1:50 000 map, 1 cm stands for how far?', a: ['500 m', '250 m', '50 m'], why: '50 000 cm is 500 m. On a 1:25 000 map, 1 cm is 250 m.' }
    ]
  }));

  SS.add('uk-nv-land', SS.match({
    title: 'Read the land from the contours', intro: 'Match each feature to how it looks on an OS map.', left: 'Feature', right: 'On the map', take: 6,
    pairs: [
      ['Steep slope', 'Contours very close together', 'The closer the lines, the more height you gain in a short distance.'],
      ['Gentle slope', 'Contours spread far apart', 'Lots of ground between each height step.'],
      ['Hilltop', 'A small closed ring of contours', 'The highest ring is the top. Follow the line to a height number.'],
      ['Valley', 'Contours in V shapes pointing uphill, often with a stream', 'Streams run down valleys, so the V points up towards where the water comes from.'],
      ['Spur', 'Contours in V shapes pointing downhill', 'A tongue of high ground running down off a hill or ridge.'],
      ['Ridge', 'A line of high ground with contours falling away on its sides', 'It joins higher points, like a spine.'],
      ['Col', 'The low point on a ridge, between two higher areas', 'Also called a saddle. Contours bunch up on either side of it.']
    ]
  }));

  SS.add('uk-nv-bearing', SS.sequence({
    title: 'From map to bearing to footsteps', intro: 'You want to walk from a stile to a bridge across open ground. Put the steps in order.',
    steps: [
      { t: 'Lay the baseplate edge from the stile to the bridge, travel arrow pointing to the bridge', why: 'The baseplate edge is your line of travel.' },
      { t: 'Turn the dial until its lines run parallel with the grid lines, N to the top of the map', why: 'Ignore the needle for now. You\u2019re measuring against grid north.' },
      { t: 'Read the grid bearing at the index line', why: 'This is the bearing on the map.' },
      { t: 'Check the map key and convert the grid bearing to magnetic', why: 'The compass needle points to magnetic north, a few degrees off grid north.' },
      { t: 'Hold the compass flat and turn your body until the red needle sits in the orienting arrow', why: '\u201cRed in the shed.\u201d Now the travel arrow points along your bearing.' },
      { t: 'Pick a landmark on the line and walk to it', why: 'You walk to things, not to a compass.' },
      { t: 'Check again, and look back using the back bearing', why: 'The back bearing tells you if you\u2019ve drifted off the line.' }
    ]
  }));

  SS.add('uk-nv-maths', SS.quiz({
    title: 'Bearing sums', intro: 'Compass work is mostly simple sums. Work each one out.', take: 6,
    qs: [
      { q: 'Your bearing is 60 degrees. What\u2019s the back bearing?', a: ['240 degrees', '120 degrees', '300 degrees'], why: 'Under 180, so add 180.' },
      { q: 'Your bearing is 290 degrees. What\u2019s the back bearing?', a: ['110 degrees', '470 degrees', '200 degrees'], why: '180 or more, so take away 180.' },
      { q: 'The map key says magnetic north is 2 degrees west of grid north. Your grid bearing is 100. What do you set on the compass?', a: ['102 degrees', '98 degrees', '100 degrees'], why: 'Magnetic north west of grid north: add it to go from grid to magnetic.' },
      { q: 'The map key says magnetic north is 1 degree east of grid north. Your grid bearing is 45. What do you set?', a: ['44 degrees', '46 degrees', '45 degrees'], why: 'Magnetic north east of grid north: subtract it to go from grid to magnetic.' },
      { q: 'A bog blocks your bearing. You turn 90 degrees right and walk 40 paces to clear it, then walk past it on your bearing. What next?', a: ['Turn 90 degrees left and walk 40 paces, then carry on with the bearing', 'Carry straight on, you\u2019re nearly there', 'Turn right again and walk 40 paces'], why: 'That\u2019s boxing: four right angles. The same paces back puts you on the original line.' },
      { q: 'You take about 65 double paces in 100 m. How many double paces for a 300 m leg on flat ground?', a: ['About 195', 'About 65', 'About 650'], why: 'Three lots of 100 m. Slopes and rough ground will add paces.' },
      { q: 'You take three bearings and the lines make a huge triangle on the map. What does that mean?', a: ['Something\u2019s wrong. Take them again, or use different features', 'You\u2019re somewhere in the middle, that\u2019s fine', 'The compass is broken'], why: 'A good fix gives a small triangle. A big one means a mistake.' },
      { q: 'Your bearing keeps wandering. You notice your phone is in the same hand as the compass. Why does that matter?', a: ['Metal and electronics can pull the needle', 'Phones attract mud', 'It doesn\u2019t matter'], why: 'Keep phones, knives and buckles away from the compass.' }
    ]
  }));

  SS.add('uk-nv-kit', SS.sort({
    title: 'Pack for a 5 km walk', intro: 'A spring day walk on footpaths with your patrol. What goes with you?', take: 10,
    bins: [{ id: 'me', label: 'In my own bag', hint: 'Everyone carries one' }, { id: 'group', label: 'One for the group', hint: 'Someone carries it for everyone' }, { id: 'no', label: 'Leave at home', hint: 'Not needed, or a problem' }],
    cards: [
      { t: 'Waterproof jacket and trousers', bin: 'me', why: 'British weather changes fast.' },
      { t: 'Food and plenty of water', bin: 'me', why: 'Everyone needs their own.' },
      { t: 'Hat and a warm layer', bin: 'me', why: 'Even in spring, tops and breaks get cold.' },
      { t: 'Map in a map case, compass, pencil', bin: 'me', why: 'If you\u2019re navigating, you need your own.' },
      { t: 'First aid kit with blister plasters and sun cream', bin: 'group', why: 'One well-stocked kit for the group.' },
      { t: 'A whistle', bin: 'group', why: 'For calling for help if you need it.' },
      { t: 'Charged phone, head torch and spare batteries', bin: 'group', why: 'For emergencies and if the walk runs late.' },
      { t: 'A heavy hardback book', bin: 'no', why: 'Weight you don\u2019t need.' },
      { t: 'Brand-new boots never worn before', bin: 'no', why: 'Wear boots in before a walk, or you\u2019ll get blisters.' },
      { t: 'Only a phone map, no paper map', bin: 'no', why: 'Batteries die and signal drops. Carry a paper map and compass too.' }
    ]
  }));

  SS.add('uk-nv-plan', SS.story({
    title: 'The compass walk', intro: 'Your patrol is walking a 6 km compass route on open moorland. Your choices decide how it goes.',
    meters: [{ id: 'sure', label: 'Knowing where you are', start: 70 }, { id: 'time', label: 'Daylight left', start: 70 }],
    nodes: {
      start: { head: 'At the car park', text: 'Your leader checks the route card. The forecast says cloud may come down in the afternoon. What do you do first?', choices: [
        { t: 'Check the route card has a bearing, distance and time for every leg, and leave a copy behind', to: 'leg1', ok: true, fb: 'A good route card is your plan if the cloud comes in.', set: { sure: 10 } },
        { t: 'Skip the card. Everyone has the map on their phone', to: 'leg1', ok: false, fb: 'Phones run flat and lose signal. And nobody knows your route if something goes wrong.', set: { sure: -15 } }] },
      leg1: { head: 'Leg 2: to a footbridge', text: 'The bridge is a small target on a long stream. How do you aim?', choices: [
        { t: 'Aim off a little to the left on purpose, so when you hit the stream you turn right', to: 'bog', ok: true, fb: 'Aiming off: you always know which way to turn.', set: { sure: 10, time: 5 } },
        { t: 'Aim straight at it and hope', to: 'lost', ok: false, fb: 'A degree or two out and you hit the stream with no idea which way the bridge is.', set: { sure: -20, time: -15 } }] },
      lost: { head: 'At the stream, no bridge in sight', text: 'Left or right? Nobody knows.', choices: [
        { t: 'Stop, set the map, and look for a feature you can match, like a bend or a fence meeting the stream', to: 'bog', ok: true, fb: 'Stop, think, then move. That\u2019s how you find yourself again.', set: { sure: 15 } },
        { t: 'Split up to search both ways', to: 'lost', ok: false, fb: 'Never split the group. Stay together and work it out.', set: { time: -10 } }] },
      bog: { head: 'Leg 3: a bog in the way', text: 'Your bearing goes straight across a wet bog. What now?', choices: [
        { t: 'Box round it: 90 degrees, count paces, carry on, then back the same paces', to: 'cloud', ok: true, fb: 'Four right angles and you\u2019re back on your line.', set: { sure: 10 } },
        { t: 'Walk round it any old way and guess where to rejoin', to: 'cloud', ok: false, fb: 'Guessing puts you off the line, and you won\u2019t know by how much.', set: { sure: -15 } }] },
      cloud: { head: 'The cloud comes down', text: 'You can only see about 30 metres. The next checkpoint is 600 m away on a bearing.', choices: [
        { t: 'Walk on the bearing, counting paces and checking the time against the route card', to: 'win', ok: true, fb: 'Pacing and timing tell you how far you\u2019ve gone when you can\u2019t see.', set: { sure: 10 } },
        { t: 'Follow the sheep track. It goes roughly the right way', to: 'cloud', ok: false, fb: 'Tracks wander. Trust the compass, not a guess.', set: { sure: -15, time: -10 } }] },
      win: { end: true, win: true, headline: 'Right on the checkpoint.', text: 'The cairn appears out of the cloud exactly where your pace count said it would be. A route card, aiming off, boxing and pacing got you there.' }
    }
  }));
})();
