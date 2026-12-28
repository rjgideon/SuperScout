/* Activities for the UK Caver guide. Trip rules from the Scouts caving activity and guidance pages; call-out from the
   British Cave Rescue Council; lights, weather and flooding from the Cave Rescue Organisation's safety advice;
   conservation from the BCA and Natural England minimal impact caving guidelines. */
(function () {
  "use strict";
  SS.add('uk-cv-plan', SS.sequence({
    title: 'Before you go underground', intro: 'Put the steps of a Scout caving trip in order, from planning to the cave entrance.',
    steps: [
      { t: 'A leader with a caving permit (or a qualified provider) plans the trip', why: 'Only a permit holder or a BCA-qualified instructor can lead.' },
      { t: 'Your parent or carer gets an activity information form', why: 'So they know what\u2019s happening and where.' },
      { t: 'The leader checks the weather forecast and ground conditions', why: 'Water in caves can rise very quickly after rain.' },
      { t: 'A route plan and latest return time are left with a responsible person on the surface', why: 'If you\u2019re overdue, they start the call-out.' },
      { t: 'You put on your helmet, light, wellies and caving suit', why: 'A reliable light each, and emergency lights too.' },
      { t: 'Everyone is briefed on the equipment and what to do in an emergency', why: 'The Scouts page says everyone must be briefed first.' },
      { t: 'The group of four to eight goes in together, leader included', why: 'Groups have at least four and no more than eight.' }
    ]
  }));

  SS.add('uk-cv-trip', SS.story({
    title: 'Deep in the cave', intro: 'Your third trip. Your leader is guiding six of you along a stream passage.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'cave', label: 'Cave care', start: 60 }],
    nodes: {
      start: { head: 'The side passage', text: 'You spot a narrow side passage that the group isn\u2019t taking. It looks exciting.', choices: [
        { t: 'Stay with the group and ask your leader about it at the next stop', to: 'formation', ok: true, fb: 'Groups stay together. Your leader decides the route.', set: { safe: 15 } },
        { t: 'Nip in for a quick look on your own', to: 'lost', ok: false, fb: 'Stragglers get lost and stray into fragile areas. Stay with your group.', set: { safe: -30, cave: -10 } }] },
      lost: { head: 'Where is everyone?', text: 'You turn round and can\u2019t see the others\u2019 lights.', choices: [
        { t: 'Stop where you are, shout, and wait for your leader to come back to you', to: 'formation', ok: true, fb: 'Stay put and make noise. Your leader will be counting heads.', set: { safe: 10 } },
        { t: 'Keep going to try to find another way back', to: 'fail', ok: false, fb: 'Wandering further makes you harder to find.', set: { safe: -30 } }] },
      formation: { head: 'Sparkling', text: 'The passage opens out. There are beautiful white formations on the wall, right next to the path.', choices: [
        { t: 'Look, don\u2019t touch, and warn the person behind you', to: 'mud', ok: true, fb: 'Formations are easily damaged by touch. Warning others is part of the code.', set: { cave: 20 } },
        { t: 'Touch one to feel what it\u2019s like', to: 'mud', ok: false, fb: 'Formations are easily damaged just by touching them. Look, don\u2019t touch.', set: { cave: -25 } }] },
      mud: { head: 'Muddy crawl', text: 'A friend picks up a handful of mud and offers to make a mud sculpture.', choices: [
        { t: 'Say no: the code says mud-throwing and modelling are unacceptable', to: 'bat', ok: true, fb: 'Spreading mud damages the cave. Follow the single track.', set: { cave: 20 } },
        { t: 'Join in, it\u2019s only mud', to: 'bat', ok: false, fb: 'The minimal impact guidelines call mud-throwing and modelling unacceptable.', set: { cave: -20 } }] },
      bat: { head: 'A bat!', text: 'A bat is hanging from the ceiling just above you.', choices: [
        { t: 'Turn your light away and move on quietly', to: 'water', ok: true, fb: 'Respect wildlife and avoid shining lights on it. Bats are protected by law.', set: { cave: 15 } },
        { t: 'Shine your light on it for a photo', to: 'water', ok: false, fb: 'Direct light disturbs it, and bats are protected by law.', set: { cave: -20 } }] },
      water: { head: 'Rising water', text: 'The stream sounds louder and the water is creeping up your wellies. Your leader calls everyone together.', choices: [
        { t: 'Gather quickly and follow your leader\u2019s instructions exactly', to: 'win', ok: true, fb: 'Flooding can happen very quickly. Your leader knows the way out.', set: { safe: 20 } },
        { t: 'Hang back to finish your snack', to: 'win', ok: false, fb: 'When the leader calls, move. Water can rise fast.', set: { safe: -20 } }] },
      win: { end: true, win: true, headline: 'Out safe, and the cave\u2019s fine.', text: 'You stayed together, left the formations and mud alone, let the bat be, and moved when your leader called. Write it all in your trip log.' },
      fail: { end: true, headline: 'Lost underground.', text: 'If you lose the group, stop, stay where you are and shout. Moving on makes you harder to find. Try again.' }
    }
  }));

  SS.add('uk-cv-care', SS.sort({
    title: 'Cave with care', intro: 'Does each action follow the minimal impact caving guidelines?', take: 10,
    bins: [{ id: 'yes', label: 'Caving with care', hint: 'Do it' }, { id: 'no', label: 'Damaging', hint: 'Don\u2019t' }],
    cards: [
      { t: 'Walking only on the marked path past a flowstone floor', bin: 'yes', why: 'Stay on marked or obvious paths.' },
      { t: 'Stepping on cracked mud to get a better view', bin: 'no', why: 'Cracked mud is a fragile deposit. Don\u2019t walk on it.' },
      { t: 'Taking your sweet wrappers back out with you', bin: 'yes', why: 'Remove everything you bring in.' },
      { t: 'Snapping off a tiny stalactite as a souvenir', bin: 'no', why: 'Formations are easily damaged and the guidelines protect them.' },
      { t: 'Keeping your tackle bag small and carrying it carefully', bin: 'yes', why: 'Big bags swinging around damage formations.' },
      { t: 'Writing your name on the cave wall', bin: 'no', why: 'Don\u2019t disfigure caves with markings.' },
      { t: 'Telling the regional caving council about broken conservation tape', bin: 'yes', why: 'Report damaged or missing markers.' },
      { t: 'Throwing mud at your friends', bin: 'no', why: 'Mud-throwing is unacceptable.' },
      { t: 'Moving at a pace the slowest person can manage', bin: 'yes', why: 'Tired, rushed cavers bump into things and stray off the path.' },
      { t: 'Shining a torch straight at a sleeping bat', bin: 'no', why: 'Avoid direct light on wildlife. Bats are protected by law.' },
      { t: 'Warning the person behind you about a formation by the path', bin: 'yes', why: 'Warn others before damage happens.' }
    ]
  }));

  SS.add('uk-cv-quiz', SS.quiz({
    title: 'Caving know-how', intro: 'Questions your assessor might ask.', take: 6,
    qs: [
      { q: 'Someone is hurt underground. How is cave rescue called out?', a: ['Call 999 and ask for the police, then Cave Rescue', 'Call 999 and ask for the fire service', 'Post on social media'], why: 'That\u2019s how the British Cave Rescue Council says to call it out.' },
      { q: 'Why leave your plans and return time with someone on the surface?', a: ['So they can start a call-out if you\u2019re overdue', 'So they can meet you for lunch', 'It\u2019s just paperwork'], why: 'Nobody else knows you\u2019re down there.' },
      { q: 'What does the Cave Rescue Organisation say about lights?', a: ['Carry a reliable headlamp each, plus emergency lights', 'One torch for the group is enough', 'Your phone torch will do'], why: 'Without light you are trapped.' },
      { q: 'How big can a Scout caving group be?', a: ['Four to eight, including the leader', 'Any size', 'Two'], why: 'The Scouts caving guidance sets four to eight.' },
      { q: 'Why check the weather before caving?', a: ['Rain can flood caves very quickly', 'So you can pick sunglasses', 'It doesn\u2019t matter underground'], why: 'Flooding can happen very quickly and violently.' },
      { q: 'What are bats in caves?', a: ['Protected by law', 'Pests to be moved', 'Unimportant'], why: 'The caving guidelines say bats are protected by law.' },
      { q: 'What three words sum up the minimal impact guidelines?', a: ['Cave with care', 'Faster is better', 'Leave your mark'], why: 'Both lists of guidelines end with \u201cCave with care\u201d.' }
    ]
  }));
})();
