/* Activities for the Cubs Communicator guide (UK, ages 8 to 10 and a half). Online safety from the Childnet SMART rules. */
(function () {
  "use strict";
  SS.add('uk-cb-com-listen', SS.sequence({
    title: 'Following instructions', intro: 'Put the steps in a good order.',
    steps: [
      { t: '👂 Listen to all of it', why: 'Hear the whole thing before you start.' },
      { t: '🔁 Say it back in your own words', why: 'That checks you understood.' },
      { t: '❓ Ask about anything unclear', why: 'It\u2019s better to ask than to guess.' },
      { t: '👣 Follow it one step at a time', why: 'Going step by step means you miss nothing.' }
    ]
  }));

  SS.add('uk-cb-com-phone', SS.sort({
    title: 'Phone message: write it down?', intro: 'Which details matter in a message?',
    bins: [{ id: 'yes', label: '✏️ Write it down' }, { id: 'no', label: '🚫 Not needed' }],
    cards: [
      { t: '<span class="pic">📞</span>Who called', bin: 'yes', why: 'Then the person knows who to call back.' },
      { t: '<span class="pic">💬</span>What the message is', bin: 'yes', why: 'That\u2019s the main point of the call.' },
      { t: '<span class="pic">🕒</span>Times', bin: 'yes', why: 'Times are easy to forget. Write them down.' },
      { t: '<span class="pic">📍</span>Places', bin: 'yes', why: 'Where to go matters as much as when.' },
      { t: '<span class="pic">🔢</span>A phone number to call back', bin: 'yes', why: 'Read numbers back to check them.' },
      { t: '<span class="pic">🐶</span>Their dog barking', bin: 'no', why: 'Funny, but not part of the message.' },
      { t: '<span class="pic">☁️</span>Chat about the weather', bin: 'no', why: 'Small talk isn\u2019t a main detail.' }
    ]
  }));

  SS.add('uk-cb-com-safe', SS.quiz({
    title: 'Messaging safely', intro: 'Pick the SMART choice.',
    qs: [
      { q: '<span class="pic">🏠</span>Someone you don\u2019t know online asks where you live.', a: ['Don\u2019t tell them, and tell a trusted adult', 'Tell them'], why: 'Keep personal information private.' },
      { q: '<span class="pic">📎</span>A stranger sends you a file.', a: ['Don\u2019t open it, and tell an adult', 'Open it to see'], why: 'Files from strangers can carry viruses or upsetting things.' },
      { q: '<span class="pic">⚠️</span>A message makes you feel upset.', a: ['Tell a trusted adult', 'Keep it secret'], why: 'Telling an adult is always the right thing.' },
      { q: '<span class="pic">📧</span>Before you press send…', a: ['Check who it\u2019s going to', 'Just send it fast'], why: 'A quick check stops it going to the wrong person.' }
    ]
  }));

  SS.add('uk-cb-com-code', SS.match({
    title: 'Crack the code', intro: 'In this code each letter moves one on: A becomes B. Match the code to the word.', left: 'Code', right: 'Word',
    pairs: [
      ['<span class="pic">🔐</span>DVC', 'CUB', 'D is one after C, V after U, C after B.'],
      ['<span class="pic">🔐</span>DBNQ', 'CAMP', 'Move each letter back one: D to C, B to A, N to M, Q to P.'],
      ['<span class="pic">🔐</span>QBDL', 'PACK', 'Q to P, B to A, D to C, L to K.'],
      ['<span class="pic">🔐</span>IJLF', 'HIKE', 'I to H, J to I, L to K, F to E.']
    ]
  }));
})();
