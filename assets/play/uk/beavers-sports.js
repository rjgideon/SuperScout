/* Activities for the Beavers Sports guide (UK, ages 6 to 8). Sports named on the official badge page; activity examples from the NHS. */
(function () {
  "use strict";
  SS.add('uk-bv-sport-team', SS.sort({
    title: 'Team or on your own?', intro: 'Tap whether you usually play it in a team.',
    note: 'Team sports are for the Colony part. Any sport works for six weeks.',
    bins: [{ id: 'team', label: '👕 Team sport' }, { id: 'solo', label: '⭐ Often on your own' }],
    cards: [
      { t: '<span class="pic">⚽</span>Football', bin: 'team', why: 'Football is played in teams.' },
      { t: '<span class="pic">🏏</span>Cricket', bin: 'team', why: 'Cricket has two teams.' },
      { t: '<span class="pic">🏀</span>Basketball', bin: 'team', why: 'Basketball teams pass and score together.' },
      { t: '<span class="pic">🏐</span>Volleyball', bin: 'team', why: 'You hit the ball over the net as a team.' },
      { t: '<span class="pic">🏉</span>Rugby', bin: 'team', why: 'Rugby is a team game.' },
      { t: '<span class="pic">🏅</span>Gymnastics', bin: 'solo', why: 'In gymnastics you often do your own routine.' },
      { t: '<span class="pic">🛹</span>Skateboarding', bin: 'solo', why: 'You skate on your own, often with friends nearby.' },
      { t: '<span class="pic">🩰</span>Ballet', bin: 'solo', why: 'You can dance on your own or in a group.' }
    ]
  }));

  SS.add('uk-bv-sport-rules', SS.quiz({
    title: 'Fair play', intro: 'What is the fair thing to do?',
    qs: [
      { q: '<span class="pic">⚽</span>Your team loses the match.', a: ['Say "good game"', 'Stomp off'], why: 'Good sports are kind when they win and when they lose.' },
      { q: '<span class="pic">📣</span>The referee makes a call you don\u2019t like.', a: ['Accept it and play on', 'Shout at them'], why: 'The referee or umpire keeps the game fair.' },
      { q: '<span class="pic">🩹</span>Someone falls over.', a: ['Stop and help, tell a leader', 'Keep playing'], why: 'People matter more than the game.' },
      { q: '<span class="pic">🏀</span>A new Beaver joins your team.', a: ['Pass to them too', 'Leave them out'], why: 'Everyone gets a go in a team.' }
    ]
  }));

  SS.add('uk-bv-sport-kit', SS.match({
    title: 'Which kit?', intro: 'Tap a sport, then tap the kit it needs.', left: 'Sport', right: 'Kit',
    pairs: [
      ['<span class="pic">⚽</span>Football', 'Shin pads', 'Shin pads protect your legs from kicks.'],
      ['<span class="pic">🌊</span>Swimming', 'Goggles', 'Goggles keep water out of your eyes.'],
      ['<span class="pic">🚲</span>Cycling', 'Helmet', 'A helmet protects your head.'],
      ['<span class="pic">🏏</span>Cricket', 'Bat', 'You hit the ball with a cricket bat.'],
      ['<span class="pic">🎾</span>Tennis', 'Racket', 'You hit a tennis ball with a racket.']
    ]
  }));
})();
