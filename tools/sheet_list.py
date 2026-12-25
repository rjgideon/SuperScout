"""Every sheet on the site. tools/sheets.py turns this list into the pages in sheets/.

S(id, title, card, uses, ask, body, ...)
  uses    where it belongs: (guide file without .html, requirement numbers as shown, item key in the guide)
  ask     what the requirement asks, in our own words, with every number in it
  body    blocks from tools/sheets.py: R(F(...)) fields, T table, H heading, BOX writing space, DRAW pencil space, HAND lines for pen
  tips    shown on screen only
  note_first  True when the last page is one full table, so the closing note prints on page 1
  copies  names for several copies of the same sheet, such as one for each hike
  land    True for landscape paper
Field keys must not change once a sheet is live, or Scouts lose what they saved.
Leave the Scout's thinking to the Scout: headings and the right number of rows, never the answers.
"""
from sheets import F, R, H, P, UL, BOX, TICKS, T, HALF, DRAW, HAND, BRK, FLOW, DAYGRID, MONEYGRID, OUTPUT, RESULT

SHEETS = []


def S(id, title, card, uses, ask, body, **kw):
    SHEETS.append(dict(id=id, title=title, card=card, uses=uses, ask=ask, body=body, **kw))


TEN, SEC, FIR = 'rank-tenderfoot', 'rank-second-class', 'rank-first-class'
CAMP, COOK, PF, PM, EP = 'camping', 'cooking', 'personal-fitness', 'personal-management', 'emergency-preparedness'
FOOD_TIP = 'Ask everyone about allergies, health needs, and foods they don\'t eat for faith or other reasons before you choose the meals. Write the need, not the person\'s name.'
HEART_TIP = 'If food, weight or exercise ever starts to feel stressful, stop and tell a parent, guardian, doctor or another adult you trust. You don\'t need this sheet to do that.'

# =============== ranks ===============
S('fitness-30-day', '30-day fitness plan and log', 'Your starting scores, a plan for each activity, and a line for every one of the 30 days.',
  [(TEN, '6a, 6b and 6c', '6a')],
  'record your best in four tests, write a plan to improve in each one, keep track of your activity for at least 30 days, then test again and show improvement of any size.',
  [H('Tests and plan'),
   T('test', [('Best at the start', 'a', 15), ('My plan to improve', 'plan', 35), ('Best after 30 days', 'b', 15), ('Change', 'c', 12)],
     ['Pushups|correct ones in 60 seconds', 'Situps or curl-ups|correct ones in 60 seconds', 'Back-saver sit-and-reach|distance', '1-mile walk or run|time'], first='Test', h='.75in'),
   R(F('Date of first tests', 'd1', 3), F('Date of last tests', 'd2', 3), F('Things that could get in the way, and my backup plan', 'back', 6)),
   BOX('After 30 days: what helped me improve, and what was hardest', 'think', 6),
   BRK(), H('Activity log', 'One line a day: a number, minutes or a distance. Rest days are part of a plan, so write "rest".'),
   T('log', [('Date', 'date', 11), ('Pushups', 'p', 13), ('Curl-ups or situps', 's', 13), ('Stretching', 'r', 14), ('Walk or run', 'w', 15), ('Notes', 'n', 28)], 30, num=True, more=True, first='Day', h='.27in', grid=True)
  ],
  note_first=True, tips=['These scores are only for comparing you with you. Any improvement counts.', 'If a test doesn\'t work for your body, talk with your leader about the alternative requirements Scouting America offers.'])

S('activity-4-weeks', 'Four-week activity log', 'Four weeks of being active at least 30 minutes a day, five days a week.',
  [(SEC, '7a and 7b', '7a'), (FIR, '8a and 8b', '8a')],
  'be physically active at least 30 minutes a day, five days a week, for four weeks, and keep track. Then share your challenges and successes and set a goal to keep activity in your life. Second Class also asks for a plan to reach that goal.',
  [HALF([H('Week 1'), T('w1', [('Date', 'd', 22), ('What I did', 'a', 46), ('Minutes', 'm', 20, 'num')], 7, num=True, first='Day', h='.36in', foot=['Days with 30 minutes or more', OUTPUT('min30 w1.*.m')])],
        [H('Week 2'), T('w2', [('Date', 'd', 22), ('What I did', 'a', 46), ('Minutes', 'm', 20, 'num')], 7, num=True, first='Day', h='.36in', foot=['Days with 30 minutes or more', OUTPUT('min30 w2.*.m')])]),
   HALF([H('Week 3'), T('w3', [('Date', 'd', 22), ('What I did', 'a', 46), ('Minutes', 'm', 20, 'num')], 7, num=True, first='Day', h='.36in', foot=['Days with 30 minutes or more', OUTPUT('min30 w3.*.m')])],
        [H('Week 4'), T('w4', [('Date', 'd', 22), ('What I did', 'a', 46), ('Minutes', 'm', 20, 'num')], 7, num=True, first='Day', h='.36in', foot=['Days with 30 minutes or more', OUTPUT('min30 w4.*.m')])]),
   BRK(), H('Look back and plan ahead'),
   R(F('Successes I can share', 'good', 12, 5), F('Challenges, and what I did about them', 'hard', 12, 5), F('My goal for staying active', 'goal', 12, 3), F('My plan: what, when, where and with whom', 'plan', 12, 6))],
  copies=['Second Class 7a', 'First Class 8a'],
  tips=['Any activity counts that gets you moving: walking a dog, wheelchair basketball, dance, swimming, chores that make you breathe harder.', 'First Class 8a needs its own four weeks, after Second Class 7a is finished. Pick the right one in the list above.'])

S('earning-plan', 'Earning plan and price check', 'A written plan to earn money for something you want, and a comparison of at least three prices.',
  [(SEC, '8c and 8d', '8c')],
  'agree with your parent or guardian on an amount to earn, based on what a certain item costs. Write a plan, follow it, and talk about any changes and whether you met your goal. Compare the item\'s price in at least three places, then decide what to do with the money.',
  [R(F('The item', 'item', 6), F('What it costs', 'cost', 3, kind='num'), F('Amount I\'ll earn', 'goal', 3, kind='num')),
   R(F('Talked about with my parent or guardian on', 'talk', 6), F('I want to reach my goal by', 'by', 6)),
   H('My plan'), T('plan', [('How I\'ll earn it', 'how', 40), ('When', 'when', 20), ('I expect', 'x', 20, 'num'), ('I earned', 'y', 20, 'num')], 6, more=True, foot=['Total', OUTPUT('plan.*.x', True), OUTPUT('plan.*.y', True)]),
   H('Changes to my plan', 'Changes are allowed. Write what changed and why.'), T('chg', [('Date', 'd', 16), ('What changed', 'w', 42), ('Why', 'y', 42)], 3, more=True),
   BRK(), H('Price check', 'At least three places.'), T('price', [('Store or website', 's', 34), ('Price', 'p', 16, 'num'), ('Tax, shipping or other costs', 'e', 20), ('What else matters', 'n', 30)], 5, more=True, h='.42in'),
   R(F('Best place to buy it, and why', 'best', 12), F('Did I meet my goal? What would I do differently?', 'did', 6, 5), F('What I\'ll do with the money: buy it, save some or all, or something else', 'use', 6, 5))],
  tips=['There are free ways to compare: store websites, flyers at the library, or a phone call.'])

S('hot-meal-plan', 'Hot breakfast or lunch plan', 'Plan one hot camp meal with MyPlate, and how you\'ll carry, store and cook it safely.',
  [(SEC, '2e', '2e')],
  'on one campout, plan and cook one hot breakfast or lunch, choosing foods from MyPlate or the current USDA model. Explain why good nutrition matters, and show how to transport, store and prepare the foods.',
  [R(F('Campout and date', 'camp', 6), F('Breakfast or lunch?', 'which', 3), F('How many people', 'people', 3, kind='num'), F('Allergies and other food needs', 'needs', 12)),
   BOX('My menu', 'menu', 2),
   H('How the meal covers the food groups', 'A dish can cover more than one group. If one is missing, say why or add it.'), T('gr', [('Food in my meal', 'f', 46), ('Amount for the group', 'a', 30)], ['Fruits', 'Vegetables', 'Grains', 'Protein foods', 'Dairy or fortified soy'], first='Group'),
   H('Safe food from home to plate'), T('safe', [('Food', 'f', 22), ('How I\'ll carry it', 'c', 26), ('How I\'ll store it at camp', 's', 26), ('How I\'ll prepare it safely', 'p', 26)], 6, more=True),
   HALF([H('Gear I need'), BOX('Stove or fire, pans, tools, cleanup', 'gear', 5)], [H('My cooking steps, in order'), BOX('Start with the food that takes longest', 'steps', 5)]),
   BOX('Afterward: what worked and what I\'d change', 'after', 2)],
  tips=[FOOD_TIP], second='Date')

