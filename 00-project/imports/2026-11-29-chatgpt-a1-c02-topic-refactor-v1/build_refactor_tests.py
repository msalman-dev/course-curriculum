"""Answer tests after the A1-C02 topic-policy refactor (29 Nov 2026).

Starts from the tests before the refactor (backup) and:
1. removes the entries of retired screens (archived activities) — recorded in TEST_FIXTURE_CHANGES.json;
2. Batch A: rebuilds only the entries of revised screens/turns (L02-S37, S38, S39#1; L03-S36#3, S40) from
   source/BATCH_A_CHANGED_TEST_SEEDS.csv plus adapted added cases. Pattern-syntax seeds are expanded into
   every concrete learner input. Unchanged entries (incl. the guard cases) stay byte-for-byte;
3. Batch B: replaces all v1 entries with ones built from source/BATCH_B_ANSWER_TEST_SEEDS-v1.1.csv plus the
   added cases (mixed contractions, punctuation, wrong facts, wrong pronoun, missing parts, either order,
   guard), adapted to the v1.1 facts.
Seed mapping as before: accept → accept; reject_or_incomplete → near with the seed's exact feedback (or none
when it is the screen's no-match message; a bare "Yes, we're." is a guard case and a recorded matcher
limitation); reject → none; choice / matching / reorder rows → browser checks.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/build_refactor_tests.py
"""
import csv
import itertools
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
OUT = CH / 'tests/answer_tests_A1-C02.json'
BASE = json.loads((ROOT / '00-project/backups/2026-11-29-before-topic-refactor/answer_tests_A1-C02.json').read_text(encoding='utf-8'))
BATCH_B = ('A1-C02-L08', 'A1-C02-L07', 'A1-C02-L04', 'A1-C02-L09')
REBUILD_A = {'A1-C02-L02-S37', 'A1-C02-L02-S38', 'A1-C02-L02-S39#1', 'A1-C02-L03-S36#3', 'A1-C02-L03-S40'}

screens = {}
for f in sorted((CH / 'data').glob('a1_ch2_lesson_*.json')):
    for s in json.loads(f.read_text(encoding='utf-8'))['screens']:
        screens[s['id']] = s
retired = {a['screen_id'] for a in json.loads((CH / 'archive/a1_ch2_topic_refactor_retired_2026-11-29.json').read_text(encoding='utf-8'))['activities']}


def spec(key):
    sid, _, turn = key.partition('#')
    s = screens[sid]
    return s['turns'][int(turn)]['learner'] if turn else s


def expand(pattern):
    """Every concrete input a pattern stands for: (a|b) alternatives and [optional] parts."""
    def alts(text):
        out, depth, cur = [], 0, ''
        for ch in text:
            if ch in '([':
                depth += 1
            elif ch in ')]':
                depth -= 1
            if ch == '|' and depth == 0:
                out.append(cur)
                cur = ''
            else:
                cur += ch
        return out + [cur]

    def go(text):
        m = re.search(r'[(\[]', text)
        if not m:
            return [text]
        i, depth = m.start(), 0
        for j in range(i, len(text)):
            depth += text[j] in '(['
            depth -= text[j] in ')]'
            if depth == 0:
                break
        inner, head, tail = text[i + 1:j], text[:i], text[j + 1:]
        options = [o for a in alts(inner) for o in go(a)] + ([''] if text[i] == '[' else [])
        return [h + o + t for h, o, t in itertools.product([head], options, go(tail))]
    tidy = lambda x: re.sub(r'\s+', ' ', x).replace(' .', '.').replace(' ?', '?').replace(' ,', ',').strip()
    return sorted({tidy(x) for x in go(pattern)})


changes = {'retired_entries': {}, 'batch_a_rebuilt': {}, 'batch_b_replaced': sorted(k for k in BASE if k.split('-S')[0] in BATCH_B)}
tests = {}
for k, v in BASE.items():
    sid = k.split('#')[0]
    if sid in retired:
        changes['retired_entries'][k] = v
    elif k.split('-S')[0] in BATCH_B:
        continue
    elif k in REBUILD_A:
        changes['batch_a_rebuilt'][k] = {'before': v}
    else:
        tests[k] = v


def entry(key):
    spec(key)
    return tests.setdefault(key, {'accept': [], 'near': [], 'none': []})


def add(key, accept=(), near=None, none=(), guard_reject=(), guard_pass=()):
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
    for k, vals in (('guard_reject', guard_reject), ('guard_pass', guard_pass)):
        for a in vals:
            if a not in e.setdefault(k, []):
                e[k].append(a)


