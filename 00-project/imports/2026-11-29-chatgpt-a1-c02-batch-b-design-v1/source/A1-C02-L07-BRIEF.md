# A1-C02-L07 — Talking About Nationalities

Position 6. Design only; not runtime JSON.

Say your nationality and distinguish it from your country.

اذكر جنسيتك وميّز بينها وبين بلدك.

Estimated duration: 17–23 min (not measured).

## Core language

nationality, Egyptian, Brazilian, Chinese, Japanese, Italian, Australian

I'm [nationality].; I'm from [country].; What nationality are you?

## Sequence

### 1. A1-C02-L07-S01 — Talking About Nationalities (lesson_opening)

```json

{
  "prompt": "Say your nationality and distinguish it from your country.",
  "optional_ar": "اذكر جنسيتك وميّز بينها وبين بلدك."
}

```

### 2. A1-C02-L07-S02 — Two facts about me (pattern_explorer)

```json

{
  "layout": "profile",
  "profiles": [
    {
      "id": "maya",
      "name": "Maya",
      "facts": {
        "Country": "Egypt",
        "Nationality": "Egyptian"
      },
      "lines": [
        {
          "fact": "Country",
          "speaker": "maya",
          "text": "I'm from Egypt.",
          "audio": {
            "text": "I'm from Egypt.",
            "speaker": "maya"
          },
          "optional_ar": "أنا من مصر."
        },
        {
          "fact": "Nationality",
          "speaker": "maya",
          "text": "I'm Egyptian.",
          "audio": {
            "text": "I'm Egyptian.",
            "speaker": "maya"
          },
          "optional_ar": "أنا مصرية."
        }
      ]
    },
    {
      "id": "leo",
      "name": "Leo",
      "facts": {
        "Country": "Brazil",
        "Nationality": "Brazilian"
      },
      "lines": [
        {
          "fact": "Country",
          "speaker": "leo",
          "text": "I'm from Brazil.",
          "audio": {
            "text": "I'm from Brazil.",
            "speaker": "leo"
          }
        },
        {
          "fact": "Nationality",
          "speaker": "leo",
          "text": "I'm Brazilian.",
          "audio": {
            "text": "I'm Brazilian.",
            "speaker": "leo"
          },
          "optional_ar": "أنا برازيلي."
        }
      ]
    }
  ],
  "required_labels": {
    "Country": "دولة / بلد",
    "Nationality": "جنسية"
  },
  "note": "These are two stated facts. A country of origin does not prove a person’s nationality.",
  "optional_ar": "هما معلومتان منفصلتان. لا يمكن معرفة جنسية شخص من بلده وحده.",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits."
}

```

### 3. A1-C02-L07-S03 — nationality (language_card)

```json

{
  "target": {
    "text": "nationality",
    "audio": {
      "text": "nationality",
      "speaker": "narrator"
    }
  },
  "required_meaning": "جنسية",
  "example": {
    "text": "Nationality: Egyptian.",
    "audio": {
      "text": "Nationality: Egyptian.",
      "speaker": "narrator"
    }
  },
  "group": null
}

```

