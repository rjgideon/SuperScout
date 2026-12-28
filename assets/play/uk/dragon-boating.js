/* Activities for the UK Dragon Boating guide. Facts from the Scouts dragon boating activity page (crew, buddy system,
   swimming, PFDs), the British Dragon Boat Racing Association's boat captain's duties and emergency procedures (capsize
   drill, buddies, commands, numbering, loading) and the RNLI (cold water). Paddling is learned on the water with a
   qualified helm or instructor. */
(function () {
  "use strict";
  SS.add('uk-drag-safe', SS.sort({
    title: 'Safe paddling?', intro: 'Your Troop is going dragon boating. Sort each choice.', take: 8,
    bins: [{ id: 'yes', label: 'Safe', hint: 'Do it' }, { id: 'no', label: 'Not safe', hint: 'Don\u2019t' }],
    cards: [
      { t: 'Wearing a buoyancy aid, fastened correctly, the whole time on the water', bin: 'yes', why: 'Everyone must wear a buoyancy aid or lifejacket.' },
      { t: 'Telling your leader you can\u2019t swim 50 metres yet', bin: 'yes', why: 'Non-swimmers can get extra support, but leaders need to know.' },
      { t: 'Stepping into the middle of the boat, then sitting down', bin: 'yes', why: 'Step in the middle, not on the seat.' },
      { t: 'Bringing warm layers and a change of clothes', bin: 'yes', why: 'UK water averages about 12\u00b0C. Dress for falling in.' },
      { t: 'Stepping onto the seat to get in quickly', bin: 'no', why: 'Step into the middle of the boat, not on the seat.' },
      { t: 'Holding the edge of the boat next to the jetty while it comes in', bin: 'no', why: 'Keep your hands off the edge on the jetty side.' },
      { t: 'Undoing your buoyancy aid because you\u2019re hot', bin: 'no', why: 'Keep it fastened all the time on the water.' },
      { t: 'Ignoring a command because you didn\u2019t hear it properly', bin: 'no', why: 'If you\u2019re not sure, ask. The person in charge decides.' }
    ]
  }));

  SS.add('uk-drag-capsize', SS.sequence({
    title: 'Capsize drill', intro: 'Your dragon boat rolls over. Put the drill in order.',
    steps: [
      { t: 'Go with the roll and come clear of the boat, keeping your nearest paddle', why: 'Fighting the roll can trap or hurt you.' },
      { t: 'Look for your buddy straight away', why: 'Your buddy is the person who sat next to you.' },
      { t: 'Hold on to the boat, but don\u2019t climb on top of it', why: 'The boat floats. Stay with it.' },
      { t: 'Answer the number count when it\u2019s called', why: 'The count checks everyone is there, within about 15 seconds of capsizing.' },
      { t: 'Follow instructions to bail or get back in', why: 'Only swim to shore if you\u2019re told to.' }
    ]
  }));

  SS.add('uk-drag-number', SS.quiz({
    title: 'Number off', intro: 'Numbering off and buddies. Choose the best answer.', take: 5,
    qs: [
      { q: 'Where does numbering off start?', a: ['Front left, then front right, then the next row', 'At the back', 'Wherever you like'], why: 'Left then right, front to back.' },
      { q: 'With a drummer on board, what number are they?', a: ['Number 1', 'The last number', 'They don\u2019t get one'], why: 'The drummer is number 1 and the helm has the last number.' },
      { q: 'Who is your water buddy?', a: ['The person sitting next to you on your bench', 'Your best friend, wherever they sit', 'The helm'], why: 'Buddies are the pair on the same bench.' },
      { q: 'The first pair joins who, to make a group of three?', a: ['The drummer', 'The helm', 'Nobody'], why: 'The first pair joins the drummer, the last pair joins the helm.' },
      { q: 'Does your number change during the session?', a: ['No, it stays the same', 'Yes, every time you stop', 'Only after a race'], why: 'Numbers stay the same, so the count always works.' }
    ]
  }));

  SS.add('uk-drag-cmd', SS.match({
    title: 'Commands', intro: 'Match each command to what the crew does.', left: 'Command', right: 'Crew does', take: 6,
    pairs: [
      ['Are you ready?', 'Say so if you\u2019re NOT ready', 'Silence means ready, so speak up if you aren\u2019t.'],
      ['Attention', 'Get into the paddling position', 'Paddles ready, waiting for go.'],
      ['Go', 'Start paddling', 'Everyone together.'],
      ['Brace the boat', 'Blades flat on the water to steady the boat', 'Used when the boat feels unstable.'],
      ['Stop paddling', 'Paddles flat; the boat drifts slowly', 'A gentle stop.'],
      ['Stop the boat', 'Stop quickly with a backwards stroke', 'A fast stop.']
    ]
  }));

  SS.add('uk-drag-race', SS.story({
    title: 'Race day', intro: 'Your crew is racing 250 metres. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'team', label: 'Teamwork', start: 60 }],
    nodes: {
      start: { head: 'Loading', text: 'Your crew is late to the boat and someone wants to jump in to save time.', choices: [
        { t: 'Load one at a time, stepping into the middle', to: 'ready', ok: true, fb: 'Calm loading keeps the boat steady and everyone dry.', set: { safe: 15, team: 5 } },
        { t: 'Everyone jump in together', to: 'ready', ok: false, fb: 'That\u2019s how boats tip at the jetty. Step in the middle, one at a time.', set: { safe: -20 } }] },
      ready: { head: 'On the start line', text: 'The starter calls \u201cAre you ready?\u201d Your paddle has slipped and you\u2019re not in position.', choices: [
        { t: 'Shout that you\u2019re not ready', to: 'go', ok: true, fb: '\u201cAre you ready?\u201d is answered only if you\u2019re not. Speaking up is right.', set: { safe: 5, team: 15 } },
        { t: 'Say nothing and hope', to: 'go', ok: false, fb: 'Silence means ready. Your crew starts without you in position.', set: { team: -15 } }] },
      go: { head: 'Halfway', text: 'You\u2019re tired and out of time with the drum. The boat is rocking.', choices: [
        { t: 'Watch the paddlers in front and get back in time with the drum', to: 'end', ok: true, fb: 'A crew in time is faster and steadier than one strong paddler.', set: { team: 15 } },
        { t: 'Paddle harder and faster on your own', to: 'end', ok: false, fb: 'Out of time makes the boat rock and slows everyone.', set: { team: -15 } }] },
      end: { head: 'Finish', text: 'Over the line! The helm calls \u201cStop the boat\u201d.', choices: [
        { t: 'Do a quick backwards stroke with everyone', to: 'win', ok: true, fb: 'Stopping together is safer near the finish and other boats.', set: { safe: 15, team: 5 } },
        { t: 'Celebrate and stop paddling whenever', to: 'win', ok: false, fb: 'The finish area is busy. Follow the command with your crew.', set: { safe: -15 } }] },
      win: { end: true, win: true, headline: 'Race done, crew together.', text: 'You loaded safely, spoke up when you weren\u2019t ready, kept time and stopped on command. Talk it through with your leader.' }
    }
  }));
})();
