/* Activities for the UK Digital Maker guide (stages 3 and 4). micro:bit inputs and outputs from the micro:bit Educational
   Foundation's "Meet your micro:bit"; the simulator and download steps from Microsoft MakeCode; LED polarity and the resistor
   rule from Electronics Club; colour and contrast (4.5:1, 3:1) from the Department for Education accessibility guidance. */
(function () {
  "use strict";
  SS.add('uk-dm-build', SS.sequence({
    title: 'From idea to gadget', intro: 'Your patrol wants a timer for knot races. Put the maker\u2019s steps in a sensible order.',
    steps: [
      { t: 'Ask the patrol what the timer needs to do', why: 'Start with the people who\u2019ll use it.' },
      { t: 'Write the need in one sentence', why: '\u201cWe need a timer that starts on a button and shows the seconds.\u201d Now everyone agrees what you\u2019re making.' },
      { t: 'Write the steps the program must follow, in plain words', why: 'Planning before coding saves hours of muddle.' },
      { t: 'Code the smallest version and try it in the simulator', why: 'MakeCode\u2019s simulator lets you test without the board.' },
      { t: 'Download it to the micro:bit and test it for real', why: 'Real buttons and real people find new bugs.' },
      { t: 'Fix the bugs and note them in your maker\u2019s log', why: 'Your log becomes the \u201cwhat went wrong\u201d part of your presentation.' },
      { t: 'Use it at a Troop meeting and ask what to improve', why: 'Using it in Scouting is part of the badge, and feedback makes it better.' }
    ]
  }));

  SS.add('uk-dm-code', SS.match({
    title: 'Coding ideas, Scout style', intro: 'Match each coding idea to the bit of a patrol points counter that uses it.', left: 'Idea', right: 'In the points counter', take: 5,
    pairs: [
      ['Variable', 'A box called points that starts at 0', 'A variable holds a value that can change.'],
      ['Input', 'Pressing button A', 'Information going into the program.'],
      ['Output', 'Showing the score on the LED display', 'Results coming out of the program.'],
      ['Selection (if)', 'If points reach 10, play a tune', 'The program only does it when the condition is true.'],
      ['Loop', 'Keep checking for button presses, forever', 'Repeating the same steps again and again.'],
      ['Sequence', 'Add 1 to points, then show the new score', 'Order matters: show it before adding and the display is one behind.']
    ]
  }));

  SS.add('uk-dm-io', SS.sort({
    title: 'Input or output?', intro: 'Your micro:bit gadget senses things and does things. Sort each part.', take: 10,
    bins: [{ id: 'in', label: 'Input', hint: 'Information in' }, { id: 'out', label: 'Output', hint: 'Something happens' }],
    cards: [
      { t: 'Button A', bin: 'in', why: 'Pressing a button sends a signal into your program.' },
      { t: 'The LED display showing a tick', bin: 'out', why: 'The display shows pictures, numbers and scrolling text.' },
      { t: 'The accelerometer noticing a shake', bin: 'in', why: 'It senses movement, like shaking the board.' },
      { t: 'A buzzer playing a tune', bin: 'out', why: 'Sound is an output.' },
      { t: 'The light sensor checking how dark it is', bin: 'in', why: 'The LED display can work as a light sensor too.' },
      { t: 'Touching a pin', bin: 'in', why: 'Pins can be used as touch inputs.' },
      { t: 'An extra LED clipped to a pin lighting up', bin: 'out', why: 'Your code switches it on.' },
      { t: 'The microphone hearing a clap (micro:bit V2)', bin: 'in', why: 'The V2 board can react to loud sounds.' },
      { t: 'A small motor turning', bin: 'out', why: 'Motors make movement happen.' },
      { t: 'The touch logo (micro:bit V2)', bin: 'in', why: 'Another V2 input you can code.' }
    ]
  }));

  SS.add('uk-dm-safe', SS.quiz({
    title: 'Safe making', intro: 'You\u2019re wiring up your gadget. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'You want an extra LED. How do you connect it?', a: ['With a resistor in series to limit the current', 'Straight onto the battery', 'Straight onto the mains'], why: 'Electronics Club says never connect an LED directly to a battery or power supply.' },
      { q: 'The LED won\u2019t light. What\u2019s the first thing to check?', a: ['That it\u2019s the right way round: long leg to positive', 'Buy a new board', 'Add a bigger battery'], why: 'LEDs only work one way round. The short leg, by the flat side, is negative.' },
      { q: 'You want to test your code but the board is at the Scout hut.', a: ['Run it in the MakeCode simulator', 'Wait until next week', 'Guess and hope'], why: 'The simulator lets you test without hardware.' },
      { q: 'The gadget will be used outdoors at camp.', a: ['Put it in a case that keeps rain and knocks out', 'Leave the board bare so it cools', 'Wrap it in wet paper'], why: 'Electronics and water don\u2019t mix. Think about where it\u2019ll be used.' },
      { q: 'You need more power than the battery pack gives.', a: ['Ask your leader before using anything from the mains', 'Cut open a phone charger', 'Join lots of batteries together to see what happens'], why: 'Mains electricity can kill. Follow your kit\u2019s instructions and get an adult\u2019s help.' },
      { q: 'A wire gets hot while you\u2019re testing.', a: ['Disconnect the power straight away and check the wiring', 'Keep going, it\u2019ll cool down', 'Hold it to see how hot it gets'], why: 'Heat is a warning sign that something is wired wrong. Power off first, then check it with an adult.' }
    ]
  }));

  SS.add('uk-dm-graphic', SS.sort({
    title: 'Clear graphic or confusing?', intro: 'You\u2019re designing the screens and labels for your gadget. Which choices help people use it?', take: 8,
    bins: [{ id: 'good', label: 'Clear' }, { id: 'bad', label: 'Confusing', hint: 'Rethink it' }],
    cards: [
      { t: 'A big arrow on the 5 by 5 LED display', bin: 'good', why: 'Simple shapes work on tiny screens.' },
      { t: 'A detailed face with eyebrows and freckles on the 5 by 5 LEDs', bin: 'bad', why: 'Too much detail for 25 dots. Keep it simple.' },
      { t: 'A red button with the word STOP on it', bin: 'good', why: 'Colour plus a word means people who can\u2019t see red still understand.' },
      { t: 'Green means go, red means stop, and no words at all', bin: 'bad', why: 'Don\u2019t rely on colour alone. Some people can\u2019t tell red from green.' },
      { t: 'Dark text on a pale background', bin: 'good', why: 'Strong contrast is easiest to read. Aim for at least 4.5:1 for normal text.' },
      { t: 'Pale yellow text on a white label', bin: 'bad', why: 'Light text on a pale background is hard to read.' },
      { t: 'A logo you drew yourself for your patrol', bin: 'good', why: 'Your own art, so you can use it freely.' },
      { t: 'A famous game character copied from the internet', bin: 'bad', why: 'You need permission to use other people\u2019s characters and logos. Draw your own.' },
      { t: 'Large, simple numbers for the score', bin: 'good', why: 'A score has to be read quickly from across the room.' }
    ]
  }));
})();
