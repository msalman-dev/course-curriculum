# L11 — Numbers in Everyday Life

Experience Design v1.0 — proposed for approval, not importable JSON.

## The experience

The learner arrives at a community event with a numbered ticket. Alex checks the number. A familiar example establishes the interaction, then short teaching/practice blocks develop tens and compounds. At the end the learner corrects a misunderstood ticket number. No purchase, route, venue or registration vocabulary required.

Keep a numeric cue as real text, even when decorative artwork is absent. English and optional Arabic guidance remain separate. Never translate the answer word before a recognition exercise. The Arabic for ticket number is a required support meaning in the introductory context. If it cannot be represented in documented fields, use an existing language/notice presentation and report the change.

## Screen plan

### 01 · Numbers in Everyday Life — `lesson_opening`

**Prompt:** Understand, say and check numbers up to one hundred.

**Arabic support:** افهم الأعداد حتى مئة وانطقها وتأكد منها.

**Features:** ["Hear the difference", "Build bigger numbers", "Check a ticket number"]



### 02 · At the ticket desk — `dialogue`

**Prompt:** Listen and read.

**Arabic support:** استمع واقرأ.

**Required Meanings:** {"ticket number": "رقم التذكرة"}

**Ticket:** 20

- Alex: What's your ticket number? (audio same text)

- Maya: Twenty. (audio same text)

- Alex: Twenty? (audio same text)

- Maya: Yes, that's right. (audio same text)

**Note:** A numbered ticket at a community event. Ticket number is contextual support; not assessed independently. Use known number 20. If the preview cannot show a required gloss in dialogue, present it as a compact base context line or preceding notice; verify before JSON.



### 03 · Thirteen or thirty? — `notice`

**Prompt:** Listen to the endings. Say each pair.

**Arabic support:** استمع إلى نهايات الأعداد وانطق كل زوج.

**Explanation:** In these examples, listen for the strong ending -teen and the strong beginning of -ty numbers. Forty has no u.

**Explanation Ar:** في هذه الأمثلة استمع إلى النبرة الأقوى في نهاية أعداد -teen، وفي بداية أعداد -ty. تُكتب forty دون حرف u.

- 13: thirteen (individual audio; stress: teen)

- 30: thirty (individual audio; stress: thir)

- 14: fourteen (individual audio; stress: teen)

- 40: forty (individual audio; stress: for)

**Layout Hint:** Two compact pairs. The stress rule is a listening aid for isolated or phrase-final numbers, not an absolute rule in connected speech.



### 04 · Two ticket calls — `choice`

**Prompt:** Listen. Which numbers do you hear, in order?

**Arabic support:** استمع. ما الرقمان اللذان تسمعهما بالترتيب؟

**Audio:** {"speaker": "alex", "text": "Number thirty, please. Number fourteen, please."}

Options:

- 30 · 14 — correct; Right: thirty, then fourteen.

- 13 · 14 — incorrect; Listen to the first number: thirty, not thirteen.

- 30 · 40 — incorrect; The second number is fourteen, not forty.



### 05 · Build a bigger number — `notice`

**Prompt:** Read the tens, then the last number.

**Arabic support:** اقرأ العشرات ثم الآحاد.

**Explanation:** Say the tens first. Use a hyphen when you write both words: twenty-one.

**Explanation Ar:** انطق العشرات أولًا. عند كتابة العدد بالكلمات، ضع شرطة بين العشرات والآحاد.

- 21: twenty-one (individual audio; parts: [20, 1])

- 37: thirty-seven (individual audio; parts: [30, 7])

- 48: forty-eight (individual audio; parts: [40, 8])

**Layout Hint:** Use three compact rows, with the two digits connected to word parts. No arithmetic calculation or new screen type.



### 06 · Read a ticket number — `choice`

**Prompt:** Which ticket number is forty-six?

**Arabic support:** أي رقم تذكرة يعني forty-six؟

Options:

- 46 — correct; Yes. Forty-six is 46.

- 44 — incorrect; Forty-four is 44. Listen to or read the last word.

- 36 — incorrect; Thirty-six is 36. Forty is 40.

**Note:** This is reading, not listening. The English number word must remain visible; do not translate the target.



### 07 · Fifty, sixty, seventy — `notice`

**Prompt:** Listen and say the numbers.

**Arabic support:** استمع وانطق الأعداد.

