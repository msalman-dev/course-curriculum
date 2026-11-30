"""Answer tests for A1-C02 Batch C (L10, L11), added to the chapter's answer-test file.

Sources:
- source/ANSWER_TEST_SEEDS.csv, matcher layer: accept → accept; near_miss → near with the seed's exact
  feedback; reject → none. Choice and reorder (UI) seeds are browser checks (c02c_checks.mjs).
- every literal accepted string and near-miss example in the design (BATCH_C_DESIGN.json), so each
  literal example the design gives is proven against the patterns;
- added cases: curly apostrophes, lower case without punctuation, mixed full/contracted forms,
  wrong-intent questions and wrong pronouns (recorded in TEST_FIXTURE_CHANGES.json);
- source/SHORT_ANSWER_GUARD_TESTS.csv: the screen and turn rows as guard_reject / guard_pass on that
  screen or turn; the subject rows (he / she / they) on L10-S16, L10-S22 turn 3, L11-S12 and L11-S18 turn 2.
A design turn n is the n-th learner turn of the flattened `turns` (key "<screen>#<index in turns>").
Entries of other lessons are asserted unchanged.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/build_c02c_tests.py
"""
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SRC = HERE / 'source'
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
OUT = CH / 'tests/answer_tests_A1-C02.json'
before = json.loads(OUT.read_text(encoding='utf-8'))
tests = {k: v for k, v in before.items() if not k.startswith(('A1-C02-L10', 'A1-C02-L11'))}
assert tests == before, 'L10/L11 entries already present: this script builds them from scratch on the pre-Batch-C file'

screens = {}
for f in sorted((CH / 'data').glob('a1_ch2_lesson_1[01].json')):
    for s in json.loads(f.read_text(encoding='utf-8'))['screens']:
        screens[s['id']] = s
design = {a['id']: a for L in json.loads((SRC / 'BATCH_C_DESIGN.json').read_text(encoding='utf-8')) for a in L['activities']}


def key(screen, turn):
    if not turn:
        return screen
    learners = [i for i, t in enumerate(screens[screen]['turns']) if 'learner' in t]
    return f'{screen}#{learners[int(turn) - 1]}'


def spec(k):
    sid, _, idx = k.partition('#')
    s = screens[sid]
    return s['turns'][int(idx)]['learner'] if idx else s


entries = {}
origin = {}  # (key, list, input) → where the case came from


def add(k, kind, text, feedback=None, why='seed'):
    e = entries.setdefault(k, {'accept': [], 'near': [], 'none': [], 'feedback': {}})
    if text in e[kind]:
        return
    for other in ('accept', 'near', 'none'):
        assert text not in e[other], f'{k}: "{text}" in both {other} and {kind}'
    e[kind].append(text)
    if kind == 'near' and feedback is not None:
        e['feedback'][text] = feedback
    origin[(k, kind, text)] = why


# 1. Seeds (matcher layer).
for r in csv.DictReader((SRC / 'ANSWER_TEST_SEEDS.csv').open(encoding='utf-8-sig')):
    if r['layer'] != 'matcher':
        continue
    k = key(r['screen'], r['turn'])
    kind = {'accept': 'accept', 'near_miss': 'near', 'reject': 'none'}[r['expected']]
    add(k, kind, r['input'], r['feedback'] if kind == 'near' else None)

# 2. Every literal example in the design.
for sid, a in design.items():
    if sid not in screens:
        continue
    units = [(sid, '', a)] if 'turns' not in a else [(sid, str(i + 1), t) for i, t in enumerate(a['turns'])]
    for s_id, turn, u in units:
        if 'accepted' not in u:
            continue
        k = key(s_id, turn)
        for x in u['accepted']:
            add(k, 'accept', x, why='design literal accepted example')
        for nm in u.get('near_misses', []):
            add(k, 'near', nm['pattern'], nm['feedback'], why='design literal near-miss example')

