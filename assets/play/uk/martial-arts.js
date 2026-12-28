/* Activities for the UK Martial Arts guide. The recognised arts list and the advice to use an NGB-approved club come from
   the Scouts martial arts FAQs; the six months, one level and competition or demonstration from the Scouts badge page.
   No techniques are taught here: those come only from a qualified instructor. */
(function () {
  "use strict";
  SS.add('uk-ma-club', SS.sort({
    title: 'Choosing a club', intro: 'You\u2019re looking for a martial arts club. Is each thing a good sign, or a reason to look elsewhere?', take: 8,
    bins: [{ id: 'good', label: 'Good sign', hint: 'Go for it' }, { id: 'warn', label: 'Look elsewhere', hint: 'Not for Scouts' }],
    cards: [
      { t: 'The club is approved by the art\u2019s national governing body', bin: 'good', why: 'The Scouts guidance says an NGB-approved club is the easiest way to meet the standards.' },
      { t: 'You found it on the NGB\u2019s own \u201cfind a club\u201d page', bin: 'good', why: 'Most NGBs have one, and it lists approved clubs.' },
      { t: 'Nobody can tell you which governing body the club belongs to', bin: 'warn', why: 'A club that isn\u2019t recognised by an NGB can\u2019t be checked against its standards, so Scouts says not to use it.' },
      { t: 'The instructor is happy for your parent or carer to watch a session first', bin: 'good', why: 'Watching first is a sensible way to choose.' },
      { t: 'The club says it teaches people how to hurt others', bin: 'warn', why: 'Modern martial arts are not taught to deliberately injure or cause harm.' },
      { t: 'The club explains how gradings work and what you\u2019ll wear', bin: 'good', why: 'Clear information helps you plan your six months.' },
      { t: 'The art is one Sport England recognises, like judo or taekwondo', bin: 'good', why: 'Both are on the list of recognised arts in the Scouts guidance.' },
      { t: 'Someone online offers private lessons with no club behind them', bin: 'warn', why: 'Stick with an NGB-approved club.' }
    ]
  }));

  SS.add('uk-ma-list', SS.quiz({
    title: 'Recognised arts', intro: 'The Scouts martial arts guidance lists ten martial arts recognised by Sport England. Which of these is on that list?', take: 5,
    qs: [
      { q: 'Which is on the list?', a: ['Judo', 'Pillow fighting', 'Arm wrestling'], why: 'Judo is one of the ten.' },
      { q: 'Which is on the list?', a: ['Kendo', 'Tug of war', 'Thumb wrestling'], why: 'Kendo is one of the ten.' },
      { q: 'Which is on the list?', a: ['Tang soo do', 'Rock, paper, scissors', 'Dodgeball'], why: 'Tang soo do is one of the ten.' },
      { q: 'Which is on the list?', a: ['Sombo', 'Leapfrog', 'British bulldog'], why: 'Sombo is on it.' },
      { q: 'Which is on the list?', a: ['Aikido', 'Hopscotch', 'Musical chairs'], why: 'Aikido is on it.' },
      { q: 'Who sets the standards for each recognised art?', a: ['Its national governing body', 'Whoever runs the nearest gym', 'Nobody'], why: 'Each recognised art has an NGB.' }
    ]
  }));

  SS.add('uk-ma-plan', SS.sequence({
    title: 'Your six months', intro: 'Put the journey through the badge in order.',
    steps: [
      { t: 'Find an NGB-approved club with your parent or carer', why: 'Start safe. The NGB\u2019s \u201cfind a club\u201d page helps.' },
      { t: 'Watch a session, then join', why: 'See how the club works first.' },
      { t: 'Train regularly and keep a short log', why: 'Six months at least, and the log shows what you learned.' },
      { t: 'Try for the next level when your instructor says you\u2019re ready', why: 'Your instructor decides when you\u2019re ready for a grading.' },
      { t: 'Take part in a competition or demonstration', why: 'Requirement 3.' },
      { t: 'Talk about your performance with your instructor', why: 'What went well, what to change, what\u2019s next.' },
      { t: 'Show your leader your log, your new level and what you learned', why: 'Your leader checks the badge.' }
    ]
  }));

  SS.add('uk-ma-review', SS.story({
    title: 'After the demonstration', intro: 'You\u2019ve just finished a club demonstration. One move didn\u2019t go well. Now you sit down with your instructor.',
    meters: [{ id: 'learn', label: 'Learning', start: 50 }],
    nodes: {
      start: { head: 'The chat', text: 'Your instructor asks how you think it went.', choices: [
        { t: 'Say what went well, and the move that went wrong', to: 'why', ok: true, fb: 'Honest and balanced. A good start.', set: { learn: 20 } },
        { t: 'Say it was all your partner\u2019s fault', to: 'blame', ok: false, fb: 'Blaming others means you learn nothing.', set: { learn: -20 } }] },
      blame: { head: 'Hmm', text: 'Your instructor says, kindly, that your partner did their part. What do you say?', choices: [
        { t: 'Think again, and admit you rushed it', to: 'why', ok: true, fb: 'Owning it is the respectful thing to do, and it\u2019s how you improve.', set: { learn: 20 } },
        { t: 'Insist it wasn\u2019t you', to: 'lose', ok: false, fb: 'That shuts the conversation down.', set: { learn: -20 } }] },
      why: { head: 'Why?', text: 'Your instructor says you rushed one part of the move. How do you take it?', choices: [
        { t: 'Listen, then ask what to practise to fix it', to: 'next', ok: true, fb: 'Feedback is a gift. A question turns it into a plan.', set: { learn: 20 } },
        { t: 'Argue that it looked fine', to: 'lose', ok: false, fb: 'Your instructor saw it from outside. Listen first.', set: { learn: -20 } }] },
      next: { head: 'Next', text: 'You have a plan. What else before you go?', choices: [
        { t: 'Thank your instructor and your partner', to: 'win', ok: true, fb: 'Respect for partners and teachers is part of every martial art.', set: { learn: 10 } },
        { t: 'Leave without a word', to: 'win', ok: false, fb: 'You\u2019ve still got your plan, but a thank-you matters.', set: { learn: -10 } }] },
      win: { end: true, win: true, headline: 'Review done.', text: 'What went well, what to change and what to practise next. Tell your leader the same three things.' },
      lose: { end: true, headline: 'Not much learned this time.', text: 'Listen to your instructor\u2019s feedback and ask what to practise. Try again.' }
    }
  }));
})();
