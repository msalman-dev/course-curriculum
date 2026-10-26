# Handling a Travel Problem

Full authoring drafts; runtime/media/analytic validation pending.

## B1-C05-L01 — Explaining the Disruption

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L01",
  "chapter_id": "B1-C05",
  "position": 1,
  "kind": "lesson",
  "title": "Explaining the Disruption",
  "learner_promise": "Give the sequence and evidence needed to explain a missed connection",
  "micro_objective": "Give the sequence and evidence needed to explain a missed connection",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "miss a connection",
      "booking reference",
      "a/an first mention → the identified service"
    ],
    "exposure": [
      "boarding pass; fictional transport names",
      "The coach was cancelled: familiar service-status chunk; no general passive system required"
    ]
  },
  "recycled_language": [
    "B1-C03-L01/L02/L03: background, completed event and outcome",
    "A2-C14-L03/L04 and A2-C15-L02: disruption, alternative and because/so"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Give the sequence and evidence needed to explain a missed connection",
    "recap": [
      "miss a connection",
      "booking reference",
      "a/an first mention → the identified service"
    ],
    "next_preview": "Next: Asking for a Workable Alternative",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Explaining the Disruption",
      "subtitle": "Give an agent the problem and the evidence they need.",
      "id": "B1-C05-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A connection you could not catch",
      "instruction": "All services and policies in this chapter are fictional practice information. A connection is the next service in a journey.",
      "lines": [
        {
          "speaker": "alex",
          "text": "I was travelling from Northgate to Harbour via Riverford. My first coach arrived at 14:20 instead of 13:40.",
          "audio": {
            "text": "I was travelling from Northgate to Harbour via Riverford. My first coach arrived at 14:20 instead of 13:40.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What happened to your connection?",
          "audio": {
            "text": "What happened to your connection?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "The Harbour coach left at 14:00, so I missed the connection. My booking reference is NB472.",
          "audio": {
            "text": "The Harbour coach left at 14:00, so I missed the connection. My booking reference is NB472.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Thanks. Can I see the ticket?",
          "audio": {
            "text": "Thanks. Can I see the ticket?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Yes. I bought a ticket for the full journey. The ticket shows both coaches.",
          "audio": {
            "text": "Yes. I bought a ticket for the full journey. The ticket shows both coaches.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C05-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Give useful evidence",
      "phrases": [
        {
          "text": "I missed my connection.",
          "audio": {
            "text": "I missed my connection.",
            "speaker": "narrator"
          }
        },
        {
          "text": "My first coach arrived late.",
          "audio": {
            "text": "My first coach arrived late.",
            "speaker": "narrator"
          }
        },
        {
          "text": "My booking reference is NB472.",
          "audio": {
            "text": "My booking reference is NB472.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The ticket shows both services.",
          "audio": {
            "text": "The ticket shows both services.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A booking reference identifies a reservation. Arrive late describes reaching a place after the expected time. A boarding pass is a document used to get on a plane; here the coach document is called a ticket.",
      "id": "B1-C05-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Help the listener identify the noun",
      "items": [
        {
          "label": "First mention",
          "text": "I bought a ticket.",
          "audio": {
            "text": "I bought a ticket.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Identified item",
          "text": "The ticket shows both coaches.",
          "audio": {
            "text": "The ticket shows both coaches.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Before a vowel sound",
          "text": "An agent checked the ticket.",
          "audio": {
            "text": "An agent checked the ticket.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A/an introduces one item not yet identified; the refers back to the identified item. A/an depends on the following sound, not just a written letter. This is a limited reference pattern, not the entire English article system.",
      "id": "B1-C05-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Why did Alex miss the connection?",
      "options": [
        {
          "text": "The first coach arrived after the connecting coach left.",
          "correct": true,
          "feedback": "Arrival 14:20 came after departure 14:00."
        },
        {
          "text": "He booked only the first coach.",
          "correct": false,
          "feedback": "The ticket shows both coaches."
        },
        {
          "text": "The Harbour coach waited until 14:30.",
          "correct": false,
          "feedback": "It left at 14:00."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Identify the same document",
      "prompt": "Complete with a or the: “I bought a ticket online. ___ ticket shows two services.”",
      "accepted": [
        "The"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **The**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C05-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "reorder",
      "activity_type": "AT-08",
      "prompt": "Explain background and disruption.",
      "mode": "words",
      "items": [
        "waiting",
        "when",
        "the",
        "coach",
        "was",
        "cancelled",
        "I",
        "was"
      ],
      "correct_orders": [
        [
          "I",
          "was",
          "waiting",
          "when",
          "the",
          "coach",
          "was",
          "cancelled"
        ]
      ],
      "feedback_correct": "I was waiting when the coach was cancelled",
      "feedback_incorrect": "Use: **I was waiting when the coach was cancelled**.",
      "id": "B1-C05-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Explain a different delay",
      "situation": "New record: Lakeside service scheduled to arrive 15:10; actual arrival 15:50; connection left 15:30; booking KX803.",
      "goal": "Explain cause and result, then give the reference.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What happened to your journey?",
          "audio": {
            "text": "What happened to your journey?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain the missed connection",
            "required": true,
            "accepted": [
              "My first (coach|service) arrived at (15 50|15:50|three fifty) [so|and] I missed (my|the) connection.",
              "I missed (my|the) connection because my first (coach|service) arrived late."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I missed my connection because my first coach arrived late.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is your booking reference?",
          "audio": {
            "text": "What is your booking reference?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give booking reference",
            "required": true,
            "accepted": [
              "[My booking reference is] KX803."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **My booking reference is KX803.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C05-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Tell the disruption clearly",
      "prompt": "Say a short account for an agent. Include what you were doing, what changed, and the evidence.",
      "stimulus": {
        "text": "New facts: waiting at Westport; service cancelled at 12:30; connecting bus at Hilltown was at 13:10; ticket reference WT609. You do not know the cause of cancellation."
      },
      "secondary_text": "Self/teacher review: background and event from Chapter 3; connection explained; reference included; no invented cause or entitlement. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I was waiting at Westport when the service was cancelled at 12:30. I missed my connecting bus at Hilltown at 13:10. My booking reference is WT609. Could you check the booking?",
      "review_criteria": [
        "background and event from Chapter 3",
        "connection explained",
        "reference included",
        "no invented cause or entitlement"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L01-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C05-L02 — Asking for a Workable Alternative

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L02",
  "chapter_id": "B1-C05",
  "position": 2,
  "kind": "lesson",
  "title": "Asking for a Workable Alternative",
  "learner_promise": "Request a remedy while stating the arrival constraint",
  "micro_objective": "Request a remedy while stating the arrival constraint",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "Could you help me find…?",
      "Would it be possible to…?",
      "alternative route / replacement service / look into"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Request a remedy while stating the arrival constraint",
    "recap": [
      "Could you help me find…?",
      "Would it be possible to…?",
      "alternative route / replacement service / look into"
    ],
    "next_preview": "Next: Comparing the Options",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Asking for a Workable Alternative",
      "subtitle": "State what the replacement needs to achieve.",
      "id": "B1-C05-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A deadline matters",
      "instruction": "A replacement service runs instead of the original service. An alternative route reaches the destination a different way.",
      "lines": [
        {
          "speaker": "alex",
          "text": "Could you help me find an alternative route? I need to reach Harbour by six.",
          "audio": {
            "text": "Could you help me find an alternative route? I need to reach Harbour by six.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "There’s a replacement coach at five, arriving at seven.",
          "audio": {
            "text": "There’s a replacement coach at five, arriving at seven.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "That arrives too late. Would it be possible to change to a train?",
          "audio": {
            "text": "That arrives too late. Would it be possible to change to a train?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Let me look into it. That means I’m going to check the problem and the options.",
          "audio": {
            "text": "Let me look into it. That means I’m going to check the problem and the options.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Thank you. Does my ticket cover the train, or do I need a new ticket?",
          "audio": {
            "text": "Thank you. Does my ticket cover the train, or do I need a new ticket?",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C05-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Ask without hiding the constraint",
      "phrases": [
        {
          "text": "Could you help me find an alternative route?",
          "audio": {
            "text": "Could you help me find an alternative route?",
            "speaker": "narrator"
          }
        },
        {
          "text": "I need to arrive by six.",
          "audio": {
            "text": "I need to arrive by six.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Would it be possible to change to a train?",
          "audio": {
            "text": "Would it be possible to change to a train?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Could you look into the problem?",
          "audio": {
            "text": "Could you look into the problem?",
            "speaker": "narrator"
          }
        },
        {
          "text": "Just to check, does this ticket cover the replacement?",
          "audio": {
            "text": "Just to check, does this ticket cover the replacement?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "By six means no later than six. Would it be possible to + base verb makes a tentative request; it does not mean the agent has agreed. Ask about validity/cost instead of assuming a ticket transfers.",
      "id": "B1-C05-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Why does the five o’clock coach fail the request?",
      "options": [
        {
          "text": "It arrives at seven, after the six o’clock deadline.",
          "correct": true,
          "feedback": "Departure time alone does not decide whether a route works."
        },
        {
          "text": "It leaves before six.",
          "correct": false,
          "feedback": "Leaving before six is not the problem; arriving after six is."
        },
        {
          "text": "A replacement can never be used.",
          "correct": false,
          "feedback": "The scenario does not say that."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Make the request grammatical",
      "prompt": "Complete: “Would it be possible ___ change to a train?”",
      "accepted": [
        "to"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **to**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C05-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The agent says “the next service”. You do not know which one. Which clarification helps?",
      "options": [
        {
          "text": "Do you mean the train at four or the coach at five?",
          "correct": true,
          "feedback": "You identify the exact ambiguous service."
        },
        {
          "text": "Can you repeat the whole story about my trip?",
          "correct": false,
          "feedback": "That does not target which service the agent means."
        },
        {
          "text": "I agree to everything.",
          "correct": false,
          "feedback": "That accepts an unclear proposal."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Emphasise the constraint politely",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "I need to arrive by six, not leave at six.",
        "audio": {
          "text": "I need to arrive by six, not leave at six.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "I need to **ARRIVE BY SIX** | not **LEAVE** at six."
      },
      "tip": "Contrast arrive and leave. A calm voice plus clear focus can make the problem understandable; typed wording does not establish tone.",
      "record": true,
      "accepted": [
        "I need to arrive by six, not leave at six."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C05-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Find out whether it works",
      "situation": "Practice facts: deadline five; proposed bus arrives 5:40; train might arrive 4:50. Ticket validity not known.",
      "goal": "Reject the late route and ask about the train and ticket.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The bus arrives at five forty.",
          "audio": {
            "text": "The bus arrives at five forty.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state arrival constraint",
            "required": true,
            "accepted": [
              "That (arrives|is) too late [I need to arrive by five].",
              "I need to arrive by five [so that is too late]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That arrives too late. I need to arrive by five.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "A train arrives at four fifty.",
          "audio": {
            "text": "A train arrives at four fifty.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask about ticket validity",
            "required": true,
            "accepted": [
              "Does my ticket cover (the|that) train?",
              "(Could|Can) I use my ticket on (the|that) train?",
              "Would it be possible to use my ticket on (the|that) train?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Can I use my ticket on that train?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "In this practice booking, yes. No extra payment is needed.",
          "audio": {
            "text": "In this practice booking, yes. No extra payment is needed.",
            "speaker": "maya"
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C05-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Ask for a remedy in your own words",
      "prompt": "Write two or three polite sentences: problem, arrival deadline and a specific request.",
      "stimulus": {
        "text": "New facts: cancelled connection; you need to reach Southport by 16:30; you want the agent to check a different route and ticket validity."
      },
      "secondary_text": "Self/teacher review: arrival deadline explicit; request rather than assumed entitlement; clarify ticket use. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "My connecting service was cancelled, and I need to reach Southport by 16:30. Could you help me find an alternative route? Could you check whether I can use my ticket on it?",
      "review_criteria": [
        "arrival deadline explicit",
        "request rather than assumed entitlement",
        "clarify ticket use"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L02-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C05-L03 — Comparing the Options

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L03",
  "chapter_id": "B1-C05",
  "position": 3,
  "kind": "lesson",
  "title": "Comparing the Options",
  "learner_promise": "Explain why one proposed journey works and another does not",
  "micro_objective": "Explain why one proposed journey works and another does not",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "although + contrasting clause",
      "however between contrasting statements",
      "compare routes against deadline and total extra cost"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Explain why one proposed journey works and another does not",
    "recap": [
      "although + contrasting clause",
      "however between contrasting statements",
      "compare routes against deadline and total extra cost"
    ],
    "next_preview": "Next: Recording What Was Agreed",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Comparing the Options",
      "subtitle": "Choose a journey that meets the actual requirements.",
      "id": "B1-C05-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Three offered routes",
      "explanation": "Practice requirement: arrive by 18:00; extra spending limit £12. A: direct replacement coach; leaves 16:00, arrives 18:20; £0 extra. B: train plus a short bus connection; leaves 15:30, arrives 17:40; £8 extra total. C: direct taxi; leaves 16:15, arrives 17:15; £35 extra total. All quoted arrival times include the connections.",
      "note": "",
      "id": "B1-C05-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which route meets both limits?",
      "options": [
        {
          "text": "B: train plus bus.",
          "correct": true,
          "feedback": "17:40 is before 18:00, and £8 is within £12."
        },
        {
          "text": "A: replacement coach.",
          "correct": false,
          "feedback": "It is free but arrives after the deadline."
        },
        {
          "text": "C: taxi.",
          "correct": false,
          "feedback": "It arrives early but costs £35, above the £12 limit."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L03-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Contrast two true facts",
      "items": [
        {
          "label": "One linked sentence",
          "text": "Although the coach is free, it arrives too late.",
          "audio": {
            "text": "Although the coach is free, it arrives too late.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Two statements",
          "text": "The coach is free. However, it arrives too late.",
          "audio": {
            "text": "The coach is free. However, it arrives too late.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Although introduces a contrasting clause; do not add but as a second connector in this model. However links the contrasting point as a separate statement here. Neither word changes the facts or makes a late route feasible.",
      "id": "B1-C05-L03-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Complete the reason",
      "prompt": "Complete with although or however: “___ the train costs £8 extra, it arrives in time.”",
      "accepted": [
        "Although"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Although**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C05-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which explanation uses the evidence?",
      "options": [
        {
          "text": "The train is more expensive than the coach, but it meets both limits.",
          "correct": true,
          "feedback": "The £8 train costs more than the £0 coach and still meets £12/18:00."
        },
        {
          "text": "The taxi is the cheapest route.",
          "correct": false,
          "feedback": "The taxi is the most expensive offered route."
        },
        {
          "text": "The coach arrives earlier than the train.",
          "correct": false,
          "feedback": "18:20 is later than 17:40."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "reorder",
      "activity_type": "AT-08",
      "prompt": "Build the contrast.",
      "mode": "words",
      "items": [
        "coach",
        "is",
        "free",
        "it",
        "arrives",
        "late",
        "Although",
        "the"
      ],
      "correct_orders": [
        [
          "Although",
          "the",
          "coach",
          "is",
          "free",
          "it",
          "arrives",
          "late"
        ]
      ],
      "feedback_correct": "Although the coach is free it arrives late",
      "feedback_incorrect": "Use: **Although the coach is free it arrives late**.",
      "id": "B1-C05-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Explain a trade-off",
      "situation": "New route A arrives 16:10 for £0 extra. B arrives 15:40 for £6 extra. You must arrive by 16:00 and can spend £10.",
      "goal": "Choose and justify one route.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which route works for you?",
          "audio": {
            "text": "Which route works for you?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "choose route B",
            "required": true,
            "accepted": [
              "[I can take] (route B|B|the second route)."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I can take route B.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why that one?",
          "audio": {
            "text": "Why that one?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "justify against both constraints",
            "required": true,
            "accepted": [
              "It arrives (in time|before four) and costs (six pounds|£6|6) [extra].",
              "Although it costs (six pounds|£6|6) [extra] it arrives (in time|before four)."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It arrives before four and costs six pounds extra.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C05-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Recommend without overlooking a constraint",
      "prompt": "Write a short message explaining why you choose B and reject A/C in the first route table. Use one contrast connector accurately.",
      "stimulus": {
        "text": "Your recipient has not seen the table. Include the arrival deadline and spending limit."
      },
      "secondary_text": "Self/teacher review: B reaches 17:40 for £8 extra; A fails arrival/C fails budget; although/however accurately used. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Although the coach is free, it arrives after our 18:00 deadline. The train-and-bus route arrives at 17:40 and costs £8 extra, within our £12 limit. The taxi is faster; however, its £35 cost is too high.",
      "review_criteria": [
        "B reaches 17:40 for £8 extra",
        "A fails arrival/C fails budget",
        "although/however accurately used"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L03-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C05-L04 — Recording What Was Agreed

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L04",
  "chapter_id": "B1-C05",
  "position": 4,
  "kind": "lesson",
  "title": "Recording What Was Agreed",
  "learner_promise": "Write a concise service follow-up with the problem, evidence and agreed action",
  "micro_objective": "Write a concise service follow-up with the problem, evidence and agreed action",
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
    "ability": "Write a concise service follow-up with the problem, evidence and agreed action",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: At the Replacement-Service Desk",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Recording What Was Agreed",
      "subtitle": "Write a record another person can check.",
      "id": "B1-C05-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A service follow-up",
      "explanation": "Subject: booking RC208 — agreed replacement\nHello, my 13:00 coach from Elmford was cancelled. At the service desk, we agreed that I could use the 14:10 train to Baytown, arriving at 15:00, with no extra payment. The agent confirmed that my current ticket covers it. Please confirm these details in writing. Thank you.",
      "note": "",
      "id": "B1-C05-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail is an agreed action, rather than the original problem?",
      "options": [
        {
          "text": "Use the 14:10 train with the existing ticket and no extra payment.",
          "correct": true,
          "feedback": "That is the replacement arrangement."
        },
        {
          "text": "The 13:00 coach was cancelled.",
          "correct": false,
          "feedback": "That explains the problem."
        },
        {
          "text": "All future travel must be free.",
          "correct": false,
          "feedback": "The message makes no such claim."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Keep the record useful",
      "explanation": "Include reference, original problem, offered/agreed remedy and exact service/time/cost. Ask for confirmation. Report what was actually agreed; do not invent a refund, guarantee or policy. A clear short follow-up is more useful than an angry account without identifiers.",
      "note": "",
      "id": "B1-C05-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A specific confirmation request",
      "prompt": "Write a polite request starting Please confirm and naming the departure time 14:10.",
      "accepted": [
        "Please confirm the (14 10|14:10) departure [time].",
        "Please confirm [that] the train (leaves|departs) at (14 10|14:10)."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Please confirm the 14:10 departure time.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C05-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Draft a new follow-up",
      "prompt": "Write a concise service message using the new desk note.",
      "stimulus": {
        "text": "Booking PN681: 11:30 coach cancelled; agreed 12:20 replacement bus from stop D; arrival 13:15; current ticket accepted; £0 extra. Ask for written confirmation."
      },
      "secondary_text": "Self/teacher review: reference and original problem; exact replacement, stop and time; arrival/cost/validity accurate; polite confirmation request. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, regarding booking PN681, my 11:30 coach was cancelled. We agreed on the 12:20 replacement bus from stop D, arriving at 13:15. The agent said my current ticket is accepted with no extra payment. Please confirm these arrangements in writing.",
      "review_criteria": [
        "reference and original problem",
        "exact replacement, stop and time",
        "arrival/cost/validity accurate",
        "polite confirmation request"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Check your record against the evidence",
      "prompt": "A partner compares your draft with the desk note and asks about one unclear detail. Revise it.",
      "stimulus": {
        "text": "Keep both versions; identify which missing or inaccurate fact you corrected."
      },
      "secondary_text": "Self/teacher review: no invented agreement; revision answers the real query; reader can find the service. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "If stop D was missing, add it beside the 12:20 departure. Explain that the traveller needs it to find the bus.",
      "review_criteria": [
        "no invented agreement",
        "revision answers the real query",
        "reader can find the service"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L04-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C05-L05 — At the Replacement-Service Desk

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L05",
  "chapter_id": "B1-C05",
  "position": 5,
  "kind": "lesson",
  "title": "At the Replacement-Service Desk",
  "learner_promise": "Evaluate an offered route and confirm the final arrangement",
  "micro_objective": "Evaluate an offered route and confirm the final arrangement",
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
    "ability": "Evaluate an offered route and confirm the final arrangement",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Getting There Despite a Change",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "At the Replacement-Service Desk",
      "subtitle": "Reach an agreement that is both clear and feasible.",
      "id": "B1-C05-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Your new booking card",
      "explanation": "Booking LD315: cancelled coach to Hillport; required arrival by 17:00; extra budget £9. Offered coach arrives 17:25 for £0; train arrives 16:45 for £7. Train leaves from platform 2. The agent can transfer this booking to the train.",
      "note": "",
      "id": "B1-C05-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What must the traveller check before accepting?",
      "options": [
        {
          "text": "Arrival deadline, extra cost, ticket transfer and departure place.",
          "correct": true,
          "feedback": "All four affect whether the offered remedy can be used."
        },
        {
          "text": "Only the cheapest price.",
          "correct": false,
          "feedback": "A free route may arrive too late."
        },
        {
          "text": "Only the number of passengers on the old coach.",
          "correct": false,
          "feedback": "That does not establish a usable replacement."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C05-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A usable replacement",
      "situation": "Use the LD315 card. The agent initially repeats the wrong platform.",
      "goal": "Explain the constraint, choose, check the error and confirm.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The coach arrives at seventeen twenty-five.",
          "audio": {
            "text": "The coach arrives at seventeen twenty-five.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state why it fails",
            "required": true,
            "accepted": [
              "That is too late [I need to arrive by (17 00|17:00|five)].",
              "I need to arrive by (17 00|17:00|five)."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I need to arrive by five.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The train arrives at sixteen forty-five for seven pounds extra.",
          "audio": {
            "text": "The train arrives at sixteen forty-five for seven pounds extra.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "request the feasible option",
            "required": true,
            "accepted": [
              "Could I take (the|that) train [please]?",
              "Would it be possible to (take|change to) (the|that) train?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could I take that train, please?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Yes. Your ticket covers it. Go to platform three.",
          "audio": {
            "text": "Yes. Your ticket covers it. Go to platform three.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "clarify conflicting platform",
            "required": true,
            "accepted": [
              "Do you mean platform two [not three]?",
              "My (card|note) says platform two [is that right]?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Do you mean platform two, not three?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "You’re right: platform two. The extra payment is seven pounds.",
          "audio": {
            "text": "You’re right: platform two. The extra payment is seven pounds.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm the replacement",
            "required": true,
            "accepted": [
              "[So] [the] train [from platform two] arrives at (16 45|16:45|four forty five) [and costs seven pounds extra].",
              "[So] platform two [and] seven pounds extra [arriving at four forty five]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **So the train from platform two arrives at four forty-five and costs seven pounds extra.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C05-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Try a genuinely unprepared desk exchange",
      "prompt": "With a partner, create a new arrival deadline and budget. The agent proposes two routes and changes one detail. Request a feasible remedy, clarify and confirm.",
      "stimulus": {
        "text": "Use fictional journeys and costs. The agent should not show the final answer before the traveller asks."
      },
      "secondary_text": "Self/teacher review: respond to the actual offer; budget/arrival both respected; clarify changed detail; confirm route/time/cost/ticket use. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No single script. The final agreement must fit the partner’s supplied constraints, or clearly state that no offered route fits.",
      "review_criteria": [
        "respond to the actual offer",
        "budget/arrival both respected",
        "clarify changed detail",
        "confirm route/time/cost/ticket use"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C05-L06 — Getting There Despite a Change

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C05-L06",
  "chapter_id": "B1-C05",
  "position": 6,
  "kind": "checkpoint",
  "title": "Getting There Despite a Change",
  "learner_promise": "Secure a feasible route after a new transport constraint",
  "micro_objective": "Secure a feasible route after a new transport constraint",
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
    "ability": "Secure a feasible route after a new transport constraint",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Planning a Trip Together",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Getting There Despite a Change",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C05-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which gives the agent an identifier they can check?",
      "options": [
        {
          "text": "My booking reference is ER704.",
          "correct": true,
          "feedback": "The reference identifies a booking."
        },
        {
          "text": "My journey was annoying.",
          "correct": false,
          "feedback": "That does not identify the booking."
        },
        {
          "text": "I like travelling.",
          "correct": false,
          "feedback": "That does not identify the affected journey."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C05-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which replacement meets both stated limits?",
      "options": [
        {
          "text": "The train: arrives 18:25, £6 extra.",
          "correct": true,
          "feedback": "18:25 is no later than 18:30, and £6 is within £8."
        },
        {
          "text": "The coach: arrives 18:50, £0 extra.",
          "correct": false,
          "feedback": "It exceeds the arrival deadline."
        },
        {
          "text": "The taxi: arrives 18:10, £24 extra.",
          "correct": false,
          "feedback": "It exceeds the extra-spending limit."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this practice booking, you must arrive by eighteen thirty and can spend at most eight pounds extra. The replacement coach arrives at eighteen fifty with no extra payment. The train arrives at eighteen twenty-five and costs six pounds extra. A taxi arrives at eighteen ten and costs twenty-four pounds extra.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C05-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Contrast two true facts",
      "prompt": "Combine with Although: “The coach is free. It arrives too late.”",
      "accepted": [
        "Although the coach is free it arrives too late."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Although the coach is free, it arrives too late.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C05-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The agent says “the bus is included”, but you do not know whether your old ticket works. Which response checks that point?",
      "options": [
        {
          "text": "Just to check, can I use my current ticket on that bus?",
          "correct": true,
          "feedback": "It targets ticket validity."
        },
        {
          "text": "I assume every service is free.",
          "correct": false,
          "feedback": "That assumes a policy not supplied."
        },
        {
          "text": "What hobbies do you have?",
          "correct": false,
          "feedback": "That does not resolve the travel problem."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C05-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C05-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C05-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A new connection problem",
      "scenario_id": "B1-C05-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C05-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Record another agreement",
      "prompt": "Write a service follow-up from these new facts.",
      "stimulus": {
        "text": "Booking BR517: morning coach cancelled; agreed replacement train 13:40 from platform 6, arrival 14:35; current ticket accepted; £4 extra; agent asked traveller to confirm acceptance by message."
      },
      "secondary_text": "Self/teacher review: reference/problem; all replacement facts accurate; acceptance explicit; no invented terms. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello, I accept the replacement for booking BR517 after my morning coach was cancelled: the 13:40 train from platform 6, arriving at 14:35. I understand my current ticket is accepted and the extra cost is £4. Please confirm.",
      "review_criteria": [
        "reference/problem",
        "all replacement facts accurate",
        "acceptance explicit",
        "no invented terms"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Obtain a new feasible route",
      "prompt": "Partner supplies a different cancelled journey, deadline, spending limit and two offers. Explain the problem, ask for an alternative and confirm. If neither fits, request another option rather than accepting an impossible one.",
      "stimulus": {
        "text": "Do not reuse the train and taxi figures from the listening."
      },
      "secondary_text": "Self/teacher review: arrival and cost evaluated together; evidence-based remedy request; new ambiguity clarified; final facts can be relayed accurately. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed answer: the outcome depends on the new route table. A valid outcome can be a clear request for another option when neither supplied route works.",
      "review_criteria": [
        "arrival and cost evaluated together",
        "evidence-based remedy request",
        "new ambiguity clarified",
        "final facts can be relayed accurately"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C05-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C05-SC-01",
      "title": "A new connection problem",
      "situation": "Booking MA906. You need to reach Greenport by 16:00 and can pay £10 extra. Your first train was delayed. A coach arrives 16:20 for £0 extra; a train arrives 15:50 for £9 extra. The train is from platform 4; ticket validity needs confirmation.",
      "learner_role": "A traveller asking Maya at the service desk.",
      "goal": "State the constraints, reject the late route, request the feasible replacement and confirm details.",
      "turns": [
        {
          "speaker": "maya",
          "text": "How can I help?",
          "audio": {
            "text": "How can I help?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain deadline and budget",
            "required": true,
            "accepted": [
              "I need to (reach Greenport|arrive) by (16 00|16:00|four) [and] I can (pay|spend) (ten pounds|£10|10) extra."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I need to reach Greenport by four, and I can pay ten pounds extra.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The coach arrives at sixteen twenty with no extra charge.",
          "audio": {
            "text": "The coach arrives at sixteen twenty with no extra charge.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "reject the late route",
            "required": true,
            "accepted": [
              "That (is|arrives) too late [I need to arrive by four]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That arrives too late.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "A train arrives at fifteen fifty for nine pounds extra.",
          "audio": {
            "text": "A train arrives at fifteen fifty for nine pounds extra.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "request the feasible replacement",
            "required": true,
            "accepted": [
              "Could I take (the|that) train [please]?",
              "Would it be possible to change to (the|that) train?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could I take that train, please?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Yes, from platform four.",
          "audio": {
            "text": "Yes, from platform four.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "check ticket validity",
            "required": true,
            "accepted": [
              "(Can|Could) I use my [current] ticket [on (the|that) train]?",
              "Does my [current] ticket cover (it|the train)?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Can I use my current ticket on that train?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Yes. You only need to pay the nine-pound difference.",
          "audio": {
            "text": "Yes. You only need to pay the nine-pound difference.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm the essential details",
            "required": true,
            "accepted": [
              "[So] [the] train [from] platform four [arriving at] (15 50|15:50|three fifty) [and] nine pounds extra."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **So, the train from platform four, arriving at 15:50, and nine pounds extra.**. Clear alternatives may also work; these patterns are limited.",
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
        "explain deadline and budget",
        "reject the late route",
        "request the feasible replacement",
        "check ticket validity",
        "confirm the essential details"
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
          "B1-C05-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C05-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C05-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C05-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C05-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C05-L06-S03"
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
            "critical_screen": "B1-C05-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "explain deadline and budget"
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
