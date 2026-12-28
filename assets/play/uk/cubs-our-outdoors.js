/* Activities for the Cubs Our Outdoors challenge award (UK, ages 8 to 10 and a half). First aid from the NHS, the Countryside Code from GOV.UK. */
(function () {
  "use strict";
  SS.add('uk-cb-oout-plan', SS.sort({
    title: 'Must do, or pick two?', intro: 'Some camp tasks you must do. Others you choose from. Tap where each one goes.',
    bins: [{ id: 'all', label: '✅ Must do all' }, { id: 'pick', label: '🎯 Pick at least two' }],
    cards: [
      { t: '<span class="pic">🍳</span>Cook with your Six', bin: 'all', why: 'Every Cub cooks a meal with their Six.' },
      { t: '<span class="pic">⛺</span>Pitch and strike your tent', bin: 'all', why: 'This is one of the nine tasks.' },
      { t: '<span class="pic">🩹</span>First aid and a 999 call', bin: 'all', why: 'Everyone learns this one.' },
      { t: '<span class="pic">🛖</span>Shelter for two Cubs', bin: 'all', why: 'Building a shelter is one of the nine.' },
      { t: '<span class="pic">🎋</span>Gadget from canes', bin: 'all', why: 'A pioneering project or gadget is one of the nine.' },
      { t: '<span class="pic">👟</span>Wide game', bin: 'pick', why: 'A wide game is one of the six to choose from.' },
      { t: '<span class="pic">🔥</span>Campfire sing-along', bin: 'pick', why: 'You can choose this one.' },
      { t: '<span class="pic">🌙</span>Sleep in a bivouac', bin: 'pick', why: 'A bivouac is a choice, not a must.' },
      { t: '<span class="pic">🍌</span>Backwoods meal', bin: 'pick', why: 'Backwoods cooking is one of the choices.' }
    ]
  }));

  SS.add('uk-cb-oout-code', SS.sort({
    title: 'The Countryside Code', intro: 'Tap the part of the code each idea belongs to.',
    bins: [{ id: 'resp', label: '🤝 Respect everyone' }, { id: 'prot', label: '🌿 Protect the environment' }, { id: 'enjoy', label: '🥾 Enjoy the outdoors' }],
    cards: [
      { t: '<span class="pic">🚪</span>Leave gates as you find them', bin: 'resp', why: 'Farmers need gates open or shut for a reason.' },
      { t: '<span class="pic">🐑</span>Give animals space', bin: 'resp', why: 'Don\u2019t go near or feed farm animals.' },
      { t: '<span class="pic">🥾</span>Stick to the path', bin: 'resp', why: 'Keep to marked paths.' },
      { t: '<span class="pic">🗑️</span>Take your litter home', bin: 'prot', why: 'All litter and food waste goes home with you.' },
      { t: '<span class="pic">🔥</span>Fires only where allowed', bin: 'prot', why: 'Only light fires where signs allow it.' },
      { t: '<span class="pic">🌸</span>Don\u2019t pick or damage plants', bin: 'prot', why: 'Leave plants and wildlife alone.' },
      { t: '<span class="pic">🗺️</span>Plan your route', bin: 'enjoy', why: 'Plan ahead and check the weather.' },
      { t: '<span class="pic">🧥</span>Bring the right clothes', bin: 'enjoy', why: 'The right clothes and kit keep you safe.' }
    ]
  }));

  SS.add('uk-cb-oout-aid', SS.quiz({
    title: 'Camp first aid', intro: 'Pick the best answer.',
    qs: [
      { q: '<span class="pic">♨️</span>A Cub burns a finger on a hot pan. What first?', a: ['Cool it under cool running water', 'Put butter on it', 'Pop the blister'], why: 'Cool running water for 20 minutes. Never butter or cream.' },
      { q: '<span class="pic">⏱️</span>How long do you cool a burn?', a: ['20 minutes', '1 minute'], why: 'The NHS says 20 minutes.' },
      { q: '<span class="pic">🩸</span>A cut is bleeding. What do you do?', a: ['Press on it with a clean cloth', 'Leave it open'], why: 'Pressing on it helps stop the bleeding.' },
      { q: '<span class="pic">☎️</span>On a 999 call, what do they need to know?', a: ['Where you are', 'Your favourite food'], why: 'They need to know where the emergency is.' },
      { q: '<span class="pic">🩹</span>Who do you tell about any injury?', a: ['A leader, straight away', 'Nobody'], why: 'Leaders need to know so they can help.' }
    ]
  }));
})();
