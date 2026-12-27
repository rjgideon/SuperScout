/* Activities for the UK Emergency Aid guide (stages 3 and 4). CPR figures (5 to 6 cm, 100 to 120 a minute, 30:2) and the
   recovery position and choking steps come from St John Ambulance; burns (20 minutes), heat exhaustion, hypothermia,
   asthma (1 puff every 30 to 60 seconds, up to 10), sprains and meningitis from NHS pages; bleeding from the British Red Cross. */
(function () {
  "use strict";
  SS.add('uk-ea-call', SS.quiz({
    title: 'Make the 999 call', intro: 'Your friend has fallen off a wall at the park and isn\u2019t answering you. You\u2019re calling 999.', take: 6,
    qs: [
      { q: 'What does the operator ask first?', a: ['Which service you need: ambulance, fire or police', 'Your full name and date of birth', 'Whose fault it was'], why: 'They put you through to the right service first.' },
      { q: 'What is the most useful thing to tell the call handler?', a: ['Exactly where you are: road name, postcode or a landmark', 'How you feel about it', 'What you had for lunch'], why: 'They can\u2019t send help if they can\u2019t find you. Look for signs before you call.' },
      { q: 'You\u2019re alone and need your hands free to help. What do you do with the phone?', a: ['Put it on speaker', 'Hang up and call back later', 'Hold it between your shoulder and ear the whole time'], why: 'Speaker lets you follow the call handler\u2019s instructions while you help.' },
      { q: 'When do you hang up?', a: ['When the call handler tells you to', 'As soon as you\u2019ve given the address', 'After 30 seconds'], why: 'They may need more details, or talk you through first aid like CPR.' },
      { q: 'Which other number also reaches the emergency services in the UK?', a: ['112', '111', '100'], why: '112 works too. 111 is NHS advice for urgent problems that aren\u2019t emergencies.' },
      { q: 'A deaf Scout wants to be able to text 999 in an emergency. What must they do first?', a: ['Register their mobile for emergencySMS by texting \u201cregister\u201d to 999', 'Nothing, any text to 999 works', 'Ask a leader to text for them every time'], why: 'emergencySMS only works from a registered phone, so register before you ever need it.' },
      { q: 'Help is on the way. A second friend is with you. What\u2019s a good job for them?', a: ['Go to the park gate to guide the ambulance in', 'Go home', 'Film it on their phone'], why: 'A person waving at the gate saves precious minutes.' }
    ]
  }));

  SS.add('uk-ea-recovery', SS.sequence({
    title: 'The recovery position', intro: 'Someone is unresponsive but breathing normally. Put the steps in order.',
    steps: [
      { t: 'Kneel beside them, straighten their legs and take out bulky things from their pockets', why: 'Get them ready to roll.' },
      { t: 'Put the arm nearest you at a right angle, elbow bent, palm up', why: 'This arm stops them rolling too far.' },
      { t: 'Bring the far arm across and hold the back of that hand against their near cheek', why: 'The hand cushions and supports the head as they roll.' },
      { t: 'Pull the far knee up so the foot is flat on the floor', why: 'The bent knee is your lever.' },
      { t: 'Pull on the far knee to roll them towards you onto their side', why: 'Keep their hand pressed to their cheek as they roll.' },
      { t: 'Bend the top leg at a right angle', why: 'It props them so they stay on their side.' },
      { t: 'Tilt the head back and lift the chin', why: 'This keeps the airway open, and anything in the mouth can drain out.' },
      { t: 'Call 999 if nobody has yet, and keep checking their breathing', why: 'If they stop breathing normally, start CPR.' }
    ]
  }));

  SS.add('uk-ea-cpr', SS.sequence({
    title: 'Not breathing: CPR step by step', intro: 'You find someone collapsed in the hall. Put the steps in order.',
    steps: [
      { t: 'Check it\u2019s safe to go near', why: 'You can\u2019t help if you get hurt too.' },
      { t: 'Shake their shoulders and ask loudly, \u201cAre you all right?\u201d', why: 'No response means you need to check their breathing.' },
      { t: 'Tilt the head back, lift the chin and check breathing for up to 10 seconds', why: 'Occasional gasps are not normal breathing.' },
      { t: 'Call 999 on speaker and send someone for a defibrillator', why: 'Get help coming before you start. Don\u2019t leave them yourself.' },
      { t: 'Heel of your hand in the middle of the chest, other hand on top', why: 'Lock your fingers, arms straight, shoulders over your hands.' },
      { t: 'Push down 5 to 6 cm, 100 to 120 times a minute', why: 'About 2 a second. Let the chest come back up each time.' },
      { t: 'When the AED arrives, switch it on and follow its voice', why: 'It tells you where the pads go and when to stand clear.' },
      { t: 'Keep going until help takes over or they breathe normally', why: 'Swap with a helper every minute or two if you can.' }
    ]
  }));

  SS.add('uk-ea-choke', SS.quiz({
    title: 'First aid quick check', intro: 'Stage 3 situations. Pick the best answer.', take: 8,
    qs: [
      { q: 'Your friend is choking but coughing hard.', a: ['Encourage them to keep coughing', 'Give abdominal thrusts straight away', 'Give them water to wash it down'], why: 'Coughing is the best way to clear it. Step in if they can\u2019t cough, speak or breathe.' },
      { q: 'They can\u2019t cough or breathe. What first?', a: ['Up to five sharp back blows between the shoulder blades', 'Lie them down', 'Wait to see if it clears'], why: 'Lean them forward and give up to five back blows, checking their mouth after each one.' },
      { q: 'Back blows didn\u2019t work. Next?', a: ['Up to five abdominal thrusts, then call 999 if it hasn\u2019t cleared', 'More back blows only, forever', 'Pat them gently on the back'], why: 'Then keep repeating five and five until help arrives.' },
      { q: 'A Scout spills boiling water on their arm. How long do you cool it?', a: ['20 minutes under cool running water', '1 minute', 'Until it stops stinging'], why: 'The NHS and British Red Cross both say 20 minutes.' },
      { q: 'What goes over the cooled burn?', a: ['Cling film, laid loosely', 'Butter', 'A sticky plaster'], why: 'Never creams, oils, butter or sticky dressings.' },
      { q: 'A cut on the leg is bleeding heavily.', a: ['Press firmly on it and call 999', 'Wash it under the tap first', 'Raise it and wait'], why: 'Pressure first, and keep pressing until help arrives.' },
      { q: 'There\u2019s a piece of glass stuck in the wound.', a: ['Leave it in and press around it', 'Pull it out quickly', 'Push it further in'], why: 'It\u2019s helping to plug the hole.' },
      { q: 'On a hot hike a Scout has a headache, feels sick and is sweating a lot.', a: ['Shade, fewer layers, water to drink, cool their skin', 'Keep walking to finish sooner', 'A hot drink'], why: 'Signs of heat exhaustion. They should feel better within 30 minutes. If not, call 999.' },
      { q: 'A soaked, shivering Scout is slurring their words on a windy hill.', a: ['Shelter, swap wet clothes for dry, wrap them up, call 999', 'Rub their arms and legs hard', 'Get them into a hot bath when you get back'], why: 'Warm them gently. No hot baths, hot water bottles or rubbing.' },
      { q: 'A Scout is having an asthma attack. How do they use their blue reliever inhaler?', a: ['1 puff every 30 to 60 seconds, up to 10 puffs', 'All 10 puffs at once', 'One puff an hour'], why: 'Call 999 if they get worse, don\u2019t improve after 10 puffs, or don\u2019t have it with them.' }
    ]
  }));

  SS.add('uk-ea-match', SS.match({
    title: 'Stage 4: what\u2019s the key action?', intro: 'Match each emergency with the most important thing to do.', left: 'Emergency', right: 'Key action',
    take: 6,
    pairs: [
      ['Crushing chest pain spreading to the arm and jaw', 'Call 999 and sit them on the floor, knees bent, back supported', 'Signs of a heart attack. Follow the call handler\u2019s advice on aspirin.'],
      ['Fell off a high wall, neck pain, tingling in the hands', 'Don\u2019t move them. Hold the head in line with the spine', 'A possible spinal injury. Only move them if they\u2019re in danger.'],
      ['A swollen wrist that looks the wrong shape', 'Support it so it can\u2019t move, and get them to hospital', 'It may be broken. Call 999 if they can\u2019t move or the pain is bad.'],
      ['A twisted ankle, swollen but the right shape', 'Rest, a wrapped ice pack for up to 20 minutes, support and raise it', 'A sprain. Go to A&E if you heard a crack or looks the wrong shape.'],
      ['Fever, stiff neck, a rash that stays under a glass', 'Call 999 straight away', 'Possible meningitis. On darker skin tones, check the palms, soles and inside the eyelids.'],
      ['A bump on the head, now very sleepy and confused', 'Call 999 and keep them still while you wait', 'Not being able to stay awake after a head injury is an emergency.']
    ]
  }));

  SS.add('uk-ea-scene', SS.story({
    title: 'The casualty on the path', intro: 'You\u2019re on a Troop walk, a little ahead of the group. Around a bend, an older walker is lying on the path. Make the calls.',
    meters: [{ id: 'safe', label: 'Safety', start: 60 }, { id: 'care', label: 'Care', start: 50 }],
    nodes: {
      start: { head: 'Around the bend', text: 'The walker is lying still beside a stony path. The path is a farm track and you can hear a tractor somewhere. What do you do first?', choices: [
        { t: 'Stop, look and listen for danger, and shout back for your leader', to: 'response', ok: true, fb: 'Danger first. And a leader on the way means more help.', set: { safe: 20 } },
        { t: 'Sprint over and start pressing on their chest', to: 'response', ok: false, fb: 'Always check for danger and response first. CPR is only for someone who isn\u2019t breathing normally.', set: { safe: -20, care: -10 } }] },
      response: { head: 'Are you all right?', text: 'The track is clear and your leader is coming. You kneel down, tap the walker\u2019s shoulders and speak loudly. No answer. What next?', choices: [
        { t: 'Tilt the head back, lift the chin, and look, listen and feel for breathing for up to 10 seconds', to: 'breathing', ok: true, fb: 'Open the airway, then check breathing.', set: { care: 20 } },
        { t: 'Give them a drink of water to wake them', to: 'breathing', ok: false, fb: 'Never give food or drink to someone who isn\u2019t responding. They could choke.', set: { care: -20 } }] },
      breathing: { head: 'They\u2019re breathing', text: 'Their chest is rising and falling normally. Your leader arrives. What now?', choices: [
        { t: 'Put them in the recovery position while your leader calls 999', to: 'call', ok: true, fb: 'On their side, the airway stays clear.', set: { care: 20 } },
        { t: 'Sit them up against a rock', to: 'call', ok: false, fb: 'Someone who isn\u2019t responding can\u2019t keep their own airway open sitting up. Use the recovery position.', set: { care: -15 } }] },
      call: { head: 'Where are you?', text: 'The call handler asks for your location. There\u2019s no postcode on a farm track.', choices: [
        { t: 'Give the track name from the map, a grid reference, and the nearest landmark, and send two Scouts back to the road to guide the ambulance', to: 'change', ok: true, fb: 'Clear directions and people to meet the crew save minutes.', set: { care: 15, safe: 10 } },
        { t: '\u201cSomewhere near some fields.\u201d', to: 'change', ok: false, fb: 'They need something they can find. Check the map and look for signs or landmarks.', set: { care: -15 } }] },
      change: { head: 'Something changes', text: 'Five minutes later, you notice the walker\u2019s chest isn\u2019t moving. You check: no normal breathing.', choices: [
        { t: 'Roll them onto their back, tell the call handler, and start chest compressions', to: 'cpr', ok: true, fb: 'Not breathing normally means CPR, straight away.', set: { care: 20 } },
        { t: 'Leave them on their side and wait for the ambulance', to: 'cpr', ok: false, fb: 'Someone who isn\u2019t breathing normally needs CPR straight away. Start compressions.', set: { care: -30 } }] },
      cpr: { head: 'Hands on the chest', text: 'Your leader shows you where. How do you push?', choices: [
        { t: 'Middle of the chest, arms straight, 5 to 6 cm deep, about 2 a second, and swap with your leader every couple of minutes', to: 'win', ok: true, fb: 'That\u2019s it. Hard, fast and steady.', set: { care: 20 } },
        { t: 'Gentle presses on the tummy, once every few seconds', to: 'lose', ok: false, fb: 'Compressions go in the middle of the chest, hard and fast: 100 to 120 a minute.', set: { care: -30 } }] },
      win: { end: true, win: true, headline: 'The ambulance crew takes over.', text: 'You checked for danger, opened the airway, used the recovery position, gave a clear location, and started CPR the moment breathing stopped. That\u2019s exactly what gives someone the best chance. Talk to your leader afterwards: it\u2019s normal to feel shaken.' },
      lose: { end: true, headline: 'Try that part again.', text: 'You did a lot right, but CPR only works with hard, fast pushes in the middle of the chest. Go again, and practise on a manikin at your training.' }
    }
  }));
})();
