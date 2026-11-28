# Revised pilot lesson review v1.2

All learner-facing content below is extracted from the two revised authored JSON files. See JSON for complete metadata.

## A1-C01-L01 — Saying Hello

Say hello and tell someone your name.

16 screens. Estimated 12 min (unmeasured).

### 1. A1-C01-L01-S01 · lesson_opening

**Title:** Saying Hello
**Subtitle:** Say hello and tell someone your name. · ألقِ التحية واذكر اسمك.

### 2. A1-C01-L01-S02 · situation

**Title:** A first meeting
**Context:** Maya meets Leo. · يتعارف مايا وليو ويذكر كل منهما اسمه.
**Lines:**
- {"speaker": "maya", "text": "Hello. I'm Maya.", "audio": {"text": "Hello. I'm Maya.", "speaker": "maya"}}
- {"speaker": "leo", "text": "Hi. I'm Leo.", "audio": {"text": "Hi. I'm Leo.", "speaker": "leo"}}

### 3. A1-C01-L01-S03 · language_card

**Label:** New language
**Meaning:** A greeting · مرحبًا
**Note:** Say Hello when you meet someone.
**Target:** {"text": "Hello", "audio": {"text": "Hello", "speaker": "narrator"}}
**Example:** {"text": "Hello, Leo.", "audio": {"text": "Hello, Leo.", "speaker": "maya"}}

### 4. A1-C01-L01-S04 · language_card

**Label:** New language
**Meaning:** A friendly hello · أهلًا
**Note:** Hi and Hello are both greetings.
**Target:** {"text": "Hi", "audio": {"text": "Hi", "speaker": "narrator"}}
**Example:** {"text": "Hi, Maya.", "audio": {"text": "Hi, Maya.", "speaker": "leo"}}

### 5. A1-C01-L01-S12 · language_card

**Label:** New language
**Meaning:** The word people call you · اسم
**Note:** My name is Maya. = اسمي مايا.
**Target:** {"text": "name", "audio": {"text": "name", "speaker": "narrator"}}
**Example:** {"text": "My name is Maya.", "audio": {"text": "My name is Maya.", "speaker": "maya"}}

### 6. A1-C01-L01-S13 · choice

**Prompt:** What does name mean? · ما معنى الكلمة؟
**Stimulus:** {"text": "name"}
**Options:**
- {"text": "شخص", "correct": false, "feedback": "name means اسم."}
- {"text": "اسم", "correct": true, "feedback": "Yes. name means اسم."}
- {"text": "مرحبًا", "correct": false, "feedback": "Hello means مرحبًا. name means اسم."}

### 7. A1-C01-L01-S05 · choice

**Prompt:** Listen. What do you hear? · استمع واختر.
**Stimulus:** {"audio": {"text": "Hello.", "speaker": "alex"}}
**Options:**
- {"text": "Hi.", "correct": false, "feedback": "You heard Hello, not Hi."}
- {"text": "Hello.", "correct": true, "feedback": "Yes. You heard Hello."}

### 8. A1-C01-L01-S06 · phrase_set

**Title:** Say your name
**Note:** All three give a name: أنا ليو / اسمي ليو. Practise I’m Leo first.
**Phrases:**
- {"text": "I'm Leo.", "audio": {"text": "I'm Leo.", "speaker": "leo"}}
- {"text": "My name is Leo.", "audio": {"text": "My name is Leo.", "speaker": "leo"}}
- {"text": "My name's Leo.", "audio": {"text": "My name's Leo.", "speaker": "leo"}}

### 9. A1-C01-L01-S07 · notice

**Title:** I am and I’m
**Explanation:** **I’m** = **I am**. Use capital I, a capital at the start of a name, an apostrophe in I’m and a full stop (.) at the end. · اكتب I والاسم بحرف كبير، وضع علامة الاختصار والنقطة.
**Examples:**
- {"text": "I am Maya.", "audio": {"text": "I am Maya.", "speaker": "maya"}, "highlight": ["I am", "Maya"]}
- {"text": "I'm Maya.", "audio": {"text": "I'm Maya.", "speaker": "maya"}, "highlight": ["I'm", "Maya"]}

### 10. A1-C01-L01-S07A · choice

**Prompt:** Listen. Which form do you hear?
**Stimulus:** {"audio": {"text": "I'm Leo.", "speaker": "leo"}}
**Options:**
- {"text": "I am Leo.", "correct": false, "feedback": "You heard the short form: I’m Leo."}
- {"text": "I'm Leo.", "correct": true, "feedback": "Yes. You heard I’m, the short form."}

