"""Answer tests for A1-C02 Batch B (29 Nov 2026): L08, L07, L04, L09.

Adds entries to levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json and never
changes an existing entry (the reference L01 cases and the accepted Batch A cases stay byte-identical;
tools/check_accepted_snapshot.sh checks the Batch A ones).

Seeds (source/ANSWER_TEST_SEEDS.csv, an expected-behaviour specification):
  accept                → accept
  reject_or_incomplete  → near with the seed's exact feedback, or none when the feedback is the
                          screen's no-match message; a bare "Yes, we're." is a preview guard case
                          (guard_reject) and, through the app's matcher alone, a recorded limitation
  reject                → none
  choice / matching / reorder rows → UI cases, checked in the browser (c02b_checks.mjs, lesson_checks.mjs)
The design's 1-based turn n is learner turn n; in the lesson the turns alternate partner line,
learner turn, so it is turn index 2n − 1 ("#1", "#3", …).

Then the cases Claude added: mixed contractions, punctuation and case, wrong facts, wrong pronoun,
missing article or plural, missing parts, either order, and the guard cases from
SHORT_ANSWER_GUARD_TESTS.csv.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-b-design-v1/build_c02b_tests.py
"""
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
OUT = CH / 'tests/answer_tests_A1-C02.json'
BASE = json.loads((ROOT / '00-project/backups/2026-11-29-before-c02-batch-b/answer_tests_A1-C02.json').read_text(encoding='utf-8'))
BATCH = ('A1-C02-L08', 'A1-C02-L07', 'A1-C02-L04', 'A1-C02-L09')
assert not any(k.split('-S')[0] in BATCH for k in BASE), 'Batch B entries already in the baseline'
tests = json.loads(json.dumps(BASE))

screens = {}
for f in sorted((CH / 'data').glob('a1_ch2_lesson_*.json')):
    for s in json.loads(f.read_text(encoding='utf-8'))['screens']:
        screens[s['id']] = s


def spec(key):
    sid, _, turn = key.partition('#')
    s = screens[sid]
    return s['turns'][int(turn)]['learner'] if turn else s


def entry(key):
    assert key.split('-S')[0] in BATCH, key
    spec(key)  # the key must exist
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
seeds = list(csv.DictReader((HERE / 'source/ANSWER_TEST_SEEDS.csv').open(encoding='utf-8-sig')))
ui = {'correct_choice', 'incorrect_choice', 'complete_match', 'reject_duplicate_or_missing_pair', 'correct_order', 'incorrect_order'}
ui_rows = 0
for r in seeds:
    if r['expected'] in ui:
        ui_rows += 1
        continue
    key = r['screen_id'] + (f'#{2 * int(r["turn"]) - 1}' if r['turn'] else '')
    if r['expected'] == 'accept':
        add(key, accept=[r['input']])
    elif r['expected'] == 'reject':
        add(key, none=[r['input']])
    elif r['input'].strip().lower().replace('’', "'").rstrip('.') in ("yes, we're", "yes we're"):
        add(key, accept=[r['input']], guard_reject=[r['input']])
        LIMITATIONS[f'{key} "{r["input"]}"'] = "accepted by the app's matcher (we're expands to we are, so it equals Yes, we are.); the preview guard rejects it before matching: \"In a short answer, use the full form: Yes, we are.\" The design's near-miss feedback for it can't be a pattern."
    elif r['feedback'] == spec(key)['feedback_no_match']:
        add(key, none=[r['input']])
    else:
        add(key, near={r['input']: r['feedback']})
seeded = {k: sum(len(v.get(x, [])) for x in ('accept', 'near', 'none')) for k, v in tests.items() if k not in BASE}
seed_cases = sum(seeded.values())

# ── Added cases ──────────────────────────────────────────────────────────────────────────────────
# L08: mixed contractions, punctuation, wrong facts, singular/plural, guard.
add('A1-C02-L08-S10', accept=['we are students', "WE'RE STUDENTS!"], near={"We're student.": 'Use students for two people.', 'I am a student.': 'Speak for both of you.'}, none=["We're teachers.", 'Students.'])
add('A1-C02-L08-S11', accept=['we are from japan'], near={"We're from Egypt.": 'Check the card: your group is from Japan.'}, none=["We're Japanese.", 'Japan.'])
add('A1-C02-L08-S15', near={'No, we aren\'t.': 'Check the card: you are students.'}, none=['Yes.', "Yes, we're teachers."],
    guard_reject=["Yes, we're.", 'Yes we’re', "Yes, we're. And you?", "yes, we're!"], guard_pass=['Yes, we are.', "Yes, we're students.", "No, we're not."])
