/* Activities for the Beavers Hobbies guide (UK, ages 6 to 8). Picture first, few words. */
(function () {
  "use strict";
  SS.add('uk-bv-hob-kinds', SS.sort({
    title: 'Kinds of hobby', intro: 'What kind of hobby is it? Tap a box.',
    bins: [{ id: 'make', label: '🎨 Making' }, { id: 'move', label: '⚽ Moving' }, { id: 'collect', label: '🐚 Collecting' }],
    cards: [
      { t: '<span class="pic">🖌️</span>Painting', bin: 'make', why: 'Painting is making pictures.' },
      { t: '<span class="pic">🧶</span>Knitting', bin: 'make', why: 'You make things with wool.' },
      { t: '<span class="pic">🧱</span>Building bricks', bin: 'make', why: 'You build models.' },
      { t: '<span class="pic">⚽</span>Football', bin: 'move', why: 'Football gets you running.' },
      { t: '<span class="pic">🩰</span>Ballet', bin: 'move', why: 'Dancing is moving to music.' },
      { t: '<span class="pic">🚲</span>Cycling', bin: 'move', why: 'Cycling keeps your legs busy.' },
      { t: '<span class="pic">🐚</span>Shells', bin: 'collect', why: 'Some people collect shells from the beach.' },
      { t: '<span class="pic">🃏</span>Cards', bin: 'collect', why: 'Collecting cards and swapping them is a hobby.' }
    ]
  }));

  SS.add('uk-bv-hob-stick', SS.sequence({
    title: 'Six weeks of a hobby', intro: 'Put the steps in order.',
    steps: [
      { t: '🤔 Choose your hobby', why: 'Pick something you enjoy.' },
      { t: '🌟 Try it for the first time', why: 'Everyone starts as a beginner.' },
      { t: '📅 Do it every week', why: 'Practice helps you get better.' },
      { t: '📓 Add to your hobby diary', why: 'A picture or sentence each week shows you stuck with it.' },
      { t: '🎤 Show and tell your Colony', why: 'Share what you learned.' }
    ]
  }));

  SS.add('uk-bv-hob-show', SS.quiz({
    title: 'Show and tell', intro: 'What makes a great show and tell?',
    qs: [
      { q: '<span class="pic">❓</span>What should you say first?', a: ['What your hobby is', 'What you had for tea'], why: 'Start by saying what your hobby is.' },
      { q: '<span class="pic">💛</span>What else do you say?', a: ['Why you enjoy it', 'Nothing at all'], why: 'Tell everyone why you like it.' },
      { q: '<span class="pic">⭐</span>And…', a: ['Your favourite thing about it', 'Your least favourite food'], why: 'Share your favourite part.' },
      { q: '<span class="pic">🔊</span>How should you speak?', a: ['Slowly and clearly', 'Very fast and quiet'], why: 'Then everyone can hear you.' }
    ]
  }));
})();
