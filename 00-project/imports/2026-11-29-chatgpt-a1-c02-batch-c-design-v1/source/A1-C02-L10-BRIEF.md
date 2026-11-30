# A1-C02-L10 — Asking About Another Person
Position 9. Find out about another person and check their details.
Estimated 15–21 minutes; design estimate only. No new core lexical targets.

## Ownership and prerequisites
Ask who and where questions, check and correct singular third-person facts.
Prerequisite: A1-C02-L09. L04 singular facts; L09 group facts; L03 confirmation/correction; L08 group perspective; L01/L02 origins; L06 roles; L07 nationality; C01 social moves.
New chunks: Who's he/she?; Where's he/she from?; Is he/she [fact]?; Yes, he/she is.; No, he/she isn't.; He/she isn't [fact].; He's/She's not [fact].
Grammar records: EMP-A1-U01-GR-020, EMP-A1-U01-GR-022, EMP-A1-U01-GR-024, EMP-A1-U01-GR-025
Competencies: LC-A1-U01-COMP-11, LC-A1-U01-COMP-18

## Sequence and authored content

### A1-C02-L10-S01 — Asking About Another Person (lesson_opening)
```json
{
  "prompt": "Find out about another person and check their details.",
  "optional_ar": "اسأل عن شخص آخر وتحقّق من بياناته."
}
```

