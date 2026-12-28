/* Activities for the UK Explorers Nature guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-nat-home', SS.match({
    title: 'Who lives here?', intro: 'Match each structure to the wildlife it helps most.',
    left: 'Structure', right: 'Wildlife',
    pairs: [
      ['Bug hotel with hollow stems', 'Solitary bees and other insects', 'Hollow stems make nesting tubes.'],
      ['Nest box with a small round hole', 'Small birds like blue tits', 'Hole size picks the bird.'],
      ['Gap at the bottom of a garden fence', 'Hedgehogs', 'Hedgehogs roam between gardens at night.'],
      ['Log pile in the shade', 'Beetles, fungi and frogs', 'Rotting wood is a habitat in itself.']
    ]
  }));
  SS.add('uk-ex-nat-impact', SS.sort({
    title: 'Help or harm?', intro: 'Sort each action by its effect on wildlife.',
    bins: [{ id: 'help', label: 'Helps wildlife' }, { id: 'harm', label: 'Harms wildlife' }],
    cards: [
      { t: 'Leaving a corner of the garden to grow wild', bin: 'help', why: 'Long grass and wildflowers feed insects.' },
      { t: 'Paving over a whole front garden', bin: 'harm', why: 'Removes habitat and increases run-off.' },
      { t: 'Keeping dogs on leads in spring near ground-nesting birds', bin: 'help', why: 'Nesting birds are easily disturbed.' },
      { t: 'Dropping litter by a river', bin: 'harm', why: 'Litter can trap and poison animals.' },
      { t: 'Switching off outside lights at night', bin: 'help', why: 'Artificial light disturbs bats and moths.' }
    ]
  }));
})();
