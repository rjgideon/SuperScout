/* Activities for the UK King's Scout Award guide. Rules from the official award page on scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-ex-ksa-quiz', SS.quiz({
    title: 'King\u2019s Scout Award check', intro: 'The age rules and the numbers trip people up. Test yourself.',
    qs: [
      { q: 'What\u2019s the youngest age you can start?', a: ['16', '14', '18'], why: 'You must be 16 or older to start, and only activities from your 16th birthday count.' },
      { q: 'How long must you have been in Explorers or Network?', a: ['At least 18 months', 'At least 12 months', 'At least 6 months'], why: 'At least 18 months in Explorers, Network or both.' },
      { q: 'How many nights away?', a: ['24, at least 12 camping', '24, all camping', '16, at least 8 camping'], why: '24 nights away, 12 of them camping. Sixteen and eight is the Diamond rule.' },
      { q: 'You hold Diamond. How many more ICV activities do you need?', a: ['Two', 'Four', 'Six'], why: 'Diamond holders have done four of the six, so two more.' },
      { q: 'You hold Platinum but not Diamond. How many more ICV activities?', a: ['Four', 'Two', 'Six'], why: 'Platinum holders have done two of the six, so four more.' },
      { q: 'When does the presentation happen?', a: ['As the very last thing you do', 'Before you start', 'Any time'], why: 'The presentation must be your final activity.' }
    ]
  }));

  SS.add('uk-ex-ksa-res', SS.sort({
    title: 'Does this residential count?', intro: 'The residential is five days and four nights with people you mostly don\u2019t know. Sort each plan.',
    bins: [{ id: 'yes', label: 'Counts' }, { id: 'no', label: 'Doesn\u2019t count' }],
    cards: [
      { t: 'A five-day conservation week, staying in a hostel with volunteers from across the UK', bin: 'yes', why: 'Shared accommodation, unfamiliar setting, people you don\u2019t know.' },
      { t: 'The World Scout Jamboree with your Unit\u2019s contingent', bin: 'yes', why: 'The official page names the Jamboree as suitable, though you can\u2019t use it for another section of the award.' },
      { t: 'A sailing course split into two blocks of the same course, six months apart', bin: 'yes', why: 'Two blocks within 12 months of the same activity are allowed.' },
      { t: 'Five days helping at your aunt\u2019s caf\u00e9, staying at her house', bin: 'no', why: 'Staying with family or friends isn\u2019t shared accommodation.' },
      { t: 'A four-day course with three nights away', bin: 'no', why: 'It must be five days and four nights.' },
      { t: 'A week at camp where everyone there is from your own Unit', bin: 'no', why: 'Most people should be ones you don\u2019t know, with at least five meeting for the first time.' }
    ]
  }));

  SS.add('uk-ex-ksa-order', SS.sequence({
    title: 'From start to Windsor', intro: 'Put a sensible King\u2019s Scout Award journey in order.',
    steps: [
      { t: 'Turn 16 and have 18 months in Explorers or Network by the end', why: 'Only activities from your 16th birthday count.' },
      { t: 'Get the logbook and agree a plan with your mentor', why: 'Plan the long challenges first: volunteering can take a year or more.' },
      { t: 'Work through nights away, ICV and your DofE or challenges', why: 'These run side by side over many months.' },
      { t: 'Have an assessor sign off each part as you finish it', why: 'An assessor who saw the activity writes a short statement.' },
      { t: 'Give your presentation', why: 'It must be the final activity.' },
      { t: 'Get the award approved in the logbook and completion form', why: 'Then it goes for approval. If approved, you\u2019re invited to Windsor Castle the next year.' }
    ]
  }));
})();
