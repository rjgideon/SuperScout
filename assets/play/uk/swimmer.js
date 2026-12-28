/* Activities for the UK Swimmer guide (stages 3 to 5). Water safety only: strokes are learned in the pool with a
   qualified teacher. Facts from Swim England and RLSS UK (water safety code), RNLI (flags, float to live, throw bags),
   RoSPA (float to live), Cheshire Fire and Rescue (shout, reach, throw) and London Fire Brigade (diving). */
(function () {
  "use strict";
  SS.add('uk-sw-where', SS.sort({
    title: 'Safe to swim here?', intro: 'Your patrol is out for the day and someone says, \u201cLet\u2019s go in!\u201d For each place, decide.', take: 10,
    bins: [{ id: 'yes', label: 'A safer choice', hint: 'Help is close by' }, { id: 'no', label: 'Stay out', hint: 'Hidden dangers' }],
    cards: [
      { t: 'The leisure centre pool, with a lifeguard on the chair', bin: 'yes', why: 'Lifeguards, marked depths and clear water make a pool the safest place to swim.' },
      { t: 'A lifeguarded beach, between the red and yellow flags', bin: 'yes', why: 'The red and yellow flags mark the area the lifeguards watch.' },
      { t: 'An organised open water session with safety cover, in a group', bin: 'yes', why: 'Swim England says to choose a lifeguarded beach, an organised session or a supervised venue.' },
      { t: 'A flooded quarry with clear blue water and nobody about', bin: 'no', why: 'Quarries are deep and cold, with hidden ledges and objects. Nobody is there to help.' },
      { t: 'The canal by the towpath on a hot afternoon', bin: 'no', why: 'Steep, slippery sides make getting out hard, and you can\u2019t see what\u2019s under the water.' },
      { t: 'A river after a night of heavy rain', bin: 'no', why: 'River flows can be strong and unpredictable, especially after rain.' },
      { t: 'The beach between the black and white chequered flags', bin: 'no', why: 'That zone is for surfboards and kayaks. Never swim or bodyboard there.' },
      { t: 'A beach with a red flag flying', bin: 'no', why: 'A red flag means dangerous conditions: don\u2019t go in the water.' },
      { t: 'Jumping off a bridge into the river, like the older kids do', bin: 'no', why: 'Rocks and objects can be hidden under the surface. Landing on them can cause life-changing injuries.' },
      { t: 'A reservoir on a sunny day, because the water looks calm', bin: 'no', why: 'Reservoirs stay very cold, and murky water hides how deep it is.' }
    ]
  }));

  SS.add('uk-sw-flags', SS.match({
    title: 'Read the beach', intro: 'Match each flag or sign to what it means.', left: 'You see', right: 'It means', take: 4,
    pairs: [
      ['Red and yellow flags', 'Lifeguards on duty: swim and bodyboard between them', 'This is the safest place to swim at the beach.'],
      ['Black and white chequered flags', 'Surfboards and kayaks only: don\u2019t swim here', 'That zone is for surfboards, kayaks and launching kitesurfers and windsurfers.'],
      ['A red flag', 'Danger: don\u2019t go into the water at all', 'It means conditions are too dangerous for anyone.'],
      ['An orange windsock', 'No inflatables on the water', 'It shows offshore or strong winds, so inflatables mustn\u2019t be used.']
    ]
  }));

  SS.add('uk-sw-float', SS.quiz({
    title: 'Fall in? Float first', intro: 'You slip off a jetty into a cold lake. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'You gasp as you hit the water. What\u2019s happening?', a: ['Cold water shock: it makes you gasp and breathe fast', 'You\u2019re about to faint', 'Nothing, the water is just a bit cold'], why: 'Cold water shock can start in water colder than 15\u00b0C, and UK water is often colder than that even in summer.' },
      { q: 'What\u2019s the first thing to do?', a: ['Lean back and float until your breathing settles', 'Swim as hard as you can for the jetty', 'Take your clothes off so you\u2019re lighter'], why: 'The RNLI and RoSPA both say float first. Fighting the water while you gasp is how people breathe in water.' },
      { q: 'Where do your ears go?', a: ['Under the water, with your head tilted back', 'Out of the water, chin on your chest', 'It doesn\u2019t matter'], why: 'Head back, ears under, keeps your mouth and nose clear of the water.' },
      { q: 'Your legs keep sinking. Is that a problem?', a: ['No, everyone floats differently. Spread your arms and legs', 'Yes, you must kick hard to keep them up', 'Yes, it means you can\u2019t float'], why: 'Legs sinking is normal. Spreading your arms and legs keeps you steady.' },
      { q: 'Your breathing is calm again. Now what?', a: ['Shout or wave for help, or swim to safety', 'Keep floating silently in case anyone notices', 'Dive under to look for the bottom'], why: 'Once you\u2019re in control, call for help or get out.' }
    ]
  }));

  SS.add('uk-sw-rescue', SS.sequence({
    title: 'Someone in trouble', intro: 'A friend has fallen into a river and is struggling near the bank. There\u2019s a lifebuoy on a post. Put your actions in order.',
    steps: [
      { t: 'Stop: don\u2019t jump in', why: 'Many people drown trying to rescue someone else. You\u2019re no help as a second casualty.' },
      { t: 'Call 999 (or get someone to) and ask for the fire service', why: 'Help needs to be on its way straight away. Inland, it\u2019s the fire service. At the coast, the Coastguard.' },
      { t: 'Shout to them: \u201cLie on your back, float like a starfish!\u201d', why: 'Floating gives them time to get their breath back.' },
      { t: 'Lie down or crouch at the edge, away from slippery ground', why: 'Low and steady, you can\u2019t be pulled in.' },
      { t: 'Throw the lifebuoy so it lands near them', why: 'Anything that floats helps them stay up.' },
      { t: 'Wait for help before trying to lift them out', why: 'They may be cold and heavy. Pulling them out alone could put you in the water too.' },
      { t: 'Make sure they get checked by the ambulance crew', why: 'Anyone who has been in the water needs medical help, even if they say they feel fine.' }
    ]
  }));

  SS.add('uk-sw-day', SS.story({
    title: 'A day by the water', intro: 'Your patrol is on a summer day trip to the coast with your leaders. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'fun', label: 'Fun', start: 60 }],
    nodes: {
      start: { head: 'Arriving', text: 'It\u2019s hot and the sea looks inviting. Your leader says swimming is allowed. Where do you go in?', choices: [
        { t: 'Between the red and yellow flags, where the lifeguards are watching', to: 'warm', ok: true, fb: 'That\u2019s the area the lifeguards watch.', set: { safe: 20 } },
        { t: 'By the rocks at the end, where it\u2019s quieter', to: 'warm', ok: false, fb: 'Quiet usually means no lifeguards, and rocks hide currents. Go between the red and yellow flags.', set: { safe: -20 } }] },
      warm: { head: 'Getting in', text: 'The water is cold. Some of the patrol want to run in and dive straight under.', choices: [
        { t: 'Warm up on the sand, then walk in and let your body get used to the cold', to: 'friend', ok: true, fb: 'Walking in lets you check the depth, and cold water shock can hit the moment you go under. Take it slowly.', set: { safe: 15, fun: 5 } },
        { t: 'Sprint in and dive under a wave', to: 'friend', ok: false, fb: 'Diving into cold water you haven\u2019t checked is how people get hurt and gasp in water. Walk in.', set: { safe: -20 } }] },
      friend: { head: 'A shout', text: 'A friend has drifted outside the flags and is waving one arm. They look scared. You\u2019re a good swimmer.', choices: [
        { t: 'Shout to the lifeguard and point, and tell your friend to float on their back', to: 'flag', ok: true, fb: 'The lifeguard is trained and has rescue kit. Your job is to raise the alarm.', set: { safe: 20 } },
        { t: 'Swim out to grab them yourself', to: 'flag', ok: false, fb: 'Even strong swimmers get into trouble rescuing someone. Tell the lifeguard and shout \u201cFloat!\u201d', set: { safe: -30 } }] },
      flag: { head: 'Later', text: 'Your friend is safe and checked over. Later, the lifeguards take down the red and yellow flags and put up a red one.', choices: [
        { t: 'Out of the water: a red flag means danger, no swimming', to: 'win', ok: true, fb: 'Conditions have changed. Time for rock pools or a game on the sand.', set: { safe: 15, fun: 10 } },
        { t: 'Stay in, you\u2019re only paddling', to: 'win', ok: false, fb: 'A red flag means don\u2019t go into the water at all.', set: { safe: -20 } }] },
      win: { end: true, win: true, headline: 'Home safe, and a good day.', text: 'You swam where the lifeguards were watching, got in carefully, raised the alarm instead of swimming out, and read the flags. Talk to your leader about it: this is just what part 1 of each stage is about.' }
    }
  }));
})();
