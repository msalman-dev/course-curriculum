# B1-C04 · The Six-Week Challenge — readable script (R4)

Generated from `data/*.json` by `source/render_lesson_script.py`. Edit the JSON, then re-render. `reply_choice`, `open_response` and `listen_first` are proposed player additions (see `demo/app/src/proposed-screens/README.md`).

**Can-do:** Describe experiences, recent progress and things still unfinished, distinguishing lifetime experience from a finished event.

**Learner goal:** Tell people what you’ve done in your life, how a challenge is going, how long you’ve kept at it and what’s next.

## B1-C04-L01 · Have You Ever Tried It? (lesson, ~12 min, 15 screens)

_Ask people about their life experiences and say what you’ve never done._

- Objective: Ask and answer about life experience without a finished time: Have you ever…? / Yes, I have / No, I haven’t / I’ve never…
- Core: Have you ever + past participle…?; Yes, I have. / No, I haven’t.; I’ve never + past participle; common participles: tried, cooked, made, seen, done, been
- Recycled: A2-C06-L03: past-simple questions about events; A2-C21-L03: Have you tried…? (fixed chunk)

**S01 · lesson_opening** — Have You Ever Tried It?
   eyebrow: Chapter 4 · Lesson 1 · Week 1
   subtitle: Join the Six-Week Challenge: ask people what they’ve done in their lives, and say what you’ve never done.

**S02 · situation** — One thing you’ve never done
   eyebrow: Week 1 · Sign-up evening
   context: Maya runs the Six-Week Challenge at the community centre. Everyone picks something new and shows it at the Show & Share evening in week six.
   - Maya: Welcome, everyone! Pick one thing you’ve never done, and learn it in six weeks.
   - Leo: Six weeks? I’ve never cooked for a group!
   - Maya: Perfect, Leo. That’s your challenge, then.

**S03 · dialogue** — Amina and Tariq sign up
   instruction: Listen first. Who has never played music in front of people?
   (listen first: text hidden until played)
   - Maya: Amina, have you ever played in front of people?
   - Amina: No, I haven’t. I’ve played the guitar at home, but never on a stage.
   - Maya: Well, you can play at Show & Share in week six.
   - Amina: Oh no… OK. I’ll try!
   - Maya: Tariq, what about you? Have you ever run five kilometres?
   - Tariq: Yes, I have, once. But I walked half of it!

**S04 · choice**
   prompt: Who has never played music in front of people?
   - ✓ Amina  
     _Yes. Amina says: **No, I haven’t.** She has only played at home._
   - ✗ Tariq  
     _Tariq talks about running, not music. Listen again to Amina._
   - ✗ Maya  
     _Maya asks the questions. Listen to Amina’s answer._

**S05 · language_card**
   meaning: Ask if something has happened **at any time in someone’s life**. You don’t say when.
   target: **Have you ever…?**
   example: Have you ever run five kilometres?
   note: **Ever** means “at any time up to now”. The answer is about the person’s life so far.

**S06 · notice** — Short answers: have or has
   explanation: Answer a **have** question with **have**, not **did**. For **he**, **she** or a name, use **has**.
   - Yes, I have.
   - No, I haven’t.
   check: Listen to Maya’s question. Tariq ran 5K once. What’s the short answer?
   - ✓ Yes, he has.  
     _Right. **Has** question, **has** answer._
   - ✗ Yes, he did.  
     _**Did** answers a **did** question. Maya asked with **has**._
   - ✗ Yes, he have.  
     _With **he**, use **has**: he has, she has, Tariq has._

**S07 · word_forms** — Have + past participle
   note: You’ll meet more irregular ones as you go: **make → made**, **be → been**.

**07A · language_card**
   meaning: **Not at any time in my life.** Use the past participle after it.
   target: **I’ve never…**
   example: I’ve never been on a stage.
   note: **Never** already means “not ever”, so don’t add **not**: I’ve never tried it.

**S08 · reply_choice** — Maya turns to you
   context: Your challenge is baking bread. You tried it once, last year.
   prompt: What do you say?
   Maya: “So, have you ever baked bread?”
   - ✓ Yes, I have. I tried it last year.  
     _**Yes, I have** answers the experience question. **Last year** is a finished time, so the next sentence uses the past: **I tried**._
     → Maya: “Oh nice, so you know the basics. Six weeks from now, you’ll be a real baker!”
   - ✗ Yes, I did. I tried it last year.  
     _Maya asked with **have**, so start with **Yes, I have.**_
     → Maya: “Did…? Oh, you mean you have. OK!”
   - ✗ No, I’ve never tried it.  
     _But you **have** tried it, once last year. Start with **Yes, I have.**_
     → Maya: “Never? I thought you tried it last year!”

**S09 · text_input** — Leo’s challenge card
   prompt: Leo is filling in his card for the challenge. Complete it with the right form of **cook**.
   support: I’ve never ___ for friends.
   accepts e.g. `cooked`; no match → _After **have**, use the past participle: **I’ve never cooked for friends.**_
   near miss `cook` → _After **I’ve never**, use the past participle. Cook is regular: add **-ed**._
   near miss `cooking` → _Not the **-ing** form here. After **have**, use the past participle: add **-ed**._
   near miss `(cookt|coocked|cokked|cookd)` → _Nearly! Check the spelling: cook + **-ed**._

**S10 · reorder**
   prompt: Amina says she only plays the guitar at home. Find out if she’s ever been brave enough to play for people.
   - played
   - ever
   - you
   - a
   - Have
   - stage?
   - on

**10A · choice**
   prompt: Listen to Amina’s answer. Who has played on a stage?
   audio (Amina): No, I haven’t. But my sister has. She sings in a band.
   - ✓ Amina’s sister  
     _Yes. **But my sister has.** She sings in a band._
   - ✗ Amina  
     _Amina says **No, I haven’t.** Listen for **But my sister has.**_
   - ✗ Nobody  
     _Someone has. Listen for **But my sister has.**_

**S11 · pronunciation** — Make your question sound natural
   instruction: Listen first, then ask the question out loud.
   model: Have you ever played on a stage?
   focus (weak_forms): Have you ever **played** on a **stage**?
   tip: **Have you** is quick and soft, joined together. Give **played** and **stage** a little more weight.

