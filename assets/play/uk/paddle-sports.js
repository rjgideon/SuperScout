/* Activities for the UK Paddle Sports guide (stages 1 to 3). Knowledge and safety only: strokes, launching, capsize
   drills and rescues are learned on the water with a qualified instructor. Facts from Paddle UK (introduction to paddling,
   buoyancy aid checks, beginner awards), Canal and River Trust (canoe and kayak kit), Paddle Scotland (safety advice) and
   the RNLI (kayaking safety, respect the water). */
(function () {
  "use strict";
  SS.add('uk-ps-craft', SS.match({
    title: 'Which craft is which?', intro: 'Match each paddle craft to how it\u2019s paddled.', left: 'Craft', right: 'How you paddle it', take: 4,
    pairs: [
      ['Open canoe', 'Kneel or sit inside, with a single-bladed paddle', 'Canoes are traditionally open boats, paddled with one blade.'],
      ['Kayak', 'Sit in a cockpit with your legs out in front, using a double-bladed paddle', 'A kayak paddle has a blade at each end of a long shaft.'],
      ['Sit-on-top kayak', 'Sit on top, legs out in front, with a double-bladed paddle', 'Sit-on-tops have become very popular, and you sit on the boat, not in it.'],
      ['Stand-up paddleboard', 'Stand on the board with a single-bladed paddle', 'SUP is one of the fastest-growing kinds of paddling.']
    ]
  }));

  SS.add('uk-ps-where', SS.sort({
    title: 'Good day to paddle?', intro: 'Your patrol is planning a paddling trip. For each plan, decide.', take: 8,
    bins: [{ id: 'go', label: 'A safer plan', hint: 'Fits beginners' }, { id: 'stop', label: 'Rethink it', hint: 'Something\u2019s wrong' }],
    cards: [
      { t: 'A session at a paddling club with a qualified instructor', bin: 'go', why: 'Clubs and centres can teach you the basics with proper safety cover.' },
      { t: 'Telling someone on land where you\u2019re going and when you\u2019ll be back', bin: 'go', why: 'If you\u2019re late, someone knows to raise the alarm.' },
      { t: 'Checking the weather forecast the night before and again in the morning', bin: 'go', why: 'Forecasts change. Be ready to change plans or cancel.' },
      { t: 'Keeping a phone in a waterproof pouch on you, not in the boat', bin: 'go', why: 'If you\u2019re separated from your boat, your phone needs to be with you.' },
      { t: 'Paddling a river the morning after heavy rain', bin: 'stop', why: 'Rain can make rivers flow much faster and more powerfully.' },
      { t: 'A breezy day with the wind blowing away from the shore', bin: 'stop', why: 'Wind blowing off the shore can push you out where it\u2019s hard to get back.' },
      { t: 'Leaving buoyancy aids in the van because everyone can swim', bin: 'stop', why: 'Wear a buoyancy aid, however well you swim.' },
      { t: 'Heading out with a thunderstorm in the forecast', bin: 'stop', why: 'Paddle Scotland strongly advises against paddling in a thunderstorm.' }
    ]
  }));

  SS.add('uk-ps-dress', SS.sequence({
    title: 'Buoyancy aid on', intro: 'Put the steps for fitting and checking a buoyancy aid in order.',
    steps: [
      { t: 'Check it for rips, broken foam, sticky zips, cracked clips and frayed straps', why: 'If anything is damaged, don\u2019t use it. Get another one.' },
      { t: 'Loosen all the straps, zips and buckles', why: 'It\u2019s much easier to put on, and to fit properly, from loose.' },
      { t: 'Put it on and do up the zip or buckles', why: 'Make sure it\u2019s the right way round, with the front at the front.' },
      { t: 'Tighten the straps from the waist upward', why: 'Starting at the waist stops it riding up later.' },
      { t: 'Tuck in any loose strap ends', why: 'Loose ends can catch on things.' },
      { t: 'Sit down and check it doesn\u2019t ride up', why: 'If it rides up when you sit, it\u2019ll ride up in the water. Tighten it again or try another size.' }
    ]
  }));

  SS.add('uk-ps-order', SS.quiz({
    title: 'On the water', intro: 'Your first proper paddling session. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'Who teaches you the paddling strokes?', a: ['A qualified instructor or coach at the session', 'A video, then you try it alone', 'Whoever has paddled before'], why: 'Strokes, launching and capsize drills are learned on the water with a qualified instructor.' },
      { q: 'You\u2019re getting into the boat from the bank. What helps most?', a: ['Keep low, keep your weight in the middle and hold on', 'Step in quickly while standing up', 'Jump in so the boat moves off'], why: 'Getting in and out is when many people fall in. Low and steady works best.' },
      { q: 'You\u2019re heading for another boat. When should you start stopping?', a: ['Early, so you have room', 'At the last moment', 'You don\u2019t need to: boats bounce'], why: 'Stopping takes time. Practise stopping early.' },
      { q: 'Where should you look while you paddle?', a: ['Ahead, where you want to go', 'At your paddle blade', 'At your feet'], why: 'Looking ahead helps you go straight and spot hazards.' },
      { q: 'The water is UK-cold, even in summer. What does that mean for what you wear?', a: ['Dress for falling in: warm layers and a change of clothes for afterwards', 'Shorts and T-shirt, because you won\u2019t fall in', 'Nothing special, as long as it\u2019s sunny'], why: 'UK and Irish waters average about 12\u00b0C, and cold water shock can start below 15\u00b0C.' }
    ]
  }));

  SS.add('uk-ps-capsize', SS.sequence({
    title: 'Capsize!', intro: 'You\u2019re in a practice session on a lake and your kayak tips over. Put your actions in order.',
    steps: [
      { t: 'If the cold makes you gasp, lean back and float until your breathing settles', why: 'Cold water shock makes you gasp. Floating first stops you breathing in water.' },
      { t: 'Hold on to your boat and paddle', why: 'Staying with your boat makes you easier to see, and stops kit drifting away.' },
      { t: 'Listen for your instructor and do what they say', why: 'They\u2019ve practised this many times and will tell you how to get to shore.' },
      { t: 'Swim to the shore, taking your boat if you\u2019re told to', why: 'Getting out of the cold water is the next priority.' },
      { t: 'Empty the boat of water with your instructor', why: 'A boat full of water is very heavy. Do it together the way you\u2019ve been shown.' },
      { t: 'Put on dry, warm clothes', why: 'That\u2019s why you brought a full change of clothes.' }
    ]
  }));

  SS.add('uk-ps-day', SS.story({
    title: 'A day on the lake', intro: 'Your Troop is at a Scout activity centre for a paddling day. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'fun', label: 'Fun', start: 60 }],
    nodes: {
      start: { head: 'Getting ready', text: 'It\u2019s sunny, so a friend wants to paddle in shorts with nothing else packed. What do you say?', choices: [
        { t: '\u201cBring warm layers and a full change of clothes. The water\u2019s still cold.\u201d', to: 'ba', ok: true, fb: 'UK water is cold even in summer. Dress for falling in.', set: { safe: 15 } },
        { t: '\u201cFair enough, it\u2019s hot.\u201d', to: 'ba', ok: false, fb: 'If they capsize, they\u2019ll be cold and wet for the rest of the day. Bring layers and a change.', set: { safe: -15 } }] },
      ba: { head: 'Buoyancy aids', text: 'The instructor hands out buoyancy aids. Yours feels loose when you sit down.', choices: [
        { t: 'Tighten the straps from the waist up, and ask the instructor to check it', to: 'out', ok: true, fb: 'A buoyancy aid that rides up won\u2019t hold you up properly.', set: { safe: 15 } },
        { t: 'Leave it, it\u2019s more comfortable loose', to: 'out', ok: false, fb: 'Loose is dangerous. Tighten it, and swap it if it still rides up.', set: { safe: -20 } }] },
      out: { head: 'On the water', text: 'You\u2019re paddling well. Someone suggests racing out past the marker buoys, where the instructor said not to go.', choices: [
        { t: 'Stay inside the area the instructor set', to: 'tip', ok: true, fb: 'The instructor set that area so they can reach you quickly.', set: { safe: 15, fun: 5 } },
        { t: 'Go for it, it\u2019s only a bit further', to: 'tip', ok: false, fb: 'Outside the area, help takes longer to reach you. Stay where you\u2019ve been told.', set: { safe: -20, fun: 5 } }] },
      tip: { head: 'Splash', text: 'A friend capsizes near you and comes up gasping. What do you do?', choices: [
        { t: 'Call the instructor, tell your friend to lean back and float, and keep their paddle from drifting', to: 'win', ok: true, fb: 'Raise the alarm, help them stay calm, and leave the rescue to the instructor unless they ask you to help.', set: { safe: 20 } },
        { t: 'Jump in to help them', to: 'win', ok: false, fb: 'Now there are two people in the water. Call the instructor and talk your friend through floating.', set: { safe: -25 } }] },
      win: { end: true, win: true, headline: 'A great day, and everyone home dry (in the end).', text: 'You dressed for the water, fitted your buoyancy aid, stayed where the instructor could reach you and raised the alarm when a friend capsized. Talk it through with your leader.' }
    }
  }));
})();
