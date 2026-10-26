# Making Everyday Money Decisions

Full authoring drafts; exact original activities, keys, scripts and feedback. Current player/media/analytic validation pending.


## B1-C12-L01 — Reading the Real Cost

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L01",
  "chapter_id": "B1-C12",
  "position": 1,
  "kind": "lesson",
  "title": "Reading the Real Cost",
  "learner_promise": "Compare recurring costs, limits and trade-offs in two everyday purchases",
  "micro_objective": "Compare recurring costs, limits and trade-offs in two everyday purchases",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "monthly fee / expense / afford",
      "save up for / set money aside",
      "too much / too many / not enough / a few / a little"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Compare recurring costs, limits and trade-offs in two everyday purchases",
    "recap": [
      "monthly fee / expense / afford",
      "save up for / set money aside",
      "too much / too many / not enough / a few / a little"
    ],
    "next_preview": "Next: What Would You Do?",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Reading the Real Cost",
      "subtitle": "Compare the full stated cost rather than one attractive number.",
      "id": "B1-C12-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two fictional course-tool offers",
      "explanation": "Practice budget: £15 a month, with no spare money for an upfront payment this month. A: £12 monthly fee; £0 setup; ten practice recordings included each month. B: £8 monthly fee; £25 one-off setup; twenty recordings included each month. A monthly fee repeats each month; the setup payment happens once. An expense is money spent for something. All figures here are invented language-practice facts.",
      "note": "",
      "id": "B1-C12-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Explain cost and quantity",
      "phrases": [
        {
          "text": "I can afford the monthly fee.",
          "audio": {
            "text": "I can afford the monthly fee.",
            "speaker": "narrator"
          }
        },
        {
          "text": "I’m saving up for a course.",
          "audio": {
            "text": "I’m saving up for a course.",
            "speaker": "narrator"
          }
        },
        {
          "text": "I set a little money aside each week.",
          "audio": {
            "text": "I set a little money aside each week.",
            "speaker": "narrator"
          }
        },
        {
          "text": "There are too many extra tasks.",
          "audio": {
            "text": "There are too many extra tasks.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The setup costs too much.",
          "audio": {
            "text": "The setup costs too much.",
            "speaker": "narrator"
          }
        },
        {
          "text": "I have a few questions, but not enough information.",
          "audio": {
            "text": "I have a few questions, but not enough information.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Afford means have enough money for the stated cost. Too much/a little go with uncountable amounts here; too many/a few with countable plural things. Enough comes before the noun: enough money. Include one-off costs when the question asks about the first month.",
      "id": "B1-C12-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which offer fits the first-month cash limit?",
      "options": [
        {
          "text": "A: £12 in the first month.",
          "correct": true,
          "feedback": "£12 is within £15 with no setup payment."
        },
        {
          "text": "B: £8 in the first month.",
          "correct": false,
          "feedback": "B actually needs £8 + £25 = £33 in the first month."
        },
        {
          "text": "Both because monthly fees are below £15.",
          "correct": false,
          "feedback": "That ignores B’s one-off setup payment."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L01-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Countable or uncountable?",
      "prompt": "Complete: “There are too ___ extra charges.”",
      "accepted": [
        "many"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **many**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Enough before the noun",
      "prompt": "Complete: “I don’t have ___ money for the £25 setup payment.”",
      "accepted": [
        "enough"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **enough**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different first-month total",
      "situation": "New card: A £9 monthly plus £6 setup; B £13 monthly, no setup. First-month limit £14.",
      "goal": "Select a feasible offer and explain the full total.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which fits the first month?",
          "audio": {
            "text": "Which fits the first month?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "choose feasible offer",
            "required": true,
            "accepted": [
              "[Offer] B [fits].",
              "I can afford [offer] B."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Offer B fits.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why not the nine-pound offer?",
          "audio": {
            "text": "Why not the nine-pound offer?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "include setup in total",
            "required": true,
            "accepted": [
              "It costs (fifteen pounds|£15|15) in the first month.",
              "Nine plus six is fifteen [so it is over budget]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It costs fifteen pounds in the first month.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Explain a budget choice from evidence",
      "prompt": "Write a short comparison using the original A/B offers. Distinguish monthly and first-month cost and mention a question that remains.",
      "stimulus": {
        "text": "Do not assume an unstated discount, borrowing option or cancellation right."
      },
      "secondary_text": "Self/teacher review: A first month £12/B £33; B monthly cheaper but upfront fails; practical follow-up question. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "B has a lower monthly fee, but its first month costs £33 including setup. A costs £12 in the first month and fits the £15 limit. I would ask whether unused recordings carry over, because the card does not say.",
      "review_criteria": [
        "A first month £12/B £33",
        "B monthly cheaper but upfront fails",
        "practical follow-up question"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L02 — What Would You Do?

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L02",
  "chapter_id": "B1-C12",
  "position": 2,
  "kind": "lesson",
  "title": "What Would You Do?",
  "learner_promise": "Explain an imagined present choice and its reason",
  "micro_objective": "Explain an imagined present choice and its reason",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "second conditional: if + past → would + base",
      "imagined present choice"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Explain an imagined present choice and its reason",
    "recap": [
      "second conditional: if + past → would + base",
      "imagined present choice"
    ],
    "next_preview": "Next: Looking at the Other Option",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "What Would You Do?",
      "subtitle": "Explore an imagined choice without pretending the money is available.",
      "id": "B1-C12-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "More money, a different choice",
      "instruction": "The past form marks an imagined present situation here.",
      "lines": [
        {
          "speaker": "alex",
          "text": "I have only fifteen pounds this month.",
          "audio": {
            "text": "I have only fifteen pounds this month.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What would you do if you had thirty pounds available?",
          "audio": {
            "text": "What would you do if you had thirty pounds available?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "If I had thirty pounds, I would set some money aside for the course.",
          "audio": {
            "text": "If I had thirty pounds, I would set some money aside for the course.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Would you buy the extra practice pack?",
          "audio": {
            "text": "Would you buy the extra practice pack?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I would compare the included recordings first. More money would not make every offer useful.",
          "audio": {
            "text": "I would compare the included recordings first. More money would not make every offer useful.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C12-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Imagine a different present",
      "items": [
        {
          "label": "Condition",
          "text": "If I had more money…",
          "audio": {
            "text": "If I had more money…",
            "speaker": "narrator"
          }
        },
        {
          "label": "Result",
          "text": "…I would choose the longer course.",
          "audio": {
            "text": "…I would choose the longer course.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Contracted result",
          "text": "If I had more time, I’d practise every morning.",
          "audio": {
            "text": "If I had more time, I’d practise every morning.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Use if + a past form and would + base verb for these imagined present choices. Had here does not report money received yesterday. I’d means I would in I’d choose. This lesson focuses on ordinary imagined choices, not all conditional meanings.",
      "id": "B1-C12-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence imagines a different present situation?",
      "options": [
        {
          "text": "If I had more time, I would take the longer course.",
          "correct": true,
          "feedback": "It explores a condition different from the stated situation."
        },
        {
          "text": "I had more time yesterday.",
          "correct": false,
          "feedback": "That reports a past fact."
        },
        {
          "text": "If I will have more time, I would took it.",
          "correct": false,
          "feedback": "The taught pattern needs if + past and would + base."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use the base verb",
      "prompt": "Complete: “If I had more money, I would ___ (choose) a different plan.”",
      "accepted": [
        "choose"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **choose**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "The imagined condition",
      "prompt": "Complete: “If she ___ (have) more time, she would practise daily.”",
      "accepted": [
        "had"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **had**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Make the imagined result clear",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "If I had more time, I’d try the longer course.",
        "audio": {
          "text": "If I had more time, I’d try the longer course.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "If I had **MORE TIME** | I’d try the **LONGER COURSE**."
      },
      "tip": "Keep the two parts clear. In this sentence I’d means I would; the following base verb try helps identify it.",
      "record": true,
      "accepted": [
        "If I had more time, I’d try the longer course."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C12-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "An imagined study choice",
      "situation": "Actual card: little free time. Imagine two extra free hours each week; you would join a conversation group because you want speaking practice.",
      "goal": "State the imagined choice and reason.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What would you do if you had two extra free hours?",
          "audio": {
            "text": "What would you do if you had two extra free hours?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give imagined result",
            "required": true,
            "accepted": [
              "If I had two extra free hours [each week] I would join a conversation group.",
              "I would join a conversation group."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If I had two extra free hours, I would join a conversation group.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why that choice?",
          "audio": {
            "text": "Why that choice?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give relevant reason",
            "required": true,
            "accepted": [
              "Because I want [more] speaking practice.",
              "I want [more] speaking practice."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Because I want more speaking practice.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Your imagined alternative",
      "prompt": "Write two imagined choices using a real or invented limitation. Give one reason.",
      "stimulus": {
        "text": "You may imagine more time, more space or a larger practice budget. Keep the actual limitation distinct."
      },
      "secondary_text": "Self/teacher review: if + past/would + base; present imagination not a claimed past event; choice and reason connected. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I have little time after work. If I had an extra hour, I would join the conversation group because I want more speaking practice. If I had more space at home, I would practise with a partner there.",
      "review_criteria": [
        "if + past/would + base",
        "present imagination not a claimed past event",
        "choice and reason connected"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L02-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L03 — Looking at the Other Option

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L03",
  "chapter_id": "B1-C12",
  "position": 3,
  "kind": "lesson",
  "title": "Looking at the Other Option",
  "learner_promise": "Respond to a hypothetical alternative without confusing it with a likely plan",
  "micro_objective": "Respond to a hypothetical alternative without confusing it with a likely plan",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "first versus second conditional in context",
      "too/enough with the actual constraint"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Respond to a hypothetical alternative without confusing it with a likely plan",
    "recap": [
      "first versus second conditional in context",
      "too/enough with the actual constraint"
    ],
    "next_preview": "Next: Checking the Terms Before I Agree",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Looking at the Other Option",
      "subtitle": "Keep a likely plan separate from an imagined alternative.",
      "id": "B1-C12-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "One expected payment, one imagined budget",
      "explanation": "Practice card: a confirmed £10 reimbursement arrives tomorrow. The learner currently has £8. A £16 practice pack is a realistic option after that payment. A £60 course is still outside the budget. The learner imagines having £60, but no such extra money is expected.",
      "note": "",
      "id": "B1-C12-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Likelihood and viewpoint",
      "items": [
        {
          "label": "Realistic future condition",
          "text": "If the £10 arrives tomorrow, I can buy the £16 pack.",
          "audio": {
            "text": "If the £10 arrives tomorrow, I can buy the £16 pack.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Imagined different situation",
          "text": "If I had £60, I would consider the longer course.",
          "audio": {
            "text": "If I had £60, I would consider the longer course.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "C10 taught realistic if + present with will/can/might. Use the second conditional for an imagined alternative here. The choice of form reflects the speaker’s view and context; it is not determined by price alone.",
      "id": "B1-C12-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which statement fits the actual expected funds?",
      "options": [
        {
          "text": "If the £10 arrives, I can afford the £16 pack.",
          "correct": true,
          "feedback": "£8 + £10 = £18, enough for £16."
        },
        {
          "text": "The learner already has £60.",
          "correct": false,
          "feedback": "That is an imagined amount."
        },
        {
          "text": "The £10 makes the £60 course affordable.",
          "correct": false,
          "feedback": "£18 is still below £60."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the imagined result form",
      "prompt": "Complete: “If I had £60, I ___ consider the course.”",
      "accepted": [
        "would"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **would**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which statement accurately describes the current £8?",
      "options": [
        {
          "text": "It is not enough for the £16 pack yet.",
          "correct": true,
          "feedback": "Eight is below sixteen."
        },
        {
          "text": "It is too many money.",
          "correct": false,
          "feedback": "Money is uncountable here; the phrase is also not enough for this price."
        },
        {
          "text": "It is enough for the £60 course.",
          "correct": false,
          "feedback": "That contradicts the amounts."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different realistic and imagined choice",
      "situation": "New facts: £5 now; £12 confirmed tomorrow; pack £15; full course £50 hypothetical only.",
      "goal": "Separate feasible future from imagined alternative.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What can you buy after the expected payment?",
          "audio": {
            "text": "What can you buy after the expected payment?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give realistic condition",
            "required": true,
            "accepted": [
              "If the twelve pounds arrives I can buy the fifteen-pound pack.",
              "If the payment arrives I can afford the pack."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If the payment arrives, I can afford the pack.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What about the fifty-pound course?",
          "audio": {
            "text": "What about the fifty-pound course?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state imagined alternative",
            "required": true,
            "accepted": [
              "If I had fifty pounds I would consider the course.",
              "I would consider it if I had fifty pounds."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If I had fifty pounds, I would consider the course.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Explain both viewpoints",
      "prompt": "Write a decision note using a realistic expected change and an imagined different situation.",
      "stimulus": {
        "text": "New card: £7 now, confirmed £8 tomorrow, pack £14; imagined £40 course, no extra funds expected for it."
      },
      "secondary_text": "Self/teacher review: £15 expected covers £14; first form for realistic condition; second form for imagined course; no claim that hypothetical funds exist. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "If the £8 arrives tomorrow, I can afford the £14 pack because I will have £15. If I had £40, I would consider the longer course, but that money is not available or expected.",
      "review_criteria": [
        "£15 expected covers £14",
        "first form for realistic condition",
        "second form for imagined course",
        "no claim that hypothetical funds exist"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L04 — Checking the Terms Before I Agree

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L04",
  "chapter_id": "B1-C12",
  "position": 4,
  "kind": "lesson",
  "title": "Checking the Terms Before I Agree",
  "learner_promise": "Compare a simple rental or phone-service offer using its recurring cost, deposit, included services and stated cancellation condition",
  "micro_objective": "Compare a simple rental or phone-service offer using its recurring cost, deposit, included services and stated cancellation condition",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "deposit / included / monthly fee / cancel",
      "read the stated cancellation condition"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Compare a simple rental or phone-service offer using its recurring cost, deposit, included services and stated cancellation condition",
    "recap": [
      "deposit / included / monthly fee / cancel",
      "read the stated cancellation condition"
    ],
    "next_preview": "Next: Asking About the Documents I Need",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Checking the Terms Before I Agree",
      "subtitle": "Read upfront cost, recurring cost and the stated condition together.",
      "id": "B1-C12-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two fictional room-study offers",
      "explanation": "Prices are for language practice, not real rental advice. A: £80 monthly; £30 deposit paid at the start; internet included; deposit returned after the key is returned; cancel by written message at least seven days before the next month starts. B: £70 monthly; £60 deposit; internet £15 monthly extra; deposit returned after key return; cancellation requires a message at least fourteen days before the next month. No other conditions are supplied.",
      "note": "",
      "id": "B1-C12-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Names for the terms",
      "phrases": [
        {
          "text": "What is included in the monthly fee?",
          "audio": {
            "text": "What is included in the monthly fee?",
            "speaker": "narrator"
          }
        },
        {
          "text": "How much is the deposit?",
          "audio": {
            "text": "How much is the deposit?",
            "speaker": "narrator"
          }
        },
        {
          "text": "When is the deposit returned?",
          "audio": {
            "text": "When is the deposit returned?",
            "speaker": "narrator"
          }
        },
        {
          "text": "How can I cancel?",
          "audio": {
            "text": "How can I cancel?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "In these offers a deposit is an upfront amount held under the stated return condition. Included means no separate charge for that named service. Cancel means end the arrangement under the supplied condition. Do not assume every deposit or real agreement has these terms.",
      "id": "B1-C12-L04-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Including internet, which has the lower recurring monthly cost?",
      "options": [
        {
          "text": "A: £80, compared with B’s £85.",
          "correct": true,
          "feedback": "B is £70 + £15 each month."
        },
        {
          "text": "B: £70, because internet is free.",
          "correct": false,
          "feedback": "Internet is an extra £15 in B."
        },
        {
          "text": "Both are £110 every month.",
          "correct": false,
          "feedback": "That confuses a deposit with the recurring charge."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L04-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which cancellation condition belongs to A?",
      "options": [
        {
          "text": "Written message at least seven days before the next month starts.",
          "correct": true,
          "feedback": "That is A’s stated notice condition."
        },
        {
          "text": "No message is needed.",
          "correct": false,
          "feedback": "The offer requires a written message."
        },
        {
          "text": "Any cancellation automatically returns every payment.",
          "correct": false,
          "feedback": "The source gives no such general promise."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A service inside the price",
      "prompt": "Complete: “Internet is ___ in A’s monthly fee.”",
      "accepted": [
        "included"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **included**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Ask before assuming",
      "situation": "New fictional service: £11 monthly; £20 deposit; return after device return; cancellation by message ten days before next payment.",
      "goal": "Ask about deposit return and cancellation.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What terms do you need to check?",
          "audio": {
            "text": "What terms do you need to check?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask deposit-return condition",
            "required": true,
            "accepted": [
              "When is the deposit returned?",
              "Could you tell me when the deposit is returned?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **When is the deposit returned?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "After you return the device.",
          "audio": {
            "text": "After you return the device.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask cancellation condition",
            "required": true,
            "accepted": [
              "How can I cancel?",
              "What is the cancellation condition?",
              "Could you tell me how I can cancel?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **How can I cancel?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Send a message ten days before the next payment.",
          "audio": {
            "text": "Send a message ten days before the next payment.",
            "speaker": "maya"
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L04-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Compare the offers without inventing rights",
      "prompt": "Write a short comparison of A and B including monthly-with-internet cost, first payment and one condition.",
      "stimulus": {
        "text": "Use only the terms on the card. A’s first payment = monthly fee plus deposit; B’s includes internet plus deposit."
      },
      "secondary_text": "Self/teacher review: A £80 recurring/£110 upfront; B £85 recurring/£145 upfront; cancellation and deposit terms not invented. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "A costs £80 a month with internet and £110 at the start including the deposit. B costs £85 monthly with internet and £145 at the start. A requires seven days’ written notice; B requires fourteen. Both cards return the deposit after key return.",
      "review_criteria": [
        "A £80 recurring/£110 upfront",
        "B £85 recurring/£145 upfront",
        "cancellation and deposit terms not invented"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L04-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L05 — Asking About the Documents I Need

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L05",
  "chapter_id": "B1-C12",
  "position": 5,
  "kind": "lesson",
  "title": "Asking About the Documents I Need",
  "learner_promise": "Ask a service desk which documents are required, clarify an alternative and confirm the next action",
  "micro_objective": "Ask a service desk which documents are required, clarify an alternative and confirm the next action",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "proof of address / identification / form",
      "clarify required document and accepted alternative"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Ask a service desk which documents are required, clarify an alternative and confirm the next action",
    "recap": [
      "proof of address / identification / form",
      "clarify required document and accepted alternative"
    ],
    "next_preview": "Next: Writing a Decision Note",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Asking About the Documents I Need",
      "subtitle": "Confirm the document requirement from the actual source.",
      "id": "B1-C12-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A fictional service desk",
      "instruction": "Use invented document names and do not send personal documents.",
      "lines": [
        {
          "speaker": "alex",
          "text": "Could you tell me which documents I need for this practice application?",
          "audio": {
            "text": "Could you tell me which documents I need for this practice application?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "An identification card and proof of address. A recent bill is accepted as proof of address.",
          "audio": {
            "text": "An identification card and proof of address. A recent bill is accepted as proof of address.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I don’t have a recent bill. Is another document accepted?",
          "audio": {
            "text": "I don’t have a recent bill. Is another document accepted?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "For this fictional service, a recent tenancy letter is accepted instead.",
          "audio": {
            "text": "For this fictional service, a recent tenancy letter is accepted instead.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Do I need to send the original?",
          "audio": {
            "text": "Do I need to send the original?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "No. Bring copies of the identification and the accepted address document with the completed form to the desk on Tuesday.",
          "audio": {
            "text": "No. Bring copies of the identification and the accepted address document with the completed form to the desk on Tuesday.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "So, an identification copy, a recent tenancy letter as proof of address, and the completed form on Tuesday?",
          "audio": {
            "text": "So, an identification copy, a recent tenancy letter as proof of address, and the completed form on Tuesday?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Exactly.",
          "audio": {
            "text": "Exactly.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C12-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Target the missing requirement",
      "phrases": [
        {
          "text": "Please fill in the form.",
          "audio": {
            "text": "Please fill in the form.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Which documents are required?",
          "audio": {
            "text": "Which documents are required?",
            "speaker": "narrator"
          }
        },
        {
          "text": "What counts as proof of address?",
          "audio": {
            "text": "What counts as proof of address?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Is another document accepted?",
          "audio": {
            "text": "Is another document accepted?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Do I need the original or a copy?",
          "audio": {
            "text": "Do I need the original or a copy?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Where should I bring the completed form?",
          "audio": {
            "text": "Where should I bring the completed form?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Identification confirms who the applicant is in this source. Proof of address is a document showing an address accepted by this fictional service. A form is a set of fields/questions to complete. Fill in a form means complete its fields. Requirements vary; only the stated alternatives apply to this task.",
      "id": "B1-C12-L05-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What is the accepted alternative to the bill in this source?",
      "options": [
        {
          "text": "A recent tenancy letter.",
          "correct": true,
          "feedback": "The desk explicitly accepts it."
        },
        {
          "text": "Any unrelated photo.",
          "correct": false,
          "feedback": "That alternative is not supplied."
        },
        {
          "text": "Nothing, because proof of address is optional.",
          "correct": false,
          "feedback": "Proof of address is required here."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Embedded-question order",
      "prompt": "Rewrite: “Could you tell me which documents do I need?”",
      "accepted": [
        "Could you tell me which documents I need?"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Could you tell me which documents I need?**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C12-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail must be confirmed rather than assumed?",
      "options": [
        {
          "text": "Whether an original or a copy is needed.",
          "correct": true,
          "feedback": "The caller asks and the desk specifies a copy."
        },
        {
          "text": "That all services have identical rules.",
          "correct": false,
          "feedback": "The task supplies one fictional service’s rule."
        },
        {
          "text": "That optional means forbidden.",
          "correct": false,
          "feedback": "That confuses the rule meanings."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L05-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different document enquiry",
      "situation": "New fictional desk: identification plus a course-enrolment letter; copies accepted; completed form due Friday at two.",
      "goal": "Ask requirement and confirm the next action.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What do you need to know?",
          "audio": {
            "text": "What do you need to know?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask document requirement",
            "required": true,
            "accepted": [
              "Please fill in the form.",
              "Which documents are required?",
              "Could you tell me which documents I need?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Which documents are required?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Identification and a course-enrolment letter. Copies are accepted; bring the completed form before Friday at two.",
          "audio": {
            "text": "Identification and a course-enrolment letter. Copies are accepted; bring the completed form before Friday at two.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm action and deadline",
            "required": true,
            "accepted": [
              "I need to bring copies [of identification and the course-enrolment letter] [with the completed form] before Friday at two."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I need to bring copies with the completed form before Friday at two.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L05-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a plain service enquiry",
      "prompt": "Write a short formal message asking which documents, whether copies are accepted and how to submit the form.",
      "stimulus": {
        "text": "Use a fictional application and invented details only. Do not assume a real institution follows these rules."
      },
      "secondary_text": "Self/teacher review: purpose explicit; specific questions not vague request; appropriate opening/close; no invented requirement. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, I’m writing about the practice course application. Could you tell me which documents are required, whether copies are accepted and where I should submit the completed form? Thank you for your help.",
      "review_criteria": [
        "purpose explicit",
        "specific questions not vague request",
        "appropriate opening/close",
        "no invented requirement"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L05-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L06 — Writing a Decision Note

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L06",
  "chapter_id": "B1-C12",
  "position": 6,
  "kind": "lesson",
  "title": "Writing a Decision Note",
  "learner_promise": "State a choice, evidence, an alternative and its drawback",
  "micro_objective": "State a choice, evidence, an alternative and its drawback",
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
    "ability": "State a choice, evidence, an alternative and its drawback",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Discussing a Limited Budget",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Writing a Decision Note",
      "subtitle": "Match the detail and register to the recipient.",
      "id": "B1-C12-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A note to a friend",
      "explanation": "I’d choose offer A for this practice course tool. It costs £10 monthly with no setup payment, while B costs £7 monthly plus £20 setup. Our first-month limit is £15, so A fits and B does not. If I had a larger upfront budget, I would compare B again. I still need to ask whether unused sessions carry over.",
      "note": "",
      "id": "B1-C12-L06-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Friend or service desk?",
      "items": [
        {
          "label": "Friendly decision note",
          "text": "I’d choose A because it fits our first-month limit.",
          "audio": {
            "text": "I’d choose A because it fits our first-month limit.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Plain formal enquiry",
          "text": "Hello, I’m writing about offer A. Could you confirm whether unused sessions carry over? Thank you.",
          "audio": {
            "text": "Hello, I’m writing about offer A. Could you confirm whether unused sessions carry over? Thank you.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A friend needs your choice and reason. A service desk needs the offer identifier, exact question and clear close. You can be plain and polite without an elaborate formal style.",
      "id": "B1-C12-L06-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence asks the missing question without pretending it is answered?",
      "options": [
        {
          "text": "Could you confirm whether unused sessions carry over?",
          "correct": true,
          "feedback": "It requests information not supplied."
        },
        {
          "text": "Unused sessions definitely carry over.",
          "correct": false,
          "feedback": "That invents a term."
        },
        {
          "text": "You must approve every plan I prefer.",
          "correct": false,
          "feedback": "That does not make a clear enquiry."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L06-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write for two recipients",
      "prompt": "Write a short decision note to a friend and a separate service enquiry using the new offers.",
      "stimulus": {
        "text": "A £13 monthly, no setup, five sessions; B £9 monthly + £18 setup, eight sessions. First-month budget £16. Cancellation terms not given."
      },
      "secondary_text": "Self/teacher review: A £13 fits/B £27 fails first-month budget; choice with evidence and imagined alternative; formal enquiry asks missing cancellation term. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Friend: I’d choose A because £13 fits our £16 first-month limit. B needs £27 upfront. If I had more upfront money, I would consider its extra sessions. Desk: Hello, could you confirm the cancellation terms for offer A? Thank you.",
      "review_criteria": [
        "A £13 fits/B £27 fails first-month budget",
        "choice with evidence and imagined alternative",
        "formal enquiry asks missing cancellation term"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L06-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Revise an unsupported assumption",
      "prompt": "A partner points out that your draft claimed cancellation was free. Correct it if the source did not supply that term.",
      "stimulus": {
        "text": "Keep the known cost facts; ask about the unknown condition."
      },
      "secondary_text": "Self/teacher review: unsupported claim removed; specific enquiry added; other evidence preserved. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I don’t yet know the cancellation cost or notice condition. I’ll ask the desk to confirm it before treating it as part of the offer.",
      "review_criteria": [
        "unsupported claim removed",
        "specific enquiry added",
        "other evidence preserved"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L06-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L07 — Discussing a Limited Budget

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L07",
  "chapter_id": "B1-C12",
  "position": 7,
  "kind": "lesson",
  "title": "Discussing a Limited Budget",
  "learner_promise": "Reach a defensible choice when another person prefers a different purchase",
  "micro_objective": "Reach a defensible choice when another person prefers a different purchase",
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
    "ability": "Reach a defensible choice when another person prefers a different purchase",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: A New Spending Decision",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Discussing a Limited Budget",
      "subtitle": "Defend a choice while recognising another person’s preference.",
      "id": "B1-C12-L07-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "More sessions, but not enough upfront money",
      "instruction": "Listen for both viewpoints and the unresolved question.",
      "lines": [
        {
          "speaker": "maya",
          "text": "I prefer B because it includes more sessions.",
          "audio": {
            "text": "I prefer B because it includes more sessions.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I see why. However, our £16 first-month limit does not cover its £27 upfront cost.",
          "audio": {
            "text": "I see why. However, our £16 first-month limit does not cover its £27 upfront cost.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What would you do with more upfront money?",
          "audio": {
            "text": "What would you do with more upfront money?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "If I had more, I would consider B. For now A fits. We should ask about cancellation before agreeing.",
          "audio": {
            "text": "If I had more, I would consider B. For now A fits. We should ask about cancellation before agreeing.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C12-L07-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What is the real reason B is not feasible now?",
      "options": [
        {
          "text": "Its first-month total exceeds the available £16.",
          "correct": true,
          "feedback": "The problem is upfront cash, not simply preference."
        },
        {
          "text": "More sessions are always useless.",
          "correct": false,
          "feedback": "The learner recognises their value."
        },
        {
          "text": "The source bans all cancellation.",
          "correct": false,
          "feedback": "The cancellation term is unknown."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C12-L07-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different pair of offers",
      "situation": "New card: A first month £14, later £14; B first month £29, later £9. Available now £18. Partner wants B’s lower later fee.",
      "goal": "Explain actual limit, imagined alternative and missing information.",
      "turns": [
        {
          "speaker": "maya",
          "text": "B is cheaper later. Why not choose it?",
          "audio": {
            "text": "B is cheaper later. Why not choose it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain current constraint",
            "required": true,
            "accepted": [
              "It costs (twenty nine pounds|£29|29) in the first month [and we have only eighteen].",
              "We (can’t|cannot) afford its first-month cost."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It costs twenty-nine pounds in the first month, and we have only eighteen.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What if we had more now?",
          "audio": {
            "text": "What if we had more now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give imagined alternative",
            "required": true,
            "accepted": [
              "If we had more money now we would consider B.",
              "If we had enough upfront money we would consider B."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If we had more money now, we would consider B.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What should we check next?",
          "audio": {
            "text": "What should we check next?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask missing term",
            "required": true,
            "accepted": [
              "We should ask about (the cancellation terms|cancellation).",
              "Could you confirm the cancellation terms?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We should ask about the cancellation terms.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C12-L07-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Choose with an unprepared partner",
      "prompt": "Partner supplies two new fictional offers and a budget. Compare first-month and recurring costs, acknowledge a different preference, ask one missing-term question and justify a choice.",
      "stimulus": {
        "text": "A different choice is valid if it genuinely fits the supplied constraints and reason."
      },
      "secondary_text": "Self/teacher review: complete stated costs; real versus imagined distinction; clarification targets missing information; reason respects constraints. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. An acceptable outcome can be to request another offer when neither is affordable.",
      "review_criteria": [
        "complete stated costs",
        "real versus imagined distinction",
        "clarification targets missing information",
        "reason respects constraints"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L07-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C12-L08 — A New Spending Decision

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C12-L08",
  "chapter_id": "B1-C12",
  "position": 8,
  "kind": "checkpoint",
  "title": "A New Spending Decision",
  "learner_promise": "Justify an unfamiliar budget choice and explain an imagined alternative",
  "micro_objective": "Justify an unfamiliar budget choice and explain an imagined alternative",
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
    "ability": "Justify an unfamiliar budget choice and explain an imagined alternative",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Resolving a Service Complaint",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "A New Spending Decision",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C12-L08-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which cost repeats each month?",
      "options": [
        {
          "text": "The monthly fee.",
          "correct": true,
          "feedback": "It is recurring."
        },
        {
          "text": "A one-off setup payment.",
          "correct": false,
          "feedback": "One-off means it happens once."
        },
        {
          "text": "Every deposit automatically repeats monthly.",
          "correct": false,
          "feedback": "The supplied terms determine a deposit, and it is not automatically a monthly fee."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C12-L08-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which offer fits the stated first-month limit?",
      "options": [
        {
          "text": "A: £11 monthly plus £4 setup = £15.",
          "correct": true,
          "feedback": "£15 is within the £17 limit."
        },
        {
          "text": "B: £8 monthly plus £24 setup = £32.",
          "correct": false,
          "feedback": "£32 exceeds £17."
        },
        {
          "text": "Both because each monthly fee is below £17.",
          "correct": false,
          "feedback": "That ignores setup cost."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new practice choice, seventeen pounds is available in the first month. Offer A has an eleven-pound monthly fee and a four-pound one-off setup payment. Offer B has an eight-pound monthly fee and a twenty-four-pound setup payment. Both require the setup and first monthly fee at the start.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C12-L08-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "An imagined result",
      "prompt": "Complete: “If I had more money, I ___ choose the longer course.”",
      "accepted": [
        "would"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **would**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C12-L08-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "A desk asks for proof of address, but you lack the named bill. What question targets the gap?",
      "options": [
        {
          "text": "Is another document accepted as proof of address?",
          "correct": true,
          "feedback": "It checks a possible alternative instead of assuming one."
        },
        {
          "text": "I will send any unrelated document without asking.",
          "correct": false,
          "feedback": "That assumes acceptance."
        },
        {
          "text": "Optional always means forbidden.",
          "correct": false,
          "feedback": "That does not address the requirement."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C12-L08-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C12-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C12-L08-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A fresh practice-service decision",
      "scenario_id": "B1-C12-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C12-L08-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new decision and enquiry",
      "prompt": "Use the new card to write a friendly decision note plus one plain formal question.",
      "stimulus": {
        "text": "A £9 monthly + £6 setup; B £13 monthly, no setup. First-month funds £14. Both leave cancellation terms unstated."
      },
      "secondary_text": "Self/teacher review: A £15 fails/B £13 fits; actual choice versus imagined alternative; missing term requested. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’d choose B because £13 fits our £14 first-month limit. A costs £15 upfront. If I had more money now, I would compare A’s later monthly fee. Hello, could you confirm the cancellation terms for offer B? Thank you.",
      "review_criteria": [
        "A £15 fails/B £13 fits",
        "actual choice versus imagined alternative",
        "missing term requested"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L08-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Defend a fresh choice",
      "prompt": "Partner gives new fictional costs, constraints and one missing term. Compare, ask for clarification, justify a current choice and describe an imagined alternative.",
      "stimulus": {
        "text": "Use only the supplied source terms; no banking-product or legal knowledge is required."
      },
      "secondary_text": "Self/teacher review: cost scope accurate; conditional meaning appropriate; missing condition checked; alternative supported rather than asserted. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed answer: accept any option that is justified by the actual supplied conditions.",
      "review_criteria": [
        "cost scope accurate",
        "conditional meaning appropriate",
        "missing condition checked",
        "alternative supported rather than asserted"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C12-L08-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C12-SC-01",
      "title": "A fresh practice-service decision",
      "situation": "New offers: A £14 monthly, £0 setup, six sessions. B £10 monthly plus £22 setup, ten sessions. Available first month £18. Neither offer states cancellation terms. You prefer more sessions but cannot assume extra money exists.",
      "learner_role": "A learner comparing offers with Maya.",
      "goal": "Give feasible choice, full cost evidence, imagined alternative and a needed enquiry.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which offer can we afford in the first month?",
          "audio": {
            "text": "Which offer can we afford in the first month?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "choose feasible offer",
            "required": true,
            "accepted": [
              "[Offer] A [fits].",
              "We can afford [offer] A."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We can afford offer A.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why not B?",
          "audio": {
            "text": "Why not B?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "include the setup cost",
            "required": true,
            "accepted": [
              "It costs (thirty two pounds|£32|32) in the first month.",
              "Ten plus twenty two is thirty two [and we have only eighteen]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It costs thirty-two pounds in the first month.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What would you do with more upfront money?",
          "audio": {
            "text": "What would you do with more upfront money?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give imagined alternative",
            "required": true,
            "accepted": [
              "If I had more upfront money I would consider B.",
              "I would consider B if I had more upfront money."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If I had more upfront money, I would consider B.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is the key missing term we should ask about?",
          "audio": {
            "text": "What is the key missing term we should ask about?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask cancellation question",
            "required": true,
            "accepted": [
              "What are the cancellation terms?",
              "Could you confirm how we can cancel?",
              "Could you tell me the cancellation condition?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could you confirm how we can cancel?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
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
        "choose feasible offer",
        "include the setup cost",
        "give imagined alternative",
        "ask cancellation question"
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
          "B1-C12-L08-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C12-L08-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C12-L08-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C12-L08-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C12-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C12-L08-S03"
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
            "critical_screen": "B1-C12-L08-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "choose feasible offer"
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
