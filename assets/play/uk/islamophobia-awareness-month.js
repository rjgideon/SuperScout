/* Activities for the UK Islamophobia Awareness Month guide. Kept to the badge's aims: understanding, kindness and
   challenging prejudice. Five pillars from Oak National Academy; Ibn al-Haytham from the Linda Hall Library;
   stereotypes and what to do from Scouts' own Islamophobia Awareness Month articles (2021 and 2022). */
(function () {
  "use strict";
  SS.add('uk-ia-pillars', SS.match({
    title: 'The five pillars of Islam', intro: 'Match each pillar to what it means.', left: 'Pillar', right: 'Meaning', take: 5,
    pairs: [
      ['Shahadah', 'The statement of faith', 'The first pillar.'],
      ['Salah', 'Five daily prayers, as an act of worship', 'Muslims wash first (wudu) and face Makkah.'],
      ['Zakah', 'Giving 2.5% of yearly wealth to help others', 'Giving to people in need is a duty in Islam.'],
      ['Sawm', 'Fasting in daylight hours during Ramadan', 'Ramadan is a month of the Islamic year.'],
      ['Hajj', 'The pilgrimage to Makkah', 'Pilgrims follow set steps and actions.']
    ]
  }));

  SS.add('uk-ia-kind', SS.sequence({
    title: 'Plan a food bank collection', intro: 'Your patrol wants to support a local food bank. Put the steps in a sensible order.',
    steps: [
      { t: 'Agree the idea with your leader', why: 'Your leader can help with permission, dates and safety.' },
      { t: 'Ask the food bank what it needs most', why: 'Food banks often run short of particular things. Ask first.' },
      { t: 'Make a poster or message listing what to bring', why: 'Clear asks get the right donations.' },
      { t: 'Collect donations at a few meetings', why: 'Give people time to bring things.' },
      { t: 'Check use-by dates and sort the items', why: 'Out-of-date food can\u2019t be given out.' },
      { t: 'Deliver it together, with your leader', why: 'Seeing where it goes makes the kindness real.' },
      { t: 'Add it to the Troop\u2019s good deeds jar', why: 'Small actions add up. That\u2019s the idea of \u201cSeeds of Change\u201d.' }
    ]
  }));

  SS.add('uk-ia-haytham', SS.quiz({
    title: 'Ibn al-Haytham and the science of seeing', intro: 'A Muslim scientist whose ideas about light are still used. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'Roughly when did Ibn al-Haytham live?', a: ['About 965 to 1040', 'About 1800 to 1870', 'About 200 to 260'], why: 'He was born in Basra around 965 and died in Cairo around 1040.' },
      { q: 'What did many earlier thinkers believe about how we see?', a: ['That the eye sends out rays', 'That light enters the eye', 'That we see with our ears'], why: 'Ibn al-Haytham argued the opposite: light enters the eye from outside.' },
      { q: 'What is his most famous book?', a: ['The Book of Optics', 'The Book of Stars', 'The Book of Numbers'], why: 'Kitab al-Manazir, the Book of Optics.' },
      { q: 'Which device does he seem to have invented?', a: ['The camera obscura', 'The telescope', 'The microscope'], why: 'A dark box or room with a tiny hole that shows an upside-down image. You can make one, a pinhole camera, from a shoebox.' },
      { q: 'How did he say ideas about light should be tested?', a: ['By experiment', 'By guessing', 'By whoever argues loudest'], why: 'He held that the principles of optics had to be shown by experiment.' }
    ]
  }));

  SS.add('uk-ia-myths', SS.sort({
    title: 'Stereotype or fair?', intro: 'Some of these statements are stereotypes. Some are fair and accurate. Sort them.', take: 8,
    bins: [{ id: 'st', label: 'Stereotype', hint: 'Unfair or untrue' }, { id: 'ok', label: 'Fair', hint: 'Accurate and respectful' }],
    cards: [
      { t: '\u201cAll Muslims look the same and come from the same place.\u201d', bin: 'st', why: 'Muslims come from many ethnicities, cultures and languages.' },
      { t: '\u201cYou can tell someone\u2019s religion from their skin colour.\u201d', bin: 'st', why: 'Religion isn\u2019t race. Non-Muslim Asian people have been wrongly assumed to be Muslim because of their skin colour.' },
      { t: '\u201cA man in a turban must be Muslim.\u201d', bin: 'st', why: 'Many Sikh men wear turbans, and Sikhs are sometimes mistaken for Muslims.' },
      { t: '\u201cMuslims, like people of every faith, think about lots of things in different ways.\u201d', bin: 'ok', why: 'Muslims aren\u2019t one group who all think alike.' },
      { t: '\u201cOne bad news story tells you what all Muslims are like.\u201d', bin: 'st', why: 'Judging over a billion people by one story is a stereotype.' },
      { t: '\u201cAbout 3.9 million people in England and Wales said they were Muslim in the 2021 Census.\u201d', bin: 'ok', why: 'That\u2019s 6.5% of the population, from the ONS.' },
      { t: '\u201cThe Muslim Scout in our patrol can answer for every Muslim.\u201d', bin: 'st', why: 'Nobody speaks for their whole community. Ask what they think, not what all Muslims think.' },
      { t: '\u201cAsking respectfully about someone\u2019s faith can help us understand each other.\u201d', bin: 'ok', why: 'Respectful questions help. Personal or unkind ones don\u2019t.' }
    ]
  }));

  SS.add('uk-ia-speak', SS.story({
    title: 'The joke that wasn\u2019t funny', intro: 'At a Troop meeting, a Scout makes a joke about a Muslim Scout\u2019s headscarf. A few people laugh.',
    meters: [{ id: 'belong', label: 'Everyone belongs', start: 50 }],
    nodes: {
      start: { head: 'In the moment', text: 'The Scout who was targeted goes quiet. What do you do?', choices: [
        { t: 'Calmly say, \u201cThat\u2019s not OK,\u201d without making a scene', to: 'check', ok: true, fb: 'If it\u2019s safe, a short, calm word shows it isn\u2019t acceptable.', set: { belong: 15 } },
        { t: 'Laugh along so you don\u2019t stand out', to: 'think', ok: false, fb: 'Laughing tells the target nobody is on their side.', set: { belong: -20 } }] },
      think: { head: 'Think again', text: 'You see the Scout\u2019s face. You know it hurt. What now?', choices: [
        { t: 'Go over and check they\u2019re OK', to: 'check', ok: true, fb: 'It\u2019s never too late to show you care.', set: { belong: 15 } }] },
      check: { head: 'Afterwards', text: 'You find the Scout who was targeted. What do you say?', choices: [
        { t: '\u201cAre you OK? That wasn\u2019t fair. Do you want me to come with you to tell a leader?\u201d', to: 'tell', ok: true, fb: 'Checking in and offering support lets them choose what happens next.', set: { belong: 15 } },
        { t: '\u201cJust ignore it, it was only a joke\u201d', to: 'check2', ok: false, fb: 'Calling it \u201conly a joke\u201d makes the hurt seem unimportant.', set: { belong: -10 } }] },
      check2: { head: 'One more go', text: 'They say it happens a lot. What do you do?', choices: [
        { t: 'Listen, then offer to go with them to a leader', to: 'tell', ok: true, fb: 'Listening matters. Leaders need to know so they can act.', set: { belong: 15 } }] },
      tell: { head: 'Telling a leader', text: 'Your leader thanks you. What should you expect?', choices: [
        { t: 'The leader deals with it quickly and sensitively, and supports the Scout who was targeted', to: 'win', ok: true, fb: 'Scouts asks leaders to act quickly, record it and support the young person affected.', set: { belong: 20 } },
        { t: 'Nothing, because it was only words', to: 'tell2', ok: false, fb: 'Words can hurt as much as actions. Scouts rejects discrimination in all its forms.', set: { belong: -10 } }] },
      tell2: { head: 'Look again', text: 'Your leader explains what they\u2019ll do next. Which sounds right?', choices: [
        { t: 'Talk to the Scouts involved, support the one targeted, and follow the Troop\u2019s anti-bullying rules', to: 'win', ok: true, fb: 'That\u2019s how it should be handled, like any other bullying.', set: { belong: 15 } }] },
      win: { end: true, win: true, headline: 'You helped everyone belong.', text: 'You spoke up when it was safe, checked on the person targeted and told a leader. Small actions like these are the \u201cseeds of change\u201d the badge is about.' }
    }
  }));
})();
