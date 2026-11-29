# A1-C02-L06 — Talking About Your Role

Position 3 | Design specification only | 29 authored screens; 24 logical containers

## Outcome
State your role and identity and understand someone else’s stated role.
Learner promise: Tell someone your role and understand theirs.

## Language
Core words: person, student, teacher, class, new, here

Productive chunks: I'm a student.; I'm a teacher.; I'm new here.; You're a student.; You're [name].

Supporting: I am a student/teacher.; You are a student/teacher.; You are [name].; You’re a teacher.

Recycled: A1-C02-L01/L02: origin; country names; A1-C01-L01/L02: greetings, names, Nice to meet you

Boundaries: Do not turn into professions list or full article lesson. A student/a teacher is bounded. All six lexical targets must get independent cue recall; not only the two roles. No third-person required yet.

## Activity-by-activity specification
All items formative. Full structured data and exact audio/answer seeds in A1-C02-L06-DESIGN.json.

### S01 · Talking About Your Role (lesson_opening)

**prompt:** Tell someone your role and understand theirs.

**optional_ar:** عرّف بدورك وافهم دور الشخص الآخر.

### S02 · First day in class (situation)

**context:** First day in class. Maya: student. Alex: teacher.

**optional_ar:** شخصان يتعارفان في فصل دراسي. مايا طالبة وأليكس معلّم.

**evidence:** contextual presentation, not assessment

**lines:**
```json
[
  {
    "text": "Hi. I’m Maya. I’m a student.",
    "audio": {
      "text": "Hi. I’m Maya. I’m a student.",
      "speaker": "maya"
    }
  },
  {
    "text": "Hello. I’m Alex. I’m a teacher.",
    "audio": {
      "text": "Hello. I’m Alex. I’m a teacher.",
      "speaker": "alex"
    }
  }
]
```

**asset:**
```json
"classroom"
```

### S03 · student (language_card)

**required_meaning:** طالب / طالبة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "student",
  "audio": {
    "text": "student",
    "speaker": "maya"
  }
}
```

**example:**
```json
{
  "text": "I'm a student.",
  "audio": {
    "text": "I'm a student.",
    "speaker": "maya"
  }
}
```

**group:**
```json
{
  "id": "roles",
  "title": "Two roles",
  "mode": "set"
}
```

**asset:**
```json
"student-class"
```

### S04 · teacher (language_card)

**required_meaning:** معلّم / معلّمة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "teacher",
  "audio": {
    "text": "teacher",
    "speaker": "alex"
  }
}
```

**example:**
```json
{
  "text": "I'm a teacher.",
  "audio": {
    "text": "I'm a teacher.",
    "speaker": "alex"
  }
}
```

**group:**
```json
{
  "id": "roles",
  "title": "Two roles",
  "mode": "set"
}
```

**asset:**
```json
"teacher-class"
```

### S05 · Match the roles (matching)

**prompt:** Match each word to its meaning.

**optional_ar:** صِل كل كلمة بمعناها.

**evidence:** recognition only; one first-check result, no duplicate pairs

**pairs:**
```json
[
  {
    "left": {
      "text": "student",
      "audio": {
        "text": "student",
        "speaker": "narrator"
      }
    },
    "right": "طالب / طالبة",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "teacher",
      "audio": {
        "text": "teacher",
        "speaker": "narrator"
      }
    },
    "right": "معلّم / معلّمة",
    "right_lang": "ar"
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_retry:**
```json
"Try the remaining pairs again."
```

### S06 · Remember the word (speaking)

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
  "id": "role-recall",
  "title": "Remember the roles",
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
  },
  {
    "pattern": "student",
    "feedback": "Try teacher."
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

### S07 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "طالب / طالبة",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "role-recall",
  "title": "Remember the roles",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "student"
]
```

**near_misses:**
```json
[
  {
    "pattern": "طالب / طالبة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "طالب",
    "feedback": "Say it in English."
  },
  {
    "pattern": "طالبة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "teacher",
    "feedback": "Try student."
  }
]
```

**feedback_success:**
```json
"Correct! student."
```

**feedback_no_match:**
```json
"The word is student. Say it again."
```

### S08 · A role in a sentence (notice)

**optional_ar:** نضع أداة التنكير قبل اسم الدور، لا قبل اسم الشخص.

