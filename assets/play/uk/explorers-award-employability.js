/* Activities for the UK Explorers Employability Challenge Award guide. Award rules from the official Explorers challenge award pages on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-emp-star', SS.sequence({
    title: 'Answer with STAR', intro: 'Interviewers often ask “Tell me about a time when…”. The STAR method keeps your answer clear. Put this answer about leading a camp meal in STAR order.',
    steps: [
      { t: 'Situation: on a Unit camp, the stove for our patrol broke an hour before dinner', why: 'Set the scene in one or two sentences.' },
      { t: 'Task: I was in charge of getting eight people fed on time', why: 'Say what you had to do.' },
      { t: 'Action: I borrowed a stove from another patrol, split the jobs and changed the menu to one pot', why: 'Say what you did yourself. This is the longest part.' },
      { t: 'Result: we ate only 15 minutes late, and I now pack a spare gas canister check in our kit list', why: 'End with how it turned out and what you learned.' }
    ]
  }));
  SS.add('uk-ex-emp-rules', SS.quiz({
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