# 3. Added cases.
EXTRA = {
    'A1-C02-L10-S07': {'accept': ['who’s he', 'WHO IS HE'], 'near': [('Who’s she?', 'Use he for this visitor.'), ("Where's he from?", 'Ask who he is, not where he is from.')], 'none': ['Is he a teacher?']},
    ('A1-C02-L10-S08', '1'): {'accept': ['who’s she'], 'near': [("Where's she from?", 'Ask who she is first.')], 'none': ['Who are they?']},
    ('A1-C02-L10-S08', '2'): {'accept': ["Where's Hana from", 'where is hana from'], 'near': [("Who's she?", 'You have her name. Ask about her country.')], 'none': ['Is she from Italy?']},
    'A1-C02-L10-S14': {'accept': ['is she from japan'], 'near': [("She's from Japan.", 'Make a question. Put is first.')], 'none': ['Where is she from?']},
    'A1-C02-L10-S16': {'accept': ['yes he is'], 'near': [("No, he's not.", 'Check the role.'), ("No, he isn't.", 'Check the role.')], 'none': ['Yes.']},
    'A1-C02-L10-S17': {'accept': ['no she’s not she’s from italy', "No, she isn't. She's from Italy"], 'near': [('No, she’s from China.', 'Check the card: Italy.')], 'none': ["She's from Italy."]},
    'A1-C02-L10-S18': {'accept': ['he’s not a student'], 'near': [("He's a student.", 'Say that the role is not correct.'), ("She's not a student.", 'Use he.')], 'none': ['He is a teacher.']},
    'A1-C02-L10-S20': {'accept': ['is she from italy'], 'near': [("She's from Italy.", 'Listen again to the question order.')], 'none': ['Is she Italian?']},
    ('A1-C02-L10-S21', '1'): {'accept': ['who’s he'], 'near': [("Where's he from?", 'Find his name first.')], 'none': []},
    ('A1-C02-L10-S21', '2'): {'accept': ["Where's Adam from?"], 'near': [("Who's he?", 'Ask about his country now.')], 'none': ['Is he from Egypt?']},
    ('A1-C02-L10-S21', '3'): {'accept': ['is adam a teacher'], 'near': [("He's a teacher.", 'Ask a question.')], 'none': ['Is he from Egypt?']},
    ('A1-C02-L10-S21', '4'): {'accept': ['He’s not from Japan. He’s from Egypt.', "No, he isn't. He is from Egypt"], 'near': [('No, he’s from Japan.', 'Check the country you found.')], 'none': ["He's from Egypt."]},
    ('A1-C02-L10-S22', '1'): {'accept': ['she’s sara'], 'near': [("I'm Sara.", 'Talk about the visitor, not yourself.')], 'none': ["She's a student."]},
    ('A1-C02-L10-S22', '2'): {'accept': ['No, she’s a student.'], 'near': [("No, she's not.", 'Add the correct role.')], 'none': ["She's a student."]},
    ('A1-C02-L10-S22', '3'): {'accept': ['yes she is'], 'near': [("No, she's not.", 'Check the nationality.')], 'none': ["She's Egyptian."]},
    'A1-C02-L11-S07': {'accept': ['who are they'], 'near': [("Who's he?", 'Ask about both visitors.')], 'none': ['Who are you?']},
    'A1-C02-L11-S11': {'accept': ['are they teachers'], 'near': [("They're teachers.", 'Make a question.')], 'none': ['Are they students?']},
    'A1-C02-L11-S12': {'accept': ['yes they are'], 'near': [("No, they're not.", 'Check their room.')], 'none': ['Yes.']},
    'A1-C02-L11-S13': {'accept': ['no they’re not they’re teachers', "No, they aren't. They are teachers"], 'near': [("No, we're teachers.", 'Talk about the other group.')], 'none': ["They're teachers."]},
    'A1-C02-L11-S14': {'accept': ['they’re not in room a'], 'near': [("They're in Room A.", 'Say the room is not correct.')], 'none': ["They're in Room B."]},
    ('A1-C02-L11-S17', '1'): {'accept': ['who are they'], 'near': [("Who's she?", 'Ask about both people.')], 'none': ['Where are they from?']},
    ('A1-C02-L11-S17', '2'): {'accept': ['where are they from'], 'near': [], 'none': ['Who are they?']},
    ('A1-C02-L11-S17', '3'): {'accept': ['are they teachers'], 'near': [], 'none': ['Are they students?']},
    ('A1-C02-L11-S17', '4'): {'accept': ['are they in room b'], 'near': [], 'none': ['Are they teachers?']},
    ('A1-C02-L11-S18', '1'): {'accept': ['no they’re not they’re students'], 'near': [("No, they're not.", 'Add the correct role.')], 'none': ["They're students."]},
    ('A1-C02-L11-S18', '2'): {'accept': ['yes they are'], 'near': [("No, they're not.", 'Check Group A’s country.')], 'none': []},
    ('A1-C02-L11-S18', '3'): {'accept': ['No, they’re in Room B.'], 'near': [("No, they're not.", 'Add the correct room.')], 'none': ["They're in Room B."]},
    ('A1-C02-L11-S18', '4'): {'accept': ['they’re sami and yusuf'], 'near': [("They're Rana and Noor.", 'Check Group B.')], 'none': ['Yusuf and Sami.']},
    'A1-C02-L11-S19': {'accept': ['they’re in room b'], 'near': [], 'none': ["We're in Room B."]},
}
for where, cases in EXTRA.items():
    k = key(*where) if isinstance(where, tuple) else where
    for x in cases['accept']:
        add(k, 'accept', x, why='added: case, punctuation, curly apostrophe or mixed form')
    for x, fb in cases['near']:
        add(k, 'near', x, fb, why='added: contraction variant of a design near miss')
    for x in cases['none']:
        add(k, 'none', x, why='added: a different intent or fact (no targeted feedback)')

