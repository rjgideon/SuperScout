/* Activities for the UK Explorers Hill Walker guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-hill-terrain', SS.quiz({
    title: 'Which terrain?', intro: 'Scouts sorts hill walking by terrain, and the terrain decides who must lead.',
    qs: [
      { q: 'A walk reaches 850 m. Which terrain is it?', a: ['Terrain Two', 'Terrain One', 'Terrain Zero'], why: 'Over 800 m is Terrain Two.' },
      { q: 'A low moorland walk that’s two hours from the nearest road. Which terrain?', a: ['Terrain One', 'Terrain Zero', 'Terrain Two'], why: '30 minutes to 3 hours from help, with no steep or rocky ground, is Terrain One.' },
      { q: 'A ridge at 600 m where you need your hands for balance. Which terrain?', a: ['Terrain Two', 'Terrain One', 'Terrain Zero'], why: 'Steep or rocky ground where a slip could cause a fall is Terrain Two, whatever the height.' },
      { q: 'Who must lead or supervise a Terrain Two walk?', a: ['Someone with a Terrain Two hillwalking permit', 'Any adult', 'The oldest Explorer'], why: 'Terrain Two needs the right permit holder.' }
    ]
  }));
  SS.add('uk-ex-hill-mist', SS.story({
    title: 'Cloud comes down', intro: 'You’re leading a section on a Terrain One hill, with a qualified leader supervising. The cloud drops and you can see 30 metres.',
    meters: [{ id: 'safe', label: 'Group safety', start: 70 }],
    nodes: {
      start: { head: 'In the cloud', text: 'The path splits and you can’t see either way ahead.', choices: [
        { t: 'Stop, set the map with the compass, and work out where you are before moving', to: 'bear', ok: true, fb: 'Stopping to check is quicker than getting lost.', set: { safe: 15 } },
        { t: 'Take the wider path, it’s probably right', to: 'lost', ok: false, fb: 'Guessing in cloud is how groups get lost.', set: { safe: -30 } }] },
      bear: { head: 'Moving on', text: 'You know where you are. The next point is a cairn 400 m away.', choices: [
        { t: 'Take a bearing, count paces and keep everyone in sight', to: 'cold', ok: true, fb: 'Bearing plus pacing gets you there in poor visibility.', set: { safe: 15 } },
        { t: 'Spread out so you cover more ground', to: 'cold', ok: false, fb: 'Never spread out in cloud. Keep the group together.', set: { safe: -25 } }] },
      cold: { head: 'Getting cold', text: 'At the cairn, one Explorer is shivering hard and fumbling with zips.', choices: [
        { t: 'Get them into dry layers and a group shelter, give them food, and tell the leader', to: 'win', ok: true, fb: 'Shivering and clumsiness are early signs of hypothermia. Act early.', set: { safe: 15 } },
        { t: 'Tell them to walk faster to warm up', to: 'lost', ok: false, fb: 'They may get worse. Warm them up and tell the leader.', set: { safe: -30 } }] },
      lost: { end: true, headline: 'Not this time.', text: 'In cloud, stop, check and stay together. Try again.' },
      win: { end: true, win: true, headline: 'Calm in the cloud.', text: 'You checked before moving, navigated on a bearing, kept the group together and spotted the cold Explorer early.' }
    }
  }));
})();
