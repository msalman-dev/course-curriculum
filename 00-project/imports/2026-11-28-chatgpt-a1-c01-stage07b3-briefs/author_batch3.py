#!/usr/bin/env python3
"""Stage 7B.3 batch 3: authors A1-C01-L07 "Finishing a Conversation" (new) and A1-C01-L04 "Checkpoint:
Meeting Someone New" (revised; ids and scenario id kept) from the Chapter 1 Lesson Briefs v1.0
(00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/03-chapter-01-briefs/A1-C01-L07-BRIEF.md
and A1-C01-L04-BRIEF.md), with the owner's batch 3 instructions and the approved role card on
ai_conversation (28 Nov 2026).

    python3 -I author_batch3.py <out dir>

Provenance only: after import, the live lesson files are the source of truth. Don't rerun over later edits.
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


def base(sid, type_, cta="Continue", activity=None, support=None, scored=False, critical=False):
    return {"id": sid, "type": type_, "activity_type": activity, "support_level": support,
            "scored": scored, "critical": critical, "cta": cta}


def ar(**fields):
    return {"localizations": {"ar": fields}}


def nm(pattern, feedback):
    return {"pattern": pattern, "feedback": feedback}


def opt(text, correct, feedback):
    return {"text": text, "correct": correct, "feedback": feedback}


def card(sid, label, target, speaker, meaning, example=None, note=None, group=None,
         target_highlight=None, example_highlight=None, loc=None):
    s = base(sid, "language_card")
    s["label"] = label
    s["target"] = say(target, speaker)
    if target_highlight:
        s["target"]["highlight"] = target_highlight
    s["meaning"] = meaning
    if example:
        s["example"] = say(*example)
        if example_highlight:
            s["example"]["highlight"] = example_highlight
    s["note"] = note
    s["image"] = None
    if group:
        s["group"] = group
    if loc:
        s.update(ar(**loc))
    return s


def speaking(sid, title, prompt, accepted, near, no_match, success, partner=None, situation=None,
             cue=None, support_level="S1", loc=None, note=None, scored=False, allow_retry=True):
    s = base(sid, "speaking", activity="AT-28", support=support_level, scored=scored)
    s.update({"title": title, "situation": situation,
              "partner": {"audio": {"text": partner[0], "speaker": partner[1]}} if partner else None,
              "prompt": prompt, "support": None, "secondary_text": None,
              "feedback_success": success, "allow_retry": allow_retry, "text_fallback": True,
              "accepted": accepted, "near_misses": near, "feedback_no_match": no_match})
    if note:
        s["authoring_note"] = note
    if loc:
        s.update(ar(**loc))
    if cue:
        s["cue"] = {"text": cue, "lang": "ar"}
    return s


def learner(move, accepted, near, no_match):
    return {"learner": {"move": move, "required": True, "accepted": accepted, "near_misses": near,
                        "branches": [], "feedback_no_match": no_match}}


def char(speaker, text, move=None):
    t = {"speaker": speaker, "text": text, "audio": {"text": text, "speaker": speaker}}
    if move:
        t["move"] = move
    return t


NAME_FORMS = "(I'm|I am|My name is|My name's)"
WELL = "[(I'm|I am)] (fine|good|OK|okay) [(thanks|thank you)]"
THANKS = "[(thanks|thank you)]"
GREETINGS = "(Hi|Hello|Good morning|Good afternoon|Good evening)"
CLOSE = "[OK] (Bye|Goodbye|See you|See you later)"

# ---------------------------------------------------------------------------------------------
# A1-C01-L07 · Finishing a Conversation (position 6). Array order from the brief:
# S01, S02, S03, S04A, S14, S04, S05, S06, S07, S08, S09, S10, S11, S12, S15, S13, S16.
# Relocated content (new ids): old L03-S07 → S03/S14, S08 → S04, S09 → S07, S10 → S08/S13.
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L07"
l07 = []
GOODBYES = {"id": "goodbyes", "title": "Saying goodbye", "mode": "set"}

s = base(f"{L}-S01", "lesson_opening", cta="Start")
s.update({"eyebrow": "Chapter 1 · Lesson 6", "title": "Finishing a Conversation",
          "subtitle": "Understand a short meeting and say goodbye.",
          "image": {"id": "a1-c01-l07-s01-hero", "aspect": "3:2",
                    "brief": "At the community centre door in the evening, Maya waves goodbye to Alex as he leaves; both smile. No text in the image.",
                    "characters": ["maya", "alex"]},
          "features": ["Say goodbye", "Read and listen", "Have a whole short conversation"]})
s.update(ar(subtitle="افهم لقاءً قصيرًا وودّع الآخرين."))
l07.append(s)

s = base(f"{L}-S02", "dialogue")
s.update({"title": "See you later", "instruction": "Listen. How does the conversation end?",
          "lines": [line("maya", "Hi, Alex. How are you?"), line("alex", "I'm fine, thanks. And you?"),
                    line("maya", "I'm good. See you later.", ["See you later."]), line("alex", "Bye.", ["Bye."])]})
s.update(ar(title="أراك لاحقًا"))
l07.append(s)

BYE_NOTE = "Both say goodbye. Bye. is short and friendly; Goodbye. is a little more formal."
BYE_NOTE_AR = "كلتاهما للوداع. Bye قصيرة وودّية، و Goodbye أكثر رسمية قليلًا."
l07.append(card(f"{L}-S03", "New word", "Bye.", "alex", "وداعًا / مع السلامة", example=("Bye, Maya.", "alex"),
                note=BYE_NOTE, group=GOODBYES, loc={"note": BYE_NOTE_AR}))
l07.append(card(f"{L}-S04A", "New word", "Goodbye.", "maya", "إلى اللقاء / مع السلامة", example=("Goodbye, Alex.", "maya"),
                note=BYE_NOTE, group=GOODBYES, loc={"note": BYE_NOTE_AR}))
l07.append(card(f"{L}-S14", "New phrase", "See you later.", "maya", "أراك لاحقًا",
                target_highlight=["later"], example=("See you later, Leo.", "maya"),
                note="Say this when you will see the person again.",
                loc={"note": "قلها عندما ستقابل الشخص مرة أخرى."}))

s = base(f"{L}-S04", "phrase_set")
s.update({"title": "Ways to finish",
          "phrases": [say("See you later.", "maya"), say("See you.", "leo"), say("Bye.", "alex"), say("Goodbye.", "mia")],
          "note": "All four finish a conversation. See you. is short for See you later.", "image": None})
s.update(ar(note="كلها تُنهي المحادثة. و See you اختصار لـ See you later."))
l07.append(s)

l07.append(card(f"{L}-S05", "New use", "OK.", "alex", "حسنًا",
                example=("OK. Nice to meet you, Mia.", "alex"), example_highlight=["OK."],
                note="Say OK. to show you understand. That’s OK. is different: it accepts an apology.",
                loc={"note": "قل OK لتُظهر أنك فهمت. أما That’s OK فهي مختلفة: تقبل بها الاعتذار."}))

s = base(f"{L}-S06", "notice", activity="AT-11", support="S1")
s.update({"title": "Short replies to recognise",
          "explanation": "People also say these short replies. Listen for them; you don’t need to say them yet.",
          "examples": [{**say("Really?", "mia"), "label": "حقًا؟"}, {**say("Oh, right.", "leo"), "label": "آه، فهمت"},
                       {**say("Great!", "maya"), "label": "رائع!"}, {**say("Sure.", "alex"), "label": "بالتأكيد"}],
          "image": None,
          "authoring_note": "Recognition only; never tested. Labels carry the Arabic gloss (required meaning for recognition)."})
s.update(ar(explanation="يقول الناس هذه الردود القصيرة أيضًا. تعرّف عليها عندما تسمعها؛ لا تحتاج إلى قولها الآن."))
l07.append(s)

s = base(f"{L}-S07", "choice", activity="AT-13", support="S0")
s.update({"prompt": "What do you say to finish?", "stimulus": None,
          "options": [opt("See you later.", True, "Yes. See you later. finishes the conversation."),
                      opt("What's your name?", False, "This asks for a name. To finish, say See you later."),
                      opt("How are you?", False, "This asks how someone is. To finish, say See you later.")],
          "transcript_after": False, "max_replays": None})
s.update(ar(prompt="ماذا تقول لتُنهي المحادثة؟"))
l07.append(s)

l07.append(speaking(
    f"{L}-S08", "Remember the phrase", "Say it in English.",
    accepted=["See you later [{name}]."],
    near=[nm("(Goodbye|Bye) [{name}].", "That’s a goodbye too, but أراك لاحقًا is See you later. Try that."),
          nm("See you.", "Almost. Add later: See you later."),
          nm("أراك لاحقًا", "Say it in English.")],
    no_match="It’s See you later. Try saying it.", success="Yes: See you later.",
    cue="أراك لاحقًا", support_level="S0", loc={"prompt": "قلها بالإنجليزية."},
    note="Phrase recall from the required meaning taught in S14, not a free choice of goodbye."))

s = base(f"{L}-S09", "choice", activity="AT-21", support="S0")
s.update({"prompt": "Read. Who is the friend?",
          "stimulus": {"text": "Hello. I'm Alex. This is my friend, Mia."},
          "options": [opt("Mia", True, "Yes. Alex says: This is my friend, Mia."),
                      opt("Maya", False, "Read again: Alex’s friend is Mia, not Maya."),
                      opt("Leo", False, "Leo isn’t in the text. Alex’s friend is Mia.")],
          "transcript_after": False, "max_replays": None,
          "authoring_note": "Reading: a new written introduction; the answer is stated in the text. Separate from the listening items."})
s.update(ar(prompt="اقرأ. ما اسم الصديق؟"))
l07.append(s)

s = base(f"{L}-S10", "choice", activity="AT-16", support="S0")
s.update({"prompt": "Listen. Which name do you hear?",
          "stimulus": {"audio": {"text": "Hi. My name's Leo. Nice to meet you. See you later.", "speaker": "leo"}},
          "options": [opt("Leo", True, "Yes. He says: My name’s Leo."),
                      opt("Alex", False, "You didn’t hear Alex. He says: My name’s Leo."),
                      opt("Mia", False, "You didn’t hear Mia. He says: My name’s Leo.")],
          "transcript_after": True, "max_replays": None,
          "authoring_note": "Audio-first listening: new script, transcript hidden until answered, generic audio label."})
s.update(ar(prompt="استمع. أي اسم تسمع؟"))
l07.append(s)

s = base(f"{L}-S11", "choice", activity="AT-13", support="S0")
s.update({"prompt": "Listen. Choose a reply.",
          "stimulus": {"audio": {"text": "I'm fine, thanks. And you?", "speaker": "maya"}},
          "options": [opt("I'm good, thanks.", True, "Yes. Maya asked And you?, so you say how you are."),
                      opt("What's your name?", False, "Maya asked how you are. Answer her: I’m good, thanks."),
                      opt("I'm Leo.", False, "This gives a name. Maya asked how you are: I’m good, thanks.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع واختر ردًّا."))
l07.append(s)

s = base(f"{L}-S12", "pronunciation", activity="AT-26", support="S1")
s.update({"title": "Listen and repeat", "instruction": "Listen. Then say it in a friendly way.",
          "model": say("See you later.", "maya"),
          "focus": {"kind": "sentence_stress", "marked_text": "See you **la**ter."},
          "tip": "Make later strong, especially la-. Keep See you short.",
          "record": True, "feedback_clear": "Good. Play the model again and compare.",
          "accepted": ["See you later."],
          "near_misses": [nm("See you.", "Add later: See you later."), nm("Later.", "Say the whole phrase: See you later.")],
          "feedback_no_match": "Say: **See you later.**",
          "authoring_note": "Rehearsal with a model; the app checks words only. Check the voice’s stress before audio sign-off."})
l07.append(s)

s = base(f"{L}-S15", "choice", activity="AT-11", support="S0")
s.update({"prompt": "Which sentence is written correctly?", "stimulus": None,
          "options": [opt("I'm Mia.", True, "Yes. Capital I, capital M, apostrophe and full stop."),
                      opt("i'm Mia.", False, "Use a capital I."),
                      opt("Im Mia.", False, "Use an apostrophe in I’m.")],
          "transcript_after": False, "max_replays": None,
          "authoring_note": "Intentional case and apostrophe contrast (recognition, recycled from L01/L06); not strict production."})
s.update(ar(prompt="اختر الجملة المكتوبة بطريقة صحيحة."))
l07.append(s)

s = base(f"{L}-S13", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "From hello to goodbye",
          "situation": "Role-play: you meet Alex in the hall.",
          "goal": "Greet Alex and ask his name. Answer his question and ask him back. Then say goodbye.",
          "phrase_bank": [],
          "turns": [char("alex", "Hello."),
                    learner("greet and ask his name",
                            [f"{GREETINGS} [there]. (What's|What is) your name?"],
                            [nm("(What's|What is) your name?", "Good question. Greet Alex first: Hi. What’s your name?"),
                             nm(f"{GREETINGS} [Alex].", "Good greeting. Now ask his name."),
                             nm(f"[{GREETINGS}] {NAME_FORMS} {{name}}.", "Good. Now ask Alex his name: What’s your name?")],
                            "Say: **Hi. What's your name?**"),
                    char("alex", "I'm Alex. How are you?"),
                    learner("answer and ask back",
                            [f"[Nice to meet you [Alex]] {WELL}. (And you|How are you)?",
                             f"[Nice to meet you [Alex]] Not bad {THANKS}. (And you|How are you)?"],
                            [nm(f"[Nice to meet you [Alex]] {WELL}.", "Good answer. Now ask Alex back: And you?"),
                             nm("[Nice to meet you [Alex]] Not bad [(thanks|thank you)].", "Good answer. Now ask Alex back: And you?"),
                             nm("(And you|How are you)?", "Answer first, then ask back: I’m fine, thanks. And you?")],
                            "Say: **I'm fine, thanks. And you?**"),
                    char("alex", "I'm good, thanks."),
                    learner("say goodbye",
                            [f"[(Great|Good)] {CLOSE} [Alex]."],
                            [nm("Nice to meet you [too] [Alex].", "Friendly, but now finish the conversation: See you later."),
                             nm("(Hi|Hello) [Alex].", "That starts a conversation. To finish, say See you later."),
                             nm("(Thanks|Thank you).", "Now say goodbye: See you later.")],
                            "Say: **See you later.**"),
                    char("alex", "Bye.")],
          "feedback_success": "You practised a whole short conversation, from hello to goodbye.",
          "allow_retry": True, "text_fallback": True,
          "authoring_note": "Integrated encounter: greeting + name question, wellbeing with ask-back, closing. No role facts needed (the learner uses their own answers)."})
s.update(ar(situation="تمثيل أدوار: تقابل أليكس في القاعة.", goal="حيِّ أليكس واسأله عن اسمه، وأجب عن سؤاله واسأله بدورك، ثم ودّعه."))
l07.append(s)

s = base(f"{L}-S16", "recap", cta="Finish lesson")
s.update({"title": "Chapter 1 so far",
          "items": ["Hi. What's your name?", "How are you? · I'm fine, thanks. And you?", "This is my friend, Mia.",
                    "My name's Mia, not Maya. · I'm sorry. · That's OK.", "See you later. · Bye. · Goodbye.",
                    "See you later = أراك لاحقًا"]})
l07.append(s)

l07_lesson = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 6, "kind": "lesson",
    "title": "Finishing a Conversation",
    "learner_promise": "Understand a short meeting and say goodbye.",
    "micro_objective": "Close an encounter with See you later / Bye / Goodbye, acknowledge with OK, and understand a new short written and spoken introduction.",
    "estimated_minutes": 14, "support_range": ["S0", "S1"],
    "target_language": {"core": ["bye", "goodbye", "Bye.", "Goodbye.", "See you later.", "OK."], "exposure": [],
                        "supporting": ["See you.", "Really?", "Oh, right.", "Great!", "Sure."]},
    "recycled_language": ["A1-C01-L01: Hi. / Hello. / I'm [name].", "A1-C01-L02: What's your name? / Nice to meet you.",
                          "A1-C01-L05: How are you? / I'm fine, thanks. And you?", "A1-C01-L03: This is my friend, [name].",
                          "A1-C01-L06: My name's [name], not [name]. / I'm sorry. / That's OK."],
    "completion": {"title": "Nice work!", "ability": "You practised a whole short conversation, from hello to goodbye.",
                   "recap": ["See you later.", "Bye. · Goodbye.", "OK.", "See you later = أراك لاحقًا"],
                   "next_preview": "Next: the Chapter 1 checkpoint.", "cta": "Continue to the checkpoint"},
    "screens": [x for x in l07],
}

# ---------------------------------------------------------------------------------------------
# A1-C01-L04 · Checkpoint (position 7). Ids S01–S07 and scenario A1-C01-AI-02 kept; S02 and S03 change
# from choice to speaking (recall; earlier evidence not compatible); new S08–S11.
# Array order (brief): S01, S02, S03, S04, S05, S08, S09, S10, S06, S07, S11.
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L04"
l04 = []

s = base(f"{L}-S01", "checkpoint_intro", cta="Start checkpoint")
s.update({"title": "Your Chapter 1 checkpoint", "subtitle": "Meeting Someone New",
          "body": "First, a few short questions. Then a role-play in two parts. Each question has one try, so take your time. At the end, you write one sentence."})
s.update(ar(subtitle="لقاء شخص جديد"))
l04.append(s)

l04.append(speaking(
    f"{L}-S02", "Remember the question", "Say it in English.",
    accepted=["(What's|What is) your name?"],
    near=[nm("[(What's|What is|What)] name?", "The question needs your: What’s your name?"),
          nm("Your name?", "In this task, the whole question is: What’s your name?"),
          nm("ما اسمك؟", "This task asks for the English question: What’s your name?")],
    no_match="The question is: What’s your name?", success="Correct.",
    cue="ما اسمك؟", support_level="S0", scored=True, allow_retry=False,
    note="Scored recall, one attempt (the preview locks scored speaking after the first answer). Cue taught as required content in A1-C01-L02-S05. Feedback explains; it never invites another try."))
l04.append(speaking(
    f"{L}-S03", "Remember the phrase", "Say it in English.",
    accepted=["See you later."],
    near=[nm("(Bye|Goodbye) [{name}].", "That finishes a conversation too, but this cue is See you later."),
          nm("See you.", "Close: the whole phrase is See you later."),
          nm("أراك لاحقًا", "This task asks for the English phrase: See you later.")],
    no_match="The phrase is: See you later.", success="Correct.",
    cue="أراك لاحقًا", support_level="S0", scored=True, allow_retry=False,
    note="Scored recall, one attempt. Cue taught as required content in A1-C01-L07-S14."))

s = base(f"{L}-S04", "choice", activity="AT-16", support="S0", scored=True, critical=True)
s.update({"prompt": "Listen. Which name do you hear?",
          "stimulus": {"audio": {"text": "Hello. My name is Mia.", "speaker": "mia"}},
          "options": [opt("Mia", True, "Correct: Mia."),
                      opt("Maya", False, "The name was Mia, not Maya."),
                      opt("Leo", False, "The name was Mia.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع. أي اسم تسمع؟"))
l04.append(s)

s = base(f"{L}-S05", "reorder", activity="AT-08", support="S0", scored=True)
s.update({"prompt": "Your friend is Alex. Introduce him.", "mode": "words",
          "items": ["friend", "Alex", "This", "my", "is"],
          "correct_orders": [["This", "is", "my", "friend", "Alex"]],
          "feedback_correct": "Correct. **This is my friend, Alex.**",
          "feedback_incorrect": "The introduction is: This is my friend, Alex."})
s.update(ar(prompt="صديقك اسمه أليكس. عرّف به."))
l04.append(s)

s = base(f"{L}-S08", "choice", activity="AT-13", support="S0", scored=True)
s.update({"prompt": "Listen. Choose a reply.",
          "stimulus": {"audio": {"text": "I'm fine, thanks. And you?", "speaker": "leo"}},
          "options": [opt("I'm good, thanks.", True, "Correct. Leo asked And you?, so you say how you are."),
                      opt("What's your name?", False, "Leo asked how you are. A good reply is: I’m good, thanks."),
                      opt("I'm Leo.", False, "Leo asked how you are. A good reply is: I’m good, thanks.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع واختر ردًّا."))
l04.append(s)

s = base(f"{L}-S09", "choice", activity="AT-11", support="S0", scored=True)
s.update({"prompt": "Which sentence is written correctly?", "stimulus": None,
          "options": [opt("I'm Alex.", True, "Correct. Capital I, capital A, apostrophe and full stop."),
                      opt("i'm Alex.", False, "I is always a capital letter: I’m Alex."),
                      opt("Im Alex.", False, "I’m needs an apostrophe: I’m Alex.")],
          "transcript_after": False, "max_replays": None,
          "authoring_note": "Written-convention recognition (language control); not a strict production score."})
s.update(ar(prompt="اختر الجملة المكتوبة بطريقة صحيحة."))
l04.append(s)

s = base(f"{L}-S10", "choice", activity="AT-21", support="S0")
s.update({"prompt": "Read. Who is the friend?",
          "stimulus": {"text": "Hello. I'm Maya. This is my friend, Leo."},
          "options": [opt("Leo", True, "Yes. Maya says: This is my friend, Leo."),
                      opt("Mia", False, "Read again: Maya’s friend is Leo."),
                      opt("Alex", False, "Alex isn’t in the text. Maya’s friend is Leo.")],
          "transcript_after": False, "max_replays": None,
          "authoring_note": "Reading evidence, recorded separately: not in any scoring component."})
s.update(ar(prompt="اقرأ. ما اسم الصديق؟"))
l04.append(s)

s = base(f"{L}-S06", "ai_setup", cta="Start role-play", support="S0")
s.update({"title": "Role-play: two meetings", "scenario_id": "A1-C01-AI-02", "useful_language": []})
s.update(ar(title="تمثيل أدوار: لقاءان"))
l04.append(s)

s = base(f"{L}-S07", "ai_conversation", cta="Continue", support="S0", scored=True)
s.update({"scenario_id": "A1-C01-AI-02",
          "role": {"facts": [{"label": "Name", "value": "Maya"}, {"label": "Friend", "value": "Mia"}]}})
l04.append(s)

s = base(f"{L}-S11", "text_input", activity="AT-07", support="S0", cta="See results")
s.update({"title": "Write a correction",
          "prompt": "Your name is Alex. Someone wrote Leo. Write a correction.",
          "stimulus": None, "support": None,
          "secondary_text": "Check the capital letters, any apostrophe, the comma and the full stop.",
          "feedback_success": "Well done! Check the capital letters, any apostrophe, the comma and the full stop.",
          "allow_retry": True,
          "accepted": ["(My name's|My name is|I'm|I am) Alex not Leo."],
          "near_misses": [nm("(My name's|My name is|I'm|I am) Leo not Alex.", "The right name comes first: My name’s Alex, not Leo."),
                          nm("(My name's|My name is|I'm|I am) Alex.", "Good. Now add not and the wrong name."),
                          nm("My name Alex not Leo.", "Add ’s: My name’s Alex, not Leo.")],
          "feedback_no_match": "Write: **My name's Alex, not Leo.**",
          "authoring_note": "Unscored controlled writing, after the scored items so it can't cue them. The matcher checks the construction only; capitals and punctuation are self-checked."})
s.update(ar(prompt="اسمك أليكس، وكتب أحدهم ليو. اكتب تصحيحًا."))
l04.append(s)

# The scored role-play. Near-miss feedback has no bold model (so it counts as a hint: can-do 2);
# feedback_no_match has one (after model: can-do 1). The first miss only says "Try again".
scenario = {
    "id": "A1-C01-AI-02", "mode": "checkpoint", "band": "A1-Early", "title": "Role-play: two meetings",
    "situation": "Two short meetings at the community centre. First you meet Leo. Later, Alex comes over. Your friend Mia is with you.",
    "learner_role": "You are Maya. Your friend Mia is with you.",
    "goal": "Meet Leo and say goodbye. Then talk to Alex and introduce your friend.",
    "characters": [{"id": "leo", "role": "Meets the learner first. Friendly, short sentences."},
                   {"id": "alex", "role": "Comes over later and uses the wrong name at first."},
                   {"id": "mia", "role": "The learner's friend. Speaks once, after the learner introduces her."}],
    "support_level": "S0",
    "allowed_language": ["Hi.", "Hello.", "Good morning.", "What's your name?", "I'm …", "My name is …", "Nice to meet you.",
                         "Nice to meet you, too.", "You too.", "How are you?", "I'm fine, thanks. And you?", "See you later.",
                         "Bye.", "Goodbye.", "My name's …, not ….", "That's OK.", "This is my friend, …"],
    "forbidden_topics": ["countries", "jobs", "age", "spelling"],
    "turns": [
        char("leo", "Hello.", "greet"),
        learner("greet and ask name",
                [f"{GREETINGS}. (What's|What is) your name?"],
                [nm("(What's|What is) your name?", "Greet Leo first, then ask his name."),
                 nm(f"{GREETINGS}.", "Good greeting. Now ask his name."),
                 nm(f"[{GREETINGS}] {NAME_FORMS} {{name}}.", "First ask Leo his name.")],
                "Say hello and ask his name: **Hi. What's your name?**"),
        char("leo", "I'm Leo. What's your name?", "give name and ask"),
        learner("give assigned name",
                [f"[(Hi|Hello)] [Leo] {NAME_FORMS} Maya [Nice to meet you [Leo]]."],
                [nm("Maya.", "Say it in a sentence."),
                 nm(f"[(Hi|Hello)] [Leo] {NAME_FORMS} {{name}} [Nice to meet you [Leo]].", "Check your role card for your name."),
                 nm("(What's|What is) your name?", "Leo asked you. Give your name.")],
                "Give your name: **I'm Maya.**"),
        char("leo", "Nice to meet you.", "acknowledge"),
        learner("reciprocate introduction",
                ["You too [Leo].", "Nice to meet you [too] [Leo]."],
                [nm("(What's|What is) your name?", "Leo already told you his name. Reply to him."),
                 nm(f"{NAME_FORMS} Maya.", "Leo knows your name now. Reply to Nice to meet you."),
                 nm("Too.", "Say the whole reply.")],
                "Reply: **Nice to meet you, too.**"),
        char("leo", "How are you?", "ask wellbeing"),
        learner("reply and ask back",
                [f"{WELL}. (And you|How are you)?", f"Not bad {THANKS}. (And you|How are you)?"],
                [nm(f"{WELL}.", "Good answer. Now ask Leo back."),
                 nm("Not bad [(thanks|thank you)].", "Good answer. Now ask Leo back."),
                 nm("(And you|How are you)?", "Answer Leo first, then ask back.")],
                "Say: **I'm fine, thanks. And you?**"),
        char("leo", "I'm fine, thanks.", "answer"),
        learner("close",
                [f"[(Great|Good)] {CLOSE} [Leo]."],
                [nm("Nice to meet you [too] [Leo].", "That’s friendly, but now finish the conversation."),
                 nm("(Thanks|Thank you).", "Now say goodbye to Leo."),
                 nm("(Hi|Hello).", "That starts a conversation. Finish it instead.")],
                "Say: **See you later.**"),
        char("leo", "Bye.", "close"),
        char("narrator", "Later, Alex comes over.", "scene change"),
        char("alex", "Hi, Leo.", "use the wrong name"),
        learner("correct mistaken name",
                ["[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Maya not Leo."],
                [nm("(My name's|My name is|I'm|I am) Leo not Maya.", "Your name comes first, then not and the wrong name."),
                 nm("[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Maya.", "Good. Now say which name is wrong."),
                 nm("[I'm] sorry.", "Alex made the mistake. Correct your name.")],
                "Say: **My name's Maya, not Leo.**"),
        char("alex", "Oh, I'm sorry.", "apologise"),
        learner("accept apology",
                ["(That's|That is|It's|It is) (OK|okay) [Alex].", "No problem [Alex]."],
                [nm("[I'm] sorry.", "Alex said sorry, not you. Accept his apology."),
                 nm("(I'm|I am) (OK|okay|fine|good).", "That says how you are. Accept Alex’s apology."),
                 nm("Not bad [(thanks|thank you)].", "That answers How are you? Accept Alex’s apology.")],
                "Say: **That's OK.**"),
        char("alex", "Who is this?", "ask about Mia"),
        learner("introduce friend",
                ["[Alex] This is [my friend] Mia [Alex]."],
                [nm("[Alex] This is [my friend] {name}.", "Check your role card: who is your friend?"),
                 nm(f"{NAME_FORMS} Mia.", "You are Maya. Introduce your friend."),
                 nm("[Alex] This my friend Mia.", "Check the words: This is …")],
                "Say: **This is my friend, Mia.**"),
        char("mia", "Nice to meet you.", "greet Alex"),
        char("alex", "Nice to meet you, too.", "reply"),
    ],
    "off_script": [{"when": "the learner is silent or says something unrelated",
                    "response": "first miss: Not quite. Try again; second: the authored hint; Skip this line after three misses (scored as not matched)"}],
    "success_criteria": ["greet and ask name", "give assigned name", "reciprocate introduction", "reply and ask back", "close",
                         "correct mistaken name", "accept apology", "introduce friend"],
    "not_required": ["a greeting to Alex", "Nice to meet you after giving the name"],
    "feedback_success": "You finished the role-play. Your results come at the end.",
    "can_do_rubric": {"3": "all eight required turns matched on the first try",
                      "2": "all matched; the most support used was Try again or a hint without the answer",
                      "1": "all matched, but at least one only after the model answer",
                      "0": "one or more required turns skipped (never matched)"},
    "feedback_examples": {"strength": ["You met Leo, fixed your name with Alex and introduced Mia."],
                          "improvement": [{"when": "close not matched", "text": "To finish, say **See you later.** or **Bye.**"},
                                          {"when": "introduce friend not matched", "text": "Introduce your friend: **This is my friend, Mia.**"},
                                          {"when": "correct mistaken name not matched", "text": "Correct your name: **My name's Maya, not Leo.**"}]},
}

focus = {"greet and ask name": ("Hi. What's your name?", "A1-C01-L02"), "give assigned name": ("I'm Maya.", "A1-C01-L01/L02"),
         "reciprocate introduction": ("Nice to meet you, too.", "A1-C01-L02"), "reply and ask back": ("I'm fine, thanks. And you?", "A1-C01-L05"),
         "close": ("See you later.", "A1-C01-L07"), "correct mistaken name": ("My name's Maya, not Leo.", "A1-C01-L06"),
         "accept apology": ("That's OK.", "A1-C01-L06"), "introduce friend": ("This is my friend, Mia.", "A1-C01-L03")}
retry_targets = [{"when": f"can-do below 2 because of the move: {m} (review {lesson})", "focus_card": card_text, "retry": "part",
                  "cta": "Practise that part", "trigger": {"learner_move": m}} for m, (card_text, lesson) in focus.items()]
retry_targets.append({"when": "critical listening item wrong (review A1-C01-L01/L07)", "retry": "micro", "cta": "Practise that part",
                      "trigger": {"critical_screen": "A1-C01-L04-S04"}})

l04_lesson = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 7, "kind": "checkpoint",
    "title": "Checkpoint: Meeting Someone New",
    "learner_promise": "Show that you can meet someone new in English.",
    "micro_objective": "Sample the Chapter 1 can-do moves with no new language: recall, listening, language control, reading, a two-part scored role-play and a short controlled correction.",
    "estimated_minutes": 18, "support_range": ["S0", "S0"],
    "target_language": {"core": [], "exposure": []},
    "recycled_language": ["A1-C01-L01: Hi. / Hello. / I'm [name].", "A1-C01-L02: What's your name? / Nice to meet you. / Nice to meet you, too.",
                          "A1-C01-L05: How are you? / I'm fine, thanks. And you?", "A1-C01-L03: This is my friend, [name].",
                          "A1-C01-L06: My name's [name], not [name]. / That's OK.", "A1-C01-L07: See you later. / Bye. / Goodbye."],
    "completion": {"title": "Checkpoint complete", "ability": "You finished the Chapter 1 checkpoint.",
                   "recap": ["Greet and exchange names", "Ask how someone is", "Introduce a friend", "Correct a name", "Finish a conversation"],
                   "next_preview": "Next: Chapter 2 — Getting to Know People", "cta": "Continue"},
    "scoring": {"components": [{"id": "retrieval", "screens": ["A1-C01-L04-S02", "A1-C01-L04-S03"], "weight": 10},
                               {"id": "listening", "screens": ["A1-C01-L04-S04", "A1-C01-L04-S08"], "weight": 20},
                               {"id": "language_control", "screens": ["A1-C01-L04-S05", "A1-C01-L04-S09"], "weight": 20},
                               {"id": "can_do", "scenario_id": "A1-C01-AI-02", "weight": 50}],
                "pass": {"can_do_min": 2, "other_items_min_percent": 70, "critical_screens": ["A1-C01-L04-S04"]}},
    "results": {"mastered": {"title": "Excellent work", "body": "You met two people and handled every part of the conversation on your first try."},
                "passed": {"title": "You can meet someone new in English",
                           "can_do_list": ["Greet and exchange names", "Ask how someone is and ask back", "Introduce a friend",
                                           "Correct a mistaken name", "Finish a conversation"],
                           "cta": "Continue", "secondary_cta": "Review Chapter 1"},
                "not_yet": {"title": "Almost there", "retry_targets": retry_targets}},
    "ai_scenarios": [scenario],
    "screens": l04,
}

# ---------------------------------------------------------------------------------------------
# Answer tests.
# ---------------------------------------------------------------------------------------------
T7, T4, SC = "A1-C01-L07", "A1-C01-L04", "A1-C01-AI-02"
tests = {
    f"{T7}-S08": {"accept": ["See you later.", "See you later, Leo."], "near": ["Goodbye.", "Bye.", "See you.", "أراك لاحقًا"], "none": ["Hello.", "Later."]},
    f"{T7}-S12": {"accept": ["See you later."], "near": ["See you.", "Later."], "none": ["Goodbye."]},
    f"{T7}-S13#1": {"accept": ["Hi. What's your name?", "Hello. What is your name?", "Good morning. What's your name?", "Hi there. What's your name?"],
                    "near": ["What is your name?", "What's your name?", "Hi.", "Hello, Alex.", "Hi. I'm Sam."], "none": ["Goodbye.", "How are you?"]},
    f"{T7}-S13#3": {"accept": ["I'm fine, thanks. And you?", "I'm good. How are you?", "Fine, thanks. And you?", "Not bad. And you?",
                               "Nice to meet you, Alex. I'm fine, thanks. And you?"],
                    "near": ["I'm fine, thanks.", "Not bad.", "And you?"], "none": ["Goodbye.", "My name is Sam."]},
    f"{T7}-S13#5": {"accept": ["See you.", "Goodbye.", "Bye.", "See you later.", "OK. Bye, Alex.", "Great. See you later."],
                    "near": ["Nice to meet you.", "Hello.", "Thanks."], "none": ["How are you?", "I'm sorry."]},
    f"{T4}-S02": {"accept": ["What is your name?", "What's your name?"], "near": ["Your name?", "What name?", "ما اسمك؟"], "none": ["How are you?", "My name is Maya."]},
    f"{T4}-S03": {"accept": ["See you later."], "near": ["Bye.", "Goodbye.", "See you.", "أراك لاحقًا"], "none": ["Hello.", "Nice to meet you."]},
    f"{T4}-S11": {"accept": ["My name's Alex, not Leo.", "My name is Alex not Leo.", "I'm Alex, not Leo."],
                  "near": ["My name's Leo, not Alex.", "My name is Alex.", "My name Alex, not Leo."], "none": ["Sorry.", "Alex."]},
    f"{SC}#1": {"accept": ["Hello. What's your name?", "Hi. What is your name?", "Good morning. What's your name?"],
                "near": ["What's your name?", "Hi.", "Hello. I'm Maya."], "none": ["Goodbye.", "This is my friend, Mia."]},
    f"{SC}#3": {"accept": ["My name's Maya.", "I'm Maya.", "I am Maya.", "My name is Maya.", "Hi, Leo. I'm Maya. Nice to meet you."],
                "near": ["I am Mia.", "My name is Leo.", "Maya.", "What's your name?"], "none": ["Goodbye.", "How are you?"]},
    f"{SC}#5": {"accept": ["You too.", "Nice to meet you, too.", "Nice to meet you.", "You too, Leo."],
                "near": ["What's your name?", "I'm Maya.", "Too."], "none": ["Goodbye.", "Sorry."]},
    f"{SC}#7": {"accept": ["I'm OK. And you?", "I'm fine, thanks. And you?", "Not bad. How are you?", "Good, thanks. And you?"],
                "near": ["I'm fine.", "Not bad, thanks.", "And you?"], "none": ["My name is Maya.", "Goodbye."]},
    f"{SC}#9": {"accept": ["Goodbye.", "Bye.", "See you later.", "See you.", "OK. Bye, Leo."],
                "near": ["Nice to meet you.", "Thanks.", "Hello."], "none": ["How are you?", "That's OK."]},
    f"{SC}#13": {"accept": ["My name is Maya, not Leo.", "My name's Maya, not Leo.", "I'm Maya, not Leo.", "Hi, Alex. My name's Maya, not Leo."],
                 "near": ["My name's Leo, not Maya.", "I'm Maya.", "Sorry."], "none": ["That's OK.", "Hello."]},
    f"{SC}#15": {"accept": ["That's OK.", "It's OK, Alex.", "That is okay.", "No problem."],
                 "near": ["I'm sorry.", "Sorry.", "I'm fine.", "Not bad."], "none": ["Goodbye.", "Hello."]},
    f"{SC}#17": {"accept": ["This is my friend Mia.", "This is my friend, Mia.", "This is Mia.", "Alex, this is my friend Mia."],
                 "near": ["This is my friend Leo.", "This is Alex.", "I'm Mia.", "This my friend Mia."], "none": ["Nice to meet you.", "Goodbye."]},
}

for name, lesson in [("A1-C01-L07.json", l07_lesson), ("A1-C01-L04.json", l04_lesson)]:
    (OUT / name).write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(OUT / "answer_tests_A1-C01-batch3.json").write_text(json.dumps(tests, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"wrote {OUT}: L07 {len(l07)} screens, L04 {len(l04)} screens, {sum(len(v['accept']) + len(v['near']) + len(v['none']) for v in tests.values())} answer cases")
