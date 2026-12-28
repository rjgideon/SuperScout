/* Activities for the Beavers Communicator guide (UK, ages 6 to 8). Picture first, few words. Morse letters from Skybrary, phonetic words from NATO, online rules from Childnet's SMART rules, 999 from North West Ambulance Service. */
(function () {
  "use strict";
  SS.add('uk-bv-comm-call', SS.sequence({
    title: 'Make a phone call', intro: 'Put the steps in order.',
    steps: [
      { t: '🔢 Press the numbers', why: 'Check each number as you press it.' },
      { t: '📞 Press the call button', why: 'The phone starts ringing.' },
      { t: '👋 Say hello and your name', why: 'Then they know who is calling.' },
      { t: '💬 Say why you are calling', why: 'Speak slowly and clearly.' },
      { t: '✋ Say goodbye', why: 'Then end the call.' }
    ]
  }));

  SS.add('uk-bv-comm-safe', SS.quiz({
    title: 'Safe messages', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">📧</span>You want to send an email', a: ['Ask a trusted adult first', 'Send it to anyone'], why: 'A trusted adult helps you send messages safely.' },
      { q: '<span class="pic">🏠</span>Someone online asks where you live', a: ['Don\u2019t tell them. Tell a trusted adult', 'Tell them'], why: 'Keep private things like your address private.' },
      { q: '<span class="pic">😟</span>A message makes you feel upset', a: ['Tell a trusted adult', 'Keep it secret'], why: 'A trusted adult can help.' },
      { q: '<span class="pic">📎</span>A stranger sends you a file', a: ['Don\u2019t open it. Ask a trusted adult', 'Open it'], why: 'Files from strangers can hold nasty things.' }
    ]
  }));

  SS.add('uk-bv-comm-morse', SS.match({
    title: 'Morse code match', intro: 'Tap a letter, then tap its Morse code. A dot is short, a dash is long.', left: 'Letter', right: 'Morse',
    pairs: [
      ['<span class="pic">🅰️</span>A', '· −', 'A is a dot then a dash.'],
      ['<span class="pic">📧</span>E', '·', 'E is just one dot.'],
      ['<span class="pic">🌴</span>T', '−', 'T is just one dash.'],
      ['<span class="pic">🐍</span>S', '· · ·', 'S is three dots.'],
      ['<span class="pic">⭕</span>O', '− − −', 'O is three dashes.']
    ]
  }));

  SS.add('uk-bv-comm-phon', SS.match({
    title: 'Phonetic alphabet', intro: 'Each letter has a word. Tap a letter, then its word.', left: 'Letter', right: 'Word',
    pairs: [
      ['<span class="pic">🔤</span>B', 'Bravo', 'B is Bravo.'],
      ['<span class="pic">🏨</span>H', 'Hotel', 'H is Hotel.'],
      ['<span class="pic">🍋</span>L', 'Lima', 'L is Lima.'],
      ['<span class="pic">🎵</span>T', 'Tango', 'T is Tango.'],
      ['<span class="pic">🦓</span>Z', 'Zulu', 'Z is Zulu.']
    ]
  }));
})();
