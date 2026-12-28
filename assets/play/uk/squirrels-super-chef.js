/* Activities for the Squirrels Super Chef guide (UK, ages 4 to 6). Picture first, few words. Hand-washing from the NHS. */
(function () {
  "use strict";
  SS.add('uk-sq-chef-grow', SS.sort({
    title: 'Where does it come from?', intro: 'Look at the picture. Tap where the food comes from.',
    bins: [{ id: 'ground', label: '🥕 In the ground' }, { id: 'plant', label: '🌳 On a plant or tree' }, { id: 'animal', label: '🐄 From an animal' }],
    cards: [
      { t: '<span class="pic">🥔</span>Potato', bin: 'ground', why: 'Potatoes grow under the soil.' },
      { t: '<span class="pic">🥕</span>Carrot', bin: 'ground', why: 'A carrot is a root. It grows down into the ground.' },
      { t: '<span class="pic">🍎</span>Apple', bin: 'plant', why: 'Apples grow on apple trees.' },
      { t: '<span class="pic">🍓</span>Strawberry', bin: 'plant', why: 'Strawberries grow on small plants.' },
      { t: '<span class="pic">🌽</span>Sweetcorn', bin: 'plant', why: 'Sweetcorn grows on tall plants.' },
      { t: '<span class="pic">🥛</span>Milk', bin: 'animal', why: 'Most milk comes from cows. Some comes from goats.' },
      { t: '<span class="pic">🥚</span>Egg', bin: 'animal', why: 'Hens lay eggs.' },
      { t: '<span class="pic">🧀</span>Cheese', bin: 'animal', why: 'Cheese is made from milk.' },
      { t: '<span class="pic">🍌</span>Banana', bin: 'plant', why: 'Bananas grow in bunches on banana plants, in hot places.' }
    ]
  }));

  SS.add('uk-sq-chef-senses', SS.match({
    title: 'Which word fits?', intro: 'Tap a food, then tap the word that fits it.', left: 'Food', right: 'Word',
    pairs: [
      ['<span class="pic">🍋</span>Lemon', 'Sour', 'Lemons make your mouth pucker. That\u2019s sour.'],
      ['<span class="pic">🥨</span>Pretzel', 'Salty', 'Pretzels have salt on top.'],
      ['<span class="pic">🍯</span>Honey', 'Sweet', 'Honey is very sweet.'],
      ['<span class="pic">🥒</span>Cucumber', 'Crunchy', 'Cucumber crunches when you bite it.'],
      ['<span class="pic">🍞</span>Bread', 'Soft', 'Fresh bread is soft and squashy.']
    ]
  }));

  SS.add('uk-sq-chef-hands', SS.sequence({
    title: 'Wash your hands', intro: 'Put the steps in order.',
    steps: [
      { t: '💧 Wet your hands', why: 'Water first.' },
      { t: '🧴 Put on soap', why: 'Enough soap to cover your hands.' },
      { t: '👏 Rub, rub, rub. Sing "Happy Birthday" twice', why: 'About 20 seconds gets them clean. Do between your fingers and your thumbs too.' },
      { t: '🚿 Rinse the soap off', why: 'Wash all the bubbles away.' },
      { t: '🧻 Dry your hands', why: 'Dry hands stay cleaner.' }
    ]
  }));

  SS.add('uk-sq-chef-steps', SS.quiz({
    title: 'Who does it?', intro: 'Some jobs are for you. Some are for a grown-up.',
    qs: [
      { q: '<span class="pic">🔪</span>Cutting with a sharp knife', a: ['A grown-up', 'Me'], why: 'Sharp knives are a grown-up job.' },
      { q: '<span class="pic">🥄</span>Stirring the mixture', a: ['Me', 'A grown-up only'], why: 'You can stir. Hold the bowl still.' },
      { q: '<span class="pic">🔥</span>Putting food in a hot oven', a: ['A grown-up', 'Me'], why: 'Ovens and fires are hot. A grown-up does it.' },
      { q: '<span class="pic">🧈</span>Spreading on toast', a: ['Me', 'A grown-up only'], why: 'Spreading is a great job for you.' },
      { q: '<span class="pic">🍓</span>Putting fruit on top', a: ['Me', 'A grown-up only'], why: 'You can decorate your snack.' }
    ]
  }));
})();
