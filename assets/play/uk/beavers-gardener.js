/* Activities for the Beavers Gardener guide (UK, ages 6 to 8). Seasons from Herts and Middlesex Wildlife Trust, plant needs from the RHS. */
(function () {
  "use strict";
  SS.add('uk-bv-gard-seasons', SS.sort({
    title: 'Trees through the year', intro: 'When do you see this? Tap the season.',
    bins: [{ id: 'spring', label: '🌸 Spring' }, { id: 'summer', label: '☀️ Summer' }, { id: 'autumn', label: '🍂 Autumn' }, { id: 'winter', label: '❄️ Winter' }],
    cards: [
      { t: '<span class="pic">🌸</span>Blossom', bin: 'spring', why: 'Many trees flower in spring. The flowers feed insects.' },
      { t: '<span class="pic">🌱</span>New leaves', bin: 'spring', why: 'Leaves grow back in spring.' },
      { t: '<span class="pic">🌳</span>Full of green leaves', bin: 'summer', why: 'In summer the tree is in full leaf.' },
      { t: '<span class="pic">🍂</span>Leaves turn red and yellow', bin: 'autumn', why: 'The green fades and other colours show.' },
      { t: '<span class="pic">🦔</span>Hedgehog in a leaf pile', bin: 'autumn', why: 'Fallen leaves give hedgehogs a place to hibernate.' },
      { t: '<span class="pic">🪵</span>Bare branches', bin: 'winter', why: 'Many trees have dropped their leaves by winter.' },
      { t: '<span class="pic">🐦</span>Birds eat berries', bin: 'winter', why: 'Berries are food for birds in winter.' }
    ]
  }));

  SS.add('uk-bv-gard-needs', SS.sort({
    title: 'What does a plant need?', intro: 'Does a plant need this to grow?',
    bins: [{ id: 'yes', label: '🌱 Plants need it' }, { id: 'no', label: '🚫 Plants don\u2019t need it' }],
    cards: [
      { t: '<span class="pic">☀️</span>Light', bin: 'yes', why: 'Plants use sunlight to make their food.' },
      { t: '<span class="pic">💧</span>Water', bin: 'yes', why: 'Roots take up water from the soil.' },
      { t: '<span class="pic">💨</span>Air', bin: 'yes', why: 'Leaves take a gas called carbon dioxide from the air.' },
      { t: '<span class="pic">🍫</span>Chocolate', bin: 'no', why: 'Plants make their own food. No chocolate needed!' },
      { t: '<span class="pic">📺</span>Television', bin: 'no', why: 'Plants don\u2019t watch TV.' },
      { t: '<span class="pic">🧦</span>Socks', bin: 'no', why: 'Plants don\u2019t wear socks.' }
    ]
  }));

  SS.add('uk-bv-gard-tools', SS.match({
    title: 'Which tool?', intro: 'Tap a tool, then tap its job.', left: 'Tool', right: 'Job',
    pairs: [
      ['<span class="pic">🥄</span>Trowel', 'Dig a small hole', 'A trowel is a small hand spade.'],
      ['<span class="pic">💧</span>Watering can', 'Water the plants', 'Pour gently near the soil.'],
      ['<span class="pic">🧤</span>Gloves', 'Keep hands safe', 'Gloves protect your hands from soil and prickles.'],
      ['<span class="pic">🧹</span>Rake', 'Make the soil flat', 'A rake smooths the soil before you sow seeds.']
    ]
  }));

  SS.add('uk-bv-gard-safe', SS.quiz({
    title: 'Safe in the garden', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">🧼</span>You finish gardening', a: ['Wash my hands', 'Eat a snack straight away'], why: 'Soil can have germs. Wash your hands.' },
      { q: '<span class="pic">🛠️</span>A tool is broken', a: ['Tell a grown-up', 'Use it anyway'], why: 'Broken tools are not safe to use.' },
      { q: '<span class="pic">🫐</span>You see berries on a plant', a: ['Don\u2019t eat them unless a grown-up says they are safe', 'Taste one'], why: 'Some plants can make you ill if you eat them.' },
      { q: '<span class="pic">📦</span>Time to go home', a: ['Put tools back in their place', 'Leave them on the path'], why: 'Tools left out can trip people up.' }
    ]
  }));
})();
