/* Activities for the UK Explorers Camper guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-camp-stove', SS.quiz({
    title: 'Stove sense', intro: 'Questions on cooking with camping stoves safely.',
    qs: [
      { q: 'Where should you use a camping stove?', a: ['Outside, on a flat stable base, away from tents', 'In the tent porch if it’s raining', 'Inside the tent with the door open'], why: 'Never inside a tent or porch. Carbon monoxide can build up even with the door open.' },
      { q: 'Why is carbon monoxide so dangerous?', a: ['You can’t see, smell or taste it', 'It smells strongly of gas', 'It only affects people with asthma'], why: 'Carbon monoxide gives no warning, which is why stoves stay outside.' },
      { q: 'When do you change a gas canister?', a: ['When the stove is off and cool, away from flames', 'While it’s still lit, to save time', 'Near the campfire so you can see'], why: 'Changing a canister near a flame can ignite leaking gas.' },
      { q: 'A pan is on the stove and the stove wobbles. What do you do?', a: ['Turn it off and move it to firm, flat ground', 'Hold the pan steady while it cooks', 'Carry on, it’ll be fine'], why: 'A tipping pan of boiling water is a common cause of scalds at camp.' }
    ]
  }));
  SS.add('uk-ex-camp-plan', SS.sequence({
    title: 'Run your own camp', intro: 'Put the steps of planning a Unit camp in a sensible order.',
    steps: [
      { t: 'Agree the date, site and who’s coming', why: 'Everything else depends on these.' },
      { t: 'Plan the activities and the menu', why: 'Now you know what the camp will involve.' },
      { t: 'Work out the budget per person', why: 'The menu and activities drive the cost.' },
      { t: 'Write the risk assessments', why: 'Think through the site, the activities and the cooking.' },
      { t: 'Get it approved by your leader', why: 'No camp runs without approval.' },
      { t: 'Run the camp, then review it together', why: 'Looking back makes the next one better.' }
    ]
  }));
})();
