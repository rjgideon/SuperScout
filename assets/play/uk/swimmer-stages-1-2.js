/* Activities for Swimmer stages 1 and 2 (UK, ages 4 to 10). Dry-land safety only. RNLI flags, RLSS water safety code, London Fire Brigade pool advice. */
(function () {
  "use strict";
  SS.add('uk-st-swim-flags', SS.match({
    title: 'Beach flags', intro: 'Tap a flag, then what it means.', left: 'Flag', right: 'Means',
    pairs: [
      ['<span class="pic">🟥🟨</span>Red and yellow', 'Swim here: lifeguards watch', 'The safest place to swim at the beach.'],
      ['<span class="pic">🟥</span>Red', 'Danger: don\u2019t go in the water', 'Red means it\u2019s not safe at all.'],
      ['<span class="pic">🏁</span>Black and white squares', 'Boards and kayaks, no swimming', 'Never swim between these flags.'],
      ['<span class="pic">🟧</span>Orange windsock', 'No inflatables', 'Strong wind can blow inflatables out to sea.']
    ]
  }));

  SS.add('uk-st-swim-rules', SS.sort({
    title: 'Safe or not safe?', intro: 'Tap Safe or Not safe.',
    bins: [{ id: 'ok', label: '✅ Safe' }, { id: 'no', label: '❌ Not safe' }],
    cards: [
      { t: '<span class="pic">🛟</span>Swim where a lifeguard is', bin: 'ok', why: 'Lifeguards watch and help.' },
      { t: '<span class="pic">🤝</span>Go with a grown-up', bin: 'ok', why: 'Stay together. Never swim alone.' },
      { t: '<span class="pic">📋</span>Read the pool signs', bin: 'ok', why: 'Signs tell you the rules and how deep it is.' },
      { t: '<span class="pic">🌊</span>Float if you fall in', bin: 'ok', why: 'Float on your back and shout for help.' },
      { t: '<span class="pic">🤿</span>Dive in the shallow end', bin: 'no', why: 'Never dive into the shallow end.' },
      { t: '<span class="pic">🏞️</span>Swim in a river alone', bin: 'no', why: 'Rivers can be cold, deep and fast.' },
      { t: '<span class="pic">🌉</span>Jump off a bridge', bin: 'no', why: 'Hidden rocks can badly hurt you.' }
    ]
  }));

  SS.add('uk-st-swim-places', SS.quiz({
    title: 'Where can you swim?', intro: 'Pick the safest answer.',
    qs: [
      { q: '<span class="pic">🏖️</span>At the beach, swim…', a: ['Between the red and yellow flags', 'Anywhere you like'], why: 'Lifeguards watch between those flags.' },
      { q: '<span class="pic">🌊</span>At the pool, before you jump in…', a: ['Check how deep it is', 'Just jump'], why: 'Check the depth and follow the signs.' },
      { q: '<span class="pic">🦆</span>A lake looks calm and warm', a: ['It can be colder and deeper than it looks', 'It\u2019s always safe'], why: 'Open water hides dangers.' },
      { q: '<span class="pic">🆘</span>Someone is in trouble in the sea', a: ['Call 999 and ask for the coastguard', 'Swim out to them'], why: 'Don\u2019t go in. Call 999 and ask for the coastguard.' }
    ]
  }));
})();
