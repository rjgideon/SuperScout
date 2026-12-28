/* Activities for the UK Explorers Athletics guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-ath-safe', SS.quiz({
    title: 'Field event safety', intro: 'Throws and jumps need care.',
    qs: [
      { q: 'When can you collect a shot from the landing area?', a: ['When the official says all throws are done', 'Straight after your own throw', 'Whenever it’s clear'], why: 'Never enter the area until told.' },
      { q: 'How do you carry a javelin?', a: ['Upright, walking', 'Pointed forward, running', 'Over your shoulder'], why: 'Upright and walking keeps the point safe.' },
      { q: 'Why warm up?', a: ['It raises your heart rate and loosens muscles, cutting injury risk', 'It tires you out', 'It isn’t needed'], why: 'The NHS says warm-ups help prepare your body.' }
    ]
  }));
})();
