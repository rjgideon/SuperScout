/* Activities for the Cubs Collector guide (UK, ages 8 to 10 and a half). Ideas from the official badge page and the Countryside Code. */
(function () {
  "use strict";
  SS.add('uk-cb-col-fits', SS.sort({
    title: 'Good to collect?', intro: 'Some things make a great collection. Some are best left where they are.',
    bins: [{ id: 'yes', label: '✅ Great to collect' }, { id: 'photo', label: '📷 Take a photo instead' }],
    cards: [
      { t: '<span class="pic">🃏</span>Sports cards', bin: 'yes', why: 'Cards and stickers are a classic collection.' },
      { t: '<span class="pic">📮</span>Postcards', bin: 'yes', why: 'Postcards from trips are easy to keep and label.' },
      { t: '<span class="pic">🔑</span>Keyrings', bin: 'yes', why: 'Keyrings from places you visit make a fun collection.' },
      { t: '<span class="pic">🎖️</span>Activity badges', bin: 'yes', why: 'Badges from camps and events are a great theme.' },
      { t: '<span class="pic">🧲</span>Fridge magnets', bin: 'yes', why: 'Magnets from trips can go on a metal board.' },
      { t: '<span class="pic">🪨</span>Rocks on a hill path', bin: 'photo', why: 'The Countryside Code says leave rocks and stones as you find them.' },
      { t: '<span class="pic">🌸</span>Wild flowers', bin: 'photo', why: 'Leave plants where they grow. A photo lasts longer anyway.' },
      { t: '<span class="pic">🪺</span>A bird\u2019s nest', bin: 'photo', why: 'Never disturb nests or wildlife. Look and take a photo.' }
    ]
  }));

  SS.add('uk-cb-col-display', SS.sequence({
    title: 'Make a great display', intro: 'Put the steps in a good order.',
    steps: [
      { t: '📦 Gather your whole collection', why: 'Start with everything in front of you.' },
      { t: '🗂️ Sort it into groups', why: 'Groups like colour, place or date help people understand it.' },
      { t: '🏷️ Write short labels', why: 'Labels tell people what each thing is.' },
      { t: '📌 Lay it out and fix it in place', why: 'Try the layout before you stick anything down.' },
      { t: '👀 Ask a friend to look and say what they think', why: 'A fresh pair of eyes spots what\u2019s hard to see.' }
    ]
  }));

  SS.add('uk-cb-col-look', SS.quiz({
    title: 'What makes a display good?', intro: 'Pick the better idea.',
    qs: [
      { q: '<span class="pic">🏷️</span>Labels should be…', a: ['Short and easy to read', 'Long and in tiny writing'], why: 'People read short, clear labels.' },
      { q: '<span class="pic">🗂️</span>Things on show are best…', a: ['Sorted into groups', 'Piled up in a heap'], why: 'Groups help people see what goes together.' },
      { q: '<span class="pic">⭐</span>Your favourite item could go…', a: ['Somewhere people see first', 'Hidden at the back'], why: 'Put your best things where people look first.' },
      { q: '<span class="pic">💻</span>Can a display be photos on a tablet?', a: ['Yes, that counts', 'No, it must be on paper'], why: 'The badge page says photos or a computer or tablet are fine.' }
    ]
  }));
})();