S('patrol-menu', 'First Class patrol menu, food list and gear', 'Plan breakfast, lunch and dinner for a campout, with the budget, food amounts and cooking gear.',
  [(FIR, '2a, 2b and 2c', '2a')],
  'help plan a menu for one campout with at least one breakfast, one lunch and one dinner, cooking at least two of them, and tell how it fits MyPlate or the current USDA model. Then list the budget and the food amounts to feed three or more youth, and show which pans, utensils and other gear you\'ll need.',
  [R(F('Campout and date', 'camp', 7), F('How many people', 'people', 2, kind='num'), F('Food budget', 'budget', 3, kind='num'), F('Allergies and other food needs', 'needs', 12)),
   H('Menu', 'Tick the food groups in each meal, and tick the meals you\'ll cook. You need at least two cooked meals.'),
   T('menu', [('What we\'ll eat and drink', 'm', 40), ('Fruit', 'f', 7, 'check'), ('Veg.', 'v', 7, 'check'), ('Grain', 'g', 7, 'check'), ('Protein', 'p', 9, 'check'), ('Dairy or soy', 'd', 8, 'check'), ('Cooked', 'c', 9, 'check')],
     ['Breakfast', 'Lunch', 'Dinner', 'Snack or extra'], first='Meal', h='.5in'),
   BOX('How this menu gives us what we need for what we\'ll be doing', 'why', 1),
   H('Pans, utensils and other gear'), HALF([T('gear', [('Item', 'i', 58), ('For which meal', 'm', 42)], 5, more=True)], [T('gear2', [('Item', 'i', 58), ('For which meal', 'm', 42)], 5, more=True)]),
   BRK(), H('Food list and budget'), T('food', [('Food', 'f', 36), ('Amount we need', 'a', 22), ('For which meal', 'm', 24), ('Cost', 'c', 18, 'num')], 20, more=True, foot=['Total', OUTPUT('food.*.c', True)]),
   R(RESULT('Cost per person', 'food.*.c / people', 4, True), RESULT('Budget left', 'budget - food.*.c', 4, True), F('Who shops, and when', 'shop', 4))],
  tips=[FOOD_TIP, 'Check what your patrol already has before you buy anything.'], second='Date')

S('home-emergency-plan', 'Home emergency plan', 'What everyone at home does in a fire, storm, power outage or water outage, with an escape plan to draw and practice.',
  [(FIR, '7e', '7e'), (EP, '3a and 3b', '3a')],
  'First Class: make an emergency action plan for your home that covers fire, storm, power outage and water outage. Emergency Preparedness: at a family meeting, plan for sheltering in place and for evacuating, using the emergencies on your chart, and make and practice a fire escape plan with a floor plan, escape routes and a map with a safe meeting place.',
  [H('What we\'ll do'), T('do', [('What we do right away', 'a', 34), ('Supplies we need and where they are', 's', 25), ('How we stay informed and check on each other', 'i', 25)], ['Fire', 'Storm', 'Power outage', 'Water outage', ' |another emergency', ' |another emergency'], first='Emergency', h='.5in'),
   R(F('Someone who may need extra help, and who will help', 'help', 6, 2), F('Pets or other animals: what we\'ll do', 'pets', 6, 2)),
   H('Staying in or getting out'), R(F('Shelter in place: where, what we bring there, how we close it up', 'stay', 6, 3), F('Evacuate: when we\'d go, two ways to leave, where we\'d go, how we\'d get there', 'go', 6, 3)),
   BRK(), H('Fire escape plan', 'Draw each floor. Mark doors, windows, smoke alarms and two ways out of every room.'), DRAW('Floor plan', '3.4in'),
   DRAW('Map to our safe meeting place outside', '1.7in'),
   H('Practice'), T('drill', [('Date', 'd', 20), ('Time it took', 't', 20), ('What we\'ll fix next time', 'f', 60)], 2, more=True),
   H('Contacts', 'Write these by hand after you print, so they\'re never stored on a device. For fire or danger to life, get out and call 911.'),
   HAND('Out-of-area person we all check in with', 'Neighbor or nearby adult', 'Utility companies, or your landlord or building manager', 'Poison Control: 1-800-222-1222')],
  tips=['Think about each person\'s own supplies, too: medicine, glasses, baby items and feminine hygiene products.', 'Any home works: a house, an apartment, a mobile home, a shelter or two homes. If you live in two places, make a plan for each.', 'Keep the finished plan where everyone at home can see it. Don\'t post it online.'])

S('trash-notes', 'Outing trash notes', 'Write down the trash from one outing, plan to cut it, and compare the next one.',
  [(FIR, '9c', '9c')],
  'on a Scouting or family outing, notice the trash you make. Before your next similar outing, decide how you can reduce, recycle or repurpose what you take, carry out the plan, and compare the results.',
  [R(F('First outing and date', 'o1', 6), F('Next similar outing and date', 'o2', 6)),
   T('t', [('Trash we made', 'w', 25), ('How much, first outing', 'a', 17), ('My plan: reduce, recycle or repurpose', 'p', 38), ('How much, next outing', 'b', 20)], 10, more=True, h='.42in'),
   P('Count pieces, count bags or weigh them. Use the same way both times.'),
   R(F('What changed between the two outings', 'cmp', 12, 2), F('What I\'ll keep doing', 'keep', 12, 2))], second='Date')

# =============== camping ===============
S('duty-roster', 'Patrol duty roster', 'Who cooks, who cleans up, who handles water and fire, for every meal of a campout.',
  [(CAMP, '4a and 4b', '4a')],
  'make a duty roster that shows how your patrol is organized for an actual overnight campout, with everyone\'s assignments. For 4b, you help a patrol or a Webelos unit get ready for a campout: the duty roster, menu, equipment, general planning and setting up camp.',
  [R(F('Patrol or unit', 'patrol', 4), F('Campout', 'camp', 5), F('Campout dates', 'dates', 3)),
   H('Meals'), T('m', [('Day and meal', 'meal', 16), ('Cooks', 'cook', 17), ('Helpers', 'help', 17), ('Fire or stove', 'fire', 16), ('Water', 'water', 16), ('Cleanup', 'clean', 18)], 6, more=True, h='.3in'),
   H('Other jobs', 'Setting up, checking gear, food storage, trash, the morning campsite check, and anything else your patrol needs.'),
   HALF([T('j', [('Job', 'j', 36), ('Who', 'w', 36), ('When', 't', 28)], 3, more=True)], [T('k', [('Job', 'j', 36), ('Who', 'w', 36), ('When', 't', 28)], 3, more=True)])],
  land=True, copies=['Campout 1', 'Campout 2', 'Campout 3', 'Campout for 4b'], second='Date made',
  tips=['First names or nicknames are enough.', 'Helping another patrol or Webelos unit for 4b? Choose "Campout for 4b" in the list above, and share the [gear checklists](gear-checklist.html) too.', 'Give everyone a turn at every kind of job over the weekend. Pair a Scout who knows the job with one who\'s learning it.', 'Ask before you assign. Someone may need a different job because of an injury, an allergy, a disability or their faith.'])

S('camping-menu', 'Camping merit badge menu and food list', 'Two breakfasts, three lunches and two suppers for your patrol, with a food list and a way to protect the food.',
  [(CAMP, '8c', '8c')],
  'prepare a camp menu of two breakfasts, three lunches and two suppers. Explain how it would differ from a backpacking or float trip menu, give recipes, make a food list for your patrol, and discuss how to protect food from bad weather, animals and contamination.',
  [R(F('Campout', 'camp', 6), F('How many people', 'people', 2, kind='num'), F('Allergies and other food needs', 'needs', 4)),
   H('Menu', 'Requirement 8d has you cook at least one breakfast, one lunch and one dinner from this menu. One of them must be a trail meal on a lightweight stove, so tick the one you choose.'),
   T('m', [('What we\'ll eat and drink', 'm', 38), ('Recipe, or where to find it', 'r', 27), ('How it\'s cooked', 'h', 14), ('Trail meal', 't', 7, 'check')], ['Breakfast 1', 'Breakfast 2', 'Lunch 1', 'Lunch 2', 'Lunch 3', 'Supper 1', 'Supper 2'], first='Meal', h='.52in'),
   R(F('For a backpacking trip, I\'d change', 'bp', 6, 3), F('For a float trip, I\'d change', 'fl', 6, 3)),
   BRK(), H('Food list'), HALF([T('f', [('Food', 'f', 44), ('Amount', 'a', 26), ('For which meal', 'm', 30)], 17, more=True)], [T('g', [('Food', 'f', 44), ('Amount', 'a', 26), ('For which meal', 'm', 30)], 17, more=True)]),
   H('Protecting our food'), R(F('From bad weather', 'p1', 4, 3), F('From animals', 'p2', 4, 3), F('From germs and other contamination', 'p3', 4, 3))],
  tips=[FOOD_TIP, 'Write each recipe on a [recipe card](recipe-card.html).'], second='Date')

S('recipe-card', 'Recipe card', 'One recipe, scaled to the number of people you\'re feeding.',
  [(COOK, '4b and 5b', '4a'), (CAMP, '8c', '8c')],
  'find or create a recipe for each meal you plan. For camp meals, adjust the amounts to the number of people you\'ll serve.',
  [R(F('Recipe', 'dish', 6), F('For which meal', 'meal', 3), F('Where I found it', 'src', 3)),
   R(F('Recipe serves', 'serves', 3, kind='num'), F('We\'re feeding', 'feed', 3, kind='num'), RESULT('Multiply each amount by', 'feed / serves', 3), F('Cooking method', 'method', 3)),
   H('Ingredients'), T('i', [('Ingredient', 'i', 44), ('Amount in the recipe', 'a', 28), ('Amount for our group', 'b', 28)], 18, more=True),
   BRK(), H('Steps'), T('s', [('What to do', 's', 74), ('Time', 't', 18)], 12, num=True, first='Step', more=True),
   R(F('Pans, tools and utensils', 'gear', 6, 4), F('Allergens, and a swap for anyone who needs it', 'swap', 6, 4), F('Food safety: keeping cold food cold, clean hands and boards, cooked all the way through', 'safe', 12, 2))],
  copies=['Recipe %d' % i for i in range(1, 13)], second='Date')