LIMITATIONS = {}
UI = {'correct_choice', 'incorrect_choice', 'complete_match', 'reject_duplicate_or_missing_pair', 'correct_order', 'incorrect_order'}


def seed_rows(path, keys_allowed=None):
    ui = n = 0
    for r in csv.DictReader(path.open(encoding='utf-8-sig')):
        s = screens[r['screen_id']]
        if s['type'] in ('choice', 'reorder', 'matching') or r['expected'] in UI:
            ui += 1
            continue
        key = r['screen_id'] + (f'#{2 * int(r["turn"]) - 1}' if r['turn'] else '')
        if keys_allowed is not None and key not in keys_allowed:
            continue
        inputs = expand(r['input']) if re.search(r'[(\[|]', r['input']) else [r['input']]
        for inp in inputs:
            n += 1
            if r['expected'] == 'accept':
                add(key, accept=[inp])
            elif r['expected'] == 'reject':
                add(key, none=[inp])
            elif inp.strip().lower().replace('’', "'").rstrip('.') in ("yes, we're", "yes we're"):
                add(key, accept=[inp], guard_reject=[inp])
                LIMITATIONS[f'{key} "{inp}"'] = "accepted by the app's matcher (we're expands to we are); the preview guard rejects it before matching."
            elif r['feedback'] == spec(key)['feedback_no_match']:
                add(key, none=[inp])
            else:
                add(key, near={inp: r['feedback']})
    return ui, n


# ── Batch A revised screens ──────────────────────────────────────────────────────────────────────
ui_a, n_a = seed_rows(HERE / 'source/BATCH_A_CHANGED_TEST_SEEDS.csv', REBUILD_A)
add('A1-C02-L02-S37', accept=["i'm from osaka"], none=['Blue bananas', "I'm from Rome.", "I'm from the Osaka."])
add('A1-C02-L02-S38', accept=['I am from Japan'], none=['Blue bananas', "I'm from the Japan.", "I'm from Italy."])
add('A1-C02-L02-S39#1', none=['Blue bananas', "I'm from Cairo. And you?", "And you? I'm from Rome.", 'Where are you from?'])
add('A1-C02-L03-S36#3', accept=["No, I'm from Egypt.", 'No, I am from Egypt.'], none=['Blue bananas', "No, I'm from Italy.", "No, I'm from Japan.", 'Egypt.'])
add('A1-C02-L03-S40', none=['Blue bananas', 'Are you from Italy?', 'Are you Egyptian?'])
for k in REBUILD_A:
    changes['batch_a_rebuilt'][k]['after'] = tests[k]

# ── Batch B v1.1 ─────────────────────────────────────────────────────────────────────────────────
ui_b, n_b = seed_rows(HERE / 'source/BATCH_B_ANSWER_TEST_SEEDS-v1.1.csv')
# L08
add('A1-C02-L08-S10', accept=['we are students', "WE'RE STUDENTS!"], near={"We're student.": 'Use students for two people.', 'I am a student.': 'Speak for both of you.'}, none=["We're teachers.", 'Students.'])
add('A1-C02-L08-S11', accept=['we are from japan'], near={"We're from Egypt.": 'Check the card: your group is from Japan.'}, none=["We're Japanese.", 'Japan.'])
add('A1-C02-L08-S15', near={"No, we aren't.": 'Check the card: you are students.'}, none=['Yes.', "Yes, we're teachers."],
    guard_reject=["Yes, we're.", 'Yes we’re', "Yes, we're. And you?", "yes, we're!"], guard_pass=['Yes, we are.', "Yes, we're students.", "No, we're not."])
add('A1-C02-L08-S17', accept=["No, we aren't teachers. We're students.", 'No, we are not teachers. We are students.', "no we're not we're students"],
    near={"No, we're not teachers.": 'Now give the correct role.'}, none=["No, we're teachers.", "We're students. No."])
add('A1-C02-L08-S18', accept=['We are not from Japan', "we're not from japan."], near={"I'm not from Japan.": 'Speak for the group.'}, none=["We aren't from Italy.", 'Not Japan.'])
add('A1-C02-L08-S20', accept=['are we in room a'], none=['Are we in Room B?', 'Room A?'])
add('A1-C02-L08-S21', accept=["No, you're not. You're in Room B.", 'no you are in room b'],
    near={"No, you're not.": 'Now give the correct room: Room B.', 'Yes, you are.': 'Check the card: the visitors are in Room B.', "No, we're not in Room A.": 'You are outside the group. Use you.'},
    none=["No, you're in Room A.", 'Room B.'], guard_reject=["Yes, you're.", 'Yes you’re', "Yes, you're. And you?"], guard_pass=["Yes, you're a teacher.", "No, you aren't."])