**Explanation:** Notice fifty, not fivety. Listen for -ty at the end.

**Explanation Ar:** لاحظ كتابة fifty لا fivety. استمع إلى النهاية -ty.

- 50: fifty (individual audio; stress: fif)

- 60: sixty (individual audio; stress: six)

- 70: seventy (individual audio; stress: sev)



### 08 · Find the ticket — `choice`

**Prompt:** Listen. Choose the ticket number.

**Arabic support:** استمع واختر رقم التذكرة.

**Audio:** {"speaker": "alex", "text": "Number fifty, please."}

Options:

- 15 — incorrect; That is fifteen. Listen again to the ending.

- 50 — correct; Yes. The number is fifty.

- 60 — incorrect; Sixty is 60. Listen again to the first part.



### 09 · Listen to two calls — `choice`

**Prompt:** Which numbers do you hear, in order?

**Arabic support:** ما الرقمان اللذان تسمعهما بالترتيب؟

**Audio:** {"speaker": "alex", "text": "Number seventy, please. Number sixty, please."}

Options:

- 70 · 60 — correct; Right: seventy, then sixty.

- 17 · 60 — incorrect; The first number is seventy, not seventeen.

- 70 · 16 — incorrect; The second number is sixty, not sixteen.



### 10 · Up to one hundred — `notice`

**Prompt:** Listen and say the numbers.

**Arabic support:** استمع وانطق الأعداد.

**Explanation:** One hundred and a hundred both mean 100.

**Explanation Ar:** تعبيرا one hundred وa hundred يعنيان مئة.

- 80: eighty (individual audio; stress: eigh)

- 90: ninety (individual audio; stress: nine)

- 100: one hundred (individual audio; no additional annotation)

- 100: a hundred (individual audio; no additional annotation)

**Layout Hint:** Three numeral rows; 100 has two individually playable word forms. Avoid showing 11 or more numbers.



### 11 · Check the calls — `choice`

**Prompt:** Listen. Which numbers do you hear?

**Arabic support:** استمع. ما الرقمان اللذان تسمعهما؟

**Audio:** {"speaker": "alex", "text": "Number eighty, please. Number ninety, please."}

Options:

- 80 · 19 — incorrect; The second number is ninety, not nineteen.

- 18 · 90 — incorrect; The first number is eighty, not eighteen.

- 80 · 90 — correct; Yes. Eighty, then ninety.



### 12 · Read the next ticket — `choice`

**Prompt:** Which words match this ticket?

**Arabic support:** أي كلمات تطابق رقم التذكرة؟

**Ticket:** 72

Options:

- twenty-seven — incorrect; Twenty-seven is 27. Start with seventy.

- seventy-two — correct; Yes. Seventy-two is 72.

- seventy-seven — incorrect; Seventy-seven is 77. Check the last digit.

**Note:** Show 72 as required base text in the choice stimulus. The ticket outline is optional.



### 13 · Write a number — `text_input`

**Prompt:** Write this number in English words.

**Arabic support:** اكتب هذا العدد بالحروف الإنجليزية.

**Cue:** 43

**Accepted Examples:** ["forty-three", "forty three", "Forty-three."]

**Rejected Examples:** ["43", "fourty-three", "thirty-four", "forty and three"]

**Near Misses:** [{"input": "43", "feedback": "Use English words, not digits."}, {"input": "fourty-three", "feedback": "Write forty without u: forty-three."}, {"input": "thirty-four", "feedback": "Read the tens first: forty, then three."}, {"input": "forty and three", "feedback": "Join the tens and the unit without and: forty-three."}]

**Feedback Success:** Forty-three. Use a hyphen in standard written English.

**Feedback No Match:** Read forty, then three. Write forty-three.

**Note:** Accept space/hyphen variants for lexical composition; do not claim strict punctuation checking. If normalization accepts bare digits, report the limitation and use a recognition fallback instead of claiming written-word production.



### 14 · Count on — `choice`

**Prompt:** What comes after 99?

**Arabic support:** ما العدد الذي يأتي بعد ٩٩؟

**Stimulus:** 98 → 99 → ?

Options:

- ninety-nine — incorrect; That is 99. Count one more.

- one hundred — correct; Right. The next number is one hundred.

- ninety — incorrect; Ninety is 90. Count on from 99.

**Note:** 98 and 99 are transfer examples from the tens-plus-units pattern, not new memorized words.



