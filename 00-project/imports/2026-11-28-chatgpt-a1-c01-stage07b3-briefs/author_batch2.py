#!/usr/bin/env python3
"""Stage 7B.3 batch 2: authors A1-C01-L03 "Introducing a Friend" (revised; ids kept, S07–S10 archived)
and A1-C01-L06 "Correcting a Mistaken Name" (new) from the Chapter 1 Lesson Briefs v1.0
(00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/03-chapter-01-briefs/A1-C01-L03-BRIEF.md
and A1-C01-L06-BRIEF.md), with the owner's batch 2 instructions of 28 Nov 2026.

    python3 -I author_batch2.py <out dir>

Writes the two lessons and their answer tests into <out dir>. Import with tools/import_lesson.mjs.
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


def base(sid, type_, cta="Continue", activity=None, support=None):
    return {"id": sid, "type": type_, "activity_type": activity, "support_level": support,
            "scored": False, "critical": False, "cta": cta}


def ar(**fields):
    return {"localizations": {"ar": fields}}


def nm(pattern, feedback):
    return {"pattern": pattern, "feedback": feedback}


def opt(text, correct, feedback):
    return {"text": text, "correct": correct, "feedback": feedback}


def card(sid, label, target, speaker, meaning, example=None, note=None, image=None,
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
    s["image"] = image
    if loc:
        s.update(ar(**loc))
    return s


def speaking(sid, title, prompt, accepted, near, no_match, success, partner=None, situation=None,
             cue=None, role=None, support_level="S1", loc=None, note=None):
    s = base(sid, "speaking", activity="AT-28", support=support_level)
    s.update({"title": title, "situation": situation,
              "partner": {"audio": {"text": partner[0], "speaker": partner[1]}} if partner else None,
              "prompt": prompt, "support": None, "secondary_text": None,
              "feedback_success": success, "allow_retry": True, "text_fallback": True,
              "accepted": accepted, "near_misses": near, "feedback_no_match": no_match})
    if note:
        s["authoring_note"] = note
    if loc:
        s.update(ar(**loc))
    if cue:
        s["cue"] = {"text": cue, "lang": "ar"}
    if role:
        s["role"] = {"facts": [{"label": k, "value": v} for k, v in role]}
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
GREET = "[(Hi|Hello)]"

# ---------------------------------------------------------------------------------------------
# A1-C01-L03 · Introducing a Friend (position 4). Kept: S01–S06, S11, S12. New: S13–S19.
# Archived (moved to L07 later under new ids): S07–S10, see ../archive/.
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L03"
l03 = []

s = base(f"{L}-S01", "lesson_opening", cta="Start")
s.update({"eyebrow": "Chapter 1 · Lesson 4", "title": "Introducing a Friend",
          "subtitle": "Introduce a friend to someone new.",
          "image": {"id": "a1-c01-l03-s01-hero", "aspect": "3:2",
                    "brief": "In the community centre hall, Maya stands beside Leo and gestures towards him as she introduces him to Alex; everyone smiles. No text in the image.",
                    "characters": ["maya", "leo", "alex"]},
          "features": ["Introduce a friend", "Meet someone new", "Practise with Alex and Mia"]})
s.update(ar(subtitle="عرّف صديقك على شخص جديد."))
l03.append(s)

s = base(f"{L}-S02", "dialogue")
s.update({"title": "Maya introduces Leo", "instruction": "Listen. Who is Maya’s friend?",
          "lines": [line("alex", "Hi, Maya."),
                    line("maya", "Hi, Alex. This is my friend, Leo.", ["This is my friend, Leo."]),
                    line("alex", "Nice to meet you, Leo.", ["Nice to meet you"]),
                    line("leo", "Nice to meet you, too.", ["Nice to meet you, too."])]})
s.update(ar(title="مايا تعرّف أليكس على ليو"))
l03.append(s)

l03.append(card(f"{L}-S04", "New word", "friend", "narrator", "صديق / صديقة",
                example=("This is my friend, Leo.", "maya"), example_highlight=["friend"],
                image={"id": "a1-c01-l03-s04-introduce-friend", "aspect": "1:1",
                       "brief": "Maya and Leo stand side by side as two relaxed companions, laughing together. No text in the image.",
                       "characters": ["maya", "leo"]}))

l03.append(card(f"{L}-S19", "New phrase", "This is my friend, Leo.", "maya", "هذا صديقي ليو.",
                target_highlight=["Leo"], example=("This is my friend, Mia.", "leo"), example_highlight=["Mia"],
                note="Use this to introduce your friend to someone. Change the name.",
                loc={"note": "استخدمها لتعرّف صديقك على شخص آخر. غيّر الاسم."}))

s = base(f"{L}-S13", "notice", activity="AT-11", support="S1")
s.update({"title": "Introduce a person",
          "explanation": "Say **This is my friend,** and the name. **This is Mia.** also introduces her, without saying she’s your friend.",
          "examples": [
              {**say("This is my friend, Leo.", "maya"), "highlight": ["Leo"], "label": "Your friend Leo"},
              {**say("This is my friend, Mia.", "leo"), "highlight": ["Mia"], "label": "Change the name"},
              {**say("This is Mia.", "leo"), "highlight": ["This is Mia."], "label": "Only the name"}],
          "image": None})
s.update(ar(explanation="قل This is my friend ثم الاسم. والجملة This is Mia تعرّف بها أيضًا، لكن من دون أن تقول إنها صديقتك."))
l03.append(s)

s = base(f"{L}-S03", "choice", activity="AT-21", support="S0")
s.update({"prompt": "Which sentence introduces a friend?", "stimulus": None,
          "options": [opt("This is my friend, Leo.", True, "Yes. This is my friend, Leo. introduces Leo as your friend."),
                      opt("I'm Leo.", False, "This gives your own name. To introduce a friend, say This is my friend …"),
                      opt("What's your name?", False, "This asks for a name. To introduce a friend, say This is my friend …")],
          "transcript_after": False, "max_replays": None})
s.update(ar(prompt="أي جملة تعرّف بصديق؟"))
l03.append(s)

l03.append(card(f"{L}-S14", "To recognise", "Who is this?", "alex", "من هذا؟ / من هذه؟",
                example=("This is my friend, Leo.", "maya"),
                note="People ask this about someone they don’t know. Answer with This is …",
                loc={"note": "يسأل الناس هذا السؤال عن شخص لا يعرفونه. أجب بـ This is …"}))

l03.append(speaking(
    f"{L}-S15", "Remember the word", "Say it in English.",
    accepted=["[(a|my)] friend"],
    near=[nm("(صديق|صديقة|صديقي)", "Say it in English."),
          nm("[(a|my)] friends", "One person: friend."),
          nm("[(a|my)] (name|Leo|Mia)", "صديق / صديقة is friend. Try again.")],
    no_match="It’s friend. Try saying it.", success="Yes: friend.",
    cue="صديق / صديقة", support_level="S0", loc={"prompt": "قلها بالإنجليزية."},
    note="Speech-first lexical recall from the required meaning taught in S04. Typed fallback is written recall. No acoustic claim."))

s = base(f"{L}-S05", "reorder", activity="AT-08", support="S1")
s.update({"prompt": "Mia is your friend. Introduce her.", "mode": "words",
          "items": ["friend", "Mia", "This", "my", "is"],
          "correct_orders": [["This", "is", "my", "friend", "Mia"]],
          "feedback_correct": "Yes. **This is my friend, Mia.**",
          "feedback_incorrect": "Start with This is, then my friend, then the name."})
s.update(ar(prompt="ميا صديقتك. عرّف بها."))
l03.append(s)

l03.append(speaking(
    f"{L}-S06", "Introduce your friend", "Introduce Leo to Alex. Say that he’s your friend.",
    accepted=["[(Hi|Hello|Good morning)] [Alex] This is my friend Leo [Alex]."],
    near=[nm("(Hi|Hello|Good morning) [Alex].", "Good greeting. Now introduce Leo and say he’s your friend."),
          nm("[(Hi|Hello|Good morning)] [Alex] This is Leo [Alex].", "Yes, that introduces Leo. Now say he’s your friend too: This is my friend, Leo."),
          nm("[(Hi|Hello|Good morning)] [Alex] This my friend Leo.", "Add is: This is my friend, Leo."),
          nm("[(Hi|Hello|Good morning)] [Alex] This is [my friend] {name}.", "Check your role card: your friend is Leo."),
          nm(f"[(Hi|Hello|Good morning)] [Alex] {NAME_FORMS} Leo.", "That says you are Leo. Introduce your friend: This is my friend, Leo."),
          nm("[My friend] Leo.", "Say it in a sentence: This is my friend, Leo.")],
    no_match="Say: **This is my friend, Leo.**", success="Good. You introduced Leo as your friend.",
    partner=("Good morning.", "alex"), situation="Role-play: you are with your friend. You meet Alex.",
    role=[("Friend", "Leo")], support_level="S1",
    loc={"prompt": "عرّف ليو على أليكس، وقل إنه صديقك.", "situation": "تمثيل أدوار: أنت مع صديقك وتقابل أليكس."},
    note="Owner review 28 Nov: this targeted practice requires the full This is my friend, Leo. This is Leo. is valid English but doesn’t complete the task, so it gets encouraging incomplete-task feedback. (S12 still accepts This is Mia.) Alex greets with Good morning (L05 recycling)."))

s = base(f"{L}-S16", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "Mia introduces Alex",
          "situation": "Mia is with her friend Alex. She introduces him to you.",
          "goal": "Reply to Alex.",
          "phrase_bank": [],
          "turns": [char("mia", "Hi. This is my friend, Alex."),
                    char("alex", "Nice to meet you."),
                    learner("reply to Nice to meet you",
                            [f"{GREET} [Alex] Nice to meet you [too] [Alex].", "You too [Alex].",
                             f"(Hi|Hello) [Alex]. {NAME_FORMS} {{name}}. Nice to meet you [too]."],
                            [nm("(Hi|Hello) [Alex].", "Good. Now reply to Nice to meet you: Nice to meet you, too."),
                             nm("(What's|What is) your name?", "Mia already said his name: Alex. Reply to him: Nice to meet you, too."),
                             nm("This is [my friend] {name}.", "Mia introduced Alex to you. Reply to him: Nice to meet you, too."),
                             nm("Too.", "Say the whole reply: Nice to meet you, too.")],
                            "Reply: **Nice to meet you, too.**")],
          "feedback_success": "You practised replying when someone is introduced to you.",
          "allow_retry": True, "text_fallback": True,
          "authoring_note": "The reply role from L02 (S11). Ends on the learner's reply; no closing line needed. The opening role (Nice to meet you first) is practised in the S12 scenario."})
s.update(ar(situation="ميا مع صديقها أليكس، وتعرّفك عليه.", goal="رُدّ على أليكس."))
l03.append(s)

l03.append(card(f"{L}-S17", "To recognise", "Welcome, Leo.", "maya", "أهلًا بك يا ليو.",
                example=("Welcome to the community centre.", "maya"), example_highlight=["Welcome to"],
                note="Say Welcome to someone who is new here. Welcome to + a place: Welcome to the community centre.",
                loc={"note": "قل Welcome لشخص جديد في المكان. ومع اسم المكان: Welcome to the community centre، أي أهلًا بك في المركز المجتمعي."}))

s = base(f"{L}-S11", "ai_setup", cta="Start conversation", support="S2")
s.update({"title": "Introduce your friend", "scenario_id": "A1-C01-AI-01",
          "useful_language": ["Nice to meet you.", "This is my friend, …"]})
s.update(ar(title="عرّف صديقك"))
l03.append(s)

s = base(f"{L}-S12", "ai_conversation", cta="Continue", support="S2")
s.update({"scenario_id": "A1-C01-AI-01"})
l03.append(s)

s = base(f"{L}-S18", "recap", cta="Finish lesson")
s.update({"title": "Today you learned",
          "items": ["This is my friend, Mia.", "Nice to meet you.", "Nice to meet you, too. · You too.",
                    "Who is this? · Welcome, Leo.", "friend = صديق / صديقة"]})
l03.append(s)

scenario = {
    "id": "A1-C01-AI-01", "mode": "practice", "band": "A1-Early", "title": "Introduce your friend",
    "situation": "You are with your friend Mia. You meet Alex in the evening.",
    "learner_role": "Mia’s friend. You meet Alex for the first time.",
    "goal": "Your friend is Mia. Say you’re happy to meet Alex, then introduce Mia.",
    "characters": [{"id": "alex", "role": "Meets the learner and Mia for the first time. Friendly; short, slow sentences."},
                   {"id": "mia", "role": "The learner's friend. Speaks once, after the learner introduces her."}],
    "support_level": "S2",
    "allowed_language": ["Hi.", "Hello.", "Good evening.", "I'm …", "My name is …", "Nice to meet you.",
                         "Nice to meet you, too.", "You too.", "Who is this?", "This is my friend, …", "This is …"],
    "forbidden_topics": ["countries", "jobs", "age", "how are you", "goodbyes"],
    "turns": [
        char("alex", "Good evening. I'm Alex.", "greet and give his name"),
        learner("say you're happy to meet Alex",
                [f"[(Hi|Hello|Good evening)] [Alex] [{NAME_FORMS} {{name}}] Nice to meet you [Alex]."],
                [nm("(Hi|Hello|Good evening) [Alex].", "Good greeting. Now say you’re happy to meet Alex."),
                 nm(f"[(Hi|Hello|Good evening)] [Alex] {NAME_FORMS} {{name}}.", "Good. Now say you’re happy to meet Alex."),
                 nm("[(Hi|Hello|Good evening)] [Alex] [I'm {name}] Nice to meet you too [Alex].", "Alex hasn’t said Nice to meet you yet, so leave out too: Nice to meet you."),
                 nm("Good (morning|afternoon) [Alex] [Nice to meet you [Alex]].", "It’s evening: Good evening, or just Hi. Then say Nice to meet you."),
                 nm("This is [my friend] Mia.", "Wait for Alex’s question. First say you’re happy to meet him.")],
                "Say: **Nice to meet you.**"),
        char("alex", "Nice to meet you, too. Who is this?", "return the acknowledgement and ask about Mia"),
        learner("introduce your friend Mia",
                ["[Alex] This is [my friend] Mia [Alex]."],
                [nm("[Alex] This my friend Mia.", "Add is: This is my friend, Mia."),
                 nm("[My friend] Mia.", "Say it in a sentence: This is my friend, Mia."),
                 nm(f"{NAME_FORMS} Mia.", "You aren’t Mia. Introduce your friend: This is my friend, Mia."),
                 nm("[Alex] This is [my friend] {name}.", "Check the goal: your friend is Mia.")],
                "Say: **This is my friend, Mia.**"),
        char("alex", "Nice to meet you, Mia.", "greet Mia"),
        char("mia", "Nice to meet you, too.", "reply"),
    ],
    "off_script": [{"when": "the learner introduces Mia before saying Nice to meet you",
                    "response": "the hint asks for Nice to meet you first (scripted practice, fixed order)"},
                   {"when": "the learner is silent or says something unrelated", "response": "show the hint; offer Skip this line after two misses"}],
    "success_criteria": ["learner said Nice to meet you to Alex", "learner introduced Mia (This is my friend, Mia or This is Mia)"],
    "not_required": ["the learner's own name", "a greeting before Nice to meet you"],
    "feedback_success": "You practised meeting Alex and introducing your friend Mia.",
    "can_do_rubric": {"3": "both required turns matched with no support beyond replay",
                      "2": "both required turns matched after one hint",
                      "1": "both required turns matched only after the model",
                      "0": "one or more required turns never matched"},
    "feedback_examples": {"strength": ["You introduced your friend clearly."],
                          "improvement": [{"when": "no introduction matched", "text": "Introduce your friend with **This is my friend, Mia.**"},
                                          {"when": "no acknowledgement matched", "text": "When someone tells you their name, say **Nice to meet you.**"}]},
}

l03_lesson = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 4, "kind": "lesson",
    "title": "Introducing a Friend",
    "learner_promise": "Introduce a friend to someone new.",
    "micro_objective": "Introduce an assigned friend with This is my friend, [name].; say Nice to meet you when meeting someone and reply Nice to meet you, too when someone is introduced.",
    "estimated_minutes": 12, "support_range": ["S0", "S2"],
    "target_language": {"core": ["friend", "This is my friend, [name]."], "exposure": [],
                        "supporting": ["This is [name].", "Who is this?", "Welcome, [name].", "Welcome to [place]."]},
    "recycled_language": ["A1-C01-L02: Nice to meet you. / Nice to meet you, too. / You too.",
                          "A1-C01-L01: Hi. / Hello. / I'm [name].", "A1-C01-L05: Good morning. / Good evening."],
    "completion": {"title": "Nice work!", "ability": "You practised introducing a friend and meeting someone new.",
                   "recap": ["This is my friend, Mia.", "Nice to meet you.", "Nice to meet you, too.", "friend = صديق / صديقة"],
                   "next_preview": "Next: correct a mistaken name.", "cta": "Continue to Lesson 5"},
    "ai_scenarios": [scenario],
    "screens": l03,
}

# ---------------------------------------------------------------------------------------------
# A1-C01-L06 · Correcting a Mistaken Name (position 5); all ids new.
# ---------------------------------------------------------------------------------------------
L = "A1-C01-L06"
l06 = []

s = base(f"{L}-S01", "lesson_opening", cta="Start")
s.update({"eyebrow": "Chapter 1 · Lesson 5", "title": "Correcting a Mistaken Name",
          "subtitle": "Correct your name and respond politely.",
          "image": {"id": "a1-c01-l06-s01-hero", "aspect": "3:2",
                    "brief": "At a name-badge table in the community centre, Mia smiles and points to herself while Alex looks a little embarrassed. Badges are blank. No text in the image.",
                    "characters": ["mia", "alex"]},
          "features": ["Correct a name", "Say sorry", "Accept an apology"]})
s.update(ar(subtitle="صحّح اسمك وردّ بلطف."))
l06.append(s)

s = base(f"{L}-S02", "situation")
s.update({"title": "The wrong name",
          "context": "At the name-badge table. Alex says hello to Mia, but he uses the wrong name: Nora.",
          "image": {"id": "a1-c01-l06-s02-badge-table", "aspect": "3:2",
                    "brief": "A name-badge table in the community centre; Alex greets Mia with a wave, Mia gently corrects him. Badges are blank. No text in the image.",
                    "characters": ["alex", "mia"]},
          "lines": [line("alex", "Hi, Nora."), line("mia", "My name's Mia, not Nora."),
                    line("alex", "I'm sorry."), line("mia", "That's OK.")]})
s.update(ar(context="عند طاولة بطاقات الأسماء، يحيّي أليكس ميا لكنه يناديها باسم خطأ: نورا."))
l06.append(s)

l06.append(card(f"{L}-S03", "New phrase", "I'm sorry.", "alex", "أنا آسف / أنا آسفة",
                target_highlight=["sorry"], example=("Sorry.", "alex"),
                note="Sorry. is a short way to say it.",
                loc={"note": "Sorry وحدها طريقة قصيرة لقولها."}))
l06.append(card(f"{L}-S04", "New phrase", "My name's Mia, not Nora.", "mia", "اسمي ميا، وليس نورا.",
                target_highlight=["Mia", "Nora"], example=("My name is Mia, not Nora.", "mia"), example_highlight=["name is"],
                note="First the right name, then not and the wrong name.",
                loc={"note": "الاسم الصحيح أولًا، ثم not والاسم الخطأ."}))
l06.append(card(f"{L}-S05", "New phrase", "That's OK.", "mia", "لا بأس (لا مشكلة)",
                example=("That's OK, Alex.", "mia"),
                note="Say this to accept an apology, when someone says sorry to you.",
                loc={"note": "قلها لتقبل الاعتذار، عندما يقول لك أحدهم sorry."}))

s = base(f"{L}-S06", "choice", activity="AT-13", support="S0")
s.update({"prompt": "Listen to Alex. Choose a reply.",
          "stimulus": {"audio": {"text": "I'm sorry.", "speaker": "alex"}},
          "options": [opt("That's OK.", True, "Yes. Alex said sorry, and That’s OK. accepts it."),
                      opt("I'm Leo.", False, "This gives a name. Alex said sorry: reply That’s OK."),
                      opt("What's your name?", False, "This asks for a name. Alex said sorry: reply That’s OK.")],
          "transcript_after": True, "max_replays": None})
s.update(ar(prompt="استمع إلى أليكس واختر ردًّا."))
l06.append(s)

s = base(f"{L}-S07", "choice", activity="AT-16", support="S0")
s.update({"prompt": "Listen. Which name is correct?",
          "stimulus": {"audio": {"text": "My name is Maya, not Mia.", "speaker": "maya"}},
          "options": [opt("Maya", True, "Yes. The right name comes first: Maya. Mia is the wrong name."),
                      opt("Mia", False, "Mia is the wrong name: it comes after not. The right name is Maya."),
                      opt("Nora", False, "You didn’t hear Nora. The right name comes first: Maya.")],
          "transcript_after": True, "max_replays": None,
          "authoring_note": "Owner review 28 Nov: new listening content (not the S02/S04 line). The audio button is labelled generically and the transcript appears only after answering, so nothing on screen gives the name away."})
s.update(ar(prompt="استمع. أي اسم هو الصحيح؟"))
l06.append(s)

s = base(f"{L}-S08", "notice", activity="AT-11", support="S1")
s.update({"title": "The right name first",
          "explanation": "Say the **right name** first. Then say **not** and the wrong name.",
          "examples": [{**say("My name's Mia, not Nora.", "mia"), "highlight": ["Mia"], "label": "Right name"},
                       {**say("My name's Mia, not Nora.", "mia"), "highlight": ["not Nora"], "label": "Not + wrong name"},
                       {**say("My name's Mia, not Nora.", "mia"), "highlight": ["'", ","], "label": "Apostrophe ( ' ) and comma ( , )"},
                       {**say("I'm Mia, not Nora.", "mia"), "highlight": ["I'm Mia"], "label": "Also correct"}],
          "image": None})
s.update(ar(explanation="قل الاسم الصحيح أولًا، ثم not والاسم الخطأ."))
l06.append(s)

s = base(f"{L}-S09", "reorder", activity="AT-08", support="S1")
s.update({"prompt": "Your name is Leo. Someone calls you Alex. Correct the name.", "mode": "words",
          "items": ["not", "Leo", "My", "Alex", "name's"],
          "correct_orders": [["My", "name's", "Leo", "not", "Alex"]],
          "feedback_correct": "Yes. **My name's Leo, not Alex.**",
          "feedback_incorrect": "Your name is Leo: say it first, then not and the wrong name."})
s.update(ar(prompt="اسمك ليو، وناداك أحدهم أليكس. صحّح الاسم."))
l06.append(s)

s = base(f"{L}-S10", "text_input", activity="AT-07", support="S2")
s.update({"title": "Write a correction",
          "prompt": "Your name is Mia. Someone wrote Maya. Write a correction.",
          "stimulus": None,
          "support": {"kind": "frame", "text": "My name's ___, not ___."},
          "secondary_text": "Check the capital letters, any apostrophe, the comma and the full stop.",
          "feedback_success": "Well done! Check the capital letters, any apostrophe, the comma and the full stop.",
          "allow_retry": True,
          "accepted": [f"(My name's|My name is|I'm|I am) Mia not Maya."],
          "near_misses": [nm("(My name's|My name is|I'm|I am) Maya not Mia.", "The right name comes first: My name’s Mia, not Maya."),
                          nm("(My name's|My name is|I'm|I am) Mia.", "Good. Now add not and the wrong name: …, not Maya."),
                          nm("My name Mia not Maya.", "Add ’s: My name’s Mia, not Maya."),
                          nm("Mia not Maya.", "Write the whole sentence: My name’s Mia, not Maya.")],
          "feedback_no_match": "Write: **My name's Mia, not Maya.**",
          "authoring_note": "Typed construction with self-review of written conventions. The matcher ignores case and punctuation: no strict orthography claim."})
s.update(ar(prompt="اسمك ميا، وكتب أحدهم مايا. اكتب تصحيحًا."))
l06.append(s)

l06.append(speaking(
    f"{L}-S11", "Correct Alex", "Correct Alex.",
    accepted=[f"[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Mia not Leo."],
    near=[nm("[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Leo not Mia.", "Your name comes first: My name’s Mia, not Leo."),
          nm("[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Mia.", "Good. Now add not and the wrong name: …, not Leo."),
          nm("Mia.", "Yes, Mia. Practise the whole correction: My name’s Mia, not Leo."),
          nm("[I'm] Sorry.", "Alex made the mistake. Correct your name: My name’s Mia, not Leo."),
          nm("(My name's|My name is|I'm|I am) {name} not Leo.", "Check your role card: your name is Mia.")],
    no_match="Say: **My name's Mia, not Leo.**", success="Good. You corrected your name.",
    partner=("Hi, Leo.", "alex"), situation="Role-play: Alex uses the wrong name.",
    role=[("Name", "Mia")], support_level="S1",
    loc={"prompt": "صحّح لأليكس.", "situation": "تمثيل أدوار: أليكس يناديك باسم خطأ."},
    note="I'm Mia, not Leo. is accepted as a natural correction; the models teach My name’s … , not …"))

s = base(f"{L}-S12", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "Fix the name",
          "situation": "Role-play: Alex uses the wrong name for you.",
          "goal": "Correct your name, accept Alex’s apology and reply to him.",
          "phrase_bank": [],
          "turns": [char("alex", "Hi, Maya."),
                    learner("correct the name",
                            [f"[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Mia not Maya."],
                            [nm("[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Maya not Mia.", "Your name comes first: My name’s Mia, not Maya."),
                             nm("[(Hi|Hello)] [Alex] (My name's|My name is|I'm|I am) Mia.", "Good. Now add not and the wrong name: …, not Maya."),
                             nm("Mia.", "Yes, Mia. Say the whole correction."),
                             nm("(Hi|Hello) [Alex].", "Alex used the wrong name. Correct it first.")],
                            "Say: **My name's Mia, not Maya.**"),
                    char("alex", "I'm sorry."),
                    learner("accept the apology",
                            ["(That's|That is|It's|It is) (OK|okay) [Alex].", "No problem [Alex]."],
                            [nm("[I'm] sorry.", "Alex said sorry, not you. Reply: That’s OK."),
                             nm("(Thanks|Thank you).", "Alex said sorry. Tell him it’s fine: That’s OK."),
                             nm("Not bad [(thanks|thank you)].", "Not bad answers How are you? Here, say That’s OK."),
                             nm("(I'm|I am) (OK|okay|fine|good).", "That says how you are. Alex said sorry: That’s OK.")],
                            "Say: **That's OK.**"),
                    char("alex", "Nice to meet you, Mia."),
                    learner("reply to Nice to meet you",
                            ["Nice to meet you [too] [Alex].", "You too [Alex]."],
                            [nm(f"{NAME_FORMS} Mia.", "Alex knows your name now. Reply: Nice to meet you, too."),
                             nm("That's OK.", "Alex said Nice to meet you. Reply: Nice to meet you, too."),
                             nm("Too.", "Say the whole reply: Nice to meet you, too.")],
                            "Reply: **Nice to meet you, too.**")],
          "feedback_success": "You practised correcting your name, accepting an apology and replying to Alex.",
          "allow_retry": True, "text_fallback": True,
          "role": {"facts": [{"label": "Name", "value": "Mia"}]},
          "authoring_note": "Three required moves; the third recycles the L02 reply. No phrase bank."})
s.update(ar(situation="تمثيل أدوار: أليكس يناديك باسم خطأ.", goal="صحّح اسمك، واقبل اعتذار أليكس، ثم رُدّ عليه."))
l06.append(s)

s = base(f"{L}-S13", "guided_exchange", activity="AT-30", support="S1")
s.update({"title": "Say sorry",
          "situation": "Role-play: you called Mia by the wrong name.",
          "goal": "Say sorry to Mia.",
          "phrase_bank": [],
          "turns": [char("mia", "My name's Mia, not Maya."),
                    learner("apologise",
                            ["[Oh] [I'm] sorry [Mia].", "[Oh] [I'm] sorry [Mia]. Nice to meet you [Mia]."],
                            [nm("(That's|That is|It's|It is) (OK|okay).", "You made the mistake this time, so say sorry: I’m sorry."),
                             nm("Nice to meet you [Mia].", "First say sorry for the wrong name: I’m sorry."),
                             nm(f"{NAME_FORMS} {{name}}.", "Mia corrected her name. Say sorry: I’m sorry."),
                             nm("(Hi|Hello) Mia.", "Good, you used her name. Now say sorry: I’m sorry.")],
                            "Say: **I'm sorry.**"),
                    char("mia", "That's OK.")],
          "feedback_success": "You practised saying sorry for a wrong name.",
          "allow_retry": True, "text_fallback": True,
          "role": {"facts": [{"label": "Her name", "value": "Mia"}, {"label": "You said", "value": "Maya"}]},
          "authoring_note": "The other role: the learner made the mistake. Only the apology is required."})
s.update(ar(situation="تمثيل أدوار: ناديت ميا باسم خطأ.", goal="اعتذر لميا."))
l06.append(s)

s = base(f"{L}-S14", "recap", cta="Finish lesson")
s.update({"title": "Today you learned",
          "items": ["My name's Mia, not Nora.", "I'm sorry. · Sorry.", "That's OK.", "sorry = آسف / آسفة"]})
l06.append(s)

l06_lesson = {
    "schema_version": "lc-lesson/0.2", "id": L, "chapter_id": "A1-C01", "position": 5, "kind": "lesson",
    "title": "Correcting a Mistaken Name",
    "learner_promise": "Correct your name and respond politely.",
    "micro_objective": "Correct a mistaken name with My name’s X, not Y.; apologise with I’m sorry. and accept an apology with That’s OK.",
    "estimated_minutes": 11, "support_range": ["S0", "S2"],
    "target_language": {"core": ["sorry", "I'm sorry.", "My name's [name], not [name].", "That's OK."], "exposure": [],
                        "supporting": ["Sorry.", "My name is [name], not [name]."]},
    "recycled_language": ["A1-C01-L01: I'm [name]. / My name is [name]. / My name's [name].",
                          "A1-C01-L02: What's your name? / Nice to meet you, too.", "A1-C01-L05: Not bad. / I'm OK. (contrast with That's OK.)"],
    "completion": {"title": "Nice work!", "ability": "You practised correcting a name, saying sorry and accepting an apology.",
                   "recap": ["My name's Mia, not Nora.", "I'm sorry.", "That's OK."],
                   "next_preview": "Next: finish a conversation.", "cta": "Continue to Lesson 6"},
    "screens": l06,
}

# ---------------------------------------------------------------------------------------------
# Answer tests. Keys: "<screen id>", "<screen id>#<turn>", "<scenario id>#<turn>".
# ---------------------------------------------------------------------------------------------
T3, T6 = "A1-C01-L03", "A1-C01-L06"
tests = {
    f"{T3}-S15": {"accept": ["friend", "my friend", "a friend"], "near": ["صديق", "صديقة", "friends", "name"], "none": ["Hello.", "family"]},
    f"{T3}-S06": {"accept": ["This is my friend, Leo.", "Hi, Alex. This is my friend, Leo.", "Good morning. This is my friend Leo.",
                             "Alex, this is my friend, Leo."],
                  "near": ["This is Leo.", "Good morning, Alex. This is Leo.", "This my friend Leo.", "This is my friend Mia.", "This is Mia.", "I'm Leo.", "My name is Leo.", "Good morning, Alex.",
                           "Hi.", "My friend Leo."],
                  "none": ["Nice to meet you.", "Goodbye."]},
    f"{T3}-S16#2": {"accept": ["You too.", "Nice to meet you, too.", "Nice to meet you too, Alex.", "Nice to meet you.", "Hi, Alex. Nice to meet you, too.",
                               "Hi. I'm Sam. Nice to meet you."],
                    "near": ["Hi, Alex.", "What's your name?", "This is my friend, Leo.", "Too."], "none": ["Goodbye.", "I'm sorry."]},
    "A1-C01-AI-01#1": {"accept": ["Nice to meet you.", "Hi, Alex. Nice to meet you.", "Good evening, Alex. Nice to meet you.",
                                  "Hello. I'm Sam. Nice to meet you.", "Nice to meet you, Alex."],
                       "near": ["Hi, Alex.", "Good evening.", "Hi. I'm Sam.", "Nice to meet you, too.", "Good morning. Nice to meet you.",
                                "This is my friend Mia."],
                       "none": ["Goodbye.", "How are you?"]},
    "A1-C01-AI-01#3": {"accept": ["This is my friend Mia.", "This is my friend, Mia.", "This is Mia.", "Alex, this is my friend Mia."],
                       "near": ["I am Mia.", "This is my friend Leo.", "This my friend Mia.", "Mia.", "My friend Mia."],
                       "none": ["Nice to meet you.", "Who is this?"]},
    f"{T6}-S10": {"accept": ["My name's Mia, not Maya.", "My name is Mia, not Maya.", "my name is mia not maya", "I'm Mia, not Maya."],
                  "near": ["My name's Maya, not Mia.", "My name's Mia.", "My name Mia, not Maya.", "Mia, not Maya."],
                  "none": ["I'm sorry.", "Maya."]},
    f"{T6}-S11": {"accept": ["My name's Mia, not Leo.", "My name is Mia not Leo", "I'm Mia, not Leo.", "Hi, Alex. My name's Mia, not Leo."],
                  "near": ["My name's Leo, not Mia.", "Mia.", "My name is Mia.", "Sorry.", "I'm sorry.", "My name's Nora, not Leo."],
                  "none": ["That's OK.", "Hello."]},
    f"{T6}-S12#1": {"accept": ["My name's Mia, not Maya.", "My name is Mia, not Maya.", "Hi, Alex. I'm Mia, not Maya."],
                    "near": ["My name's Maya, not Mia.", "I'm Mia.", "Mia.", "Hi, Alex."], "none": ["That's OK.", "Sorry."]},
    f"{T6}-S12#3": {"accept": ["That's OK.", "That is OK.", "It's OK, Alex.", "That's okay.", "No problem."],
                    "near": ["I'm sorry.", "Sorry.", "Thanks.", "Not bad.", "I'm OK.", "I'm fine."], "none": ["Hello.", "Goodbye."]},
    f"{T6}-S12#5": {"accept": ["Nice to meet you, too.", "You too.", "Nice to meet you.", "Nice to meet you too, Alex."],
                    "near": ["I'm Mia.", "My name is Mia.", "That's OK.", "Too."], "none": ["Goodbye.", "Sorry."]},
    f"{T6}-S13#1": {"accept": ["Sorry.", "I'm sorry.", "I'm sorry, Mia.", "Oh, sorry.", "Sorry, Mia. Nice to meet you."],
                    "near": ["That's OK.", "Nice to meet you.", "My name's Leo.", "Hi, Mia."], "none": ["Goodbye.", "Thank you."]},
}

for name, lesson in [("A1-C01-L03.json", l03_lesson), ("A1-C01-L06.json", l06_lesson)]:
    (OUT / name).write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(OUT / "answer_tests_A1-C01-batch2.json").write_text(json.dumps(tests, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"wrote {OUT}: L03 {len(l03)} screens, L06 {len(l06)} screens, {sum(len(v['accept']) + len(v['near']) + len(v['none']) for v in tests.values())} answer cases")