**S12 · guided_exchange** — Getting to know Tariq
   situation: Tariq sits next to you. You’ve baked bread once. You’ve never run five kilometres.
   goal: Answer Tariq, then ask him a question.
   - Tariq: So, have you ever baked bread?
   - **You** (say you have): accepts e.g. `Yes (I've|I have|Ive) baked (it|bread) once.`  
     no match → _You’ve baked bread once: **Yes, I have.**_
     near miss `Yes I did[, once].` → _Tariq asked with **have**: **Yes, I have.**_
     near miss `Yes (I've|I have|Ive) bake (it|bread)[ once].` → _After **I’ve**, say **baked**: **Yes, I’ve baked it once.**_
   - Tariq: Oh nice! What about running? Have you ever run five kilometres?
   - **You** (say you never have): accepts e.g. `No I (haven't|have not|havent).`  
     no match → _You’ve never done it: **No, I haven’t.**_
     near miss `No I (didn't|did not|didnt).` → _He asked with **have**: **No, I haven’t.**_
     near miss `(I've|I have|Ive) never (ran|runned) (five|5) (kilometres|km).` → _After **I’ve never**, the form is **run**: **I’ve never run five kilometres.**_
     near miss `No I (haven't|have not|havent) never.` → _Use one negative: **No, I haven’t.**_
   - Tariq: Me neither, to be honest. OK, your turn. What do you want to know?
   - **You** (ask about his experience): accepts e.g. `Have you ever (tried|baked|cooked|played|been|seen|made|done|run|sung|eaten|visited|swum|ridden|driven) [(a|an|the)] {name}`  
     no match → _Ask about any experience: **Have you ever tried yoga?**_
     near miss `Did you ever {name}` → _For life experience, start with **Have you ever…?** **Have you ever tried yoga?**_
     near miss `You have ever {name}` → _Start the question with **Have**: **Have you ever tried yoga?**_
   - Tariq: Hmm, no, I haven’t! Maybe that’s my next challenge.

**S13 · open_response** — Your challenge
   situation: Real or imagined: cooking, a sport, music, a language, drawing…
   prompt: Tell Maya your challenge: something you’ve **never** done, something close to it you **have** tried, and what you’d like to do by week six.
   model: I’ve never played the piano. I’ve tried a keyboard app on my phone, and I really liked it. By week six, I’d like to play one song for my family.
   support: I’ve never… / I’ve tried… / By week six, I’d like to…
   tip if it appears: _**Never** already means “not ever”, so you don’t need **not**: **I’ve never tried it.**_
   tip if it appears: _After **I’ve never**, use the past participle: **I’ve never tried…**, **I’ve never been…**, **I’ve never made…**_
   tip if it appears: _After **I’ve**, use the past participle: **been, done, seen, eaten, taken, written, sung, swum, run**._
   ☐ I said something I’ve never done.
   ☐ I said something close to it that I have tried.
   ☐ I said what I’d like to do by week six.
   ☐ After have, I used the past participle (tried, been, made…).

## B1-C04-L02 · What Happened That Time? (lesson, ~14 min, 13 screens)

_Move from an experience to the story of one evening, and keep the conversation going._

- Objective: Switch from experience (present perfect) to one finished occasion (past simple) when asking and answering follow-up questions
- Core: experience opener (present perfect) → past simple for one finished occasion; How did it go? / What was it like?; went (really) well · nervous · a disaster
- Recycled: B1-C04-L01: Have you ever…? / Yes, I have; A2-C06-L03: When did…? / Where did…?; A2-C15-L04: did + base verb, What happened next?; A2-C15-L03: at first / then / in the end

**S01 · lesson_opening** — What Happened That Time?
   eyebrow: Chapter 4 · Lesson 2 · Week 2
   subtitle: Leo cooked dinner for six friends. Ask about that one evening and help him tell the story.

**S02 · situation** — Leo has news
   eyebrow: Week 2 · Monday at the centre
   context: Leo arrives at the centre looking tired, but very happy.
   - Leo: I did it! I’ve cooked for six people!
   - Maya: You’re joking! When did you do it?
   - Leo: On Saturday. It was… interesting.

**S03 · dialogue** — Leo’s Saturday dinner
   instruction: Listen first. What went wrong?
   (listen first: text hidden until played)
   - Maya: What did you make?
   - Leo: Vegetable curry. My grandmother’s recipe.
   - Maya: Lovely! How did it go?
   - Leo: Well, at first I was really nervous. Then I opened the cupboard, and there was no rice!
   - Maya: Oh no! What did you do?
   - Leo: My brother ran to the shop. We ate an hour late.
   - Maya: And in the end?
   - Leo: In the end, it went really well. Everyone asked for more.

**S04 · choice**
   prompt: What went wrong at Leo’s dinner?
   - ✓ There was no rice.  
     _Yes. Leo opened the cupboard and **there was no rice**._
   - ✗ The curry was too spicy.  
     _Nobody says that. Everyone asked for more! Listen for the cupboard._
   - ✗ His friends arrived an hour late.  
     _They **ate** an hour late, because Leo’s brother went to the shop for rice._

**S05 · comparison** — Any time in your life, or that one time?
   - Life experience: I’ve cooked for six people.
   - A specific past time: I cooked on Saturday.
   check: Leo visited his grandmother last Sunday. Listen to Maya’s question. What does Leo say?
   - ✓ I visited her last Sunday.  
     _Yes. **Last Sunday** is a finished time, so the past: **visited**._
   - ✗ I’ve visited her last Sunday.  
     _**Last Sunday** is finished, so don’t use **have**: **I visited her.**_
   - ✗ I visit her last Sunday.  
     _**Last Sunday** is in the past, so the verb is past too: **I visited her.**_
   note: Talk about **life experience** without saying when: **I’ve cooked…** Once you say **when** or tell about **one specific time**, use the past: **I cooked…**

**S06 · notice** — Questions that keep a story going
   explanation: These are the questions Maya used to get Leo’s story. After **did**, use the base verb: **What did you make?** (not made).
   - When: When did you do it?
   - Details: What did you make?
   - The result: How did it go?
   - How it felt: What was it like?

**S07 · reply_choice** — Leo has another story
   context: Leo mentions another time he cooked.
   prompt: Find out when he cooked for his dad.
   Leo: “I’ve cooked for my dad too.”
   - ✓ Oh nice! When did you cook for him?  
     _**When did you…?** asks when one past event happened, and Leo answers with a time: **last month**._
     → Leo: “Last month, for his birthday. I made fish.”
   - ✗ Oh nice! When have you cooked for him?  
     _**When** asks about a finished time, so use **did**: **When did you cook for him?**_
     → Leo: “Er… you mean when did I do it? Last month.”
   - ✗ Oh nice! What did you made?  
     _After **did**, use the base verb: **What did you make?**_

