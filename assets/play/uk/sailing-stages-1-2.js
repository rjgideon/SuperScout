/* Activities for the Sailing staged badge, stages 1 and 2 (UK, written for ages 4 to 10). Picture first. Sources: RYA, Irish Sailing glossary, RNLI. */
(function () {
  "use strict";
  SS.add('uk-st-sail-boats', SS.match({
    title: 'Sailing boats', intro: 'Tap a boat, then tap what it is.', left: 'Boat', right: 'What it is',
    pairs: [
      ['<span class="pic">⛵</span>Dinghy', 'A small boat to learn in', 'Learning in a dinghy is a great way to start.'],
      ['<span class="pic">1️⃣</span>Single-hander', 'A dinghy for one person', 'One sailor does every job.'],
      ['<span class="pic">⚓</span>Keelboat or yacht', 'A bigger boat with a crew', 'Bigger boats are sailed by several people.'],
      ['<span class="pic">🌬️</span>Windsurf board', 'A board with a sail', 'You stand on the board and hold the sail.']
    ]
  }));

  SS.add('uk-st-sail-parts', SS.match({
    title: 'Parts of the boat', intro: 'Tap a word, then tap what it means.', left: 'Word', right: 'What it means',
    pairs: [
      ['<span class="pic">⬆️</span>Bow', 'The front', 'The bow is the front of the boat.'],
      ['<span class="pic">⬇️</span>Stern', 'The back', 'The stern is the back of the boat.'],
      ['<span class="pic">⬅️</span>Port', 'Left, facing the front', 'Port is the left side when you face forward.'],
      ['<span class="pic">➡️</span>Starboard', 'Right, facing the front', 'Starboard is the right side when you face forward.'],
      ['<span class="pic">🕹️</span>Tiller', 'The stick you steer with', 'The tiller moves the rudder, and the rudder steers.']
    ]
  }));

  SS.add('uk-st-sail-dress', SS.sequence({
    title: 'Put on a buoyancy aid', intro: 'Put the steps in order.',
    steps: [
      { t: '📏 Pick the right size', why: 'Your instructor helps you choose one that fits you now.' },
      { t: '🦺 Put it on', why: 'Arms through, like a jacket.' },
      { t: '🔒 Do up every zip and buckle', why: 'Undone, it can ride up in the water.' },
      { t: '🎚️ Pull the straps snug', why: 'Snug, but you can still breathe and move.' },
      { t: '✅ Grown-up does the lift test', why: 'Lifted by the shoulders, it shouldn\u2019t slide up.' }
    ]
  }));

  SS.add('uk-st-sail-capsize', SS.quiz({
    title: 'Capsize!', intro: 'The boat tips over. What do you do?',
    qs: [
      { q: '<span class="pic">🌊</span>You\u2019re in the water', a: ['Stay calm and float', 'Swim off fast'], why: 'Float on your back first. The shock passes in less than a minute.' },
      { q: '<span class="pic">🦺</span>What helps you float?', a: ['My buoyancy aid', 'My hat'], why: 'That\u2019s why it must always be done up.' },
      { q: '<span class="pic">📣</span>Who tells you what to do?', a: ['My instructor', 'Nobody'], why: 'Do what your instructor taught you.' },
      { q: '<span class="pic">⛵</span>When do you practise?', a: ['With my instructor, in calm water', 'On my own'], why: 'Never practise without your instructor.' }
    ]
  }));
})();
