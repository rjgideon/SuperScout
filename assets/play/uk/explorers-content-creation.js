/* Activities for the UK Explorers Content Creation guide. Badge options from the official Explorers badge page on scouts.org.uk; facts from the sources the guide lists. */
(function () {
  "use strict";
  SS.add('uk-ex-cc-access', SS.match({
    title: 'Make it accessible', intro: 'Match each need to the fix.',
    left: 'Who', right: 'Fix',
    pairs: [
      ['Someone using a screen reader', 'Alt text on images', 'The screen reader reads the description aloud.'],
      ['A deaf viewer', 'Captions on videos', 'Captions show the words spoken.'],
      ['Someone who can’t tell red from green', 'Labels as well as colours', 'Don’t rely on colour alone.']
    ]
  }));
  SS.add('uk-ex-cc-ethic', SS.sort({
    title: 'Ethical or not?', intro: 'Sort each choice.',
    bins: [{ id: 'ok', label: 'Ethical' }, { id: 'no', label: 'Not ethical' }],
    cards: [
      { t: 'Asking before filming someone', bin: 'ok', why: 'Consent first.' },
      { t: 'Editing a clip so someone seems to say the opposite', bin: 'no', why: 'That misleads your audience.' },
      { t: 'Saying when a post is paid for', bin: 'ok', why: 'Be clear about adverts.' },
      { t: 'Posting a younger Scout’s full name and school', bin: 'no', why: 'That puts them at risk.' }
    ]
  }));
})();
