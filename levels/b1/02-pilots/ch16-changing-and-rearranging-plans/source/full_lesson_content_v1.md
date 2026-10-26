# Changing and Rearranging Plans

Full authoring drafts; live validation pending.

## B1-C16-L01 — Explaining What Has Changed

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C16-L01",
  "chapter_id": "B1-C16",
  "position": 1,
  "kind": "lesson",
  "title": "Explaining What Has Changed",
  "learner_promise": "Identify the constraint in a voicemail and explain its effect on an arrangement",
  "micro_objective": "Identify the constraint in a voicemail and explain its effect on an arrangement",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "something has come up",
      "reschedule / move it to",
      "acknowledge impact, apologise, reason, repair"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Identify the constraint in a voicemail and explain its effect on an arrangement",
    "recap": [
      "something has come up",
      "reschedule / move it to",
      "acknowledge impact, apologise, reason, repair"
    ],
    "next_preview": "Next: Offering a Real Alternative",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Explain the Change and Its Effect",
      "subtitle": "Say which arrangement is affected and offer a useful repair.",
      "id": "B1-C16-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which part of the arrangement now conflicts?",
      "options": [
        {
          "text": "Friday’s 18:00 club meeting conflicts with the new work shift.",
          "correct": true,
          "feedback": "The original meeting is during work."
        },
        {
          "text": "Every evening is now impossible.",
          "correct": false,
          "feedback": "The caller offers other times."
        },
        {
          "text": "The meeting has already been confirmed for Sunday.",
          "correct": false,
          "feedback": "Sunday is an offer only."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "Hi, it’s Alex. Something has come up: my work shift has moved to Friday, six until eight. We are meeting for the sports club at six on Friday, so I need to reschedule. I’m sorry for changing it after you booked the room. I can check another room for Saturday at eleven or Sunday at four. Please tell me which could work.",
          "speaker": "narrator"
        }
      },
      "id": "B1-C16-L01-S02",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Make the change usable",
      "phrases": [
        {
          "text": "Something has come up.",
          "audio": {
            "text": "Something has come up.",
            "speaker": "narrator"
          }
        },
        {
          "text": "We are meeting at six, but I now have a work shift then.",
          "audio": {
            "text": "We are meeting at six, but I now have a work shift then.",
            "speaker": "narrator"
          }
        },
        {
          "text": "I’m sorry for changing the arrangement after you booked the room.",
          "audio": {
            "text": "I’m sorry for changing the arrangement after you booked the room.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Could we move it to Saturday at eleven?",
          "audio": {
            "text": "Could we move it to Saturday at eleven?",
            "speaker": "narrator"
          }
        },
        {
          "text": "I’ll check another room.",
          "audio": {
            "text": "I’ll check another room.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Something has come up means an unexpected matter has arisen; you can give an ordinary true reason, without inventing an emergency. Reschedule means arrange a different time. A present continuous arrangement, We are meeting, differs from a suggestion that has not been accepted. Acknowledge the other person’s effort and offer repair within your control.",
      "id": "B1-C16-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "An unsuitable first alternative",
      "instruction": "Retrieve reasoned refusal from C13.",
      "lines": [
        {
          "speaker": "maya",
          "text": "Saturday at eleven is not possible because I’m working until noon.",
          "audio": {
            "text": "Saturday at eleven is not possible because I’m working until noon.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I see. Would Sunday at four work?",
          "audio": {
            "text": "I see. Would Sunday at four work?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "That time could work, but the room is not confirmed.",
          "audio": {
            "text": "That time could work, but the room is not confirmed.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "I’ll ask about the room and message you. It is a possible plan for now.",
          "audio": {
            "text": "I’ll ask about the room and message you. It is a possible plan for now.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C16-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the change",
      "prompt": "Complete: “Could we ___ it to Sunday at four?”",
      "accepted": [
        "move"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **move**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C16-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new change to explain",
      "situation": "You arranged Tuesday 17:00 practice; new work shift16:00–18:00. Partner already printed materials. You can check a Wednesday 18:00 room, not yet booked.",
      "goal": "Acknowledge impact and offer a tentative repair.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Why do we need to change Tuesday?",
          "audio": {
            "text": "Why do we need to change Tuesday?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain actual clash",
            "required": true,
            "accepted": [
              "My work shift is from four to six so I can’t meet at five on Tuesday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **My work shift is from four to six, so I can’t meet at five on Tuesday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "I have already printed the materials.",
          "audio": {
            "text": "I have already printed the materials.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "acknowledge and offer repair",
            "required": true,
            "accepted": [
              "I’m sorry for changing the plan after you printed the materials I’ll check a room for Wednesday at six."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’m sorry for changing the plan after you printed the materials. I’ll check a room for Wednesday at six.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Could we keep Tuesday at five instead?",
          "audio": {
            "text": "Could we keep Tuesday at five instead?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "reject the conflicting alternative",
            "required": true,
            "accepted": [
              "That is not possible because I’m working then [could we try Wednesday at six if a room is available]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **That is not possible because I’m working then. Could we try Wednesday at six if a room is available?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C16-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Leave a different practice voicemail",
      "prompt": "Explain the problem, reject an unsuitable replacement time with a reason, and suggest the workable option.",
      "stimulus": {
        "text": "Fictional presentation: Saturday11:00 room projector still not working; replacement arrives Monday. Partner cannot attend Monday18:00 but both free Tuesday18:00. Tuesday room not checked. Start I’m calling about and ask to check/confirm the room."
      },
      "secondary_text": "Self/teacher review: faulty equipment/current status precise; Monday alternative rejected for actual clash; Tuesday offered conditionally; phone purpose and useful next action. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’m calling about our presentation. The projector is still not working, and its replacement arrives Monday. Monday at six does not work for you, so could we try Tuesday at six? I’ll check the room before confirming.",
      "review_criteria": [
        "faulty equipment/current status precise",
        "Monday alternative rejected for actual clash",
        "Tuesday offered conditionally",
        "phone purpose and useful next action"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L01-S07",
      "cta": "Continue",
      "critical": false,
      "scored": false,
      "support_level": "S0"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a change message",
      "prompt": "Write a brief message explaining the original voicemail’s clash, acknowledging the booking and proposing a next step.",
      "stimulus": {
        "text": "Neither alternative is confirmed yet."
      },
      "secondary_text": "Self/teacher review: Friday 18:00/work18:00–20:00 accurate; acknowledgement/apology; repair offered; no false confirmation. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Something has come up: my shift is now Friday 18:00–20:00, so I can’t make our18:00 meeting. I’m sorry after you booked the room. Could Saturday 11:00 or Sunday 16:00 work? I’ll check another room once we choose a possible time.",
      "review_criteria": [
        "Friday 18:00/work18:00–20:00 accurate",
        "acknowledgement/apology",
        "repair offered",
        "no false confirmation"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C16-L02 — Offering a Real Alternative

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C16-L02",
  "chapter_id": "B1-C16",
  "position": 2,
  "kind": "lesson",
  "title": "Offering a Real Alternative",
  "learner_promise": "Compare alternatives and express a preference without closing discussion",
  "micro_objective": "Compare alternatives and express a preference without closing discussion",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "would rather + base",
      "prefer + noun/-ing",
      "might: possible, not confirmed",
      "available instead"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Compare alternatives and express a preference without closing discussion",
    "recap": [
      "would rather + base",
      "prefer + noun/-ing",
      "might: possible, not confirmed",
      "available instead"
    ],
    "next_preview": "Next: Confirming the Revised Plan",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "A Preference Is Not a Commitment",
      "subtitle": "Offer alternatives that both people can actually attend.",
      "id": "B1-C16-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Availability card",
      "explanation": "Saturday: Alex free10:00–12:00, Maya working until12:00. Sunday: both free16:00–18:00. Alex prefers morning; Maya prefers after lunch. Room B might be available Sunday 16:00, but staff have not confirmed it.",
      "note": "",
      "id": "B1-C16-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "stimulus": {
        "table": {
          "caption": "Fictional shared calendar",
          "headers": [
            "Option",
            "Alex",
            "Maya",
            "Room B"
          ],
          "rows": [
            [
              "Saturday11:00",
              "Free",
              "Working until12:00",
              "Not checked"
            ],
            [
              "Sunday16:00",
              "Free",
              "Free",
              "Possible; not confirmed"
            ]
          ]
        }
      }
    },
    {
      "type": "comparison",
      "title": "Different forms and certainty",
      "items": [
        {
          "label": "Preference",
          "text": "I’d rather meet in the morning. I prefer meeting after lunch.",
          "audio": {
            "text": "I’d rather meet in the morning. I prefer meeting after lunch.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Noun preference",
          "text": "I prefer Sunday.",
          "audio": {
            "text": "I prefer Sunday.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Possibility",
          "text": "Room B might be available on Sunday.",
          "audio": {
            "text": "Room B might be available on Sunday.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Conditional next step",
          "text": "If the room is available, I’ll confirm the meeting.",
          "audio": {
            "text": "If the room is available, I’ll confirm the meeting.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Available instead",
          "text": "Are you available on Sunday instead? Ask about the alternative slot, not an unspecified change.",
          "audio": {
            "text": "Are you available on Sunday instead?",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Would rather takes a base verb in this same-subject pattern: would rather meet, not would rather to meet. Prefer can take a noun or -ing. Might marks possibility, not a booking. A preference can be negotiated; a stated work clash is an actual availability constraint.",
      "id": "B1-C16-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which alternative fits both calendars?",
      "options": [
        {
          "text": "Sunday 16:00, with the room still to be checked.",
          "correct": true,
          "feedback": "Both are free; room availability remains tentative."
        },
        {
          "text": "Saturday 11:00 because Alex prefers morning.",
          "correct": false,
          "feedback": "Maya is working then."
        },
        {
          "text": "Sunday is confirmed solely because the room might be free.",
          "correct": false,
          "feedback": "Might is not confirmation."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C16-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use a base verb",
      "prompt": "Complete: “I’d rather ___ (meet) after lunch.”",
      "accepted": [
        "meet"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **meet**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C16-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep a possible status",
      "prompt": "Complete with a possibility word: “The room ___ be available; we haven’t checked.”",
      "accepted": [
        "might",
        "may",
        "could"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **might**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C16-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Keep the preference polite and clear",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "I’d rather meet on Sunday, but I can consider another time.",
        "audio": {
          "text": "I’d rather meet on Sunday, but I can consider another time.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "I’d rather **MEET ON SUNDAY** | but I can consider **ANOTHER TIME**."
      },
      "tip": "Link rather meet smoothly while keeping Sunday clear. Intonation can suggest flexibility; review the recording instead of trusting text matching.",
      "record": true,
      "accepted": [
        "I’d rather meet on Sunday, but I can consider another time."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C16-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different pair of calendars",
      "situation": "Thursday: both free18:00–19:00. Friday: Alex working18:00–20:00, Maya free. You prefer Friday but Thursday works. Room not checked.",
      "goal": "State preference, accept the feasible alternative and preserve uncertainty.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Which day would you prefer?",
          "audio": {
            "text": "Which day would you prefer?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state flexible preference",
            "required": true,
            "accepted": [
              "I’d rather meet on Friday but Thursday works [too].",
              "I prefer Friday but Thursday works [too]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’d rather meet on Friday, but Thursday works too.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Alex works on Friday. Can we try Thursday?",
          "audio": {
            "text": "Alex works on Friday. Can we try Thursday?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "accept with condition",
            "required": true,
            "accepted": [
              "Yes if the room is available we can meet on Thursday at six."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Yes, if the room is available, we can meet on Thursday at six.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C16-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Compare without overconfirming",
      "prompt": "Write a two-option suggestion using the first calendar.",
      "stimulus": {
        "text": "Sunday fits both; Room B has not been checked."
      },
      "secondary_text": "Self/teacher review: preference versus clash distinct; would rather form accurate; might not treated as confirmed; useful next action. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "I’d rather meet in the morning, but Saturday 11:00 conflicts with Maya’s work. Sunday 16:00 fits both calendars. Room B might be free, so I’ll check before confirming.",
      "review_criteria": [
        "preference versus clash distinct",
        "would rather form accurate",
        "might not treated as confirmed",
        "useful next action"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L02-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C16-L03 — Confirming the Revised Plan

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C16-L03",
  "chapter_id": "B1-C16",
  "position": 3,
  "kind": "lesson",
  "title": "Confirming the Revised Plan",
  "learner_promise": "Write a confirmation that resolves time, place and outstanding action",
  "micro_objective": "Write a confirmation that resolves time, place and outstanding action",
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
    "ability": "Write a confirmation that resolves time, place and outstanding action",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Finding a Time That Works",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Confirm Only What Has Been Agreed",
      "subtitle": "Make time, place and responsibility clear to the right people.",
      "id": "B1-C16-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Group thread and attached calendar",
      "explanation": "Alex: Sunday 16:00 works for me. Maya: It works for me too, if Room B is available. Attached room calendar: Sunday, Room B occupied15:00–16:00; available16:00–17:00; booked for Alex16:00–17:00 after staff confirmation. Staff update: booking confirmed. Maya, replying to Alex: Great. Can you send the revised invitation? Alex: Yes. I’ll bring the printed materials. Maya will message members. The earlier Friday booking should be cancelled by Alex.",
      "note": "",
      "id": "B1-C16-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "stimulus": {
        "table": {
          "caption": "Attached room calendar and staff update",
          "headers": [
            "Day",
            "Time",
            "Room",
            "Latest status"
          ],
          "rows": [
            [
              "Sunday",
              "15:00–16:00",
              "B",
              "Occupied by another booking"
            ],
            [
              "Sunday",
              "16:00–17:00",
              "B",
              "Staff-confirmed booking for Alex"
            ],
            [
              "Friday",
              "18:00",
              "Earlier room",
              "Old booking: Alex must cancel"
            ]
          ]
        }
      }
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail is now confirmed rather than only possible?",
      "options": [
        {
          "text": "Sunday 16:00–17:00 in Room B, after the staff update.",
          "correct": true,
          "feedback": "The later update confirms the booking."
        },
        {
          "text": "Friday 18:00 remains the active meeting.",
          "correct": false,
          "feedback": "The thread replaces it."
        },
        {
          "text": "Maya will cancel the old booking.",
          "correct": false,
          "feedback": "The thread assigns that action to Alex."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C16-L03-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A revised invitation",
      "explanation": "Hello everyone, I’m sorry for the change. We are now meeting on Sunday 16:00–17:00 in Room B, replacing Friday 18:00. The room booking is confirmed. I’ll bring the materials and cancel the old booking; Maya will message the members. Please reply if the new time causes a problem. Alex",
      "note": "",
      "id": "B1-C16-L03-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Confirm a workable time",
      "prompt": "Complete: “Sunday at four ___ for me.”",
      "accepted": [
        "works"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **works**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C16-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Reply to the right contributor",
      "prompt": "Reply to Maya in the thread, referring to the attached calendar and confirming the practical actions.",
      "stimulus": {
        "text": "Use the staff-confirmed Sunday booking, not the earlier tentative message."
      },
      "secondary_text": "Self/teacher review: Maya addressed; Sunday 16:00–17:00/RoomB correct; old Friday replaced; Alex/Maya actions distinct. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Maya, the staff update confirms Room B for Sunday 16:00–17:00, as shown on the calendar. I’ll send the revised invitation, bring the materials and cancel Friday’s booking. Thanks for messaging the members.",
      "review_criteria": [
        "Maya addressed",
        "Sunday 16:00–17:00/RoomB correct",
        "old Friday replaced",
        "Alex/Maya actions distinct"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a different revised invitation",
      "prompt": "Use this new thread to write a clear invitation with apology and next actions.",
      "stimulus": {
        "text": "Lina: Tuesday 18:00 no longer works. Sam: Wednesday 17:30–18:30 works. Staff attached calendar confirms Room4 Wednesday 17:30–18:30. You booked the old slot and will cancel it; Sam brings the key."
      },
      "secondary_text": "Self/teacher review: revised time/place complete; superseded plan named; appropriate apology; cancel/key responsibility accurate. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Hello everyone, I’m sorry for changing the plan. We are now meeting Wednesday 17:30–18:30 in Room4 instead of Tuesday 18:00. Staff have confirmed the room. I’ll cancel the old slot, and Sam will bring the key. Please let us know if the change causes a problem.",
      "review_criteria": [
        "revised time/place complete",
        "superseded plan named",
        "appropriate apology",
        "cancel/key responsibility accurate"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C16-L04 — Finding a Time That Works

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C16-L04",
  "chapter_id": "B1-C16",
  "position": 4,
  "kind": "lesson",
  "title": "Finding a Time That Works",
  "learner_promise": "Manage two conflicting preferences and close with a clear agreement",
  "micro_objective": "Manage two conflicting preferences and close with a clear agreement",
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
    "ability": "Manage two conflicting preferences and close with a clear agreement",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Rearranging a Different Event",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Find the Shared Option",
      "subtitle": "Keep a preference, a hard constraint and a practical task separate.",
      "id": "B1-C16-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "New joint-planning card",
      "explanation": "Maya prefers Saturday morning but works until11:00. Alex prefers Saturday afternoon but must leave at 15:00. Room available12:00–14:00; both can attend then. Materials must be collected before the meeting; Alex can collect them at 11:30. No participant is free Sunday.",
      "note": "",
      "id": "B1-C16-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which proposal respects both people’s actual constraints?",
      "options": [
        {
          "text": "Saturday 12:00–14:00, with Alex collecting materials at 11:30.",
          "correct": true,
          "feedback": "It fits work, departure, room and collection."
        },
        {
          "text": "Saturday 10:00 because Maya prefers morning.",
          "correct": false,
          "feedback": "Maya is working then."
        },
        {
          "text": "Sunday because neither initial preference wins.",
          "correct": false,
          "feedback": "Neither is free Sunday."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C16-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Negotiate and close",
      "situation": "Begin by hearing the morning preference, then use the new availability card.",
      "goal": "Acknowledge both preferences and confirm a feasible agreement and task.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I’d rather meet in the morning.",
          "audio": {
            "text": "I’d rather meet in the morning.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "acknowledge constraint",
            "required": true,
            "accepted": [
              "I see your point but you work until eleven."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I see your point, but you work until eleven.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Alex prefers afternoon but must leave at three. The room is free from twelve to two.",
          "audio": {
            "text": "Alex prefers afternoon but must leave at three. The room is free from twelve to two.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "propose shared option",
            "required": true,
            "accepted": [
              "Could we meet from twelve to two on Saturday?",
              "We can meet from twelve to two on Saturday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could we meet from twelve to two on Saturday?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "That works. Who can collect the materials?",
          "audio": {
            "text": "That works. Who can collect the materials?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "confirm offered responsibility",
            "required": true,
            "accepted": [
              "Alex can collect the materials at eleven thirty [before the meeting]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Alex can collect the materials at eleven thirty before the meeting.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C16-L04-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Handle an unseen clash",
      "prompt": "Partner supplies two calendars and conflicting preferences. Offer a workable time, respond to a new restriction and assign one practical action.",
      "stimulus": {
        "text": "If no shared option exists, say so and request another date instead of inventing availability."
      },
      "secondary_text": "Self/teacher review: both actual calendars respected; preference negotiated; new restriction handled; time/place/action recorded. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Each partner writes the same final agreement, or the same unresolved question.",
      "review_criteria": [
        "both actual calendars respected",
        "preference negotiated",
        "new restriction handled",
        "time/place/action recorded"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C16-L05 — Rearranging a Different Event

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C16-L05",
  "chapter_id": "B1-C16",
  "position": 5,
  "kind": "checkpoint",
  "title": "Rearranging a Different Event",
  "learner_promise": "Respond to a new scheduling obstacle and confirm a feasible revised plan",
  "micro_objective": "Respond to a new scheduling obstacle and confirm a feasible revised plan",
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
    "ability": "Respond to a new scheduling obstacle and confirm a feasible revised plan",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Comparing Customs Respectfully",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Rearranging a Different Event",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C16-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence is a preference rather than confirmed booking?",
      "options": [
        {
          "text": "I’d rather meet on Friday.",
          "correct": true,
          "feedback": "It states what the speaker prefers."
        },
        {
          "text": "Staff have confirmed Room5 for Friday 18:00.",
          "correct": false,
          "feedback": "That reports confirmation."
        },
        {
          "text": "The meeting is booked for Friday 18:00.",
          "correct": false,
          "feedback": "That states a booking."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C16-L05-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which revised time fits both people and the room?",
      "options": [
        {
          "text": "Saturday 14:00–15:00.",
          "correct": true,
          "feedback": "Both are available and the room is free."
        },
        {
          "text": "Saturday 10:00–11:00.",
          "correct": false,
          "feedback": "Nora works until noon."
        },
        {
          "text": "Sunday 15:00–16:00.",
          "correct": false,
          "feedback": "The room is occupied then."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new club plan, Nora works on Saturday until noon. Sami must leave on Saturday at four. Both are free on Sunday afternoon, but the only room is occupied then. On Saturday the room is free from two to three. That is the available one-hour slot for both people.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C16-L05-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Prefer a base verb after rather",
      "prompt": "Complete: “We’d rather ___ (meet) on Saturday.”",
      "accepted": [
        "meet"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **meet**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C16-L05-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Room availability has not been checked. Which confirmation is honest?",
      "options": [
        {
          "text": "Saturday 14:00 works for us; I’ll check the room before confirming the booking.",
          "correct": true,
          "feedback": "The wording separates agreement on time from booking."
        },
        {
          "text": "The room must be booked because we prefer it.",
          "correct": false,
          "feedback": "Preference does not establish a booking."
        },
        {
          "text": "Nobody needs to know the new time.",
          "correct": false,
          "feedback": "The change needs clear communication."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C16-L05-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C16-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C16-L05-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different event clash",
      "scenario_id": "B1-C16-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C16-L05-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Confirm a fresh arrangement",
      "prompt": "Write a revised invitation and name the outstanding action.",
      "stimulus": {
        "text": "Old Monday 18:00 replaced by Tuesday 17:00–18:00; both people agree; Room7 confirmed by staff; you cancel Monday, Lina brings materials; apologise for change."
      },
      "secondary_text": "Self/teacher review: old/new time clear; Room7 confirmed; cancel/material responsibility correct; appropriate apology. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Sorry for the change. We are now meeting Tuesday 17:00–18:00 in Room7 instead of Monday 18:00. Staff have confirmed the room. I’ll cancel Monday’s booking; Lina will bring the materials. Please reply if this causes a problem.",
      "review_criteria": [
        "old/new time clear",
        "Room7 confirmed",
        "cancel/material responsibility correct",
        "appropriate apology"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L05-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Rearrange without a script",
      "prompt": "Partner supplies a new event, calendars and later restriction. Explain the change, negotiate, and confirm what is agreed versus pending.",
      "stimulus": {
        "text": "Use only supplied availability."
      },
      "secondary_text": "Self/teacher review: impact acknowledged; new restriction respected; feasible shared option or honest unresolved status; time/place/actions clear. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Keep the final confirmation as a separate writing artifact.",
      "review_criteria": [
        "impact acknowledged",
        "new restriction respected",
        "feasible shared option or honest unresolved status",
        "time/place/actions clear"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C16-L05-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C16-SC-01",
      "title": "A different event clash",
      "situation": "You arranged Thursday 17:00 practice; your new shift is16:00–18:00 Thursday. You and Maya are free Friday 18:00–19:00. Saturday 10:00–11:00 initially appears possible. Neither room checked. You can check a Friday room; Maya can bring the key.",
      "learner_role": "The person requesting a change.",
      "goal": "Explain/apologise, respond to a newly revealed Saturday clash, and keep booking tentative.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Why do we need to change Thursday?",
          "audio": {
            "text": "Why do we need to change Thursday?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain clash and acknowledge impact",
            "required": true,
            "accepted": [
              "I’m sorry my shift is from four to six on Thursday so I can’t meet at five."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **I’m sorry, my shift is from four to six on Thursday, so I can’t meet at five.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "I’ve just learned I have to work on Saturday morning. Friday evening is still free.",
          "audio": {
            "text": "I’ve just learned I have to work on Saturday morning. Friday evening is still free.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "offer feasible alternative",
            "required": true,
            "accepted": [
              "Could we move it to Friday from six to seven?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could we move it to Friday from six to seven?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "That time works. Is a room booked?",
          "audio": {
            "text": "That time works. Is a room booked?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve pending status and task",
            "required": true,
            "accepted": [
              "Not yet I’ll check the room [and confirm] [you can bring the key]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Not yet. I’ll check the room and confirm. You can bring the key.**. Clear alternatives may also work; these patterns are limited.",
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
        "explain clash and acknowledge impact",
        "offer feasible alternative",
        "preserve pending status and task"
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
          "B1-C16-L05-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C16-L05-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C16-L05-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C16-L05-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C16-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C16-L05-S03"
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
            "critical_screen": "B1-C16-L05-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "explain clash and acknowledge impact"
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
