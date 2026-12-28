/* Activities for Digital Maker stages 1 and 2 (UK staged badge, written for ages 4 to 10½). Picture first.
   micro:bit inputs and outputs from microbit.org. */
(function () {
  "use strict";
  SS.add('uk-st-dm-where', SS.sort({
    title: 'Is there a computer inside?', intro: 'Lots of things have a tiny computer hidden inside. Tap where each one goes.',
    bins: [{ id: 'yes', label: '💻 Has a computer inside' }, { id: 'no', label: '🪵 No computer' }],
    cards: [
      { t: '<span class="pic">📱</span>Phone', bin: 'yes', why: 'A phone is a small computer.' },
      { t: '<span class="pic">🧺</span>Washing machine', bin: 'yes', why: 'Most have a computer that runs the wash.' },
      { t: '<span class="pic">🚗</span>Car', bin: 'yes', why: 'New cars have many computers inside.' },
      { t: '<span class="pic">🏧</span>Cash machine', bin: 'yes', why: 'It checks your card and counts out money.' },
      { t: '<span class="pic">🚦</span>Traffic lights', bin: 'yes', why: 'Many are run by computers.' },
      { t: '<span class="pic">🥄</span>Spoon', bin: 'no', why: 'A spoon is just metal or wood.' },
      { t: '<span class="pic">✏️</span>Pencil', bin: 'no', why: 'No electricity, no computer.' },
      { t: '<span class="pic">🪁</span>Kite', bin: 'no', why: 'The wind does the work.' }
    ]
  }));

  SS.add('uk-st-dm-steps', SS.sequence({
    title: 'Instructions for a robot', intro: 'A robot does exactly what you say. Put the steps for a jam sandwich in order.',
    steps: [
      { t: '🍞 Take two slices of bread', why: 'Start with what you need.' },
      { t: '🔪 Pick up a blunt knife', why: 'A robot needs to know which tool.' },
      { t: '🍓 Spread jam on one slice', why: 'Say which slice, or the robot may jam the table!' },
      { t: '🥪 Put the other slice on top', why: 'Now it\u2019s a sandwich.' },
      { t: '✅ Done! Eat it', why: 'The last step finishes the job.' }
    ]
  }));

  SS.add('uk-st-dm-io', SS.sort({
    title: 'In or out?', intro: 'An input goes into the gadget. An output comes out. Tap where each goes.',
    bins: [{ id: 'in', label: '⬇️ Input' }, { id: 'out', label: '⬆️ Output' }],
    cards: [
      { t: '<span class="pic">🔘</span>Pressing a button', bin: 'in', why: 'You press, the gadget feels it.' },
      { t: '<span class="pic">⌨️</span>Typing', bin: 'in', why: 'Keys send letters in.' },
      { t: '<span class="pic">📳</span>Shaking it', bin: 'in', why: 'A micro:bit can feel a shake.' },
      { t: '<span class="pic">💡</span>A light turning on', bin: 'out', why: 'Lights show you something.' },
      { t: '<span class="pic">🔊</span>A sound', bin: 'out', why: 'Sound comes out to you.' },
      { t: '<span class="pic">🖥️</span>A picture on a screen', bin: 'out', why: 'The screen shows the result.' }
    ]
  }));
})();
