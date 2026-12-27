/* Activities for the UK Cyclist guide. M check from the Scouts "Ready to ride" sheet; puncture steps from Bikeability;
   brake and gear adjustment from Cycling UK guide 4; helmet fit from Cycling UK and Scouts activity helmets guidance;
   road rules from the Highway Code (rules 59 to 82, 126, 227); off-road from the Countryside Code and Scottish Outdoor Access Code. */
(function () {
  "use strict";
  SS.add('uk-cy-mcheck', SS.sort({
    title: 'M check: ride or fix?', intro: 'You\u2019re checking your patrol\u2019s bikes before a ride. Is each one ready to go, or does it need fixing first?', take: 10,
    bins: [{ id: 'ok', label: 'Ready to ride' }, { id: 'fix', label: 'Fix it first' }],
    cards: [
      { t: 'Tyre feels firm when squeezed, with a little bounce', bin: 'ok', why: 'That\u2019s the right pressure.' },
      { t: 'Tyre tread worn smooth, with a bulge on one side', bin: 'fix', why: 'Worn tread, lumps, cracks or bulges mean the tyre needs replacing.' },
      { t: 'Brake lever pulls right back to the handlebar', bin: 'fix', why: 'The wheel should stop by about two-thirds of the lever\u2019s travel. Adjust or get it fixed.' },
      { t: 'Brake pads with clear ridges, cables not frayed', bin: 'ok', why: 'Good pads and cables.' },
      { t: 'Quick release lever on the front wheel flapping open', bin: 'fix', why: 'Close it fully or the wheel can fall out.' },
      { t: 'Handlebars click and rock when shaken', bin: 'fix', why: 'Tighten the bolts so the bars are secure and in line with the wheel.' },
      { t: 'Seat post raised above its limit mark', bin: 'fix', why: 'It could snap or come loose. Lower it, or get a longer post or bigger bike.' },
      { t: 'Chain turns smoothly backwards with a thin film of oil', bin: 'ok', why: 'Clean and lubricated.' },
      { t: 'Dry, rusty chain that squeaks', bin: 'fix', why: 'Clean and oil it, and replace rusty links.' },
      { t: 'Pedals spin smoothly and don\u2019t wobble', bin: 'ok', why: 'Secure and smooth.' },
      { t: 'Cracked rear reflector and a light that won\u2019t switch on', bin: 'fix', why: 'At night the law says you must have a red rear light and red rear reflector.' }
    ]
  }));

  SS.add('uk-cy-puncture', SS.sequence({
    title: 'Fix the puncture', intro: 'Your back tyre went flat on the way to the meeting. Put the repair in order.',
    steps: [
      { t: 'Shift into the smallest back sprocket, then undo the quick release or nuts', why: 'The wheel comes out more easily.' },
      { t: 'Let out any air left, then use tyre levers to lift the tyre off, starting opposite the valve', why: 'Hook a lever over a spoke and work round with the second.' },
      { t: 'Pull out the inner tube', why: 'Leave the valve until last.' },
      { t: 'Pump the tube up and find the hole', why: 'Listen, feel with your cheek, or look for bubbles in water.' },
      { t: 'Roughen around the hole with sandpaper', why: 'So the patch sticks.' },
      { t: 'Glue, let it dry, then press the patch on firmly', why: 'Self-adhesive patches go straight on.' },
      { t: 'Feel carefully round the inside of the tyre for glass or thorns', why: 'Skip this and you\u2019ll be fixing a second puncture in ten minutes.' },
      { t: 'Put a little air in the tube and refit it, valve first, then the tyre', why: 'A little air stops the tube getting pinched.' },
      { t: 'Pump to the pressure on the tyre wall, refit the wheel and spin it', why: 'Check it runs straight and the brakes still work.' }
    ]
  }));

  SS.add('uk-cy-fix', SS.match({
    title: 'Problem and fix', intro: 'Match each problem with the right fix.', left: 'Problem', right: 'Fix', take: 6,
    pairs: [
      ['Brake lever goes almost to the bar', 'Loosen the lock nut and wind the barrel adjuster out', 'Winding it out tightens the brake. Then lock it again.'],
      ['Chain is slow to climb onto bigger back sprockets', 'Turn the rear barrel adjuster anticlockwise a quarter turn', 'Small changes, then test each gear again.'],
      ['Your leg is fully bent at the bottom of each pedal stroke', 'Raise the saddle, but not past the limit mark', 'Heel on the pedal at the bottom: the leg should be straight.'],
      ['You rock side to side as you pedal', 'Lower the saddle', 'That\u2019s a sign the saddle is too high.'],
      ['Helmet sits far back, showing your whole forehead', 'Bring it forward to a couple of fingers above your eyebrows', 'Then check the V under the ears and a finger or two under the chin strap.'],
      ['Helmet hit the road in a fall but looks fine', 'Replace it', 'A helmet that has taken a hard knock may not protect you again.']
    ]
  }));

  SS.add('uk-cy-road', SS.quiz({
    title: 'Highway Code check', intro: 'Road riding rules from the Highway Code. Pick the best answer.', take: 8,
    qs: [
      { q: 'What lights must a bike have at night?', a: ['A white light at the front and a red light at the back, switched on', 'Any colour at either end', 'Only a front light'], why: 'Rule 60. You also need a red rear reflector.' },
      { q: 'Can you ride on the pavement?', a: ['No, you must not', 'Yes, if you go slowly', 'Yes, if you\u2019re under 16'], why: 'Rule 64 says you must not cycle on a pavement. Shared paths that are signed for bikes are different.' },
      { q: 'The traffic light is red, but the road looks clear.', a: ['Stop. You must not cross the stop line on red', 'Go if nothing is coming', 'Get on the pavement and go round'], why: 'Rule 71.' },
      { q: 'You want to turn right. Before you move out, you...', a: ['Look behind, give a clear arm signal, and move out when it\u2019s safe', 'Just turn', 'Ring your bell'], why: 'Look, signal, then move.' },
      { q: 'A lorry ahead is signalling left at a junction.', a: ['Stay back. Never pass on its inside', 'Squeeze past on the left before it turns', 'Ride alongside its back wheel'], why: 'Rule 74. The driver may not see you.' },
      { q: 'You\u2019re on a quiet road approaching a junction. Where do you ride?', a: ['In the centre of your lane', 'Right in the gutter', 'On the white line'], why: 'Rule 72. It stops drivers squeezing past where it\u2019s unsafe.' },
      { q: 'How much longer does it take a car to stop on a wet road?', a: ['At least double the dry distance', 'About the same', 'A few centimetres more'], why: 'Rule 227: tyres have less grip in the wet.' },
      { q: 'Why does that matter to you on a bike?', a: ['A driver behind or pulling out may not stop in time, so be seen and leave room', 'It doesn\u2019t, bikes are different', 'Because cars go faster in rain'], why: 'Lights, bright and reflective clothing, and space.' },
      { q: 'A red circle on a sign mostly means...', a: ['Something you must not do', 'Something you must do', 'Useful information'], why: 'Blue circles mostly give positive instructions; rectangles give directions and information.' },
      { q: 'Your helmet should be...', a: ['The right size and securely fastened', 'Clipped to your handlebars', 'Pushed back so you can see better'], why: 'Rule 59.' }
    ]
  }));

  SS.add('uk-cy-map', SS.quiz({
    title: 'Map and time', intro: 'Your patrol is planning a ride with a 1:25 000 Ordnance Survey map.', take: 5,
    qs: [
      { q: 'How big is each grid square on the ground?', a: ['1 km by 1 km', '100 m by 100 m', '25 km by 25 km'], why: 'On a 1:25 000 map, grid lines are 4 cm apart, which is 1 km.' },
      { q: 'Your string along the route measures 20 cm. How far is it?', a: ['5 km', '20 km', '50 km'], why: '4 cm is 1 km, so 20 cm is 5 km.' },
      { q: 'How do you set the map with landmarks?', a: ['Turn it until the church and junction on the map line up with the real ones', 'Hold it with the writing the right way up', 'Point the map at the sun'], why: 'Then the map matches what you can see.' },
      { q: 'How do you set it with a compass?', a: ['Line the compass up with the north-south grid lines, then turn map and compass together until the needle sits in the arrow', 'Put the compass anywhere and read it', 'Point the needle at the map\u2019s title'], why: 'Now north on the map points north on the ground.' },
      { q: 'The route is 24 km, and your group averages 12 km an hour on the flat. Roughly how long?', a: ['2 hours riding, plus time for hills and breaks', '24 minutes', '12 hours'], why: 'Distance divided by speed, then add extra for climbs, stops and slower riders.' }
    ]
  }));

  SS.add('uk-cy-trail', SS.sort({
    title: 'Good trail manners?', intro: 'Off-road on a Saturday ride. Is each choice good practice, or not?', take: 10,
    bins: [{ id: 'good', label: 'Good practice' }, { id: 'bad', label: 'Not on' }],
    cards: [
      { t: 'Riding along a path with blue arrows', bin: 'good', why: 'Blue arrows mark bridleways, which you can cycle on.' },
      { t: 'Taking a shortcut on a path with yellow arrows', bin: 'bad', why: 'Yellow arrows are footpaths, for walkers.' },
      { t: 'Slowing right down and passing a horse wide and calmly', bin: 'good', why: 'Give way to horse riders and walkers, and give them plenty of room.' },
      { t: 'Calling out early so walkers ahead know you\u2019re coming', bin: 'good', why: 'Warn others in good time.' },
      { t: 'Racing past walkers on a narrow path', bin: 'bad', why: 'Slow down, or get off and walk until the path is wide enough.' },
      { t: 'Leaving the path to ride round the mud, across the field edge', bin: 'bad', why: 'Stay on the path. Riding off it churns up soft ground and plants.' },
      { t: 'Leaving a gate as you found it', bin: 'good', why: 'Farmers leave gates open or shut for a reason.' },
      { t: 'Tucking your old inner tube into a hedge', bin: 'bad', why: 'Take all your litter home.' },
      { t: 'Riding across a soft, boggy hillside in winter', bin: 'bad', why: 'Keep off wet, soft ground where you\u2019ll churn up the surface.' },
      { t: 'Stopping to let sheep move off the track', bin: 'good', why: 'Don\u2019t alarm farm animals.' }
    ]
  }));
})();
