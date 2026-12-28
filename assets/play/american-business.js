(function () {
  'use strict';
  var h = SS.h;

  SS.add('ab-permission', SS.sort({
    title: 'Who says yes?', intro: 'You run a small shop. For each idea, decide: are you free to do it, does the <strong>owner</strong> have to give you a license, or does the <strong>government</strong>?',
    bins: [{ id: 'free', label: 'I\u2019m free to do it', hint: 'No permission needed' }, { id: 'owner', label: 'Ask the owner', hint: 'Someone owns it' }, { id: 'gov', label: 'Ask the government', hint: 'License or permit' }],
    take: 10,
    cards: [
      { t: 'Print a pro football team\u2019s logo on T-shirts and sell them', bin: 'owner', why: 'The team or league owns the logo as a trademark. You need a license from them, and they usually charge a royalty on each shirt.' },
      { t: 'Put a famous movie studio\u2019s cartoon character on birthday mugs', bin: 'owner', why: 'The studio owns the character. Buying the mugs, or drawing the character yourself, doesn\u2019t give you the right to sell it.' },
      { t: 'Sell T-shirts with a design you drew of your own made-up dragon', bin: 'free', why: 'You created it, so you own it. Now other people would need a license from you!' },
      { t: 'Choose to charge $6 instead of $5 for a car wash', bin: 'free', why: 'In a free enterprise system you set your own prices.' },
      { t: 'Open a hot dog cart downtown', bin: 'gov', why: 'Selling food to the public nearly always takes a health permit and a local license. That protects customers.' },
      { t: 'Play a hit song in the video ad for your shop', bin: 'owner', why: 'The songwriter and record company own rights in the song. You need their license to use it in an ad.' },
      { t: 'Drive the delivery van', bin: 'gov', why: 'A driver\u2019s license is the state\u2019s permission to drive, and the state can take it away.' },
      { t: 'Decide to close on Sundays', bin: 'free', why: 'Your business, your hours.' },
      { t: 'Copy a photo from someone\u2019s website for your flyer', bin: 'owner', why: 'Photos are protected by copyright even with no notice on them. Ask the photographer, or take your own.' },
      { t: 'Rewire customers\u2019 houses for money', bin: 'gov', why: 'Most states license electricians, because bad wiring can start fires.' },
      { t: 'Start a lawn-mowing business with your own mower', bin: 'free', why: 'You are free to start it. Some towns ask for a simple business license too, so check yours.' },
      { t: 'Install one copy of paid design software on ten shop computers', bin: 'owner', why: 'You bought a license to use the software, not the software itself. The license says how many computers it covers.' },
      { t: 'Put your troop\u2019s official Scouting emblem on hats and sell them online', bin: 'owner', why: 'Scouting America owns its emblems. Products with them need its permission, even for a good cause.' }
    ],
    note: 'Real cases can be more complicated. Teachers, news and parody sometimes have limited rights to use a work, and rules differ from state to state.'
  }));

  SS.add('ab-areas', SS.sort({
    title: 'Which area is it?', intro: 'A pizza shop has a busy week. Send each job to the right one of the five areas.', take: 10,
    bins: [{ id: 'acc', label: 'Accounting' }, { id: 'fin', label: 'Finance' }, { id: 'eco', label: 'Economics' }, { id: 'mkt', label: 'Marketing' }, { id: 'mgt', label: 'Management' }],
    cards: [
      { t: 'Record every sale and bill from last week', bin: 'acc', why: 'Accounting keeps the records and looks back at what happened.' },
      { t: 'Figure out the taxes owed', bin: 'acc', why: 'Taxes are worked out from the accounting records.' },
      { t: 'Decide whether to borrow $20,000 for a second oven', bin: 'fin', why: 'Finance is about getting money and deciding how to use it.' },
      { t: 'Compare a loan with bringing in a partner', bin: 'fin', why: 'Both are ways to raise capital, so this is finance.' },
      { t: 'Watch whether the price of cheese is rising nationwide', bin: 'eco', why: 'Economics looks at conditions all around the business.' },
      { t: 'Study how a factory closing would change spending in town', bin: 'eco', why: 'That is the local economy at work.' },
      { t: 'Offer half-price slices on Tuesdays and advertise it', bin: 'mkt', why: 'Marketing finds customers and gives them a reason to come in.' },
      { t: 'Survey customers about new toppings', bin: 'mkt', why: 'Marketing starts with knowing what customers want.' },
      { t: 'Make the work schedule and train a new cook', bin: 'mgt', why: 'Management organizes people and work.' },
      { t: 'Settle an argument between two drivers', bin: 'mgt', why: 'Leading people and solving problems is management.' }
    ]
  }));

  SS.add('ab-insurance', SS.match({
    title: 'Cover the disaster', intro: 'Something went wrong at each business. Which insurance would help?', left: 'What happened', right: 'Insurance',
    pairs: [
      ['A customer slips on your wet floor and sues', 'General liability', 'Liability covers harm to other people.'],
      ['A storm rips off the shop roof', 'Property', 'Property insurance covers buildings, equipment and stock.'],
      ['A worker is hurt lifting a crate', 'Workers\u2019 compensation', 'It pays medical bills and part of lost wages. Most states require it.'],
      ['The delivery van hits a mailbox', 'Commercial auto', 'A family car policy usually doesn\u2019t cover business driving.'],
      ['Hackers lock your customer files', 'Cyber liability', 'It helps pay to recover data and tell customers.'],
      ['A fire closes you for two months', 'Business interruption', 'It replaces income while you can\u2019t open.'],
      ['A toy you made breaks and cuts a child', 'Product liability', 'It covers harm caused by something you made or sold.'],
      ['Your tax advice cost a client money', 'Professional liability', 'Also called errors and omissions insurance.']
    ]
  }));

  SS.add('ab-ethics', SS.story({
    title: 'The bike shop dilemma', intro: 'You\u2019re a new part-time worker. Your choices change how much people trust the shop, and you.',
    meters: [{ id: 'trust', label: 'Trust', start: 60 }, { id: 'money', label: 'Shop money', start: 60 }],
    nodes: {
      start: { head: 'Saturday, 10 AM', text: 'You\u2019re handed a used chain in new packaging. \u201cSell it as new,\u201d your manager says. \u201cNobody can tell.\u201d A customer walks up. What do you do?', choices: [
        { t: 'Sell it as new. The manager is in charge.', to: 'found', ok: false, fb: 'You just helped tell a lie. Being told to do it doesn\u2019t make it honest.', set: { trust: -30, money: 8 } },
        { t: 'Tell the customer it\u2019s used, and offer it at a lower price.', to: 'thanks', ok: true, fb: 'Honest, and the customer still gets a deal. Trustworthy and Brave.', set: { trust: 20, money: -2 } },
        { t: 'Loudly announce that the shop cheats people.', to: 'thanks', ok: false, fb: 'You\u2019re right about the problem, but talk to the manager privately first. Courteous counts, even when you disagree.', set: { trust: -8, money: -15 } }] },
      found: { head: 'An hour later', text: 'The customer is back. The chain snapped, and they noticed the worn links. They ask you straight out: \u201cWas this used?\u201d', choices: [
        { t: '\u201cYes. I\u2019m sorry. Here\u2019s your money back, and a new chain.\u201d', to: 'thanks', ok: true, fb: 'Owning a mistake costs money today and earns back trust.', set: { trust: 30, money: -10 } },
        { t: '\u201cNo, it was new.\u201d', to: 'bad', ok: false, fb: 'Now it\u2019s two lies.', set: { trust: -40, money: -5 } }] },
      thanks: { head: 'Closing time', text: 'Your manager is annoyed. \u201cUsed parts sold as new would save us $200 a month.\u201d What do you say?', choices: [
        { t: 'Ask to talk privately, explain why it\u2019s wrong, and suggest a clearly marked used-parts bin.', to: 'win', ok: true, fb: 'You spoke up respectfully and brought a solution that still earns money.', set: { trust: 20, money: 15 } },
        { t: 'Say nothing and hope it stops.', to: 'bad', ok: false, fb: 'Staying quiet lets it go on. If the manager won\u2019t change, take it to the owner.', set: { trust: -25 } }] },
      win: { end: true, win: true, headline: 'The shop kept its customers.', text: 'The used-parts bin sells out every week, and customers tell their friends the shop is honest. Ethics cost a little today and paid off for years.' },
      bad: { end: true, headline: 'Word got around.', text: 'A review calls the shop dishonest, and sales drop. Businesses lose trust quickly and win it back slowly. Try again and see what courage changes.' }
    }
  }));

  // ---- Snack stand: price, stock and advertise for five days, then read your own income statement ----
  // the lemonade stand's money rules, shared by the game and its self-check
  var STAND = { COST: 0.4, RENT: 5, demand: function (t, p, a) { return (18 + (t - 58) * 1.7) * SS.clamp(1.55 - 0.42 * p, 0.03, 1.4) * (a === 10 ? 1.3 : a === 5 ? 1.2 : 1); } };
  SS.add('ab-stand', SS.custom({
    title: 'Run the lemonade stand', kind: 'Business simulation', intro: 'You have five days and $40 to start. Read the forecast, set your price, decide how many cups to make and choose whether to advertise. Unsold lemonade gets poured out.',
    mount: function (body, api) {
      var COST = STAND.COST, RENT = STAND.RENT, demand = STAND.demand, day = 0, cash = 40, T = { rev: 0, sup: 0, ad: 0, rent: 0 }, bestTotal = 0, log = [];
      var sky = [['Cool and cloudy', 64], ['Warm', 76], ['Hot and sunny', 88], ['Scorcher', 95], ['Rain likely', 60]];
      var week = SS.shuffle(sky), price = 1.5, cups = 40, ad = 0;
      week.forEach(function (w) { var b = -99; [0, 5, 10].forEach(function (a) { for (var p = 0.5; p <= 4; p += 0.25) { var d = demand(w[1], p, a); b = Math.max(b, d * (p - COST) - a - RENT); } }); bestTotal += b; });
      var stage = h('div'); body.appendChild(stage);
      function money(n) { return (n < 0 ? '\u2212$' : '$') + Math.abs(n).toFixed(2); }
      function table() {
        var net = T.rev - T.sup - T.ad - T.rent;
        return h('div.table-box', h('table', h('tbody',
          h('tr', h('th', 'Your income statement'), h('th', day + (day === 1 ? ' day' : ' days'))),
          h('tr', h('td', 'Revenue (sales)'), h('td', money(T.rev))), h('tr', h('td', 'Supplies'), h('td', money(-T.sup))),
          h('tr', h('td', 'Stand rental'), h('td', money(-T.rent))), h('tr', h('td', 'Advertising'), h('td', money(-T.ad))),
          h('tr', h('td', h('strong', 'Net income (profit)')), h('td', h('strong', money(net)))))));
      }
      function show() {
        SS.clear(stage);
        var w = week[day], bill = h('p', { 'aria-live': 'polite' });
        function upd() { var c = cups * COST + ad + RENT; bill.innerHTML = 'Today will cost <strong>' + money(c) + '</strong> before you sell a cup. You have <strong>' + money(cash) + '</strong>.'; go.disabled = c > cash; if (c > cash) bill.innerHTML += ' That\u2019s more cash than you have. Make fewer cups.'; }
        var go = SS.btn('Open the stand', sell);
        stage.appendChild(h('p.pl-nodeh', 'Day ' + (day + 1) + ' of 5: ' + w[0] + ', ' + w[1] + '\u00b0F'));
        stage.appendChild(SS.slider('Price per cup', 0.5, 4, 0.25, price, function (v) { return '$' + v.toFixed(2); }, function (v) { price = v; }));
        stage.appendChild(SS.slider('Cups to make (40\u00a2 each)', 0, 100, 5, cups, String, function (v) { cups = v; upd(); }));
        stage.appendChild(SS.slider('Advertising', 0, 10, 5, ad, function (v) { return v === 0 ? 'None' : '$' + v + (v === 5 ? ' (signs)' : ' (signs and flyers)'); }, function (v) { ad = v; upd(); }));
        stage.appendChild(bill); stage.appendChild(h('p.pl-actions', go)); upd();
      }
      function sell() {
        var w = week[day], want = Math.round(demand(w[1], price, ad) * (0.92 + Math.random() * 0.16)), sold = Math.min(want, cups), r = sold * price, c = cups * COST;
        cash += r - c - ad - RENT; T.rev += r; T.sup += c; T.ad += ad; T.rent += RENT; day++;
        SS.clear(stage);
        var tip = sold < want ? 'You ran out! ' + (want - sold) + ' more people wanted a cup.' : cups - sold > 12 ? 'You poured out ' + (cups - sold) + ' cups. That is money down the drain.' : 'You matched supply to demand nicely.';
        if (price >= 3) tip += ' A price that high sent people away.'; if (price <= 0.75) tip += ' At that price you barely cover your costs.';
        stage.appendChild(h('p.pl-nodeh', 'Day ' + day + ' results'));
        stage.appendChild(h('div.pl-stat', h('div', h('span', 'Sold'), h('b', sold + ' of ' + cups)), h('div', h('span', 'Today\u2019s profit'), h('b', money(r - c - ad - RENT))), h('div', h('span', 'Cash in the box'), h('b', money(cash)))));
        stage.appendChild(h('p', { role: 'status' }, tip)); stage.appendChild(table());
        if (cash < RENT + COST * 5 && day < 5) { end('Out of cash! Even a stand with good ideas closes if it can\u2019t pay today\u2019s bills. That\u2019s why leaders watch cash flow.'); return; }
        if (day < 5) { var n = SS.btn('Next day', show); stage.appendChild(h('p.pl-actions', n)); n.focus({ preventScroll: true }); } else end();
      }
      function end(msg) {
        var net = T.rev - T.sup - T.ad - T.rent, m = T.rev ? Math.round(net / T.rev * 100) : 0;
        api.finish(Math.max(0, Math.round(net / bestTotal * 115)), 100, h('div', h('p', 'Your profit margin was ' + m + '%: you kept ' + m + ' cents of every sales dollar.'), h('p', 'On these five days, near-perfect choices would have earned about ' + money(bestTotal) + '.')), msg || (net > 0 ? 'You made ' + money(net) + ' in five days.' : 'You lost ' + money(-net) + '. Every business owner learns this way.'), true);
      }
      show();
    },
    /* Plays the five days through the sliders and buttons: first with the starting choices (one star),
       then with the best plan a careful Scout could work out from each forecast (three stars). */
    selftest: function (host, assert) {
      function q(s) { return [].slice.call(host.querySelectorAll(s)); }
      function btn(re) { return q('button').filter(function (b) { return re.test(b.textContent) && !b.disabled; })[0]; }
      function lit() { return (host.querySelector('.pl-endstars').innerHTML.match(/#F2B632/g) || []).length; }
      function set(i, v) { var inp = q('input[type=range]')[i]; inp.value = v; inp.dispatchEvent(new Event('input')); }
      function plan(t, cash) {
        var best = -1e9, pick = null;
        [0, 5, 10].forEach(function (a) { for (var p = 0.5; p <= 4; p += 0.25) for (var c = 0; c <= 100; c += 5) {
          if (c * STAND.COST + a + STAND.RENT > cash) continue;
          var ev = 0; for (var k = 0; k < 9; k++) ev += Math.min(Math.round(STAND.demand(t, p, a) * (0.92 + k / 8 * 0.16)), c) * p;
          ev = ev / 9 - c * STAND.COST - a - STAND.RENT; if (ev > best) { best = ev; pick = [p, c, a]; } } });
        return pick;
      }
      for (var d = 0; d < 5 && !host.querySelector('.pl-end'); d++) { btn(/^Open the stand/).click(); var n = btn(/^Next day/); if (n) n.click(); }
      assert(host.querySelector('.pl-end') && lit() === 1, 'starting choices every day should end with one star');
      btn(/^Play again/).click();
      for (d = 0; d < 5 && !host.querySelector('.pl-end'); d++) {
        var t = +host.querySelector('.pl-nodeh').textContent.match(/(\d+)\u00b0F/)[1];
        var cash = +host.querySelector('.pl-body p[aria-live] strong:last-child').textContent.replace(/[^0-9.]/g, '');
        var p = plan(t, cash); set(0, p[0]); set(1, p[1]); set(2, p[2]);
        btn(/^Open the stand/).click(); n = btn(/^Next day/); if (n) n.click();
      }
      assert(host.querySelector('.pl-end') && lit() === 3, 'a careful plan should earn three stars');
    }
  }));
})();
