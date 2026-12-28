/* Activities for the Cubs Disability Awareness guide (UK, ages 8 to 10 and a half). Scope, RNID, Sense, AbilityNet and Activity Alliance. */
(function () {
  "use strict";
  SS.add('uk-cb-dis-barrier', SS.match({
    title: 'Barrier and fix', intro: 'Match each barrier to something that removes it.', left: 'Barrier', right: 'Fix',
    pairs: [
      ['<span class="pic">🪜</span>Steps at the door', 'A ramp', 'A ramp lets wheelchair users get in.'],
      ['<span class="pic">📢</span>Announcements only spoken', 'Signs or screens too', 'Deaf people can read the message.'],
      ['<span class="pic">📄</span>Tiny print', 'Large print or braille', 'More people can read it.'],
      ['<span class="pic">🔊</span>Very loud, busy room', 'A quiet space', 'Somewhere calm helps people who find noise too much.'],
      ['<span class="pic">🎭</span>Can\u2019t hear the show', 'A hearing loop', 'It sends sound straight to hearing aids.']
    ]
  }));

  SS.add('uk-cb-dis-kit', SS.match({
    title: 'What does it do?', intro: 'Match the equipment to how it helps.', left: 'Equipment', right: 'Helps by',
    pairs: [
      ['<span class="pic">🦯</span>White cane', 'Finding kerbs and steps', 'Most blind and partially sighted people use one.'],
      ['<span class="pic">🦻</span>Hearing aid', 'Making sounds louder', 'It makes sounds louder and clearer.'],
      ['<span class="pic">📱</span>Screen reader', 'Reading out the screen', 'It speaks what\u2019s on the screen.'],
      ['<span class="pic">♿</span>Wheelchair', 'Getting around', 'It helps people move about.']
    ]
  }));

  SS.add('uk-cb-dis-talk', SS.sort({
    title: 'Talking with a deaf person', intro: 'Helpful or not helpful?',
    bins: [{ id: 'yes', label: '👍 Helpful' }, { id: 'no', label: '👎 Not helpful' }],
    cards: [
      { t: '<span class="pic">👋</span>Wave to get their attention', bin: 'yes', why: 'A simple wave works well.' },
      { t: '<span class="pic">👀</span>Face them when you speak', bin: 'yes', why: 'Many deaf people lipread a bit.' },
      { t: '<span class="pic">📝</span>Write it down', bin: 'yes', why: 'Paper or a phone screen can help.' },
      { t: '<span class="pic">❓</span>Ask how they like to communicate', bin: 'yes', why: 'Everyone is different.' },
      { t: '<span class="pic">📣</span>Shout', bin: 'no', why: 'Speak clearly instead. Shouting doesn\u2019t help.' },
      { t: '<span class="pic">🔙</span>Talk with your back turned', bin: 'no', why: 'They can\u2019t see your face.' },
      { t: '<span class="pic">🎵</span>Chat next to loud music', bin: 'no', why: 'Move somewhere quieter.' }
    ]
  }));

  SS.add('uk-cb-dis-help', SS.quiz({
    title: 'Offering help', intro: 'Pick the kind choice.',
    qs: [
      { q: '<span class="pic">💭</span>You think someone might need help.', a: ['Ask if they would like help', 'Just grab their arm'], why: 'Ask first, and let them say what help they want.' },
      { q: '<span class="pic">🚫</span>They say "no thanks".', a: ['That\u2019s fine, leave it', 'Help anyway'], why: 'They know what they need.' },
      { q: '<span class="pic">🌻</span>Someone wears a sunflower lanyard.', a: ['They may need help or more time', 'It means nothing'], why: 'It\u2019s a sign of a non-visible disability.' },
      { q: '<span class="pic">🔇</span>An autistic friend finds things too much.', a: ['Keep calm and quiet, and give them time', 'Crowd round and stare'], why: 'A calm, quiet space and time help.' }
    ]
  }));
})();