**explanation:** Use a before student or teacher. Not before a name.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "I'm Maya.",
    "audio": {
      "text": "I'm Maya.",
      "speaker": "maya"
    },
    "label": "Name"
  },
  {
    "text": "I'm a student.",
    "audio": {
      "text": "I'm a student.",
      "speaker": "maya"
    },
    "label": "Role"
  },
  {
    "text": "I'm a teacher.",
    "audio": {
      "text": "I'm a teacher.",
      "speaker": "alex"
    },
    "label": "Role"
  }
]
```

**highlight:**
```json
[
  "a student",
  "a teacher"
]
```

### S09 · Your role (speaking)

**prompt:** Say your role.

**optional_ar:** اذكر دورك.

**role_facts:**
```json
[
  {
    "label": "Role",
    "value": "Teacher"
  }
]
```

**accepted:**
```json
[
  "I'm a teacher.",
  "I am a teacher."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm teacher.",
    "feedback": "Use a before teacher."
  },
  {
    "pattern": "I'm a student.",
    "feedback": "Check your role: teacher."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: I'm a teacher."
```

### S10 · person (language_card)

**required_meaning:** شخص

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "person",
  "audio": {
    "text": "person",
    "speaker": "narrator"
  }
}
```

**example:**
```json
{
  "text": "A person.",
  "audio": {
    "text": "A person.",
    "speaker": "narrator"
  }
}
```

**asset:**
```json
"one-person"
```

### S11 · class (language_card)

**required_meaning:** فصل دراسي

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "class",
  "audio": {
    "text": "class",
    "speaker": "narrator"
  }
}
```

**example:**
```json
{
  "text": "A class.",
  "audio": {
    "text": "A class.",
    "speaker": "narrator"
  }
}
```

**asset:**
```json
"classroom"
```

### S12 · Match the words (matching)

**prompt:** Match each word to its meaning.

**optional_ar:** صِل كل كلمة بمعناها.

**evidence:** recognition only; one first-check result, no duplicate pairs

**pairs:**
```json
[
  {
    "left": {
      "text": "person",
      "audio": {
        "text": "person",
        "speaker": "narrator"
      }
    },
    "right": "شخص",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "class",
      "audio": {
        "text": "class",
        "speaker": "narrator"
      }
    },
    "right": "فصل دراسي",
    "right_lang": "ar"
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_retry:**
```json
"Try the remaining pairs again."
```

### S13 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "فصل دراسي",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "class-recall",
  "title": "Remember the words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "class"
]
```

**near_misses:**
```json
[
  {
    "pattern": "فصل دراسي",
    "feedback": "Say it in English."
  },
  {
    "pattern": "person",
    "feedback": "Try class."
  }
]
```

**feedback_success:**
```json
"Correct! class."
```

**feedback_no_match:**
```json
"The word is class. Say it again."
```

### S14 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "شخص",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "class-recall",
  "title": "Remember the words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "person"
]
```

**near_misses:**
```json
[
  {
    "pattern": "شخص",
    "feedback": "Say it in English."
  },
  {
    "pattern": "class",
    "feedback": "Try person."
  }
]
```

**feedback_success:**
```json
"Correct! person."
```

**feedback_no_match:**
```json
"The word is person. Say it again."
```

### S15 · new (language_card)

**required_meaning:** جديد / جديدة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "new",
  "audio": {
    "text": "new",
    "speaker": "narrator"
  }
}
```

**example:**
```json
{
  "text": "A new student.",
  "audio": {
    "text": "A new student.",
    "speaker": "narrator"
  }
}
```

**group:**
```json
{
  "id": "new-here",
  "title": "At the centre",
  "mode": "set"
}
```

**asset:**
```json
"new-student-badge"
```

### S16 · here (language_card)

**required_meaning:** هنا

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "here",
  "audio": {
    "text": "here",
    "speaker": "mia"
  }
}
```

**example:**
```json
{
  "text": "I'm here.",
  "audio": {
    "text": "I'm here.",
    "speaker": "mia"
  }
}
```

**group:**
```json
{
  "id": "new-here",
  "title": "At the centre",
  "mode": "set"
}
```

**asset:**
```json
"here-marker"
```

### S17 · First day (notice)

**optional_ar:** تُستخدم العبارة عندما تكون جديدًا في المكان أو المجموعة.

**explanation:** New here means this is a new place or group for you.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "I'm new here.",
    "audio": {
      "text": "I'm new here.",
      "speaker": "mia"
    },
    "label": "New here"
  },
  {
    "text": "I'm here.",
    "audio": {
      "text": "I'm here.",
      "speaker": "mia"
    },
    "label": "Here"
  }
]
```

**highlight:**
```json
[
  "new",
  "here"
]
```

### S18 · Match the words (matching)

**prompt:** Match each word to its meaning.

**optional_ar:** صِل كل كلمة بمعناها.

**evidence:** recognition only; one first-check result, no duplicate pairs

**pairs:**
```json
[
  {
    "left": {
      "text": "new",
      "audio": {
        "text": "new",
        "speaker": "narrator"
      }
    },
    "right": "جديد / جديدة",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "here",
      "audio": {
        "text": "here",
        "speaker": "narrator"
      }
    },
    "right": "هنا",
    "right_lang": "ar"
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_retry:**
```json
"Try the remaining pairs again."
```

### S19 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "هنا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "new-recall",
  "title": "Remember the words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "here"
]
```

**near_misses:**
```json
[
  {
    "pattern": "هنا",
    "feedback": "Say it in English."
  },
  {
    "pattern": "new",
    "feedback": "Try here."
  }
]
```

**feedback_success:**
```json
"Correct! here."
```

**feedback_no_match:**
```json
"The word is here. Say it again."
```

### S20 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "جديد / جديدة",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "new-recall",
  "title": "Remember the words",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "new"
]
```