**S08 · reply_choice** — React, then ask
   context: Leo tells you how dinner for his dad went.
   prompt: React to Leo’s news and ask for more.
   Leo: “It was a disaster. The fish was burnt!”
   - ✓ Oh no! What happened in the end?  
     _**Oh no!** shows you care, and **What happened in the end?** asks Leo to finish his story._
     → Leo: “In the end, we ordered pizza. Dad loved it!”
   - ✗ Wow, well done!  
     _**Well done** is for good news. For a disaster, try **Oh no!** and ask what happened._
     → Leo: “Er… thanks? It was burnt!”
   - ✗ Have you ever burnt fish?  
     _Correct English, but he’s just told you he has! Ask about **that** time: **What happened in the end?**_
     → Leo: “Yes, that’s what I’m telling you!”

**S09 · notice** — Tell it in order
   explanation: These help people follow your story from beginning to end: **At first** for how it started, **Then** for what happened next, **In the end** for the result.
   - Beginning: At first, I was really nervous.
   - Next: Then I opened the cupboard, and there was no rice!
   - The result: In the end, everyone asked for more.

**S10 · text_input** — Leo texts his grandmother
   prompt: Leo’s message has a small mistake: “I have made your curry last Saturday!” Write it correctly.
   accepts e.g. `I made your curry last Saturday`; no match → _A finished time takes the past simple: **I made your curry last Saturday!**_
   near miss `(I've|I have|Ive) made your curry last Saturday` → _Look at **last Saturday**. Does it say when? Then you don’t need **have**._
   near miss `I make your curry last Saturday` → _Last Saturday is over, so the verb is past. What’s the past of **make**?_
   near miss `I maked your curry last Saturday` → _**Make** is irregular. Its past is **made**._
   near miss `I have make your curry last Saturday` → _Drop **have**, and use the past of **make**._

**S11 · pronunciation** — Sound interested
   instruction: Listen, then ask Maya’s question as if you really want to know.
   model: So, how did it go?
   focus (intonation): So, how did it **go**?
   tip: Give **go** more weight and let your voice fall at the end. Say **how did it** quickly and lightly, as one group.

**S12 · guided_exchange** — Maya asks about your bread
   situation: Last weekend you baked bread for your family. At first the bread came out too hard, but in the end everyone loved it.
   goal: Answer Maya’s three questions about that weekend.
   - Maya: How’s your challenge going? Have you baked any bread for people?
   - **You** (say you have): accepts e.g. `Yes I have.`  
     no match → _You have: **Yes, I have.**_
     near miss `Yes I did.` → _Maya asked with **have**: **Yes, I have.**_
   - Maya: Great! When did you bake it?
   - **You** (give the finished time): accepts e.g. `[I baked it] last weekend.`  
     no match → _Tell her when: **I baked it last weekend.**_
     near miss `(I've|I have|Ive) baked (it|bread|some bread|a loaf) last weekend.` → _With **last weekend**, use the past: **I baked it last weekend.**_
     near miss `I bake (it|bread) last weekend.` → _It’s finished, so use the past: **I baked it last weekend.**_
   - Maya: And how did it go?
   - **You** (tell the result): accepts e.g. `At first [(it|the bread)] was (too hard|hard|difficult) but in the end (everyone|my family|they) loved it.`  
     no match → _Tell the story: **At first the bread was too hard, but in the end everyone loved it.**_
     near miss `At first it is (too hard|hard) but in the end (everyone|my family|they) love it.` → _It’s a past story: **At first it was too hard, but in the end everyone loved it.**_
     near miss `It goes well.` → _Talk about that weekend in the past: **It went well.**_
   - Maya: That sounds like a success! You’ll have to bring some next week.

**S13 · open_response** — One evening, one story
   prompt: Tell the story of **one time** you did something: say what the experience was, when it happened, what happened, and how it ended.
   model: I’ve sung in public. I sang at my friend’s birthday last month. At first, my hands were shaking. In the end, everyone joined in.
   support: I’ve… / I did it… / At first,… / In the end,…
   tip if it appears: _You gave a finished time (**yesterday**, **last…**, **…ago**, **on Saturday**). With a finished time, use the past: **I baked it last Sunday.**_
   tip if it appears: _After **did**, use the base verb: **What did you make?**, **Where did you go?**_
   ☐ A listener knows what the experience was.
   ☐ I said when it happened.
   ☐ I told what happened, in order.
   ☐ I said how it ended.

## B1-C04-L03 · What Have You Finished So Far? (lesson, ~13 min, 12 screens)

_Say what you’ve already done, just done and not done yet in a project._

- Objective: Explain completed and unfinished steps in a current project with already, just, yet and so far
- Core: already / just + present perfect; Have you… yet? / I haven’t… yet / Not yet.; so far; make progress
- Recycled: B1-C04-L01: present perfect and participles; B1-C04-L02: past simple with a finished time

**S01 · lesson_opening** — What Have You Finished So Far?
   eyebrow: Chapter 4 · Lesson 3 · Week 3
   subtitle: Halfway through the challenge. Say what you’ve already done, what you’ve just done, and what you haven’t done yet.

**S02 · situation** — How’s the training going?
   eyebrow: Week 3 · At the running track
   context: Maya meets Tariq after his run. He has a training app on his phone.
   - Maya: How’s the training going?
   - Tariq: Good! I’ve already run three kilometres without stopping.

**S03 · dialogue** — Tariq’s progress
   instruction: Listen first. What hasn’t Tariq done yet?
   (listen first: text hidden until played)
   - Maya: Three kilometres! That’s great progress.
   - Tariq: Thanks. I’ve run nine times so far.
   - Maya: Have you run five kilometres yet?
   - Tariq: No, not yet. I’ve only done four.
   - Maya: And have you bought proper running shoes yet?
   - Tariq: Yes, I’ve just bought them. Look!
   - Maya: Wow. They’re very… orange.

**S04 · choice**
   prompt: What hasn’t Tariq done yet?
   - ✓ Run five kilometres  
     _Right. **No, not yet. I’ve only done four.**_
   - ✗ Buy running shoes  
     _He’s **just** bought them, the very orange ones!_
   - ✗ Run without stopping  
     _He’s **already** run three kilometres without stopping._

**S05 · notice** — already · just · yet
   explanation: **Already**: done, maybe sooner than expected. **Just**: a very short time ago. Both go after **have**. **Yet**: in questions and negatives, at the end.
   - I’ve already run three kilometres.
   - I’ve just bought them.
   - Have you run five kilometres yet?
   - No, not yet.
   check: Amina stopped practising a minute ago. Listen to Leo’s question. What does Amina say?
   - ✓ Yes, I’ve just finished.  
     _Yes. A minute ago is **just**, and it goes after **I’ve**._
   - ✗ Yes, I just have finished.  
     _**Just** goes after **have**: **I’ve just finished.**_
   - ✗ Yes, I’ve finished yet.  
     _**Yet** is for questions and negatives. For a minute ago, use **just**._