add('A1-C02-L08-S23', accept=['we are from china', "We're from China"], near={"We're Chinese.": 'Write the country: China.'}, none=["We're from Japan.", 'China.'])
add('A1-C02-L08-S26', accept=['are you students'], near={"You're students.": 'Make it a question: start with Are you.'}, none=['Are you teachers?', 'Students?'])
add('A1-C02-L08-S27', accept=['No, we are not', "no, we aren't"], near={'Yes, we are.': 'Check the card: you are students, not teachers.'}, none=['No.', "No, they aren't."])
add('A1-C02-L08-S24#1', accept=["We're students.", "No, we aren't teachers. We're students."], near={'No, I am a student.': 'Speak for both of you.'}, none=["No, we're teachers.", 'Students.'])
add('A1-C02-L08-S24#3', accept=['Yes, we are from Italy'], near={"No, we aren't.": 'Check the card: your group is from Italy.'}, none=["Yes, we're from Japan.", 'Italy.'],
    guard_reject=["Yes, we're.", "yes we're"], guard_pass=["Yes, we're from Italy.", 'Yes, we are.'])
add('A1-C02-L08-S24#5', accept=['are we in room a'], near={'Are you in Room A?': 'Ask about your own group.'}, none=['Are we in Room B?'])
add('A1-C02-L08-S24#7', accept=['Nice to meet you, too, Alex.', 'You too, Alex.'], near={'Nice to meet.': 'Finish the expression: Nice to meet you.'}, none=['Goodbye.'])
# L07 (unchanged lesson)
add('A1-C02-L07-S09', near={'ياباني': 'Say it in English.', 'يابانية': 'Say it in English.'}, none=['Chinese'])
add('A1-C02-L07-S16', near={'أسترالي': 'Say it in English.'}, none=['Austrian'])
add('A1-C02-L07-S29', accept=["What's your nationality?", 'what is your nationality'], near={'Are you Mia?': 'Ask about nationality: What nationality are you?'}, none=['What is your name?', 'Nationality?'])
add('A1-C02-L07-S31', accept=['i am chinese', "I'm Chinese"], near={"I'm from China.": 'That gives the country. Write the nationality.', "I'm China.": 'Use the nationality: Chinese.'}, none=["I'm Japanese.", 'Chinese.'])
add('A1-C02-L07-S32#1', accept=["What's your nationality?"], none=['What is your name?'])
add('A1-C02-L07-S32#3', accept=['i am brazilian'], none=["I'm Egyptian.", 'Brazilian.'])
add('A1-C02-L07-S32#5', accept=['I am from Japan'], near={"I'm Japanese.": 'Give your country, not a nationality.'}, none=["I'm from Egypt.", 'Japan.'])
add('A1-C02-L07-S25', none=['Egypt', 'China'])
add('A1-C02-L07-S27', none=['Japan'])
# L04
add('A1-C02-L04-S10', accept=['she is from egypt'], near={"She's Egyptian.": 'Give the country: Egypt.'}, none=["She's from Brazil.", 'Egypt.'])
add('A1-C02-L04-S11', accept=['he is brazilian'], none=["He's Egyptian.", 'Brazilian.'])
add('A1-C02-L04-S25', accept=['he is a teacher'], near={"She's a teacher.": 'Check the card: Daniel is he.', 'He is teacher.': 'Use a before teacher.'}, none=["He's a student.", 'Teacher.'])
add('A1-C02-L04-S26', accept=['she is japanese'], near={"She's from Japan.": 'Write the nationality: Japanese.', "He's Japanese.": 'Check the card: Emma is she.'}, none=["She's Chinese.", 'Japanese.'])
add('A1-C02-L04-S28#1', accept=["She's Nora. She is a teacher."], near={'This is Nora.': 'Add her role.', "She's a teacher.": 'Add her name.', "He's Nora. He's a teacher.": 'Check the card: Nora is she.'}, none=["She's Emma. She's a teacher.", "She's Nora. She's a student."])
add('A1-C02-L04-S28#3', near={"She's from Italy.": 'Add her nationality.', "She's Australian.": 'Add her country.'}, none=["She's from Australia. She's Italian.", "She's from Italy. She's Japanese."])
add('A1-C02-L04-S28#5', accept=['This is Eli. He is a student.'], near={'This is Eli.': 'Add his role.', "She's Eli. She's a student.": 'Check the card: Eli is he.'}, none=["He's Eli. He's a teacher."])
add('A1-C02-L04-S28#7', accept=['He is Egyptian. He is from Egypt.'], near={"He's Egyptian.": 'Add his country.'}, none=["He's from Brazil. He's Brazilian.", "She's from Egypt. She's Egyptian."])
# L09
add('A1-C02-L09-S18', accept=['these are my friends leo and mia'], near={'This is my friend, Leo.': 'Introduce both friends.', 'This is Mia and Leo.': 'That is a natural introduction. Here practise These are.'}, none=['These are my friends.', 'Leo and Mia.'])
add('A1-C02-L09-S23', accept=['They are from the United Kingdom', "they're from the uk"], near={"They're from the US.": 'Check the card: they are from the UK.', 'They are from United Kingdom.': 'Use the before UK.'}, none=['The UK.', "They're from Japan."])
add('A1-C02-L09-S25', accept=['they are teachers'], near={"They're teacher.": 'Use teachers for more than one person.'}, none=["They're students.", 'Teachers.'])
add('A1-C02-L09-S27', accept=['they are in room a and they are students', "They're students and they're in Room A"],
    near={"They're in Room A.": 'Add their role with and.', "They're students. They're in Room A.": 'Join the two facts with and.'}, none=["They're teachers and they're in Room A.", 'Students and Room A.'])
