/* Activities for the UK Chief Scout's Diamond Award guide. Rules from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-dia-quiz', SS.quiz({
    title: 'Diamond check', intro: 'What carries over from Platinum, and what\u2019s new?',
    qs: [
      { q: 'How many nights away are needed for Diamond?', a: ['Sixteen, with at least eight camping', 'Sixteen, all camping', 'Eight more on top of Platinum\u2019s, all camping'], why: 'Sixteen nights away, at least eight camping. Platinum nights count towards them.' },
      { q: 'You did eight nights for Platinum. Do they count?', a: ['Yes', 'No, you start again'], why: 'Nights used for Platinum count towards Diamond.' },
      { q: 'How many ICV activities does Diamond need?', a: ['Four, at least one from each area', 'Four, from any area', 'Two'], why: 'Four activities, with at least one from International, one from Community and one from Values.' },
      { q: 'How long must you be a member?', a: ['Twelve months in Explorers, Network or both', 'Twelve months in Explorers only', 'Six months'], why: 'Twelve months in Explorers, Network or both. Platinum time counts.' },
      { q: 'When must Diamond be finished?', a: ['Before your 25th birthday', 'Before you leave Explorers', 'Before you turn 18'], why: 'You can carry on into Scout Network, up to your 25th birthday.' }
    ]
  }));

  SS.add('uk-ex-dia-time', SS.quiz({
    title: 'How long for each challenge?', intro: 'Work out the timings for the Diamond challenges.',
    qs: [
      { q: 'Zara holds Platinum. How long is her volunteering?', a: ['Six months', 'Twelve months', 'Three months'], why: 'Volunteering is six months for someone who has Bronze DofE or Platinum.' },
      { q: 'Zara picks guitar and swimming. How long for each?', a: ['One for six months and the other for three', 'Both for six months', 'Both for three months'], why: 'Skill and physical: one is six months, the other three.' },
      { q: 'Tom has neither Bronze DofE nor Platinum. What changes?', a: ['He adds six months to volunteering or to the longer of skill and physical', 'Nothing changes', 'He has to do Platinum first'], why: 'Without Bronze DofE or Platinum, add six months to volunteering or to the longer of skill and physical, making twelve.' },
      { q: 'How long is the Diamond final expedition?', a: ['Three days and two nights', 'Two days and one night', 'Four days and three nights'], why: 'Diamond is three days and two nights. Platinum is two and one, King\u2019s Scout four and three.' },
      { q: 'About how much time a week does each challenge take on average?', a: ['About an hour', 'About five hours', 'A whole day'], why: 'The official page says about an hour a week on average.' }
    ]
  }));
})();
