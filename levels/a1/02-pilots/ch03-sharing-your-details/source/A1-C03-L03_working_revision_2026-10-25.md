# A1-C03-L03 — Giving Your Phone Number

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C03-L03",
  "chapter_id": "A1-C03",
  "position": 4,
  "kind": "lesson",
  "title": "Giving Your Phone Number",
  "learner_promise": "Learn to ask for a phone number and give one clearly.",
  "micro_objective": "Ask What's your phone number? and give a phone number as separate digits.",
  "estimated_minutes": 8,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "What's your phone number?",
      "What is your phone number?",
      "It's...",
      "Is that...?",
      "Yes, that's right.",
      "No, it's..."
    ],
    "exposure": [
      "oh for zero in phone numbers"
    ]
  },
  "recycled_language": [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "And you?"
  ],
  "completion": {
    "title": "Nice work!",
    "ability": "You can ask for, give and check a phone number.",
    "recap": [
      "What's your phone number?",
      "It's...",
      "Say phone numbers digit by digit",
      "Is that...? · Yes, that's right. · No, it's..."
    ],
    "next_preview": "Next: share an email address.",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C03-L03-S01",
      "type": "lesson_opening",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start",
      "eyebrow": "Chapter 3 · Lesson 4",
      "title": "Giving Your Phone Number",
      "subtitle": "Ask for a phone number and say one clearly.",
      "image": {
        "id": "a1-c03-l03-s01-hero",
        "aspect": "3:2",
        "brief": "Maya and Leo exchanging contact details in a friendly study-group setting, with a smartphone visible but no readable screen content. Use the approved Maya and Leo character references. No text in the image.",
        "characters": [
          "maya",
          "leo"
        ]
      },
      "features": [
        "Use phone-number digits from 0 to 9",
        "Ask for a phone number",
        "Give a practice phone number"
      ]
    },
    {
      "id": "A1-C03-L03-S02A",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Phone-number digits",
      "target": {
        "text": "0 zero · 1 one · 2 two · 3 three · 4 four",
        "audio": {
          "text": "zero, one, two, three, four",
          "speaker": "narrator"
        }
      },
      "meaning": "For phone numbers, say each digit separately.",
      "example": {
        "text": "5 five · 6 six · 7 seven · 8 eight · 9 nine",
        "audio": {
          "text": "five, six, seven, eight, nine",
          "speaker": "narrator"
        }
      },
      "note": "You may also hear **oh** for zero."
    },
    {
      "id": "A1-C03-L03-S02",
      "type": "dialogue",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Exchange a number",
      "instruction": "Listen to Maya and Leo.",
      "lines": [
        {
          "speaker": "maya",
          "text": "What's your phone number?",
          "audio": {
            "text": "What's your phone number?",
            "speaker": "maya"
          },
          "highlight": [
            "What's your phone number?"
          ]
        },
        {
          "speaker": "leo",
          "text": "It's 071 405 286.",
          "audio": {
            "text": "It's zero seven one, four zero five, two eight six.",
            "speaker": "leo"
          },
          "highlight": [
            "It's 071 405 286."
          ]
        }
      ]
    },
    {
      "id": "A1-C03-L03-S03",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Ask for a phone number",
      "target": {
        "text": "What's your phone number?",
        "audio": {
          "text": "What's your phone number?",
          "speaker": "maya"
        }
      },
      "meaning": "Use this to ask for someone's phone number.",
      "example": {
        "text": "What is your phone number?",
        "audio": {
          "text": "What is your phone number?",
          "speaker": "maya"
        }
      },
      "note": "What's and What is have the same meaning."
    },
    {
      "id": "A1-C03-L03-S04",
      "type": "language_card",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "label": "Give a phone number",
      "target": {
        "text": "It's 071 405 286.",
        "audio": {
          "text": "It's zero seven one, four zero five, two eight six.",
          "speaker": "leo"
        }
      },
      "meaning": "Say the digits separately, with short pauses between groups.",
      "example": {
        "text": "508 = five zero eight",
        "audio": {
          "text": "five zero eight",
          "speaker": "narrator"
        }
      },
      "note": "In phone numbers, some speakers also say **oh** for zero."
    },
    {
      "id": "A1-C03-L03-S05",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Which phone number do you hear?",
      "stimulus": {
        "audio": {
          "text": "zero seven one, four zero five, two eight six",
          "speaker": "leo"
        }
      },
      "options": [
        {
          "text": "071 405 286",
          "correct": true,
          "feedback": "Yes. You heard **071 405 286**."
        },
        {
          "text": "071 450 286",
          "correct": false,
          "feedback": "Listen to the middle group: **405**."
        },
        {
          "text": "071 405 268",
          "correct": false,
          "feedback": "Listen to the final group: **286**."
        }
      ],
      "transcript_after": true,
      "max_replays": null
    },
    {
      "id": "A1-C03-L03-S06",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the question in order.",
      "mode": "words",
      "items": [
        "phone",
        "your",
        "number?",
        "What's"
      ],
      "correct_orders": [
        [
          "What's",
          "your",
          "phone",
          "number?"
        ]
      ],
      "feedback_correct": "Yes. **What's your phone number?**",
      "feedback_incorrect": "Start with **What's your...** and try again."
    },
    {
      "id": "A1-C03-L03-S07",
      "type": "pronunciation",
      "activity_type": "AT-26",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Group the digits",
      "instruction": "Say the number with short pauses.",
      "model": {
        "text": "071 · 405 · 286",
        "audio": {
          "text": "zero seven one, four zero five, two eight six",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "phone_number_grouping",
        "marked_text": "071 · 405 · 286"
      },
      "tip": "Small pauses make long numbers easier to understand.",
      "record": true,
      "accepted": [
        "071 405 286",
        "zero seven one four zero five two eight six",
        "oh seven one four oh five two eight six"
      ],
      "feedback_clear": "Clear. The number was easy to follow.",
      "near_misses": [
        {
          "pattern": "071 450 286",
          "feedback": "Check the middle group: **405**."
        }
      ],
      "feedback_no_match": "Say the digits in groups: **071 · 405 · 286**."
    },
    {
      "id": "A1-C03-L03-S08",
      "type": "text_input",
      "activity_type": "AT-07",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Write the digits",
      "prompt": "You hear: five zero eight. Write the number.",
      "support": {
        "kind": "keywords",
        "text": "five · zero · eight"
      },
      "secondary_text": null,
      "accepted": [
        "508",
        "5 0 8",
        "5-0-8"
      ],
      "near_misses": [
        {
          "pattern": "58",
          "feedback": "Don't miss zero. Write **508**."
        }
      ],
      "feedback_success": "Good. **five zero eight = 508**.",
      "allow_retry": true,
      "feedback_no_match": "Write **508**."
    },
    {
      "id": "A1-C03-L03-S09",
      "type": "speaking",
      "activity_type": "AT-28",
      "support_level": "S2",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Ask for the number",
      "situation": "You want Leo's phone number.",
      "partner": {
        "audio": {
          "text": "Hi.",
          "speaker": "leo"
        }
      },
      "prompt": "Ask the question.",
      "support": {
        "kind": "keywords",
        "text": "what's · your · phone · number"
      },
      "secondary_text": null,
      "accepted": [
        "What's your phone number?",
        "What is your phone number?"
      ],
      "near_misses": [
        {
          "pattern": "What's phone number?",
          "feedback": "Add **your**: **What's your phone number?**"
        },
        {
          "pattern": "Your phone number?",
          "feedback": "Use the full question: **What's your phone number?**"
        }
      ],
      "feedback_success": "Good. You asked for a phone number.",
      "feedback_no_match": "Ask: **What's your phone number?**",
      "allow_retry": true,
      "text_fallback": true
    },
    {
      "id": "A1-C03-L03-S10",
      "type": "speaking",
      "activity_type": "AT-28",
      "support_level": "S2",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Give a practice number",
      "situation": "Maya asks for your phone number.",
      "partner": {
        "audio": {
          "text": "What's your phone number?",
          "speaker": "maya"
        }
      },
      "prompt": "Give a practice phone number.",
      "support": {
        "kind": "frame",
        "text": "It's ___."
      },
      "secondary_text": "Use a made-up number, not your real one.",
      "accepted": [
        "It's {phone}.",
        "It is {phone}.",
        "My phone number is {phone}.",
        "{phone}."
      ],
      "near_misses": [
        {
          "pattern": "My phone number {phone}.",
          "feedback": "Add **is**: **My phone number is 071 405 286.**"
        }
      ],
      "feedback_success": "Great. You gave a phone number clearly.",
      "feedback_no_match": "Try: **It's 071 405 286.** Use a made-up number.",
      "allow_retry": true,
      "text_fallback": true
    },
    {
      "id": "A1-C03-L03-S10A",
      "type": "dialogue",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Check the number",
      "instruction": "Leo writes down Maya's number. Listen.",
      "lines": [
        {
          "speaker": "leo",
          "text": "Is that 079 318 624?",
          "audio": {
            "text": "Is that zero seven nine, three one eight, six two four?",
            "speaker": "leo"
          },
          "highlight": [
            "Is that"
          ]
        },
        {
          "speaker": "maya",
          "text": "No, it's 079 318 642.",
          "audio": {
            "text": "No, it's zero seven nine, three one eight, six four two.",
            "speaker": "maya"
          },
          "highlight": [
            "No, it's"
          ]
        },
        {
          "speaker": "leo",
          "text": "Is that 079 318 642?",
          "audio": {
            "text": "Is that zero seven nine, three one eight, six four two?",
            "speaker": "leo"
          },
          "highlight": [
            "Is that"
          ]
        },
        {
          "speaker": "maya",
          "text": "Yes, that's right.",
          "audio": {
            "text": "Yes, that's right.",
            "speaker": "maya"
          },
          "highlight": [
            "Yes, that's right."
          ]
        }
      ]
    },
    {
      "id": "A1-C03-L03-S10B",
      "type": "notice",
      "activity_type": "AT-11",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Check a number",
      "explanation": "Ask **Is that...?** to check a number. If it is right, say **Yes, that's right.** If it is wrong, say **No, it's...** and the right number.",
      "examples": [
        {
          "text": "Is that 079 318 624?",
          "audio": {
            "text": "Is that zero seven nine, three one eight, six two four?",
            "speaker": "leo"
          },
          "highlight": [
            "Is that"
          ]
        },
        {
          "text": "No, it's 079 318 642.",
          "audio": {
            "text": "No, it's zero seven nine, three one eight, six four two.",
            "speaker": "maya"
          },
          "highlight": [
            "No, it's"
          ]
        },
        {
          "text": "Yes, that's right.",
          "audio": {
            "text": "Yes, that's right.",
            "speaker": "maya"
          },
          "highlight": [
            "Yes, that's right."
          ]
        }
      ],
      "check": {
        "prompt": "Maya's number is 079 318 642. Listen to Leo. What does Maya say?",
        "stimulus": {
          "audio": {
            "text": "Is that zero seven nine, three one eight, six two four?",
            "speaker": "leo"
          }
        },
        "options": [
          {
            "text": "Yes, that's right.",
            "correct": false,
            "feedback": "Leo says 079 318 624. That is wrong, so Maya says No, it's 079 318 642."
          },
          {
            "text": "No, it's 079 318 642.",
            "correct": true,
            "feedback": "Yes. Leo's number is wrong, so Maya corrects it."
          },
          {
            "text": "It's 079 318 624.",
            "correct": false,
            "feedback": "That is Leo's mistake. Maya says No, it's 079 318 642."
          }
        ]
      },
      "image": null
    },
    {
      "id": "A1-C03-L03-S10C",
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "Check your number",
      "situation": "Your practice number is 075 264 913. Leo writes it down.",
      "goal": "Correct Leo's mistake. Then say the number is right.",
      "phrase_bank": [
        "No, it's...",
        "Yes, that's right."
      ],
      "turns": [
        {
          "speaker": "leo",
          "text": "Is that 075 264 931?",
          "audio": {
            "text": "Is that zero seven five, two six four, nine three one?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "correct the number",
            "required": true,
            "accepted": [
              "No, (it's|it is) (075 264 913|075264913|075-264-913|zero seven five two six four nine one three|oh seven five two six four nine one three).",
              "No, my (phone number|number) is (075 264 913|075264913|075-264-913|zero seven five two six four nine one three|oh seven five two six four nine one three).",
              "No. (075 264 913|075264913|075-264-913|zero seven five two six four nine one three|oh seven five two six four nine one three)."
            ],
            "near_misses": [
              {
                "pattern": "[Yes,] (that's|that is) right.",
                "feedback": "Leo's number is wrong. Correct it: **No, it's 075 264 913.**"
              },
              {
                "pattern": "Yes.",
                "feedback": "Leo's number is wrong. Correct it: **No, it's 075 264 913.**"
              },
              {
                "pattern": "(It's|It is) (075 264 913|075264913|075-264-913|zero seven five two six four nine one three|oh seven five two six four nine one three).",
                "feedback": "Good number. Start with **No**: **No, it's 075 264 913.**"
              },
              {
                "pattern": "No, (it's|it is) (075 264 931|075264931|075-264-931|zero seven five two six four nine three one|oh seven five two six four nine three one).",
                "feedback": "That's Leo's mistake. Say your number: **No, it's 075 264 913.**"
              },
              {
                "pattern": "No.",
                "feedback": "Add the right number: **No, it's 075 264 913.**"
              }
            ],
            "feedback_no_match": "Correct Leo: **No, it's 075 264 913.**",
            "branches": []
          }
        },
        {
          "speaker": "leo",
          "text": "Is that 075 264 913?",
          "audio": {
            "text": "Is that zero seven five, two six four, nine one three?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "confirm the number",
            "required": true,
            "accepted": [
              "Yes, (that's|that is) right.",
              "(That's|That is) right.",
              "Yes, it is.",
              "Yes, correct.",
              "Yes."
            ],
            "near_misses": [
              {
                "pattern": "No, (it's|it is) (075 264 913|075264913|075-264-913|zero seven five two six four nine one three|oh seven five two six four nine one three).",
                "feedback": "Leo has the right number now. Say: **Yes, that's right.**"
              },
              {
                "pattern": "[Yes,] that right.",
                "feedback": "Add **'s**: **Yes, that's right.**"
              }
            ],
            "feedback_no_match": "Say: **Yes, that's right.**",
            "branches": []
          }
        },
        {
          "speaker": "leo",
          "text": "Good.",
          "audio": {
            "text": "Good.",
            "speaker": "leo"
          }
        }
      ],
      "feedback_success": "Great. You corrected a mistake and checked the number.",
      "text_fallback": true,
      "allow_retry": true
    },
    {
      "id": "A1-C03-L03-S11",
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson",
      "title": "Short conversation",
      "situation": "You and Leo exchange practice phone numbers.",
      "goal": "Give a phone number and ask Leo for his.",
      "phrase_bank": [
        "It's...",
        "And you?",
        "What's your phone number?"
      ],
      "turns": [
        {
          "speaker": "leo",
          "text": "What's your phone number?",
          "audio": {
            "text": "What's your phone number?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "give phone number and ask back",
            "required": true,
            "accepted": [
              "(It's|It is) {phone}. And you?",
              "My phone number is {phone}. And you?",
              "(It's|It is) {phone}. What's your phone number?",
              "My phone number is {phone}. What's your phone number?"
            ],
            "near_misses": [
              {
                "pattern": "(It's|It is) {phone}.",
                "feedback": "Good. Now ask Leo too: **It's 071 405 286. And you?**"
              },
              {
                "pattern": "{phone}. And you?",
                "feedback": "Use a full answer: **It's 071 405 286. And you?**"
              }
            ],
            "feedback_no_match": "Give a practice number and ask back: **It's 071 405 286. And you?**",
            "branches": []
          }
        },
        {
          "speaker": "leo",
          "text": "It's 073 520 481.",
          "audio": {
            "text": "It's zero seven three, five two zero, four eight one.",
            "speaker": "leo"
          }
        }
      ],
      "feedback_success": "Great. You exchanged phone numbers.",
      "text_fallback": true,
      "allow_retry": true
    }
  ]
}
```
