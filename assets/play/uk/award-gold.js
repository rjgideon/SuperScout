/* Activities for the Scouts Chief Scout's Gold Award guide (UK). From the official award page. */
(function () {
  "use strict";
  SS.add('uk-sa-gold-which', SS.sort({
    title: 'What counts for Gold?', intro: 'Sort each item: is it one of the nine challenge awards you must all complete, or a badge that could fill one of your six choices?',
    take: 9,
    bins: [{ id: 'ch', label: 'Challenge award (all 9 needed)' }, { id: 'bd', label: 'Badge choice (any 6)' }],
    cards: [
      { t: 'Expedition', bin: 'ch', why: 'Expedition is one of the nine Scouts challenge awards.' },
      { t: 'Creative', bin: 'ch', why: 'Creative is one of the nine challenge awards.' },
      { t: 'Team Leader', bin: 'ch', why: 'Team Leader is a challenge award.' },
      { t: 'World', bin: 'ch', why: 'World is a challenge award.' },
      { t: 'Personal', bin: 'ch', why: 'Personal is a challenge award.' },
      { t: 'Outdoors', bin: 'ch', why: 'Outdoors is a challenge award.' },
      { t: 'Camper', bin: 'bd', why: 'Camper is an activity badge, so it can be one of your six.' },
      { t: 'Nights Away', bin: 'bd', why: 'Nights Away is a staged activity badge. Staged badges count as choices.' },
      { t: 'Navigator', bin: 'bd', why: 'Navigator is a staged activity badge.' },
      { t: 'Chef', bin: 'bd', why: 'Chef is an activity badge.' },
      { t: 'Hill Walker', bin: 'bd', why: 'Hill Walker is an activity badge.' }
    ]
  }));

  SS.add('uk-sa-gold-count', SS.quiz({
    title: 'Gold Award check', intro: 'Do you know exactly what the award asks?',
    qs: [
      { q: 'How many challenge awards are needed?', a: ['All nine', 'Any six', 'Seven'], why: 'All nine Scouts challenge awards are needed.' },
      { q: 'How many activity or staged activity badges?', a: ['Six of your choice', 'Nine set ones', 'Four'], why: 'Any six activity or staged activity badges.' },
      { q: 'Can a badge earned outside Troop meetings count?', a: ['Yes', 'No'], why: 'The official page says badges can be earned outside meetings or through your normal programme.' },
      { q: 'You move to Explorers with two parts left. What happens?', a: ['You can finish them in your first term in the Explorer Unit', 'You have to start again'], why: 'The official page allows the first Explorer term to finish off.' },
      { q: 'Which award can you wear until you get the Gold?', a: ['Chief Scout\u2019s Silver Award', 'Chief Scout\u2019s Bronze Award'], why: 'The Silver Award can be worn until the Gold is achieved.' }
    ]
  }));

  SS.add('uk-sa-gold-plan', SS.sequence({
    title: 'Build a Gold Award plan', intro: 'Put the planning steps in a sensible order.',
    steps: [
      { t: 'List the nine challenge awards and six badge slots', why: 'You can\u2019t plan what you haven\u2019t listed.' },
      { t: 'Mark what is already finished', why: 'Earlier work counts, so start from where you are.' },
      { t: 'Check the Troop programme and upcoming camps', why: 'Camps and expeditions cover several parts at once.' },
      { t: 'Choose six badges that fit around them', why: 'Badges that match planned activities are quicker to finish.' },
      { t: 'Set a next step and rough date for each open part', why: 'A clear next step stops things stalling.' },
      { t: 'Review the plan with your leader each term', why: 'Leaders sign parts off and can help you spot gaps.' }
    ]
  }));
})();
