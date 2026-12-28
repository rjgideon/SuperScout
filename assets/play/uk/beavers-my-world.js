/* Activities for the Beavers My World challenge award (UK, ages 6 to 8). Planning games, picture first. */
(function () {
  "use strict";
  SS.add('uk-bv-wld-help', SS.match({
    title: 'Community helpers', intro: 'Tap a picture, then tap the helper who uses it.', left: 'Picture', right: 'Helper',
    pairs: [
      ['<span class="pic">🚒</span>Fire engine', 'Firefighter', 'Firefighters put out fires and rescue people.'],
      ['<span class="pic">🚓</span>Police car', 'Police officer', 'Police officers help keep people safe.'],
      ['<span class="pic">🛟</span>Lifeboat', 'Lifeboat crew', 'Lifeboat crews rescue people at sea.'],
      ['<span class="pic">🩺</span>Stethoscope', 'Nurse', 'Nurses look after people who are ill or hurt.']
    ]
  }));

  SS.add('uk-bv-wld-sort', SS.sort({
    title: 'Which part does it fit?', intro: 'Sort each idea into the part of the award it fits.',
    bins: [{ id: 'help', label: '🤝 Help your community' }, { id: 'nature', label: '🌱 Natural world' }, { id: 'country', label: '🌍 Another country' }],
    cards: [
      { t: '<span class="pic">🎄</span>Carols at a care home', bin: 'help', why: 'Singing for people nearby helps your community.' },
      { t: '<span class="pic">🌳</span>Fix paths at a nature reserve', bin: 'help', why: 'That helps everyone who visits.' },
      { t: '<span class="pic">🐞</span>Minibeast hunt', bin: 'nature', why: 'Finding minibeasts teaches you about nature.' },
      { t: '<span class="pic">🌻</span>Grow a seed', bin: 'nature', why: 'Growing a plant is a natural world activity.' },
      { t: '<span class="pic">🍃</span>Leaf printing', bin: 'nature', why: 'Leaf prints help you look closely at leaves.' },
      { t: '<span class="pic">🗣️</span>Your Promise in another language', bin: 'country', why: 'That is an activity from another country.' },
      { t: '<span class="pic">🍲</span>Cook a dish from another country', bin: 'country', why: 'Food from another country counts.' }
    ]
  }));

  SS.add('uk-bv-wld-nature', SS.sequence({
    title: 'A minibeast hunt', intro: 'Put the steps in order.',
    steps: [
      { t: '🔍 Look under a log or stone', why: 'Lift it gently, with a leader nearby.' },
      { t: '🐛 Spot a minibeast', why: 'Look closely. How many legs?' },
      { t: '📝 Draw or name it', why: 'A spotter sheet can help.' },
      { t: '🪵 Put the log back gently', why: 'That is its home. Leave it as you found it.' }
    ]
  }));
})();
