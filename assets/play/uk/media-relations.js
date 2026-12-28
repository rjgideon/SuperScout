/* Activities for the UK Media Relations & Marketing guide. Photo rules from Scouts digital safeguarding guidance,
   press release advice from the Scouts writing press releases page. */
(function () {
  "use strict";
  SS.add('uk-med-photo', SS.sort({
    title: 'OK to post?', intro: 'You\u2019re choosing photos for a press release about the Troop\u2019s hike. Sort each one.', take: 8,
    bins: [{ id: 'ok', label: 'Fine to use', hint: 'With consent forms' }, { id: 'no', label: 'Don\u2019t use', hint: 'Breaks a rule' }],
    cards: [
      { t: 'A patrol from behind, walking up a hill with the view ahead', bin: 'ok', why: 'Shows the adventure, and faces aren\u2019t needed.' },
      { t: 'A close-up of a Scout, with the caption giving their full name', bin: 'no', why: 'Don\u2019t give full names with photos of young people.' },
      { t: 'A group photo outside one Scout\u2019s house, with the house number showing', bin: 'no', why: 'Avoid anything that shows where someone lives.' },
      { t: 'A Scout who said they didn\u2019t want to be in photos, in the background', bin: 'no', why: 'Their no must be respected.' },
      { t: 'Scouts laughing round a camp stove, all with signed consent forms', bin: 'ok', why: 'Fun, friendship and consent sorted.' },
      { t: 'A Scout\u2019s name tape clearly readable on their jacket', bin: 'no', why: 'Watch out for names on badges and clothing.' },
      { t: 'Hands tying a knot, nobody\u2019s face in shot', bin: 'ok', why: 'Shows the skill. A great alternative to faces.' },
      { t: 'A photo a parent took of other people\u2019s children, sent without asking them', bin: 'no', why: 'Permission is needed before posting other people\u2019s children.' }
    ]
  }));

  SS.add('uk-med-release', SS.sequence({
    title: 'Build the press release', intro: 'Put the parts of a press release in the order a reporter would read them.',
    steps: [
      { t: 'A short headline: \u201cScouts walk 20 km for the food bank\u201d', why: 'Grabs attention first.' },
      { t: 'First paragraph: who, what, when, where and why', why: 'A busy reporter might read only this.' },
      { t: 'More detail: how far, how much was raised, what\u2019s next', why: 'Most important facts first, extra detail after.' },
      { t: 'A quote from a young person who took part', why: 'Quotes bring the story to life.' },
      { t: 'A quote from an adult volunteer, then one from a local councillor', why: 'Three voices, including someone from outside Scouts.' },
      { t: 'A call to action: how to join or volunteer', why: 'Tell readers what you\u2019d like them to do.' },
      { t: 'An adult contact\u2019s details and the Scouts website', why: 'So the reporter can follow up.' }
    ]
  }));

  SS.add('uk-med-outlet', SS.match({
    title: 'Right story, right outlet', intro: 'Match each story to the outlet it suits best.', left: 'Story', right: 'Outlet', take: 4,
    pairs: [
      ['A Scout explains, in their own words, what it was like on the night hike', 'Local radio', 'Radio needs voices and a story that grabs people who are busy doing other things.'],
      ['Scouts hand a \u00a3500 cheque to the food bank, with a photo', 'Local newspaper', 'A clear local news story with a picture.'],
      ['Everything on at the Scout hut this term, and how to join', 'Community magazine', 'Magazines are often kept for weeks.'],
      ['Ten photos from the Saturday litter pick', 'Community website or group', 'Lots of pictures suit online.']
    ]
  }));

  SS.add('uk-med-interview', SS.sort({
    title: 'Good interview question?', intro: 'You\u2019re interviewing the local mayor. Sort the questions.', take: 8,
    bins: [{ id: 'good', label: 'Good question', hint: 'Gets a real answer' }, { id: 'weak', label: 'Change it', hint: 'Closed, rude or too personal' }],
    cards: [
      { t: 'What made you want to become mayor?', bin: 'good', why: 'Open, and it invites a story.' },
      { t: 'Do you like your job?', bin: 'weak', why: 'Yes or no. Try \u201cWhat\u2019s the best part of your job?\u201d' },
      { t: 'What would you like young people in our town to know about the council?', bin: 'good', why: 'Open and relevant to your audience.' },
      { t: 'Where exactly do you live?', bin: 'weak', why: 'Too personal. Never ask for or share home addresses.' },
      { t: 'What\u2019s one thing that\u2019s changed in the town since you were our age?', bin: 'good', why: 'Gets them talking about real memories.' },
      { t: 'How much money do you earn?', bin: 'weak', why: 'Too personal for a Troop interview.' },
      { t: 'How can Scouts help the community this year?', bin: 'good', why: 'Gives you a story and an idea to act on.' },
      { t: 'Is it boring?', bin: 'weak', why: 'Closed and a bit rude. Ask what a normal day is like.' }
    ]
  }));
})();
