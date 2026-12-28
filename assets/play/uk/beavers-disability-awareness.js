/* Activities for the Beavers Disability Awareness guide (UK, ages 6 to 8). Barriers from Scope; equipment from the NHS and Sense;
   sign language from RNID and Sign Language Week; Makaton from makaton.org; assistance dogs from Guide Dogs and Hearing Dogs. */
(function () {
  "use strict";
  SS.add('uk-bv-dis-barrier', SS.match({
    title: 'Fix the barrier', intro: 'Tap a barrier, then tap what removes it.', left: 'Barrier', right: 'Fix',
    pairs: [
      ['<span class="pic">🪜</span>Only steps', 'A ramp or a lift', 'Ramps and lifts help people who use wheelchairs.'],
      ['<span class="pic">🔊</span>Only spoken words', 'Signs and captions', 'Sign language and captions share words you can see.'],
      ['<span class="pic">📢</span>Very loud and bright', 'A calmer showing', 'Some cinemas have autism-friendly film showings.'],
      ['<span class="pic">🚻</span>Tiny toilet', 'An accessible toilet', 'Accessible toilets have more space.']
    ]
  }));

  SS.add('uk-bv-dis-kit', SS.match({
    title: 'What does it help with?', intro: 'Tap the equipment, then tap what it helps with.', left: 'Equipment', right: 'Helps with',
    pairs: [
      ['<span class="pic">🔉</span>Hearing aid', 'Hearing sounds', 'A hearing aid makes sounds louder and clearer.'],
      ['<span class="pic">🦯</span>White cane', 'Finding kerbs and steps', 'Swept or tapped on the ground, it finds things in the way.'],
      ['<span class="pic">♿</span>Wheelchair', 'Getting around', 'A wheelchair helps someone move from place to place.'],
      ['<span class="pic">🐕‍🦺</span>Guide dog', 'Walking safely', 'A guide dog helps a blind or partially sighted person get around.']
    ]
  }));

  SS.add('uk-bv-dis-talk', SS.quiz({
    title: 'Ways to communicate', intro: 'Pick the right answer.', take: 'BSL and ISL are full languages. Makaton uses signs, symbols and speech.',
    qs: [
      { q: '<span class="pic">🔤</span>Is British Sign Language a real language?', a: ['Yes, with its own grammar', 'No, it\u2019s just pointing'], why: 'BSL is a full language with its own grammar.' },
      { q: '<span class="pic">🎭</span>What does BSL use?', a: ['Hands, face and body', 'Only fingers'], why: 'Faces and bodies matter in BSL too.' },
      { q: '<span class="pic">🖼️</span>What does Makaton use?', a: ['Signs, symbols and speech', 'Only writing'], why: 'Makaton puts signs, symbols and speech together.' },
      { q: '<span class="pic">🍀</span>Where is Irish Sign Language used?', a: ['Northern Ireland and across Ireland', 'Only in Wales'], why: 'ISL is used in Northern Ireland and across Ireland.' }
    ]
  }));

  SS.add('uk-bv-dis-dog', SS.sort({
    title: 'A dog at work', intro: 'You meet an assistance dog in a jacket. Tap what to do.',
    bins: [{ id: 'do', label: '✅ Do' }, { id: 'dont', label: '🚫 Don\u2019t' }],
    cards: [
      { t: '<span class="pic">👀</span>Admire it from a distance', bin: 'do', why: 'You can enjoy seeing it without getting in its way.' },
      { t: '<span class="pic">🐾</span>Stroke it', bin: 'dont', why: 'Even a quick fuss breaks its concentration.' },
      { t: '<span class="pic">🍪</span>Give it a treat', bin: 'dont', why: 'Never feed a working dog.' },
      { t: '<span class="pic">📣</span>Call its name', bin: 'dont', why: 'Talking to it can distract it.' },
      { t: '<span class="pic">💬</span>Accept "no" politely', bin: 'do', why: 'The owner decides. "No" is fine.' },
      { t: '<span class="pic">🪜</span>Give them space on stairs', bin: 'do', why: 'Busy places and stairs are where the dog must focus most.' }
    ]
  }));
})();
