/* Activities for the UK Explorers Life Skills guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-life-label', SS.match({
    title: 'Read the care label', intro: 'Match each care symbol, described in words, to what it means.',
    left: 'Symbol', right: 'Meaning',
    pairs: [
      ['A washtub with 30 in it', 'Machine wash at 30°C', 'The number is the wash temperature to use.'],
      ['A washtub with a hand in it', 'Hand wash only', 'No machine.'],
      ['A crossed-out triangle', 'Don’t use bleach', 'A cross always means don’t.'],
      ['A square with a circle inside', 'Can go in the tumble dryer', 'Dots inside show the heat.'],
      ['A crossed-out iron', 'Don’t iron', 'Ironing could melt or damage it.']
    ]
  }));
  SS.add('uk-ex-life-budget', SS.sort({
    title: 'Needs or wants?', intro: 'Sort each item in a student’s monthly budget.',
    bins: [{ id: 'need', label: 'Essential' }, { id: 'want', label: 'Nice to have' }],
    cards: [
      { t: 'Bus fare to college', bin: 'need', why: 'You need to get there.' },
      { t: 'Phone contract', bin: 'need', why: 'Most people count a basic phone plan as essential.' },
      { t: 'Food for the week', bin: 'need', why: 'Essential.' },
      { t: 'A third streaming subscription', bin: 'want', why: 'Easy to cut when money’s tight.' },
      { t: 'New trainers when your old ones are fine', bin: 'want', why: 'Nice, but not essential.' },
      { t: 'Takeaway coffee every day', bin: 'want', why: 'Small daily costs add up fast.' }
    ]
  }));
})();
