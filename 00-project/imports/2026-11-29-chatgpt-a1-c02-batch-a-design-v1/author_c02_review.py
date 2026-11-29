"""A1-C02 Batch A, owner review refinements (29 Nov 2026): L02, L06, L03 + legacy L04/L05 positions.

Reads the backup taken before this round (00-project/backups/2026-11-29-before-c02-batch-a-refinements/),
applies the owner's focused refinements and writes import-ready copies to staging-review/, plus the
updated answer tests and the change records. Provenance only; the live files are the source of truth.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/author_c02_review.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
BASE = ROOT / '00-project/backups/2026-11-29-before-c02-batch-a-refinements'
OUT = HERE / 'staging-review'
OUT.mkdir(exist_ok=True)
NOTE = 'Owner review of A1-C02 Batch A (29 Nov 2026)'
changes, fixtures = [], []


def load(name):
    return json.loads((BASE / name).read_text(encoding='utf-8'))


def by_id(lesson):
    return {s['id'].rsplit('-', 1)[1]: s for s in lesson['screens']}


def say(text, speaker):
    return {'text': text, 'audio': {'text': text, 'speaker': speaker}}


def note(screen, what):
    old = screen.get('authoring_note')
    screen['authoring_note'] = f'{old} {NOTE}: {what}' if old else f'{NOTE}: {what}'


def instruct(turn, en, ar):
    turn['learner']['instruction'] = en
    turn['learner']['localizations'] = {'ar': {'instruction': ar}}


# ── Legacy lessons: positions only ──────────────────────────────────────────────────────────────
legacy = {}
for name, pos in (('a1_ch2_lesson_04.json', 7), ('a1_ch2_lesson_05_checkpoint.json', 13)):
    lesson = load(name)
    old = lesson['position']
    lesson['position'] = pos
    legacy[name] = lesson
    changes.append((lesson['id'], f'position {old} → {pos} (Architecture v1.1 order); content unchanged, legacy lesson awaiting revision'))

# ── A1-C02-L02 ───────────────────────────────────────────────────────────────────────────────────
l02 = load('a1_ch2_lesson_02.json')
S = by_id(l02)
P = 'A1-C02-L02'
s12 = S['S12']
s12['layout'] = 'profile'
s12['image'] = None
for m in s12['models']:
    for line, fact in zip(m['lines'], ['City', 'Country']):
        line['fact'] = fact
note(s12, 'profile layout: compact visitor selectors, then the selected visitor\'s city and country, each with its own sentence and audio; the generic card picture removed.')
changes.append((f'{P}-S12', 'layout profile (name selectors; City → "I\'m from Cairo.", Country → "I\'m from Egypt." with audio); picture removed'))
S['S24']['layout'] = 'pairs'
changes.append((f'{P}-S24', 'layout pairs: each long name paired with its short form (United Kingdom → UK, United States → US); examples, audio and highlights unchanged'))
s39 = S['S39']
s39['goal'] = 'Meet a visitor.'
s39['localizations']['ar']['goal'] = 'قابل زائرًا.'
instruct(s39['turns'][1], 'Give your city and ask back.', 'اذكر مدينتك واسأل بالمثل.')
instruct(s39['turns'][3], 'Respond politely.', 'ردّ بلطف.')
changes.append((f'{P}-S39', 'concise goal "Meet a visitor."; per-turn instructions "Give your city and ask back." / "Respond politely." (optional Arabic); answers unchanged'))
note(S['S40'], 'personal, unscored practice: the {place} slot checks the sentence shape only, never geography or grammar.')
changes.append((f'{P}-S40', 'unchanged content; authoring note: the open slot checks sentence shape only'))
l02['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l02['screens']]

# ── A1-C02-L06 ───────────────────────────────────────────────────────────────────────────────────
l06 = load('a1_ch2_lesson_06.json')
S = by_id(l06)
P = 'A1-C02-L06'
old02 = S['S02']
S['S02'] = {
    'id': f'{P}-S02', 'type': 'dialogue', 'activity_type': None, 'support_level': None, 'scored': False, 'critical': False, 'cta': 'Continue',
    'title': old02['title'], 'instruction': None, 'image': old02['image'], 'lines': old02['lines'],
    'localizations': {'ar': {'title': 'اليوم الأول في الفصل'}},
    'authoring_note': f'{NOTE}: situation → dialogue: the context line that repeated the title and the dialogue\'s facts is gone (a situation requires one); picture, lines and audio kept; optional Arabic title.',
}
changes.append((f'{P}-S02', 'type situation → dialogue: redundant context removed; picture, two lines, audio kept; optional Arabic title'))
s21 = S['S21']
s21['layout'] = 'perspective'
s21['image'] = None
s21['participants'] = [
    {'speaker': 'maya', 'facts': [{'label': 'Role', 'value': 'Student'}]},
    {'speaker': 'alex', 'facts': [{'label': 'Role', 'value': 'Teacher'}]},
]
contrast = {c['text']: c for c in s21.pop('contrast')}
for m in s21['models']:
    m['facts'] = []
    m['contrast'] = [contrast['I am a student.']] if m['id'] == 'maya' else [contrast['You are a student.'], contrast["You're Maya."]]
note(s21, 'perspective layout: Maya (student) and Alex (teacher) with fixed facts, the speaker marked and an arrow to the addressee; full forms beside their own model.')
changes.append((f'{P}-S21', 'layout perspective: participants Maya (Role: Student), Alex (Role: Teacher); "I am a student." with Maya\'s model, "You are a student." and "You\'re Maya." with Alex\'s; picture removed'))
s25 = S['S25']
s25['options'] = [o for o in s25['options'] if o['text'] in ('Student', 'Teacher')]
changes.append((f'{P}-S25', 'options Student / Teacher only ("Name: Mia" removed)'))
s27 = S['S27']
name = "((I'm|I am) Mia|My (name's|name is) Mia)"
polite = '(Nice to meet you[, too] [Alex]|You too [Alex])'
s27['goal'] = 'Meet your teacher.'
s27['localizations']['ar']['goal'] = 'قابل معلّمك.'
s27['turns'] = [
    {'speaker': 'alex', **say("Hello. I'm Alex. I'm a teacher. And you?", 'alex')},
    {'learner': {'move': 'give name and role', 'required': True,
                 'accepted': [f"{name}. (I'm|I am) a student.", f"(I'm|I am) a student. {name}."],
                 'near_misses': [
                     {'pattern': f'{name}.', 'feedback': 'Good. Now give your role.'},
                     {'pattern': "(I'm|I am) a student.", 'feedback': 'Good. Give your name too.'},
                     {'pattern': f"{name}. (I'm|I am) student.", 'feedback': 'Use a before student.'},
                     {'pattern': f"{name}. (I'm|I am) a teacher.", 'feedback': 'Check your role card: you are a student.'},
                     {'pattern': "(I'm|I am|My name's|My name is) {name}. (I'm|I am) a student.", 'feedback': 'Check your role card: your name is Mia.'},
                 ],
                 'feedback_no_match': "Say: I'm Mia. I'm a student.",
                 'instruction': 'Give your name and role.', 'localizations': {'ar': {'instruction': 'اذكر اسمك ودورك.'}}}},
    {'speaker': 'alex', **say('Nice to meet you, Mia.', 'alex')},
    {'learner': {'move': 'say new here and respond politely', 'required': True,
                 'accepted': [f"(I'm|I am) new here. {polite}.", f"{polite}. (I'm|I am) new here."],
                 'near_misses': [
                     {'pattern': "(I'm|I am) new here.", 'feedback': 'Good. Now respond politely: Nice to meet you, too.'},
                     {'pattern': f'{polite}.', 'feedback': 'Good. Now say you are new here.'},
                     {'pattern': f"(I'm|I am) new. [{polite}.]", 'feedback': 'Add here: I’m new here.'},
                     {'pattern': f"(I'm|I am) here. [{polite}.]", 'feedback': 'Add new: I’m new here.'},
                 ],
                 'feedback_no_match': "Say: I'm new here. Nice to meet you, too.",
                 'instruction': 'Say you are new here and respond politely.', 'localizations': {'ar': {'instruction': 'قل إنك جديد هنا وردّ بلطف.'}}}},
]
note(s27, 'revised turns: Alex introduces himself and asks back; the learner gives name and role (either order), then says they are new here and responds politely (either order). All three functions stay required.')
changes.append((f'{P}-S27', 'turns revised as suggested (Alex: "Hello. I\'m Alex. I\'m a teacher. And you?" / "Nice to meet you, Mia."), per-turn instructions, goal "Meet your teacher."; either order accepted'))
l06['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l06['screens']]

# ── A1-C02-L03 ───────────────────────────────────────────────────────────────────────────────────
l03 = load('a1_ch2_lesson_03.json')
S = by_id(l03)
P = 'A1-C02-L03'
S['S13']['layout'] = 'visitor_card'
S['S13']['image'] = None
note(S['S13'], 'visitor card layout: Name, Country and Role rows; choosing a row reveals its question and answer; picture removed.')
changes.append((f'{P}-S13', 'layout visitor_card (rows Name / Country / Role, each revealing its Q and A); picture removed'))
s22 = S['S22']
s22['layout'] = 'profile'
s22['image'] = None
for m in s22['models']:
    for line in m['lines']:
        line['fact'] = m['facts'][0]['label']
note(s22, 'profile layout: name selectors, the correct detail, then the question and correction.')
changes.append((f'{P}-S22', 'layout profile (Maya: Country Egypt; Leo: Role Teacher, each with its question and correction); picture removed'))
s14 = S['S14']
s14['layout'] = 'pairs'
s14['examples'][0]['highlight'] = ["You're"]
changes.append((f'{P}-S14', 'layout pairs: "You\'re a student." → "Are you a student?" (You\'re / Are you marked), then the answer; explanation and audio unchanged'))
S['S42']['example'] = None
changes.append((f'{P}-S42', 'example removed (it repeated the target)'))
S['S17']['prompt'] = 'Say it in English.'
S['S17']['localizations']['ar']['prompt'] = 'قلها بالإنجليزية.'
changes.append((f'{P}-S17', 'prompt "Say it in English."'))
s27 = S['S27']
s27['examples'] = [e for e in s27['examples'] if e['text'] != 'Room A. Room B.']
s27['facts'] = [{'label': 'Room', 'meaning': 'الغرفة A', 'value': 'A'}, {'label': 'Room', 'meaning': 'الغرفة B', 'value': 'B'}]
s27['fact_style'] = 'door'
s27['image'] = None
note(s27, 'two labelled doors drawn as UI (Room A, Room B, with required meanings); the blank-door picture and the combined "Room A. Room B." example removed; the three question/answer models kept.')
changes.append((f'{P}-S27', 'doors Room A / Room B as UI text (notice facts, door style) with الغرفة A / الغرفة B; combined example and blank picture removed; Q/A models and audio kept'))
s28 = S['S28']
s28['layout'] = 'perspective'
s28['image'] = None
s28['participants'] = [
    {'speaker': 'maya', 'facts': [{'label': 'Location', 'value': 'Room B'}]},
    {'speaker': 'alex', 'facts': []},
]
c28 = s28.pop('contrast')
for m in s28['models']:
    m['facts'] = []
    if m['id'] == 'host':
        m['meaning'] = 'لا، لستِ في الغرفة A. أنتِ في الغرفة B.'
        m['contrast'] = c28
note(s28, 'perspective layout: Maya (in Room B) and Alex, the speaker marked, an arrow to the addressee; the two same-meaning forms with Alex\'s model; host meaning updated.')
changes.append((f'{P}-S28', 'layout perspective (Maya: Location Room B; Alex); same-meaning rows with the host model; host meaning → لا، لستِ في الغرفة A. أنتِ في الغرفة B.; picture removed'))
for sid, steps in (('S36', [('Confirm your name.', 'أكد اسمك.'), ('Correct your country.', 'صحّح بلدك.'), ('Ask if Alex is a teacher.', 'اسأل أليكس إن كان معلّمًا.'), ('Respond politely.', 'ردّ بلطف.')]),
                   ('S37', [('Say no.', 'قل لا.'), ('Say yes.', 'قل نعم.'), ('Say goodbye.', 'ودّع.')])):
    learners = [t for t in S[sid]['turns'] if 'learner' in t]
    for t, (en, ar) in zip(learners, steps):
        instruct(t, en, ar)
    changes.append((f'{P}-{sid}', 'per-turn instructions: ' + ' / '.join(en for en, _ in steps) + ' (optional Arabic); turns and answers unchanged'))
l03['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l03['screens']]

# ── Answer tests ─────────────────────────────────────────────────────────────────────────────────
tests = json.loads((BASE / 'answer_tests_A1-C02.json').read_text(encoding='utf-8'))
for k in ('A1-C02-L06-S27#1', 'A1-C02-L06-S27#3', 'A1-C02-L06-S27#5'):
    if k in tests:
        fixtures.append((k, f'replaced (S27 turns revised); was {json.dumps(tests.pop(k), ensure_ascii=False)}'))
tests['A1-C02-L06-S27#1'] = {
    'accept': ["I'm Mia. I'm a student.", 'My name is Mia. I am a student.', "My name's Mia. I'm a student.", "I'm a student. I'm Mia.", "I am a student. My name is Mia."],
    'near': ["I'm Mia.", "I'm a student.", "I'm Mia. I'm student.", "I'm Mia. I'm a teacher.", "I'm Sara. I'm a student."],
    'none': ['Nice to meet you.', "I'm new here."],
    'feedback': {"I'm Mia.": 'Good. Now give your role.', "I'm a student.": 'Good. Give your name too.', "I'm Mia. I'm a teacher.": 'Check your role card: you are a student.', "I'm Sara. I'm a student.": 'Check your role card: your name is Mia.'},
}
tests['A1-C02-L06-S27#3'] = {
    'accept': ["I'm new here. Nice to meet you, too.", 'I am new here. Nice to meet you.', "Nice to meet you, too, Alex. I'm new here.", "You too. I'm new here.", "I'm new here. You too."],
    'near': ["I'm new here.", 'Nice to meet you, too.', "I'm new. Nice to meet you.", "I'm here. Nice to meet you, too."],
    'none': ["I'm a student.", 'Goodbye.'],
    'feedback': {"I'm new here.": 'Good. Now respond politely: Nice to meet you, too.', 'Nice to meet you, too.': 'Good. Now say you are new here.'},
}
fixtures.append(('A1-C02-L06-S27#1/#3', 'new fixtures: name + role in either order, wrong name, wrong role, missing role/name; new here + polite response in either order, each missing, new/here incomplete; exact feedback'))
# Preview short-answer guard (separate from the app-matcher cases, which keep their limitation entries).
tests['A1-C02-L03-S21']['guard_reject'] = ["Yes, I'm.", "yes i'm", "Yes, I’m!", "Yes I'm"]
tests['A1-C02-L03-S21']['guard_pass'] = ['Yes, I am.', 'Yes, I’m a student.', "No, I'm not.", "Yes, I'm Mia."]
tests['A1-C02-L03-S44#1']['guard_reject'] = ["Yes, I'm. And you?", "yes i'm, and you?"]
tests['A1-C02-L03-S44#1']['guard_pass'] = ['Yes, I am. And you?', 'Yes, I am. Are you a student?']
tests['A1-C02-L03-S37#3']['guard_reject'] = ["Yes, you're.", 'yes you’re', "Yes, you're!"]
tests['A1-C02-L03-S37#3']['guard_pass'] = ['Yes, you are.', "Yes, you're in Room B."]
tests['A1-C02-L03-S36#1'].setdefault('guard_reject', []).append("Yes, I'm.")
fixtures.append(('A1-C02-L03-S21, S44#1, S37#3, S36#1', 'preview guard cases added (guard_reject / guard_pass, straight and curly apostrophes); the app-matcher limitation cases stay as they were'))

for name, doc in (('A1-C02-L02.json', l02), ('A1-C02-L06.json', l06), ('A1-C02-L03.json', l03), ('A1-C02-L04.json', legacy['a1_ch2_lesson_04.json']), ('A1-C02-L05.json', legacy['a1_ch2_lesson_05_checkpoint.json'])):
    (OUT / name).write_text(json.dumps(doc, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'answer_tests_A1-C02.json').write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'CHANGES.json').write_text(json.dumps(changes, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'TEST_FIXTURE_CHANGES.json').write_text(json.dumps(fixtures, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'wrote {OUT}: {len(changes)} changes, {len(fixtures)} fixture changes')
