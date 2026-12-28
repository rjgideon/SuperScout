/* Activities for the Cubs Chief Scout's Silver Award guide (UK, ages 8 to 10 and a half). Picture first. From the official award page. */
(function () {
  "use strict";
  SS.add('uk-cb-silver-which', SS.sort({
    title: 'Challenge award or badge?', intro: 'Sort each one. Which do you need all of, and which do you choose?',
    bins: [{ id: 'ch', label: '🏅 Challenge award (do all 7)' }, { id: 'bd', label: '🎖️ Badge (pick any 6)' }],
    cards: [
      { t: '<span class="pic">🌍</span>Our World', bin: 'ch', why: 'Our World is one of the seven Cub challenge awards.' },
      { t: '<span class="pic">🛠️</span>Our Skills', bin: 'ch', why: 'Our Skills is a challenge award.' },
      { t: '<span class="pic">🏕️</span>Our Outdoors', bin: 'ch', why: 'Our Outdoors is a challenge award.' },
      { t: '<span class="pic">🧭</span>Our Adventure', bin: 'ch', why: 'Our Adventure is a challenge award.' },
      { t: '<span class="pic">📣</span>Team Leader', bin: 'ch', why: 'Team Leader is a challenge award.' },
      { t: '<span class="pic">⭐</span>Personal', bin: 'ch', why: 'Personal is a challenge award.' },
      { t: '<span class="pic">🍳</span>Chef', bin: 'bd', why: 'Chef is an activity badge you can choose.' },
      { t: '<span class="pic">🏊</span>Swimmer', bin: 'bd', why: 'Swimmer is a staged activity badge. Staged badges count too.' },
      { t: '<span class="pic">🔭</span>Space', bin: 'bd', why: 'Space is an activity badge you can choose.' }
    ]
  }));

  SS.add('uk-cb-silver-count', SS.quiz({
    title: 'Silver Award check', intro: 'How well do you know what the award asks?',
    qs: [
      { q: '<span class="pic">🏅</span>How many challenge awards do you need?', a: ['All 7', '4', '6'], why: 'All seven Cub challenge awards are needed.' },
      { q: '<span class="pic">🎖️</span>How many badges do you choose?', a: ['6', '4', '9'], why: 'Any six activity or staged activity badges.' },
      { q: '<span class="pic">🏠</span>Can a badge you did outside Pack meetings count?', a: ['Yes', 'No'], why: 'The official page says badges done outside meetings can count.' },
      { q: '<span class="pic">🗺️</span>Moved on to Scouts before you finished?', a: ['Finish in your first Troop term', 'You lose it'], why: 'You can finish in your first term in the Scout Troop.' },
      { q: '<span class="pic">🧠</span>Who should choose your goals?', a: ['You, with your leader', 'Only your parent or carer'], why: 'Cubs are meant to take charge of their own award.' }
    ]
  }));

  SS.add('uk-cb-silver-plan', SS.sequence({
    title: 'Plan your Silver Award', intro: 'Put the steps of a good plan in order.',
    steps: [
      { t: '📋 List the 7 challenge awards and your 6 badges', why: 'Write down everything the award needs.' },
      { t: '✔️ Tick what you have already done', why: 'You may have done more than you think.' },
      { t: '🎯 Pick your next goal', why: 'Choose one challenge or badge to work on now.' },
      { t: '💬 Tell your leader your idea', why: 'Suggesting what to do next is part of taking charge.' },
      { t: '🙌 Do it, then check it off with your leader', why: 'Leaders agree when each part is done.' },
      { t: '🔁 Pick the next goal', why: 'Keep going until everything is ticked.' }
    ]
  }));
})();
