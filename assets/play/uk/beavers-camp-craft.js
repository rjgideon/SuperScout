/* Activities for the Beavers Camp Craft guide (UK, ages 6 to 8). Picture first, few words. Tents and fires from Scout Adventures guides; reef knot from the Scout Adventures knots guide. */
(function () {
  "use strict";
  SS.add('uk-bv-camp-tent', SS.sort({
    title: 'Where shall we put the tent?', intro: 'Is it a good place for a tent?',
    bins: [{ id: 'good', label: '⛺ Good place' }, { id: 'bad', label: '🚫 Not here' }],
    cards: [
      { t: '<span class="pic">🟩</span>Flat, clear grass', bin: 'good', why: 'Flat, clear ground is best for a tent.' },
      { t: '<span class="pic">🟫</span>Flat dirt with no stones', bin: 'good', why: 'Flat ground with no stones is good for pegs and sleeping.' },
      { t: '<span class="pic">🪨</span>Stones and gravel', bin: 'bad', why: 'Pegs won\u2019t hold, and stones are lumpy.' },
      { t: '<span class="pic">🌊</span>Next to a river', bin: 'bad', why: 'Keep away from river and lake banks.' },
      { t: '<span class="pic">🌳</span>Under a big tree', bin: 'bad', why: 'Branches can fall on the tent.' },
      { t: '<span class="pic">⛰️</span>On a steep slope', bin: 'bad', why: 'You would roll downhill in the night.' }
    ]
  }));

  SS.add('uk-bv-camp-wood', SS.sort({
    title: 'Sort the firewood', intro: 'What size is it? Tinder, kindling or fuel wood?',
    bins: [{ id: 'tinder', label: '🍂 Tinder (tiny)' }, { id: 'kind', label: '🥢 Kindling (thin twigs)' }, { id: 'fuel', label: '🪵 Fuel (thumb-thick)' }, { id: 'no', label: '🚫 Never use' }],
    cards: [
      { t: '<span class="pic">📜</span>Dry birch bark', bin: 'tinder', why: 'Birch bark catches fire easily, even when damp.' },
      { t: '<span class="pic">🥢</span>Matchstick twigs', bin: 'kind', why: 'Thin, dry twigs help the fire grow.' },
      { t: '<span class="pic">👍</span>Thumb-thick sticks', bin: 'fuel', why: 'Bigger sticks keep the fire going.' },
      { t: '<span class="pic">🌿</span>Branch off a living tree', bin: 'no', why: 'Only collect dead, dry wood. Leave living trees alone.' },
      { t: '<span class="pic">🛍️</span>Plastic bag', bin: 'no', why: 'Never burn plastic.' },
      { t: '<span class="pic">⛽</span>Petrol', bin: 'no', why: 'Never use fuels like petrol to light a fire.' }
    ]
  }));

  SS.add('uk-bv-camp-reef', SS.sequence({
    title: 'Tie a reef knot', intro: 'Put the steps in order.',
    steps: [
      { t: '🪢 Hold one end in each hand', why: 'You join two ends that are the same size.' },
      { t: '⬅️ Left over right and under', why: 'That\u2019s the first half.' },
      { t: '➡️ Right over left and under', why: 'That\u2019s the second half.' },
      { t: '💪 Pull both ends tight', why: 'Pull gently to close the knot.' },
      { t: '👀 Check it lies flat', why: 'A good reef knot looks neat and flat.' }
    ]
  }));
})();
