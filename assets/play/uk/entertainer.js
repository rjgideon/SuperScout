/* Activities for the UK Entertainer guide. Theatre roles from The Theatres Trust, performance approval from
   the Scouts staged performances activity. */
(function () {
  "use strict";
  SS.add('uk-ent-jobs', SS.match({
    title: 'Who does what?', intro: 'Match each show job to what that person does.', left: 'Job', right: 'Does', take: 6,
    pairs: [
      ['Producer', 'Keeps the whole show on track: plan, money and people', 'In a theatre the producer finds the funding and hires the team.'],
      ['Director', 'Decides how the show looks and sounds, and guides the cast', 'Shapes the show\u2019s vision.'],
      ['Stage manager', 'Runs backstage: props, scene changes and safety', 'Oversees the cast and crew in rehearsals and shows.'],
      ['Front of house', 'Welcomes and seats the audience and knows the exits', 'The house manager looks after audience safety.'],
      ['Publicity manager', 'Makes posters and gets the word out', 'No audience, no show.'],
      ['Lights and sound', 'Plans and runs the cues', 'Operators run the technical cues during the show.']
    ]
  }));

  SS.add('uk-ent-runorder', SS.sequence({
    title: 'From idea to curtain call', intro: 'Put the making of your show in order.',
    steps: [
      { t: 'Agree the idea, format and running time as a group', why: 'Everyone needs to know what you\u2019re making.' },
      { t: 'Write the script or running order', why: 'Original words, written down.' },
      { t: 'Share out the jobs: cast, stage manager, front of house, publicity', why: 'Everyone has a job.' },
      { t: 'Get your leader\u2019s approval and book the date and audience', why: 'Public performances need your Lead Volunteer\u2019s approval.' },
      { t: 'Rehearse scene by scene, then full runs', why: 'Build it up, then put it together.' },
      { t: 'Hold a dress rehearsal with props, costume, lights and sound', why: 'Find the problems before the audience does.' },
      { t: 'Perform, then talk about what went well', why: 'Review for next time.' }
    ]
  }));

  SS.add('uk-ent-night', SS.story({
    title: 'Show night', intro: 'Your patrol is performing a sketch show at the parents\u2019 evening.',
    meters: [{ id: 'show', label: 'The show', start: 50 }, { id: 'safe', label: 'Safety', start: 60 }],
    nodes: {
      start: { head: '6:30 pm', text: 'The audience arrives at 7. Backstage is full of bags and a cable crosses the floor.', choices: [
        { t: 'The stage manager clears the bags and tapes down the cable', to: 'nerves', ok: true, fb: 'A clear backstage is a safe backstage.', set: { safe: 20 } },
        { t: 'Leave it, everyone knows it\u2019s there', to: 'nerves', ok: false, fb: 'In the dark, between scenes, someone will trip.', set: { safe: -25 } }] },
      nerves: { head: '6:55 pm', text: 'Jordan has the first line and says they feel sick with nerves.', choices: [
        { t: 'Breathe slowly together and run the first line once quietly', to: 'oops1', ok: true, fb: 'Calm breathing and knowing your first line both help.', set: { show: 15 } },
        { t: 'Tell them everyone is watching, so don\u2019t mess up', to: 'oops1', ok: false, fb: 'That makes nerves worse. Be encouraging.', set: { show: -15 } }] },
      oops1: { head: '7:10 pm', text: 'Mid-sketch, a prop falls over and someone forgets a line.', choices: [
        { t: 'Keep going, pick up the prop as if it\u2019s part of it, and a friend gives the line', to: 'end', ok: true, fb: 'Audiences often don\u2019t notice. Keep the show moving.', set: { show: 15 } },
        { t: 'Stop and start the sketch again from the top', to: 'end', ok: false, fb: 'Stopping makes the mistake the main event. Carry on.', set: { show: -15 } }] },
      end: { head: '7:30 pm', text: 'Applause! What now?', choices: [
        { t: 'Bow together, then talk as a group about what went well and what to change', to: 'win', ok: true, fb: 'A review makes the next show better.', set: { show: 10 } },
        { t: 'Blame the person who forgot their line', to: 'oops', ok: false, fb: 'It\u2019s a group show. Everyone wins or learns together.', set: { show: -20 } }] },
      win: { end: true, win: true, headline: 'Standing ovation.', text: 'Safe backstage, calm nerves, a recovery nobody noticed and a good review afterwards.' },
      oops: { end: true, headline: 'Great show, sour ending.', text: 'The show went well. Be kind afterwards too. Try again.' }
    }
  }));
})();
