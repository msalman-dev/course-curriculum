# A1-C03-L06 — Checkpoint: Sharing Your Details

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C03-L06",
  "chapter_id": "A1-C03",
  "position": 7,
  "kind": "checkpoint",
  "title": "Checkpoint: Sharing Your Details",
  "learner_promise": "Show that you can use numbers and exchange basic personal details.",
  "micro_objective": "Demonstrate the Chapter 3 can-do by understanding key personal numbers and exchanging name, age, phone and email information.",
  "estimated_minutes": 8,
  "support_range": [
    "S0",
    "S5"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "numbers 0–100",
    "What's your name?",
    "I'm...",
    "How old are you?",
    "What's your phone number?",
    "What's your email address?",
    "It's...",
    "at",
    "dot"
  ],
  "completion": {
    "title": "Checkpoint complete",
    "ability": "You finished the Chapter 3 checkpoint.",
    "recap": [
      "Understand useful personal numbers",
      "Give your age, phone number and email address",
      "Ask for a phone number"
    ],
    "next_preview": "Next: Chapter 4 — Getting Help in English",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C03-L06-S01",
      "type": "checkpoint_intro",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start checkpoint",
      "title": "Your Chapter 3 checkpoint",
      "subtitle": "Sharing Your Details",
      "body": "Use this invented practice profile: Adam; age 30; email adam@example.com; phone 082 316 750. First, check a few useful numbers and questions. Then complete a short conversation."
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which name do you hear spelled?",
      "options": [
        {
          "text": "Nia",
          "correct": true,
          "feedback": "N-I-A spells Nia. The first letter is N."
        },
        {
          "text": "Mia",
          "correct": false,
          "feedback": "Mia starts with M, but the speaker says N."
        },
        {
          "text": "Nai",
          "correct": false,
          "feedback": "I comes before A."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "N, I, A",
          "speaker": "mia"
        }
      },
      "id": "A1-C03-L06-S20",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "authoring_note": "New unscored spelling transfer; legacy checkpoint component weights retained."
    },
    {
      "id": "A1-C03-L06-S02",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S0",
      "scored": true,
      "critical": true,
      "cta": "Continue",
      "prompt": "Which phone number do you hear?",
      "stimulus": {
        "audio": {
          "text": "My phone number is zero nine six, two one three, five eight four.",
          "speaker": "alex"
        }
      },
      "options": [
        {
          "text": "096 213 584",
          "correct": true,
          "feedback": "Correct. The phone number is **096 213 584**."
        },
        {
          "text": "096 231 584",
          "correct": false,
          "feedback": "The correct number is **096 213 584**."
        },
        {
          "text": "096 213 548",
          "correct": false,
          "feedback": "The correct number is **096 213 584**."
        }
      ],
      "transcript_after": true,
      "max_replays": 1
    },
    {
      "id": "A1-C03-L06-S03",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "prompt": "How old is Mia?",
      "stimulus": {
        "audio": {
          "text": "I'm thirty-two.",
          "speaker": "mia"
        }
      },
      "options": [
        {
          "text": "32",
          "correct": true,
          "feedback": "Correct. Mia says **I'm 32.**"
        },
        {
          "text": "23",
          "correct": false,
          "feedback": "Mia says **32 — thirty-two**."
        },
        {
          "text": "13",
          "correct": false,
          "feedback": "Mia says **32 — thirty-two**."
        }
      ],
      "transcript_after": true,
      "max_replays": 1
    },
    {
      "id": "A1-C03-L06-S04",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the email question in order.",
      "mode": "words",
      "items": [
        "email",
        "address?",
        "What's",
        "your"
      ],
      "correct_orders": [
        [
          "What's",
          "your",
          "email",
          "address?"
        ]
      ],
      "feedback_correct": "Correct. **What's your email address?**",
      "feedback_incorrect": "The correct question is **What's your email address?**"
    },
    {
      "id": "A1-C03-L06-S05",
      "type": "text_input",
      "activity_type": "AT-07",
      "support_level": "S1",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "title": "Write the email",
      "prompt": "Write: leo at class dot com.",
      "support": {
        "kind": "keywords",
        "text": "leo · at · class · dot · com"
      },
      "secondary_text": null,
      "accepted": [
        "leo@class.com"
      ],
      "near_misses": [
        {
          "pattern": "leo@classcom",
          "feedback": "The correct email is **leo@class.com**."
        },
        {
          "pattern": "leoclass.com",
          "feedback": "The correct email is **leo@class.com**."
        }
      ],
      "feedback_success": "Correct. **leo@class.com**.",
      "allow_retry": false,
      "feedback_no_match": "The correct email is **leo@class.com**."
    },
    {
      "id": "A1-C03-L06-S06",
      "type": "ai_setup",
      "activity_type": null,
      "support_level": "S5",
      "scored": false,
      "critical": false,
      "cta": "Start conversation",
      "title": "Conversation checkpoint",
      "scenario_id": "A1-C03-AI-02",
      "useful_language": [],
      "body": "Use this invented practice profile: Adam; age 30; email adam@example.com; phone 082 316 750. "
    },
    {
      "id": "A1-C03-L06-S07",
      "type": "ai_conversation",
      "activity_type": null,
      "support_level": "S5",
      "scored": true,
      "critical": false,
      "cta": "See results",
      "scenario_id": "A1-C03-AI-02"
    }
  ],
  "ai_scenarios": [
    {
      "id": "A1-C03-AI-02",
      "mode": "checkpoint",
      "band": "A1-Early",
      "title": "Personal details checkpoint",
      "situation": "Use this invented practice profile: Adam; age 30; email adam@example.com; phone 082 316 750. Leo is completing a class sign-up form. He repeats the final phone digits incorrectly; correct them using the profile.",
      "learner_role": "Adam, using the invented profile shown above.",
      "goal": "Give your name, email address, age and phone number. Correct Leo if he makes a mistake. Then ask Leo for his phone number.",
      "characters": [
        {
          "id": "leo",
          "role": "A friendly teacher with the sign-up form. Clear and brief."
        }
      ],
      "support_level": "S5",
      "allowed_language": [
        "Hi.",
        "Hello.",
        "I'm...",
        "My name is...",
        "It's...",
        "My email address is...",
        "My phone number is...",
        "I'm ... years old.",
        "No, it's...",
        "What's your phone number?"
      ],
      "forbidden_topics": [
        "family",
        "jobs",
        "hobbies",
        "street addresses",
        "dates"
      ],
      "turns": [
        {
          "speaker": "leo",
          "move": "ask name",
          "text": "Hi. My name is Leo. And your name?",
          "audio": {
            "text": "Hi. My name is Leo. And your name?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "give name",
            "required": true,
            "accepted": [
              "[(Hi|Hello)] (I’m|I am|My name is|My name’s) Adam.",
              "Adam."
            ],
            "near_misses": [],
            "feedback_no_match": "Use the displayed practice profile: I’m Adam."
          }
        },
        {
          "speaker": "leo",
          "move": "ask email",
          "text": "Nice to meet you. What's your email address?",
          "audio": {
            "text": "Nice to meet you. What's your email address?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "give email",
            "required": true,
            "accepted": [
              "[(It’s|It is|My email address is|My email is)] adam@example.com.",
              "[(It’s|It is|My email address is|My email is)] adam at example dot com."
            ],
            "near_misses": [],
            "feedback_no_match": "Use the displayed practice profile: It’s adam at example dot com."
          }
        },
        {
          "speaker": "leo",
          "move": "ask age",
          "text": "And how old are you?",
          "audio": {
            "text": "And how old are you?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "give age",
            "required": true,
            "accepted": [
              "(I’m|I am) (30|thirty) [years old].",
              "(30|thirty)."
            ],
            "near_misses": [],
            "feedback_no_match": "Use the displayed practice profile: I’m thirty."
          }
        },
        {
          "speaker": "leo",
          "move": "ask phone",
          "text": "And your phone number?",
          "audio": {
            "text": "And your phone number?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "give phone",
            "required": true,
            "accepted": [
              "[(It’s|It is|My phone number is|My number is)] (082316750|082 316 750|0 8 2 3 1 6 7 5 0|zero eight two three one six seven five zero|oh eight two three one six seven five oh)."
            ],
            "near_misses": [],
            "feedback_no_match": "Use the displayed practice profile: It’s 082 316 750."
          }
        },
        {
          "speaker": "leo",
          "move": "misread phone",
          "text": "Is that 082 316 705?",
          "audio": {
            "text": "Is that zero eight two, three one six, seven zero five?",
            "speaker": "leo"
          }
        },
        {
          "learner": {
            "move": "correct phone",
            "required": true,
            "accepted": [
              "No [(it’s|it is|my phone number is)] (082316750|082 316 750|0 8 2 3 1 6 7 5 0|zero eight two three one six seven five zero|oh eight two three one six seven five oh)."
            ],
            "near_misses": [],
            "feedback_no_match": "Use the displayed practice profile: No, it’s 082 316 750."
          }
        },
        {
          "speaker": "leo",
          "move": "request learner question",
          "text": "Good, Adam.",
          "audio": null
        },
        {
          "learner": {
            "move": "ask phone number",
            "required": true,
            "accepted": [
              "What's your phone number?",
              "What is your phone number?"
            ],
            "near_misses": [
              {
                "pattern": "Your phone number?",
                "feedback": "Use the full question: **What's your phone number?**"
              },
              {
                "pattern": "What's phone number?",
                "feedback": "Add **your**: **What's your phone number?**"
              }
            ],
            "feedback_no_match": "Ask Leo: **What's your phone number?**",
            "branches": []
          }
        },
        {
          "speaker": "leo",
          "move": "give phone number",
          "text": "It's 084 162 593.",
          "audio": {
            "text": "It's oh eight four, one six two, five nine three.",
            "speaker": "leo"
          }
        }
      ],
      "off_script": [
        {
          "when": "learner uses a different personal profile",
          "response": "Remind learner this task uses the displayed invented Adam profile; do not claim Leo dynamically checked arbitrary digits."
        }
      ],
      "success_criteria": [
        "learner gave a name",
        "learner gave an email address",
        "learner gave an age",
        "learner gave a phone number",
        "learner corrected Leo's mistake",
        "learner asked Leo for his phone number"
      ],
      "not_required": [
        "using real personal information",
        "using contractions",
        "asking Leo for his email address"
      ],
      "can_do_rubric": {
        "3": "all required turns matched with no support beyond replay",
        "2": "all required turns matched; highest support step used ≤ 3 (keyword)",
        "1": "all required turns matched only after a frame or model (step 4–5)",
        "0": "one or more required turns never matched"
      },
      "feedback_examples": {
        "strength": [
          "You gave your personal details and asked for a phone number."
        ],
        "improvement": [
          {
            "when": "age turn did not match",
            "text": "Use **I'm...** to say an age."
          },
          {
            "when": "phone turn did not match",
            "text": "Give the digits after **It's...**"
          },
          {
            "when": "email turn did not match",
            "text": "Use **at** and **dot** when you say an email address."
          },
          {
            "when": "correction turn did not match",
            "text": "Correct a mistake with **No, it's...**"
          },
          {
            "when": "phone question did not match",
            "text": "Ask **What's your phone number?**"
          }
        ]
      }
    }
  ],
  "scoring": {
    "components": [
      {
        "id": "retrieval",
        "screens": [
          "A1-C03-L06-S03",
          "A1-C03-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "A1-C03-L06-S02"
        ],
        "weight": 20
      },
      {
        "id": "language_control",
        "screens": [
          "A1-C03-L06-S04"
        ],
        "weight": 20
      },
      {
        "id": "can_do",
        "scenario_id": "A1-C03-AI-02",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "A1-C03-L06-S02"
      ]
    }
  },
  "results": {
    "mastered": {
      "title": "Excellent work",
      "body": "You can use numbers and exchange basic personal details in a short conversation."
    },
    "passed": {
      "title": "You can share your details",
      "can_do_list": [
        "Understand useful personal numbers",
        "Give your age, phone number and email address",
        "Ask for a phone number"
      ],
      "cta": "Continue",
      "secondary_cta": "Review Chapter 3"
    },
    "not_yet": {
      "title": "Almost there",
      "retry_targets": [
        {
          "when": "can_do below 2 because the learner did not complete the age turn",
          "trigger": {
            "learner_move": "give age"
          },
          "focus_card": "I'm 30.",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not complete the phone-number turn",
          "trigger": {
            "learner_move": "give phone"
          },
          "focus_card": "It's 082 316 750.",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not complete the email turn",
          "trigger": {
            "learner_move": "give email"
          },
          "focus_card": "It's adam@mail.com.",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not ask for Leo's phone number",
          "trigger": {
            "learner_move": "ask phone number"
          },
          "focus_card": "What's your phone number?",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not correct Leo's mistake",
          "trigger": {
            "learner_move": "correct phone"
          },
          "focus_card": "No, it's 082 316 750.",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "critical phone-number listening item wrong",
          "trigger": {
            "critical_screen": "A1-C03-L06-S02"
          },
          "retry": "micro",
          "cta": "Try that part again"
        },
        {
          "when": "email question or written email item is wrong and the other-items threshold is not met",
          "retry": "micro",
          "cta": "Try that part again"
        }
      ]
    }
  }
}
```
