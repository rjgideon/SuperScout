/* Activities for the Cubs Backwoods Cooking guide (UK, ages 8 to 10 and a half). Fire sizes and putting out from the Scout Adventures fire lighting guide and the Scouts damper snakes activity; burns from the NHS. */
(function () {
  "use strict";
  SS.add('uk-cb-bwc-sizes', SS.sort({
    title: 'Tinder, kindling or fuel?', intro: 'A fire builds from small to big. Tap where each one goes.',
    bins: [{ id: 'tinder', label: '🪶 Tinder', hint: 'Fine and dry' }, { id: 'kind', label: '🥢 Kindling', hint: 'Matchstick thin' }, { id: 'fuel', label: '🪵 Fuel wood', hint: 'Thumb thick' }],
    cards: [
      { t: '<span class="pic">📜</span>Curls of birch bark', bin: 'tinder', why: 'Birch bark burns even when damp, because of its natural oils.' },
      { t: '<span class="pic">🪶</span>A bundle of fine, dry stuff', bin: 'tinder', why: 'Tinder is fine and dry, packed in a bundle.' },
      { t: '<span class="pic">🌿</span>Tiny dry twigs', bin: 'kind', why: 'Matchstick-thin twigs catch from the tinder.' },
      { t: '<span class="pic">🥢</span>Thin sticks you snap easily', bin: 'kind', why: 'Thin twigs go on as kindling, in a V shape.' },
      { t: '<span class="pic">🪵</span>Sticks as thick as your thumb', bin: 'fuel', why: 'Fuel wood goes on a bit at a time once the fire is going.' },
      { t: '<span class="pic">➕</span>Added a few at a time as the fire grows', bin: 'fuel', why: 'Fuel wood goes on bit by bit once the kindling is burning.' }
    ]
  }));

  SS.add('uk-cb-bwc-evening', SS.story({
    title: 'Campfire cooking night', intro: 'Your Pack is cooking on a fire your leaders have lit. Your choices decide how it goes.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'food', label: 'Tasty food', start: 60 }],
    nodes: {
      start: { head: 'Getting ready', text: 'The fire is crackling. Your hair is long and your hoodie has dangly strings. What first?', choices: [
        { t: 'Tie back my hair and tuck the strings in', to: 'stick', ok: true, fb: 'Hair tied back and nothing loose. Ready.', set: { safe: 20 } },
        { t: 'Go straight to the fire', to: 'stick', ok: false, fb: 'Loose hair and strings can catch. Tie back and tuck in first.', set: { safe: -25 } }] },
      stick: { head: 'Damper on a stick', text: 'Time to cook damper bread. Which stick do you use?', choices: [
        { t: 'A long fresh green stick, strong enough for the dough', to: 'where', ok: true, fb: 'Long keeps your hands away from the fire, and strong holds the dough.', set: { safe: 15 } },
        { t: 'A short dry stick from the woodpile', to: 'where', ok: false, fb: 'A short stick puts your hand near the heat. Use a long, live, green one.', set: { safe: -20 } }] },
      where: { head: 'Cooking', text: 'Where do you hold your damper?', choices: [
        { t: 'Over the hot embers, turning it slowly', to: 'potato', ok: true, fb: 'That\u2019s how your leader showed you. Keep turning so it cooks all round.', set: { food: 20 } },
        { t: 'Right in the big flames to be quick', to: 'potato', ok: false, fb: 'Big flames are too fierce. Hold it over the embers, as your leader shows.', set: { food: -25 } }] },
      potato: { head: 'Potatoes', text: 'The foil potatoes in the embers look ready.', choices: [
        { t: 'Ask a leader to lift them out with long tongs', to: 'burn', ok: true, fb: 'Leaders use tongs and heat-proof gloves for the embers.', set: { safe: 15, food: 10 } },
        { t: 'Grab one out with my fingers', to: 'burn', ok: false, fb: 'Embers and foil are very hot. Leave it to a leader with tongs.', set: { safe: -30 } }] },
      burn: { head: 'Ouch!', text: 'Your friend touches the hot billy can handle and hurts their finger.', choices: [
        { t: 'Tell a leader and cool it under cool running water for 20 minutes', to: 'out', ok: true, fb: 'That\u2019s what the NHS says for a burn: cool water for 20 minutes.', set: { safe: 20 } },
        { t: 'Rub butter on it', to: 'out', ok: false, fb: 'The NHS says never put butter, creams or oils on a burn.', set: { safe: -25 } }] },
      out: { head: 'Bedtime', text: 'Everyone has eaten. What happens to the fire?', choices: [
        { t: 'Leaders let it die down, spread the embers and soak them until it\u2019s out', to: 'win', ok: true, fb: 'Spread, soak, stir, and check it\u2019s completely out.', set: { safe: 20 } },
        { t: 'Leave it glowing for the morning', to: 'oops', ok: false, fb: 'A fire is never left alone.', set: { safe: -40 } }] },
      win: { end: true, win: true, headline: 'Tasty and safe.', text: 'Hair tied back, cooking on embers, leaders on the hot jobs and a fire put out properly. Great backwoods cooking.' },
      oops: { end: true, headline: 'Not safe to leave.', text: 'The cooking went well, but a fire must never be left alone. Let it die down, spread it, soak it and check it\u2019s out. Try again.' }
    }
  }));

  SS.add('uk-cb-bwc-out', SS.sequence({
    title: 'Putting the fire out', intro: 'Put the steps in order.',
    steps: [
      { t: '🛑 Stop adding wood', why: 'Let the fire die down by itself first.' },
      { t: '🪵 Spread the embers with a stick', why: 'Spread out, they cool faster.' },
      { t: '🪣 Pour water over them', why: 'Stand back from the steam.' },
      { t: '🥄 Stir and pour again until it\u2019s all out', why: 'Mix the water through so nothing is still hot underneath.' },
      { t: '🧹 Clear up and leave no trace', why: 'Take rubbish away and leave the place as you found it.' }
    ]
  }));
})();
