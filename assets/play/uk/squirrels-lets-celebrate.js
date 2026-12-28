/* Activities for the Squirrels Let's Celebrate guide (UK, ages 4 to 6). Picture first, few words.
   Festivals described in their followers' own terms, from Oak National Academy, the Open University, the Religion Media Centre,
   Mencap easy read, the Horniman Museum and Royal Museums Greenwich. No festival is ranked above another. */
(function () {
  "use strict";
  SS.add('uk-sq-celeb-story', SS.quiz({
    title: 'Festival stories', intro: 'What happens in the story?',
    qs: [
      { q: '<span class="pic">🪔</span>Diwali: who came home and was welcomed with lights?', a: ['Rama and Sita', 'A dragon', 'A giant'], why: 'Many Hindus remember Rama and Sita coming home at Diwali.' },
      { q: '<span class="pic">🕎</span>In the Hanukkah story, how long did the oil burn?', a: ['Eight days', 'One hour'], why: 'There was only oil for one day, but it burned for eight. Jewish people light candles for eight nights to remember it.' },
      { q: '<span class="pic">🫓</span>Passover: why did the bread not rise?', a: ['They left in a hurry', 'It was too cold'], why: 'There was no time, so Jewish people eat flat matzah at Passover.' },
      { q: '<span class="pic">⭐</span>Christmas: where was Jesus born?', a: ['Bethlehem', 'Under the sea'], why: 'Christians remember Jesus being born in Bethlehem.' }
    ]
  }));

  SS.add('uk-sq-celeb-things', SS.match({
    title: 'Festival things', intro: 'Tap a festival, then tap something people use or do.', left: 'Festival', right: 'Thing',
    pairs: [
      ['Diwali', '<span class="pic">🪔</span>Little lamps (diyas)', 'People light diyas for the festival of lights.'],
      ['Hanukkah', '<span class="pic">🕎</span>Nine-branched candlestick', 'One more candle is lit each night.'],
      ['Lunar New Year', '<span class="pic">🧧</span>Red envelopes', 'In Chinese families, older people give younger ones lucky money in red envelopes.'],
      ['Eid al-Fitr', '<span class="pic">🌙</span>New moon', 'Eid begins when the new crescent moon is seen.'],
      ['Holi', '<span class="pic">🎨</span>Coloured powder', 'People throw coloured powder to welcome spring.']
    ]
  }));

  SS.add('uk-sq-celeb-food', SS.match({
    title: 'Festival food', intro: 'Tap a festival, then tap a food people share.', left: 'Festival', right: 'Food',
    pairs: [
      ['Hanukkah', '<span class="pic">🍩</span>Doughnuts and potato pancakes', 'Fried foods remember the oil that lasted.'],
      ['Passover', '<span class="pic">🫓</span>Matzah', 'Flat bread that had no time to rise.'],
      ['Lunar New Year', '<span class="pic">🥟</span>Dumplings', 'Dumplings are eaten the night before the new year.'],
      ['Diwali', '<span class="pic">🍬</span>Sweets', 'People share food and give sweets as gifts.'],
      ['Vaisakhi', '<span class="pic">🍲</span>Free shared meal (langar)', 'At the gurdwara, everyone is given free food.']
    ]
  }));
})();
