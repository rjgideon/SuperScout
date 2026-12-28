/* Activities for the Squirrels Feel Good guide (UK, ages 4 to 6). Ideas from the NHS 5 steps to mental wellbeing. */
(function () {
  "use strict";
  SS.add('uk-sq-feel-calm', SS.sort({
    title: 'Busy or calm?', intro: 'Some things make you feel lively. Some help you feel calm. Both can feel good!',
    bins: [{ id: 'busy', label: '⚡ Lively and busy' }, { id: 'calm', label: '🌙 Calm and quiet' }],
    cards: [
      { t: '<span class="pic">⚽</span>Team game', bin: 'busy', why: 'Team games are lively fun with friends.' },
      { t: '<span class="pic">🏃</span>Running race', bin: 'busy', why: 'Running gets you moving.' },
      { t: '<span class="pic">🧩</span>Jigsaw puzzle', bin: 'calm', why: 'Puzzles help you concentrate quietly.' },
      { t: '<span class="pic">📖</span>Story time', bin: 'calm', why: 'Listening to a story can help you relax.' },
      { t: '<span class="pic">🖍️</span>Colouring', bin: 'calm', why: 'Colouring is calm and quiet.' },
      { t: '<span class="pic">💃</span>Dancing to music', bin: 'busy', why: 'Dancing is lively and fun.' }
    ]
  }));

  SS.add('uk-sq-feel-kind', SS.quiz({
    title: 'Help others feel happy', intro: 'Which one could make a friend feel happy?',
    qs: [
      { q: '<span class="pic">🖍️</span>Your friend has no crayon', a: ['Share yours', 'Keep them all'], why: 'Sharing is a kind thing to do.' },
      { q: '<span class="pic">🪑</span>Someone is sitting alone', a: ['Ask them to play', 'Walk away'], why: 'Asking someone to join in helps them feel welcome.' },
      { q: '<span class="pic">🎨</span>Your friend made a picture', a: ['Say something nice about it', 'Say it\u2019s rubbish'], why: 'Kind words make people feel good.' },
      { q: '<span class="pic">💧</span>Someone is sad', a: ['Ask "Are you OK?"', 'Laugh'], why: 'Asking shows you care. You can tell a grown-up too.' }
    ]
  }));

  SS.add('uk-sq-feel-den', SS.sequence({
    title: 'Make a blanket fort', intro: 'Put the steps in order.',
    steps: [
      { t: '🪑 Ask a grown-up to set out chairs', why: 'Chairs make the sides of your fort.' },
      { t: '🛌 Put a blanket over the top', why: 'The blanket is the roof.' },
      { t: '🛋️ Add cushions inside', why: 'Cushions make it comfy.' },
      { t: '👀 A grown-up checks it is safe', why: 'Nothing should be able to fall over.' },
      { t: '🎶 Go in and sing a song together', why: 'Time with friends helps us feel good.' }
    ]
  }));
})();
