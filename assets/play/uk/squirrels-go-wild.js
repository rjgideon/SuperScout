/* Activities for the Squirrels Go Wild guide (UK, ages 4 to 6). Picture first, few words.
   Facts from WWF (polar bears, giraffes), RSPCA (foxes), RSPB (garden birds), the Woodland Trust (hedgehog food), Scouts bug house, RHS bird feeder, Keep Britain Tidy. */
(function () {
  "use strict";
  SS.add('uk-sq-wild-where', SS.sort({
    title: 'Near or far?', intro: 'Tap where the animal lives.',
    bins: [{ id: 'near', label: '🏡 Near me in the UK' }, { id: 'far', label: '✈️ Far away' }],
    cards: [
      { t: '<span class="pic">🦔</span>Hedgehog', bin: 'near', why: 'Hedgehogs visit parks and gardens.' },
      { t: '<span class="pic">🦊</span>Fox', bin: 'near', why: 'Foxes live in towns and the countryside.' },
      { t: '<span class="pic">🐞</span>Ladybird', bin: 'near', why: 'Ladybirds live in gardens and parks.' },
      { t: '<span class="pic">🐻‍❄️</span>Polar bear', bin: 'far', why: 'Polar bears live in the cold Arctic.' },
      { t: '<span class="pic">🐦</span>Robin', bin: 'near', why: 'Robins come to garden bird feeders.' },
      { t: '<span class="pic">🦒</span>Giraffe', bin: 'far', why: 'Wild giraffes live in dry grassy parts of Africa.' }
    ]
  }));

  SS.add('uk-sq-wild-food', SS.match({
    title: 'Who eats what?', intro: 'Tap an animal, then tap its food.', left: 'Animal', right: 'Food',
    pairs: [
      ['<span class="pic">🐛</span>Caterpillar', '<span class="pic">🍃</span>Leaves', 'Hungry caterpillars munch leaves.'],
      ['<span class="pic">🦔</span>Hedgehog', '<span class="pic">🪲</span>Beetles and worms', 'Hedgehogs eat beetles, worms and slugs.'],
      ['<span class="pic">🐻‍❄️</span>Polar bear', '<span class="pic">🦭</span>Seals', 'Seals are a polar bear\u2019s main food.'],
      ['<span class="pic">🐦</span>Garden bird', '<span class="pic">🌻</span>Seeds', 'Garden birds come to feeders with seeds in them.']
    ]
  }));

  SS.add('uk-sq-wild-home', SS.match({
    title: 'Who lives here?', intro: 'Tap an animal, then tap its home.', left: 'Animal', right: 'Home',
    pairs: [
      ['<span class="pic">🐦</span>Bird', '<span class="pic">🌳</span>Nest in a tree', 'Lots of birds nest in trees.'],
      ['<span class="pic">🪲</span>Beetle', '<span class="pic">🪵</span>Under a log', 'Beetles and woodlice hide under logs and sticks.'],
      ['<span class="pic">🐞</span>Ladybird', '<span class="pic">🍂</span>Dry leaves', 'Ladybirds hide in dry leaves and straw.'],
      ['<span class="pic">🐝</span>Solitary bee', '<span class="pic">🎋</span>Hollow stems', 'Some bees make homes in hollow stems and canes.']
    ]
  }));

  SS.add('uk-sq-wild-help', SS.quiz({
    title: 'Helping wildlife', intro: 'What is the kind, safe thing to do?',
    qs: [
      { q: '<span class="pic">🪵</span>You lift a log to look for bugs', a: ['Put it back gently', 'Leave it turned over'], why: 'The log is their home. Put it back how you found it.' },
      { q: '<span class="pic">🐦</span>Where do you hang a bird feeder?', a: ['Up high, away from cats', 'On the ground'], why: 'Up high keeps birds safe from cats.' },
      { q: '<span class="pic">🧤</span>Picking up litter', a: ['Wear gloves', 'Use bare hands'], why: 'Gloves keep your hands safe.' },
      { q: '<span class="pic">💔</span>You see broken glass', a: ['Tell a grown-up', 'Pick it up'], why: 'Glass is sharp. A grown-up deals with it.' },
      { q: '<span class="pic">🧼</span>After a bug hunt', a: ['Wash your hands', 'Eat a snack straight away'], why: 'Wash your hands before you eat.' }
    ]
  }));
})();
