/* Activities for the Squirrels Let It Grow guide (UK, ages 4 to 6). Picture first, few words.
   Growing advice from the RHS family activity pages (cress head, sunflowers, quick crops). */
(function () {
  "use strict";
  SS.add('uk-sq-grow-steps', SS.sequence({
    title: 'Sow a seed', intro: 'Put the steps in order.',
    steps: [
      { t: '🪴 Fill a pot with compost', why: 'Seeds need something to grow in.' },
      { t: '🌰 Put the seeds on top', why: 'Not too many in one place.' },
      { t: '🤏 Cover with a little compost', why: 'Small seeds only need a thin cover.' },
      { t: '💧 Water gently', why: 'A gentle drink, so the seeds don\u2019t wash away.' },
      { t: '☀️ Put it in the light', why: 'A windowsill or a sunny spot is good.' }
    ]
  }));

  SS.add('uk-sq-grow-needs', SS.quiz({
    title: 'What does my plant need?', intro: 'Pick the best answer.',
    qs: [
      { q: '<span class="pic">💧</span>The soil is dry', a: ['Give it water', 'Leave it'], why: 'Plants need water to grow.' },
      { q: '<span class="pic">🌻</span>Where does a sunflower like to grow?', a: ['In the sun', 'In a dark cupboard'], why: 'Sunflowers like full sun.' },
      { q: '<span class="pic">🐌</span>Who likes to eat new shoots?', a: ['Slugs and snails', 'Fish'], why: 'Slugs and snails munch young plants.' },
      { q: '<span class="pic">🌻</span>My sunflower is taller than me', a: ['Tie it to a stick', 'Pull it up'], why: 'A cane and loose string help it stand up.' }
    ]
  }));

  SS.add('uk-sq-grow-where', SS.sort({
    title: 'Where does it grow?', intro: 'Tap where the food grows.',
    bins: [{ id: 'ground', label: '🟫 Under the ground' }, { id: 'tree', label: '🌳 On a tree' }, { id: 'plant', label: '🌱 On a small plant' }],
    cards: [
      { t: '<span class="pic">🥔</span>Potato', bin: 'ground', why: 'Potatoes grow under the soil.' },
      { t: '<span class="pic">🥕</span>Carrot', bin: 'ground', why: 'The orange part of a carrot is a root under the ground.' },
      { t: '<span class="pic">🍎</span>Apple', bin: 'tree', why: 'Apples grow on apple trees.' },
      { t: '<span class="pic">🍐</span>Pear', bin: 'tree', why: 'Pears grow on pear trees.' },
      { t: '<span class="pic">🍓</span>Strawberry', bin: 'plant', why: 'Strawberries grow on small low plants.' },
      { t: '<span class="pic">🫛</span>Beans', bin: 'plant', why: 'Beans grow in pods on bean plants.' },
      { t: '<span class="pic">🍅</span>Tomato', bin: 'plant', why: 'Tomatoes grow on tomato plants.' }
    ]
  }));
})();