**near_misses:**
```json
[
  {
    "pattern": "جديد / جديدة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "جديد",
    "feedback": "Say it in English."
  },
  {
    "pattern": "جديدة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "here",
    "feedback": "Try new."
  }
]
```

**feedback_success:**
```json
"Correct! new."
```

**feedback_no_match:**
```json
"The word is new. Say it again."
```

### S21 · I or you? (pattern_explorer)

**prompt:** Change the speaker.

**optional_ar:** غيّر المتحدث.

**evidence:** speaker/addressee contrast; authored variants, no generated dialogue

**models:**
```json
[
  {
    "id": "maya",
    "speaker": "maya",
    "addressee": "alex",
    "facts": {
      "Speaker": "Maya",
      "Role": "Student"
    },
    "text": "I'm a student.",
    "audio": {
      "text": "I'm a student.",
      "speaker": "maya"
    },
    "meaning": "أنا طالبة.",
    "highlight": [
      "I'm"
    ]
  },
  {
    "id": "alex",
    "speaker": "alex",
    "addressee": "maya",
    "facts": {
      "Speaker": "Alex",
      "Speaking to": "Maya"
    },
    "text": "You're a student.",
    "audio": {
      "text": "You're a student.",
      "speaker": "alex"
    },
    "meaning": "أنتِ طالبة.",
    "highlight": [
      "You're"
    ]
  }
]
```

**contrast:**
```json
[
  {
    "label": "I am / I’m",
    "text": "I am a student.",
    "audio": {
      "text": "I am a student.",
      "speaker": "maya"
    }
  },
  {
    "label": "You are / You’re",
    "text": "You are a student.",
    "audio": {
      "text": "You are a student.",
      "speaker": "alex"
    }
  },
  {
    "label": "Name",
    "text": "You're Maya.",
    "audio": {
      "text": "You're Maya.",
      "speaker": "alex"
    }
  }
]
```

**asset:**
```json
"perspective-pair"
```

### S22 · Who says it? (choice)

**prompt:** Alex speaks to Maya. Tell Maya her role.

**optional_ar:** أليكس يخاطب مايا. اختر الجملة التي يذكر فيها دورها.

**evidence:** perspective recognition

**stimulus:**
```json
{
  "text": "Maya: student\nAlex: teacher"
}
```

**options:**
```json
[
  {
    "text": "I'm a student.",
    "correct": false,
    "feedback": "I refers to Alex, the speaker."
  },
  {
    "text": "You're a student.",
    "correct": true,
    "feedback": "Yes. You refers to Maya."
  },
  {
    "text": "You're a teacher.",
    "correct": false,
    "feedback": "Maya is the student."
  }
]
```

### S23 · Say who you are (speaking)

**prompt:** Tell Maya you are new here.

**optional_ar:** أخبر مايا أنك جديد هنا.

**partner:**
```json
{
  "speaker": "maya",
  "text": "Hi.",
  "audio": {
    "text": "Hi.",
    "speaker": "maya"
  }
}
```

**accepted:**
```json
[
  "I'm new here.",
  "I am new here."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm here.",
    "feedback": "Add new."
  },
  {
    "pattern": "I'm new.",
    "feedback": "Add here."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: I'm new here."
```

### S24 · Speak to the student (speaking)

**prompt:** Tell Leo he is the student.

**optional_ar:** خاطب ليو وأخبره بأنه الطالب.

**role_facts:**
```json
[
  {
    "label": "Leo",
    "value": "Student"
  }
]
```

**accepted:**
```json
[
  "You're a student.",
  "You are a student."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm a student.",
    "feedback": "Use you when speaking to Leo."
  },
  {
    "pattern": "You're student.",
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
"Say: You're a student."
```

### S29 · Check the visitor’s name (speaking)

**prompt:** You recognise the visitor. Say his name using You.

**optional_ar:** أنت تعرف هذا الزائر. خاطبه واذكر اسمه.

