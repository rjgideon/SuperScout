/* Activities for the UK Librarian guide. Dewey classes and shelving from Hertfordshire Libraries,
   book care from Icon, the four checks from the UK Safer Internet Centre. */
(function () {
  "use strict";
  SS.add('uk-lib-care', SS.sort({
    title: 'Book-friendly or not?', intro: 'Sort these habits.', take: 8,
    bins: [{ id: 'ok', label: 'Book-friendly' }, { id: 'no', label: 'Damages books' }],
    cards: [
      { t: 'Pulling a book off the shelf by the top of its spine', bin: 'no', why: 'The top of the spine is easily damaged. Take it by the middle of the spine instead.' },
      { t: 'Leaving a book open, face down, on the bed', bin: 'no', why: 'It breaks the binding.' },
      { t: 'Using a bookmark', bin: 'ok', why: 'Much kinder than folding the corner.' },
      { t: 'Keeping your books on a sunny windowsill', bin: 'no', why: 'Light damage can\u2019t be undone.' },
      { t: 'Fixing a torn page with sticky tape', bin: 'no', why: 'Tape stains and weakens paper. Tell the library.' },
      { t: 'Reading with clean, dry hands', bin: 'ok', why: 'Dirt and grease mark pages.' },
      { t: 'Standing a wet book up on absorbent paper with the pages fanned', bin: 'ok', why: 'That\u2019s how to help it dry. Tell the library too.' },
      { t: 'Storing books in a damp garage', bin: 'no', why: 'Damp lets mould grow.' },
      { t: 'Carrying your e-reader in a case', bin: 'ok', why: 'Protects the screen.' }
    ]
  }));

  SS.add('uk-lib-dewey', SS.sort({
    title: 'Which Dewey hundred?', intro: 'You\u2019re shelving returned non-fiction. Which hundreds does each go in?', take: 10,
    bins: [{ id: 'a', label: '500s', hint: 'Science, nature, weather' }, { id: 'b', label: '600s', hint: 'Technology, medicine, cooking' }, { id: 'c', label: '700s', hint: 'Arts, crafts, music, sport' }, { id: 'd', label: '900s', hint: 'Geography and history' }],
    cards: [
      { t: 'British Birds: a pocket guide', bin: 'a', why: 'Nature is in the 500s.' },
      { t: 'Understanding the Weather', bin: 'a', why: 'Weather and the Earth are science.' },
      { t: 'Camp Cooking for Beginners', bin: 'b', why: 'Cooking is technology in Dewey.' },
      { t: 'First Aid Made Simple', bin: 'b', why: 'Medicine and health are in the 600s.' },
      { t: 'Learn to Play the Guitar', bin: 'c', why: 'Music is in the arts.' },
      { t: 'The Complete Football Guide', bin: 'c', why: 'Sport is in the 700s too.' },
      { t: 'Origami for Everyone', bin: 'c', why: 'Crafts are in the 700s.' },
      { t: 'The Romans in Britain', bin: 'd', why: 'History is in the 900s.' },
      { t: 'Atlas of the World', bin: 'd', why: 'Geography.' },
      { t: 'Farming Through the Year', bin: 'b', why: 'Farming is technology in Dewey.' }
    ]
  }));

  SS.add('uk-lib-trip', SS.match({
    title: 'Which source for which fact?', intro: 'You\u2019re planning a patrol trip to a castle. Match each fact you need to the best place to look.', left: 'You need', right: 'Look in', take: 5,
    pairs: [
      ['When the castle opens and what it costs', 'The castle\u2019s leaflet or website', 'Leisure leaflets and web pages give times and prices.'],
      ['Which bus to catch and when it leaves', 'A bus timetable or Traveline', 'Journey planners cover routes all over Great Britain.'],
      ['A short life story of the castle\u2019s famous owner', 'Who\u2019s Who', 'A directory of notable people.'],
      ['Facts and figures about the country this year', 'An almanac', 'A yearly book of facts.'],
      ['Where the castle is on a map', 'An atlas or map', 'Another reference source.']
    ]
  }));

  SS.add('uk-lib-check', SS.quiz({
    title: 'Can you trust it?', intro: 'Use the four quick checks: who, when, why and what.', take: 5,
    qs: [
      { q: 'A post says Scouts camps are cancelled this summer. It\u2019s from three years ago.', a: ['Check the date. Old stories get shared as if they\u2019re new', 'Share it straight away', 'Believe it, it\u2019s online'], why: 'When was it posted?' },
      { q: 'You need first aid advice. Which site is the best place to start?', a: ['NHS', 'A random forum post', 'An advert for plasters'], why: 'Who posted it? Choose a source you can trust.' },
      { q: 'A page says a sports drink makes you run twice as fast, and has a big \u201cBuy now\u201d button.', a: ['Be careful. It\u2019s trying to sell you something', 'It must be true', 'Share it with your Troop'], why: 'Why was it made?' },
      { q: 'Only one website says a famous bridge has closed. No news sites mention it.', a: ['Check other good sources before you believe it', 'It\u2019s true because it\u2019s written down', 'Report it as true'], why: 'What is it saying, and do others agree?' },
      { q: 'Best search words for your castle trip?', a: ['Conwy Castle opening times', 'I want to know when I can go to the castle please', 'castle'], why: 'A few key words work best.' }
    ]
  }));
})();
