/* Activities for the UK Scouts Team Leader Challenge Award guide. Requirements from the official award page;
   Patrol Leaders' Council steps from the Scouts "Run a Patrol Leaders' Council" activity page. */
(function () {
  "use strict";
  SS.add('uk-sa-tl-lead', SS.sort({
    title: 'Before, during or after?', intro: 'You\u2019re leading a team at an all-day event. When does each job happen?', take: 9,
    bins: [{ id: 'before', label: 'Before you start' }, { id: 'during', label: 'During the task' }, { id: 'after', label: 'Afterwards' }],
    cards: [
      { t: 'Find out the goal and how long you have', bin: 'before', why: 'You can\u2019t plan without the goal.' },
      { t: 'Share the jobs so everyone has one', bin: 'before', why: 'Everyone joins in from the start.' },
      { t: 'Ask if anyone has worries or needs', bin: 'before', why: 'Looking after the whole team starts early.' },
      { t: 'Check everyone has had water and food', bin: 'during', why: 'A tired, hungry team struggles.' },
      { t: 'Spot that you\u2019re behind and change the plan', bin: 'during', why: 'Change early, not at the last minute.' },
      { t: 'Show a struggling Scout how, then let them try', bin: 'during', why: 'Help without taking over.' },
      { t: 'Thank the team and say what went well', bin: 'after', why: 'People remember being thanked.' },
      { t: 'Ask your leader what you could do better', bin: 'after', why: 'Good leaders learn each time.' },
      { t: 'Check the goal was met', bin: 'after', why: 'Achieving the goal is part of the requirement.' }
    ]
  }));

  SS.add('uk-sa-tl-welcome', SS.quiz({
    title: 'A new Scout arrives', intro: 'How would a good team leader handle it?',
    qs: [
      { q: 'A new Scout stands on their own at the start of the meeting.', a: ['Say hello, learn their name and introduce them to your Patrol', 'Wait for them to come over', 'Leave it to the adults'], why: 'A friendly first minute makes a big difference.' },
      { q: 'They don\u2019t know what to bring to camp.', a: ['Go through the kit list with them and point them to who can help', 'Tell them they\u2019ll work it out', 'Laugh about it'], why: 'Helping them understand what\u2019s expected is the requirement.' },
      { q: 'They seem quiet after three weeks.', a: ['Check in privately and ask how it\u2019s going', 'Ignore it', 'Mention it in front of everyone'], why: 'A private chat is kinder and more honest.' },
      { q: 'Your Patrol keeps using in-jokes the new Scout doesn\u2019t get.', a: ['Explain them or change the joke so they\u2019re included', 'Carry on, they\u2019ll catch up', 'Tell them they\u2019re not one of you yet'], why: 'Being part of the Troop means being included.' }
    ]
  }));

  SS.add('uk-sa-tl-voice', SS.sequence({
    title: 'Speak for your Patrol', intro: 'Put the steps of representing your Patrol in order.',
    steps: [
      { t: 'Find out what the meeting will discuss', why: 'Then you know what to ask your Patrol.' },
      { t: 'Gather your Patrol\u2019s views: chat, vote or sticky notes', why: 'You speak for them, so hear them first.' },
      { t: 'At the Patrol Leaders\u2019 Council, share their views, not only yours', why: 'Representing means passing on what others think.' },
      { t: 'Note what was decided and why', why: 'You\u2019ll need it to report back accurately.' },
      { t: 'Report back to your Patrol', why: 'The official page asks you to report back afterwards.' }
    ]
  }));
})();
