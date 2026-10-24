# English A2 — Chapter 17: Improving Your Lifestyle and Giving Advice

**Status:** Complete authoring draft — repository validation and play-through pending.  
**Can-Do:** Explain an everyday problem and give simple, helpful advice with a reason.  
**Baseline:** A2-C03 habits, A1-C21 basic health needs, A2-C12 too/enough and everyday problems.  
**Characters:** Leo, Alex, Maya (existing English cast).

## Chapter overview

| Lesson | Learner-facing title | Screens | Main learner outcome |
|---|---|---:|---|
| L01 | What's Making You Tired? | 13 | Connect a daily habit with a feeling or difficulty. |
| L02 | Giving Useful Advice | 13 | Give supportive advice with *should/shouldn't* and a reason. |
| L03 | Offering a Different Idea | 13 | Suggest another option when the first suggestion is impractical. |
| L04 | Making a Healthy Change | 13 | Use *need to* and choose one manageable change. |
| L05 | Helping a Friend Feel Better | 9 | Listen and respond in a four-turn scripted Conversation Practice. |
| L06 | Finding a Practical Solution | 8 | Apply the same skills to an unseen diary, constraint, and interlocutor. |

Total: **6 lessons, 69 screens, 2 scripted conversations**.

## L01 — What's Making You Tired?

**Situation:** Leo is worried about a busy week; he studies late and sleeps around five hours.

> **Alex:** You look tired, Leo. Are you okay?  
> **Leo:** I feel stressed. I study late every night.  
> **Alex:** Do you sleep enough?  
> **Leo:** No. I usually sleep about five hours.  
> **Alex:** That is not much rest.  
> **Leo:** I have a busy week, and I am worried about my course.

New core: *tired, stressed, not enough rest, energy, busy week, worried*. Recycle *because*, frequency adverbs and basic feelings. Activities: listen for the problem → distinguish feeling from habit → notice *because* → practise explanation → short personal writing.

**Learner output:** “Leo is tired because he studies late.” / “I feel tired because I sleep late.”

## L02 — Giving Useful Advice

**Situation:** Alex gives Leo supportive advice rather than commands.

> **Leo:** I still feel tired every morning.  
> **Alex:** You should get more rest because you study late.  
> **Leo:** I also forget to take a break.  
> **Alex:** You shouldn't study for hours without a break.  
> **Leo:** A short walk sounds good, too.  
> **Alex:** Yes, a little exercise can be healthy.

New core: *should, shouldn't, rest, healthy, exercise* with *because* recycled. Learners compare actions to take and habits to avoid, listen to weak *should*, and give meaningful advice with an explanation.

**Learner output:** “You should take a break because you feel tired.”

## L03 — Offering a Different Idea

**Situation:** Leo cannot walk after class because he has another commitment. Alex adjusts the idea.

> **Alex:** Why don't you take a long walk after class?  
> **Leo:** I can't do that because I work after class.  
> **Alex:** Okay. Maybe try a short walk at lunch instead.  
> **Leo:** I can do that. I have a little time at lunch.

New core: *Why don't you …?*, *Maybe try …*, *instead*, *short break*, *I can't do that because …*. Learners respond to a stated constraint and keep suggestions gentle.

**Learner output:** “Maybe try a short walk before work instead.”

## L04 — Making a Healthy Change

**Situation:** Leo chooses to finish studying at nine on two evenings rather than change his entire routine.

> **Leo:** I want more energy next week.  
> **Alex:** You should choose one small change.  
> **Leo:** I need to get more rest.  
> **Alex:** When can you stop studying?  
> **Leo:** I can finish at nine on Monday and Wednesday.  
> **Alex:** That sounds like a realistic plan.

New core: *need to*, *a small change*, *a realistic plan*, *sleep earlier*, *make time for*. Students distinguish supportive *should* from a personally necessary *need to*, plan a small achievable change, and write a short plan.

**Learner output:** “I need to finish studying earlier twice a week.”

## L05 — Helping a Friend Feel Better

**Integration only: no new core language.**

**Practice scenario:** `A2-C17-AI-01`. Leo studies late and works **after class on Wednesday**, so that time is unavailable. The learner must adapt, not insist on the first suggestion.

| Turn | Partner | Learner must do |
|---|---|---|
| 1 | “I study late and I feel tired the next day.” | Identify the habit and effect |
| 2 | “What should I change first?” | Give advice and a simple reason |
| 3 | “I work at the café after class on Wednesday.” | Suggest an alternative that respects the constraint |
| 4 | “What do I need to do to start?” | Agree on one manageable next step |

After the conversation, students record a final reminder and write a short supportive follow-up message.

## L06 — Finding a Practical Solution

**Unseen transfer situation:** Maya has a new diary, a report deadline on Friday evening, and a family commitment on **Saturday morning**. Saturday afternoon is available.

**Checkpoint stimulus (reading):**

> **Thursday:** Work 8 a.m.–4 p.m. Study 10 p.m.–midnight. Sleep about five hours.  
> **Friday:** Work 8 a.m.–4 p.m. Report due Friday evening.  
> **Saturday morning:** Help family — not available.  
> **Saturday afternoon:** Free.  
> **Maya:** “I want more energy, but I cannot miss my report deadline or my Saturday family visit.”

**Critical reading item:** *Which time is actually free for a longer break?* → **Saturday afternoon**.

**Scored items:** critical reading 20, two retrieval choices together 10, word-order advice 20, conversation Can-Do 50. The existing runtime calls the 20-point component `listening` even when the supported stimulus is a reading item; do not rename the engine component without checking the actual repo.

**Checkpoint scripted scenario:** `A2-C17-AI-02`, four required learner turns:

1. Explain why Maya feels tired based on the diary.
2. Give helpful advice with a reason without cancelling the report.
3. Propose **Saturday afternoon**, not Saturday morning, when asked about a longer break.
4. Agree on a small change she can begin tonight.

Practised and checkpointed skills overlap, but **person, written source, commitments, proposed alternatives, and first accepted model answers are different**.

**Scoring:** 5 components/items, one critical reading item, 50% Can-Do, `can_do_min: 2`, 70% minimum on other items, targeted retries for the critical item and all four Can-Do moves.

## Coverage and quality caveats

- Only everyday lifestyle suggestions; no medical diagnosis, treatment recommendations or complex wellbeing claims.
- Advice is sympathetic and realistic, with an explicit reason and a smaller alternative when needed.
- Integration/checkpoint lessons introduce **zero new core items**.
- All screen IDs and scenario IDs are unique. Feedback patterns and first-model-answer replay were checked locally.
- This is **authoring output**, not a live runtime validation. The LanguaCinema validator, exact matcher behavior, generated audio and browser play-through still need to run in the repository.