**role_facts:**
```json
[
  {
    "label": "Visitor name",
    "value": "Leo"
  }
]
```

**partner:**
```json
{
  "speaker": "leo",
  "text": "Hi.",
  "audio": {
    "text": "Hi.",
    "speaker": "leo"
  }
}
```

**accepted:**
```json
[
  "You're Leo.",
  "You are Leo."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm Leo.",
    "feedback": "Speak to Leo. Use you."
  },
  {
    "pattern": "You're Maya.",
    "feedback": "The name on the card is Leo."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: You're Leo."
```

### S25 · Listen for a role (choice)

**prompt:** What is the speaker’s role?

**optional_ar:** استمع وحدد الدور.

**evidence:** fresh audio comprehension; no transcript or identity clue before response

**stimulus:**
```json
{
  "audio": {
    "text": "Hello. My name's Mia. I'm a teacher.",
    "speaker": "mia"
  }
}
```

**options:**
```json
[
  {
    "text": "Student",
    "correct": false,
    "feedback": "Listen to the last sentence."
  },
  {
    "text": "Teacher",
    "correct": true,
    "feedback": "Yes, a teacher."
  },
  {
    "text": "Name: Mia",
    "correct": false,
    "feedback": "Mia is the name, not the role."
  }
]
```

### S26 · Write two facts (text_input)

**prompt:** Give your name and role in two short sentences.

**optional_ar:** اكتب اسمك ودورك في جملتين قصيرتين.

**evidence:** controlled writing, not strict orthography

**cue:**
```json
{
  "text": "Name: Leo\nRole: Student",
  "lang": "en"
}
```

**accepted:**
```json
[
  "I'm Leo. I'm a student.",
  "I am Leo. I am a student.",
  "My name is Leo. I'm a student.",
  "My name's Leo. I'm a student.",
  "I'm Leo. I am a student.",
  "I am Leo. I'm a student.",
  "My name is Leo. I am a student.",
  "My name's Leo. I am a student."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm Leo.",
    "feedback": "Good. Add your role."
  },
  {
    "pattern": "I'm a student.",
    "feedback": "Good. Add your name."
  },
  {
    "pattern": "I'm Leo. I'm student.",
    "feedback": "Use a before student."
  }
]
```

**feedback_success:**
```json
"Well done! Check capitals and full stops."
```

**feedback_no_match:**
```json
"Write: I'm Leo. I'm a student."
```

### S27 · Meet your teacher (guided_exchange)

**context:** Fixed first-day classroom role-play.

**goal:** Give your name and role, say you are new here, then respond politely.

**optional_ar:** اذكر اسمك ودورك، ثم أخبره أنك جديد هنا. رد على عبارة التعارف.

**evidence:** required communicative moves; skipped turns not success evidence

**role_facts:**
```json
[
  {
    "label": "Name",
    "value": "Mia"
  },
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
    "speaker": "alex",
    "text": "Hello. What’s your name?",
    "audio": {
      "text": "Hello. What’s your name?",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "give name and role",
      "required": true,
      "accepted": [
        "I'm Mia. I'm a student.",
        "I am Mia. I am a student.",
        "My name is Mia. I'm a student.",
        "My name's Mia. I'm a student.",
        "I'm Mia. I am a student.",
        "I am Mia. I'm a student.",
        "My name is Mia. I am a student.",
        "My name's Mia. I am a student."
      ],
      "near_misses": [
        {
          "pattern": "I'm Mia.",
          "feedback": "Good. Now give your role."
        },
        {
          "pattern": "I'm a student.",
          "feedback": "Good. Give your name too."
        }
      ],
      "feedback_no_match": "Say: I'm Mia. I'm a student."
    }
  },
  {
    "speaker": "alex",
    "text": "You're a student. I'm a teacher.",
    "audio": {
      "text": "You're a student. I'm a teacher.",
      "speaker": "alex"
    }
  },
  {
    "learner": {
      "move": "say new here",
      "required": true,
      "accepted": [
        "I'm new here.",
        "I am new here."
      ],
      "near_misses": [
        {
          "pattern": "I'm new.",
          "feedback": "Add here."
        }
      ],
      "feedback_no_match": "Say: I'm new here."
    }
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
    "learner": {
      "move": "social response",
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

### S28 · Remember (recap)

**evidence:** review only

**lines:**
```json
[
  "I'm a student.",
  "I'm a teacher.",
  "I'm new here.",
  "You're a student."
]
```

## Exit evidence
Say own role; understand another speaker’s role from new audio; compose name + role or origin + role in controlled writing.

No claim of acquisition, speech accuracy or strict written conventions from answer matching. Preserve first attempts and modality. No new main-app or AI dependencies.
