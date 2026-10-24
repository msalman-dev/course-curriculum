# English A2 — Chapter 7: Explaining Food Choices and Quantities

**Authoring preview v1 · Five lessons · 56 interactive screens**

**Chapter Can-Do:** Explain food preferences and quantities so a group can choose a suitable meal.

The learner helps **Mia and Leo** plan a picnic for several guests. Each teaching lesson adds one essential skill: checking dietary needs, identifying available ingredients, then agreeing on sensible quantities. An unexpected increase in guests makes the integration task more realistic. The checkpoint changes the setting, people and available foods.

## L1 — What Can Everyone Eat? (13 screens)

**Outcome:** Explain guests’ food needs and suggest a dish that suits them.

**Original input (guest messages):**

> **Amira:** I'm vegetarian, so I don't eat meat.  
> **Jo:** I don't like spicy food. Please choose something mild.  
> **Sam:** I love fresh vegetables. A healthy snack is fine for me.

**Core:** vegetarian · spicy · not too spicy · fresh · healthy. A *snack* is receptive. Learners read the messages, identify who can eat what, distinguish a vegetarian restriction from a taste preference, hear food contrastive stress, give a recommendation and write one line to reassure Jo.

**Useful learner production:** “She can have a vegetable sandwich because she is vegetarian.”

## L2 — What Do We Have? (13 screens)

**Outcome:** State whether food is available, distinguishing items from amounts.

**Original listening exchange:**

> **Mia:** Do we have any bread for the picnic?  
> **Leo:** Yes, we have some bread and some tomatoes.  
> **Mia:** Is there any rice?  
> **Leo:** Yes, there is a lot of rice.  
> **Mia:** Is there any cheese?  
> **Leo:** No, there isn’t any cheese. We need to buy some.

**Core:** some · any · a lot of · ingredient. Learners contrast *some tomatoes* with *some rice*, notice *Is there any …? / Are there any …?*, ask about missing cheese and report available foods.

## L3 — How Much Do We Need? (13 screens)

**Outcome:** Ask for and give useful amounts without memorising a complete quantifier system.

**Original input:** Mia and Leo have three tomatoes, need six, have plenty of rice, and want only a little salt. They need four portions.

**Core:** How much …? · How many …? · a few · a little · too much · sugar · salt · portion.

Learners distinguish *a few tomatoes* from *a little salt*, reorder *How much rice do we need?*, practise stress on quantities, ask a question about tomatoes and express a practical quantity need.

## L4 — Planning a Shared Lunch (9 screens)

**Outcome:** Negotiate a meal for a changed group.

Two extra guests are coming to the picnic: **six people instead of four**. Mia and Leo have enough rice but need three more tomatoes. The learner listens, chooses a suitable vegetarian/mild option, then enters scripted **Conversation Practice** with Leo to suggest food, ask how many tomatoes to buy, check cucumbers and explain why the meal suits the guests. A short text message closes the integration.

**No new core language** is introduced here.

## L5 — Choosing Food for a Group (8 screens)

**Transfer checkpoint:** A different community centre has to serve **four people**. Ayla is vegetarian; Ben avoids spicy food. Its pantry has rice, three tomatoes, two cucumbers and a little salt, but no cheese.

Evidence includes:

- Critical **reading** decision about the meal that suits both guests *and* uses ingredients on hand.
- Retrieving the missing ingredient and understanding a new **audio** update about rice quantities.
- Writing a controlled sentence using a countable and uncountable quantity.
- Four required scripted learner turns: suggest a feasible lunch, explain both food needs, ask how much rice is needed and ask how many tomatoes are available.

Scoring uses 5 components including the conversation (10 retrieval / 20 reading assessment slot / 20 language control / 50 Can-Do), with one critical item and targeted retry.

**Important implementation note:** the existing runtime calls the 20-point component `listening` even when the planned critical screen is a reading task. This schema compatibility and scoring semantics require repository-side verification; the content is not yet certified playable.

## Sequence and assessment quality

- Productive work follows **input → noticing → short practice → independent use**.
- Countable/uncountable teaching is bounded to familiar food items.
- `some/any` and `How much/How many` are taught before they are assessed.
- Integration adds **zero** new core items.
- The checkpoint uses **new guests, place, pantry, and exact partner lines**; practice and checkpoint do not reuse first model answers.

**Status:** Complete authoring draft, pending live LanguaCinema validator, deterministic matcher tests, TTS and browser play-through.
