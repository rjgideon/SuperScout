/* Activities for the UK Musician guide (stages 1 to 4). Requirements from the Musician staged badge pages on
   scouts.org.uk; exam parts and marks from ABRSM's bowed strings practical grades booklet; Trinity Rock and Pop from
   its syllabus; hearing advice from Royal Free London NHS Foundation Trust. */
(function () {
  "use strict";
  SS.add('uk-mu-rhythm', SS.quiz({
    title: 'Beat and rhythm', intro: 'Stage 1 asks you to clap out a rhythm. Choose the best answer.', take: 5,
    qs: [
      { q: 'What\u2019s the difference between the beat and the rhythm?', a: ['The beat is the steady pulse; the rhythm is the pattern of long and short notes on top', 'They\u2019re the same thing', 'The rhythm is how loud it is'], why: 'Feel the beat first, then clap the rhythm over it.' },
      { q: 'You\u2019re about to sing back a tune. What should you do while it plays?', a: ['Listen to the whole thing and notice where it goes up and down', 'Start singing straight away', 'Clap loudly'], why: 'Listening carefully first makes it much easier to copy.' },
      { q: 'You\u2019re not sure what note to start on. What\u2019s sensible?', a: ['Ask to hear the first note again', 'Start as low as you can', 'Give up'], why: 'Starting on the right note helps the rest fall into place.' },
      { q: 'When clapping a rhythm, what do you do on a long note?', a: ['Clap once and wait for its length', 'Clap lots of times quickly', 'Skip it'], why: 'One clap per note, and long notes get a longer gap after.' },
      { q: 'Which is a good way to practise?', a: ['Take turns with a friend copying short phrases', 'Only practise on the day', 'Listen to music with headphones at full volume'], why: 'Copying games train your ears. And keep headphones well below full volume.' }
    ]
  }));

  SS.add('uk-mu-grade', SS.match({
    title: 'Stages and grades', intro: 'Match each stage to the standard it asks for, and each exam part to what it is.', left: 'Stage or part', right: 'What it means', take: 7,
    pairs: [
      ['Stage 2', 'Grade 1 standard', 'ABRSM or similar, on your instrument or by singing.'],
      ['Stage 3', 'Grade 2 standard', 'One grade higher than stage 2.'],
      ['Stage 4', 'Grade 3 standard', 'Stage 5 jumps to Grade 5.'],
      ['Sight-reading', 'Playing music you haven\u2019t seen before', 'In ABRSM practical grades, worth 21 of 150 marks.'],
      ['Aural tests', 'Listening and answering, like singing back', 'Worth 18 marks in ABRSM bowed string grades.'],
      ['Scales and arpeggios', 'Notes of a scale, and of a chord one at a time', 'Worth 21 marks.'],
      ['Session skills', 'Improvising or playing back, in Trinity Rock and Pop', 'Trinity\u2019s grades have three songs plus this test.']
    ]
  }));

  SS.add('uk-mu-perform', SS.story({
    title: 'Show night', intro: 'You\u2019re playing at your group\u2019s show for stage 4. Your choices decide how it goes.',
    meters: [{ id: 'ready', label: 'Ready', start: 50 }, { id: 'calm', label: 'Calm', start: 50 }],
    nodes: {
      start: { head: 'Three weeks to go', text: 'Stage 4 needs three different types of music, one solo and one with other musicians. What do you pick?', choices: [
        { t: 'A slow solo, a lively piece with two friends, and a song everyone knows', to: 'practise', ok: true, fb: 'Three contrasting types, a solo and a group piece: exactly what stage 4 asks.', set: { ready: 20 } },
        { t: 'Three fast pieces, all solo', to: 'practise', ok: false, fb: 'They need to be different types, and one must be with other musicians.', set: { ready: -20 } }] },
      practise: { head: 'Two weeks to go', text: 'One piece has a tricky bit in the middle that keeps going wrong.', choices: [
        { t: 'Play just those bars slowly every day, then put them back in', to: 'run', ok: true, fb: 'Slow practice on the hard bit is the quickest fix.', set: { ready: 20, calm: 10 } },
        { t: 'Play the whole piece from the top every time and hope it improves', to: 'run', ok: false, fb: 'You\u2019ll spend most of your time on the bits you can already play.', set: { ready: -10 } }] },
      run: { head: 'The weekend before', text: 'You can play each piece. What now?', choices: [
        { t: 'Play the whole set through, without stopping, to your family', to: 'night', ok: true, fb: 'A practice audience is the best rehearsal for nerves.', set: { calm: 20, ready: 10 } },
        { t: 'Keep practising alone in your room', to: 'night', ok: false, fb: 'Playing to people feels different. Try it before the real thing.', set: { calm: -15 } }] },
      night: { head: 'Show night', text: 'Halfway through your solo, you play a wrong note.', choices: [
        { t: 'Keep going, just as you practised', to: 'end', ok: true, fb: 'Carrying on is exactly what you rehearsed.', set: { calm: 15 } },
        { t: 'Stop and start the piece again from the beginning', to: 'end', ok: false, fb: 'Stopping makes the slip bigger. Practise playing through mistakes.', set: { calm: -20 } }] },
      end: { end: true, win: true, headline: 'Applause!', text: 'Three different types of music, a solo and a group piece, in front of a real audience. Now tell your leader about it.' }
    }
  }));

  SS.add('uk-mu-know', SS.sort({
    title: 'What does each stage ask?', intro: 'Knowledge part c changes with each stage. Which stage asks for each of these?', take: 6,
    bins: [{ id: 's2', label: 'Stage 2' }, { id: 's3', label: 'Stage 3' }, { id: 's4', label: 'Stage 4' }],
    cards: [
      { t: 'Name a piece of music linked to your instrument', bin: 's2', why: 'Stage 2 asks for one piece.' },
      { t: 'Name several musicians you\u2019ve heard', bin: 's2', why: 'Also stage 2.' },
      { t: 'Talk about three well-known pieces or songs linked to your instrument', bin: 's3', why: 'Stage 3 asks for three.' },
      { t: 'Talk about musicians linked to your instrument', bin: 's4', why: 'Stage 4 focuses on the musicians.' },
      { t: 'Perform three types of music, one solo and one with others', bin: 's4', why: 'That\u2019s the stage 4 performance.' },
      { t: 'Reach Grade 2 standard', bin: 's3', why: 'Stage 3\u2019s skill part.' },
      { t: 'Reach Grade 1 standard', bin: 's2', why: 'Stage 2\u2019s skill part.' }
    ]
  }));

  SS.add('uk-mu-ears', SS.sort({
    title: 'Kind to your ears?', intro: 'Royal Free London NHS Foundation Trust gives advice on protecting your hearing. Sort these.', take: 6,
    bins: [{ id: 'ok', label: 'Kind to your ears' }, { id: 'risk', label: 'Risky' }],
    cards: [
      { t: 'Headphones at about half volume, with a break every hour', bin: 'ok', why: 'The advice is no more than 60% of maximum, and a break of at least five minutes each hour.' },
      { t: 'Headphones at full volume for three hours to drown out the bus', bin: 'risk', why: 'Noise-cancelling headphones help you keep the volume down instead.' },
      { t: 'Standing right next to the speakers all concert', bin: 'risk', why: 'Move away from the speakers.' },
      { t: 'Musicians\u2019 earplugs at band practice', bin: 'ok', why: 'They lower the volume without muffling the music.' },
      { t: 'Stepping out of a loud gig for a few minutes now and then', bin: 'ok', why: 'Breaks from the noise help.' },
      { t: 'Ignoring ringing ears after every rehearsal', bin: 'risk', why: 'Sounds at or above 85 dB(A) can harm hearing, especially over long periods. Talk to an adult or your GP.' }
    ]
  }));
})();
