/* Activities for the UK Explorers Money Skills guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-mon-goal', SS.quiz({
    title: 'Saving for a goal', intro: 'Do the maths.',
    qs: [
      { q: 'A £240 festival ticket in 12 weeks. How much a week?', a: ['£20', '£12', '£24'], why: '240 divided by 12 is 20.' },
      { q: 'Prices rise over time. What’s that called?', a: ['Inflation', 'Interest', 'Dividend'], why: 'Inflation means money buys a bit less each year.' },
      { q: 'An offer says "double your money in a week, tell nobody". What is it?', a: ['Almost certainly a scam', 'A good investment', 'A bank savings account'], why: 'Pressure, secrecy and big promises are scam warning signs.' }
    ]
  }));
  SS.add('uk-ex-mon-scam', SS.sort({
    title: 'Scam or safe?', intro: 'Sort each message.',
    bins: [{ id: 'scam', label: 'Warning signs' }, { id: 'ok', label: 'Looks normal' }],
    cards: [
      { t: '"Act now or lose your account forever!"', bin: 'scam', why: 'Pressure to act fast is a classic sign.' },
      { t: '"You’ve won a prize, just pay a small fee to claim it"', bin: 'scam', why: 'Real prizes don’t ask for fees.' },
      { t: 'Your bank’s app shows a new statement is ready', bin: 'ok', why: 'Normal, inside the real app.' },
      { t: '"Keep this between us, don’t tell your parents"', bin: 'scam', why: 'Secrecy is a warning sign.' }
    ]
  }));
})();
