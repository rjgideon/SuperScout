/* Activities for the UK Master at Arms guide. Safety rules and etiquette only, never technique. Who leads each activity
   from the Scouts fencing and archery activity pages, the Scouts archery guidance and the Scouts air rifle, shooting qualifications and shooting FAQ pages; range rules
   from Archery GB's rules of shooting; air weapon safety from the GOV.UK air weapons safety guide; fencing kit and rules
   from British Fencing's safety guidelines and equipment-by-activity page. */
(function () {
  "use strict";
  SS.add('uk-maa-who', SS.match({
    title: 'Who\u2019s in charge?', intro: 'Match each activity to the kind of person the Scouts guidance says runs it.', left: 'Activity', right: 'In charge', take: 4,
    pairs: [
      ['Fencing', 'A British Fencing Assistant Coach or above', 'That\u2019s the qualification the Scouts fencing page lists.'],
      ['Archery run by Scouts', 'A leader with a Scout archery permit', 'A permit holder can take up to six archers to the shooting line.'],
      ['Archery at an outside centre', 'An Archery GB Instructor, or an Adventure Mark centre', 'And the provider needs public liability insurance.'],
      ['Air rifle shooting', 'A qualified Range Conducting Officer, such as an NSRA YPS Tutor', 'The YPS Tutor for air rifle is on the Scouts list of qualifications for running target shooting.']
    ]
  }));

  SS.add('uk-maa-arch', SS.sort({
    title: 'On the archery range', intro: 'Is each of these following the range rules, or breaking them?', take: 9,
    bins: [{ id: 'ok', label: 'Following the rules', hint: 'Good' }, { id: 'no', label: 'Breaking them', hint: 'Stop' }],
    cards: [
      { t: 'Waiting with your bow behind the waiting line until it\u2019s your turn', bin: 'ok', why: 'Only those whose turn it is stand on the shooting line.' },
      { t: 'Drawing your bow back in the waiting area to practise', bin: 'no', why: 'Nobody draws a bow, with or without an arrow, except at the shooting line.' },
      { t: 'Checking the range is clear in front of and behind the targets before shooting', bin: 'ok', why: 'Archery GB says only shoot once the field is clear.' },
      { t: 'Hearing \u201cFast!\u201d and stopping at once, arrows back in the quiver', bin: 'ok', why: '\u201cFast!\u201d is the emergency call. Everyone stops.' },
      { t: 'Shooting your last arrow after someone shouts \u201cFast!\u201d', bin: 'no', why: 'Stop immediately. Shooting starts again only when the person in charge says so.' },
      { t: 'Walking forward to collect before the signal, because you\u2019ve finished', bin: 'no', why: 'Wait for the signal, even if you\u2019ve shot all your arrows.' },
      { t: 'Shouting \u201cFast!\u201d when a dog runs onto the field', bin: 'ok', why: 'Anyone who sees danger calls it.' },
      { t: 'Wearing a baggy hoodie with toggles that could catch the string', bin: 'no', why: 'Wear clothes that won\u2019t get in the way of the string.' },
      { t: 'Shooting at a target shaped like an animal', bin: 'no', why: 'Not allowed in any Scout activity.' },
      { t: 'Wearing the arm guard your leader gives you', bin: 'ok', why: 'It keeps clothes away from the string and protects your arm.' }
    ]
  }));

  SS.add('uk-maa-air', SS.quiz({
    title: 'Air rifle safety', intro: 'Safety rules from the GOV.UK air weapons guide and the Scouts shooting pages. No technique, just the rules.', take: 6,
    qs: [
      { q: 'How should you treat an air weapon, even one you were told is empty?', a: ['As though it were loaded', 'As a toy', 'As safe if the safety catch is on'], why: 'Always treat it as loaded.' },
      { q: 'Where should it ever be pointed?', a: ['Only in a safe direction, never at a person', 'Wherever is comfortable', 'At a friend, if it\u2019s not loaded'], why: 'Never at another person, loaded or not.' },
      { q: 'Can you rely on the safety catch?', a: ['No, safety catches can fail', 'Yes, always', 'Only on new rifles'], why: 'The GOV.UK guide says never rely on a safety catch.' },
      { q: 'The GOV.UK guide says under 18s may shoot air weapons when supervised by...', a: ['Someone aged 21 or over', 'Any older Scout', 'Nobody, if they\u2019re careful'], why: 'Or as a member of an approved target shooting club.' },
      { q: 'Which targets are allowed in Scout shooting?', a: ['Proper target faces, never shapes of people or animals', 'Any shape you like', 'Pictures of animals'], why: 'Targets representing people or animals are banned in Scouts.' },
      { q: 'What does your parent or carer need to do before you shoot with Scouts?', a: ['Give permission, after getting details of the activity', 'Nothing', 'Come and shoot too'], why: 'Scouts needs written parental or carer permission for all members under 18.' },
      { q: 'The Range Conducting Officer gives an instruction. What do you do?', a: ['Follow it straight away', 'Finish your shot first', 'Ask a friend if they heard it too'], why: 'The person in charge of the range keeps everyone safe.' }
    ]
  }));

  SS.add('uk-maa-fence', SS.sort({
    title: 'Fencing: safe or stop?', intro: 'British Fencing\u2019s safety guidelines cover these. Is each one safe, or a reason to stop?', take: 9,
    bins: [{ id: 'ok', label: 'Safe', hint: 'Carry on' }, { id: 'stop', label: 'Stop', hint: 'Not safe' }],
    cards: [
      { t: 'Putting your mask on before picking up your weapon', bin: 'ok', why: 'Mask first, then weapon.' },
      { t: 'Your opponent\u2019s mask falls off mid-bout', bin: 'stop', why: 'Stop fencing immediately if a mask falls off.' },
      { t: 'A blade snaps during a bout', bin: 'stop', why: 'British Fencing says almost all serious fencing injuries are caused by a broken blade. Stop at once.' },
      { t: 'Carrying your weapon by the pommel, point to the floor', bin: 'ok', why: 'That\u2019s how to carry it when you\u2019re not fencing.' },
      { t: 'Sparring in shorts because it\u2019s hot', bin: 'stop', why: 'British Fencing says it\u2019s never acceptable to spar in shorts.' },
      { t: 'The coach checks everyone\u2019s mask before saying \u201cfence\u201d', bin: 'ok', why: 'Coaches must check masks before fencing begins.' },
      { t: 'Fencing a friend while the coach is out of the room', bin: 'stop', why: 'Beginner sessions are always under active coach supervision.' },
      { t: 'Using a blade that has a kink in it', bin: 'stop', why: 'Never use a kinked blade, or fence someone who is.' },
      { t: 'Saluting your opponent before the bout', bin: 'ok', why: 'The salute is part of fencing etiquette.' },
      { t: 'The button falls off the end of your foil', bin: 'stop', why: 'Stop if a point or button comes off.' }
    ]
  }));
})();
