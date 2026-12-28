/* Activities for the Beavers Health and Fitness guide (UK, ages 6 to 8). NHS Eatwell Guide, British Heart Foundation pulse advice. */
(function () {
  "use strict";
  SS.add('uk-bv-hf-food', SS.sort({
    title: 'Every day or now and then?', intro: 'Tap where each food goes.',
    bins: [{ id: 'day', label: '🥗 Every day' }, { id: 'treat', label: '🍰 Now and then' }],
    cards: [
      { t: '<span class="pic">🍎</span>Apple', bin: 'day', why: 'Fruit counts towards your 5 a day.' },
      { t: '<span class="pic">🥦</span>Broccoli', bin: 'day', why: 'Vegetables count towards your 5 a day.' },
      { t: '<span class="pic">🍞</span>Wholegrain bread', bin: 'day', why: 'Starchy foods give you energy.' },
      { t: '<span class="pic">🫘</span>Beans', bin: 'day', why: 'Beans are a protein food.' },
      { t: '<span class="pic">💧</span>Water', bin: 'day', why: 'Water is a great drink.' },
      { t: '<span class="pic">🍭</span>Lollipop', bin: 'treat', why: 'Sugary sweets are for now and then.' },
      { t: '<span class="pic">🍩</span>Doughnut', bin: 'treat', why: 'High in fat and sugar. A small treat sometimes.' },
      { t: '<span class="pic">🥔</span>Crisps', bin: 'treat', why: 'Crisps are high in fat and salt.' }
    ]
  }));

  SS.add('uk-bv-hf-pulse', SS.sequence({
    title: 'Feel your heartbeat', intro: 'Put the steps in order.',
    steps: [
      { t: '🪑 Sit still for a moment', why: 'Start calm to feel your resting heartbeat.' },
      { t: '📍 Two fingers on your wrist, below your thumb', why: 'Use your first and middle fingers, not your thumb.' },
      { t: '🔎 Press gently', why: 'Press a bit harder if you can\u2019t feel it.' },
      { t: '⏱️ Count the beats for one minute', why: 'A leader can time the minute for you.' },
      { t: '🏃 Exercise, then count again', why: 'See how much faster it is.' }
    ]
  }));

  SS.add('uk-bv-hf-heart', SS.quiz({
    title: 'Busy heart', intro: 'What happens to your heart?',
    qs: [
      { q: '<span class="pic">🏃</span>After running, your heart beats…', a: ['Faster', 'Slower'], why: 'Exercise makes your heart beat faster.' },
      { q: '<span class="pic">🫀</span>Why does it speed up?', a: ['Muscles need more oxygen', 'It gets bored'], why: 'Your heart sends oxygen-rich blood to your muscles.' },
      { q: '<span class="pic">🌬️</span>When you move a lot, you also…', a: ['Breathe faster and feel warmer', 'Feel colder'], why: 'Active play raises your heart rate and breathing.' },
      { q: '<span class="pic">⏰</span>How long should children be active each day?', a: ['About 60 minutes', 'About 5 minutes'], why: 'The NHS says an average of at least 60 minutes a day.' }
    ]
  }));
})();
