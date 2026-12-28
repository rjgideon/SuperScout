/* Activities for the UK Explorers Teamwork guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-tw-joint', SS.story({
    title: 'Two Units, one project', intro: 'Your Unit and another are building a garden at a care home together.',
    meters: [{ id: 'team', label: 'Team spirit', start: 60 }],
    nodes: {
      start: { head: 'First meeting', text: 'Nobody knows each other.', choices: [
        { t: 'Start with names and a quick game, then agree roles together', to: 'chat', ok: true, fb: 'People work better with people they know.', set: { team: 15 } },
        { t: 'Hand out a job list you wrote', to: 'chat', ok: false, fb: 'It’s fast, but the other Unit feels bossed about.', set: { team: -15 } }] },
      chat: { head: 'Keeping in touch', text: 'Messages are getting lost across two group chats.', choices: [
        { t: 'Set up one shared chat and a weekly check-in time', to: 'slack', ok: true, fb: 'One channel and a regular check-in keep everyone in the loop.', set: { team: 15 } },
        { t: 'Leave it, people will catch up', to: 'slack', ok: false, fb: 'Missed messages lead to missed jobs.', set: { team: -15 } }] },
      slack: { head: 'Someone’s not pulling their weight', text: 'One person has missed two sessions.', choices: [
        { t: 'Have a quiet word to ask if something’s wrong, and agree a job that fits', to: 'win', ok: true, fb: 'There’s often a reason. Asking privately is kind and effective.', set: { team: 15 } },
        { t: 'Call them out in the group chat', to: 'oops', ok: false, fb: 'Public criticism damages trust. Talk privately.', set: { team: -25 } }] },
      oops: { end: true, headline: 'The team split.', text: 'Try asking privately next time.' },
      win: { end: true, win: true, headline: 'One team, not two.', text: 'You built trust, kept everyone informed and handled a problem kindly.' }
    }
  }));
  SS.add('uk-ex-tw-good', SS.sort({
    title: 'Helps or hinders?', intro: 'Sort each team habit.',
    bins: [{ id: 'help', label: 'Helps the team' }, { id: 'hurt', label: 'Hinders the team' }],
    cards: [
      { t: 'Summing up what someone said before replying', bin: 'help', why: 'Shows you listened.' },
      { t: 'Agreeing who does what, out loud', bin: 'help', why: 'Clear roles stop gaps and overlaps.' },
      { t: 'Doing everyone’s job yourself so it’s right', bin: 'hurt', why: 'Others stop contributing.' },
      { t: 'Talking over quieter members', bin: 'hurt', why: 'You lose their ideas.' },
      { t: 'Checking in halfway through', bin: 'help', why: 'Catches problems early.' }
    ]
  }));
})();
