/* Activities for the Squirrels Story Time guide (UK, ages 4 to 6). Picture first, few words. The little story is our own. */
(function () {
  "use strict";
  SS.add('uk-sq-story-ask', SS.match({
    title: 'Story questions', intro: 'Tap a question, then tap the kind of answer.', left: 'Question', right: 'Answer is',
    pairs: [
      ['<span class="pic">❓</span>Who was in it?', '<span class="pic">🦊</span>A character', 'Characters are the people or animals in the story.'],
      ['<span class="pic">🗺️</span>Where was it?', '<span class="pic">🏰</span>A place', 'The place is where the story happens.'],
      ['<span class="pic">⚡</span>What happened?', '<span class="pic">🌋</span>The adventure', 'Something exciting happens in the middle.'],
      ['<span class="pic">🔮</span>What next?', '<span class="pic">💭</span>Your idea', 'You can imagine what happens after the end.']
    ]
  }));

  SS.add('uk-sq-story-real', SS.sort({
    title: 'Real or make-believe?', intro: 'Stories can have both. Tap where each one goes.',
    bins: [{ id: 'real', label: '🌍 Real' }, { id: 'magic', label: '✨ Make-believe' }],
    cards: [
      { t: '<span class="pic">🐉</span>Dragon', bin: 'magic', why: 'Dragons only live in stories.' },
      { t: '<span class="pic">🦄</span>Unicorn', bin: 'magic', why: 'Unicorns are make-believe.' },
      { t: '<span class="pic">🐈</span>Cat', bin: 'real', why: 'Cats are real animals.' },
      { t: '<span class="pic">🚌</span>Bus', bin: 'real', why: 'You can ride on a real bus.' },
      { t: '<span class="pic">🪄</span>Magic spell', bin: 'magic', why: 'Magic spells only work in stories.' },
      { t: '<span class="pic">🌧️</span>Rain', bin: 'real', why: 'Rain is real weather.' }
    ]
  }));

  SS.add('uk-sq-story-order', SS.sequence({
    title: 'Squirrel\u2019s lost acorn', intro: 'Put the story in order: start, middle, end.',
    steps: [
      { t: '🐿️ A squirrel hides an acorn', why: 'The start tells us who and where.' },
      { t: '❄️ Winter comes. Squirrel is hungry', why: 'Something happens.' },
      { t: '❓ Squirrel can\u2019t find the acorn', why: 'Uh-oh! A problem.' },
      { t: '🦉 Owl helps look', why: 'A friend helps fix the problem.' },
      { t: '🌰 They find it and share it', why: 'A happy ending.' }
    ]
  }));
})();
