/* Activities for the UK Chief Scout's Platinum Award guide. Rules from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-plat-count', SS.quiz({
    title: 'Platinum numbers', intro: 'Do you know exactly what the Platinum core asks?',
    qs: [
      { q: 'How long must you have been an Explorer?', a: ['At least six months', 'At least a year', 'Three months'], why: 'The membership part asks for at least six months as an Explorer Scout.' },
      { q: 'How many nights away are needed?', a: ['Eight, with at least four camping', 'Eight, all camping', 'Four'], why: 'Eight nights away as an Explorer, four of them camping.' },
      { q: 'Your expedition night was camping. Does it count towards the eight?', a: ['Yes', 'No, expedition nights don\u2019t count'], why: 'Any Scouting nights away count, including ones used in another part of the award.' },
      { q: 'How many ICV activities?', a: ['Two, from different areas of the list', 'Two, both from the same area', 'Four'], why: 'Two activities from different areas of the International, Community and Values list.' },
      { q: 'When must Platinum be finished?', a: ['Before you leave Explorers', 'Before your 25th birthday', 'Before you turn 16'], why: 'Platinum is for Explorers only, so finish it before you move on.' }
    ]
  }));

  SS.add('uk-ex-plat-route', SS.sort({
    title: 'Which route is this?', intro: 'Sort each piece of work into the route it belongs to.',
    bins: [{ id: 'core', label: 'Everyone does it' }, { id: 'dofe', label: 'The DofE or Gateway route' }, { id: 'ch', label: 'The Platinum challenges route' }],
    cards: [
      { t: 'Eight nights away, four camping', bin: 'core', why: 'Nights away are part of the core.' },
      { t: 'Two ICV activities', bin: 'core', why: 'ICV is part of the core.' },
      { t: 'Six months as an Explorer', bin: 'core', why: 'Membership is part of the core.' },
      { t: 'Holding the Bronze Duke of Edinburgh\u2019s Award', bin: 'dofe', why: 'Bronze DofE replaces the four challenges.' },
      { t: 'Holding the Bronze Gateway Award', bin: 'dofe', why: 'The Gateway Award counts the same as Bronze DofE.' },
      { t: 'Three months learning guitar with a clear goal', bin: 'ch', why: 'That\u2019s the skill challenge.' },
      { t: 'Three months helping at Beavers as a Young Leader', bin: 'ch', why: 'That\u2019s the volunteering challenge.' },
      { t: 'A two-day, one-night self-led expedition', bin: 'ch', why: 'That\u2019s the expedition challenge.' }
    ]
  }));

  SS.add('uk-ex-plat-train', SS.match({
    title: 'Expedition training', intro: 'Before the final expedition you show you can handle nine areas. Match each training task to its area.',
    left: 'Training task', right: 'Area',
    pairs: [
      ['Treating a blister and knowing when to call 999', 'First aid and emergencies', 'First Response level first aid is the minimum.'],
      ['Planning a route with timings and an escape route', 'Navigation and route planning', 'Plan where you\u2019ll go and how long it takes.'],
      ['Pitching the tent and keeping the cooking area clean', 'Camp craft and hygiene', 'Good camp craft keeps the team well.'],
      ['Leaving gates as you find them and keeping dogs on leads near livestock', 'Countryside and Highway codes', 'The codes keep you and the countryside safe.'],
      ['Sketching what you see for your team\u2019s aim', 'Observing and recording', 'Your aim needs evidence you gather on the way.'],
      ['Spotting a steep, wet descent and choosing a safer path', 'Risk assessment', 'Spot the hazard and reduce the risk.']
    ]
  }));
})();
