/* Activities for the UK Artist guide. Subjects and options from the Artist badge page on scouts.org.uk; the genres
   from Tate's art terms pages; the Turner Prize facts from Tate. */
(function () {
  "use strict";
  SS.add('uk-ar-genre', SS.sort({
    title: 'Which subject is it?', intro: 'Option 1 asks for three subjects. Which one does each idea fit best?', take: 9,
    bins: [{ id: 'story', label: 'A scene from a story' }, { id: 'person', label: 'A person or object' }, { id: 'land', label: 'A landscape' }],
    cards: [
      { t: 'The moment a dragon lands in front of the knight', bin: 'story', why: 'One moment from a story, myth or legend.' },
      { t: 'Your grandparent asleep in a chair', bin: 'person', why: 'A portrait of a person.' },
      { t: 'The hills you could see from your tent at camp', bin: 'land', why: 'A view of a place.' },
      { t: 'A bowl of fruit and a mug on the kitchen table', bin: 'person', why: 'A still life: Tate describes it as things that don\u2019t move.' },
      { t: 'The escape scene from your favourite book', bin: 'story', why: 'A scene from a story.' },
      { t: 'Your street on a rainy evening, with lit windows', bin: 'land', why: 'Town views are landscapes too.' },
      { t: 'Your own face, drawn in a mirror', bin: 'person', why: 'A self-portrait counts as a person.' },
      { t: 'Waves and cliffs at the beach', bin: 'land', why: 'A seascape is a kind of landscape.' },
      { t: 'A comic strip panel of a story you made up', bin: 'story', why: 'Illustrating a story, even your own, counts.' },
      { t: 'Your muddy hiking boots by the door', bin: 'person', why: 'An object.' }
    ]
  }));

  SS.add('uk-ar-plan', SS.sequence({
    title: 'From idea to finished picture', intro: 'You\u2019re illustrating a scene from a story. Put the steps in a sensible order.',
    steps: [
      { t: 'Choose the story and the one moment you\u2019ll show', why: 'The moment just before something big happens often works best.' },
      { t: 'Do two or three small thumbnail sketches', why: 'Quick sketches let you try different layouts.' },
      { t: 'Pick the best thumbnail', why: 'Choose the clearest, most exciting one.' },
      { t: 'Rough out the big shapes lightly', why: 'Light lines are easy to change.' },
      { t: 'Add detail and colour', why: 'Detail goes on once the shapes are right.' },
      { t: 'Step back, look, and fix anything that\u2019s not working', why: 'Looking from a distance shows what to change.' },
      { t: 'Add it to your collection with a note on what you\u2019d do differently', why: 'Ready to show your leader.' }
    ]
  }));

  SS.add('uk-ar-visit', SS.sort({
    title: 'A good record of a visit?', intro: 'Option 2 asks you to describe two visits. Which of these would help you explain one?', take: 8,
    bins: [{ id: 'yes', label: 'Helps' }, { id: 'no', label: 'Doesn\u2019t help' }],
    cards: [
      { t: 'The programme from the dance show', bin: 'yes', why: 'The official page lists programmes as useful evidence.' },
      { t: 'Your ticket from the concert', bin: 'yes', why: 'Tickets are listed too.' },
      { t: 'Notes you wrote on the bus home: what surprised you', bin: 'yes', why: 'Notes made straight after help you remember.' },
      { t: 'Photos of the building, taken where the signs allow it', bin: 'yes', why: 'Photos help, and you followed the rules.' },
      { t: 'A photo taken in a gallery room with a \u201cno photography\u201d sign', bin: 'no', why: 'Respect the signs. Sketch it or use the gallery\u2019s own website instead.' },
      { t: '\u201cIt was good.\u201d and nothing else', bin: 'no', why: 'Say what you saw, what you liked and why.' },
      { t: 'A review you read of the same play', bin: 'yes', why: 'Reviews are on the official list, alongside your own thoughts.' },
      { t: 'A visit you only read about online', bin: 'no', why: 'The badge asks about visits you have made.' }
    ]
  }));

  SS.add('uk-ar-list', SS.quiz({
    title: 'Enthusiast know-how', intro: 'Choose the best answer.', take: 5,
    qs: [
      { q: 'Which art forms count for the Arts enthusiast option?', a: ['Painting, music, sculpture, theatre, architecture or dance, among others', 'Painting only', 'Only art in a gallery'], why: 'The official page says the art form doesn\u2019t need to be painting.' },
      { q: 'For \u201cknow a lot about one aspect\u201d, which is the best plan?', a: ['Go deep on one building, artwork, performance or person', 'Learn one fact about fifty artists', 'Copy a website word for word'], why: 'Depth on one thing is what the official page suggests.' },
      { q: 'According to Tate, when was the Turner Prize first awarded?', a: ['1984', '1884', '2004'], why: 'Tate gives 1984 as the first year.' },
      { q: 'Who can win the Turner Prize, according to Tate?', a: ['A British artist', 'Any artist anywhere', 'Only painters under 18'], why: 'Tate says it\u2019s given to a British artist.' },
      { q: 'What should each item on your list come with?', a: ['A line on why it\u2019s important', 'Its price', 'Nothing, just the name'], why: 'The badge asks you to talk about why each one matters.' }
    ]
  }));
})();