**S06 · language_card**
   meaning: **Up to now.** The number can still grow.
   target: **so far**
   example: I’ve run nine times so far.
   note: Maya says **That’s great progress.** You **make progress** when you get better or move closer to your goal: **You’ve made great progress!**

**S07 · reply_choice** — Maya asks about your bread
   context: Your facts: you’ve baked four loaves. None of them was soft inside. You’re still trying.
   prompt: What do you say?
   Maya: “How’s the bread going? Have you baked a really soft loaf yet?”
   - ✓ Not yet, but I’ve made progress!  
     _Honest and positive. **Not yet** + **I’ve made progress**._
     → Maya: “That’s the spirit. Four loaves already!”
   - ✗ No, I didn’t yet.  
     _With **yet**, use **haven’t**: **No, I haven’t yet.** or just **Not yet.**_
     → Maya: “You didn’t? Oh, you mean not yet.”
   - ✗ Yes, I’ve already baked it.  
     _None of your loaves was soft, so the answer is **not yet**._
     → Maya: “Really? I thought they were all a bit hard!”

**S08 · reorder**
   prompt: You have news! Tell Maya.
   - my
   - taken
   - I’ve
   - oven.
   - loaf
   - out
   - best
   - just
   - the
   - of

**S09 · text_input** — Tariq’s message to his sister
   prompt: Tariq’s app says: ✓ new shoes (10 minutes ago) ✓ 4 km ✗ 5 km. Write one sentence for him: the shoes, and the five kilometres.
   support: just · bought · but · haven’t · yet
   accepts e.g. `(I've|I have|Ive) just bought (new|running|new running) shoes but I (haven't|have not|havent) run (five|5) (kilometres|km) yet.`; no match → _One way: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**_
   near miss `I just bought (new|running|new running) shoes but I (haven't|have not|havent) run (five|5) (kilometres|km) yet.` → _Good! In British English we usually add have with just: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**_
   near miss `(I've|I have|Ive) just bought (new|running|new running) shoes but I (didn't|did not|didnt) run (five|5) (kilometres|km) yet.` → _With **yet**, say **haven’t run**: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**_
   near miss `(I've|I have|Ive) just bought (new|running|new running) shoes but I (haven't|have not|havent) ran (five|5) (kilometres|km) yet.` → _After **haven’t**, the form is **run**: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**_

**S10 · pronunciation** — Short and light: I’ve, we’ve, she’s
   instruction: Listen and repeat. Keep the short form small, and stress the news.
   model: We’ve already started, and she’s just finished.
   focus (contraction): We’ve already **started**, and she’s just **finished**.
   tip: **We’ve** and **she’s** are one quick sound each. Here **she’s** means **she has** because **finished** comes after it.

**S11 · guided_exchange** — Getting ready for Show & Share
   situation: You’re helping Maya plan Show & Share. You booked the hall last week. You sent the invitations five minutes ago. You haven’t ordered the chairs.
   goal: Tell Maya what’s already done, what you’ve just done, and what isn’t done yet.
   - Maya: So, have you booked the hall?
   - **You** (report an earlier result): accepts e.g. `Yes (I've|I have|Ive) already booked (it|the hall).`  
     no match → _It’s done: **Yes, I’ve already booked it.**_
     near miss `Yes I already book (it|the hall).` → _Use **have** + **booked**: **Yes, I’ve already booked it.**_
   - Maya: Brilliant. What about the invitations?
   - **You** (report a very recent result): accepts e.g. `(I've|I have|Ive) just sent them.`  
     no match → _Five minutes ago: **I’ve just sent them.**_
     near miss `I just have sent them.` → _**Just** goes after **I’ve**: **I’ve just sent them.**_
     near miss `(I've|I have|Ive) just send them.` → _After **I’ve just**, say **sent**: **I’ve just sent them.**_
   - Maya: Perfect timing! And the chairs?
   - **You** (report something not done yet): accepts e.g. `I (haven't|have not|havent) ordered them yet.`  
     no match → _Not done: **I haven’t ordered them yet.**_
     near miss `I (didn't|did not|didnt) order them yet.` → _With **yet**, use **haven’t**: **I haven’t ordered them yet.**_
     near miss `I (haven't|have not|havent) order them yet.` → _After **haven’t**, say **ordered**: **I haven’t ordered them yet.**_
   - Maya: OK, no problem. We’ve made real progress today.

**S12 · open_response** — Your progress so far
   prompt: You’re three weeks into your challenge (real or imagined). What have you done so far? What have you just done? What haven’t you done yet?
   model: So far, I’ve baked four loaves. I’ve just bought a better flour. I haven’t baked a soft loaf yet, but I’m getting closer.
   support: So far, I’ve… / I’ve just… / I haven’t… yet.
   tip if it appears: _With **yet**, use **haven’t**: **I haven’t finished it yet.**_
   tip if it appears: _You gave a finished time (**yesterday**, **last…**, **…ago**, **on Saturday**). With a finished time, use the past: **I baked it last Sunday.**_
   ☐ I said what I’ve done so far.
   ☐ I used already or just.
   ☐ I said one thing I haven’t done yet.

## B1-C04-L04 · How Long Have You Done It? (lesson, ~14 min, 12 screens)

_Say how long something has been true, and keep state verbs simple._

- Objective: Describe an ongoing state or regular activity with How long have you…? and an accurate for/since phrase; keep state verbs (know, have, own, believe) in simple form
- Core: How long have you + past participle…?; for + length of time / since + starting point; state verbs in present perfect simple: know, have (own), own, believe; stick with (it) / give up
- Recycled: A2-C18-L02: How long have you had it? / for / since (fixed health chunks); B1-C04-L02: past simple for when it started; B1-C04-L03: present perfect results

**S01 · lesson_opening** — How Long Have You Done It?
   eyebrow: Chapter 4 · Lesson 4 · Week 4
   subtitle: Amina picked up her old guitar again. Talk about how long things have been true, with for and since.

**S02 · situation** — Leo hears music
   eyebrow: Week 4 · The practice room
   context: Leo hears a guitar in the practice room. It’s Amina.
   - Leo: Amina! That sounds great. How long have you played the guitar?
   - Amina: Since I was sixteen. But I gave up for years.

**S03 · dialogue** — Amina’s guitar
   instruction: Listen first. How long has Amina practised every day?
   (listen first: text hidden until played)
   - Leo: Really? Why did you give up?
   - Amina: I was busy at university. The guitar stayed under my bed for ten years!
   - Leo: And now?
   - Amina: Now I practise every evening. I’ve practised every day for four weeks.
   - Leo: I can tell! You’ve been practising a lot. How long have you known your teacher?
   - Amina: Since March. She’s always believed in me.
   - Leo: Well, don’t give up this time. Stick with it!
   - Amina: I will. I’ve had this guitar for twelve years. It’s time!

