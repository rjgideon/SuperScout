/* Activities for the UK Lifesaver guide. Land-based rescue only. Shout, reach, throw from Cheshire Fire and Rescue and the
   RLSS UK water safety code; throw bag technique from the RNLI; ice advice from RLSS UK and the Scottish Fire and Rescue Service. */
(function () {
  "use strict";
  SS.add('uk-ls-order', SS.sequence({
    title: 'Safest first', intro: 'Someone has fallen into a canal and is struggling a couple of metres out. Put the rescue methods in the order you\u2019d try them, safest first.',
    steps: [
      { t: 'Call 999 (or get someone to) and ask for the fire service', why: 'Help needs to be on the way before anything else.' },
      { t: 'Shout: tell them to float on their back like a starfish and stay calm', why: 'Floating buys time, and you\u2019re completely safe on the bank.' },
      { t: 'Reach: lie down and hold out a pole, branch or jacket', why: 'Lying down means they can\u2019t pull you in. Let go if you start to slide.' },
      { t: 'Throw a buoyant aid: a lifebuoy, ball or bottle', why: 'Something that floats helps them stay up while help comes.' },
      { t: 'Throw a rope or throw line so it lands across them', why: 'Then pull them in while staying low and well back from the edge.' },
      { t: 'Wade: only with training, in shallow water, as a last resort', why: 'Now you\u2019re in the water too. Water safety groups say don\u2019t go in at all.' }
    ]
  }));

  SS.add('uk-ls-kit', SS.sort({
    title: 'Reach it or throw it?', intro: 'You\u2019re on a riverbank. Sort what you could use into the right method, and spot what you should never use.', take: 10,
    bins: [{ id: 'reach', label: 'Reach with it', hint: 'Long, and you keep hold' }, { id: 'throw', label: 'Throw it', hint: 'It floats' }, { id: 'no', label: 'Don\u2019t use', hint: 'Unsafe' }],
    cards: [
      { t: 'A long fallen branch', bin: 'reach', why: 'Lie down and hold it out. Let go if you start to slide.' },
      { t: 'A canoe paddle', bin: 'reach', why: 'Long and rigid, perfect for reaching.' },
      { t: 'A rolled-up jacket, held by one sleeve', bin: 'reach', why: 'Good for short reaches from the bank.' },
      { t: 'A lifebuoy from the post by the river', bin: 'throw', why: 'That\u2019s what it\u2019s there for. Report it if it\u2019s missing.' },
      { t: 'An empty plastic bottle with the lid on', bin: 'throw', why: 'It floats and helps keep their head up.' },
      { t: 'A football', bin: 'throw', why: 'It floats, and it\u2019s easy to throw accurately.' },
      { t: 'A throw bag with a floating line', bin: 'throw', why: 'Hold the end, aim across their body and pull them in.' },
      { t: 'A rope tied round your waist so you can swim out', bin: 'no', why: 'Never go in after them. You could be pulled under too.' },
      { t: 'Your own body: jumping in to grab them', bin: 'no', why: 'One person in the water is easier to rescue than two.' },
      { t: 'A heavy rock to throw near them as a marker', bin: 'no', why: 'It could hit and injure them, and it doesn\u2019t float.' }
    ]
  }));

  SS.add('uk-ls-ice', SS.quiz({
    title: 'Through the ice', intro: 'A cold January afternoon. A teenager has fallen through the ice on a park lake, a few metres from the bank.', take: 6,
    qs: [
      { q: 'What do you do first?', a: ['Shout for help and call 999', 'Walk out carefully to them', 'Run home to get an adult'], why: 'Never go on the ice. Get help coming straight away.' },
      { q: 'They\u2019re close enough to reach with a branch. How do you reach?', a: ['Lie down on the bank and hold it out', 'Stand at the edge of the ice and lean over', 'Kneel on the ice'], why: 'Lying down on the bank keeps you from being pulled onto the ice.' },
      { q: 'They\u2019re too far to reach. What could you do?', a: ['Slide something that floats across the ice to them', 'Throw stones to break a path', 'Walk out on your hands and knees'], why: 'A bottle or ball gives them something to hold.' },
      { q: 'What should they do to get out?', a: ['Spread their arms on the ice, kick to slide onto it, then lie flat and pull towards the bank', 'Stand up and climb out', 'Swim under the ice to the bank'], why: 'Spreading their weight stops the ice breaking again.' },
      { q: 'They\u2019re out, soaked and shivering. What now?', a: ['Get them under cover, keep them warm with blankets and wait for the ambulance', 'Rub their arms hard to warm them', 'A hot bath as soon as they get home'], why: 'Warm them gently. No rubbing, hot water bottles or hot baths.' },
      { q: 'They say they feel fine now. Do they still need hospital?', a: ['Yes, they should be checked straight away', 'No, they\u2019re fine', 'Only if they cough'], why: 'RLSS UK says anyone pulled from icy water should go to hospital straight away for a check-up.' }
    ]
  }));

  SS.add('uk-ls-dog', SS.story({
    title: 'The dog on the ice', intro: 'You\u2019re walking with your family by a frozen pond. A neighbour\u2019s dog chases a duck onto the ice, and the ice cracks. The dog is in the water.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }],
    nodes: {
      start: { head: 'Splash', text: 'The dog is paddling and yelping. Your cousin starts towards the ice. What do you do?', choices: [
        { t: 'Grab your cousin\u2019s arm and say \u201cNo! The ice won\u2019t hold you\u201d', to: 'call', ok: true, fb: 'Ice that holds a dog is unlikely to hold a person.', set: { safe: 20 } },
        { t: 'Let them go, they\u2019re lighter than you', to: 'call', ok: false, fb: 'Nobody goes onto the ice. Stop them.', set: { safe: -30 } }] },
      call: { head: 'Get help', text: 'Everyone\u2019s on the bank. The owner is panicking. Who do you call?', choices: [
        { t: '999, and ask for the fire service', to: 'wait', ok: true, fb: 'Fire and rescue crews have the right kit. Wait for them.', set: { safe: 15 } },
        { t: 'Nobody, it\u2019s only a dog', to: 'wait', ok: false, fb: 'Call 999. The fire service has the right kit, and calling stops people trying it themselves.', set: { safe: -20 } }] },
      wait: { head: 'Waiting', text: 'The owner says, \u201cI can\u2019t just stand here!\u201d and steps towards the ice.', choices: [
        { t: 'Calmly tell them help is coming and that going out puts two lives at risk', to: 'win', ok: true, fb: 'Keeping people off the ice is the most useful thing you can do.', set: { safe: 20 } },
        { t: 'Go out with them so they\u2019re not alone', to: 'lose', ok: false, fb: 'Now there could be three in the water. Stay on the bank.', set: { safe: -40 } }] },
      win: { end: true, win: true, headline: 'Everyone stayed on the bank.', text: 'The fire crew arrives in minutes and brings the dog out. The owner thanks you for stopping them. Next time, dogs stay on the lead near frozen water.' },
      lose: { end: true, headline: 'Back to the bank.', text: 'The ice creaks under you, and a passer-by shouts you back just in time. Never go onto ice after an animal. Try again.' }
    }
  }));
})();
