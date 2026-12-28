/* Activities for the UK Scouts Creative Challenge Award guide. Parts and examples from the official award page;
   online rules from Childnet's SMART rules. */
(function () {
  "use strict";
  SS.add('uk-sa-cre-sort', SS.sort({
    title: 'Which part could it cover?', intro: 'Each idea fits best in one part of the award. Sort them as you plan.', take: 9,
    bins: [{ id: 'act', label: 'Part 1: a creative activity' }, { id: 'promo', label: 'Part 3: promotes Scouting' }, { id: 'model', label: 'Part 4: model or useful item' }, { id: 'perf', label: 'Part 6: a performance' }],
    cards: [
      { t: 'A needlework session making a camp blanket patch', bin: 'act', why: 'Needlework is one of the examples of a creative activity.' },
      { t: 'A street dance workshop', bin: 'act', why: 'Dance is on the list of creative activities.' },
      { t: 'Cooking a new dish at camp', bin: 'act', why: 'Cooking counts as a creative activity.' },
      { t: 'A poster for the Group\u2019s summer fair', bin: 'promo', why: 'It promotes a Scouting event.' },
      { t: 'A one-minute video about camp to show new families', bin: 'promo', why: 'It promotes a Scouting activity.' },
      { t: 'A model bridge from lolly sticks and card', bin: 'model', why: 'A model from simple or recycled materials.' },
      { t: 'A wooden bird box for the hut', bin: 'model', why: 'A useful item made from wood.' },
      { t: 'A sketch at the campfire', bin: 'perf', why: 'A campfire sketch is one of the examples.' },
      { t: 'Playing in the Group concert', bin: 'perf', why: 'Concerts count as a performance.' },
      { t: 'Magic tricks at the parents\u2019 evening', bin: 'perf', why: 'Magic tricks are on the list.' }
    ]
  }));

  SS.add('uk-sa-cre-promo', SS.sequence({
    title: 'Make a poster that works', intro: 'Put the steps for a poster about your Troop\u2019s fundraising event in order.',
    steps: [
      { t: 'Decide who the poster is for', why: 'A poster for new families looks different from one for your own Troop.' },
      { t: 'Check the facts with your leader: what, when, where, cost', why: 'A wrong date ruins a good poster.' },
      { t: 'Sketch a layout with one big picture and a short headline', why: 'People glance at posters for a few seconds.' },
      { t: 'Use the Group\u2019s contact details, never your own', why: 'Keeps your private details private.' },
      { t: 'Show your leader a draft and fix what they spot', why: 'A second pair of eyes catches mistakes.' },
      { t: 'Print or share it where your audience will see it', why: 'The poster only works if people see it.' }
    ]
  }));

  SS.add('uk-sa-cre-safe', SS.quiz({
    title: 'Creating online, safely', intro: 'You\u2019re making and sharing things online for part 5. What\u2019s the safest choice?', take: 5,
    qs: [
      { q: 'Your patrol video shows your school logo on your jumper.', a: ['Re-film it or blur the logo before you share it', 'Share it, nobody will notice', 'Add your full name in the title too'], why: 'A school logo tells strangers where to find you. Keep private details private.' },
      { q: 'Someone you don\u2019t know comments that they love your art and asks to meet.', a: ['Don\u2019t reply, and tell a trusted adult', 'Agree to meet in a busy place', 'Send them your number to chat'], why: 'Never meet people you only know online.' },
      { q: 'A stranger sends a file called \u201cfree music app\u201d.', a: ['Don\u2019t open it, and delete it', 'Open it to see', 'Forward it to friends'], why: 'Files from strangers can contain viruses or upsetting things.' },
      { q: 'A website says a famous singer has quit music. What do you do before you share it?', a: ['Check a reliable news site first', 'Share it quickly before anyone else', 'Believe it because it has photos'], why: 'Not everything online is true.' },
      { q: 'You want to post a photo of your friends at camp.', a: ['Ask them, and check with your leader first', 'Post it, they\u2019re your friends', 'Post it with their names tagged'], why: 'Ask before you share anyone else\u2019s picture.' }
    ]
  }));
})();
