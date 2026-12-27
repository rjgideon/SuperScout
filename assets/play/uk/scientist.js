/* Activities for the UK Scientist guide. Fire triangle from the Scouts "Fuel, air, ignition" activity and the Scout Adventures
   fire lighting guide; experiment science from the Scouts "top 8 science experiments" article and the potato battery activity. */
(function () {
  "use strict";
  SS.add('uk-sc-fair', SS.sort({
    title: 'Change it, measure it, or keep it the same?', intro: 'Your question: does a steeper ramp make a toy car roll further? Sort each thing into the right kind of variable.', take: 9,
    bins: [{ id: 'ind', label: 'What I change', hint: 'Only one thing' }, { id: 'dep', label: 'What I measure', hint: 'The result' }, { id: 'ctl', label: 'Keep the same', hint: 'So the test is fair' }],
    cards: [
      { t: 'The height of the ramp', bin: 'ind', why: 'That\u2019s your question, so it\u2019s the one thing you change.' },
      { t: 'How far the car rolls after the ramp', bin: 'dep', why: 'That\u2019s the result you measure with a tape.' },
      { t: 'Which toy car you use', bin: 'ctl', why: 'A heavier or bouncier car would change the result. Use the same one every time.' },
      { t: 'The floor surface', bin: 'ctl', why: 'Carpet slows a car more than a wooden floor.' },
      { t: 'Where on the ramp you let go', bin: 'ctl', why: 'Start from the same line each time.' },
      { t: 'Whether you push the car or just let go', bin: 'ctl', why: 'A push adds speed you didn\u2019t measure. Just let go.' },
      { t: 'The length of the ramp', bin: 'ctl', why: 'Changing it as well as the height would make two changes at once.' },
      { t: 'The time the car takes to stop', bin: 'dep', why: 'You could measure this too. It\u2019s another result, not something you set.' },
      { t: 'The number of books under the ramp', bin: 'ind', why: 'That\u2019s how you change the height.' }
    ]
  }));

  SS.add('uk-sc-science', SS.match({
    title: 'Science behind the Scouting', intro: 'Match what you see at camp or on the water to the science that explains it.', left: 'What you see', right: 'The science', take: 6,
    pairs: [
      ['A fire dies when you throw a heap of logs on it', 'The logs cut off oxygen and soak up heat', 'A fire needs heat, oxygen and fuel. Take away one and it goes out.'],
      ['Matchstick-thick twigs catch before thick logs', 'Small pieces catch from a small flame', 'Build small to big, adding fuel once the fire is established.'],
      ['A steel ship floats', 'It pushes aside its own weight of water', 'Archimedes: the upward push equals the weight of water moved aside.'],
      ['A compass points north', 'The needle is a magnet lining up with the Earth\u2019s field', 'Its north end points roughly north.'],
      ['A compass goes wrong next to electrical kit', 'Another magnetic field pulls the needle', 'Keep it away from electrical equipment when you take a bearing.'],
      ['A potato lights an LED', 'A reaction between two different metals pushes electrons', 'Zinc and copper with the potato\u2019s acid make a battery.']
    ]
  }));

  SS.add('uk-sc-predict', SS.quiz({
    title: 'Predict it', intro: 'Before every experiment, a scientist predicts. Pick what you think happens, then read why.', take: 6,
    qs: [
      { q: 'You write with lemon juice, let it dry and warm the paper on a radiator. What happens?', a: ['The writing turns brown and appears', 'Nothing, it\u2019s gone for good', 'The paper turns blue'], why: 'Heat breaks down carbon compounds in the juice, and they turn brown.' },
      { q: 'You mix bicarbonate of soda with lemon juice. Where do the bubbles come from?', a: ['A reaction that makes carbon dioxide gas', 'Air trapped in the powder', 'The juice boiling'], why: 'Bicarbonate is an alkali and lemon juice is an acid. They react and give off carbon dioxide.' },
      { q: 'Raisins go into a glass of lemonade. What do they do?', a: ['Bob up and down', 'Sink and stay there', 'Dissolve'], why: 'Bubbles cling to them and lift them, then pop at the surface and they sink again.' },
      { q: 'You rub a balloon on a woolly jumper and hold it near a thin stream of tap water.', a: ['The water bends towards the balloon', 'The water bends away', 'Nothing happens'], why: 'Rubbing moves electrons, so the balloon is charged and attracts the water.' },
      { q: 'You tap jars with different amounts of water. Which gives the highest note?', a: ['The empty jar', 'The fullest jar', 'They all sound the same'], why: 'More water lowers the pitch, so the empty jar is highest.' },
      { q: 'One potato battery doesn\u2019t light the bulb. What could you change?', a: ['Join more potatoes in a chain', 'Use two copper coins and no nail', 'Cook the potato first'], why: 'A battery needs two different metals. Several potatoes joined together give more push.' }
    ]
  }));

  SS.add('uk-sc-steps', SS.sequence({
    title: 'Run a fair test', intro: 'You want to know whether a lid makes a pan of water boil sooner. Put the steps in order.',
    steps: [
      { t: 'Ask the question: does a lid make water boil sooner?', why: 'A question you can test.' },
      { t: 'Write your prediction and the reason for it', why: 'Before you start, so you can\u2019t change it later.' },
      { t: 'Show an adult your plan, including how you\u2019ll stay safe with the hob', why: 'Every plan is checked first. Hot water and hobs need an adult.' },
      { t: 'Decide what stays the same: same pan, same amount of cold water, same hob setting', why: 'Only the lid changes.' },
      { t: 'Time it with the lid on, then off, three times each', why: 'Repeats show whether the result is real or luck.' },
      { t: 'Put the times in a table and work out the average', why: 'Now you can compare fairly.' },
      { t: 'Explain what happened and whether your prediction was right', why: 'The science, in your own words.' }
    ]
  }));
})();
