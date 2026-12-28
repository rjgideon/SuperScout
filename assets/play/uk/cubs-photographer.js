/* Activities for the Cubs Photographer guide (UK, ages 8 to 10½). Tips from the Scouts "Pose for a picture" sheet and Eden Rivers Trust; sharing from CEOP Education. */
(function () {
  "use strict";
  SS.add('uk-cb-photo-tips', SS.sort({
    title: 'Better photos', intro: 'Will this help your photo or spoil it?',
    bins: [{ id: 'good', label: '👍 Helps' }, { id: 'bad', label: '👎 Spoils it' }],
    cards: [
      { t: '<span class="pic">✋</span>Hold the camera steady', bin: 'good', why: 'A steady camera means no blur.' },
      { t: '<span class="pic">☀️</span>Light behind you or to the side', bin: 'good', why: 'Your subject is lit up, not dark.' },
      { t: '<span class="pic">🔍</span>Get in close', bin: 'good', why: 'Fill the picture with your subject.' },
      { t: '<span class="pic">📐</span>Subject a third of the way across', bin: 'good', why: 'That\u2019s the rule of thirds.' },
      { t: '<span class="pic">🔁</span>Take a few, keep the best', bin: 'good', why: 'Someone may blink. Take another.' },
      { t: '<span class="pic">👆</span>Finger over the lens', bin: 'bad', why: 'Make sure nothing blocks the lens.' },
      { t: '<span class="pic">💨</span>Jab the button hard', bin: 'bad', why: 'Press gently so the camera doesn\u2019t move.' },
      { t: '<span class="pic">🌅</span>Shoot straight into the sun', bin: 'bad', why: 'Your subject will come out dark.' }
    ]
  }));

  SS.add('uk-cb-photo-ok', SS.quiz({
    title: 'Is it OK?', intro: 'Photos of people need care. Pick the right choice.',
    qs: [
      { q: '<span class="pic">📸</span>You want a photo of your friend', a: ['Ask them first', 'Just take it'], why: 'Only photograph people if they say yes.' },
      { q: '<span class="pic">🏫</span>A photo shows your school badge', a: ['Ask a trusted adult before sharing it', 'Post it straight away'], why: 'A school uniform can show where you are.' },
      { q: '<span class="pic">🌐</span>You want to post your best photos online', a: ['Check with a trusted adult first', 'Post them all, it\u2019s fine'], why: 'Once a photo is online, you can\u2019t be sure who sees or shares it.' },
      { q: '<span class="pic">🙅</span>Someone says no to a photo', a: ['Don\u2019t take it', 'Take it anyway'], why: 'No means no.' }
    ]
  }));

  SS.add('uk-cb-photo-anim', SS.sequence({
    title: 'Make a stop-motion animation', intro: 'Put the steps in order.',
    steps: [
      { t: '📝 Plan a tiny story', why: 'Keep it short: a model walking, jumping or waving.' },
      { t: '📱 Fix the camera so it can\u2019t move', why: 'Lean it on something or use a stand.' },
      { t: '🧸 Move the model a tiny bit', why: 'Small moves make smooth animation.' },
      { t: '📸 Take a photo, then move again', why: 'Repeat lots of times.' },
      { t: '▶️ Play the photos quickly', why: 'Fast photos look like movement.' }
    ]
  }));
})();
