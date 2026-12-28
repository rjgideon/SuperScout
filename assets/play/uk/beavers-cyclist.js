/* Activities for the Beavers Cyclist guide (UK, ages 6 to 8). Safety from THINK!, helmet fit from Cycling UK, tyres from BikeRadar. */
(function () {
  "use strict";
  SS.add('uk-bv-cyc-kit', SS.match({
    title: 'What does it do?', intro: 'Tap a piece of kit, then tap what it does.', left: 'Kit', right: 'It helps you',
    pairs: [
      ['<span class="pic">⛑️</span>Helmet', 'Protect your head', 'A helmet helps protect your head if you fall.'],
      ['<span class="pic">🦺</span>Bright vest', 'Stand out', 'Bright, light colours help drivers see you.'],
      ['<span class="pic">✨</span>Reflective strip', 'Shine in headlights', 'Reflective things light up when light hits them.'],
      ['<span class="pic">🔦</span>Bike lights', 'Be seen in the dark', 'Use lights when it\u2019s dark or hard to see.']
    ]
  }));

  SS.add('uk-bv-cyc-helmet', SS.quiz({
    title: 'Is the helmet on right?', intro: 'Pick the right answer.', take: 'Level, snug, V straps under the ears, one or two fingers under the chin strap.',
    qs: [
      { q: '<span class="pic">⛑️</span>Where should the helmet sit?', a: ['Level, just above my eyebrows', 'Tipped back on my head'], why: 'If your forehead shows, it isn\u2019t protected.' },
      { q: '<span class="pic">📏</span>How many fingers under the chin strap?', a: ['One or two', 'A whole hand'], why: 'Snug, but you can still yawn.' },
      { q: '<span class="pic">🔻</span>Where do the side straps go?', a: ['In a V under each ear', 'Over my ears'], why: 'The straps make a V just under your ears.' },
      { q: '<span class="pic">🔁</span>You shake your head. The helmet wobbles.', a: ['Make it tighter', 'That\u2019s fine'], why: 'A good helmet moves with your head.' }
    ]
  }));

  SS.add('uk-bv-cyc-pump', SS.sequence({
    title: 'Pump up a tyre', intro: 'Put the steps in order.',
    steps: [
      { t: '🔍 Find the valve', why: 'It sticks out from the wheel.' },
      { t: '🧢 Take the cap off', why: 'Keep it safe so you can put it back.' },
      { t: '🔌 Push the pump on', why: 'Push it on firmly so air doesn\u2019t leak.' },
      { t: '💨 Pump in air', why: 'The right amount is printed on the side of the tyre.' },
      { t: '✅ Pump off, cap on', why: 'A little hiss is normal. Put the cap back.' }
    ]
  }));
})();