S('gear-checklist', 'Clothing and gear checklists', 'Clothing for warm and cold campouts, the Scout Basic Essentials, and personal and patrol gear.',
  [(CAMP, '5a, 5d and 7a', '5a')],
  'list clothing for overnight campouts in warm weather and in cold weather (5a), list the Scout Basic Essentials and why each one is needed (5d), and make a checklist of the personal and patrol gear you\'ll need for an overnight campout (7a).',
  [H('Clothing list (5a)', 'Write what you\'d bring for each. Be ready to explain layering.'),
   T('c', [('Warm weather', 'w', 39), ('Cold weather', 'c', 39)], ['Next to the skin', 'To keep warm', 'For wind and rain', 'Legs', 'Feet', 'Head and hands', 'For sleeping', 'Extras'], first='', h='.34in'),
   H('Scout Basic Essentials (5d)'), T('e', [('Item', 'i', 36), ('Why I need it', 'w', 56)], 10, num=True, more=True),
   BRK(), H('Personal gear for this campout (7a)'),
   R(F('Campout and dates', 'camp', 6), F('Expected weather', 'wx', 6)),
   HALF([T('p', [('Item', 'i', 80), ('Packed', 'k', 20, 'check')], 11, more=True)], [T('q', [('Item', 'i', 80), ('Packed', 'k', 20, 'check')], 11, more=True)]),
   H('Patrol gear for this campout (7a)'), T('g', [('Item', 'i', 46), ('Who carries it', 'w', 36), ('Packed', 'k', 18, 'check')], 8, more=True)],
  tips=['You don\'t need new or expensive gear. Ask your troop what it lends, and look at thrift stores and hand-me-downs.', 'Easy to forget: medicine, glasses, a toothbrush and feminine hygiene products.'])

S('leave-no-trace-plan', 'Leave No Trace and Outdoor Code plan', 'What you will do, and what your group will do, for each principle on your next outing.',
  [(CAMP, '2', '2')],
  'write a personal plan and a group plan for putting the Leave No Trace Seven Principles and the Outdoor Code into practice on your next outing.',
  [R(F('Next outing and date', 'out', 7), F('Kind of place', 'place', 5), F('Rules there about fires, food storage, trails and group size', 'rules', 12, 1)),
   H('Leave No Trace Seven Principles'), T('l', [('What I\'ll do', 'me', 38), ('What our group will do', 'us', 38)], ['Plan ahead and prepare', 'Travel and camp on durable surfaces', 'Dispose of waste properly', 'Leave what you find', 'Minimize campfire impacts', 'Respect wildlife', 'Be considerate of others'], first='Principle', h='.42in'),
   H('Outdoor Code'), T('o', [('What I\'ll do', 'me', 38), ('What our group will do', 'us', 38)], ['Be clean in my outdoor manners', 'Be careful with fire', 'Be considerate in the outdoors', 'Be conservation-minded'], first='Part', h='.35in'),
   BOX('How I\'ll share the plan with the group before we go', 'share', 1)], second='Date',
  tips=['Write things you could see someone do. "Carry a trash bag for scraps" is a plan. "Be good to nature" isn\'t yet.', 'Scouting America\'s Camping page also links a planner of its own.'])

S('trek-plan', 'Overnight trek plan', 'Route, bearings, water, weather and emergency details for one overnight trek.',
  [(CAMP, '3', '3')],
  'make a written plan for an overnight trek, and show how to get to your camping spot using a topographic map and one of these: a compass, a GPS receiver, or a smartphone with a GPS app.',
  [R(F('Trek and place', 'where', 6), F('Dates', 'dates', 3), F('How many people', 'n', 3), F('Map we\'ll use', 'map', 6), F('Permits, fees and rules', 'permit', 6)),
   TICKS('tool', ['Compass', 'GPS receiver', 'Smartphone with a GPS app'], 3),
   H('Route to our camping spot'), T('leg', [('From', 'f', 18), ('To', 't', 18), ('Direction or bearing', 'b', 14), ('Distance', 'd', 12, 'num'), ('Time', 'h', 11), ('Landmarks to watch for', 'l', 27)], 11, more=True, foot=['Total distance', OUTPUT('leg.*.d'), '', '']),
   R(F('Camping spot, and why it\'s a good one', 'spot', 6, 2), F('Coordinates or grid reference', 'grid', 6, 2)),
   BRK(), HALF([BOX('Water: where, and how we\'ll treat it', 'water', 5), BOX('Food plan', 'food', 5)], [BOX('Weather to expect, and our turn-back rule', 'wx', 5), BOX('Special gear', 'gear', 5)]),
   BOX('If something goes wrong: nearest road, how we\'d get help, a shorter way out', 'help', 5),
   R(F('Someone at home has this plan and knows when we\'re due back', 'home', 12)),
   HAND('Phone numbers to call (write by hand): person at home', 'Ranger or local emergency number')], second='Date',
  tips=['Scouting America\'s Camping page also links a planning worksheet of its own.'])

S('camping-log', 'Camping nights log', 'A running count of your 20 nights, plus the two adventures and the conservation project.',
  [(CAMP, '9a, 9b and 9c', '9a')],
  'camp at least 20 nights at designated Scouting activities or events, do two of the six listed adventures, and do a conservation project approved by the landowner or land manager. The requirement doesn\'t ask for a written log, but you\'ll need to show your counselor your count.',
  [H('Nights', 'One long trip of up to six nights in a row can count in full. For each long trip after that, you can count two nights. Sleep under the sky, in a tent you pitched (or one that was already set up for you), in a hammock hung safely outdoors, or in a three-sided shelter with an open front. Cabins, hotels, indoor lock-ins and other covered places don\'t count.'),
   T('n', [('Dates', 'd', 16), ('Event and place', 'e', 34), ('Slept in', 's', 20), ('Long trip', 'l', 10, 'check'), ('Nights that count', 'c', 14, 'num')], 17, num=True, more=True, foot=['Total nights that count', OUTPUT('n.*.c')], h='.29in'),
   BRK(),
   H('Two adventures (9b)', 'Hike up at least 1,000 vertical feet; backpack, snowshoe or cross-country ski at least 4 miles; bike at least 15 miles or 4 hours; a nonmotorized water trip of at least 4 hours or 5 miles; an overnight snow camp; or rappel 30 feet or more. All need preparation and qualified supervision.'),
   T('a', [('Adventure', 'a', 38), ('Date and campout', 'd', 30), ('Distance, height or time', 'x', 26)], 2, num=True, h='.6in'),
   H('Conservation project (9c)'), R(F('What we did', 'cp', 6, 5), F('Date, place and who approved it', 'cd', 6, 5))])

# =============== hiking and cycling ===============
HIKES = ['10-mile hike 1', '10-mile hike 2', '10-mile hike 3', '10-mile hike 4', '20-mile hike']
S('conditioning-plan', 'Hiking conditioning plan', 'Build up to 10-mile hikes week by week, then on to 20 miles.',
  [('hiking', '3', '3')],
  'develop a plan for conditioning yourself for 10-mile hikes, and describe how you\'ll increase your fitness for longer hikes.',
  [R(F('How far I can comfortably go now', 'now', 6), F('First 10-mile hike planned for', 'first', 6)),
   T('w', [('Planned distance or time', 'p', 20), ('Hills, pack or other training', 't', 24), ('What I did', 'd', 24), ('How my feet and body felt', 'f', 24)], 12, num=True, first='Week', more=True, h='.42in'),
   P('Use as many weeks as you need. The requirement doesn\'t set a number.'),
   R(F('How I\'ll take care of rest, water, socks and footwear', 'care', 6, 2), F('How I\'ll build up from 10 miles to 20', 'long', 6, 2))],
  tips=['Increase a little at a time and keep rest days in the plan. Stop and tell an adult if you have chest pain, dizziness or pain that doesn\'t go away.'])

S('hike-plan', 'Hike plan', 'Route, clothing and equipment, and trail lunch for each of your five hikes, ready to share before you start.',
  [('hiking', '4', '4')],
  'before each of four 10-mile hikes and one 20-mile hike, write a hike plan with map routes, a clothing and equipment list, and a list of items for a trail lunch. Share it with your counselor or a designee for approval before you start.',
  [R(F('Hike date', 'date', 3), F('Start time', 'st', 3), F('Expected finish', 'fi', 3), F('Total miles', 'mi', 3, kind='num'), F('Start point', 'a', 6), F('End point', 'b', 6), F('Who\'s hiking, including adults', 'who', 12)),
   H('Route', 'Attach your map with the route marked.'), T('leg', [('From', 'f', 25), ('To', 't', 25), ('Miles', 'd', 12, 'num'), ('Trail or road, and what to watch for', 'l', 38)], 12, more=True, foot=['Total miles', OUTPUT('leg.*.d'), '']),
   TICKS('mapok', ['Map with the route marked is attached'], 1),
   BRK(), HALF([H('Clothing and equipment'), T('g', [('Item', 'i', 80), ('Packed', 'k', 20, 'check')], 20, more=True)], [H('Trail lunch and snacks'), T('l', [('Item', 'i', 80), ('Packed', 'k', 20, 'check')], 9, more=True), BOX('Water: how much, and where to refill', 'water', 3), BOX('Weather forecast and turn-back rule', 'wx', 3)]),
   BOX('If someone gets hurt: the way out, and how we\'d get help', 'help', 2),
   HAND('Counselor or designee who approved this plan before the hike', 'Date')],
  copies=HIKES, second='Date written', tips=['The signature line is for a pen. Your counselor may prefer to approve by email or message, and that\'s fine.', 'Easy to forget: medicine, sun protection, a bathroom kit and feminine hygiene products.', 'After the hike, fill in the matching [hike report](hike-report.html).'])

S('hike-report', 'Hike report', 'A short report for each of your five hikes, while you still remember it.',
  [('hiking', '5', '5')],
  'after each hike, write a short report with the date, a description or map of the route, the weather, interesting things you saw, and any challenges and how you overcame them. You can add what you learned about yourself, the outdoors or the people you hiked with.',
  [R(F('Hike date', 'date', 4), F('Miles', 'mi', 4, kind='num'), F('Start and finish times', 'time', 4)),
   BOX('The route we covered', 'route', 2), DRAW('Sketch map, or attach your own', '1.5in'),
   BOX('Weather', 'wx', 1), BOX('Interesting things I saw', 'saw', 3), BOX('Challenges, and how I overcame them', 'hard', 3), BOX('What I learned about myself, the outdoors or others (optional)', 'learn', 2)],
  copies=HIKES, second='Date written')

