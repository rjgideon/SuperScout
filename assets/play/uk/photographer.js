/* Activities for the UK Photographer guide. Consent and sharing rules from Scouts digital safeguarding guidance, CEOP Education
   and NSPCC Learning; exposure and shake from Canon UK; jump cuts and the 180-degree rule from Adobe. */
(function () {
  "use strict";
  SS.add('uk-ph-consent', SS.story({
    title: 'The camp photo', intro: 'You\u2019re the patrol\u2019s photographer at summer camp. Every choice affects how safe and respected people feel.',
    meters: [{ id: 'trust', label: 'Trust', start: 60 }],
    nodes: {
      start: { head: 'Saturday morning', text: 'Your patrol is building a raft. You want action shots. What do you do first?', choices: [
        { t: 'Tell everyone you\u2019re taking photos and what they\u2019re for, and leave out anyone who says no', to: 'tents', ok: true, fb: 'People should always know when they\u2019re being photographed and why. A no is a no.', set: { trust: 15 } },
        { t: 'Just shoot. Nobody will mind', to: 'tents', ok: false, fb: 'Some people may not want to be photographed, for reasons you don\u2019t know. Ask first.', set: { trust: -20 } }] },
      tents: { head: 'Saturday evening', text: 'A Scout is doing something funny in the doorway of a sleeping tent. A friend says, \u201cQuick, get that!\u201d', choices: [
        { t: 'Leave it. No cameras in or near tents and sleeping areas', to: 'post', ok: true, fb: 'Never use cameras in or near tents, toilets, changing or sleeping areas.', set: { trust: 15 } },
        { t: 'Take it, it\u2019s only a joke', to: 'post', ok: false, fb: 'Private spaces stay private, joke or not.', set: { trust: -25 } }] },
      post: { head: 'Sunday', text: 'You want to post your best raft photo. It shows Sam\u2019s face clearly, their name on their hoodie, and the campsite sign behind them.', choices: [
        { t: 'Ask Sam, check with your leader, crop out the name and the sign, and remove the location data', to: 'ask', ok: true, fb: 'Permission, no names, no location clues. That\u2019s how to share safely.', set: { trust: 20 } },
        { t: 'Post it and tag Sam and the campsite', to: 'ask', ok: false, fb: 'Names and location together can help a stranger find someone. Don\u2019t tag either.', set: { trust: -25 } }] },
      ask: { head: 'Later', text: 'Sam says, \u201cActually, please don\u2019t post any photo of me.\u201d', choices: [
        { t: '\u201cNo problem.\u201d Choose a photo without Sam, and delete the posted one if it\u2019s already up', to: 'win', ok: true, fb: 'If someone doesn\u2019t want their image used, you must respect that.', set: { trust: 20 } },
        { t: 'Post it anyway, it\u2019s a great shot', to: 'lose', ok: false, fb: 'A great photo is never worth someone\u2019s trust.', set: { trust: -30 } }] },
      win: { end: true, win: true, headline: 'Great photos, and everyone still trusts you.', text: 'The patrol loved the pictures, and they\u2019ll happily let you photograph them next camp because you asked and you listened.' },
      lose: { end: true, headline: 'You lost their trust.', text: 'Once a picture is online, others can copy or change it. Ask before you take it, ask again before you share it, and respect a no. Try again.' }
    }
  }));

  SS.add('uk-ph-settings', SS.match({
    title: 'Which setting?', intro: 'Match the picture you want to the setting that gets it.', left: 'The picture you want', right: 'The setting', take: 6,
    pairs: [
      ['A portrait with a soft, blurry background', 'Wide aperture, like f/1.8', 'A small f-number means a wide opening and a shallow depth of field.'],
      ['A mountain view sharp from front to back', 'Narrow aperture, like f/16', 'A big f-number keeps more of the scene in focus.'],
      ['A footballer frozen mid-kick', 'Fast shutter, like 1/1000 s', 'Fast speeds freeze fast action.'],
      ['Car headlights as streaks of light', 'Slow shutter, on a tripod', 'Long exposures blur movement into trails.'],
      ['A dim hall with no flash allowed', 'Higher ISO', 'It works in less light, but adds some grain.'],
      ['The best possible quality in bright sun', 'Low ISO', 'Low ISO gives the cleanest pictures.']
    ]
  }));

  SS.add('uk-ph-faults', SS.quiz({
    title: 'What went wrong?', intro: 'Diagnose each photo and pick the best fix.', take: 6,
    qs: [
      { q: 'Everything in the photo is blurred, even the wall behind your friend.', a: ['Camera shake: faster shutter, steady stance, or a tripod', 'Your friend moved', 'The ISO was too low'], why: 'When everything is blurred, the camera moved.' },
      { q: 'The wall is sharp but the runner is a blur.', a: ['Subject movement: use a faster shutter speed', 'Camera shake', 'The lens is dirty'], why: 'Only the moving thing is blurred, so the shutter was too slow for it.' },
      { q: 'The sky is pure white with no detail.', a: ['Over-exposed: turn exposure down or use a faster shutter', 'Under-exposed', 'Too much contrast in editing'], why: 'Too much light reached the sensor.' },
      { q: 'An indoor photo is dark and murky.', a: ['Under-exposed: wider aperture, slower shutter or higher ISO', 'Over-exposed', 'Camera shake'], why: 'Not enough light reached the sensor.' },
      { q: 'You\u2019re using a 200 mm zoom by hand. Roughly what shutter speed avoids shake?', a: ['1/200 s or faster', '1/20 s', '1 second'], why: 'A guide: at least 1 divided by the focal length.' },
      { q: 'Your camera is on a tripod and photos are still a bit soft.', a: ['Turn image stabilisation off and use the self-timer', 'Turn the ISO to maximum', 'Hold the tripod tighter'], why: 'Stabilisation can blur a photo on a tripod, and pressing the button can jolt it.' }
    ]
  }));

  SS.add('uk-ph-video', SS.quiz({
    title: 'Film school', intro: 'Pick the best answer.', take: 5,
    qs: [
      { q: 'What is a jump cut?', a: ['An edit within one shot that makes the action leap forward in time', 'A shot of someone jumping', 'A cut between two different scenes'], why: 'Sometimes it\u2019s done on purpose, but often it\u2019s a mistake.' },
      { q: 'How can you avoid a jump cut you didn\u2019t mean?', a: ['Change the camera angle by at least 30 degrees, or cut away to another shot', 'Zoom in during the shot', 'Play it faster'], why: 'A clear change of angle, or a cutaway, hides the edit.' },
      { q: 'Two people are talking. Where should the camera stay?', a: ['On one side of an imaginary line between them', 'It can move anywhere', 'Directly between them'], why: 'That\u2019s the 180-degree rule. Crossing the line makes them seem to swap sides.' },
      { q: 'In one shot the actor\u2019s glass is full, in the next it\u2019s empty. What went wrong?', a: ['Continuity', 'Lighting', 'Focus'], why: 'Keep props, clothes and lighting matching between shots.' },
      { q: 'Which shot best shows how a character feels?', a: ['A close-up', 'A long shot', 'A pan across the sky'], why: 'Close-ups show faces and detail.' },
      { q: 'What do you plan with a storyboard?', a: ['Each shot, drawn in order, with notes on camera and sound', 'The film\u2019s budget', 'The music charts'], why: 'Stick figures are fine. It saves time on the day.' }
    ]
  }));
})();
