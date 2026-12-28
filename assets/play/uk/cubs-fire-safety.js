/* Activities for the Cubs Fire Safety guide (UK, ages 8 to 10½). Escape advice from GOV.UK Fire Kills; alarms and home risks from GOV.UK;
   fireworks from Staffordshire and Essex fire services. */
(function () {
  "use strict";
  SS.add('uk-cb-fire-plan', SS.sequence({
    title: 'Make your escape plan', intro: 'Put the steps of making a plan in order.',
    steps: [
      { t: '🚪 Find the quickest way out of each room', why: 'Walk round your home with your family.' },
      { t: '🪟 Find a second way out', why: 'In case the first way is blocked.' },
      { t: '🔑 Keep keys by the door or window', why: 'Everyone needs to find them fast.' },
      { t: '💡 Pick a meeting place outside', why: 'Then you know everyone is out.' },
      { t: '🔁 Practise it together', why: 'Practise at different times, even at night.' }
    ]
  }));

  SS.add('uk-cb-fire-alarm', SS.quiz({
    title: 'Alarm check', intro: 'What do you know about smoke and heat alarms?',
    qs: [
      { q: '<span class="pic">📅</span>How often should you test a smoke alarm?', a: ['At least once a month', 'Once every five years'], why: 'Press the test button every month.' },
      { q: '<span class="pic">🍳</span>Which alarm goes in a kitchen?', a: ['A heat alarm', 'A smoke alarm'], why: 'Cooking smoke would keep setting off a smoke alarm.' },
      { q: '<span class="pic">🏠</span>How many smoke alarms does a home need?', a: ['At least one on every level', 'Just one in the whole home'], why: 'Every floor needs one, on the ceiling.' },
      { q: '<span class="pic">🔋</span>A one-year battery needs changing…', a: ['Every year', 'Never'], why: 'Or fit a sealed ten-year alarm.' }
    ]
  }));

  SS.add('uk-cb-fire-spot', SS.sort({
    title: 'Danger or safe?', intro: 'Could this start a fire?',
    bins: [{ id: 'risk', label: '🔥 Fire danger' }, { id: 'ok', label: '✅ Safe' }],
    cards: [
      { t: '<span class="pic">🕯️</span>Candle by the curtains', bin: 'risk', why: 'Candles start about two fires a day. Keep them away from curtains.' },
      { t: '<span class="pic">🔌</span>Lots of plugs in one lead', bin: 'risk', why: 'Overloaded sockets and leads can overheat.' },
      { t: '<span class="pic">🧦</span>Socks drying on a heater', bin: 'risk', why: 'Never dry clothes on a heater.' },
      { t: '<span class="pic">🍳</span>Pan left on, nobody there', bin: 'risk', why: 'About half of home fires start with cooking.' },
      { t: '<span class="pic">🔥</span>Matches on a low table', bin: 'risk', why: 'Keep matches and lighters out of young children\u2019s reach.' },
      { t: '<span class="pic">🚪</span>Doors closed at bedtime', bin: 'ok', why: 'A closed door slows a fire down.' },
      { t: '<span class="pic">📴</span>Telly unplugged at night', bin: 'ok', why: 'Turn off and unplug things that don\u2019t need to stay on.' }
    ]
  }));

  SS.add('uk-cb-fire-night', SS.story({
    title: 'Bonfire Night', intro: 'You\u2019re at a bonfire and fireworks night. Make good choices.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }],
    start: 'a',
    nodes: {
      a: { text: '🎆 The display is about to start. Where do you stand?', choices: [
        { t: 'Behind the barrier, well back', to: 'b', ok: true, fb: 'Bonfire barriers should keep people at least five metres away.', set: { safe: 15 } },
        { t: 'Right at the front, near the bonfire', to: 'b', ok: false, fb: 'Too close. Stand well back behind the barrier.', set: { safe: -20 } }] },
      b: { text: '✨ A grown-up offers you a sparkler. What do you do?', choices: [
        { t: 'Put on gloves and hold it at arm\u2019s length', to: 'c', ok: true, fb: 'Gloves, one at a time, arm\u2019s length.', set: { safe: 15 } },
        { t: 'Grab two and wave them near your friend', to: 'c', ok: false, fb: 'One at a time, and away from other people.', set: { safe: -20 } }] },
      c: { text: '🪣 Your sparkler has gone out. Where does it go?', choices: [
        { t: 'In the bucket of cold water', to: 'd', ok: true, fb: 'Sparklers stay hot for a long time after they go out.', set: { safe: 10 } },
        { t: 'On the grass', to: 'd', ok: false, fb: 'Someone could step on it. Put it in cold water.', set: { safe: -15 } }] },
      d: { text: '🧨 A firework was lit but nothing happened. Your friend wants to look.', choices: [
        { t: 'Stay back and tell an adult', to: 'win', ok: true, fb: 'A lit firework can still go off.', set: { safe: 15 } },
        { t: 'Go and have a look', to: 'lose', ok: false, fb: 'Never go near a firework once it\u2019s lit.', set: { safe: -40 } }] },
      win: { end: true, win: true, text: 'You stood back, used your sparkler safely and kept away from the dud firework. Brilliant night!' },
      lose: { end: true, text: 'Stop! Never go back to a lit firework, even if it didn\u2019t go off. Try again.' }
    }
  }));
})();
