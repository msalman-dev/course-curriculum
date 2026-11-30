"""Focused corrections from the owner's review of the A1-C02 topic refactor and Batch B v1.1 (29 Nov 2026).

Applies only the changes listed in REVIEW.md, starting from the backup taken before this pass
(00-project/backups/2026-11-29-before-c02-review-fixes/), so it can be re-run:
- L08-S05: Arabic labels (no شخصان); L08-S12: English explanation; L08-S14: the learner is in the group;
- L09-S31: a fresh mixed-role pair in Room A; L09-S27: practice facts Teachers + Room B;
- the chapter's title, can-do, learner goal and completion text;
- the answer-test entries of L09-S27 and L09-S31.
Every other screen, id and test entry is asserted unchanged. L04, L07 and Batch A files are not touched.
Writes CHANGES.json and TEST_FIXTURE_CHANGES.json beside this script.

Run: python3 -I 00-project/imports/2026-11-29-owner-review-c02-refactor-and-batch-b-v11/apply_review_fixes.py
"""
import copy
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
BK = ROOT / '00-project/backups/2026-11-29-before-c02-review-fixes'
NOTE = 'Owner review fix (29 Nov 2026, 00-project/imports/2026-11-29-owner-review-c02-refactor-and-batch-b-v11/)'


def load(p):
    return json.loads(p.read_text(encoding='utf-8'))


def save(p, d, indent):
    p.write_text(json.dumps(d, ensure_ascii=False, indent=indent) + '\n', encoding='utf-8')


changes = []


def record(sid, field, before, after, why):
    changes.append({'id': sid, 'field': field, 'before': before, 'after': after, 'why': why})


def note(s, text):
    s['authoring_note'] = (s.get('authoring_note', '') + ('; ' if s.get('authoring_note') else '') + f'{NOTE}: {text}')


# ── L08 ──────────────────────────────────────────────────────────────────────────────────────────
l08 = load(BK / 'data/a1_ch2_lesson_08.json')
l08_before = copy.deepcopy(l08)
S = {s['id']: s for s in l08['screens']}

s = S['A1-C02-L08-S05']
labels = {'a student': 'طالب واحد', 'students': 'طلاب: اثنان أو أكثر', 'a teacher': 'معلم واحد', 'teachers': 'معلمون: اثنان أو أكثر'}
before = [e['label'] for e in s['examples']]
for e in s['examples']:
    e['label'] = labels[e['text']]
record(s['id'], 'examples[].label', before, [e['label'] for e in s['examples']], 'Owner: شخصان (two people) was misleading; the plural means two or more. Use the student/teacher meanings.')
before = s['localizations']['ar']['explanation']
s['localizations']['ar']['explanation'] = 'لشخصين أو أكثر: students أو teachers، دون a.'
record(s['id'], 'localizations.ar.explanation', before, s['localizations']['ar']['explanation'], 'Aligned with the English "For two or more" and the new labels.')
note(s, 'Arabic labels give the student/teacher meanings; the plural label says two or more.')

s = S['A1-C02-L08-S12']
before = s['explanation']
s['explanation'] = 'Use you to ask the group. Use we to answer for the group. Use the full form in a positive short answer.'
record(s['id'], 'explanation', before, s['explanation'], 'Owner wording.')
before = s['localizations']['ar']['explanation']
s['localizations']['ar']['explanation'] = 'استخدم you لتسأل المجموعة، واستخدم we لتجيب باسم المجموعة. استخدم الصيغة الكاملة في الإجابة القصيرة الموجبة: Yes, we are.'
record(s['id'], 'localizations.ar.explanation', before, s['localizations']['ar']['explanation'], 'Follows the new English explanation.')
note(s, 'explanation reworded by the owner.')

s = S['A1-C02-L08-S14']
before = s['prompt']
s['prompt'] = 'You are both students. Alex asks: Are you students?'
record(s['id'], 'prompt', before, s['prompt'], "Owner: make the learner's membership in the group explicit. Options and feedback unchanged.")
before = s['localizations']['ar']['prompt']
s['localizations']['ar']['prompt'] = 'أنت وزميلك طالبان، ويسألكما Alex. اختر الرد باسم المجموعة.'
record(s['id'], 'localizations.ar.prompt', before, s['localizations']['ar']['prompt'], 'Follows the new English prompt.')
note(s, 'prompt makes the learner part of the group.')

