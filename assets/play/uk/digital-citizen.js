/* Activities for the UK Digital Citizen guide (stages 3 and 4). Privacy settings from Thinkuknow; support numbers
   (Childline 0800 1111, under 19s) and CEOP reporting from CEOP Education; reporting tips and the 48 hours from the UK Safer
   Internet Centre; echo chambers from Internet Matters; fake news checks from Childline; advert settings and data deletion
   from the ICO. */
(function () {
  "use strict";
  SS.add('uk-dc-footprint', SS.sort({
    title: 'Who put that online?', intro: 'Every one of these puts something about you online. Did you do it, or did someone else?', take: 10,
    bins: [{ id: 'me', label: 'I shared it', hint: 'Your own post or setting' }, { id: 'them', label: 'Someone else shared it', hint: 'A friend, family, school or club' }],
    cards: [
      { t: 'A friend tags you in a beach photo', bin: 'them', why: 'Tags link your name to their post. Check who can tag you, and turn on tag review if your app has it.' },
      { t: 'Your profile picture on a gaming account', bin: 'me', why: 'You chose it. Think about whether it shows your face, school or street.' },
      { t: 'Your football club posts the team sheet with full names', bin: 'them', why: 'Clubs and schools share names and results. You or a parent or carer can ask what they post.' },
      { t: 'A family member shares a photo of you on your first day at school', bin: 'them', why: 'Family photos can show uniforms and badges. It\u2019s fine to ask them to check with you first.' },
      { t: 'You post a video live from the park', bin: 'me', why: 'Live posts show where you are right now. Post after you\u2019ve left instead.' },
      { t: 'Someone forwards a screenshot of your private message', bin: 'them', why: 'Once you send something you can\u2019t always get it back. Think before you send.' },
      { t: 'Your app shares your location with all your followers', bin: 'me', why: 'That\u2019s your setting. You can turn off location tracking or limit when it happens.' },
      { t: 'A friend checks you both in at the cinema', bin: 'them', why: 'Check-ins tell people where you are. Ask friends not to check you in.' },
      { t: 'You leave a comment on a public video', bin: 'me', why: 'Public comments can be seen by anyone and are hard to take back.' },
      { t: 'The school website shows your name next to a prize', bin: 'them', why: 'Often a nice thing, but it\u2019s still part of your footprint.' }
    ]
  }));

  SS.add('uk-dc-help', SS.story({
    title: 'The message that felt wrong', intro: 'You\u2019ve been chatting in a game with someone who says they\u2019re 13. Tonight they send a private message.',
    meters: [{ id: 'safe', label: 'Safety', start: 50 }],
    nodes: {
      start: { head: 'A new message', text: '\u201cYou\u2019re my best friend on here. Don\u2019t tell anyone we talk, OK? Send me a photo so I know you\u2019re real.\u201d How do you feel about it?', choices: [
        { t: 'Something feels off. A real friend wouldn\u2019t ask me to keep secrets', to: 'reply', ok: true, fb: 'Trust that feeling. Asking for secrets and photos are warning signs.', set: { safe: 15 } },
        { t: 'They\u2019re nice, so it\u2019s fine', to: 'reply', ok: false, fb: 'Being nice and asking you to keep it secret is a common trick. Look again.', set: { safe: -15 } }] },
      reply: { head: 'What next?', text: 'They send another message: \u201cHello?? Why are you ignoring me?\u201d', choices: [
        { t: 'Don\u2019t send a photo, and stop replying', to: 'tell', ok: true, fb: 'You don\u2019t owe them an answer or a photo.', set: { safe: 15 } },
        { t: 'Send a photo so they stop asking', to: 'tell', ok: false, fb: 'Never send photos to someone who\u2019s pressuring you. If you already have, it\u2019s not your fault: tell an adult.', set: { safe: -20 } }] },
      tell: { head: 'Who do you tell?', text: 'You feel uneasy. It\u2019s late, and you\u2019re worried you\u2019ll be in trouble for playing the game.', choices: [
        { t: 'Tell a parent, carer or another adult you trust', to: 'act', ok: true, fb: 'The important first step is to tell someone. You won\u2019t be blamed for what they did.', set: { safe: 20 } },
        { t: 'Keep it to yourself and hope it stops', to: 'tell2', ok: false, fb: 'Keeping secrets is what they want. Telling someone is how it stops.', set: { safe: -15 } }] },
      tell2: { head: 'Think again', text: 'You can\u2019t sleep. You don\u2019t want to wake anyone. What could you do?', choices: [
        { t: 'Contact Childline on 0800 1111, then tell an adult in the morning', to: 'act', ok: true, fb: 'Childline is free and confidential, for under 19s, day or night.', set: { safe: 15 } }] },
      act: { head: 'Sorting it out', text: 'Your adult is glad you told them. What do you do together?', choices: [
        { t: 'Block and report the account, and report to CEOP because they asked for photos', to: 'win', ok: true, fb: 'Block and report on the app. Under 18s can report online sexual abuse to CEOP.', set: { safe: 20 } },
        { t: 'Message them to say they\u2019re creepy', to: 'act2', ok: false, fb: 'Don\u2019t get drawn back into talking. Block and report instead.', set: { safe: -10 } }] },
      act2: { head: 'One more go', text: 'They\u2019ve replied with something nasty. Now what?', choices: [
        { t: 'Stop replying, block and report the account with your adult', to: 'win', ok: true, fb: 'Blocking ends the conversation. Reporting helps protect others too.', set: { safe: 15 } }] },
      win: { end: true, win: true, headline: 'You got help.', text: 'The account is blocked and reported. You noticed the warning signs: flattery, secrets and a request for photos. And you told someone. That\u2019s exactly what to put in the guide you make for other young people.' }
    }
  }));

  SS.add('uk-dc-feed', SS.quiz({
    title: 'Inside your feed', intro: 'Algorithms decide what you see. Choose the best answer each time.', take: 6,
    qs: [
      { q: 'What does a feed algorithm mostly learn from?', a: ['What you like, comment on, share and watch', 'What your teacher thinks you should see', 'A random pick each time'], why: 'Internet Matters explains that algorithms learn from your likes, comments and shares.' },
      { q: 'What is an echo chamber?', a: ['When you mostly see posts that agree with what you already think', 'A room with good sound', 'A group chat with lots of people in it'], why: 'Seeing only one side can make it feel as if everyone agrees.' },
      { q: 'You watch three skateboarding videos. What\u2019s likely to happen?', a: ['You get shown lots more skateboarding', 'Skateboarding is hidden from you', 'Nothing changes'], why: 'Algorithms show more of whatever keeps you watching.' },
      { q: 'All your friends online are your age and like the same games. What might you miss?', a: ['Different views and experiences from other people', 'Nothing at all', 'Game updates'], why: 'People who are different from us show us ideas we\u2019d never meet otherwise.' },
      { q: 'Which is a good way to break out of a bubble?', a: ['Follow some reliable sources with different lives or views', 'Only follow people who agree with you', 'Like everything you see'], why: 'A wider mix of sources gives you a wider view.' },
      { q: 'A post makes you really angry. What should you ask first?', a: ['Why is this in my feed, and what would the other side say?', 'How fast can I share it?', 'Who can I argue with about it?'], why: 'Posts that make you angry get shared more. Pause and think first.' }
    ]
  }));

  SS.add('uk-dc-ads', SS.match({
    title: 'Settings that protect you', intro: 'Match each worry to the setting or right that helps.', left: 'The worry', right: 'What helps', take: 6,
    pairs: [
      ['Apps follow what I do on other apps and sites', 'Turn off tracking (Apple: Tracking; Android: Opt out of ads personalisation)', 'The ICO points to these device settings.'],
      ['Strangers can see all my posts', 'Make the account private, or choose who sees each post', 'Thinkuknow says you can control who can see what you post.'],
      ['People keep tagging me in photos', 'Control who can tag you, and review tags', 'You can limit who links your name to their posts.'],
      ['My map shows everyone where I am', 'Turn off location tracking, or limit when it happens', 'Location settings are usually under Settings or Privacy.'],
      ['An old account still has photos from years ago', 'Delete the old account', 'Thinkuknow suggests deleting old accounts you no longer use.'],
      ['A website has data I gave it when I was 11', 'Ask the organisation to delete it (right to erasure)', 'The ICO says data collected from you as a child can be erased, even when you\u2019re an adult.']
    ]
  }));

  SS.add('uk-dc-check', SS.sort({
    title: 'Good evidence or not?', intro: 'You\u2019re getting ready for a debate. For each piece of evidence, decide if you can rely on it.', take: 10,
    bins: [{ id: 'ok', label: 'Worth using', hint: 'Check it, then use it' }, { id: 'no', label: 'Don\u2019t rely on it', hint: 'Warning signs' }],
    cards: [
      { t: 'A report from a government health service, dated this year', bin: 'ok', why: 'An official source with a recent date.' },
      { t: 'A post in capital letters saying \u201cSHARE BEFORE THEY DELETE THIS!\u201d', bin: 'no', why: 'Childline says fake news is often designed to make you scared or angry. Pressure to share is a warning sign.' },
      { t: 'A story that several news sites you trust are all reporting', bin: 'ok', why: 'When trusted sources agree, it\u2019s more likely to be true.' },
      { t: 'A screenshot of a \u201cnews\u201d article from a site you\u2019ve never heard of', bin: 'no', why: 'Check whether the site\u2019s name looks real, and try to find the original.' },
      { t: 'A brilliant photo that looks a bit odd round the edges', bin: 'no', why: 'Look closely at pictures. Edited and AI-made images are common.' },
      { t: 'A news story from six years ago shared as if it\u2019s new', bin: 'no', why: 'Check the date. Old stories can be out of date.' },
      { t: 'A university research page that explains how it got its results', bin: 'ok', why: 'Showing how results were found makes evidence easier to check.' },
      { t: 'A video from an influencer selling a product that \u201cproves\u201d it works', bin: 'no', why: 'They\u2019re trying to sell you something. Look for evidence from someone with nothing to gain.' },
      { t: 'A charity\u2019s fact sheet that lists where its numbers came from', bin: 'ok', why: 'You can follow the sources and check them.' },
      { t: 'A comment that says \u201ceveryone knows this is true\u201d', bin: 'no', why: '\u201cEveryone knows\u201d isn\u2019t evidence. Ask: who says so, and how do they know?' }
    ]
  }));

  SS.add('uk-dc-team', SS.quiz({
    title: 'Working with Scouts far away', intro: 'Your patrol is building a guide with Scouts in another country. What\u2019s the best call?', take: 5,
    qs: [
      { q: 'How do you choose where to meet online?', a: ['Use a tool your leader has agreed', 'Whichever app the other team suggests, straight away', 'Swap personal phone numbers'], why: 'Your leader checks the tool is suitable and safe for Scouts.' },
      { q: 'The other team is several hours ahead. When do you meet?', a: ['Work out a time that suits both time zones', 'Whenever suits us', 'At midnight UK time'], why: 'Time zones matter. A good time for you could be the middle of the night for them.' },
      { q: 'Someone in the call asks for your home address to send a postcard.', a: ['Say no, and send it through your leaders instead', 'Type it in the chat', 'Post it in the shared document'], why: 'Keep personal details private. Leaders can swap group addresses if needed.' },
      { q: 'Who can open the shared document?', a: ['Only the named people in the team', 'Anyone with the link', 'Everyone on the internet'], why: '\u201cAnyone with the link\u201d means anyone it\u2019s forwarded to can see it.' },
      { q: 'A team member keeps writing unkind comments on others\u2019 work.', a: ['Tell your leader, and keep comments kind yourself', 'Reply with something worse', 'Delete their work'], why: 'A Scout is friendly and considerate, online too. Leaders can help sort it out.' },
      { q: 'Someone you met in the project asks to meet up in person.', a: ['Tell your leader and a parent or carer; never arrange it alone', 'Go and meet them, they\u2019re a Scout', 'Keep it secret'], why: 'Don\u2019t be fooled into thinking you know people you meet online. Adults must know and agree.' }
    ]
  }));
})();
