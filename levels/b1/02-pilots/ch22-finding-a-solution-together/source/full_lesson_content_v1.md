# Finding a Solution Together

Full authoring drafts; live validation pending.

## B1-C22-L01 — Defining the Problem We Share

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L01",
  "chapter_id": "B1-C22",
  "position": 1,
  "kind": "lesson",
  "title": "Defining the Problem We Share",
  "learner_promise": "Separate the shared goal from the constraints in a team task",
  "micro_objective": "Separate the shared goal from the constraints in a team task",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "work around / come up with / sort out",
      "resource / be responsible for",
      "goal versus constraint"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Separate the shared goal from the constraints in a team task",
    "recap": [
      "work around / come up with / sort out",
      "resource / be responsible for",
      "goal versus constraint"
    ],
    "next_preview": "Next: Putting Forward More Than One Option",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Name the Shared Problem",
      "subtitle": "Separate what the team wants from what prevents the first plan.",
      "id": "B1-C22-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "What prevents the original two-table plan?",
      "options": [
        {
          "text": "Each table needs two helpers at the same time, but only three helpers are available.",
          "correct": true,
          "feedback": "Four simultaneous helper places are needed; only three exist."
        },
        {
          "text": "Nobody wants either activity.",
          "correct": false,
          "feedback": "Both activities are part of the shared goal."
        },
        {
          "text": "One helper can be counted at two tables at once.",
          "correct": false,
          "feedback": "The voice message explicitly rules that out."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "This fictional event team wants to offer a reading table and a craft table from two to three. Each table needs two helpers whenever it runs. We have only three helpers, and one person cannot work at both tables at the same time. Both activities may be moved within the two-to-four event window. We need to come up with a plan that lets both run without double-booking people.",
          "speaker": "narrator"
        }
      },
      "id": "B1-C22-L01-S02",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Resource card",
      "explanation": "Event window14:00–16:00. Reading: one hour, two helpers. Craft: one hour, two helpers. Maya, Alex and Jo each free14:00–16:00. Room has space for either activity. Both can use it at different times; no setup gap is needed in this fictional case. No extra helpers confirmed.",
      "note": "",
      "id": "B1-C22-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "stimulus": {
        "table": {
          "caption": "Fictional helper resources",
          "headers": [
            "Resource/task",
            "Availability/need"
          ],
          "rows": [
            [
              "Event window",
              "14:00–16:00"
            ],
            [
              "Reading",
              "One hour; two helpers"
            ],
            [
              "Craft",
              "One hour; two helpers"
            ],
            [
              "Maya, Alex, Jo",
              "Each available14:00–16:00; no simultaneous double-booking"
            ],
            [
              "Changeover",
              "No gap needed in this practice case"
            ]
          ]
        }
      }
    },
    {
      "type": "phrase_set",
      "title": "Define before solving",
      "phrases": [
        {
          "text": "Our shared goal is to run both activities.",
          "audio": {
            "text": "Our shared goal is to run both activities.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The resource limit is three available helpers.",
          "audio": {
            "text": "The resource limit is three available helpers.",
            "speaker": "narrator"
          }
        },
        {
          "text": "We need to work around the overlap.",
          "audio": {
            "text": "We need to work around the overlap.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Can we come up with a different schedule?",
          "audio": {
            "text": "Can we come up with a different schedule?",
            "speaker": "narrator"
          }
        },
        {
          "text": "We should sort out who is responsible for each activity.",
          "audio": {
            "text": "We should sort out who is responsible for each activity.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A resource is something needed for the task, such as people, time, space or materials. Work around means find a way to manage a constraint. Come up with means produce an idea. Sort out means resolve or organise the issue. Be responsible for names a duty, not just permission.",
      "id": "B1-C22-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the duty",
      "prompt": "Complete: “Maya is responsible ___ the reading table.”",
      "accepted": [
        "for"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **for**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C22-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different shared problem",
      "situation": "Fictional team: two one-hour sessions each need one room; only one room; both can move within 10:00–12:00; no changeover gap needed.",
      "goal": "State the constraint and a workable direction.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What stops us running both at ten?",
          "audio": {
            "text": "What stops us running both at ten?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "define resource constraint",
            "required": true,
            "accepted": [
              "We have only one room [and both sessions need it]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We have only one room, and both sessions need it.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What could we change?",
          "audio": {
            "text": "What could we change?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "propose non-overlap",
            "required": true,
            "accepted": [
              "We could run one from ten to eleven and the other from eleven to twelve."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We could run one from ten to eleven and the other from eleven to twelve.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C22-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a problem statement",
      "prompt": "Write the goal, constraint and one promising option from the first event card.",
      "stimulus": {
        "text": "Do not count Jo twice at the same time or invent a fourth helper."
      },
      "secondary_text": "Self/teacher review: both activities retained; four places versus three helpers; sequential option fits14:00–16:00. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "We want both one-hour activities to run. The original overlap needs four helpers, but only three are available. We could run reading14:00–15:00 and craft15:00–16:00, using two helpers for each without double-booking anyone.",
      "review_criteria": [
        "both activities retained",
        "four places versus three helpers",
        "sequential option fits14:00–16:00"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C22-L02 — Putting Forward More Than One Option

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L02",
  "chapter_id": "B1-C22",
  "position": 2,
  "kind": "lesson",
  "title": "Putting Forward More Than One Option",
  "learner_promise": "Suggest realistic and imagined alternatives with relevant consequences",
  "micro_objective": "Suggest realistic and imagined alternatives with relevant consequences",
  "estimated_minutes": 14,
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
    "ability": "Suggest realistic and imagined alternatives with relevant consequences",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Responding to a Concern",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Compare a Real Option and an Imagined One",
      "subtitle": "Explain the consequence and drawback of each proposal.",
      "id": "B1-C22-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two kinds of option",
      "explanation": "Use the original event card. Option A: reading14:00–15:00, craft15:00–16:00, two helpers each; participants can attend both, but craft is later. Option B: simultaneous sessions14:00–15:00 would need a fourth helper, not currently available. A visitor survey of20 people found12 interested in both activities; it does not prove all visitors want the same plan.",
      "note": "",
      "id": "B1-C22-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Retrieve the conditional distinction",
      "items": [
        {
          "label": "Realistic action",
          "text": "If we run the sessions one after the other, we can use the same helpers.",
          "audio": {
            "text": "If we run the sessions one after the other, we can use the same helpers.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Imagined extra resource",
          "text": "If we had a fourth helper, we could run them at the same time.",
          "audio": {
            "text": "If we had a fourth helper, we could run them at the same time.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Acknowledged drawback",
          "text": "The later craft start may not suit someone who leaves at three.",
          "audio": {
            "text": "The later craft start may not suit someone who leaves at three.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "C10/C12 introduced these forms. Keep the unavailable fourth helper hypothetical. A feasible option can still have a drawback; compare against the shared goal, not just the quickest finish. Survey responses are evidence about those respondents, not every visitor.",
      "id": "B1-C22-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which conclusion is supported?",
      "options": [
        {
          "text": "Sequential sessions fit the current resources; simultaneous sessions remain an imagined option without a fourth helper.",
          "correct": true,
          "feedback": "It distinguishes actual from hypothetical resources."
        },
        {
          "text": "Saying if we had a helper confirms a new helper exists.",
          "correct": false,
          "feedback": "The imagined condition does not create availability."
        },
        {
          "text": "All twenty respondents want both activities because twelve said so.",
          "correct": false,
          "feedback": "Twelve is not twenty."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C22-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the realistic condition",
      "prompt": "Complete: “If we ___ (run) sessions separately, we can reuse the room.”",
      "accepted": [
        "run"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **run**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C22-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Suggest an evidence-backed improvement",
      "situation": "New fictional event:£25 funds; chair trial £10, permanent booth £200; nine of20 respondents asked for quiet waiting places. Trial fits a clear corner, but only four seats.",
      "goal": "Propose an achievable action, mention drawback and keep a larger option hypothetical.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What can we try now?",
          "audio": {
            "text": "What can we try now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "propose feasible improvement",
            "required": true,
            "accepted": [
              "We could try the ten-pound chairs [because nine respondents asked for quiet waiting places]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We could try the ten-pound chairs because nine respondents asked for quiet waiting places.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is the limit?",
          "audio": {
            "text": "What is the limit?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "acknowledge capacity drawback",
            "required": true,
            "accepted": [
              "There are only four seats [so] we should check demand before confirming."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **There are only four seats, so we should check demand before confirming.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What about the permanent booth?",
          "audio": {
            "text": "What about the permanent booth?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "keep expensive option imagined",
            "required": true,
            "accepted": [
              "If we had two hundred pounds we could consider the booth [but we don’t have that now]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **If we had two hundred pounds, we could consider the booth, but we don’t have that now.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C22-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Compare options for the team",
      "prompt": "Write a short proposal with one realistic condition, one imagined alternative and a reasoned recommendation.",
      "stimulus": {
        "text": "Use the original helper card and12-of20 survey."
      },
      "secondary_text": "Self/teacher review: sequential current feasibility; fourth helper hypothetical; respondent scope; later-start drawback. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "If we run reading14:00–15:00 and craft15:00–16:00, we can use two helpers at a time. If we had a fourth helper, we could run both at once, but none is confirmed. Twelve of twenty respondents wanted both activities, so I favour the sequential plan. However, the later craft start may not suit visitors who leave early.",
      "review_criteria": [
        "sequential current feasibility",
        "fourth helper hypothetical",
        "respondent scope",
        "later-start drawback"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C22-L03 — Responding to a Concern

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L03",
  "chapter_id": "B1-C22",
  "position": 3,
  "kind": "lesson",
  "title": "Responding to a Concern",
  "learner_promise": "Acknowledge a drawback and offer a practical compromise",
  "micro_objective": "Acknowledge a drawback and offer a practical compromise",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "take turns / compromise / trade-off",
      "acknowledge concern and offer a practical repair"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Acknowledge a drawback and offer a practical compromise",
    "recap": [
      "take turns / compromise / trade-off",
      "acknowledge concern and offer a practical repair"
    ],
    "next_preview": "Next: Writing Who Will Do What",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Keep the Concern in the Solution",
      "subtitle": "A compromise must still meet the actual constraints.",
      "id": "B1-C22-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "An objection changes the plan",
      "instruction": "Use a new source card: one-hour reading and craft sessions, two helpers each, room14:00–16:00.",
      "lines": [
        {
          "speaker": "maya",
          "text": "I see your point about using the helpers twice, but one group can attend only after three.",
          "audio": {
            "text": "I see your point about using the helpers twice, but one group can attend only after three.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Then we can put that group’s activity second. It is a trade-off: the other group must start earlier.",
          "audio": {
            "text": "Then we can put that group’s activity second. It is a trade-off: the other group must start earlier.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Could we take turns supervising?",
          "audio": {
            "text": "Could we take turns supervising?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Yes, if each activity still has two helpers. A compromise can change who does which hour, but cannot make one person cover two simultaneous places.",
          "audio": {
            "text": "Yes, if each activity still has two helpers. A compromise can change who does which hour, but cannot make one person cover two simultaneous places.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C22-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Acknowledge and adjust",
      "phrases": [
        {
          "text": "I see your point about the later start.",
          "audio": {
            "text": "I see your point about the later start.",
            "speaker": "narrator"
          }
        },
        {
          "text": "We could take turns on the two sessions.",
          "audio": {
            "text": "We could take turns on the two sessions.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The trade-off is a later finish.",
          "audio": {
            "text": "The trade-off is a later finish.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Let’s find a compromise that still provides two helpers.",
          "audio": {
            "text": "Let’s find a compromise that still provides two helpers.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Take turns means do an activity one after another. A compromise adjusts preferences to find an acceptable shared plan. A trade-off is something given up to gain another benefit. It does not excuse breaking a required condition or ignoring a participant’s stated constraint.",
      "id": "B1-C22-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which response offers a workable compromise?",
      "options": [
        {
          "text": "Move the late-available group to the second hour while keeping two helpers per session.",
          "correct": true,
          "feedback": "It respects the new availability and staffing."
        },
        {
          "text": "Use one helper because calling it compromise cancels the rule.",
          "correct": false,
          "feedback": "Each session still requires two."
        },
        {
          "text": "Keep both simultaneous and pretend Jo is two people.",
          "correct": false,
          "feedback": "That double-books a real resource."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C22-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Reject an unsuitable remedy and reschedule",
      "situation": "New fictional event needs working projector by Friday 16:00, extra fee≤£4. Supplier offers freeSaturday replacement orFriday 12:00 replacement for £3. Team members freeFriday 17:00–18:00; old16:00 meeting no longer possible for Maya. Room17:00–18:00 confirmed.",
      "goal": "Reject late remedy, choose feasible replacement and confirm revised meeting.",
      "turns": [
        {
          "speaker": "maya",
          "text": "The supplier offers a free replacement on Saturday.",
          "audio": {
            "text": "The supplier offers a free replacement on Saturday.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "reject unsuitable remedy",
            "required": true,
            "accepted": [
              "That is too late because we need it by Friday at four."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That is too late because we need it by Friday at four.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Friday noon costs three pounds; we can pay four. I can now meet only after five.",
          "audio": {
            "text": "Friday noon costs three pounds; we can pay four. I can now meet only after five.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "adapt remedy and time",
            "required": true,
            "accepted": [
              "We can accept Friday noon for three pounds and move our meeting to five."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We can accept Friday noon for three pounds and move our meeting to five.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The room is confirmed from five to six. What is our agreement?",
          "audio": {
            "text": "The room is confirmed from five to six. What is our agreement?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm workable agreement",
            "required": true,
            "accepted": [
              "Friday noon replacement for three pounds [and] meeting from five to six in the confirmed room."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Friday noon replacement for three pounds, and meeting from five to six in the confirmed room.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C22-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Accommodate a personal practice respectfully",
      "prompt": "Reply to a new teammate and ask a relevant follow-up before changing the group plan.",
      "stimulus": {
        "text": "Teammate says “In my household we share a meal at six, but others may do things differently. I prefer finishing my volunteer hour by17:30.” Another member can cover17:30–18:00. You do not know whether the teammate is available earlier."
      },
      "secondary_text": "Self/teacher review: bounded practice not stereotype; preference acknowledged; asks earlier availability; no invented compulsory national rule. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Thanks for explaining your household’s routine. Would an earlier volunteer hour work for you? We could ask the other member to cover17:30–18:00, but let’s confirm your availability before changing the plan.",
      "review_criteria": [
        "bounded practice not stereotype",
        "preference acknowledged",
        "asks earlier availability",
        "no invented compulsory national rule"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Negotiate a different concern",
      "prompt": "Partner supplies a resource card and a new personal constraint. Acknowledge the reason, offer a feasible compromise and confirm who does what.",
      "stimulus": {
        "text": "Use specific facts, not assumptions about a group or culture."
      },
      "secondary_text": "Self/teacher review: concern represented fairly; feasible remedy/schedule; responsibility clear; trade-off named. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. A workable outcome may be a request for more information.",
      "review_criteria": [
        "concern represented fairly",
        "feasible remedy/schedule",
        "responsibility clear",
        "trade-off named"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C22-L04 — Writing Who Will Do What

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L04",
  "chapter_id": "B1-C22",
  "position": 4,
  "kind": "lesson",
  "title": "Writing Who Will Do What",
  "learner_promise": "Record an agreed action list with responsibilities and timing",
  "micro_objective": "Record an agreed action list with responsibilities and timing",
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
    "ability": "Record an agreed action list with responsibilities and timing",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Solving the Shortage Together",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Record the Agreement and the Unknowns",
      "subtitle": "A useful action list keeps source, person, task, deadline and condition together.",
      "id": "B1-C22-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Agreement thread and attached desk card",
      "explanation": "Fictional organiser Noor’s Friday 09:00 update: Saturday workshop moves from 14:00 to 15:00–16:00 in Room3, booking confirmed. Noor told Alex “I can bring the key.” She asked “Is the identification copy accepted?” Desk has not answered. Attached card:£12 deposit before Friday 14:00; returned after key returnTuesday; identification copy required before key collection; acceptable copy types not listed. Printing an invitation optional. Alex: I’ll fill in the form and check the accepted copy. Maya: I’ll pay the deposit before14:00. Noor: I’ll bring the key after collection and return itTuesday. Everyone attending needs the changed-time message.",
      "note": "",
      "id": "B1-C22-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which statement keeps the condition and status accurate?",
      "options": [
        {
          "text": "Maya pays the £12 deposit before Friday 14:00; Alex checks accepted ID copy types; the answer is still unknown.",
          "correct": true,
          "feedback": "The deposit is not a recurring fee, and a question is not approval."
        },
        {
          "text": "Every copy is accepted because Noor asked about it.",
          "correct": false,
          "feedback": "The desk has not answered."
        },
        {
          "text": "The £12 is a permanent monthly fee.",
          "correct": false,
          "feedback": "The card calls it a deposit returned after key return."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C22-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "An action list readers can use",
      "explanation": "Record each agreed person/action/deadline. Add dependencies and outstanding questions. State the confirmed room/time, but do not label the key collection complete before document requirements are met. Retain attribution when reporting what Noor said or asked.",
      "note": "",
      "id": "B1-C22-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write the final action list",
      "prompt": "Reply to Alex in the thread and record all agreed actions and the unknown condition. Include a short report of Noor’s statement and question.",
      "stimulus": {
        "text": "Use the attached fictional card; invent no accepted documents."
      },
      "secondary_text": "Self/teacher review: Alex addressed; Saturday 15:00–16:00/Room3 confirmed; Maya £12Friday 14:00; Alex form/copy check; Noor key/Tuesday return; reported statement/question preserves unknown answer; printing optional. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Alex, according to Noor’s update, Saturday’s workshop is now15:00–16:00 in Room3 instead of14:00. You will fill in the form and check which ID copies are accepted. Maya will pay the £12 deposit before Friday 14:00. Noor said she could bring the key, and she asked whether the identification copy was accepted; the desk has not answered. Noor will collect the key once requirements are met, bring it and return itTuesday. Printing an invitation is optional.",
      "review_criteria": [
        "Alex addressed",
        "Saturday 15:00–16:00/Room3 confirmed",
        "Maya £12Friday 14:00",
        "Alex form/copy check",
        "Noor key/Tuesday return",
        "reported statement/question preserves unknown answer",
        "printing optional"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Pass on and verify the agreed plan",
      "prompt": "Brief a partner who missed the thread. Preserve the document dependency and ask them to repeat the new time and who checks the copy requirement.",
      "stimulus": {
        "text": "A possible collection is not a completed collection."
      },
      "secondary_text": "Self/teacher review: source/changedtime; deposit condition; document status unknown; understanding check. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. The recipient should not believe key collection is already complete or an ID copy approved.",
      "review_criteria": [
        "source/changedtime",
        "deposit condition",
        "document status unknown",
        "understanding check"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C22-L05 — Solving the Shortage Together

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L05",
  "chapter_id": "B1-C22",
  "position": 5,
  "kind": "lesson",
  "title": "Solving the Shortage Together",
  "learner_promise": "Agree on a workable allocation when a resource becomes unavailable",
  "micro_objective": "Agree on a workable allocation when a resource becomes unavailable",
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
    "ability": "Agree on a workable allocation when a resource becomes unavailable",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: A New Team Problem",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Adapt to a New Shortage",
      "subtitle": "Check the revised allocation rather than merely change a name.",
      "id": "B1-C22-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Initial helper allocation",
      "explanation": "Fictional event: reading14:00–15:00 and craft15:00–16:00; each needs two helpers. Maya, Alex and Jo all initially free14:00–16:00. Initial plan: Maya+Alex for reading, Alex+Jo for craft. One person can work both consecutive hours; no changeover gap needed. Room confirmed for both.",
      "note": "",
      "id": "B1-C22-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Respond when a helper leaves early",
      "situation": "Begin with the initial allocation. Maya reports Jo’s new15:00 departure during the exchange.",
      "goal": "Reallocate without double-booking or losing an activity.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Can the initial plan staff both sessions?",
          "audio": {
            "text": "Can the initial plan staff both sessions?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm original allocation",
            "required": true,
            "accepted": [
              "Yes Maya and Alex cover reading [and] Alex and Jo cover craft."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Yes, Maya and Alex cover reading, and Alex and Jo cover craft.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Jo now has to leave at three. Maya and Alex are still free until four.",
          "audio": {
            "text": "Jo now has to leave at three. Maya and Alex are still free until four.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "adapt to new shortage",
            "required": true,
            "accepted": [
              "Maya and Alex can cover craft from three to four [as well]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Maya and Alex can cover craft from three to four as well.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What trade-off should we acknowledge?",
          "audio": {
            "text": "What trade-off should we acknowledge?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "name actual tradeoff",
            "required": true,
            "accepted": [
              "Maya and Alex will work both hours [without a break]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Maya and Alex will work both hours without a break.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C22-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Make duties and times distinct",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "Maya and Alex cover reading first; Maya and Alex cover craft afterwards.",
        "audio": {
          "text": "Maya and Alex cover reading first; Maya and Alex cover craft afterwards.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "**MAYA AND ALEX** | cover **READING FIRST**; | **MAYA AND ALEX** | cover **CRAFT AFTERWARDS**."
      },
      "tip": "Keep the activity contrast and sequence clear; the repeated names matter after the change. Ask a listener to reconstruct the schedule.",
      "record": true,
      "accepted": [
        "Maya and Alex cover reading first; Maya and Alex cover craft afterwards."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C22-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Solve an unseen resource change",
      "prompt": "Partner supplies tasks, staffing/time requirements and a later loss of one resource. Negotiate a feasible allocation and name the trade-off.",
      "stimulus": {
        "text": "If the task cannot be staffed within the supplied rules, say so and ask to revise a requirement rather than invent staff."
      },
      "secondary_text": "Self/teacher review: actual requirements met; new constraint addressed; no simultaneous double-booking; agreement and drawback clear. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Write the final allocation so another person can check it.",
      "review_criteria": [
        "actual requirements met",
        "new constraint addressed",
        "no simultaneous double-booking",
        "agreement and drawback clear"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C22-L06 — A New Team Problem

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C22-L06",
  "chapter_id": "B1-C22",
  "position": 6,
  "kind": "checkpoint",
  "title": "A New Team Problem",
  "learner_promise": "Negotiate a solution to unfamiliar constraints and confirm responsibilities",
  "micro_objective": "Negotiate a solution to unfamiliar constraints and confirm responsibilities",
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
    "ability": "Negotiate a solution to unfamiliar constraints and confirm responsibilities",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Giving an Informative Talk",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "A New Team Problem",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C22-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which statement identifies a resource constraint?",
      "options": [
        {
          "text": "Two simultaneous tables need four helper places, but only three helpers are available.",
          "correct": true,
          "feedback": "It names required versus available resource."
        },
        {
          "text": "Everyone prefers a nice event.",
          "correct": false,
          "feedback": "That is a goal/preference, not the actual limit."
        },
        {
          "text": "A person may work in two places at once if we call it compromise.",
          "correct": false,
          "feedback": "That does not create a resource."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C22-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which fact prevents the original simultaneous plan?",
      "options": [
        {
          "text": "Only two authorised key holders are available, and each station needs one at the same time; three stations cannot all open.",
          "correct": true,
          "feedback": "The permission/number condition is decisive."
        },
        {
          "text": "Any visitor automatically has key-holder permission.",
          "correct": false,
          "feedback": "The briefing restricts it."
        },
        {
          "text": "Three stations need only one key holder total.",
          "correct": false,
          "feedback": "Each needs its own authorised holder while open."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new fictional event, three stations are planned for ten to eleven. Each station must have one authorised key holder present while open. Only two authorised key holders are available. Other volunteers cannot take that role. The event window runs until one, and stations may be scheduled at different times.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C22-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name responsibility",
      "prompt": "Complete: “Sam is responsible ___ the book desk.”",
      "accepted": [
        "for"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **for**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C22-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "A source asks whether an ID copy is accepted, but no reply exists. Which action note is accurate?",
      "options": [
        {
          "text": "Check acceptance before key collection; the question is not approval.",
          "correct": true,
          "feedback": "It keeps the unresolved condition."
        },
        {
          "text": "Mark every ID copy accepted because someone asked.",
          "correct": false,
          "feedback": "A reported question has no answer yet."
        },
        {
          "text": "Delete the condition because the deposit is affordable.",
          "correct": false,
          "feedback": "Cost and document requirements are separate."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C22-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C22-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C22-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different team shortage",
      "scenario_id": "B1-C22-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C22-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write an action list for a fresh agreement",
      "prompt": "Record persons, times, cost/document condition and uncertainty.",
      "stimulus": {
        "text": "Fictional Saturday event12:00–13:00 Room5 confirmed. Sam pays £10 deposit before Thursday 16:00; Lina fills form and checks accepted ID-copy type before key collection; Noor collects and returns keyMonday. Organiser asked “Is the copy accepted?” No answer. Paper invitation optional."
      },
      "secondary_text": "Self/teacher review: time/room; Samdepositdeadline; Lina form/copy check; Noorcollection/return dependency; question not approval; optional not forbidden. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Saturday’s event is12:00–13:00 in Room5, confirmed. Sam will pay the £10 deposit before Thursday 16:00. Lina will fill in the form and check which ID copies are accepted before key collection. The organiser asked whether the copy was accepted, but no answer is supplied. Noor will collect the key once the condition is met and return itMonday. Printing the invitation is optional.",
      "review_criteria": [
        "time/room",
        "Samdepositdeadline",
        "Lina form/copy check",
        "Noorcollection/return dependency",
        "question not approval",
        "optional not forbidden"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Solve a new team problem",
      "prompt": "Partner supplies a new goal, resource card and later restriction. Offer options, respond to a concern, agree a feasible plan and confirm responsibilities.",
      "stimulus": {
        "text": "An honest unresolved outcome is valid if the supplied requirements cannot all be met."
      },
      "secondary_text": "Self/teacher review: goal/constraints separated; real versus imagined resources; concern addressed; allocation feasible; actions and remaining questions clear. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Keep the final written action list as independent evidence.",
      "review_criteria": [
        "goal/constraints separated",
        "real versus imagined resources",
        "concern addressed",
        "allocation feasible",
        "actions and remaining questions clear"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C22-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C22-SC-01",
      "title": "A different team shortage",
      "situation": "Fictional event: welcome desk10:00–11:00, book desk11:00–12:00; two helpers each. Noor, Sam and Lina initially free10:00–12:00. Initial plan: Noor+Sam welcome, Sam+Lina books. All may work consecutive hours without a changeover gap. Room confirmed.",
      "learner_role": "A teammate solving the allocation with Maya.",
      "goal": "Explain the initial plan, adapt to newly revealed early departure, state trade-off and record responsibility.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What is our initial allocation?",
          "audio": {
            "text": "What is our initial allocation?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give initial allocation",
            "required": true,
            "accepted": [
              "Noor and Sam cover welcome [and] Sam and Lina cover books."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor and Sam cover welcome, and Sam and Lina cover books.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Lina now has to leave at eleven. Noor and Sam remain free until noon.",
          "audio": {
            "text": "Lina now has to leave at eleven. Noor and Sam remain free until noon.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "revise feasible allocation",
            "required": true,
            "accepted": [
              "Noor and Sam can cover books from eleven to twelve [too]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor and Sam can cover books from eleven to twelve too.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What is the trade-off?",
          "audio": {
            "text": "What is the trade-off?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state tradeoff",
            "required": true,
            "accepted": [
              "Noor and Sam will work both hours [without a break]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor and Sam will work both hours without a break.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Who will pass on the change?",
          "audio": {
            "text": "Who will pass on the change?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "offer concrete action",
            "required": true,
            "accepted": [
              "I’ll send the revised allocation to the team [and ask them to confirm]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’ll send the revised allocation to the team and ask them to confirm.**. Clear alternatives may also work; these patterns are limited.",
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
        "give initial allocation",
        "revise feasible allocation",
        "state tradeoff",
        "offer concrete action"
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
          "B1-C22-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C22-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C22-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C22-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C22-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C22-L06-S03"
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
            "critical_screen": "B1-C22-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "give initial allocation"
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
