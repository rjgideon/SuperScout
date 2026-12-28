/* Activities for the Cubs Entertainer guide (UK, ages 8 to 10 and a half). Performing tips, homemade instruments and story order. */
(function () {
  "use strict";
  SS.add('uk-cb-ent-stage', SS.quiz({
    title: 'Ready to perform?', intro: 'Pick the better idea.',
    qs: [
      { q: '<span class="pic">🎤</span>The back row can\u2019t hear you.', a: ['Speak up and slow down', 'Talk faster'], why: 'Loud and clear beats fast.' },
      { q: '<span class="pic">🎭</span>Where should you face?', a: ['The audience', 'The back wall'], why: 'Facing the audience helps them see and hear you.' },
      { q: '<span class="pic">🦋</span>You feel nervous.', a: ['Take a slow breath and start', 'Run off stage'], why: 'Nerves are normal. A slow breath helps.' },
      { q: '<span class="pic">🔁</span>Before the show you should…', a: ['Practise lots', 'Make it up on the night'], why: 'Practice makes you more confident.' }
    ]
  }));

  SS.add('uk-cb-ent-need', SS.match({
    title: 'What do you need?', intro: 'Match each act to something it needs.', left: 'Act', right: 'You need',
    pairs: [
      ['<span class="pic">🔦</span>Shadow show', 'A torch and a sheet', 'Shadows need a light behind the puppets and a screen.'],
      ['<span class="pic">🎩</span>Magic tricks', 'Lots of practice', 'Smooth tricks take practice.'],
      ['<span class="pic">💃</span>A dance', 'Music with a beat', 'Count the beats to fit your moves.'],
      ['<span class="pic">🎬</span>A video story', 'A plan of who says what', 'A plan makes filming quicker.'],
      ['<span class="pic">🤫</span>A mime', 'Big actions, no words', 'A mime tells the story with actions.']
    ]
  }));

  SS.add('uk-cb-ent-band', SS.sort({
    title: 'Homemade band', intro: 'How do you play each homemade instrument?',
    bins: [{ id: 'shake', label: '🔔 Shake it' }, { id: 'hit', label: '🥁 Tap or hit it' }, { id: 'scrape', label: '〰️ Scrape it' }],
    cards: [
      { t: '<span class="pic">🍚</span>Rice in a sealed pot', bin: 'shake', why: 'The rice rattles when you shake it.' },
      { t: '<span class="pic">🍝</span>Dried pasta in a bottle', bin: 'shake', why: 'Pasta makes a louder rattle.' },
      { t: '<span class="pic">🪣</span>An upturned tub', bin: 'hit', why: 'Tap it like a drum.' },
      { t: '<span class="pic">📦</span>A cardboard box', bin: 'hit', why: 'A box makes a deep drum sound.' },
      { t: '<span class="pic">🥄</span>Two spoons', bin: 'hit', why: 'Tap them together for a click.' },
      { t: '<span class="pic">🧽</span>A ridged bottle and a stick', bin: 'scrape', why: 'Run the stick along the ridges.' }
    ]
  }));

  SS.add('uk-cb-ent-story', SS.sequence({
    title: 'Build a story', intro: 'Put the parts of a story in order.',
    steps: [
      { t: '🏕️ Who is in it, and where', why: 'Start by setting the scene.' },
      { t: '⚡ Something goes wrong', why: 'A problem makes people want to listen.' },
      { t: '🧭 The characters try to fix it', why: 'This is the exciting middle.' },
      { t: '🎉 How it ends', why: 'A good ending ties it all up.' }
    ]
  }));
})();
