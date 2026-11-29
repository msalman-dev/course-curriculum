# A1-C02-L02 — Talking About Your City and Country

Position 2 | Design specification only | 32 authored screens; 22 logical containers

## Outcome
Give city or country of origin and recognize the remaining core countries.
Learner promise: Say your city and country when you meet someone.

## Language
Core words: city, Mexico, Spain, Turkey, United Kingdom, United States

Productive chunks: I'm from [city].; I'm from the UK.; I'm from the US.

Supporting: I am from [place].; the United Kingdom; the United States; the UK; the US

Recycled: A1-C02-L01: country; Egypt, Brazil, Japan, China, Italy, Australia; Where are you from?; I’m from…; A1-C01-L02: Nice to meet you.; A1-C01-L05: And you?

Boundaries: Avoid a geography quiz. A city is an explicit supplied place label, not a new compulsory city-name bank. No live, speak, do, or unintroduced city question. Use Where are you from? for either level of detail.

## Activity-by-activity specification
All items formative. Full structured data and exact audio/answer seeds in A1-C02-L02-DESIGN.json.

### S01 · Talking About Your City and Country (lesson_opening)

**prompt:** Say your city and country when you meet someone.

**optional_ar:** اذكر مدينتك وبلدك عند التعارف.

### S12 · City or country? (profile_explorer)

**prompt:** Tap a visitor.

**optional_ar:** اضغط على إحدى البطاقتين.

**evidence:** presentation, no geography inference; all facts supplied

**required_labels:**
```json
{
  "City": "مدينة",
  "Country": "دولة / بلد"
}
```

**profiles:**
```json
[
  {
    "id": "maya",
    "name": "Maya",
    "facts": {
      "City": "Cairo",
      "Country": "Egypt"
    },
    "models": [
      {
        "text": "I'm from Cairo.",
        "audio": {
          "text": "I'm from Cairo.",
          "speaker": "maya"
        }
      },
      {
        "text": "I'm from Egypt.",
        "audio": {
          "text": "I'm from Egypt.",
          "speaker": "maya"
        }
      }
    ]
  },
  {
    "id": "leo",
    "name": "Leo",
    "facts": {
      "City": "Rio de Janeiro",
      "Country": "Brazil"
    },
    "models": [
      {
        "text": "I'm from Rio de Janeiro.",
        "audio": {
          "text": "I'm from Rio de Janeiro.",
          "speaker": "leo"
        }
      },
      {
        "text": "I'm from Brazil.",
        "audio": {
          "text": "I'm from Brazil.",
          "speaker": "leo"
        }
      }
    ]
  }
]
```

**asset:**
```json
"visitor-origin-board"
```

### S13 · city (language_card)

**required_meaning:** مدينة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "city",
  "audio": {
    "text": "city",
    "speaker": "narrator"
  }
}
```

**example:**
```json
{
  "text": "City: Cairo.",
  "audio": {
    "text": "City: Cairo.",
    "speaker": "narrator"
  }
}
```

**asset:**
```json
"city-illustration"
```

### S14 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "مدينة",
  "lang": "ar"
}
```

**accepted:**
```json
[
  "city"
]
```

**near_misses:**
```json
[
  {
    "pattern": "مدينة",
    "feedback": "Say it in English."
  },
  {
    "pattern": "country",
    "feedback": "Try city."
  }
]
```

**feedback_success:**
```json
"Correct! city."
```

**feedback_no_match:**
```json
"The word is city. Say it again."
```

### S15 · Mexico (language_card)

**required_meaning:** المكسيك

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "Mexico",
  "audio": {
    "text": "Mexico",
    "speaker": "alex"
  }
}
```

**example:**
```json
{
  "text": "I'm from Mexico.",
  "audio": {
    "text": "I'm from Mexico.",
    "speaker": "alex"
  }
}
```

**group:**
```json
{
  "id": "bank-b1",
  "title": "Three more countries",
  "mode": "set"
}
```

**asset:**
```json
"flag-mexico"
```

### S16 · Spain (language_card)

**required_meaning:** إسبانيا

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "Spain",
  "audio": {
    "text": "Spain",
    "speaker": "mia"
  }
}
```

**example:**
```json
{
  "text": "I'm from Spain.",
  "audio": {
    "text": "I'm from Spain.",
    "speaker": "mia"
  }
}
```

**group:**
```json
{
  "id": "bank-b1",
  "title": "Three more countries",
  "mode": "set"
}
```

**asset:**
```json
"flag-spain"
```

### S17 · Turkey (language_card)

