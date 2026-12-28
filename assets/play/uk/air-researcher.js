/* Activities for the UK Air Researcher guide. Dates from the Civil Aviation Authority aviation timeline. The rest is
   research and presenting practice, following the Scouts badge page. */
(function () {
  "use strict";
  SS.add('uk-ares-time', SS.sequence({
    title: 'Flying through time', intro: 'Put these moments in flying history in order, oldest first.',
    steps: [
      { t: 'The Montgolfier brothers\u2019 hot air balloon (1783)', why: 'People flew under balloons more than a century before aeroplanes.' },
      { t: 'The Wright brothers\u2019 first powered, controlled aeroplane flight (1903)', why: 'Powered and controlled: that\u2019s what made it the first.' },
      { t: 'The de Havilland Comet, the first commercial jet airliner, first flies (1949)', why: 'It had four jet engines.' }
    ]
  }));

  SS.add('uk-ares-source', SS.sort({
    title: 'Good research?', intro: 'You\u2019re researching airships. Sort these habits.', take: 8,
    bins: [{ id: 'good', label: 'Good research', hint: 'Keep doing it' }, { id: 'bad', label: 'Risky', hint: 'Could go wrong' }],
    cards: [
      { t: 'Checking a fact in two different sources', bin: 'good', why: 'If two reliable sources agree, you can be more confident.' },
      { t: 'Writing down where each fact came from', bin: 'good', why: 'You can check it later, and say where it came from in your talk.' },
      { t: 'Using a museum\u2019s learning pages', bin: 'good', why: 'Museums look after real objects and records.' },
      { t: 'Writing notes in your own words', bin: 'good', why: 'It shows you understand, and avoids copying.' },
      { t: 'Copying a whole web page into your talk', bin: 'bad', why: 'Use your own words, with only short quotes.' },
      { t: 'Trusting the first search result without checking', bin: 'bad', why: 'The top result isn\u2019t always right.' },
      { t: 'Using a picture without saying where it came from', bin: 'bad', why: 'Say where pictures came from.' },
      { t: 'Guessing a date because you can\u2019t find it', bin: 'bad', why: 'If you can\u2019t find it, say so. Don\u2019t make it up.' }
    ]
  }));

  SS.add('uk-ares-talk', SS.quiz({
    title: 'Presentation time', intro: 'You\u2019re getting your Air Researcher presentation ready. Choose the best answer.', take: 4,
    qs: [
      { q: 'What must your presentation include, by the badge?', a: ['A model you made based on your subject', 'A video you found online', 'A quiz for the audience'], why: 'The official page says to include a model, plus diagrams and pictures where you can.' },
      { q: 'How should you start?', a: ['Say what subject you looked at and why', 'Jump straight into dates', 'Read out your notes word for word'], why: 'Tell people what they\u2019re about to hear.' },
      { q: 'A great way to end is to\u2026', a: ['Say what surprised you most', 'Stop suddenly', 'Apologise for it being boring'], why: 'A strong ending is what people remember.' },
      { q: 'How do you get it right on the night?', a: ['Practise out loud once and time it', 'Hope for the best', 'Make it as long as possible'], why: 'Practising out loud shows where you stumble and how long it takes.' }
    ]
  }));
})();