**S04 · choice**
   prompt: How long has Amina practised every day?
   - ✓ For four weeks  
     _Yes. **I’ve practised every day for four weeks**: since the challenge started._
   - ✗ Since she was sixteen  
     _That’s when she **started playing**. Then she gave up for years._
   - ✗ For ten years  
     _That’s how long the guitar stayed **under her bed**!_

**S05 · comparison** — for or since?
   - for + a length of time: I’ve practised for four weeks.
   - since + a starting point: I’ve known her since March.
   check: Tariq got his bike in 2020 and still has it. Listen to Leo’s question. How does Tariq start his answer?
   - ✓ Since 2020.  
     _Yes. **2020** is a starting point, so **since**._
   - ✗ For 2020.  
     _**For** needs a length of time, like **for six years**. 2020 is a starting point: **since 2020**._
   - ✗ Since six years.  
     _Six years is a length of time: **for six years**. Or use the start: **since 2020**._
   note: Both are about something that **started in the past and is still true now**. Ask about it with **How long have you…?**

**S06 · notice** — Know, have, believe: no -ing
   explanation: **Know**, **have** (= own), **own** and **believe** describe states, not actions. Don’t use **-ing** with them, even for a long time.
   - I’ve known Leo since the first week.
   - I’ve owned this bike since 2020.
   - She’s always believed in me.
   check: You’ve had your phone for two years. Listen to Leo’s question. What do you say?
   - ✓ I’ve had it for two years.  
     _Yes. **Have** (= own) is a state: **I’ve had it**, with no -ing._
   - ✗ I’m having it for two years.  
     _**Have** (= own) doesn’t take -ing. For time up to now: **I’ve had it for two years.**_
   - ✗ I have it for two years.  
     _**I have it** is about now only. For time up to now: **I’ve had it for two years.**_

**S07 · notice** — Keep going, or stop?
   explanation: **Give up**: stop trying. **Stick with** something: keep doing it, even when it’s hard.
   - Stick with it!
   - Don’t give up.
   - I gave up for years.
   - I’ve kept going.

**S08 · reply_choice** — Leo is curious
   context: Your facts: you met Maya at the sign-up evening, four weeks ago.
   prompt: What do you say?
   Leo: “You and Maya talk like old friends. How long have you known her?”
   - ✓ Only for four weeks!  
     _Yes. Four weeks is a length of time, so **for**._
     → Leo: “Only four weeks? Wow. It feels much longer!”
   - ✗ Since four weeks.  
     _Four weeks is a length of time: **for four weeks**. Or use a starting point: **since the sign-up evening**._
     → Leo: “Since…? Oh, you mean for four weeks.”
   - ✗ I know her four weeks.  
     _For time up to now, say **I’ve known her for four weeks.**_
     → Leo: “Sorry, how long?”

**S09 · text_input** — Amina’s Show & Share profile
   prompt: Write one sentence for Amina’s profile: she got her guitar twelve years ago, and she still has it.
   support: She’s had…
   accepts e.g. `(she's|she has) had (it|her guitar|the guitar|this guitar) for (twelve|12) years.`; no match → _One way: **She’s had her guitar for twelve years.**_
   near miss `(she's|she has) had (it|her guitar|the guitar) since (twelve|12) years.` → _Twelve years is a length: **She’s had her guitar for twelve years.**_
   near miss `She has (it|her guitar|the guitar) for (twelve|12) years.` → _Use **has had**: **She’s had her guitar for twelve years.**_
   near miss `(she's|she has) having (it|her guitar|the guitar) for (twelve|12) years.` → _**Have** (= own) doesn’t take -ing: **She’s had her guitar for twelve years.**_

**S10 · pronunciation** — How long have you known her?
   instruction: Listen and repeat. Say the question as one smooth group.
   model: How long have you known her?
   focus (weak_forms): How **long** have you **known** her?
   tip: Give **long** and **known** a little more weight. **Have you** is quick and soft, and **her** joins on to **known**.

**S11 · guided_exchange** — Amina asks you
   situation: You’ve lived in this town for three years. You met Leo in week one. In week two you nearly gave up, but you kept baking.
   goal: Answer with for or since, and say how you stuck with your challenge.
   - Amina: How long have you lived here?
   - **You** (give a length of time): accepts e.g. `[(I've|I have|Ive) lived here] for (three|3) years.`  
     no match → _Give the length: **I’ve lived here for three years.**_
     near miss `[(I've|I have|Ive) lived here] since (three|3) years.` → _Three years is a length: **I’ve lived here for three years.**_
     near miss `I live here for (three|3) years.` → _For time up to now: **I’ve lived here for three years.**_
     near miss `I am living here (for|since) (three|3) years.` → _Say: **I’ve lived here for three years.**_
   - Amina: And how long have you known Leo?
   - **You** (give a starting point): accepts e.g. `[(I've|I have|Ive) known (him|Leo)] since (week one|the first week|the sign-up evening|the start of the challenge).`  
     no match → _Give the start: **I’ve known him since week one.**_
     near miss `[(I've|I have|Ive) known (him|Leo)] since (four|4) weeks.` → _Four weeks is a length: **for four weeks**. Or: **since week one.**_
     near miss `I know (him|Leo) since week one.` → _Use **have known**: **I’ve known him since week one.**_
     near miss `I am knowing (him|Leo) since week one.` → _**Know** doesn’t take -ing: **I’ve known him since week one.**_
   - Amina: Have you ever wanted to give up?
   - **You** (say you stuck with it): accepts e.g. `Yes in week (two|2) but I stuck with it.`  
     no match → _Tell her: **Yes, in week two, but I stuck with it.**_
     near miss `Yes but I stick with it.` → _It’s a finished time (week two): **Yes, but I stuck with it.**_
     near miss `Yes but I (didn't|did not|didnt) gave up.` → _After **didn’t**, say **give up**: **Yes, but I didn’t give up.**_
   - Amina: Me too. Let’s both keep going!

**S12 · open_response** — Something you’ve had for a long time
   prompt: Tell us about something that is still true: a thing you’ve had, a person you’ve known, a place you’ve lived, or a hobby you’ve stuck with. Say how long, and one memory of when it started.
   model: I’ve known my best friend Sara since primary school. We met on the first day, when she gave me her pencil. I’ve had the pencil for twenty years!
   support: I’ve had / known / lived… for… / since… / I got it / met them / moved there…
   tip if it appears: _A length of time takes **for**: **for three years**. Use **since** with a starting point: **since 2020**, **since March**._
   tip if it appears: _Know, own, believe and have (= own) usually don’t take -ing: **I’ve known her since March.**_
   tip if it appears: _For time up to now, use **have** + the past participle: **I’ve known her for ten years.**, **I’ve lived here since 2019.**_
   ☐ I said how long, with for or since.
   ☐ I used have + known / had / lived (no -ing for know or have).
   ☐ I added one memory in the past.

