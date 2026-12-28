/* Activities for the Cubs Road Safety guide (UK, ages 8 to 10 and a half). Facts from the Highway Code and THINK! Tales of the Road. */
(function () {
  "use strict";
  SS.add('uk-cb-road-signs', SS.sort({
    title: 'What does the shape say?', intro: 'Sort each sign by what it does.',
    bins: [{ id: 'order', label: '⭕ Gives an order', hint: 'Mostly circles' }, { id: 'warn', label: '🔺 Warns you', hint: 'Mostly triangles' }, { id: 'info', label: '▭ Gives information', hint: 'Rectangles' }],
    cards: [
      { t: '<span class="pic">🛑</span>Stop', bin: 'order', why: 'Stop and give way is an order.' },
      { t: '<span class="pic">⛔</span>No entry', bin: 'order', why: 'No entry is a red-ringed order sign.' },
      { t: '<span class="pic">🚳</span>No cycling', bin: 'order', why: 'A red ring means you must not.' },
      { t: '<span class="pic">🦓</span>Zebra crossing ahead', bin: 'warn', why: 'A triangle warns there\u2019s a crossing coming.' },
      { t: '<span class="pic">🔄</span>Roundabout ahead', bin: 'warn', why: 'A triangle warns of a roundabout.' },
      { t: '<span class="pic">🚧</span>Road works', bin: 'warn', why: 'Road works signs warn drivers to take care.' },
      { t: '<span class="pic">🧭</span>Town directions', bin: 'info', why: 'Direction signs are mostly rectangles.' },
      { t: '<span class="pic">🅿️</span>Parking information', bin: 'info', why: 'Information signs are rectangles.' }
    ]
  }));

  SS.add('uk-cb-road-gcc', SS.sequence({
    title: 'The Green Cross Code', intro: 'Put the five steps in order.',
    steps: [
      { t: '📍 Find a safe place to cross', why: 'Pick a crossing, or a spot where you can see far both ways.' },
      { t: '✋ Stop just before the kerb', why: 'Stop where you can see what\u2019s coming.' },
      { t: '👀 Look all round and listen', why: 'Traffic can come from any way, and you may hear it first.' },
      { t: '🚗 Let any traffic pass', why: 'Never run out, even if you think there\u2019s time.' },
      { t: '➡️ Go straight across, don\u2019t run', why: 'Keep looking and listening as you cross.' }
    ]
  }));

  SS.add('uk-cb-road-cross', SS.match({
    title: 'Which crossing?', intro: 'Tap a crossing, then tap the thing that fits it.', left: 'Crossing', right: 'Clue',
    pairs: [
      ['<span class="pic">🦓</span>Zebra', 'Wait for traffic to stop both ways', 'Drivers must give way on a zebra, but check they have stopped.'],
      ['<span class="pic">🚦</span>Pelican', 'Don\u2019t start when the green flashes', 'A flashing green figure means don\u2019t start to cross.'],
      ['<span class="pic">🔘</span>Puffin', 'Lights above the button on your side', 'Puffin figures are on your side of the road.'],
      ['<span class="pic">🚲</span>Toucan', 'Bikes and walkers cross together', 'Two can cross, so it\u2019s a toucan.'],
      ['<span class="pic">🍭</span>School crossing patrol', 'Wait for their signal', 'Cross in front of them when they signal.']
    ]
  }));

  SS.add('uk-cb-road-car', SS.story({
    title: 'Trip to the Pack meeting', intro: 'You\u2019re getting a lift. Pick the safe choice each time.',
    start: 'a',
    nodes: {
      a: { head: '🚗 Getting in', text: 'The car has stopped next to the pavement. Which door do you use?', choices: [
        { t: 'The door on the pavement side', ok: true, to: 'b', fb: 'Yes. That keeps you away from passing traffic.' },
        { t: 'The door on the road side', fb: 'Traffic passes on that side. Use the pavement side.' }] },
      b: { head: '🪑 Sitting down', text: 'It\u2019s only a short trip. What about your seat belt?', choices: [
        { t: 'Belt up before the car moves', ok: true, to: 'c', fb: 'Right. Seat belts are for every trip, short ones too.' },
        { t: 'Skip it, it\u2019s not far', fb: 'Seat belts must be worn on every trip.' }] },
      c: { head: '🎶 On the way', text: 'You want to show the driver a funny video. What do you do?', choices: [
        { t: 'Wait until the car has stopped', ok: true, to: 'd', fb: 'Good. The driver needs to watch the road.' },
        { t: 'Hold it up in front of them', fb: 'That distracts the driver and blocks their view.' }] },
      d: { head: '🪟 A friend outside', text: 'You see a friend on the pavement. How do you say hello?', choices: [
        { t: 'Wave from inside and stay in your seat', ok: true, to: 'end', fb: 'Yes. Never lean or wave out of the window.' },
        { t: 'Lean out of the window and shout', fb: 'Never lean out of the window. Stay inside.' }] },
      end: { end: true, win: true, text: '🏁 You got there safely: pavement side, belted up and no distractions.' }
    }
  }));
})();
