/* Activities for the UK Explorers Global Issues guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-gi-film', SS.sequence({
    title: 'Run a film night', intro: 'Put the steps in order.',
    steps: [
      { t: 'Pick the issue and a film or speaker', why: 'Choose something that sparks talk.' },
      { t: 'Check the age rating and screening permission', why: 'Not every film can be shown in public.' },
      { t: 'Book a venue and invite people', why: 'Your Scout hut may be fine.' },
      { t: 'Show the film and lead a short discussion', why: 'Questions get people talking.' },
      { t: 'Ask everyone to take one small action', why: 'That’s the Mobilise part.' }
    ]
  }));
  SS.add('uk-ex-gi-int', SS.quiz({
    title: 'Good interviewing', intro: 'Get the most from your interview.',
    qs: [
      { q: 'Which is an open question?', a: ['"How has climate change affected your town?"', '"Is it hot there?"', '"Do you like it?"'], why: 'Open questions get fuller answers.' },
      { q: 'Before recording, you should...', a: ['Ask permission', 'Record secretly', 'Post it straight away'], why: 'Always get consent.' }
    ]
  }));
})();