## B1-C04-L05 · Sharing a Progress Update (lesson, ~12 min, 10 screens)

_Read the group’s updates and write your own: now, one moment, next._

- Objective: Read and write a short progress update connecting current results (present perfect), a dated moment (past simple) and the next step
- Core: update structure: now (so far) → one moment (past + time) → next (not yet / going to)
- Recycled: B1-C04-L02: past simple for one finished occasion; B1-C04-L03: so far / just / already / not yet; B1-C04-L04: for + length of time; A2-C20-L01: I’m going to… (plans)

**S01 · lesson_opening** — Sharing a Progress Update
   eyebrow: Chapter 4 · Lesson 5 · Week 5
   subtitle: One week to Show & Share. Read the group’s updates, then write your own.

**S02 · situation** — Maya’s message
   eyebrow: Week 5 · The group chat
   context: Maya sends a message to the challenge group chat.
   - Maya: One week to Show & Share! 🎉 Please post a quick update: what you’ve done so far, one moment from this week, and what’s next.

**S03 · dialogue** — Two updates arrive
   instruction: Read or listen. What does each person still need to do?
   - Tariq: Week 5: I’ve run 4.5 km so far! On Tuesday I ran in the rain and didn’t stop once. I haven’t done the full 5K yet. Saturday is the day.
   - Amina: I’ve practised every day for five weeks. Yesterday I played my song for my sister, and she cried (good tears!). I haven’t learned the last part yet, so that’s my plan this week.

**S04 · choice**
   prompt: What does Amina still need to do?
   - ✓ Learn the last part of her song  
     _Yes. **I haven’t learned the last part yet.**_
   - ✗ Play the song for her sister  
     _She did that **yesterday**. Her sister cried good tears._
   - ✗ Practise every day  
     _She’s done that **for five weeks**, and she’ll keep going._

**S05 · notice** — A good update has three parts
   explanation: 1. **Now**: what you’ve done so far (**I’ve…**). 2. **One moment**: something that happened, with a time (**On Tuesday I…**, **Yesterday I…**). 3. **Next**: what isn’t done yet, and your plan (**I haven’t… yet.**, **Next, I’m going to…**).
   - I’ve run 4.5 km so far!
   - On Tuesday I ran in the rain.
   - I haven’t done the full 5K yet.

**S06 · reorder**
   prompt: Leo’s update is in the wrong order. Put it in the order of a good update: now → one moment → next.
   - Next week I’m going to try a dessert.
   - I’ve cooked for friends three times so far.
   - On Friday I made pasta for six people. No disasters!

**S07 · text_input** — One small fix
   prompt: Leo’s first draft said: “I have made pasta on Friday.” Write it correctly.
   accepts e.g. `I made pasta on Friday.`; no match → _Use the past for Friday: **I made pasta on Friday.**_
   near miss `(I've|I have|Ive) made pasta on Friday.` → _With **on Friday**, use the past: **I made pasta on Friday.**_
   near miss `I make pasta on Friday.` → _Friday is over, so: **I made pasta on Friday.**_

**S08 · text_input** — Start your update
   prompt: Write part 1 of your update: your bread so far. Your facts: you’ve baked six loaves.
   support: I’ve baked… so far.
   accepts e.g. `(I've|I have|Ive) baked (six|6) loaves so far`; no match → _Try: **I’ve baked six loaves so far.**_
   near miss `I baked (six|6) loaves so far` → _With **so far**, use **I’ve**: **I’ve baked six loaves so far.**_
   near miss `(I've|I have|Ive) baked (six|6) loafs so far` → _The plural is **loaves**: **I’ve baked six loaves so far.**_

**S09 · open_response** — Post your update
   situation: Three or four sentences is perfect. Friendly, like a real message.
   prompt: Now write your whole update for the group chat. Use your bread challenge, or your own challenge. Three parts: **now → one moment → next**.
   model: Week 5: I’ve baked six loaves so far! On Sunday I made my first soft loaf, and my neighbour asked for the recipe. I haven’t tried a sweet bread yet, so that’s next.
   support: I’ve… so far. / On… / Yesterday I… / I haven’t… yet. Next, I’m going to…
   tip if it appears: _You gave a finished time (**yesterday**, **last…**, **…ago**, **on Saturday**). With a finished time, use the past: **I baked it last Sunday.**_
   tip if it appears: _With **yet**, use **haven’t**: **I haven’t finished it yet.**_
   tip if it appears: _A length of time takes **for**: **for three years**. Use **since** with a starting point: **since 2020**, **since March**._
   ☐ Now: I said what I’ve done so far.
   ☐ One moment: I used the past with a time (yesterday, on Tuesday…).
   ☐ Next: I said what isn’t done yet, or my plan.

**S10 · reply_choice** — Maya replies
   context: Maya reads your update and replies straight away.
   prompt: Reply to Maya.
   Maya: “Love this! When did you bake your first soft loaf?”
   - ✓ On Sunday, and it was finally soft inside!  
     _Yes. **On Sunday** is the finished time, and the story continues in the past._
     → Maya: “Finally! Bring one on Saturday, please!”
   - ✗ I’ve baked it on Sunday.  
     _**On Sunday** is finished: **I baked it on Sunday.**_
     → Maya: “On Sunday? So you baked it on Sunday. Great!”
   - ✗ Since Sunday.  
     _**Since** is for something that is still continuing. The baking finished on Sunday: **On Sunday.**_
     → Maya: “Since Sunday? You’ve been baking for days?!”

## B1-C04-L06 · Comparing Our Progress (lesson, ~14 min, 9 screens)

_Catch up with friends, react to their news and tell your six-week story._

- Objective: Discuss progress in a conversation, reacting to news and changing time reference when follow-up questions require it
- Core: reactions: That’s amazing! / Well done! / Oh no! / Don’t give up!; Me too. / Me neither.; How long did it take? vs How long have you…?
- Recycled: B1-C04-L01–L05: experience, one occasion, already/just/yet, for/since, update structure; A2-C20-L01: I’m going to…

**S01 · lesson_opening** — Comparing Our Progress
   eyebrow: Chapter 4 · Lesson 6 · Week 6
   subtitle: The night before Show & Share. Catch up with the group, react to their news, and tell your six-week story.