add('A1-C02-L08-S17', accept=["No, we aren't teachers. We're students.", 'No, we are not teachers. We are students.', "no we're not we're students"],
    near={"No, we're not teachers.": 'Now give the correct role.'}, none=["No, we're teachers.", "We're students. No."])
add('A1-C02-L08-S18', accept=['We are not from Spain', "we're not from spain."], near={"I'm not from Spain.": 'Speak for the group.'}, none=["We aren't from Italy.", 'Not Spain.'])
add('A1-C02-L08-S20', accept=['are we in room a'], none=['Are we in Room B?', 'Room A?'])
add('A1-C02-L08-S21', accept=["No, you're not. You're in Room B.", 'no you are in room b'],
    near={"No, you're not.": 'Now give the correct room: Room B.', 'Yes, you are.': 'Check the card: the visitors are in Room B.', "No, we're not in Room A.": 'You are outside the group. Use you.'},
    none=["No, you're in Room A.", 'Room B.'],
    guard_reject=["Yes, you're.", 'Yes you’re', "Yes, you're. And you?"], guard_pass=["Yes, you're a teacher.", "No, you aren't."])
add('A1-C02-L08-S23', accept=['we are from mexico', "We're from Mexico"], near={"We're Mexican.": 'Write the country: Mexico.'}, none=["We're from Spain.", 'Mexico.'])
add('A1-C02-L08-S26', accept=['are you students'], near={"You're students.": 'Make it a question: start with Are you.'}, none=['Are you teachers?', 'Students?'])
add('A1-C02-L08-S27', accept=['No, we are not', "no, we aren't"], near={'Yes, we are.': 'Check the card: you are students, not teachers.'}, none=['No.', "No, they aren't."])
add('A1-C02-L08-S24#1', accept=["We're students.", "No, we aren't teachers. We're students."], near={'No, I am a student.': 'Speak for both of you.'}, none=["No, we're teachers.", 'Students.'])
add('A1-C02-L08-S24#3', accept=['Yes, we are from Italy'], near={'No, we aren\'t.': 'Check the card: your group is from Italy.'}, none=["Yes, we're from Spain.", 'Italy.'],
    guard_reject=["Yes, we're.", "yes we're"], guard_pass=["Yes, we're from Italy.", 'Yes, we are.'])
add('A1-C02-L08-S24#5', accept=['are we in room a'], near={'Are you in Room A?': 'Ask about your own group.'}, none=['Are we in Room B?'])
add('A1-C02-L08-S24#7', accept=['Nice to meet you, too, Alex.', 'You too, Alex.'], near={'Nice to meet.': 'Finish the expression: Nice to meet you.'}, none=['Goodbye.'])

# L07: country vs nationality, wrong fact, word order, natural question.
add('A1-C02-L07-S09', near={'ياباني': 'Say it in English.', 'يابانية': 'Say it in English.'}, none=['Chinese'])
add('A1-C02-L07-S16', near={'أسترالي': 'Say it in English.'}, none=['Austrian'])
add('A1-C02-L07-S29', accept=["What's your nationality?", 'what is your nationality'], near={'Are you Mia?': 'Ask about nationality: What nationality are you?'}, none=['What is your name?', 'Nationality?'])
add('A1-C02-L07-S31', accept=['i am chinese', "I'm Chinese"], near={"I'm from China.": 'That gives the country. Write the nationality.', "I'm China.": 'Use the nationality: Chinese.'}, none=["I'm Japanese.", 'Chinese.'])
add('A1-C02-L07-S32#1', accept=["What's your nationality?"], none=['What is your name?'])
add('A1-C02-L07-S32#3', accept=['i am brazilian'], none=["I'm Egyptian.", 'Brazilian.'])
add('A1-C02-L07-S32#5', accept=['I am from Japan'], near={"I'm Japanese.": 'Give your country, not a nationality.'}, none=["I'm from Egypt.", 'Japan.'])
add('A1-C02-L07-S25', none=['Egypt', 'China'])
add('A1-C02-L07-S27', none=['Japan'])

