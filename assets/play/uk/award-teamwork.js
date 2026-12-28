/* Activities for the UK Scouts Teamwork Challenge Award guide. Requirements from the official award page; forum
   description from the Scouts youth shaped guidance. The team roles are our own simple examples. */
(function () {
  "use strict";
  SS.add('uk-sa-tw-roles', SS.match({
    title: 'Who\u2019s doing what?', intro: 'Match what each team member does to the role it shows.', left: 'In the team', right: 'Role',
    pairs: [
      ['Keeps checking the time and the plan', 'Leader', 'Keeping everyone on track.'],
      ['Suggests using the tarp as a ramp', 'Ideas person', 'New ways to solve the problem.'],
      ['Gets the lashings tied while others talk', 'Doer', 'Practical jobs done.'],
      ['Notices a missing tent peg before it\u2019s dark', 'Checker', 'Spotting mistakes early.'],
      ['Makes sure the quiet Scout gets a turn', 'Encourager', 'Including everyone.']
    ]
  }));

  SS.add('uk-sa-tw-plan', SS.sort({
    title: 'Which requirement does it cover?', intro: 'Sort these into the part of the award they help with.', take: 8,
    bins: [{ id: 'goal', label: 'Team goal (part 1)' }, { id: 'roles', label: 'Different teams (part 2)' }, { id: 'build', label: 'New team building (part 3)' }, { id: 'forum', label: 'Forum (part 4)' }],
    cards: [
      { t: 'Your Patrol cooks dinner together at camp', bin: 'goal', why: 'A Scout team working to a goal.' },
      { t: 'Your Patrol builds a raft at a water activity centre', bin: 'goal', why: 'Another real goal with your Scout team.' },
      { t: 'Explaining you were goalkeeper and captain for your football team', bin: 'roles', why: 'A different team and your role in it.' },
      { t: 'Explaining your part in a school science project', bin: 'roles', why: 'Teams outside Scouts count here.' },
      { t: 'A blindfold trust walk you\u2019ve never done before', bin: 'build', why: 'New to you, and needs teamwork.' },
      { t: 'Crossing a pretend river on four stepping stones as a Patrol', bin: 'build', why: 'A classic team-building challenge.' },
      { t: 'Suggesting a summer camp idea at the Troop forum', bin: 'forum', why: 'Expressing your view on an item.' },
      { t: 'Voting and saying why you prefer a hike to a swim night', bin: 'forum', why: 'Taking an active part in a forum.' }
    ]
  }));

  SS.add('uk-sa-tw-forum', SS.quiz({
    title: 'At the forum', intro: 'What\u2019s the best way to take part?',
    qs: [
      { q: 'You don\u2019t like any of the camp ideas on the list.', a: ['Say so politely and suggest one of your own', 'Stay silent and complain later', 'Mock the ideas'], why: 'Expressing your view is the point of a forum.' },
      { q: 'Someone you disagree with is talking.', a: ['Listen, then give your view respectfully', 'Talk over them', 'Roll your eyes'], why: 'Good forums need everyone to feel heard.' },
      { q: 'You feel too nervous to speak in front of the whole Troop.', a: ['Write your idea on a sticky note or tell your Patrol Leader to share it, and talk to your leader', 'Skip all forums', 'Pretend you have no views'], why: 'Leaders can help adapt how you take part.' },
      { q: 'How many forums does the award ask you to take part in?', a: ['At least four', 'One', 'Ten'], why: 'Four, giving your view on at least one item each time.' }
    ]
  }));
})();
