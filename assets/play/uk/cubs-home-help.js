/* Activities for the Cubs Home Help guide (UK, ages 8 to 10½). Washing-up order from Which?, kitchen cleaning from Food Standards Scotland, hand-washing from the NHS. */
(function () {
  "use strict";
  SS.add('uk-cb-hhelp-meal', SS.sequence({
    title: 'Get ready to cook', intro: 'Put the steps for your meal in order.',
    steps: [
      { t: '📝 Plan the meal and ask about allergies', why: 'You need to know who\u2019s eating and what they can eat before you choose.' },
      { t: '🛒 Make a list and get the food', why: 'A list means nothing gets forgotten.' },
      { t: '🧼 Wash your hands and wipe the worktop', why: 'Clean hands and a clean surface stop germs getting onto food.' },
      { t: '🍳 Cook, with an adult nearby', why: 'An adult helps with anything hot or sharp.' },
      { t: '🍽️ Lay the table and serve', why: 'Serving it nicely is part of the job.' },
      { t: '🧽 Wash up and tidy away', why: 'A cook always clears up.' }
    ]
  }));

  SS.add('uk-cb-hhelp-wash', SS.sequence({
    title: 'Washing-up order', intro: 'Which goes in the bowl first? Put them in order, cleanest first.',
    steps: [
      { t: '🗑️ Scrape the food into the bin', why: 'Bits of food make the water dirty fast.' },
      { t: '🍴 Cutlery', why: 'Which? suggests cutlery first, scrubbing each piece.' },
      { t: '🥛 Glasses and cups', why: 'They\u2019re not very greasy, so they go in early while the water is clean.' },
      { t: '🍽️ Plates and bowls', why: 'Then the plates and bowls.' },
      { t: '🍳 Pots and pans', why: 'The greasiest things go last.' }
    ]
  }));

  SS.add('uk-cb-hhelp-button', SS.sequence({
    title: 'Sew on a button', intro: 'Put the sewing steps in order.',
    steps: [
      { t: '🧵 Thread the needle and knot the end', why: 'The knot stops the thread pulling through.' },
      { t: '⬆️ Come up from the back of the fabric', why: 'Start at the back so the knot is hidden.' },
      { t: '🔘 Up one hole, down the next, several times', why: 'More stitches make the button stronger.' },
      { t: '🪡 Small stitches at the back to finish', why: 'They lock the thread in place.' },
      { t: '✂️ Tie off and snip the thread', why: 'Done. Give it a gentle tug to check.' }
    ]
  }));

  SS.add('uk-cb-hhelp-tidy', SS.sort({
    title: 'Safe for me, or ask an adult?', intro: 'Some home jobs you can do yourself. Some need an adult with you.',
    bins: [{ id: 'me', label: '✅ I can do it' }, { id: 'adult', label: '🤝 Adult with me' }],
    cards: [
      { t: '<span class="pic">🛋️</span>Plump the cushions', bin: 'me', why: 'Easy and safe.' },
      { t: '<span class="pic">🧸</span>Put toys away', bin: 'me', why: 'Tidying first makes cleaning quicker.' },
      { t: '<span class="pic">🛏️</span>Make my bed', bin: 'me', why: 'You can do this every morning.' },
      { t: '<span class="pic">🧺</span>Sort the washing', bin: 'me', why: 'Check the pockets as you go.' },
      { t: '<span class="pic">🔥</span>Use the hob', bin: 'adult', why: 'Hobs are hot. An adult stays right beside you.' },
      { t: '<span class="pic">👕</span>Iron a T-shirt', bin: 'adult', why: 'Irons get very hot. An adult sets it up and stays with you.' },
      { t: '<span class="pic">🧴</span>Use a cleaning spray', bin: 'adult', why: 'An adult chooses the cleaner and reads the label with you.' },
      { t: '<span class="pic">🔪</span>Chop with a sharp knife', bin: 'adult', why: 'Sharp knives need an adult right there.' }
    ]
  }));
})();
