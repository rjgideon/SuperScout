/* Activities for the Beavers International guide (UK, ages 6 to 8). Flags described in words from each country's own official pages. */
(function () {
  "use strict";
  SS.add('uk-bv-int-hello', SS.match({
    title: 'Say hello', intro: 'Tap a hello, then tap its language.', left: 'Hello', right: 'Language',
    pairs: [
      ['<span class="pic">👋</span>Bonjour', 'French', 'Bonjour is hello in French.'],
      ['<span class="pic">👋</span>Hola', 'Spanish', 'Hola is hello in Spanish.'],
      ['<span class="pic">👋</span>Shwmae', 'Welsh', 'Shwmae is a friendly Welsh hello.'],
      ['<span class="pic">👋</span>Konnichiwa', 'Japanese', 'Konnichiwa is hello in Japanese.'],
      ['<span class="pic">👋</span>Namaste', 'Hindi', 'Namaste is hello in Hindi.']
    ]
  }));

  SS.add('uk-bv-int-bye', SS.quiz({
    title: 'Say goodbye', intro: 'Which word means goodbye?',
    qs: [
      { q: '<span class="pic">🥖</span>In French', a: ['Au revoir', 'Bonjour'], why: 'Au revoir is goodbye. Bonjour is hello.' },
      { q: '<span class="pic">🌮</span>In Spanish', a: ['Adiós', 'Hola'], why: 'Adiós is goodbye. Hola is hello.' },
      { q: '<span class="pic">🐉</span>In Welsh', a: ['Hwyl fawr', 'Shwmae'], why: 'Hwyl fawr is goodbye. Shwmae is hello.' },
      { q: '<span class="pic">🍣</span>In Japanese', a: ['Sayōnara', 'Konnichiwa'], why: 'Sayōnara is goodbye. Konnichiwa is hello.' }
    ]
  }));

  SS.add('uk-bv-int-flags', SS.quiz({
    title: 'Whose flag?', intro: 'Read the clue. Which country is it?',
    qs: [
      { q: '<span class="pic">🍁</span>A red maple leaf on white', a: ['Canada', 'Japan', 'Wales'], why: 'Canada\u2019s flag has a red maple leaf with 11 points.' },
      { q: '<span class="pic">🔴</span>A red circle on white', a: ['Japan', 'India', 'Canada'], why: 'Japan\u2019s flag shows the rising sun.' },
      { q: '<span class="pic">🐉</span>A red dragon on white and green', a: ['Wales', 'Canada', 'India'], why: 'The red dragon is on the flag of Wales.' },
      { q: '<span class="pic">🛞</span>Saffron, white and green stripes with a blue wheel', a: ['India', 'Wales', 'Japan'], why: 'India\u2019s wheel has 24 spokes.' }
    ]
  }));

  SS.add('uk-bv-int-beavers', SS.quiz({
    title: 'Young Scouts abroad', intro: 'What do you know about young Scouts in other countries?',
    qs: [
      { q: '<span class="pic">🌍</span>In how many countries and territories are there Scouts?', a: ['216', '12'], why: 'Scouting happens in 216 countries and territories.' },
      { q: '<span class="pic">🍁</span>In Canada, the youngest Scouts are called…', a: ['Beaver Scouts', 'Penguins'], why: 'Canada has Beaver Scouts aged 5 to 7.' },
      { q: '<span class="pic">🤝</span>Canadian Beavers\u2019 motto is…', a: ['Sharing, Sharing, Sharing', 'Faster, Faster, Faster'], why: 'Their motto is about sharing.' },
      { q: '<span class="pic">🦘</span>In Australia, the youngest Scouts are…', a: ['Joey Scouts', 'Koala Scouts'], why: 'A joey is a baby kangaroo.' }
    ]
  }));
})();
