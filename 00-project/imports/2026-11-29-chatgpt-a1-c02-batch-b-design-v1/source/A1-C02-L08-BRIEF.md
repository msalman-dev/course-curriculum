# A1-C02-L08 — Talking About Us

Position 5. Design only; not runtime JSON.

Speak for a group and check its details.

تحدّث باسم مجموعة وتحقّق من بياناتها.

Estimated duration: 17–23 min (not measured).

## Core language

group, now

We're students.; We're from [place].; We aren't [role].; We're not [role].; Are you students?; Yes, we are.; No, we aren't.; Are we in Room A?

## Sequence

### 1. A1-C02-L08-S01 — Talking About Us (lesson_opening)

```json

{
  "prompt": "Speak for a group and check its details.",
  "optional_ar": "تحدّث باسم مجموعة وتحقّق من بياناتها."
}

```

### 2. A1-C02-L08-S02 — Two visitors (scene_sequence)

```json

{
  "scenes": [
    {
      "label": "At reception",
      "facts": {
        "Maya": "Student",
        "Mia": "Student",
        "Group country": "Egypt"
      },
      "image": "group-reception",
      "lines": [
        {
          "speaker": "maya",
          "text": "Hello. I'm Maya.",
          "audio": {
            "text": "Hello. I'm Maya.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "mia",
          "text": "I'm Mia.",
          "audio": {
            "text": "I'm Mia.",
            "speaker": "mia"
          }
        },
        {
          "speaker": "maya",
          "text": "We're students.",
          "audio": {
            "text": "We're students.",
            "speaker": "maya"
          },
          "optional_ar": "نحن طالبات."
        },
        {
          "speaker": "maya",
          "text": "We're from Egypt.",
          "audio": {
            "text": "We're from Egypt.",
            "speaker": "maya"
          },
          "optional_ar": "نحن من مصر."
        }
      ]
    },
    {
      "label": "Room B",
      "facts": {
        "Group location": "Room B"
      },
      "image": "room-b-group",
      "lines": [
        {
          "speaker": "mia",
          "text": "We're in Room B now.",
          "audio": {
            "text": "We're in Room B now.",
            "speaker": "mia"
          },
          "optional_ar": "نحن في الغرفة B الآن."
        }
      ]
    }
  ],
  "evidence": "supported encounter; no assessment",
  "completion": "Visit all scenes; independent audio; back/replay; no scored answer."
}

```

### 3. A1-C02-L08-S03 — group (language_card)

```json

{
  "target": {
    "text": "group",
    "audio": {
      "text": "group",
      "speaker": "narrator"
    }
  },
  "required_meaning": "مجموعة",
  "example": {
    "text": "A group of students.",
    "audio": {
      "text": "A group of students.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L08-words",
    "title": "Two useful words",
    "mode": "set"
  },
  "asset": "one-two-roles",
  "example_optional_ar": "مجموعة من الطلاب."
}

```

### 4. A1-C02-L08-S04 — now (language_card)

```json

{
  "target": {
    "text": "now",
    "audio": {
      "text": "now",
      "speaker": "narrator"
    }
  },
  "required_meaning": "الآن",
  "example": {
    "text": "I'm here now.",
    "audio": {
      "text": "I'm here now.",
      "speaker": "narrator"
    }
  },
  "group": {
    "id": "A1-C02-L08-words",
    "title": "Two useful words",
    "mode": "set"
  }
}

```

### 5. A1-C02-L08-S05 — One or more (notice)

```json

{
  "models": [
    {
      "speaker": "narrator",
      "text": "a student",
      "audio": {
        "text": "a student",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "students",
      "audio": {
        "text": "students",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "a teacher",
      "audio": {
        "text": "a teacher",
        "speaker": "narrator"
      }
    },
    {
      "speaker": "narrator",
      "text": "teachers",
      "audio": {
        "text": "teachers",
        "speaker": "narrator"
      }
    }
  ],
  "note": "For two or more, use students or teachers, without a.",
  "optional_ar": "لأكثر من شخص: students أو teachers دون a.",
  "facts": {
    "one": "شخص واحد",
    "two": "شخصان"
  },
  "asset": "one-two-roles"
}

```

