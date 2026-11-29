#!/usr/bin/env python3
"""Stage 7B.3 batch 1: authors A1-C01-L02 (revised, ids kept) and A1-C01-L05 (new) from ChatGPT's
Chapter 1 Lesson Briefs v1.0
(00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/03-chapter-01-briefs/A1-C01-L02-BRIEF.md and A1-C01-L05-BRIEF.md).

    python3 -I author_batch1.py <out dir>

Writes the two lesson files and the answer tests into <out dir>. Import them with
`node tools/import_lesson.mjs <out dir>/A1-C01-L02.json <out dir>/A1-C01-L05.json`.

Provenance only: after import, the live lesson files in levels/a1/02-pilots/ch01-meeting-someone-new/data/
are the source of truth. Don't rerun this over later edits.
"""
import json
import sys
from pathlib import Path

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)


def say(text, speaker):
    return {"text": text, "audio": {"text": text, "speaker": speaker}}


def line(speaker, text, highlight=None):
    d = {"speaker": speaker, "text": text, "audio": {"text": text, "speaker": speaker}}
    if highlight:
        d["highlight"] = highlight
    return d


def base(sid, type_, cta="Continue", activity=None, support=None):
    return {"id": sid, "type": type_, "activity_type": activity, "support_level": support,
            "scored": False, "critical": False, "cta": cta}


def ar(**fields):
    return {"localizations": {"ar": fields}}


def nm(pattern, feedback):
    return {"pattern": pattern, "feedback": feedback}


def opt(text, correct, feedback):
    return {"text": text, "correct": correct, "feedback": feedback}


def card(sid, label, target, speaker, meaning, example=None, note=None, image=None, group=None,
         target_highlight=None, example_highlight=None, loc=None):
    s = base(sid, "language_card")
    s["label"] = label
    s["target"] = say(target, speaker if speaker else "narrator")
    if target_highlight:
        s["target"]["highlight"] = target_highlight
    s["meaning"] = meaning
    if example:
        s["example"] = say(*example)
        if example_highlight:
            s["example"]["highlight"] = example_highlight
    s["note"] = note
    s["image"] = image
    if group:
        s["group"] = group
    if loc:
        s.update(ar(**loc))
    return s


def speaking(sid, title, prompt, accepted, near, no_match, success, partner=None, situation=None,
             cue=None, role=None, group=None, support_level="S1", loc=None, note=None):
    s = base(sid, "speaking", activity="AT-28", support=support_level)
    s.update({"title": title, "situation": situation,
              "partner": {"audio": {"text": partner[0], "speaker": partner[1]}} if partner else None,
              "prompt": prompt, "support": None, "secondary_text": None,
              "feedback_success": success, "allow_retry": True, "text_fallback": True,
              "accepted": accepted, "near_misses": near, "feedback_no_match": no_match})
    if note:
        s["authoring_note"] = note
    if group:
        s["group"] = group
    if loc:
        s.update(ar(**loc))
    if cue:
        s["cue"] = {"text": cue, "lang": "ar"}
    if role:
        s["role"] = {"facts": [{"label": k, "value": v} for k, v in role]}
    return s


# Patterns shared by both lessons.
NAME_FORMS = "(I'm|I am|My name is|My name's)"
WELL = "[(I'm|I am)] (fine|good|OK|okay)"
THANKS = "[(thanks|thank you)]"

# ---------------------------------------------------------------------------------------------
# A1-C01-L02 · Asking Someone’s Name (ids S01–S11 kept, S12–S15 new; S05 now before S04)
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L02"
l02_screens = []

s = base(f"{L}-S01", "lesson_opening", cta="Start")
s.update({"eyebrow": "Chapter 1 · Lesson 2", "title": "Asking Someone’s Name",
          "subtitle": "Ask someone’s name and introduce yourself.",
          "image": {"id": "a1-c01-l02-s01-hero", "aspect": "3:2",
                    "brief": "Alex and Mia arrive at the community room door at the same moment and turn towards each other with friendly, slightly unsure smiles. No text in the image.",
                    "characters": ["alex", "mia"]},
          "features": ["Ask a name", "Reply when you meet", "Practise a first meeting"]})
s.update(ar(subtitle="اسأل شخصًا عن اسمه وعرّف بنفسك."))
l02_screens.append(s)

