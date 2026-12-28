/* Activities for the UK Explorers Leadership guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-ld-style', SS.match({
    title: 'Pick the style', intro: 'Match each situation to the style that fits best.',
    left: 'Situation', right: 'Style',
    pairs: [
      ['A tent pole snaps in a storm and everyone needs to act now', 'Telling', 'Quick, clear instructions keep people safe.'],
      ['New Explorers are learning to pitch a tent for the first time', 'Coaching', 'Explain and support while they learn.'],
      ['Your experienced team is choosing next term’s programme', 'Sharing', 'Decide together.'],
      ['Seasoned cooks are running the camp kitchen', 'Handing over', 'Trust them and step back.']
    ]
  }));
  SS.add('uk-ex-ld-feedback', SS.quiz({
    title: 'Leading well', intro: 'Quick questions on everyday leadership.',
    qs: [
      { q: 'Two team members disagree. What first?', a: ['Hear both sides, then decide and explain why', 'Pick your friend’s side', 'Ignore it'], why: 'Listening first keeps trust even when someone doesn’t get their way.' },
      { q: 'How do you get useful feedback?', a: ['Ask specific questions, like what to change', 'Ask "was I good?"', 'Don’t ask, it’s awkward'], why: 'Specific questions get specific answers.' },
      { q: 'Before fundraising for a charity, what should you do?', a: ['Get advice on the rules', 'Just start collecting', 'Ask strangers online for money'], why: 'The official page says to get advice first.' }
    ]
  }));
})();
