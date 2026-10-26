# A1-C03-L05 — Signing Up with Your Details

Current working revision. Complete learner-facing fields, answer keys and scripts:

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C03-L05",
  "chapter_id": "A1-C03",
  "position": 6,
  "kind": "lesson",
  "title": "Signing Up with Your Details",
  "learner_promise": "Put your name, age, phone number and email together in one short exchange.",
  "micro_objective": "Combine previously learned personal-detail questions and answers in a short sign-up conversation.",
  "estimated_minutes": 8,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "What's your name?",
    "I'm...",
    "My name is...",
    "How old are you?",
    "I'm...",
    "What's your phone number?",
    "It's...",
    "What's your email address?",
    "Is that...?",
    "Yes, that's right."
  ],
  "completion": {
    "title": "Nice work!",
    "ability": "You can give several personal details in one short conversation.",
    "recap": [
      "name",
      "age",
      "phone number",
      "email address"
    ],
    "next_preview": "Next: show what you can do in the Chapter 3 checkpoint.",
    "cta": "Continue"
  },
  "screens": [
    {
      "id": "A1-C03-L05-S01",
      "type": "lesson_opening",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Start",
      "eyebrow": "Chapter 3 · Lesson 6",
      "title": "Signing Up with Your Details",
      "subtitle": "Put your personal details together in one conversation.",
      "image": {
        "id": "a1-c03-l05-s01-hero",
        "aspect": "3:2",
        "brief": "Maya and Alex at a friendly study-group sign-up table, with simple blank forms and phones visible but no readable text. Use the approved Maya and Alex character references. No text in the image.",
        "characters": [
          "maya",
          "alex"
        ]
      },
      "features": [
        "Give several personal details",
        "Understand the right question",
        "Have a short conversation"
      ]
    },
    {
      "id": "A1-C03-L05-S02",
      "type": "dialogue",
      "activity_type": null,
      "support_level": null,
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "title": "A quick sign-up",
      "instruction": "Listen to Alex and Maya.",
      "lines": [
        {
          "speaker": "alex",
          "text": "What's your name?",
          "audio": {
            "text": "What's your name?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "I'm Maya.",
          "audio": {
            "text": "I'm Maya.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "How old are you?",
          "audio": {
            "text": "How old are you?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "I'm 26.",
          "audio": {
            "text": "I'm twenty-six.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "What's your phone number?",
          "audio": {
            "text": "What's your phone number?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "It's 073 520 481.",
          "audio": {
            "text": "It's zero seven three, five two zero, four eight one.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "What's your email address?",
          "audio": {
            "text": "What's your email address?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "It's maya@study.com.",
          "audio": {
            "text": "It's maya at study dot com.",
            "speaker": "maya"
          }
        }
      ]
    },
    {
      "id": "A1-C03-L05-S03",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "You want someone's age. Which question do you ask?",
      "options": [
        {
          "text": "How old are you?",
          "correct": true,
          "feedback": "Yes. **How old are you?** asks for age."
        },
        {
          "text": "What's your phone number?",
          "correct": false,
          "feedback": "That asks for a phone number. For age, ask **How old are you?**"
        },
        {
          "text": "What's your email address?",
          "correct": false,
          "feedback": "That asks for an email address. For age, ask **How old are you?**"
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C03-L05-S04",
      "type": "choice",
      "activity_type": "AT-37",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Which answer is a phone number?",
      "options": [
        {
          "text": "073 520 481",
          "correct": true,
          "feedback": "Yes. This is a phone-number sequence."
        },
        {
          "text": "maya@study.com",
          "correct": false,
          "feedback": "That is an email address."
        },
        {
          "text": "I'm 26.",
          "correct": false,
          "feedback": "That gives an age."
        }
      ],
      "transcript_after": false,
      "max_replays": null
    },
    {
      "id": "A1-C03-L05-S05",
      "type": "reorder",
      "activity_type": "AT-08",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Put the email question in order.",
      "mode": "words",
      "items": [
        "address?",
        "your",
        "What's",
        "email"
      ],
      "correct_orders": [
        [
          "What's",
          "your",
          "email",
          "address?"
        ]
      ],
      "feedback_correct": "Yes. **What's your email address?**",
      "feedback_incorrect": "The question is **What's your email address?**"
    },
    {
      "id": "A1-C03-L05-S06",
      "type": "choice",
      "activity_type": "AT-16",
      "support_level": "S1",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "prompt": "Which detail do you hear?",
      "stimulus": {
        "audio": {
          "text": "It's mia at study dot com.",
          "speaker": "mia"
        }
      },
      "options": [
        {
          "text": "An email address",
          "correct": true,
          "feedback": "Yes. **mia at study dot com** is an email address."
        },
        {
          "text": "An age",
          "correct": false,
          "feedback": "This is an email address."
        },
        {
          "text": "A phone number",
          "correct": false,
          "feedback": "This is an email address."
        }
      ],
      "transcript_after": true,
      "max_replays": null
    },
    {
      "id": "A1-C03-L05-S07",
      "type": "ai_setup",
      "activity_type": null,
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Start conversation",
      "title": "Conversation practice",
      "scenario_id": "A1-C03-AI-01",
      "useful_language": [
        "I'm...",
        "How old are you?",
        "What's your phone number?",
        "What's your email address?"
      ]
    },
    {
      "id": "A1-C03-L05-S08",
      "type": "ai_conversation",
      "activity_type": null,
      "support_level": "S3",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson",
      "scenario_id": "A1-C03-AI-01"
    }
  ],
  "ai_scenarios": [
    {
      "id": "A1-C03-AI-01",
      "mode": "practice",
      "band": "A1-Early",
      "title": "Signing up together",
      "situation": "You and Maya are joining a study group and adding practice details to a contact list.",
      "learner_role": "You are a new study-group member.",
      "goal": "Give your name, age and practice phone number, and confirm the number when Maya checks it. Then give your email address and ask Maya for her phone number.",
      "characters": [
        {
          "id": "maya",
          "role": "Another new study-group member. Friendly, clear, and brief."
        }
      ],
      "support_level": "S3",
      "allowed_language": [
        "Hi.",
        "Hello.",
        "I'm...",
        "My name is...",
        "How old are you?",
        "I'm...",
        "I'm ... years old.",
        "What's your phone number?",
        "It's...",
        "Yes, that's right.",
        "What's your email address?",
        "And you?"
      ],
      "forbidden_topics": [
        "family",
        "jobs",
        "hobbies",
        "addresses",
        "dates"
      ],
      "turns": [
        {
          "speaker": "maya",
          "move": "ask name",
          "text": "Hi. I'm Maya. What's your name?",
          "audio": {
            "text": "Hi. I'm Maya. What's your name?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give name",
            "required": true,
            "accepted": [
              "[(Hi|Hello).] (I'm|I am) {name}.",
              "[(Hi|Hello).] My name is {name}."
            ],
            "near_misses": [
              {
                "pattern": "{name}.",
                "feedback": "Use a full introduction: **I'm Noor.**"
              }
            ],
            "feedback_no_match": "Say your name: **I'm Noor.**",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "move": "ask age",
          "text": "How old are you?",
          "audio": {
            "text": "How old are you?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give age",
            "required": true,
            "accepted": [
              "(I'm|I am) {age}.",
              "(I'm|I am) {age} years old.",
              "{age}."
            ],
            "near_misses": [
              {
                "pattern": "I {age}.",
                "feedback": "Add **am**: **I'm 25.**"
              }
            ],
            "feedback_no_match": "Say a practice age: **I'm 25.**",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "move": "ask phone",
          "text": "What's your phone number?",
          "audio": {
            "text": "What's your phone number?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give phone",
            "required": true,
            "accepted": [
              "(It's|It is) {phone}.",
              "My phone number is {phone}.",
              "{phone}."
            ],
            "near_misses": [
              {
                "pattern": "My phone number {phone}.",
                "feedback": "Add **is**: **My phone number is 071 405 286.**"
              }
            ],
            "feedback_no_match": "Give a practice number: **It's 071 405 286.**",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "move": "check phone",
          "text": "Is that {learner_phone}?",
          "audio": null
        },
        {
          "learner": {
            "move": "confirm phone",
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
                "pattern": "No, (it's|it is) {phone}.",
                "feedback": "Maya has your number right. Say: **Yes, that's right.**"
              },
              {
                "pattern": "[Yes,] that right.",
                "feedback": "Add **'s**: **Yes, that's right.**"
              }
            ],
            "feedback_no_match": "Maya has your number right. Say: **Yes, that's right.**"
          }
        },
        {
          "speaker": "maya",
          "move": "ask email",
          "text": "What's your email address?",
          "audio": {
            "text": "What's your email address?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give email",
            "required": true,
            "accepted": [
              "(It's|It is) {email}.",
              "My email address is {email}.",
              "{email}."
            ],
            "near_misses": [
              {
                "pattern": "My email address {email}.",
                "feedback": "Add **is**: **My email address is maya@study.com.**"
              }
            ],
            "feedback_no_match": "Give a practice email: **It's maya@study.com.**",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "move": "invite learner question",
          "text": "Now you can contact me too.",
          "audio": {
            "text": "Now you can contact me too.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask Maya phone number",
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
            "feedback_no_match": "Ask Maya: **What's your phone number?**",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "move": "give phone number",
          "text": "It's 073 520 481.",
          "audio": {
            "text": "It's zero seven three, five two zero, four eight one.",
            "speaker": "maya"
          }
        }
      ],
      "off_script": [
        {
          "when": "learner gives extra correct language from Chapters 1 to 3",
          "response": "accept the extra information and continue"
        },
        {
          "when": "learner uses a real-looking phone number or email address",
          "response": "accept it without commenting on whether it is real"
        },
        {
          "when": "learner is silent or says something unrelated",
          "response": "follow the normal practice support ladder"
        }
      ],
      "success_criteria": [
        "learner gave a name",
        "learner gave an age",
        "learner gave a phone number",
        "learner gave an email address",
        "learner asked Maya for her phone number"
      ],
      "not_required": [
        "using real personal information",
        "using the long forms What is or I am"
      ],
      "feedback_examples": {
        "strength": [
          "You gave several personal details and asked for a contact number."
        ],
        "improvement": [
          {
            "when": "age turn did not match",
            "text": "Use **I'm...** to say an age."
          },
          {
            "when": "phone turn did not match",
            "text": "Say the phone number after **It's...**"
          },
          {
            "when": "confirmation turn did not match",
            "text": "When a number is right, say **Yes, that's right.**"
          },
          {
            "when": "email turn did not match",
            "text": "Use **at** and **dot** when you say an email address."
          },
          {
            "when": "phone question did not match",
            "text": "Ask **What's your phone number?**"
          }
        ]
      }
    }
  ]
}
```
