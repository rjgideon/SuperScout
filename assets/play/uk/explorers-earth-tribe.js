/* Activities for the UK Earth Tribe Award guide. Pathways from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-et-path', SS.sort({
    title: 'Which pathway?', intro: 'Sort each project idea into the Earth Tribe pathway it fits.',
    bins: [{ id: 'nat', label: 'Champions for Nature' }, { id: 'sol', label: 'Go Solar' }, { id: 'tide', label: 'Tide Turners' }],
    cards: [
      { t: 'Planting a wildflower strip for pollinators', bin: 'nat', why: 'Helping biodiversity.' },
      { t: 'Cutting the Scout hut\u2019s energy use', bin: 'sol', why: 'Using less energy.' },
      { t: 'Swapping single-use plastic at camp for reusables', bin: 'tide', why: 'Tackling plastic waste.' },
      { t: 'A survey of birds in the local park', bin: 'nat', why: 'Understanding nature.' },
      { t: 'Fitting a solar panel to charge camp lights', bin: 'sol', why: 'Renewable energy.' },
      { t: 'A beach clean and a talk on where the litter came from', bin: 'tide', why: 'Waste and its causes.' }
    ]
  }));
})();
