/* Activities for the Cubs Our Adventure challenge award (UK, ages 8 to 10 and a half). Ideas from the official page; kit from the Scouts kit list advice. */
(function () {
  "use strict";
  SS.add('uk-cb-oadv-which', SS.sort({
    title: 'Adventurous or outdoor?', intro: 'The award has two lists. Tap the list each idea comes from.',
    bins: [{ id: 'adv', label: '🧗 Adventurous activity' }, { id: 'out', label: '🌳 Other outdoor activity' }],
    cards: [
      { t: '<span class="pic">🧗</span>Bouldering', bin: 'adv', why: 'Bouldering is on the adventurous list.' },
      { t: '<span class="pic">🕳️</span>Caving', bin: 'adv', why: 'Caving is on the adventurous list.' },
      { t: '<span class="pic">🤺</span>Fencing', bin: 'adv', why: 'Fencing is on the adventurous list.' },
      { t: '<span class="pic">📦</span>Crate stacking', bin: 'adv', why: 'Crate stacking is on the adventurous list.' },
      { t: '<span class="pic">🪁</span>Fly a kite you made', bin: 'out', why: 'This is one of the other outdoor activities.' },
      { t: '<span class="pic">🐾</span>Tracking', bin: 'out', why: 'Tracking is on the outdoor list.' },
      { t: '<span class="pic">🛶</span>Make a mini raft', bin: 'out', why: 'A mini raft is on the outdoor list. A real raft trip is adventurous.' },
      { t: '<span class="pic">🎈</span>Hot air balloon', bin: 'out', why: 'Making and flying one is on the outdoor list.' }
    ]
  }));

  SS.add('uk-cb-oadv-bag', SS.sort({
    title: 'Pack for a hike', intro: 'Tap Pack it or Leave it for each thing.',
    bins: [{ id: 'yes', label: '🎒 Pack it' }, { id: 'no', label: '🏠 Leave it' }],
    cards: [
      { t: '<span class="pic">🧥</span>Waterproof jacket', bin: 'yes', why: 'Waterproofs keep you dry if it rains.' },
      { t: '<span class="pic">🧶</span>Spare jumper', bin: 'yes', why: 'Keep one in your day bag in case you get cold.' },
      { t: '<span class="pic">🚰</span>Drinks bottle', bin: 'yes', why: 'Walking makes you thirsty.' },
      { t: '<span class="pic">🍎</span>Snacks', bin: 'yes', why: 'Snacks give you energy on the way.' },
      { t: '<span class="pic">👖</span>Jeans', bin: 'no', why: 'Jeans get heavy and cold when wet. Wear trousers or leggings.' },
      { t: '<span class="pic">🧳</span>A suitcase', bin: 'no', why: 'A rucksack is much easier to carry.' },
      { t: '<span class="pic">🧢</span>Sun hat on a hot day', bin: 'yes', why: 'A sun hat and sun cream protect you.' }
    ]
  }));

  SS.add('uk-cb-oadv-ready', SS.sequence({
    title: 'Get ready', intro: 'Put the steps for getting ready in order.',
    steps: [
      { t: '❓ Find out what you\u2019re doing', why: 'A hike and a water game need different kit.' },
      { t: '📝 Read the kit list', why: 'Your leaders will tell you what to bring.' },
      { t: '🎒 Pack your own bag', why: 'Then you know where everything is.' },
      { t: '✔️ Tick things off the list', why: 'Checking means nothing gets left behind.' },
      { t: '👟 Put on the right clothes and shoes', why: 'Dress for the weather and the activity.' }
    ]
  }));
})();
