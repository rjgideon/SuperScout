/* Activities for the UK Explorers Communication guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-com-foot', SS.sort({
    title: 'Footprint check', intro: 'Sort each action.',
    bins: [{ id: 'safer', label: 'Makes you safer' }, { id: 'risk', label: 'Adds risk' }],
    cards: [
      { t: 'Setting your profile to private', bin: 'safer', why: 'Only people you choose see your posts.' },
      { t: 'Posting your school name and daily route', bin: 'risk', why: 'This helps strangers find you.' },
      { t: 'Turning off location tags on photos', bin: 'safer', why: 'Stops your location being shared.' },
      { t: 'Using the same password everywhere', bin: 'risk', why: 'One leak opens everything.' },
      { t: 'Deleting old posts you’re not happy with', bin: 'safer', why: 'Your footprint reflects who you are now.' }
    ]
  }));
  SS.add('uk-ex-com-mh', SS.quiz({
    title: 'Opening up', intro: 'Helping people talk.',
    qs: [
      { q: 'A friend says they’re "fine" but seems low. Good first step?', a: ['Ask again, gently, and listen', 'Leave them to it', 'Tell everyone'], why: 'Asking twice shows you mean it.' },
      { q: 'What’s Childline’s number?', a: ['0800 1111', '111', '101'], why: 'Free and confidential.' }
    ]
  }));
})();
