/* Activities for the Snowsports staged badge, stages 1 and 2 (UK, any section, written for ages 4 to 10). Picture first.
   Kinds from Snowsport England and sportscotland, places from Snowsport England, VisitScotland and the Ski Club of Great Britain, kit from Snowsport England,
   slope rules from the FIS code as given by the Ski Club of Great Britain. Practice only: skills are taught by an instructor. */
(function () {
  "use strict";
  SS.add('uk-st-snow-kinds', SS.match({
    title: 'Kinds of snowsports', intro: 'Tap a snowsport, then tap what you ride on.', left: 'Snowsport', right: 'What you use',
    pairs: [
      ['<span class="pic">🎿</span>Skiing', 'Two skis, often with poles', 'Skiers have one ski on each foot.'],
      ['<span class="pic">🏔️</span>Snowboarding', 'One wide board', 'Both feet are on one board.'],
      ['<span class="pic">🌲</span>Cross-country skiing', 'Long thin skis on flatter ground', 'It\u2019s also called Nordic skiing.'],
      ['<span class="pic">🛷</span>Sledging', 'A sledge', 'Sledging is a snowsport too.']
    ]
  }));

  SS.add('uk-st-snow-places', SS.match({
    title: 'Places to ski', intro: 'Tap a place, then tap what it is like.', left: 'Place', right: 'What it\u2019s like',
    pairs: [
      ['<span class="pic">🏢</span>Indoor snow centre', 'Real snow inside, all year', 'England has five, with lessons all year round.'],
      ['<span class="pic">🟩</span>Dry slope', 'A special surface, not snow', 'You can ski on it outdoors in any weather.'],
      ['<span class="pic">🏔️</span>Scottish ski centre', 'Mountains with real snow', 'Scotland has five, like Cairngorm Mountain and Glenshee.'],
      ['<span class="pic">⛰️</span>Small ski area in England', 'Real snow in some winters', 'There are a few, like Raise in the Lake District.']
    ]
  }));

  SS.add('uk-st-snow-kit', SS.sort({
    title: 'Pack for the snow centre', intro: 'You\u2019re going to an indoor snow centre. Pack it, or leave it?',
    bins: [{ id: 'take', label: '🎒 Take it' }, { id: 'leave', label: '🏠 Leave it' }],
    cards: [
      { t: '<span class="pic">🧥</span>Waterproof jacket', bin: 'take', why: 'Snow is wet and cold.' },
      { t: '<span class="pic">👖</span>Waterproof trousers', bin: 'take', why: 'You\u2019ll sit and fall in the snow.' },
      { t: '<span class="pic">🧤</span>Gloves', bin: 'take', why: 'Warm hands, and they help when you fall.' },
      { t: '<span class="pic">🧦</span>Warm socks', bin: 'take', why: 'Warm feet in your boots.' },
      { t: '<span class="pic">⛑️</span>Helmet', bin: 'take', why: 'A helmet protects your head. You can often hire one.' },
      { t: '<span class="pic">🩳</span>Shorts', bin: 'leave', why: 'Too cold, and no protection for your legs.' },
      { t: '<span class="pic">🧢</span>Cap under the helmet', bin: 'leave', why: 'A cap lifts the helmet so it can\u2019t protect you as well.' }
    ]
  }));

  SS.add('uk-st-snow-code', SS.quiz({
    title: 'Slope rules', intro: 'What should you do on the slope?',
    qs: [
      { q: '<span class="pic">🐢</span>Someone slow is in front of you', a: ['Go round with lots of space', 'Go right up close'], why: 'The person in front has the right of way. Leave them room.' },
      { q: '<span class="pic">✋</span>You want to stop and wait', a: ['At the side of the slope', 'In the middle'], why: 'Stop at the side, where people can see you.' },
      { q: '<span class="pic">👀</span>You\u2019re about to set off', a: ['Look up and down the slope first', 'Just go'], why: 'Check it\u2019s clear before you start.' },
      { q: '<span class="pic">🥾</span>You\u2019re walking up', a: ['Keep to the side', 'Walk up the middle'], why: 'People are coming down the middle.' },
      { q: '<span class="pic">🩹</span>Someone has had an accident', a: ['Help and tell a grown-up', 'Ski past'], why: 'Everyone helps at an accident.' }
    ]
  }));
})();
