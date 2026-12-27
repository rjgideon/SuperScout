/* Activities for the UK Environmental Conservation guide. Issue list from the official badge page; energy tips from
   the Energy Saving Trust; MP advice from UK Parliament. */
(function () {
  "use strict";
  SS.add('uk-ec-issue', SS.match({
    title: 'Spot the issue', intro: 'Each clue was noticed by a Scout in their town. Match it to the environmental issue it points to.', left: 'What they noticed', right: 'Issue', take: 6,
    pairs: [
      ['Plastic bottles and nets washed up along the tideline', 'Beach pollution', 'Beach cleans often record what they find to show where it comes from.'],
      ['The cliff path has been moved inland twice in ten years', 'Coastal erosion', 'The sea wears away soft cliffs and dunes.'],
      ['The meeting hall\u2019s lights and heaters stay on all night', 'Energy efficiency', 'Switching off and using controls saves energy and money.'],
      ['A planning notice on the fence of the old meadow', 'New homes and land use', 'Councils decide how land is used, and people can comment on plans.'],
      ['Glowing street lights mean you can\u2019t see the stars', 'Light pollution', 'Light pollution is one of the kinds listed on the official badge page.'],
      ['Car parks full and paths worn bare every summer weekend', 'Impact of tourism', 'Visitors bring money but can also wear out the places they love.'],
      ['Mixed rubbish in the recycling bin at the community centre', 'Recycling', 'Recycle Now\u2019s locator shows what your council collects.']
    ]
  }));

  SS.add('uk-ec-energy', SS.sort({
    title: 'Meeting place energy check', intro: 'Your patrol is walking round the meeting place. Is each thing a waste of energy, or already good practice?', take: 8,
    bins: [{ id: 'waste', label: 'Wasting energy', hint: 'Fix this' }, { id: 'good', label: 'Good practice', hint: 'Keep it up' }],
    cards: [
      { t: 'The TV and games console are on standby all week', bin: 'waste', why: 'Switching off standby is one of the Energy Saving Trust\u2019s top tips.' },
      { t: 'Old bulbs swapped for LEDs in the main hall', bin: 'good', why: 'LEDs use much less electricity.' },
      { t: 'The kettle filled to the top for two cups of tea', bin: 'waste', why: 'Boil only the water you need.' },
      { t: 'Washing up in a bowl, not under a running tap', bin: 'good', why: 'Saves hot water and the energy to heat it.' },
      { t: 'A cold draught under the side door', bin: 'waste', why: 'Draught-proofing keeps the heat in.' },
      { t: 'Heating on a timer and thermostat', bin: 'good', why: 'Heating controls stop the hall being heated when it\u2019s empty.' },
      { t: 'Store room light left on between meetings', bin: 'waste', why: 'Turn lights off when nobody\u2019s there.' },
      { t: 'A brush strip fitted to the bottom of the front door', bin: 'good', why: 'That\u2019s draught-proofing.' }
    ]
  }));

  SS.add('uk-ec-letter', SS.sequence({
    title: 'Write to your MP', intro: 'Put the steps of a good letter to your MP in order.',
    steps: [
      { t: 'Find out who your MP is from your address', why: 'MPs generally act only for people in their own constituency.' },
      { t: 'Say who you are and where you live', why: 'Include your address, with a parent, carer or leader checking it first.' },
      { t: 'Name the issue in one sentence', why: 'Busy people need to know straight away what it\u2019s about.' },
      { t: 'Give two or three facts and where they came from', why: 'Evidence makes your letter believable.' },
      { t: 'Say what your Troop has already done', why: 'It shows you\u2019re serious.' },
      { t: 'Ask for one clear thing', why: 'A question to answer, a visit, or raising it with the council.' },
      { t: 'Thank them, sign off and send it', why: 'Polite and short works best.' },
      { t: 'Follow up if there\u2019s no reply after about two weeks', why: 'UK Parliament suggests following up after about two weeks.' }
    ]
  }));

  SS.add('uk-ec-camp', SS.quiz({
    title: 'Campaign choices', intro: 'Choose the best idea each time.', take: 5,
    qs: [
      { q: 'Your issue is litter in the local park. Who should you write to first?', a: ['The council or the group that runs the park, and your MP if it needs more', 'A random celebrity', 'Nobody, it\u2019s pointless'], why: 'Write to whoever can actually fix it.' },
      { q: 'What makes a campaign poster work?', a: ['A big headline, a clear picture and one thing to do', 'As much small text as possible', 'No pictures'], why: 'People glance at posters for seconds. Make it quick to read.' },
      { q: 'You want to post about the campaign online.', a: ['Ask your leader to post it on the group\u2019s own channels', 'Post your home address so people can visit', 'Post photos of other Scouts without asking'], why: 'Stay safe online and get permission for photos.' },
      { q: 'Someone at your talk disagrees with you.', a: ['Listen, thank them and answer with facts', 'Argue loudly', 'Walk out'], why: 'Respectful campaigners change more minds.' },
      { q: 'How can you show your campaign made a difference?', a: ['Keep copies of letters, replies, photos and numbers', 'Just say it did', 'You can\u2019t'], why: 'Your leader will want to see what you did and what happened.' }
    ]
  }));
})();
