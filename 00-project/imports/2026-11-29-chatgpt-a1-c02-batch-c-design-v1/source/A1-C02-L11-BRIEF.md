# A1-C02-L11 — Asking About a Group
Position 10. Ask about groups, check shared facts and report the right information.
Estimated 15–21 minutes; design estimate only. No new core lexical targets.

## Ownership and prerequisites
Ask about groups, confirm or correct plural third-person facts.
Prerequisite: A1-C02-L10. L04 singular facts; L09 group facts; L03 confirmation/correction; L08 group perspective; L01/L02 origins; L06 roles; L07 nationality; C01 social moves.
New chunks: Who are they?; Where are they from?; Are they [fact]?; Yes, they are.; No, they aren't.; They're not [fact].; They aren't [fact].
Grammar records: EMP-A1-U01-GR-021, EMP-A1-U01-GR-023
Competencies: LC-A1-U01-COMP-11, LC-A1-U01-COMP-12, LC-A1-U01-COMP-18

## Sequence and authored content

### A1-C02-L11-S01 — Asking About a Group (lesson_opening)
```json
{
  "prompt": "Ask about groups, check shared facts and report the right information.",
  "optional_ar": "اسأل عن المجموعات وتحقّق من المعلومات المشتركة واذكر الصحيح منها."
}
```

