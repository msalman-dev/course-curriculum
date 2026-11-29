# A1-C02-L03 — Checking Personal Information

Position 4 | Design specification only | 33 authored screens; 31 logical containers

## Outcome
Ask reciprocal questions, confirm or reject inaccurate personal facts.
Learner promise: Check details and correct mistakes when you meet someone.

## Language
Core words: right

Productive chunks: Are you [name]?; Are you from [place]?; Are you a [role]?; Yes, I am.; No, I'm not.; That's right.; No, I'm [correct fact].; Am I in Room A?; Yes, you are.; No, you aren't.

Supporting: You aren't [fact].; You're not [fact].; No, I am not.; No, you are not.; Yes, that is right.

Recycled: A1-C02-L01/L02: origin, 11 countries; A1-C02-L06: I am / you are, student, teacher; A1-C01-L06: name correction, apology; A1-C01-L02/L05: name exchange and wellbeing

Boundaries: Many new forms despite one lexical item. Separate confirmation and correction; no full negation paradigm at once. Model perspective before contrast; never use short-answer contraction Yes, I’m. Right means correct, not direction. Room A as supported label, no alphabet prerequisite beyond label.

## Activity-by-activity specification
All items formative. Full structured data and exact audio/answer seeds in A1-C02-L03-DESIGN.json.

### S01 · Checking Personal Information (lesson_opening)

**prompt:** Check details and correct mistakes when you meet someone.

**optional_ar:** تحقق من البيانات وصحّح المعلومات الخاطئة.

### S13 · Check the visitor card (profile_explorer)

**prompt:** Tap each detail to hear the question and answer.

**optional_ar:** اضغط على كل معلومة لتسمع السؤال والإجابة.

**evidence:** positive confirmation models; supplied facts not tests

**required_labels:**
```json
{
  "Name": "الاسم",
  "Country": "البلد",
  "Role": "الدور"
}
```

**profiles:**
```json
[
  {
    "id": "name",
    "name": "Maya",
    "facts": {
      "Name": "Maya"
    },
    "models": [
      {
        "text": "Are you Maya?",
        "audio": {
          "text": "Are you Maya?",
          "speaker": "alex"
        }
      },
      {
        "text": "Yes, I am.",
        "audio": {
          "text": "Yes, I am.",
          "speaker": "maya"
        }
      }
    ]
  },
  {
    "id": "country",
    "name": "Maya",
    "facts": {
      "Country": "Egypt"
    },
    "models": [
      {
        "text": "Are you from Egypt?",
        "audio": {
          "text": "Are you from Egypt?",
          "speaker": "alex"
        }
      },
      {
        "text": "Yes, I am.",
        "audio": {
          "text": "Yes, I am.",
          "speaker": "maya"
        }
      }
    ]
  },
  {
    "id": "role",
    "name": "Maya",
    "facts": {
      "Role": "Student"
    },
    "models": [
      {
        "text": "Are you a student?",
        "audio": {
          "text": "Are you a student?",
          "speaker": "alex"
        }
      },
      {
        "text": "Yes, I am.",
        "audio": {
          "text": "Yes, I am.",
          "speaker": "maya"
        }
      }
    ]
  }
]
```

**asset:**
```json
"reception-badge"
```

### S14 · Change the order (notice)

**optional_ar:** في السؤال يتقدّم الفعل على ضمير المخاطب. وفي الإجابة القصيرة نستخدم الصيغة الكاملة.

**explanation:** For the question, put are before you. In the short answer use I am, not I’m.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "You're a student.",
    "audio": {
      "text": "You're a student.",
      "speaker": "alex"
    },
    "label": "Statement"
  },
  {
    "text": "Are you a student?",
    "audio": {
      "text": "Are you a student?",
      "speaker": "alex"
    },
    "label": "Question"
  },
  {
    "text": "Yes, I am.",
    "audio": {
      "text": "Yes, I am.",
      "speaker": "maya"
    },
    "label": "Answer"
  }
]
```

**highlight:**
```json
[
  "Are you",
  "I am"
]
```

### S15 · right (language_card)

**required_meaning:** صحيح

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "right",
  "audio": {
    "text": "right",
    "speaker": "maya"
  }
}
```

