/* Activities for the Beavers Builder guide (UK, ages 6 to 8). Picture first, few words. */
(function () {
  "use strict";
  SS.add('uk-bv-bild-list', SS.sort({
    title: 'Pack for a cardboard castle', intro: 'You are building a castle from boxes. Do you need it?',
    bins: [{ id: 'yes', label: '✅ Need it' }, { id: 'no', label: '❌ Don\u2019t need it' }],
    cards: [
      { t: '<span class="pic">📦</span>Cardboard boxes', bin: 'yes', why: 'Boxes make the walls and towers.' },
      { t: '<span class="pic">🧻</span>Toilet roll tubes', bin: 'yes', why: 'Tubes make good towers.' },
      { t: '<span class="pic">✂️</span>Scissors', bin: 'yes', why: 'You need scissors to cut card. Ask a grown-up to help.' },
      { t: '<span class="pic">🩹</span>Sticky tape or glue', bin: 'yes', why: 'Tape or glue holds the parts together.' },
      { t: '<span class="pic">🖍️</span>Pens or paint', bin: 'yes', why: 'Colour makes it look like a real castle.' },
      { t: '<span class="pic">🍌</span>A banana', bin: 'no', why: 'A snack is nice, but not for building.' },
      { t: '<span class="pic">⚽</span>A football', bin: 'no', why: 'A football won\u2019t help build a castle.' }
    ]
  }));

  SS.add('uk-bv-bild-steps', SS.sequence({
    title: 'Builder steps', intro: 'Put the steps in order.',
    steps: [
      { t: '✏️ Draw your design', why: 'A plan shows what you will make.' },
      { t: '📝 List what you need', why: 'Then you know what to gather.' },
      { t: '🧺 Gather your things', why: 'Get everything ready before you start.' },
      { t: '🔨 Build it', why: 'Now make your model.' },
      { t: '💬 Talk about how it went', why: 'Say what went well and what you\u2019d change.' }
    ]
  }));

  SS.add('uk-bv-bild-think', SS.quiz({
    title: 'Oops! What now?', intro: 'Things go wrong for every builder. What could you do?',
    qs: [
      { q: '<span class="pic">🗼</span>Your tower keeps falling over', a: ['Make the bottom wider', 'Give up'], why: 'A wide base helps a tower stand up.' },
      { q: '<span class="pic">🩹</span>The tape won\u2019t stick', a: ['Try glue or more tape', 'Throw it all away'], why: 'Try another way to join the parts.' },
      { q: '<span class="pic">📏</span>A part is too short', a: ['Make a new, longer part', 'Pretend it\u2019s fine'], why: 'Builders change parts that don\u2019t fit.' },
      { q: '<span class="pic">⏰</span>It took ages to finish', a: ['Say so, and plan more time next time', 'Keep it secret'], why: 'Saying how long it took is part of the badge.' }
    ]
  }));
})();
