/* Activities for the Beavers Creative guide (UK, ages 6 to 8). Picture first, few words. */
(function () {
  "use strict";
  SS.add('uk-bv-crea-perform', SS.sequence({
    title: 'Get ready to perform', intro: 'Put the steps in order.',
    steps: [
      { t: '💡 Choose what to do', why: 'A poem, a puppet show, a play or a dance.' },
      { t: '🔁 Practise it', why: 'Practising a few times helps you feel ready.' },
      { t: '🎤 Perform it', why: 'Speak loudly and face your audience.' },
      { t: '👏 Take a bow', why: 'Say thank you to the people watching.' }
    ]
  }));

  SS.add('uk-bv-crea-tools', SS.match({
    title: 'What do you need?', intro: 'Tap a craft, then tap what it needs.', left: 'Craft', right: 'You need',
    pairs: [
      ['<span class="pic">💌</span>A card', 'Folded paper', 'A card starts with paper folded in half.'],
      ['<span class="pic">🏺</span>Clay pot', 'Clay', 'You shape clay with your hands.'],
      ['<span class="pic">🤖</span>Junk robot', 'Boxes and tubes', 'Clean recycling makes great models.'],
      ['<span class="pic">🧱</span>Brick tower', 'Lego', 'Lego bricks clip together.'],
      ['<span class="pic">🎨</span>Painted plate', 'Paint and a brush', 'A grown-up helps choose the right paint.']
    ]
  }));

  SS.add('uk-bv-crea-story', SS.sequence({
    title: 'Make a comic strip', intro: 'A story has a start, a middle and an end. Put the boxes in order.',
    steps: [
      { t: '⭐ Meet your character', why: 'The first box shows who the story is about.' },
      { t: '❓ Something goes wrong', why: 'A problem makes the story exciting.' },
      { t: '💪 They try to fix it', why: 'Your character does something clever or brave.' },
      { t: '🎉 A happy ending', why: 'The last box shows how it ends.' }
    ]
  }));
})();
