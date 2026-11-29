"""Answer tests for A1-C02 (29 Nov 2026): the frozen A1-C02-L01 reference tests, ChatGPT's Batch A
seeds (source/ANSWER_TEST_SEEDS.csv) and the cases Claude added (articles, contractions, wrong facts,
missing moves, wrong order, opposite order, known matcher limitations).

Seeds: `response` and `turn` rows become accept / near (with the exact feedback) / none cases; the
design's 1-based turn numbers become the 0-based turn index the test runner uses (turn 2 → #1).
`choice`, `matching` and `reorder` rows are UI cases, checked in the browser (lesson_checks.mjs,
c02_checks.mjs), not here. `limitation` rows are kept as what the matcher actually does today, and
listed in LIMITATIONS below so nobody reads them as success claims.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/build_c02_tests.py
"""
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json'

tests = json.loads((ROOT / '00-project/reference-lessons/v1.0/answer_tests_A1-C02.json').read_text(encoding='utf-8'))
reference_keys = set(tests)


def entry(key):
    return tests.setdefault(key, {'accept': [], 'near': [], 'none': []})


def add(key, accept=(), near=None, none=()):
    e = entry(key)
    for a in accept:
        if a not in e['accept']:
            e['accept'].append(a)
    for a, fb in (near or {}).items():
        if a not in e['near']:
            e['near'].append(a)
        if fb:
            e.setdefault('feedback', {})[a] = fb
    for a in none:
        if a not in e['none']:
            e['none'].append(a)


seeds = list(csv.DictReader((HERE / 'source/ANSWER_TEST_SEEDS.csv').open(encoding='utf-8-sig')))
ui_cases = 0
for r in seeds:
    if r['test_kind'] not in ('response', 'turn'):
        ui_cases += 1
        continue
    key = r['screen_id'] + (f'#{int(r["turn"]) - 1}' if r['turn'] else '')
    if r['expected'] == 'accepted':
        add(key, accept=[r['input']])
    elif r['expected'] == 'near_miss':
        add(key, near={r['input']: r['feedback'] or None})
    elif r['expected'] == 'no_match':
        add(key, none=[r['input']])
seed_cases = sum(len(v['accept']) + len(v['near']) + len(v['none']) for k, v in tests.items() if k not in reference_keys)

# ── Added cases ──────────────────────────────────────────────────────────────────────────────────
# Country articles: sentences need "the"; the bare word recall accepts the short forms.
add('A1-C02-L02-S28', accept=["i'm from the uk", 'I am from the United Kingdom'],
    near={'I am from UK.': 'Use the before UK.', "I'm from United Kingdom": 'Use the before United Kingdom.'}, none=["I'm from the US.", "I'm from Spain."])
add('A1-C02-L02-S42', accept=['I am from the US', "I'm from the united states."],
    near={'I am from US.': 'Use the before US.', "I'm from United States.": 'Use the before United States.'}, none=["I'm from the UK.", "I'm from Mexico."])
add('A1-C02-L02-S27', accept=['uk', 'The UK.'], none=['United States', 'England'])
add('A1-C02-L02-S26', accept=['us', 'The United States.'], none=['United Kingdom', 'America'])
add('A1-C02-L02-S37', accept=["i'm from ankara"], none=["I'm from Madrid.", "I'm from the Ankara."])
add('A1-C02-L02-S38', accept=['I am from Turkey'], none=["I'm from the Turkey.", "I'm from Spain."])
# Exchange: wrong fact, missing move, wrong order.
add('A1-C02-L02-S39#1', accept=["I'm from Madrid. Where are you from?"], none=["I'm from Cairo. And you?", 'And you? I\'m from Madrid.', 'Where are you from?'])
add('A1-C02-L02-S39#3', accept=['Nice to meet you, too, Leo.'], none=["I'm from Australia.", 'Goodbye.'])
# Short-answer normalisation: "I'm"/"you're" are expanded, so these pass today (limitation, see below).
add('A1-C02-L03-S21', accept=['Yes, I am', "Yes, I'm."], none=['No, I am not.', "I'm from Japan."])
add('A1-C02-L03-S44#1', accept=['Yes, I am. Are you a student?', "Yes, I'm. And you?"], none=['And you? Yes, I am.', 'No, I am not. And you?'])
add('A1-C02-L03-S37#3', accept=['Yes you are', "Yes, you're."], none=['No, you are not in Room B.', 'Yes.'])
add('A1-C02-L03-S37#1', accept=["No, you're not."], none=['No.', 'You are in Room B.'])
add('A1-C02-L03-S25', accept=['No, I am not. I am from China.', "No I'm from China"],
    near={"No, I'm not.": 'Good. Now give the correct country.', 'No, I am from Japan.': 'Check your country: China.'}, none=["I'm from China. No.", "No, I'm from Brazil."])
