/* Activities for the UK Writer guide. Choices from the Writer badge page on scouts.org.uk; poetry tools from the
   Poetry Society's Young Poets Network; story tips from Scottish Book Trust and BookTrust; review shape from BookTrust;
   interview tips from the University of Glasgow; pen pal safety from Childnet. */
(function () {
  "use strict";
  SS.add('uk-wr-pick', SS.match({
    title: 'What each activity asks', intro: 'Match each writing activity to what the official page asks for.', left: 'Activity', right: 'What it needs', take: 6,
    pairs: [
      ['Poem', 'At least eight lines, then discuss it', 'Then talk about its meaning and how you built it.'],
      ['Short story', 'About 600 words, idea agreed first', 'Talk the idea through with an adult beforehand.'],
      ['Play or sketch', 'Lasts at least 10 minutes', 'Time it with a read-through.'],
      ['Diary', 'A length of time agreed beforehand', 'Agree how long with an adult first.'],
      ['Interview', 'Questions and replies written out', 'Show what you asked and what they said.'],
      ['Published article', 'About 600 words, really published', 'A school, faith, community or Scout magazine, or a local paper.'],
      ['Pen pal letter', 'At least 600 words', 'The pen pal can be real or imaginary.']
    ]
  }));

  SS.add('uk-wr-tools', SS.match({
    title: 'The poet\u2019s toolbox', intro: 'Match each poetry tool to what it means, as the Poetry Society describes it.', left: 'Tool', right: 'Meaning', take: 6,
    pairs: [
      ['End-rhyme', 'Words at the ends of lines that sound alike', 'Like \u201cnight\u201d and \u201clight\u201d ending two lines.'],
      ['Internal rhyme', 'A rhyme inside a line', 'The rhyme comes mid-line, not just at the end.'],
      ['Metre', 'A regular pattern of rhythm', 'Iambic pentameter is a famous one.'],
      ['Quatrain', 'A stanza of four lines', 'A tercet has three.'],
      ['Free verse', 'No fixed rhyme or metre', 'Often closer to natural speech.'],
      ['Syllabic verse', 'Counts syllables in each line', 'Instead of counting stressed beats.'],
      ['Sonnet', 'A set form with a pattern to follow', 'Form means an established structure.']
    ]
  }));

  SS.add('uk-wr-story', SS.sequence({
    title: 'Build a 600-word story', intro: 'Put the steps for writing your short story in a sensible order.',
    steps: [
      { t: 'Jot down ideas in a notebook', why: 'BookTrust says keep a notebook ready to catch ideas.' },
      { t: 'Talk your idea through with your leader', why: 'The badge asks you to do this beforehand.' },
      { t: 'Decide on one main character and what they want', why: 'Short stories need a character or two and a clear point of view.' },
      { t: 'Write the beginning: who, where and what they want', why: 'About 100 words sets it up.' },
      { t: 'Write the middle: a problem that gets worse', why: 'Conflict is the hook. Most of your words go here.' },
      { t: 'Write the ending: solved, or the character changed', why: 'Beginning, middle and end.' },
      { t: 'Read it aloud, cut what\u2019s not needed, and check the word count', why: 'Aim for around 600 words.' }
    ]
  }));

  SS.add('uk-wr-review', SS.sort({
    title: 'Good review, or not?', intro: 'Sort each line from a draft book review.', take: 8,
    bins: [{ id: 'good', label: 'Keep it' }, { id: 'fix', label: 'Change it' }],
    cards: [
      { t: 'A short opening on what the book is about, with no spoilers', bin: 'good', why: 'BookTrust suggests a couple of sentences to start.' },
      { t: 'A full account of the twist in the last chapter', bin: 'fix', why: 'BookTrust says avoid detail from about the middle onwards.' },
      { t: '\u201cThe main character felt real because they made mistakes and owned up to them.\u201d', bin: 'good', why: 'An honest, detailed reason.' },
      { t: '\u201cIt was boring.\u201d', bin: 'fix', why: 'Say why: which part, and what would have helped.' },
      { t: 'Saying it\u2019s book two in a series and whether you need book one first', bin: 'good', why: 'BookTrust suggests mentioning series.' },
      { t: 'Who you think would enjoy it, and similar books', bin: 'good', why: 'A good way to round up.' },
      { t: 'A paragraph copied from the back cover', bin: 'fix', why: 'Use your own words and opinions.' },
      { t: 'A rating, such as four stars out of five', bin: 'good', why: 'Optional, but helpful.' }
    ]
  }));

  SS.add('uk-wr-interview', SS.sort({
    title: 'Open or closed question?', intro: 'You\u2019re interviewing a local charity founder. Which questions will get them talking?', take: 8,
    bins: [{ id: 'open', label: 'Open: gets a story' }, { id: 'closed', label: 'Closed: yes, no or one word' }],
    cards: [
      { t: 'What made you start the charity?', bin: 'open', why: 'They have to explain.' },
      { t: 'Do you like your job?', bin: 'closed', why: 'Answered with yes or no. Try \u201cWhat do you enjoy most?\u201d' },
      { t: 'How has your town changed since you began?', bin: 'open', why: 'Invites a longer answer.' },
      { t: 'Did you grow up here?', bin: 'closed', why: 'Yes or no. Follow up with \u201cWhat was it like?\u201d' },
      { t: 'Can you tell me about a day that went really wrong?', bin: 'open', why: 'Asks for a story.' },
      { t: 'Is it hard work?', bin: 'closed', why: 'Glasgow\u2019s guide says avoid questions with a yes or no answer.' },
      { t: 'What advice would you give a young person who wants to help?', bin: 'open', why: 'A great closing question.' },
      { t: 'How many volunteers do you have?', bin: 'closed', why: 'One number. Fine for a fact, but follow it up.' }
    ]
  }));

  SS.add('uk-wr-penpal', SS.quiz({
    title: 'Pen pal safety', intro: 'Childnet\u2019s advice for people you only know online. Choose the best answer.', take: 4,
    qs: [
      { q: 'You\u2019ve been writing to an online pen pal for a year. Are they still a stranger?', a: ['Yes, however long you\u2019ve been talking', 'No, after a year they\u2019re a friend', 'Only if they live abroad'], why: 'Childnet says people you\u2019ve met online are still strangers.' },
      { q: 'Your pen pal asks for your home address to send a present. What do you do?', a: ['Keep it private and talk to a trusted adult', 'Send it, it\u2019s only a present', 'Send your school\u2019s address instead'], why: 'Keep personal details like your address and mobile number private.' },
      { q: 'They suggest meeting up in town. What\u2019s right?', a: ['Only with your parent\u2019s or carer\u2019s approval, and with them there', 'Go with a friend your age', 'Go somewhere busy on your own'], why: 'Childnet\u2019s advice on meeting up.' },
      { q: 'A message makes you uncomfortable. What can you do?', a: ['Tell an adult you trust, and you can report it to the police', 'Keep it secret', 'Reply angrily'], why: 'All reports are taken seriously.' }
    ]
  }));
})();