**required_meaning:** تركيا

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "Turkey",
  "audio": {
    "text": "Turkey",
    "speaker": "leo"
  }
}
```

**example:**
```json
{
  "text": "I'm from Turkey.",
  "audio": {
    "text": "I'm from Turkey.",
    "speaker": "leo"
  }
}
```

**group:**
```json
{
  "id": "bank-b1",
  "title": "Three more countries",
  "mode": "set"
}
```

**asset:**
```json
"flag-turkey"
```

### S18 · Match the countries (matching)

**prompt:** Match each word to its meaning.

**optional_ar:** صِل كل كلمة بمعناها.

**evidence:** recognition only; one first-check result, no duplicate pairs

**pairs:**
```json
[
  {
    "left": {
      "text": "Mexico",
      "audio": {
        "text": "Mexico",
        "speaker": "narrator"
      }
    },
    "right": "المكسيك",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "Spain",
      "audio": {
        "text": "Spain",
        "speaker": "narrator"
      }
    },
    "right": "إسبانيا",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "Turkey",
      "audio": {
        "text": "Turkey",
        "speaker": "narrator"
      }
    },
    "right": "تركيا",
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
  "text": "إسبانيا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "recall-b1",
  "title": "Remember the countries",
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

### S20 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "تركيا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "recall-b1",
  "title": "Remember the countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Turkey"
]
```

**near_misses:**
```json
[
  {
    "pattern": "تركيا",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Turkey."
```

**feedback_no_match:**
```json
"The word is Turkey. Say it again."
```

### S21 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "المكسيك",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "recall-b1",
  "title": "Remember the countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Mexico"
]
```

**near_misses:**
```json
[
  {
    "pattern": "المكسيك",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Mexico."
```

**feedback_no_match:**
```json
"The word is Mexico. Say it again."
```

### S29 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "اليابان",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "review-a1",
  "title": "Remember earlier countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Japan"
]
```

**near_misses:**
```json
[
  {
    "pattern": "اليابان",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Japan."
```

**feedback_no_match:**
```json
"The word is Japan. Say it again."
```

### S30 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "مصر",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "review-a1",
  "title": "Remember earlier countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Egypt"
]
```

**near_misses:**
```json
[
  {
    "pattern": "مصر",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Egypt."
```

**feedback_no_match:**
```json
"The word is Egypt. Say it again."
```

### S31 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "إيطاليا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "review-a1",
  "title": "Remember earlier countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Italy"
]
```

**near_misses:**
```json
[
  {
    "pattern": "إيطاليا",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Italy."
```

**feedback_no_match:**
```json
"The word is Italy. Say it again."
```

### S22 · United Kingdom (language_card)

**required_meaning:** المملكة المتحدة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "United Kingdom",
  "audio": {
    "text": "United Kingdom",
    "speaker": "mia"
  }
}
```

**example:**
```json
{
  "text": "I'm from the United Kingdom.",
  "audio": {
    "text": "I'm from the United Kingdom.",
    "speaker": "mia"
  }
}
```

**group:**
```json
{
  "id": "bank-b2",
  "title": "Two country names",
  "mode": "set"
}
```

**asset:**
```json
"flag-uk"
```

**aliases:**
```json
[
  "the UK",
  "UK"
]
```

### S23 · United States (language_card)

**required_meaning:** الولايات المتحدة

**evidence:** explicit lexical teaching

**target:**
```json
{
  "text": "United States",
  "audio": {
    "text": "United States",
    "speaker": "alex"
  }
}
```

**example:**
```json
{
  "text": "I'm from the United States.",
  "audio": {
    "text": "I'm from the United States.",
    "speaker": "alex"
  }
}
```

**group:**
```json
{
  "id": "bank-b2",
  "title": "Two country names",
  "mode": "set"
}
```

**asset:**
```json
"flag-us"
```

**aliases:**
```json
[
  "the US",
  "US"
]
```

### S24 · Two shorter names (notice)

**optional_ar:** تسبق أداة التعريف الاسمين واختصاريهما كما في الأمثلة.

**explanation:** Use the with these two country names and their short forms.

**evidence:** noticing, not assessed

**models:**
```json
[
  {
    "text": "I'm from the United Kingdom.",
    "audio": {
      "text": "I'm from the United Kingdom.",
      "speaker": "mia"
    },
    "label": "Long name"
  },
  {
    "text": "I'm from the UK.",
    "audio": {
      "text": "I'm from the UK.",
      "speaker": "mia"
    },
    "label": "Short name"
  },
  {
    "text": "I'm from the United States.",
    "audio": {
      "text": "I'm from the United States.",
      "speaker": "alex"
    },
    "label": "Long name"
  },
  {
    "text": "I'm from the US.",
    "audio": {
      "text": "I'm from the US.",
      "speaker": "alex"
    },
    "label": "Short name"
  }
]
```

**highlight:**
```json
[
  "the United Kingdom",
  "the UK",
  "the United States",
  "the US"
]
```

### S25 · Which country? (matching)

**prompt:** Match each word to its meaning.

**optional_ar:** صِل كل كلمة بمعناها.

**evidence:** recognition only; one first-check result, no duplicate pairs

**pairs:**
```json
[
  {
    "left": {
      "text": "United Kingdom",
      "audio": {
        "text": "United Kingdom",
        "speaker": "narrator"
      }
    },
    "right": "المملكة المتحدة",
    "right_lang": "ar"
  },
  {
    "left": {
      "text": "United States",
      "audio": {
        "text": "United States",
        "speaker": "narrator"
      }
    },
    "right": "الولايات المتحدة",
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

### S26 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "الولايات المتحدة",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "recall-b2",
  "title": "Remember the long or short name",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "United States",
  "the United States",
  "US",
  "the US"
]
```

**near_misses:**
```json
[
  {
    "pattern": "الولايات المتحدة",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! United States."
```

**feedback_no_match:**
```json
"The word is United States. Say it again."
```

### S27 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "المملكة المتحدة",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "recall-b2",
  "title": "Remember the long or short name",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "United Kingdom",
  "the United Kingdom",
  "UK",
  "the UK"
]
```

**near_misses:**
```json
[
  {
    "pattern": "المملكة المتحدة",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! United Kingdom."
```

**feedback_no_match:**
```json
"The word is United Kingdom. Say it again."
```

### S28 · Say the country in a sentence (speaking)

**prompt:** Say where you are from in this role.

**optional_ar:** اذكر البلد في هذه الشخصية.

**role_facts:**
```json
[
  {
    "label": "Country",
    "value": "UK"
  }
]
```

**accepted:**
```json
[
  "I'm from the UK.",
  "I am from the United Kingdom.",
  "I'm from the United Kingdom.",
  "I am from the UK."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm from UK.",
    "feedback": "Use the before UK."
  },
  {
    "pattern": "I'm from United Kingdom.",
    "feedback": "Use the before United Kingdom."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: I'm from the UK."
```

### S42 · Another country (speaking)

**prompt:** Say where you are from in this role.

**optional_ar:** اذكر البلد في هذه الشخصية.

**role_facts:**
```json
[
  {
    "label": "Country",
    "value": "US"
  }
]
```

**accepted:**
```json
[
  "I'm from the US.",
  "I am from the US.",
  "I'm from the United States.",
  "I am from the United States."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm from US.",
    "feedback": "Use the before US."
  },
  {
    "pattern": "I'm from United States.",
    "feedback": "Use the before United States."
  }
]
```

**feedback_success:**
```json
"Well done!"
```

**feedback_no_match:**
```json
"Say: I'm from the US."
```

### S32 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "الصين",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "review-a2",
  "title": "Remember earlier countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "China"
]
```

**near_misses:**
```json
[
  {
    "pattern": "الصين",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! China."
```

**feedback_no_match:**
```json
"The word is China. Say it again."
```

### S33 · Remember the word (speaking)

**prompt:** Say it in English.

**optional_ar:** قلها بالإنجليزية.

**evidence:** cued lexical retrieval; typed fallback is written recall

**cue:**
```json
{
  "text": "أستراليا",
  "lang": "ar"
}
```

**group:**
```json
{
  "id": "review-a2",
  "title": "Remember earlier countries",
  "mode": "sequence"
}
```

**accepted:**
```json
[
  "Australia"
]
```

**near_misses:**
```json
[
  {
    "pattern": "أستراليا",
    "feedback": "Say it in English."
  }
]
```

**feedback_success:**
```json
"Correct! Australia."
```

**feedback_no_match:**
```json
"The word is Australia. Say it again."
```

### S34 · Remember the word (speaking)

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
  "id": "review-a2",
  "title": "Remember earlier countries",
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

### S35 · Listen for the country (choice)

**prompt:** Which country do you hear?

**optional_ar:** استمع واختر البلد.

**evidence:** fresh audio comprehension; no transcript or identity clue before response

**stimulus:**
```json
{
  "audio": {
    "text": "Hi. I'm from Mexico.",
    "speaker": "mia"
  }
}
```

**options:**
```json
[
  {
    "text": "Spain",
    "correct": false,
    "feedback": "Listen again. It is Mexico."
  },
  {
    "text": "Mexico",
    "correct": true,
    "feedback": "Yes, Mexico."
  },
  {
    "text": "Turkey",
    "correct": false,
    "feedback": "Listen again. It is Mexico."
  }
]
```

### S36 · Read a visitor card (choice)

**prompt:** Which is the city?

**optional_ar:** أيٌّ منها المدينة؟

**evidence:** new supplied profile, no geography quiz

**stimulus:**
```json
{
  "text": "Name: Alex\nCity: Ankara\nCountry: Turkey"
}
```

**options:**
```json
[
  {
    "text": "Turkey",
    "correct": false,
    "feedback": "Turkey is the country."
  },
  {
    "text": "Ankara",
    "correct": true,
    "feedback": "Yes. Ankara is the city."
  },
  {
    "text": "Alex",
    "correct": false,
    "feedback": "Alex is the name."
  }
]
```

### S37 · Write the city (text_input)

**prompt:** Use the city on the card. Write a full sentence.

**optional_ar:** اكتب جملة كاملة باستخدام المدينة.

**evidence:** controlled written construction; punctuation self-check

**cue:**
```json
{
  "text": "City: Ankara",
  "lang": "en"
}
```

**accepted:**
```json
[
  "I'm from Ankara.",
  "I am from Ankara."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm from Turkey.",
    "feedback": "That is the country. Use the city: Ankara."
  },
  {
    "pattern": "Ankara",
    "feedback": "Use a full sentence."
  }
]
```

**feedback_success:**
```json
"Well done! Check the capital letters and full stop."
```

**feedback_no_match:**
```json
"Write: I'm from Ankara."
```

### S38 · Write the country (text_input)

**prompt:** Use the country on the card. Write a full sentence.

**optional_ar:** اكتب جملة كاملة باستخدام البلد.

**evidence:** controlled written construction; punctuation self-check

**cue:**
```json
{
  "text": "Country: Turkey",
  "lang": "en"
}
```

**accepted:**
```json
[
  "I'm from Turkey.",
  "I am from Turkey."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I'm from Ankara.",
    "feedback": "That is the city. Use the country: Turkey."
  },
  {
    "pattern": "Turkey",
    "feedback": "Use a full sentence."
  }
]
```

**feedback_success:**
```json
"Well done! Check the capital letters and full stop."
```

**feedback_no_match:**
```json
"Write: I'm from Turkey."
```

### S39 · Meet a visitor (guided_exchange)

**context:** Fictional visitor roles; Leo’s answer is not shown before the question in this encounter. Not a permanent biography.

**goal:** Give your city, then ask the visitor the same question.

**optional_ar:** اذكر مدينتك واسأل الطرف الآخر، ثم رد على عبارة التعارف.

**evidence:** required communicative moves; skipped turns not success evidence

**role_facts:**
```json
[
  {
    "label": "City",
    "value": "Madrid"
  },
  {
    "label": "Country",
    "value": "Spain"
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
    "text": "Hi. Where are you from?",
    "audio": {
      "text": "Hi. Where are you from?",
      "speaker": "leo"
    }
  },
  {
    "learner": {
      "move": "give assigned city and ask back",
      "required": true,
      "accepted": [
        "I'm from Madrid. And you?",
        "I am from Madrid. And you?",
        "I'm from Madrid. Where are you from?",
        "I am from Madrid. Where are you from?"
      ],
      "near_misses": [
        {
          "pattern": "I'm from Madrid.",
          "feedback": "Good! Now ask Leo the same question."
        },
        {
          "pattern": "I'm from Spain. And you?",
          "feedback": "Good country answer. Give your city this time."
        }
      ],
      "feedback_no_match": "Say your city and ask back: I'm from Madrid. And you?"
    }
  },
  {
    "speaker": "leo",
    "text": "I'm from Australia. Nice to meet you.",
    "audio": {
      "text": "I'm from Australia. Nice to meet you.",
      "speaker": "leo"
    }
  },
  {
    "learner": {
      "move": "reply to introduction",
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

### S40 · Your origin (speaking)

**prompt:** Say where you are from. Use real or made-up information.

**optional_ar:** اذكر المكان الذي تنتمي إليه، حقيقيًا أو افتراضيًا.

**evidence:** open place slot checks sentence shape only; no geographical truth or pronunciation claim

**accepted:**
```json
[
  "I'm from {place}.",
  "I am from {place}."
]
```

**near_misses:**
```json
[
  {
    "pattern": "I from {place}.",
    "feedback": "Add am or use I’m."
  }
]
```

**feedback_success:**
```json
"Good practice!"
```

**feedback_no_match:**
```json
"Use: I'm from [place]."
```

### S41 · Remember (recap)

**evidence:** review only

**lines:**
```json
[
  "city / country",
  "I'm from Cairo.",
  "I'm from the UK.",
  "I'm from the US."
]
```

## Exit evidence
Recall each Bank B country without options; two controlled written facts; answer a new visitor with city/country.

No claim of acquisition, speech accuracy or strict written conventions from answer matching. Preserve first attempts and modality. No new main-app or AI dependencies.
