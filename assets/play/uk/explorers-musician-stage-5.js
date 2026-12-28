/* Activities for the UK Musician stage 5 guide (Explorers). */
(function () {
  "use strict";
  SS.add('uk-ex-mus5-plan', SS.quiz({
    title: 'Plan the performance', intro: 'Will this concert plan meet stage 5? Check each one.',
    qs: [
      { q: 'How many different types of piece do you perform?', a: ['Three', 'One', 'Two'], why: 'Stage 5 asks for three different types of song or tune.' },
      { q: 'Which of these must be in the set?', a: ['At least one solo and at least one with other musicians', 'Only solos', 'Only group pieces'], why: 'One solo, and one with other musicians.' },
      { q: 'Where can the performance take place?', a: ['In public, such as a group show or school concert', 'In your bedroom', 'Only at Explorers'], why: 'The official page asks for a public performance.' },
      { q: 'Do you need an exam certificate for Grade 5?', a: ['No, you need to reach the standard', 'Yes, always', 'Only for singers'], why: 'The page asks for the standard, set by ABRSM or similar.' }
    ]
  }));
})();