### 11. A1-C01-L01-S07B · choice

**Prompt:** Listen. Which name do you hear? · أي اسم تسمع؟
**Stimulus:** {"audio": {"text": "Hi. I'm Mia.", "speaker": "mia"}}
**Options:**
- {"text": "Leo", "correct": false, "feedback": "You heard Mia."}
- {"text": "Mia", "correct": true, "feedback": "Yes. The name is Mia."}
- {"text": "Maya", "correct": false, "feedback": "You heard Mia, not Maya."}

### 12. A1-C01-L01-S07C · choice

**Prompt:** Which sentence is written correctly? · اختر الجملة المكتوبة بطريقة صحيحة.
**Options:**
- {"text": "i'm Alex.", "correct": false, "feedback": "Use a capital I."}
- {"text": "I'm Alex.", "correct": true, "feedback": "Yes. Capital I, capital A, apostrophe and full stop."}
- {"text": "I'm alex.", "correct": false, "feedback": "Names begin with a capital letter: Alex."}
- {"text": "Im Alex.", "correct": false, "feedback": "Use an apostrophe in I’m."}

### 13. A1-C01-L01-S08 · text_input

**Title:** Write a name
**Prompt:** Write a sentence. Use Mia as your name. · اكتب جملة باسم ميا.
**Secondary Text:** Use the name Mia. Check capital I, capital M and the full stop.
**Feedback Success:** Your sentence matched. Check the capital letters, apostrophe (if you use I’m) and full stop.
**Feedback No Match:** Use the name Mia: I'm Mia.
**Support:** {"kind": "frame", "text": "I'm ___."}
**Accepted:**
- I'm Mia.
- My name is Mia.
- My name's Mia.
**Near Misses:**
- {"pattern": "Mia.", "feedback": "Add I’m before Mia."}
- {"pattern": "I Mia.", "feedback": "Use I’m or I am before Mia."}
- {"pattern": "I'm {name}.", "feedback": "Use the name Mia for this task."}

### 14. A1-C01-L01-S09 · pronunciation

**Title:** Listen and repeat
**Instruction:** Listen. Try the short form.
**Tip:** Say I’m as one short word. Compare with the audio.
**Feedback Clear:** The words matched. Listen again and compare your short form with the model.
**Feedback No Match:** Say: Hi. I'm Maya.
**Model:** {"text": "Hi. I'm Maya.", "audio": {"text": "Hi. I'm Maya.", "speaker": "maya"}}
**Accepted:**
- Hi. I'm Maya.
**Near Misses:**
- {"pattern": "Hi. Maya.", "feedback": "Add I’m before Maya."}

### 15. A1-C01-L01-S10 · speaking

**Title:** Try a new name
**Situation:** Maya says hello.
**Prompt:** Say hello to Maya. Use the name Leo.
**Feedback Success:** Your greeting and the name Leo matched.
**Feedback No Match:** Say: Hi, Maya. I'm Leo.
**Support:** {"kind": "frame", "text": "Hi. I'm ___."}
**Partner:** {"audio": {"text": "Hello.", "speaker": "maya"}}
**Accepted:**
- (Hi|Hello) [Maya]. I'm Leo.
- (Hi|Hello) [Maya]. My name is Leo.
- (Hi|Hello) [Maya]. My name's Leo.
**Near Misses:**
- {"pattern": "(Hi|Hello) [Maya].", "feedback": "Good greeting. Add your name."}
- {"pattern": "(I am|My name is|My name's) Leo.", "feedback": "Good. Add Hi or Hello first."}
- {"pattern": "(Hi|Hello) [Maya]. I am {name}.", "feedback": "Use Leo for this practice."}

### 16. A1-C01-L01-S11 · speaking

**Title:** Your first hello
**Situation:** Meet someone new. You speak first.
**Prompt:** Say hello and your name. · ألقِ التحية واذكر اسمك.
**Secondary Text:** Choose a name. You can use a made-up name.
**Feedback Success:** Your introduction matched the greeting and name pattern.
**Feedback No Match:** Say: Hello. I'm Alex. Choose any name.
**Accepted:**
- (Hi|Hello). I'm {name}.
- (Hi|Hello). My name is {name}.
- (Hi|Hello). My name's {name}.
**Near Misses:**
- {"pattern": "(Hi|Hello).", "feedback": "Good greeting. Add I’m and a name."}
- {"pattern": "I am {name}.", "feedback": "Good. Add Hi or Hello first."}
- {"pattern": "(My name is|My name's) {name}.", "feedback": "Good. Add Hi or Hello first."}

