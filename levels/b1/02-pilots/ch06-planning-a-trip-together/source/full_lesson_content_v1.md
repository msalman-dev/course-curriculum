# Planning a Trip Together

Full authoring drafts; runtime/media/analytic validation pending.

## B1-C06-L01 — Finding Out What Matters

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L01",
  "chapter_id": "B1-C06",
  "position": 1,
  "kind": "lesson",
  "title": "Finding Out What Matters",
  "learner_promise": "Ask about and record another traveller's priorities",
  "micro_objective": "Ask about and record another traveller's priorities",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "within budget",
      "worth + -ing",
      "priorities and access questions"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Ask about and record another traveller's priorities",
    "recap": [
      "within budget",
      "worth + -ing",
      "priorities and access questions"
    ],
    "next_preview": "Next: Comparing Real Itineraries",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Finding Out What Matters",
      "subtitle": "Ask before choosing an activity for someone else.",
      "id": "B1-C06-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Three people, different needs",
      "instruction": "Within budget means not above the spending limit. Step-free means there are no steps on the required route.",
      "lines": [
        {
          "speaker": "maya",
          "text": "What matters most for our Saturday trip?",
          "audio": {
            "text": "What matters most for our Saturday trip?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I can spend up to £20 in total, including transport.",
          "audio": {
            "text": "I can spend up to £20 in total, including transport.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "So we need something within budget. I’d like to visit a museum.",
          "audio": {
            "text": "So we need something within budget. I’d like to visit a museum.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "leo",
          "text": "I need a step-free route and a place to sit. Is the museum worth visiting?",
          "audio": {
            "text": "I need a step-free route and a place to sit. Is the museum worth visiting?",
            "speaker": "leo"
          }
        },
        {
          "speaker": "maya",
          "text": "I think so, but we need to check the access information and the cost first.",
          "audio": {
            "text": "I think so, but we need to check the access information and the cost first.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C06-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Find the real priorities",
      "phrases": [
        {
          "text": "What matters most to you?",
          "audio": {
            "text": "What matters most to you?",
            "speaker": "narrator"
          }
        },
        {
          "text": "What is your total budget?",
          "audio": {
            "text": "What is your total budget?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Do you need a step-free route?",
          "audio": {
            "text": "Do you need a step-free route?",
            "speaker": "narrator"
          }
        },
        {
          "text": "What time do you need to be back?",
          "audio": {
            "text": "What time do you need to be back?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Is it worth visiting?",
          "audio": {
            "text": "Is it worth visiting?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Worth visiting asks whether the experience is valuable enough for its cost/time. Use worth + -ing: worth visiting, worth booking. A preference can change; a strict budget/access/return-time requirement must be preserved.",
      "id": "B1-C06-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which is a firm constraint from the conversation?",
      "options": [
        {
          "text": "Total spending must not exceed £20, and the route must be step-free.",
          "correct": true,
          "feedback": "These are stated needs, not just activity preferences."
        },
        {
          "text": "Everyone must choose the most expensive museum.",
          "correct": false,
          "feedback": "That conflicts with the budget."
        },
        {
          "text": "Leo dislikes every museum.",
          "correct": false,
          "feedback": "He asks whether this museum is worth visiting."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L01-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use the worth pattern",
      "prompt": "Complete: “Is the garden worth ___ (visit)?”",
      "accepted": [
        "visiting"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **visiting**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "An activity is £18 but transport adds £5. Is it within a £20 total budget?",
      "options": [
        {
          "text": "No. £23 is above the limit.",
          "correct": true,
          "feedback": "Include transport: 18 + 5 = 23."
        },
        {
          "text": "Yes. Only the activity price counts.",
          "correct": false,
          "feedback": "The budget explicitly includes transport."
        },
        {
          "text": "Yes. Within budget means close to the limit even if above it.",
          "correct": false,
          "feedback": "Within means not exceeding the stated limit."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Get the requirements first",
      "situation": "Maya has a new preference and two constraints you do not yet know.",
      "goal": "Ask budget and return time before recommending.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I’d like to go somewhere outdoors.",
          "audio": {
            "text": "I’d like to go somewhere outdoors.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask total budget",
            "required": true,
            "accepted": [
              "What is your [total] budget?",
              "How much can you spend [in total]?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **What is your total budget?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Eighteen pounds, including transport.",
          "audio": {
            "text": "Eighteen pounds, including transport.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask return deadline",
            "required": true,
            "accepted": [
              "What time do you need to be back?",
              "When do you need to be back?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **What time do you need to be back?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "By three. I also need a place to sit.",
          "audio": {
            "text": "By three. I also need a place to sit.",
            "speaker": "maya"
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C06-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Record priorities accurately",
      "prompt": "Write a short planning note from the new traveller cards. Separate essential requirements from preferences.",
      "stimulus": {
        "text": "Nora: total £16 maximum; wants art. Sami: needs a step-free route; prefers outdoors. Both must return by 14:00."
      },
      "secondary_text": "Self/teacher review: budget/access/return preserved; preferences recorded as preferences; no choice made before checking listings. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Essentials: no more than £16 each in total, step-free route, back by 14:00. Nora prefers art, and Sami prefers outdoors. We need to check which listing fits both.",
      "review_criteria": [
        "budget/access/return preserved",
        "preferences recorded as preferences",
        "no choice made before checking listings"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L02 — Comparing Real Itineraries

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L02",
  "chapter_id": "B1-C06",
  "position": 2,
  "kind": "lesson",
  "title": "Comparing Real Itineraries",
  "learner_promise": "Compare three options against cost, timing and access requirements",
  "micro_objective": "Compare three options against cost, timing and access requirements",
  "estimated_minutes": 17,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "comparative/superlative patterns and irregular forms",
      "not as…as",
      "evidence-based comparisons"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Compare three options against cost, timing and access requirements",
    "recap": [
      "comparative/superlative patterns and irregular forms",
      "not as…as",
      "evidence-based comparisons"
    ],
    "next_preview": "Next: Leaving Room for a Change",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Comparing Real Itineraries",
      "subtitle": "Compare cost, access and timing together.",
      "id": "B1-C06-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Three complete offers",
      "explanation": "All prices below are per person and include return transport and entry. A — Riverside Gallery: £18 total; step-free; seats; visit 10:00–12:00; back at 12:40. B — Hill Museum: £25 total; step-free lift and seats; visit 11:00–13:00; back at 13:45. C — Tower Walk: £12 total; 80 steps, no alternative access; visit 10:30–12:30; back at 13:00. Requirements: £20 maximum, step-free, return by 14:00. Lift here means an elevator between floors.",
      "note": "",
      "id": "B1-C06-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Build useful comparisons",
      "items": [
        {
          "label": "Short adjective",
          "text": "cheap → cheaper → the cheapest; easy → easier → the easiest",
          "audio": {
            "text": "cheap → cheaper → the cheapest; easy → easier → the easiest",
            "speaker": "narrator"
          }
        },
        {
          "label": "Long adjective",
          "text": "expensive → more expensive → the most expensive; comfortable → more comfortable → the most comfortable",
          "audio": {
            "text": "expensive → more expensive → the most expensive; comfortable → more comfortable → the most comfortable",
            "speaker": "narrator"
          }
        },
        {
          "label": "Irregular",
          "text": "good → better → the best; bad → worse → the worst",
          "audio": {
            "text": "good → better → the best; bad → worse → the worst",
            "speaker": "narrator"
          }
        },
        {
          "label": "Equal comparison frame",
          "text": "The gallery is not as expensive as the museum.",
          "audio": {
            "text": "The gallery is not as expensive as the museum.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Use than after a comparative. Use the superlative to compare within the named set: the cheapest of these three. Do not combine more with cheaper or most with best. A cheapest option can still fail an access requirement.",
      "id": "B1-C06-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which option meets all three requirements?",
      "options": [
        {
          "text": "A — Riverside Gallery.",
          "correct": true,
          "feedback": "£18, step-free and back at 12:40 all fit."
        },
        {
          "text": "B — Hill Museum.",
          "correct": false,
          "feedback": "£25 is over budget."
        },
        {
          "text": "C — Tower Walk.",
          "correct": false,
          "feedback": "The steps violate the step-free requirement."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "An irregular comparison",
      "prompt": "Complete: “For our access needs, A is a ___ (good) option than C.”",
      "accepted": [
        "better"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **better**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Compare within the whole set",
      "prompt": "For the essential step-free requirement, the tower is the ___ (bad) of these three options.",
      "accepted": [
        "worst"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **worst**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L02-S11",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which superlative correctly compares the quoted total prices?",
      "options": [
        {
          "text": "The tower is the cheapest of the three, although it fails the access need.",
          "correct": true,
          "feedback": "£12 is the lowest total, but price is only one requirement."
        },
        {
          "text": "The museum is the most cheapest of the three.",
          "correct": false,
          "feedback": "Do not combine most with cheapest, and £25 is not the lowest."
        },
        {
          "text": "The gallery is more cheaper than the tower.",
          "correct": false,
          "feedback": "Do not combine more with cheaper, and £18 is not lower than £12."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L02-S12",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which comparison is supported by the table?",
      "options": [
        {
          "text": "C is the cheapest, but it is not suitable for the step-free requirement.",
          "correct": true,
          "feedback": "£12 is lowest; the 80 steps still rule it out."
        },
        {
          "text": "B is less expensive than A.",
          "correct": false,
          "feedback": "£25 is more than £18."
        },
        {
          "text": "A returns later than B.",
          "correct": false,
          "feedback": "12:40 is earlier than 13:45."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "reorder",
      "activity_type": "AT-08",
      "prompt": "Compare the two prices.",
      "mode": "words",
      "items": [
        "is",
        "not",
        "as",
        "expensive",
        "as",
        "the",
        "museum",
        "The",
        "gallery"
      ],
      "correct_orders": [
        [
          "The",
          "gallery",
          "is",
          "not",
          "as",
          "expensive",
          "as",
          "the",
          "museum"
        ]
      ],
      "feedback_correct": "The gallery is not as expensive as the museum",
      "feedback_incorrect": "Use: **The gallery is not as expensive as the museum**.",
      "id": "B1-C06-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Make the decisive comparison clear",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "It’s cheaper, but it isn’t step-free.",
        "audio": {
          "text": "It’s cheaper, but it isn’t step-free.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "It’s **CHEAPER** | but it **ISN’T STEP-FREE**."
      },
      "tip": "Stress the benefit and the failing constraint. Avoid losing the negative isn’t when explaining why the cheapest option does not work.",
      "record": true,
      "accepted": [
        "It’s cheaper, but it isn’t step-free."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C06-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Recommend with evidence",
      "situation": "Use the A/B/C table. Maya likes B but the spending limit remains £20.",
      "goal": "Recommend A and explain why cheaper C is not usable.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which option is better for our group?",
          "audio": {
            "text": "Which option is better for our group?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "choose gallery",
            "required": true,
            "accepted": [
              "[The] (gallery|Riverside Gallery|option A|A) [is better|is the best option]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The gallery is the best option.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "But the tower is cheaper. Why not that?",
          "audio": {
            "text": "But the tower is cheaper. Why not that?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain access trade-off",
            "required": true,
            "accepted": [
              "[Although it is cheaper] (it|the tower) (isn’t|is not) step-free.",
              "It has (eighty|80) steps."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The tower is not step-free.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Right. Let’s keep the essential access need.",
          "audio": {
            "text": "Right. Let’s keep the essential access need.",
            "speaker": "maya"
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C06-L02-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Compare a new pair",
      "prompt": "Write three comparisons and a recommendation. Keep every essential need.",
      "stimulus": {
        "text": "New offers: Garden £14, step-free, back 13:30. Art Studio £19, step-free, back 14:20. Budget £20; return deadline 14:00. Prices include transport."
      },
      "secondary_text": "Self/teacher review: 14 versus 19 accurate; return times compared correctly; recommend garden because studio misses deadline; no unsupported quality claim. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The garden is cheaper than the studio and returns earlier. The studio is not as cheap as the garden. The garden is the better option for this trip because we need to return by 14:00.",
      "review_criteria": [
        "14 versus 19 accurate",
        "return times compared correctly",
        "recommend garden because studio misses deadline",
        "no unsupported quality claim"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L02-S10",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L03 — Leaving Room for a Change

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L03",
  "chapter_id": "B1-C06",
  "position": 3,
  "kind": "lesson",
  "title": "Leaving Room for a Change",
  "learner_promise": "Offer a fallback plan using one supported conditional frame",
  "micro_objective": "Offer a fallback plan using one supported conditional frame",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "If that is full, we can…",
      "book in advance",
      "flexible plan / make the most of"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Offer a fallback plan using one supported conditional frame",
    "recap": [
      "If that is full, we can…",
      "book in advance",
      "flexible plan / make the most of"
    ],
    "next_preview": "Next: Offering to Take Care of It",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Leaving Room for a Change",
      "subtitle": "Prepare a workable fallback without restarting the whole plan.",
      "id": "B1-C06-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A plan with one uncertainty",
      "instruction": "Book in advance means reserve before the day. A flexible plan can adapt.",
      "lines": [
        {
          "speaker": "alex",
          "text": "We’re visiting the gallery at ten on Saturday. Our transport is booked.",
          "audio": {
            "text": "We’re visiting the gallery at ten on Saturday. Our transport is booked.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "I’m going to book the guided session, but it might be full.",
          "audio": {
            "text": "I’m going to book the guided session, but it might be full.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "leo",
          "text": "If that is full, we can visit the main exhibition instead.",
          "audio": {
            "text": "If that is full, we can visit the main exhibition instead.",
            "speaker": "leo"
          }
        },
        {
          "speaker": "maya",
          "text": "Good. That keeps the same transport and return time.",
          "audio": {
            "text": "Good. That keeps the same transport and return time.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Then we can make the most of the morning — use the time well, even without the guided session.",
          "audio": {
            "text": "Then we can make the most of the morning — use the time well, even without the guided session.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C06-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Intention, arrangement and fallback",
      "items": [
        {
          "label": "Intention",
          "text": "I’m going to book the session.",
          "audio": {
            "text": "I’m going to book the session.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Confirmed arrangement",
          "text": "We’re taking the ten o’clock bus. The booking is confirmed.",
          "audio": {
            "text": "We’re taking the ten o’clock bus. The booking is confirmed.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Bounded fallback",
          "text": "If that is full, we can visit the main exhibition instead.",
          "audio": {
            "text": "If that is full, we can visit the main exhibition instead.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A2 distinguished intentions and confirmed arrangements. Here practise the one supported if-frame: If + that is full, we can + base verb. It is a limited preview; systematic conditional patterns come in C10. Do not put will after if in this frame.",
      "id": "B1-C06-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The guided session may be full. Which fallback preserves the existing transport and timing?",
      "options": [
        {
          "text": "Visit the main exhibition at the same gallery.",
          "correct": true,
          "feedback": "It fits the same place and time window."
        },
        {
          "text": "Book an overnight trip in a different city.",
          "correct": false,
          "feedback": "That abandons the agreed return and transport."
        },
        {
          "text": "Assume the session is definitely available.",
          "correct": false,
          "feedback": "That does not handle the uncertainty."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Complete the supported frame",
      "prompt": "Complete: “If that is full, we ___ visit the main exhibition.”",
      "accepted": [
        "can"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **can**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence uses the taught frame?",
      "options": [
        {
          "text": "If that is full, we can visit the garden instead.",
          "correct": true,
          "feedback": "If + present form; can + base verb."
        },
        {
          "text": "If that will full, we can visiting the garden.",
          "correct": false,
          "feedback": "Use is full and can visit."
        },
        {
          "text": "If full that is, can we garden.",
          "correct": false,
          "feedback": "Use the model’s statement order."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Keep a flexible plan",
      "situation": "A new workshop may be full. The free exhibition next door is step-free and fits the same return time.",
      "goal": "Offer the supplied fallback and retain the arrangement.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The workshop might be full. What is our backup?",
          "audio": {
            "text": "The workshop might be full. What is our backup?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "use bounded fallback",
            "required": true,
            "accepted": [
              "If that is full we can visit the [free] exhibition [next door] [instead]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If that is full, we can visit the exhibition next door instead.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Does that change our bus booking?",
          "audio": {
            "text": "Does that change our bus booking?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "retain confirmed arrangement",
            "required": true,
            "accepted": [
              "No [we’re still taking the same bus].",
              "We’re [still] taking the same bus.",
              "No the bus booking stays the same."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, we’re still taking the same bus.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C06-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a flexible plan",
      "prompt": "Write a short plan with one intention, one confirmed arrangement and the supported fallback. Explain how it uses the time well.",
      "stimulus": {
        "text": "Confirmed: 09:30 bus, return 13:30. Intention: book a drawing session. Fallback if full: free exhibition in the same building, step-free."
      },
      "secondary_text": "Self/teacher review: forms match confirmation status; bounded if-frame correct; same access/return retained; make the most of has a practical meaning. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "We’re taking the 09:30 bus and returning at 13:30. I’m going to book the drawing session. If that is full, we can visit the free exhibition instead and make the most of the morning.",
      "review_criteria": [
        "forms match confirmation status",
        "bounded if-frame correct",
        "same access/return retained",
        "make the most of has a practical meaning"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L04 — Offering to Take Care of It

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L04",
  "chapter_id": "B1-C06",
  "position": 4,
  "kind": "lesson",
  "title": "Offering to Take Care of It",
  "learner_promise": "Distinguish an existing plan from an offer or decision made during a conversation and commit to one task",
  "micro_objective": "Distinguish an existing plan from an offer or decision made during a conversation and commit to one task",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "will / I’ll for offers, immediate decisions and promises",
      "take care of a task"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Distinguish an existing plan from an offer or decision made during a conversation and commit to one task",
    "recap": [
      "will / I’ll for offers, immediate decisions and promises",
      "take care of a task"
    ],
    "next_preview": "Next: Writing the Shared Itinerary",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Offering to Take Care of It",
      "subtitle": "Choose and commit to a useful task during the conversation.",
      "id": "B1-C06-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Who can handle the booking?",
      "instruction": "Take care of means handle the task.",
      "lines": [
        {
          "speaker": "maya",
          "text": "Nobody has booked the gallery tickets yet.",
          "audio": {
            "text": "Nobody has booked the gallery tickets yet.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I’ll take care of it. I’ll book them tonight.",
          "audio": {
            "text": "I’ll take care of it. I’ll book them tonight.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "leo",
          "text": "Thanks. I’m taking the 09:30 bus; that’s already booked.",
          "audio": {
            "text": "Thanks. I’m taking the 09:30 bus; that’s already booked.",
            "speaker": "leo"
          }
        },
        {
          "speaker": "maya",
          "text": "We also need to check the lift.",
          "audio": {
            "text": "We also need to check the lift.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I’ll call the gallery now and ask.",
          "audio": {
            "text": "I’ll call the gallery now and ask.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C06-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Why use each future form?",
      "items": [
        {
          "label": "Existing intention",
          "text": "I’m going to book the tickets tonight. That was my plan before this conversation.",
          "audio": {
            "text": "I’m going to book the tickets tonight. That was my plan before this conversation.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Immediate offer/decision",
          "text": "Nobody has booked them? I’ll do it.",
          "audio": {
            "text": "Nobody has booked them? I’ll do it.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Confirmed arrangement",
          "text": "We’re taking the 09:30 bus; we have the booking.",
          "audio": {
            "text": "We’re taking the 09:30 bus; we have the booking.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "I’ll = I will; after will use the base verb. In this context it signals an offer or decision made now, and can commit you to doing it. The forms can overlap in real use; the context explains the intended contrast, not an absolute ban on alternatives.",
      "id": "B1-C06-L04-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Maya has just said nobody can check the lift. You decide to help now. Which offer fits?",
      "options": [
        {
          "text": "I’ll call the gallery and check it.",
          "correct": true,
          "feedback": "This is a new offer made in response."
        },
        {
          "text": "I called it yesterday, although I didn’t.",
          "correct": false,
          "feedback": "That invents a completed action."
        },
        {
          "text": "I am call the gallery.",
          "correct": false,
          "feedback": "Use a grammatical offer: I’ll call."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L04-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the base verb",
      "prompt": "Complete: “I’ll ___ (book) the tickets.”",
      "accepted": [
        "book"
      ],
      "near_misses": [
        {
          "pattern": "booking",
          "feedback": "After will/’ll, use the base verb **book**."
        }
      ],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **book**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Make the commitment clear",
      "explanation": "I’ll send you the confirmation tonight commits to a task and time. Do not promise a result you cannot control, such as a guaranteed lift repair; promise to call and check. You may also hear Shall I book it? as an offer, but this optional form is not required here.",
      "note": "",
      "id": "B1-C06-L04-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Hear I’ll as a commitment",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "I’ll book the tickets and send you the confirmation tonight.",
        "audio": {
          "text": "I’ll book the tickets and send you the confirmation tonight.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "**I’LL BOOK** the tickets | and **SEND** you the confirmation **TONIGHT**."
      },
      "tip": "Keep the final /l/ in I’ll audible enough to distinguish I’ll book from I book. Accents differ; the listener needs to recognise the commitment.",
      "record": true,
      "accepted": [
        "I’ll book the tickets and send you the confirmation tonight."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C06-L04-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Share the work",
      "situation": "You decide now to check access. Maya handles the tickets. You can send an answer this evening.",
      "goal": "Offer a task and commit to a time.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I can book the tickets. Can someone check the step-free route?",
          "audio": {
            "text": "I can book the tickets. Can someone check the step-free route?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "offer to handle access check",
            "required": true,
            "accepted": [
              "I’ll (check the step-free route|call and check the access|take care of (it|the access check)).",
              "I will check the step-free route."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll check the step-free route.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "When can you let us know?",
          "audio": {
            "text": "When can you let us know?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "commit to a clear time",
            "required": true,
            "accepted": [
              "I’ll (send you the answer|let you know|send the details) this evening.",
              "I will let you know this evening."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll let you know this evening.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C06-L04-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Make an achievable offer",
      "prompt": "Write a reply to a planning message. Offer one task, say when you can report back, and distinguish it from an already confirmed arrangement.",
      "stimulus": {
        "text": "Message: “Our 10:15 train is booked, but nobody has checked the gallery’s step-free entrance. Can someone help?”"
      },
      "secondary_text": "Self/teacher review: new offer uses will appropriately; task within your control; report-back time; confirmed train retained. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’ll call the gallery and check the step-free entrance. I’ll send you the details tonight. We’re still taking the booked 10:15 train.",
      "review_criteria": [
        "new offer uses will appropriately",
        "task within your control",
        "report-back time",
        "confirmed train retained"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L04-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L05 — Writing the Shared Itinerary

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L05",
  "chapter_id": "B1-C06",
  "position": 5,
  "kind": "lesson",
  "title": "Writing the Shared Itinerary",
  "learner_promise": "Produce a usable plan that explains choices and includes a fallback",
  "micro_objective": "Produce a usable plan that explains choices and includes a fallback",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Produce a usable plan that explains choices and includes a fallback",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Agreeing on a Weekend Together",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Writing the Shared Itinerary",
      "subtitle": "Write one plan the whole group can use.",
      "id": "B1-C06-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A model itinerary",
      "explanation": "Saturday plan: 09:30 booked bus; 10:00 Riverside Gallery; return at 12:40. Total £18 each including transport and entry, within our £20 budget. The route is step-free and has seats. Although the tower is cheaper, its steps do not meet our access need. Alex will check the entrance tonight; Maya will send the booking confirmation. If the guided session is full, we can visit the main exhibition instead. The return bus stays the same.",
      "note": "",
      "id": "B1-C06-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence preserves the earlier travel-problem learning?",
      "options": [
        {
          "text": "The return bus stays the same, with a clear time and booking.",
          "correct": true,
          "feedback": "A usable itinerary retains the transport details rather than only naming activities."
        },
        {
          "text": "Everyone can make a different assumption about transport.",
          "correct": false,
          "feedback": "That creates an unclear arrangement."
        },
        {
          "text": "The cheapest activity is always the best.",
          "correct": false,
          "feedback": "It may fail access or return needs."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Write for action, not a grammar checklist",
      "explanation": "Include times, location, total per-person cost, transport, essential needs, task owners and a fallback. Say which bookings are confirmed and which are intentions. If a route changes, state the replacement and confirm ticket use rather than assuming it.",
      "note": "",
      "id": "B1-C06-L05-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the responsibility",
      "prompt": "Use I’ll to volunteer to send the booking confirmation tonight.",
      "accepted": [
        "I’ll send [you] the booking confirmation tonight.",
        "I will send [you] the booking confirmation tonight."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **I’ll send the booking confirmation tonight.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C06-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new shared itinerary",
      "prompt": "Use the new planning card. Write a plan your two friends can follow, with one reason and one fallback.",
      "stimulus": {
        "text": "Budget £22 each; step-free essential; return by 15:00. Confirmed 10:00 bus, back 14:10. Garden £20 total including transport/entry, step-free/seats. Drawing session at garden not confirmed; free garden walk as fallback. Nora offers to book the session tonight; Sami checks transport-ticket validity with the operator."
      },
      "secondary_text": "Self/teacher review: all times/cost/access retained; confirmed versus not confirmed clear; responsibilities accurate; fallback uses taught frame; transport validity is checked. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "We’re taking the booked 10:00 bus and returning at 14:10. The garden costs £20 each including transport and entry, within our £22 limit, and the route is step-free with seats. Nora will try to book the drawing session tonight. If that is full, we can take the free garden walk instead. Sami will check ticket validity with the operator.",
      "review_criteria": [
        "all times/cost/access retained",
        "confirmed versus not confirmed clear",
        "responsibilities accurate",
        "fallback uses taught frame",
        "transport validity is checked"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L05-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Revise after a new fact",
      "prompt": "The drawing session is now full. Revise only the parts the group needs to act on; keep the essential needs.",
      "stimulus": {
        "text": "The free garden walk remains available and step-free. The operator has changed the booked 14:10 return to a 14:20 replacement service and confirms that the same ticket is valid with no extra payment. The group still needs to return by 15:00."
      },
      "secondary_text": "Self/teacher review: explicit new activity; replacement return 14:20 still before 15:00; same ticket/no extra payment recorded; unchanged access needs retained. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Update: The drawing session is full, so we’re taking the free garden walk instead. The operator confirms a 14:20 replacement return service. Our existing ticket is valid with no extra payment, and we still return before 15:00. The route remains step-free.",
      "review_criteria": [
        "explicit new activity",
        "replacement return 14:20 still before 15:00",
        "same ticket/no extra payment recorded",
        "unchanged access needs retained"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L05-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L06 — Agreeing on a Weekend Together

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L06",
  "chapter_id": "B1-C06",
  "position": 6,
  "kind": "lesson",
  "title": "Agreeing on a Weekend Together",
  "learner_promise": "Reach a compromise while preserving both travellers' essential needs",
  "micro_objective": "Reach a compromise while preserving both travellers' essential needs",
  "estimated_minutes": 17,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Reach a compromise while preserving both travellers' essential needs",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: A Trip for Different Priorities",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Agreeing on a Weekend Together",
      "subtitle": "Reach a compromise that respects firm requirements.",
      "id": "B1-C06-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A preference is negotiable",
      "instruction": "Listen for the difference between a need and a preferred activity.",
      "lines": [
        {
          "speaker": "maya",
          "text": "I prefer the art studio, but it costs £24 in total.",
          "audio": {
            "text": "I prefer the art studio, but it costs £24 in total.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "My limit is £20. The gallery is £18 and step-free.",
          "audio": {
            "text": "My limit is £20. The gallery is £18 and step-free.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "leo",
          "text": "I prefer being outdoors, but I need a seat and a step-free route. The gallery works if we keep the seated garden break.",
          "audio": {
            "text": "I prefer being outdoors, but I need a seat and a step-free route. The gallery works if we keep the seated garden break.",
            "speaker": "leo"
          }
        },
        {
          "speaker": "maya",
          "text": "That sounds fair. I’ll book the gallery, and we can have the garden break afterwards.",
          "audio": {
            "text": "That sounds fair. I’ll book the gallery, and we can have the garden break afterwards.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C06-L06-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What made this compromise workable?",
      "options": [
        {
          "text": "The group changed preferences while keeping budget and access needs.",
          "correct": true,
          "feedback": "They did not ask anyone to ignore a firm limit."
        },
        {
          "text": "Alex agreed to spend more than his limit.",
          "correct": false,
          "feedback": "The £18 gallery stays within £20."
        },
        {
          "text": "Leo accepted steps without a seat.",
          "correct": false,
          "feedback": "The route remains step-free and the garden break has seats."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C06-L06-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different group plan",
      "situation": "Practice facts: £18 maximum; step-free and back by two essential. You prefer art. Maya prefers outdoors. Gallery plus seated garden break costs £16 total, is step-free and returns at 13:40.",
      "goal": "Ask about a need, propose the compromise, justify and offer a task.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I’d like to be outdoors. What should we check first?",
          "audio": {
            "text": "I’d like to be outdoors. What should we check first?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask a specific need question",
            "required": true,
            "accepted": [
              "What is your [total] budget?",
              "What time do you need to be back?",
              "Do you need a step-free route?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **What time do you need to be back?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Our limits are eighteen pounds, step-free and back by two.",
          "audio": {
            "text": "Our limits are eighteen pounds, step-free and back by two.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "propose compromise",
            "required": true,
            "accepted": [
              "We can visit the gallery and (have|take) a [seated] garden break.",
              "How about the gallery and a [seated] garden break?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We can visit the gallery and have a seated garden break.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why does that work?",
          "audio": {
            "text": "Why does that work?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "justify essential fit",
            "required": true,
            "accepted": [
              "It costs (sixteen pounds|£16|16) [in total] [and] it is step-free [and] we (get back|return) at (13 40|13:40|one forty).",
              "It costs (sixteen pounds|£16|16) [in total] [and] (it is|is) step-free [and] we (get back|return) at (13 40|13:40|one forty)."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It costs sixteen pounds, is step-free and we return at one forty.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Good. Nobody has booked it yet.",
          "audio": {
            "text": "Good. Nobody has booked it yet.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "offer a task",
            "required": true,
            "accepted": [
              "I’ll (book it|take care of (it|the booking)).",
              "I will book it."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll book it.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C06-L06-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Negotiate with a real listener",
      "prompt": "In pairs, invent two different preferences plus a total budget, access requirement and return deadline. Use three new listings. Agree on one plan or explain what must change if none fits.",
      "stimulus": {
        "text": "Each partner must ask a question and respond to a genuinely new concern."
      },
      "secondary_text": "Self/teacher review: needs not silently dropped; comparison based on listing evidence; both preferences acknowledged; specific responsibility and fallback. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. A good compromise preserves essential constraints and records exactly what the partners agreed.",
      "review_criteria": [
        "needs not silently dropped",
        "comparison based on listing evidence",
        "both preferences acknowledged",
        "specific responsibility and fallback"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L06-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C06-L07 — A Trip for Different Priorities

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C06-L07",
  "chapter_id": "B1-C06",
  "position": 7,
  "kind": "checkpoint",
  "title": "A Trip for Different Priorities",
  "learner_promise": "Agree on a new itinerary when one preferred activity becomes unavailable",
  "micro_objective": "Agree on a new itinerary when one preferred activity becomes unavailable",
  "estimated_minutes": 22,
  "support_range": [
    "S0",
    "S5"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Agree on a new itinerary when one preferred activity becomes unavailable",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Sharing Food Traditions",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "A Trip for Different Priorities",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C06-L07-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence makes a new offer during the conversation?",
      "options": [
        {
          "text": "I’ll check the entrance tonight.",
          "correct": true,
          "feedback": "It volunteers a task and a reporting time."
        },
        {
          "text": "We’re taking the booked bus at ten.",
          "correct": false,
          "feedback": "That states an existing arrangement."
        },
        {
          "text": "I checked the entrance yesterday.",
          "correct": false,
          "feedback": "That states a completed event."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C06-L07-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which option meets all the essential needs?",
      "options": [
        {
          "text": "The £19 garden trip, step-free, returning at 14:20.",
          "correct": true,
          "feedback": "£19 ≤ £22; step-free; return before 14:30."
        },
        {
          "text": "The £15 tower trip, with steps, returning at 13:50.",
          "correct": false,
          "feedback": "The stairs violate the access requirement."
        },
        {
          "text": "The £24 museum trip, step-free, returning at 14:10.",
          "correct": false,
          "feedback": "The total cost is above £22."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new trip, the total budget is twenty-two pounds each, the route must be step-free, and everyone must return by fourteen thirty. The garden costs nineteen pounds including transport and returns at fourteen twenty. It is step-free. The tower costs fifteen pounds but has steps. The museum is step-free and returns at fourteen ten, but costs twenty-four pounds in total.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C06-L07-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A comparison with evidence",
      "prompt": "Complete: “The £19 garden trip is ___ (cheap) than the £24 museum trip.”",
      "accepted": [
        "cheaper"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **cheaper**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C06-L07-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The session may be full. Which fallback uses the taught frame and preserves the plan?",
      "options": [
        {
          "text": "If that is full, we can visit the free exhibition in the same building.",
          "correct": true,
          "feedback": "It supplies an available nearby alternative using the supported frame."
        },
        {
          "text": "If that will full, we can visiting another city.",
          "correct": false,
          "feedback": "The form is wrong and the new city may break the constraints."
        },
        {
          "text": "We can ignore the return deadline.",
          "correct": false,
          "feedback": "That drops an essential requirement."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C06-L07-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C06-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C06-L07-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A workshop becomes unavailable",
      "scenario_id": "B1-C06-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C06-L07-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a different agreed itinerary",
      "prompt": "Write a concise plan from the new card. Include a reason, responsibility and fallback.",
      "stimulus": {
        "text": "Budget £17 each; step-free; return by 13:00. Library art display £16 total with transport, step-free/seats, return 12:40. Guided talk may be full; self-guided display is available at the same time and price. Amal offers to reserve the talk tonight. Bus already booked."
      },
      "secondary_text": "Self/teacher review: £16 within £17; access and 12:40 return; booking status and owner; supported fallback preserves constraints. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "We’re taking the booked bus to the library art display and returning at 12:40. The £16 total is within our £17 budget, and the route is step-free with seats. Amal will reserve the talk tonight. If that is full, we can visit the display without a guide instead, at the same time and price.",
      "review_criteria": [
        "£16 within £17",
        "access and 12:40 return",
        "booking status and owner",
        "supported fallback preserves constraints"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L07-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Agree on an independent plan after a change",
      "prompt": "Partner gives new preferences, a spending limit, an access requirement and a return deadline. One preferred activity becomes unavailable. Negotiate a different feasible plan and assign one task.",
      "stimulus": {
        "text": "Use three fresh listings. If no listing meets all essential needs, explain that and ask for a new option."
      },
      "secondary_text": "Self/teacher review: all constraints evaluated; compromise responds to actual preference; new unavailability handled; offer/arrangement distinction clear; accurate final itinerary. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No single fixed answer: preserve the actual budget, access and return requirements, or explicitly request a different option when none fits.",
      "review_criteria": [
        "all constraints evaluated",
        "compromise responds to actual preference",
        "new unavailability handled",
        "offer/arrangement distinction clear",
        "accurate final itinerary"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C06-L07-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C06-SC-01",
      "title": "A workshop becomes unavailable",
      "situation": "New fact card: budget £24 each including transport; step-free required; return by 15:00. Confirmed bus returns 14:30. Bookshop workshop is full. Same-building exhibition is £21 total, step-free, seats and available. Tower is £15 but has steps. You can offer to book the exhibition tonight.",
      "learner_role": "A friend negotiating the revised day with Maya.",
      "goal": "Choose a feasible alternative, justify the trade-off, retain transport and commit to a task.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The bookshop workshop is full. What can we do?",
          "audio": {
            "text": "The bookshop workshop is full. What can we do?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "propose feasible fallback",
            "required": true,
            "accepted": [
              "If that is full we can visit the exhibition [instead].",
              "We can visit the exhibition [instead]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If that is full, we can visit the exhibition instead.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The tower is cheaper. Why not choose that?",
          "audio": {
            "text": "The tower is cheaper. Why not choose that?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve access requirement",
            "required": true,
            "accepted": [
              "[Although it is cheaper] (it|the tower) (isn’t|is not) step-free.",
              "The tower has steps [and we need a step-free route]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The tower has steps, and we need a step-free route.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Does the exhibition fit our budget and return time?",
          "audio": {
            "text": "Does the exhibition fit our budget and return time?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm budget and return",
            "required": true,
            "accepted": [
              "It costs (twenty one pounds|£21|21) [in total] [and] we (get back|return) at (14 30|14:30|two thirty)."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It costs twenty-one pounds and we return at two thirty.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Who can handle the new booking?",
          "audio": {
            "text": "Who can handle the new booking?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "offer task and time",
            "required": true,
            "accepted": [
              "I’ll book (it|the exhibition) tonight.",
              "I will book (it|the exhibition) tonight."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll book the exhibition tonight.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Thanks. We’re keeping the same booked bus.",
          "audio": {
            "text": "Thanks. We’re keeping the same booked bus.",
            "speaker": "maya"
          }
        }
      ],
      "mode": "checkpoint",
      "band": "B1-Early",
      "support_level": "S5",
      "characters": [
        {
          "id": "maya",
          "role": "A helpful interlocutor who asks relevant questions and supplies the authored complication."
        }
      ],
      "allowed_language": [
        "Chapter development language"
      ],
      "forbidden_topics": [],
      "success_criteria": [
        "propose feasible fallback",
        "preserve access requirement",
        "confirm budget and return",
        "offer task and time"
      ],
      "not_required": [
        "one exact model wording",
        "automatic proficiency certification"
      ],
      "can_do_rubric": {
        "3": "Essential facts/moves communicated without models; bounded scripted evidence only.",
        "2": "All essential moves communicated with keyword support at most.",
        "1": "Completed using frames/models or partner help.",
        "0": "An essential fact or decision remains unresolved."
      }
    }
  ],
  "scoring": {
    "components": [
      {
        "id": "retrieval",
        "screens": [
          "B1-C06-L07-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C06-L07-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C06-L07-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C06-L07-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C06-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C06-L07-S03"
      ]
    }
  },
  "results": {
    "passed": {
      "title": "Checkpoint practice completed",
      "body": "Review support used and independent work separately. Scripted matching alone does not certify the chapter outcome."
    },
    "not_yet": {
      "title": "Practise the missing skill",
      "retry_targets": [
        {
          "when": "critical comprehension wrong",
          "trigger": {
            "critical_screen": "B1-C06-L07-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "propose feasible fallback"
          },
          "focus_card": "Use the facts, respond to the new information, then confirm.",
          "retry": "part",
          "cta": "Practise this skill"
        }
      ]
    }
  }
}
```
