# A1-C02-L04 — Talking About Another Person

Position 7. Design only; not runtime JSON.

Tell someone about another person.

تحدّث عن شخص آخر واذكر معلوماته.

Estimated duration: 15–21 min (not measured).

## Core language

Mexican, Spanish

He is / He's [fact].; She is / She's [fact].; He's from [place].; She's a [role].

## Sequence

### 1. A1-C02-L04-S01 — Talking About Another Person (lesson_opening)

```json

{
  "prompt": "Tell someone about another person.",
  "optional_ar": "تحدّث عن شخص آخر واذكر معلوماته."
}

```

### 2. A1-C02-L04-S13 — Two new visitor cards (dialogue)

```json

{
  "lines": [
    {
      "speaker": "mia",
      "text": "I'm Mia. I'm Mexican.",
      "audio": {
        "text": "I'm Mia. I'm Mexican.",
        "speaker": "mia"
      },
      "optional_ar": "أنا ميا. أنا مكسيكية."
    },
    {
      "speaker": "eli",
      "text": "I'm Eli. I'm Spanish.",
      "audio": {
        "text": "I'm Eli. I'm Spanish.",
        "speaker": "eli"
      },
      "optional_ar": "أنا إيلي. أنا إسباني."
    }
  ],
  "note": "Practice cards: these are assigned fictional roles."
}

```

### 3. A1-C02-L04-S14 — Mexican (language_card)

```json

{
  "target": {
    "text": "Mexican",
    "audio": {
      "text": "Mexican",
      "speaker": "narrator"
    }
  },
  "required_meaning": "مكسيكي / مكسيكية",
  "example": {
    "text": "I'm Mexican.",
    "audio": {
      "text": "I'm Mexican.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L04-Nationality set",
    "title": "Nationality set",
    "mode": "set"
  },
  "lexical_pair_country": "Mexico",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 4. A1-C02-L04-S15 — Spanish (language_card)

```json