**example:**
```json
{
  "text": "That’s right.",
  "audio": {
    "text": "That’s right.",
    "speaker": "maya"
  }
}
```

### S16 · Confirm the information (notice)

**optional_ar:** المقصود هنا أن المعلومة صحيحة، وليس الاتجاه إلى اليمين.

**explanation:** Right means correct here.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "Are you Leo?",
    "audio": {
      "text": "Are you Leo?",
      "speaker": "mia"
    },
    "label": "Question"
  },
  {
    "text": "That's right.",
    "audio": {
      "text": "That's right.",
      "speaker": "leo"
    },
    "label": "Confirmation"
  }
]
```

### S42 · That's right. (language_card)

**required_meaning:** هذا صحيح

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "That's right.",
  "audio": {
    "text": "That's right.",
    "speaker": "maya"
  }
}
```

**example:**
```json
{
  "text": "That’s right.",
  "audio": {
    "text": "That’s right.",
    "speaker": "maya"
  }
}
```

### S43 · Confirm the detail (speaking)

**prompt:** Confirm the information using the expression you just learned.

**optional_ar:** أكد المعلومة باستخدام التعبير الكامل.

**cue:**
```json
{
  "text": "هذا صحيح",
  "lang": "ar"
}
```

**accepted:**
```json
[
  "That's right.",
  "That is right."
]
```

**near_misses:**
```json
[
  {
    "pattern": "right",
    "feedback": "Use the full expression: That’s right."
  },
  {
    "pattern": "صحيح",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: That's right."
```

### S17 · Remember the word (speaking)

**prompt:** Remember the word from this lesson.

