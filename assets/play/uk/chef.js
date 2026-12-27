/* Activities for the UK Chef guide. Temperatures and times from GOV.UK (chill, freeze and defrost; heatwave advice),
   cooking rules from NHS inform, recycling tips from Recycle Now, dates and portions from Which?. */
(function () {
  "use strict";
  SS.add('uk-chf-menu', SS.quiz({
    title: 'Menu planning check', intro: 'You\u2019re planning a weekend menu for five Scouts. Pick the best answer.', take: 6,
    qs: [
      { q: 'What do you do before choosing a single meal?', a: ['Ask everyone about allergies, intolerances and religious, cultural, ethical and medical food needs', 'Pick your favourite meals', 'Find the cheapest supermarket'], why: 'Everyone has to be able to eat safely. Ask first, then plan.' },
      { q: 'One Scout has a sesame allergy. You\u2019re serving a stir-fry. What\u2019s safest?', a: ['Leave sesame out of the whole meal and check every label', 'Make it with sesame and pick it off their plate', 'Give them plain rice'], why: 'A tiny amount can cause a reaction, so removing it from a plate isn\u2019t enough. Everyone gets a proper meal.' },
      { q: 'A packet says \u201cmay contain nuts\u201d. What does that mean?', a: ['There\u2019s a known risk the food came into contact with nuts', 'It definitely has nuts in it', 'Nothing, it\u2019s just a legal phrase'], why: 'Precautionary labels warn of cross-contamination. For a nut allergy, leave it out.' },
      { q: 'Roughly how much dried rice feeds four adults?', a: ['About one standard mug', 'One cup each', 'A whole kilogram bag'], why: 'Which? gives a standard mug of dried rice for about four adults. Work out portions to avoid waste.' },
      { q: 'You need half an onion on Friday. How do you avoid wasting the other half?', a: ['Plan another meal that uses it, like Saturday\u2019s wraps', 'Throw it away', 'Buy a smaller onion next year'], why: 'Sharing ingredients across meals is one of the easiest ways to cut waste.' },
      { q: 'Saturday lunch is halfway up a hill. Which suits?', a: ['Wraps, fruit and flapjack that need no cooking', 'A roast with gravy', 'Ice cream'], why: 'Match each meal to where you\u2019ll be.' },
      { q: 'What\u2019s a good plan for Sunday lunch?', a: ['A meal that uses up what\u2019s left, like soup or fried rice', 'A brand new shop', 'Skip it'], why: 'A planned leftovers meal means less goes in the bin on the way home.' }
    ]
  }));

  SS.add('uk-chf-shop', SS.sequence({
    title: 'The big shop', intro: 'Your patrol is buying food for the weekend. Put the trip in a sensible order.',
    steps: [
      { t: 'Write the shopping list from your menu and quantities', why: 'Buy only what you need.' },
      { t: 'Pack cool bags and frozen ice packs to take with you', why: 'Get them ready before you leave.' },
      { t: 'Pick up dry food and tins first', why: 'They don\u2019t mind waiting in the trolley.' },
      { t: 'Check use-by dates will last until you cook', why: 'Use by is about safety. Food after its use-by date must not be eaten.' },
      { t: 'Pick up chilled and frozen food last', why: 'Less time out of the cold.' },
      { t: 'Pack chilled food straight into the cool bags, raw meat sealed and apart', why: 'Keep it cold and stop raw meat dripping on other food.' },
      { t: 'Travel straight back, with the bags in the shade', why: 'In a car, the boot is shadier than the seats.' },
      { t: 'Put chilled and frozen food away first when you arrive', why: 'Then unpack the rest.' }
    ]
  }));

  SS.add('uk-chf-store', SS.sort({
    title: 'Where does it go?', intro: 'You\u2019re unpacking the shopping in the group\u2019s kitchen. Pick the best place for each item.', take: 10,
    bins: [{ id: 'fridge', label: 'Fridge', hint: '0 to 5\u00b0C' }, { id: 'freezer', label: 'Freezer', hint: 'About -18\u00b0C' }, { id: 'cup', label: 'Cupboard', hint: 'Dry and sealed' }],
    cards: [
      { t: 'Raw chicken for tonight, in a sealed box', bin: 'fridge', why: 'Sealed, on the bottom shelf, so it can\u2019t drip on anything else.' },
      { t: 'Milk and cheese', bin: 'fridge', why: 'Chilled foods belong between 0 and 5\u00b0C.' },
      { t: 'Sausages for next Saturday', bin: 'freezer', why: 'Freeze what you won\u2019t use soon. Thaw it in the fridge and use it within 24 hours.' },
      { t: 'Leftover chilli you won\u2019t finish within 48 hours', bin: 'freezer', why: 'Leftovers last about 48 hours in the fridge. Freeze them if you won\u2019t manage that.' },
      { t: 'Last night\u2019s pasta bake, cooled, to eat tomorrow', bin: 'fridge', why: 'Cool it and get it in the fridge within one to two hours.' },
      { t: 'Dried pasta and rice', bin: 'cup', why: 'Dry food keeps in a sealed container in a cool, dry cupboard.' },
      { t: 'Tins of tomatoes', bin: 'cup', why: 'Unopened tins keep in the cupboard. Once opened, move the food to a covered dish in the fridge.' },
      { t: 'A bag of frozen peas', bin: 'freezer', why: 'Keep frozen food frozen until you use it.' },
      { t: 'Ham for sandwiches', bin: 'fridge', why: 'Ready-to-eat chilled food stays cold, above any raw meat.' },
      { t: 'Flour and sugar', bin: 'cup', why: 'Sealed, so insects and damp can\u2019t get in.' }
    ]
  }));

  SS.add('uk-chf-cook', SS.story({
    title: 'Two courses, one hour', intro: 'You\u2019re cooking chicken curry and a fruit crumble for your patrol. Your choices decide how it goes.',
    meters: [{ id: 'safe', label: 'Food safety', start: 60 }, { id: 'time', label: 'On time', start: 60 }],
    nodes: {
      start: { head: '5:00 pm', text: 'Dinner is at 6:00. The chicken is in the fridge, the crumble isn\u2019t started, and your hands smell of the bus. What first?', choices: [
        { t: 'Tie back hair, wash hands with soap and write a quick timeline', to: 'chop', ok: true, fb: 'Clean hands, and you know the crumble goes in first because it takes longest.', set: { safe: 15, time: 15 } },
        { t: 'Grab the chicken and start chopping', to: 'chop', ok: false, fb: 'Hands first, always. And without a plan, the pudding ends up late.', set: { safe: -20, time: -10 } }] },
      chop: { head: '5:10 pm', text: 'The crumble is in the oven. Now the chicken needs chopping, and so does the cucumber for a side salad. There\u2019s one board.', choices: [
        { t: 'Chop the salad first, then the chicken, then wash the board in hot soapy water', to: 'wash', ok: true, fb: 'Ready-to-eat food first, raw meat last, then a proper wash.', set: { safe: 20 } },
        { t: 'Chicken first, then wipe the board with a tea towel and do the salad', to: 'wash', ok: false, fb: 'A wipe won\u2019t remove bacteria from raw chicken, and the salad won\u2019t be cooked. Use separate boards or wash well between.', set: { safe: -30 } }] },
      wash: { head: '5:15 pm', text: 'A patrol member says you should rinse the chicken under the tap to \u201cclean it\u201d.', choices: [
        { t: 'Don\u2019t. Cooking kills the bacteria and rinsing splashes them round the kitchen', to: 'cook', ok: true, fb: 'Exactly what NHS inform says: never wash raw chicken.', set: { safe: 15 } },
        { t: 'Rinse it well to be safe', to: 'cook', ok: false, fb: 'Splashes spread bacteria onto the sink, worktop and you.', set: { safe: -20 } }] },
      cook: { head: '5:50 pm', text: 'The curry smells done. How do you know the chicken is?', choices: [
        { t: 'Cut the biggest piece: steaming hot, no pink, clear juices', to: 'serve', ok: true, fb: 'That\u2019s the check. NHS inform gives 75\u00b0C in the middle.', set: { safe: 15, time: 5 } },
        { t: 'It\u2019s been 20 minutes, so it must be fine', to: 'serve', ok: false, fb: 'Times vary with the heat and the size of the pieces. Check the biggest piece.', set: { safe: -25 } }] },
      serve: { head: '6:00 pm', text: 'Dinner is served. There\u2019s a lot of curry left in the pot.', choices: [
        { t: 'Serve smaller portions with seconds, then cool the rest and fridge it within two hours', to: 'win', ok: true, fb: 'Leftovers in the pot can be saved for tomorrow\u2019s lunch. Leftovers on plates can\u2019t.', set: { safe: 10, time: 10 } },
        { t: 'Leave the pot on the side overnight and eat it for breakfast', to: 'oops', ok: false, fb: 'Warm food left out sits in the danger zone between 8 and 63\u00b0C all night.', set: { safe: -30 } }] },
      win: { end: true, win: true, headline: 'Dinner on time, and nobody ill.', text: 'Two courses, clean hands, safe chicken and a leftovers lunch sorted. That\u2019s the Chef badge in one evening.' },
      oops: { end: true, headline: 'Tummy trouble risk.', text: 'Most of the meal went well, but food left out overnight is how bugs get their chance. Cool it, cover it and fridge it within two hours. Try again.' }
    }
  }));

  SS.add('uk-chf-clear', SS.sequence({
    title: 'Clear-up order', intro: 'Dinner\u2019s over. Put the clear-up in a sensible order.',
    steps: [
      { t: 'Cool and cover the leftover food in the pot, then fridge it', why: 'Within one to two hours of cooking.' },
      { t: 'Scrape plates into the food waste or compost', why: 'Food on plates doesn\u2019t go back in the pot.' },
      { t: 'Fill the bowl with hot, soapy water', why: 'Hot water lifts grease.' },
      { t: 'Wash glasses and cutlery first, then plates', why: 'Cleanest things first, while the water is clean.' },
      { t: 'Wash the greasy pans last, then change the water if it\u2019s dirty', why: 'Grease ruins the water for everything after.' },
      { t: 'Rinse and leave everything to drain dry on a rack', why: 'A shared tea towel can spread germs.' },
      { t: 'Wipe down the worktops and the cooker', why: 'Leave the kitchen ready for the next people.' },
      { t: 'Rinse tins and jars for recycling, and tie the rubbish bag shut', why: 'Food left in packaging spoils recycling, and open bags attract rats and foxes.' }
    ]
  }));
})();
