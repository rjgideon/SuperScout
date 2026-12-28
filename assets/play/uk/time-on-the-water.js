/* Activities for the UK Time on the Water guide (5 to 100 sessions). What counts and session lengths come from the
   badge's stage pages on scouts.org.uk; buoyancy aids from Scouts POR and the RNLI; the code, floating and cold water
   shock from RLSS UK and the RNLI. */
(function () {
  "use strict";
  SS.add('uk-tw-counts', SS.sort({
    title: 'Does it count?', intro: 'Only some water activities count towards Time on the Water. Which of these Scout sessions count?', take: 9,
    bins: [{ id: 'yes', label: 'Counts', hint: 'On the official list' }, { id: 'no', label: 'Doesn\u2019t count', hint: 'Not on the list, or not long enough' }],
    cards: [
      { t: 'A two-and-a-half-hour kayaking session on a lake', bin: 'yes', why: 'Kayaking is on the list, and 2 to 3 hours is right for Scouts.' },
      { t: 'An afternoon building and paddling a barrel raft', bin: 'yes', why: 'Traditional rafting is on the list.' },
      { t: 'A morning\u2019s windsurfing lesson', bin: 'yes', why: 'Windsurfing is on the list.' },
      { t: 'A day helping crew a narrowboat along a canal', bin: 'yes', why: 'Narrowboating is on the list.' },
      { t: 'Rowing a gig in the harbour for two hours', bin: 'yes', why: 'Pulling or rowing is on the list.' },
      { t: 'A surf lesson at a lifeguarded beach', bin: 'yes', why: 'Surfing is on the list.' },
      { t: 'A swimming gala at the leisure centre', bin: 'no', why: 'Swimming isn\u2019t on this list. It has its own Swimmer badge.' },
      { t: 'A snorkelling trip', bin: 'no', why: 'Snorkelling isn\u2019t on the list.' },
      { t: 'Ten minutes on a stand-up paddleboard before tea', bin: 'no', why: 'Paddleboarding counts, but a Scout session should last about 2 to 3 hours.' },
      { t: 'Watching a sailing race from the shore', bin: 'no', why: 'You need to be on the water yourself.' }
    ]
  }));

  SS.add('uk-tw-stages', SS.quiz({
    title: 'Counting sessions', intro: 'Questions about how the badge counts.', take: 6,
    qs: [
      { q: 'How long should one session last for a Scout?', a: ['About 2 to 3 hours', 'At least 30 minutes', 'About 1 hour', 'A whole week'], why: 'Scouts and Explorers: about 2 to 3 hours. Younger sections have shorter sessions.' },
      { q: 'You did 4 sessions as a Cub. Do they count now you\u2019re a Scout?', a: ['Yes, they count towards your total', 'No, you start again', 'Only if they were sailing', 'Only half of them'], why: 'Sessions from earlier stages count as you move through the sections.' },
      { q: 'You\u2019ve done 12 sessions. Which badge have you earned most recently?', a: ['10', '15', '5', '20'], why: 'The numbers are 1, 2, 5, 10, 15, 20, 35, 50, 75 and 100. Three more for 15.' },
      { q: 'What comes after 20 sessions?', a: ['35', '25', '30', '50'], why: 'After 20 the badge jumps to 35, then 50, 75 and 100.' },
      { q: 'On scouts.org.uk, "stage 3" of this badge means how many sessions?', a: ['5', '3', '10', '15'], why: 'The website numbers the stages 1 to 10, but the badge shows the session count: stage 3 is 5 sessions.' },
      { q: 'Who checks your sessions?', a: ['Your leader', 'Nobody, you just say so', 'The coastguard', 'Your friends'], why: 'Keep a log and ask your leader to check each entry.' }
    ]
  }));

  SS.add('uk-tw-aid', SS.sequence({
    title: 'Buoyancy aid check', intro: 'Put the steps for fitting a buoyancy aid in order.',
    steps: [
      { t: 'Pick one that suits the activity and your size', why: 'Scouts rules say it must suit the activity, the weather and the person.' },
      { t: 'Put it on and do up the zip or buckles', why: 'An aid that isn\u2019t fastened won\u2019t hold you up properly.' },
      { t: 'Tighten the side straps so it\u2019s snug', why: 'A loose aid rides up in the water.' },
      { t: 'Ask someone to lift it by the shoulders', why: 'The RNLI\u2019s check: it shouldn\u2019t move.' },
      { t: 'If it slides up, tighten it or try a smaller size', why: 'Keep adjusting until it stays put.' },
      { t: 'Keep it on and done up for the whole session', why: 'You can\u2019t put it on once you\u2019re already in the water.' }
    ]
  }));

  SS.add('uk-tw-code', SS.match({
    title: 'Water safety code', intro: 'Match each part of the code to what it means on a Scout session.', left: 'The code', right: 'What you do', take: 5,
    pairs: [
      ['Stop and think', 'Look for dangers and read the local signs', 'Take time to check your surroundings first.'],
      ['Stay together', 'Never go alone, and make sure someone knows where you are', 'Go with your group and tell someone when you\u2019ll be back.'],
      ['Float', 'Lean back, ears under, and steady your breathing', 'Floating gets you through cold water shock.'],
      ['Call 999', 'At the coast, ask for the Coastguard', 'Don\u2019t go in after someone yourself.'],
      ['Throw', 'Throw something that floats to someone in the water', 'Help from the bank or the boat, not by jumping in.']
    ]
  }));

  SS.add('uk-tw-story', SS.story({
    title: 'Capsize!', intro: 'You\u2019re on a two-and-a-half-hour open canoe session on a cold lake in spring, with your patrol and an instructor. Your choices decide how it goes.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'calm', label: 'Calm', start: 60 }],
    nodes: {
      start: { head: 'On the bank', text: 'It\u2019s sunny and warm. A friend says buoyancy aids are hot and you\u2019re a good swimmer anyway.', choices: [
        { t: 'Put yours on, do it up and do the shoulder-lift check', to: 'out', ok: true, fb: 'Scouts wear them on the water. Warm weather doesn\u2019t mean warm water.', set: { safe: 20 } },
        { t: 'Leave it unzipped to stay cool', to: 'out', ok: false, fb: 'An unfastened aid rides up or comes off. Do it up.', set: { safe: -25 } }] },
      out: { head: 'Mid-lake', text: 'Your partner leans out to grab a dropped paddle. Over you go. The water is freezing and you gasp.', choices: [
        { t: 'Don\u2019t try to swim yet. Lean back and float until your breathing settles', to: 'breathe', ok: true, fb: 'That\u2019s Float to Live. The first shock passes in under a minute.', set: { calm: 25 } },
        { t: 'Swim hard for the shore straight away', to: 'breathe', ok: false, fb: 'Cold water shock makes it hard to breathe and move. Float first.', set: { calm: -25, safe: -15 } }] },
      breathe: { head: 'A minute later', text: 'Your breathing is steady. The instructor is paddling over.', choices: [
        { t: 'Listen to the instructor and do exactly what they say', to: 'friend', ok: true, fb: 'Your instructor has practised this. Follow their capsize drill.', set: { safe: 20 } },
        { t: 'Ignore them and sort it out your own way', to: 'friend', ok: false, fb: 'The instructor is there for exactly this. Listen and follow the drill.', set: { safe: -15 } }] },
      friend: { head: 'Back on the bank', text: 'Everyone is out. Then you see a walker\u2019s child slip off the jetty into the water.', choices: [
        { t: 'Shout for the instructor, shout to the child to float, and throw a throw line or something that floats', to: 'win', ok: true, fb: 'Shout, tell them to float, throw. Don\u2019t go in yourself.', set: { safe: 20, calm: 10 } },
        { t: 'Jump in after them', to: 'lose', ok: false, fb: 'Then there are two people in trouble. Throw, don\u2019t go.', set: { safe: -30 } }] },
      win: { end: true, win: true, headline: 'Everyone safe, and a session that counts.', text: 'Buoyancy aid on, float first, stay with the boat, and throw, don\u2019t go. Log it: that\u2019s another session towards your next number.' },
      lose: { end: true, headline: 'Two people in trouble.', text: 'Most of it went well, but never go in after someone. Shout, tell them to float, and throw. Try again.' }
    }
  }));
})();
