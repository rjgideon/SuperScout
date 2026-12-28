/* Activities for the UK Air Spotter guide. Facts from the Scouts badge page (the Aircraft Recognition List), the Scouts
   RAF designations sheet, AeroCorner (WEFT), Airbus (A380), the RAF (Chinook, Typhoon) and IWM (Spitfire). */
(function () {
  "use strict";
  SS.add('uk-aspt-weft', SS.sequence({
    title: 'WEFT in order', intro: 'Spotters look at an aircraft in the same order every time. Put the four checks in order, then the last step.',
    steps: [
      { t: 'Wings: where they join the body, and their shape', why: 'W comes first. High, mid or low, straight, swept or delta.' },
      { t: 'Engines: propeller or jet, how many and where', why: 'E is next. Under the wings, on the back of the body, or on the nose.' },
      { t: 'Fuselage: the shape of the body and any bumps', why: 'F is the body. The 747\u2019s hump is a famous clue.' },
      { t: 'Tail: how many fins, and where the flat part sits', why: 'T is last. Look for T-tails, V-tails and twin tails.' },
      { t: 'Check a second feature before you name it', why: 'One feature alone can fool you. Lots of aircraft share a T-tail.' }
    ]
  }));

  SS.add('uk-aspt-match', SS.match({
    title: 'The giveaway feature', intro: 'Match each aircraft to the feature that gives it away.', left: 'Aircraft', right: 'Giveaway', take: 5,
    pairs: [
      ['Airbus A380', 'Two decks running the whole length of the body, and four engines', 'Airbus calls it the only full-length double-deck aircraft.'],
      ['Boeing 747', 'A hump on top of the front of the body', 'The hump is one of the best-known spotting clues.'],
      ['CH-47 Chinook', 'Two big rotors, one at each end', 'Most helicopters have one main rotor. The Chinook has two.'],
      ['Supermarine Spitfire', 'A thin, rounded (elliptical) wing and one propeller', 'The elliptical wing is the Spitfire\u2019s famous shape.'],
      ['Eurofighter Typhoon', 'A triangle-shaped wing with small extra wings near the nose', 'A delta wing with canards in front.']
    ]
  }));

  SS.add('uk-aspt-log', SS.sort({
    title: 'Good spotting log?', intro: 'You\u2019re at an airport viewing area. Sort what to do.', take: 8,
    bins: [{ id: 'yes', label: 'Good spotting', hint: 'Do it' }, { id: 'no', label: 'Don\u2019t', hint: 'Unsafe or no use' }],
    cards: [
      { t: 'Write down the time, type, features and heading', bin: 'yes', why: 'That\u2019s exactly what the badge asks you to record.' },
      { t: 'Use a compass to estimate which way it\u2019s heading', bin: 'yes', why: 'Roughly north, south-west and so on is enough.' },
      { t: 'Note features you\u2019re not sure of, then check them later', bin: 'yes', why: 'Writing what you saw helps you learn the type afterwards.' },
      { t: 'Stay in the public viewing area with your adult', bin: 'yes', why: 'Viewing areas are there so you can watch safely.' },
      { t: 'Climb the fence for a better photo', bin: 'no', why: 'Never. Airside areas are restricted, and it\u2019s dangerous.' },
      { t: 'Count ten pictures of the same type in different colours as ten types', bin: 'no', why: 'The badge wants ten different types.' },
      { t: 'Shine a laser pointer at an aircraft for fun', bin: 'no', why: 'Never. The Civil Aviation Authority says a laser can dazzle a pilot, and it\u2019s a crime.' },
      { t: 'Name it from one feature only', bin: 'no', why: 'Check a second feature first.' }
    ]
  }));

  SS.add('uk-aspt-codes', SS.match({
    title: 'What do the letters mean?', intro: 'Match each RAF designation to its job.', left: 'Letters', right: 'Meaning', take: 6,
    pairs: [
      ['F', 'Fighter', 'The Typhoon started out as the Typhoon F Mk2.'],
      ['C', 'Transport', 'The first RAF Hercules was the C1.'],
      ['T', 'Training', 'T marks trainers.'],
      ['W', 'Weather', 'A Hercules adapted for weather work was the W2.'],
      ['HC', 'Helicopter cargo', 'The Chinook is an HC helicopter.'],
      ['GR', 'Ground attack, reconnaissance', 'The Harrier GR7 became the GR9 after upgrades.'],
      ['FGR', 'Fighter, ground attack, reconnaissance', 'The Typhoon FGR4 does all three.'],
      ['MRA', 'Maritime reconnaissance and attack', 'Used for aircraft that patrol the sea.']
    ]
  }));
})();
