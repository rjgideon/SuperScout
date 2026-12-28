/* Activities for the Beavers Collector guide (UK, ages 6 to 8). Picture first, few words. Leave-it-as-you-find-it from the Countryside Code. */
(function () {
  "use strict";
  SS.add('uk-bv-coll-ideas', SS.sort({
    title: 'Take it or leave it?', intro: 'Can it go in your collection, or should you leave it (and take a photo)?',
    bins: [{ id: 'take', label: '📦 Can collect it' }, { id: 'leave', label: '📷 Leave it, take a photo' }],
    cards: [
      { t: '<span class="pic">⭐</span>Stickers', bin: 'take', why: 'Stickers are great to collect.' },
      { t: '<span class="pic">🖼️</span>Postcards', bin: 'take', why: 'Postcards show places and pictures.' },
      { t: '<span class="pic">🔘</span>Buttons', bin: 'take', why: 'Ask at home for spare buttons.' },
      { t: '<span class="pic">🎟️</span>Old tickets', bin: 'take', why: 'Tickets remind you of trips.' },
      { t: '<span class="pic">🪺</span>A bird\u2019s nest', bin: 'leave', why: 'Don\u2019t disturb wildlife. Look, then leave it.' },
      { t: '<span class="pic">🌸</span>Wild flowers', bin: 'leave', why: 'Leave plants as you find them.' },
      { t: '<span class="pic">🐌</span>A snail', bin: 'leave', why: 'Animals stay in their home. Take a photo instead.' },
      { t: '<span class="pic">🪨</span>Rocks in the countryside', bin: 'leave', why: 'Leave rocks and stones as you find them.' }
    ]
  }));

  SS.add('uk-bv-coll-sort', SS.sort({
    title: 'Sort a button collection', intro: 'Collectors often sort things into groups. Sort these by colour.',
    bins: [{ id: 'red', label: '🔴 Red' }, { id: 'blue', label: '🔵 Blue' }, { id: 'green', label: '🟢 Green' }],
    cards: [
      { t: '<span class="pic">🍎</span>Apple button', bin: 'red', why: 'Red like an apple.' },
      { t: '<span class="pic">🍓</span>Strawberry button', bin: 'red', why: 'Strawberries are red.' },
      { t: '<span class="pic">🐳</span>Whale button', bin: 'blue', why: 'This whale is blue.' },
      { t: '<span class="pic">💧</span>Raindrop button', bin: 'blue', why: 'A blue raindrop.' },
      { t: '<span class="pic">🐸</span>Frog button', bin: 'green', why: 'This frog is green.' },
      { t: '<span class="pic">🍀</span>Clover button', bin: 'green', why: 'Clover leaves are green.' }
    ]
  }));

  SS.add('uk-bv-coll-talk', SS.quiz({
    title: 'Show and tell', intro: 'How do you tell your Colony about your collection?',
    qs: [
      { q: '<span class="pic">🗣️</span>How should you speak?', a: ['Loud and clear', 'In a tiny whisper'], why: 'Everyone wants to hear you.' },
      { q: '<span class="pic">🤲</span>What do you bring?', a: ['A few favourite things', 'Nothing at all'], why: 'Showing a few things helps people understand.' },
      { q: '<span class="pic">❓</span>A friend asks a question', a: ['Answer it if you can', 'Ignore them'], why: 'Questions show they are interested.' },
      { q: '<span class="pic">⭐</span>What could you say?', a: ['Which one is your favourite and why', 'Nothing'], why: 'Your favourite makes a great story.' }
    ]
  }));
})();
