/* Activities for the UK Money Skills guide. Payday loan caps from MoneyHelper; FSCS limit (GBP 120,000 since 1 December 2025)
   from the Bank of England; crypto facts from the Bank of England; scam signs from MoneyHelper; reporting from GOV.UK and
   Report Fraud; fake review ban from GOV.UK (6 April 2025). */
(function () {
  "use strict";
  SS.add('uk-ms-online', SS.quiz({
    title: 'Money online', intro: 'Pick the best answer.', take: 6,
    qs: [
      { q: 'A message from \u201cyour bank\u201d asks for your PIN to fix a problem. What do you do?', a: ['Don\u2019t reply. Banks never ask for your PIN. Tell a trusted adult', 'Send it. It\u2019s the bank', 'Send only half of it'], why: 'Banks never ask for your PIN or online banking password.' },
      { q: 'What does the Bank of England say about cryptoassets?', a: ['Their value can swing wildly and could even fall to zero', 'They\u2019re as steady as the pound', 'The government will refund any you lose'], why: 'There\u2019s no central bank or government to step in if something goes wrong.' },
      { q: 'Your game sells 1,000 gems for \u00a37.99. What are the gems really?', a: ['Real money, turned into game money', 'Free bonus points', 'Nothing. They don\u2019t count'], why: 'Game currencies make spending feel less real. Work out the price in pounds.' },
      { q: 'What\u2019s the catch with loot boxes?', a: ['You pay without knowing what you\u2019ll get, and rare items are very unlikely', 'You always get the best item', 'They\u2019re always free'], why: 'Experts compare them to gambling.' },
      { q: 'A sensible way to control spending in games?', a: ['Agree a limit with a parent or carer and use gift cards', 'Save a card to the console so it\u2019s quicker', 'Share your password with a friend to buy for you'], why: 'Limits and gift cards stop small spends adding up without anyone noticing.' },
      { q: 'Who can open a children\u2019s current account?', a: ['Under-18s, often with a parent or carer\u2019s permission, and with no overdraft', 'Only adults', 'Anyone, with an overdraft of \u00a31,000'], why: 'MoneyHelper describes it as a current account for under-18s with no overdraft.' }
    ]
  }));

  SS.add('uk-ms-budget', SS.sort({
    title: 'Need or want?', intro: 'You\u2019re planning a month\u2019s budget for a 13-year-old. Sort each spend. Some could be argued either way: talk about those.', take: 8,
    bins: [{ id: 'need', label: 'Need', hint: 'You must pay for it' }, { id: 'want', label: 'Want', hint: 'Nice to have' }],
    cards: [
      { t: 'Bus fare to school when you can\u2019t walk it', bin: 'need', why: 'You have to get there.' },
      { t: 'Your share of the Troop camp fee', bin: 'need', why: 'If you\u2019ve agreed to go, it has to be paid. If cost is a worry, talk to your leader.' },
      { t: 'A new school shoe because yours split', bin: 'need', why: 'You need shoes that work.' },
      { t: 'A packed lunch for a hike', bin: 'need', why: 'Food is a need. Which food is a choice.' },
      { t: 'A third hoodie in a new colour', bin: 'want', why: 'Nice, but you already have two.' },
      { t: 'A new skin in your favourite game', bin: 'want', why: 'It doesn\u2019t change how the game plays.' },
      { t: 'Bubble tea after school every day', bin: 'want', why: 'Small spends add up. Five a week soon becomes a big sum.' },
      { t: 'The newest phone when yours works fine', bin: 'want', why: 'Waiting usually costs nothing.' }
    ]
  }));

  SS.add('uk-ms-borrow', SS.match({
    title: 'Saving and borrowing words', intro: 'Match each word to what it means.', left: 'Word', right: 'Meaning', take: 6,
    pairs: [
      ['Debit card', 'Spends your own money, straight from your account', 'It comes with a current account.'],
      ['Credit card', 'Borrows money you pay back later', 'You pay interest if you don\u2019t clear the full balance each month.'],
      ['Interest', 'Extra money paid for saving or charged for borrowing', 'Savers earn it, borrowers pay it.'],
      ['Overdraft', 'Spending more than you have in your account', 'Interest is charged daily. Children\u2019s accounts don\u2019t have one.'],
      ['Payday loan', 'A short-term loan capped at 0.8% interest a day', 'You never pay back more than twice what you borrowed, but it\u2019s still costly.'],
      ['FSCS', 'Protects savings up to \u00a3120,000 if a bank fails', 'The limit is per person, per banking firm.']
    ]
  }));

  SS.add('uk-ms-scam', SS.sort({
    title: 'Scam or safe?', intro: 'Your phone buzzes all day. Which messages look like scams?', take: 8,
    bins: [{ id: 'scam', label: 'Looks like a scam' }, { id: 'ok', label: 'Looks normal' }],
    cards: [
      { t: '\u201cURGENT! Your account will close in 1 hour. Tap here to confirm your PIN.\u201d', bin: 'scam', why: 'Rushing you and asking for your PIN: two warning signs.' },
      { t: '\u201cCongratulations!! You won a free consle, just pay postage\u201d', bin: 'scam', why: 'Out of the blue, too good to be true, and spelling mistakes.' },
      { t: 'A stranger in a game offers free gems if you log in on their website', bin: 'scam', why: 'They want your login. Never sign in through a link from a stranger.' },
      { t: '\u201cInvest \u00a320 in this coin and it\u2019ll be \u00a32,000 next week!\u201d', bin: 'scam', why: 'Nobody can promise that. Crypto values can fall to zero.' },
      { t: 'A text from your leader with the camp kit list you were expecting', bin: 'ok', why: 'Expected, from someone you know, and it doesn\u2019t ask for money or details.' },
      { t: 'Your bank app shows a payment you made yesterday', bin: 'ok', why: 'Checking your own app is a good habit.' },
      { t: 'A shop emails a receipt for something you just bought on its website', bin: 'ok', why: 'Expected and matches what you did. Still, don\u2019t click links you weren\u2019t expecting.' },
      { t: 'A parcel firm texts asking for a \u00a31.45 \u201cre-delivery fee\u201d when you\u2019re not expecting anything', bin: 'scam', why: 'Out of the blue and asking for money: warning signs. Forward scam texts to 7726.' }
    ]
  }));

  SS.add('uk-ms-feel', SS.story({
    title: 'The trainers', intro: 'Everyone in your group chat has the new trainers. You don\u2019t. Your choices change how you feel and what\u2019s left in your savings.',
    meters: [{ id: 'calm', label: 'How you feel', start: 50 }, { id: 'save', label: 'Savings', start: 60 }],
    nodes: {
      start: { head: 'Saturday morning', text: 'A video shows an influencer unboxing the trainers. \u201cOnly 2 hours left at this price!\u201d They cost \u00a385. You have \u00a360 saved for camp. What do you do?', choices: [
        { t: 'Stop and think. Is this an advert? Is the countdown real?', to: 'think', ok: true, fb: 'Good. Ads and countdowns are designed to rush you.', set: { calm: 15 } },
        { t: 'Buy now with a pay-later button on the site', to: 'debt', ok: false, fb: 'That\u2019s borrowing. You\u2019d owe money you don\u2019t have.', set: { calm: -20, save: -10 } }] },
      think: { head: 'An hour later', text: 'You still feel left out. A friend says, \u201cYou\u2019re the only one without them.\u201d', choices: [
        { t: 'Tell a parent, carer or friend you trust how you feel', to: 'talk', ok: true, fb: 'Talking helps. Lots of people worry about money, and it\u2019s nothing to be ashamed of.', set: { calm: 20 } },
        { t: 'Spend your camp money on them', to: 'camp', ok: false, fb: 'Then camp isn\u2019t paid for. Needs before wants.', set: { save: -60, calm: -10 } }] },
      debt: { head: 'Next week', text: 'A message says your first payment is due. You\u2019ve no money to pay it. What now?', choices: [
        { t: 'Tell a parent or carer straight away', to: 'talk', ok: true, fb: 'Brave and sensible. Problems shrink when they\u2019re shared early.', set: { calm: 15 } },
        { t: 'Ignore it', to: 'camp', ok: false, fb: 'Missed payments add charges.', set: { calm: -15, save: -20 } }] },
      camp: { head: 'Camp week', text: 'Camp money is short. Your leader quietly asks if everything is OK.', choices: [
        { t: 'Be honest and talk it through', to: 'talk', ok: true, fb: 'Leaders would much rather know, and together you can look for a way forward.', set: { calm: 15 } }] },
      talk: { head: 'Talking it through', text: 'You talk it over. What\u2019s your plan?', choices: [
        { t: 'Save a bit each week and decide in a month if you still want them', to: 'win', ok: true, fb: 'Waiting often shows whether you really want something.', set: { calm: 15, save: 10 } },
        { t: 'Keep scrolling the influencer\u2019s videos for ideas', to: 'talk2', ok: false, fb: 'More ads, more pressure. Follow accounts that make you feel good.', set: { calm: -10 } }] },
      talk2: { head: 'Later', text: 'The videos are making you feel worse.', choices: [
        { t: 'Mute them and plan a free day out with friends', to: 'win', ok: true, fb: 'Not everything on social media is real, and fun doesn\u2019t have to cost money.', set: { calm: 20 } }] },
      win: { end: true, win: true, headline: 'Calm, and still saving.', text: 'A month later you\u2019ve decided you don\u2019t want them that much. Your camp money is safe and you feel in control. Your worth isn\u2019t measured by what you own.' }
    }
  }));
})();