s = base(f"{L}-S02", "choice", activity="AT-37", support="S0")
s.update({"prompt": "Listen to Maya. Choose a greeting to say back.",
          "stimulus": {"audio": {"text": "Hello.", "speaker": "maya"}},
          "options": [opt("Hi.", True, "Yes. Maya said hello, and Hi is a friendly greeting back."),
                      opt("I'm Leo.", False, "I’m Leo gives a name. First say hello back: Hi."),
                      opt("My name is Leo.", False, "This gives a name. First say hello back: Hi.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع إلى مايا واختر تحية للرد عليها."))
l02_screens.append(s)

s = base(f"{L}-S03", "dialogue")
s.update({"title": "Alex meets Mia", "instruction": "Listen. How does Alex ask Mia’s name?",
          "lines": [line("alex", "Hello. I'm Alex. What's your name?", ["What's your name?"]),
                    line("mia", "My name is Mia."),
                    line("alex", "Nice to meet you.", ["Nice to meet you."]),
                    line("mia", "Nice to meet you, too.", ["Nice to meet you, too."])]})
s.update(ar(title="أليكس يتعرّف على ميا"))
l02_screens.append(s)

l02_screens.append(card(
    f"{L}-S05", "New question", "What's your name?", "alex", "ما اسمك؟",
    example=("I'm Alex. What's your name?", "alex"), example_highlight=["What's your name?"],
    note="Ask this when you want to know someone’s name.",
    image={"id": "a1-c01-l02-s05-ask-name", "aspect": "1:1",
           "brief": "Alex turns to Mia with an open, friendly gesture, as if asking her a question. No text or symbols in the image.",
           "characters": ["alex", "mia"]},
    loc={"note": "اسأل هذا السؤال عندما تريد أن تعرف اسم شخص."}))

s = base(f"{L}-S12", "notice", activity="AT-11", support="S1")
s.update({"title": "Full and short forms",
          "explanation": "**What’s** is the short form of **What is**. **name’s** is the short form of **name is**. They mean the same.",
          "examples": [
              {**say("What is your name?", "alex"), "highlight": ["What is"], "label": "Question: full form"},
              {**say("What's your name?", "alex"), "highlight": ["What's"], "label": "Question: short form"},
              {**say("My name is Mia.", "mia"), "highlight": ["name is"], "label": "Answer: full form"},
              {**say("My name's Mia.", "mia"), "highlight": ["name's"], "label": "Answer: short form"}],
          "image": None})
s.update(ar(explanation="What’s هي الصيغة المختصرة من What is، و name’s هي الصيغة المختصرة من name is. والمعنى واحد."))
l02_screens.append(s)

s = base(f"{L}-S04", "choice", activity="AT-21", support="S0")
s.update({"prompt": "Which one asks for a name?", "stimulus": None,
          "options": [opt("What's your name?", True, "Yes. What’s your name? asks for a name."),
                      opt("I'm Mia.", False, "This gives a name. Look for the question."),
                      opt("Hello.", False, "This is a greeting. Look for the question.")],
          "transcript_after": False, "max_replays": None})
s.update(ar(prompt="أيّها يسأل عن الاسم؟"))
l02_screens.append(s)

s = base(f"{L}-S06", "pronunciation", activity="AT-26", support="S1")
s.update({"title": "Listen and repeat", "instruction": "Listen. Then say the question.",
          "model": say("What's your name?", "alex"),
          "focus": {"kind": "sentence_stress", "marked_text": "What's your **name**?"},
          "tip": "Make name a little stronger. Say What’s your quickly and lightly.",
          "record": True, "feedback_clear": "Good. Play the model again and compare.",
          "accepted": ["(What's|What is) your name?"],
          "near_misses": [nm("(What's|What is) name?", "Add your: What’s your name?"),
                          nm("Your name?", "Say the whole question: What’s your name?")],
          "feedback_no_match": "Say: **What's your name?**",
          "authoring_note": "Rehearsal with a model. The app checks the words only; no claim about stress or sound."})
l02_screens.append(s)

l02_screens.append(card(
    f"{L}-S08", "New phrase", "Nice to meet you.", "mia", "تشرفت بمعرفتك.",
    example=("Hi, Leo. Nice to meet you.", "mia"), example_highlight=["Nice to meet you."],
    note="Say this when you meet someone for the first time.",
    image={"id": "a1-c01-l02-s08-nice-to-meet-you", "aspect": "1:1",
           "brief": "Mia and Leo smile at each other at their first meeting in the community room, relaxed and friendly. No text in the image.",
           "characters": ["mia", "leo"]},
    loc={"note": "قلها عندما تقابل شخصًا لأول مرة."}))

l02_screens.append(card(
    f"{L}-S13", "The reply", "Nice to meet you, too.", "leo", "وأنا أيضًا تشرفت بمعرفتك.",
    example=("You too.", "leo"),
    note="Say this after someone says Nice to meet you. The short reply You too. means the same.",
    loc={"note": "قلها بعد أن يقول لك أحدهم Nice to meet you. والرد القصير You too. له المعنى نفسه."}))

s = base(f"{L}-S07", "choice", activity="AT-13", support="S0")
s.update({"prompt": "Listen to Leo. Choose the best reply.",
          "stimulus": {"audio": {"text": "What's your name?", "speaker": "leo"}},
          "options": [opt("I'm Alex.", True, "Yes. Leo asked your name, and you gave it."),
                      opt("Hello.", False, "Hello is a greeting, but Leo asked your name. Give it: I’m Alex."),
                      opt("Nice to meet you.", False, "You say this when you meet someone. First answer Leo’s question: I’m Alex.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع إلى ليو واختر أفضل رد."))
l02_screens.append(s)

s = base(f"{L}-S09", "choice", activity="AT-14", support="S1")
s.update({"prompt": "You are Alex. What do you say to Mia?",
          "context_lines": ["Alex: Hello. I'm Alex.", "Mia: Hi. My name's Mia. Nice to meet you."],
          "options": [opt("Nice to meet you, too.", True, "Yes. Mia said Nice to meet you, so you reply: Nice to meet you, too."),
                      opt("What's your name?", False, "Mia already said her name. Reply to her: Nice to meet you, too."),
                      opt("My name is Alex.", False, "Mia knows your name. Reply to her: Nice to meet you, too.")],
          "transcript_after": False, "max_replays": None})
s.update(ar(prompt="أنت أليكس. ماذا تقول لميا؟"))
l02_screens.append(s)

l02_screens.append(speaking(
    f"{L}-S14", "Meet Alex", "Give your name and say that you’re happy to meet Alex.",
    accepted=[f"[(Hi|Hello)] [Alex] {NAME_FORMS} Maya. Nice to meet you [Alex].",
              f"[(Hi|Hello)] [Alex] Nice to meet you [Alex]. {NAME_FORMS} Maya."],
    near=[nm(f"[(Hi|Hello)] [Alex] {NAME_FORMS} Maya.", "Good, that’s your name. Now say you’re happy to meet Alex."),
          nm(f"[(Hi|Hello)] [Alex] {NAME_FORMS} Maya. Nice to meet you too [Alex].", "Alex hasn’t said Nice to meet you yet, so leave out too: Nice to meet you."),
          nm("[(Hi|Hello)] [Alex] Nice to meet you [Alex].", "Good. Now give your name too: I’m Maya."),
          nm("Maya.", "Yes, Maya. Say it in a sentence, then say you’re happy to meet Alex."),
          nm(f"[(Hi|Hello)] [Alex] {NAME_FORMS} {{name}}. [Nice to meet you [Alex]].", "Check your role card: your name is Maya."),
          nm("(What's|What is) your name?", "Alex asked you. Give your name first.")],
    no_match="Say: **I'm Maya. Nice to meet you.**",
    success="Good. You gave your name and said you’re happy to meet Alex.",
    partner=("Hi. I'm Alex. What's your name?", "alex"), situation="Role-play: Alex meets you.",
    role=[("Name", "Maya")], support_level="S1",
    loc={"prompt": "اذكر اسمك وقل إنك سعيد بلقاء أليكس.", "situation": "تمثيل أدوار: أليكس يقابلك."},
    note="Owner review 28 Nov: the learner opens with Nice to meet you here (S11 practises the reply). Both moves are required; a name alone gets encouraging incomplete-task feedback."))

l02_screens.append(speaking(
    f"{L}-S10", "Ask the name", "Ask Leo’s name.",
    accepted=["(What's|What is) your name?", "(Hi|Hello) [Leo]. (What's|What is) your name?"],
    near=[nm("[(Hi|Hello)] (What's|What is) name?", "Almost. Add your: What’s your name?"),
          nm("[(Hi|Hello)] Your name?", "People say this, but practise the whole question. Start with What’s …"),
          nm("(Hi|Hello) [Leo].", "Good greeting. Now ask his name. Start with What’s …"),
          nm(f"{NAME_FORMS} {{name}}.", "That gives your name. Ask Leo for his. Start with What’s …")],
    no_match="Ask: **What's your name?**", success="Good. You asked Leo’s name.",
    partner=("Hi.", "leo"), situation="You meet Leo.", support_level="S1",
    loc={"prompt": "اسأل ليو عن اسمه.", "situation": "تقابل ليو."},
    note="Scripted rehearsal, not an information-gap task: Leo’s name is shown. No keyword support: the first near-miss feedback gives a cue (What’s …) before the full model in feedback_no_match."))

s = base(f"{L}-S11", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "Meet Maya",
          "situation": "Role-play: you are Leo. You meet Maya for the first time.",
          "goal": "Ask Maya’s name, give your name and reply to her.",
          "phrase_bank": [],
          "turns": [
              {"speaker": "maya", "text": "Hi.", "audio": {"text": "Hi.", "speaker": "maya"}},
              {"learner": {"move": "ask her name", "required": True,
                           "accepted": ["(What's|What is) your name?", "(Hi|Hello). (What's|What is) your name?"],
                           "near_misses": [nm("(Hi|Hello).", "Good greeting. Now ask her name. Start with What’s …"),
                                           nm("[(Hi|Hello)] (What's|What is) name?", "Almost. Add your: What’s your name?"),
                                           nm("[(Hi|Hello)] Your name?", "Practise the whole question. Start with What’s …")],
                           "branches": [], "feedback_no_match": "Ask: **What's your name?**"}},
              {"speaker": "maya", "text": "I'm Maya. What's your name?", "audio": {"text": "I'm Maya. What's your name?", "speaker": "maya"}},
              {"learner": {"move": "give your name", "required": True,
                           "accepted": [f"{NAME_FORMS} Leo.", f"(Hi|Hello) [Maya]. {NAME_FORMS} Leo."],
                           "near_misses": [nm("Leo.", "Yes, Leo. Now say it in a sentence: I’m Leo."),
                                           nm(f"{NAME_FORMS} {{name}}.", "Check your role card: your name is Leo."),
                                           nm("(What's|What is) your name?", "Maya asked you. Give your name: I’m Leo.")],
                           "branches": [], "feedback_no_match": "Say: **I'm Leo.**"}},
              {"speaker": "maya", "text": "Nice to meet you.", "audio": {"text": "Nice to meet you.", "speaker": "maya"}},
              {"learner": {"move": "reply to Nice to meet you", "required": True,
                           "accepted": ["Nice to meet you [too] [Maya].", "You too [Maya]."],
                           "near_misses": [nm("(What's|What is) your name?", "Maya already told you her name. Reply to her: Nice to meet you, too."),
                                           nm(f"{NAME_FORMS} Leo.", "Maya knows your name now. Reply to her: Nice to meet you, too."),
                                           nm("Too.", "Say the whole reply: Nice to meet you, too.")],
                           "branches": [], "feedback_no_match": "Reply: **Nice to meet you, too.**"}}],
          "feedback_success": "You practised asking Maya’s name, giving your name and replying to her.",
          "allow_retry": True, "text_fallback": True,
          "role": {"facts": [{"label": "Name", "value": "Leo"}]},
          "authoring_note": "Scripted rehearsal, not an information-gap task (Maya’s name is in the situation). Three required moves, no phrase bank; the reply accepts Nice to meet you, too / Nice to meet you / You too. Ends on the learner's reply. The success message says what was practised, because the player also shows it after a skipped line."})
s.update(ar(situation="تمثيل أدوار: أنت ليو، وتقابل مايا لأول مرة.", goal="اسأل مايا عن اسمها، واذكر اسمك، ثم رُدّ عليها."))
l02_screens.append(s)

s = base(f"{L}-S15", "recap", cta="Finish lesson")
s.update({"title": "Today you learned",
          "items": ["What's your name? = What is your name?", "I'm Leo. · My name's Leo.", "Nice to meet you.",
                    "Nice to meet you, too. · You too."]})
l02_screens.append(s)

l02 = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 2, "kind": "lesson",
    "title": "Asking Someone’s Name",
    "learner_promise": "Ask someone’s name and introduce yourself.",
    "micro_objective": "Ask What’s your name?, give an assigned name with one natural form, and exchange Nice to meet you / Nice to meet you, too.",
    "estimated_minutes": 12, "support_range": ["S0", "S1"],
    "target_language": {"core": ["What's your name?", "Nice to meet you.", "Nice to meet you, too."],
                        "exposure": [],
                        "supporting": ["What is your name?", "You too."]},
    "recycled_language": ["A1-C01-L01: Hi. / Hello.", "A1-C01-L01: I'm [name]. / I am [name].",
                          "A1-C01-L01: My name is [name]. / My name's [name]. (developed in S12)"],
    "completion": {"title": "Nice work!", "ability": "You practised asking someone’s name and replying when you meet.",
                   "recap": ["What's your name?", "I'm Leo. · My name's Leo.", "Nice to meet you.", "Nice to meet you, too."],
                   "next_preview": "Next: ask how someone is.", "cta": "Continue to Lesson 3"},
    "screens": l02_screens,
}

# ---------------------------------------------------------------------------------------------
# A1-C01-L05 · Asking How Someone Is (all ids new, from the brief)
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L05"
l05_screens = []
TIMES = {"id": "time-words", "title": "Times of day", "mode": "set"}
GREETS = {"id": "time-greetings", "title": "Greetings for the day", "mode": "set"}
RECALL = {"id": "greeting-recall", "title": "Say the greeting", "mode": "sequence"}
REPLIES = {"id": "wellbeing-replies", "title": "Other ways to answer", "mode": "set"}

s = base(f"{L}-S01", "lesson_opening", cta="Start")
s.update({"eyebrow": "Chapter 1 · Lesson 3", "title": "Asking How Someone Is",
          "subtitle": "Choose a greeting and ask how someone is.",
          "image": {"id": "a1-c01-l05-s01-hero", "aspect": "3:2",
                    "brief": "The community centre entrance at three moments of one day in three side-by-side panels: morning light with Maya and Leo, afternoon sun with Alex and Mia, evening lamps with Leo and Alex. Everyone greets warmly. No text in the image.",
                    "characters": ["maya", "leo", "alex", "mia"]},
          "features": ["Greet at different times", "Ask How are you?", "Answer and ask back"]})
s.update(ar(subtitle="اختر التحية المناسبة واسأل شخصًا عن حاله."))
l05_screens.append(s)

s = base(f"{L}-S02", "situation")
s.update({"title": "One day at the centre",
          "context": "People greet each other in the morning, in the afternoon and in the evening.",
          "image": {"id": "a1-c01-l05-s02-one-day", "aspect": "3:2",
                    "brief": "Three small scenes at the community centre: a sunny morning doorway, a bright afternoon hall, an evening room with lamps on; people greet each other in each. No clocks, no text in the image.",
                    "characters": ["maya", "leo", "alex", "mia"]},
          "lines": [line("maya", "Good morning, Leo."), line("leo", "Good morning, Maya."),
                    line("alex", "Good afternoon, Mia."), line("mia", "Good afternoon."),
                    line("leo", "Good evening, Alex."), line("alex", "Good evening.")]})
s.update(ar(context="يحيّي الناس بعضهم في الصباح، وبعد الظهر، وفي المساء."))
l05_screens.append(s)

for sid, word, meaning, greet, spk in [("S03", "morning", "صباح", "Good morning.", "maya"),
                                       ("S04", "afternoon", "بعد الظهر", "Good afternoon.", "leo"),
                                       ("S05", "evening", "مساء", "Good evening.", "alex")]:
    l05_screens.append(card(f"{L}-{sid}", "New word", word, "narrator", meaning,
                            example=(greet, spk), example_highlight=[word], group=TIMES))

GREET_NOTE = "Use the greeting for the time of day. Hi and Hello are fine at any time."
GREET_NOTE_AR = "استخدم التحية المناسبة لوقت اليوم. و Hi و Hello مناسبتان في أي وقت."
for sid, greet, meaning, spk, ex in [("S23", "Good morning.", "صباح الخير", "maya", "Good morning, Mia."),
                                     ("S24", "Good afternoon.", "مرحبًا (تحية بعد الظهر)", "leo", "Good afternoon, Alex."),
                                     ("S25", "Good evening.", "مساء الخير", "alex", "Good evening, Maya.")]:
    l05_screens.append(card(f"{L}-{sid}", "New greeting", greet, spk, meaning, example=(ex, spk),
                            note=GREET_NOTE, group=GREETS, target_highlight=["Good"],
                            loc={"note": GREET_NOTE_AR}))

s = base(f"{L}-S06", "matching", support="S1")
s.update({"title": "Match the times",
          "prompt": "Match each word to its Arabic meaning. Tap a word to hear it.",
          "left": [{"id": w, "text": w, "audio": {"text": w, "speaker": "narrator"}} for w in ["morning", "afternoon", "evening"]],
          "right": [{"id": "morning-ar", "text": "صباح", "lang": "ar"},
                    {"id": "afternoon-ar", "text": "بعد الظهر", "lang": "ar"},
                    {"id": "evening-ar", "text": "مساء", "lang": "ar"}],
          "pairs": [["morning", "morning-ar"], ["afternoon", "afternoon-ar"], ["evening", "evening-ar"]],
          "feedback_success": "All right: morning = صباح, afternoon = بعد الظهر, evening = مساء.",
          "feedback_retry": "Some pairs aren’t right yet. Tap a word to hear it, then try those again.",
          "authoring_note": "Recognition after the two sets; the spoken recall S07–S09 follows. Meanings are taught in S03–S05."})
s.update(ar(prompt="طابِق كل كلمة مع معناها بالعربية. اضغط على الكلمة لتسمعها."))
l05_screens.append(s)

RECALL_NOTE = "Speech-first recall of the greeting from an Arabic time-of-day cue; typed fallback is written recall. No acoustic claim."
l05_screens.append(speaking(
    f"{L}-S07", "Say the greeting", "Say the greeting for this time of day.",
    accepted=["Good morning [{name}]."],
    near=[nm("(Hello|Hi) [{name}].", "Hello is fine at any time. Here, practise the greeting for صباح: Good morning."),
          nm("Good (afternoon|evening).", "That’s for later in the day. صباح is morning: Good morning."),
          nm("Morning.", "People say this too. Practise the whole greeting: Good morning."),
          nm("صباح [الخير]", "Say it in English.")],
    no_match="Say: **Good morning.**", success="Yes: Good morning.", cue="صباح", group=RECALL,
    support_level="S0", loc={"prompt": "قل التحية المناسبة لهذا الوقت من اليوم."}, note=RECALL_NOTE))
l05_screens.append(speaking(
    f"{L}-S08", "Say the greeting", "Say the greeting for this time of day.",
    accepted=["Good afternoon [{name}]."],
    near=[nm("Good evening.", "Evening comes later. بعد الظهر is afternoon: Good afternoon."),
          nm("Good morning.", "Morning is earlier. بعد الظهر is afternoon: Good afternoon."),
          nm("(Hello|Hi) [{name}].", "Hello is fine at any time. Here, practise the greeting for بعد الظهر: Good afternoon."),
          nm("Afternoon.", "Add Good: Good afternoon."),
          nm("بعد الظهر", "Say it in English.")],
    no_match="Say: **Good afternoon.**", success="Yes: Good afternoon.", cue="بعد الظهر", group=RECALL,
    support_level="S0", loc={"prompt": "قل التحية المناسبة لهذا الوقت من اليوم."}, note=RECALL_NOTE))
l05_screens.append(speaking(
    f"{L}-S09", "Say the greeting", "Say the greeting for this time of day.",
    accepted=["Good evening [{name}]."],
    near=[nm("مساء [الخير]", "Say it in English."),
          nm("Good (morning|afternoon).", "That’s earlier in the day. مساء is evening: Good evening."),
          nm("(Hello|Hi) [{name}].", "Hello is fine at any time. Here, practise the greeting for مساء: Good evening."),
          nm("Evening.", "Add Good: Good evening.")],
    no_match="Say: **Good evening.**", success="Yes: Good evening.", cue="مساء", group=RECALL,
    support_level="S0", loc={"prompt": "قل التحية المناسبة لهذا الوقت من اليوم."}, note=RECALL_NOTE))

s = base(f"{L}-S10", "situation")
s.update({"title": "How are you?", "context": "Alex and Mia meet in the morning.",
          "image": {"id": "a1-c01-l05-s10-how-are-you", "aspect": "3:2",
                    "brief": "Alex and Mia meet in the community centre hall on a bright morning; Alex looks interested, Mia smiles as she answers. No text in the image.",
                    "characters": ["alex", "mia"]},
          "lines": [line("alex", "Good morning. How are you?", ["How are you?"]),
                    line("mia", "I'm fine, thanks. And you?", ["I'm fine, thanks.", "And you?"]),
                    line("alex", "I'm good, thanks.")]})
s.update(ar(context="يلتقي أليكس وميا في الصباح ويسأل كل منهما عن حال الآخر."))
l05_screens.append(s)

l05_screens.append(card(f"{L}-S12", "New question", "How are you?", "alex", "كيف حالك؟",
                        example=("Good morning, Leo. How are you today?", "maya"), example_highlight=["How are you"],
                        note="How are you today? means the same.",
                        loc={"note": "How are you today? لها المعنى نفسه."}))
l05_screens.append(card(f"{L}-S11", "New answer", "I'm fine, thanks.", "mia", "أنا بخير، شكرًا.",
                        target_highlight=["fine", "thanks"],
                        example=("I'm fine, thank you.", "leo"), example_highlight=["thank you"],
                        note="Say this when someone asks How are you?",
                        loc={"note": "قلها عندما يسألك أحدهم How are you?"}))
l05_screens.append(card(f"{L}-S28", "New word", "Thanks.", "narrator", "شكرًا",
                        example=("Thank you.", "maya"),
                        note="Thanks. and Thank you. mean the same. For a big thank you, say Thank you very much.",
                        loc={"note": "Thanks و Thank you بالمعنى نفسه. وللشكر الكبير قل Thank you very much."}))

REPLY_NOTE = "All three answer How are you? In I’m good, good means fine."
REPLY_NOTE_AR = "كلها ردود على How are you? وفي I’m good تعني good: بخير."
for sid, target, meaning, spk, ex, hl in [("S20", "I'm good.", "أنا بخير", "leo", "I'm good, thanks.", ["good"]),
                                          ("S21", "I'm OK.", "أنا بخير / لا بأس", "alex", "I'm OK, thanks.", ["OK"]),
                                          ("S22", "Not bad.", "لا بأس", "mia", "Not bad, thanks.", None)]:
    l05_screens.append(card(f"{L}-{sid}", "Another answer", target, spk, meaning, example=(ex, spk),
                            note=REPLY_NOTE, group=REPLIES, target_highlight=hl, loc={"note": REPLY_NOTE_AR}))

l05_screens.append(card(f"{L}-S13", "Ask back", "And you?", "mia", "وأنت؟",
                        example=("I'm fine, thanks. And you?", "mia"), example_highlight=["And you?"],
                        note="Answer first, then ask And you? to ask the same question back.",
                        loc={"note": "أجب أولًا، ثم اسأل And you? لتردّ السؤال نفسه."}))

s = base(f"{L}-S14", "phrase_set")
s.update({"title": "Answer How are you?",
          "phrases": [say("I'm fine, thanks.", "mia"), say("I'm good.", "leo"), say("I'm OK.", "alex"), say("Not bad.", "maya"), say("I'm fine, too.", "leo")],
          "note": "Start with I’m fine, thanks. After I’m fine, thanks. And you?, you can say I’m fine, too.",
          "image": None, "lead_first": True})
s.update(ar(note="ابدأ بـ I’m fine, thanks. وبعد I’m fine, thanks. And you? يمكنك أن تقول I’m fine, too."))
l05_screens.append(s)

l05_screens.append(speaking(
    f"{L}-S26", "Answer Leo", "Answer Leo. Say how you are.",
    accepted=[f"{WELL} {THANKS}.", f"{WELL} {THANKS}. And you?", f"Not bad {THANKS}."],
    near=[nm(f"{NAME_FORMS} {{name}}.", "Leo asked how you are, not your name. Try: I’m fine, thanks."),
          nm("How are you?", "Leo asked you. Answer first: I’m fine, thanks."),
          nm("(Thanks|Thank you).", "Good. Now say how you are: I’m fine, thanks.")],
    no_match="Say: **I'm fine, thanks.**", success="Good. You told Leo how you are.",
    partner=("How are you?", "leo"), situation="Leo asks how you are.", support_level="S1",
    loc={"prompt": "أجب ليو. قل كيف حالك.", "situation": "يسألك ليو عن حالك."},
    note="Contextual retrieval of the wellbeing senses (good, fine, OK). Short natural answers (Fine, thanks.) are accepted; the models teach I’m fine, thanks."))

l05_screens.append(speaking(
    f"{L}-S27", "Remember the word", "Say it in English.",
    accepted=["(Thanks|Thank you) [very much]."],
    near=[nm("(شكرًا|شكرا)", "Say it in English."),
          nm("Thank.", "Add you: Thank you. Or say Thanks.")],
    no_match="It’s Thanks or Thank you. Try saying it.", success="Yes. Thanks and Thank you both work.",
    cue="شكرًا", support_level="S0", loc={"prompt": "قلها بالإنجليزية."},
    note="Speech-first recall from the required Arabic meaning taught in S28. No acoustic claim."))

s = base(f"{L}-S15", "choice", activity="AT-16", support="S0")
s.update({"prompt": "Listen to Alex. Choose a reply.",
          "stimulus": {"audio": {"text": "How are you?", "speaker": "alex"}},
          "options": [opt("I'm OK.", True, "Yes. Alex asked how you are, and I’m OK. answers that."),
                      opt("My name is Mia.", False, "This gives a name. Alex asked how you are: I’m OK."),
                      opt("Nice to meet you.", False, "You say this when you meet someone new. Alex asked how you are: I’m OK.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع إلى أليكس واختر ردًّا."))
l05_screens.append(s)

s = base(f"{L}-S16", "pronunciation", activity="AT-26", support="S1")
s.update({"title": "Listen and repeat", "instruction": "Listen. Then say the greeting.",
          "model": say("Good morning.", "maya"),
          "focus": {"kind": "word_stress", "marked_text": "Good **mor**ning."},
          "tip": "In morning, the first part is strong: mor-ning. Say it in a friendly way.",
          "record": True, "feedback_clear": "Good. Play the model again and compare.",
          "accepted": ["Good morning."],
          "near_misses": [nm("Morning.", "Add Good: Good morning."), nm("Good.", "Add morning: Good morning.")],
          "feedback_no_match": "Say: **Good morning.**",
          "authoring_note": "Rehearsal with a model. Word stress on the first syllable of morning; the app checks words only. Review the voice’s stress before audio sign-off."})
l05_screens.append(s)

l05_screens.append(speaking(
    f"{L}-S17", "Answer and ask back", "Answer Mia. Then ask her the same question.",
    accepted=[f"{WELL} {THANKS}. (And you|How are you)?", f"Not bad {THANKS}. (And you|How are you)?"],
    near=[nm(f"{WELL} {THANKS}.", "Good answer. Now ask Mia: And you?"),
          nm(f"Not bad {THANKS}.", "Good answer. Now ask Mia: And you?"),
          nm("(And you|How are you)?", "First answer Mia, then ask: I’m fine, thanks. And you?"),
          nm("(I'm|I am) {name}.", "Mia asked how you are. Try: I’m fine, thanks. And you?")],
    no_match="Say: **I'm fine, thanks. And you?**", success="Good. You answered Mia and asked her back.",
    partner=("How are you?", "mia"), situation="Mia asks how you are.", support_level="S1",
    loc={"prompt": "أجب ميا، ثم اسألها السؤال نفسه.", "situation": "تسألك ميا عن حالك."}))

s = base(f"{L}-S18", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "Meet Alex",
          "situation": "Role-play: you meet Alex at the community centre.",
          "goal": "Greet Alex for the time on your card and ask how he is. Then answer his question.",
          "phrase_bank": [],
          "turns": [
              {"speaker": "alex", "text": "Hello.", "audio": {"text": "Hello.", "speaker": "alex"}},
              {"learner": {"move": "greet for the time and ask how he is", "required": True,
                           "accepted": ["Good morning [Alex]. How are you [today]?"],
                           "near_misses": [nm("Good morning [Alex].", "Good greeting. Now ask how he is."),
                                           nm("(Hello|Hi) [Alex]. How are you [today]?", "Hello is fine any time. Your card says صباح: Good morning. How are you?"),
                                           nm("Good (afternoon|evening) [Alex]. How are you [today]?", "Check your card: صباح is morning. Good morning. How are you?"),
                                           nm("How are you [today]?", "Good question. Greet him first: Good morning. How are you?")],
                           "branches": [], "feedback_no_match": "Say: **Good morning. How are you?**"}},
              {"speaker": "alex", "text": "I'm fine, thanks. And you?", "audio": {"text": "I'm fine, thanks. And you?", "speaker": "alex"}},
              {"learner": {"move": "answer how you are", "required": True,
                           "accepted": [f"{WELL} [too] {THANKS}.", f"Not bad {THANKS}."],
                           "near_misses": [nm("(Thanks|Thank you).", "Now say how you are: I’m good, thanks."),
                                           nm("(And you|How are you)?", "Alex asked you. Answer first: I’m good, thanks.")],
                           "branches": [], "feedback_no_match": "Say: **I'm good, thanks.**"}}],
          "feedback_success": "You practised greeting Alex for the morning, asking how he is and answering him.",
          "allow_retry": True, "text_fallback": True,
          "role": {"facts": [{"label": "Time", "value": "صباح"}]},
          "authoring_note": "Required Arabic time cue on the role card (always shown). Ends on the learner's answer: no closing line, so no untaught acknowledgement (brief: Good! only if glossed)."})
s.update(ar(situation="تمثيل أدوار: تقابل أليكس في المركز المجتمعي.", goal="حيِّ أليكس بالتحية المناسبة للوقت المكتوب في بطاقتك واسأله عن حاله، ثم أجب عن سؤاله."))
l05_screens.append(s)

s = base(f"{L}-S19", "recap", cta="Finish lesson")
s.update({"title": "Today you learned",
          "items": ["Good morning. · Good afternoon. · Good evening.", "How are you?", "I'm fine, thanks. And you?",
                    "I'm good. · I'm OK. · Not bad.", "Thanks. = Thank you."]})
l05_screens.append(s)

# Owner review 28 Nov: pronunciation S16 moves into the first cycle (after matching, before recall);
# recall order differs from the presentation order (evening, morning, afternoon); S27 follows S28.
L05_ORDER = ["S01", "S02", "S03", "S04", "S05", "S23", "S24", "S25", "S06", "S16", "S09", "S07", "S08",
             "S10", "S12", "S11", "S28", "S27", "S20", "S21", "S22", "S13", "S14", "S26", "S15", "S17", "S18", "S19"]
by_id = {x["id"].rsplit("-", 1)[1]: x for x in l05_screens}
assert sorted(by_id) == sorted(L05_ORDER)
l05_screens = [by_id[k] for k in L05_ORDER]

l05 = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 3, "kind": "lesson",
    "title": "Asking How Someone Is",
    "learner_promise": "Choose a greeting and ask how someone is.",
    "micro_objective": "Greet with Good morning / afternoon / evening, ask How are you?, answer with I’m fine, thanks (or I’m good / I’m OK / Not bad) and ask back with And you?",
    "estimated_minutes": 18, "support_range": ["S0", "S1"],
    "target_language": {
        "core": ["morning", "afternoon", "evening", "good", "fine", "OK", "thanks",
                 "Good morning.", "Good afternoon.", "Good evening.", "How are you?", "I'm fine, thanks.", "And you?"],
        "exposure": [],
        "supporting": ["I'm good.", "I'm OK.", "Not bad.", "Thank you.", "Thank you very much.", "How are you today?", "I'm fine, too."]},
    "recycled_language": ["A1-C01-L01: Hi. / Hello.", "A1-C01-L01: I'm [name]. / My name is [name].",
                          "A1-C01-L02: Nice to meet you."],
    "completion": {"title": "Nice work!",
                   "ability": "You practised greeting people at different times of day and asking how they are.",
                   "recap": ["Good morning. · Good afternoon. · Good evening.", "How are you?", "I'm fine, thanks. And you?",
                             "I'm good. · I'm OK. · Not bad."],
                   "next_preview": "Next: introduce a friend.", "cta": "Continue to Lesson 4"},
    "screens": l05_screens,
}

# ---------------------------------------------------------------------------------------------
# Answer tests (brief seeds expanded). Keys: "<screen id>" or "<screen id>#<turn index>".
# ---------------------------------------------------------------------------------------------
T2, T5 = "A1-C01-L02", "A1-C01-L05"
tests = {
    # "whats" (no apostrophe) is not in the app matcher's table (it has "im", "dont"): no match today,
    # so the learner sees the model "What's your name?". Backlog: ENGINE_IMPROVEMENTS_FOR_APP.md 9b.
    f"{T2}-S06": {"accept": ["What's your name?", "What is your name?", "what's your name"],
                  "near": ["What's name?", "What is name?", "Your name?"], "none": ["Hello.", "I'm Leo.", "whats your name"]},
    f"{T2}-S14": {"accept": ["I'm Maya. Nice to meet you.", "I am Maya. Nice to meet you.", "My name is Maya. Nice to meet you.",
                             "My name's Maya. Nice to meet you, Alex.", "Hi, Alex. I'm Maya. Nice to meet you.",
                             "Nice to meet you, Alex. I'm Maya.", "Hello. My name is Maya. Nice to meet you."],
                  "near": ["I'm Maya.", "My name's Maya.", "Hi, Alex. I am Maya.", "I'm Maya. Nice to meet you, too.",
                           "Nice to meet you.", "Maya.", "My name's Leo. Nice to meet you.", "I'm Mia.", "What's your name?"],
                  "none": ["Hello.", "How are you?"]},
    f"{T2}-S10": {"accept": ["What's your name?", "What is your name?", "Hi. What's your name?", "Hello, Leo. What is your name?"],
                  "near": ["What's name?", "Hi. What is name?", "Your name?", "Hi, Leo.", "Hello.", "I'm Maya.", "My name is Mia."],
                  "none": ["Nice to meet you.", "How are you?"]},
    f"{T2}-S11#1": {"accept": ["What's your name?", "What is your name?", "Hi. What's your name?", "Hello. What is your name?"],
                    "near": ["Hi.", "Hello.", "What's name?", "Your name?"], "none": ["Nice to meet you.", "I'm Leo."]},
    f"{T2}-S11#3": {"accept": ["I'm Leo.", "I am Leo.", "My name is Leo.", "My name's Leo.", "Hi, Maya. I'm Leo."],
                    "near": ["Leo.", "I'm Maya.", "My name's Alex.", "What's your name?"], "none": ["Nice to meet you."]},
    f"{T2}-S11#5": {"accept": ["Nice to meet you, too.", "Nice to meet you too.", "Nice to meet you.", "You too.",
                               "Nice to meet you too, Maya.", "You too, Maya."],
                    "near": ["What's your name?", "I'm Leo.", "My name is Leo.", "Too."], "none": ["Hello.", "Hi, Maya."]},
    f"{T5}-S07": {"accept": ["Good morning.", "good morning", "Good morning, Alex."],
                  "near": ["Hello.", "Hi.", "Good afternoon.", "Good evening.", "Morning.", "صباح الخير", "صباح"],
                  "none": ["How are you?", "Goodbye."]},
    f"{T5}-S08": {"accept": ["Good afternoon.", "Good afternoon, Mia."],
                  "near": ["Good evening.", "Good morning.", "Hello.", "Afternoon.", "بعد الظهر"],
                  "none": ["Good night.", "How are you?"]},
    f"{T5}-S09": {"accept": ["Good evening.", "Good evening, Leo."],
                  "near": ["مساء الخير", "مساء", "Good morning.", "Good afternoon.", "Hi.", "Evening."],
                  "none": ["Good night.", "How are you?"]},
    f"{T5}-S26": {"accept": ["I'm fine, thanks.", "I am fine, thank you.", "I'm good.", "I'm OK, thanks.", "I'm okay.",
                             "Fine, thanks.", "Good, thank you.", "Not bad.", "Not bad, thanks.", "I'm fine, thanks. And you?"],
                  "near": ["I'm Leo.", "My name is Mia.", "How are you?", "Thanks.", "Thank you."],
                  "none": ["Good morning.", "Nice to meet you."]},
    f"{T5}-S27": {"accept": ["Thanks.", "Thank you.", "Thank you very much.", "thanks"],
                  "near": ["شكرًا", "شكرا", "Thank."], "none": ["Please.", "Good morning."]},
    f"{T5}-S16": {"accept": ["Good morning."], "near": ["Morning.", "Good."], "none": ["Good evening.", "Hello."]},
    f"{T5}-S17": {"accept": ["I'm fine, thanks. And you?", "I'm OK. And you?", "Not bad. And you?", "I am good, thank you. And you?",
                             "I'm fine, thanks. How are you?", "Fine, thanks. And you?", "Not bad, thanks. How are you?"],
                  "near": ["I'm fine.", "I'm good, thanks.", "Not bad.", "And you?", "How are you?", "I'm Mia."],
                  "none": ["My name is Mia.", "Good morning.", "Nice to meet you."]},
    f"{T5}-S18#1": {"accept": ["Good morning. How are you?", "Good morning, Alex. How are you?", "Good morning. How are you today?"],
                    "near": ["Good morning.", "Good morning, Alex.", "Hello. How are you?", "Hi, Alex. How are you?",
                             "Good evening. How are you?", "Good afternoon, Alex. How are you?", "How are you?"],
                    "none": ["What's your name?", "Nice to meet you."]},
    f"{T5}-S18#3": {"accept": ["I am good, thank you.", "I'm fine, thanks.", "I'm good.", "I'm OK.", "Not bad, thanks.",
                               "I'm fine, too.", "I'm fine too, thanks.", "Fine, thanks."],
                    "near": ["Thanks.", "Thank you.", "And you?", "How are you?"],
                    "none": ["Good morning.", "My name is Leo."]},
}

for name, lesson in [("A1-C01-L02.json", l02), ("A1-C01-L05.json", l05)]:
    (OUT / name).write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(OUT / "answer_tests_A1-C01-batch1.json").write_text(json.dumps(tests, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"wrote {OUT}: L02 {len(l02_screens)} screens, L05 {len(l05_screens)} screens, {sum(len(v['accept']) + len(v['near']) + len(v['none']) for v in tests.values())} answer cases")