## A1-C02-L01 — Saying Where You Are From

Ask and say which country you are from.

29 screens. Estimated 18 min (unmeasured).

### 1. A1-C02-L01-S01 · lesson_opening

**Title:** Saying Where You Are From
**Subtitle:** Ask and say where you are from. · اسأل شخصًا من أين هو واذكر بلدك.

### 2. A1-C02-L01-S11 · language_card

**Label:** New language
**Meaning:** بلد / دولة
**Note:** country = بلد / دولة. Listen to the word.
**Target:** {"text": "country", "audio": {"text": "country", "speaker": "narrator"}}

### 3. A1-C02-L01-S12 · language_card

**Label:** New language
**Meaning:** مصر
**Note:** Listen. Say the country name.
**Target:** {"text": "Egypt", "audio": {"text": "Egypt", "speaker": "narrator"}}

### 4. A1-C02-L01-S13 · language_card

**Label:** New language
**Meaning:** البرازيل
**Note:** Listen. Say the country name.
**Target:** {"text": "Brazil", "audio": {"text": "Brazil", "speaker": "narrator"}}

### 5. A1-C02-L01-S14 · language_card

**Label:** New language
**Meaning:** اليابان
**Note:** Listen. Say the country name.
**Target:** {"text": "Japan", "audio": {"text": "Japan", "speaker": "narrator"}}

### 6. A1-C02-L01-S02 · situation

**Title:** Where are you from?
**Context:** Maya and Leo meet. · يتبادلان السؤال عن البلد.
**Lines:**
- {"speaker": "maya", "text": "Where are you from?", "audio": {"text": "Where are you from?", "speaker": "maya"}}
- {"speaker": "leo", "text": "I'm from Brazil. And you?", "audio": {"text": "I'm from Brazil. And you?", "speaker": "leo"}}
- {"speaker": "maya", "text": "I'm from Egypt.", "audio": {"text": "I'm from Egypt.", "speaker": "maya"}}

### 7. A1-C02-L01-S03 · language_card

**Label:** New language
**Meaning:** من أين أنت؟
**Note:** Ask someone: من أين أنت؟
**Target:** {"text": "Where are you from?", "audio": {"text": "Where are you from?", "speaker": "narrator"}}
**Example:** {"text": "Where are you from?", "audio": {"text": "Where are you from?", "speaker": "maya"}}

### 8. A1-C02-L01-S04 · language_card

**Label:** New language
**Meaning:** أنا من البرازيل.
**Note:** I’m from + country. I am from has the same meaning. · أنا من ...
**Target:** {"text": "I'm from Brazil.", "audio": {"text": "I'm from Brazil.", "speaker": "narrator"}}
**Example:** {"text": "I am from Japan.", "audio": {"text": "I am from Japan.", "speaker": "narrator"}}

### 9. A1-C02-L01-S05 · choice

**Prompt:** Listen. Which country? · أي بلد تسمع؟
**Stimulus:** {"audio": {"text": "I'm from Japan.", "speaker": "narrator"}}
**Options:**
- {"text": "مصر", "correct": false, "feedback": "You heard Japan (اليابان)."}
- {"text": "اليابان", "correct": true, "feedback": "Yes. Japan = اليابان."}
- {"text": "البرازيل", "correct": false, "feedback": "You heard Japan, not Brazil."}

### 10. A1-C02-L01-S29 · choice

**Prompt:** What does Egypt mean? · ما معنى الاسم؟
**Stimulus:** {"text": "Egypt"}
**Options:**
- {"text": "البرازيل", "correct": false, "feedback": "Egypt = مصر."}
- {"text": "مصر", "correct": true, "feedback": "Yes. Egypt = مصر."}
- {"text": "اليابان", "correct": false, "feedback": "Egypt = مصر."}

### 11. A1-C02-L01-S19 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: البرازيل
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: Brazil.
**Feedback No Match:** The English word is Brazil. Try saying it.
**Accepted:**
- Brazil
**Near Misses:**
- {"pattern": "البرازيل", "feedback": "Use the English word."}
- {"pattern": "Egypt", "feedback": "Use Brazil for البرازيل."}

### 12. A1-C02-L01-S20 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: اليابان
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: Japan.
**Feedback No Match:** The English word is Japan. Try saying it.
**Accepted:**
- Japan
**Near Misses:**
- {"pattern": "اليابان", "feedback": "Use the English word."}
- {"pattern": "China", "feedback": "Use Japan for اليابان."}

