/* Activities for the UK Quartermaster guide. Tent care from the Scout Adventures tents factsheet; rope care from the Scouts
   Whipping into shape and Rope spaghetti activities and TCV; fuel rules from Scouts gas and petrol stove guidance; first aid
   kit from St John Ambulance advice. */
(function () {
  "use strict";
  SS.add('uk-qm-tent', SS.sort({
    title: 'Tent back from camp', intro: 'Patrol tents are coming back into the store. For each one, what\u2019s the right move?', take: 10,
    bins: [{ id: 'store', label: 'Pack and store it', hint: 'Ready for next time' }, { id: 'dry', label: 'Dry it first', hint: 'Not going in the bag yet' }, { id: 'tag', label: 'Label it and tell the leader', hint: 'Not fit to go out' }],
    cards: [
      { t: 'Bone dry, all parts counted, pegs clean', bin: 'store', why: 'Folded to the bag width and rolled round the poles, it\u2019s ready.' },
      { t: 'Soaked from Sunday morning rain', bin: 'dry', why: 'Damp fabric soon gets mildew and starts to rot.' },
      { t: 'Dry, but the guy lines are still damp', bin: 'dry', why: 'Damp guy lines rot too. Dry them before packing.' },
      { t: 'Muddy pegs, otherwise fine', bin: 'dry', why: 'Scrape the mud off the pegs before they go in the bag.' },
      { t: 'Two poles in the bag instead of three', bin: 'tag', why: 'Missing parts mean it can\u2019t be pitched. Label it so nobody takes it to camp.' },
      { t: 'A hand-sized rip in the flysheet', bin: 'tag', why: 'Bigger repairs go to your leader. Label it out of use until then.' },
      { t: 'A snapped shock cord inside a pole', bin: 'tag', why: 'Label it and report it so it can be fixed before next camp.' },
      { t: 'Dry, counted, guy lines folded in thirds and knotted', bin: 'store', why: 'Folded guy lines run straight next time.' },
      { t: 'Smells musty and has black spots', bin: 'tag', why: 'That\u2019s mildew. It needs drying and your leader needs to know.' }
    ]
  }));

  SS.add('uk-qm-rope', SS.quiz({
    title: 'Rope care check', intro: 'You\u2019re sorting the pioneering ropes. Choose the best answer.', take: 6,
    qs: [
      { q: 'A rope\u2019s end is fraying. What\u2019s the best long-term fix?', a: ['Whip it', 'Melt it with a lighter', 'Tie a knot in it'], why: 'Whipping lasts. Melted ends go hard, crack and can leave sharp edges.' },
      { q: 'A rope has badly worn strands in the middle. What now?', a: ['Take it out of use. It can be cut into two shorter ropes and the new ends finished', 'Use it for light jobs only', 'Coil it with the others'], why: 'Worn rope can snap under load.' },
      { q: 'How should ropes be stored?', a: ['Coiled or hanked, so the next person can grab one without untangling it', 'In a pile in a box', 'Knotted together so they don\u2019t get lost'], why: 'Assume the next person is in a hurry.' },
      { q: 'A rope comes back soaking wet.', a: ['Coil it loosely until it\u2019s dry, then coil it properly', 'Coil it tightly straight away', 'Leave it on the floor'], why: 'Loose coils let it dry.' },
      { q: 'Why give each coil a half twist?', a: ['So the coils lie neatly instead of making figures of eight', 'To make the rope stronger', 'It doesn\u2019t matter'], why: 'Twist each coil in the same direction as you coil.' },
      { q: 'What should you keep ropes away from in the store?', a: ['Chemicals', 'Other ropes', 'Pegs'], why: 'Chemicals can damage the fibres.' },
      { q: 'What does a marlinspike help with?', a: ['Opening up the strands for splicing', 'Measuring rope length', 'Cutting rope'], why: 'It eases the strain on your hands. Store it safely, like a knife.' }
    ]
  }));

  SS.add('uk-qm-fuel', SS.sort({
    title: 'Fuel store: safe or not?', intro: 'You\u2019re checking the camp fuel store with your leader. Sort each thing you see.', take: 10,
    bins: [{ id: 'ok', label: 'That\u2019s right' }, { id: 'fix', label: 'Fix it now' }],
    cards: [
      { t: 'Gas cylinders standing upright and steady', bin: 'ok', why: 'Cylinders must stand upright and stable.' },
      { t: 'A gas cylinder lying in a ditch to keep it cool', bin: 'fix', why: 'Never below ground level. Camping gas is heavier than air and leaks collect in low places.' },
      { t: 'The gas bottle under the cooking table', bin: 'fix', why: 'Keep cylinders outside the cooking tent, not under the table, away from heat.' },
      { t: 'Petrol sealed in a container made for petrol, in the shade', bin: 'ok', why: 'Sealed, the right container, and out of the sun.' },
      { t: 'Paraffin in an old fizzy drink bottle', bin: 'fix', why: 'Use only containers made for that fuel. Someone could mistake it for a drink.' },
      { t: 'Stoves packed separately from their fuel', bin: 'ok', why: 'Scouts says to store them apart.' },
      { t: 'Refilling a lamp while it\u2019s still warm, to save time', bin: 'fix', why: 'Only refill when completely cold. Fuel vapour is invisible and can catch.' },
      { t: 'A spill wiped up straight away, with the cloth taken away carefully', bin: 'ok', why: 'Spills are wiped up at once, and anything soaked in fuel is got rid of carefully.' },
      { t: 'Meths stored next to the campfire for lighting it', bin: 'fix', why: 'Fuels are never used to light a fire, and never stored near one.' },
      { t: 'Mixing two fuels to fill a stove', bin: 'fix', why: 'Use only the fuel the stove was made for, and never mix fuels.' }
    ]
  }));

  SS.add('uk-qm-first', SS.sort({
    title: 'Restock the first aid kit', intro: 'After a weekend camp, you check the portable first aid kit. What do you do with each thing?', take: 10,
    bins: [{ id: 'keep', label: 'Keep it in' }, { id: 'replace', label: 'Replace it' }, { id: 'leader', label: 'Hand to a leader' }],
    cards: [
      { t: 'A sealed sterile dressing, in date', bin: 'keep', why: 'In date and sealed, so it\u2019s fine.' },
      { t: 'A sterile dressing past its date', bin: 'replace', why: 'Out-of-date items are replaced, especially sterile ones.' },
      { t: 'A pack of blister plasters, half used', bin: 'replace', why: 'Top up anything used, straight away.' },
      { t: 'A dressing whose wrapper has been torn open', bin: 'replace', why: 'Opened by accident or damaged means it\u2019s no longer sterile.' },
      { t: 'Scissors, clean and working', bin: 'keep', why: 'Check they still cut, then keep them.' },
      { t: 'A box of painkillers someone left in the kit', bin: 'leader', why: 'Medicines are for leaders to manage.' },
      { t: 'Foil blanket, still folded in its packet', bin: 'keep', why: 'Unused and sealed.' },
      { t: 'Only one pair of gloves left', bin: 'replace', why: 'Restock the disposable gloves.' }
    ]
  }));

  SS.add('uk-qm-log', SS.story({
    title: 'Sunday afternoon in the stores tent', intro: 'Camp is ending and everything has to come back. You\u2019re the equipment quartermaster.',
    meters: [{ id: 'kit', label: 'Kit accounted for', start: 60 }, { id: 'trust', label: 'Leader\u2019s trust', start: 60 }],
    nodes: {
      start: { head: 'Patrols bring kit back', text: 'The Kestrels drop a tent bag and run off to the minibus. \u201cIt\u2019s all there!\u201d', choices: [
        { t: 'Call them back and count the parts with them before ticking it in', to: 'peg', ok: true, fb: 'Check it in properly, while the people who used it are still there.', set: { kit: 15, trust: 10 } },
        { t: 'Tick it as returned. They said it\u2019s all there', to: 'later', ok: false, fb: 'Without a count, you won\u2019t know what\u2019s missing until next camp.', set: { kit: -20 } }] },
      later: { head: 'Three weeks later', text: 'A patrol pitches that tent at a new camp. There are no poles in the bag.', choices: [
        { t: 'Check the log, see it wasn\u2019t counted, and start counting everything in properly from now on', to: 'peg', ok: true, fb: 'Mistakes are how quartermasters learn. Count it in every time.', set: { trust: 5, kit: 10 } }] },
      peg: { head: 'Missing pieces', text: 'Tent 4 is two pegs short and the flysheet is wet.', choices: [
        { t: 'Write both in the log, swap in spare pegs, and hang the flysheet to dry when you get back', to: 'axe', ok: true, fb: 'The log shows exactly what needs doing.', set: { kit: 10, trust: 10 } },
        { t: 'Pack it wet. You\u2019ll dry it some other time', to: 'axe', ok: false, fb: 'A tent packed wet and forgotten gets mildew and rots.', set: { kit: -15 } }] },
      axe: { head: 'The tools', text: 'The bow saw comes back with no blade mask, and the axe is stuck in the chopping block.', choices: [
        { t: 'Ask your leader to free the axe, then mask both, oil them, and lock them in the tools box', to: 'win', ok: true, fb: 'Masked, dry, oiled and locked away.', set: { trust: 15, kit: 10 } },
        { t: 'Throw them in the kit box as they are', to: 'axe', ok: false, fb: 'Unmasked blades cut hands and damage other kit.', set: { trust: -15 } }] },
      win: { end: true, win: true, headline: 'Everything accounted for.', text: 'Your log shows every item out and back, what\u2019s wet, what\u2019s missing and what needs fixing. Next camp starts with kit that works.' }
    }
  }));

  SS.add('uk-qm-store', SS.quiz({
    title: 'Sort out the store', intro: 'The group store is a mess. Choose the best fix each time.', take: 6,
    qs: [
      { q: 'Tents, games and pioneering kit are all mixed in one heap.', a: ['Give each kind of kit its own labelled place', 'Put the heap in bigger boxes', 'Leave it, people know where things are'], why: 'A place for everything: you can see what\u2019s missing at a glance.' },
      { q: 'Heavy boxes are piled high and wobble.', a: ['Use racks, with heavy things low', 'Pile them higher against a wall', 'Put the light things underneath'], why: 'Scouts says racks stop unstable piles falling on people.' },
      { q: 'People climb on boxes to reach the top shelf.', a: ['Provide safe steps', 'Tell people to be careful', 'Stop using the top shelf ever'], why: 'Provide safe ways to reach higher shelves.' },
      { q: 'Axes and saws are on an open shelf.', a: ['Masked and locked away', 'On a high shelf', 'In the games box'], why: 'Sharp tools are masked and locked up.' },
      { q: 'Where do the most-used boxes go?', a: ['Nearest the door, easy to reach', 'At the very back', 'On the top shelf'], why: 'Store kit so someone in a hurry finds it first time.' },
      { q: 'The store is damp.', a: ['Tell your leader. Kit needs a store that\u2019s as dry as possible', 'Store the tents there anyway', 'Ignore it'], why: 'Storage should be dry and secure. Damp ruins tents and ropes.' }
    ]
  }));
})();
