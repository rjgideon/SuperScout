/* Activities for the UK Explorers Survival Skills guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-surv-kit', SS.sort({
    title: 'Winter storm kit', intro: 'You’re packing a small kit for being stuck at home or in a car in a winter storm. What earns its place?',
    bins: [{ id: 'in', label: 'Pack it' }, { id: 'out', label: 'Leave it' }],
    cards: [
      { t: 'Torch with spare batteries', bin: 'in', why: 'Power cuts are common in storms.' },
      { t: 'Warm layers, hat and gloves', bin: 'in', why: 'Staying warm is the first priority.' },
      { t: 'Bottled water', bin: 'in', why: 'Supplies can be cut off.' },
      { t: 'Phone power bank', bin: 'in', why: 'So you can call for help.' },
      { t: 'A camping stove to heat the car or room', bin: 'out', why: 'Never run a stove indoors or in a car: carbon monoxide can kill.' },
      { t: 'A large cast-iron pan', bin: 'out', why: 'Heavy and not needed in a small kit.' }
    ]
  }));
  SS.add('uk-ex-surv-lost', SS.quiz({
    title: 'Lost on a hike', intro: 'What would you do?',
    qs: [
      { q: 'You realise you’re lost. What first?', a: ['Stop, stay together and think', 'Walk faster to find the path', 'Split up to search'], why: 'Stopping prevents making things worse.' },
      { q: 'How do you call for help in the UK hills?', a: ['999, ask for the police, then mountain rescue', '111', 'The landowner'], why: 'Mountain rescue is called through the police on 999.' },
      { q: 'What’s the international distress signal on a whistle?', a: ['Six blasts a minute, then a pause', 'One long blast', 'Three short blasts once'], why: 'Six blasts a minute, repeated, means help needed.' }
    ]
  }));
})();
