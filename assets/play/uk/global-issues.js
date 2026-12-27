/* Activities for the UK Global Issues guide. Disaster giving from the British Red Cross emergency appeals page and the DEC.
   Health facts from the WHO malaria and Ebola fact sheets and NHS HIV page. Rights from GOV.UK, mygov.scot and UNICEF UK. */
(function () {
  "use strict";
  SS.add('uk-gi-label', SS.sort({
    title: 'Good side or worry?', intro: 'Your group is talking about making clothes in factories overseas. Is each point a reason people give for it, or a worry people raise? Both kinds matter.', take: 8,
    bins: [{ id: 'for', label: 'A reason people give for it' }, { id: 'against', label: 'A worry people raise' }],
    cards: [
      { t: 'Clothes can cost less in UK shops', bin: 'for', why: 'Lower making costs often mean lower prices.' },
      { t: 'Factory jobs bring income to families in that country', bin: 'for', why: 'For many people, a factory job is a steady wage.' },
      { t: 'The cotton grows near the factory', bin: 'for', why: 'Making things close to the materials can save time and transport.' },
      { t: 'The country already has skilled workers and machines', bin: 'for', why: 'Skills and factories built up over years are hard to copy quickly.' },
      { t: 'Clothing jobs in the UK may close', bin: 'against', why: 'Work that moves abroad can leave fewer jobs at home.' },
      { t: 'Some workers may be paid very little or work in unsafe buildings', bin: 'against', why: 'Conditions vary a lot from factory to factory. That\u2019s why some shoppers look for schemes like Fairtrade.' },
      { t: 'Ships and planes carry the clothes thousands of kilometres', bin: 'against', why: 'Long journeys add pollution.' },
      { t: 'It\u2019s harder for shoppers to check how things were made', bin: 'against', why: 'A long chain of suppliers is hard to see into.' }
    ]
  }));

  SS.add('uk-gi-need', SS.sequence({
    title: 'After the earthquake', intro: 'An earthquake has hit a town overseas. Aid workers usually deal with the most urgent needs first. Put these in a sensible order, most urgent first. Your group may argue for a slightly different order, and that\u2019s fine.',
    steps: [
      { t: 'Rescue people who are trapped and treat the injured', why: 'Saving lives comes first.' },
      { t: 'Get safe drinking water to people', why: 'Everyone needs it every day, and dirty water spreads illness.' },
      { t: 'Shelter: tents, tarpaulins and blankets', why: 'People who\u2019ve lost their homes need protection from cold, heat and rain.' },
      { t: 'Food, often with cash or vouchers to buy it locally', why: 'Buying locally is faster and helps local traders recover.' },
      { t: 'Help families find and contact each other', why: 'Knowing loved ones are safe matters hugely.' },
      { t: 'Rebuild homes, schools and clinics', why: 'Recovery takes months or years, after the urgent help.' }
    ]
  }));

  SS.add('uk-gi-give', SS.quiz({
    title: 'How should the Troop help?', intro: 'A big storm has hit a country far away, and your Troop wants to help. Pick the best answer.', take: 5,
    qs: [
      { q: 'What usually helps most?', a: ['Money given to a recognised charity appeal', 'A van full of old clothes', 'Tins of food posted overseas'], why: 'The British Red Cross says giving money is the best thing you can do. Goods cost a lot to ship and sort.' },
      { q: 'Why can donated goods slow things down?', a: ['They need transport, sorting and cleaning, and can block roads', 'They\u2019re always the wrong size', 'Aid workers don\u2019t like presents'], why: 'Trucks of donations can block the routes emergency teams need.' },
      { q: 'Why do charities often buy supplies near the disaster?', a: ['It\u2019s cheaper, faster and helps local traders', 'Because the UK doesn\u2019t sell blankets', 'It isn\u2019t allowed to send anything'], why: 'Local buying supports the local economy and gets help there sooner.' },
      { q: 'Someone messages you asking for bank details to help the victims. What do you do?', a: ['Don\u2019t reply, and tell a trusted adult. Give only through charities you can check', 'Send the details quickly. It\u2019s urgent', 'Forward it to friends'], why: 'Scammers use disasters too. Go to the charity\u2019s own website.' },
      { q: 'What could your Troop do?', a: ['A sponsored hike or bake sale for a recognised appeal', 'Collect toys to post overseas', 'Nothing. It\u2019s too far away'], why: 'Fundraising turns your effort into money that charities can use where it\u2019s needed.' }
    ]
  }));

  SS.add('uk-gi-health', SS.quiz({
    title: 'Health myth or fact?', intro: 'Your group is preparing a talk on world health. Pick the true answer.', take: 6,
    qs: [
      { q: 'How is malaria usually passed on?', a: ['By the bite of an infected mosquito', 'By shaking hands', 'By drinking from the same cup'], why: 'Malaria comes mainly from mosquito bites. It doesn\u2019t spread by everyday contact.' },
      { q: 'Which helps protect people from malaria?', a: ['Sleeping under an insecticide-treated net', 'Washing hands more', 'Wearing shorts in the evening'], why: 'Treated nets, insect repellent and covering up in the evening all help.' },
      { q: 'Where are most malaria cases?', a: ['The World Health Organization\u2019s African Region', 'Northern Europe', 'Antarctica'], why: 'About 94% of cases in 2025 were in that region.' },
      { q: 'Can you catch HIV from a hug?', a: ['No. Everyday contact doesn\u2019t pass it on', 'Yes, easily', 'Only on cold days'], why: 'The NHS says you can\u2019t get HIV from kissing, hugging or shaking hands.' },
      { q: 'What does good HIV treatment do?', a: ['Keeps the virus so low it can\u2019t be passed on', 'Nothing much', 'Makes it spread faster'], why: 'With treatment, most people with HIV live long, healthy lives.' },
      { q: 'How does Ebola spread between people?', a: ['Through contact with the blood or body fluids of someone who is ill', 'Through the air across a room', 'Through mobile phones'], why: 'That\u2019s why careful infection control protects health workers and families.' }
    ]
  }));

  SS.add('uk-gi-rights', SS.match({
    title: 'Rights in the UK', intro: 'Match each right to the law or rule behind it.', left: 'Right', right: 'Where it comes from', take: 5,
    pairs: [
      ['Vote in a UK Parliament election', 'From age 18', 'In Scotland, 16 and 17-year-olds can already vote in Scottish Parliament and council elections.'],
      ['Not be treated unfairly because of your religion, race or sex', 'The Equality Act 2010', 'It lists the protected characteristics.'],
      ['Relax, play and be heard', 'The UN Convention on the Rights of the Child', 'It came into force in the UK in 1992 and has 54 articles.'],
      ['Stay in education or training', 'Until 18 in England', 'Rules differ in Scotland, Wales and Northern Ireland.'],
      ['Leave school', 'At about 16, on dates set in each UK nation', 'GOV.UK gives the exact rules for each nation.']
    ]
  }));
})();
