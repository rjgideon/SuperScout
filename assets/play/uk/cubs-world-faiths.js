/* Activities for the Cubs World Faiths guide (UK, ages 8 to 10½). Picture first. Every faith in its own followers' terms, none ranked. */
(function () {
  "use strict";
  SS.add('uk-cb-wfaith-visit', SS.sort({
    title: 'A good visitor', intro: 'You are visiting a place of worship with your Pack. Is this a good thing to do?',
    bins: [{ id: 'yes', label: '👍 Good visitor' }, { id: 'no', label: '✋ Not a good idea' }],
    cards: [
      { t: '<span class="pic">👂</span>Listen to the host', bin: 'yes', why: 'The host knows what matters in that place.' },
      { t: '<span class="pic">👟</span>Take off shoes if asked', bin: 'yes', why: 'Some places ask this. Follow what the hosts say.' },
      { t: '<span class="pic">❓</span>Ask a polite question', bin: 'yes', why: 'Hosts are usually glad to explain.' },
      { t: '<span class="pic">🤫</span>Speak quietly', bin: 'yes', why: 'People may be praying.' },
      { t: '<span class="pic">📸</span>Photos without asking', bin: 'no', why: 'Always ask. Some places don\u2019t allow photos.' },
      { t: '<span class="pic">✋</span>Touch the holy book', bin: 'no', why: 'Holy books are treated with great care. Only touch things if the host invites you.' },
      { t: '<span class="pic">👟</span>Wander off alone', bin: 'no', why: 'Stay with your leader and your group.' }
    ]
  }));

  SS.add('uk-cb-wfaith-ask', SS.quiz({
    title: 'Good questions', intro: 'You are meeting someone whose faith is different from yours. Which question is better?',
    qs: [
      { q: '<span class="pic">🍽️</span>About food', a: ['Are there foods you choose not to eat? Why?', 'Why is your food weird?'], why: 'Ask kindly, so they can explain.' },
      { q: '<span class="pic">📅</span>About special days', a: ['What is your favourite festival?', 'Why don\u2019t you do normal holidays?'], why: 'There is no \u201cnormal\u201d. Every family celebrates different days.' },
      { q: '<span class="pic">🙏</span>About prayer', a: ['How and when do you pray?', 'Do you have to pray?'], why: 'An open question lets them tell you more.' },
      { q: '<span class="pic">🤝</span>About helping', a: ['How does your faith ask you to help others?', 'Is your faith better than mine?'], why: 'The badge is about how people live out their faith, not ranking faiths.' }
    ]
  }));

  SS.add('uk-cb-wfaith-place', SS.match({
    title: 'Holy places', intro: 'Tap a place, then tap the faith it matters most to here.', left: 'Place', right: 'Faith',
    pairs: [
      ['<span class="pic">🕋</span>Makkah', 'Muslims', 'The most holy place for Muslims. Many go there on Hajj.'],
      ['<span class="pic">🌳</span>Bodh Gaya', 'Buddhists', 'Buddhists believe the Buddha reached enlightenment there, under the Bodhi Tree.'],
      ['<span class="pic">✨</span>Harmandir Sahib', 'Sikhs', 'The Guru Granth Sahib is kept there, and free food is served to all.'],
      ['<span class="pic">🌊</span>River Ganges', 'Hindus', 'Most Hindus see the river as the goddess Ganga.'],
      ['<span class="pic">🏙️</span>Jerusalem', 'Jews, Christians and Muslims', 'Jerusalem is sacred to many people of all three faiths.']
    ]
  }));

  SS.add('uk-cb-wfaith-fest', SS.match({
    title: 'Festival customs', intro: 'Tap a festival, then tap a custom that goes with it.', left: 'Festival', right: 'Custom',
    pairs: [
      ['<span class="pic">🪔</span>Diwali', 'Lights and rangoli patterns', 'Many Hindus use lights and rangoli to ask for blessings for the year ahead.'],
      ['<span class="pic">🏮</span>Wesak', 'Pouring water over Buddha statues', 'It reminds people to make their hearts and minds pure.'],
      ['<span class="pic">🕎</span>Hanukkah', 'A candle lit each night for eight nights', 'The light reminds Jewish people of the oil that lasted eight days.'],
      ['<span class="pic">🥁</span>Vaisakhi', 'A nagar kirtan procession', 'The Guru Granth Sahib is carried and people sing its hymns.'],
      ['<span class="pic">🕯️</span>Easter', 'The Paschal candle', 'Many Christians light it at the Easter Vigil.']
    ]
  }));
})();