### A1-C02-L11-S02 — Two visitors (dialogue)
```json
{
  "lines": [
    {
      "speaker": "maya",
      "text": "Who are they?",
      "audio": {
        "speaker": "maya",
        "text": "Who are they?"
      }
    },
    {
      "speaker": "alex",
      "text": "They're Ben and Ada.",
      "audio": {
        "speaker": "alex",
        "text": "They're Ben and Ada."
      }
    },
    {
      "speaker": "maya",
      "text": "Where are they from?",
      "audio": {
        "speaker": "maya",
        "text": "Where are they from?"
      }
    },
    {
      "speaker": "alex",
      "text": "They're from China.",
      "audio": {
        "speaker": "alex",
        "text": "They're from China."
      }
    }
  ],
  "optional_ar": "تسأل مايا عن شخصين وبلدهما المشترك.",
  "evidence": "supported input",
  "role_facts": {
    "Group": "A (two visitors)"
  },
  "note": "No individual nationality is inferred.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S03 — One person or a group (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "Who is she?",
      "audio": {
        "speaker": "narrator",
        "text": "Who is she?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Who are they?",
      "audio": {
        "speaker": "narrator",
        "text": "Who are they?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Where is she from?",
      "audio": {
        "speaker": "narrator",
        "text": "Where is she from?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Where are they from?",
      "audio": {
        "speaker": "narrator",
        "text": "Where are they from?"
      }
    }
  ],
  "note": "For two or more people, use are they.",
  "optional_ar": "عند السؤال عن شخصين أو أكثر نستخدم are they.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L11-S04 — Same group, different questions (pattern_explorer)
```json
{
  "layout": "perspective",
  "participants": [
    {
      "speaker": "maya",
      "facts": []
    },
    {
      "speaker": "mia",
      "facts": []
    },
    {
      "speaker": "alex",
      "facts": []
    },
    {
      "speaker": "leo",
      "facts": []
    }
  ],
  "groups": [
    {
      "id": "g",
      "members": [
        "maya",
        "mia"
      ],
      "facts": [
        {
          "label": "Room",
          "value": "Room B",
          "meaning": "الغرفة"
        }
      ]
    }
  ],
  "models": [
    {
      "id": "inside",
      "speaker": "maya",
      "addressee": [
        "alex"
      ],
      "referent": [
        "maya",
        "mia"
      ],
      "lines": [
        {
          "speaker": "maya",
          "text": "Are we in Room B?",
          "audio": {
            "speaker": "maya",
            "text": "Are we in Room B?"
          }
        }
      ]
    },
    {
      "id": "address",
      "speaker": "alex",
      "addressee": [
        "maya",
        "mia"
      ],
      "referent": [
        "maya",
        "mia"
      ],
      "lines": [
        {
          "speaker": "alex",
          "text": "Are you in Room B?",
          "audio": {
            "speaker": "alex",
            "text": "Are you in Room B?"
          }
        }
      ]
    },
    {
      "id": "outside",
      "speaker": "leo",
      "addressee": [
        "alex"
      ],
      "referent": [
        "maya",
        "mia"
      ],
      "lines": [
        {
          "speaker": "leo",
          "text": "Are they in Room B?",
          "audio": {
            "speaker": "leo",
            "text": "Are they in Room B?"
          }
        }
      ]
    }
  ],
  "note": "The group stays the same. Change who is speaking and who is listening.",
  "optional_ar": "المجموعة نفسها، لكن السؤال يتغير حسب المتحدّث والمخاطَب.",
  "evidence": "exploration only",
  "design_note": "Room assignment check; same two people and same room, three different perspectives. No redundant generic image."
}
```

### A1-C02-L11-S05 — Ask about the group (choice)
```json
{
  "prompt": "You want their names. Choose the question.",
  "options": [
    {
      "text": "Who is he?",
      "correct": false,
      "feedback": "That asks about one person."
    },
    {
      "text": "Who are they?",
      "correct": true,
      "feedback": "Correct. Ask about the group."
    },
    {
      "text": "Where are they from?",
      "correct": false,
      "feedback": "That asks about origin."
    }
  ],
  "role_facts": {
    "Group": "B (two visitors)",
    "Names": "?"
  },
  "optional_ar": "اسأل عن اسمي الزائرين.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S06 — Ask about their origin (reorder)
```json
{
  "prompt": "Make the question.",
  "tokens": [
    "they",
    "from",
    "Where",
    "are",
    "?"
  ],
  "correct_order": [
    "Where",
    "are",
    "they",
    "from",
    "?"
  ],
  "optional_ar": "رتّب السؤال.",
  "feedback_success": "Well done.",
  "feedback_no_match": "Check the word order."
}
```

### A1-C02-L11-S07 — Ask about their names (speaking)
```json
{
  "prompt": "Ask who the two visitors are.",
  "role_facts": {
    "Group": "Two visitors",
    "Names": "?"
  },
  "optional_ar": "اسأل عن هوية الزائرين.",
  "accepted": [
    "Who are they?"
  ],
  "near_misses": [
    {
      "pattern": "Who is he?",
      "feedback": "Ask about both visitors."
    },
    {
      "pattern": "Who is they?",
      "feedback": "Use are with they."
    },
    {
      "pattern": "Where are they from?",
      "feedback": "Ask who they are."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S08 — Check a group fact (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "They are students.",
      "audio": {
        "speaker": "narrator",
        "text": "They are students."
      }
    },
    {
      "speaker": "narrator",
      "text": "Are they students?",
      "audio": {
        "speaker": "narrator",
        "text": "Are they students?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Yes, they are.",
      "audio": {
        "speaker": "narrator",
        "text": "Yes, they are."
      }
    },
    {
      "speaker": "narrator",
      "text": "No, they aren't.",
      "audio": {
        "speaker": "narrator",
        "text": "No, they aren't."
      }
    }
  ],
  "note": "Put are before they. Use the full form in a positive short answer.",
  "optional_ar": "تأتي are قبل they في السؤال. في الإجابة القصيرة المثبتة استخدم الصيغة الكاملة.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L11-S09 — Choose the short answer (choice)
```json
{
  "prompt": "Are they teachers?",
  "options": [
    {
      "text": "Yes, they are.",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "Yes, they're.",
      "correct": false,
      "feedback": "Use the full form: Yes, they are."
    },
    {
      "text": "Yes, we are.",
      "correct": false,
      "feedback": "Talk about the other group."
    }
  ],
  "role_facts": {
    "Group": "Two visitors",
    "Both roles": "Teachers"
  },
  "optional_ar": "اختر الإجابة القصيرة المناسبة.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S10 — Say what is not right (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "They aren't teachers.",
      "audio": {
        "speaker": "narrator",
        "text": "They aren't teachers."
      }
    },
    {
      "speaker": "narrator",
      "text": "They're not teachers.",
      "audio": {
        "speaker": "narrator",
        "text": "They're not teachers."
      }
    },
    {
      "speaker": "narrator",
      "text": "They aren't in Room A.",
      "audio": {
        "speaker": "narrator",
        "text": "They aren't in Room A."
      }
    },
    {
      "speaker": "narrator",
      "text": "They're not in Room A.",
      "audio": {
        "speaker": "narrator",
        "text": "They're not in Room A."
      }
    }
  ],
  "note": "The two forms in each pair mean the same thing.",
  "optional_ar": "الصيغتان المنفيتان في كل زوج لهما المعنى نفسه.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L11-S11 — Ask about their role (speaking)
