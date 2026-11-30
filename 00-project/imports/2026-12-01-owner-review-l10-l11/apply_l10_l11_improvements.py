"""Owner review of L10/L11 (1 Dec 2026): KEEP + IMPROVE, eight small content edits.
Applies to the current chapter files; ids, architecture, boards and accepted answers unchanged."""
import json, sys
C = 'levels/a1/02-pilots/ch02-where-are-you-from'
P10, P11, PT = f'{C}/data/a1_ch2_lesson_10.json', f'{C}/data/a1_ch2_lesson_11.json', f'{C}/tests/answer_tests_A1-C02.json'
L10, L11, T = (json.load(open(p)) for p in (P10, P11, PT))
before = {p: json.dumps(x, sort_keys=True) for p, x in ((P10, L10), (P11, L11))}
scr = lambda L, sid: next(s for s in L['screens'] if s['id'] == sid)
changes = []
def rec(sid, field, old, new): changes.append({'screen': sid, 'field': field, 'before': old, 'after': new})

# L10-S04: he/she = the person being discussed
s = scr(L10, 'A1-C02-L10-S04')
new = "Use he or she for the person you are talking about. The short forms Who's and Where's mean the same as Who is and Where is."
rec(s['id'], 'explanation', s['explanation'], new); s['explanation'] = new
new = "استخدم he أو she للشخص الذي تتحدث عنه. الصيغتان المختصرتان Who's وWhere's لهما معنى Who is وWhere is نفسه."
rec(s['id'], 'localizations.ar.explanation', s['localizations']['ar']['explanation'], new); s['localizations']['ar']['explanation'] = new

# L10-S07: title
s = scr(L10, 'A1-C02-L10-S07'); rec(s['id'], 'title', s['title'], 'Ask who he is'); s['title'] = 'Ask who he is'

# L10-S14: near miss shows the intended correction
s = scr(L10, 'A1-C02-L10-S14')
nm = next(n for n in s['near_misses'] if n['pattern'] == 'Is she Japanese?')
new = 'Ask about her country, not her nationality: **Is she from Japan?**'
rec(s['id'], 'near_misses[Is she Japanese?].feedback', nm['feedback'], new); nm['feedback'] = new
assert 'Is she from Japan?' in s['accepted']

# L10-S18 / L11-S14: contextual correction of Alex
def correction(L, sid, prompt, ar, drop, repeat_pat, repeat_fb):
    s = scr(L, sid)
    rec(sid, 'prompt', s['prompt'], prompt); s['prompt'] = prompt
    rec(sid, 'localizations.ar.prompt', s['localizations']['ar']['prompt'], ar); s['localizations']['ar']['prompt'] = ar
    old = [f['label'] for f in s['role']['facts']]
    s['role']['facts'] = [f for f in s['role']['facts'] if f['label'] != drop]
    rec(sid, 'role.facts', old, [f['label'] for f in s['role']['facts']])
    nm = next(n for n in s['near_misses'] if n['pattern'] == repeat_pat)
    rec(sid, f'near_misses[{repeat_pat}].feedback', nm['feedback'], repeat_fb); nm['feedback'] = repeat_fb
    return s
s = correction(L10, 'A1-C02-L10-S18', "Alex says, “He's a student.” Correct Alex. Write a negative sentence.",
               "يقول Alex: “He's a student.” صحّح كلام Alex. اكتب جملة منفية.", 'Wrong role',
               "(He's|He is) a student.", "That is what Alex said. The visitor is a teacher. Correct him: **He isn't a student.**")
assert s['accepted'] == ["(He isn't|He's not|He is not) a student."]
s = correction(L11, 'A1-C02-L11-S14', "Alex says, “They're in Room A.” Correct Alex. Write a negative sentence.",
               "يقول Alex: “They're in Room A.” صحّح كلام Alex. اكتب جملة منفية.", 'Wrong room',
               "(They're|They are) in Room A.", "That is what Alex said. The group is in Room B. Correct him: **They aren't in Room A.**")
assert s['accepted'] == ["(They aren't|They're not|They are not) in Room A."]

# L11-S03: they = other people as a group
s = scr(L11, 'A1-C02-L11-S03')
new = 'Use they when you ask about other people as a group. Talking to the group? Use you. In the group yourself? Use we.'
rec(s['id'], 'explanation', s['explanation'], new); s['explanation'] = new
new = 'استخدم they عند السؤال عن أشخاص آخرين كمجموعة. إذا كنت تخاطب المجموعة نفسها فاستخدم you، وإذا كنت ضمن المجموعة فاستخدم we.'
rec(s['id'], 'localizations.ar.explanation', s['localizations']['ar']['explanation'], new); s['localizations']['ar']['explanation'] = new

# L11-S04: clearer we / you / they note
s = scr(L11, 'A1-C02-L11-S04')
new = 'Maya and Mia are the group. Maya is in it: we. Alex talks to them: you. Leo talks about them: they.'
rec(s['id'], 'note', s['note'], new); s['note'] = new
new = 'Maya وMia هما المجموعة. Maya منها فتقول we. Alex يخاطبهما فيقول you. Leo يتحدث عنهما فيقول they.'
rec(s['id'], 'localizations.ar.note', s['localizations']['ar']['note'], new); s['localizations']['ar']['note'] = new

# L11-S17: transition
s = scr(L11, 'A1-C02-L11-S17'); t = s['turns'][5]
assert t['text'] == 'Group B.' and t['speaker'] == 'alex'
rec(s['id'], 'turns[5].text+audio', t['text'], 'Now, Group B.'); t['text'] = t['audio']['text'] = 'Now, Group B.'

# Answer tests: only the feedback of the changed near misses
other = {k: json.dumps(v, sort_keys=True) for k, v in T.items() if k not in ('A1-C02-L10-S14', 'A1-C02-L10-S18', 'A1-C02-L11-S14')}
fb = T['A1-C02-L10-S14']['feedback']; fb['Is she Japanese?'] = 'Ask about her country, not her nationality: **Is she from Japan?**'
for k in ('He is a student.', "He's a student."): T['A1-C02-L10-S18']['feedback'][k] = "That is what Alex said. The visitor is a teacher. Correct him: **He isn't a student.**"
for k in ('They are in Room A.', "They're in Room A."): T['A1-C02-L11-S14']['feedback'][k] = "That is what Alex said. The group is in Room B. Correct him: **They aren't in Room A.**"
assert all(json.dumps(T[k], sort_keys=True) == v for k, v in other.items())

for p, x in ((P10, L10), (P11, L11), (PT, T)):
    with open(p, 'w') as f: json.dump(x, f, ensure_ascii=False, indent=1); f.write('\n')
json.dump(changes, open(sys.argv[1], 'w'), ensure_ascii=False, indent=2)
print(len(changes), 'field changes')
