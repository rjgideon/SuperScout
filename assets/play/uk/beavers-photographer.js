/* Activities for the Beavers Photographer guide (UK, ages 6 to 8). Photo tips from the Scouts "Pose for a picture" sheet; asking and sharing from CEOP Education. */
(function () {
  "use strict";
  SS.add('uk-bv-photo-tips', SS.sort({
    title: 'Good photo or not?', intro: 'Tap whether each one helps make a good photo.',
    take: 'Hold still, good light, get close.',
    bins: [{ id: 'good', label: '✅ Helps' }, { id: 'bad', label: '❌ Doesn\u2019t help' }],
    cards: [
      { t: '<span class="pic">📷</span>Hold the camera still', bin: 'good', why: 'A still camera makes a sharp photo.' },
      { t: '<span class="pic">☀️</span>Light behind you', bin: 'good', why: 'Light from behind or the side lights up what you photograph.' },
      { t: '<span class="pic">🔍</span>Get close', bin: 'good', why: 'Getting close fills the picture.' },
      { t: '<span class="pic">🔘</span>Press the button gently', bin: 'good', why: 'A gentle press keeps the camera still.' },
      { t: '<span class="pic">🌀</span>Wave the camera about', bin: 'bad', why: 'Moving makes the photo blurry.' },
      { t: '<span class="pic">🔆</span>Point at the Sun', bin: 'bad', why: 'The photo comes out far too bright.' },
      { t: '<span class="pic">🐜</span>Stand too far away', bin: 'bad', why: 'Your thing will look tiny.' },
      { t: '<span class="pic">🚫</span>Finger over the lens', bin: 'bad', why: 'Keep fingers away from the lens.' }
    ]
  }));

  SS.add('uk-bv-photo-ask', SS.quiz({
    title: 'Ask first', intro: 'What should you do?',
    qs: [
      { q: '<span class="pic">📸</span>You want a photo of your friend.', a: ['Ask them first', 'Just take it'], why: 'Always ask before you take someone\u2019s photo.' },
      { q: '<span class="pic">🛑</span>Your friend says no.', a: ['Don\u2019t take it', 'Take it anyway'], why: 'No means no. Photograph something else.' },
      { q: '<span class="pic">💻</span>You want to put a photo online.', a: ['Ask a trusted adult', 'Post it yourself'], why: 'A trusted adult helps decide if a photo is shared.' },
      { q: '<span class="pic">⚠️</span>Someone sends you a photo that worries you.', a: ['Tell a trusted adult', 'Keep it secret'], why: 'A trusted adult can help.' }
    ]
  }));

  SS.add('uk-bv-photo-make', SS.match({
    title: 'What will you make?', intro: 'Tap a thing, then tap what it is.', left: 'Make', right: 'What it is',
    pairs: [
      ['<span class="pic">💌</span>Card', 'A photo on the front to send', 'A card can say thank you or happy birthday.'],
      ['<span class="pic">📅</span>Calendar', 'A photo for each month', 'Twelve photos for twelve months.'],
      ['<span class="pic">🖼️</span>Poster', 'One big photo on the wall', 'Posters are big so people can see them.'],
      ['<span class="pic">📒</span>Scrapbook', 'Photos stuck in a book', 'Add words and drawings too.'],
      ['<span class="pic">📽️</span>Slideshow', 'Photos one after another on a screen', 'Each photo shows for a little while.']
    ]
  }));
})();
