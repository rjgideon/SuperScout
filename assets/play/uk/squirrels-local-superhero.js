/* Activities for the Squirrels Local Superhero guide (UK, ages 4 to 6). Picture first, few words.
   Volunteering from NCVO, 999 from the NHS, litter-pick safety from Keep Britain Tidy. */
(function () {
  "use strict";
  SS.add('uk-sq-hero-help', SS.match({
    title: 'Who helps?', intro: 'Tap a helper\u2019s thing, then tap what they do.', left: 'Helper', right: 'How they help',
    pairs: [
      ['<span class="pic">🚒</span>Firefighter', 'Puts out fires', 'Firefighters come when there is a fire.'],
      ['<span class="pic">🏥</span>Nurse', 'Looks after people who are ill', 'Nurses help people get better.'],
      ['<span class="pic">🛑</span>Lollipop person', 'Helps you cross the road', 'They stop the traffic so you can cross safely.'],
      ['<span class="pic">🌳</span>Park volunteer', 'Keeps the park tidy', 'Volunteers help for free, like keeping parks tidy.'],
      ['<span class="pic">📚</span>Librarian', 'Helps you find books', 'Librarians help you find a story to read.']
    ]
  }));

  SS.add('uk-sq-hero-powers', SS.sort({
    title: 'Superhero powers', intro: 'Is it a helping power?',
    bins: [{ id: 'yes', label: '⭐ Helping power' }, { id: 'no', label: '✖️ Not helping' }],
    cards: [
      { t: '<span class="pic">🍪</span>Sharing', bin: 'yes', why: 'Sharing helps everyone join in.' },
      { t: '<span class="pic">💬</span>Listening', bin: 'yes', why: 'Listening helps people feel heard.' },
      { t: '<span class="pic">🗑️</span>Picking up litter', bin: 'yes', why: 'It keeps places safe and nice.' },
      { t: '<span class="pic">💌</span>Kind words', bin: 'yes', why: 'Kind words make people feel good.' },
      { t: '<span class="pic">🧸</span>Grabbing toys', bin: 'no', why: 'Grabbing upsets people. Ask instead.' },
      { t: '<span class="pic">🍬</span>Dropping wrappers', bin: 'no', why: 'Litter spoils places and can hurt animals.' }
    ]
  }));

  SS.add('uk-sq-hero-litter', SS.quiz({
    title: 'Litter pick heroes', intro: 'What is the safe thing to do?',
    qs: [
      { q: '<span class="pic">🧤</span>Before you start', a: ['Put on gloves', 'Use bare hands'], why: 'Gloves keep your hands safe.' },
      { q: '<span class="pic">💉</span>You see a needle', a: ['Leave it and tell a grown-up', 'Pick it up'], why: 'Never touch needles. A grown-up tells the council.' },
      { q: '<span class="pic">🚗</span>Where do you pick?', a: ['Away from busy roads', 'Next to the cars'], why: 'Stay away from busy roads.' },
      { q: '<span class="pic">🧼</span>When you finish', a: ['Wash your hands', 'Eat a snack straight away'], why: 'Wash your hands before you eat.' }
    ]
  }));
})();
