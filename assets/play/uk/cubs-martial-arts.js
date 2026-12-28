/* Activities for the Cubs Martial Arts guide (UK, ages 8 to 10½). Recognised list and approved clubs from the Scouts martial arts FAQs. */
(function () {
  "use strict";
  SS.add('uk-cb-mart-list', SS.quiz({
    title: 'Which one counts?', intro: 'Your martial art must be recognised by your nation\u2019s sports council. Which of these is on Sport England\u2019s list?',
    qs: [
      { q: '<span class="pic">🥋</span>Pick the recognised martial art', a: ['Judo', 'Made-up ninja moves from a video'], why: 'Judo is on the list. Moves from a video don\u2019t have a governing body.' },
      { q: '<span class="pic">🦶</span>Pick the recognised martial art', a: ['Taekwondo', 'Pillow fighting'], why: 'Taekwondo is on the list.' },
      { q: '<span class="pic">🤺</span>Pick the recognised martial art', a: ['Kendo', 'Sword fighting with sticks in the park'], why: 'Kendo is on the list, and it\u2019s taught in a club with proper kit.' },
      { q: '<span class="pic">🏢</span>Where should you train?', a: ['A club approved by the governing body', 'Any club, it doesn\u2019t matter'], why: 'Scouts guidance says clubs without recognition must not be used.' },
      { q: '<span class="pic">🥋</span>Pick the recognised martial art', a: ['Karate', 'Wrestling on the trampoline'], why: 'Karate is on the list.' }
    ]
  }));

  SS.add('uk-cb-mart-skills', SS.sort({
    title: 'Skill or rule?', intro: 'Is each card a skill you build, or a rule you follow?',
    bins: [{ id: 'skill', label: '💪 Skill' }, { id: 'rule', label: '📏 Rule' }],
    cards: [
      { t: '<span class="pic">⚖️</span>Balance', bin: 'skill', why: 'Good balance helps every move.' },
      { t: '<span class="pic">🎯</span>Focus', bin: 'skill', why: 'Focus means watching and listening closely.' },
      { t: '<span class="pic">🧘</span>Flexibility', bin: 'skill', why: 'Stretching helps you move well.' },
      { t: '<span class="pic">⏱️</span>Timing', bin: 'skill', why: 'Doing a move at just the right moment.' },
      { t: '<span class="pic">🛑</span>Stop when the instructor says', bin: 'rule', why: 'Stopping straight away keeps everyone safe.' },
      { t: '<span class="pic">🤝</span>Look after your partner', bin: 'rule', why: 'Your partner trusts you to be careful.' },
      { t: '<span class="pic">📣</span>Listen to the instructor', bin: 'rule', why: 'The instructor knows how to keep everyone safe.' },
      { t: '<span class="pic">🏫</span>Only use moves in training', bin: 'rule', why: 'Martial arts are about self-discipline, not hurting people.' }
    ]
  }));

  SS.add('uk-cb-mart-day', SS.sequence({
    title: 'Display day', intro: 'Put the steps for your exhibition or competition in order.',
    steps: [
      { t: '📅 Practise your moves at the club', why: 'Practice makes your display smooth.' },
      { t: '🎒 Pack your kit and water', why: 'Have everything ready the night before.' },
      { t: '🤸 Warm up with your club', why: 'A warm-up gets your body ready.' },
      { t: '🥋 Do your best on the mat', why: 'Show what you\u2019ve learned.' },
      { t: '🤝 Thank the judges and other players', why: 'Good sports are polite, win or lose.' }
    ]
  }));
})();