# L04: pronoun, nationality vs country, article, missing part, either order.
add('A1-C02-L04-S10', accept=['she is from egypt'], near={"She's Egyptian.": 'Give the country: Egypt.'}, none=["She's from Brazil.", 'Egypt.'])
add('A1-C02-L04-S11', accept=['he is brazilian'], none=["He's Egyptian.", 'Brazilian.'])
add('A1-C02-L04-S25', accept=['he is a teacher'], near={"She's a teacher.": 'Check the card: Daniel is he.', 'He is teacher.': 'Use a before teacher.'}, none=["He's a student.", 'Teacher.'])
add('A1-C02-L04-S26', accept=['she is spanish'], near={"She's from Spain.": 'Write the nationality: Spanish.', "He's Spanish.": 'Check the card: Emma is she.'}, none=["She's Mexican.", 'Spanish.'])
add('A1-C02-L04-S28#1', accept=["She's Nora. She is a teacher."], near={'This is Nora.': 'Add her role.', "She's a teacher.": 'Add her name.', "He's Nora. He's a teacher.": 'Check the card: Nora is she.'}, none=["She's Emma. She's a teacher.", "She's Nora. She's a student."])
add('A1-C02-L04-S28#3', near={"She's from Italy.": 'Add her nationality.', "She's Australian.": 'Add her country.'}, none=["She's from Australia. She's Italian.", "She's from Italy. She's Mexican."])
add('A1-C02-L04-S28#5', accept=['This is Eli. He is a student.'], near={'This is Eli.': 'Add his role.', "She's Eli. She's a student.": 'Check the card: Eli is he.'}, none=["He's Eli. He's a teacher."])
add('A1-C02-L04-S28#7', accept=['He is Mexican. He is from Mexico.'], near={"He's Mexican.": 'Add his country.'}, none=["He's from Spain. He's Spanish.", "She's from Mexico. She's Mexican."])

# L09: these/this, friends, shared vs different, article, and-joining.
add('A1-C02-L09-S18', accept=['these are my friends leo and mia'], near={'This is my friend, Leo.': 'Introduce both friends.', 'This is Mia and Leo.': 'That is a natural introduction. Here practise These are.'}, none=['These are my friends.', 'Leo and Mia.'])
add('A1-C02-L09-S22', accept=['they are turkish'], none=["They're British.", 'Turkish.'])
add('A1-C02-L09-S23', accept=['They are from the United Kingdom', "they're from the uk"], near={"They're British.": 'Give their country: the UK.', 'They are from United Kingdom.': 'Use the before UK.'}, none=["They're from the US.", 'The UK.'])
add('A1-C02-L09-S25', accept=['they are teachers'], near={"They're teacher.": 'Use teachers for more than one person.'}, none=["They're students.", 'Teachers.'])
add('A1-C02-L09-S27', accept=['they are from spain and they are students', "They're students and they're from Spain"],
    near={"They're from Spain.": 'Add their role with and.', "They're students. They're from Spain.": 'Join the two facts with and.'}, none=["They're teachers and they're from Spain.", 'Students and Spain.'])
add('A1-C02-L09-S29#1', accept=['These are my friends, Emma and Nora.', 'this is emma and nora'], near={'This is Emma.': 'Introduce both friends.', 'These are my friend, Nora and Emma.': 'Use friends for two people.'}, none=['These are my friends.', 'This is Nora and Leo.'])
add('A1-C02-L09-S29#3', accept=['they are teachers'], near={"They're teacher.": 'Use teachers for two people.'}, none=["They're students."])
add('A1-C02-L09-S29#5', accept=['they are from the us'], near={"They're from US.": 'Use the before US.'}, none=["They're from the UK.", "They're British."])
add('A1-C02-L09-S29#7', accept=['she is american'], near={"She's British.": 'Check Nora’s nationality on the card.', 'Nora is British.': 'Check Nora’s nationality on the card.'}, none=["She's from the US.", "He's American."])
# Future he/she/they short answers (L10/L11 own them): the guard already rejects them; unit cases only.
add('A1-C02-L09-S22', guard_reject=["Yes, they're.", "Yes, he's.", "Yes, she's."], guard_pass=["Yes, they're Turkish.", "Yes, she's American."])

LIMITATIONS['Transcript-based answers'] = 'Speaking answers are matched from the typed or transcribed text: no pronunciation, stress or this/these sound is assessed (L07-S21–S24, L09-S15/S16 are perception and rehearsal only). A recogniser may write "we\'re" for a spoken "we are"; the guard sees only the transcript.'
LIMITATIONS['Case and punctuation'] = 'The matcher ignores case and punctuation, so the controlled-writing screens (L08-S23, L07-S31, L04-S25/S26, L09-S25/S27) ask the learner to check capitals, apostrophes and full stops themselves; nothing claims orthographic assessment.'

for v in tests.values():
    for k in ('accept', 'near', 'none'):
        v.setdefault(k, [])
for k in BASE:
    assert tests[k] == BASE[k], f'existing entry changed: {k}'

OUT.write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(HERE / 'TEST_LIMITATIONS.json').write_text(json.dumps(LIMITATIONS, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
new = {k: v for k, v in tests.items() if k not in BASE}
m = sum(len(v[x]) for v in new.values() for x in ('accept', 'near', 'none'))
g = sum(len(v.get(x, [])) for v in new.values() for x in ('guard_reject', 'guard_pass'))
print(f'Batch B: {len(new)} entries, {m} matcher cases ({seed_cases} from seeds, {m - seed_cases} added), {g} guard cases; {ui_rows} UI seed rows left to browser checks')
