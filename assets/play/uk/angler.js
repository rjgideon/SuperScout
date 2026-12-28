/* Activities for the UK Angler guide. Licence ages from GOV.UK, close season dates from the Environment Agency,
   6 m from power lines from National Grid, Check Clean Dry from the GB Non-native Species Secretariat,
   habitats from Canal & River Trust species pages. */
(function () {
  "use strict";
  SS.add('uk-ang-safe', SS.sort({
    title: 'Safe spot or move on?', intro: 'You\u2019re walking the bank looking for a place to fish. For each one, decide.', take: 10,
    bins: [{ id: 'ok', label: 'Fish here', hint: 'Looks safe' }, { id: 'no', label: 'Move on', hint: 'There\u2019s a hazard' }],
    cards: [
      { t: 'A firm, flat bank with a gentle slope into slow water, clear sky above', bin: 'ok', why: 'Firm ground, no overhead hazards, easy to land a fish with a net.' },
      { t: 'A lovely swim right under the overhead power lines', bin: 'no', why: 'Keep rods at least 6 metres from overhead lines. Electricity can jump the gap.' },
      { t: 'The bank is cracked and hangs out over deep water', bin: 'no', why: 'Undercut banks can give way under your weight.' },
      { t: 'A rotten wooden platform with a plank missing', bin: 'no', why: 'Avoid old or damaged platforms and report them to the fishery.' },
      { t: 'The river is brown and rising fast after a night of heavy rain', bin: 'no', why: 'Rivers in spate rise quickly and the banks get slippery.' },
      { t: 'A fishery peg with a level platform, and your leader can see you', bin: 'ok', why: 'Made for anglers, and someone knows where you are.' },
      { t: 'Wading out to reach a better spot because it looks shallow', bin: 'no', why: 'Silt can be much deeper than you think. Don\u2019t wade.' },
      { t: 'Thunder in the distance, but the fish are biting', bin: 'no', why: 'Stop, lay the rod down flat and move to a safe place.' },
      { t: 'Rocks by the sea at low tide, without knowing when the tide turns', bin: 'no', why: 'Check tide times first. You could be cut off.' },
      { t: 'A canal towpath spot with room behind you for your kit and nobody walking past', bin: 'ok', why: 'Plenty of room to cast, and you aren\u2019t blocking the path.' }
    ]
  }));

  SS.add('uk-ang-legal', SS.quiz({
    title: 'Legal or not?', intro: 'Choose the best answer each time. These are the rules in England.', take: 6,
    qs: [
      { q: 'Kai is 12 and fishing a lake. Does Kai need a rod licence?', a: ['No, under 13s don\u2019t need one', 'Yes, everyone does', 'Only on rivers'], why: 'Under 13s don\u2019t need a rod licence. They still need permission to fish.' },
      { q: 'Priya is 14. What licence does Priya need for freshwater fishing?', a: ['A junior licence, which is free', 'An adult licence', 'None until 16'], why: 'Ages 13 to 16 need a junior licence. It costs nothing.' },
      { q: 'You have a rod licence. Can you fish any lake you like?', a: ['No, you also need the owner\u2019s permission, like a day ticket', 'Yes, the licence covers everywhere', 'Only lakes without a sign'], why: 'A licence is the law\u2019s part. The owner\u2019s permission is the other part.' },
      { q: 'It\u2019s 1 May. Can you fish for roach on a river in England?', a: ['No, it\u2019s the coarse fish close season', 'Yes, rivers are always open', 'Only at night'], why: 'The river close season runs 15 March to 15 June while fish spawn.' },
      { q: 'Your line snaps and leaves a tangle on the bank.', a: ['Collect every bit and take it home', 'Leave it, it will rot', 'Throw it in the water'], why: 'Line can trap birds and animals for years. Take all litter home.' },
      { q: 'A gate to the fishery field was shut when you arrived.', a: ['Shut it behind you', 'Leave it open for the next angler', 'Climb the fence instead'], why: 'Leave gates as you find them. Animals may be kept in that field.' },
      { q: 'How much can the fine be for fishing without a licence?', a: ['Up to \u00a32,500', 'Nothing, just a warning', '\u00a35'], why: 'GOV.UK says up to \u00a32,500.' }
    ]
  }));

  SS.add('uk-ang-home', SS.match({
    title: 'Who lives where?', intro: 'Match each fish to its usual home.', left: 'Fish', right: 'Habitat', take: 6,
    pairs: [
      ['Grayling', 'Cool, clean, fast-flowing rivers and streams', 'Fast water holds plenty of oxygen.'],
      ['Barbel', 'Fast river stretches with gravel bottoms', 'Barbel forage on the riverbed.'],
      ['Roach', 'Canals, ponds and slow rivers', 'Found in almost every Canal & River Trust canal.'],
      ['Bream', 'Slow rivers and reservoirs, in big shoals', 'They feed on the bottom in large groups.'],
      ['Carp', 'Weedy ponds and gravel pits, near reeds', 'Look for them by overhanging plants.'],
      ['Brown trout', 'Streams and rivers, often taking insects at the surface', 'That\u2019s why a floating fly works.']
    ]
  }));

  SS.add('uk-ang-ccd', SS.sequence({
    title: 'Pack up without passengers', intro: 'You\u2019ve finished on a lake and you\u2019re fishing a river next weekend. Put the pack-up in order.',
    steps: [
      { t: 'Check your net, boots and bait tub for mud, weed and tiny animals', why: 'Check comes first, before you leave the water.' },
      { t: 'Pick off anything you find and leave it at this lake', why: 'It belongs here, not in the next water.' },
      { t: 'At home, wash nets and boots thoroughly, using hot water if you can', why: 'Clean the damp corners where things hide.' },
      { t: 'Hang everything up to dry for as long as you can', why: 'Some invasive species survive about two weeks in damp kit.' },
      { t: 'Use the fully dry kit on the river', why: 'Dry kit carries no hitch-hikers.' }
    ]
  }));

  SS.add('uk-ang-knot', SS.match({
    title: 'Which knot for the job?', intro: 'Match each knot to what it does.', left: 'Knot', right: 'Job', take: 5,
    pairs: [
      ['Improved clinch knot', 'Ties line to a hook, lure or swivel', 'One of the most used knots in angling.'],
      ['Blood knot', 'Joins two lines of similar thickness', 'Useful when you need to repair a line.'],
      ['Arbor knot', 'Ties line onto the reel\u2019s spool', 'The first knot you tie when you load a reel.'],
      ['Palomar knot', 'Ties line to a hook, or a fly to a tippet', 'Tied with a doubled line.'],
      ['Uni knot', 'Loops, end-to-end joins and snelling hooks', 'One knot with lots of uses.']
    ]
  }));

  SS.add('uk-ang-return', SS.story({
    title: 'Your first roach', intro: 'Your float dips and you land a roach in the net. Your choices decide how the fish swims away.',
    meters: [{ id: 'fish', label: 'Fish welfare', start: 70 }],
    nodes: {
      start: { head: 'In the net', text: 'The roach is in the landing net, still in the water. What do you do before you touch it?', choices: [
        { t: 'Wet your hands and put the unhooking mat and disgorger ready', to: 'lift', ok: true, fb: 'Everything ready first means the fish is out of the water for the shortest time.', set: { fish: 10 } },
        { t: 'Lift it straight out by the line and swing it onto the grass', to: 'lift', ok: false, fb: 'Swinging and dropping fish on the ground hurts them. Use the net and a mat.', set: { fish: -30 } }] },
      lift: { head: 'Unhooking', text: 'The roach is on the wet mat. The hook is in its lip.', choices: [
        { t: 'Hold it gently and slide the hook out with the disgorger', to: 'deep', ok: true, fb: 'Gentle and quick. No squeezing.', set: { fish: 10 } },
        { t: 'Squeeze it tight so it can\u2019t wriggle, and pull the line', to: 'deep', ok: false, fb: 'Squeezing hurts fish, and yanking the line can tear its mouth.', set: { fish: -25 } }] },
      deep: { head: 'Next cast', text: 'Later you catch a perch that has swallowed the hook deep down. You can\u2019t reach it easily.', choices: [
        { t: 'Cut the line as close to the hook as you can and return the fish', to: 'photo', ok: true, fb: 'Better than a long struggle that harms the fish.', set: { fish: 10 } },
        { t: 'Keep digging for it, however long it takes', to: 'photo', ok: false, fb: 'Every extra minute out of water harms it. Cut the line close.', set: { fish: -25 } }] },
      photo: { head: 'A photo', text: 'Your friend wants a picture of the perch for your log.', choices: [
        { t: 'Let it recover in the net, then hold it low over the mat for one quick shot', to: 'back', ok: true, fb: 'Knee height or lower, over a mat, back in the water fast.', set: { fish: 10 } },
        { t: 'Stand up and hold it high for a better angle', to: 'back', ok: false, fb: 'If it slips from up there, it falls a long way. Keep it low.', set: { fish: -20 } }] },
      back: { head: 'Going home', text: 'How do you put the perch back?', choices: [
        { t: 'Lower it into the water and support it until it swims off', to: 'win', ok: true, fb: 'It goes when it\u2019s ready.', set: { fish: 10 } },
        { t: 'Throw it back in from the bank', to: 'oops', ok: false, fb: 'Throwing a fish can injure it. Lower it in gently.', set: { fish: -30 } }] },
      win: { end: true, win: true, headline: 'Two fish, both swimming.', text: 'Ready kit, wet hands, gentle unhooking and a low photo. That\u2019s fish welfare first, just as the badge asks.' },
      oops: { end: true, headline: 'Rough ending.', text: 'Everything was going well until the throw. Always lower a fish back into the water. Try again.' }
    }
  }));
})();