**S02 · dialogue** — At the café
   instruction: Listen first. Who has finished their challenge?
   (listen first: text hidden until played)
   - Maya: So, here we are. Tariq, have you done the 5K yet?
   - Tariq: I did it! I ran five kilometres on Saturday!
   - Amina: That’s amazing! How long did it take?
   - Tariq: Thirty-four minutes. Slow, but I didn’t stop once.
   - Maya: Well done! Amina, have you learned the last part of your song?
   - Amina: Yes, I learned it on Wednesday. I’ve played it every night since then.
   - Leo: I haven’t made my dessert yet. I’ve tried three times, and they’ve all been terrible.
   - Maya: Oh no! Don’t give up, Leo. You’ve still got one day!

**S03 · choice**
   prompt: Who has finished their challenge?
   - ✓ Tariq  
     _Yes. **I did it! I ran five kilometres on Saturday!**_
   - ✗ Leo  
     _Not yet. Leo **hasn’t made his dessert yet**._
   - ✗ Nobody  
     _Listen again to Tariq. He has some big news._

**S04 · notice** — React like a friend
   explanation: React first, then ask for more. To agree, say **Me too** after a positive sentence and **Me neither** after a negative one.
   - That’s amazing! How long did it take?
   - Oh no! What happened?
   - Me too! I’ve finished mine.
   - Me neither! I haven’t made mine yet.

**S05 · reply_choice** — Leo’s dessert
   context: You haven’t baked your sweet bread yet either.
   prompt: Reply to Leo.
   Leo: “I haven’t made my dessert yet.”
   - ✓ Me neither! I haven’t baked my sweet bread yet.  
     _Right. After a negative, **Me neither**._
     → Leo: “Ha! Let’s both do it tonight, then.”
   - ✗ Me too! I haven’t baked my sweet bread yet.  
     _After a negative sentence, say **Me neither**._
     → Leo: “You too? Oh, you mean you haven’t either.”
   - ✗ Well done!  
     _**Well done** is for good news. Leo’s dessert isn’t ready yet._
     → Leo: “Er… I said I haven’t made it.”

**S06 · notice** — Conversations change time
   explanation: Follow the question. **Up to now**: I’ve… · **One finished time**: I did… · **Still true**: for / since · **Next**: I’m going to…
   - Have you done the 5K yet?
   - I ran five kilometres on Saturday.
   - I’ve played it every night since then.
   check: Listen to Amina. You want to know about that time. What do you ask?
   - ✓ When did you play it for them?  
     _Yes. You’re asking about one occasion, so **did**._
   - ✗ When have you played it for them?  
     _**When** asks about a finished time: **When did you play it for them?**_
   - ✗ How long have you played it for them?  
     _She played it once, for her family. Ask about that time: **When did you play it?**_

**S07 · reply_choice** — Amina’s news
   context: Amina gets a message and smiles.
   prompt: Celebrate, and ask about that moment.
   Amina: “My teacher heard me play the whole song this afternoon!”
   - ✓ That’s amazing! What did she say?  
     _Great. It happened this afternoon, a finished moment, so **What did she say?**_
     → Amina: “She said, “You’re ready.” I nearly cried!”
   - ✗ That’s amazing! What has she said?  
     _The moment is finished (this afternoon). Ask with **did**: **What did she say?**_
     → Amina: “Has she…? Oh, you mean what did she say? She said I’m ready!”
   - ✗ Don’t give up!  
     _This is good news! Celebrate: **That’s amazing!**_
     → Amina: “Give up? It went really well!”

**S08 · guided_exchange** — Maya asks about your six weeks
   situation: Six weeks ago, you couldn’t bake bread. You’ve baked eight loaves so far. Your best loaf was last Sunday. You nearly gave up in week two. Tomorrow you’re bringing bread to Show & Share.
   goal: Tell Maya your story. Change the time when the question changes.
   - Maya: So, how many loaves have you baked?
   - **You** (give the total so far): accepts e.g. `(I've|I have|Ive) baked (eight|8) [loaves] [so far].`  
     no match → _Give the total: **I’ve baked eight loaves so far.**_
     near miss `I baked (eight|8) loaves so far.` → _With **so far**, use **I’ve**: **I’ve baked eight loaves so far.**_
     near miss `(I've|I have|Ive) baked (eight|8) loafs[ so far].` → _The plural is **loaves**: **I’ve baked eight loaves so far.**_
   - Maya: Eight! Which one was the best?
   - **You** (describe one moment): accepts e.g. `The (one|loaf) from last Sunday.`  
     no match → _Name the moment: **I baked my best loaf last Sunday.**_
     near miss `(I've|I have|Ive) baked (my|the) best (one|loaf) last Sunday.` → _Last Sunday is finished: **I baked my best loaf last Sunday.**_
     near miss `The (one|loaf) (from|on) since Sunday.` → _Just say the day: **The one from last Sunday.**_
   - Maya: Have you ever wanted to give up?
   - **You** (say you kept going): accepts e.g. `Yes in week (two|2) but I stuck with it.`  
     no match → _Tell her: **Yes, in week two, but I stuck with it.**_
     near miss `Yes in week (two|2) but I stick with it.` → _Week two is finished: **Yes, in week two, but I stuck with it.**_
   - Maya: I’m glad you didn’t. And what’s the plan for tomorrow?
   - **You** (say the next step): accepts e.g. `I'm going to bring [some] bread[(to Show and Share|to Show & Share|tomorrow)].`  
     no match → _Your plan: **I’m going to bring some bread.**_
     near miss `I bring [some] bread tomorrow.` → _For a plan, say **I’m going to bring some bread.**_
     near miss `I will bring [some] bread[ tomorrow].` → _Good. For a plan you’ve already made, try **I’m going to bring some bread.**_
   - Maya: Perfect. I can’t wait!

**S09 · open_response** — Your six weeks in one minute
   situation: Say it out loud if you can. You can use your bread story or your own challenge.
   prompt: Tomorrow is Show & Share. Practise telling a friend about your six weeks: what you’ve done so far, one moment you remember, how long you’ve kept going, and what’s next.
   model: Six weeks ago, I was scared of the stage. I’ve practised every day for six weeks, and I’ve learned the whole song. On Wednesday I played it for my teacher, and she smiled the whole time. I haven’t played for a big group yet. Tomorrow is the day!
   support: so far · already · last… / on… · for / since · not yet · going to
   tip if it appears: _You gave a finished time (**yesterday**, **last…**, **…ago**, **on Saturday**). With a finished time, use the past: **I baked it last Sunday.**_
   tip if it appears: _A length of time takes **for**: **for three years**. Use **since** with a starting point: **since 2020**, **since March**._
   tip if it appears: _With **yet**, use **haven’t**: **I haven’t finished it yet.**_
   tip if it appears: _Know, own, believe and have (= own) usually don’t take -ing: **I’ve known her since March.**_
   ☐ I said what I’ve done so far.
   ☐ I told one moment in the past, with a time.
   ☐ I said how long, with for or since.
   ☐ I said what’s next.

