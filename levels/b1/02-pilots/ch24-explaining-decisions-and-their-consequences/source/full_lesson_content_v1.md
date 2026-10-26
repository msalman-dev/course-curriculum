# Explaining Decisions and Their Consequences

Full authoring drafts;live evaluation pending.

## B1-C24-L01 — What Had Happened Before?

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L01",
  "chapter_id": "B1-C24",
  "position": 1,
  "kind": "lesson",
  "title": "What Had Happened Before?",
  "learner_promise": "Distinguish an earlier cause from a later past event",
  "micro_objective": "Distinguish an earlier cause from a later past event",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "past perfect simple: had + past participle",
      "earlier event versus later past reference",
      "before / by the time"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Distinguish an earlier cause from a later past event",
    "recap": [
      "past perfect simple: had + past participle",
      "earlier event versus later past reference",
      "before / by the time"
    ],
    "next_preview": "Next: Explaining Why I Made the Decision",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Look Back from a Past Event",
      "subtitle": "Make the order clear when two past actions matter.",
      "id": "B1-C24-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A fictional decision timeline",
      "explanation": "08:10—Sam sent the participant list. 08:45—Lina arrived at the desk, thinking the list still needed sending. She had not checked the update before arriving. 08:50—she read Sam’s sent-message record and decided not to send a duplicate. The source explicitly records the earlier send; no imagined alternative past is needed.",
      "note": "",
      "id": "B1-C24-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "stimulus": {
        "table": {
          "caption": "Fictional earlier/later timeline",
          "headers": [
            "Time",
            "Recorded event"
          ],
          "rows": [
            [
              "08:10",
              "Sam sent list"
            ],
            [
              "08:45",
              "Lina arrived; had not checked update"
            ],
            [
              "08:50",
              "Lina read record and decided against duplicate"
            ]
          ]
        }
      }
    },
    {
      "type": "dialogue",
      "title": "Earlier than arrival",
      "instruction": "Listen for the event used as the past reference point.",
      "lines": [
        {
          "speaker": "maya",
          "text": "What had happened before Lina arrived?",
          "audio": {
            "text": "What had happened before Lina arrived?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Sam had sent the list at eight ten. By the time Lina arrived at eight forty-five, he had already sent it.",
          "audio": {
            "text": "Sam had sent the list at eight ten. By the time Lina arrived at eight forty-five, he had already sent it.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Had Lina checked the update before arriving?",
          "audio": {
            "text": "Had Lina checked the update before arriving?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "No, she hadn’t checked it. She read the record at eight fifty and changed her plan.",
          "audio": {
            "text": "No, she hadn’t checked it. She read the record at eight fifty and changed her plan.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C24-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Earlier event and later past point",
      "items": [
        {
          "label": "Past perfect affirmative",
          "text": "Sam had sent the list before Lina arrived.",
          "audio": {
            "text": "Sam had sent the list before Lina arrived.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Negative",
          "text": "Lina had not checked the update before she arrived.",
          "audio": {
            "text": "Lina had not checked the update before she arrived.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Question",
          "text": "Had Sam sent the list before she arrived?",
          "audio": {
            "text": "Had Sam sent the list before she arrived?",
            "speaker": "narrator"
          }
        },
        {
          "label": "Later decision in past simple",
          "text": "She read the record and decided not to send a duplicate.",
          "audio": {
            "text": "She read the record and decided not to send a duplicate.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Use had + past participle to look back from a later past point. Had is the same for all subjects; sent is the participle of send. Put not after had; invert had and subject in a question. By the time introduces the later reference point here. A chronological simple-past account can also be clear with explicit times; past perfect helps highlight the earlier event, not every past verb.",
      "id": "B1-C24-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "What had already happened by08:45?",
      "options": [
        {
          "text": "Sam had sent the list at 08:10.",
          "correct": true,
          "feedback": "The send precedes Lina’s arrival."
        },
        {
          "text": "Lina had read the record at 08:50.",
          "correct": false,
          "feedback": "That occurs after08:45."
        },
        {
          "text": "Lina had sent a duplicate before arriving.",
          "correct": false,
          "feedback": "The timeline never says she sent one."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C24-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use the past participle",
      "prompt": "Complete: “Sam had ___ (send) the list before Lina arrived.”",
      "accepted": [
        "sent"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **sent**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C24-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use a past-perfect question",
      "prompt": "Complete: “___ Sam sent the list before she arrived?”",
      "accepted": [
        "Had"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Had**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C24-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different two-event timeline",
      "situation": "Fictional card: Noor booked Room2 on Monday. Alex asked about booking on Wednesday. Alex had not read Noor’s confirmation before asking.",
      "goal": "Explain earlier result and a negative fact.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What had Noor done before Alex asked?",
          "audio": {
            "text": "What had Noor done before Alex asked?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state earlier event",
            "required": true,
            "accepted": [
              "Noor had booked Room two before Alex asked [on Wednesday]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor had booked Room two before Alex asked on Wednesday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Had Alex read the confirmation?",
          "audio": {
            "text": "Had Alex read the confirmation?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give earlier negative",
            "required": true,
            "accepted": [
              "No he had not read it before asking.",
              "No he hadn’t read it before asking."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, he hadn’t read it before asking.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C24-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write the order two ways",
      "prompt": "Write the first timeline chronologically, then use one past-perfect sentence to highlight what was already complete when Lina arrived.",
      "stimulus": {
        "text": "Do not turn an actual sequence into if/would have speculation."
      },
      "secondary_text": "Self/teacher review: 08:10 before08:45 before08:50; earlier send highlighted; later read/decision past simple; no invented duplicate. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Sam sent the list at 08:10. Lina arrived at 08:45 and read the record at 08:50. By the time she arrived, Sam had already sent the list, so she decided not to send a duplicate.",
      "review_criteria": [
        "08:10 before08:45 before08:50",
        "earlier send highlighted",
        "later read/decision past simple",
        "no invented duplicate"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L01-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C24-L02 — Explaining Why I Made the Decision

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L02",
  "chapter_id": "B1-C24",
  "position": 2,
  "kind": "lesson",
  "title": "Explaining Why I Made the Decision",
  "learner_promise": "Connect an earlier circumstance with a decision and its result",
  "micro_objective": "Connect an earlier circumstance with a decision and its result",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "earlier cause → decision → consequence",
      "decide against + noun/-ing",
      "realise"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Connect an earlier circumstance with a decision and its result",
    "recap": [
      "earlier cause → decision → consequence",
      "decide against + noun/-ing",
      "realise"
    ],
    "next_preview": "Next: Making the Lesson Clear",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Explain Why the Plan Changed",
      "subtitle": "Connect the earlier fact to the actual decision and result.",
      "id": "B1-C24-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Reflective recording brief",
      "explanation": "Fictional event: Monday—team booked an outdoor table. Tuesday 09:00—staff closed the garden because a branch blocked the entrance. Tuesday 10:00—team read the closure notice; they had not seen it earlier. Tuesday 10:15—they decided against using the outdoor table and booked the open indoor corner. Event ran indoors at 11:00. No injury or wider closure is supplied.",
      "note": "",
      "id": "B1-C24-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Why did the team change the location?",
      "options": [
        {
          "text": "By10:00 staff had closed the garden, so the team chose the open indoor corner.",
          "correct": true,
          "feedback": "The earlier closure explains the later decision."
        },
        {
          "text": "The indoor event happened before Monday’s outdoor booking.",
          "correct": false,
          "feedback": "That reverses the timeline."
        },
        {
          "text": "The report proves every outdoor venue is permanently unsafe.",
          "correct": false,
          "feedback": "It concerns a specific entrance and closure."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "We had booked an outdoor table on Monday. On Tuesday at ten, we read the notice and realised staff had closed the garden at nine because the entrance was blocked. We hadn’t seen that notice earlier. We decided against using the outdoor table and booked the open indoor corner. The event ran there at eleven, so participants could still attend. That was the actual outcome, not an imagined alternative.",
          "speaker": "narrator"
        }
      },
      "id": "B1-C24-L02-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Make the link explicit",
      "phrases": [
        {
          "text": "We realised the garden had closed before we read the notice.",
          "audio": {
            "text": "We realised the garden had closed before we read the notice.",
            "speaker": "narrator"
          }
        },
        {
          "text": "We decided against using the outdoor table.",
          "audio": {
            "text": "We decided against using the outdoor table.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Because the garden was closed, we chose the indoor corner.",
          "audio": {
            "text": "Because the garden was closed, we chose the indoor corner.",
            "speaker": "narrator"
          }
        },
        {
          "text": "As a result, the event could still run.",
          "audio": {
            "text": "As a result, the event could still run.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Realise means become aware of a fact. Decide against + noun or -ing means choose not to do something: decide against the outdoor plan/using the table. Keep the earlier fact, later choice and recorded consequence distinct. Do not infer an unknown cause from the tense form.",
      "id": "B1-C24-L02-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the decision chunk",
      "prompt": "Complete: “We decided ___ using the outdoor table.”",
      "accepted": [
        "against"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **against**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C24-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the earlier event in focus",
      "prompt": "Complete: “By the time we read it, staff ___ closed the garden.”",
      "accepted": [
        "had"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **had**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C24-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A fresh decision sequence",
      "situation": "Card:08:00 supplier announced projector unavailable;09:00 you read update;09:15 chose printed diagrams already available;10:00 workshop used diagrams.",
      "goal": "Explain cause, decision and outcome.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What had happened before you read the update?",
          "audio": {
            "text": "What had happened before you read the update?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give earlier cause",
            "required": true,
            "accepted": [
              "The supplier had announced that the projector was unavailable."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The supplier had announced that the projector was unavailable.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What did you decide and what happened?",
          "audio": {
            "text": "What did you decide and what happened?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "connect decision and outcome",
            "required": true,
            "accepted": [
              "We chose the printed diagrams and used them in the ten o’clock workshop."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We chose the printed diagrams and used them in the ten o’clock workshop.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C24-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Explain a new decision",
      "prompt": "Write a connected paragraph from the projector card, showing the earlier fact, later decision and actual consequence.",
      "stimulus": {
        "text": "The diagrams existed; do not invent a replacement projector or a different outcome."
      },
      "secondary_text": "Self/teacher review: 08:00 announcement/09:00 awareness; past perfect for earlier fact; decision09:15; actual10:00 outcome. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The supplier had announced the projector problem at 08:00, but we read the update at 09:00. We decided against waiting for an unconfirmed replacement and chose the printed diagrams at 09:15. We used them in the10:00 workshop, so the explanation could go ahead.",
      "review_criteria": [
        "08:00 announcement/09:00 awareness",
        "past perfect for earlier fact",
        "decision09:15",
        "actual10:00 outcome"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C24-L03 — Making the Lesson Clear

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L03",
  "chapter_id": "B1-C24",
  "position": 3,
  "kind": "lesson",
  "title": "Making the Lesson Clear",
  "learner_promise": "Explain what was learned without losing the chronological thread",
  "micro_objective": "Explain what was learned without losing the chronological thread",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "turning point / consequence / learn a lesson",
      "separate a lesson from a guarantee"
    ],
    "exposure": [
      "so/such … that: optional result examples only, not critical assessment"
    ]
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Explain what was learned without losing the chronological thread",
    "recap": [
      "turning point / consequence / learn a lesson",
      "separate a lesson from a guarantee"
    ],
    "next_preview": "Next: Writing a Connected Reflection",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Name What the Experience Taught You",
      "subtitle": "Explain the useful lesson without losing the actual sequence.",
      "id": "B1-C24-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A turning point",
      "instruction": "Listen for the event that changed the decision.",
      "lines": [
        {
          "speaker": "maya",
          "text": "What was the turning point in the garden story?",
          "audio": {
            "text": "What was the turning point in the garden story?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Reading the closure notice. Staff had closed the garden before we saw it.",
          "audio": {
            "text": "Reading the closure notice. Staff had closed the garden before we saw it.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "And the consequence?",
          "audio": {
            "text": "And the consequence?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "We moved indoors and the event went ahead. We learned a lesson: check the latest location notice before setting up.",
          "audio": {
            "text": "We moved indoors and the event went ahead. We learned a lesson: check the latest location notice before setting up.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Does that guarantee no future change?",
          "audio": {
            "text": "Does that guarantee no future change?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "No. It is a better check, not a promise that nothing will go wrong.",
          "audio": {
            "text": "No. It is a better check, not a promise that nothing will go wrong.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C24-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Different parts of a reflection",
      "items": [
        {
          "label": "Turning point",
          "text": "The new information that changed the choice.",
          "audio": {
            "text": "The new information that changed the choice.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Consequence",
          "text": "The recorded result of the choice.",
          "audio": {
            "text": "The recorded result of the choice.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Lesson",
          "text": "A useful next-time action linked to the actual problem.",
          "audio": {
            "text": "A useful next-time action linked to the actual problem.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Optional exposure",
          "text": "The notice was so clear that we changed the plan quickly. It was such a clear notice that we understood the change.",
          "audio": {
            "text": "The notice was so clear that we changed the plan quickly. It was such a clear notice that we understood the change.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Learn a lesson means gain a useful understanding from experience. The optional so + adjective / such + noun-phrase examples express a result; they are not required in this chapter’s checkpoint. A clear because/so sentence is sufficient. Do not replace evidence with a general promise of success.",
      "id": "B1-C24-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which lesson follows from the source?",
      "options": [
        {
          "text": "Check the latest location notice before setting up.",
          "correct": true,
          "feedback": "It addresses the delayed discovery of the closure."
        },
        {
          "text": "Assume every venue is always closed.",
          "correct": false,
          "feedback": "That generalises far beyond the event."
        },
        {
          "text": "Promise that checking a message prevents every future problem.",
          "correct": false,
          "feedback": "That overstates what the lesson can guarantee."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C24-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the change in direction",
      "prompt": "Complete: “Reading the notice was the turning ___.”",
      "accepted": [
        "point"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **point**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C24-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Keep earlier cause and later decision distinct",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "They had closed the garden before we read the notice, so we moved indoors.",
        "audio": {
          "text": "They had closed the garden before we read the notice, so we moved indoors.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "They **HAD CLOSED THE GARDEN** | before we **READ THE NOTICE**, | so we **MOVED INDOORS**."
      },
      "tip": "Keep had and the decision audible, using pauses to mark the cause and consequence. Text matching cannot assess the spoken timeline.",
      "record": true,
      "accepted": [
        "They had closed the garden before we read the notice, so we moved indoors."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C24-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a useful lesson from fresh evidence",
      "prompt": "Explain the turning point, actual consequence and one reasonable next-time action.",
      "stimulus": {
        "text": "Fictional timeline:Monday Alex posted oldRoom3 details; Tuesday 08:00 Noor sent confirmedRoom5 update;09:00 Alex read it;09:10 corrected invitation; guests usedRoom5 at 10:00."
      },
      "secondary_text": "Self/teacher review: earlier update before later read; correction not invented blame; actualRoom5 outcome; specific next-time check. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Noor had sent the confirmed Room5 update before Alex read it at 09:00. Reading it was the turning point: Alex corrected the invitation at 09:10, and guests used Room5 at 10:00. The useful lesson is to check the current room message before posting an invitation.",
      "review_criteria": [
        "earlier update before later read",
        "correction not invented blame",
        "actualRoom5 outcome",
        "specific next-time check"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C24-L04 — Writing a Connected Reflection

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L04",
  "chapter_id": "B1-C24",
  "position": 4,
  "kind": "lesson",
  "title": "Writing a Connected Reflection",
  "learner_promise": "Write a reflective account with a clear earlier event, decision and outcome",
  "micro_objective": "Write a reflective account with a clear earlier event, decision and outcome",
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
    "ability": "Write a reflective account with a clear earlier event, decision and outcome",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Telling the Story Behind the Decision",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Write a Connected Reflection",
      "subtitle": "Retain attribution, variation and what remains unknown.",
      "id": "B1-C24-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "New reflection source",
      "explanation": "Fictional group: used to confirm a venue by phone only; now checks the written room update too. OnMonday staff sent a Room6 confirmation at 08:00. At09:00, while Sam was preparing the oldRoom2 signs, he read it and changed the signs by09:20. Visitors arrived at 10:00 and usedRoom6. A witness thought the room move might be permanent, but staff did not confirm that. Sam said, “I will check the written update next time.”",
      "note": "",
      "id": "B1-C24-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which reflection keeps the source limits?",
      "options": [
        {
          "text": "Staff had confirmedRoom6 before Sam read the message; permanence remains unconfirmed.",
          "correct": true,
          "feedback": "It preserves sequence and uncertainty."
        },
        {
          "text": "A witness’s thought proves the move is permanent.",
          "correct": false,
          "feedback": "Staff did not confirm that."
        },
        {
          "text": "The group has never used a phone before.",
          "correct": false,
          "feedback": "That reverses the former practice."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C24-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a reflection with an attributed uncertainty",
      "prompt": "Write a connected account of the new source. Include a past/current practice contrast, earlier event, later decision, result and lesson.",
      "stimulus": {
        "text": "Past-perfect backshift is now available but is not needed for every reporting verb; explicit times are valid."
      },
      "secondary_text": "Self/teacher review: phone-only former practice/current written check; 08:00 before09:00 before09:20 before10:00; Room6 outcome; witness claim not fact; specific future lesson. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Our group used to confirm rooms by phone only, but now we check the written update too. Staff had confirmed Room6 at 08:00 before Sam read the message at 09:00. He was preparing oldRoom2 signs when he saw it, so he changed them by09:20. Visitors used Room6 at 10:00. A witness thought the move might be permanent, but that is not confirmed. Sam said he would check the written update next time.",
      "review_criteria": [
        "phone-only former practice/current written check",
        "08:00 before09:00 before09:20 before10:00",
        "Room6 outcome",
        "witness claim not fact",
        "specific future lesson"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L04-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Give a different decision reflection",
      "prompt": "Partner supplies a new two-stage timeline, one source claim and an actual outcome. Write a short reflection and invite a question.",
      "stimulus": {
        "text": "Keep fact, inference and personal lesson separate."
      },
      "secondary_text": "Self/teacher review: timeline clear; source/uncertainty retained; outcome not invented; practical lesson. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed model: use a clear earlier-past sample where it helps, rather than forcing had into every sentence.",
      "review_criteria": [
        "timeline clear",
        "source/uncertainty retained",
        "outcome not invented",
        "practical lesson"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C24-L05 — Telling the Story Behind the Decision

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L05",
  "chapter_id": "B1-C24",
  "position": 5,
  "kind": "lesson",
  "title": "Telling the Story Behind the Decision",
  "learner_promise": "Respond to questions about the cause and consequence of a decision",
  "micro_objective": "Respond to questions about the cause and consequence of a decision",
  "estimated_minutes": 19,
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
    "ability": "Respond to questions about the cause and consequence of a decision",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: A Different Decision and Outcome",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Tell the Story Behind the Decision",
      "subtitle": "Organise the explanation and respond to what a new listener asks.",
      "id": "B1-C24-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A fresh talk brief",
      "explanation": "Fictional timeline:Wednesday 08:00 Noor reserved the quiet corner.09:00 Alex arrived expecting the main room.09:05 he read Noor’s confirmation, decided against using the main room and revised the welcome notes.10:00 the group met in the quiet corner. The main room’s availability is not supplied. Talk purpose: explain the decision and one useful lesson to new volunteers.",
      "note": "",
      "id": "B1-C24-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Explain, then handle a relevant question",
      "situation": "Use the fresh brief.",
      "goal": "Signpost the earlier fact, later choice and consequence; do not invent a new reason.",
      "turns": [
        {
          "speaker": "maya",
          "text": "How would you introduce the story?",
          "audio": {
            "text": "How would you introduce the story?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "introduce decision talk",
            "required": true,
            "accepted": [
              "Today I’ll explain why we used the quiet corner."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Today I’ll explain why we used the quiet corner.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What had already happened before Alex arrived?",
          "audio": {
            "text": "What had already happened before Alex arrived?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give earlier cause",
            "required": true,
            "accepted": [
              "Noor had reserved the quiet corner [at eight] before Alex arrived."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor had reserved the quiet corner at eight before Alex arrived.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Was the main room definitely closed?",
          "audio": {
            "text": "Was the main room definitely closed?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "answer actual uncertainty",
            "required": true,
            "accepted": [
              "The source does not say whether the main room was available."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The source does not say whether the main room was available.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is your conclusion?",
          "audio": {
            "text": "What is your conclusion?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "conclude with lesson",
            "required": true,
            "accepted": [
              "To sum up Alex followed the confirmed booking and next time we should check it before preparing notes."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **To sum up, Alex followed the confirmed booking, and next time we should check it before preparing notes.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C24-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Give the talk and take a new question",
      "prompt": "Use brief notes to give a short organised explanation of the fresh decision. A partner asks a relevant question they choose after listening.",
      "stimulus": {
        "text": "Do not repeat only the scripted questions; preserve the actual known/unknown distinction."
      },
      "secondary_text": "Self/teacher review: introduction/sequence/example/conclusion; earlier cause and later consequence; intelligible phrasing; unpractised question answered or checked. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Retain notes/recording and the partner’s question as separate evidence.",
      "review_criteria": [
        "introduction/sequence/example/conclusion",
        "earlier cause and later consequence",
        "intelligible phrasing",
        "unpractised question answered or checked"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C24-L06 — A Different Decision and Outcome

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C24-L06",
  "chapter_id": "B1-C24",
  "position": 6,
  "kind": "checkpoint",
  "title": "A Different Decision and Outcome",
  "learner_promise": "Tell a new two-stage past story and explain its consequence clearly",
  "micro_objective": "Tell a new two-stage past story and explain its consequence clearly",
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
    "ability": "Tell a new two-stage past story and explain its consequence clearly",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Your B1 Mission",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "A Different Decision and Outcome",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C24-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which form can mark an event earlier than another past point?",
      "options": [
        {
          "text": "Had + past participle.",
          "correct": true,
          "feedback": "It looks back from the later past point."
        },
        {
          "text": "Had + will + base for every event.",
          "correct": false,
          "feedback": "That is not the taught form."
        },
        {
          "text": "Present perfect always with a finished yesterday date.",
          "correct": false,
          "feedback": "That confuses time references."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C24-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "What had already happened when the speaker arrived?",
      "options": [
        {
          "text": "Noor had sent the corrected room list at 08:00; the speaker arrived at 09:00.",
          "correct": true,
          "feedback": "The correction precedes arrival."
        },
        {
          "text": "The speaker had read the list before08:00.",
          "correct": false,
          "feedback": "The recording puts reading at 09:10."
        },
        {
          "text": "The group used the new room before the correction existed.",
          "correct": false,
          "feedback": "They met at 10:00, after the update."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "In this new fictional account, Noor sent the corrected room list on Tuesday at eight. I arrived at nine with the old list. At nine ten I read Noor’s update, then I changed my notes. The group met in the new room at ten. By the time I arrived, Noor had already sent the correction.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C24-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use the participle",
      "prompt": "Complete: “Noor had ___ (send) the correction before I arrived.”",
      "accepted": [
        "sent"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **sent**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C24-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The source gives no reason for a room change. Which reflection is accurate?",
      "options": [
        {
          "text": "Explain the known sequence and say the reason is not supplied.",
          "correct": true,
          "feedback": "A clear timeline does not create a cause."
        },
        {
          "text": "Invent an emergency because reflections need drama.",
          "correct": false,
          "feedback": "That adds unsupported content."
        },
        {
          "text": "Use would have to turn the real timeline into an imagined past.",
          "correct": false,
          "feedback": "The task concerns actual sequence, not a new conditional system."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C24-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C24-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C24-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different earlier cause",
      "scenario_id": "B1-C24-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C24-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new decision-and-consequence reflection",
      "prompt": "Use a fresh factual timeline to explain earlier cause, decision, outcome and one lesson.",
      "stimulus": {
        "text": "FictionalMonday 08:30 staff confirmedRoom9;09:30 Jo arrived with oldRoom1 signs;09:40 read confirmation;09:50 corrected signs;10:30 visitors usedRoom9; reason forchange unknown."
      },
      "secondary_text": "Self/teacher review: 08:30 earlier fact; later discovery/choice; actualRoom9 outcome; cause unknown; specific next-time action. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Staff had confirmed Room9 at 08:30 before Jo arrived at 09:30. Jo read the confirmation at 09:40 and corrected the oldRoom1 signs at 09:50. Visitors used Room9 at 10:30. The source does not explain the room change. A useful lesson is to check the current confirmation before preparing signs.",
      "review_criteria": [
        "08:30 earlier fact",
        "later discovery/choice",
        "actualRoom9 outcome",
        "cause unknown",
        "specific next-time action"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Explain an unseen two-stage story",
      "prompt": "Partner supplies a new earlier event, later decision and actual result. Give a connected explanation and respond to a new cause/consequence question.",
      "stimulus": {
        "text": "Chronological simple past is valid; include one focused earlier-past sample where useful. No third conditional is required."
      },
      "secondary_text": "Self/teacher review: order accurate; cause versus unknown; decision/result linked; practical lesson; responsive answer. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Keep the independent reflection and oral evidence separately.",
      "review_criteria": [
        "order accurate",
        "cause versus unknown",
        "decision/result linked",
        "practical lesson",
        "responsive answer"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C24-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C24-SC-01",
      "title": "A different earlier cause",
      "situation": "Fictional timeline:Friday 08:00 Lina sent confirmedRoom8 booking;09:00 Sam arrived with oldRoom4 notes;09:10 read update;09:20 changed notes;10:00 group usedRoom8. No reason for the room change supplied. Need one reasonable next-time lesson.",
      "learner_role": "A volunteer explaining the decision to Maya.",
      "goal": "Show earlier fact, later discovery/decision, actual outcome and limited lesson.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What had happened before Sam arrived?",
          "audio": {
            "text": "What had happened before Sam arrived?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give earlier fact",
            "required": true,
            "accepted": [
              "Lina had sent the confirmed Room eight booking [at eight] before Sam arrived."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Lina had sent the confirmed Room eight booking at eight before Sam arrived.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What did Sam do after reading it?",
          "audio": {
            "text": "What did Sam do after reading it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give decision and consequence",
            "required": true,
            "accepted": [
              "He changed the notes at nine twenty and the group used Room eight at ten."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **He changed the notes at nine twenty, and the group used Room eight at ten.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Why was the room changed?",
          "audio": {
            "text": "Why was the room changed?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "avoid invented cause",
            "required": true,
            "accepted": [
              "The source does not give the reason for the room change."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The source does not give the reason for the room change.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What can we learn?",
          "audio": {
            "text": "What can we learn?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state practical lesson",
            "required": true,
            "accepted": [
              "We should check the confirmed booking before preparing notes."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We should check the confirmed booking before preparing notes.**. Clear alternatives may also work; these patterns are limited.",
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
        "give earlier fact",
        "give decision and consequence",
        "avoid invented cause",
        "state practical lesson"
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
          "B1-C24-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C24-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C24-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C24-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C24-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C24-L06-S03"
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
            "critical_screen": "B1-C24-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "give earlier fact"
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
