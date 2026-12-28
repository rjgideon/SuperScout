/* Activities for the UK Emergency Aid stage 5 guide (Explorers). */
(function () {
  "use strict";
  SS.add('uk-ex-ea5-match', SS.match({
    title: 'Which emergency is it?', intro: 'Match what you see to the emergency it most likely is.',
    left: 'What you see', right: 'Emergency',
    pairs: [
      ['One side of the face droops and their speech is slurred', 'Stroke', 'Face and speech are two of the FAST signs.'],
      ['Shaky, sweaty and confused after missing lunch, and they have diabetes', 'Low blood sugar', 'A hypo often follows exercise or a missed meal.'],
      ['Swollen lips, wheezing and a rash minutes after eating peanuts', 'Anaphylaxis', 'Swelling and trouble breathing soon after a trigger are the warning signs.'],
      ['Suddenly falls, goes stiff and starts to shake', 'Seizure', 'Cushion the head, time it, and keep others back.']
    ]
  }));
  SS.add('uk-ex-ea5-quiz', SS.quiz({
    title: 'The new four', intro: 'Check what you know about the four conditions stage 5 adds.',
    qs: [
      { q: 'What does the T in FAST stand for?', a: ['Time to call 999', 'Temperature', 'Talk to them slowly'], why: 'Every minute counts in a stroke, so call 999 straight away.' },
      { q: 'Which drink helps someone with low blood sugar?', a: ['A normal sugary drink or fruit juice', 'A diet fizzy drink', 'A glass of water'], why: 'They need sugar fast. Diet drinks have none.' },
      { q: 'After using an adrenaline auto-injector, what do you do next?', a: ['Call 999 and keep them lying down', 'Help them walk around', 'Wait to see if it wears off'], why: 'Anaphylaxis always needs an ambulance, and standing up can be dangerous.' },
      { q: 'When can a second auto-injector be used?', a: ['If they are no better after 5 minutes', 'Straight away, both at once', 'Never'], why: 'The NHS says a second one after 5 minutes if there is no improvement.' },
      { q: 'During a seizure, you should...', a: ['Cushion their head and time it', 'Hold their arms still', 'Put something between their teeth'], why: 'Never restrain someone or put anything in their mouth.' },
      { q: 'You don\u2019t know how long their seizures usually last. When do you call 999?', a: ['If it lasts more than 5 minutes', 'After 30 minutes', 'Only if they ask'], why: 'The NHS uses 5 minutes when you don\u2019t know what is usual for them.' }
    ]
  }));
})();