add('A1-C02-L09-S31', accept=['they are in room b', "They're in Room B"], near={"They're in Room A.": 'Check the cards: both are in Room B.', "They're students.": 'Their roles are different. Give the shared room.'}, none=["They're teachers.", 'Room B.'],
    guard_reject=["Yes, they're.", "Yes, he's.", "Yes, she's."], guard_pass=["Yes, they're in Room B.", "Yes, she's a teacher."])
add('A1-C02-L09-S29#1', accept=['These are my friends, Emma and Nora.', 'this is emma and nora'], near={'This is Emma.': 'Introduce both friends.', 'These are my friend, Nora and Emma.': 'Use friends for two people.'}, none=['These are my friends.', 'This is Nora and Leo.'])
add('A1-C02-L09-S29#3', accept=['they are teachers'], near={"They're teacher.": 'Use teachers for two people.'}, none=["They're students."])
add('A1-C02-L09-S29#5', accept=['they are in room b'], near={"We're in Room B.": 'Talk about the two friends.'}, none=["They're teachers.", 'Room B.'])
add('A1-C02-L09-S29#7', accept=['she is egyptian'], near={"She's Japanese.": 'Check Nora’s nationality on the card.', 'Nora is Japanese.': 'Check Nora’s nationality on the card.'}, none=["She's from Egypt.", "He's Egyptian."])

LIMITATIONS['Transcript-based answers'] = 'Speaking answers are matched from the typed or transcribed text: no pronunciation, stress or this/these sound is assessed (L07-S21–S24, L09-S15/S16 are perception and rehearsal only). A recogniser may write "we\'re" for a spoken "we are"; the guard sees only the transcript.'
LIMITATIONS['Case and punctuation'] = 'The matcher ignores case and punctuation; the controlled-writing screens ask the learner to check capitals, apostrophes and full stops themselves; nothing claims orthographic assessment.'

for v in tests.values():
    for k in ('accept', 'near', 'none'):
        v.setdefault(k, [])
for k in tests:
    assert k.split('#')[0] not in retired, k
    if k in BASE and k not in REBUILD_A and k.split('-S')[0] not in BATCH_B:
        assert tests[k] == BASE[k], f'unaffected entry changed: {k}'

OUT.write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(HERE / 'TEST_LIMITATIONS.json').write_text(json.dumps(LIMITATIONS, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
count = lambda d, keys=('accept', 'near', 'none'): sum(len(v.get(x, [])) for v in d.values() for x in keys)
bb = {k: v for k, v in tests.items() if k.split('-S')[0] in BATCH_B}
changes['summary'] = {
    'retired_entries': len(changes['retired_entries']), 'retired_cases': count(changes['retired_entries']),
    'batch_a_rebuilt_entries': len(REBUILD_A), 'batch_b_v1_entries_replaced': len(changes['batch_b_replaced']), 'batch_b_v11_entries': len(bb),
    'batch_b_v11_matcher_cases': count(bb), 'batch_b_v11_guard_cases': count(bb, ('guard_reject', 'guard_pass')),
    'seed_inputs_used': n_a + n_b, 'ui_seed_rows_for_browser_checks': ui_a + ui_b,
    'total_matcher_cases': count(tests), 'total_guard_cases': count(tests, ('guard_reject', 'guard_pass')),
}
(HERE / 'TEST_FIXTURE_CHANGES.json').write_text(json.dumps(changes, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(json.dumps(changes['summary']))
