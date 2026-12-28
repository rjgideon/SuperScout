/* Activities for the UK Explorers Chef guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-chef-safe', SS.sort({
    title: 'Safe or risky?', intro: 'Sort each kitchen habit.',
    bins: [{ id: 'safe', label: 'Safe habit' }, { id: 'risky', label: 'Risky habit' }],
    cards: [
      { t: 'Washing hands after touching raw chicken', bin: 'safe', why: 'Raw poultry can carry germs that spread on hands.' },
      { t: 'Using a separate board for raw meat', bin: 'safe', why: 'This stops cross-contamination.' },
      { t: 'Checking chicken is steaming hot with no pink inside', bin: 'safe', why: 'Proper cooking kills harmful bacteria.' },
      { t: 'Picking the nuts off a dish for a guest with a nut allergy', bin: 'risky', why: 'Even a trace can cause a reaction. Make a separate dish.' },
      { t: 'Leaving cooked rice out in the sun all afternoon at camp', bin: 'risky', why: 'Cooked food should be cooled and chilled quickly.' },
      { t: 'Washing raw chicken under the tap', bin: 'risky', why: 'Washing raw chicken splashes germs around. Just cook it properly.' }
    ]
  }));
  SS.add('uk-ex-chef-allergy', SS.quiz({
    title: 'Allergy check', intro: 'Cooking for a group means cooking for allergies.',
    qs: [
      { q: 'How many main allergens must be shown on UK food labels?', a: ['14', '6', '30'], why: 'UK law names 14 main allergens, shown in bold or similar on ingredient lists.' },
      { q: 'What does "may contain" on a packet mean?', a: ['There’s a risk of cross-contamination', 'It definitely contains it', 'Nothing useful'], why: 'It warns that the allergen might have got in during production.' },
      { q: 'A competitor has a milk allergy. What’s the safest plan?', a: ['Make their dish first with clean kit and check every label', 'Use the same spoons, but wipe them', 'Just leave out the cheese'], why: 'Separate kit, clean surfaces and label checks keep it safe.' }
    ]
  }));
})();
