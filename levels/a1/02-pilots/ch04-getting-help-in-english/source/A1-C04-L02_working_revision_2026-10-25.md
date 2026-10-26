# A1-C04-L02 — Asking Someone to Say It Again

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C04-L02",
  "chapter_id": "A1-C04",
  "position": 2,
  "kind": "lesson",
  "title": "Asking Someone to Say It Again",
  "learner_promise": "Learn to ask someone to repeat or speak more slowly.",
  "micro_objective": "Use Can you say that again, please? and Can you speak more slowly, please?",
  "estimated_minutes": 7,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "Can you say that again, please?",
      "Can you repeat that, please?",
      "Can you speak more slowly, please?"
    ],
    "exposure": [
      "Of course."
    ]
  },
  "recycled_language": [
    "Sorry?",
    "I don't understand.",
    "please"
  ],
  "completion": {
    "title": "Nice work!",
    "ability": "You can ask someone to repeat or speak more slowly.",
    "recap": [
      "Can you say that again, please?",
      "Can you speak more slowly, please?"
    ],
    "next_preview": "Next: ask about a word or spelling.",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C04-L02-S01",
      "type": "lesson_opening",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start",
      "eyebrow": "Chapter 4 · Lesson 2",
      "title": "Asking Someone to Say It Again",
      "subtitle": "Ask for repetition or slower English.",
      "image": {
        "id": "a1-c04-l02-s01-hero",
        "aspect": "3:2",
        "brief": "Leo and Mia talking at a reception desk; Mia gestures calmly as if repeating information more slowly. Use approved character references. No text in the image.",
        "characters": [
          "leo",
          "mia"
        ]
      },
      "features": [
        "Ask someone to repeat",
        "Ask someone to speak more slowly",
        "Use a polite request"
      ]
    },
    {
      "id": "A1-C04-L02-S02",
      "type": "dialogue",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Please say it again",
      "instruction": "Listen to Leo and Mia.",
      "lines": [
        {
          "speaker": "mia",
          "text": "Please write your email address here.",
          "audio": {
            "text": "Please write your email address here.",
            "speaker": "mia"
          }
        },
        {
          "speaker": "leo",
          "text": "Can you say that again, please?",
          "audio": {
            "text": "Can you say that again, please?",
            "speaker": "leo"
          },
          "highlight": [
            "Can you say that again, please?"
          ]
        },
        {
          "speaker": "mia",
          "text": "Of course. Write your email address here.",
          "audio": {
            "text": "Of course. Write your email address here.",
            "speaker": "mia"
          }
        }
      ]
    },
    {
      "id": "A1-C04-L02-S03",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Ask for repetition",
      "target": {
        "text": "Can you say that again, please?",
        "audio": {
          "text": "Can you say that again, please?",
          "speaker": "leo"
        }
      },
      "meaning": "Use this when you want to hear the same message again.",
      "example": {
        "text": "Can you repeat that, please?",
        "audio": {
          "text": "Can you repeat that, please?",
          "speaker": "leo"
        }
      },
      "note": "Both questions are useful."
    },
    {
      "id": "A1-C04-L02-S04",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Ask for slower English",
      "target": {
        "text": "Can you speak more slowly, please?",
        "audio": {
          "text": "Can you speak more slowly, please?",
          "speaker": "mia"
        }
      },
      "meaning": "Use this when someone is speaking too fast.",
      "example": {
        "text": "Sorry. Can you speak more slowly, please?",
        "audio": {
          "text": "Sorry. Can you speak more slowly, please?",
          "speaker": "mia"
        }
      },
      "note": null
    },
    {
      "id": "A1-C04-L02-S05",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Someone is speaking too fast. What can you ask?",
      "options": [
        {
          "text": "Can you speak more slowly, please?",
          "correct": true,
          "feedback": "Yes. This asks the person to slow down."
        },
        {
          "text": "How old are you?",
          "correct": false,
          "feedback": "That asks about age."
        },
        {
          "text": "What's your phone number?",
          "correct": false,
          "feedback": "That asks for a phone number."
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C04-L02-S06",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the request in order.",
      "mode": "words",
      "items": [
        "again,",
        "you",
        "please?",
        "that",
        "Can",
        "say"
      ],
      "correct_orders": [
        [
          "Can",
          "you",
          "say",
          "that",
          "again,",
          "please?"
        ]
      ],
      "feedback_correct": "Yes. **Can you say that again, please?**",
      "feedback_incorrect": "Start with **Can you...**"
    },
    {
      "id": "A1-C04-L02-S07",
      "type": "pronunciation",
      "activity_type": "AT-26",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Make the request sound polite",
      "instruction": "Listen and repeat.",
      "model": {
        "text": "Can you say that again, please?",
        "audio": {
          "text": "Can you say that again, please?",
          "speaker": "maya"
        }
      },
      "focus": {
        "kind": "polite_request_intonation",
        "marked_text": "Can you say that again, **please?**"
      },
      "tip": "Keep the voice friendly and smooth.",
      "record": true,
      "accepted": [
        "Can you say that again, please?",
        "Can you repeat that, please?"
      ],
      "feedback_clear": "Wording practised. Listen back or ask a partner to check the sound and questioning tone; typed text cannot show intonation.",
      "near_misses": [
        {
          "pattern": "Say that again.",
          "feedback": "Use the polite question: **Can you say that again, please?**"
        }
      ],
      "feedback_no_match": "Say: **Can you say that again, please?**"
    },
    {
      "id": "A1-C04-L02-S08",
      "type": "speaking",
      "activity_type": "AT-28",
      "support_level": "S2",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Ask for slower English",
      "situation": "Alex is speaking too fast.",
      "partner": {
        "audio": {
          "text": "Please write your phone number and email address here.",
          "speaker": "alex"
        }
      },
      "prompt": "Ask Alex to speak more slowly.",
      "support": {
        "kind": "keywords",
        "text": "can · you · speak · more · slowly · please"
      },
      "secondary_text": null,
      "accepted": [
        "Can you speak more slowly, please?",
        "Please speak more slowly."
      ],
      "near_misses": [
        {
          "pattern": "Speak slowly.",
          "feedback": "Make it more polite: **Can you speak more slowly, please?**"
        }
      ],
      "feedback_success": "Good. You asked Alex to slow down.",
      "feedback_no_match": "Ask: **Can you speak more slowly, please?**",
      "allow_retry": true,
      "text_fallback": true
    },
    {
      "id": "A1-C04-L02-S09",
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson",
      "title": "Short conversation",
      "situation": "Mia speaks quickly and you miss part of the instruction. Ask her to repeat it. The readable script is shown here for editorial review; real pace contrast needs audio validation.",
      "goal": "Ask her to repeat it.",
      "phrase_bank": [
        "Sorry?",
        "Can you say that again, please?",
        "Can you repeat that, please?"
      ],
      "turns": [
        {
          "speaker": "mia",
          "text": "Please write the email address here.",
          "audio": {
            "text": "Please write the email address here.",
            "speaker": "mia"
          }
        },
        {
          "learner": {
            "move": "ask for repetition",
            "required": true,
            "accepted": [
              "Can you say that again, please?",
              "Can you repeat that, please?",
              "Sorry? Can you say that again, please?"
            ],
            "near_misses": [
              {
                "pattern": "Sorry?",
                "feedback": "Good start. Add the full request: **Can you say that again, please?**"
              }
            ],
            "feedback_no_match": "Ask: **Can you say that again, please?**",
            "branches": []
          }
        },
        {
          "speaker": "mia",
          "text": "Of course. Please write the email address here.",
          "audio": {
            "text": "Of course. Please write the email address here.",
            "speaker": "mia"
          }
        }
      ],
      "feedback_success": "Great. You asked for repetition.",
      "text_fallback": true,
      "allow_retry": true
    }
  ]
}
```
