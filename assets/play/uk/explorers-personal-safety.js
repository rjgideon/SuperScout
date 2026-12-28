/* Activities for the UK Explorers Personal Safety guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-ps-party', SS.story({
    title: 'Saturday night', intro: 'You’re at a party with friends. Your choices decide how the night goes.',
    meters: [{ id: 'safe', label: 'How safe you are', start: 70 }],
    nodes: {
      start: { head: 'Before you go', text: 'Your friend is giving you a lift there. How are you getting home?', choices: [
        { t: 'Agree a pick-up time with a parent and a code word to text if you want to leave early', to: 'drink', ok: true, fb: 'An exit plan made in advance is the easiest to use.', set: { safe: 15 } },
        { t: 'Sort it out later', to: 'drink', ok: false, fb: 'Late at night, options shrink. Plan first.', set: { safe: -15 } }] },
      drink: { head: 'At the party', text: 'Someone hands you a drink you didn’t see poured.', choices: [
        { t: '"No thanks, I’m good", and get your own from a sealed bottle', to: 'dare', ok: true, fb: 'Short and clear. You don’t owe anyone an explanation.', set: { safe: 15 } },
        { t: 'Drink it so you don’t look awkward', to: 'dare', ok: false, fb: 'You don’t know what’s in it.', set: { safe: -25 } }] },
      dare: { head: 'The dare', text: 'A friend is about to climb onto a garage roof for a video.', choices: [
        { t: 'Tell them it’s not worth it and get an adult if they won’t stop', to: 'win', ok: true, fb: 'Looking out for friends is part of staying safe.', set: { safe: 15 } },
        { t: 'Film it, it’ll be funny', to: 'oops', ok: false, fb: 'Falls from roofs cause serious injuries.', set: { safe: -25 } }] },
      oops: { end: true, headline: 'It went wrong.', text: 'Try again: speak up, and get help.' },
      win: { end: true, win: true, headline: 'A good night, and home safe.', text: 'You planned your exit, said no easily, and looked out for a friend.' }
    }
  }));
  SS.add('uk-ex-ps-online', SS.quiz({
    title: 'Risky message', intro: 'Someone you don’t know messages you online.',
    qs: [
      { q: 'They ask for a photo and say "keep it between us". What do you do?', a: ['Don’t reply, screenshot, block and tell an adult you trust', 'Send one to keep them happy', 'Keep it secret'], why: 'Asking for secrecy is a warning sign.' },
      { q: 'Who can you report adults contacting young people in a sexual way to?', a: ['CEOP, the police’s child protection service', 'Nobody, it’s your fault', 'The app’s advertising team'], why: 'CEOP takes reports from young people.' },
      { q: 'What number is Childline?', a: ['0800 1111', '999 only', '101'], why: 'Childline is free on 0800 1111.' }
    ]
  }));
})();
