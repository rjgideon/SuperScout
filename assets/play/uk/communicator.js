/* Activities for the UK Communicator guide. Phonetic alphabet from NATO; Morse SOS from the Scouts Inspector Morse code activity;
   distress signals from Ordnance Survey, the BMC and the RNLI; accessible communication from the BSL Act 2022, Makaton, RNIB,
   AbilityNet and RNID. */
(function () {
  "use strict";
  SS.add('uk-co-talk', SS.sequence({
    title: 'Plan your talk', intro: 'You\u2019re giving a five-minute talk about something you love. Put the planning steps in a good order.',
    steps: [
      { t: 'Choose your topic and one main message', why: 'What should people remember when you\u2019ve finished?' },
      { t: 'Think about your audience and what they already know', why: 'A talk for Beavers and one for adults sound different.' },
      { t: 'Plan a start that grabs attention', why: 'A question, an object or a surprising fact.' },
      { t: 'Pick three or so key points, with pictures or objects', why: 'Few points, well explained, beat lots of points rushed.' },
      { t: 'Make it work for everyone: big text, captions, describe pictures aloud', why: 'Including everyone is part of the requirement.' },
      { t: 'Practise out loud and time it', why: 'Practice shows you where you stumble.' },
      { t: 'Give the talk', why: 'Face the audience so people can see your face.' },
      { t: 'Ask for feedback and note what you\u2019d change', why: 'Thinking about it afterwards is part of the badge.' }
    ]
  }));

  SS.add('uk-co-listen', SS.sort({
    title: 'Listening or not?', intro: 'A visitor is telling your Troop about their job. Which of these show active listening?', take: 8,
    bins: [{ id: 'yes', label: 'Active listening' }, { id: 'no', label: 'Not really listening' }],
    cards: [
      { t: 'Facing the speaker', bin: 'yes', why: 'It shows your attention is on them. Eye contact helps some people, but not everyone finds it comfortable.' },
      { t: 'Asking a question about something they said', bin: 'yes', why: 'Questions show you were following.' },
      { t: '\u201cSo you\u2019re saying the night shift is the hardest part?\u201d', bin: 'yes', why: 'Summing up checks you understood.' },
      { t: 'Waiting until they finish before you speak', bin: 'yes', why: 'Letting people finish shows respect.' },
      { t: 'Scrolling on your phone while they talk', bin: 'no', why: 'Phones pull your attention away.' },
      { t: 'Jumping in with your own story halfway through', bin: 'no', why: 'Interrupting takes the conversation away from them.' },
      { t: 'Planning your answer instead of hearing theirs', bin: 'no', why: 'You miss what they\u2019re actually saying.' },
      { t: 'Saying \u201cmm\u201d but not remembering anything', bin: 'no', why: 'Sounding like you\u2019re listening isn\u2019t the same as listening.' }
    ]
  }));

  SS.add('uk-co-morse', SS.quiz({
    title: 'Signals check', intro: 'Morse, semaphore and radio. Pick the right answer.', take: 5,
    qs: [
      { q: 'What is SOS in Morse code?', a: ['dot dot dot, dash dash dash, dot dot dot', 'dash dash dash, dot dot dot, dash dash dash', 'dot dash, dot dash, dot dash'], why: 'Three short, three long, three short.' },
      { q: 'What makes Morse code letters?', a: ['Short dots and long dashes', 'Colours', 'Pictures'], why: 'You can send them with light, sound or tapping.' },
      { q: 'Semaphore letters come from...', a: ['The position of the signaller\u2019s arms holding two flags', 'Waving one flag fast', 'Flag colours'], why: 'Each arm position spells a letter.' },
      { q: 'Semaphore works best...', a: ['In daylight with a clear view', 'In thick fog', 'Round a corner'], why: 'Use torches or glow sticks if it\u2019s dark.' },
      { q: 'On a crackly radio, how do you spell \u201cBEN\u201d clearly?', a: ['Bravo Echo November', 'B for bee, E for eel, N for nose', 'Shout it louder'], why: 'The phonetic alphabet is the same everywhere.' }
    ]
  }));

  SS.add('uk-co-access', SS.match({
    title: 'Accessible ways to communicate', intro: 'Match each method to what it is.', left: 'Method', right: 'What it is', take: 5,
    pairs: [
      ['British Sign Language', 'A full language of hands, face and body', 'The law recognises it as a language of England, Wales and Scotland.'],
      ['Makaton', 'Signs and symbols, often used alongside speech', 'Used by children and adults with communication or learning difficulties, and those around them.'],
      ['Braille', 'Raised dots read by touch, six to a cell', 'Two columns of three dots.'],
      ['Easy Read', 'Short sentences with a picture beside each', 'It helps many people, including those with learning disabilities.'],
      ['Hearing loop', 'Sends sound by a magnetic field to hearing aids set to T', 'Look for the blue sign with an ear and a T.']
    ]
  }));

  SS.add('uk-co-phonetic', SS.match({
    title: 'Phonetic alphabet', intro: 'Match each letter to its phonetic word.', left: 'Letter', right: 'Word', take: 10,
    pairs: [
      ['A', 'Alfa', 'Spelt with an f in this alphabet.'], ['C', 'Charlie', 'C is Charlie.'], ['F', 'Foxtrot', 'F is Foxtrot.'],
      ['J', 'Juliett', 'Spelt with two t\u2019s in this alphabet.'], ['M', 'Mike', 'M is Mike.'], ['N', 'November', 'Agreed in 1956.'], ['Q', 'Quebec', 'Q is Quebec.'],
      ['S', 'Sierra', 'S is Sierra.'], ['W', 'Whiskey', 'W is Whiskey.'], ['Y', 'Yankee', 'Y is Yankee.']
    ]
  }));

  SS.add('uk-co-sos', SS.story({
    title: 'Lost in the mist', intro: 'Your patrol is on a hill walk. Mist rolls in and one of you twists an ankle badly. Make the right calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 50 }],
    nodes: {
      start: { head: 'On the hillside', text: 'Your friend can\u2019t walk. You can\u2019t see the path. What first?', choices: [
        { t: 'Keep everyone together, warm and sheltered, and work out where you are', to: 'where', ok: true, fb: 'Stay together and know your location. Rescuers need it.', set: { safe: 20 } },
        { t: 'Split up to find the path', to: 'where', ok: false, fb: 'Splitting up in mist means more people lost. Stay together.', set: { safe: -20 } }] },
      where: { head: 'Finding help', text: 'You have a phone with one bar of signal. Who do you call?', choices: [
        { t: 'Call 999 or 112, ask for the police, then Mountain Rescue', to: 'call', ok: true, fb: 'That\u2019s how to reach Mountain Rescue in the UK.', set: { safe: 20 } },
        { t: 'Post on social media asking for help', to: 'call', ok: false, fb: 'Nobody may see it in time. Call 999 or 112.', set: { safe: -15 } }] },
      call: { head: 'On the phone', text: 'The operator asks where you are.', choices: [
        { t: 'Give a grid reference from your map and describe what you can see', to: 'wait', ok: true, fb: 'A grid reference pinpoints you.', set: { safe: 20 } },
        { t: '\u201cOn a big hill somewhere\u201d', to: 'wait', ok: false, fb: 'Too vague. Use your map, compass or phone location to give a grid reference.', set: { safe: -10 } }] },
      wait: { head: 'Waiting', text: 'You hear voices far off but they can\u2019t see you. You have a whistle.', choices: [
        { t: 'Six long blasts in a minute, pause a minute, then repeat', to: 'win', ok: true, fb: 'The mountain distress signal. Keep going until they reach you.', set: { safe: 20 } },
        { t: 'Move towards the voices to meet them', to: 'win2', ok: false, fb: 'Stay where you are until Mountain Rescue contacts you, unless you\u2019re in danger.', set: { safe: -15 } }] },
      win2: { head: 'Still waiting', text: 'You\u2019ve stopped where you are. What now?', choices: [
        { t: 'Use the whistle: six long blasts, pause a minute, repeat', to: 'win', ok: true, fb: 'Now they can find you.', set: { safe: 15 } }] },
      win: { end: true, win: true, headline: 'Found.', text: 'Torches appear through the mist. The team splints your friend\u2019s ankle and helps you all down. Clear calls and the right signals got help to you fast.' }
    }
  }));
})();