add('A1-C02-L03-S26', accept=["No, I'm not. I'm a student."], near={'No, I am student.': 'Use a before student.'}, none=["No, I'm a teacher.", 'A student.'])
add('A1-C02-L03-S31', accept=['You are not in Room A'], near={"You're in Room A.": 'The visitor is in Room B. Use not.'}, none=["You aren't in Room B.", 'Room B.'])
add('A1-C02-L03-S36#1', accept=["Yes, I'm Mia.", 'That is right.'], none=["Yes, I'm Maya.", 'Hello.'])
add('A1-C02-L03-S36#3', accept=["No, I'm not. I'm from Mexico."], none=["No, I'm from Italy.", "No, I'm from Spain.", 'Mexico.'])
add('A1-C02-L03-S36#5', accept=['OK. Are you a teacher?'], none=['Are you a student?', 'Are you from Mexico?'])
add('A1-C02-L03-S30', accept=['am i in room a'], none=['Am I in Room B?', 'Room A?'])
add('A1-C02-L03-S20', accept=['are you alex'], none=['Are you Leo?', 'Alex?'])
add('A1-C02-L03-S43', accept=['That is right'], near={'Right?': 'Use the full expression: That’s right.'}, none=["That's left."])
add('A1-C02-L06-S26', accept=["I'm a student. I'm Leo.", "I'm a student. My name is Leo.", "i'm leo. i'm a student."],
    none=["I'm Mia. I'm a student.", "I'm Leo. I'm a teacher.", 'Leo student.'])
add('A1-C02-L06-S27#1', accept=["My name's Mia. I'm a student.", "I'm Mia. I am a student."], none=["I'm Leo. I'm a student.", "I'm Mia. I'm a teacher.", "I'm a student. I'm Mia."])
add('A1-C02-L06-S27#3', none=["I'm a student.", 'I am here.'])
add('A1-C02-L06-S24', near={'I am a student.': 'Use you when speaking to Leo.'}, none=["You're a teacher.", 'Student.'])
add('A1-C02-L06-S29', accept=['You are Leo'], near={'You are Maya.': 'The name on the card is Leo.'}, none=['Leo.', "You're Mia."])
add('A1-C02-L06-S09', accept=['I am a teacher'], near={'I am teacher.': 'Use a before teacher.'}, none=["You're a teacher.", 'Teacher.'])
add('A1-C02-L06-S06', near={'معلم': 'Say it in English.'})
add('A1-C02-L03-S35', near={'معلمة': 'Say it in English.'})
# Open slot: shape only (limitation, see below).
add('A1-C02-L02-S40', accept=["I'm from Japanese.", 'I am from Cairo.'], near={'I from Egypt.': 'Add am or use I’m.'}, none=['Hello.'])

for v in tests.values():
    for k in ('accept', 'near', 'none'):
        v.setdefault(k, [])

LIMITATIONS = {
    "A1-C02-L03-S21 \"Yes, I'm.\"": "accepted: the matcher expands I'm to I am, so the wrong short answer passes. Taught explicitly (S14, S23) and recognised in S39; a strict short-answer guard is a future matcher capability.",
    "A1-C02-L03-S44#1 \"Yes, I'm. And you?\"": 'accepted, same cause.',
    "A1-C02-L03-S37#3 \"Yes, you're.\"": "accepted: you're expands to you are.",
    "A1-C02-L02-S40 \"I'm from Japanese.\"": 'accepted: {place} is an open slot; it checks the sentence shape, not geography or the word class.',
}

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(HERE / 'TEST_LIMITATIONS.json').write_text(json.dumps(LIMITATIONS, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
total = sum(len(v['accept']) + len(v['near']) + len(v['none']) for v in tests.values())
ref = sum(len(tests[k]['accept']) + len(tests[k]['near']) + len(tests[k]['none']) for k in reference_keys)
print(f'wrote {OUT.relative_to(ROOT)}: {total} cases ({ref} L01 reference, {seed_cases} from seeds, {total - ref - seed_cases} added); {ui_cases} UI seed rows left to browser checks')
