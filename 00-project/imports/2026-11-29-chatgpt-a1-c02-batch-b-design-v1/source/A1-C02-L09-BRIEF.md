# A1-C02-L09 — Introducing a Group

Position 8. Design only; not runtime JSON.

Introduce several people and describe shared facts.

قدّم مجموعة أشخاص واذكر المعلومات المشتركة بينهم.

Estimated duration: 18–25 min (not measured).

## Core language

American, British, Turkish

They're [nationality].; They're from [place].; They're students.; These are my friends.; This is [name] and [name].

## Sequence

### 1. A1-C02-L09-S01 — Introducing a Group (lesson_opening)

```json

{
  "prompt": "Introduce several people and describe shared facts.",
  "optional_ar": "قدّم مجموعة أشخاص واذكر المعلومات المشتركة بينهم."
}

```

### 2. A1-C02-L09-S02 — Turkish (language_card)

```json

{
  "target": {
    "text": "Turkish",
    "audio": {
      "text": "Turkish",
      "speaker": "narrator"
    }
  },
  "required_meaning": "تركي / تركية",
  "example": {
    "text": "I'm Turkish.",
    "audio": {
      "text": "I'm Turkish.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L09-Nationality set",
    "title": "Nationality set",
    "mode": "set"
  },
  "lexical_pair_country": "Turkey",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 3. A1-C02-L09-S03 — British (language_card)

```json

