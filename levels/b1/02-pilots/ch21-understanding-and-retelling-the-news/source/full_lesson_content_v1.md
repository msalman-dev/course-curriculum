# B1-C21 — full lesson content

Full authoring drafts; live validation pending.

## B1-C21-L01 — Separating the Facts from the Claim

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L01",
  "chapter_id": "B1-C21",
  "position": 1,
  "kind": "lesson",
  "title": "Separating the Facts from the Claim",
  "learner_promise": "Identify confirmed details and uncertainty in a clear local report",
  "micro_objective": "Identify confirmed details and uncertainty in a clear local report",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "headline / source / witness / confirmed / report / apparently",
      "confirmed detail versus attributed unconfirmed claim"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Identify confirmed details and uncertainty in a clear local report",
    "recap": [
      "headline / source / witness / confirmed / report / apparently",
      "confirmed detail versus attributed unconfirmed claim"
    ],
    "next_preview": "Next: Reporting What Someone Said",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Read Beyond the Headline",
      "subtitle": "Keep a reported possibility separate from a confirmed event.",
      "id": "B1-C21-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two fictional local reports",
      "explanation": "Report A — centre notice, Tuesday 12:00. Headline: “Courtyard reading room closes for one afternoon.” Staff confirm the room is closedTuesday 13:00–17:00 for a floor check. The library room remains open. Report B — interviewTuesday 12:15. Witness Jo says she saw staff carry a folded table out at 11:30. She thinks a new floor might be installed next week, but the centre has not confirmed that. These are invented reports, not current news.",
      "note": "",
      "id": "B1-C21-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Name the evidence level",
      "phrases": [
        {
          "text": "The source is the centre notice.",
          "audio": {
            "text": "The source is the centre notice.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The afternoon closure is confirmed.",
          "audio": {
            "text": "The afternoon closure is confirmed.",
            "speaker": "narrator"
          }
        },
        {
          "text": "A witness describes what she saw.",
          "audio": {
            "text": "A witness describes what she saw.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Apparently, a new floor might be installed, but that is not confirmed.",
          "audio": {
            "text": "Apparently, a new floor might be installed, but that is not confirmed.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The report does not give a reopening change beyond this afternoon.",
          "audio": {
            "text": "The report does not give a reopening change beyond this afternoon.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "A headline summarises a story and may omit limits. A source supplies the information; a witness describes an observation, which does not automatically prove an inferred cause. Confirmed means established by the stated source in this exercise. Apparently signals information presented as seeming true or reported; it does not mean proven or necessarily false.",
      "id": "B1-C21-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which detail is confirmed by the centre?",
      "options": [
        {
          "text": "The courtyard room closesTuesday 13:00–17:00; the library room remains open.",
          "correct": true,
          "feedback": "The centre notice states both facts."
        },
        {
          "text": "A new floor will definitely be installed next week.",
          "correct": false,
          "feedback": "That is the witness’s unconfirmed idea."
        },
        {
          "text": "The whole centre is closed permanently.",
          "correct": false,
          "feedback": "The scope is one room for one afternoon."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L01-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Name the source",
      "prompt": "Complete: “According ___ the centre notice, the library room remains open.”",
      "accepted": [
        "to"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **to**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new attributed claim",
      "situation": "Fictional notice: garden gate closedFriday 09:00–12:00; side entrance open. Witness thinks the gate may be replaced next month; no confirmation.",
      "goal": "Separate a confirmed fact from an uncertain idea.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What is definitely in the notice?",
          "audio": {
            "text": "What is definitely in the notice?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay confirmed scope",
            "required": true,
            "accepted": [
              "The garden gate is closed on Friday from nine to twelve [and the side entrance is open]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The garden gate is closed on Friday from nine to twelve, and the side entrance is open.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Is replacement next month confirmed?",
          "audio": {
            "text": "Is replacement next month confirmed?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve uncertainty",
            "required": true,
            "accepted": [
              "No a witness thinks it may happen but it is not confirmed."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, a witness thinks it may happen, but it is not confirmed.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C21-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write an evidence note",
      "prompt": "List a source-confirmed fact, a witness observation and an unconfirmed inference from the two original reports.",
      "stimulus": {
        "text": "Do not replace the observation of a table with proof of a new floor."
      },
      "secondary_text": "Self/teacher review: source/closure scope; table observation distinct; next-week floor claim unconfirmed. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The centre confirms the courtyard room closureTuesday 13:00–17:00 while the library room stays open. Jo says she saw staff move a folded table at 11:30. Her suggestion that a new floor might be installed next week remains unconfirmed.",
      "review_criteria": [
        "source/closure scope",
        "table observation distinct",
        "next-week floor claim unconfirmed"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L02 — Reporting What Someone Said

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L02",
  "chapter_id": "B1-C21",
  "position": 2,
  "kind": "lesson",
  "title": "Reporting What Someone Said",
  "learner_promise": "Report a simple statement while preserving speaker, time and place",
  "micro_objective": "Report a simple statement while preserving speaker, time and place",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "said / told + recipient",
      "bounded present→past reporting",
      "speaker/time/place reference"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Report a simple statement while preserving speaker, time and place",
    "recap": [
      "said / told + recipient",
      "bounded present→past reporting",
      "speaker/time/place reference"
    ],
    "next_preview": "Next: Reporting a Question without Answering It",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Report the Speaker and the Reference",
      "subtitle": "Keep the speaker, time and place clear in a statement report.",
      "id": "B1-C21-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A fixed reporting situation",
      "explanation": "On Monday at the community hall, Sana said to Alex: “I am here today. I have the room key. I can open Room4.” Alex reports this on Tuesday from the library. In the following focused practice, use a past reporting frame and name Monday/the hall so here/today cannot refer to Tuesday’s library conversation.",
      "note": "",
      "id": "B1-C21-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Part1: report statements",
      "items": [
        {
          "label": "Said + statement",
          "text": "Sana said that she was at the community hall on Monday.",
          "audio": {
            "text": "Sana said that she was at the community hall on Monday.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Told + recipient",
          "text": "Sana told Alex that she had the room key.",
          "audio": {
            "text": "Sana told Alex that she had the room key.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Can → could in this past report",
          "text": "Sana said that she could open Room4.",
          "audio": {
            "text": "Sana said that she could open Room4.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Reference changes",
          "text": "I → she for Sana; here → the hall; today → Monday in this reporting situation.",
          "audio": {
            "text": "I → she for Sana; here → the hall; today → Monday in this reporting situation.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Said can introduce the statement without a recipient; told normally needs one here: told Alex/told me, not told that. In these past-focused examples am becomes was, have becomes had, can becomes could. Had the key means possession, not past perfect. That can be omitted in these statements. Backshift is not automatic in every context: a report of a still-current fact can keep present tense when the context makes that meaning clear. Do not invent changes when the time/place has not changed.",
      "id": "B1-C21-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which report preserves speaker, place and day?",
      "options": [
        {
          "text": "Sana said she was at the community hall on Monday.",
          "correct": true,
          "feedback": "The fixed context resolves she, place and day."
        },
        {
          "text": "Alex said he was at the library on Monday.",
          "correct": false,
          "feedback": "That changes speaker and place."
        },
        {
          "text": "Sana told that she was here today.",
          "correct": false,
          "feedback": "Told lacks a recipient and here/today now refer unclearly to Tuesday at the library."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Use told with a recipient",
      "prompt": "Complete: “Sana ___ Alex that she had the room key.”",
      "accepted": [
        "told"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **told**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Report the past-focused statement",
      "prompt": "In this fixed reporting exercise, complete: “Sana said she ___ at the hall on Monday.”",
      "accepted": [
        "was"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **was**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Practise a different statement report",
      "situation": "On Wednesday at the centre, Omar says to Lina “I am at the desk today.” Lina reports on Thursday from home, using the past-focused frame.",
      "goal": "Keep Omar, Wednesday and the centre desk.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What did Omar say?",
          "audio": {
            "text": "What did Omar say?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "report fixed reference",
            "required": true,
            "accepted": [
              "Omar said [that] he was at the centre desk on Wednesday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Omar said that he was at the centre desk on Wednesday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C21-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Report a fresh statement",
      "prompt": "Use a past-focused report from a different day and place.",
      "stimulus": {
        "text": "On Wednesday at the hall, Omar tells Lina “I am at this hall today. I can bring the folder.” Lina reportsThursday from home."
      },
      "secondary_text": "Self/teacher review: Omar/Lina correct; Wednesday/hall resolved; told has recipient; could in requested past frame. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Omar told Lina that he was at the hall on Wednesday and could bring the folder.",
      "review_criteria": [
        "Omar/Lina correct",
        "Wednesday/hall resolved",
        "told has recipient",
        "could in requested past frame"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L07 — Reporting a Question without Answering It

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L07",
  "chapter_id": "B1-C21",
  "position": 3,
  "kind": "lesson",
  "title": "Reporting a Question without Answering It",
  "learner_promise": "Report a short wh- or yes-no question with statement order while keeping its answer unknown",
  "micro_objective": "Report a short wh- or yes-no question with statement order while keeping its answer unknown",
  "estimated_minutes": 20,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "reported wh-/yes-no questions",
      "asked + wh-word/if/whether + statement order"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Report a short wh- or yes-no question with statement order while keeping its answer unknown",
    "recap": [
      "reported wh-/yes-no questions",
      "asked + wh-word/if/whether + statement order"
    ],
    "next_preview": "Next: Combining Two Clear Accounts",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Report the Question, Not an Invented Answer",
      "subtitle": "Carry forward what was asked while keeping an unknown answer unknown.",
      "id": "B1-C21-L07-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Part2: report questions",
      "explanation": "On Monday at the hall, Sana asked Alex: “Where is the key?” and “Is Room4 open?” On Tuesday Alex can report: Sana asked where the key was. Sana asked if Room4 was open. The report tells what Sana asked; it does not itself answer the question or confirm that Room4 was open.",
      "note": "",
      "id": "B1-C21-L07-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Question reports use statement order",
      "items": [
        {
          "label": "Wh-question",
          "text": "Where is the key? → She asked where the key was.",
          "audio": {
            "text": "Where is the key? → She asked where the key was.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Yes/no question",
          "text": "Is Room4 open? → She asked if/whether Room4 was open.",
          "audio": {
            "text": "Is Room4 open? → She asked if/whether Room4 was open.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Do-question",
          "text": "Do you need a copy? → She asked if I needed a copy.",
          "audio": {
            "text": "Do you need a copy? → She asked if I needed a copy.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Use asked + wh-word or if/whether, then subject before verb. Do not retain do/does question order in these reports. If/whether here introduces a yes/no question; it is not an imagined condition and does not require would. This lesson does not teach advanced reporting verbs or require past→past-perfect backshift; that system is later work.",
      "id": "B1-C21-L07-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which report asks no new question and keeps statement order?",
      "options": [
        {
          "text": "She asked where the key was.",
          "correct": true,
          "feedback": "Subject the key comes before was."
        },
        {
          "text": "She asked where was the key.",
          "correct": false,
          "feedback": "That retains direct-question inversion."
        },
        {
          "text": "She said the key was certainly found.",
          "correct": false,
          "feedback": "A reported question does not supply an answer."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L07-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Report the wh-question",
      "prompt": "Using the past frame, rewrite: “She asked: Where is the key?”",
      "accepted": [
        "She asked where the key was."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **She asked where the key was.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L07-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Introduce a reported yes/no question",
      "prompt": "Complete: “She asked ___ Room4 was open.”",
      "accepted": [
        "if",
        "whether"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **whether**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L07-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Report without do-inversion",
      "prompt": "Rewrite in the past frame: “She asked me: Do you need a copy?”",
      "accepted": [
        "She asked me if I needed a copy.",
        "She asked me whether I needed a copy."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **She asked me whether I needed a copy.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C21-L07-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Separate attribution from the important fact",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "Sana told Alex that the room was open on Monday.",
        "audio": {
          "text": "Sana told Alex that the room was open on Monday.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "**SANA TOLD ALEX** | that the room was open **ON MONDAY**."
      },
      "tip": "Chunk the source and the time so they are not lost in a long sentence. A text match cannot judge whether the listener heard them.",
      "record": true,
      "accepted": [
        "Sana told Alex that the room was open on Monday."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C21-L07-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Report a new statement and question",
      "prompt": "Write a short past-focused report from the fixed context.",
      "stimulus": {
        "text": "On Friday at the hall, Noor says to Sam “I am at this hall today. I can bring the list.” Noor asks “Is the office open?” Sam reports on Saturday from home. The office’s actual status is not supplied."
      },
      "secondary_text": "Self/teacher review: Noor/Sam reference preserved; Friday/hall explicit; can→could in requested frame; reported question uses if/whether and statement order; question not called an answer. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Noor told Sam that she was at the hall on Friday and could bring the list. She asked whether the office was open. The source does not give the answer.",
      "review_criteria": [
        "Noor/Sam reference preserved",
        "Friday/hall explicit",
        "can→could in requested frame",
        "reported question uses if/whether and statement order",
        "question not called an answer"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L07-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L03 — Combining Two Clear Accounts

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L03",
  "chapter_id": "B1-C21",
  "position": 4,
  "kind": "lesson",
  "title": "Combining Two Clear Accounts",
  "learner_promise": "Retell compatible information and flag a detail that is not confirmed",
  "micro_objective": "Retell compatible information and flag a detail that is not confirmed",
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
    "ability": "Retell compatible information and flag a detail that is not confirmed",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Writing a Neutral News Summary",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Combine What the Sources Actually Support",
      "subtitle": "Retell the impact, retain uncertainty and check understanding.",
      "id": "B1-C21-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Two new compatible sources",
      "explanation": "Fictional centre notice Wednesday 10:00: the folder store was damaged by a leak on Tuesday. Staff closed it; indoor tray open for collection. Coordinator Lina’s Wednesday 10:15 voice note: “Clean folders are collected at the indoor tray. The outdoor store may reopen Friday, but that is not confirmed. Please use the indoor tray until an update.”",
      "note": "",
      "id": "B1-C21-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which combined account preserves both sources?",
      "options": [
        {
          "text": "Outdoor store damaged/closed; indoor collection continues; Friday reopening remains unconfirmed.",
          "correct": true,
          "feedback": "The sources agree on current action and uncertainty."
        },
        {
          "text": "All collection has stopped until Friday.",
          "correct": false,
          "feedback": "The indoor tray is open."
        },
        {
          "text": "Friday reopening is guaranteed.",
          "correct": false,
          "feedback": "Lina explicitly says it is not confirmed."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L03-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Brief a recipient from both sources",
      "situation": "Use the two centre sources.",
      "goal": "Explain the past impact and current process, retain uncertainty and check the action.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What happened and what do we do now?",
          "audio": {
            "text": "What happened and what do we do now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "combine impact and current process",
            "required": true,
            "accepted": [
              "The store was damaged on Tuesday [and closed] clean folders are collected at the indoor tray.",
              "The store was damaged on Tuesday so use the indoor tray for clean-folder collection."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The store was damaged on Tuesday, so use the indoor tray for clean-folder collection.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "So we should definitely return outdoors on Friday?",
          "audio": {
            "text": "So we should definitely return outdoors on Friday?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "correct certainty",
            "required": true,
            "accepted": [
              "No Friday reopening is not confirmed [according to Lina]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, Friday reopening is not confirmed according to Lina.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "I want to make sure I understood.",
          "audio": {
            "text": "I want to make sure I understood.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "check recipient action",
            "required": true,
            "accepted": [
              "Can you tell me which tray you will use until the next update?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Can you tell me which tray you will use until the next update?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C21-L03-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write the combined update",
      "prompt": "Write a neutral note using both original sources, then add an understanding-check question.",
      "stimulus": {
        "text": "Active alternatives may express the process/impact equally accurately."
      },
      "secondary_text": "Self/teacher review: Tuesday damage versus current collection; sources attributed; Friday uncertain; recipient action check. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "According to the centre notice, the outdoor store was damaged on Tuesday and is closed. Lina’s update says clean folders are collected at the indoor tray. Friday reopening is possible but not confirmed. Which tray will you use until the next update?",
      "review_criteria": [
        "Tuesday damage versus current collection",
        "sources attributed",
        "Friday uncertain",
        "recipient action check"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L04 — Writing a Neutral News Summary

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L04",
  "chapter_id": "B1-C21",
  "position": 5,
  "kind": "lesson",
  "title": "Writing a Neutral News Summary",
  "learner_promise": "Produce a short attributed summary without turning a rumour into a fact",
  "micro_objective": "Produce a short attributed summary without turning a rumour into a fact",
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
    "ability": "Produce a short attributed summary without turning a rumour into a fact",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Correcting a Misleading Retelling",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Write a Neutral Retelling",
      "subtitle": "Background, event and outcome belong in the right order.",
      "id": "B1-C21-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A short fictional report",
      "explanation": "On Thursday at 14:00, volunteers were setting up a reading display in the hall. At14:10, a loose stand fell. Staff closed the display corner and moved the reading to Room5. A witness said the stand looked old; the report does not confirm why it fell. A staff notice confirms that no books were damaged. The rest of the hall remained open.",
      "note": "",
      "id": "B1-C21-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which summary separates background from the main event?",
      "options": [
        {
          "text": "Volunteers were setting up when the stand fell; staff then closed the corner and moved the reading.",
          "correct": true,
          "feedback": "It keeps ongoing background, event and response distinct."
        },
        {
          "text": "The entire hall was destroyed because the stand was definitely defective.",
          "correct": false,
          "feedback": "That invents extent and cause."
        },
        {
          "text": "The witness’s opinion confirms the stand’s cause of failure.",
          "correct": false,
          "feedback": "The report explicitly leaves the cause unconfirmed."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a neutral news summary",
      "prompt": "Write a short attributed summary of the original report, including what remains unknown.",
      "stimulus": {
        "text": "Do not turn looked old into a proven cause."
      },
      "secondary_text": "Self/teacher review: who/what/when/where; background/event/outcome distinct; only corner closed; books unaffected; cause unconfirmed. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "According to the hall report, volunteers were setting up a reading display on Thursday when a stand fell at 14:10. Staff closed the display corner and moved the reading to Room5; the rest of the hall stayed open. A witness said the stand looked old, but the cause is not confirmed. Staff confirmed that no books were damaged.",
      "review_criteria": [
        "who/what/when/where",
        "background/event/outcome distinct",
        "only corner closed",
        "books unaffected",
        "cause unconfirmed"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L04-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Summarise a different case",
      "prompt": "Write a brief neutral update from a fresh source pair.",
      "stimulus": {
        "text": "Fictional Friday report: staff were preparing Room2 at 09:00; light stopped at 09:15; session moved to Room6; electrician’s visit possibleMonday but unconfirmed; staff confirm onlyRoom2 affected; cause unknown."
      },
      "secondary_text": "Self/teacher review: source named; background/event sequenced; Room6/current impact correct; Monday visit uncertain; no invented cause. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The Friday report says staff were preparing Room2 when a light stopped at 09:15. The session moved to Room6, and staff confirm that only Room2 was affected. An electrician may visit on Monday, but the visit and the cause are not confirmed.",
      "review_criteria": [
        "source named",
        "background/event sequenced",
        "Room6/current impact correct",
        "Monday visit uncertain",
        "no invented cause"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L05 — Correcting a Misleading Retelling

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L05",
  "chapter_id": "B1-C21",
  "position": 6,
  "kind": "lesson",
  "title": "Correcting a Misleading Retelling",
  "learner_promise": "Explain what a report actually confirms and respond to a mistaken inference",
  "micro_objective": "Explain what a report actually confirms and respond to a mistaken inference",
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
    "ability": "Explain what a report actually confirms and respond to a mistaken inference",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Retelling a Fresh Local Report",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Correct the Inference, Keep the Facts",
      "subtitle": "A misleading retelling may mix one true detail with an unsupported conclusion.",
      "id": "B1-C21-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Claim and source",
      "explanation": "Fictional notice: garden gate closed Saturday 09:00–11:00 for a hinge check; side entrance remains open. A visitor saw a worker carry a new hinge nearby and suggested permanent replacement might follow. No replacement date confirmed. Misleading group post: “The whole garden is closed forever and every gate is being replaced tomorrow.”",
      "note": "",
      "id": "B1-C21-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Repair the group’s understanding",
      "situation": "Use the notice and visitor account.",
      "goal": "Correct scope/time and distinguish observation from inference.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Is the whole garden closed forever?",
          "audio": {
            "text": "Is the whole garden closed forever?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "correct closure scope",
            "required": true,
            "accepted": [
              "No only the garden gate is closed on Saturday from nine to eleven [the side entrance remains open]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, only the garden gate is closed on Saturday from nine to eleven; the side entrance remains open.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "But a worker carried a new hinge.",
          "audio": {
            "text": "But a worker carried a new hinge.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "separate observation and inference",
            "required": true,
            "accepted": [
              "That observation does not confirm a replacement date.",
              "The visitor saw a hinge but replacement is not confirmed."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **The visitor saw a hinge, but replacement is not confirmed.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What should I pass on?",
          "audio": {
            "text": "What should I pass on?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay practical current action",
            "required": true,
            "accepted": [
              "Use the side entrance during the gate check [and wait for a confirmed update]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Use the side entrance during the gate check and wait for a confirmed update.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C21-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which correction is neutral and source-grounded?",
      "options": [
        {
          "text": "The notice confirms a two-hour gate closure, not a permanent garden closure.",
          "correct": true,
          "feedback": "It corrects the mistaken scope without attacking the person."
        },
        {
          "text": "The poster proves the visitor deliberately lied.",
          "correct": false,
          "feedback": "Intent is not supplied."
        },
        {
          "text": "Replace all uncertainty with a definite new date.",
          "correct": false,
          "feedback": "That repeats the underlying error."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C21-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Correct an unseen retelling",
      "prompt": "Partner supplies a short report and a misleading paraphrase. Correct the important inference, name the source and retain one uncertainty.",
      "stimulus": {
        "text": "Focus on accuracy rather than guessing the writer’s motives."
      },
      "secondary_text": "Self/teacher review: confirmed scope/time; observation versus claim; uncertainty retained; useful recipient action. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Compare the corrected action note with the source.",
      "review_criteria": [
        "confirmed scope/time",
        "observation versus claim",
        "uncertainty retained",
        "useful recipient action"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C21-L06 — Retelling a Fresh Local Report

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C21-L06",
  "chapter_id": "B1-C21",
  "position": 7,
  "kind": "checkpoint",
  "title": "Retelling a Fresh Local Report",
  "learner_promise": "Relay who, what, when and where, retaining one uncertainty",
  "micro_objective": "Relay who, what, when and where, retaining one uncertainty",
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
    "ability": "Relay who, what, when and where, retaining one uncertainty",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Finding a Solution Together",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Retelling a Fresh Local Report",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C21-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence preserves uncertainty?",
      "options": [
        {
          "text": "A witness thinks the gate may be replaced; the centre has not confirmed it.",
          "correct": true,
          "feedback": "Attribution and uncertainty remain."
        },
        {
          "text": "A witness’s guess makes replacement definite.",
          "correct": false,
          "feedback": "That changes claim into fact."
        },
        {
          "text": "Apparently always means a claim is false.",
          "correct": false,
          "feedback": "It signals apparent/reported information, not proof either way."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C21-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which retelling fits the new report?",
      "options": [
        {
          "text": "Only Room3 is closedFriday 10:00–12:00; Monday repairs are possible but unconfirmed.",
          "correct": true,
          "feedback": "It preserves the notice scope and the witness’s uncertainty."
        },
        {
          "text": "Every room is closed permanently.",
          "correct": false,
          "feedback": "The notice limits the closure."
        },
        {
          "text": "Monday repairs are confirmed because a witness saw tools.",
          "correct": false,
          "feedback": "The tools do not establish the repair date."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "This new fictional centre notice confirms that only Room3 is closed on Friday from ten to twelve for an inspection. The other rooms remain open. A witness saw tools near the entrance and thinks repairs might happen on Monday, but the centre has not confirmed Monday repairs.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C21-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep reported-question word order",
      "prompt": "Rewrite in the past frame: “She asked: Where is the list?”",
      "accepted": [
        "She asked where the list was."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **She asked where the list was.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C21-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "A speaker said “I’m here today” on Monday at the hall. You reportTuesday from home. Which past-focused report is clear?",
      "options": [
        {
          "text": "She said she was at the hall on Monday.",
          "correct": true,
          "feedback": "It resolves speaker, place and time."
        },
        {
          "text": "She told that I am here today.",
          "correct": false,
          "feedback": "Recipient/reference are unclear and told lacks its object."
        },
        {
          "text": "She asked whether all rooms were damaged.",
          "correct": false,
          "feedback": "That invents a different speech act and content."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C21-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C21-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C21-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different local update",
      "scenario_id": "B1-C21-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C21-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a fresh neutral summary",
      "prompt": "Combine the supplied facts, claim and reported question.",
      "stimulus": {
        "text": "Fictional Tuesday notice: library corner closed15:00–17:00; reading movedRoom4; rest open. Witness thinks painting may happenFriday, unconfirmed. Coordinator Lina asked Sam “Is Room4 ready?” No answer given."
      },
      "secondary_text": "Self/teacher review: source/scope/time; Room4 action; Friday uncertain; question not answered by inference. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The Tuesday notice confirms that the library corner is closed15:00–17:00 and reading has moved to Room4; the rest remains open. A witness thinks painting may happen on Friday, but it is not confirmed. Lina asked Sam whether Room4 was ready; the supplied account gives no answer.",
      "review_criteria": [
        "source/scope/time",
        "Room4 action",
        "Friday uncertain",
        "question not answered by inference"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Retell an unseen report",
      "prompt": "Partner supplies a new report pair and a simple question. Retell who/what/when/where, attribute one uncertain claim and report the question.",
      "stimulus": {
        "text": "No required past-perfect backshift; use clear dates/places when reference shifts."
      },
      "secondary_text": "Self/teacher review: essential facts; source/uncertainty; statement order in reported question; no invented answer. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. A recipient should be able to separate confirmed action from a claim.",
      "review_criteria": [
        "essential facts",
        "source/uncertainty",
        "statement order in reported question",
        "no invented answer"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C21-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C21-SC-01",
      "title": "A different local update",
      "situation": "Fictional notice issuedMonday: staff closed Room7 Monday 13:00–16:00 for a window check; sessions moved to Room1; rest of centre open. Witness thinks windows may be replacedThursday, not confirmed. On Monday coordinator Noor told Sam “I am at the centre today.” She asked “Is Room1 ready?” You report Tuesday from home; readiness answer not supplied.",
      "learner_role": "A member retelling to Maya.",
      "goal": "Keep confirmed scope, uncertainty and speaker/time reference; report a question without inventing its answer.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What does the notice confirm?",
          "audio": {
            "text": "What does the notice confirm?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay confirmed facts",
            "required": true,
            "accepted": [
              "Staff closed Room seven on Monday from one to four [and moved sessions to Room one]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Staff closed Room seven on Monday from one to four and moved sessions to Room one.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Is Thursday replacement definite?",
          "audio": {
            "text": "Is Thursday replacement definite?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "retain uncertain claim",
            "required": true,
            "accepted": [
              "No a witness thinks it may happen but it is not confirmed."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, a witness thinks it may happen, but it is not confirmed.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What did Noor tell Sam about Monday?",
          "audio": {
            "text": "What did Noor tell Sam about Monday?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "report fixed statement",
            "required": true,
            "accepted": [
              "Noor told Sam [that] she was at the centre on Monday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Noor told Sam that she was at the centre on Monday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What question did she ask?",
          "audio": {
            "text": "What question did she ask?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "report question without answer",
            "required": true,
            "accepted": [
              "She asked (if|whether) Room one was ready [the answer is not supplied]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **She asked whether Room one was ready. The answer is not supplied.**. Clear alternatives may also work; these patterns are limited.",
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
        "relay confirmed facts",
        "retain uncertain claim",
        "report fixed statement",
        "report question without answer"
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
          "B1-C21-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C21-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C21-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C21-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C21-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C21-L06-S03"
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
            "critical_screen": "B1-C21-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "relay confirmed facts"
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