### A1-C02-L10-S02 — A new visitor (dialogue)
```json
{
  "lines": [
    {
      "speaker": "maya",
      "text": "Who's she?",
      "audio": {
        "speaker": "maya",
        "text": "Who's she?"
      }
    },
    {
      "speaker": "alex",
      "text": "She's Lina.",
      "audio": {
        "speaker": "alex",
        "text": "She's Lina."
      }
    },
    {
      "speaker": "maya",
      "text": "Where's she from?",
      "audio": {
        "speaker": "maya",
        "text": "Where's she from?"
      }
    },
    {
      "speaker": "alex",
      "text": "She's from Japan.",
      "audio": {
        "speaker": "alex",
        "text": "She's from Japan."
      }
    }
  ],
  "optional_ar": "تسأل مايا عن اسم زائرة وبلدها.",
  "evidence": "supported input",
  "role_facts": {
    "Person": "Visitor A",
    "Pronoun": "she"
  },
  "note": "Original fictional visitor; no answer before the partner line. Input model only, not independent evidence.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S03 — Ask about a person (notice)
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
      "text": "Who's she?",
      "audio": {
        "speaker": "narrator",
        "text": "Who's she?"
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
      "text": "Where's she from?",
      "audio": {
        "speaker": "narrator",
        "text": "Where's she from?"
      }
    }
  ],
  "note": "Who asks about the person. Where ... from? asks about origin.",
  "optional_ar": "نستخدم Who للسؤال عن الشخص، وWhere ... from? للسؤال عن البلد أو المدينة التي ينتمي إليها.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L10-S04 — Ask about him (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "Who is he?",
      "audio": {
        "speaker": "narrator",
        "text": "Who is he?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Who's he?",
      "audio": {
        "speaker": "narrator",
        "text": "Who's he?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Where is he from?",
      "audio": {
        "speaker": "narrator",
        "text": "Where is he from?"
      }
    },
    {
      "speaker": "narrator",
      "text": "Where's he from?",
      "audio": {
        "speaker": "narrator",
        "text": "Where's he from?"
      }
    }
  ],
  "note": "Use he when the card says he. Use she when it says she. The short forms mean the same as the full forms.",
  "optional_ar": "استخدم he أو she حسب الضمير المحدّد في البطاقة.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L10-S05 — Which question? (choice)
```json
{
  "prompt": "You know the name. You want the country.",
  "options": [
    {
      "text": "Who is he?",
      "correct": false,
      "feedback": "That asks who the person is."
    },
    {
      "text": "Where is he from?",
      "correct": true,
      "feedback": "Yes. Ask about his origin."
    }
  ],
  "role_facts": {
    "Name": "Omar",
    "Pronoun": "he",
    "Country": "?"
  },
  "optional_ar": "تعرف الاسم. اسأل عن البلد.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S06 — Ask about her origin (reorder)
```json
{
  "prompt": "Make the question.",
  "tokens": [
    "from",
    "she",
    "Where",
    "is",
    "?"
  ],
  "correct_order": [
    "Where",
    "is",
    "she",
    "from",
    "?"
  ],
  "optional_ar": "رتّب السؤال.",
  "feedback_success": "Well done.",
  "feedback_no_match": "Check the word order.",
  "role_facts": {
    "Pronoun": "she",
    "Country": "?"
  },
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S07 — Find out his name (speaking)
```json
{
  "prompt": "Ask who the visitor is.",
  "role_facts": {
    "Visitor": "B",
    "Pronoun": "he",
    "Name": "?"
  },
  "optional_ar": "اسأل عن هوية الزائر.",
  "accepted": [
    "Who is he?",
    "Who's he?"
  ],
  "near_misses": [
    {
      "pattern": "Who is she?",
      "feedback": "Use he for this visitor."
    },
    {
      "pattern": "Where is he from?",
      "feedback": "Ask who he is, not where he is from."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "evidence": "cued question retrieval; no name supplied",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S08 — Complete the visitor card (guided_exchange)
```json
{
  "goal": "Ask two questions to find the missing details.",
  "optional_ar": "اسأل عن المعلومتين الناقصتين.",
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
      "instruction": "Find out who the visitor is.",
      "optional_ar": "اسأل عن هوية الزائرة.",
      "required": true,
      "accepted": [
        "Who is she?",
        "Who's she?"
      ],
      "near_misses": [
        {
          "pattern": "Who is he?",
          "feedback": "Use she for this visitor."
        },
        {
          "pattern": "Where is she from?",
          "feedback": "Ask who she is first."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "She's Hana.",
        "audio": {
          "speaker": "alex",
          "text": "She's Hana."
        }
      },
      "reveal": [
        {
          "card_id": "visitor",
          "field_id": "name",
          "value": "Hana"
        }
      ]
    },
    {
      "instruction": "Find out her country.",
      "optional_ar": "اسأل عن بلدها.",
      "required": true,
      "accepted": [
        "Where is she from?",
        "Where's she from?",
        "Where is Hana from?",
        "Where's Hana from?"
      ],
      "near_misses": [
        {
          "pattern": "Where are she from?",
          "feedback": "Use is with she."
        },
        {
          "pattern": "Who is she?",
          "feedback": "You have her name. Ask about her country."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "She's from Italy.",
        "audio": {
          "speaker": "alex",
          "text": "She's from Italy."
        }
      },
      "reveal": [
        {
          "card_id": "visitor",
          "field_id": "country",
          "value": "Italy"
        }
      ]
    }
  ],
  "feedback_success": "You reached the end of the practice.",
  "evidence": "fixed-intent scripted role-play; record first attempt, assistance and skips separately",
  "information_board": {
    "cards": [
      {
        "id": "visitor",
        "title": "Visitor A",
        "fields": [
          {
            "id": "pronoun",
            "label": "Pronoun",
            "required_label_ar": "الضمير",
            "initial_value": "she"
          },
          {
            "id": "name",
            "label": "Name",
            "required_label_ar": "الاسم",
            "initial_value": null
          },
          {
            "id": "country",
            "label": "Country",
            "required_label_ar": "البلد",
            "initial_value": null
          }
        ]
      }
    ],
    "mode": "guided_order",
    "evidence": "No score; facts are revealed only by partner reply after a matched question or an explicit assisted show-and-continue. Never infer facts."
  },
  "situation": "Alex has the visitor’s details. You have an incomplete card.",
  "notes": "Reveal name only when corresponding reply displays; do not reveal country early. Final completed board is supported output, not independent recall.",
  "skip_policy": "After explicit skip/show model, reveal as assisted only; never mark required move correct. If skip does not show model/reply, do not reveal."
}
```

### A1-C02-L10-S09 — Check a visitor (dialogue)
```json
{
  "lines": [
    {
      "speaker": "maya",
      "text": "Is he a teacher?",
      "audio": {
        "speaker": "maya",
        "text": "Is he a teacher?"
      }
    },
    {
      "speaker": "alex",
      "text": "Yes, he is.",
      "audio": {
        "speaker": "alex",
        "text": "Yes, he is."
      }
    },
    {
      "speaker": "maya",
      "text": "Is he from China?",
      "audio": {
        "speaker": "maya",
        "text": "Is he from China?"
      }
    },
    {
      "speaker": "alex",
      "text": "No, he isn't. He's from Brazil.",
      "audio": {
        "speaker": "alex",
        "text": "No, he isn't. He's from Brazil."
      }
    }
  ],
  "optional_ar": "تتحقق مايا من دور الزائر وبلده.",
  "evidence": "supported input",
  "role_facts": {
    "Person": "Visitor C",
    "Pronoun": "he",
    "Role": "Teacher",
    "Country": "Brazil"
  },
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S10 — Make a question (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "He is a teacher.",
      "audio": {
        "speaker": "narrator",
        "text": "He is a teacher."
      }
    },
    {
      "speaker": "narrator",
      "text": "Is he a teacher?",
      "audio": {
        "speaker": "narrator",
        "text": "Is he a teacher?"
      }
    },
    {
      "speaker": "narrator",
      "text": "She is Italian.",
      "audio": {
        "speaker": "narrator",
        "text": "She is Italian."
      }
    },
    {
      "speaker": "narrator",
      "text": "Is she Italian?",
      "audio": {
        "speaker": "narrator",
        "text": "Is she Italian?"
      }
    }
  ],
  "note": "Put is before he or she in these questions.",
  "optional_ar": "في هذه الأسئلة تأتي is قبل he أو she.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs",
  "visual": "show word-order move, no extra exercise"
}
```

### A1-C02-L10-S11 — Short answers (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "Yes, he is.",
      "audio": {
        "speaker": "narrator",
        "text": "Yes, he is."
      }
    },
    {
      "speaker": "narrator",
      "text": "No, he isn't.",
      "audio": {
        "speaker": "narrator",
        "text": "No, he isn't."
      }
    },
    {
      "speaker": "narrator",
      "text": "Yes, she is.",
      "audio": {
        "speaker": "narrator",
        "text": "Yes, she is."
      }
    },
    {
      "speaker": "narrator",
      "text": "No, she isn't.",
      "audio": {
        "speaker": "narrator",
        "text": "No, she isn't."
      }
    }
  ],
  "note": "Use the full form in a positive short answer.",
  "optional_ar": "في الإجابة القصيرة المثبتة استخدم الصيغة الكاملة he is أو she is.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L10-S12 — Check the short answer (choice)
```json
{
  "prompt": "Is she a student? Choose the correct short answer.",
  "options": [
    {
      "text": "Yes, she is.",
      "correct": true,
      "feedback": "Correct. Use the full form."
    },
    {
      "text": "Yes, she's.",
      "correct": false,
      "feedback": "Use the full form: Yes, she is."
    }
  ],
  "role_facts": {
    "Pronoun": "she",
    "Role": "Student"
  },
  "optional_ar": "اختر الإجابة القصيرة الصحيحة.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S13 — Ask about his role (reorder)
```json
{
  "prompt": "Make a question.",
  "tokens": [
    "a teacher",
    "he",
    "Is",
    "?"
  ],
  "correct_order": [
    "Is",
    "he",
    "a teacher",
    "?"
  ],
  "optional_ar": "رتّب السؤال.",
  "feedback_success": "Well done.",
  "feedback_no_match": "Check the word order.",
  "role_facts": {
    "Pronoun": "he",
    "Role": "?"
  },
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S14 — Check her country (speaking)
```json
{
  "prompt": "Ask if the visitor is from Japan.",
  "role_facts": {
    "Pronoun": "she",
    "Country": "?"
  },
  "optional_ar": "اسأل هل الزائرة من اليابان.",
  "accepted": [
    "Is she from Japan?"
  ],
  "near_misses": [
    {
      "pattern": "Is he from Japan?",
      "feedback": "Use she for this visitor."
    },
    {
      "pattern": "She is from Japan.",
      "feedback": "Make a question. Put is first."
    },
    {
      "pattern": "Is she Japanese?",
      "feedback": "Ask about the country, not nationality."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "evidence": "controlled yes/no question production",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S15 — Correct a fact (notice)
```json
{
  "models": [
    {
      "speaker": "narrator",
      "text": "He isn't a student.",
      "audio": {
        "speaker": "narrator",
        "text": "He isn't a student."
      }
    },
    {
      "speaker": "narrator",
      "text": "He's not a student.",
      "audio": {
        "speaker": "narrator",
        "text": "He's not a student."
      }
    },
    {
      "speaker": "narrator",
      "text": "She isn't from Japan.",
      "audio": {
        "speaker": "narrator",
        "text": "She isn't from Japan."
      }
    },
    {
      "speaker": "narrator",
      "text": "She's not from Japan.",
      "audio": {
        "speaker": "narrator",
        "text": "She's not from Japan."
      }
    }
  ],
  "note": "Both negative forms have the same meaning in each pair.",
  "optional_ar": "الصيغتان المنفيتان في كل زوج لهما المعنى نفسه.",
  "evidence": "explicit model, not answer evidence",
  "layout": "pairs"
}
```

### A1-C02-L10-S16 — Confirm the role (speaking)
```json
{
  "prompt": "Is he a student? Give a positive short answer.",
  "role_facts": {
    "Pronoun": "he",
    "Role": "Student"
  },
  "optional_ar": "أجب بالإيجاب بإجابة قصيرة.",
  "accepted": [
    "Yes, he is."
  ],
  "near_misses": [
    {
      "pattern": "Yes, she is.",
      "feedback": "Use he for this visitor."
    },
    {
      "pattern": "No, he is not.",
      "feedback": "Check the role."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "guard": "bare_affirmative_contraction_he",
  "evidence": "controlled form, answer polarity given",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S17 — Correct the country (speaking)
```json
{
  "prompt": "Is she from China? Answer and give her correct country.",
  "role_facts": {
    "Pronoun": "she",
    "Country": "Italy"
  },
  "optional_ar": "أجب وصحّح بلدها.",
  "accepted": [
    "No, she isn't. She's from Italy.",
    "No, she's not. She's from Italy.",
    "No, she is not. She is from Italy.",
    "No, she's from Italy.",
    "No, she is from Italy.",
    "No, she is not. She's from Italy.",
    "No, she isn't. She is from Italy.",
    "No, she's not. She is from Italy."
  ],
  "near_misses": [
    {
      "pattern": "No, she isn't.",
      "feedback": "Good. Add her correct country."
    },
    {
      "pattern": "Yes, she is.",
      "feedback": "Check the country."
    },
    {
      "pattern": "No, she's from China.",
      "feedback": "Check the card: Italy."
    },
    {
      "pattern": "No, she is not.",
      "feedback": "Good. Add her correct country."
    },
    {
      "pattern": "No, she's not.",
      "feedback": "Good. Add her correct country."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "evidence": "semantic correction with known facts; do not require redundant denial when no + correction complete",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S18 — Write the correction (text_input)
```json
{
  "prompt": "Write a negative sentence about the wrong role.",
  "role_facts": {
    "Pronoun": "he",
    "Role": "Teacher",
    "Wrong role": "Student"
  },
  "optional_ar": "اكتب جملة منفية عن الدور غير الصحيح.",
  "accepted": [
    "He isn't a student.",
    "He's not a student.",
    "He is not a student."
  ],
  "near_misses": [
    {
      "pattern": "He is a student.",
      "feedback": "Say that the role is not correct."
    },
    {
      "pattern": "She isn't a student.",
      "feedback": "Use he."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Check the information and try again.",
  "allow_retry": true,
  "text_fallback": true,
  "writing_review": "Check capital H, any apostrophe and the full stop.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية"
}
```

### A1-C02-L10-S19 — Listen to a fact check (choice)
```json
{
  "prompt": "Where is the visitor from?",
  "options": [
    {
      "text": "Japan",
      "correct": false,
      "feedback": "He says he is not from Japan."
    },
    {
      "text": "Australia",
      "correct": true,
      "feedback": "Yes. He is from Australia."
    },
    {
      "text": "China",
      "correct": false,
      "feedback": "Listen to the correction."
    }
  ],
  "audio": {
    "speaker": "alex",
    "text": "He isn't from Japan. He's from Australia."
  },
  "optional_ar": "استمع إلى البلد الصحيح.",
  "hide_transcript_until_answer": true,
  "audio_gate": "human-verified natural recording before release",
  "evidence": "audio-first comprehension; no transcript before first response",
  "note": "Single authored speaker. No country labels or transcript until the answer; keep first result separate from replay."
}
```

### A1-C02-L10-S20 — Listen and repeat (pronunciation)
```json
{
  "model": {
    "speaker": "narrator",
    "text": "Is she from Italy?",
    "audio": {
      "speaker": "narrator",
      "text": "Is she from Italy?"
    }
  },
  "prompt": "Listen and repeat the whole question.",
  "optional_ar": "استمع وكرّر السؤال كاملًا.",
  "focus": "Listen to the connected words is she; compare your own recording if available.",
  "accepted": [
    "Is she from Italy?"
  ],
  "near_misses": [
    {
      "pattern": "She is from Italy.",
      "feedback": "Listen again to the question order."
    }
  ],
  "feedback_success": "Your words matched. Listen and compare with the model.",
  "feedback_no_match": "Listen and try again.",
  "evidence": "rehearsal; not pronunciation grading"
}
```

### A1-C02-L10-S21 — Find the missing details (guided_exchange)
```json
{
  "goal": "Find out about a visitor, then tell Alex the correct information.",
  "optional_ar": "اعرف البيانات الناقصة ثم صحّح المعلومة الخاطئة.",
  "opening": {
    "speaker": "maya",
    "text": "Hi.",
    "audio": {
      "speaker": "maya",
      "text": "Hi."
    }
  },
  "turns": [
    {
      "instruction": "Ask who the visitor is.",
      "optional_ar": "اسأل عن هوية الزائر.",
      "required": true,
      "accepted": [
        "Who is he?",
        "Who's he?"
      ],
      "near_misses": [
        {
          "pattern": "Who is she?",
          "feedback": "Use he."
        },
        {
          "pattern": "Where is he from?",
          "feedback": "Find his name first."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "He's Adam.",
        "audio": {
          "speaker": "maya",
          "text": "He's Adam."
        }
      },
      "reveal": [
        {
          "card_id": "v",
          "field_id": "name",
          "value": "Adam"
        }
      ]
    },
    {
      "instruction": "Ask about his country.",
      "optional_ar": "اسأل عن بلده.",
      "required": true,
      "accepted": [
        "Where is he from?",
        "Where's he from?",
        "Where is Adam from?",
        "Where's Adam from?"
      ],
      "near_misses": [
        {
          "pattern": "Where are he from?",
          "feedback": "Use is with he."
        },
        {
          "pattern": "Who is he?",
          "feedback": "Ask about his country now."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "He's from Egypt.",
        "audio": {
          "speaker": "maya",
          "text": "He's from Egypt."
        }
      },
      "reveal": [
        {
          "card_id": "v",
          "field_id": "country",
          "value": "Egypt"
        }
      ]
    },
    {
      "instruction": "Check if he is a teacher.",
      "optional_ar": "تحقّق هل هو معلّم.",
      "required": true,
      "accepted": [
        "Is he a teacher?",
        "Is Adam a teacher?"
      ],
      "near_misses": [
        {
          "pattern": "Is he a student?",
          "feedback": "That is a useful question too. For this turn, check if he is a teacher."
        },
        {
          "pattern": "He is a teacher.",
          "feedback": "Ask a question."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "maya",
        "text": "No, he isn't. He's a student.",
        "audio": {
          "speaker": "maya",
          "text": "No, he isn't. He's a student."
        }
      },
      "reveal": [
        {
          "card_id": "v",
          "field_id": "role",
          "value": "Student"
        }
      ]
    },
    {
      "instruction": "Correct Alex’s country information.",
      "optional_ar": "صحّح المعلومة التي ذكرها أليكس عن البلد.",
      "required": true,
      "accepted": [
        "No, he isn't. He's from Egypt.",
        "No, he's not. He's from Egypt.",
        "No, he is not. He is from Egypt.",
        "No, he's from Egypt.",
        "No, he is from Egypt.",
        "He isn't from Japan. He's from Egypt.",
        "He's not from Japan. He's from Egypt.",
        "He is not from Japan. He is from Egypt.",
        "No, he is not. He's from Egypt.",
        "No, he isn't. He is from Egypt.",
        "No, he's not. He is from Egypt."
      ],
      "near_misses": [
        {
          "pattern": "No, he isn't.",
          "feedback": "Add the correct country."
        },
        {
          "pattern": "Yes, he is.",
          "feedback": "Check the completed visitor card."
        },
        {
          "pattern": "No, he's from Japan.",
          "feedback": "Check the country you found."
        },
        {
          "pattern": "No, he is not.",
          "feedback": "Add the correct country."
        },
        {
          "pattern": "No, he's not.",
          "feedback": "Add the correct country."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "Thanks.",
        "audio": {
          "speaker": "alex",
          "text": "Thanks."
        }
      },
      "before": {
        "speaker": "alex",
        "text": "Is he from Japan?",
        "audio": {
          "speaker": "alex",
          "text": "Is he from Japan?"
        }
      }
    }
  ],
  "feedback_success": "You reached the end of the practice.",
  "evidence": "fixed-intent scripted role-play; record first attempt, assistance and skips separately",
  "information_board": {
    "cards": [
      {
        "id": "v",
        "title": "Visitor B",
        "fields": [
          {
            "id": "pronoun",
            "label": "Pronoun",
            "required_label_ar": "الضمير",
            "initial_value": "he"
          },
          {
            "id": "name",
            "label": "Name",
            "required_label_ar": "الاسم",
            "initial_value": null
          },
          {
            "id": "country",
            "label": "Country",
            "required_label_ar": "البلد",
            "initial_value": null
          },
          {
            "id": "role",
            "label": "Role",
            "required_label_ar": "الدور",
            "initial_value": null
          }
        ]
      }
    ],
    "mode": "guided_order",
    "evidence": "No score; facts are revealed only by partner reply after a matched question or an explicit assisted show-and-continue. Never infer facts."
  },
  "situation": "Maya knows the facts. Alex needs the correct country.",
  "notes": "After third reply show Alex’s authored question before fourth learner turn. No name or country in earlier prompt/audio/alt. Role check intention teacher? not a displayed fact.",
  "skip_policy": "After explicit skip/show model, reveal as assisted only; never mark required move correct. If skip does not show model/reply, do not reveal."
}
```

### A1-C02-L10-S22 — Answer the receptionist (guided_exchange)
```json
{
  "goal": "Answer questions from a new card.",
  "optional_ar": "أجب من البطاقة الجديدة.",
  "opening": {
    "speaker": "alex",
    "text": "Who is she?",
    "audio": {
      "speaker": "alex",
      "text": "Who is she?"
    }
  },
  "turns": [
    {
      "instruction": "Give her name.",
      "optional_ar": "اذكر اسمها.",
      "required": true,
      "accepted": [
        "She's Sara.",
        "She is Sara."
      ],
      "near_misses": [
        {
          "pattern": "He's Sara.",
          "feedback": "Use she."
        },
        {
          "pattern": "I'm Sara.",
          "feedback": "Talk about the visitor, not yourself."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "Is she a teacher?",
        "audio": {
          "speaker": "alex",
          "text": "Is she a teacher?"
        }
      }
    },
    {
      "instruction": "Check the role and correct it if needed.",
      "optional_ar": "تحقّق من الدور وصحّحه إن لزم.",
      "required": true,
      "accepted": [
        "No, she isn't. She's a student.",
        "No, she's not. She's a student.",
        "No, she is not. She is a student.",
        "No, she's a student.",
        "No, she is a student.",
        "No, she is not. She's a student.",
        "No, she isn't. She is a student.",
        "No, she's not. She is a student."
      ],
      "near_misses": [
        {
          "pattern": "No, she isn't.",
          "feedback": "Add the correct role."
        },
        {
          "pattern": "Yes, she is.",
          "feedback": "Check her role."
        },
        {
          "pattern": "No, she is not.",
          "feedback": "Add the correct role."
        },
        {
          "pattern": "No, she's not.",
          "feedback": "Add the correct role."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "Is she Egyptian?",
        "audio": {
          "speaker": "alex",
          "text": "Is she Egyptian?"
        }
      }
    },
    {
      "instruction": "Answer with a short answer.",
      "optional_ar": "أجب بإجابة قصيرة.",
      "required": true,
      "accepted": [
        "Yes, she is."
      ],
      "near_misses": [
        {
          "pattern": "Yes, he is.",
          "feedback": "Use she."
        },
        {
          "pattern": "No, she isn't.",
          "feedback": "Check the nationality."
        },
        {
          "pattern": "No, she is not.",
          "feedback": "Check the nationality."
        },
        {
          "pattern": "No, she's not.",
          "feedback": "Check the nationality."
        }
      ],
      "feedback_success": "Well done.",
      "feedback_no_match": "Check the information and try again.",
      "reply": {
        "speaker": "alex",
        "text": "Thanks. See you later.",
        "audio": {
          "speaker": "alex",
          "text": "Thanks. See you later."
        }
      },
      "guard": "bare_affirmative_contraction_she"
    }
  ],
  "feedback_success": "You reached the end of the practice.",
  "evidence": "fixed-intent scripted role-play; record first attempt, assistance and skips separately",
  "role_facts": {
    "Name": "Sara",
    "Pronoun": "she",
    "Role": "Student",
    "Nationality": "Egyptian"
  },
  "situation": "You have the visitor’s complete practice card. Alex asks about her.",
  "notes": "No cues Yes/No before response; use facts. All roles are fictional; no identity inference.",
  "role_title": "Practice card",
  "role_title_ar": "بطاقة تدريبية",
  "skip_policy": "After explicit skip/show model, reveal as assisted only; never mark required move correct. If skip does not show model/reply, do not reveal."
}
```

### A1-C02-L10-S23 — What you can do (recap)
```json
{
  "items": [
    "Ask who a person is and where they are from.",
    "Check a fact: Is he / she …?",
    "Answer: Yes, he / she is.",
    "Correct a wrong fact: He / She isn’t …"
  ],
  "evidence": "self-review only; no mastery claim"
}
```
