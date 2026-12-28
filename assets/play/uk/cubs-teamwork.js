/* Activities for the Cubs Teamwork challenge award (UK, ages 8 to 10 and a half). Picture first; ideas for being a team player. */
(function () {
  "use strict";
  SS.add('uk-cb-twork-player', SS.quiz({
    title: 'Good team player?', intro: 'Pick what a good team player would do.',
    qs: [
      { q: '<span class="pic">💡</span>Someone has a different idea from you.', a: ['Listen, then share yours', 'Ignore them'], why: 'Listening helps the team find the best idea.' },
      { q: '<span class="pic">⚽</span>Your team loses a game.', a: ['Say well done to the other team', 'Sulk'], why: 'Being kind when you lose is part of teamwork.' },
      { q: '<span class="pic">🪢</span>A Cub on your team is stuck.', a: ['Offer to help', 'Laugh'], why: 'Helping each other gets the job done.' },
      { q: '<span class="pic">🔄</span>Everyone wants the same job.', a: ['Take turns', 'Grab it first'], why: 'Taking turns is fair.' }
    ]
  }));

  SS.add('uk-cb-twork-roles', SS.match({
    title: 'Teams and roles', intro: 'Tap a team, then tap a role in that team.', left: 'Team', right: 'Role',
    pairs: [
      ['<span class="pic">⚽</span>Football team', 'Goalkeeper', 'The goalkeeper guards the goal.'],
      ['<span class="pic">🍳</span>Restaurant kitchen', 'Head chef', 'The head chef runs the kitchen.'],
      ['<span class="pic">🚒</span>Fire crew', 'Firefighter', 'Firefighters work together at a fire.'],
      ['<span class="pic">🥁</span>Band', 'Drummer', 'The drummer keeps the beat.'],
      ['<span class="pic">🏕️</span>Cub Six', 'Sixer', 'The Sixer leads the Six.']
    ]
  }));

  SS.add('uk-cb-twork-forum', SS.sequence({
    title: 'A Pack forum', intro: 'Put the steps of having your say in order.',
    steps: [
      { t: '🤔 Think of an idea before you start', why: 'Then you\u2019re ready when it\u2019s your turn.' },
      { t: '👂 Listen to other Cubs', why: 'Their ideas might help yours.' },
      { t: '🗣️ Share your idea when it\u2019s your turn', why: 'Speak clearly so everyone hears.' },
      { t: '🗳️ Help the Pack decide', why: 'Everyone gets a say.' },
      { t: '🙌 Help make it happen', why: 'A good idea needs people to do it.' }
    ]
  }));
})();
