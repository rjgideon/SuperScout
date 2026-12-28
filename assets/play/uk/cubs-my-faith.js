/* Activities for the Cubs My Faith guide (UK, ages 8 to 10½). Picture first. Every faith described in its own followers' terms, none ranked. */
(function () {
  "use strict";
  SS.add('uk-cb-myfaith-find', SS.sort({
    title: 'Four things to find out', intro: 'Part 1 asks about four things. Which one is each card about?',
    bins: [{ id: 'people', label: '🙋 People', hint: 'Who they are, what they do' }, { id: 'obj', label: '📖 Special objects' }, { id: 'fest', label: '🎉 Festivals and customs' }, { id: 'story', label: '📚 Stories and traditions' }],
    cards: [
      { t: '<span class="pic">🎤</span>Who leads worship', bin: 'people', why: 'Ask what they are called and what their job is.' },
      { t: '<span class="pic">🍲</span>Who cooks for everyone', bin: 'people', why: 'Volunteers help in many places of worship.' },
      { t: '<span class="pic">📖</span>The holy book', bin: 'obj', why: 'Find out how it is kept and why it is special.' },
      { t: '<span class="pic">🕯️</span>Special candles or lamps', bin: 'obj', why: 'Ask what the light means to the people there.' },
      { t: '<span class="pic">📅</span>What happens each year', bin: 'fest', why: 'Festivals come round at the same time each year.' },
      { t: '<span class="pic">👟</span>What visitors do at the door', bin: 'fest', why: 'Customs are the usual ways things are done.' },
      { t: '<span class="pic">📜</span>A story people retell', bin: 'story', why: 'Stories can come from books, videos or people you ask.' },
      { t: '<span class="pic">🏛️</span>How the place began', bin: 'story', why: 'The history of a place is part of its traditions.' }
    ]
  }));

  SS.add('uk-cb-myfaith-share', SS.sort({
    title: 'Sharing with the Pack', intro: 'Someone is sharing a prayer or reading. Is this a good way to share or to listen?',
    bins: [{ id: 'yes', label: '👍 Good idea' }, { id: 'no', label: '✋ Not a good idea' }],
    cards: [
      { t: '<span class="pic">⏰</span>Ask the leader when to share', bin: 'yes', why: 'The official page says to share at a time that\u2019s good for everyone.' },
      { t: '<span class="pic">🐢</span>Read slowly and clearly', bin: 'yes', why: 'Everyone can follow what you say.' },
      { t: '<span class="pic">💬</span>Say why you chose it', bin: 'yes', why: 'The badge asks you to explain what it means to you.' },
      { t: '<span class="pic">🤫</span>Listen quietly to others', bin: 'yes', why: 'Respect for others\u2019 beliefs matters.' },
      { t: '<span class="pic">🙊</span>Make everyone say it too', bin: 'no', why: 'Nobody has to say words they don\u2019t believe.' },
      { t: '<span class="pic">😆</span>Giggle at someone\u2019s reading', bin: 'no', why: 'It may mean a lot to them.' },
      { t: '<span class="pic">🏆</span>Say your faith is the best', bin: 'no', why: 'Share what matters to you without putting others down.' }
    ]
  }));

  SS.add('uk-cb-myfaith-fest', SS.match({
    title: 'Festivals and what they mark', intro: 'Tap a festival, then tap what it remembers or celebrates.', left: 'Festival', right: 'What it marks',
    pairs: [
      ['<span class="pic">⭐</span>Christmas', 'The birth of Jesus', 'Christians celebrate with carols, nativity plays, presents and church.'],
      ['<span class="pic">🌙</span>Eid ul-Fitr', 'The end of Ramadan', 'Muslims wear their finest clothes, give to charity and gift children.'],
      ['<span class="pic">🕎</span>Hanukkah', 'Oil that lasted eight days', 'Jewish families light a hanukiah and eat latkes, cooked in oil.'],
      ['<span class="pic">🧡</span>Vaisakhi', 'The start of the Khalsa', 'Sikhs remember Guru Gobind Singh founding the Khalsa in 1699.'],
      ['<span class="pic">🏮</span>Wesak', 'The Buddha\u2019s enlightenment', 'Buddhists pour water over Buddha statues and make paper lanterns.']
    ]
  }));
})();
