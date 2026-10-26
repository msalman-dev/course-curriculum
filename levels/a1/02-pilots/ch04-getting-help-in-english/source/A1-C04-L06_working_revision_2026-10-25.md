# A1-C04-L06 — Checkpoint: Getting Help in English

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C04-L06",
  "chapter_id": "A1-C04",
  "position": 6,
  "kind": "checkpoint",
  "title": "Checkpoint: Getting Help in English",
  "learner_promise": "Show that you can get help when English is not clear.",
  "micro_objective": "Demonstrate the Chapter 4 can-do through comprehension and a short help-seeking conversation.",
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
    "I don't understand.",
    "Can you say that again, please?",
    "Can you speak more slowly, please?",
    "What does ... mean?",
    "How do you spell that?",
    "Can you help me, please?"
  ],
  "completion": {
    "title": "Checkpoint complete",
    "ability": "You finished the Chapter 4 checkpoint.",
    "recap": [
      "ask for repetition or slower English",
      "ask about meaning or spelling",
      "ask for simple help"
    ],
    "next_preview": "Next: Chapter 5 — Talking About Your Things",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C04-L06-S01",
      "type": "checkpoint_intro",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start checkpoint",
      "title": "Your Chapter 4 checkpoint",
      "subtitle": "Getting Help in English",
      "body": "First, check a few useful help phrases. Then complete a short conversation."
    },
    {
      "id": "A1-C04-L06-S02",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S0",
      "scored": true,
      "critical": true,
      "cta": "Continue",
      "prompt": "What does Mia ask you to do?",
      "stimulus": {
        "audio": {
          "text": "Please write your name.",
          "speaker": "mia"
        }
      },
      "options": [
        {
          "text": "Write your name",
          "correct": true,
          "feedback": "Correct. Mia says **Please write your name.**"
        },
        {
          "text": "Say your age",
          "correct": false,
          "feedback": "The correct answer is **Write your name**."
        },
        {
          "text": "Give your phone number",
          "correct": false,
          "feedback": "The correct answer is **Write your name**."
        }
      ],
      "transcript_after": true,
      "max_replays": 1
    },
    {
      "id": "A1-C04-L06-S03",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "prompt": "Someone is speaking too fast. Which request is best?",
      "options": [
        {
          "text": "Can you speak more slowly, please?",
          "correct": true,
          "feedback": "Correct. This asks the speaker to slow down."
        },
        {
          "text": "Can I use this?",
          "correct": false,
          "feedback": "The correct request is **Can you speak more slowly, please?**"
        },
        {
          "text": "What's your email address?",
          "correct": false,
          "feedback": "The correct request is **Can you speak more slowly, please?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C04-L06-S04",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the meaning question in order.",
      "mode": "words",
      "items": [
        "mean?",
        "does",
        "surname",
        "What"
      ],
      "correct_orders": [
        [
          "What",
          "does",
          "surname",
          "mean?"
        ]
      ],
      "feedback_correct": "Correct. **What does surname mean?**",
      "feedback_incorrect": "The correct question is **What does surname mean?**"
    },
    {
      "id": "A1-C04-L06-S05",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": true,
      "critical": false,
      "cta": "Continue",
      "prompt": "You need simple help. Which question can you use?",
      "options": [
        {
          "text": "Can you help me, please?",
          "correct": true,
          "feedback": "Correct. This is a polite help request."
        },
        {
          "text": "How old are you?",
          "correct": false,
          "feedback": "The correct question is **Can you help me, please?**"
        },
        {
          "text": "Where do you live?",
          "correct": false,
          "feedback": "The correct question is **Can you help me, please?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C04-L06-S06",
      "type": "ai_setup",
      "activity_type": null,
      "support_level": "S5",
      "scored": false,
      "critical": false,
      "cta": "Start conversation",
      "title": "Conversation checkpoint",
      "scenario_id": "A1-C04-AI-02",
      "useful_language": []
    },
    {
      "id": "A1-C04-L06-S07",
      "type": "ai_conversation",
      "activity_type": null,
      "support_level": "S5",
      "scored": true,
      "critical": false,
      "cta": "See results",
      "scenario_id": "A1-C04-AI-02"
    }
  ],
  "ai_scenarios": [
    {
      "id": "A1-C04-AI-02",
      "mode": "checkpoint",
      "band": "A1-Early",
      "title": "Getting help checkpoint",
      "situation": "Mia speaks quickly at a study desk. The word initial is new. Ask for repetition, ask what it means, then request help. Initial is an unknown-word stimulus, not required vocabulary to know before asking.",
      "learner_role": "You are a learner who needs communication help.",
      "goal": "Ask for repetition or slower English, ask about a new word, and ask for simple help.",
      "characters": [
        {
          "id": "mia",
          "role": "Friendly study helper. Clear, patient, and brief."
        }
      ],
      "support_level": "S5",
      "allowed_language": [
        "Sorry?",
        "I don't understand.",
        "Can you say that again, please?",
        "Can you repeat that, please?",
        "Can you speak more slowly, please?",
        "What does ... mean?",
        "How do you spell that?",
        "Can you write it, please?",
        "Can you help me, please?"
      ],
      "forbidden_topics": [
        "family",
        "jobs",
        "hobbies",
        "shopping",
        "travel"
      ],
      "turns": [
        {
          "speaker": "mia",
          "move": "fast instruction",
          "text": "Please write your initial here.",
          "audio": {
            "text": "Please write your initial here.",
            "speaker": "mia"
          }
        },
        {
          "learner": {
            "move": "ask for repetition or slower speech",
            "required": true,
            "accepted": [
              "Can you say that again, please?",
              "Can you repeat that, please?",
              "Can you speak more slowly, please?",
              "Sorry? Can you say that again, please?"
            ],
            "near_misses": [
              {
                "pattern": "Sorry?",
                "feedback": "Good start. Add a full request: **Can you say that again, please?**"
              }
            ],
            "feedback_no_match": "Ask for help: **Can you say that again, please?**",
            "branches": []
          }
        },
        {
          "speaker": "mia",
          "move": "repeat",
          "text": "Please write your initial here.",
          "audio": {
            "text": "Please write your initial here.",
            "speaker": "mia"
          }
        },
        {
          "learner": {
            "move": "ask meaning",
            "required": true,
            "accepted": [
              "What does initial mean?",
              "Sorry, what does initial mean?"
            ],
            "near_misses": [
              {
                "pattern": "What initial mean?",
                "feedback": "Add **does**: **What does initial mean?**"
              }
            ],
            "feedback_no_match": "Ask: **What does initial mean?**",
            "branches": []
          }
        },
        {
          "speaker": "mia",
          "move": "explain",
          "text": "It means the first letter of your name.",
          "audio": {
            "text": "It means the first letter of your name.",
            "speaker": "mia"
          }
        },
        {
          "learner": {
            "move": "ask for help",
            "required": true,
            "accepted": [
              "Can you help me, please?",
              "Can you help me?",
              "Can you write it, please?",
              "How do you spell that?"
            ],
            "near_misses": [
              {
                "pattern": "Help me.",
                "feedback": "Use a polite question: **Can you help me, please?**"
              }
            ],
            "feedback_no_match": "Ask: **Can you help me, please?**",
            "branches": []
          }
        },
        {
          "speaker": "mia",
          "move": "respond",
          "text": "Of course.",
          "audio": {
            "text": "Of course.",
            "speaker": "mia"
          }
        }
      ],
      "off_script": [
        {
          "when": "learner uses another correct Chapter 4 phrase that solves the same problem",
          "response": "accept it and continue"
        },
        {
          "when": "learner is silent or unrelated",
          "response": "follow support ladder D10"
        }
      ],
      "success_criteria": [
        "learner asked for repetition or slower speech",
        "learner asked what initial means",
        "learner asked for simple help, writing, or spelling"
      ],
      "not_required": [
        "spelling initial themselves"
      ],
      "can_do_rubric": {
        "3": "all required turns matched with no support beyond replay",
        "2": "all required turns matched; highest support step used ≤ 3 (keyword)",
        "1": "all required turns matched only after a frame or model (step 4–5)",
        "0": "one or more required turns never matched"
      },
      "feedback_examples": {
        "strength": [
          "You kept the conversation going and got the help you needed."
        ],
        "improvement": [
          {
            "when": "repetition turn failed",
            "text": "Use **Can you say that again, please?**"
          },
          {
            "when": "meaning turn failed",
            "text": "Use **What does ... mean?**"
          },
          {
            "when": "help turn failed",
            "text": "Use **Can you help me, please?**"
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
          "A1-C04-L06-S03",
          "A1-C04-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "A1-C04-L06-S02"
        ],
        "weight": 20
      },
      {
        "id": "language_control",
        "screens": [
          "A1-C04-L06-S04"
        ],
        "weight": 20
      },
      {
        "id": "can_do",
        "scenario_id": "A1-C04-AI-02",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "A1-C04-L06-S02"
      ]
    }
  },
  "results": {
    "mastered": {
      "title": "Excellent work",
      "body": "You can keep a simple English conversation going when something is not clear."
    },
    "passed": {
      "title": "You can get help in English",
      "can_do_list": [
        "Ask for repetition or slower English",
        "Ask what a word means",
        "Ask for simple help"
      ],
      "cta": "Continue",
      "secondary_cta": "Review Chapter 4"
    },
    "not_yet": {
      "title": "Almost there",
      "retry_targets": [
        {
          "when": "can_do below 2 because the learner did not ask for repetition or slower speech",
          "trigger": {
            "learner_move": "ask for repetition or slower speech"
          },
          "focus_card": "Can you say that again, please?",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not ask what surname means",
          "trigger": {
            "learner_move": "ask meaning"
          },
          "focus_card": "What does surname mean?",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "can_do below 2 because the learner did not ask for simple help",
          "trigger": {
            "learner_move": "ask for help"
          },
          "focus_card": "Can you help me, please?",
          "retry": "part",
          "cta": "Try that part again"
        },
        {
          "when": "critical instruction-listening item wrong",
          "trigger": {
            "critical_screen": "A1-C04-L06-S02"
          },
          "retry": "micro",
          "cta": "Try that part again"
        },
        {
          "when": "meaning-question item wrong and the other-items threshold is not met",
          "retry": "micro",
          "cta": "Try that part again"
        }
      ]
    }
  }
}
```