### 4. A1-C02-L07-S04 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "nationality"
  ],
  "near_misses": [
    {
      "pattern": "جنسية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "country",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "جنسية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 5. A1-C02-L07-S05 — Egyptian (language_card)

```json

{
  "target": {
    "text": "Egyptian",
    "audio": {
      "text": "Egyptian",
      "speaker": "narrator"
    }
  },
  "required_meaning": "مصري / مصرية",
  "example": {
    "text": "I'm Egyptian.",
    "audio": {
      "text": "I'm Egyptian.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 1",
    "title": "Nationality set 1",
    "mode": "set"
  },
  "lexical_pair_country": "Egypt",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 6. A1-C02-L07-S06 — Brazilian (language_card)

```json

{
  "target": {
    "text": "Brazilian",
    "audio": {
      "text": "Brazilian",
      "speaker": "narrator"
    }
  },
  "required_meaning": "برازيلي / برازيلية",
  "example": {
    "text": "I'm Brazilian.",
    "audio": {
      "text": "I'm Brazilian.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 1",
    "title": "Nationality set 1",
    "mode": "set"
  },
  "lexical_pair_country": "Brazil",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 7. A1-C02-L07-S07 — Japanese (language_card)

```json

{
  "target": {
    "text": "Japanese",
    "audio": {
      "text": "Japanese",
      "speaker": "narrator"
    }
  },
  "required_meaning": "ياباني / يابانية",
  "example": {
    "text": "I'm Japanese.",
    "audio": {
      "text": "I'm Japanese.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 1",
    "title": "Nationality set 1",
    "mode": "set"
  },
  "lexical_pair_country": "Japan",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 8. A1-C02-L07-S08 — Country and nationality (matching)

```json

{
  "prompt": "Match the pairs.",
  "optional_ar": "طابق كل كلمة بما يناسبها.",
  "pairs": [
    {
      "id": "p1",
      "left": "Egypt",
      "right": "Egyptian"
    },
    {
      "id": "p2",
      "left": "Brazil",
      "right": "Brazilian"
    },
    {
      "id": "p3",
      "left": "Japan",
      "right": "Japanese"
    }
  ],
  "feedback_correct": "All pairs match.",
  "feedback_incorrect": "Try the unmatched pairs again.",
  "evidence": "recognition only; right pairs lock; unique complete pairs required",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 9. A1-C02-L07-S09 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Japanese"
  ],
  "near_misses": [
    {
      "pattern": "ياباني / يابانية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Japan",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "ياباني / يابانية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L07-Nationality set 1-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 10. A1-C02-L07-S10 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Brazilian"
  ],
  "near_misses": [
    {
      "pattern": "برازيلي / برازيلية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Brazil",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "برازيلي / برازيلية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L07-Nationality set 1-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 11. A1-C02-L07-S11 — Remember the word (speaking)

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
    },
    {
      "pattern": "Egypt",
      "feedback": "Check the meaning and try again."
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
  "group": {
    "id": "A1-C02-L07-Nationality set 1-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 12. A1-C02-L07-S12 — Chinese (language_card)

```json

{
  "target": {
    "text": "Chinese",
    "audio": {
      "text": "Chinese",
      "speaker": "narrator"
    }
  },
  "required_meaning": "صيني / صينية",
  "example": {
    "text": "I'm Chinese.",
    "audio": {
      "text": "I'm Chinese.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 2",
    "title": "Nationality set 2",
    "mode": "set"
  },
  "lexical_pair_country": "China",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 13. A1-C02-L07-S13 — Italian (language_card)

```json

{
  "target": {
    "text": "Italian",
    "audio": {
      "text": "Italian",
      "speaker": "narrator"
    }
  },
  "required_meaning": "إيطالي / إيطالية",
  "example": {
    "text": "I'm Italian.",
    "audio": {
      "text": "I'm Italian.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 2",
    "title": "Nationality set 2",
    "mode": "set"
  },
  "lexical_pair_country": "Italy",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 14. A1-C02-L07-S14 — Australian (language_card)

```json

{
  "target": {
    "text": "Australian",
    "audio": {
      "text": "Australian",
      "speaker": "narrator"
    }
  },
  "required_meaning": "أسترالي / أسترالية",
  "example": {
    "text": "I'm Australian.",
    "audio": {
      "text": "I'm Australian.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L07-Nationality set 2",
    "title": "Nationality set 2",
    "mode": "set"
  },
  "lexical_pair_country": "Australia",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 15. A1-C02-L07-S15 — Country and nationality (matching)

```json

{
  "prompt": "Match the pairs.",
  "optional_ar": "طابق كل كلمة بما يناسبها.",
  "pairs": [
    {
      "id": "p1",
      "left": "China",
      "right": "Chinese"
    },
    {
      "id": "p2",
      "left": "Italy",
      "right": "Italian"
    },
    {
      "id": "p3",
      "left": "Australia",
      "right": "Australian"
    }
  ],
  "feedback_correct": "All pairs match.",
  "feedback_incorrect": "Try the unmatched pairs again.",
  "evidence": "recognition only; right pairs lock; unique complete pairs required",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 16. A1-C02-L07-S16 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Australian"
  ],
  "near_misses": [
    {
      "pattern": "أسترالي / أسترالية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Australia",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "أسترالي / أسترالية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L07-Nationality set 2-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 17. A1-C02-L07-S17 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Italian"
  ],
  "near_misses": [
    {
      "pattern": "إيطالي / إيطالية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Italy",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "إيطالي / إيطالية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L07-Nationality set 2-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 18. A1-C02-L07-S18 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Chinese"
  ],
  "near_misses": [
    {
      "pattern": "صيني / صينية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "China",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "صيني / صينية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L07-Nationality set 2-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 19. A1-C02-L07-S19 — Country or nationality? (choice)

```json

{
  "prompt": "Choose the nationality.",
  "optional_ar": "اختر الجنسية.",
  "options": [
    {
      "text": "Japan",
      "correct": false,
      "feedback": "Japan is a country."
    },
    {
      "text": "Japanese",
      "correct": true,
      "feedback": "Yes. Japanese is a nationality adjective."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 20. A1-C02-L07-S20 — Two sentence patterns (choice)

```json

{
  "prompt": "Which sentence gives a nationality?",
  "optional_ar": "أي جملة تذكر الجنسية؟",
  "options": [
    {
      "text": "I'm from China.",
      "correct": false,
      "feedback": "This gives a country of origin."
    },
    {
      "text": "I'm Chinese.",
      "correct": true,
      "feedback": "Correct."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 21. A1-C02-L07-S21 — Listen to the word beats (notice)

```json

{
  "models": [
    {
      "speaker": "narrator",
      "text": "Japanese",
      "audio": {
        "text": "Japanese",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "Chinese",
      "audio": {
        "text": "Chinese",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "Italian",
      "audio": {
        "text": "Italian",
        "speaker": "narrator"
      }
    }
  ],
  "note": "Japanese: final syllable. Chinese: final syllable. Italian: stress the second syllable. Listen for the stronger part.",
  "optional_ar": "استمع إلى المقطع الأقوى: الأخير في Japanese وChinese، والثاني في Italian.",
  "pronunciation_focus": {
    "accent": "British English target",
    "models": [
      {
        "word": "Japanese",
        "syllables": [
          "Jap",
          "a",
          "nese"
        ],
        "stress_index": 2
      },
      {
        "word": "Chinese",
        "syllables": [
          "Chi",
          "nese"
        ],
        "stress_index": 1
      },
      {
        "word": "Italian",
        "focus": "primary stress on second syllable; do not assess a fixed syllable count"
      }
    ],
    "audio_qa": "verify natural stress and syllabification in selected voice; no automatic stress rating"
  }
}

```

### 22. A1-C02-L07-S22 — Hear the stress (choice)

```json

{
  "prompt": "Which part sounds stronger?",
  "optional_ar": "أي مقطع أقوى؟",
  "options": [
    {
      "text": "1 · Jap",
      "correct": false,
      "feedback": "Listen to the last part."
    },
    {
      "text": "2 · a",
      "correct": false,
      "feedback": "Listen again."
    },
    {
      "text": "3 · nese",
      "correct": true,
      "feedback": "Yes. The last syllable is stressed."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "Japanese",
      "speaker": "narrator"
    },
    "transcript": "Japanese",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "audio_gate": "human audio QA before learner release",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "speaker_label": "hidden until answer"
}

```

### 23. A1-C02-L07-S23 — Count the beats (choice)

```json

{
  "prompt": "How many syllables?",
  "optional_ar": "كم مقطعًا صوتيًا؟",
  "options": [
    {
      "text": "2",
      "correct": true,
      "feedback": "Yes. Two syllables."
    },
    {
      "text": "3",
      "correct": false,
      "feedback": "Listen again: two beats."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "Chinese",
      "speaker": "narrator"
    },
    "transcript": "Chinese",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "audio_gate": "human audio QA before learner release",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "speaker_label": "hidden until answer"
}

```

### 24. A1-C02-L07-S24 — Listen and repeat (pronunciation)

```json

{
  "model": {
    "speaker": "mia",
    "text": "I'm Italian.",
    "audio": {
      "text": "I'm Italian.",
      "speaker": "mia"
    }
  },
  "focus": {
    "marked": "Italian",
    "tip": "Stress the second syllable."
  },
  "optional_ar": "النبر على المقطع الثاني.",
  "evidence": "listen/repeat and word matching only; not measured stress"
}

```

### 25. A1-C02-L07-S25 — Find the country word (speaking)

```json

{
  "prompt": "Say the country name that goes with this nationality.",
  "optional_ar": "اذكر اسم البلد المرتبط بالكلمة. هذا تدريب على الكلمات، وليس بيانات شخص.",
  "accepted": [
    "Japan"
  ],
  "near_misses": [
    {
      "pattern": "Japanese",
      "feedback": "Say the country, not the nationality."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "الجنسية: ياباني / يابانية — اسم الدولة؟",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "reverse lexical association",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 26. A1-C02-L07-S26 — Find the country word (speaking)

```json

{
  "prompt": "Say the country name that goes with this nationality.",
  "optional_ar": "اذكر اسم البلد المرتبط بالكلمة. هذا تدريب على الكلمات، وليس بيانات شخص.",
  "accepted": [
    "China"
  ],
  "near_misses": [
    {
      "pattern": "Chinese",
      "feedback": "Say the country, not the nationality."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "الجنسية: صيني / صينية — اسم الدولة؟",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "reverse lexical association",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 27. A1-C02-L07-S27 — Find the country word (speaking)

```json

{
  "prompt": "Say the country name that goes with this nationality.",
  "optional_ar": "اذكر اسم البلد المرتبط بالكلمة. هذا تدريب على الكلمات، وليس بيانات شخص.",
  "accepted": [
    "Brazil"
  ],
  "near_misses": [
    {
      "pattern": "Brazilian",
      "feedback": "Say the country, not the nationality."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "الجنسية: برازيلي / برازيلية — اسم الدولة؟",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "reverse lexical association",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 28. A1-C02-L07-S28 — Ask about nationality (dialogue)

```json

{
  "lines": [
    {
      "speaker": "alex",
      "text": "What nationality are you?",
      "audio": {
        "text": "What nationality are you?",
        "speaker": "alex"
      },
      "optional_ar": "ما جنسيتك؟"
    },
    {
      "speaker": "nora",
      "text": "I'm Australian.",
      "audio": {
        "text": "I'm Australian.",
        "speaker": "nora"
      },
      "optional_ar": "أنا أسترالية."
    },
    {
      "speaker": "nora",
      "text": "And you?",
      "audio": {
        "text": "And you?",
        "speaker": "nora"
      }
    },
    {
      "speaker": "alex",
      "text": "I'm Italian.",
      "audio": {
        "text": "I'm Italian.",
        "speaker": "alex"
      },
      "optional_ar": "أنا إيطالي."
    }
  ],
  "note": "Nationality is stated by the person.",
  "optional_ar": "الشخص هو من يذكر جنسيته."
}

```

### 29. A1-C02-L07-S29 — Ask the question (speaking)

```json

{
  "prompt": "Ask the visitor their nationality.",
  "optional_ar": "اسأل الزائر عن جنسيته.",
  "accepted": [
    "What nationality are you?"
  ],
  "near_misses": [
    {
      "pattern": "Where are you from?",
      "feedback": "Ask about nationality, not origin."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": null,
  "partner": {
    "speaker": "mia",
    "text": "Hello.",
    "audio": {
      "text": "Hello.",
      "speaker": "mia"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 30. A1-C02-L07-S30 — Two different facts (choice)

```json

{
  "prompt": "What nationality does the speaker say?",
  "optional_ar": "ما الجنسية التي ذكرها المتحدث؟",
  "options": [
    {
      "text": "Egyptian",
      "correct": false,
      "feedback": "Egypt is her origin here."
    },
    {
      "text": "Italian",
      "correct": true,
      "feedback": "Correct. She says Italian."
    },
    {
      "text": "Japanese",
      "correct": false,
      "feedback": "Listen to the nationality."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "I'm from Egypt. I'm Italian.",
      "speaker": "nora"
    },
    "transcript": "I'm from Egypt. I'm Italian.",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "speaker_label": "hidden until answer",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "audio_gate": "human audio QA before learner release"
}

```

### 31. A1-C02-L07-S31 — Write the nationality (text_input)

```json

{
  "prompt": "Write a sentence from the nationality field.",
  "optional_ar": "اكتب جملة تذكر الجنسية.",
  "accepted": [
    "I'm Chinese.",
    "I am Chinese."
  ],
  "near_misses": [
    {
      "pattern": "I'm from Chinese.",
      "feedback": "Nationality does not use from."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Your nationality": "Chinese"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "writing_review": "Check capital I, capital C, any apostrophe and the full stop.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 32. A1-C02-L07-S32 — Meet a visitor (guided_exchange)

```json

{
  "goal": "Exchange nationalities.",
  "optional_ar": null,
  "role_facts": {
    "Your nationality": "Brazilian",
    "Your country": "Japan"
  },
  "turns": [
    {
      "partner": {
        "speaker": "mia",
        "text": "Hello.",
        "audio": {
          "text": "Hello.",
          "speaker": "mia"
        }
      },
      "instruction": "Ask about nationality.",
      "optional_ar": "اسأل عن الجنسية.",
      "accepted": [
        "What nationality are you?"
      ],
      "required_moves": [
        "Ask about nationality."
      ],
      "near_misses": [
        {
          "pattern": "Where are you from?",
          "feedback": "Ask about nationality."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "mia",
        "text": "I'm Egyptian. And you?",
        "audio": {
          "text": "I'm Egyptian. And you?",
          "speaker": "mia"
        }
      },
      "instruction": "Give your nationality.",
      "optional_ar": "اذكر جنسيتك.",
      "accepted": [
        "I'm Brazilian.",
        "I am Brazilian."
      ],
      "required_moves": [
        "Give your nationality."
      ],
      "near_misses": [
        {
          "pattern": "I'm Japanese.",
          "feedback": "Check the nationality field."
        },
        {
          "pattern": "I'm from Brazil.",
          "feedback": "Give your nationality, not country."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "mia",
        "text": "Where are you from?",
        "audio": {
          "text": "Where are you from?",
          "speaker": "mia"
        }
      },
      "instruction": "Give your country.",
      "optional_ar": "اذكر بلدك.",
      "accepted": [
        "I'm from Japan.",
        "I am from Japan."
      ],
      "required_moves": [
        "Give your country."
      ],
      "near_misses": [
        {
          "pattern": "I'm from Brazil.",
          "feedback": "Check the country field."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    }
  ],
  "closing": {
    "speaker": "mia",
    "text": "Nice to meet you.",
    "audio": {
      "text": "Nice to meet you.",
      "speaker": "mia"
    }
  },
  "help_policy": "closed by default; role facts always visible; current instruction only; skip is practice, not success",
  "evidence": "fixed-fact communicative rehearsal; record support and modality per turn",
  "role_facts_display": "persistent; nested cards may be flattened into concise labelled fields; do not invent new contract without documenting",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 33. A1-C02-L07-S33 — What you can do (recap)

```json

{
  "items": [
    "Country: Japan → I’m from Japan.",
    "Nationality: Japanese → I’m Japanese.",
    "What nationality are you?",
    "Use the nationality stated by the person."
  ],
  "evidence": "self-review, not mastery"
}

```