S('ride-log-road', 'Road ride log', 'Dates, routes and sights for your six road rides, and the plan for 50 miles.',
  [('cycling', '6, Option A', '6A2')],
  'on roads away from main highways, take two rides of 10 miles, two of 15 miles and two of 25 miles, and make a report with dates, routes and interesting things you saw. Then do one: lay out a 50-mile trip on a road map and ride it in eight hours or less, or ride an organized tour of at least 50 miles in eight hours or less and use the cue sheet to make a map.',
  [H('Six rides'), T('r', [('Date', 'd', 12), ('Route', 'r', 30), ('Miles ridden', 'm', 10, 'num'), ('Riding buddy', 'b', 12), ('Interesting things I saw', 's', 24)], ['10 miles', '10 miles ', '15 miles', '15 miles ', '25 miles', '25 miles '], first='Ride', h='.95in'),
   BRK(), H('50 miles in eight hours or less'), TICKS('opt', ['My own route, laid out on a road map', 'An organized bike tour with a cue sheet'], 2),
   R(F('Date', 'd50', 3), F('Start time', 's50', 3), F('Finish time', 'f50', 3), F('Miles', 'm50', 3, kind='num')),
   T('q', [('At mile', 'm', 12, 'num'), ('Turn or go', 't', 18), ('Onto this road or trail', 'r', 40), ('Watch for', 'w', 30)], 16, more=True, h='.29in'),
   R(F('Rest, food and water stops', 'stop', 6, 2), F('Backup plan for a breakdown or bad weather', 'back', 6, 2))],
  tips=['The badge needs a cycle you power yourself. Electric bikes don\'t count.', 'Use the buddy system on every ride.'])

S('ride-log-trail', 'Trail ride log', 'Dates, trails and sights for your six trail rides, and the plan for 22 miles.',
  [('cycling', '6, Option B', '6B4')],
  'on approved trails, take two rides of 2 miles, two of 5 miles and two of 8 miles, and make a report with dates, routes and interesting things you saw. Then lay out a 22-mile trip on a trail map, away from main highways, and complete it in one day. You can use more than one trail system.',
  [H('Six rides'), T('r', [('Date', 'd', 12), ('Trail and route', 'r', 30), ('Miles ridden', 'm', 10, 'num'), ('Riding buddy', 'b', 12), ('Interesting things I saw', 's', 24)], ['2 miles', '2 miles ', '5 miles', '5 miles ', '8 miles', '8 miles '], first='Ride', h='.95in'),
   BRK(), H('22 miles in one day'),
   R(F('Date', 'd22', 4), F('Start time', 's22', 4), F('Finish time', 'f22', 4)),
   T('q', [('Trail or section', 't', 34), ('Miles', 'm', 12, 'num'), ('Hills, surface and obstacles', 'h', 30), ('Where to turn', 'w', 24)], 12, more=True, foot=['Total miles', OUTPUT('q.*.m'), '', '']),
   R(F('Is the trail open and fit to ride? How I checked', 'open', 6, 2), F('Backup plan for a breakdown, injury or bad weather', 'back', 6, 2), F('Rest, food and water stops', 'stop', 12))],
  tips=['The badge needs a cycle you power yourself. Adaptive cycles, hand cycles, recumbents and tricycles count for this option. Electric bikes don\'t.'])

S('orienteering-report', 'Orienteering event report', 'One report for each of your three events: route, lost time and what to work on.',
  [('orienteering', '7b', '7b')],
  'after each of three events, write a report with a copy of the master map and control description sheet, a copy of the route you took, a discussion of how you could improve your time between control points, and a list of your major weaknesses on the course and what you could do to improve.',
  [R(F('Event and place', 'ev', 6), F('Event date', 'date', 3), F('My time', 'time', 3)),
   TICKS('kind', ['Cross-country course (at least one of the three must be)', 'Score or other course', 'Master map and control descriptions attached', 'My route is drawn on a copy of the map'], 2),
   H('Between controls'), T('c', [('Control or leg', 'c', 14), ('How I went', 'r', 32), ('Time', 't', 12), ('Where I lost time, and how to save it', 'l', 42)], 14, more=True, h='.36in'),
   BRK(), BOX('How I could improve my time between control points', 'imp', 8),
   H('My major weaknesses on this course'), T('w', [('Weakness', 'w', 44), ('What I\'ll do to improve', 'd', 56)], 6, more=True, h='.55in')],
  copies=['Event 1', 'Event 2', 'Event 3'], second='Date written')

# =============== cooking ===============
S('activity-energy', 'Five days of activity and energy', 'What you did each day, how much energy it called for, and one day of meals that fits.',
  [(COOK, '2c', '2c')],
  'track your daily level of activity and your daily caloric need based on that activity for five days. Then, using MyPlate, discuss an appropriate one-day meal plan for yourself with your counselor.',
  [H('Five days'), T('d', [('Date', 'd', 13), ('School, sports, Scouting, chores, rest', 'a', 41), ('How active: low, medium or high', 'l', 18), ('Calorie need for that day', 'c', 18)], 5, num=True, first='Day', h='.45in'),
   BOX('What I notice about active days and quiet days', 'see', 1),
   H('One day of meals for me', 'Choose foods you like and can get. Cover the food groups over the whole day.'),
   T('m', [('Fruits and vegetables', 'v', 24), ('Grains', 'g', 18), ('Protein foods', 'p', 20), ('Dairy or fortified soy', 'd', 22)], ['Breakfast', 'Lunch', 'Dinner', 'Snacks and drinks'], first='Meal', h='.45in'),
   BOX('Questions for my counselor', 'q', 1)],
  tips=['Work out the calorie need with a parent, guardian or your counselor. The [MyPlate Plan](https://www.myplate.gov/myplate-plan) tool from the USDA gives one by activity level.',
        'This is about having enough fuel for what you do. Growing Scouts need plenty, and everyone\'s number is different. It isn\'t a limit or a score.', HEART_TIP])

S('home-menu', 'Three days of home menus', 'Nine meals and a dessert, with equipment, a shopping list and the cost of each meal.',
  [(COOK, '4a and 4b', '4a')],
  'using MyPlate or the current USDA model, plan three full days of meals (three breakfasts, three lunches and three dinners) plus one dessert, for yourself and at least one adult. Keep special needs and food safety in mind, list the equipment and utensils, find recipes, make a shopping list with amounts, and work out the cost of each meal.',
  [R(F('How many people, including me', 'people', 4, kind='num'), F('Allergies and other food needs', 'needs', 8)),
   H('Menus'), T('m', [('What we\'ll eat and drink', 'm', 38), ('Equipment and utensils', 'e', 30), ('Cost of the meal', 'c', 14, 'num')], ['Day 1 breakfast', 'Day 1 lunch', 'Day 1 dinner', 'Day 2 breakfast', 'Day 2 lunch', 'Day 2 dinner', 'Day 3 breakfast', 'Day 3 lunch', 'Day 3 dinner', 'Dessert'], first='Meal', foot=['Total', OUTPUT('m.*.c', True)], h='.52in'),
   BOX('How I\'ll keep food safe and avoid cross-contamination', 'safe', 2),
   BRK(), H('Shopping list'), T('s', [('Food', 'f', 38), ('Amount', 'a', 20), ('For which meal', 'm', 26), ('Cost', 'c', 16, 'num')], 26, more=True, foot=['Total', OUTPUT('s.*.c', True)], h='.29in')],
  tips=[FOOD_TIP, 'Menus for requirements 4, 5 and 6 can\'t repeat each other, and meals you cook for this badge can\'t count for a rank or another badge.', 'Put each recipe on a [recipe card](recipe-card.html), and write what people thought on the [meal review](meal-review.html).'])

S('camp-menu', 'Camp cooking menu', 'Two breakfasts, a lunch, a dinner, a snack and a dessert for your patrol, with the cost per person.',
  [(COOK, '5a and 5b', '5a')],
  'plan two breakfasts, one lunch, one dinner, one snack and one dessert for your patrol or a group of up to eight youth, including you. Keep special needs and food safety in mind, list the equipment and utensils, adjust recipes to the group, and make a shopping list and budget that show the cost per person.',
  [R(F('Campout and dates', 'camp', 6), F('How many people', 'people', 2, kind='num'), F('Allergies and other food needs', 'needs', 4)),
   H('Menu', 'When you cook (5d), two of the four meals go on a stove, one in a skillet or Dutch oven over coals, and one in a foil pack or on a skewer.'),
   T('m', [('What we\'ll eat and drink', 'm', 35), ('How I\'ll cook it', 'h', 22), ('Equipment and utensils', 'e', 28)], ['Breakfast 1', 'Breakfast 2', 'Lunch', 'Dinner', 'Snack', 'Dessert'], first='Meal', h='.75in'),
   BOX('How I\'ll keep food safe and avoid cross-contamination at camp', 'safe', 2),
   BRK(), H('Shopping list and budget'), T('s', [('Food', 'f', 38), ('Amount', 'a', 20), ('For which meal', 'm', 26), ('Cost', 'c', 16, 'num')], 24, more=True, foot=['Total', OUTPUT('s.*.c', True)], h='.29in'),
   R(RESULT('Cost per person', 's.*.c / people', 4, True), F('Budget per person', 'budget', 4, kind='num'), RESULT('Left in the budget, per person', 'budget - s.*.c / people', 4, True))],
  tips=[FOOD_TIP, 'Menus for requirements 4, 5 and 6 can\'t repeat each other, and meals you cook for this badge can\'t count for a rank or another badge.', 'Put each recipe on a [recipe card](recipe-card.html). Scouting America\'s Cooking page also links a meal planner spreadsheet.'])

