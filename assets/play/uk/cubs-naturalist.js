/* Activities for the Cubs Naturalist guide (UK, ages 8 to 10½). Picture first. Tree clues from the Woodland Trust, bird clues from the RHS, code from the Countryside Code, feeding from the RSPB, foraging from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-cb-nat-birds', SS.match({
    title: 'Garden bird clues', intro: 'Tap a bird, then tap its best clue.', left: 'Bird', right: 'Clue',
    pairs: [
      ['<span class="pic">🐦</span>Robin', 'Bright red breast, brown back', 'The red breast is easy to spot all year.'],
      ['<span class="pic">🐦</span>Blue tit', 'Blue and white head, yellow front', 'Its back is blue and green.'],
      ['<span class="pic">🐦</span>Great tit', 'Black and white head, yellow front', 'Like a blue tit, but with a black and white head and a longer tail.'],
      ['<span class="pic">🐦</span>Blackbird (male)', 'Jet black, yellow beak', 'Females are dark brown.'],
      ['<span class="pic">🐦</span>Goldfinch', 'Red face, gold wing stripe', 'A bright red face and a golden yellow bar on each wing.']
    ]
  }));

  SS.add('uk-cb-nat-trees', SS.match({
    title: 'Tree clues', intro: 'Tap a tree, then tap its clue.', left: 'Tree', right: 'Clue',
    pairs: [
      ['<span class="pic">🌳</span>Oak', 'Lobed leaves', 'Oak leaves have lobes along their edges.'],
      ['<span class="pic">🌰</span>Horse chestnut', 'Big sticky buds', 'Its leaflets spread out from one point, like fingers.'],
      ['<span class="pic">🍁</span>Sycamore', 'Winged seeds in pairs', 'Each seed has a wing, and they grow in pairs.'],
      ['<span class="pic">🌲</span>Silver birch', 'White peeling bark', 'The bark peels in thin layers and goes dark at the base.'],
      ['<span class="pic">🌿</span>Ash', 'Leaflets in pairs, black buds', 'Ash buds are purple-black and sit opposite each other.']
    ]
  }));

  SS.add('uk-cb-nat-code', SS.sort({
    title: 'The Countryside Code', intro: 'Which part of the code does each card fit?',
    bins: [{ id: 'respect', label: '🤝 Respect everyone' }, { id: 'protect', label: '🌿 Protect the environment' }, { id: 'enjoy', label: '🗺️ Enjoy the outdoors' }],
    cards: [
      { t: '<span class="pic">🚪</span>Leave gates as you found them', bin: 'respect', why: 'Farmers leave gates open or shut for a reason.' },
      { t: '<span class="pic">👋</span>Say hello and share the path', bin: 'respect', why: 'Be friendly to locals, workers and visitors.' },
      { t: '<span class="pic">🪧</span>Follow signs, stay on paths', bin: 'respect', why: 'Signs show where you can go.' },
      { t: '<span class="pic">🗑️</span>Take your litter home', bin: 'protect', why: 'Leave no trace.' },
      { t: '<span class="pic">🐕</span>Keep dogs in sight', bin: 'protect', why: 'Keep dogs under control, and bag and bin their poo.' },
      { t: '<span class="pic">🔥</span>No fires unless allowed', bin: 'protect', why: 'Only use barbecues where signs say you can.' },
      { t: '<span class="pic">🌦️</span>Check the weather first', bin: 'enjoy', why: 'Plan ahead and know what to expect.' },
      { t: '<span class="pic">🧭</span>Plan your route', bin: 'enjoy', why: 'Check your route and local conditions before you go.' }
    ]
  }));

  SS.add('uk-cb-nat-project', SS.quiz({
    title: 'Nature project check', intro: 'Pick the safer or better choice.',
    qs: [
      { q: '<span class="pic">🫐</span>You find berries you think are blackberries', a: ['Ask an adult who is sure before anyone eats them', 'Eat one to check'], why: 'Some wild plants are poisonous. If an adult isn\u2019t sure, leave it.' },
      { q: '<span class="pic">🚗</span>Where to pick wild fruit', a: ['A quiet path, away from traffic', 'Beside a busy road'], why: 'Busy roadside plants can be dirty with pollution.' },
      { q: '<span class="pic">🐈</span>Where to hang a bird feeder', a: ['High up, out of cats\u2019 reach', 'On the ground by a hedge'], why: 'High feeders keep cats away. A couple of metres from bushes lets birds escape hawks.' },
      { q: '<span class="pic">🦔</span>Where to put a hedgehog house', a: ['A quiet, shady spot', 'Next to the busy back door'], why: 'Hedgehogs like a quiet, shady place.' },
      { q: '<span class="pic">🍞</span>Food for birds in spring', a: ['Seed in a proper feeder', 'Dry bread'], why: 'Chicks can choke on hard, dry food like bread.' }
    ]
  }));
})();
