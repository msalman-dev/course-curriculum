# A1-C04-L01 — When You Don't Understand

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C04-L01",
  "chapter_id": "A1-C04",
  "position": 1,
  "kind": "lesson",
  "title": "When You Don't Understand",
  "learner_promise": "Learn what to say when English is not clear.",
  "micro_objective": "Use Sorry? and I don't understand to show that a message was not understood.",
  "estimated_minutes": 6,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "Sorry?",
      "I don't understand.",
      "Sorry, I don't understand."
    ],
    "exposure": []
  },
  "recycled_language": [
    "Hi.",
    "Hello.",
    "please"
  ],
  "completion": {
    "title": "Nice work!",
    "ability": "You can say when you do not understand.",
    "recap": [
      "Sorry?",
      "I don't understand."
    ],
    "next_preview": "Next: ask someone to say something again or more slowly.",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C04-L01-S01",
      "type": "lesson_opening",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start",
      "eyebrow": "Chapter 4 · Lesson 1",
      "title": "When You Don't Understand",
      "subtitle": "Learn what to say when English is not clear.",
      "image": {
        "id": "a1-c04-l01-s01-hero",
        "aspect": "3:2",
        "brief": "Maya and Leo talking in a friendly study setting; Leo looks slightly unsure while Maya speaks calmly. Use approved character references. No text in the image.",
        "characters": [
          "maya",
          "leo"
        ]
      },
      "features": [
        "Show that you did not understand",
        "Use a short natural response",
        "Ask for help without stopping the conversation"
      ]
    },
    {
      "id": "A1-C04-L01-S02",
      "type": "dialogue",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "English isn't clear",
      "instruction": "Listen to Maya and Leo.",
      "lines": [
        {
          "speaker": "maya",
          "text": "Please write your name here.",
          "audio": {
            "text": "Please write your name here.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "leo",
          "text": "Sorry?",
          "audio": {
            "text": "Sorry?",
            "speaker": "leo"
          },
          "highlight": [
            "Sorry?"
          ]
        },
        {
          "speaker": "maya",
          "text": "Write your name here.",
          "audio": {
            "text": "Write your name here.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "leo",
          "text": "Sorry, I don't understand.",
          "audio": {
            "text": "Sorry, I don't understand.",
            "speaker": "leo"
          },
          "highlight": [
            "I don't understand."
          ]
        }
      ]
    },
    {
      "id": "A1-C04-L01-S03",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "A very short response",
      "target": {
        "text": "Sorry?",
        "audio": {
          "text": "Sorry?",
          "speaker": "leo"
        }
      },
      "meaning": "Use this when you did not hear or understand something.",
      "example": {
        "text": "Sorry?",
        "audio": {
          "text": "Sorry?",
          "speaker": "maya"
        }
      },
      "note": "Your voice usually goes up at the end."
    },
    {
      "id": "A1-C04-L01-S04",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Say the problem clearly",
      "target": {
        "text": "I don't understand.",
        "audio": {
          "text": "I don't understand.",
          "speaker": "leo"
        }
      },
      "meaning": "Use this when the meaning is not clear.",
      "example": {
        "text": "Sorry, I don't understand.",
        "audio": {
          "text": "Sorry, I don't understand.",
          "speaker": "leo"
        }
      },
      "note": null
    },
    {
      "id": "A1-C04-L01-S05",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Someone says something you do not understand. What can you say?",
      "options": [
        {
          "text": "Sorry?",
          "correct": true,
          "feedback": "Yes. **Sorry?** is a natural short response."
        },
        {
          "text": "I'm from Egypt.",
          "correct": false,
          "feedback": "That gives personal information. Say **Sorry?** when you do not understand."
        },
        {
          "text": "I'm 25.",
          "correct": false,
          "feedback": "That gives an age. Say **Sorry?** when you do not understand."
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C04-L01-S06",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the sentence in order.",
      "mode": "words",
      "items": [
        "understand.",
        "don't",
        "I"
      ],
      "correct_orders": [
        [
          "I",
          "don't",
          "understand."
        ]
      ],
      "feedback_correct": "Yes. **I don't understand.**",
      "feedback_incorrect": "Start with **I**: **I don't understand.**"
    },
    {
      "id": "A1-C04-L01-S07",
      "type": "pronunciation",
      "activity_type": "AT-26",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Make Sorry? sound like a question",
      "instruction": "Listen and repeat.",
      "model": {
        "text": "Sorry?",
        "audio": {
          "text": "Sorry?",
          "speaker": "maya"
        }
      },
      "focus": {
        "kind": "rising_intonation",
        "marked_text": "Sorry **↗**"
      },
      "tip": "Let your voice rise a little at the end.",
      "record": true,
      "accepted": [
        "Sorry?"
      ],
      "feedback_clear": "Wording practised. Listen back or ask a partner to check the sound and questioning tone; typed text cannot show intonation.",
      "near_misses": [],
      "feedback_no_match": "Say: **Sorry?**"
    },
    {
      "id": "A1-C04-L01-S08",
      "type": "speaking",
      "activity_type": "AT-28",
      "support_level": "S2",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Say you don't understand",
      "situation": "Maya gives you an instruction, but the meaning is not clear.",
      "partner": {
        "audio": {
          "text": "Please write your surname here.",
          "speaker": "maya"
        }
      },
      "prompt": "Tell Maya you do not understand.",
      "support": {
        "kind": "frame",
        "text": "Sorry, I don't ___."
      },
      "secondary_text": null,
      "accepted": [
        "I don't understand.",
        "Sorry, I don't understand.",
        "Sorry?"
      ],
      "near_misses": [
        {
          "pattern": "I understand.",
          "feedback": "You need the negative form: **I don't understand.**"
        }
      ],
      "feedback_success": "Good. You showed that the message was not clear.",
      "feedback_no_match": "Say: **Sorry, I don't understand.**",
      "allow_retry": true,
      "text_fallback": true
    },
    {
      "id": "A1-C04-L01-S09",
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson",
      "title": "Short conversation",
      "situation": "Leo says something you do not understand.",
      "goal": "Show that you need help.",
      "phrase_bank": [
        "Sorry?",
        "I don't understand."
      ],
      "turns": [
        {
          "speaker": "leo",
          "text": "Please write your surname here.",
          "audio": {
            "text": "Please write your surname here.",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "show non-understanding",
            "required": true,
            "accepted": [
              "Sorry?",
              "I don't understand.",
              "Sorry, I don't understand."
            ],
            "near_misses": [
              {
                "pattern": "I understand.",
                "feedback": "Say the opposite: **I don't understand.**"
              }
            ],
            "feedback_no_match": "Try: **Sorry, I don't understand.**",
            "branches": []
          }
        },
        {
          "speaker": "leo",
          "text": "No problem.",
          "audio": {
            "text": "No problem.",
            "speaker": "leo"
          }
        }
      ],
      "feedback_success": "Great. You showed that you needed help.",
      "text_fallback": true,
      "allow_retry": true
    }
  ]
}
```
