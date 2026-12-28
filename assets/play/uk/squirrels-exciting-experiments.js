/* Activities for the Squirrels Exciting Experiments guide (UK, ages 4 to 6). Plants from the RHS. */
(function () {
  "use strict";
  SS.add('uk-sq-exp-senses', SS.match({
    title: 'Your five senses', intro: 'Tap a picture, then tap the part of you that senses it.', left: 'Thing', right: 'Sense with',
    pairs: [
      ['<span class="pic">🌈</span>A rainbow', 'Eyes', 'You see colours with your eyes.'],
      ['<span class="pic">🔔</span>A bell ringing', 'Ears', 'You hear sounds with your ears.'],
      ['<span class="pic">🌹</span>A flower smell', 'Nose', 'You smell with your nose.'],
      ['<span class="pic">🍋</span>A sour lemon', 'Tongue', 'You taste with your tongue.'],
      ['<span class="pic">🧸</span>A soft teddy', 'Fingers', 'You feel soft and hard with your skin.']
    ]
  }));

  SS.add('uk-sq-exp-steps', SS.sequence({
    title: 'Be a scientist', intro: 'Put the steps in order.',
    steps: [
      { t: '❓ Ask a question', why: 'Like "Will it float?"' },
      { t: '🤔 Guess what will happen', why: 'Scientists make a guess first.' },
      { t: '🧪 Test it', why: 'Try it and see.' },
      { t: '👀 Look at what happened', why: 'Was your guess right?' },
      { t: '🗣️ Tell a friend', why: 'Scientists share what they find out.' }
    ]
  }));

  SS.add('uk-sq-exp-plant', SS.quiz({
    title: 'Grow a plant', intro: 'What does a plant need?',
    qs: [
      { q: '<span class="pic">☀️</span>Does a plant need light?', a: ['Yes', 'No'], why: 'Plants use light to make their food.' },
      { q: '<span class="pic">💧</span>Does a plant need water?', a: ['Yes', 'No'], why: 'Plants drink water up from the soil.' },
      { q: '<span class="pic">📦</span>A plant kept in a dark box', a: ['Grows pale and weak', 'Grows big and green'], why: 'Without enough light, plants grow pale and thin.' },
      { q: '<span class="pic">🌱</span>Where do the roots go?', a: ['Down into the soil', 'Up into the sky'], why: 'Roots grow down and take up water.' }
    ]
  }));
})();