### 15 · Write the ticket number — `text_input`

**Prompt:** Listen and type the number in digits.

**Arabic support:** استمع واكتب العدد بالأرقام.

**Audio:** {"speaker": "alex", "text": "Number ninety-five, please."}

**Accepted Examples:** ["95", "٩٥", "۹۵"]

**Rejected Examples:** ["59", "90", "5", "ninety-five", "ninety five"]

**Near Misses:** [{"input": "59", "feedback": "Listen to the tens first: ninety, then five."}, {"input": "ninety-five", "feedback": "You understood the number. For this task, type the digits 95."}]

**Feedback Success:** Right. Ninety-five is 95.

**Feedback No Match:** Listen again. The ticket number is 95.

**Note:** Digit strings, not numeric value coercion. Explicitly test both Arabic-Indic numeral sets and digits-only matching. No leading zero in this cardinal task. If the live matcher converts number words to digits, do not claim digit transcription; fallback to existing choice (95, 59, 90). Keep the recording hidden until response.



### 16 · Check your ticket — `choice`

**Prompt:** Alex has the wrong number. What can you say?

**Arabic support:** أليكس لديه رقم خاطئ. ماذا يمكنك أن تقول؟

**Ticket:** 47

**Stimulus:** Your ticket: 47
Alex: Number seventy-four?

Options:

- Yes, that's right. — incorrect; Alex said 74. Your ticket says 47.

- No, forty-seven. — correct; Right. You corrected the ticket number.

- No, seventy-four. — incorrect; Your ticket is 47, not 74.

**Note:** The printed ticket stays visible. The question is reading-based; no concealed information. Use a compact visible label and speaker line, not a new role card contract.



### 17 · Tell Alex your number — `open_response`

**Prompt:** Correct Alex. Say the ticket number in English, or type it in English words.

**Arabic support:** صحّح الرقم لأليكس. انطق رقم التذكرة بالإنجليزية أو اكتبه بالحروف الإنجليزية.

**Ticket:** 68

**Situation:** Your ticket: 68
Alex: Number eighty-six?

**Checklist:** ["I gave the number on my ticket.", "I said or wrote the tens first, then the last number."]

**Checklist Ar:** ["ذكرت الرقم الموجود على تذكرتي.", "نطقت أو كتبت العشرات أولًا ثم الآحاد."]

**Model:** No, sixty-eight.

**Feedback Done:** Compare your answer with the example. Try again if you need to.

**Feedback Done Ar:** قارن إجابتك بالمثال. حاول مرة أخرى عند الحاجة.

**Note:** Model and model audio hidden until requested. Ungraded; the 68 cue stays visible while answering, support on/off. Natural number alone or No, sixty-eight are both fine. ASR digit transcription is not proof of pronunciation; typing digits alone is not English word production. Do not score. Verify existing open_response keeps situation and cue visible; fallback to text-only base situation. No AI.



### 18 · You checked a number — `recap`

**Prompt:** You practised forming, hearing and checking larger numbers.

**Arabic support:** تدرّبت على تكوين الأعداد الأكبر وسماعها والتأكد منها.

**Items:** ["Form numbers up to 100.", "Hear the difference between -teen and -ty.", "Correct a ticket number."]

**Next:** Next: Talking About Your Age.



## Implementation boundaries

18 provisional screens. No new screen type or new field requested. Notice pair layout and numeric labels are inspiration; use existing notice examples with labels and audio, no oversized cards. The supported audio choice uses one recording per question, not a shared-audio dialogue group. The two calls are short; replay is allowed. Feedback and transcripts appear only after response. If number audio fails, do not claim successful listening.

S13 and S15 are separate writing outcomes: English word formation vs numeral transcription. Verify actual normalization and near misses against the matcher before final JSON. Do not claim strict spelling, punctuation, or pronunciation if the matcher does not distinguish them. S17 is intentionally ungraded, uses an existing open_response, and has no detector. If no valid editable or visible cue can be implemented, stop and report. No permanent learner writing records. No changes to earlier lessons.

## Visual policy

SVGs are optional visual inspiration; Claude has full freedom over layout and design-system choices. Not interactive and not runtime assets. Numeric ticket artwork is illustrative; no countable object artwork necessary. Text, audio labels and context must stay accessible. All 18 screen concepts plus one final review state are included.
