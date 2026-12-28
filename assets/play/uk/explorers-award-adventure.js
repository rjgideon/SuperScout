/* Activities for the UK Explorers Adventure Challenge Award guide. Award rules from the official Explorers challenge award pages on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-adv-plan', SS.match({
    title: 'Map the hike challenge', intro: 'Maya chose to map three safe local hiking routes. Match each thing she did to the Experience Principle it shows.',
    left: 'What they did', right: 'Principle',
    pairs: [
      ['Read the Countryside Code and checked which paths are public rights of way', 'Discover', 'She learned something new.'],
      ['Walked each route herself with a friend to test it', 'Experience', 'She tried it out for real.'],
      ['Got six Explorers to walk the best route with her on a Saturday', 'Mobilise', 'She brought people together.'],
      ['Found another way round when one stile was broken', 'Solve', 'She fixed a problem.'],
      ['Drew a printable map with timings for the Unit noticeboard', 'Create', 'She made something new.'],
      ['Kept a short diary of how walking helped her stress before exams', 'Reflect', 'She looked at how it affected her own wellbeing.']
    ]
  }));
  SS.add('uk-ex-adv-rules', SS.quiz({
    title: 'Know the rules of the award', intro: 'Every Explorers challenge award works the same way. How well do you know it?',
    qs: [
      { q: 'How long do you have to finish your challenge?', a: ['Within six months of starting', 'One full year', 'As long as you like'], why: 'The official page says to choose a challenge you can complete within six months of starting.' },
      { q: 'How many of the six Experience Principles must your plan cover?', a: ['All six, with at least one thing under each', 'Any three', 'Only the ones that fit'], why: 'You plan at least one thing under each of the six principles. A challenge can lean on some more than others.' },
      { q: 'How must you record your progress?', a: ['Any way you like, such as a logbook, photos, video or a blog', 'Only in the official logbook', 'In a written essay'], why: 'The format is your choice. Scouts suggests anything from a logbook to video, audio, photos or a scrapbook.' },
      { q: 'Who do you share your evidence with?', a: ['Your leaders or fellow Explorers', 'Scouts headquarters', 'Nobody, it\u2019s private'], why: 'You share it with your leaders or other Explorers, showing how you covered each principle.' },
      { q: 'Can one activity count under more than one principle?', a: ['Yes', 'No, each needs a separate activity'], why: 'Scouts\u2019 guidance says one activity can show more than one area.' },
      { q: 'What can a finished challenge award also count towards?', a: ['The International, Community and Values part of the top awards', 'Your Hikes Away badge', 'Nothing else'], why: 'Completed challenge awards can count towards the ICV list for the Chief Scout\u2019s and King\u2019s Scout Awards.' }
    ]
  }));
})();
