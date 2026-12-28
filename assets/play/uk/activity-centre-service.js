/* Activities for the UK Activity Centre Service guide. Pipes from the Met Office, drains from Which? and Severn Trent,
   hand washing from the NHS, stoves from Scouts carbon monoxide guidance. */
(function () {
  "use strict";
  SS.add('uk-acs-jobs', SS.sort({
    title: 'Yours to do, or ask first?', intro: 'It\u2019s your first day helping the warden. Sort each job.', take: 9,
    bins: [{ id: 'go', label: 'Fine once shown', hint: 'A job for a young volunteer' }, { id: 'ask', label: 'Stop and ask', hint: 'Needs a trained adult or permission' }],
    cards: [
      { t: 'Showing a Cub pack the way to their pitch', bin: 'go', why: 'A friendly welcome is a big part of the job.' },
      { t: 'Starting the ride-on mower because the grass looks long', bin: 'ask', why: 'Machines are for trained people, and only when the warden says.' },
      { t: 'Emptying the bins into the right skips, wearing gloves', bin: 'go', why: 'Then wash your hands.' },
      { t: 'Climbing onto the toilet block roof to clear a gutter', bin: 'ask', why: 'Working at height is a job for trained adults with the right kit.' },
      { t: 'Raking leaves out of a ditch', bin: 'go', why: 'A useful job that keeps water draining.' },
      { t: 'Fixing a frayed climbing rope with tape so it can still be used', bin: 'ask', why: 'Damaged safety kit comes out of use and goes to the instructor.' },
      { t: 'Restocking soap and paper towels in the toilet block', bin: 'go', why: 'Clean hands stop bugs spreading round camp.' },
      { t: 'Mixing two cleaning products to make a stronger one', bin: 'ask', why: 'Never. Bleach mixed with other cleaners can make toxic gas.' },
      { t: 'Writing today\u2019s jobs in your diary for the warden to sign', bin: 'go', why: 'That\u2019s your evidence for the five days.' },
      { t: 'Using the chainsaw to cut up a fallen branch', bin: 'ask', why: 'Chainsaws are only for trained, qualified adults.' }
    ]
  }));

  SS.add('uk-acs-kit', SS.sequence({
    title: 'A tent comes back from hire', intro: 'A group has returned a hired tent. Put the warden\u2019s routine in order.',
    steps: [
      { t: 'Count the parts against the list: poles, pegs, guy lines, flysheet, inner', why: 'Find what\u2019s missing while the group is still here.' },
      { t: 'Check for rips, broken poles and stuck zips', why: 'Damage found now gets fixed before the next group.' },
      { t: 'If it\u2019s wet, hang it up to dry fully', why: 'A tent packed wet grows mould.' },
      { t: 'Label anything damaged and take it out of use', why: 'Never hand out broken kit.' },
      { t: 'Note the check in the equipment log', why: 'The log shows who checked it and when.' },
      { t: 'Pack it neatly and put it back in its place in the store', why: 'So it\u2019s easy to find next time.' }
    ]
  }));

  SS.add('uk-acs-pipe', SS.story({
    title: 'Ice in the shower block', intro: 'A cold January weekend. You and the warden are opening up on Saturday morning.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'water', label: 'Water saved', start: 60 }],
    nodes: {
      start: { head: '8:00 am', text: 'The shower block taps give nothing. The warden thinks a pipe has frozen. Someone suggests a gas blowtorch.', choices: [
        { t: 'No flames. Use hot water bottles or hot wet towels on the pipe, slowly', to: 'drip', ok: true, fb: 'The Met Office says thaw slowly and never with a naked flame or blowtorch.', set: { safe: 20 } },
        { t: 'Blowtorch it, it\u2019ll be quicker', to: 'drip', ok: false, fb: 'Flames can damage the pipe and start a fire. Thaw it slowly.', set: { safe: -30 } }] },
      drip: { head: '9:30 am', text: 'Water starts spraying from a split in the pipe and running across the floor towards a socket.', choices: [
        { t: 'Turn off the stop tap, and keep everyone away from the electrics', to: 'power', ok: true, fb: 'Water off first. Never touch electrics near water.', set: { safe: 15, water: 20 } },
        { t: 'Hold a towel over the split and shout for help', to: 'power', ok: false, fb: 'Water keeps pouring and you\u2019re standing in it near a socket. Stop tap first.', set: { safe: -20, water: -20 } }] },
      power: { head: '9:35 am', text: 'The water is off. The socket is wet.', choices: [
        { t: 'The warden switches it off at the fuse box. You don\u2019t touch the socket', to: 'mop', ok: true, fb: 'Electrics near water are an adult\u2019s job, from the fuse box.', set: { safe: 20 } },
        { t: 'Unplug the heater from the wet socket', to: 'mop', ok: false, fb: 'Don\u2019t touch electrics that water has reached.', set: { safe: -30 } }] },
      mop: { head: '10:00 am', text: 'What next?', choices: [
        { t: 'Open the taps to drain the pipes, mop up, and the warden calls a plumber', to: 'win', ok: true, fb: 'Draining takes pressure off and limits the damage.', set: { water: 15 } },
        { t: 'Turn the water back on to see if it\u2019s still leaking', to: 'oops', ok: false, fb: 'It is, and the floor floods again. Wait for the plumber.', set: { water: -30 } }] },
      win: { end: true, win: true, headline: 'Crisis sorted.', text: 'No flames, water off, electrics left to the warden, and the plumber on the way. Next job: lagging the pipes in that block.' },
      oops: { end: true, headline: 'Second flood.', text: 'Leave the water off until the pipe is repaired. Try again.' }
    }
  }));

  SS.add('uk-acs-drain', SS.sort({
    title: 'Down the drain?', intro: 'What can go down the sink or toilet, and what goes in the bin?', take: 8,
    bins: [{ id: 'ok', label: 'Down the drain', hint: 'Fine' }, { id: 'bin', label: 'In the bin', hint: 'Causes blockages or pollution' }],
    cards: [
      { t: 'Toilet paper', bin: 'ok', why: 'Drains are built for toilet paper, human waste and used water.' },
      { t: 'Wet wipes, even \u201cflushable\u201d ones', bin: 'bin', why: 'Wipes are one of the main causes of blockages.' },
      { t: 'Fat from the frying pan, once it\u2019s cooled', bin: 'bin', why: 'Fat sets hard in pipes. Let it cool and bin it.' },
      { t: 'Soapy washing-up water', bin: 'ok', why: 'Scrape the plates first.' },
      { t: 'Coffee grounds', bin: 'bin', why: 'They don\u2019t dissolve and can form a hard blockage.' },
      { t: 'Leftover paint', bin: 'bin', why: 'Never down a drain. It needs a hazardous waste service.' },
      { t: 'Sanitary products', bin: 'bin', why: 'Always in the bin, never the toilet.' },
      { t: 'Old medicine', bin: 'bin', why: 'Never down a drain or toilet. It needs a hazardous waste service.' }
    ]
  }));

  SS.add('uk-acs-pick', SS.match({
    title: 'Why it matters', intro: 'Match each site job to the reason it matters.', left: 'Job', right: 'Why', take: 6,
    pairs: [
      ['Lagging outdoor pipes', 'Stops them freezing and bursting in winter', 'Prevention is cheaper than a burst.'],
      ['Clearing ditches before winter', 'Keeps pitches and paths from flooding', 'Water needs somewhere to go.'],
      ['Restocking soap in the toilets', 'Stops tummy bugs spreading round camp', 'About 20 seconds with soap, every time.'],
      ['Sorting recycling', 'More gets used again instead of thrown away', 'Follow the council\u2019s rules for each bin.'],
      ['Marking paths', 'Keeps people off nesting areas and plants', 'Respecting wildlife.'],
      ['Keeping the booking system up to date', 'Two groups aren\u2019t given the same pitch', 'Computers help run the site.']
    ]
  }));

  SS.add('uk-acs-better', SS.sort({
    title: 'Who does it help most?', intro: 'Ideas for improving a campsite. Who does each one help most?', take: 8,
    bins: [{ id: 'camp', label: 'Campers', hint: 'A better visit' }, { id: 'site', label: 'The site', hint: 'Saves time or money' }, { id: 'nat', label: 'Nature', hint: 'Helps wildlife' }],
    cards: [
      { t: 'A covered cooking shelter with open sides', bin: 'camp', why: 'Somewhere to cook in the rain, with air moving through.' },
      { t: 'Water butts on the roofs to water the gardens', bin: 'site', why: 'Free water, and less from the mains.' },
      { t: 'A wildflower meadow instead of mown grass in one corner', bin: 'nat', why: 'Food and shelter for insects.' },
      { t: 'Step-free paths to the toilets and a wider accessible shower', bin: 'camp', why: 'More people can use the site easily.' },
      { t: 'Solar lights along the main path', bin: 'site', why: 'Lower electricity bills.' },
      { t: 'Bird and bat boxes in the woods', bin: 'nat', why: 'Homes for wildlife.' },
      { t: 'Clear signs with a map at the entrance', bin: 'camp', why: 'Groups find their pitch first time.' },
      { t: 'An online equipment log instead of paper', bin: 'site', why: 'Checks are quicker to find and update.' }
    ]
  }));
})();
