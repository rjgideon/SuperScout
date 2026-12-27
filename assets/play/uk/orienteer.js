/* Activities for the UK Orienteer guide. Map colours, course colours and event steps from British Orienteering's
   newcomers guide, jargon page, maps page and beginners' tips; symbols from the OS Maps beginner's guide to orienteering. */
(function () {
  "use strict";
  SS.add('uk-or-event', SS.sequence({
    title: 'Your first event', intro: 'You\u2019ve entered a yellow course at a local event. Put what you do in order.',
    steps: [
      { t: 'Register and hire a dibber', why: 'You can usually hire the timing device and borrow a compass at the event.' },
      { t: 'Collect your map and control descriptions', why: 'The course is printed on the map: triangle for the start, numbered circles, double circle for the finish.' },
      { t: 'Dib the start box at your start time', why: 'That starts your clock. Everyone starts on their own.' },
      { t: 'Set the map and plan the way to control 1', why: 'Match the map to the ground before you move.' },
      { t: 'At each flag, check the control code, then dib', why: 'Other courses\u2019 controls may be nearby. The code tells you it\u2019s yours.' },
      { t: 'Visit the rest of the controls in number order', why: 'Missing one, or going out of order, means you haven\u2019t completed the course.' },
      { t: 'Dib the finish', why: 'The double circle on the map.' },
      { t: 'Download your dibber', why: 'You must download whether or not you finished.' }
    ]
  }));

  SS.add('uk-or-colour', SS.match({
    title: 'What does the colour mean?', intro: 'Orienteering maps use colour differently from OS maps. Match each colour to what it shows.', left: 'Colour', right: 'Shows', take: 6,
    pairs: [
      ['White', 'Woodland you can run through easily', 'Not open ground. White is runnable forest.'],
      ['Bright yellow', 'Open grassy ground, like a playing field', 'No trees, easy going.'],
      ['Pale yellow', 'Rougher open ground, like heather', 'Open, but slower.'],
      ['Dark green', 'Thick woodland that slows you down', 'The darker the green, the harder it is to get through.'],
      ['Blue', 'Water: ponds, marshes and streams', 'Same idea as on other maps.'],
      ['Brown', 'Landforms: contours, gullies, pits and knolls', 'The shape of the ground.'],
      ['Black', 'Buildings, paths, walls, cliffs and boulders', 'Man-made features and rock.']
    ]
  }));

  SS.add('uk-or-thumb', SS.quiz({
    title: 'Map in hand', intro: 'Pick the best answer.', take: 6,
    qs: [
      { q: 'You turn left at a path junction. What happens to your map?', a: ['You turn it so it still matches the ground in front of you', 'Nothing, north stays at the top', 'You fold it away until the next control'], why: 'A set map always matches what you can see.' },
      { q: 'Why keep your thumb on the map?', a: ['It marks where you are, so you find yourself in a glance', 'It stops the map blowing away', 'It hides the bits you don\u2019t need'], why: 'Thumbing: move your thumb along as you go.' },
      { q: 'How do you set an orienteering map with a compass?', a: ['Line up the map\u2019s north lines with the red end of the needle', 'Point the map at the sun', 'Turn the compass dial to 0'], why: 'Orienteering maps are drawn to magnetic north, so the lines match the needle.' },
      { q: 'A path junction arrives much sooner than you expected. What\u2019s the lesson?', a: ['Check distances against the scale before you set off', 'The map is wrong', 'Run faster'], why: 'British Orienteering\u2019s tip: junctions often come up sooner than you think.' },
      { q: 'You find a flag, but the code is 147 and you need 152.', a: ['Don\u2019t dib. It\u2019s another course\u2019s control. Check your map again', 'Dib it anyway, it\u2019s close enough', 'Go back to the start'], why: 'Always check the code against your control descriptions.' },
      { q: 'Which is a good handrail to follow towards a control?', a: ['A wall running most of the way there', 'A patch of dark green', 'A single boulder'], why: 'Long, easy features you can follow are handrails.' }
    ]
  }));

  SS.add('uk-or-story', SS.story({
    title: 'Control 5 is hiding', intro: 'You\u2019re on an orange course in a wood. Make good choices to find control 5 and get home.',
    meters: [{ id: 'sure', label: 'Knowing where you are', start: 60 }, { id: 'time', label: 'Time', start: 70 }],
    nodes: {
      start: { head: 'Leaving control 4', text: 'Control 5 is a boulder about 300 m away. A straight line goes through dark green. A path goes round it.', choices: [
        { t: 'Take the path round the dark green, even though it\u2019s further', to: 'path', ok: true, fb: 'Dark green is slow, thick woodland. The longer path is often faster.', set: { time: 10, sure: 10 } },
        { t: 'Go straight through the dark green', to: 'green', ok: false, fb: 'Dark green means thick woodland that slows you down. You\u2019re scratched and slow.', set: { time: -20, sure: -15 } }] },
      green: { head: 'Stuck in the thicket', text: 'Brambles everywhere. You\u2019re not sure where you are.', choices: [
        { t: 'Head for the path you can see on the map, then set the map again', to: 'path', ok: true, fb: 'Get back to something you can be sure of.', set: { sure: 15 } },
        { t: 'Keep pushing on in the same direction', to: 'green', ok: false, fb: 'It\u2019s still thick. Head for something certain.', set: { time: -10 } }] },
      path: { head: 'On the path', text: 'The path bends near the boulder. There\u2019s a stream crossing just before the bend.', choices: [
        { t: 'Thumb the map, and use the stream crossing as your attack point', to: 'flag', ok: true, fb: 'A big, easy feature close to a small target. Now it\u2019s a short, careful bit.', set: { sure: 15 } },
        { t: 'Run fast and look out for a boulder', to: 'path', ok: false, fb: 'There are lots of boulders. Know exactly where you are first.', set: { sure: -10 } }] },
      flag: { head: 'A flag on a boulder', text: 'An orange and white flag. The code says 147. Your control descriptions say 152.', choices: [
        { t: 'Don\u2019t dib. Check the map: control 5 is the next boulder up the slope', to: 'win', ok: true, fb: 'Checking the code saves a wrong punch.', set: { sure: 10 } },
        { t: 'Dib it. A flag\u2019s a flag', to: 'flag', ok: false, fb: 'That\u2019s another course\u2019s control. Check the code every time.', set: { time: -10 } }] },
      win: { end: true, win: true, headline: 'Control 5: found.', text: 'Code 152, dibbed. Choosing the path, using an attack point and checking the code got you there. Finish the course and download your dibber.' }
    }
  }));
})();
