/* Activities for the UK Craft guide. Project ideas from the Craft badge page on scouts.org.uk; design stages from the
   Design Council's Double Diamond; cutting rules from the Scouts knife safety tips. */
(function () {
  "use strict";
  SS.add('uk-cr-pick', SS.match({
    title: 'Which craft makes it?', intro: 'Match each project to a craft from the official list that could make it.', left: 'Project', right: 'Craft', take: 5,
    pairs: [
      ['A fruit bowl', 'Woodturning or pottery', 'Both make containers.'],
      ['A friendship bracelet or belt', 'Macramé or beadwork', 'Knotting and threading make belts, bags and wall hangings.'],
      ['A colourful T-shirt', 'Tie-dye or fabric paints', 'Both decorate clothing.'],
      ['A framed picture of a castle', 'Mosaic or lino printing', 'Both make pictures.'],
      ['A name plate burned into wood', 'Pyrography', 'Drawing with a hot point on wood. An adult stays with you.'],
      ['A birthday centrepiece', 'Cake decorating', 'Decorating a cake for a special occasion is on the list.'],
      ['A small stool', 'Furniture making', 'A small item of furniture counts.']
    ]
  }));

  SS.add('uk-cr-design', SS.sequence({
    title: 'From idea to object', intro: 'You\u2019re designing a bag for carrying your camp kit. Put the design steps in order.',
    steps: [
      { t: 'Look at lots of bags and ask what yours needs to do', why: 'Discover: find out what the problem really is.' },
      { t: 'Write it in one sentence: a strong bag for camp kit that rolls up small', why: 'Define: a clear target.' },
      { t: 'Sketch three different designs and try colours', why: 'Develop: lots of possible answers.' },
      { t: 'Talk the plan through with your leader', why: 'The badge asks you to discuss it with a leader before you start.' },
      { t: 'Sew a small sample of the seam first', why: 'Deliver: test the tricky part small and fix what doesn\u2019t work.' },
      { t: 'Make the bag, improving as you go', why: 'Around six hours of making.' },
      { t: 'Show it to your leader and explain your design', why: 'What you made, what was your own idea, what you learned.' }
    ]
  }));

  SS.add('uk-cr-safe', SS.sort({
    title: 'Safe making', intro: 'It\u2019s a craft session at the meeting place. Safe, or stop and change it?', take: 8,
    bins: [{ id: 'ok', label: 'Safe' }, { id: 'stop', label: 'Stop and change it' }],
    cards: [
      { t: 'Cutting leather with the blade moving away from you', bin: 'ok', why: 'Always cut away from yourself and others.' },
      { t: 'Holding the wood just in front of the blade to steady it', bin: 'stop', why: 'Never put your holding hand in the path of the blade.' },
      { t: 'Passing a craft knife with its cover on', bin: 'ok', why: 'Pass a blade sheathed or closed.' },
      { t: 'Leaving an open blade on the table for the next person', bin: 'stop', why: 'Put blades away as soon as you\u2019ve finished.' },
      { t: 'Using a pyrography pen with an adult beside you', bin: 'ok', why: 'Hot tools need an adult with you the whole time.' },
      { t: 'Melting candle wax while nobody is watching the pan', bin: 'stop', why: 'Hot crafts need someone with them all the time.' },
      { t: 'Varnishing by an open window, as the tin says', bin: 'ok', why: 'Read the label, and use fresh air if it says so.' },
      { t: 'Cutting on a cluttered table, elbow to elbow with friends', bin: 'stop', why: 'Cut in a clear space with room around you.' }
    ]
  }));

  SS.add('uk-cr-steps', SS.quiz({
    title: 'Six hours, well spent', intro: 'Choose the best answer for your project.', take: 5,
    qs: [
      { q: 'Your first idea is a full-size patchwork quilt. What\u2019s the problem?', a: ['It\u2019s likely to take far more than about six hours', 'Quilting isn\u2019t allowed', 'Quilts aren\u2019t useful'], why: 'Pick something you can finish. A cushion cover or a small wall quilt might fit.' },
      { q: 'You\u2019re following a knitting pattern. Can it still have your own design?', a: ['Yes: choose your own colours, stripes or a motif', 'No, patterns never count', 'Only if you change every stitch'], why: 'The official page says you may follow a pattern for clothing or soft furnishings, and asks for your own ideas wherever possible.' },
      { q: 'When should you talk to your leader?', a: ['Before you start, with your plan', 'Only when it\u2019s finished', 'Never, it\u2019s your project'], why: 'The badge asks you to discuss the project with a leader beforehand.' },
      { q: 'Halfway through, a cut goes wrong. What\u2019s best?', a: ['Fix it or work round it, and note what you\u2019d do differently', 'Give up the badge', 'Hide it'], why: 'Mistakes are part of making.' },
      { q: 'Why take photos at each stage?', a: ['They help you remember and show your leader how you made it', 'Photos are required by law', 'To post online straight away'], why: 'A record of the process is useful when you explain it.' }
    ]
  }));
})();
