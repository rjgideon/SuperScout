/* Activities for the Beavers Cook guide (UK, ages 6 to 8). Food groups from the NHS Eatwell Guide; hand-washing from the NHS. */
(function () {
  "use strict";
  SS.add('uk-bv-cook-plate', SS.sort({
    title: 'Fill a balanced plate', intro: 'Tap where each food goes.', take: 'Lots of fruit, veg and starchy food, plus some protein and dairy. Treats now and then.',
    bins: [{ id: 'veg', label: '🥦 Fruit and veg', hint: 'Lots, every day' }, { id: 'starch', label: '🍞 Starchy food', hint: 'For energy' }, { id: 'protein', label: '🥚 Protein', hint: 'Helps you grow' }, { id: 'dairy', label: '🥛 Dairy', hint: 'For your bones' }, { id: 'treat', label: '🍭 Now and then', hint: 'Small amounts' }],
    cards: [
      { t: '<span class="pic">🍎</span>Apple', bin: 'veg', why: 'Fruit and veg should be a big part of every day.' },
      { t: '<span class="pic">🥕</span>Carrot', bin: 'veg', why: 'Carrots are vegetables.' },
      { t: '<span class="pic">🍝</span>Pasta', bin: 'starch', why: 'Pasta is a starchy food that gives you energy.' },
      { t: '<span class="pic">🥔</span>Potato', bin: 'starch', why: 'In the Eatwell Guide, potatoes count as starchy food.' },
      { t: '<span class="pic">🫘</span>Beans', bin: 'protein', why: 'Beans are a protein food.' },
      { t: '<span class="pic">🐟</span>Fish', bin: 'protein', why: 'Fish is a protein food.' },
      { t: '<span class="pic">🧀</span>Cheese', bin: 'dairy', why: 'Cheese is made from milk.' },
      { t: '<span class="pic">🍩</span>Doughnut', bin: 'treat', why: 'Food high in fat and sugar is for now and then.' },
      { t: '<span class="pic">🥤</span>Fizzy drink', bin: 'treat', why: 'Sugary drinks are best kept for now and then.' }
    ]
  }));

  SS.add('uk-bv-cook-wash', SS.sequence({
    title: 'Clean hands before cooking', intro: 'Put the steps in order.',
    steps: [
      { t: '💧 Wet your hands', why: 'Water first.' },
      { t: '🧴 Put on soap', why: 'Enough to cover both hands.' },
      { t: '👏 Rub for 20 seconds', why: 'Do the backs, between your fingers and your thumbs. Sing "Happy Birthday" twice.' },
      { t: '🚿 Rinse', why: 'Wash all the soap off.' },
      { t: '🧻 Dry well', why: 'Dry them completely.' }
    ]
  }));

  SS.add('uk-bv-cook-safe', SS.quiz({
    title: 'Safe or not safe?', intro: 'What should you do?', take: 'Hot and sharp things need a grown-up. Wipe spills straight away.',
    qs: [
      { q: '<span class="pic">🍳</span>A pan on the hob is bubbling', a: ['Ask a grown-up to help', 'Grab the handle quickly'], why: 'Pans get very hot. A grown-up helps.' },
      { q: '<span class="pic">💦</span>You spill water on the floor', a: ['Wipe it up now', 'Leave it for later'], why: 'A wet floor can make someone slip.' },
      { q: '<span class="pic">🔪</span>You need to chop a carrot', a: ['Ask a grown-up to show you and stay close', 'Just do it on your own'], why: 'Knives are sharp. Learn with a grown-up beside you.' },
      { q: '<span class="pic">🥩</span>You touched raw meat', a: ['Wash your hands', 'Carry on cooking'], why: 'Raw meat can have germs. Wash your hands after touching it.' }
    ]
  }));

  SS.add('uk-bv-cook-steps', SS.sort({
    title: 'Savoury or sweet?', intro: 'Your three dishes need at least one of each. Tap where each one goes.',
    bins: [{ id: 'sav', label: '🧂 Savoury' }, { id: 'swt', label: '🍯 Sweet' }],
    cards: [
      { t: '<span class="pic">🍕</span>Pizza toast', bin: 'sav', why: 'Pizza toast is savoury.' },
      { t: '<span class="pic">🍲</span>Vegetable soup', bin: 'sav', why: 'Soup is savoury.' },
      { t: '<span class="pic">🌯</span>Wrap', bin: 'sav', why: 'A wrap with fillings is usually savoury.' },
      { t: '<span class="pic">🍓</span>Fruit salad', bin: 'swt', why: 'Fruit salad is sweet.' },
      { t: '<span class="pic">🧁</span>Fairy cakes', bin: 'swt', why: 'Cakes are sweet.' },
      { t: '<span class="pic">🥞</span>Pancakes with fruit', bin: 'swt', why: 'Pancakes with fruit are sweet.' }
    ]
  }));
})();
