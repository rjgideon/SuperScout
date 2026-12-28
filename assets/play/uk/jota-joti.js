/* Activities for the UK JOTA-JOTI guide. Event facts and supervision rules from scouts.org.uk; the phonetic
   alphabet from NATO. */
(function () {
  "use strict";
  SS.add('uk-jj-phonetic', SS.quiz({
    title: 'Spell it on the radio', intro: 'The signal is crackly. Choose the right phonetic spelling each time.', take: 6,
    qs: [
      { q: 'How do you spell the name SAM?', a: ['Sierra Alfa Mike', 'Sugar Apple Mother', 'Sierra Apple Mike'], why: 'S is Sierra, A is Alfa, M is Mike.' },
      { q: 'Which word stands for B?', a: ['Bravo', 'Baker', 'Bobby'], why: 'Bravo. Older alphabets used other words, which is why one standard was agreed.' },
      { q: 'Your Group is in YORK. Spell it.', a: ['Yankee Oscar Romeo Kilo', 'Yellow Orange Red Kite', 'Yankee Oscar Romeo Kite'], why: 'Y Yankee, O Oscar, R Romeo, K Kilo.' },
      { q: 'Which word stands for N?', a: ['November', 'Nancy', 'Number'], why: 'November was the code word for N that the world aviation body approved.' },
      { q: 'Why use these words at all?', a: ['Letters like B, D, P and T sound alike on a crackly line', 'They sound more exciting', 'Radios can\u2019t send single letters'], why: 'A whole word for each letter can\u2019t be mixed up.' },
      { q: 'Spell the code word for J.', a: ['Juliett, with two Ts', 'Juliet, with one T', 'Jupiter'], why: 'It\u2019s spelt Juliett in the official alphabet.' },
      { q: 'Spell TOM.', a: ['Tango Oscar Mike', 'Tango Orange Mike', 'Tom Oscar Mike'], why: 'T Tango, O Oscar, M Mike.' }
    ]
  }));

  SS.add('uk-jj-radio', SS.sequence({
    title: 'Your first radio contact', intro: 'The licensed operator has found a Scout station in another country. Put your turn in order.',
    steps: [
      { t: 'Wait for the operator to hand you the microphone', why: 'The licensed operator is in charge of the station.' },
      { t: 'Listen first, so you don\u2019t talk over anyone', why: 'Only one person can talk at a time.' },
      { t: 'Press to talk, pause a moment, then speak', why: 'Speaking straight away can cut off your first word.' },
      { t: 'Give your first name and your Group\u2019s town, spelling with the phonetic alphabet', why: 'First name and town only. Keep other details private.' },
      { t: 'Ask a question, like what their Troop did at camp this year', why: 'A question gets a conversation going.' },
      { t: 'Let go of the button so they can answer', why: 'While you hold the button, you can\u2019t hear them.' },
      { t: 'Say thank you and goodbye, then hand back the microphone', why: 'The operator closes the contact properly.' },
      { t: 'Write the contact in your log', why: 'Time, where they were, and one thing you learnt.' }
    ]
  }));

  SS.add('uk-jj-online', SS.sort({
    title: 'Share it or keep it private?', intro: 'You\u2019re chatting with Scouts around the world at JOTI. What\u2019s fine to share?', take: 10,
    bins: [{ id: 'share', label: 'Fine to share', hint: 'With your leaders\u2019 rules' }, { id: 'keep', label: 'Keep private', hint: 'Never share' }],
    cards: [
      { t: 'Your first name', bin: 'share', why: 'First names only is the usual rule.' },
      { t: 'Your full name and home address', bin: 'keep', why: 'Never share where you live.' },
      { t: 'The town your Scout Group is in', bin: 'share', why: 'A town is general enough, and fun to compare.' },
      { t: 'The name of your school', bin: 'keep', why: 'It tells someone where to find you.' },
      { t: 'Your phone number', bin: 'keep', why: 'Keep contact details private.' },
      { t: 'Your favourite camp game', bin: 'share', why: 'That\u2019s what JOTI is for.' },
      { t: 'Your password, \u201cjust so they can add you\u201d', bin: 'keep', why: 'Never share passwords with anyone online.' },
      { t: 'What your country\u2019s Scouts wear', bin: 'share', why: 'Swapping Scouting traditions is the fun part.' },
      { t: 'A photo of your friend, without asking them', bin: 'keep', why: 'Always ask before sharing a photo of someone.' },
      { t: 'An invitation to meet up in person', bin: 'keep', why: 'Never arrange to meet someone you\u2019ve met online. Tell a leader if someone asks.' },
      { t: 'A song or greeting in your language', bin: 'share', why: 'A great way to connect.' }
    ]
  }));

  SS.add('uk-jj-plan', SS.quiz({
    title: 'JOTA-JOTI facts', intro: 'How much do you know about the event? Choose the best answer each time.', take: 6,
    qs: [
      { q: 'When does JOTA-JOTI happen?', a: ['Every year over the third full weekend of October', 'Every four years in summer', 'On the first of every month'], why: 'In 2026 it ran from 16 to 18 October.' },
      { q: 'What do the letters stand for?', a: ['Jamboree on the Air and Jamboree on the Internet', 'Joint Online Training Activity', 'Junior Outdoor Team Award'], why: 'JOTA rhymes with \u201crota\u201d and JOTI with \u201cfloaty\u201d.' },
      { q: 'Who must supervise young people making radio contact?', a: ['A licensed radio amateur and a Scouts volunteer', 'Nobody, anyone can transmit', 'Only another Scout'], why: 'You need a licence to transmit. The operator makes sure the rules are followed.' },
      { q: 'Which came first?', a: ['JOTA, in 1958', 'JOTI, in 1958', 'They started together in 1997'], why: 'JOTA started in 1958 and JOTI joined it in 1997.' },
      { q: 'How much does it cost to take part?', a: ['It\u2019s free', '\u00a350 per Scout', 'You must buy a radio'], why: 'Taking part is free. The blanket badge is sold separately.' },
      { q: 'Something online makes you uncomfortable. What do you do?', a: ['Stop and tell a leader straight away', 'Keep chatting and hope it stops', 'Delete the messages and say nothing'], why: 'Leaders can deal with it and report it. Anyone can report to CEOP too.' }
    ]
  }));
})();
