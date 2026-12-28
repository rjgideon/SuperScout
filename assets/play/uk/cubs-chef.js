/* Activities for the Cubs Chef guide (UK, ages 8 to 10 and a half). Food groups from the NHS Eatwell Guide, hygiene from NHS inform. */
(function () {
  "use strict";
  SS.add('uk-cb-chef-groups', SS.sort({
    title: 'Which food group?', intro: 'Tap the Eatwell Guide group for each food.',
    take: 8,
    bins: [{ id: 'fv', label: '🥦 Fruit and veg' }, { id: 'starch', label: '🍞 Starchy' }, { id: 'protein', label: '🫘 Protein' }, { id: 'dairy', label: '🧀 Dairy' }],
    cards: [
      { t: '<span class="pic">🥕</span>Carrot', bin: 'fv', why: 'Vegetables count towards your 5 a day.' },
      { t: '<span class="pic">🍌</span>Banana', bin: 'fv', why: 'Fruit is in the biggest group with vegetables.' },
      { t: '<span class="pic">🍝</span>Pasta', bin: 'starch', why: 'Pasta is a starchy food. Wholewheat is best.' },
      { t: '<span class="pic">🥔</span>Potato', bin: 'starch', why: 'In the Eatwell Guide, potatoes are a starchy food.' },
      { t: '<span class="pic">🍚</span>Rice', bin: 'starch', why: 'Rice is starchy. Brown rice has more fibre.' },
      { t: '<span class="pic">🥚</span>Egg', bin: 'protein', why: 'Eggs are a protein food.' },
      { t: '<span class="pic">🐟</span>Fish', bin: 'protein', why: 'Fish is protein. The NHS says aim for two portions a week.' },
      { t: '<span class="pic">🫘</span>Beans', bin: 'protein', why: 'Beans and pulses are protein foods.' },
      { t: '<span class="pic">🥛</span>Milk', bin: 'dairy', why: 'Milk is dairy.' },
      { t: '<span class="pic">🧀</span>Cheese', bin: 'dairy', why: 'Cheese is dairy. Lower-fat options are a good choice.' }
    ]
  }));

  SS.add('uk-cb-chef-clean', SS.quiz({
    title: 'Clean kitchen', intro: 'Pick the safe choice.',
    qs: [
      { q: '<span class="pic">🍗</span>The raw chicken looks a bit messy', a: ['Don\u2019t wash it. Cooking kills the germs', 'Rinse it under the tap'], why: 'NHS inform says washing raw chicken splashes germs around.' },
      { q: '<span class="pic">🔪</span>You chopped raw meat. Now the salad', a: ['A clean board, or wash this one well first', 'Use the same board'], why: 'Germs from raw meat can get onto food that won\u2019t be cooked.' },
      { q: '<span class="pic">🌡️</span>Is the chicken cooked?', a: ['Steaming hot in the middle, no pink', 'It looks brown on the outside'], why: 'Check the middle, not just the outside.' },
      { q: '<span class="pic">🧼</span>Before you start cooking', a: ['Wash my hands with soap', 'Just wipe them on my top'], why: 'Wash hands before and after handling food.' }
    ]
  }));

  SS.add('uk-cb-chef-ways', SS.match({
    title: 'Ways to cook', intro: 'Tap a way of cooking, then the food that suits it.', left: 'Way', right: 'Food',
    pairs: [
      ['<span class="pic">♨️</span>Boil', 'Pasta in a pan of water', 'Pasta cooks in boiling water.'],
      ['<span class="pic">🧁</span>Bake', 'Cupcakes in the oven', 'Cakes bake in the oven.'],
      ['<span class="pic">🍞</span>Toast or grill', 'Bread for toast', 'Toasting browns bread with dry heat.'],
      ['<span class="pic">🍳</span>Fry', 'An egg in a frying pan', 'Frying uses a little oil in a hot pan.'],
      ['<span class="pic">🥗</span>No cooking', 'A fresh salad', 'Wash it, chop it and serve.']
    ]
  }));

  SS.add('uk-cb-chef-meal', SS.sequence({
    title: 'Your two-course meal', intro: 'Put the steps in order.',
    steps: [
      { t: '🗣️ Ask about likes and allergies', why: 'Everyone needs to be able to eat it.' },
      { t: '📝 Plan the menu and a shopping list', why: 'Include vegetables you prepare and cook.' },
      { t: '🧼 Tie back hair and wash hands', why: 'Clean before you touch food.' },
      { t: '🍲 Cook, slowest food first', why: 'Then both courses are ready on time.' },
      { t: '🍽️ Serve it', why: 'Enjoy it with the people you cooked for.' },
      { t: '🧽 Wash up and clear away', why: 'Clearing away is part of the badge.' }
    ]
  }));
})();
