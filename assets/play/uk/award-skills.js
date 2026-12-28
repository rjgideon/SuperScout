/* Activities for the UK Scouts Skills Challenge Award guide. Food figures from the NHS Eatwell Guide; sleep from Evelina
   London (NHS); smoking, vaping and alcohol from NHS pages; FRANK numbers from talktofrank.com; bulb steps from Home Group;
   puncture steps from Bikeability. */
(function () {
  "use strict";
  SS.add('uk-sa-ski-train', SS.sequence({
    title: 'Plan four to six weeks of training', intro: 'Put the stages of a training plan in a sensible order.',
    steps: [
      { t: 'Choose an activity and a goal you can measure', why: 'A number or a finished routine shows improvement clearly.' },
      { t: 'Test yourself and write down your starting score', why: 'You need a starting point to show you\u2019ve improved.' },
      { t: 'Agree the plan with your leader', why: 'Your leader decides whether it counts.' },
      { t: 'Train two or three times a week, recording each session', why: 'Regular sessions and a record are what the award asks for.' },
      { t: 'Test again at the end and compare', why: 'The difference is your improvement.' },
      { t: 'Show your record to your leader', why: 'They sign the part off.' }
    ]
  }));

  SS.add('uk-sa-ski-eat', SS.quiz({
    title: 'Fuel and rest', intro: 'Facts from NHS pages. Pick the best answer.',
    qs: [
      { q: 'How many portions of fruit and vegetables should you aim for each day?', a: ['At least 5', '2', 'It doesn\u2019t matter'], why: 'The Eatwell Guide says at least 5 portions of a variety.' },
      { q: 'How much fluid does the government recommend a day?', a: ['6 to 8 glasses', '1 glass', '20 glasses'], why: 'Water, lower-fat milk and sugar-free drinks all count.' },
      { q: 'How much fruit juice and smoothie, in total, is the daily limit?', a: ['150 ml', '1 litre', 'No limit, it\u2019s fruit'], why: 'Juice has free sugars that can damage teeth.' },
      { q: 'Most teenagers need about how much sleep a night?', a: ['9 to 9.5 hours', '5 hours', '14 hours'], why: 'From the Evelina London NHS sleep team.' },
      { q: 'What helps you fall asleep?', a: ['Screens away an hour before bed and a regular bedtime', 'An energy drink at 9 pm', 'Scrolling in bed until you\u2019re tired'], why: 'Light, notifications and caffeine all delay sleep.' }
    ]
  }));

  SS.add('uk-sa-ski-facts', SS.sort({
    title: 'Fact or myth?', intro: 'Sort what people say about smoking, vaping, alcohol and drugs.', take: 8,
    bins: [{ id: 'fact', label: 'Fact', hint: 'Backed by NHS or FRANK' }, { id: 'myth', label: 'Myth', hint: 'Not true' }],
    cards: [
      { t: 'Breathing other people\u2019s smoke is harmful, especially for children', bin: 'fact', why: 'The NHS says passive smoking is especially harmful for children.' },
      { t: 'Vapes are just water vapour', bin: 'myth', why: 'Most vapes contain nicotine, which is addictive.' },
      { t: 'It\u2019s against the law to sell vapes to under-18s', bin: 'fact', why: 'Adults can\u2019t buy them for under-18s either.' },
      { t: 'A little alcohol is good for a growing teenager', bin: 'myth', why: 'The Chief Medical Officers say an alcohol-free childhood is healthiest.' },
      { t: 'Drinking too much too fast can cause alcohol poisoning', bin: 'fact', why: 'It can kill. Call 999 if someone is very unwell.' },
      { t: 'You always know what\u2019s in an illegal pill', bin: 'myth', why: 'FRANK has warned of tablets containing a different, dangerous drug.' },
      { t: 'Smoking raises the risk of heart disease and stroke', bin: 'fact', why: 'As well as cancer and lung disease.' },
      { t: 'Alcohol helps you sleep better', bin: 'myth', why: 'The NHS says you sleep less deeply after drinking.' },
      { t: 'FRANK gives confidential advice on 0300 123 6600', bin: 'fact', why: 'You can also text 82111.' }
    ]
  }));

  SS.add('uk-sa-ski-home', SS.sequence({
    title: 'Change a ceiling bulb safely', intro: 'One of the home skills. Put the steps in order.',
    steps: [
      { t: 'Switch the power off', why: 'Never change a bulb with the power on.' },
      { t: 'Let the old bulb cool', why: 'Bulbs can get very hot.' },
      { t: 'Set up a sturdy stepladder, with an adult there', why: 'Not a chair or anything wobbly.' },
      { t: 'Remove the old bulb: push and twist, or unscrew', why: 'Bayonet bulbs push and twist; screw bulbs turn anti-clockwise.' },
      { t: 'Fit the new bulb the opposite way', why: 'Turn clockwise until it\u2019s firm.' },
      { t: 'Power back on, then test the switch', why: 'Check it works before you put the ladder away.' }
    ]
  }));
})();
