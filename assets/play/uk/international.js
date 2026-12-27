/* Activities for the UK International guide. Dates from scouts.org.uk (Brownsea) and scout.org (history); WOSM figures from
   the scouts.org.uk World Scouting guidance; Jamboree 2027 dates from jamboree2027.org; JOTA-JOTI from scouts.org.uk. */
(function () {
  "use strict";
  SS.add('uk-in-history', SS.sequence({
    title: 'Scouting through time', intro: 'Put these moments in World Scouting in order, oldest first.',
    steps: [
      { t: 'Twenty boys camp on Brownsea Island in four patrols', why: '1 to 8 August 1907.' },
      { t: 'Scouting for Boys is published', why: '1908. It has since sold over 100 million copies.' },
      { t: 'The Girl Guides begin, led by Agnes Baden-Powell', why: '1910.' },
      { t: 'The first World Scout Jamboree is held in London', why: '1920, the same year the international Scout bureau was set up.' },
      { t: 'Baden-Powell dies, aged 83', why: '8 January 1941. He asked Scouts to leave the world a little better than they found it.' },
      { t: 'The 26th World Scout Jamboree in Gda\u0144sk, Poland', why: '30 July to 8 August 2027.' }
    ]
  }));

  SS.add('uk-in-today', SS.quiz({
    title: 'World Scouting quiz', intro: 'Use this to practise for your Troop\u2019s team quiz.', take: 6,
    qs: [
      { q: 'Where was the first Scout camp?', a: ['Brownsea Island, Dorset', 'The Isle of Wight', 'Gilwell Park, London'], why: 'In August 1907, with 20 boys in four patrols: Wolves, Bulls, Curlews and Ravens.' },
      { q: 'Roughly how many Scouts are there in the world?', a: ['More than 50 million', 'About 50,000', 'About 5 billion'], why: 'Young people and adults, in 216 countries and territories.' },
      { q: 'Where is the World Scout Bureau\u2019s central office?', a: ['Geneva, Switzerland', 'London, UK', 'New York, USA'], why: 'It has regional offices around the world too.' },
      { q: 'How often is there a World Scout Jamboree?', a: ['Every four years', 'Every year', 'Every ten years'], why: 'The next is in Poland in 2027.' },
      { q: 'Where was the first World Scout Jamboree?', a: ['London, 1920', 'Paris, 1907', 'Gda\u0144sk, 2027'], why: 'The first World Scout Conference met during it.' },
      { q: 'How many countries have a recognised national Scout organisation?', a: ['174', '17', '1,740'], why: 'Scouting also runs in other territories and in countries without a member organisation yet.' },
      { q: 'What was Baden-Powell\u2019s famous farewell advice?', a: ['Try and leave this world a little better than you found it', 'Always win', 'Never get wet'], why: 'From his last message to Scouts.' }
    ]
  }));

  SS.add('uk-in-phrase', SS.sequence({
    title: 'Meet a Scout from abroad', intro: 'At an international camp, you meet a Scout who doesn\u2019t speak your language. Put your conversation in a natural order.',
    steps: [
      { t: 'Hello!', why: 'Start friendly.' },
      { t: 'My name is...', why: 'Introduce yourself.' },
      { t: 'I\u2019m a Scout from the UK.', why: 'Say where you\u2019re from.' },
      { t: 'What\u2019s your name?', why: 'Ask about them.' },
      { t: 'Where do you live?', why: 'Find out about their home.' },
      { t: 'Thank you!', why: 'Always worth knowing.' },
      { t: 'Goodbye, see you later!', why: 'End warmly.' }
    ]
  }));

  SS.add('uk-in-joti', SS.quiz({
    title: 'Safe at JOTA-JOTI', intro: 'You\u2019re chatting with Scouts around the world. Pick the safest, friendliest choice.', take: 5,
    qs: [
      { q: 'Someone asks for your full name and school.', a: ['Share your first name only, and tell your leader', 'Tell them, they\u2019re a Scout', 'Send a photo of your school jumper'], why: 'Keep personal details private, even with people who seem friendly.' },
      { q: 'A Scout in another country wants to move the chat to a private app.', a: ['Stay on the platform your leader set up, and tell your leader', 'Download the app', 'Give them your number'], why: 'Leaders set up safe platforms for a reason.' },
      { q: 'When is JOTA-JOTI?', a: ['The third weekend in October', 'Every Monday', 'Only in leap years'], why: 'It happens once a year, and it\u2019s free.' },
      { q: 'A Scout\u2019s English is a bit hard to follow. What do you do?', a: ['Be patient, speak clearly and try a few words in their language', 'Make fun of it', 'End the chat'], why: 'Kindness and patience make great international friends.' },
      { q: 'Someone writes something that makes you uncomfortable.', a: ['Stop, and tell your leader straight away', 'Keep it to yourself', 'Reply with something worse'], why: 'Leaders are there to help, every time.' }
    ]
  }));
})();
