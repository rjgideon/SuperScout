/* Activities for the Beavers Explore guide (UK, ages 6 to 8). Outdoor rules from the Countryside Code (GOV.UK). */
(function () {
  "use strict";
  SS.add('uk-bv-expl-pack', SS.sort({
    title: 'Pack for exploring', intro: 'Tap what to take and what to leave at home.',
    bins: [{ id: 'take', label: '🎒 Take it' }, { id: 'leave', label: '🏠 Leave it' }],
    cards: [
      { t: '<span class="pic">🧥</span>Waterproof coat', bin: 'take', why: 'The weather can change.' },
      { t: '<span class="pic">💧</span>Water bottle', bin: 'take', why: 'Exploring is thirsty work.' },
      { t: '<span class="pic">📝</span>Your spotting list', bin: 'take', why: 'So you can tick off what you find.' },
      { t: '<span class="pic">🥾</span>Comfy shoes', bin: 'take', why: 'You\u2019ll be walking.' },
      { t: '<span class="pic">📺</span>Television', bin: 'leave', why: 'Far too big. You\u2019re there to look around.' },
      { t: '<span class="pic">🧸</span>Big teddy', bin: 'leave', why: 'It could get lost or muddy.' }
    ]
  }));

  SS.add('uk-bv-expl-where', SS.sort({
    title: 'Where might you find it?', intro: 'Tap where you\u2019d most likely find each thing.',
    bins: [{ id: 'sea', label: '🌊 Seashore' }, { id: 'wood', label: '🌳 Woodland' }, { id: 'town', label: '🏙️ Town' }],
    cards: [
      { t: '<span class="pic">🐚</span>Shells', bin: 'sea', why: 'Shells wash up on the shore.' },
      { t: '<span class="pic">🦀</span>Crab', bin: 'sea', why: 'Crabs hide in rock pools.' },
      { t: '<span class="pic">🍄</span>Mushroom', bin: 'wood', why: 'Mushrooms grow on the woodland floor. Look, don\u2019t touch or eat.' },
      { t: '<span class="pic">🍂</span>Fallen leaves', bin: 'wood', why: 'Trees drop leaves, especially in autumn.' },
      { t: '<span class="pic">🚌</span>Bus stop', bin: 'town', why: 'Buses run through towns.' },
      { t: '<span class="pic">🗿</span>Statue', bin: 'town', why: 'Many towns have statues in squares and parks.' },
      { t: '<span class="pic">🦉</span>Owl', bin: 'wood', why: 'Many owls live in woods.' }
    ]
  }));

  SS.add('uk-bv-expl-code', SS.quiz({
    title: 'Explore kindly', intro: 'What should you do?', note: 'Respect everyone, protect nature, stay with your group.',
    qs: [
      { q: '<span class="pic">🚪</span>You go through a closed gate', a: ['Close it behind you', 'Leave it open'], why: 'Leave gates as you find them.' },
      { q: '<span class="pic">🍫</span>You finish your snack', a: ['Take the wrapper home', 'Drop it on the ground'], why: 'Take all your rubbish home.' },
      { q: '<span class="pic">🐑</span>You see sheep in a field', a: ['Give them space', 'Feed them your crisps'], why: 'Feeding farm animals can harm them.' },
      { q: '<span class="pic">🌸</span>You see pretty flowers', a: ['Look and leave them', 'Pick them all'], why: 'Don\u2019t damage plants and wildlife.' }
    ]
  }));
})();
