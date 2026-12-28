/* Activities for the Cubs Personal Safety guide (UK, ages 8 to 10½). Railway facts from Network Rail, water code from RoSPA, strangers from NHS Just One Norfolk, SMART rules from Childnet. */
(function () {
  "use strict";
  SS.add('uk-cb-psafe-places', SS.quiz({
    title: 'Dangerous places', intro: 'What makes each place dangerous? Pick the true answer.',
    qs: [
      { q: '<span class="pic">🚆</span>Overhead railway lines', a: ['They carry 25,000 volts', 'About the same as a plug socket at home'], why: 'That is about 100 times the power in a home. Never go on the tracks.' },
      { q: '<span class="pic">⚡</span>Someone stuck to a live rail', a: ['Call 999. Don\u2019t pull them off', 'Pull them off fast'], why: 'You could be electrocuted too.' },
      { q: '<span class="pic">🌊</span>A lake on a hot day', a: ['It can be very cold and deeper than it looks', 'It\u2019s warm, so it\u2019s safe'], why: 'Cold water and hidden depths are real dangers.' },
      { q: '<span class="pic">🏗️</span>A building site', a: ['Machines, holes and falling things', 'A fun place to explore'], why: 'Building sites are for workers only.' }
    ]
  }));

  SS.add('uk-cb-psafe-water', SS.sequence({
    title: 'The Water Safety Code', intro: 'Put the steps of the code in order.',
    steps: [
      { t: '🛑 Stop and think: spot the dangers', why: 'Cold, deep water, steep banks and rubbish.' },
      { t: '👫 Stay together', why: 'Never go near water alone.' },
      { t: '🛟 If you fall in, float', why: 'Float on your back until you can breathe calmly.' },
      { t: '📞 Call 999 in an emergency', why: 'Call for help straight away. 112 works too.' }
    ]
  }));

  SS.add('uk-cb-psafe-story', SS.story({
    title: 'After school', intro: 'You\u2019re walking home from the park with your friend. Your choices decide how this ends.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }],
    nodes: {
      start: { head: 'Before you go', text: 'Your friend wants to go to the park after school. What do you do first?', choices: [
        { t: 'Tell my grown-up where we\u2019re going, who with, and when I\u2019ll be back', to: 'car', ok: true, fb: 'Now someone knows where you are.', set: { safe: 15 } },
        { t: 'Just go. We won\u2019t be long', to: 'car', ok: false, fb: 'Always tell a grown-up where, who with and when.', set: { safe: -20 } }] },
      car: { head: 'A car stops', text: 'On the way home, a car pulls up. Someone you don\u2019t know says, \u201cYour family asked me to pick you up. Hop in.\u201d', choices: [
        { t: 'Say no, step away, and go to the shop nearby to ask for help', to: 'shop', ok: true, fb: 'Never go off with someone you weren\u2019t expecting.', set: { safe: 20 } },
        { t: 'Get in. They know my family', to: 'lose', ok: false, fb: 'Anyone can say that. Don\u2019t go with anyone you weren\u2019t expecting.', set: { safe: -50 } }] },
      shop: { head: 'In the shop', text: 'You\u2019re safe in the shop. What now?', choices: [
        { t: 'Ask the shop worker to help me call my grown-up', to: 'tell', ok: true, fb: 'Shop staff are safer strangers who can help.', set: { safe: 15 } },
        { t: 'Keep it secret so nobody worries', to: 'tell', ok: false, fb: 'Always tell. Even if someone said to keep it secret.', set: { safe: -20 } }] },
      tell: { head: 'At home', text: 'Your grown-up hears what happened. Do you know their mobile number by heart?', choices: [
        { t: 'Yes, I learned it', to: 'win', ok: true, fb: 'Knowing a number by heart means you can always get help.', set: { safe: 10 } },
        { t: 'No, it\u2019s only in my bag', to: 'win', ok: false, fb: 'Learn your address and a grown-up\u2019s number by heart.', set: { safe: -5 } }] },
      win: { end: true, win: true, headline: 'Home safe.', text: 'You told your grown-up your plan, said no to the stranger, went to a safe place, and told. That\u2019s yell, run and tell in action.' },
      lose: { end: true, headline: 'Stop. Never get in.', text: 'Never go off with anyone you weren\u2019t expecting, whatever they say. Step back, go somewhere safe, and tell a trusted adult. Try again.' }
    }
  }));

  SS.add('uk-cb-psafe-smart', SS.match({
    title: 'Be SMART online', intro: 'Tap a letter, then tap the rule it stands for.', left: 'Letter', right: 'Rule',
    pairs: [
      ['<span class="pic">🔒</span>S: Safe', 'Keep private details to yourself', 'Your address, school and phone number stay private.'],
      ['<span class="pic">🚫</span>M: Meet', 'Never meet someone you only know online', 'People online may not be who they say.'],
      ['<span class="pic">📎</span>A: Accept', 'Think before opening files or friend requests', 'Files can hold viruses or upsetting things.'],
      ['<span class="pic">🤔</span>R: Reliable', 'Not everything online is true', 'Check if what you read is reliable.'],
      ['<span class="pic">🗣️</span>T: Tell', 'Tell a trusted adult if something upsets you', 'Things like cyberbullying are always worth telling about.']
    ]
  }));
})();