{
  "target": {
    "text": "Spanish",
    "audio": {
      "text": "Spanish",
      "speaker": "narrator"
    }
  },
  "required_meaning": "إسباني / إسبانية",
  "example": {
    "text": "I'm Spanish.",
    "audio": {
      "text": "I'm Spanish.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L04-Nationality set",
    "title": "Nationality set",
    "mode": "set"
  },
  "lexical_pair_country": "Spain",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 5. A1-C02-L04-S16 — Country and nationality (matching)

```json

{
  "prompt": "Match the pairs.",
  "optional_ar": "طابق كل كلمة بما يناسبها.",
  "pairs": [
    {
      "id": "p1",
      "left": "Mexico",
      "right": "Mexican"
    },
    {
      "id": "p2",
      "left": "Spain",
      "right": "Spanish"
    }
  ],
  "feedback_correct": "All pairs match.",
  "feedback_incorrect": "Try the unmatched pairs again.",
  "evidence": "recognition only; right pairs lock; unique complete pairs required",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 6. A1-C02-L04-S17 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Spanish"
  ],
  "near_misses": [
    {
      "pattern": "إسباني / إسبانية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Spain",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "إسباني / إسبانية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L04-Nationality set-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 7. A1-C02-L04-S18 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Mexican"
  ],
  "near_misses": [
    {
      "pattern": "مكسيكي / مكسيكية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Mexico",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "مكسيكي / مكسيكية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L04-Nationality set-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 8. A1-C02-L04-S19 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Italian"
  ],
  "near_misses": [
    {
      "pattern": "إيطالي",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "إيطالي",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Italian",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 9. A1-C02-L04-S20 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Egyptian"
  ],
  "near_misses": [
    {
      "pattern": "مصري / مصرية",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "مصري / مصرية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Egyptian",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 10. A1-C02-L04-S21 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Brazilian"
  ],
  "near_misses": [
    {
      "pattern": "برازيلي",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "برازيلي",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Brazilian",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 11. A1-C02-L04-S04 — He or she? (pattern_explorer)

```json

{
  "layout": "perspective",
  "participants": [
    {
      "id": "maya",
      "name": "Maya",
      "facts": {
        "Pronoun": "she",
        "Country": "Egypt",
        "Nationality": "Egyptian",
        "Role": "Student"
      }
    },
    {
      "id": "leo",
      "name": "Leo",
      "facts": {
        "Pronoun": "he",
        "Country": "Brazil",
        "Nationality": "Brazilian",
        "Role": "Student"
      }
    },
    {
      "id": "alex",
      "name": "Alex"
    }
  ],
  "models": [
    {
      "speaker": "maya",
      "addressee": [
        "alex"
      ],
      "referent": [
        "leo"
      ],
      "lines": [
        {
          "speaker": "maya",
          "text": "He's from Brazil.",
          "audio": {
            "text": "He's from Brazil.",
            "speaker": "maya"
          },
          "optional_ar": "هو من البرازيل."
        },
        {
          "speaker": "maya",
          "text": "He is Brazilian.",
          "audio": {
            "text": "He is Brazilian.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "maya",
          "text": "He's a student.",
          "audio": {
            "text": "He's a student.",
            "speaker": "maya"
          }
        }
      ]
    },
    {
      "speaker": "leo",
      "addressee": [
        "alex"
      ],
      "referent": [
        "maya"
      ],
      "lines": [
        {
          "speaker": "leo",
          "text": "She's from Egypt.",
          "audio": {
            "text": "She's from Egypt.",
            "speaker": "leo"
          },
          "optional_ar": "هي من مصر."
        },
        {
          "speaker": "leo",
          "text": "She is Egyptian.",
          "audio": {
            "text": "She is Egyptian.",
            "speaker": "leo"
          }
        },
        {
          "speaker": "leo",
          "text": "She's a student.",
          "audio": {
            "text": "She's a student.",
            "speaker": "leo"
          }
        }
      ]
    }
  ],
  "required_labels": {
    "Pronoun": "الضمير",
    "Nationality": "جنسية",
    "Role": "الدور"
  },
  "note": "He and she describe someone else. Both use is.",
  "optional_ar": "he وshe للحديث عن شخص آخر. نستخدم is مع كليهما.",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits."
}

```

### 12. A1-C02-L04-S22 — Full and short forms (notice)

```json

{
  "models": [
    {
      "speaker": "narrator",
      "text": "He is Daniel.",
      "audio": {
        "text": "He is Daniel.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "He's Daniel.",
      "audio": {
        "text": "He's Daniel.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "She is Sofia.",
      "audio": {
        "text": "She is Sofia.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "She's Sofia.",
      "audio": {
        "text": "She's Sofia.",
        "speaker": "narrator"
      }
    }
  ],
  "note": "He is = He’s. She is = She’s. Use the name without a.",
  "optional_ar": "الصيغتان الكاملتان والمختصرتان لهما المعنى نفسه."
}

```

### 13. A1-C02-L04-S03 — Talk about Maya (choice)

```json

{
  "prompt": "Maya’s card says she · Egypt. Choose the sentence.",
  "optional_ar": "اختر جملة تصف مايا.",
  "options": [
    {
      "text": "She is from Egypt.",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "He is from Egypt.",
      "correct": false,
      "feedback": "Use the pronoun on Maya’s card."
    },
    {
      "text": "I'm from Egypt.",
      "correct": false,
      "feedback": "You are talking about Maya."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 14. A1-C02-L04-S08 — Put the description in order (reorder)

```json

{
  "prompt": "Put the words in order.",
  "optional_ar": "رتّب الكلمات.",
  "items": [
    "Egypt.",
    "from",
    "is",
    "She"
  ],
  "correct_order": [
    "She",
    "is",
    "from",
    "Egypt."
  ],
  "feedback_correct": "Yes. She is from Egypt.",
  "feedback_incorrect": "Check the word order and try again.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 15. A1-C02-L04-S09 — Listen and repeat (pronunciation)

```json

{
  "model": {
    "speaker": "narrator",
    "text": "She's Egyptian.",
    "audio": {
      "text": "She's Egyptian.",
      "speaker": "narrator"
    }
  },
  "focus": {
    "marked": "She's",
    "tip": "Say she’s as one short chunk."
  },
  "optional_ar": "استمع إلى الاختصار وكرره.",
  "evidence": "rehearsal only"
}

```

### 16. A1-C02-L04-S10 — Talk about Maya (speaking)

```json

{
  "prompt": "Say where Maya is from.",
  "optional_ar": "اذكر بلد مايا.",
  "accepted": [
    "She's from Egypt.",
    "She is from Egypt."
  ],
  "near_misses": [
    {
      "pattern": "He's from Egypt.",
      "feedback": "Use she."
    },
    {
      "pattern": "I'm from Egypt.",
      "feedback": "Talk about Maya."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Name": "Maya",
    "Pronoun": "she",
    "Country": "Egypt"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 17. A1-C02-L04-S11 — Talk about Leo (speaking)

```json

{
  "prompt": "Say Leo’s nationality.",
  "optional_ar": "اذكر جنسية ليو.",
  "accepted": [
    "He's Brazilian.",
    "He is Brazilian."
  ],
  "near_misses": [
    {
      "pattern": "He's from Brazil.",
      "feedback": "Give the nationality."
    },
    {
      "pattern": "She's Brazilian.",
      "feedback": "Use he."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Name": "Leo",
    "Pronoun": "he",
    "Nationality": "Brazilian"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 18. A1-C02-L04-S23 — Listen to a new description (choice)

```json

{
  "prompt": "What is Daniel’s role?",
  "optional_ar": "ما دور دانيال؟",
  "options": [
    {
      "text": "Student",
      "correct": false,
      "feedback": "Listen for the role."
    },
    {
      "text": "Teacher",
      "correct": true,
      "feedback": "Correct."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "He's Daniel. He's a teacher. He's from Spain.",
      "speaker": "alex"
    },
    "transcript": "He's Daniel. He's a teacher. He's from Spain.",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "speaker_label": "hidden until answer",
  "audio_gate": "human audio QA before learner release"
}

```

### 19. A1-C02-L04-S24 — Read a visitor note (choice)

```json

{
  "prompt": "What is Sofia’s nationality?",
  "optional_ar": "اقرأ واختر الجنسية.",
  "options": [
    {
      "text": "Spanish",
      "correct": false,
      "feedback": "Check the nationality."
    },
    {
      "text": "Mexican",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "Italian",
      "correct": false,
      "feedback": "Check the nationality."
    }
  ],
  "stimulus": {
    "kind": "text",
    "text": "She's Sofia. She's Mexican. She's a student."
  },
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 20. A1-C02-L04-S25 — Write a role (text_input)

```json

{
  "prompt": "Write a sentence about the role.",
  "optional_ar": "اكتب جملة عن دوره.",
  "accepted": [
    "He's a teacher.",
    "He is a teacher."
  ],
  "near_misses": [
    {
      "pattern": "He's teacher.",
      "feedback": "Use a before teacher."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Name": "Daniel",
    "Pronoun": "he",
    "Role": "Teacher"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "writing_review": "Check capital H, any apostrophe and full stop.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 21. A1-C02-L04-S26 — Write a nationality (text_input)

```json

{
  "prompt": "Write a sentence about the nationality.",
  "optional_ar": "اكتب جملة عن جنسيتها.",
  "accepted": [
    "She's Spanish.",
    "She is Spanish."
  ],
  "near_misses": [
    {
      "pattern": "She's Spain.",
      "feedback": "Use the nationality adjective."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Name": "Emma",
    "Pronoun": "she",
    "Nationality": "Spanish"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "writing_review": "Check capital S, any apostrophe and full stop.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 22. A1-C02-L04-S28 — Report two visitor cards (guided_exchange)

```json

{
  "goal": "Tell Alex about two visitors.",
  "optional_ar": null,
  "role_facts": {
    "Visitor 1": {
      "Name": "Nora",
      "Pronoun": "she",
      "Country": "Italy",
      "Nationality": "Australian",
      "Role": "Teacher"
    },
    "Visitor 2": {
      "Name": "Eli",
      "Pronoun": "he",
      "Country": "Mexico",
      "Nationality": "Mexican",
      "Role": "Student"
    }
  },
  "turns": [
    {
      "partner": {
        "speaker": "alex",
        "text": "Hello.",
        "audio": {
          "text": "Hello.",
          "speaker": "alex"
        }
      },
      "instruction": "Say Nora’s name and role.",
      "optional_ar": "اذكر اسم نورا ودورها.",
      "accepted": [
        "She's Nora. She's a teacher.",
        "She is Nora. She is a teacher.",
        "She's a teacher. She's Nora.",
        "She is a teacher. She is Nora.",
        "This is Nora. She's a teacher.",
        "This is Nora. She is a teacher."
      ],
      "required_moves": [
        "Say Nora’s name and role."
      ],
      "near_misses": [
        {
          "pattern": "She's Nora.",
          "feedback": "Add her role."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "OK.",
        "audio": {
          "text": "OK.",
          "speaker": "alex"
        }
      },
      "instruction": "Give Nora’s country and nationality.",
      "optional_ar": "اذكر بلد نورا وجنسيتها.",
      "accepted": [
        "She's from Italy. She's Australian.",
        "She is from Italy. She is Australian.",
        "She's Australian. She's from Italy.",
        "She is Australian. She is from Italy."
      ],
      "required_moves": [
        "Give Nora’s country and nationality."
      ],
      "near_misses": [
        {
          "pattern": "She's Italian.",
          "feedback": "Check the stated nationality."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "OK.",
        "audio": {
          "text": "OK.",
          "speaker": "alex"
        }
      },
      "instruction": "Give Eli’s name and role.",
      "optional_ar": "اذكر اسم إيلي ودوره.",
      "accepted": [
        "He's Eli. He's a student.",
        "He is Eli. He is a student.",
        "He's a student. He's Eli.",
        "He is a student. He is Eli.",
        "This is Eli. He's a student.",
        "This is Eli. He is a student."
      ],
      "required_moves": [
        "Give Eli’s name and role."
      ],
      "near_misses": [
        {
          "pattern": "He's Eli.",
          "feedback": "Add his role."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "OK.",
        "audio": {
          "text": "OK.",
          "speaker": "alex"
        }
      },
      "instruction": "Give Eli’s country and nationality.",
      "optional_ar": "اذكر بلد إيلي وجنسيته.",
      "accepted": [
        "He's from Mexico. He's Mexican.",
        "He is from Mexico. He is Mexican.",
        "He's Mexican. He's from Mexico.",
        "He is Mexican. He is from Mexico."
      ],
      "required_moves": [
        "Give Eli’s country and nationality."
      ],
      "near_misses": [
        {
          "pattern": "He's from Mexico.",
          "feedback": "Add his nationality."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    }
  ],
  "closing": {
    "speaker": "alex",
    "text": "Thanks.",
    "audio": {
      "text": "Thanks.",
      "speaker": "alex"
    }
  },
  "help_policy": "closed by default; role facts always visible; current instruction only; skip is practice, not success",
  "evidence": "fixed-fact communicative rehearsal; record support and modality per turn",
  "role_facts_display": "persistent; nested cards may be flattened into concise labelled fields; do not invent new contract without documenting",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 23. A1-C02-L04-S27 — What you can do (recap)

```json

{
  "items": [
    "He is / He’s a student.",
    "She is / She’s from Italy.",
    "Use the stated nationality, not a guess."
  ],
  "evidence": "self-review, not mastery"
}

```
