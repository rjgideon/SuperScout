/* Activities for the Time on the Water staged badge, stages 1 and 2 (UK, written for ages 4 to 10). Picture first. Sources: scouts.org.uk stage pages, RLSS UK, RNLI. */
(function () {
  "use strict";
  SS.add('uk-st-totw-counts', SS.sort({
    title: 'Does it count?', intro: 'Only some water activities count for this badge. Tap where each goes.',
    bins: [{ id: 'yes', label: '✅ Counts' }, { id: 'no', label: '❌ Doesn\u2019t count' }],
    cards: [
      { t: '<span class="pic">🛶</span>Canoeing', bin: 'yes', why: 'Canoeing is on the list.' },
      { t: '<span class="pic">⛵</span>Sailing', bin: 'yes', why: 'Sailing is on the list.' },
      { t: '<span class="pic">🪵</span>Building a raft and paddling it', bin: 'yes', why: 'Traditional rafting is on the list.' },
      { t: '<span class="pic">🚤</span>Powerboating', bin: 'yes', why: 'Powerboating is on the list.' },
      { t: '<span class="pic">🩱</span>A swimming lesson', bin: 'no', why: 'Swimming isn\u2019t on this badge\u2019s list. It has its own badge.' },
      { t: '<span class="pic">🏖️</span>Paddling your feet at the beach', bin: 'no', why: 'Paddling your feet isn\u2019t on the list.' },
      { t: '<span class="pic">🌊</span>Rowing', bin: 'yes', why: 'Pulling or rowing is on the list.' }
    ]
  }));

  SS.add('uk-st-totw-ready', SS.quiz({
    title: 'How long?', intro: 'How long is one session for each section?',
    qs: [
      { q: '<span class="pic">🐿️</span>Squirrels', a: ['At least 30 minutes', 'All day'], why: 'A Squirrels session lasts at least 30 minutes.' },
      { q: '<span class="pic">🦫</span>Beavers', a: ['About 1 hour', '5 minutes'], why: 'A Beavers session lasts about an hour.' },
      { q: '<span class="pic">🐺</span>Cubs', a: ['About 1 to 2 hours', '10 minutes'], why: 'A Cubs session lasts around 1 to 2 hours.' },
      { q: '<span class="pic">2️⃣</span>Sessions for stage 2', a: ['2 in all', '20'], why: 'Your stage 1 session counts too.' }
    ]
  }));

  SS.add('uk-st-totw-code', SS.match({
    title: 'Water safety code', intro: 'Tap a picture, then tap what it means.', left: 'Picture', right: 'What to do',
    pairs: [
      ['<span class="pic">🛑</span>Stop and think', 'Look for dangers first', 'Take time to check your surroundings.'],
      ['<span class="pic">🤝</span>Stay together', 'Never go near water alone', 'Always go with friends, family or your group.'],
      ['<span class="pic">☎️</span>Call 999', 'At the coast, ask for the Coastguard', 'In an emergency, call 999.'],
      ['<span class="pic">🌊</span>Float', 'Stay calm on your back', 'If you fall in, float and call for help.']
    ]
  }));
})();