### 13. A1-C02-L01-S18 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: مصر
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: Egypt.
**Feedback No Match:** The English word is Egypt. Try saying it.
**Accepted:**
- Egypt
**Near Misses:**
- {"pattern": "مصر", "feedback": "Use the English word."}
- {"pattern": "Brazil", "feedback": "Use Egypt for مصر."}

### 14. A1-C02-L01-S15 · language_card

**Label:** New language
**Meaning:** الصين
**Note:** Example sentence. Listen and say the country name.
**Target:** {"text": "China", "audio": {"text": "China", "speaker": "narrator"}}
**Example:** {"text": "I'm from China.", "audio": {"text": "I'm from China.", "speaker": "narrator"}}

### 15. A1-C02-L01-S16 · language_card

**Label:** New language
**Meaning:** إيطاليا
**Note:** Example sentence. Listen and say the country name.
**Target:** {"text": "Italy", "audio": {"text": "Italy", "speaker": "narrator"}}
**Example:** {"text": "I'm from Italy.", "audio": {"text": "I'm from Italy.", "speaker": "narrator"}}

### 16. A1-C02-L01-S17 · language_card

**Label:** New language
**Meaning:** أستراليا
**Note:** Example sentence. Listen and say the country name.
**Target:** {"text": "Australia", "audio": {"text": "Australia", "speaker": "narrator"}}
**Example:** {"text": "I'm from Australia.", "audio": {"text": "I'm from Australia.", "speaker": "narrator"}}

### 17. A1-C02-L01-S21 · choice

**Prompt:** Listen. Which country? · أي بلد تسمع؟
**Stimulus:** {"audio": {"text": "I'm from Australia.", "speaker": "narrator"}}
**Options:**
- {"text": "الصين", "correct": false, "feedback": "You heard Australia (أستراليا)."}
- {"text": "إيطاليا", "correct": false, "feedback": "You heard Australia, not Italy."}
- {"text": "أستراليا", "correct": true, "feedback": "Yes. Australia = أستراليا."}

### 18. A1-C02-L01-S26 · choice

**Prompt:** Choose the English word for إيطاليا.
**Options:**
- {"text": "Brazil", "correct": false, "feedback": "Italy = إيطاليا."}
- {"text": "Italy", "correct": true, "feedback": "Yes. Italy = إيطاليا."}
- {"text": "Egypt", "correct": false, "feedback": "Italy = إيطاليا."}

### 19. A1-C02-L01-S22 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: الصين
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: China.
**Feedback No Match:** The English word is China. Try saying it.
**Accepted:**
- China
**Near Misses:**
- {"pattern": "الصين", "feedback": "Use the English word."}
- {"pattern": "Japan", "feedback": "Use China for الصين."}

### 20. A1-C02-L01-S23 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: إيطاليا
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: Italy.
**Feedback No Match:** The English word is Italy. Try saying it.
**Accepted:**
- Italy
**Near Misses:**
- {"pattern": "إيطاليا", "feedback": "Use the English word."}
- {"pattern": "Australia", "feedback": "Use Italy for إيطاليا."}

### 21. A1-C02-L01-S25 · choice

**Prompt:** Listen. Choose the meaning.
**Stimulus:** {"audio": {"text": "China.", "speaker": "narrator"}}
**Options:**
- {"text": "اليابان", "correct": false, "feedback": "China = الصين."}
- {"text": "الصين", "correct": true, "feedback": "Yes. China = الصين."}
- {"text": "البرازيل", "correct": false, "feedback": "China = الصين."}

### 22. A1-C02-L01-S24 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: أستراليا
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: Australia.
**Feedback No Match:** The English word is Australia. Try saying it.
**Accepted:**
- Australia
**Near Misses:**
- {"pattern": "أستراليا", "feedback": "Use the English word."}
- {"pattern": "Italy", "feedback": "Use Australia for أستراليا."}

### 23. A1-C02-L01-S28 · speaking

**Title:** Remember the word
**Prompt:** Say the English word: بلد
**Secondary Text:** You can type instead if you prefer. · يمكنك الكتابة بدلًا من النطق.
**Feedback Success:** Good. The word matched: country.
**Feedback No Match:** The English word is country. Try saying it.
**Accepted:**
- country
**Near Misses:**
- {"pattern": "بلد", "feedback": "Use the English word."}
- {"pattern": "city", "feedback": "Use country for بلد."}

