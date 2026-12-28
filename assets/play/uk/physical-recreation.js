/* Activities for the UK Physical Recreation guide. Requirements from the badge page on scouts.org.uk; activity guidelines,
   warm-up and sprain advice from the NHS and NHS inform; shoe wear signs from Runners Need; helmet advice from Cycling UK. */
(function () {
  "use strict";
  SS.add('uk-pr-pick', SS.sort({
    title: 'Does it count?', intro: 'Which of these could count towards requirement 1, taking part regularly?', take: 8,
    bins: [{ id: 'yes', label: 'Could count' }, { id: 'no', label: 'Doesn\u2019t count' }],
    cards: [
      { t: 'Football training with a local club every Saturday', bin: 'yes', why: 'Sport at weekends counts.' },
      { t: 'Your normal PE lessons at school', bin: 'no', why: 'The official page says regular school PE or games lessons don\u2019t count.' },
      { t: 'A weekly street dance class after school', bin: 'yes', why: 'Dancing is on the official list, and after school counts.' },
      { t: 'Weekly yoga with a parent or carer', bin: 'yes', why: 'Yoga is listed as a pursuit.' },
      { t: 'Swimming, when you\u2019ve already got the Swimmer badge for it', bin: 'no', why: 'It must be a sport you haven\u2019t already earned an activity badge for.' },
      { t: 'Ice skating lessons every week', bin: 'yes', why: 'Ice skating is on the list.' },
      { t: 'Playing tennis once, last summer', bin: 'no', why: 'It needs to be regular.' },
      { t: 'Water polo with a club', bin: 'yes', why: 'Team games like water polo are named.' }
    ]
  }));

  SS.add('uk-pr-improve', SS.sort({
    title: 'Good evidence of improving', intro: 'Requirement 2 asks you to show how you\u2019ve improved. Which records help?', take: 8,
    bins: [{ id: 'good', label: 'Good evidence' }, { id: 'no', label: 'Leave it out' }],
    cards: [
      { t: 'Your 2 km time in September and again in December', bin: 'good', why: 'Something you can measure, at two points in time.' },
      { t: 'A note from your coach on what you\u2019ve got better at', bin: 'good', why: 'Someone who\u2019s watched you over time.' },
      { t: 'A video of your serve at the start and three months later', bin: 'good', why: 'Shows the change clearly.' },
      { t: 'Your weight each week', bin: 'no', why: 'This badge is about what you can do, not your weight or shape.' },
      { t: 'New gymnastics moves you can now do', bin: 'good', why: 'A skill you\u2019ve gained.' },
      { t: 'Just one great game, with nothing before or after', bin: 'no', why: 'Improvement means comparing over time.' },
      { t: 'A log of every session, with one line on what went well', bin: 'good', why: 'A log shows you kept at it and how it went.' },
      { t: 'Comparing yourself with the best player in the team', bin: 'no', why: 'Compare with your own earlier self.' }
    ]
  }));

  SS.add('uk-pr-warm', SS.sequence({
    title: 'The NHS warm-up', intro: 'Put the NHS warm-up routine in order. It takes at least 6 minutes.',
    steps: [
      { t: 'March on the spot for 3 minutes, pumping your arms', why: 'Gets your heart rate up gently.' },
      { t: 'Heel digs: 60 in 60 seconds', why: 'Alternate heels forward.' },
      { t: 'Knee lifts: 30 in 30 seconds', why: 'Each knee up to the opposite hand.' },
      { t: 'Shoulder rolls: 2 sets of 10 while marching', why: 'Forwards and backwards.' },
      { t: 'Knee bends: 10, no more than about 10 cm down', why: 'Feet shoulder-width apart.' },
      { t: 'Moving stretches that match your sport', why: 'NHS inform says dynamic stretches suit a warm-up.' },
      { t: 'Play your sport', why: 'Then cool down afterwards with gentle stretches.' }
    ]
  }));

  SS.add('uk-pr-sprain', SS.story({
    title: 'Twisted ankle', intro: 'At netball practice, a teammate lands badly and holds their ankle. Your choices decide how it goes.',
    meters: [{ id: 'care', label: 'Good care', start: 50 }],
    nodes: {
      start: { head: 'On court', text: 'They\u2019re sitting down and say it hurts. What first?', choices: [
        { t: 'Tell them to stop playing, keep weight off it, and call the coach over', to: 'check', ok: true, fb: 'Protection and rest come first, and an adult needs to know.', set: { care: 20 } },
        { t: 'Tell them to run it off', to: 'check', ok: false, fb: 'Carrying on can make it worse. Stop and rest it.', set: { care: -25 } }] },
      check: { head: 'Looking at it', text: 'The coach checks. The ankle is swollen, but it\u2019s the normal shape, they didn\u2019t hear a crack, and it isn\u2019t numb.', choices: [
        { t: 'Wrap an ice pack in a tea towel and hold it on for up to 20 minutes, foot raised', to: 'home', ok: true, fb: 'Ice and elevation, as the NHS PRICE advice says.', set: { care: 20 } },
        { t: 'Put a hot water bottle on it', to: 'home', ok: false, fb: 'The NHS says avoid heat for the first couple of days.', set: { care: -20 } }] },
      home: { head: 'Later that evening', text: 'Their parent messages the coach: the pain and swelling are getting worse and they can\u2019t put weight on it.', choices: [
        { t: 'Suggest calling 111 for advice', to: 'end', ok: true, fb: 'That\u2019s when the NHS says to call 111.', set: { care: 15 } },
        { t: 'Say it\u2019ll be fine by morning', to: 'end', ok: false, fb: 'Getting worse, or not being able to bear weight, means call 111.', set: { care: -20 } }] },
      end: { end: true, win: true, headline: 'Well handled.', text: 'Stop, rest, ice, raise, and know when to get help. If you hear a crack, it looks the wrong shape, or it\u2019s numb or cold, call 999 or go to A&E.' }
    }
  }));

  SS.add('uk-pr-kit', SS.sort({
    title: 'Keep it or replace it?', intro: 'Check this kit. Still good, or time to replace it?', take: 8,
    bins: [{ id: 'keep', label: 'Still good' }, { id: 'replace', label: 'Replace it' }],
    cards: [
      { t: 'A cycle helmet that hit the ground in a fall, but looks fine', bin: 'replace', why: 'Cycling UK says replace it: there may be hairline cracks you can\u2019t see.' },
      { t: 'Running shoes with the grip worn smooth and a squashed midsole', bin: 'replace', why: 'Runners Need lists worn soles and a hard, compressed midsole as signs.' },
      { t: 'Football boots, cleaned and dried after every match, studs fine', bin: 'keep', why: 'Well cared for and not worn out.' },
      { t: 'A racket with a crack in the frame', bin: 'replace', why: 'Cracks get worse and can break mid-game.' },
      { t: 'Shin pads with one strap torn off', bin: 'replace', why: 'Pads that won\u2019t stay in place won\u2019t protect you.' },
      { t: 'A helmet bought last year, never dropped, no damage', bin: 'keep', why: 'Cycling UK says manufacturers suggest three to five years of use.' },
      { t: 'Trainers that now twist easily and give you new aches after runs', bin: 'replace', why: 'Both are signs the support has gone.' },
      { t: 'A yoga mat that\u2019s clean, grippy and in one piece', bin: 'keep', why: 'No reason to replace it.' }
    ]
  }));
})();
