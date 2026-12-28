/* Activities for the Cubs Local Knowledge guide (UK, ages 8 to 10½). Coat of arms parts from the Heraldry Society; map colours from OS. */
(function () {
  "use strict";
  SS.add('uk-cb-local-arms', SS.quiz({
    title: 'Coat of arms detective', intro: 'Test what you know about coats of arms.',
    qs: [
      { q: '<span class="pic">🛡️</span>Which part matters most?', a: ['The shield', 'The motto', 'The colours of the frame'], why: 'The Heraldry Society says the shield is the essential part.' },
      { q: '<span class="pic">📜</span>What is a motto?', a: ['A short saying that goes with the arms', 'A kind of animal', 'The name of the artist'], why: 'A motto is words, not a picture.' },
      { q: '<span class="pic">🔎</span>Where might you spot your town\u2019s arms?', a: ['On signs and council buildings', 'Only inside a castle', 'Nowhere, they\u2019re secret'], why: 'The badge asks you to find as many places as you can where it\u2019s shown. Signs and buildings are a good start.' },
      { q: '<span class="pic">❓</span>How do you find what it means?', a: ['Ask the council, library or museum', 'Make it up'], why: 'Real answers come from people who know the history.' }
    ]
  }));

  SS.add('uk-cb-local-ask', SS.sort({
    title: 'Good interview questions', intro: 'You\u2019re talking to someone who has lived here a long time. Which questions help?',
    bins: [{ id: 'good', label: '✅ Great question' }, { id: 'no', label: '🚫 Not a good one' }],
    cards: [
      { t: '<span class="pic">⚽</span>What games did you play?', bin: 'good', why: 'Easy to answer, and fun to hear about.' },
      { t: '<span class="pic">🏪</span>What shops were here then?', bin: 'good', why: 'That shows how the area has changed.' },
      { t: '<span class="pic">🚌</span>How did you get to school?', bin: 'good', why: 'A great way to hear about transport long ago.' },
      { t: '<span class="pic">🏗️</span>What\u2019s the biggest change?', bin: 'good', why: 'This one gets the best stories.' },
      { t: '<span class="pic">🏠</span>What\u2019s your address?', bin: 'no', why: 'Keep personal details private.' },
      { t: '<span class="pic">💷</span>How much money do you have?', bin: 'no', why: 'That\u2019s private, and not about the area.' },
      { t: '<span class="pic">❔</span>Was it good? (then stop)', bin: 'no', why: 'A yes or no question gets a short answer. Ask \u201cwhat\u201d or \u201chow\u201d instead.' }
    ]
  }));

  SS.add('uk-cb-local-poster', SS.sequence({
    title: 'Make a visitor poster', intro: 'Put the steps in order.',
    steps: [
      { t: '🗺️ List the best places nearby', why: 'Start with ideas.' },
      { t: '⭐ Pick your top three', why: 'A few great things beat a long list.' },
      { t: '🔤 Write a big, bold title', why: 'Visitors should see it from far away.' },
      { t: '🖍️ Add pictures and how to get there', why: 'Pictures catch the eye. Directions help people come.' },
      { t: '👀 Show the Pack and ask what to improve', why: 'Other Cubs might spot something you missed.' }
    ]
  }));
})();
