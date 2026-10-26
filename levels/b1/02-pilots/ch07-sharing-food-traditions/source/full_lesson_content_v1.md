# Sharing Food Traditions

Full authoring drafts; exact original activities, keys, scripts and feedback. Current player/media/analytic validation pending.


## B1-C07-L01 — A Dish with a Story

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L01",
  "chapter_id": "B1-C07",
  "position": 1,
  "kind": "lesson",
  "title": "A Dish with a Story",
  "learner_promise": "Explain when a dish is eaten and what it means to a person or family",
  "micro_objective": "Explain when a dish is eaten and what it means to a person or family",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "family recipe / homemade",
      "traditionally / on special occasions",
      "reminds me of"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Explain when a dish is eaten and what it means to a person or family",
    "recap": [
      "family recipe / homemade",
      "traditionally / on special occasions",
      "reminds me of"
    ],
    "next_preview": "Next: How We Used to Prepare It",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "A Dish with a Story",
      "subtitle": "Explain a food custom without speaking for a whole country.",
      "id": "B1-C07-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A bowl at the neighbourhood meal",
      "instruction": "These are invented family stories. Homemade means made at home, rather than bought ready-made.",
      "lines": [
        {
          "speaker": "maya",
          "text": "What have you brought to the meal?",
          "audio": {
            "text": "What have you brought to the meal?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "A homemade vegetable soup. It’s a family recipe.",
          "audio": {
            "text": "A homemade vegetable soup. It’s a family recipe.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "When do you eat it?",
          "audio": {
            "text": "When do you eat it?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Traditionally, my family makes it on special occasions, like a birthday meal. The smell reminds me of my grandfather.",
          "audio": {
            "text": "Traditionally, my family makes it on special occasions, like a birthday meal. The smell reminds me of my grandfather.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "So it has a story as well as a flavour.",
          "audio": {
            "text": "So it has a story as well as a flavour.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Yes. Other families make it differently. This is just our version.",
          "audio": {
            "text": "Yes. Other families make it differently. This is just our version.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C07-L01-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Make the custom specific",
      "phrases": [
        {
          "text": "It’s a family recipe.",
          "audio": {
            "text": "It’s a family recipe.",
            "speaker": "narrator"
          }
        },
        {
          "text": "We make it at home: it’s homemade.",
          "audio": {
            "text": "We make it at home: it’s homemade.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Traditionally, my family eats it on special occasions.",
          "audio": {
            "text": "Traditionally, my family eats it on special occasions.",
            "speaker": "narrator"
          }
        },
        {
          "text": "It reminds me of my grandfather.",
          "audio": {
            "text": "It reminds me of my grandfather.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Traditionally describes a practice passed on over time; name the family or group you mean. On special occasions means at particular celebrations or events, not every ordinary day. Reminds me of connects a present thing with a memory.",
      "id": "B1-C07-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which statement accurately keeps the scope of Alex’s story?",
      "options": [
        {
          "text": "His family makes its soup for particular celebrations.",
          "correct": true,
          "feedback": "He describes his family’s version."
        },
        {
          "text": "Everyone in his country eats identical soup.",
          "correct": false,
          "feedback": "He explicitly says other families make it differently."
        },
        {
          "text": "He has never eaten the soup before.",
          "correct": false,
          "feedback": "It reminds him of his grandfather."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L01-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Connect a dish with a memory",
      "prompt": "Complete: “This bread reminds me ___ my grandmother.”",
      "accepted": [
        "of"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **of**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C07-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "The meal is cooked at home. Which word fits?",
      "options": [
        {
          "text": "homemade",
          "correct": true,
          "feedback": "Homemade means made at home."
        },
        {
          "text": "a booking reference",
          "correct": false,
          "feedback": "That identifies a reservation, not food preparation."
        },
        {
          "text": "optional",
          "correct": false,
          "feedback": "That concerns a choice, not where food was made."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Ask about a different dish",
      "situation": "Practice profile: you bring homemade bread; your family eats it at weekend gatherings; it reminds you of your aunt.",
      "goal": "Explain what it is, when you eat it and the memory.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What is your dish?",
          "audio": {
            "text": "What is your dish?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "name the homemade dish",
            "required": true,
            "accepted": [
              "[It’s|It is] homemade bread.",
              "(I have|I’ve) brought homemade bread."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It’s homemade bread.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "When do you eat it?",
          "audio": {
            "text": "When do you eat it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "name the occasion",
            "required": true,
            "accepted": [
              "We eat it at weekend gatherings.",
              "At weekend gatherings."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We eat it at weekend gatherings.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What does it remind you of?",
          "audio": {
            "text": "What does it remind you of?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "connect a memory",
            "required": true,
            "accepted": [
              "It reminds me of my aunt.",
              "My aunt."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **It reminds me of my aunt.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C07-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "A short introduction for a visitor",
      "prompt": "Write three or four sentences introducing a real or invented dish. State whose custom it is, when it is eaten, and what it means to the person.",
      "stimulus": {
        "text": "You can invent the family and occasion. Avoid claiming that all people in a country follow one custom."
      },
      "secondary_text": "Self/teacher review: dish identified; specific family/group and occasion; memory phrase accurate; no unsupported universal claim. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "This is my family’s homemade rice dish. We make it for a birthday meal. It reminds me of my uncle because we cook together. Other families have different versions.",
      "review_criteria": [
        "dish identified",
        "specific family/group and occasion",
        "memory phrase accurate",
        "no unsupported universal claim"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L01-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C07-L02 — How We Used to Prepare It

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L02",
  "chapter_id": "B1-C07",
  "position": 2,
  "kind": "lesson",
  "title": "How We Used to Prepare It",
  "learner_promise": "Contrast repeated past practices with present customs",
  "micro_objective": "Contrast repeated past practices with present customs",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "used to + base verb",
      "didn’t use to + base verb",
      "past repeated habit versus one finished event"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Contrast repeated past practices with present customs",
    "recap": [
      "used to + base verb",
      "didn’t use to + base verb",
      "past repeated habit versus one finished event"
    ],
    "next_preview": "Next: Explaining the Recipe to a Visitor",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "How We Used to Prepare It",
      "subtitle": "Contrast an old repeated practice with what happens now.",
      "id": "B1-C07-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "A recipe that changed",
      "instruction": "Listen for a repeated past habit, not one event.",
      "lines": [
        {
          "speaker": "alex",
          "text": "We used to cook the soup over a small outdoor fire. Now we use a cooker.",
          "audio": {
            "text": "We used to cook the soup over a small outdoor fire. Now we use a cooker.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Did you use to make it every week?",
          "audio": {
            "text": "Did you use to make it every week?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "No, we didn’t use to make it often. We only made it for celebrations.",
          "audio": {
            "text": "No, we didn’t use to make it often. We only made it for celebrations.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What about now?",
          "audio": {
            "text": "What about now?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Now we make a small pot on ordinary weekends too.",
          "audio": {
            "text": "Now we make a small pot on ordinary weekends too.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C07-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Then and now",
      "items": [
        {
          "label": "Repeated past, changed now",
          "text": "We used to cook outside. Now we cook indoors.",
          "audio": {
            "text": "We used to cook outside. Now we cook indoors.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Past negative",
          "text": "We didn’t use to make it every week.",
          "audio": {
            "text": "We didn’t use to make it every week.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Past question",
          "text": "Did you use to make it every week?",
          "audio": {
            "text": "Did you use to make it every week?",
            "speaker": "narrator"
          }
        },
        {
          "label": "Single finished occasion",
          "text": "We cooked it last Sunday.",
          "audio": {
            "text": "We cooked it last Sunday.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Use used to + base verb for a past habit or state that contrasts with now. After did/didn’t, use use to in these standard written forms. A single event last Sunday needs past simple; used to does not mean every past action.",
      "id": "B1-C07-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which fits a repeated past practice that changed?",
      "options": [
        {
          "text": "We used to make bread by hand. Now we use a machine.",
          "correct": true,
          "feedback": "The contrast is between past and current habits."
        },
        {
          "text": "We used to make bread once at 10:00 yesterday.",
          "correct": false,
          "feedback": "A single dated event calls for past simple here."
        },
        {
          "text": "We are use to make bread.",
          "correct": false,
          "feedback": "That does not form the taught past-habit pattern."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the base form after didn’t",
      "prompt": "Complete: “We didn’t ___ to add sugar.”",
      "accepted": [
        "use"
      ],
      "near_misses": [
        {
          "pattern": "used",
          "feedback": "After didn’t, write **use to** in this pattern."
        }
      ],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **use**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C07-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "reorder",
      "activity_type": "AT-08",
      "prompt": "Describe the old habit.",
      "mode": "words",
      "items": [
        "used",
        "to",
        "cook",
        "outside",
        "My",
        "family"
      ],
      "correct_orders": [
        [
          "My",
          "family",
          "used",
          "to",
          "cook",
          "outside"
        ]
      ],
      "feedback_correct": "My family used to cook outside",
      "feedback_incorrect": "Use: **My family used to cook outside**.",
      "id": "B1-C07-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Past-habit phrase",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "We used to cook outside, but we didn’t use to eat there.",
        "audio": {
          "text": "We used to cook outside, but we didn’t use to eat there.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "We **USED TO COOK** outside | but we **DIDN’T USE TO EAT** there."
      },
      "tip": "Used to often sounds like a connected phrase. Keep the negative didn’t audible. The standard written negative is didn’t use to; do not try to judge the spelling from the final sound alone.",
      "record": true,
      "accepted": [
        "We used to cook outside, but we didn’t use to eat there."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C07-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "An old bread-making routine",
      "situation": "New facts: family made bread every Friday in the past; no machine then; now a machine is used on Sundays.",
      "goal": "Give a past habit, a negative and the current routine.",
      "turns": [
        {
          "speaker": "maya",
          "text": "When did your family make bread in the past?",
          "audio": {
            "text": "When did your family make bread in the past?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give repeated past habit",
            "required": true,
            "accepted": [
              "We used to make bread every Friday."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We used to make bread every Friday.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Did you use a machine?",
          "audio": {
            "text": "Did you use a machine?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give past negative",
            "required": true,
            "accepted": [
              "No [we didn’t].",
              "We didn’t use to use a machine."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We didn’t use to use a machine.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What happens now?",
          "audio": {
            "text": "What happens now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give present custom",
            "required": true,
            "accepted": [
              "Now we use a machine on Sundays.",
              "We use a machine on Sundays now."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Now we use a machine on Sundays.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C07-L02-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Explain a real or invented change",
      "prompt": "Write a short then/now comparison. Include a repeated old practice, something people did not do, and a current custom.",
      "stimulus": {
        "text": "Choose food preparation or meal occasions. Do not use be used to or get used to; those meanings are for later study."
      },
      "secondary_text": "Self/teacher review: used to refers to repeated past; didn’t use to plus base verb; present simple for current custom. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "We used to make a large pot for every family visit. We didn’t use to make small portions. Now we cook a smaller amount and make it more often.",
      "review_criteria": [
        "used to refers to repeated past",
        "didn’t use to plus base verb",
        "present simple for current custom"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L02-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C07-L03 — Explaining the Recipe to a Visitor

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L03",
  "chapter_id": "B1-C07",
  "position": 3,
  "kind": "lesson",
  "title": "Explaining the Recipe to a Visitor",
  "learner_promise": "Give a comprehensible process and answer ingredient or timing questions",
  "micro_objective": "Give a comprehensible process and answer ingredient or timing questions",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "clear process steps recycled",
      "answer ingredient and timing questions"
    ],
    "exposure": [
      "is served with: fixed receptive phrase; active serve it with is sufficient"
    ]
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Give a comprehensible process and answer ingredient or timing questions",
    "recap": [
      "clear process steps recycled",
      "answer ingredient and timing questions",
      "is served with [receptive phrase only]"
    ],
    "next_preview": "Next: A Food Memory in Writing",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Explaining the Recipe to a Visitor",
      "subtitle": "Give enough detail for a visitor to understand the dish.",
      "id": "B1-C07-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A simple recipe card",
      "explanation": "Practice vegetable soup: chopped carrots and potatoes, cooked beans, water and a little oil. First, put the vegetables, water and oil in a pot. Then cook for 20 minutes. Add the cooked beans and heat for five more minutes. Finally, serve with bread. This language-practice card is a description of the family’s recipe.",
      "note": "",
      "id": "B1-C07-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "When are the cooked beans added?",
      "options": [
        {
          "text": "After the vegetables cook for 20 minutes.",
          "correct": true,
          "feedback": "The card says add them after that first stage."
        },
        {
          "text": "Only after everyone finishes eating.",
          "correct": false,
          "feedback": "They are part of the soup before serving."
        },
        {
          "text": "Before any vegetables go into the pot.",
          "correct": false,
          "feedback": "That reverses the card’s order."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L03-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Make the sequence easy to follow",
      "phrases": [
        {
          "text": "First, put the vegetables in the pot.",
          "audio": {
            "text": "First, put the vegetables in the pot.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Then cook for 20 minutes.",
          "audio": {
            "text": "Then cook for 20 minutes.",
            "speaker": "narrator"
          }
        },
        {
          "text": "After that, add the cooked beans.",
          "audio": {
            "text": "After that, add the cooked beans.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Finally, serve it with bread.",
          "audio": {
            "text": "Finally, serve it with bread.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "These cooking instructions return from A2. The phrase It is served with bread may appear in a description: the family serves it with bread. Recognise that fixed phrase; you do not need a general passive system or that exact form to explain the recipe.",
      "id": "B1-C07-L03-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep duration separate from order",
      "prompt": "Complete the phrase for a length of cooking time: “Cook ___ 20 minutes.”",
      "accepted": [
        "for"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **for**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C07-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "A visitor asks “Does it contain potatoes?” Which answer uses the card?",
      "options": [
        {
          "text": "Yes, it contains potatoes.",
          "correct": true,
          "feedback": "Potatoes are listed."
        },
        {
          "text": "No, potatoes are not in this version.",
          "correct": false,
          "feedback": "That contradicts the recipe card."
        },
        {
          "text": "Every version in every family has the same ingredients.",
          "correct": false,
          "feedback": "The card describes only this version."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Explain a different card",
      "situation": "New practice card: tomato sauce; tomatoes/oil/onion; cook vegetables 15 minutes, then add water and cook five minutes; serve with rice.",
      "goal": "Answer an ingredient question and a sequence question.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Does this version contain beans?",
          "audio": {
            "text": "Does this version contain beans?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "answer ingredient question",
            "required": true,
            "accepted": [
              "No [it doesn’t].",
              "This version doesn’t contain beans."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, it doesn’t.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "When do you add the water?",
          "audio": {
            "text": "When do you add the water?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give the step accurately",
            "required": true,
            "accepted": [
              "After (fifteen|15) minutes.",
              "We add the water after (fifteen|15) minutes."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We add the water after fifteen minutes.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What do you serve it with?",
          "audio": {
            "text": "What do you serve it with?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give serving detail",
            "required": true,
            "accepted": [
              "[We serve it] with rice.",
              "Rice."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We serve it with rice.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C07-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Explain without reading every line",
      "prompt": "Use the first soup card to give a short oral explanation. A partner asks an unprepared ingredient or timing question. Answer from the card.",
      "stimulus": {
        "text": "A partner can ask about the order, listed ingredients or serving. Do not invent information not on the card."
      },
      "secondary_text": "Self/teacher review: stages and total sequence clear; actual question answered; serving detail accurate; no universal recipe claim. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "First we cook the vegetables for 20 minutes. Then we add the cooked beans and heat them for five more minutes. Finally, we serve the soup with bread.",
      "review_criteria": [
        "stages and total sequence clear",
        "actual question answered",
        "serving detail accurate",
        "no universal recipe claim"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C07-L04 — A Food Memory in Writing

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L04",
  "chapter_id": "B1-C07",
  "position": 4,
  "kind": "lesson",
  "title": "A Food Memory in Writing",
  "learner_promise": "Connect a food tradition, a past habit and a present-day change in a short account",
  "micro_objective": "Connect a food tradition, a past habit and a present-day change in a short account",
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
    "ability": "Connect a food tradition, a past habit and a present-day change in a short account",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Sharing at a Community Meal",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "A Food Memory in Writing",
      "subtitle": "Connect meaning, preparation and a change over time.",
      "id": "B1-C07-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A short food memory",
      "explanation": "My aunt’s homemade bread reminds me of family visits. We used to make it only for celebrations, and we didn’t use to make small loaves. Now we make a little bread on ordinary Saturdays too. First we mix the ingredients, then we shape the bread and bake it. Finally, we serve it with soup. This is our family’s version, not the only way to make it.",
      "note": "",
      "id": "B1-C07-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence states a past/current change?",
      "options": [
        {
          "text": "We used to make it only for celebrations; now we make it on Saturdays too.",
          "correct": true,
          "feedback": "The frequency and occasion have changed."
        },
        {
          "text": "The bread is homemade.",
          "correct": false,
          "feedback": "That describes where it is made, without a time contrast."
        },
        {
          "text": "It is served with soup.",
          "correct": false,
          "feedback": "That gives a serving detail."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Give the reader a clear thread",
      "explanation": "Introduce the dish and personal meaning. Explain one past/current change and the main preparation steps. Use a few relevant details, not an unsupported history of a whole country. Keep first/then/finally in the actual order.",
      "note": "",
      "id": "B1-C07-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Edit the past-habit form",
      "prompt": "Rewrite: “We didn’t used to make it often.”",
      "accepted": [
        "We didn’t use to make it often."
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **We didn’t use to make it often.**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C07-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a different food memory",
      "prompt": "Write a short account for a community-meal page. Use your own invented family or the new card.",
      "stimulus": {
        "text": "New card: lemon rice; reminds you of a cousin; past = only at summer gatherings, cooked outside; now = small indoor meals; cook rice, add lemon and cooked peas, serve with salad."
      },
      "secondary_text": "Self/teacher review: meaning and specific group; past/current habit contrast; clear main process; coherent account for a visitor. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Our lemon rice reminds me of my cousin. We used to cook it outside only at summer gatherings. Now we make small meals indoors too. First we cook the rice, then we add lemon and cooked peas. Finally, we serve it with salad. It is a simple family recipe, and other families make it differently.",
      "review_criteria": [
        "meaning and specific group",
        "past/current habit contrast",
        "clear main process",
        "coherent account for a visitor"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Revise one confusing detail",
      "prompt": "A partner asks about a vague word or a missing step. Revise your account and explain what became clearer.",
      "stimulus": {
        "text": "Do not change the card’s order or turn a family memory into a universal claim."
      },
      "secondary_text": "Self/teacher review: revision answers the real question; time/process order preserved; meaning clarified. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Before: We add them later. After: We add the cooked peas after the rice is ready. The revision makes them and later clear.",
      "review_criteria": [
        "revision answers the real question",
        "time/process order preserved",
        "meaning clarified"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L04-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C07-L05 — Sharing at a Community Meal

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L05",
  "chapter_id": "B1-C07",
  "position": 5,
  "kind": "lesson",
  "title": "Sharing at a Community Meal",
  "learner_promise": "Explain a dish and adapt the explanation after an unfamiliarity question",
  "micro_objective": "Explain a dish and adapt the explanation after an unfamiliarity question",
  "estimated_minutes": 16,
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
    "ability": "Explain a dish and adapt the explanation after an unfamiliarity question",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Introducing a Different Tradition",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Sharing at a Community Meal",
      "subtitle": "Adapt your explanation to what a visitor does not know.",
      "id": "B1-C07-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "One word needs explaining",
      "instruction": "Listen for a request that targets the unfamiliar word.",
      "lines": [
        {
          "speaker": "alex",
          "text": "This is my family’s homemade bean dish.",
          "audio": {
            "text": "This is my family’s homemade bean dish.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "What do you mean by homemade?",
          "audio": {
            "text": "What do you mean by homemade?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "We make it at home instead of buying it ready-made.",
          "audio": {
            "text": "We make it at home instead of buying it ready-made.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Did you always make it this way?",
          "audio": {
            "text": "Did you always make it this way?",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "We used to cook one large pot for celebrations. Now we make smaller amounts at weekends too.",
          "audio": {
            "text": "We used to cook one large pot for celebrations. Now we make smaller amounts at weekends too.",
            "speaker": "alex"
          }
        }
      ],
      "id": "B1-C07-L05-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which response actually explains homemade?",
      "options": [
        {
          "text": "We make it at home instead of buying it ready-made.",
          "correct": true,
          "feedback": "It replaces the unfamiliar word with a simple explanation."
        },
        {
          "text": "It is homemade because it is homemade.",
          "correct": false,
          "feedback": "That repeats the same unclear word."
        },
        {
          "text": "It is the only correct national recipe.",
          "correct": false,
          "feedback": "That neither explains the word nor fits the family-specific claim."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C07-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A visitor at a new table",
      "situation": "Practice facts: homemade rice and beans; past = made only on birthdays; now = made on many weekends; serve with tomato salad.",
      "goal": "Explain a term, contrast habits and answer a serving question.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What do you mean by homemade?",
          "audio": {
            "text": "What do you mean by homemade?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain the term",
            "required": true,
            "accepted": [
              "We make it at home [instead of buying it ready-made].",
              "It means [we make it] at home."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We make it at home instead of buying it ready-made.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "When did you use to eat it?",
          "audio": {
            "text": "When did you use to eat it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state past occasion",
            "required": true,
            "accepted": [
              "We used to eat it [only] on birthdays.",
              "On birthdays."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We used to eat it only on birthdays.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "And now?",
          "audio": {
            "text": "And now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "state current custom",
            "required": true,
            "accepted": [
              "Now we (make|eat) it on many weekends."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Now we eat it on many weekends.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What do you serve with it?",
          "audio": {
            "text": "What do you serve with it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give accompaniment",
            "required": true,
            "accepted": [
              "[We serve it with] tomato salad."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We serve it with tomato salad.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C07-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Explain to a real listener",
      "prompt": "Choose an invented dish, prepare five keywords and speak to a partner who has not seen your card. Respond to one unprepared question and clarify one term.",
      "stimulus": {
        "text": "Include meaning, process and a past/current difference without reading a full script."
      },
      "secondary_text": "Self/teacher review: listener can identify the dish and custom; actual clarification addressed; past/current contrast accurate; process understandable. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No single answer: the partner should be able to retell the occasion, main steps and what changed.",
      "review_criteria": [
        "listener can identify the dish and custom",
        "actual clarification addressed",
        "past/current contrast accurate",
        "process understandable"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```


## B1-C07-L06 — Introducing a Different Tradition

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C07-L06",
  "chapter_id": "B1-C07",
  "position": 6,
  "kind": "checkpoint",
  "title": "Introducing a Different Tradition",
  "learner_promise": "Explain a fresh food custom and its past/current difference to a new visitor",
  "micro_objective": "Explain a fresh food custom and its past/current difference to a new visitor",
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
    "ability": "Explain a fresh food custom and its past/current difference to a new visitor",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Giving Advice and Building Healthier Habits",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Introducing a Different Tradition",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C07-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which sentence describes a past habit that changed?",
      "options": [
        {
          "text": "We used to cook outdoors, but now we cook indoors.",
          "correct": true,
          "feedback": "It contrasts repeated past and current practice."
        },
        {
          "text": "We cooked it once yesterday.",
          "correct": false,
          "feedback": "That is one completed event."
        },
        {
          "text": "We cook it every Sunday now.",
          "correct": false,
          "feedback": "That gives only the current routine."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C07-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which account matches this family’s change?",
      "options": [
        {
          "text": "They used to make the soup only in winter; now they make it all year and serve it with rice.",
          "correct": true,
          "feedback": "All three facts match."
        },
        {
          "text": "They still make it only in winter and serve it with bread.",
          "correct": false,
          "feedback": "Both current frequency and accompaniment differ."
        },
        {
          "text": "Every family makes this exact soup every day.",
          "correct": false,
          "feedback": "The speaker explicitly limits the story to one family."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "This tomato soup is my family’s version. We used to make it only in winter, but now we make it all year. First we cook tomatoes and onions, then we add water. We serve it with rice. It reminds me of my grandfather.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C07-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "A past negative",
      "prompt": "Complete: “They didn’t ___ to make small portions.”",
      "accepted": [
        "use"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **use**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C07-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "A visitor asks what an unfamiliar ingredient is. What is the useful first response?",
      "options": [
        {
          "text": "Explain it in familiar words or show which ingredient the card means.",
          "correct": true,
          "feedback": "That addresses the actual meaning problem."
        },
        {
          "text": "Repeat the unfamiliar word more loudly without explanation.",
          "correct": false,
          "feedback": "Loudness does not solve an unfamiliar meaning."
        },
        {
          "text": "Tell the visitor all families use it in the same way.",
          "correct": false,
          "feedback": "That does not explain the ingredient and overgeneralises."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C07-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C07-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C07-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different bread custom",
      "scenario_id": "B1-C07-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C07-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "A new food account",
      "prompt": "Write a short visitor-friendly account from the new card.",
      "stimulus": {
        "text": "Herb potatoes; family used to make them only for spring picnics, now makes them for ordinary Sunday lunches; boil potatoes, add herbs and oil, serve warm; reminds the speaker of a sister."
      },
      "secondary_text": "Self/teacher review: specific tradition/meaning; past/current contrast; order of steps; no invented national history. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Our herb potatoes remind me of my sister. We used to make them only for spring picnics, but now we eat them at ordinary Sunday lunches. First we boil the potatoes. Then we add herbs and oil and serve them warm. This is our family’s version.",
      "review_criteria": [
        "specific tradition/meaning",
        "past/current contrast",
        "order of steps",
        "no invented national history"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Introduce an unseen custom",
      "prompt": "Partner supplies a different fictional food card with process, occasion and a past/current change. Explain it and answer an unprepared question.",
      "stimulus": {
        "text": "Do not reuse the soup or flatbread facts."
      },
      "secondary_text": "Self/teacher review: facts accurate; used to contrasts with present; question answered from card; unclear detail clarified. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. The partner checks your explanation against the actual new card.",
      "review_criteria": [
        "facts accurate",
        "used to contrasts with present",
        "question answered from card",
        "unclear detail clarified"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C07-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C07-SC-01",
      "title": "A different bread custom",
      "situation": "Invented family card: flatbread; past = made outside only at autumn gatherings; now = small batches indoors on Sundays; mix flour and water, shape, cook, serve with vegetable soup; reminds you of your aunt.",
      "learner_role": "A contributor introducing a dish to Maya.",
      "goal": "Explain the dish, past/current change, process and personal meaning.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What did your family use to do?",
          "audio": {
            "text": "What did your family use to do?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give past custom",
            "required": true,
            "accepted": [
              "We used to make flatbread outside [only] at autumn gatherings."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We used to make flatbread outside at autumn gatherings.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What happens now?",
          "audio": {
            "text": "What happens now?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give current custom",
            "required": true,
            "accepted": [
              "Now we make small batches indoors on Sundays."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Now we make small batches indoors on Sundays.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "How do you prepare it?",
          "audio": {
            "text": "How do you prepare it?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give ordered process",
            "required": true,
            "accepted": [
              "First we mix flour and water then we shape [it] and cook [it]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **First we mix flour and water, then we shape it and cook it.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "What do you serve it with, and what does it remind you of?",
          "audio": {
            "text": "What do you serve it with, and what does it remind you of?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give serving and memory",
            "required": true,
            "accepted": [
              "We serve it with vegetable soup [and] it reminds me of my aunt."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **We serve it with vegetable soup, and it reminds me of my aunt.**. Clear alternatives may also work; these patterns are limited.",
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
        "give past custom",
        "give current custom",
        "give ordered process",
        "give serving and memory"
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
          "B1-C07-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C07-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C07-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C07-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C07-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C07-L06-S03"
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
            "critical_screen": "B1-C07-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "give past custom"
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
