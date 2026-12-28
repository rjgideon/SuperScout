/* Activities for the ILST facilitator guide (training-ilst.html): for the Scouts taking the course */
(function () {
  "use strict";
  function c(t, bin, why) { return { t: t, bin: bin, why: why }; }

  // Module One
  SS.add("ilst-smart", SS.sort({
    title: "Is it a SMART goal?", intro: "A good goal is specific, measurable, attainable, relevant and timely. Sort each goal, then read why.",
    bins: [{ id: "y", label: "SMART goal", hint: "You could check it off" }, { id: "n", label: "Needs work", hint: "Something is missing" }],
    cards: [
      c("Every patrol plans and cooks its own meals on the March campout, with menus done at the February PLC", "y", "It says what, who, how you’ll know and by when."),
      c("Have better campouts", "n", "Better how? There’s nothing to measure and no deadline."),
      c("Each new Scout in my patrol finishes the Scout rank by the end of October", "y", "Specific, easy to check, and it has a date."),
      c("Get every Scout in the troop to Eagle this year", "n", "Not attainable. Eagle takes years, and it’s each Scout’s own journey."),
      c("Start every troop meeting on time this term, and the scribe tracks the start time", "y", "Measurable, because the scribe writes it down, and timely, because it’s for this term."),
      c("Be a nicer leader", "n", "A good aim, but what would you do, and how would anyone know? Try “thank one Scout by name at every meeting.”"),
      c("Our patrol learns to tie the bowline and practices it at three meetings before the summer campout", "y", "It names the skill, how many times and the deadline."),
      c("Buy a new trailer for the troop someday", "n", "No date, and a trailer isn’t up to youth leaders alone. Make it relevant to your role."),
      c("Hold a PLC meeting every month this term, and post the plan for the next month’s meetings within a week of each one", "y", "Clear, checkable and tied to the term."),
      c("Make the troop more fun", "n", "A vision more than a goal. Pick one step, like “try two new games from the program features by December.”")
    ], take: 8
  }));

  SS.add("ilst-who", SS.sort({
    title: "Youth or adults?", intro: "Scouting is led by youth, with adults to keep everyone safe and to coach. Who usually does each job?",
    bins: [{ id: "y", label: "Youth leaders" }, { id: "a", label: "Adult leaders" }],
    cards: [
      c("Running the troop meeting", "y", "The SPL runs it, with patrol leaders leading their patrols."),
      c("Choosing next month’s meeting themes", "y", "The patrol leaders’ council plans meetings and outings."),
      c("Training the new youth leaders", "a", "Adults train youth leaders, with help from Scouts who are already trained."),
      c("Making sure an activity follows the safety rules", "a", "Adults are responsible for keeping everyone safe."),
      c("Deciding who does dishes on the patrol’s duty roster", "y", "The patrol leader works it out with the patrol."),
      c("Coaching the SPL after a rough meeting", "a", "Mentoring is an adult’s job. The Scoutmaster coaches the SPL."),
      c("Teaching a new Scout to set up a tent", "y", "Troop guides, instructors and patrol leaders teach skills."),
      c("Finding money, places and equipment the troop needs", "a", "Adults find resources so youth can run the program."),
      c("Leading the patrol leaders’ council", "y", "The SPL runs it. Adults come as coaches."),
      c("Holding a Scoutmaster conference", "a", "That’s the Scoutmaster’s job.")
    ], take: 8, note: "Every troop is a little different. Ask your Scoutmaster how jobs are shared in yours."
  }));

  SS.add("ilst-overload", SS.story({
    title: "Too much on your plate", kind: "You lead", intro: "You’re the new senior patrol leader. The troop’s first campout of the term is in three weeks, and every job seems to land on you.",
    meters: [{ id: "you", label: "Your energy", start: 70 }, { id: "team", label: "Team spirit", start: 60 }],
    nodes: {
      start: { head: "The to-do list", text: "Menus, gear check, the duty roster, rides, the campfire program and the PLC meeting. What do you do first?", choices: [
        { t: "Bring the list to the PLC and ask each patrol leader to own part of it", ok: true, to: "plc", set: { you: 10, team: 15 }, fb: "Sharing the work keeps you fresh and gives every leader a real job." },
        { t: "Do it all yourself, so it gets done right", set: { you: -25, team: -10 }, fb: "That’s too much for one person, and the others don’t learn anything. Try again." },
        { t: "Wait and see who offers to help", set: { team: -10 }, fb: "Some will, but most people wait to be asked. A leader asks." }] },
      plc: { head: "At the PLC", text: "The quartermaster says the gear check is “no problem.” How do you follow up?", choices: [
        { t: "Agree on a date to check the gear together, and write it in the plan", ok: true, to: "sick", set: { team: 10 }, fb: "Every job gets an owner and a check-in. That’s following up without taking over." },
        { t: "Do the gear check again yourself the night before, just in case", set: { you: -15, team: -10 }, fb: "That tells the quartermaster you don’t trust them. Check in instead of redoing it." },
        { t: "Trust them and never ask about it again", set: { team: -5 }, fb: "Trust is good, but don’t assume. A short check-in catches problems early." }] },
      sick: { head: "The week before", text: "The patrol leader in charge of the campfire program is sick and can’t come. What now?", choices: [
        { t: "Ask that patrol’s assistant patrol leader to step up, and offer to help them plan", ok: true, to: "camp", set: { team: 10 }, fb: "A team with clear roles can cover for someone who’s missing." },
        { t: "Cancel the campfire", set: { team: -15 }, fb: "One missing person shouldn’t sink the plan. Who else could lead it?" },
        { t: "Run it yourself on top of everything else", set: { you: -15 }, fb: "It works once, but it piles the work back on you. Hand it to someone and coach them." }] },
      camp: { head: "Saturday night", text: "The campfire goes well, and a new Scout leads a song for the first time. What do you say?", choices: [
        { t: "Thank them by name in front of everyone", ok: true, to: "end", set: { team: 10 }, fb: "Praise in public. It makes people want to lead again." },
        { t: "Nothing. It was their job", set: { team: -10 }, fb: "A word of thanks costs nothing and builds the team." }] },
      end: { end: true, win: true, headline: "Everyone had a real job.", text: "Share the work, give every job an owner, check in without taking over, and thank people in public." }
    }
  }));

  SS.add("ilst-styles", SS.sort({
    title: "Servant leader or not?", intro: "A servant leader leads by serving the team. Sort each thing a leader does.",
    bins: [{ id: "s", label: "Servant leader" }, { id: "x", label: "Doesn’t work well" }],
    cards: [
      c("Asks the patrol what they want to cook before choosing the menu", "s", "Listening to the team is part of serving it."),
      c("Yells at the patrol until the tents go up faster", "x", "Scaring people may get one job done, but it drives them away."),
      c("Notices a quiet Scout is stuck and helps them get started", "s", "Servant leaders clear problems out of the way for each member."),
      c("Ties every knot for the patrol so it looks good at inspection", "x", "Doing it all yourself isn’t leading. The patrol learns nothing."),
      c("Makes a tough call about safety even though some Scouts are unhappy", "s", "Servant leaders still make hard decisions. Caring isn’t the same as being liked."),
      c("Won’t ask anyone to do dishes because they might get annoyed", "x", "Needing everyone to like you can stop you from leading at all."),
      c("Ignores every idea except their own", "x", "Controlling leaders miss good ideas, and nobody catches their mistakes."),
      c("Takes the last turn at the fun job so others go first", "s", "Putting the team first earns respect."),
      c("Holds a Scout to a promise they made to the patrol, kindly but clearly", "s", "Servant leaders hold people accountable."),
      c("Takes credit for the patrol’s great campsite", "x", "Give the credit to the team.")
    ], take: 8
  }));

  // Module Two
  SS.add("ilst-clear", SS.quiz({
    title: "Which message lands?", intro: "Pick the clearest way to send each message.",
    qs: [
      { q: "The campout’s meeting time changed. How do you tell your patrol?", a: ["Text the new time and place to everyone, then ask each Scout to reply “got it”", "Tell the one Scout you see at school", "Post “time changed!” and nothing else"], why: "Send the full details to everyone, in writing, and check that each person got it." },
      { q: "You need to tell the troop about the campout.", a: ["Get everyone quiet with the Scout sign, give the date and time twice, and have the scribe write it down", "Shout it once while patrols are packing up", "Tell one patrol leader and hope it spreads"], why: "Gather people, say it clearly, repeat dates and times, and keep a record." },
      { q: "A patrol member says, “I think we leave at 7.”", a: ["“Let me check: we meet at the church at 7:00 Saturday morning. Right?”", "“Sure.”", "Nod and keep scrolling on your phone"], why: "Saying it back checks that you both understood the same thing." },
      { q: "You just explained how to pitch the new tents.", a: ["“What questions do you have?” and wait", "“Got it? Good.” and walk away", "Explain it again, louder"], why: "Senders invite questions, then really wait for them." },
      { q: "Someone is telling you about a problem in their patrol.", a: ["Put your phone away, look at them and let them finish", "Start giving advice halfway through", "Think about what you’ll say next while they talk"], why: "Good listeners focus, don’t interrupt and listen about twice as much as they talk." }
    ]
  }));

  SS.add("ilst-plan", SS.match({
    title: "Plan it on one page", intro: "Your patrol is planning a food drive. Match each part of the plan to your patrol’s answer.",
    left: "Part of the plan", right: "Our answer", take: 6,
    pairs: [
      ["Goal", "Collect 200 cans for the food bank", "What you want to get done, in a way you can measure."],
      ["Purpose", "The food bank is low after the holidays", "Why it’s worth doing."],
      ["Who", "Our patrol, with the troop guide helping", "Who does the work, and who leads it."],
      ["When", "Saturday, February 7, from 9 to noon", "A date and time everyone can plan around."],
      ["Where", "In front of the grocery store, with the manager’s OK", "The place, and any permission you need."],
      ["Resources", "Boxes, a sign, a cart and two adult drivers", "What you need to have ready."],
      ["How", "Two Scouts greet shoppers, two pack boxes, and we switch every hour", "The steps, and who does each one."],
      ["Assessment", "Count the cans and ask the food bank what helped most", "How you’ll know whether it worked, and what to change next time."]
    ]
  }));

  SS.add("ilst-edge", SS.sort({
    title: "Which EDGE step?", intro: "Teaching a Scout to tie a bowline. Which step of the Teaching EDGE is each moment?",
    bins: [{ id: "e", label: "Explain" }, { id: "d", label: "Demonstrate" }, { id: "g", label: "Guide" }, { id: "n", label: "Enable" }],
    cards: [
      c("“The rabbit comes out of the hole, around the tree and back down the hole.”", "e", "Telling how it’s done is Explain."),
      c("You tie one slowly while saying each step again", "d", "Doing it while you explain is Demonstrate."),
      c("The Scout ties one while you watch and say “Good, now around the tree”", "g", "Coaching while they try is Guide."),
      c("The Scout ties bowlines on their own at the campout, and you make sure they have rope", "n", "Letting them do it on their own while you clear problems away is Enable."),
      c("You show what a finished bowline should look like and how it holds", "d", "Showing success is part of Demonstrate."),
      c("“Almost. Your loop came out the wrong side. Try it this way.”", "g", "Quick feedback while they practice is Guide."),
      c("You say why a bowline makes a loop that won’t slip", "e", "Saying what it’s for is part of Explain."),
      c("The Scout teaches the bowline to a newer Scout while you stand back", "n", "They own the skill now. That’s Enable.")
    ]
  }));

  // Module Three
  SS.add("ilst-stages", SS.sort({
    title: "What stage is this team in?", intro: "Forming, storming, norming or performing? Sort each moment, then read what the leader should do.",
    bins: [{ id: "f", label: "Forming", hint: "Excited, not skilled yet" }, { id: "s", label: "Storming", hint: "Frustrated, arguing" }, { id: "nm", label: "Norming", hint: "Getting better" }, { id: "p", label: "Performing", hint: "Skilled and excited" }],
    cards: [
      c("A brand-new patrol can’t wait for its first campout, but nobody has cooked outdoors before", "f", "High excitement, low skill. Leader’s move: Explain. Get everyone on the same page."),
      c("Two patrol members argue about who always gets stuck with dishes, and others stop coming", "s", "Frustration and conflict. Leader’s move: Demonstrate. Show the way and set the direction."),
      c("The patrol has a working duty roster, though they still forget the water jugs sometimes", "nm", "Progress with a few bumps. Leader’s move: Guide. Coach members to take charge."),
      c("The patrol sets up camp, cooks and cleans up without being asked, and plans its own hike", "p", "Skilled and excited. Leader’s move: Enable. Step back and let them run."),
      c("The new leadership team meets for the first time after elections", "f", "Any new team starts at forming, even with experienced Scouts in it."),
      c("The first rainy campout goes badly and the patrol says “this is pointless”", "s", "Reality hits and excitement drops. Stay steady and show the way."),
      c("The patrol starts fixing its own problems at meetings, with the patrol leader asking good questions", "nm", "They’re getting there. Keep coaching, not telling."),
      c("A team that was performing gets three new members and suddenly feels clumsy", "f", "Teams slide back when people join. Start explaining again for the new members.")
    ]
  }));

  SS.add("ilst-include", SS.story({
    title: "Pick the team", kind: "You lead", intro: "You’re a patrol leader planning the patrol’s part of a troop service project: building a bird-feeder station at a park.",
    nodes: {
      start: { head: "Who does what?", text: "Your two best friends always do the building. A newer Scout, Sam, mentioned they’re good at drawing plans. What do you do?", choices: [
        { t: "Ask Sam to draw the plan, and ask your friends to help the newer Scouts build", ok: true, to: "quiet", fb: "Leaders look for everyone’s strengths, not just their friends’." },
        { t: "Give the building to your friends like always", fb: "It’s easy, but you miss Sam’s talent, and newer Scouts feel they don’t matter." },
        { t: "Do the plan yourself so it’s right", fb: "That’s doing it all yourself. Who else could do it?" }] },
      quiet: { head: "At the meeting", text: "Jordan hasn’t said a word all meeting. What do you do?", choices: [
        { t: "Ask Jordan directly what part of the project sounds interesting to them", ok: true, to: "idea", fb: "A direct, friendly question invites quiet Scouts in." },
        { t: "Leave Jordan alone. They’d speak up if they cared", fb: "Some people wait to be asked. A leader asks." },
        { t: "Give Jordan whatever job is left over", fb: "Leftover jobs tell people they’re an afterthought." }] },
      idea: { head: "A different idea", text: "Jordan suggests painting the feeders in colors birds can see best. One friend laughs at the idea. What do you do?", choices: [
        { t: "Say it’s worth checking, and ask Jordan to find out what colors work", ok: true, to: "end", fb: "Respecting different ideas makes people want to share more." },
        { t: "Laugh along. It’s only a joke", fb: "Laughing at someone’s idea teaches the whole patrol to stay quiet." }] },
      end: { end: true, win: true, headline: "Everyone found a place on the team.", text: "Every Scout has something of their own to give. Leaders go looking for it." }
    }
  }));

  SS.add("ilst-oath", SS.match({
    title: "The Scout Oath as a leader", intro: "Match each part of the Scout Oath to what it looks like when you’re the leader.",
    left: "Scout Oath", right: "As a leader", take: 6,
    pairs: [
      ["On my honor", "Others watch whether you keep your word, so keep it", "Your honesty sets the standard for the team."],
      ["I will do my best", "Don’t cut corners, even when nobody would notice", "Hold yourself to your own high bar."],
      ["To do my duty", "Step up for the hard jobs, even when you’d rather not", "Leaders go first on the hard stuff."],
      ["To help other people at all times", "Help other patrols and the leaders above and below you", "The whole troop is your team."],
      ["To keep myself physically strong", "Set the example with sleep, food and exercise on campouts", "Your patrol copies what you do."],
      ["Mentally awake", "Keep learning your job and help your team learn", "Good leaders keep growing."],
      ["Morally straight", "Never lead or allow bullying", "Fairness protects every member of the team."]
    ]
  }));

  SS.add("ilst-tough", SS.story({
    title: "Tough calls", kind: "You lead", intro: "You’re the senior patrol leader. Three things happen over one month. What do you do?",
    nodes: {
      start: { head: "The meeting that drags", text: "A patrol leader shows up to the PLC without the plan they promised. The meeting stalls.", choices: [
        { t: "Talk with them privately afterward, ask what got in the way and agree on a new date", ok: true, to: "phone", fb: "Correct in private, find the cause, and set a clear next step." },
        { t: "Point it out in front of the whole PLC so it doesn’t happen again", fb: "Criticize in private. Embarrassing someone makes them less likely to try." },
        { t: "Write the plan for them so the meeting can move on", fb: "You fixed tonight, but they learned they don’t need to prepare." }] },
      phone: { head: "At camp", text: "On a campout, an older Scout keeps teasing a new Scout about their cooking. Other Scouts are laughing.", choices: [
        { t: "Step in now, kindly and clearly, then talk with the older Scout alone and tell an adult leader", ok: true, to: "rule", fb: "Leaders never allow bullying. Stop it, follow up privately, and keep adults informed." },
        { t: "Ignore it. Teasing is part of camp", fb: "Morally straight means you don’t allow bullying, even when it’s called a joke." },
        { t: "Tease the older Scout back so they see how it feels", fb: "That makes two problems. Model the behavior you want." }] },
      rule: { head: "A friend asks a favor", text: "Your best friend asks you to sign off their patrol’s duty roster even though they didn’t finish it, because “nobody checks anyway.”", choices: [
        { t: "Say no, and offer to help them finish it before the deadline", ok: true, to: "end", fb: "On my honor means it matters even when nobody checks. Helping them finish is the servant leader part." },
        { t: "Sign it. They’re your friend", fb: "Being fair to all means friends get the same rules as everyone else." }] },
      end: { end: true, win: true, headline: "A good month of leading.", text: "Correct in private, never allow bullying, and live the Oath and Law even when nobody is watching. The Senior Patrol Leader Handbook has more situations to talk through." }
    }
  }));
  SS.add("ilst-ladder", SS.sequence({
    title: "From vision to first step", intro: "Your vision: every patrol cooks its own meals by summer camp. Put the steps in order, from the big picture down to what happens this week.",
    steps: [
      { t: "Picture success: by summer camp, every patrol plans and cooks its own meals", why: "The vision comes first. It says where you’re going." },
      { t: "Set a SMART goal: each patrol cooks one full meal on the April campout", why: "A goal is a piece of the vision you can measure, with a date." },
      { t: "Break it into steps: menu, shopping list, cooking gear, practice night", why: "Big goals happen as small jobs." },
      { t: "Give each step an owner: the patrol leader assigns who does what", why: "No owner, no progress." },
      { t: "Set check-in dates: the menu is due at the March PLC", why: "A date to check keeps the plan honest." },
      { t: "Take the first step this week: each patrol picks its meal at the next meeting", why: "The vision starts moving the day someone acts." }
    ]
  }));

  SS.add("ilst-praise", SS.sort({
    title: "Say it to the group, or one-on-one?", intro: "Good leaders praise in public and correct in private. Where does each comment belong?",
    bins: [{ id: "g", label: "Say it to the group" }, { id: "p", label: "Say it one-on-one" }],
    cards: [
      c("A new Scout lit the stove safely for the first time", "g", "Praise in public. It builds confidence and shows everyone what good looks like."),
      c("A patrol leader forgot to bring the menu they promised", "p", "Correct in private. Ask what happened and agree on a fix."),
      c("The quartermaster had every tent dry and packed before anyone asked", "g", "Thanking them in front of the troop makes others want to do the same."),
      c("A Scout keeps talking over others at the PLC", "p", "Talk with them alone. Embarrassing them in front of everyone rarely helps."),
      c("The whole patrol finished the service project early", "g", "Celebrate team wins with the team."),
      c("A Scout left trash at the campsite", "p", "A quiet word fixes it without shaming anyone."),
      c("The scribe’s notes saved the PLC from a scheduling mix-up", "g", "Name the good work out loud."),
      c("Your assistant patrol leader seems upset and isn’t doing their jobs", "p", "Start with a private, kind question. Something else may be going on.")
    ]
  }));

  SS.add("ilst-announce", SS.story({
    title: "Make it land", kind: "You lead", intro: "You’re the SPL. You need the whole troop to know about Saturday’s service project: meet at the park pavilion at 8:00, bring work gloves and a water bottle.",
    nodes: {
      start: { head: "When?", text: "When do you make the announcement?", choices: [
        { t: "At the closing, when everyone is together and quiet", ok: true, to: "quiet", fb: "Pick a moment when people can listen." },
        { t: "During the game, while everyone is running around", fb: "Nobody hears an announcement in the middle of a game." },
        { t: "After the meeting, as parents are picking Scouts up", fb: "Half the troop is already gone." }] },
      quiet: { head: "Getting attention", text: "A few Scouts are still talking. What now?", choices: [
        { t: "Raise the Scout sign and wait until it’s quiet", ok: true, to: "say", fb: "Wait for quiet before you start. It saves repeating yourself." },
        { t: "Start talking louder over them", fb: "Some will miss it, and it teaches the troop to talk over leaders." }] },
      say: { head: "What do you say?", text: "Pick the clearest version.", choices: [
        { t: "“Saturday at 8:00 at the park pavilion. Bring work gloves and a water bottle. Again: Saturday, 8:00, pavilion.”", ok: true, to: "check", fb: "Short, complete, and the key facts said twice." },
        { t: "“So, this weekend there’s a thing, the service thing, at the park, kind of early, bring stuff.”", fb: "Which day? What time? What stuff? Plan the facts before you speak." },
        { t: "Explain the whole history of the project first", fb: "Give the facts people need. The story can wait." }] },
      check: { head: "Did it land?", text: "How do you check that people got it?", choices: [
        { t: "Ask “What time do we meet?” and let a Scout answer", ok: true, to: "write", fb: "Asking someone to say it back shows whether the message landed." },
        { t: "Assume everyone heard", fb: "Senders check. Receivers can hear something different from what you meant." }] },
      write: { head: "After the meeting", text: "One more step?", choices: [
        { t: "Have the scribe send the details in writing to every Scout and family", ok: true, to: "end", fb: "Writing it down catches anyone who missed it." },
        { t: "Done. You said it twice", fb: "Someone was absent. Put it in writing too." }] },
      end: { end: true, win: true, headline: "Everyone showed up at 8:00 with gloves.", text: "Pick the moment, get quiet, say the key facts clearly, check they landed, and put it in writing." }
    }
  }));

  SS.add("ilst-signs", SS.sort({
    title: "Strong team or warning sign?", intro: "Sort each thing you notice about a patrol.",
    bins: [{ id: "s", label: "Sign of a strong team" }, { id: "w", label: "Warning sign" }],
    cards: [
      c("Everyone knows the patrol is aiming to win the cooking contest at camp", "s", "A shared goal pulls a team together."),
      c("The same two Scouts do all the work while others watch", "w", "Strong teams need every member to do their part."),
      c("Nobody is sure who is bringing the stove", "w", "Clear jobs prevent this. Every job needs an owner."),
      c("After the hike, the patrol talks about what to do better next time", "s", "High standards and honest looks back keep a team improving."),
      c("A Scout’s idea gets laughed at, so they stop sharing ideas", "w", "Strong teams respect different opinions."),
      c("When one member is sick, the others cover their job without being asked", "s", "Members who need each other look out for each other."),
      c("The patrol spends the meeting arguing about what the task even is", "w", "Everyone should understand the task and how big it is."),
      c("The patrol leader asks quiet members what they think", "s", "Good leadership brings every voice in.")
    ]
  }));
})();
