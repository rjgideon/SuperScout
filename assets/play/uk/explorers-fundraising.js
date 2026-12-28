/* Activities for the UK Explorers Fundraising guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-fund-maths', SS.quiz({
    title: 'Fundraiser maths', intro: 'Is it worth it?',
    qs: [
      { q: 'Cakes cost £30 to make. You sell 60 at £1.50. Profit?', a: ['£60', '£90', '£30'], why: '60 × 1.50 = 90, minus 30 = 60.' },
      { q: 'Who should count and record the money?', a: ['Two people, with an adult agreeing how', 'Whoever is free', 'Nobody, just bank it'], why: 'Two people counting protects everyone.' },
      { q: 'You’re selling cakes with nuts. What must you do?', a: ['Label the allergens clearly', 'Nothing', 'Hide the label'], why: 'Food for sale needs allergen information.' }
    ]
  }));
})();