### 24. A1-C02-L01-S27 · choice

**Prompt:** Read. Choose the country. · اقرأ واختر البلد.
**Stimulus:** {"text": "Hi. I'm Sam. I'm from Brazil."}
**Options:**
- {"text": "البرازيل", "correct": true, "feedback": "Yes. The message says Brazil."}
- {"text": "أستراليا", "correct": false, "feedback": "The message says Brazil."}
- {"text": "اليابان", "correct": false, "feedback": "The message says Brazil."}

### 25. A1-C02-L01-S06 · reorder

**Prompt:** Put the question in order. · رتّب السؤال.
**Feedback Correct:** Yes. Where are you from?
**Feedback Incorrect:** Start with Where, then are you, then from?
**Items:**
- you
- from?
- are
- Where
**Correct Orders:**
- ["Where", "are", "you", "from?"]

### 26. A1-C02-L01-S07 · pronunciation

**Title:** Listen and repeat
**Instruction:** Listen to Maya. Say the question.
**Tip:** Listen to the whole question, then repeat it.
**Feedback Clear:** The words matched. Listen again and compare with the model.
**Feedback No Match:** Say: Where are you from?
**Model:** {"text": "Where are you from?", "audio": {"text": "Where are you from?", "speaker": "maya"}}
**Accepted:**
- Where are you from?
**Near Misses:**
- {"pattern": "Where you from?", "feedback": "Add are."}
- {"pattern": "Where are from?", "feedback": "Add you."}

### 27. A1-C02-L01-S08 · speaking

**Title:** Give your country
**Prompt:** Say where you are from.
**Secondary Text:** Choose a country from this lesson, or use your own if you know its English name.
**Feedback Success:** Your sentence matched the origin pattern. Check the country you said.
**Feedback No Match:** Say: I'm from Italy. Use your country or a country from this lesson.
**Support:** {"kind": "frame", "text": "I'm from ___."}
**Partner:** {"audio": {"text": "Where are you from?", "speaker": "maya"}}
**Accepted:**
- I'm from {place}.
**Near Misses:**
- {"pattern": "I am {place}.", "feedback": "Add from before the country."}
- {"pattern": "{place}.", "feedback": "Say I’m from, then the country."}

### 28. A1-C02-L01-S09 · speaking

**Title:** Ask Alex
**Situation:** You meet Alex.
**Prompt:** Ask Alex where he is from. · اسأل أليكس من أين هو.
**Feedback Success:** Your question matched.
**Feedback No Match:** Ask: Where are you from?
**Partner:** {"audio": {"text": "Hi.", "speaker": "alex"}}
**Accepted:**
- [Hi] Where are you from?
- Hello. Where are you from?
**Near Misses:**
- {"pattern": "Where you from?", "feedback": "Add are: Where are you from?"}
- {"pattern": "Where are from?", "feedback": "Add you: Where are you from?"}

### 29. A1-C02-L01-S10 · guided_exchange

**Title:** Meet a new visitor
**Situation:** Role-play: Mia is a visitor. You are from Japan. · أنت من اليابان في هذا التدريب.
**Goal:** Ask Mia where she is from. Then say you are from Japan.
**Feedback Success:** You asked the question and gave the assigned country.
**Turns:**
- {"speaker": "mia", "text": "Hello.", "audio": {"text": "Hello.", "speaker": "mia"}}
- {"learner": {"move": "ask origin", "required": true, "accepted": ["[Hi] Where are you from?", "Hello. Where are you from?"], "near_misses": [{"pattern": "Where you from?", "feedback": "Add are: Where are you from?"}, {"pattern": "(Hi|Hello).", "feedback": "Good greeting. Now ask where the visitor is from."}], "feedback_no_match": "Ask: Where are you from?"}}
- {"speaker": "mia", "text": "I'm from Italy. And you?", "audio": {"text": "I'm from Italy. And you?", "speaker": "mia"}}
- {"learner": {"move": "give assigned origin", "required": true, "accepted": ["I'm from Japan."], "near_misses": [{"pattern": "Japan.", "feedback": "Japan is correct. Say the full sentence: I’m from Japan."}, {"pattern": "I am Japan.", "feedback": "Add from: I’m from Japan."}, {"pattern": "I am from (Egypt|Brazil|China|Italy|Australia).", "feedback": "Use Japan for this practice."}], "feedback_no_match": "Say: I'm from Japan."}}
- {"speaker": "mia", "text": "OK.", "audio": {"text": "OK.", "speaker": "mia"}}