S('trail-menu', 'Trail and backpacking menu', 'One day of light meals that need no refrigeration, for three to five people.',
  [(COOK, '6a, 6b and 6c', '6a')],
  'plan one breakfast, one lunch, one dinner and one snack for three to five people, including you, for a trail hike or backpacking trip. Meals must consider weight and need no refrigeration. List equipment and utensils, make a shopping list with amounts and the cost of each meal, and plan how to repackage food to cut bulk, weight and garbage.',
  [R(F('Trip and date', 'trip', 6), F('How many people (3 to 5)', 'people', 2, kind='num'), F('Allergies and other food needs', 'needs', 4)),
   H('Menu'), T('m', [('What we\'ll eat and drink', 'm', 42), ('Equipment and utensils', 'e', 30), ('Cost of the meal', 'c', 14, 'num')], ['Breakfast', 'Lunch', 'Dinner', 'Snack'], first='Meal', foot=['Total', OUTPUT('m.*.c', True)], h='1in'),
   BRK(), H('Shopping list and repackaging'), T('s', [('Food', 'f', 28), ('Amount', 'a', 15), ('For which meal', 'm', 17), ('Cost', 'c', 11, 'num'), ('How I\'ll repackage it', 'r', 29)], 20, more=True, foot=['Total', OUTPUT('s.*.c', True), ''], h='.33in'),
   BOX('How much garbage we\'ll carry out, and in what', 'trash', 1)],
  tips=[FOOD_TIP, 'Menus for requirements 4, 5 and 6 can\'t repeat each other, and meals you cook for this badge can\'t count for a rank or another badge.'], second='Date')

S('meal-review', 'Meal review', 'What the people you served thought, what you thought, and what you\'d change.',
  [(COOK, '4e and 4f, 5f, 6e', '4d')],
  'after each meal, have someone you served evaluate its presentation and taste, then evaluate your own meal. Discuss what you learned with your counselor, including changes that would have made it better. At home (4e), an adult also verifies the preparation to your counselor.',
  [T('r', [('Meal and date', 'm', 15), ('Cooking method', 'h', 12), ('Ready at: planned, actual', 't', 11), ('They said about how it looked', 'p', 16), ('They said about how it tasted', 's', 16), ('My own review', 'o', 15), ('What I\'d change', 'c', 15)], 6, more=True, h='.62in'),
   R(F('How planning and preparation helped, or would have', 'plan', 8, 2), F('Adult who can verify my home cooking (4e)', 'adult', 4, 2))],
  land=True, copies=['Home meals (4)', 'Camp meals (5)', 'Trail meals (6)'],
  tips=['Requirement 4 asks for at least five of the ten cooking methods across your breakfast, lunch, dinner and dessert. The method column helps you count.'])

# =============== family, fitness and money ===============
S('chore-record', '90-day chore record', 'Tick each chore on each day for 90 days. The sheet counts for you.',
  [('family-life', '3', '3')],
  'list your regular home duties or chores (at least five), do them for 90 days, and keep a record of how often you do each one. Then discuss with your counselor the effect your chores had on your family.',
  [R(F('First day', 'start', 3, kind='date'), F('How I chose these chores with my family', 'how', 9)),
   P('Write your chores in the first block, then tick a box each time you do one. If a chore isn\'t daily, tick only the days you did it.'),
   DAYGRID('c', 8, 90, 30),
   BOX('The effect my chores had on my family', 'effect', 2)],
  land=True, tips=['Regular doesn\'t have to mean every day. Taking out recycling once a week is a regular chore.', 'Include care you already give, such as watching a sibling, helping a grandparent or interpreting for a relative.', 'You need at least five chores. There\'s room for eight.'])

S('family-meeting', 'Family meeting agenda', 'An agenda for the seven topics, for one meeting or several.',
  [('family-life', '6b', '6b')],
  'prepare an agenda with the topics below, review it with a parent or guardian, then carry out one or more family meetings.',
  [R(F('Reviewed with my parent or guardian on', 'rev', 6), F('Who will lead', 'lead', 6)),
   T('t', [('How I\'ll open the topic', 'q', 40), ('Meeting date', 'd', 14), ('Done', 'k', 8, 'check')],
     ['Scout Oath and Law|how living them contributes to our family life', 'Dangers and addictions facing youth|such as mental health challenges, tobacco, alcohol, drugs, debt and social media', 'Growing up|with a parent or guardian: how changes in the body can affect choices as you mature', 'Money|personal and family finances', 'A crisis in the family|and whom you can turn to for support', 'Technology|and its effect on our family', 'Etiquette and manners|'],
     first='Topic', h='.72in'),
   R(F('How we\'ll make sure everyone gets to speak', 'turn', 6, 2), F('What we\'ll do next', 'next', 6, 2)),
   P('If you or someone in your family isn\'t safe, tell an adult you trust now. Call 911 in an emergency. Call or text 988 for a mental health crisis.')],
  tips=['Write how you\'ll start the talk, not private family matters. What your family says stays with your family.', 'Your family is whoever you count as family. One other person is enough for a meeting.', 'The third topic is a private talk with a parent or guardian. Plan it for a separate time if you like.'], second='Date')

S('fitness-program', '12-week fitness program', 'Your test results, a 12-week outline to get approved, and room to test again every four weeks.',
  [(PF, '6a, 7 and 8', '6a')],
  'do the aerobic, flexibility and muscular strength tests in the merit badge pamphlet, record the results and pick areas to improve. Outline a 12-week program using the pamphlet\'s endurance, intensity and warm-up guidelines, and have it approved by your counselor and a parent or guardian before you begin. Repeat the tests every four weeks, and again after week 12.',
  [H('Test results', 'Follow the pamphlet for how to do each test. Curl-ups are required for strength, along with pushups or pull-ups, or both.'),
   T('t', [('Start', 'a', 15), ('Week 4', 'b', 15), ('Week 8', 'c', 15), ('Week 12', 'd', 15)], ['Date|', 'Aerobic: 1-mile run or walk|minutes and seconds', 'Flexibility: sit-and-reach|centimeters', 'Strength: curl-ups|in 60 seconds', 'Strength: pushups|in 60 seconds', 'Strength: pull-ups|in 60 seconds'], first='Test'),
   BOX('Areas I want to improve', 'areas', 5),
   BRK(), H('My 12-week outline', 'Build up a little at a time and put rest days in the plan.'),
   T('w', [('Days', 'd', 16), ('Warm-up', 'u', 18), ('Aerobic: what, how long, how hard', 'a', 22), ('Strength', 's', 18), ('Flexibility', 'f', 18)], 12, num=True, first='Week', h='.37in'),
   HAND('Counselor, before I begin', 'Date', 'Parent or guardian, before I begin', 'Date'),
   H('After week 12'), R(F('What improved, and what helped', 'imp', 6, 2), F('What this experience meant to me', 'mean', 6, 2), F('My long-term plans for staying fit', 'long', 12, 2))],
  tips=['Get your physical exam (requirement 1a) before you start.', 'If a test or exercise doesn\'t fit your body or your health, ask your counselor and health-care provider what to do instead before you begin.', 'Stop and tell an adult if you have chest pain, dizziness, trouble breathing or sharp pain.', HEART_TIP])

S('fitness-log', '12-week fitness log', 'What you did in each workout, and how your three healthy eating goals went each week.',
  [(PF, '8', '8')],
  'complete your 12-week program and keep a log of your activity (how long, how far, how many repetitions, your exercise heart rate and so on) and a log of your weekly healthy eating goals.',
  [H('Activity log'), T('a', [('Date', 'd', 11), ('Activity', 'a', 25), ('How long', 't', 12), ('How far', 'f', 12), ('Reps', 'r', 10), ('Heart rate', 'h', 11), ('Notes', 'n', 19)], 23, more=True, h='.29in'),
   BRK(), T('b', [('Date', 'd', 11), ('Activity', 'a', 25), ('How long', 't', 12), ('How far', 'f', 12), ('Reps', 'r', 10), ('Heart rate', 'h', 11), ('Notes', 'n', 19)], 30, more=True, h='.29in', caption='Activity log, continued'),
   BRK(), H('Healthy eating goals, week by week', 'Copy your three goals from requirement 6b. Then say how each one went.'),
   R(F('Goal 1', 'g1', 4, 2), F('Goal 2', 'g2', 4, 2), F('Goal 3', 'g3', 4, 2)),
   T('g', [('Goal 1', 'a', 23), ('Goal 2', 'b', 23), ('Goal 3', 'c', 23), ('What helped', 'h', 21)], 12, num=True, first='Week', h='.44in'),
   BOX('How well I met my goals over the 12 weeks', 'sum', 2)],
  tips=['Write only what fits the activity. A swim has a distance, pushups have reps.', 'Your outline and test results go on the [12-week fitness program](fitness-program.html).', HEART_TIP])