**optional_ar:** تذكّر الكلمة التي تعلّمتها في هذا الدرس.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "صحيح",
  "lang": "ar"
}
```

**accepted:**
```json
[
  "right"
]
```

**near_misses:**
```json
[
  {
    "pattern": "صحيح",
    "feedback": "Say it in English."
  },
  {
    "pattern": "new",
    "feedback": "Try right."
  },
  {
    "pattern": "correct",
    "feedback": "Correct has the same meaning. Practise right this time."
  }
]
```

**feedback_success:**
```json
"Correct! right."
```

**feedback_no_match:**
```json
"The word is right. Say it again."
```

### S18 · Which is the question? (choice)

**prompt:** You want to check if Leo is from Brazil.

**optional_ar:** تريد التأكد من أن ليو من البرازيل.

**evidence:** recognition of standard question form

**options:**
```json
[
  {
    "text": "Are you from Brazil?",
    "correct": true,
    "feedback": "Yes. Are comes before you."
  },
  {
    "text": "You're from Brazil.",
    "correct": false,
    "feedback": "That is a statement."
  },
  {
    "text": "Are I from Brazil?",
    "correct": false,
    "feedback": "Use you when asking Leo about his origin."
  }
]
```

### S19 · Ask about a role (reorder)

**prompt:** Build the question.

**optional_ar:** رتب الكلمات لتكوين السؤال.

**evidence:** controlled construction

**tiles:**
```json
[
  "student?",
  "you",
  "Are",
  "a"
]
```

**correct_order:**
```json
[
  "Are",
  "you",
  "a",
  "student?"
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Start with Are, then you."
```

### S20 · Check the name (speaking)

**prompt:** Ask the visitor if their name is Alex.

**optional_ar:** اسأل أليكس للتأكد من اسمه.

**accepted:**
```json
[
  "Are you Alex?"
]
```

**near_misses:**
```json
[
  {
    "pattern": "You are Alex.",
    "feedback": "Use the question form: Are you Alex?"
  },
  {
    "pattern": "Am I Alex?",
    "feedback": "Ask about the other person, not yourself."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Ask: Are you Alex?"
```

### S40 · Check the country (speaking)

**prompt:** Ask the visitor if they are from Turkey.

**optional_ar:** اسأل الزائرة للتأكد من أنها من تركيا.

**partner:**
```json
{
  "speaker": "mia",
  "text": "Hi.",
  "audio": {
    "text": "Hi.",
    "speaker": "mia"
  }
}
```

**accepted:**
```json
[
  "Are you from Turkey?"
]
```

**near_misses:**
```json
[
  {
    "pattern": "You are from Turkey.",
    "feedback": "Make a question: Are you from Turkey?"
  },
  {
    "pattern": "Are you Turkey?",
    "feedback": "Add from before the country."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Ask: Are you from Turkey?"
```

### S39 · Choose the short answer (choice)

**prompt:** Are you a student? Choose the correct short reply.

**optional_ar:** اختر الإجابة القصيرة الصحيحة.

**evidence:** recognition of full affirmative short-answer form, not strict production

**options:**
```json
[
  {
    "text": "Yes, I am.",
    "correct": true,
    "feedback": "Yes. Use the full form."
  },
  {
    "text": "Yes, I'm.",
    "correct": false,
    "feedback": "Use I am at the end of the short reply."
  },
  {
    "text": "Yes, you are.",
    "correct": false,
    "feedback": "Answer about yourself with I."
  }
]
```

### S21 · Confirm a fact (speaking)

**prompt:** Answer with Yes and a short answer.

**optional_ar:** أكد المعلومة بإجابة قصيرة باستخدام Yes.

**engine_boundary:** The shared contraction normalizer may accept Yes, I’m as Yes, I am. Do not add an unreachable near miss. Teach full short answer explicitly and add the recognition choice below; log strict short-answer validation as a future capability.

**role_facts:**
```json
[
  {
    "label": "Country",
    "value": "Japan"
  }
]
```

**partner:**
```json
{
  "speaker": "mia",
  "text": "Are you from Japan?",
  "audio": {
    "text": "Are you from Japan?",
    "speaker": "mia"
  }
}
```

**accepted:**
```json
[
  "Yes, I am."
]
```

**near_misses:**
```json
[
  {
    "pattern": "Yes, you are.",
    "feedback": "Answer about yourself with I."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: Yes, I am."
```

### S06 · And you? (language_card)

**required_meaning:** وأنت؟

**evidence:** recycled reciprocal question; same original language-card identity; not a new lexical target

**target:**
```json
{
  "text": "And you?",
  "audio": {
    "text": "And you?",
    "speaker": "maya"
  }
}
```

**example:**
```json
{
  "text": "I’m from Egypt. And you?",
  "audio": {
    "text": "I’m from Egypt. And you?",
    "speaker": "maya"
  }
}
```

### S22 · Check the wrong detail (profile_explorer)

**prompt:** Look at the correct detail. Listen to the correction.

**optional_ar:** انظر إلى المعلومة الصحيحة واستمع إلى التصحيح.

**evidence:** negative confirmation and replacement models

**required_labels:**
```json
{
  "Country": "البلد",
  "Role": "الدور"
}
```

**profiles:**
```json
[
  {
    "id": "origin",
    "name": "Maya",
    "facts": {
      "Country": "Egypt"
    },
    "models": [
      {
        "text": "Are you from Brazil?",
        "audio": {
          "text": "Are you from Brazil?",
          "speaker": "alex"
        }
      },
      {
        "text": "No, I'm not. I'm from Egypt.",
        "audio": {
          "text": "No, I'm not. I'm from Egypt.",
          "speaker": "maya"
        }
      }
    ]
  },
  {
    "id": "role",
    "name": "Leo",
    "facts": {
      "Role": "Teacher"
    },
    "models": [
      {
        "text": "Are you a student?",
        "audio": {
          "text": "Are you a student?",
          "speaker": "mia"
        }
      },
      {
        "text": "No, I'm not. I'm a teacher.",
        "audio": {
          "text": "No, I'm not. I'm a teacher.",
          "speaker": "leo"
        }
      }
    ]
  }
]
```

**asset:**
```json
"reception-badge"
```

### S23 · Yes or no? (notice)

**optional_ar:** عند الإجابة عن نفسك استخدم ضمير المتكلم.

**explanation:** Use I for your own answer.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "Yes, I am.",
    "audio": {
      "text": "Yes, I am.",
      "speaker": "maya"
    },
    "label": "Yes"
  },
  {
    "text": "No, I'm not.",
    "audio": {
      "text": "No, I'm not.",
      "speaker": "maya"
    },
    "label": "No"
  },
  {
    "text": "No, I am not.",
    "audio": {
      "text": "No, I am not.",
      "speaker": "maya"
    },
    "label": "Full form"
  }
]
```

**highlight:**
```json
[
  "I am",
  "I'm not"
]
```

### S24 · Check the country (choice)

**prompt:** Your country is Italy. Are you from Spain?

**optional_ar:** أجب وفقًا للمعلومة المعطاة.

**evidence:** negative short answer recognition

**options:**
```json
[
  {
    "text": "Yes, I am.",
    "correct": false,
    "feedback": "The countries are different."
  },
  {
    "text": "No, I'm not.",
    "correct": true,
    "feedback": "Yes. You are from Italy, not Spain."
  },
  {
    "text": "No, you aren't.",
    "correct": false,
    "feedback": "Use I to answer about yourself."
  }
]
```

### S25 · Correct the country (speaking)

**prompt:** Say no and give the correct country.

**optional_ar:** انفِ المعلومة ثم اذكر البلد الصحيح.

**role_facts:**
```json
[
  {
    "label": "Country",
    "value": "China"
  }
]
```

**partner:**
```json
{
  "speaker": "leo",
  "text": "Are you from Japan?",
  "audio": {
    "text": "Are you from Japan?",
    "speaker": "leo"
  }
}
```

**accepted:**
```json
[
  "No, I'm from China.",
  "No, I am from China.",
  "No, I'm not. I'm from China.",
  "No, I am not. I am from China.",
  "No, I'm not. I am from China.",
  "No, I am not. I'm from China."
]
```

**near_misses:**
```json
[
  {
    "pattern": "No, I'm not.",
    "feedback": "Good. Now give the correct country."
  },
  {
    "pattern": "No, I'm from Japan.",
    "feedback": "Check your country: China."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: No, I'm from China."
```

### S26 · Correct the role (speaking)

**prompt:** Say no and give your role.

**optional_ar:** صحح الدور.

**role_facts:**
```json
[
  {
    "label": "Role",
    "value": "Student"
  }
]
```

**partner:**
```json
{
  "speaker": "alex",
  "text": "Are you a teacher?",
  "audio": {
    "text": "Are you a teacher?",
    "speaker": "alex"
  }
}
```

**accepted:**
```json
[
  "No, I'm a student.",
  "No, I am a student.",
  "No, I'm not. I'm a student.",
  "No, I am not. I am a student.",
  "No, I'm not. I am a student.",
  "No, I am not. I'm a student."
]
```

**near_misses:**
```json
[
  {
    "pattern": "No, I'm not.",
    "feedback": "Good. Now give your role."
  },
  {
    "pattern": "No, I'm student.",
    "feedback": "Use a before student."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: No, I'm a student."
```

### S44 · Ask back (guided_exchange)

**context:** Recycled reciprocal question; the teacher response follows a fixed student check.

**goal:** Answer and ask the same question.

**optional_ar:** أجب ثم أعد السؤال.

**evidence:** required communicative moves; skipped turns not success evidence

**role_facts:**
```json
[
  {
    "label": "Role",
    "value": "Student"
  }
]
```

**feedback_success:**
```json
"You practised the conversation."
```

**turns:**
```json
[
  {
    "speaker": "leo",
    "text": "Are you a student?",
    "audio": {
      "text": "Are you a student?",
      "speaker": "leo"
    }
  },
  {
    "learner": {
      "move": "confirm and ask back",
      "required": true,
      "accepted": [
        "Yes, I am. And you?",
        "Yes, I am. Are you a student?"
      ],
      "near_misses": [
        {
          "pattern": "Yes, I am.",
          "feedback": "Good. Now ask the same question back."
        }
      ],
      "feedback_no_match": "Say: Yes, I am. And you?"
    }
  },
  {
    "speaker": "leo",
    "text": "No, I'm not. I'm a teacher.",
    "audio": {
      "text": "No, I'm not. I'm a teacher.",
      "speaker": "leo"
    }
  }
]
```

### S27 · Check your room (notice)

**optional_ar:** الحرفان يميزان الغرفتين. عند الإجابة، خاطب الشخص بدل الحديث عن نفسك.

**explanation:** Room A and Room B are labels. When someone asks about I, answer with you.

**evidence:** noticing, not assessed

**required_labels:**
```json
{
  "Room A": "الغرفة A",
  "Room B": "الغرفة B"
}
```

**models:**
```json
[
  {
    "text": "Room A.",
    "audio": {
      "text": "Room A.",
      "speaker": "narrator"
    },
    "label": "Room A"
  },
  {
    "text": "Room B.",
    "audio": {
      "text": "Room B.",
      "speaker": "narrator"
    },
    "label": "Room B"
  },
  {
    "text": "Am I in Room A?",
    "audio": {
      "text": "Am I in Room A?",
      "speaker": "maya"
    },
    "label": "Question"
  },
  {
    "text": "Yes, you are.",
    "audio": {
      "text": "Yes, you are.",
      "speaker": "alex"
    },
    "label": "Yes"
  },
  {
    "text": "No, you aren't.",
    "audio": {
      "text": "No, you aren't.",
      "speaker": "alex"
    },
    "label": "No"
  }
]
```

**asset:**
```json
"room-signs"
```

**highlight:**
```json
[
  "Am I",
  "you are",
  "you aren't"
]
```

### S28 · Speak to the visitor (pattern_explorer)

**prompt:** Switch the speaker.

**optional_ar:** غيّر المتحدث.

**evidence:** noticing; the room fact is explicit; no map or alphabet test

**models:**
```json
[
  {
    "id": "visitor",
    "speaker": "maya",
    "addressee": "alex",
    "facts": {
      "Speaker": "Maya",
      "Location": "Room B"
    },
    "text": "Am I in Room A?",
    "audio": {
      "text": "Am I in Room A?",
      "speaker": "maya"
    },
    "meaning": "هل أنا في الغرفة A؟",
    "highlight": [
      "Am I"
    ]
  },
  {
    "id": "host",
    "speaker": "alex",
    "addressee": "maya",
    "facts": {
      "Speaking to": "Maya",
      "Location": "Room B"
    },
    "text": "No, you aren't. You're in Room B.",
    "audio": {
      "text": "No, you aren't. You're in Room B.",
      "speaker": "alex"
    },
    "meaning": "لا، أنتِ في الغرفة B.",
    "highlight": [
      "you aren't",
      "You're"
    ]
  }
]
```

**contrast:**
```json
[
  {
    "label": "Same meaning",
    "text": "You aren't in Room A.",
    "audio": {
      "text": "You aren't in Room A.",
      "speaker": "alex"
    }
  },
  {
    "label": "Same meaning",
    "text": "You're not in Room A.",
    "audio": {
      "text": "You're not in Room A.",
      "speaker": "alex"
    }
  }
]
```

**asset:**
```json
"perspective-pair"
```

### S29 · Help the visitor (choice)

**prompt:** Maya: Room A. Maya asks: Am I in Room A?

**optional_ar:** مايا في الغرفة A. أجب عن سؤالها.

**evidence:** reciprocal answer recognition

**options:**
```json
[
  {
    "text": "Yes, I am.",
    "correct": false,
    "feedback": "Maya asks about herself; answer with you."
  },
  {
    "text": "Yes, you are.",
    "correct": true,
    "feedback": "Yes. You refers to Maya."
  },
  {
    "text": "No, you aren't.",
    "correct": false,
    "feedback": "The card says Room A."
  }
]
```

### S30 · Check your room (speaking)

**prompt:** Ask if you are in Room A.

**optional_ar:** اسأل إن كنت في الغرفة A.

**accepted:**
```json
[
  "Am I in Room A?"
]
```

**near_misses:**
```json
[
  {
    "pattern": "Are you in Room A?",
    "feedback": "Ask about yourself with I."
  },
  {
    "pattern": "I am in Room A.",
    "feedback": "Make a question: Am I in Room A?"
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Ask: Am I in Room A?"
```

### S31 · Correct the room (speaking)

**prompt:** Say the visitor is not in Room A.

**optional_ar:** أخبر الزائر أنه ليس في الغرفة A.

**role_facts:**
```json
[
  {
    "label": "Visitor location",
    "value": "Room B"
  }
]
```

**accepted:**
```json
[
  "You aren't in Room A.",
  "You're not in Room A.",
  "You are not in Room A."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm not in Room A.",
    "feedback": "Speak to the visitor with you."
  },
  {
    "pattern": "You're in Room A.",
    "feedback": "The visitor is in Room B. Use not."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: You aren't in Room A."
```

### S32 · Listen to the check (choice)

**prompt:** What does the question check?

**optional_ar:** ما المعلومة التي يتحقق منها السؤال؟

**evidence:** audio-first question intent; options do not reveal answer

**stimulus:**
```json
{
  "audio": {
    "text": "Are you a teacher?",
    "speaker": "leo"
  }
}
```

**options:**
```json
[
  {
    "text": "Name",
    "correct": false,
    "feedback": "Listen for teacher, not a name."
  },
  {
    "text": "Country",
    "correct": false,
    "feedback": "The question is about a role."
  },
  {
    "text": "Role",
    "correct": true,
    "feedback": "Yes. Leo asks about a teacher."
  }
]
```

### S33 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "البرازيل",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "milestone-origins",
  "title": "Remember earlier words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Brazil"
]
```

**near_misses:**
```json
[
  {
    "pattern": "البرازيل",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Brazil."
```

**feedback_no_match:**
```json
"The word is Brazil. Say it again."
```

### S34 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "إسبانيا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "milestone-origins",
  "title": "Remember earlier words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Spain"
]
```

**near_misses:**
```json
[
  {
    "pattern": "إسبانيا",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Spain."
```

**feedback_no_match:**
```json
"The word is Spain. Say it again."
```

### S35 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "معلّم / معلّمة",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "milestone-origins",
  "title": "Remember earlier words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "teacher"
]
```

**near_misses:**
```json
[
  {
    "pattern": "معلّم / معلّمة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "معلّم",
    "feedback": "Say it in English."
  },
  {
    "pattern": "معلّمة",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! teacher."
```

**feedback_no_match:**
```json
"The word is teacher. Say it again."
```

### S36 · Reception: your details (guided_exchange)

**context:** First milestone, part 1; fictional fixed facts, role answer not displayed beforehand; unscored practice.

**goal:** Confirm your name, correct your country, ask if Alex is a teacher, and respond politely.

**optional_ar:** أكد اسمك، وصحح البلد، ثم اسأل أليكس إن كان معلّمًا ورد على التحية.

**evidence:** required communicative moves; skipped turns not success evidence

**role_facts:**
```json
[
  {
    "label": "Name",
    "value": "Mia"
  },
  {
    "label": "Country",
    "value": "Mexico"
  }
]
```

**feedback_success:**
```json
"You practised the conversation."
```

**turns:**
```json
[
  {
    "speaker": "alex",
    "text": "Hello. Are you Mia?",
    "audio": {
      "text": "Hello. Are you Mia?",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "confirm identity",
      "required": true,
      "accepted": [
        "Yes, I am.",
        "That's right.",
        "Yes, that is right."
      ],
      "near_misses": [
        {
          "pattern": "No, I’m not.",
          "feedback": "Check your name. It is Mia."
        }
      ],
      "feedback_no_match": "Say: Yes, I am."
    }
  },
  {
    "speaker": "alex",
    "text": "Are you from Italy?",
    "audio": {
      "text": "Are you from Italy?",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "reject and replace origin",
      "required": true,
      "accepted": [
        "No, I'm from Mexico.",
        "No, I am from Mexico.",
        "No, I'm not. I'm from Mexico.",
        "No, I am not. I am from Mexico.",
        "No, I'm not. I am from Mexico.",
        "No, I am not. I'm from Mexico."
      ],
      "near_misses": [
        {
          "pattern": "No, I'm not.",
          "feedback": "Good. Give the correct country."
        },
        {
          "pattern": "Yes, I am.",
          "feedback": "Check your country: Mexico."
        }
      ],
      "feedback_no_match": "Say: No, I'm from Mexico."
    }
  },
  {
    "speaker": "alex",
    "text": "OK.",
    "audio": {
      "text": "OK.",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "check role",
      "required": true,
      "accepted": [
        "Are you a teacher?"
      ],
      "near_misses": [
        {
          "pattern": "You are a teacher.",
          "feedback": "Make a question with Are you."
        },
        {
          "pattern": "Are you teacher?",
          "feedback": "Use a before teacher."
        }
      ],
      "feedback_no_match": "Ask: Are you a teacher?"
    }
  },
  {
    "speaker": "alex",
    "text": "Yes, I am. Nice to meet you.",
    "audio": {
      "text": "Yes, I am. Nice to meet you.",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "acknowledge introduction",
      "required": true,
      "accepted": [
        "Nice to meet you, too.",
        "Nice to meet you.",
        "You too."
      ],
      "near_misses": [
        {
          "pattern": "Nice to meet",
          "feedback": "Finish the expression: Nice to meet you."
        }
      ],
      "feedback_no_match": "Say: Nice to meet you, too."
    }
  }
]
```

### S37 · Help at the centre (guided_exchange)

**context:** First milestone, part 2; role card must stay visible. Unscored.

**goal:** Answer both room questions, then say goodbye.

**optional_ar:** أجب عن سؤالَي الغرفة ثم أنهِ المحادثة.

**evidence:** required communicative moves; skipped turns not success evidence

**role_facts:**
```json
[
  {
    "label": "Visitor location",
    "value": "Room B"
  }
]
```

**feedback_success:**
```json
"You practised the conversation."
```

**turns:**
```json
[
  {
    "speaker": "mia",
    "text": "Hello. Am I in Room A?",
    "audio": {
      "text": "Hello. Am I in Room A?",
      "speaker": "mia"
    }
  },
  {
    "learner": {
      "move": "reject wrong location",
      "required": true,
      "accepted": [
        "No, you aren't.",
        "No, you are not.",
        "No, you're not."
      ],
      "near_misses": [
        {
          "pattern": "No, I'm not.",
          "feedback": "Answer about Mia with you."
        },
        {
          "pattern": "Yes, you are.",
          "feedback": "Check the location: Room B."
        }
      ],
      "feedback_no_match": "Say: No, you aren't."
    }
  },
  {
    "speaker": "mia",
    "text": "Am I in Room B?",
    "audio": {
      "text": "Am I in Room B?",
      "speaker": "mia"
    }
  },
  {
    "learner": {
      "move": "confirm correct location",
      "required": true,
      "accepted": [
        "Yes, you are."
      ],
      "near_misses": [
        {
          "pattern": "Yes, I am.",
          "feedback": "Answer about Mia with you."
        },
        {
          "pattern": "No, you aren't.",
          "feedback": "Room B is correct."
        }
      ],
      "feedback_no_match": "Say: Yes, you are."
    }
  },
  {
    "speaker": "mia",
    "text": "Thanks. Bye.",
    "audio": {
      "text": "Thanks. Bye.",
      "speaker": "mia"
    }
  },
  {
    "learner": {
      "move": "close",
      "required": true,
      "accepted": [
        "Bye.",
        "Goodbye.",
        "See you later.",
        "See you."
      ],
      "near_misses": [
        {
          "pattern": "Good morning.",
          "feedback": "Choose a closing expression."
        }
      ],
      "feedback_no_match": "Say: Bye."
    }
  }
]
```

### S38 · Remember (recap)

**evidence:** review only

**lines:**
```json
[
  "Are you from Egypt?",
  "Yes, I am.",
  "No, I'm not.",
  "That's right.",
  "Am I in Room A?"
]
```

## Exit evidence
Ask and answer both directions, confirm and reject, replace false fact, respond to Am I with you; milestone samples origins and roles.

No claim of acquisition, speech accuracy or strict written conventions from answer matching. Preserve first attempts and modality. No new main-app or AI dependencies.
