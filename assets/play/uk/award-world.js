/* Activities for the UK Scouts World Challenge Award guide. Parts from the official award page; online contact rules
   from Childnet's SMART rules and the Scouts International Links page. */
(function () {
  "use strict";
  SS.add('uk-sa-wld-part', SS.match({
    title: 'Which part of the award?', intro: 'Match each Troop idea to the World Challenge part it fits best.', take: 5,
    left: 'Idea', right: 'Award part',
    pairs: [
      ['Interview a local councillor about how the town decides on new parks', 'Part 1: local community life', 'Local government is one of the suggested topics.'],
      ['Spend Saturday sorting donations at a food bank', 'Part 2: a day volunteering with a local service', 'A food bank is one of the examples on the official page.'],
      ['A values line: stand where you agree, then talk about why', 'Part 3: your own beliefs and values', 'It helps you think about what matters to you.'],
      ['Compare how men\u2019s and women\u2019s football is covered in the news', 'Part 4: attitudes to gender or disability', 'Sport is one of the suggested ways in.'],
      ['Plant a hedge along the edge of the Scout field', 'Part 5: an environmental project', 'An active, hands-on project for the environment.'],
      ['Video call with a Troop you\u2019ve twinned with abroad', 'Part 6: contact Scouts in another country', 'Contact arranged through leaders.'],
      ['Run a night on how plastic reaches the oceans', 'Part 7: an international issue', 'Plastic in the sea affects every country with a coast.']
    ]
  }));

  SS.add('uk-sa-wld-link', SS.sort({
    title: 'A safe international link', intro: 'Your Troop is linking with a Troop abroad. Which of these are good ideas?', take: 8,
    bins: [{ id: 'ok', label: 'Good idea' }, { id: 'no', label: 'Not a good idea' }],
    cards: [
      { t: 'Leaders make contact first, then the two Troops swap letters and photos', bin: 'ok', why: 'Scouts suggests starting with a leader link, then building it into a group link.' },
      { t: 'A video call between the two Troops, with leaders in the room', bin: 'ok', why: 'Video calls are one of the ways links work, with adults involved.' },
      { t: 'Post your home address so a new friend can send you a present', bin: 'no', why: 'Keep your private details to yourself, as Childnet\u2019s SMART rules say.' },
      { t: 'Arrange to meet someone from the chat when they visit the UK, without telling anyone', bin: 'no', why: 'Never meet someone you only know online without a trusted adult\u2019s say-so and being there.' },
      { t: 'Tell your leader if a message makes you uncomfortable', bin: 'ok', why: 'Tell a trusted adult if something online worries or upsets you.' },
      { t: 'Find out about their age groups, promise and camps before the first call', bin: 'ok', why: 'Investigating first gives you plenty to talk about.' },
      { t: 'Open a file a stranger sent, saying it\u2019s from the other Troop', bin: 'no', why: 'Files from people you don\u2019t know can hold viruses. Check with your leader.' },
      { t: 'Make a short video about your town to send them', bin: 'ok', why: 'A great way to share your community, as long as it shows nothing private.' },
      { t: 'Add their Scouts on your personal social media straight away', bin: 'no', why: 'Keep contact in the group, with leaders involved.' }
    ]
  }));

  SS.add('uk-sa-wld-plan', SS.sequence({
    title: 'Plan your volunteering day', intro: 'Part 2 asks for a day with a local service. Put the steps in order.',
    steps: [
      { t: 'Choose a service with your patrol or leader', why: 'Food banks, care homes, nature reserves and shelters are all examples.' },
      { t: 'Your leader contacts the service and agrees the day', why: 'Leaders arrange it with the service.' },
      { t: 'Write three questions: its challenges, who relies on it, what you could do', why: 'The award asks you to find these out.' },
      { t: 'Volunteer for the day and follow the staff\u2019s instructions', why: 'They know the safety rules of their place.' },
      { t: 'Tell your leader what you learned and one way you could help next', why: 'That reflection is part of the requirement.' }
    ]
  }));
})();
