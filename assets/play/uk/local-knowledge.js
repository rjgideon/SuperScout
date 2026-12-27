/* Activities for the UK Local Knowledge guide. Sign colours from GOV.UK Know your traffic signs; grid references from
   Ordnance Survey's beginner's guide; Traveline covers public transport in Great Britain. */
(function () {
  "use strict";
  SS.add('uk-lk-places', SS.sort({
    title: 'Who do you go to?', intro: 'Someone new to your area asks you for help. Which kind of place do they need?', take: 10,
    bins: [{ id: 'health', label: 'Health' }, { id: 'travel', label: 'Getting about' }, { id: 'help', label: 'Emergency services' }, { id: 'free', label: 'Free time and community' }],
    cards: [
      { t: 'Their dog has hurt its paw', bin: 'health', why: 'A vet\u2019s surgery.' },
      { t: 'They need a filling', bin: 'health', why: 'A dentist.' },
      { t: 'They need to see a GP about a cough that won\u2019t go', bin: 'health', why: 'The doctor\u2019s surgery.' },
      { t: 'They need a train to the city', bin: 'travel', why: 'The railway station, or a journey planner first.' },
      { t: 'They want the quickest way to the motorway', bin: 'travel', why: 'Know the main roads out of your area.' },
      { t: 'They want to know which bus goes past the school', bin: 'travel', why: 'Main bus stops and routes. Traveline shows timetables and live departures.' },
      { t: 'They want to report a lost wallet', bin: 'help', why: 'The police. For a crime happening now or danger to life, call 999.' },
      { t: 'They\u2019re writing a school project on firefighters and want to visit', bin: 'help', why: 'The fire station. Ask first, and never use 999 for anything that isn\u2019t an emergency.' },
      { t: 'They want somewhere to swim', bin: 'free', why: 'A sports and leisure centre.' },
      { t: 'They want to find a place of worship for their faith', bin: 'free', why: 'Know where the different places of worship are.' },
      { t: 'They want to see a film on Saturday', bin: 'free', why: 'The cinema.' },
      { t: 'They want to join Scouts', bin: 'free', why: 'Your Scout meeting place.' }
    ]
  }));

  SS.add('uk-lk-hub', SS.quiz({
    title: 'Signs and maps', intro: 'Quick questions on finding your way round the UK.', take: 5,
    qs: [
      { q: 'What colour are direction signs on motorways?', a: ['Blue', 'Green', 'Brown'], why: 'On motorways, blue is used for direction signs.' },
      { q: 'Green direction signs mean you\u2019re on...', a: ['A primary route, usually a main A-road', 'A motorway', 'A footpath'], why: 'Green rectangles are for direction signs on primary routes.' },
      { q: 'White direction signs are for...', a: ['Non-primary roads', 'Motorways only', 'Railway stations'], why: 'White rectangles are for direction signs on non-primary routes.' },
      { q: 'Reading a grid reference, what comes first?', a: ['Along the bottom (eastings), then up the side', 'Up the side, then along', 'Whichever you like'], why: '\u201cAlong the corridor, then up the stairs.\u201d' },
      { q: 'A 6-figure grid reference narrows a place down to...', a: ['A 100 metre square', 'A 1 km square', 'A whole county'], why: 'A 4-figure reference is a 1 km square. Six figures splits it into 100 m squares.' },
      { q: 'Where can you plan a bus, train, tram, coach or ferry journey in Great Britain?', a: ['A journey planner such as Traveline', 'Only at the station', 'Nowhere online'], why: 'Traveline plans journeys and shows live departures.' }
    ]
  }));

  SS.add('uk-lk-directions', SS.sequence({
    title: 'Give great directions', intro: 'A visitor at your meeting place asks how to get to a museum about 8 km away. Put your steps in a good order.',
    steps: [
      { t: 'Ask how they\u2019re travelling: car, bus or train?', why: 'Directions for a driver and a bus passenger are very different.' },
      { t: 'Check the route yourself on a map', why: 'Be sure before you send someone off.' },
      { t: 'Give the first step with a landmark: \u201cLeft out of here, to the big roundabout by the fire station\u201d', why: 'Landmarks are easier to follow than street names.' },
      { t: 'Give the road or bus number and how long that part takes', why: '\u201cThe number 12, about 20 minutes, get off at the High Street\u201d is clear.' },
      { t: 'Describe the last bit and what they\u2019ll see when they arrive', why: 'They know when they\u2019re there.' },
      { t: 'Say what they\u2019ll see if they\u2019ve gone too far', why: 'A clear sign to turn back saves a long detour.' },
      { t: 'Ask them to repeat it, or write it down for them', why: 'Check they\u2019ve understood.' }
    ]
  }));

  SS.add('uk-lk-sources', SS.sort({
    title: 'Heritage detective', intro: 'You\u2019re researching the history of an old mill in your town. Is each source a good place to start, or one to check carefully against others?', take: 8,
    bins: [{ id: 'good', label: 'Good place to start' }, { id: 'check', label: 'Check it carefully' }],
    cards: [
      { t: 'Old maps of the town at the local library', bin: 'good', why: 'Old maps show what was where, and when.' },
      { t: 'The local museum\u2019s records and photos', bin: 'good', why: 'Museums keep and check their collections.' },
      { t: 'An interview with someone who worked at the mill', bin: 'good', why: 'First-hand memories bring history alive. Note the date and who said it.' },
      { t: 'A plaque on the mill wall', bin: 'good', why: 'A useful clue, often put up by a council or history society.' },
      { t: 'A social media post saying the mill is haunted', bin: 'check', why: 'Fun, but not evidence. Look for proper records.' },
      { t: 'A website with no author and no date', bin: 'check', why: 'You can\u2019t tell who wrote it or how they know.' },
      { t: 'A story your friend\u2019s cousin heard once', bin: 'check', why: 'Stories change as they\u2019re retold. Try to find it written down.' },
      { t: 'One newspaper article with a number nobody else gives', bin: 'check', why: 'Look for a second source before you use it.' }
    ]
  }));
})();