# 4. Short-answer guard cases.
GUARD_AT = {'he': [key('A1-C02-L10-S16', '')], 'she': [key('A1-C02-L10-S22', '3')], 'they': [key('A1-C02-L11-S12', ''), key('A1-C02-L11-S18', '2')]}
for r in csv.DictReader((SRC / 'SHORT_ANSWER_GUARD_TESTS.csv').open(encoding='utf-8-sig')):
    targets = GUARD_AT[r['subject']]
    if r['note'].startswith('A1-C02-'):
        sid, _, rest = r['note'].partition(' ')
        turn = rest.split('turn ')[1].split(':')[0] if 'turn ' in rest and 'turn screen' not in rest else ''
        targets = [key(sid, turn)]
    for k in targets:
        e = entries.setdefault(k, {'accept': [], 'near': [], 'none': [], 'feedback': {}})
        lst = e.setdefault('guard_reject' if r['expected_guard'] == 'reject' else 'guard_pass', [])
        if r['input'] not in lst:
            lst.append(r['input'])

# Tidy: drop empty lists, keep the documented key order.
for k, e in entries.items():
    spec(k)  # exists
    tests[k] = {f: e[f] for f in ('accept', 'near', 'none', 'feedback', 'guard_reject', 'guard_pass') if e.get(f)}

for k in before:
    assert tests[k] == before[k], k
OUT.write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
added = [{'entry': k, 'list': kind, 'input': text, 'from': why} for (k, kind, text), why in origin.items() if not why == 'seed']
counts = {f: sum(len(e.get(f, [])) for k, e in tests.items() if k.startswith(('A1-C02-L10', 'A1-C02-L11'))) for f in ('accept', 'near', 'none', 'guard_reject', 'guard_pass')}
(HERE / 'TEST_FIXTURE_CHANGES.json').write_text(json.dumps({
    'date': '2026-11-30', 'file': str(OUT.relative_to(ROOT)), 'changed': 'new entries for A1-C02-L10 and L11 only; every other entry is asserted unchanged',
    'entries': sorted(k for k in tests if k.startswith(('A1-C02-L10', 'A1-C02-L11'))), 'counts': counts,
    'seeds': 'source/ANSWER_TEST_SEEDS.csv (matcher layer) and source/SHORT_ANSWER_GUARD_TESTS.csv',
    'beyond_seeds': added}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'{len([k for k in tests if k.startswith(("A1-C02-L10", "A1-C02-L11"))])} entries; {counts}')
