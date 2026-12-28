/* Activities for the Beavers Faith guide (UK, ages 6 to 8). Picture first, few words. Every faith described in its own terms, none ranked. */
(function () {
  "use strict";
  SS.add('uk-bv-faith-place', SS.match({
    title: 'Places of worship', intro: 'Tap a building, then tap who worships there.', left: 'Place', right: 'Who worships there',
    pairs: [
      ['<span class="pic">⛪</span>Church', 'Christians', 'Christians worship in a church. Churches come in many shapes.'],
      ['<span class="pic">🕌</span>Mosque', 'Muslims', 'Muslims worship in a mosque, and face Makkah when they pray.'],
      ['<span class="pic">🕍</span>Synagogue', 'Jewish people', 'The Torah scrolls are kept in the ark in a synagogue.'],
      ['<span class="pic">🍲</span>Gurdwara', 'Sikhs', 'The Guru Granth Sahib is kept in a gurdwara. Many share free food with everyone.'],
      ['<span class="pic">🛕</span>Mandir', 'Hindus', 'Hindus worship (puja) in a mandir, and many sing bhajans.']
    ]
  }));

  SS.add('uk-bv-faith-visit', SS.sort({
    title: 'A good visitor', intro: 'You are visiting a place of worship. Is this a good thing to do?',
    bins: [{ id: 'yes', label: '👍 Good visitor' }, { id: 'no', label: '✋ Not a good idea' }],
    cards: [
      { t: '<span class="pic">🤫</span>Speak quietly', bin: 'yes', why: 'People may be praying or thinking.' },
      { t: '<span class="pic">👂</span>Listen to the host', bin: 'yes', why: 'The host tells you what is special there.' },
      { t: '<span class="pic">❓</span>Ask a question', bin: 'yes', why: 'Hosts are usually happy to answer.' },
      { t: '<span class="pic">👟</span>Take off shoes if asked', bin: 'yes', why: 'Some places ask visitors to do this. Follow what the hosts say.' },
      { t: '<span class="pic">📸</span>Photos without asking', bin: 'no', why: 'Always ask first. Some places don\u2019t allow photos.' },
      { t: '<span class="pic">🏃</span>Run around', bin: 'no', why: 'Walk calmly and stay with your leader.' },
      { t: '<span class="pic">🍬</span>Eat sweets inside', bin: 'no', why: 'Only eat if your hosts offer you food.' }
    ]
  }));

  SS.add('uk-bv-faith-help', SS.quiz({
    title: 'Kind and helpful?', intro: 'Which choice is doing your best to be kind and helpful?',
    qs: [
      { q: '<span class="pic">🧸</span>A friend has nobody to play with', a: ['Ask them to join in', 'Walk away'], why: 'Asking someone to join in is kind.' },
      { q: '<span class="pic">🧹</span>Mess after the Colony craft', a: ['Help tidy up', 'Leave it for the leaders'], why: 'Helping to tidy is being helpful.' },
      { q: '<span class="pic">🩹</span>Someone falls over', a: ['Tell a leader and check on them', 'Laugh'], why: 'Getting help is kind and helpful.' },
      { q: '<span class="pic">🧩</span>A puzzle is hard', a: ['Keep trying, or ask for help', 'Give up straight away'], why: 'Doing your best means having a go.' }
    ]
  }));
})();