# ── L09 ──────────────────────────────────────────────────────────────────────────────────────────
l09 = load(BK / 'data/a1_ch2_lesson_09.json')
l09_before = copy.deepcopy(l09)
S = {s['id']: s for s in l09['screens']}

s = S['A1-C02-L09-S31']
old = copy.deepcopy(s)
s['accepted'] = ["(They're|They are) in Room A."]
s['near_misses'] = [
    {'pattern': "(They're|They are) (students|teachers).", 'feedback': 'Their roles are different. Give the shared room.'},
    {'pattern': "(We're|We are) in Room A.", 'feedback': 'Talk about the other people.'},
    {'pattern': "(They're|They are) in Room B.", 'feedback': 'Check the cards: both are in Room A.'},
]
s['role']['facts'] = [{'label': 'Visitor A', 'value': 'Student · Room A'}, {'label': 'Visitor B', 'value': 'Teacher · Room A'}]
for f in ('accepted', 'near_misses', 'role'):
    record(s['id'], f, old[f], s[f], 'Owner: a fresh fictional mixed-role pair, both in Room A (not the recurring Eli). "They\'re teachers." now gets the roles feedback too.')
note(s, 'fresh fictional pair Visitor A (student) / Visitor B (teacher), both in Room A.')

s = S['A1-C02-L09-S27']
old = copy.deepcopy(s)
s['accepted'] = [
    "(They're|They are) teachers and (they're|they are) in Room B.",
    "(They're|They are) in Room B and (they're|they are) teachers.",
    "(They're|They are) teachers and in Room B.",
    "(They're|They are) in Room B and teachers.",
]
s['near_misses'] = [
    {'pattern': "(They're|They are) teachers.", 'feedback': 'Add the room with and.'},
    {'pattern': "(They're|They are) in Room B.", 'feedback': 'Add their role with and.'},
    {'pattern': "(They're|They are) teachers. (They're|They are) in Room B.", 'feedback': 'Join the two facts with and.'},
    {'pattern': "(They're|They are) students and (they're|they are) in Room A.", 'feedback': 'That is the example. Use the card: teachers, Room B.'},
]
s['role']['facts'] = [{'label': 'Both roles', 'value': 'Teachers'}, {'label': 'Shared room', 'value': 'Room B'}]
for f in ('accepted', 'near_misses', 'role'):
    record(s['id'], f, old[f], s[f], 'Owner: practise new facts (Teachers, Room B), not the S26 model. Copying the model gets its own feedback.')
note(s, 'practice facts Teachers and Room B; the S26 model is a near miss.')

# ── Unchanged elsewhere ─────────────────────────────────────────────────────────────────────────
for new, old_l, touched in ((l08, l08_before, {'A1-C02-L08-S05', 'A1-C02-L08-S12', 'A1-C02-L08-S14'}),
                            (l09, l09_before, {'A1-C02-L09-S27', 'A1-C02-L09-S31'})):
    assert [s['id'] for s in new['screens']] == [s['id'] for s in old_l['screens']], 'screen ids or order changed'
    assert {k: v for k, v in new.items() if k != 'screens'} == {k: v for k, v in old_l.items() if k != 'screens'}
    for a, b in zip(new['screens'], old_l['screens']):
        if a['id'] not in touched:
            assert a == b, a['id']

# ── Chapter metadata ────────────────────────────────────────────────────────────────────────────
ch = load(BK / 'data/a1_ch2_chapter.json')
ch_before = copy.deepcopy(ch)
meta = {
    'title': 'Getting to Know People',
    'can_do': 'Exchange basic personal information, introduce people, and ask about and check facts about individuals and groups.',
    'learner_goal': 'Talk about yourself and other people, ask questions, and correct simple misunderstandings.',
}
for k, v in meta.items():
    record('A1-C02', k, ch[k], v, 'Owner wording.')
    ch[k] = v
