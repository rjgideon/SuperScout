/* Activities for the Squirrels Be Active guide (UK, ages 4 to 6). Picture first, few words. */
(function () {
  "use strict";
  SS.add('uk-sq-act-moves', SS.sort({
    title: 'Fast or calm?', intro: 'Look at the picture. Does this move make your heart go fast, or help you feel calm?',
    bins: [{ id: 'fast', label: '💓 Heart goes fast' }, { id: 'calm', label: '🌙 Feel calm' }],
    cards: [
      { t: '<span class="pic">🐇</span>Hop like a rabbit', bin: 'fast', why: 'Lots of hopping makes your heart beat faster.' },
      { t: '<span class="pic">🐆</span>Run fast', bin: 'fast', why: 'Running gets your heart pumping.' },
      { t: '<span class="pic">🐸</span>Big frog jumps', bin: 'fast', why: 'Jumping is hard work for your legs and heart.' },
      { t: '<span class="pic">🎵</span>Fast dancing', bin: 'fast', why: 'Dancing fast is great exercise.' },
      { t: '<span class="pic">🐱</span>Slow cat stretch', bin: 'calm', why: 'Slow stretches help you feel calm.' },
      { t: '<span class="pic">🐢</span>Tortoise walk', bin: 'calm', why: 'Moving slowly is calm and gentle.' },
      { t: '<span class="pic">🌳</span>Stand still like a tree', bin: 'calm', why: 'Balancing still helps you feel calm and focused.' }
    ]
  }));

  SS.add('uk-sq-act-kit', SS.match({
    title: 'What goes with it?', intro: 'Tap a thing, then tap what you do with it.', left: 'Thing', right: 'You',
    pairs: [
      ['<span class="pic">⚽</span>Football', 'Kick it', 'You kick a football with your foot.'],
      ['<span class="pic">🎾</span>Racket and ball', 'Hit it', 'You hit the ball with the racket.'],
      ['<span class="pic">🫘</span>Bean bag', 'Throw it', 'Bean bags are easy to throw and catch.'],
      ['<span class="pic">🪢</span>Skipping rope', 'Jump it', 'You jump over the rope as it swings.']
    ]
  }));

  SS.add('uk-sq-act-friend', SS.quiz({
    title: 'Helping a friend', intro: 'What is the kind thing to do?',
    qs: [
      { q: '<span class="pic">✋</span>A new Squirrel doesn\u2019t know the game', a: ['Show them how', 'Leave them out'], why: 'Showing them helps them join in.' },
      { q: '<span class="pic">⚽</span>Your friend misses the ball', a: ['Say "Good try!"', 'Laugh at them'], why: 'Kind words help your friend keep trying.' },
      { q: '<span class="pic">👟</span>Your friend is running a race', a: ['Cheer "Keep going!"', 'Say nothing'], why: 'Cheering helps friends do their best.' },
      { q: '<span class="pic">🎾</span>You have had lots of goes', a: ['Let a friend have a go', 'Keep it all to yourself'], why: 'Taking turns is fair.' }
    ]
  }));

  SS.add('uk-sq-act-teach', SS.sequence({
    title: 'Teach a game', intro: 'Put the steps in order.',
    steps: [
      { t: '📣 Say the name of the game', why: 'Everyone knows what you are playing.' },
      { t: '🗣️ Tell the rules, one at a time', why: 'Short rules are easy to remember.' },
      { t: '👀 Show how to play', why: 'Showing helps people learn.' },
      { t: '▶️ Let everyone have a go', why: 'Now you can all play.' },
      { t: '👏 Cheer them on', why: 'Kind words help friends do their best.' }
    ]
  }));
})();
