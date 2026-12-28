/* Activities for the Cubs Our World challenge award (UK, ages 8 to 10 and a half). Planning games, picture first. */
(function () {
  "use strict";
  SS.add('uk-cb-owld-areas', SS.sort({
    title: 'Which part does it fit?', intro: 'Each idea helps with one part of Our World. Tap where it fits.',
    bins: [{ id: 'comm', label: '🏘️ My community' }, { id: 'faith', label: '🕯️ Faith and culture' }, { id: 'env', label: '🌳 Environment' }, { id: 'world', label: '🌍 Around the world' }],
    cards: [
      { t: '<span class="pic">🗺️</span>Map the library', bin: 'comm', why: 'A library is a service. It goes on your community map.' },
      { t: '<span class="pic">🥫</span>Food bank collection', bin: 'comm', why: 'A Pack project that helps local people.' },
      { t: '<span class="pic">🛕</span>Visit a place of worship', bin: 'faith', why: 'A way to find out about a faith you don\u2019t know.' },
      { t: '<span class="pic">🤫</span>Quiet reflection', bin: 'faith', why: 'Reflection counts for the worship, reflection or celebration part.' },
      { t: '<span class="pic">🐞</span>Build a bug house', bin: 'env', why: 'An activity about the environment and wildlife.' },
      { t: '<span class="pic">♻️</span>Recycling hunt', bin: 'env', why: 'Finding out what can be recycled helps the environment.' },
      { t: '<span class="pic">🎭</span>Carnival masks', bin: 'world', why: 'Celebrating a festival from another country.' },
      { t: '<span class="pic">🎲</span>A game from abroad', bin: 'world', why: 'Playing a game Cubs play in another country.' }
    ]
  }));

  SS.add('uk-cb-owld-plan', SS.sequence({
    title: 'Plan a Pack project', intro: 'Put the steps for helping your community in order.',
    steps: [
      { t: '🔎 Find something that needs help nearby', why: 'Look at your community map for ideas.' },
      { t: '🗳️ Choose a project together', why: 'Everyone in the Pack gets a say.' },
      { t: '📋 Plan who does what', why: 'A plan makes sure every job gets done.' },
      { t: '🧤 Do the project', why: 'This is the part that helps people.' },
      { t: '💬 Talk: how did it help?', why: 'Think about others, yourself, and what to do next.' }
    ]
  }));

  SS.add('uk-cb-owld-match', SS.match({
    title: 'Match the idea', intro: 'Tap an idea, then tap the part of the award it covers.', left: 'Idea', right: 'Part',
    pairs: [
      ['<span class="pic">🚒</span>Visit the fire station', 'Community map', 'A fire station is a local service you could visit.'],
      ['<span class="pic">🎨</span>Holi colour party', 'A festival', 'The official page gives Holi as an idea.'],
      ['<span class="pic">🤞</span>A time you tried hard', 'Doing your best', 'Every Cub Promise starts with doing your best.'],
      ['<span class="pic">🌱</span>Plant for wildlife', 'Environment', 'Planting helps nature near you.'],
      ['<span class="pic">📜</span>Another country\u2019s Promise', 'Cubs worldwide', 'Learn it when you play their game.']
    ]
  }));
})();
