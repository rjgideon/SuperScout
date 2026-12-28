/* Activities for the UK Air or Sea Navigation guide. Facts from Royal Museums Greenwich (prime meridian, nautical mile,
   knots), Ordnance Survey (three norths), Penzance Sailing Club shorebased notes (compass conversions, fixes), Skybrary
   (heading, track, drift), Trinity House and Imray (IALA A buoyage) and the Scouts badge page (flight time example). */
(function () {
  "use strict";
  SS.add('uk-asn-latlong', SS.quiz({
    title: 'Where in the world?', intro: 'Latitude, longitude and the units navigators use.', take: 5,
    qs: [
      { q: 'Latitude measures how far you are\u2026', a: ['North or south of the equator', 'East or west of Greenwich', 'Above sea level'], why: 'The equator is 0\u00b0 latitude.' },
      { q: 'Longitude 0\u00b0 runs through\u2026', a: ['Greenwich', 'The North Pole only', 'The equator'], why: 'In 1884 delegates chose the Greenwich meridian as the world\u2019s prime meridian.' },
      { q: 'One minute of latitude is about\u2026', a: ['One nautical mile', 'One kilometre', 'One land mile'], why: 'A nautical mile is one-sixtieth of a degree of latitude.' },
      { q: 'A knot is\u2026', a: ['One nautical mile per hour', 'One kilometre per hour', 'A rope that measures depth'], why: 'Knots measure speed at sea and in the air.' },
      { q: 'Why are knots called knots?', a: ['Sailors counted knots on a line run out in a set time', 'Ropes were tied in knots to steer', 'Pilots tied knots to time their flights'], why: 'The old chip log was a knotted line paid out behind the ship.' }
    ]
  }));

  SS.add('uk-asn-norths', SS.match({
    title: 'Three norths and two errors', intro: 'Match each word to what it means.', left: 'Word', right: 'Meaning', take: 5,
    pairs: [
      ['True north', 'The direction of the North Pole', 'Set by the Earth\u2019s spin.'],
      ['Grid north', 'The way the map\u2019s grid lines point', 'The top of the map.'],
      ['Magnetic north', 'The way your compass needle points', 'It drifts slowly over the years.'],
      ['Variation', 'The angle between magnetic north and true north', 'The chart tells you how much, and which way.'],
      ['Deviation', 'Error caused by metal and electronics on the craft itself', 'It changes with your heading, so each craft has a deviation card.']
    ]
  }));

  SS.add('uk-asn-drift', SS.quiz({
    title: 'How much drift?', intro: 'Drift is the angle between where the nose points (heading) and where you actually go (track).', take: 4,
    qs: [
      { q: 'Heading 090\u00b0, track 096\u00b0. What\u2019s the drift?', a: ['6\u00b0 right (starboard)', '6\u00b0 left (port)', '96\u00b0'], why: 'The track is 6\u00b0 to the right of the heading.' },
      { q: 'Heading 180\u00b0, track 172\u00b0. What\u2019s the drift?', a: ['8\u00b0 left (port)', '8\u00b0 right (starboard)', 'No drift'], why: 'The track is 8\u00b0 to the left of the heading.' },
      { q: 'Heading 355\u00b0, track 003\u00b0. What\u2019s the drift?', a: ['8\u00b0 right (starboard)', '352\u00b0 left', '8\u00b0 left (port)'], why: 'From 355\u00b0 to 360\u00b0 is 5\u00b0, then 3\u00b0 more: 8\u00b0 to the right.' },
      { q: 'What usually causes drift?', a: ['Wind pushing the aircraft sideways', 'The compass needle', 'Flying too high'], why: 'A crosswind pushes the aircraft off its heading.' }
    ]
  }));

  SS.add('uk-asn-time', SS.quiz({
    title: 'Flight time', intro: 'An aircraft flies at 130 knots air speed. The trip is 100 nautical miles.', take: 4,
    qs: [
      { q: 'With no wind, about how long does it take?', a: ['About 46 minutes', 'About 30 minutes', 'Exactly an hour'], why: '100 \u00f7 130 = 0.77 hours, about 46 minutes.' },
      { q: 'With a 30-knot head wind, what\u2019s the ground speed?', a: ['100 knots', '160 knots', '130 knots'], why: 'A head wind slows you: 130 \u2212 30 = 100.' },
      { q: 'So how long with that head wind?', a: ['60 minutes', '46 minutes', '33 minutes'], why: '100 nautical miles at 100 knots is one hour.' },
      { q: 'With a 50-knot tail wind, about how long?', a: ['About 33 minutes', 'About 75 minutes', 'About 46 minutes'], why: '130 + 50 = 180 knots. 100 \u00f7 180 = 0.56 hours, about 33 minutes.' }
    ]
  }));

  SS.add('uk-asn-fix', SS.sequence({
    title: 'Three-bearing fix', intro: 'Put the steps for a three-bearing fix in order.',
    steps: [
      { t: 'Pick three charted objects you can see, well spread out', why: 'Ideally two near right angles, and a third between them.' },
      { t: 'Take the three bearings quickly, one after another, and write them down', why: 'The boat is moving. Better still, call them out for someone to write.' },
      { t: 'Correct each bearing for variation', why: 'A slip here, adding when you should subtract, is easy to make.' },
      { t: 'Draw the three position lines on the chart', why: 'Where they cross is your fix.' },
      { t: 'If they make a cocked hat, assume you\u2019re at the corner closest to danger', why: 'You may even be outside the triangle, so stay cautious.' }
    ]
  }));

  SS.add('uk-asn-buoys', SS.match({
    title: 'Read the buoy', intro: 'You\u2019re navigating in UK waters (IALA A). Match each mark to what it tells you.', left: 'Mark', right: 'Meaning', take: 6,
    pairs: [
      ['All red, can topmark', 'Port hand: one edge of the channel', 'Red cans and green cones mark the sides of the channel.'],
      ['All green, cone topmark', 'Starboard hand: the other edge of the channel', 'Green cones are starboard marks.'],
      ['Black over yellow', 'North cardinal: safe water to the north', 'Cardinals use a compass direction.'],
      ['Yellow over black', 'South cardinal: safe water to the south', 'The opposite of the north mark.'],
      ['Black with a red band, two black balls', 'Isolated danger with safe water all round', 'Keep clear of the mark itself.'],
      ['Red and white stripes, red ball', 'Safe water: mid-channel or landfall', 'The water all round is safe.'],
      ['Blue and yellow stripes, yellow cross', 'Emergency wreck marking', 'Put out for a new wreck.']
    ]
  }));
})();
