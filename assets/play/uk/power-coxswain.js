/* Activities for the UK Power Coxswain guide. Facts from the Scouts power boating guidance (kill cord, PFDs, planning),
   the RYA (kill cord, man overboard, COLREGs) and the Canal and River Trust boaters' handbook (rules on canals and rivers).
   Boat handling is learned on the water with a qualified instructor. */
(function () {
  "use strict";
  SS.add('uk-pcox-hazard', SS.sort({
    title: 'Ready to go out?', intro: 'Your Troop is planning a powerboat session. Sort each plan.', take: 8,
    bins: [{ id: 'go', label: 'Good plan', hint: 'Safe and ready' }, { id: 'stop', label: 'Stop', hint: 'Not safe yet' }],
    cards: [
      { t: 'Checking the forecast, the tides and local byelaws before the session', bin: 'go', why: 'Scouts says to check all three when planning powerboating.' },
      { t: 'Testing the kill cord at the start of the session', bin: 'go', why: 'Start the engine, pull the cord, and check it cuts out.' },
      { t: 'Everyone wearing a buoyancy aid or lifejacket', bin: 'go', why: 'Scouts says a personal flotation device must be worn.' },
      { t: 'Finding out about weirs, shallows and other water users first', bin: 'go', why: 'Knowing the hazards of your water is part of requirement 1.' },
      { t: 'The kill cord is missing, so the driver will just be careful', bin: 'stop', why: 'Scouts says if there\u2019s no kill cord, the boat must not be used.' },
      { t: 'Leaving lifejackets on the bank because it\u2019s calm', bin: 'stop', why: 'Wear one every time.' },
      { t: 'Changing driver with the engine still running', bin: 'stop', why: 'The RYA says turn the engine off first.' },
      { t: 'Heading out without the permit holder or instructor', bin: 'stop', why: 'All of this badge is done under proper supervision.' }
    ]
  }));

  SS.add('uk-pcox-rules', SS.quiz({
    title: 'Rules of the waterway', intro: 'You\u2019re helming on a canal and a river. Choose the best answer.', take: 5,
    qs: [
      { q: 'On a canal, you meet a boat coming the other way. What do you do?', a: ['Move to your right', 'Move to your left', 'Stay in the middle and sound the horn'], why: 'The Canal and River Trust says move to your right when you meet an oncoming boat.' },
      { q: 'On a river, who has right of way?', a: ['The boat going downstream', 'The bigger boat', 'The boat going upstream'], why: 'On rivers the downstream boat has right of way.' },
      { q: 'There are breaking waves behind your boat on a canal. What does it mean?', a: ['You\u2019re going too fast', 'The engine needs checking', 'It\u2019s normal'], why: 'Slow down. The limit on narrow canals is 4 mph.' },
      { q: 'A rowing boat is coming towards you. Who gives way?', a: ['You do: give way to unpowered craft', 'They do, because you\u2019re faster', 'Whoever is bigger'], why: 'Give way to canoes, rowing and sailing boats.' },
      { q: 'You\u2019re coming up to a blind bend. What signal do you make?', a: ['One long blast', 'Three short blasts', 'None'], why: 'Give a single long blast at blind bends, junctions and bridges.' }
    ]
  }));

  SS.add('uk-pcox-mob', SS.sequence({
    title: 'Man overboard!', intro: 'Someone has fallen off your powerboat. Put the RYA\u2019s steps in order.',
    steps: [
      { t: 'Raise the alarm to the crew', why: 'Shout so everyone knows straight away.' },
      { t: 'Appoint a spotter to keep watching and pointing at the person', why: 'In waves it\u2019s easy to lose sight of someone.' },
      { t: 'Mark the spot with a lifebuoy or danbuoy', why: 'It marks where they are and gives them something to hold.' },
      { t: 'Record the position and call for help if needed', why: 'Press the man overboard button if there is one, and send a Mayday if needed.' },
      { t: 'Slow down or stop', why: 'This avoids anyone else going overboard.' },
      { t: 'Get the recovery kit ready and tell the person you\u2019re coming back', why: 'Reassure them, and be ready when you arrive.' },
      { t: 'Approach slowly, keeping the propeller away from them', why: 'The danger from a spinning propeller must be avoided at all costs.' }
    ]
  }));

  SS.add('uk-pcox-cord', SS.quiz({
    title: 'The kill cord', intro: 'The kill cord is the most important bit of kit on a powerboat. Test yourself.', take: 4,
    qs: [
      { q: 'What does a kill cord do?', a: ['Stops the engine if the driver is thrown or moves away from the helm', 'Ties the boat up', 'Steers the boat in a straight line'], why: 'It also lets crew stop the engine if the driver is hurt.' },
      { q: 'Where does a powerboat driver wear it?', a: ['Around the knee or thigh, clear of the controls', 'Round the neck', 'Clipped to the boat only'], why: 'The RYA says around your knee or thigh, clipped back on itself.' },
      { q: 'When do you test it?', a: ['At the start of each session', 'Once a year', 'Only if it looks old'], why: 'Start the engine, pull the cord and check the engine stops.' },
      { q: 'There\u2019s no kill cord on board. What happens?', a: ['The boat isn\u2019t used', 'The driver goes slowly', 'A passenger holds the throttle'], why: 'Scouts says if a kill cord is not present, the boat must not be used.' }
    ]
  }));
})();