S('eating-notes', 'Three-day food and drink notes', 'Notice what you eat and drink for three days, then choose three goals.',
  [(PF, '6b', '6b')],
  'keep track of what you eat and drink for three days, then choose three healthy eating goals you want to work on.',
  [T('m', [('Day 1', 'a', 27), ('Day 2', 'b', 27), ('Day 3', 'c', 27)], ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Water and other drinks'], first='', h='.78in'),
   BOX('Patterns I notice, such as how my energy changes or which foods I have most often', 'see', 2),
   H('Three goals', 'Pick things to add or do more often, like a fruit at lunch or a glass of water after practice.'),
   T('g', [('My goal', 'g', 48), ('How I\'ll make it easy to do', 'h', 44)], 3, num=True, h='.4in')],
  tips=['Write what you had, in plain words. You don\'t need amounts, calories or labels like good and bad.', 'Three ordinary days work best, holidays and fasting days aside.', HEART_TIP], second='Date')

S('savings-plan', 'Savings plan and shopping strategy', 'A written plan for how your family could save for a big purchase, and a strategy for buying it well.',
  [(PM, '1b and 1c', '1b')],
  'write a plan that tells how your family would save money for a major expense. Then write a shopping strategy: find out the quality of the item from consumer publications or rating systems, compare prices from at least two sources, and think about sales, coupons, alternatives and buying used.',
  [R(F('The purchase', 'item', 6), F('About what it costs', 'cost', 3, kind='num'), F('We\'d like it by', 'by', 3)),
   H('How we\'d save'), T('s', [('Where the money would come from', 'w', 44), ('How much each time', 'a', 20), ('How often', 'o', 16), ('Total by our date', 't', 20, 'num')], 5, more=True, foot=['Total saved', OUTPUT('s.*.t', True)]),
   R(RESULT('Still to save', 'cost - s.*.t', 4, True), F('Other family needs that come first, and how the plan allows for them', 'needs', 8, 2), F('Discussed with my family on', 'fam', 6), F('Discussed with my counselor on', 'coun', 6)),
   H('Quality', 'Use consumer publications or rating systems.'), T('q', [('Source', 's', 34), ('What it says about quality', 'w', 66)], 3, more=True, h='.42in'),
   H('Prices', 'At least two different price sources.'), T('p', [('Store or source', 's', 26), ('New or used', 'n', 12), ('Price', 'p', 14, 'num'), ('Tax, delivery, warranty', 'x', 22), ('Sale or coupon', 'd', 26)], 4, more=True),
   R(F('Alternatives: borrow, rent, repair, another model', 'alt', 6, 2), F('Should we wait for a sale? Why?', 'wait', 6, 2), F('My recommendation', 'rec', 12, 2))],
  tips=['Your family doesn\'t have to buy anything, and you don\'t have to share what they earn. Made-up amounts work if your counselor agrees.'])

G = [('Income', 'i', ['Allowance', 'Gifts', 'Wages', '']), ('Expenses', 'e', [''] * 6), ('Savings', 's', [''] * 2)]
S('budget-13-week', '13-week budget and money record', 'Plan 13 weeks of income, expenses and savings, record what really happened, and compare the two.',
  [(PM, '2', '2a')],
  'prepare a budget of your expected income, expenses and savings for 13 weeks in a row, and say how you\'d balance it or use what\'s left. Then record your actual income, expenses and savings for the same 13 weeks, and compare.',
  [H('Before you fill in the numbers'),
   R(F('Week 1 starts on', 'w1', 4), F('Week 13 ends on', 'w13', 4), F('What I\'m saving for', 'goal', 4)),
   BOX('What\'s coming up in these 13 weeks that brings in money or costs money', 'ahead', 3),
   H('After you fill in the budget'),
   R(F('If expenses are more than income, how I\'ll balance the budget', 'bal', 6, 5), F('If income is more than expenses, how I\'ll use the extra', 'ext', 6, 5)),
   BRK(), H('My budget: what I expect'),
   MONEYGRID('b', G, 13),
   BRK(), H('My record: what really happened'), MONEYGRID('a', G, 13, names_from='b'),
   BRK(), H('Compare'),
   ''.join(['<table class="tb"><colgroup><col style="width:28%"><col style="width:16%"><col style="width:16%"><col style="width:16%"><col style="width:24%"></colgroup><thead><tr><th scope="col">Line</th><th scope="col">Budget, 13 weeks</th><th scope="col">Actual, 13 weeks</th><th scope="col">Actual minus budget</th><th scope="col">Why</th></tr></thead><tbody>'] +
           ['<tr><th scope="row">%s</th><td class="o" data-l="Budget, 13 weeks">%s</td><td class="o" data-l="Actual, 13 weeks">%s</td><td class="o" data-l="Actual minus budget">%s</td><td data-l="Why"><span class="g" data-v=""><textarea rows="1" data-k="why.%s%d" aria-label="%s, why" autocomplete="off"></textarea></span></td></tr>' % (
               nm or '<div class="echo" data-echo="b%s.%d.name"></div>' % (g, i), OUTPUT('b%s.%d.*' % (g, i), True), OUTPUT('a%s.%d.*' % (g, i), True), OUTPUT('a%s.%d.* - b%s.%d.*' % (g, i, g, i), True), g, i, nm or '%s line %d' % (t, i + 1))
            for t, g, names in G for i, nm in enumerate(names)] + ['</tbody></table>']),
   R(F('When my budget worked', 'ok', 4, 3), F('When it didn\'t', 'no', 4, 3), F('What I\'d do differently next time', 'diff', 4, 3))],
  land=True, tips=['Name your expenses and savings in the first column. The names carry over to the next pages.', 'Small amounts are fine, and so is money you give away. If you have little or no income right now, ask your counselor how they\'d like you to do this one.', 'Use whole dollars or dollars and cents, without account numbers. Income or savings that come from gifts, tips or odd jobs count.', 'The merit badge pamphlet has forms for this too, and the requirement lets you use those, your own or a computer version.'])

DAYS7 = ['Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.', 'Sun.']
S('week-planner', 'One-week planner and diary', 'A to-do list in order of importance, a seven-day schedule, and a diary of how the week really went.',
  [(PM, '8a, 8b and 8c', '8a')],
  'write a to-do list for the coming week in order of importance, make a seven-day schedule with your set activities and the times you\'ll do your to-dos, then follow it for a week and keep a daily diary of when you finished each task compared to when you planned to.',
  [H('To-do list (8a)', 'Number 1 is the most important to you.'),
   HALF([T('t', [('Task', 't', 62), ('Due', 'd', 26)], 7, num=True)], [T('u', [('Task', 't', 62), ('Due', 'd', 26)], ['8', '9', '10', '11', '12', '13', '14'], first='No.')]),
   BRK(), H('Seven-day schedule (8b)', 'Put in set activities first, such as school, practice, jobs, chores, Scouts, worship and clubs. Then fit in your to-dos.'),
   T('s', [(d, 'd%d' % i, 12.5) for i, d in enumerate(DAYS7)], ['Before school', 'Morning', 'Midday', 'After school', 'Evening', 'Night'], first='Time', h='.86in'),
   BRK(), H('Daily diary (8c)'), T('d', [('Day', 'd', 9), ('Task I finished', 't', 28), ('Planned for', 'p', 15), ('Really done', 'r', 15), ('What happened', 'w', 33)], 16, more=True, h='.29in'),
   R(F('When my schedule worked', 'ok', 4, 2), F('When it didn\'t', 'no', 4, 2), F('What I\'d change next time (8d)', 'diff', 4, 2))],
  land=True, second='Week of', tips=['Start the week on any day. If your schedule isn\'t a school schedule, use the time rows that fit you.'])

S('project-plan', 'Project plan on paper', 'Goal, timeline, resources and budget for a project you plan but don\'t have to carry out.',
  [(PM, '9', '9a')],
  'prepare a written project plan with the outcome you want: define the project and goal, make a timeline of the steps from start to finish, describe the project, list resources and how each one helps, and make a budget. It\'s a project on paper, not a real one.',
  [R(F('Project', 'name12', 12)),
   BOX('What the project is, and my goal (9a)', 'goal', 2), BOX('The outcome I want: how I\'d know it worked', 'out', 2),
   H('Timeline (9b)'), T('t', [('Step', 's', 46), ('Start', 'a', 14), ('Finish', 'b', 14), ('Who', 'w', 18)], 8, num=True, more=True, first='Step'),
   BOX('Describe the project (9c)', 'desc', 4),
   BRK(), H('Resources (9d)', 'People, places, tools, supplies, information.'), T('r', [('Resource', 'r', 40), ('How it helps me reach the goal', 'h', 60)], 8, more=True, h='.4in'),
   H('Budget (9e)'), T('b', [('Item', 'i', 44), ('How many', 'n', 16, 'num'), ('Cost', 'c', 18, 'num'), ('How it would be paid for', 'p', 22)], 9, more=True, foot=['Total cost', OUTPUT('b.*.c', True), '']),
   BOX('What could go wrong, and my backup plan', 'risk', 2)], second='Date',
  tips=['Ideas: a camping trip, a service project, a school or religious event, or a yearly patrol plan.', 'This isn\'t the Eagle Scout service project. That one needs the official workbook.', 'In the budget, write the total cost of each line.'])

# =============== communication ===============
S('communication-log', 'One-day communication log', 'Every way you communicate in one day, and for how long.',
  [('communication', '1, option (a)', '1')],
  'for one day, keep a log of your communication activities: the time and the different ways you spend it, such as talking in person, listening to teachers, podcasts or radio, watching TV, social media, reading, and any device. Then discuss what it shows and how you could improve.',
  [T('l', [('Time', 't', 13), ('Minutes', 'm', 11, 'num'), ('How: talk, sign, listen, read, watch, text, post', 'h', 33), ('Sending, receiving or both', 's', 17), ('What it was for', 'w', 26)], 16, more=True, foot=['Total minutes', OUTPUT('l.*.m'), '', '', ''], h='.29in'),
   R(F('What my log shows about communication in my life', 'see', 6, 3), F('Ways I could communicate better', 'imp', 6, 3))],
  tips=['Leave out other people\'s names and private messages. "Friend" or "teacher" is enough.'], second='Day logged')

S('listening-journal', 'Three-day listening journal', 'What you listened to over three days, with an example of all four kinds of listening.',
  [('communication', '1, option (b)', '1')],
  'for three days, keep a journal of your listening experiences. Identify one example each of listening to get information, to be persuaded, to appreciate or enjoy something, and to understand someone\'s feelings.',
  [''.join(H('Day %d' % d) + T('d%d' % d, [('When and where', 'w', 22), ('What I listened to', 'l', 36), ('Why I was listening', 'y', 20), ('What I noticed', 'n', 22)], 5, more=True, h='.33in') for d in (1, 2, 3)),
   H('One example of each kind'), T('k', [('My example', 'e', 42), ('How well I listened, and how I know', 'h', 32)], ['To get information', 'To be persuaded', 'To appreciate or enjoy', 'To understand someone\'s feelings'], first='Kind of listening', h='.42in')],
  tips=['Listening can be with your ears, your eyes or both. Sign language and captions count.', 'When someone shares feelings with you, write what you did to understand, not what they told you.'])

S('teaching-plan', 'Teaching plan', 'Plan a lesson with Teaching EDGE, get your teaching aids ready, and check what the learner learned.',
  [('communication', '6', '6'), ('first-aid', '14', '14'), ('artificial-intelligence', '7, lesson option', '7')],
  'plan how you\'ll teach a skill or topic, prepare teaching aids, teach it, and find out whether the person learned it. First Aid asks you to use EDGE. The Artificial Intelligence option is a short lesson on AI for your patrol or a group of Scouts.',
  [R(F('What I\'ll teach', 'what', 7), F('To whom, and how many', 'who', 5), F('When and where', 'when2', 6), F('Discussed with or approved by my counselor on', 'ok', 6), F('By the end, the learner will be able to', 'goal', 12, 1)),
   H('The lesson'), T('e', [('What I\'ll say and do', 's', 46), ('Teaching aid', 'a', 20), ('Minutes', 'm', 10, 'num')], ['Explain|how it\'s done and why', 'Demonstrate|show the steps', 'Guide|let them practice with help', 'Enable|let them do it alone'], first='EDGE', h='.56in', foot=['Total minutes', '', OUTPUT('e.*.m')]),
   R(F('Teaching aids to make or gather', 'aids', 6, 2), F('How I\'ll make it work for everyone who\'s learning', 'all', 6, 2)),
   BOX('How I\'ll check that they learned it', 'chk', 1), BOX('Afterward: what they learned, and what I\'d change', 'after', 2)],
  copies=['Lesson 1', 'Lesson 2', 'Lesson 3'], second='Date',
  tips=['For the Artificial Intelligence option, plan in an age-appropriate explanation of AI made with an AI tool, examples from daily life and work, and an interactive demonstration. Check your guide for the full list.'])

S('program-plan', 'Program and script plan', 'Run order, script and jobs for a court of honor, campfire program or interfaith service.',
  [('communication', '8', '8')],
  'plan a troop or crew court of honor, campfire program or interfaith worship service. Have the patrol leaders\' council approve it, then write the script, prepare the program, and serve as master of ceremonies.',
  [TICKS('kind', ['Court of honor', 'Campfire program', 'Interfaith worship service'], 3),
   R(F('Date and time', 'dt', 4), F('Place', 'pl', 4), F('Approved by the patrol leaders\' council on', 'plc', 4)),
   H('Run order'), T('r', [('Time', 't', 10), ('Part of the program', 'p', 26), ('Who', 'w', 18), ('What I\'ll say to lead into it', 's', 32), ('Needed', 'n', 14)], 13, more=True, h='.44in'),
   BRK(), R(F('My opening words', 'open', 6, 9), F('My closing words and thank-yous', 'close', 6, 9), F('Printed program, music, awards, lights and seating', 'prep', 6, 5), F('Backup plan for weather or a missing person', 'back', 6, 5))],
  tips=['For an interfaith service, invite people of different faiths and of none to help plan, and choose words everyone can share.', 'Check how to say each name before you\'re on stage. Ask about access for anyone who uses a wheelchair, hearing aids or an interpreter.'], second='Date')

# =============== emergency preparedness ===============
FIVE = [('Prevention', 'a', 17), ('Protection', 'b', 17), ('Mitigation', 'c', 16), ('Response', 'd', 17), ('Recovery', 'e', 16)]
S('emergency-chart', 'Ten emergencies chart', 'Prevention, protection, mitigation, response and recovery for 10 emergency situations.',
  [(EP, '2b', '2b')],
  'with a chart, a spreadsheet or another method your counselor approves, show that you understand all five parts of emergency preparedness (prevention, protection, mitigation, response and recovery) for 10 situations from the official list. Then discuss it.',
  [FLOW(), H('My chart'), T('c', [('Situation', 's', 17)] + FIVE, 10, h='.9in'),
   H('Choose 10 of these'), UL(['Stovetop or oven fire', 'Flammable liquid fire at home', 'Gas leak at home or near outdoor cooking', 'Food poisoning', 'Automobile crash', 'Vehicle stalled in the desert', 'Vehicle trapped in a blizzard', 'Injury in the backcountry', 'Boating or water accident', 'Toxic chemical spill or release', 'Nuclear power plant emergency', 'Fire or explosion in a public place', 'Violence in a public place', 'Wildland fire', 'Avalanche, snowslide or rockslide', 'Earthquake', 'Tsunami', 'Major flood or flash flood with a water outage', 'Hurricane with a power outage', 'Tornado', 'Lightning storm'])],
  land=True, tips=['Start with the ones most likely where you live.', 'Short notes are enough. You\'ll do the explaining out loud.', 'If one of these has happened to you or feels too close, choose another.'])

S('activity-prevention-plan', 'Emergency prevention plan for an activity', 'One plan for each of five family activities away from home.',
  [(EP, '4b', '4b')],
  'make emergency prevention plans for five family activities outside the home, as approved by your counselor. Each one needs an analysis of possible hazards, what you propose to do to prevent, protect from, mitigate, respond to and recover from emergencies, and your reasons.',
  [R(F('Activity', 'act', 5), F('Place', 'place', 4), F('Approved by my counselor on', 'ok', 3)),
   T('h', [('Possible hazard', 'h', 15), ('Prevent', 'a', 14), ('Protect', 'b', 14), ('Mitigate', 'c', 14), ('Respond', 'd', 15), ('Recover', 'e', 14), ('My reasons', 'y', 14)], 5, more=True, h='.7in'),
   R(F('Where we\'d meet, the nearest exits and where to get help', 'meet', 12, 1))],
  land=True, copies=['Activity %d' % i for i in range(1, 6)], second='Date',
  tips=['Examples: a picnic in a park, a movie, a worship service, a day at the beach, a trip to see a relative, a ball game or a concert.', 'Requirement 4 gives you a choice. If you do 4a, the home inspection, use the checklist in the pamphlet or one your counselor approves.'])

S('mobilization-plan', 'Troop mobilization plan', 'How your troop would gather and help when it\'s called for emergency service.',
  [(EP, '9b', '9b')],
  'write a plan for mobilizing your troop when it\'s needed for emergency service. If your troop already has a plan, present that one and tell your part in making it work.',
  [R(F('Troop', 'troop', 4), F('Who can ask us to help', 'ask', 4), F('Adult leader who decides', 'adult', 4)),
   BOX('How the call goes out: who contacts whom, and the backup if phones are down', 'call', 3),
   R(F('Where we gather', 'where', 6), F('Second place, if we can\'t use the first', 'where2', 6)),
   H('Jobs'), T('j', [('Job', 'j', 34), ('Who', 'w', 26), ('Backup', 'b', 20), ('Training needed', 't', 20)], 10, more=True),
   BRK(), HALF([BOX('What each Scout brings', 'bring', 5), BOX('Troop gear', 'gear', 5)], [BOX('Check-in, buddies and check-out', 'safe', 5), BOX('How parents and guardians say yes, and how Scouts get there and home', 'perm', 5)]),
   R(F('Work we can do safely, and work we leave to trained adults', 'work', 6, 3), F('How we fit under the person in charge at the scene', 'ics', 6, 3), F('My part in the plan', 'mine', 6, 2), F('When we practice', 'prac', 6, 2)),
   HAND('Contact list: write names and phone numbers by hand, or attach your troop\'s own list', full=True)],
  tips=['Personal items to put on the list of what each Scout brings: medicine, water, food and feminine hygiene products.', 'Don\'t type phone numbers or addresses here. Your troop already keeps those safely.'], second='Date')

# =============== citizenship, environment and technology ===============
CC, ES, SU = 'citizenship-in-the-community', 'environmental-science', 'sustainability'
S('community-distances', 'Community places and government chart', 'Distances and travel times to key places, and who runs your local or state government.',
  [(CC, '2a and 2b', '2a')],
  'find these places on a map and record how far each is from home, with the driving time and the walking or biking time: chief government buildings, the nearest fire station, police station and hospital, parks, playgrounds, recreation areas and trails, and historical or other points of interest. Then chart how your local or state government is organized, showing the top offices and whether each is elected or appointed.',
  [H('Places (2a)'), T('p', [('Name of the place', 'n', 34), ('Distance', 'd', 13), ('Driving time', 'v', 13), ('Walking or biking time', 'w', 15)],
     ['City or town hall', 'County courthouse', 'Public works or services', 'Nearest fire station', 'Nearest police station', 'Nearest hospital', 'Park or playground', 'Recreation area or trail', 'Another park or trail', 'Historical place', 'Point of interest', 'Point of interest '], first='Kind'),
   R(F('Map or mapping tool I used', 'map', 12)),
   BRK(), H('Government chart (2b)'), R(F('Government I\'m charting: city, town, county, tribal or state', 'gov', 12)),
   T('g', [('Office', 'o', 32), ('What it does', 'w', 38), ('Elected', 'e', 10, 'check'), ('Appointed', 'a', 11, 'check')], 12, num=True, more=True),
   DRAW('Draw the chart: who reports to whom', '3.4in')],
  tips=['Don\'t write your home address on the sheet. Measure from home, but write only the distances.', 'If you can\'t walk or bike somewhere safely, say so. That\'s useful to know about a community too.'])

S('ecosystem-notes', 'Two-day ecosystem notes', 'What you see, hear and smell in one place over two days, and how it all fits together.',
  [(ES, '2a and 2b', '2a')],
  'in an area your counselor approves, observe the ecosystem by sight, sound and smell over a two-day period. Make notes on living, nonliving and formerly living parts, on interactions such as the food chain, predators, native species and invasive species, and on how people have affected it.',
  [R(F('Area', 'area', 7), F('Approved by my counselor on', 'ok', 5)),
   H('Observations'), T('o', [('Date and time', 't', 15), ('Weather', 'w', 13), ('See', 's', 28), ('Hear', 'h', 22), ('Smell', 'm', 22)], 6, more=True, h='.62in'),
   H('Parts of the ecosystem'), T('p', [('Living', 'a', 34), ('Nonliving, such as rocks', 'b', 33), ('Formerly living', 'c', 33)], 5, more=True),
   BRK(), H('How they interact'), R(F('A food chain here', 'chain', 6, 5), F('Predators and what they eat', 'pred', 6, 5), F('Native species', 'nat', 6, 5), F('Invasive species', 'inv', 6, 5), F('How human activities have affected this place', 'hum', 12, 6))],
  tips=['Visit at different times of day if you can. A schoolyard, a vacant lot or a city park is an ecosystem too.', 'Use the senses that work for you, and tell your counselor how you observed.'], second='First day')

S('pollinator-log', 'One-hour pollinator watch', 'Which pollinators visit which plants during an hour of watching.',
  [(ES, '8b', '8b')],
  'visit an area with flowering plants for an hour during pollination season and record which pollinators visit which plant. Then discuss why it matters and what Scouts can do to help.',
  [R(F('Place', 'place', 6), F('Weather', 'wx', 6), F('Start time', 'a', 6), F('End time (at least an hour later)', 'b', 6)),
   T('v', [('Plant', 'p', 30), ('Pollinator', 'q', 30), ('Visits (tally)', 'n', 18), ('What it did', 'w', 22)], 10, more=True),
   R(F('What I noticed: favorite plants, busy times', 'see', 12, 2), F('Why pollination matters', 'why', 6, 3), F('What Scouts can do to help', 'do', 6, 3))],
  tips=['Watch from a few feet away and don\'t block a flight path. If you\'re allergic to stings, plan this with a parent or guardian and have your medicine with you.'], second='Date')

S('food-waste-log', 'Two-week food waste log', 'A starting point, a plan to waste less, and two weeks of results.',
  [(SU, '3, option (c)', '3')],
  'develop a plan to reduce your household food waste in a sustainable way. Set a baseline, then track and record your results for two weeks.',
  [R(F('How I\'m measuring: pounds, cups or scrapings', 'unit', 12)),
   H('Baseline', 'Track a few ordinary days before you change anything.'), T('b', [('Date', 'd', 14), ('What was thrown out', 'w', 42), ('Amount', 'a', 14, 'num'), ('Why', 'y', 22)], 5, num=True, more=True, first='Day', foot=['Average a day', OUTPUT('avg b.*.a'), '']),
   H('My plan'), BOX('What we\'ll do differently when we shop, store, cook, serve and use leftovers', 'plan', 3),
   BRK(), H('Two weeks of results'), T('r', [('Date', 'd', 13), ('What was thrown out', 'w', 33), ('Amount', 'a', 12, 'num'), ('Where it went: compost, animals, trash', 'g', 22), ('Notes', 'n', 13)], 14, num=True, first='Day', foot=['Average a day', OUTPUT('avg r.*.a'), '', ''], h='.42in'),
   R(RESULT('Change per day (a minus sign means less waste)', 'avg r.*.a - avg b.*.a', 5), F('What worked, and what we\'ll keep doing', 'keep', 7, 2))],
  tips=['Write 0 on a day with no waste, so the average comes out right.', 'This is about food that\'s thrown out. Nobody has to finish a plate.'])

S('community-fix-plan', 'Community sustainability plan', 'One unsustainable practice where you live, and a written plan to fix it.',
  [(SU, '4, option (b)', '4')],
  'identify one unsustainable practice in your community and develop a written plan to fix it.',
  [BOX('The practice, and how I know it\'s happening', 'prob', 3), BOX('Why it isn\'t sustainable: people, money and the environment', 'why', 3),
   R(F('Who\'s affected', 'who', 6, 2), F('Who can change it', 'can', 6, 2)), BOX('My solution', 'sol', 3),
   H('Steps'), T('s', [('What needs to happen', 's', 42), ('Who', 'w', 20), ('By when', 'd', 15), ('Cost or supplies', 'c', 15)], 5, num=True, more=True, first='Step'),
   R(F('What could get in the way', 'risk', 6, 2), F('How we\'d know it worked', 'done', 6, 2))], second='Date')

S('stuff-list', 'List of 15 things I own', 'Sort 15 things into needs and wants, and decide what can go to someone else.',
  [(SU, '6, option (a)', '6')],
  'list 15 items of your personal "stuff" and classify each one as an essential need or a desirable want. Find anything extra you no longer need, working with your family if you can, and donate, repurpose or recycle what you can.',
  [T('i', [('Item', 'i', 34), ('Need', 'n', 9, 'check'), ('Want', 'w', 9, 'check'), ('Still use it', 'u', 11, 'check'), ('Keep, donate, repurpose or recycle', 'd', 29)], 15, num=True, h='.35in'),
   R(RESULT('Needs', 'n i.*.n', 3), RESULT('Wants', 'n i.*.w', 3), F('What I noticed', 'see', 6, 2), F('What I did with the things I no longer need', 'did', 12, 2))],
  tips=['Needs differ from person to person. Medicine, a hearing aid or a prayer rug can be a need.', 'Ask a parent or guardian before you give things away.'], second='Date')

S('campout-notes', 'Campout sustainability notes', 'What you and your fellow Scouts did on a campout that was sustainable, and what you could do better.',
  [(SU, '8a', '8a')],
  'on a campout or other outdoor Scouting activity, make notes on the sustainability practices you and your fellow Scouts use. Look at transportation, forestry, soil conservation, water resources, habitat, buildings, campsites and sanitation, and share what you learned.',
  [R(F('Activity and place', 'act', 8), F('Date', 'date', 4)),
   T('n', [('What I saw us do', 's', 39), ('What we could do better', 'b', 39)], ['Transportation', 'Forestry', 'Soil conservation', 'Water resources', 'Habitat', 'Buildings', 'Campsites', 'Sanitation'], first='Look at', h='.64in'),
   BOX('What I learned', 'learn', 2)], second='Date written')

S('room-wiring-plan', 'Room wiring plan', 'Squared paper for one room\'s lights, switches and outlets, with the breaker or fuse for each.',
  [('electricity', '7', '7')],
  'make a floor plan wiring diagram of the lights, switches and outlets for a room in your home, and show which fuse or circuit breaker protects each one.',
  [R(F('Room', 'room', 6), F('Scale, such as 1 square = 1 foot', 'scale', 6)),
   DRAW('Floor plan. Mark each light, switch and outlet with a number.', '3.5in'),
   T('d', [('Light, switch or outlet', 'k', 24), ('Where it is', 'w', 34), ('Breaker or fuse number', 'b', 16), ('Breaker or fuse amps', 'a', 18)], 8, num=True, more=True, h='.29in'),
   BOX('My symbols and what they mean', 'sym', 1)],
  tips=['Draw on the printed sheet, then type the table if you like.', 'You don\'t need to open anything or touch any wiring. Have an adult with you to find which breaker controls what.', 'If you rent, ask the landlord or building manager before anyone switches off a breaker, or draw a room at your meeting place.'], second='Date')

S('ai-project-plan', 'AI project plan', 'Objectives, data and ethical questions for an AI project.',
  [('artificial-intelligence', '7, project option', '7')],
  'plan an AI project based on your interests or a community need, with the project\'s objectives, the data it requires and possible ethical concerns. Then build it and share how you made it.',
  [R(F('Project', 'proj', 7), F('Approved by my counselor on', 'ok', 5)), BOX('The interest or need behind it', 'need', 2),
   H('Objectives'), T('o', [('What the project should do', 'o', 54), ('How I\'ll know it does', 'k', 38)], 3, num=True, h='.38in'),
   H('Data'), T('d', [('Data I need', 'd', 28), ('Where it comes from', 'w', 26), ('Do I have permission?', 'p', 18), ('Who or what it leaves out', 'm', 28)], 4, more=True, h='.36in'),
   H('Ethical concerns'), T('e', [('What could go wrong or be unfair', 'c', 48), ('What I\'ll do about it', 'a', 52)], 4, more=True, h='.36in'),
   BRK(), H('Steps'), T('s', [('Step', 's', 50), ('Tool', 't', 24), ('By when', 'w', 18)], 12, num=True, more=True, first=''), BOX('How I\'ll share it, and what I learned', 'share', 5)],
  tips=['Don\'t use anyone\'s personal information, photos or voice without permission. Check a tool\'s age limit with a parent or guardian before you sign up.'], second='Date')

OFFICIAL = [
    '**Eagle Scout service project:** you must use the [Eagle Scout Service Project Workbook](https://www.scouting.org/programs/scouts-bsa/advancement-and-awards/eagle-scout-workbook/). Your references, positions and life purpose statement go with the Eagle Scout Rank Application.',
    '**Medical forms:** use the [Annual Health and Medical Record](https://www.scouting.org/health-and-safety/ahmr/) for First Aid 2a and the exam form Personal Fitness 1a names. Never put medical details on a sheet from this site.',
    '**Emergency Preparedness 3c, 4a and 9c, First Aid 2b, and Electricity 2:** use the kit and safety checklists in the merit badge pamphlet, or one your counselor approves.',
    '**Cycling 4:** use a bicycle safety checklist. Scouting America has [one you can print](https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Requirement%20Resources/Cycling/Bicycle%20Safety%20Checklist.pdf).',
    '**Camping 9c:** Scouting America has a [conservation project planning checklist](https://www.scouting.org/wp-content/uploads/2019/01/Conservation-Project-Planning-Checklist.pdf) that can help you set up the project.',
    '**Automotive Maintenance 11a:** use the operation and maintenance chart in the merit badge pamphlet.',
    '**Merit badge pamphlets** are free to download from each badge\'s page on [scouting.org](https://www.scouting.org/skills/merit-badges/all/).',
]
