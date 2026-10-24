# EN A2 C08 — Showing Someone How to Cook

**Authoring draft · Original learner-facing content · 5 lessons · 56 screens**

**Chapter Can-Do:** Explain a short recipe with clear steps and respond to simple questions about ingredients and order.

## Lesson sequence

| Lesson | Title | Screens | Learner outcome | New language |
|---|---|---:|---|---|
| L01 | Getting the Ingredients Ready | 13 | Prepare ingredients and tell someone what to do | cut, mix, add, pan |
| L02 | Explaining Each Step | 13 | Put four steps in a clear order | boil, fry, bake, serve; first/then/after that/finally |
| L03 | Checking the Timing | 13 | Explain duration and amount; substitute a missing item | recipe, sauce; cook for ... minutes; use ... instead |
| L04 | Cooking Together from a Distance | 9 | Coach a friend through a missing ingredient | no new core language |
| L05 | Teaching a Simple Recipe | 8 | Transfer the skill to a different recipe | no new core language |

## Original chapter story

Alex helps Mia prepare an easy tomato pasta dish over a call. She learns to cut, add and mix ingredients, then how to boil and serve the meal. When she discovers there is no sauce, she has fresh tomatoes available instead. The cooking instructions deliberately introduce this substitution phrase in L03 **before** the L04 practice conversation.

## Sample dialogue — Lesson 3

**Mia:** Alex, this recipe says to boil the pasta. How long?

**Alex:** Boil the pasta for ten minutes.

**Mia:** How much sauce should I add?

**Alex:** Add a little sauce, then mix it well.

**Mia:** We don’t have any sauce!

**Alex:** That’s okay. Use fresh tomatoes instead.

The learner then distinguishes cooking time (*for ten minutes*) from amount (*a little sauce*) and writes a practical replacement instruction.

## Conversation Practice — Lesson 4

Mia cooks pasta while Alex helps remotely. The learner (as Alex) guides Mia in four moves:

1. prepare the vegetables;
2. boil the pasta;
3. specify a cooking duration;
4. replace missing sauce with tomatoes.

This is a branch-authored **scripted** conversation, not a live LLM exchange.

## Transfer checkpoint — Lesson 5

Alex makes **warm vegetable rice**, not pasta. His recipe says to boil quick-cook rice for *ten minutes*. A separately played audio message from Mia **corrects the time to twelve minutes** and explains that tomatoes are missing, but a little tomato sauce is available. The learner must use the new audio information, not simply copy the card.

Checkpoint tasks: critical listening on the corrected time; ingredient-replacement retrieval; a six-token mixing-instruction reorder; final-stage comprehension; four learner conversation moves (first step, corrected duration, substitute, last steps).

**Scores:** retrieval 10 / listening 20 / language control 20 / conversation Can-Do 50. Critical S03. `can_do_min = 2`, other item threshold 70, targeted retry for the critical and four learner moves.

## Scope and pronunciation

Productive cooking verbs are simple imperatives in familiar contexts, not an abstract grammar lecture. **after + -ing** is optional receptive exposure only and is not required in checkpoint or productive answers. Pronunciation stresses action words and time/quantity and uses short pauses between steps.

## Repository handoff

Place the contents of `data/` in the normal A2 chapter pilot path and run the live LanguaCinema schema/content validator, matcher tests, dry-run import and browser playthrough before treating them as playable. Binary character images and audio are not generated in this draft. The runtime integration remains unverified here.