{
  "target": {
    "text": "British",
    "audio": {
      "text": "British",
      "speaker": "narrator"
    }
  },
  "required_meaning": "بريطاني / بريطانية",
  "example": {
    "text": "I'm British.",
    "audio": {
      "text": "I'm British.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L09-Nationality set",
    "title": "Nationality set",
    "mode": "set"
  },
  "lexical_pair_country": "the UK",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 4. A1-C02-L09-S04 — American (language_card)

```json

{
  "target": {
    "text": "American",
    "audio": {
      "text": "American",
      "speaker": "narrator"
    }
  },
  "required_meaning": "أمريكي / أمريكية",
  "example": {
    "text": "I'm American.",
    "audio": {
      "text": "I'm American.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L09-Nationality set",
    "title": "Nationality set",
    "mode": "set"
  },
  "lexical_pair_country": "the US",
  "pair_label_required": "Country word supplied as lexical association only, not a personal fact."
}

```

### 5. A1-C02-L09-S05 — Country and nationality (matching)

```json

{
  "prompt": "Match the pairs.",
  "optional_ar": "طابق كل كلمة بما يناسبها.",
  "pairs": [
    {
      "id": "p1",
      "left": "Turkey",
      "right": "Turkish"
    },
    {
      "id": "p2",
      "left": "the UK",
      "right": "British"
    },
    {
      "id": "p3",
      "left": "the US",
      "right": "American"
    }
  ],
  "feedback_correct": "All pairs match.",
  "feedback_incorrect": "Try the unmatched pairs again.",
  "evidence": "recognition only; right pairs lock; unique complete pairs required",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 6. A1-C02-L09-S06 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "American"
  ],
  "near_misses": [
    {
      "pattern": "أمريكي / أمريكية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "the US",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "أمريكي / أمريكية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L09-Nationality set-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 7. A1-C02-L09-S07 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "British"
  ],
  "near_misses": [
    {
      "pattern": "بريطاني / بريطانية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "the UK",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "بريطاني / بريطانية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L09-Nationality set-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 8. A1-C02-L09-S08 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Turkish"
  ],
  "near_misses": [
    {
      "pattern": "تركي / تركية",
      "feedback": "Say it in English."
    },
    {
      "pattern": "Turkey",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "تركي / تركية",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": {
    "id": "A1-C02-L09-Nationality set-recall",
    "title": "Remember the nationalities",
    "mode": "sequence"
  },
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 9. A1-C02-L09-S09 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Mexican"
  ],
  "near_misses": [
    {
      "pattern": "مكسيكي",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "مكسيكي",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Mexican",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 10. A1-C02-L09-S10 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Spanish"
  ],
  "near_misses": [
    {
      "pattern": "إسباني",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "إسباني",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Spanish",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 11. A1-C02-L09-S11 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Chinese"
  ],
  "near_misses": [
    {
      "pattern": "صيني",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "صيني",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Chinese",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 12. A1-C02-L09-S12 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Australian"
  ],
  "near_misses": [
    {
      "pattern": "أسترالي",
      "feedback": "Say it in English."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "أسترالي",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "recycled_word": "Australian",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 13. A1-C02-L09-S13 — Welcome two friends (scene_sequence)

```json

{
  "scenes": [
    {
      "label": "One friend",
      "image": "one-friend",
      "lines": [
        {
          "speaker": "maya",
          "text": "Hello. This is my friend, Mia.",
          "audio": {
            "text": "Hello. This is my friend, Mia.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Nice to meet you.",
          "audio": {
            "text": "Nice to meet you.",
            "speaker": "alex"
          }
        }
      ]
    },
    {
      "label": "Two friends",
      "image": "two-friends",
      "lines": [
        {
          "speaker": "maya",
          "text": "These are my friends, Leo and Mia.",
          "audio": {
            "text": "These are my friends, Leo and Mia.",
            "speaker": "maya"
          },
          "optional_ar": "هذان صديقاي، ليو وميا."
        },
        {
          "speaker": "alex",
          "text": "Nice to meet you.",
          "audio": {
            "text": "Nice to meet you.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "leo",
          "text": "Nice to meet you, too.",
          "audio": {
            "text": "Nice to meet you, too.",
            "speaker": "leo"
          }
        }
      ]
    }
  ],
  "evidence": "presentation only",
  "completion": "Visit all scenes; independent audio; back/replay; no scored answer."
}

```

### 14. A1-C02-L09-S14 — One or two friends (notice)

```json

{
  "models": [
    {
      "speaker": "narrator",
      "text": "This is my friend, Mia.",
      "audio": {
        "text": "This is my friend, Mia.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "These are my friends, Leo and Mia.",
      "audio": {
        "text": "These are my friends, Leo and Mia.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "This is Leo and Mia.",
      "audio": {
        "text": "This is Leo and Mia.",
        "speaker": "narrator"
      }
    }
  ],
  "note": "Use these are to introduce more than one friend. This is Leo and Mia is also natural when introducing named people.",
  "optional_ar": "استخدم These are لتقديم أكثر من صديق. ويصح أيضًا This is Leo and Mia عند تقديمهما بالاسم.",
  "asset": "one-two-friends",
  "highlight": [
    "This is",
    "These are",
    "friend",
    "friends"
  ],
  "bounded_plural": "friends"
}

```

### 15. A1-C02-L09-S15 — Hear this and these (pronunciation)

```json

{
  "model": {
    "speaker": "narrator",
    "text": "This is. These are.",
    "audio": {
      "text": "This is. These are.",
      "speaker": "narrator"
    }
  },
  "focus": {
    "marked": "This / These",
    "tip": "Listen: this has a short vowel; these has a longer vowel and ends with a voiced z sound."
  },
  "optional_ar": "استمع إلى الفرق بين الصوتين ونهاية الكلمة.",
  "evidence": "rehearsal and self-comparison only; human audio QA"
}

```

### 16. A1-C02-L09-S16 — Which word? (choice)

```json

{
  "prompt": "Which word comes first?",
  "optional_ar": "ما أول كلمة؟",
  "options": [
    {
      "text": "This",
      "correct": false,
      "feedback": "Listen to the first word."
    },
    {
      "text": "These",
      "correct": true,
      "feedback": "Correct. These."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "These are my friends.",
      "speaker": "maya"
    },
    "transcript": "These are my friends.",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "audio_gate": "human audio QA before learner release",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "speaker_label": "hidden until answer"
}

```

### 17. A1-C02-L09-S17 — Introduce two friends (reorder)

```json

{
  "prompt": "Put the words in order.",
  "optional_ar": "رتّب الكلمات.",
  "items": [
    "Mia.",
    "and",
    "Leo",
    "friends,",
    "my",
    "are",
    "These"
  ],
  "correct_order": [
    "These",
    "are",
    "my",
    "friends,",
    "Leo",
    "and",
    "Mia."
  ],
  "feedback_correct": "Yes. These are my friends, Leo and Mia.",
  "feedback_incorrect": "Check the word order and try again.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 18. A1-C02-L09-S18 — Introduce your friends (speaking)

```json

{
  "prompt": "Introduce both friends using These are.",
  "optional_ar": "قدّم الصديقين باستخدام These are.",
  "accepted": [
    "These are my friends, Leo and Mia.",
    "These are my friends, Mia and Leo."
  ],
  "near_misses": [
    {
      "pattern": "This is Leo and Mia.",
      "feedback": "That is a natural introduction. Here practise These are."
    },
    {
      "pattern": "These are my friend, Leo and Mia.",
      "feedback": "Use friends for two people."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Friends": "Leo and Mia"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 19. A1-C02-L09-S19 — Talk about the same group (pattern_explorer)

```json

{
  "layout": "perspective",
  "participants": [
    {
      "id": "leo",
      "name": "Leo",
      "facts": {
        "Role": "Student",
        "Country": "Brazil",
        "Nationality": "Brazilian"
      }
    },
    {
      "id": "mia",
      "name": "Mia",
      "facts": {
        "Role": "Student",
        "Country": "Brazil",
        "Nationality": "Brazilian"
      }
    },
    {
      "id": "maya",
      "name": "Maya"
    },
    {
      "id": "alex",
      "name": "Alex"
    }
  ],
  "groups": [
    {
      "id": "pair",
      "members": [
        "leo",
        "mia"
      ]
    }
  ],
  "models": [
    {
      "speaker": "leo",
      "addressee": [
        "alex"
      ],
      "referent": [
        "leo",
        "mia"
      ],
      "lines": [
        {
          "speaker": "leo",
          "text": "We're students.",
          "audio": {
            "text": "We're students.",
            "speaker": "leo"
          }
        }
      ]
    },
    {
      "speaker": "alex",
      "addressee": [
        "leo",
        "mia"
      ],
      "referent": [
        "leo",
        "mia"
      ],
      "lines": [
        {
          "speaker": "alex",
          "text": "You're students.",
          "audio": {
            "text": "You're students.",
            "speaker": "alex"
          }
        }
      ]
    },
    {
      "speaker": "maya",
      "addressee": [
        "alex"
      ],
      "referent": [
        "leo",
        "mia"
      ],
      "lines": [
        {
          "speaker": "maya",
          "text": "They're students.",
          "audio": {
            "text": "They're students.",
            "speaker": "maya"
          },
          "optional_ar": "هما طالبان."
        },
        {
          "speaker": "maya",
          "text": "They are students.",
          "audio": {
            "text": "They are students.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "maya",
          "text": "They're from Brazil.",
          "audio": {
            "text": "They're from Brazil.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "maya",
          "text": "They're Brazilian.",
          "audio": {
            "text": "They're Brazilian.",
            "speaker": "maya"
          }
        }
      ]
    }
  ],
  "required_labels": {
    "Speaking": "يتحدث",
    "Listening": "يستمع",
    "Group": "مجموعة"
  },
  "note": "They describes people outside the speaker and addressee. The shared facts stay the same.",
  "optional_ar": "they للحديث عن أشخاص آخرين. المعلومات المشتركة لا تتغير.",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits."
}

```

### 20. A1-C02-L09-S20 — Choose the shared fact (choice)

```json

{
  "prompt": "Both people are students. Maya talks about them to Alex.",
  "optional_ar": "مايا تتحدث عنهما إلى أليكس.",
  "options": [
    {
      "text": "They're students.",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "We're students.",
      "correct": false,
      "feedback": "Maya is not in the group."
    },
    {
      "text": "You're students.",
      "correct": false,
      "feedback": "Maya is speaking to Alex, not the group."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 21. A1-C02-L09-S21 — Same or different? (pattern_explorer)

```json

{
  "layout": "profile",
  "profiles": [
    {
      "id": "same",
      "name": "Two visitors",
      "facts": {
        "Nora": "British · Teacher",
        "Emma": "British · Teacher"
      },
      "lines": [
        {
          "speaker": "narrator",
          "text": "They're British.",
          "audio": {
            "text": "They're British.",
            "speaker": "narrator"
          }
        },
        {
          "speaker": "narrator",
          "text": "They're teachers.",
          "audio": {
            "text": "They're teachers.",
            "speaker": "narrator"
          }
        }
      ]
    },
    {
      "id": "different",
      "name": "Two other visitors",
      "facts": {
        "Eli": "American · Student",
        "Daniel": "Turkish · Student"
      },
      "lines": [
        {
          "speaker": "narrator",
          "text": "They're students.",
          "audio": {
            "text": "They're students.",
            "speaker": "narrator"
          }
        },
        {
          "speaker": "narrator",
          "text": "Eli is American. Daniel is Turkish.",
          "audio": {
            "text": "Eli is American. Daniel is Turkish.",
            "speaker": "narrator"
          }
        }
      ]
    }
  ],
  "note": "Both cards in each pair are fictional. Report only shared facts.",
  "optional_ar": "اذكر فقط المعلومات المشتركة. عند اختلاف الجنسية، حدّد الشخص.",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits.",
  "required_labels": {
    "Nationality": "جنسية",
    "Role": "الدور"
  }
}

```

### 22. A1-C02-L09-S22 — Report a shared nationality (speaking)

```json

{
  "prompt": "Say the nationality of both visitors.",
  "optional_ar": "اذكر جنسيتهما المشتركة.",
  "accepted": [
    "They're Turkish.",
    "They are Turkish."
  ],
  "near_misses": [
    {
      "pattern": "They're from Turkey.",
      "feedback": "Give their nationality."
    },
    {
      "pattern": "We're Turkish.",
      "feedback": "Talk about the other people."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Visitors": "Daniel and Eli",
    "Both nationalities": "Turkish"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 23. A1-C02-L09-S23 — Report a shared country (speaking)

```json

{
  "prompt": "Say where both visitors are from.",
  "optional_ar": "اذكر بلدهما المشترك.",
  "accepted": [
    "They're from the UK.",
    "They are from the UK.",
    "They're from the United Kingdom.",
    "They are from the United Kingdom."
  ],
  "near_misses": [
    {
      "pattern": "They're from UK.",
      "feedback": "Use the before UK."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Visitors": "Nora and Emma",
    "Both countries": "the UK"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 24. A1-C02-L09-S24 — Listen to a group description (choice)

```json

{
  "prompt": "What is their shared country?",
  "optional_ar": "ما بلدهما المشترك؟",
  "options": [
    {
      "text": "Spain",
      "correct": false,
      "feedback": "Listen to the country."
    },
    {
      "text": "Mexico",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "Italy",
      "correct": false,
      "feedback": "Listen again."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "These are Leo and Eli. They're students. They're from Mexico.",
      "speaker": "maya"
    },
    "transcript": "These are Leo and Eli. They're students. They're from Mexico.",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "speaker_label": "hidden until answer",
  "audio_gate": "human audio QA before learner release"
}

```

### 25. A1-C02-L09-S25 — Write a group fact (text_input)

```json

{
  "prompt": "Write one sentence about both visitors.",
  "optional_ar": "اكتب جملة عن دورهما المشترك.",
  "accepted": [
    "They're teachers.",
    "They are teachers."
  ],
  "near_misses": [
    {
      "pattern": "They're a teacher.",
      "feedback": "Use teachers for more than one person."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Visitors": "Nora and Emma",
    "Both roles": "Teachers"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "writing_review": "Check capital T, any apostrophe and full stop.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 26. A1-C02-L09-S26 — Join two facts (notice)

```json

{
  "models": [
    {
      "speaker": "narrator",
      "text": "They are students and they are from Spain.",
      "audio": {
        "text": "They are students and they are from Spain.",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "Leo and Mia are students.",
      "audio": {
        "text": "Leo and Mia are students.",
        "speaker": "narrator"
      }
    }
  ],
  "note": "and joins two facts or names.",
  "optional_ar": "and تعني و. تصل بين معلومتين أو اسمين.",
  "supporting_only": true
}

```

### 27. A1-C02-L09-S27 — Join the facts (text_input)

```json

{
  "prompt": "Write the two facts using and.",
  "optional_ar": "اربط المعلومتين بكلمة and.",
  "accepted": [
    "They're students and they're from Spain.",
    "They are students and they are from Spain.",
    "They're from Spain and they're students.",
    "They are from Spain and they are students.",
    "They're students and from Spain.",
    "They are students and from Spain.",
    "They're from Spain and students.",
    "They are from Spain and students."
  ],
  "near_misses": [
    {
      "pattern": "They're students.",
      "feedback": "Add the country with and."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Both roles": "Students",
    "Both countries": "Spain"
  },
  "partner": null,
  "group": null,
  "evidence": "supported writing expansion; not extra checkpoint requirement",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 28. A1-C02-L09-S28 — Remember a nationality (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "Japanese"
  ],
  "near_misses": [
    {
      "pattern": "Japan",
      "feedback": "Say the nationality."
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
  "group": null,
  "evidence": "milestone 2 delayed lexical recall",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 29. A1-C02-L09-S29 — Welcome two visitors (guided_exchange)

```json

{
  "goal": "Introduce friends and report shared and different facts.",
  "optional_ar": "قدّم الصديقتين واذكر المعلومات المطلوبة.",
  "role_facts": {
    "Friend 1": {
      "Name": "Nora",
      "Pronoun": "she",
      "Country": "the US",
      "Nationality": "American",
      "Role": "Teacher"
    },
    "Friend 2": {
      "Name": "Emma",
      "Pronoun": "she",
      "Country": "the US",
      "Nationality": "British",
      "Role": "Teacher"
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
      "instruction": "Introduce both friends.",
      "optional_ar": "قدّم الصديقتين.",
      "accepted": [
        "These are my friends, Nora and Emma.",
        "These are my friends, Emma and Nora.",
        "This is Nora and Emma.",
        "This is Emma and Nora.",
        "These are Nora and Emma.",
        "These are Emma and Nora."
      ],
      "required_moves": [
        "Introduce both friends."
      ],
      "near_misses": [
        {
          "pattern": "This is Nora.",
          "feedback": "Introduce both friends."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "Nice to meet you.",
        "audio": {
          "text": "Nice to meet you.",
          "speaker": "alex"
        }
      },
      "instruction": "Say their shared role.",
      "optional_ar": "اذكر دورهما المشترك.",
      "accepted": [
        "They're teachers.",
        "They are teachers."
      ],
      "required_moves": [
        "Say their shared role."
      ],
      "near_misses": [
        {
          "pattern": "We're teachers.",
          "feedback": "Talk about the two friends."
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
      "instruction": "Give their shared country.",
      "optional_ar": "اذكر بلدهما المشترك.",
      "accepted": [
        "They're from the US.",
        "They are from the US.",
        "They're from the United States.",
        "They are from the United States."
      ],
      "required_moves": [
        "Give their shared country."
      ],
      "near_misses": [
        {
          "pattern": "They're American.",
          "feedback": "Give the country; their nationalities differ."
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
      "instruction": "Give Nora’s nationality.",
      "optional_ar": "اذكر جنسية نورا.",
      "accepted": [
        "She's American.",
        "She is American.",
        "Nora is American."
      ],
      "required_moves": [
        "Give Nora’s nationality."
      ],
      "near_misses": [
        {
          "pattern": "They're American.",
          "feedback": "Only Nora has that nationality."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    }
  ],
  "closing": {
    "speaker": "alex",
    "text": "Thanks. See you later.",
    "audio": {
      "text": "Thanks. See you later.",
      "speaker": "alex"
    }
  },
  "help_policy": "closed by default; role facts always visible; current instruction only; skip is practice, not success",
  "evidence": "fixed-fact communicative rehearsal; record support and modality per turn",
  "role_facts_display": "persistent; nested cards may be flattened into concise labelled fields; do not invent new contract without documenting",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 30. A1-C02-L09-S30 — What you can do (recap)

```json

{
  "items": [
    "These are my friends, Leo and Mia.",
    "This is Leo and Mia.",
    "They are / They’re students.",
    "Only report facts that both people share."
  ],
  "evidence": "self-review, not mastery"
}

```
