/* Activities for the UK History Comes Alive guide. Source questions from The National Archives; Scouting dates from
   the Scouts "Scouting milestones" sheet. */
(function () {
  "use strict";
  SS.add('uk-hc-moment', SS.sort({
    title: 'A moment, or too big?', intro: 'You need one moment you can show in a meeting. Which ideas are the right size?', take: 8,
    bins: [{ id: 'ok', label: 'A good moment', hint: 'You can show this' }, { id: 'big', label: 'Too big', hint: 'Narrow it down' }],
    cards: [
      { t: 'The Second World War', bin: 'big', why: 'Years long, and it touched the whole world. Pick one day or one person\u2019s story.' },
      { t: 'The first night of the Brownsea Island camp in 1907', bin: 'ok', why: 'One place, one night, and you can act out the camp.' },
      { t: 'The whole history of your town', bin: 'big', why: 'Choose one event, like the day the railway or the bridge opened.' },
      { t: 'The day your local war memorial was unveiled', bin: 'ok', why: 'A clear moment, with local primary sources to find.' },
      { t: 'Ancient Egypt', bin: 'big', why: 'Thousands of years. Try one moment, like a day building a pyramid.' },
      { t: 'The opening of the first World Scout Jamboree in 1920', bin: 'ok', why: 'One event, with Scouts from 34 countries to bring alive.' },
      { t: 'Everything about the Victorians', bin: 'big', why: 'Pick one scene, like a day at a Victorian school.' },
      { t: 'One child\u2019s first day as a wartime evacuee', bin: 'ok', why: 'One person\u2019s day is easy to re-enact and memorable. Treat it with care: it really happened to people.' }
    ]
  }));

  SS.add('uk-hc-sources', SS.sort({
    title: 'Primary or secondary?', intro: 'A primary source comes from the time you\u2019re studying. A secondary source was made later, looking back. Sort them for a moment in 1940.', take: 8,
    bins: [{ id: 'pri', label: 'Primary', hint: 'From the time' }, { id: 'sec', label: 'Secondary', hint: 'Made later' }],
    cards: [
      { t: 'A letter written by a soldier in 1940', bin: 'pri', why: 'An eyewitness from the time.' },
      { t: 'A photograph taken that year', bin: 'pri', why: 'Photographs from the time are primary sources.' },
      { t: 'A poster put up on the street in 1940', bin: 'pri', why: 'Posters show what people were told at the time.' },
      { t: 'A history textbook written in 2015', bin: 'sec', why: 'Written much later, looking back.' },
      { t: 'A documentary made 60 years later', bin: 'sec', why: 'It may use primary sources, but it was made later.' },
      { t: 'A newspaper report from the day after', bin: 'pri', why: 'A report from the time. It might still be one-sided, so check it.' },
      { t: 'A museum display board written last year', bin: 'sec', why: 'Made later, by people studying the past.' },
      { t: 'A diary kept by a child in 1940', bin: 'pri', why: 'An eyewitness account from the time.' }
    ]
  }));

  SS.add('uk-hc-ways', SS.match({
    title: 'Ways to bring it alive', intro: 'Match each idea to the way it brings history to life.', left: 'Idea', right: 'Way', take: 5,
    pairs: [
      ['A card model of the Brownsea camp, with tiny tents in patrols', 'Model making', 'A model lets people see the whole scene at once.'],
      ['A two-minute scene acted by your patrol', 'Re-enactment', 'Acting it out puts the audience in the moment.'],
      ['Dressing as a character using clothes you already have', 'Costumes', 'Simple costumes help people picture who was there.'],
      ['A comic strip of the moment, frame by frame', 'Pictures', 'Pictures show what happened in order.'],
      ['A quiz of surprising facts you found in a primary source', 'Fact finding', 'Real facts, well chosen, make it stick.']
    ]
  }));

  SS.add('uk-hc-respect', SS.quiz({
    title: 'Exciting, and respectful', intro: 'Your patrol is planning its re-enactment. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'The scene needs swords. What do you use?', a: ['Card or foam swords, after checking with your leader', 'Real swords from a relative\u2019s collection', 'Sharpened sticks'], why: 'Props must be safe for everyone, actors and audience.' },
      { q: 'You\u2019re playing someone from another culture. What\u2019s right?', a: ['Show them as a real person, with respect', 'Use a silly accent to get laughs', 'Darken your face or skin for the part'], why: 'Never use costumes, make-up or accents to mock anyone\u2019s race, religion or culture.' },
      { q: 'Your moment involves a disaster where people died.', a: ['Treat it seriously and remember it happened to real people', 'Make it a comedy', 'Leave out that anyone was hurt'], why: 'You can be exciting and still respectful. Some of your audience may have family links to it.' },
      { q: 'A fact you found sounds amazing, but only one website says it.', a: ['Check it in a second source before you use it', 'Use it anyway, it\u2019s too good to leave out', 'Change it to sound even better'], why: 'Checking against other sources is how historians work.' },
      { q: 'How do you know your audience will remember it?', a: ['Ask them afterwards what they remember', 'Assume they will', 'Make it as long as possible'], why: 'Their answers tell you whether you made it memorable.' }
    ]
  }));

  SS.add('uk-hc-milestones', SS.sequence({
    title: 'Scouting through time', intro: 'Put these moments from Scouting\u2019s own history in order, earliest first.',
    steps: [
      { t: 'An experimental camp on Brownsea Island', why: '1907. Where it all started.' },
      { t: 'Scouting for Boys is published', why: '1908.' },
      { t: 'Wolf Cubs join the Movement', why: '1916, after a two-year trial.' },
      { t: 'Gilwell Park is bought and the first Wood Badge course is held', why: '1919.' },
      { t: 'The first World Scout Jamboree, at Olympia in London', why: '1920, with Scouts from 34 countries.' },
      { t: 'Beaver Scouts begin', why: '1986, after a pilot.' },
      { t: 'Girls can join every section of UK Scouting', why: '1991.' },
      { t: 'A Promise for humanists and people with no affirmed faith', why: '2014.' }
    ]
  }));
})();
