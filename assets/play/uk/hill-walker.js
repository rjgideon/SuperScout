/* Activities for the UK Hill Walker guide. Terrain definitions from Scouts POR 9.12, timing rule (5 km/h plus 1 minute
   per 10 m climbed) from the Scouts hillwalking guidance, emergency steps from the BMC and Ordnance Survey, compass method
   from Ordnance Survey, whistle signal from UKClimbing. */
(function () {
  "use strict";
  SS.add('uk-hw-terrain', SS.sort({
    title: 'Which terrain?', intro: 'Your group is choosing routes. Sort each spot by the Scouts\u2019 terrain rules.', take: 9,
    bins: [{ id: 't0', label: 'Terrain Zero', hint: 'No hillwalking permit needed' }, { id: 't1', label: 'Terrain One', hint: 'Permit needed' }, { id: 't2', label: 'Terrain Two', hint: 'Higher-level permit' }],
    cards: [
      { t: 'A grassy hill path at 350 m, 15 minutes from a village road', bin: 't0', why: 'Below 500 m, within 30 minutes of help, and no steep or rocky ground.' },
      { t: 'A path beside a country road where cars pass', bin: 't0', why: 'Roads and paths beside roads with traffic are Terrain Zero.' },
      { t: 'An open moor at 620 m, with no steep drops', bin: 't1', why: 'Between 500 and 800 m, without ground where a slip could mean a fall.' },
      { t: 'Low ground at 300 m, but two hours\u2019 walk from any road', bin: 't1', why: 'More than 30 minutes but less than three hours from help.' },
      { t: 'A rounded summit at 750 m on a good path', bin: 't1', why: 'Still under 800 m, and no steep or rocky ground.' },
      { t: 'A summit ridge at 900 m', bin: 't2', why: 'Over 800 m is Terrain Two.' },
      { t: 'A rocky edge at 400 m where a slip could mean a fall', bin: 't2', why: 'Steep or rocky ground where a slip could mean a fall makes it Terrain Two, whatever the height.' },
      { t: 'A remote valley four hours from help', bin: 't2', why: 'More than three hours from help is Terrain Two.' },
      { t: 'A wooded trail at 200 m next to a car park', bin: 't0', why: 'Low and close to help.' }
    ]
  }));

  SS.add('uk-hw-grid', SS.quiz({
    title: 'Grid references and timings', intro: 'Questions you\u2019ll answer while filling in a route card.', take: 6,
    qs: [
      { q: 'Which do you read first in a grid reference?', a: ['Eastings, the lines along the bottom: \u201calong the corridor\u201d', 'Northings, the lines up the side', 'Whichever is bigger'], why: 'Along the corridor, then up the stairs.' },
      { q: 'A 4-figure grid reference names\u2026', a: ['A whole 1 km square, by its bottom-left corner', 'An exact spot to 1 metre', 'A whole map sheet'], why: 'Add a third figure to each half for a 6-figure reference, which narrows it to 100 m.' },
      { q: 'Using the Scouts\u2019 rule, how long is 10 km on the flat?', a: ['About 2 hours', 'About 1 hour', 'About 4 hours'], why: '10 km at 5 km an hour is 2 hours.' },
      { q: 'You climb 400 m on a leg. How much time do you add?', a: ['40 minutes', '4 minutes', '4 hours'], why: 'One minute for every 10 metres of climbing.' },
      { q: '14 km with 600 m of climbing. Roughly how long, before stops?', a: ['About 3 hours 48 minutes', 'About 2 hours', 'About 6 hours'], why: '14 km at 5 km an hour is 2 hours 48. 600 m of climbing adds 60 minutes.' },
      { q: 'Who gets a copy of your route card?', a: ['A responsible person who isn\u2019t walking', 'Nobody, it\u2019s private', 'Only the person leading'], why: 'If you\u2019re late, they know where to tell rescuers to look.' },
      { q: 'Why mark an escape route on each leg?', a: ['So you have a quicker, safer way off if the weather or the group isn\u2019t right', 'To make the walk longer', 'In case you get bored'], why: 'Be ready to turn back if conditions turn against you.' }
    ]
  }));

  SS.add('uk-hw-call', SS.sequence({
    title: 'The 999 call', intro: 'A walker in your group has fallen and hurt their ankle badly on a Terrain One hillside. Your leader asks you to make the call while they look after the casualty. Put it in order.',
    steps: [
      { t: 'Make sure nobody else is in danger, and keep the group together', why: 'Don\u2019t add a second casualty.' },
      { t: 'Dial 999 or 112 and ask for the Police', why: 'In the UK hills, the Police call out Mountain Rescue.' },
      { t: 'Ask for Mountain Rescue', why: 'They\u2019re the team that comes onto the hill.' },
      { t: 'Say what\u2019s wrong: a walker with a badly hurt ankle who can\u2019t walk', why: 'They need to know what kind of help to send.' },
      { t: 'Give your location: their texted link, a grid reference, or a description', why: 'A rescue link or grid reference finds you fastest.' },
      { t: 'Give the casualty\u2019s age, the party size and your mobile number', why: 'So they can plan and call you back.' },
      { t: 'Stay where you are, keep warm, and keep the phone on', why: 'Don\u2019t move until Mountain Rescue contacts you. It can take hours.' }
    ]
  }));

  SS.add('uk-hw-hazard', SS.story({
    title: 'The weather turns', intro: 'You\u2019re leading the afternoon leg on a Terrain One walk. Your choices keep the group safe, or don\u2019t.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'morale', label: 'Group spirits', start: 60 }],
    nodes: {
      start: { head: '1:30 pm', text: 'The forecast said showers later. Now the cloud is coming down over the summit ahead, and it\u2019s getting windy.', choices: [
        { t: 'Stop, get everyone into waterproofs and warm layers, and check the escape route on the map', to: 'stream', ok: true, fb: 'Layers on before anyone\u2019s cold, and you know your way off.', set: { safe: 20, morale: 10 } },
        { t: 'Push on fast to beat the weather to the top', to: 'stream', ok: false, fb: 'The tops are colder and windier. Racing into cloud with no plan is how groups get lost.', set: { safe: -20 } }] },
      stream: { head: '2:15 pm', text: 'The path crosses a stream that was ankle-deep on the map notes. After the rain it\u2019s fast and up to your knees.', choices: [
        { t: 'Don\u2019t cross. Follow the bank to the footbridge on the map, or take the escape route', to: 'cold', ok: true, fb: 'Fast water knocks people off their feet. A detour is always better.', set: { safe: 25, morale: -5 } },
        { t: 'Link arms and wade across', to: 'cold', ok: false, fb: 'Knee-deep fast water can sweep you away. Never cross it.', set: { safe: -30 } }] },
      cold: { head: '3:00 pm', text: 'One Scout has gone quiet. They\u2019re shivering hard, slurring a bit, and their hands are pale and cold.', choices: [
        { t: 'Stop in shelter, swap wet layers for dry, wrap them up, warm sweet drink, and tell the leader to call 999', to: 'win', ok: true, fb: 'Those are signs of hypothermia. Shelter, dry, warm, and get help.', set: { safe: 25, morale: 10 } },
        { t: 'Rub their hands hard and tell them to walk faster to warm up', to: 'lose', ok: false, fb: 'Don\u2019t rub their arms or legs. They need shelter, dry clothes and help.', set: { safe: -30 } }] },
      win: { end: true, win: true, headline: 'Everyone off the hill.', text: 'You turned back in time, avoided the stream and spotted the cold early. That\u2019s what leading a leg really means.' },
      lose: { end: true, headline: 'A scary afternoon.', text: 'Hypothermia needs shelter, dry clothes, a warm drink and a 999 call, not more walking. Try again.' }
    }
  }));

  SS.add('uk-hw-kit', SS.sort({
    title: 'Pack for the hill', intro: 'It\u2019s a cool spring day with showers forecast. What do you do with each item?', take: 10,
    bins: [{ id: 'wear', label: 'Wear it' }, { id: 'carry', label: 'Carry it' }, { id: 'leave', label: 'Leave it at home' }],
    cards: [
      { t: 'Walking boots you\u2019ve worn in', bin: 'wear', why: 'Grip and ankle support, already comfortable.' },
      { t: 'A wicking base layer', bin: 'wear', why: 'Moves sweat away from your skin.' },
      { t: 'Waterproof jacket and trousers', bin: 'carry', why: 'On as soon as the rain starts, not when you\u2019re soaked.' },
      { t: 'A hat and gloves', bin: 'carry', why: 'Even in summer. The tops are colder and windier.' },
      { t: 'Map in a waterproof case, and a compass', bin: 'carry', why: 'A paper map never needs charging.' },
      { t: 'Whistle and a head torch, plus a spare', bin: 'carry', why: 'For signalling and for a late finish.' },
      { t: 'Spare food and enough water for the day', bin: 'carry', why: 'You can get dehydrated even in cool weather.' },
      { t: 'First aid kit and any medicine you need', bin: 'carry', why: 'You may be a long way from help.' },
      { t: 'Brand new boots, never worn', bin: 'leave', why: 'Blisters by lunchtime. Wear boots in first.' },
      { t: 'Jeans', bin: 'leave', why: 'They soak up water, get heavy and stay cold.' },
      { t: 'A big speaker for music', bin: 'leave', why: 'Extra weight, and it disturbs wildlife and other walkers.' }
    ]
  }));

  SS.add('uk-hw-bearing', SS.sequence({
    title: 'Take a bearing', intro: 'Mist has come down. You need to walk from a cairn to a stile 600 m away. Put the steps in order.',
    steps: [
      { t: 'Lay the compass edge from the cairn to the stile, travel arrow pointing at the stile', why: 'From where you are, to where you\u2019re going.' },
      { t: 'Turn the dial so its lines match the map\u2019s north-south grid lines, N to the top', why: 'Ignore the needle at this stage.' },
      { t: 'Lift the compass off the map and hold it flat in front of you', why: 'Away from your phone and anything metal.' },
      { t: 'Turn your body until the red needle sits in the orienting arrow', why: '\u201cRed in the shed.\u201d' },
      { t: 'Pick a rock or post along the travel arrow and walk to it', why: 'Walking to targets is more accurate than staring at the compass.' },
      { t: 'At each target, check the compass again and pick the next one', why: 'Keep going until you reach the stile.' }
    ]
  }));

})();
