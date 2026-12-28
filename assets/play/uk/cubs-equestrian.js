/* Activities for the Cubs Equestrian guide (UK, ages 8 to 10½). Clothing and approaching from British Equestrian and the BHS; parts of the horse, saddle and bridle from equine anatomy, Horse and Country and Your Horse. */
(function () {
  "use strict";
  SS.add('uk-cb-eq-wear', SS.sort({
    title: 'Ready to ride?', intro: 'Is each one right for riding, or not?',
    bins: [{ id: 'yes', label: '✅ Right for riding' }, { id: 'no', label: '❌ Not for riding' }],
    cards: [
      { t: '<span class="pic">⛑️</span>Riding hat, done up', bin: 'yes', why: 'A hat that fits and is fastened protects your head.' },
      { t: '<span class="pic">👢</span>Boots with a small heel', bin: 'yes', why: 'The heel stops your foot slipping through the stirrup.' },
      { t: '<span class="pic">👖</span>Close-fitting trousers', bin: 'yes', why: 'You can move easily and nothing flaps.' },
      { t: '<span class="pic">🧤</span>Gloves', bin: 'yes', why: 'Gloves help stop blisters from the reins.' },
      { t: '<span class="pic">👟</span>Trainers', bin: 'no', why: 'No heel, so your foot could slip through the stirrup.' },
      { t: '<span class="pic">💍</span>Rings and bracelets', bin: 'no', why: 'Jewellery can catch on things. Take it off.' },
      { t: '<span class="pic">🧢</span>A baseball cap', bin: 'no', why: 'Only a proper riding hat protects your head.' }
    ]
  }));

  SS.add('uk-cb-eq-body', SS.match({
    title: 'Points of the horse', intro: 'Tap a part, then where it is.', left: 'Part', right: 'Where it is',
    pairs: [
      ['<span class="pic">👃</span>Muzzle', 'Nose, mouth and chin', 'The muzzle is the soft end of the face.'],
      ['<span class="pic">🐴</span>Mane', 'Long hair along the neck', 'The forelock is the bit on the forehead.'],
      ['<span class="pic">⛰️</span>Withers', 'Highest point above the shoulders', 'The withers are just in front of where the saddle sits.'],
      ['<span class="pic">🦵</span>Hock', 'Big joint on a back leg', 'Knees are on the front legs. Hocks are on the back legs.'],
      ['<span class="pic">🐎</span>Hoof', 'The horse\u2019s foot', 'The hoof has a tough outer wall.']
    ]
  }));

  SS.add('uk-cb-eq-tack', SS.sort({
    title: 'Saddle or bridle?', intro: 'Is each part on the saddle or the bridle?',
    bins: [{ id: 'sad', label: '🪑 Saddle' }, { id: 'bri', label: '🐴 Bridle' }],
    cards: [
      { t: '<span class="pic">⬆️</span>Pommel', bin: 'sad', why: 'The raised front of the saddle.' },
      { t: '<span class="pic">⬇️</span>Cantle', bin: 'sad', why: 'The raised back of the saddle.' },
      { t: '<span class="pic">🦶</span>Stirrups', bin: 'sad', why: 'They hang from the saddle on stirrup leathers.' },
      { t: '<span class="pic">🔗</span>Girth', bin: 'sad', why: 'It goes under the belly to hold the saddle on.' },
      { t: '<span class="pic">🎗️</span>Browband', bin: 'bri', why: 'It goes across the forehead.' },
      { t: '<span class="pic">👃</span>Noseband', bin: 'bri', why: 'It goes round the nose.' },
      { t: '<span class="pic">🤲</span>Reins', bin: 'bri', why: 'They join the bit. You hold them to steer.' }
    ]
  }));

  SS.add('uk-cb-eq-approach', SS.sequence({
    title: 'Saying hello to a horse', intro: 'Put the steps in order.',
    steps: [
      { t: '🗣️ Ask your instructor about the horse', why: 'They know what it likes and doesn\u2019t like.' },
      { t: '🚶 Walk calmly towards its shoulder', why: 'Never from behind, and not straight at its face.' },
      { t: '🤫 Talk softly as you get close', why: 'Then it knows you\u2019re there.' },
      { t: '✋ Hold your hand out flat to sniff', why: 'Let the horse say hello first.' },
      { t: '🦶 Keep your feet clear of its hooves', why: 'Horses can move quickly.' }
    ]
  }));
})();
