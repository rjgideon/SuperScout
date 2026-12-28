/* Activities for the UK Circus Skills guide. Skill groups and the two-different-groups rule from the Scouts Circus Skills
   badge page; what to wear from the National Centre for Circus Arts youth programme page; history from the V&A's
   "The story of circus" and GOV.UK's travelling circuses guidance. */
(function () {
  "use strict";
  SS.add('uk-cs-groups', SS.sort({
    title: 'Which group?', intro: 'Sort each skill into its group from the badge page.', take: 10,
    bins: [
      { id: 'aerial', label: 'Aerial', hint: 'Up high' },
      { id: 'balance', label: 'Balance', hint: 'Staying up' },
      { id: 'manip', label: 'Manipulative', hint: 'Props in your hands' },
      { id: 'ground', label: 'Ground', hint: 'On the floor' },
      { id: 'spin', label: 'Spinning', hint: 'Round and round' }
    ],
    cards: [
      { t: 'Trapeze', bin: 'aerial', why: 'Aerial.' },
      { t: 'Aerial rope', bin: 'aerial', why: 'Aerial.' },
      { t: 'Stilts', bin: 'balance', why: 'Balance.' },
      { t: 'Roller bolo', bin: 'balance', why: 'Balance.' },
      { t: 'Trick-cycling', bin: 'balance', why: 'Balance.' },
      { t: 'Diablo', bin: 'manip', why: 'Manipulative.' },
      { t: 'Devil sticks', bin: 'manip', why: 'Manipulative.' },
      { t: 'Cigar boxes', bin: 'manip', why: 'Manipulative.' },
      { t: 'Tumbling', bin: 'ground', why: 'Ground.' },
      { t: 'Handstands', bin: 'ground', why: 'Ground.' },
      { t: 'Poi', bin: 'spin', why: 'Spinning.' },
      { t: 'Spinning plates', bin: 'spin', why: 'Spinning.' }
    ]
  }));

  SS.add('uk-cs-pick', SS.sort({
    title: 'Does this pair count?', intro: 'Your two skills must come from different groups. Does each pair count?', take: 8,
    bins: [{ id: 'yes', label: 'Counts', hint: 'Different groups' }, { id: 'no', label: 'Doesn\u2019t count', hint: 'Same group' }],
    cards: [
      { t: 'Juggling and diabolo', bin: 'yes', why: 'Juggling and manipulative: two groups.' },
      { t: 'Diablo and devil sticks', bin: 'no', why: 'Both are manipulative.' },
      { t: 'Stilts and poi', bin: 'yes', why: 'Balance and spinning.' },
      { t: 'Handstands and tumbling', bin: 'no', why: 'Both are ground skills.' },
      { t: 'Clowning make-up and yo-yo', bin: 'yes', why: 'Clowning and spinning.' },
      { t: 'Poi and spinning plates', bin: 'no', why: 'Both are spinning.' },
      { t: 'Trapeze and juggling', bin: 'yes', why: 'Aerial and juggling.' },
      { t: 'Stilts and trick-cycling', bin: 'no', why: 'Both are balance.' },
      { t: 'Devil sticks and stilts', bin: 'yes', why: 'Manipulative and balance.' }
    ]
  }));

  SS.add('uk-cs-show', SS.story({
    title: 'Showtime', intro: 'You\u2019re performing juggling and stilts at the Group\u2019s family evening.',
    meters: [{ id: 'show', label: 'The show', start: 50 }, { id: 'safe', label: 'Safety', start: 60 }],
    nodes: {
      start: { head: 'Getting ready', text: 'Twenty minutes to go. You\u2019re in your favourite jeans and a chunky bracelet.', choices: [
        { t: 'Change into leggings or tracksuit bottoms and take off the bracelet', to: 'space', ok: true, fb: 'Circus teachers say avoid jeans and jewellery. You\u2019ll move better too.', set: { safe: 15 } },
        { t: 'Stay as you are, it looks good', to: 'space', ok: false, fb: 'Jeans restrict movement and jewellery can catch. Change first.', set: { safe: -15 } }] },
      space: { head: 'The space', text: 'The hall is full. Some little ones are sitting right at the front edge of where you\u2019ll walk on stilts.', choices: [
        { t: 'Ask a leader to move everyone back and keep a clear space', to: 'drop', ok: true, fb: 'A clear floor and nobody too close keeps everyone safe.', set: { safe: 20 } },
        { t: 'Start anyway and try to avoid them', to: 'drop', ok: false, fb: 'If you wobble, they\u2019re in the way. Clear the space first.', set: { safe: -25 } }] },
      drop: { head: 'Uh-oh', text: 'Halfway through your juggling, you drop a ball. It rolls away.', choices: [
        { t: 'Smile, pick it up and carry on', to: 'end', ok: true, fb: 'Audiences love a performer who keeps going. You rehearsed this.', set: { show: 20 } },
        { t: 'Stop and walk off', to: 'end', ok: false, fb: 'Everyone drops things. Smile, pick it up and finish your routine.', set: { show: -20 } }] },
      end: { head: 'The finish', text: 'You\u2019ve done both skills. How do you end?', choices: [
        { t: 'Finish with your best trick, then a clear bow', to: 'win', ok: true, fb: 'A clear finish tells the audience when to clap.', set: { show: 20 } },
        { t: 'Just stop and wander off', to: 'win', ok: false, fb: 'Plan a clear finish so your audience knows it\u2019s over.', set: { show: -10 } }] },
      win: { end: true, win: true, headline: 'Take a bow!', text: 'Safe kit, a clear space, a recovery from a drop and a proper finish. That\u2019s requirement 3.' }
    }
  }));

  SS.add('uk-cs-history', SS.sequence({
    title: 'Circus through time', intro: 'Put these moments from the V&A\u2019s story of circus in order, oldest first.',
    steps: [
      { t: 'Philip and Patty Astley set up a riding school in London (1768)', why: 'Astley is often called the father of the modern circus.' },
      { t: 'Hundreds of circuses tour Britain (mid-1800s)', why: 'Early touring shows were often run by a single family.' },
      { t: 'Bertram Mills opens a show at Olympia, London (1920)', why: 'He ran Christmas shows there until 1966.' },
      { t: 'People begin to question animals in circuses (1960s and 70s)', why: 'Nature programmes on TV and safari parks changed attitudes.' },
      { t: 'Britain\u2019s first circus school opens (1983)', why: 'Set up by Gerry Cottle.' },
      { t: 'The National Centre for Circus Arts opens in London (1989)', why: 'Training the next generation of performers.' },
      { t: 'A law stops wild animals performing in travelling circuses in England (2019 Act)', why: 'The Wild Animals in Circuses Act 2019.' }
    ]
  }));
})();
