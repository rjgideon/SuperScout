/* Activities for the UK Instructor guide. Teaching tips from the Scouts Young Leaders Module C
   ("I do, we do, you do") and Module 27 (instructing practical skills). */
(function () {
  "use strict";
  SS.add('uk-ins-idoyoudo', SS.sequence({
    title: 'Teach the clove hitch', intro: 'You\u2019re teaching four Scouts the clove hitch. Put your session in order.',
    steps: [
      { t: 'Find out what they can already tie', why: 'Start from where your learners are.' },
      { t: 'Give each pair a rope and a pole', why: 'Everyone gets to do it, not just watch.' },
      { t: 'Tie it slowly while they watch, facing the same way as them', why: 'I do: they see it the same way round as they\u2019ll tie it.' },
      { t: 'Tie it step by step together', why: 'We do.' },
      { t: 'Let them tie it on their own while you help', why: 'You do. Doing beats watching.' },
      { t: 'Check each one ties it twice without help', why: 'Then you know they\u2019ve really got it.' },
      { t: 'Ask what went well and what was tricky', why: 'Review, so next time is even better.' }
    ]
  }));

  SS.add('uk-ins-session', SS.story({
    title: 'Your first session', intro: 'You\u2019re helping teach map symbols to three new Scouts for the Navigator badge.',
    meters: [{ id: 'learn', label: 'Learning', start: 50 }, { id: 'fun', label: 'Enjoyment', start: 50 }],
    nodes: {
      start: { head: 'Starting off', text: 'The three Scouts are sitting down. How do you begin?', choices: [
        { t: 'Ask what they already know about maps', to: 'teach', ok: true, fb: 'Now you know where to start.', set: { learn: 15, fun: 10 } },
        { t: 'Read out all forty symbols from the key', to: 'teach', ok: false, fb: 'Talking at people is the quickest way to lose them.', set: { learn: -10, fun: -20 } }] },
      teach: { head: 'Teaching', text: 'They know a few symbols already. What next?', choices: [
        { t: 'Give each pair a map and a hunt: find a church, a pub and a footpath', to: 'stuck', ok: true, fb: 'Doing beats watching.', set: { learn: 15, fun: 15 } },
        { t: 'Hold the map up at the front and point', to: 'stuck', ok: false, fb: 'Three people can\u2019t see a small map from across the room. Give them one each.', set: { learn: -10, fun: -10 } }] },
      stuck: { head: 'Someone\u2019s stuck', text: 'Sam can\u2019t find a footpath and is getting fed up.', choices: [
        { t: 'Point out one footpath together, then let Sam find the next', to: 'check', ok: true, fb: 'We do, then you do.', set: { learn: 15, fun: 10 } },
        { t: 'Find all of them for Sam', to: 'check', ok: false, fb: 'Sam learns nothing. Help, but let them do it.', set: { learn: -15 } }] },
      check: { head: 'Checking', text: 'Time is nearly up. How do you know they\u2019ve learned?', choices: [
        { t: 'A quick quiz: each person names a symbol you point to, taking turns', to: 'win', ok: true, fb: 'Everyone has a turn, and nobody is picked on.', set: { learn: 15, fun: 5 } },
        { t: 'Ask \u201cEveryone got it?\u201d and take the nods', to: 'oops', ok: false, fb: 'Nods don\u2019t tell you much. Check with a real question.', set: { learn: -20 } }] },
      win: { end: true, win: true, headline: 'Great first session.', text: 'You started from what they knew, got them doing, helped without taking over, and checked. Write it in your log.' },
      oops: { end: true, headline: 'Not sure they\u2019ve got it.', text: 'Most of it went well, but the check didn\u2019t tell you anything. Try again.' }
    }
  }));

  SS.add('uk-ins-tips', SS.sort({
    title: 'Good teaching or not?', intro: 'Sort these habits.', take: 8,
    bins: [{ id: 'good', label: 'Helps people learn' }, { id: 'bad', label: 'Gets in the way' }],
    cards: [
      { t: 'Praising what someone did well before fixing a mistake', bin: 'good', why: 'Encouragement keeps people trying.' },
      { t: 'Always asking the same keen Scout the questions', bin: 'bad', why: 'Share questions round so everyone takes part.' },
      { t: 'Changing your approach when people look bored', bin: 'good', why: 'If it\u2019s not working, try another way.' },
      { t: 'Doing the hard part for them to save time', bin: 'bad', why: 'They learn by doing it themselves.' },
      { t: 'Using a big diagram so a large group can all see', bin: 'good', why: 'Big groups need visuals everyone can see.' },
      { t: 'Talking for twenty minutes before anyone touches the kit', bin: 'bad', why: 'Get hands on as soon as you can.' },
      { t: 'Asking at the end what went well and what was hard', bin: 'good', why: 'Reviewing helps you and them.' },
      { t: 'Skipping the safety briefing because they\u2019ve heard it before', bin: 'bad', why: 'Safety comes first every time.' }
    ]
  }));
})();
