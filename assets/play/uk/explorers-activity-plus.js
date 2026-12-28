/* Activities for the UK Explorers Activity Plus guide. Rules from the official badge page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-plus-ok', SS.sort({
    title: 'Can there be a Plus?', intro: 'Sort each badge: can it have an Activity Plus?',
    bins: [{ id: 'yes', label: 'Plus possible' }, { id: 'no', label: 'No Plus' }],
    cards: [
      { t: 'Fundraising', bin: 'yes', why: 'Fundraising Plus is one of the official examples.' },
      { t: 'Climber', bin: 'yes', why: 'Climbing Plus is an official example.' },
      { t: 'Paddle Sports, highest stage', bin: 'yes', why: 'For staged badges, the Plus goes with the highest stage.' },
      { t: 'Nights Away', bin: 'no', why: 'The official page excludes Nights Away.' },
      { t: 'Hikes Away', bin: 'no', why: 'Excluded.' },
      { t: 'Athletics', bin: 'no', why: 'Excluded.' },
      { t: 'Time on the Water', bin: 'no', why: 'Excluded.' }
    ]
  }));
})();
