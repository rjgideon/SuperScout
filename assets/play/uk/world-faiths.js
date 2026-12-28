/* Activities for the UK World Faiths guide. Every fact is worded as what followers believe or do, from the RE Today
   beginner's guides (hosted by Leicestershire County Council), NATRE and Oak National Academy. Six faiths are used
   because the scouts.org.uk badge page names them; the guide says the list isn't complete. */
(function () {
  "use strict";
  SS.add('uk-wf-visit', SS.match({
    title: 'Places of worship', intro: 'Match each faith to its place of worship and something you\u2019d find there.', left: 'Faith', right: 'Place of worship', take: 6,
    pairs: [
      ['Sikhism', 'Gurdwara, with the Guru Granth Sahib and a free kitchen (langar)', '\u201cGurdwara\u201d means house of the Guru. Langar serves food to anyone.'],
      ['Islam', 'Mosque, with a mihrab showing the direction of Makkah', 'Muslims face Makkah when they pray.'],
      ['Judaism', 'Synagogue, with the Ark holding the Torah scrolls', 'The Ark is placed so worshippers face Jerusalem.'],
      ['Hinduism', 'Mandir, with murtis that help Hindus focus their worship', 'Hindus call these images murtis, not idols.'],
      ['Buddhism', 'Temple, Buddhist centre or vihara', 'Many Buddhists also keep a small shrine at home.'],
      ['Christianity', 'Church, where bread and wine are shared at Communion', 'Christians say the community matters more than the building.']
    ]
  }));

  SS.add('uk-wf-guest', SS.quiz({
    title: 'Being a good guest', intro: 'Your Troop is visiting a place of worship. Choose the best answer each time.', take: 5,
    qs: [
      { q: 'Before the visit, how do you find out what to wear?', a: ['Your leader asks the hosts, and you follow what they say', 'Guess on the day', 'Wear what you like, it\u2019s only a building'], why: 'Customs differ. The hosts know best.' },
      { q: 'In a gurdwara, how do you sit?', a: ['With your feet not pointing towards the Guru Granth Sahib', 'Any way, with your legs stretched out in front', 'On the platform near the holy book'], why: 'Pointing your feet towards the Guru Granth Sahib is seen as disrespectful.' },
      { q: 'You visit a mosque. What do you do at the door?', a: ['Take off your shoes', 'Keep your shoes on, it\u2019s cold', 'Carry your shoes in with you'], why: 'Everyone removes their shoes in a mosque. Visitors cover their heads too.' },
      { q: 'You want a photo of a beautiful window.', a: ['Ask your hosts first', 'Take it quickly while nobody is looking', 'Use the flash so it comes out well'], why: 'Some places and times aren\u2019t for photos. Always ask.' },
      { q: 'Your host offers you something to eat after worship.', a: ['Do what you and your leader agreed before the visit, and say thank you either way', 'Grab extra for later', 'Say it looks strange'], why: 'Decide in advance with your leader and the hosts, so nobody is put on the spot.' },
      { q: 'A friend calls the images in a mandir \u201cidols\u201d.', a: ['Explain that Hindus call them murtis and use them to focus worship', 'Laugh along', 'Agree, it\u2019s the same thing'], why: 'Using the community\u2019s own words is part of respect.' }
    ]
  }));

  SS.add('uk-wf-leader', SS.match({
    title: 'Founders and leaders', intro: 'Match each person or group to what their followers believe about them.', left: 'Person', right: 'What followers believe', take: 5,
    pairs: [
      ['Siddhattha Gotama', 'A prince who became the Buddha, \u201cthe enlightened one\u201d, about 2,500 years ago', 'Also spelt Siddhartha Gautama.'],
      ['Jesus', 'The Son of God, whose followers began Christianity around 33 CE', 'Christians believe this. Christianity began with his followers.'],
      ['Muhammad', 'The final Prophet, born in Makkah in 570 CE', 'Muslims see him as the final Prophet, not the founder: they trace Islam back to Adam.'],
      ['Guru Nanak', 'The first of ten Gurus, born in 1469', 'Sikhs remember him teaching that people are one family under God.'],
      ['Abraham, Isaac and Jacob', 'The Patriarchs, about 4,000 years ago', 'Judaism traces its story back to them.']
    ]
  }));

  SS.add('uk-wf-compare', SS.match({
    title: 'Sacred writings', intro: 'Match each faith to its sacred writings.', left: 'Faith', right: 'Writings', take: 6,
    pairs: [
      ['Islam', 'The Qur\u2019an and the Hadith', 'Muslims believe the Qur\u2019an was revealed over 23 years. The Hadith record the Prophet\u2019s sayings and actions.'],
      ['Judaism', 'The Torah, part of the Tenakh, and the Talmud', 'The Torah is the five books of Moses.'],
      ['Sikhism', 'The Guru Granth Sahib', 'Sikhs honour it as the living Guru. It opens with the Mool Mantar.'],
      ['Christianity', 'The Bible: Old and New Testaments', '39 books in the Old Testament and 27 in the New.'],
      ['Hinduism', 'Shruti and Smriti, including the Vedas and the Bhagavad Gita', 'Shruti means \u201crevealed\u201d and Smriti means \u201cremembered\u201d.'],
      ['Buddhism', 'The Dharma, in three collections', 'The three are the Sutras, Vinaya and Abhidharma.']
    ]
  }));

  SS.add('uk-wf-daily', SS.sort({
    title: 'Faith in a day', intro: 'Which faith does each daily practice belong to? Remember: followers practise in different ways.', take: 10,
    bins: [{ id: 'isl', label: 'Islam' }, { id: 'jud', label: 'Judaism' }, { id: 'sik', label: 'Sikhism' }, { id: 'hin', label: 'Hinduism' }, { id: 'bud', label: 'Buddhism' }, { id: 'chr', label: 'Christianity' }],
    cards: [
      { t: 'Praying five times a day after washing (wudu)', bin: 'isl', why: 'This is salah, one of the five pillars of Islam.' },
      { t: 'Fasting in daylight during Ramadan', bin: 'isl', why: 'Sawm is another of the five pillars.' },
      { t: 'Not eating meat and dairy at the same meal', bin: 'jud', why: 'Part of kashrut, the Jewish food laws.' },
      { t: 'A Friday evening meal at home, then a day of rest', bin: 'jud', why: 'This is Shabbat.' },
      { t: 'Serving free food to anyone in the langar', bin: 'sik', why: 'Sewa, selfless service, is essential for Sikhs.' },
      { t: 'Puja at a shrine at home', bin: 'hin', why: 'Many Hindu families worship at home, and parents teach children to pray there.' },
      { t: 'Following the Five Precepts, including not harming living beings', bin: 'bud', why: 'The Five Precepts guide Buddhist life.' },
      { t: 'Meditation and offerings at a home shrine', bin: 'bud', why: 'Many Buddhists meditate and make offerings at home.' },
      { t: 'Sharing bread and wine at Communion', bin: 'chr', why: 'Also called the Eucharist or Mass.' },
      { t: 'Reading the Bible and praying each day', bin: 'chr', why: 'Many Christians do this daily.' },
      { t: 'Giving to charity every year (zakah)', bin: 'isl', why: 'Zakah is a pillar of Islam: 2.5% of yearly wealth given as alms.' }
    ]
  }));
})();
