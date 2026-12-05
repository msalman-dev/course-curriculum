"""C02 character-consistency fixes (owner request, 1 Dec 2026) on the focused-revision candidate.
In scope: L06-S25, L03-S36, L08-S24, L08-S22. L06-S24/S26 are consistent with the story (Leo is a
student, L04-S13) and are not changed. Writes each file in its original indentation."""
import json, sys
C = 'levels/a1/02-pilots/ch02-where-are-you-from'
paths = {n: f'{C}/data/a1_ch2_lesson_{n}.json' for n in ('03', '06', '08')}
PT = f'{C}/tests/answer_tests_A1-C02.json'
raw = {p: open(p).read() for p in [*paths.values(), PT]}
L = {n: json.loads(raw[p]) for n, p in paths.items()}
T = json.loads(raw[PT])
T0 = json.loads(raw[PT])
scr = lambda n, i: next(s for s in L[n]['screens'] if s['id'] == f'A1-C02-L{n}-{i}')
log = []
def rec(sid, what, old, new): log.append({'screen': sid, 'field': what, 'before': old, 'after': new})

# L06-S25: Mia (a student, S27) → Nora (no story role; a teacher in L04-S28). Voice follows the named speaker.
s = scr('06', 'S25'); a = s['stimulus']['audio']
rec(s['id'], 'stimulus.audio', dict(a), {'text': "Hello. My name's Nora. I'm a teacher.", 'speaker': 'nora'})
a['text'], a['speaker'] = "Hello. My name's Nora. I'm a teacher.", 'nora'

# L03-S36: Mia keeps her established origin, Italy (L01). Alex's wrong guess becomes Egypt.
s = scr('03', 'S36')
for f in s['role']['facts']:
    if f['label'] == 'Country': rec(s['id'], 'role.facts.Country', f['value'], 'Italy'); f['value'] = 'Italy'
t = s['turns'][2]; assert t['text'] == 'Are you from Italy?'
rec(s['id'], 'turns[2]', t['text'], 'Are you from Egypt?'); t['text'] = t['audio']['text'] = 'Are you from Egypt?'
l = s['turns'][3]['learner']
old = json.dumps(l, ensure_ascii=False)
l['accepted'] = ['No[, (I\'m|I am) not.] (I\'m|I am) from Italy.']
for nm in l['near_misses']:
    if nm['pattern'] == 'Yes, I am.': nm['feedback'] = 'Check your country: Italy.'
l['feedback_no_match'] = "Say: No, I'm from Italy."
rec(s['id'], 'turns[3].learner', old, json.dumps(l, ensure_ascii=False))
k = 'A1-C02-L03-S36#3'
T[k]['accept'] = [x.replace('Egypt', 'Italy') for x in T[k]['accept']]
T[k]['none'] = ['Blue bananas', "No, I'm from Egypt.", "No, I'm from Japan.", 'Italy.']
T[k]['feedback']['Yes, I am.'] = 'Check your country: Italy.'

# L08-S24: Mia (Italy) and Maya (Egypt) can't share a country → fresh practice identities.
s = scr('08', 'S24')
rec(s['id'], 'situation', s['situation'], 'Role-play: you are Luca. You and Giulia arrive at reception.')
s['situation'] = 'Role-play: you are Luca. You and Giulia arrive at reception.'
for f in s['role']['facts']:
    if f['label'] == 'You': rec(s['id'], 'role.facts.You', f['value'], 'Luca'); f['value'] = 'Luca'
    if f['label'] == 'Partner': rec(s['id'], 'role.facts.Partner', f['value'], 'Giulia'); f['value'] = 'Giulia'

# L08-S22: an unnamed visitor, not Mia; neutral narrator voice (the transcript shows no name).
s = scr('08', 'S22')
rec(s['id'], 'prompt', s['prompt'], "Listen to a visitor. What is the group's shared role?")
s['prompt'] = "Listen to a visitor. What is the group's shared role?"
rec(s['id'], 'localizations.ar.prompt', s['localizations']['ar']['prompt'], 'استمع إلى زائر. ما دور المجموعة؟')
s['localizations']['ar']['prompt'] = 'استمع إلى زائر. ما دور المجموعة؟'
rec(s['id'], 'stimulus.audio.speaker', s['stimulus']['audio']['speaker'], 'narrator'); s['stimulus']['audio']['speaker'] = 'narrator'

assert all(T[x] == T0[x] for x in T0 if x != k)
for n, p in paths.items():
    ind = 2 if raw[p].startswith('{\n  "') else 1
    text = json.dumps(L[n], ensure_ascii=False, indent=ind) + '\n'
    with open(p, 'w') as f: f.write(text)
ind = 2 if raw[PT].startswith('{\n  "') else 1
text = json.dumps(T, ensure_ascii=False, indent=ind) + '\n'
with open(PT, 'w') as f: f.write(text)
json.dump(log, open(sys.argv[1], 'w'), ensure_ascii=False, indent=2)
print(len(log), 'changes')
