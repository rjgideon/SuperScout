/* Activities for the UK Scouts Personal Challenge Award guide. Example challenges are from the official award page,
   in our own words. These help Scouts choose and plan; the leader agrees the challenges and decides when they are done. */
(function () {
  "use strict";
  SS.add('uk-sa-per-good', SS.sort({
    title: 'Clear challenge or too fuzzy?', intro: 'A good challenge says what, how long, and how your leader will know. Sort these ideas.', take: 8,
    bins: [{ id: 'clear', label: 'Clear and finishable', hint: 'Ready to agree with your leader' }, { id: 'fuzzy', label: 'Too fuzzy', hint: 'Needs more detail' }],
    cards: [
      { t: 'Do the washing-up at home every evening for two weeks', bin: 'clear', why: 'It says what, and when it ends.' },
      { t: 'Be nicer', bin: 'fuzzy', why: 'Nice how, to whom, for how long? Your leader can\u2019t tell when it\u2019s done.' },
      { t: 'Give a five-minute talk to my Patrol about my hobby before half term', bin: 'clear', why: 'A clear task and a deadline.' },
      { t: 'Get fit', bin: 'fuzzy', why: 'Turn it into something you can measure, like an hour of activity a day over the summer.' },
      { t: 'No games console for one whole week, starting Monday', bin: 'clear', why: 'Clear rule, clear end.' },
      { t: 'Learn some stuff', bin: 'fuzzy', why: 'Which stuff? Learning to fingerspell and sign 20 words is a challenge.' },
      { t: 'Bring my full uniform and kit to every meeting this term', bin: 'clear', why: 'Your leader can see it each week.' },
      { t: 'Try harder at school', bin: 'fuzzy', why: 'Pick one thing, like handing in homework on time for a term.' },
      { t: 'Organise a cake sale for a local charity before Easter', bin: 'clear', why: 'One event, one date, easy to check.' },
      { t: 'Do more for others sometime', bin: 'fuzzy', why: 'Name who, what and when.' }
    ]
  }));

  SS.add('uk-sa-per-steps', SS.sequence({
    title: 'From idea to award', intro: 'Put the stages of one personal challenge in order.',
    steps: [
      { t: 'Think of something you find hard but could do with effort', why: 'The challenge has to stretch you.' },
      { t: 'Check it\u2019s different from your Beaver and Cub challenges', why: 'The official page says Scouts challenges must be new ones.' },
      { t: 'Write it as one sentence: what, how long, how your leader will know', why: 'A clear challenge is one you can finish.' },
      { t: 'Agree it with your leader', why: 'Your leader agrees both challenges before you start.' },
      { t: 'Start, and keep a simple record', why: 'A record keeps you going and shows the effort.' },
      { t: 'Show your leader, who decides it\u2019s complete', why: 'Leaders sign off the award.' }
    ]
  }));

  SS.add('uk-sa-per-stuck', SS.quiz({
    title: 'When a challenge gets hard', intro: 'Halfway through, things go wrong. What\u2019s the best move?',
    qs: [
      { q: 'You\u2019ve missed two days of your daily exercise challenge.', a: ['Start again tomorrow and tell your leader if the plan needs changing', 'Give up. It\u2019s ruined', 'Pretend you didn\u2019t miss them'], why: 'Effort over time counts, and honesty keeps the award worth having.' },
      { q: 'Your challenge turns out to be far too easy.', a: ['Talk to your leader about making it harder', 'Keep quiet and finish early', 'Swap to something even easier'], why: 'The point is to stretch yourself.' },
      { q: 'An injury means you can\u2019t do your running challenge.', a: ['Tell your leader so the challenge can be adapted or changed', 'Run anyway', 'Drop the award'], why: 'The official page says requirements can be adapted to each young person.' },
      { q: 'You keep forgetting your phone-free week.', a: ['Ask someone at home to keep your phone, and put a note where you\u2019d reach for it', 'Decide it doesn\u2019t matter', 'Hide the phone in your pocket'], why: 'Getting help and changing your surroundings makes habits easier.' }
    ]
  }));
})();
