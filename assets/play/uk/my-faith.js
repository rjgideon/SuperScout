/* Activities for the UK My Faith guide. Written to work for a Scout of any faith: they practise the skills
   (choosing, researching, sharing, explaining), never what to believe. Facts from the scouts.org.uk badge page,
   The National Archives (questions to ask of a source) and Historic England (Shah Jahan Mosque). */
(function () {
  "use strict";
  SS.add('uk-mf-active', SS.sort({
    title: 'Taking an active part?', intro: 'Part 1 asks you to take an active part in your place of worship. Which of these count?', take: 8,
    bins: [{ id: 'yes', label: 'Active part', hint: 'You\u2019re doing something' }, { id: 'no', label: 'Not yet', hint: 'Only being there' }],
    cards: [
      { t: 'Reading aloud at a service or celebration', bin: 'yes', why: 'A special part in a service is one of the ideas on the official page.' },
      { t: 'Helping to serve food to visitors after a festival', bin: 'yes', why: 'Community work counts.' },
      { t: 'Going to a weekly study class for young people in your faith', bin: 'yes', why: 'A training or study programme is one of the official ideas.' },
      { t: 'Sitting at the back on your phone', bin: 'no', why: 'Being there is a start, but the badge asks you to take part.' },
      { t: 'Helping to decorate the building before a big festival', bin: 'yes', why: 'Setting up for celebrations is taking part.' },
      { t: 'Welcoming people at the door and showing newcomers where to go', bin: 'yes', why: 'Helping others feel welcome is real service.' },
      { t: 'Saying you\u2019ll help one day', bin: 'no', why: 'Plans are good. Now turn one into something you actually do.' },
      { t: 'Joining a litter pick round the grounds and the street outside', bin: 'yes', why: 'Caring for the place and the neighbours is community work.' },
      { t: 'Singing or playing music with others in worship', bin: 'yes', why: 'Music in services is a special part many young people take.' }
    ]
  }));

  SS.add('uk-mf-share', SS.quiz({
    title: 'Researching and sharing your faith\u2019s origins', intro: 'You\u2019re preparing a short talk for your Troop. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'Where is a good place to start finding out how your faith began?', a: ['A faith leader or teacher at your place of worship, and books they suggest', 'The first video that comes up online', 'A comment thread on social media'], why: 'People who know your faith well can point you to trusted sources.' },
      { q: 'You find a website about your faith. What should you ask about it?', a: ['Who made it, when, why, and does it agree with other sources?', 'Does it have nice pictures?', 'Is it the shortest one?'], why: 'The National Archives suggests asking who made a source, when, why, and whether it matches other sources.' },
      { q: 'Your Troop has Scouts of many faiths and none. How do you describe what your faith teaches?', a: ['\u201cWe believe\u2026\u201d or \u201cMy faith teaches\u2026\u201d', '\u201cThis is the only truth, so you should believe it too\u201d', 'Say other faiths are wrong'], why: 'Share what your faith believes. Everyone else\u2019s beliefs deserve the same respect you want for yours.' },
      { q: 'You use a special word, like the name of a festival or a holy book. What helps?', a: ['Explain it in a few words the first time', 'Assume everyone knows it', 'Avoid all special words'], why: 'Special words are part of your faith. A quick explanation helps others follow.' },
      { q: 'Someone asks a question you can\u2019t answer.', a: ['Say you don\u2019t know yet and offer to find out', 'Make something up', 'Tell them it was a silly question'], why: 'Nobody knows everything. Finding out is part of learning.' },
      { q: 'How long should a patrol talk be?', a: ['A few minutes, practised once, with a picture or object to show', 'As long as possible', 'Read the whole of a long article aloud'], why: 'Short, clear and practised works best.' }
    ]
  }));

  SS.add('uk-mf-history', SS.sort({
    title: 'Local, national or international?', intro: 'Part 3 lets you explore your faith\u2019s history at any level. Which level is each idea?', take: 9,
    bins: [{ id: 'loc', label: 'Local' }, { id: 'nat', label: 'National' }, { id: 'int', label: 'International' }],
    cards: [
      { t: 'Reading the foundation stone of your own place of worship', bin: 'loc', why: 'Your own building\u2019s story is local history.' },
      { t: 'Asking an older member how your community started in your town', bin: 'loc', why: 'Memories of your area are local history.' },
      { t: 'Looking at old photos of your place of worship in the local library', bin: 'loc', why: 'Local archives and libraries keep this kind of record.' },
      { t: 'Finding out when your faith community first came to the UK', bin: 'nat', why: 'That\u2019s the story of your faith across the country.' },
      { t: 'The Shah Jahan Mosque in Woking, listed as Britain\u2019s first purpose-built mosque', bin: 'nat', why: 'Historic England lists it as the first purpose-built mosque in Britain and northern Europe, built 1888 to 1889.' },
      { t: 'A famous building of your faith somewhere in the UK', bin: 'nat', why: 'A place of national importance.' },
      { t: 'The holy place where your faith\u2019s followers believe it began', bin: 'int', why: 'For many faiths, that\u2019s in another country.' },
      { t: 'A person who shaped your faith around the world', bin: 'int', why: 'People of international influence.' },
      { t: 'How your faith spread from one continent to another', bin: 'int', why: 'That\u2019s history on a world scale.' }
    ]
  }));

  SS.add('uk-mf-teach', SS.sequence({
    title: 'Get ready to explain a teaching', intro: 'For part 4 you\u2019ll explain some teachings of your faith to an adult. Put the steps in a sensible order.',
    steps: [
      { t: 'Choose two or three teachings that really matter to you', why: 'Start with what you care about. You\u2019ll explain it better.' },
      { t: 'Find where each one comes from: a holy book, a teacher, a tradition', why: 'Knowing the source helps you explain it.' },
      { t: 'Think of something real you do, or try to do, because of each one', why: 'The badge asks how teachings affect the way you live.' },
      { t: 'Jot each teaching and your example on a card', why: 'A card keeps you on track without reading a script.' },
      { t: 'Practise saying it in your own words', why: 'Your own words show you understand it.' },
      { t: 'Explain it to the adult and answer their questions honestly', why: 'It\u2019s fine to say where you find a teaching hard, or are still thinking.' }
    ]
  }));
})();