```json
{
  "prompt": "Ask if the two visitors are teachers.",
  "role_facts": {
    "Group": "Two visitors",
    "Shared role": "?"
  },
  "optional_ar": "اسأل هل الزائران معلّمان.",
  "accepted": [
    "Are they teachers?"
  ],
  "near_misses": [
    {
      "pattern": "Are they a teacher?",
      "feedback": "Use teachers for two or more people."
    },
    {
      "pattern": "Is they teachers?",
      "feedback": "Use are with they."
    },
    {
      "pattern": "They are teachers.",
      "feedback": "Make a question."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S12 — Check the room (speaking)
```json
{
  "prompt": "Are they in Room A? Give a short answer.",
  "role_facts": {
    "Group": "Two visitors",
    "Shared room": "Room A"
  },
  "optional_ar": "أجب بإجابة قصيرة.",
  "accepted": [
    "Yes, they are."
  ],
  "near_misses": [
    {
      "pattern": "Yes, we are.",
      "feedback": "Talk about the other group."
    },
    {
      "pattern": "No, they aren't.",
      "feedback": "Check their room."
    },
    {
      "pattern": "No, they are not.",
      "feedback": "Check their room."
    },
    {
      "pattern": "No, they're not.",
      "feedback": "Check their room."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "guard": "bare_affirmative_contraction_they",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S13 — Correct the role (speaking)
```json
{
  "prompt": "Are they students? Give the correct role.",
  "role_facts": {
    "Group": "Two visitors",
    "Both roles": "Teachers"
  },
  "optional_ar": "صحّح دور المجموعة.",
  "accepted": [
    "No, they aren't. They're teachers.",
    "No, they're not. They're teachers.",
    "No, they are not. They are teachers.",
    "No, they're teachers.",
    "No, they are teachers.",
    "No, they are not. They're teachers.",
    "No, they aren't. They are teachers.",
    "No, they're not. They are teachers."
  ],
  "near_misses": [
    {
      "pattern": "No, they aren't.",
      "feedback": "Add their correct role."
    },
    {
      "pattern": "Yes, they are.",
      "feedback": "Check their roles."
    },
    {
      "pattern": "No, we're teachers.",
      "feedback": "Talk about the other group."
    },
    {
      "pattern": "No, they are not.",
      "feedback": "Add their correct role."
    },
    {
      "pattern": "No, they're not.",
      "feedback": "Add their correct role."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S14 — Write the correction (text_input)
```json
{
  "prompt": "Write a negative sentence about the wrong room.",
  "role_facts": {
    "Group": "Two visitors",
    "Shared room": "Room B",
    "Wrong room": "Room A"
  },
  "optional_ar": "اكتب جملة منفية عن الغرفة غير الصحيحة.",
  "accepted": [
    "They aren't in Room A.",
    "They're not in Room A.",
    "They are not in Room A."
  ],
  "near_misses": [
    {
      "pattern": "They are in Room A.",
      "feedback": "Say the room is not correct."
    },
    {
      "pattern": "We aren't in Room A.",
      "feedback": "Use they for the other group."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "writing_review": "Check capital T, Room A, apostrophe if used, and full stop.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S15 — Listen: the right room (choice)
```json
{
  "prompt": "Which room are they in?",
  "options": [
    {
      "text": "Room B",
      "correct": false,
      "feedback": "Room B is the wrong room."
    },
    {
      "text": "Room A",
      "correct": true,
      "feedback": "Correct. They are in Room A."
    }
  ],
  "audio": {
    "speaker": "maya",
    "text": "They aren't in Room B. They're in Room A."
  },
  "optional_ar": "استمع وحدّد الغرفة الصحيحة.",
  "hide_transcript_until_answer": true,
  "audio_gate": "human-verified natural recording before release",
  "evidence": "audio-first comprehension; no transcript before first response",
  "note": "Single authored speaker. No room cue before answer."
}
```

### A1-C02-L11-S16 — Read two group cards (choice)
```json
{
  "prompt": "Which sentence is true about Group B?",
  "options": [
    {
      "text": "They're teachers.",
      "correct": false,
      "feedback": "Group B has different roles."
    },
    {
      "text": "They're in Room B.",
      "correct": true,
      "feedback": "Correct. Both are in Room B."
    },
    {
      "text": "They're from Japan.",
      "correct": false,
      "feedback": "Group B has different countries."
    }
  ],
  "reading_text": "Group A: Dina and Layla. They are teachers. They are in Room A.\nGroup B: Karim is a teacher. Ali is a student. Karim is from Japan. Ali is from Italy. They are in Room B.",
  "optional_ar": "اقرأ بيانات المجموعتين واختر الجملة الصحيحة عن المجموعة B.",
  "evidence": "fresh reading, shared fact vs individual facts; text not translated before answer"
}
```

### A1-C02-L11-S17 — Complete two group cards (guided_exchange)
```json
{
  "goal": "Ask about two groups to complete the missing information.",
  "optional_ar": "اسأل عن المجموعتين وأكمل البطاقتين.",
  "opening": {
    "speaker": "alex",
    "text": "Hello.",
    "audio": {
      "speaker": "alex",
      "text": "Hello."
    }
  },
  "turns": [
    {
      "instruction": "Group A: ask who the visitors are.",
      "optional_ar": "المجموعة A: اسأل عن هوية الزائرين.",
      "required": true,
      "accepted": [
        "Who are they?"
      ],
      "near_misses": [
        {
          "pattern": "Who is she?",
          "feedback": "Ask about both people."
        },
        {
          "pattern": "Who is they?",
          "feedback": "Use are with they."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "They're Rami and Salma.",
        "audio": {
          "speaker": "alex",
          "text": "They're Rami and Salma."
        }
      },
      "active_card": "a",
      "reveal": [
        {
          "card_id": "a",
          "field_id": "names",
          "value": "Rami and Salma"
        }
      ]
    },
    {
      "instruction": "Group A: ask about their shared country.",
      "optional_ar": "المجموعة A: اسأل عن بلدهما المشترك.",
      "required": true,
      "accepted": [
        "Where are they from?"
      ],
      "near_misses": [
        {
          "pattern": "Where is they from?",
          "feedback": "Use are with they."
        },
        {
          "pattern": "Where are you from?",
          "feedback": "Ask about the other group."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "They're from Japan.",
        "audio": {
          "speaker": "alex",
          "text": "They're from Japan."
        }
      },
      "active_card": "a",
      "reveal": [
        {
          "card_id": "a",
          "field_id": "country",
          "value": "Japan"
        }
      ]
    },
    {
      "instruction": "Group B: ask if the visitors are teachers.",
      "optional_ar": "المجموعة B: اسأل هل الزائران معلّمان.",
      "required": true,
      "accepted": [
        "Are they teachers?"
      ],
      "near_misses": [
        {
          "pattern": "Are they a teacher?",
          "feedback": "Use teachers for the two visitors."
        },
        {
          "pattern": "Are you teachers?",
          "feedback": "Ask about Group B, not Alex."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "No, they aren't. They're students.",
        "audio": {
          "speaker": "alex",
          "text": "No, they aren't. They're students."
        }
      },
      "active_card": "b",
      "before": {
        "speaker": "alex",
        "text": "Group B.",
        "audio": {
          "speaker": "alex",
          "text": "Group B."
        }
      },
      "reveal": [
        {
          "card_id": "b",
          "field_id": "role",
          "value": "Students"
        }
      ]
    },
    {
      "instruction": "Group B: check if they are in Room B.",
      "optional_ar": "المجموعة B: تحقّق هل هما في الغرفة B.",
      "required": true,
      "accepted": [
        "Are they in Room B?"
      ],
      "near_misses": [
        {
          "pattern": "Are they in Room A?",
          "feedback": "That is a possible question. For this turn, check Room B."
        },
        {
          "pattern": "Is they in Room B?",
          "feedback": "Use are with they."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "Yes, they are. They're in Room B.",
        "audio": {
          "speaker": "alex",
          "text": "Yes, they are. They're in Room B."
        }
      },
      "active_card": "b",
      "reveal": [
        {
          "card_id": "b",
          "field_id": "room",
          "value": "Room B"
        }
      ]
    }
  ],
  "feedback_success": "You reached the end of the practice.",
  "evidence": "fixed-intent scripted role-play; record first attempt, assistance and skips separately",
  "information_board": {
    "cards": [
      {
        "id": "a",
        "title": "Group A",
        "fields": [
          {
            "id": "names",
            "label": "Names",
            "required_label_ar": "الأسماء",
            "initial_value": null
          },
          {
            "id": "country",
            "label": "Country (both)",
            "required_label_ar": "البلد المشترك",
            "initial_value": null
          },
          {
            "id": "role",
            "label": "Role (both)",
            "required_label_ar": "الدور المشترك",
            "initial_value": "Teachers"
          }
        ]
      },
      {
        "id": "b",
        "title": "Group B",
        "fields": [
          {
            "id": "names",
            "label": "Names",
            "required_label_ar": "الأسماء",
            "initial_value": "Hadi and Rima"
          },
          {
            "id": "role",
            "label": "Role (both)",
            "required_label_ar": "الدور المشترك",
            "initial_value": null
          },
          {
            "id": "room",
            "label": "Room (both)",
            "required_label_ar": "الغرفة المشتركة",
            "initial_value": null
          }
        ]
      }
    ],
    "mode": "guided_order",
    "evidence": "No score; facts are revealed only by partner reply after a matched question or an explicit assisted show-and-continue. Never infer facts."
  },
  "situation": "Alex knows the two groups. Some facts are missing.",
  "notes": "Focus indicator identifies current group; no automatic switching on wrong question. On small screen collapse inactive card to summary; allow view without exposing hidden facts.",
  "skip_policy": "After explicit skip/show model, reveal as assisted only; never mark required move correct. If skip does not show model/reply, do not reveal."
}
```

### A1-C02-L11-S18 — Fix the group list (guided_exchange)
```json
{
  "goal": "Answer about the two groups. Correct any wrong facts.",
  "optional_ar": "تحقّق من القائمة وصحّح البيانات.",
  "opening": {
    "speaker": "maya",
    "text": "Group A. Are they teachers?",
    "audio": {
      "speaker": "maya",
      "text": "Group A. Are they teachers?"
    }
  },
  "turns": [
    {
      "instruction": "Answer about Group A. Give the correct role if needed.",
      "optional_ar": "أجب عن المجموعة A وصحّح الدور إن لزم.",
      "required": true,
      "accepted": [
        "No, they aren't. They're students.",
        "No, they're not. They're students.",
        "No, they are not. They are students.",
        "No, they're students.",
        "No, they are students.",
        "No, they are not. They're students.",
        "No, they aren't. They are students.",
        "No, they're not. They are students."
      ],
      "near_misses": [
        {
          "pattern": "No, they aren't.",
          "feedback": "Add the correct role."
        },
        {
          "pattern": "Yes, they are.",
          "feedback": "Check Group A, not Group B."
        },
        {
          "pattern": "No, they are not.",
          "feedback": "Add the correct role."
        },
        {
          "pattern": "No, they're not.",
          "feedback": "Add the correct role."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "Are they from China?",
        "audio": {
          "speaker": "maya",
          "text": "Are they from China?"
        }
      },
      "active_card": "a"
    },
    {
      "instruction": "Answer about Group A with a short answer.",
      "optional_ar": "أجب بإجابة قصيرة عن المجموعة A.",
      "required": true,
      "accepted": [
        "Yes, they are."
      ],
      "near_misses": [
        {
          "pattern": "No, they aren't.",
          "feedback": "Check Group A’s country."
        },
        {
          "pattern": "Yes, we are.",
          "feedback": "Talk about Group A."
        },
        {
          "pattern": "No, they are not.",
          "feedback": "Check Group A’s country."
        },
        {
          "pattern": "No, they're not.",
          "feedback": "Check Group A’s country."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "Group B. Are they in Room A?",
        "audio": {
          "speaker": "maya",
          "text": "Group B. Are they in Room A?"
        }
      },
      "active_card": "a",
      "guard": "bare_affirmative_contraction_they"
    },
    {
      "instruction": "Answer about Group B. Give the correct room if needed.",
      "optional_ar": "أجب عن المجموعة B وصحّح الغرفة إن لزم.",
      "required": true,
      "accepted": [
        "No, they aren't. They're in Room B.",
        "No, they're not. They're in Room B.",
        "No, they are not. They are in Room B.",
        "No, they're in Room B.",
        "No, they are in Room B.",
        "No, they are not. They're in Room B.",
        "No, they aren't. They are in Room B.",
        "No, they're not. They are in Room B."
      ],
      "near_misses": [
        {
          "pattern": "No, they aren't.",
          "feedback": "Add the correct room."
        },
        {
          "pattern": "Yes, they are.",
          "feedback": "Check Group B, not Group A."
        },
        {
          "pattern": "No, they are not.",
          "feedback": "Add the correct room."
        },
        {
          "pattern": "No, they're not.",
          "feedback": "Add the correct room."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "Who are they?",
        "audio": {
          "speaker": "maya",
          "text": "Who are they?"
        }
      },
      "active_card": "b"
    },
    {
      "instruction": "Give the two names.",
      "optional_ar": "اذكر الاسمين.",
      "required": true,
      "accepted": [
        "They're Yusuf and Sami.",
        "They are Yusuf and Sami.",
        "They're Sami and Yusuf.",
        "They are Sami and Yusuf."
      ],
      "near_misses": [
        {
          "pattern": "He's Yusuf.",
          "feedback": "Give both names."
        },
        {
          "pattern": "They're Rana and Noor.",
          "feedback": "Check Group B."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "Thanks. See you later.",
        "audio": {
          "speaker": "maya",
          "text": "Thanks. See you later."
        }
      },
      "active_card": "b"
    }
  ],
  "feedback_success": "You reached the end of the practice.",
  "evidence": "fixed-intent scripted role-play; record first attempt, assistance and skips separately",
  "information_board": {
    "cards": [
      {
        "id": "a",
        "title": "Group A",
        "fields": [
          {
            "id": "names",
            "label": "Names",
            "required_label_ar": "الأسماء",
            "initial_value": "Rana and Noor"
          },
          {
            "id": "role",
            "label": "Role (both)",
            "required_label_ar": "الدور المشترك",
            "initial_value": "Students"
          },
          {
            "id": "country",
            "label": "Country (both)",
            "required_label_ar": "البلد المشترك",
            "initial_value": "China"
          },
          {
            "id": "room",
            "label": "Room (both)",
            "required_label_ar": "الغرفة المشتركة",
            "initial_value": "Room A"
          }
        ]
      },
      {
        "id": "b",
        "title": "Group B",
        "fields": [
          {
            "id": "names",
            "label": "Names",
            "required_label_ar": "الأسماء",
            "initial_value": "Yusuf and Sami"
          },
          {
            "id": "role",
            "label": "Role (both)",
            "required_label_ar": "الدور المشترك",
            "initial_value": "Teachers"
          },
          {
            "id": "room",
            "label": "Room (both)",
            "required_label_ar": "الغرفة المشتركة",
            "initial_value": "Room B"
          }
        ]
      }
    ],
    "mode": "guided_order",
    "evidence": "No score; facts are revealed only by partner reply after a matched question or an explicit assisted show-and-continue. Never infer facts."
  },
  "situation": "A new fictional practice list. Maya is checking both groups.",
  "notes": "New task-local fictional facts; distinct from previous cards; ideally use different names between adjacent tasks (see final validation). No reveals here; same board layout in read-only fact mode.",
  "skip_policy": "After explicit skip/show model, reveal as assisted only; never mark required move correct. If skip does not show model/reply, do not reveal."
}
```

### A1-C02-L11-S19 — Report the shared fact (speaking)
```json
{
  "prompt": "Tell Alex which room both visitors are in.",
  "role_facts": {
    "Visitor A": "Student; Room B",
    "Visitor B": "Teacher; Room B"
  },
  "optional_ar": "اذكر الغرفة المشتركة.",
  "accepted": [
    "They're in Room B.",
    "They are in Room B."
  ],
  "near_misses": [
    {
      "pattern": "They're students.",
      "feedback": "Only one visitor is a student."
    },
    {
      "pattern": "They're teachers.",
      "feedback": "Only one visitor is a teacher."
    },
    {
      "pattern": "They're in Room A.",
      "feedback": "Check the room."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "evidence": "fresh shared-fact production; no false group generalisation",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L11-S20 — What you can do (recap)
```json
{
  "items": [
    "Who are they? / Where are they from?",
    "Are they …? / Yes, they are.",
    "No, they aren’t. / They’re not …",
    "Ask about shared facts and correct the wrong information."
  ],
  "evidence": "self-review only"
}
```