comp = ch['completion']
new_comp = {
    'ability': "You've practised exchanging personal information and talking about individuals and groups.",
    'checklist': [
        "Say where you're from, with your city, country and role",
        'Ask and check personal facts with short answers',
        'Talk about yourself and your group with we',
        'Say a nationality and give facts about another person',
        'Introduce people and say what they share',
        'Ask about other people and correct simple misunderstandings',
    ],
}
record('A1-C02', 'completion.ability', comp['ability'], new_comp['ability'], 'Owner wording.')
record('A1-C02', 'completion.checklist', comp['checklist'], new_comp['checklist'],
       'Owner: remove the obsolete residence and spoken-language claims. Rewritten from the 13-lesson Architecture v1.1 outcomes (L10/L11 cover asking about and correcting others); for the owner to confirm.')
comp.update(new_comp)
assert ch['lessons'] == ch_before['lessons'], 'lesson ids or order changed'
assert {k: v for k, v in ch.items() if k not in (*meta, 'completion')} == {k: v for k, v in ch_before.items() if k not in (*meta, 'completion')}

# ── Answer tests ────────────────────────────────────────────────────────────────────────────────
tests = load(BK / 'tests/answer_tests_A1-C02.json')
tests_before = copy.deepcopy(tests)
tests['A1-C02-L09-S31'] = {
    'accept': ["They're in Room A.", 'They are in Room A.', 'they are in room a', "They're in Room A", 'They’re in Room A.'],
    'near': ["They're students.", "They're teachers.", 'They are students.', "We're in Room A.", "They're in Room B."],
    'none': ['Room A.', "She's in Room A.", "They're in Room B and Room A."],
    'feedback': {
        "They're students.": 'Their roles are different. Give the shared room.',
        "They're teachers.": 'Their roles are different. Give the shared room.',
        'They are students.': 'Their roles are different. Give the shared room.',
        "We're in Room A.": 'Talk about the other people.',
        "They're in Room B.": 'Check the cards: both are in Room A.',
    },
    'guard_reject': tests_before['A1-C02-L09-S31']['guard_reject'],
    'guard_pass': ["Yes, they're in Room A.", "Yes, she's a teacher."],
}
tests['A1-C02-L09-S27'] = {
    'accept': [
        "They're teachers and they're in Room B.", 'They are teachers and they are in Room B.',
        "They're teachers and they are in Room B.", "They are teachers and they're in Room B.",
        "They're in Room B and they're teachers.", 'They are in Room B and they are teachers.',
        "They're teachers and in Room B.", 'They are teachers and in Room B.',
        "They're in Room B and teachers.", 'They are in Room B and teachers.',
        'they are in room b and they are teachers', "They're teachers and they're in Room B",
    ],
    'near': ["They're teachers.", "They're in Room B.", "They're teachers. They're in Room B.",
             "They're students and they're in Room A.", 'They are students and they are in Room A.'],
    'none': ["They're students and they're in Room B.", "They're teachers and they're in Room A.", 'Teachers and Room B.'],
    'feedback': {
        "They're teachers.": 'Add the room with and.',
        "They're in Room B.": 'Add their role with and.',
        "They're teachers. They're in Room B.": 'Join the two facts with and.',
        "They're students and they're in Room A.": 'That is the example. Use the card: teachers, Room B.',
        'They are students and they are in Room A.': 'That is the example. Use the card: teachers, Room B.',
    },
}
assert {k for k in tests} == {k for k in tests_before}
for k in tests:
    if k not in ('A1-C02-L09-S27', 'A1-C02-L09-S31'):
        assert tests[k] == tests_before[k], k
fixtures = [{'entry': k, 'before': tests_before[k], 'after': tests[k],
             'why': 'Follows the owner-directed screen change (REVIEW.md §3, L09).'} for k in ('A1-C02-L09-S27', 'A1-C02-L09-S31')]

# ── Write ───────────────────────────────────────────────────────────────────────────────────────
save(CH / 'data/a1_ch2_lesson_08.json', l08, 1)
save(CH / 'data/a1_ch2_lesson_09.json', l09, 1)
save(CH / 'data/a1_ch2_chapter.json', ch, 2)
save(CH / 'tests/answer_tests_A1-C02.json', tests, 1)
(HERE / 'CHANGES.json').write_text(json.dumps({'date': '2026-11-29', 'source': 'REVIEW.md', 'changes': changes}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(HERE / 'TEST_FIXTURE_CHANGES.json').write_text(json.dumps({'date': '2026-11-29', 'file': 'levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json',
    'changed_entries': fixtures, 'unchanged': 'every other entry is asserted identical'}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'{len(changes)} field changes; 2 test entries rebuilt')