## B1-C04-L07 · Show & Share: Chapter 4 Checkpoint (checkpoint, ~10 min, 7 screens)

_Show you can tell a progress story and answer questions that change the time._

- Objective: Explain progress on a new occasion, distinguishing a total so far, a finished moment, a duration and what is not done yet
- Core: —
- Recycled: B1-C04-L01: experience and participles; B1-C04-L02: finished occasion in the past; B1-C04-L03: so far / yet; B1-C04-L04: for / since, state verbs; B1-C04-L06: reactions and time changes

**S01 · checkpoint_intro** — Show & Share evening
   subtitle: Chapter 4 checkpoint
   body: The hall is full. A reporter from the local newsletter is talking to everyone. Answer a few quick questions, then tell her your story.

**S02 · choice**
   prompt: Listen to Amina talking to the reporter. What did Amina do for the first time tonight?
   audio (Amina): I’ve played the guitar since I was sixteen, but I only started practising every day six weeks ago. Tonight I played on a stage for the first time. My hands were shaking, but everyone sang along.
   - ✓ She played on a stage.  
     _Yes. **Tonight I played on a stage for the first time.**_
   - ✗ She started playing the guitar.  
     _She’s played **since she was sixteen**. Tonight was her first time **on a stage**._
   - ✗ She practised every day.  
     _She started that **six weeks ago**. Tonight was her first time **on a stage**._

**S03 · choice**
   prompt: A visitor says: “I’ve never tried homemade bread.” Which reply fits best?
   - ✓ Really? Try some. I baked it this afternoon.  
     _Natural: **this afternoon** is finished, so **baked**._
   - ✗ Really? Try some. I’ve baked it yesterday.  
     _**Yesterday** is a finished time: **I baked it yesterday.**_
   - ✗ Me too. I’ve never baked it.  
     _After a negative (**never**), say **Me neither**. And you have baked it!_

**S04 · choice**
   prompt: Tariq got his running shoes in week three. They still look new. What does he tell the reporter?
   - ✓ I’ve had these shoes for three weeks.  
     _Yes. **Have** (= own) + **for** a length of time._
   - ✗ I’ve had these shoes since three weeks.  
     _Three weeks is a length of time, so **for three weeks**._
   - ✗ I’m having these shoes for three weeks.  
     _**Have** (= own) doesn’t take -ing: **I’ve had these shoes for three weeks.**_

**S05 · text_input** — The reporter’s notes
   prompt: The reporter wrote: “Tariq has run five kilometres last Saturday.” Write the sentence correctly.
   accepts e.g. `Tariq ran (five|5) (kilometres|km) last Saturday.`; no match → _A finished time takes the past: **Tariq ran five kilometres last Saturday.**_
   near miss `Tariq has ran (five|5) (kilometres|km) last Saturday.` → _With **last Saturday**, use the past without has: **Tariq ran five kilometres last Saturday.**_
   near miss `Tariq run (five|5) (kilometres|km) last Saturday.` → _The past of run is **ran**: **Tariq ran five kilometres last Saturday.**_

**S06 · ai_setup** — Talk to the reporter

**S07 · ai_conversation**

**Scenario B1-C04-AI-01 · Northgate News interview** (checkpoint)
   situation: Nora writes for the town newsletter. She is interviewing people at Show & Share. Your facts: you’ve baked ten loaves in six weeks. This afternoon you baked bread for everyone here. You’ve known Maya for six weeks. You haven’t tried sourdough yet. Next month you’re going to take a baking class.
   - Nora: Hi! I’m Nora, from Northgate News. So, what was your challenge?
   - **You** (name the challenge): accepts e.g. `[My challenge was] (baking bread|to bake bread|bread).`  
     no match → _Tell her: **My challenge was baking bread.**_
     near miss `My challenge is bake bread.` → _Say: **My challenge was baking bread.**_
   - Nora: Lovely. And how many loaves have you baked?
   - **You** (give the total): accepts e.g. `(I've|I have|Ive) baked (ten|10) [loaves][(in six weeks|so far)].`  
     no match → _Give the total: **I’ve baked ten loaves.**_
     near miss `I baked (ten|10) loaves so far.` → _With **so far**, use **I’ve**: **I’ve baked ten loaves.**_
     near miss `(I've|I have|Ive) baked (ten|10) loafs.` → _The plural is **loaves**: **I’ve baked ten loaves.**_
   - Nora: Ten! Is this bread on the table yours? When did you bake it?
   - **You** (give a finished time): accepts e.g. `[Yes] I baked it this afternoon.`  
     no match → _Say when: **I baked it this afternoon.**_
     near miss `[Yes] (I've|I have|Ive) baked it this afternoon.` → _This afternoon is finished: **I baked it this afternoon.**_
     near miss `[Yes] I bake it this afternoon.` → _It’s done: **I baked it this afternoon.**_
   - Nora: It smells wonderful. How long have you known Maya?
   - **You** (give a duration): accepts e.g. `[(I've|I have|Ive) known her] for (six|6) weeks.`  
     no match → _Say how long: **I’ve known her for six weeks.**_
     near miss `[(I've|I have|Ive) known her] since (six|6) weeks.` → _Six weeks is a length: **I’ve known her for six weeks.**_
     near miss `I know her (for|since) (six|6) weeks.` → _Use **have known**: **I’ve known her for six weeks.**_
     near miss `I am knowing her (for|since) (six|6) weeks.` → _**Know** doesn’t take -ing: **I’ve known her for six weeks.**_
   - Nora: And have you tried sourdough yet?
   - **You** (say not yet): accepts e.g. `No not yet.`  
     no match → _Not yet: **No, I haven’t tried it yet.**_
     near miss `No I (didn't|did not|didnt) try (it|sourdough) yet.` → _With **yet**, use **haven’t**: **No, I haven’t tried it yet.**_
     near miss `No I (haven't|have not|havent) try (it|sourdough) yet.` → _After **haven’t**, say **tried**: **I haven’t tried it yet.**_
   - Nora: So what’s next for you?
   - **You** (say the next step): accepts e.g. `I'm going to take a baking class[ next month].`  
     no match → _Your plan: **I’m going to take a baking class next month.**_
     near miss `I take a baking class next month.` → _For a plan: **I’m going to take a baking class next month.**_
     near miss `I will take a baking class[ next month].` → _For a plan you’ve already made: **I’m going to take a baking class.**_
   - Nora: Wonderful. Thanks! Look out for your story in Northgate News.