### 6. A1-C02-L08-S06 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "now"
  ],
  "near_misses": [
    {
      "pattern": "الآن",
      "feedback": "Say it in English."
    },
    {
      "pattern": "here",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "الآن",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 7. A1-C02-L08-S07 — Remember the word (speaking)

```json

{
  "prompt": "Say it in English.",
  "optional_ar": "قلها بالإنجليزية.",
  "accepted": [
    "group"
  ],
  "near_misses": [
    {
      "pattern": "مجموعة",
      "feedback": "Say it in English."
    },
    {
      "pattern": "person",
      "feedback": "Check the meaning and try again."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": {
    "text": "مجموعة",
    "lang": "ar"
  },
  "role_facts": null,
  "partner": null,
  "group": null,
  "evidence": "cued lexical recall; no visible English target",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 8. A1-C02-L08-S08 — Who is speaking? (pattern_explorer)

```json

{
  "layout": "perspective",
  "participants": [
    {
      "id": "maya",
      "name": "Maya",
      "facts": {
        "Role": "Student",
        "Country": "Egypt"
      }
    },
    {
      "id": "mia",
      "name": "Mia",
      "facts": {
        "Role": "Student",
        "Country": "Egypt"
      }
    },
    {
      "id": "alex",
      "name": "Alex",
      "facts": {
        "Role": "Teacher"
      }
    }
  ],
  "groups": [
    {
      "id": "visitors",
      "members": [
        "maya",
        "mia"
      ]
    }
  ],
  "models": [
    {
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
          "text": "We're students.",
          "audio": {
            "text": "We're students.",
            "speaker": "maya"
          },
          "optional_ar": "نحن طالبات."
        },
        {
          "speaker": "maya",
          "text": "We are students.",
          "audio": {
            "text": "We are students.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "maya",
          "text": "We're from Egypt.",
          "audio": {
            "text": "We're from Egypt.",
            "speaker": "maya"
          }
        }
      ]
    },
    {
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
          "text": "You're students.",
          "audio": {
            "text": "You're students.",
            "speaker": "alex"
          },
          "optional_ar": "أنتنّ طالبات."
        },
        {
          "speaker": "alex",
          "text": "You are students.",
          "audio": {
            "text": "You are students.",
            "speaker": "alex"
          }
        },
        {
          "speaker": "alex",
          "text": "You're from Egypt.",
          "audio": {
            "text": "You're from Egypt.",
            "speaker": "alex"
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
  "note": "The same two people. We includes the speaker; you means the people being spoken to.",
  "optional_ar": "نفس الشخصين. we تشمل المتحدث، وyou تشير إلى من يخاطبهم.",
  "evidence": "exploration only; group participants explicit",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits."
}

```

### 9. A1-C02-L08-S09 — Who is speaking? (choice)

```json

{
  "prompt": "Maya speaks for Maya and Mia. Choose the sentence.",
  "optional_ar": "مايا تتحدث باسمها وباسم ميا. اختر الجملة.",
  "options": [
    {
      "text": "We're students.",
      "correct": true,
      "feedback": "Yes. Maya speaks for both."
    },
    {
      "text": "I'm a student.",
      "correct": false,
      "feedback": "This is about Maya alone."
    },
    {
      "text": "You're students.",
      "correct": false,
      "feedback": "This speaks to the group."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 10. A1-C02-L08-S10 — Speak for your group (speaking)

```json

{
  "prompt": "Say your shared role.",
  "optional_ar": "اذكر دوركما معًا.",
  "accepted": [
    "We're students.",
    "We are students."
  ],
  "near_misses": [
    {
      "pattern": "I am a student.",
      "feedback": "Speak for both of you."
    },
    {
      "pattern": "We're a student.",
      "feedback": "Use students for two people."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "You": "Maya",
    "Partner": "Mia",
    "Both": "Students"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 11. A1-C02-L08-S11 — Group origin (speaking)

```json

{
  "prompt": "Say where your group is from.",
  "optional_ar": "اذكر بلد المجموعة.",
  "accepted": [
    "We're from Japan.",
    "We are from Japan."
  ],
  "near_misses": [
    {
      "pattern": "I'm from Japan.",
      "feedback": "Speak for the group."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "You": "Mia",
    "Partner": "Nora",
    "Shared country": "Japan"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 12. A1-C02-L08-S12 — Check the group (notice)

```json

{
  "models": [
    {
      "speaker": "alex",
      "text": "Are you students?",
      "audio": {
        "text": "Are you students?",
        "speaker": "alex"
      }
    },
    {
      "speaker": "maya",
      "text": "Yes, we are.",
      "audio": {
        "text": "Yes, we are.",
        "speaker": "maya"
      }
    },
    {
      "speaker": "alex",
      "text": "Are you teachers?",
      "audio": {
        "text": "Are you teachers?",
        "speaker": "alex"
      }
    },
    {
      "speaker": "maya",
      "text": "No, we aren't.",
      "audio": {
        "text": "No, we aren't.",
        "speaker": "maya"
      }
    }
  ],
  "note": "You asks the group; we answers for the group. Use the full form in a positive short answer.",
  "optional_ar": "السؤال للمجموعة بـ you، والإجابة باسمها بـ we. لا تختصر we are في الإجابة القصيرة."
}

```

### 13. A1-C02-L08-S13 — Ask the group (reorder)

```json

{
  "prompt": "Put the words in order.",
  "optional_ar": "رتّب الكلمات.",
  "items": [
    "students?",
    "you",
    "Are"
  ],
  "correct_order": [
    "Are",
    "you",
    "students?"
  ],
  "feedback_correct": "Yes. Are you students?",
  "feedback_incorrect": "Check the word order and try again.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 14. A1-C02-L08-S14 — Choose the full short answer (choice)

```json

{
  "prompt": "The two visitors are students. Are you students?",
  "optional_ar": "أنت ضمن المجموعة. اختر الرد.",
  "options": [
    {
      "text": "Yes, we are.",
      "correct": true,
      "feedback": "Correct."
    },
    {
      "text": "Yes, we're.",
      "correct": false,
      "feedback": "Use the full short answer."
    },
    {
      "text": "Yes, you are.",
      "correct": false,
      "feedback": "Answer for your group."
    }
  ],
  "stimulus": null,
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 15. A1-C02-L08-S15 — Confirm your role (speaking)

```json

{
  "prompt": "Answer Alex with a short yes answer.",
  "optional_ar": "أجب بنعم باسم المجموعة.",
  "accepted": [
    "Yes, we are."
  ],
  "near_misses": [
    {
      "pattern": "Yes, we're.",
      "feedback": "Use the full form: Yes, we are."
    },
    {
      "pattern": "Yes, I am.",
      "feedback": "Answer for your group."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Group role": "Students"
  },
  "partner": {
    "speaker": "alex",
    "text": "Are you students?",
    "audio": {
      "text": "Are you students?",
      "speaker": "alex"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "guard": "affirmative_short_answer",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 16. A1-C02-L08-S16 — Correct a group fact (notice)

```json

{
  "models": [
    {
      "speaker": "maya",
      "text": "We aren't teachers.",
      "audio": {
        "text": "We aren't teachers.",
        "speaker": "maya"
      }
    },
    {
      "speaker": "maya",
      "text": "We're not teachers.",
      "audio": {
        "text": "We're not teachers.",
        "speaker": "maya"
      }
    },
    {
      "speaker": "maya",
      "text": "We are not teachers.",
      "audio": {
        "text": "We are not teachers.",
        "speaker": "maya"
      }
    },
    {
      "speaker": "maya",
      "text": "We're students.",
      "audio": {
        "text": "We're students.",
        "speaker": "maya"
      }
    }
  ],
  "note": "These negative forms have the same meaning.",
  "optional_ar": "هذه الصيغ المنفية لها المعنى نفسه."
}

```

### 17. A1-C02-L08-S17 — Correct the role (speaking)

```json

{
  "prompt": "Say no and give your group role.",
  "optional_ar": "انفِ الدور الخطأ واذكر الصحيح.",
  "accepted": [
    "No, we aren't. We're students.",
    "No, we're students.",
    "No, we are not. We are students.",
    "No, we are students.",
    "No, we're not. We're students."
  ],
  "near_misses": [
    {
      "pattern": "No, we aren't.",
      "feedback": "Now give the correct role."
    },
    {
      "pattern": "No, I'm a student.",
      "feedback": "Speak for both."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Shared role": "Students"
  },
  "partner": {
    "speaker": "alex",
    "text": "Are you teachers?",
    "audio": {
      "text": "Are you teachers?",
      "speaker": "alex"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 18. A1-C02-L08-S18 — Two ways to say no (speaking)

```json

{
  "prompt": "Say that your group is not from Spain.",
  "optional_ar": "قل إن المجموعة ليست من إسبانيا.",
  "accepted": [
    "We aren't from Spain.",
    "We're not from Spain.",
    "We are not from Spain."
  ],
  "near_misses": [
    {
      "pattern": "We're from Spain.",
      "feedback": "Use not to reject the information."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Shared country": "Italy"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 19. A1-C02-L08-S19 — Check the room (pattern_explorer)

```json

{
  "layout": "perspective",
  "participants": [
    {
      "id": "maya",
      "name": "Maya"
    },
    {
      "id": "mia",
      "name": "Mia"
    },
    {
      "id": "alex",
      "name": "Alex"
    }
  ],
  "groups": [
    {
      "id": "visitors",
      "members": [
        "maya",
        "mia"
      ],
      "facts": {
        "Location": "Room B"
      }
    }
  ],
  "models": [
    {
      "speaker": "maya",
      "addressee": [
        "alex"
      ],
      "lines": [
        {
          "speaker": "maya",
          "text": "Are we in Room A?",
          "audio": {
            "text": "Are we in Room A?",
            "speaker": "maya"
          },
          "optional_ar": "هل نحن في الغرفة A؟"
        },
        {
          "speaker": "alex",
          "text": "No, you aren't. You're in Room B.",
          "audio": {
            "text": "No, you aren't. You're in Room B.",
            "speaker": "alex"
          },
          "optional_ar": "لا، لستم في الغرفة A. أنتم في الغرفة B."
        }
      ]
    },
    {
      "speaker": "alex",
      "addressee": [
        "maya",
        "mia"
      ],
      "lines": [
        {
          "speaker": "alex",
          "text": "Are you in Room B?",
          "audio": {
            "text": "Are you in Room B?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "mia",
          "text": "Yes, we are.",
          "audio": {
            "text": "Yes, we are.",
            "speaker": "mia"
          }
        }
      ]
    }
  ],
  "asset": "room-b-group",
  "note": "The visitors use we. Alex uses you.",
  "optional_ar": "الزائران يستخدمان we، وأليكس يستخدم you.",
  "completion": "Open every authored view; no scored answer; stop audio on change; use approved layout when it fits."
}

```

### 20. A1-C02-L08-S20 — Ask about your room (speaking)

```json

{
  "prompt": "Ask if your group is in Room A.",
  "optional_ar": "اسأل هل مجموعتك في الغرفة A.",
  "accepted": [
    "Are we in Room A?"
  ],
  "near_misses": [
    {
      "pattern": "Am I in Room A?",
      "feedback": "Ask for the whole group."
    },
    {
      "pattern": "Are you in Room A?",
      "feedback": "Ask about your own group."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "You and partner": "One group",
    "Room to check": "A"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 21. A1-C02-L08-S21 — Help the group (speaking)

```json

{
  "prompt": "Answer the group. Give the correct room.",
  "optional_ar": "أجب المجموعة واذكر الغرفة الصحيحة.",
  "accepted": [
    "No, you aren't. You're in Room B.",
    "No, you are not. You are in Room B.",
    "No, you're in Room B.",
    "No, you are in Room B."
  ],
  "near_misses": [
    {
      "pattern": "No, we aren't.",
      "feedback": "You are outside the group. Use you."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "You": "Receptionist",
    "Visitors’ location": "Room B"
  },
  "partner": {
    "speaker": "leo",
    "text": "Are we in Room A?",
    "audio": {
      "text": "Are we in Room A?",
      "speaker": "leo"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 22. A1-C02-L08-S22 — Listen to two visitors (choice)

```json

{
  "prompt": "What is their shared role?",
  "optional_ar": "استمع واختر دور المجموعة.",
  "options": [
    {
      "text": "Teachers",
      "correct": false,
      "feedback": "Listen for students."
    },
    {
      "text": "Students",
      "correct": true,
      "feedback": "Correct. Students."
    }
  ],
  "stimulus": {
    "kind": "audio",
    "audio": {
      "text": "We're from China. We're students.",
      "speaker": "mia"
    },
    "transcript": "We're from China. We're students.",
    "reveal": "after_response"
  },
  "evidence": "audio-first comprehension; hide text/speaker clues before response",
  "speaker_label": "hidden until answer",
  "first_attempt": "retain first response and support/modality separately; retries for practice only",
  "audio_gate": "human audio QA before learner release"
}

```

### 23. A1-C02-L08-S23 — Write a group fact (text_input)

```json

{
  "prompt": "Write one sentence about your group’s country.",
  "optional_ar": "اكتب جملة عن بلد مجموعتك.",
  "accepted": [
    "We're from Mexico.",
    "We are from Mexico."
  ],
  "near_misses": [
    {
      "pattern": "I'm from Mexico.",
      "feedback": "Write about the group."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": false,
  "cue": null,
  "role_facts": {
    "Shared country": "Mexico"
  },
  "partner": null,
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking",
  "writing_review": "Check capital W, capital M, any apostrophe and the full stop. Case/punctuation not automatically graded.",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 24. A1-C02-L08-S26 — Ask two visitors (speaking)

```json

{
  "prompt": "Ask the two visitors if they are students.",
  "optional_ar": "اسأل الزائرين إن كانا طالبين.",
  "accepted": [
    "Are you students?"
  ],
  "near_misses": [
    {
      "pattern": "Are you a student?",
      "feedback": "Ask both visitors, not one."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "You": "Receptionist",
    "Visitors": "Maya and Mia"
  },
  "partner": {
    "speaker": "mia",
    "text": "Hello.",
    "audio": {
      "text": "Hello.",
      "speaker": "mia"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking"
}

```

### 25. A1-C02-L08-S27 — Answer for both (speaking)

```json

{
  "prompt": "Give a short negative answer.",
  "optional_ar": "أجب بالنفي باسم المجموعة.",
  "accepted": [
    "No, we aren't.",
    "No, we are not.",
    "No, we're not."
  ],
  "near_misses": [
    {
      "pattern": "No, I'm not.",
      "feedback": "Speak for both people."
    }
  ],
  "feedback_success": "Well done. Your answer matches the task.",
  "feedback_no_match": "Try again. Check the cue or the facts.",
  "allow_retry": true,
  "text_fallback": true,
  "cue": null,
  "role_facts": {
    "Group role": "Students"
  },
  "partner": {
    "speaker": "alex",
    "text": "Are you teachers?",
    "audio": {
      "text": "Are you teachers?",
      "speaker": "alex"
    }
  },
  "group": null,
  "evidence": "controlled production; typed fallback is not speaking"
}

```

### 26. A1-C02-L08-S24 — Reception: your group (guided_exchange)

```json

{
  "goal": "Check your group’s details.",
  "optional_ar": null,
  "role_facts": {
    "You": "Mia",
    "Partner": "Maya",
    "Shared role": "Students",
    "Shared country": "Italy"
  },
  "turns": [
    {
      "partner": {
        "speaker": "alex",
        "text": "Hello. Are you teachers?",
        "audio": {
          "text": "Hello. Are you teachers?",
          "speaker": "alex"
        }
      },
      "instruction": "Correct the role.",
      "optional_ar": "صحح الدور.",
      "accepted": [
        "No, we're students.",
        "No, we aren't. We're students.",
        "No, we are students.",
        "No, we are not. We are students.",
        "No, we're not. We're students."
      ],
      "required_moves": [
        "Correct the role."
      ],
      "near_misses": [
        {
          "pattern": "No, we aren't.",
          "feedback": "Add the correct role."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "Are you from Italy?",
        "audio": {
          "text": "Are you from Italy?",
          "speaker": "alex"
        }
      },
      "instruction": "Confirm the country.",
      "optional_ar": "أكد البلد.",
      "accepted": [
        "Yes, we are.",
        "Yes, we are from Italy.",
        "Yes, we're from Italy."
      ],
      "required_moves": [
        "Confirm the country."
      ],
      "near_misses": [
        {
          "pattern": "Yes, we're.",
          "feedback": "Use the full short answer."
        },
        {
          "pattern": "Yes, I am.",
          "feedback": "Speak for the group."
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
      "instruction": "Ask if your group is in Room A.",
      "optional_ar": "اسأل عن الغرفة A.",
      "accepted": [
        "Are we in Room A?"
      ],
      "required_moves": [
        "Ask if your group is in Room A."
      ],
      "near_misses": [
        {
          "pattern": "Am I in Room A?",
          "feedback": "Ask for both of you."
        }
      ],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    },
    {
      "partner": {
        "speaker": "alex",
        "text": "Yes, you are. Nice to meet you.",
        "audio": {
          "text": "Yes, you are. Nice to meet you.",
          "speaker": "alex"
        }
      },
      "instruction": "Reply politely.",
      "optional_ar": "ردّ بلطف.",
      "accepted": [
        "Nice to meet you, too.",
        "You too.",
        "Nice to meet you."
      ],
      "required_moves": [
        "Reply politely."
      ],
      "near_misses": [],
      "feedback_no_match": "Check the facts and try again.",
      "feedback_success": "Your response matches the task."
    }
  ],
  "closing": {
    "speaker": "alex",
    "text": "See you later.",
    "audio": {
      "text": "See you later.",
      "speaker": "alex"
    }
  },
  "help_policy": "closed by default; role facts always visible; current instruction only; skip is practice, not success",
  "evidence": "fixed-fact communicative rehearsal; record support and modality per turn",
  "role_facts_display": "persistent; nested cards may be flattened into concise labelled fields; do not invent new contract without documenting",
  "first_attempt": "retain first response and support/modality separately; retries for practice only"
}

```

### 27. A1-C02-L08-S25 — What you can do (recap)

```json

{
  "items": [
    "We are / We’re students.",
    "Are you students? — Yes, we are.",
    "We aren’t / We’re not teachers.",
    "Are we in Room A?"
  ],
  "evidence": "self-review, not mastery"
}

```
