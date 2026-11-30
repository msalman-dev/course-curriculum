"""Owner acceptance of Batch B v1.1 (30 Nov 2026): the focused L08 character-consistency fix and the chapter checklist.

Starts from 00-project/backups/2026-11-30-before-l08-character-fix/ (re-runnable):
- L08-S02: the shared-country fact and the line "We're from Egypt." are removed (story encounter; Mia's origin is Italy, L01);
- L08-S08: the participants' Country facts and the "We're from Egypt." / "You're from Egypt." model lines are removed;
- L08-S11: the independent group-origin practice keeps its task, answer and feedback; its recurring names (Mia, Nora)
  become fictional practice visitors, and the screen says it is a role-play;
- the chapter's completion checklist becomes the owner's nine objectives.
Everything else is asserted unchanged. Writes CHANGES.json.
Run: python3 -I 00-project/imports/2026-11-30-owner-acceptance-c02-batch-b/apply_l08_fix_and_checklist.py
"""
import copy
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
BK = ROOT / '00-project/backups/2026-11-30-before-l08-character-fix'
NOTE = 'Owner acceptance fix (30 Nov 2026, 00-project/imports/2026-11-30-owner-acceptance-c02-batch-b/)'
changes = []


def record(sid, field, before, after, why):
    changes.append({'id': sid, 'field': field, 'before': before, 'after': after, 'why': why})


def note(s, text):
    s['authoring_note'] = s.get('authoring_note', '') + ('; ' if s.get('authoring_note') else '') + f'{NOTE}: {text}'


l08 = json.loads((BK / 'a1_ch2_lesson_08.json').read_text(encoding='utf-8'))
before = copy.deepcopy(l08)
S = {s['id']: s for s in l08['screens']}
WHY = "Owner: Mia's established origin is Italy (L01); the recurring-character encounter must not give her a shared Egyptian origin."

s = S['A1-C02-L08-S02']
scene = s['scenes'][0]
old = copy.deepcopy(scene)
scene['facts'] = [f for f in scene['facts'] if f['label'] != 'Group country']
scene['lines'] = [l for l in scene['lines'] if l['text'] != "We're from Egypt."]
assert len(scene['facts']) == 2 and len(scene['lines']) == 3
record(s['id'], 'scenes[0].facts', old['facts'], scene['facts'], WHY)
record(s['id'], 'scenes[0].lines', [l['text'] for l in old['lines']], [l['text'] for l in scene['lines']], WHY)
note(s, 'shared-country fact and "We\'re from Egypt." removed (character consistency).')

s = S['A1-C02-L08-S08']
old = copy.deepcopy(s)
for p in s['participants']:
    p['facts'] = [f for f in p.get('facts', []) if f['label'] != 'Country']
for m in s['models']:
    m['lines'] = [l for l in m['lines'] if 'from Egypt' not in l['text']]
assert all(len(m['lines']) == 2 for m in s['models'])
record(s['id'], 'participants[].facts', [p.get('facts') for p in old['participants']], [p.get('facts') for p in s['participants']], WHY + ' The country facts were unnecessary for the we/you contrast.')
record(s['id'], 'models[].lines', [[l['text'] for l in m['lines']] for m in old['models']], [[l['text'] for l in m['lines']] for m in s['models']], 'Owner: remove the "We\'re from Egypt." / "You\'re from Egypt." models; the student-role models (full and contracted), group membership and roles stay.')
note(s, 'country facts and the Egypt models removed (character consistency); role models unchanged.')

s = S['A1-C02-L08-S11']
old = copy.deepcopy(s)
s['role']['facts'] = [{'label': 'You', 'value': 'Visitor 1'}, {'label': 'Partner', 'value': 'Visitor 2'}, {'label': 'Shared country', 'value': 'Japan'}]
s['situation'] = 'Role-play: you and your partner are two visitors.'
s['localizations']['ar']['situation'] = 'تمثيل أدوار: أنت وشريكك زائران.'
record(s['id'], 'role.facts', old['role']['facts'], s['role']['facts'], 'Owner: make independent fictional practice roles clearly identifiable. Mia (from Italy) and Nora (Australian, L07) must not get a shared Japanese origin; the task, answer and feedback are unchanged.')
record(s['id'], 'situation', old['situation'], s['situation'], 'Says in English that this is a role-play with practice identities.')
record(s['id'], 'localizations.ar.situation', None, s['localizations']['ar']['situation'], 'Arabic support for the new situation.')
note(s, 'practice identities Visitor 1 / Visitor 2 replace Mia and Nora; role-play situation added.')

for a, b in zip(l08['screens'], before['screens']):
    assert a['id'] == b['id']
    if a['id'] not in ('A1-C02-L08-S02', 'A1-C02-L08-S08', 'A1-C02-L08-S11'):
        assert a == b, a['id']
assert {k: v for k, v in l08.items() if k != 'screens'} == {k: v for k, v in before.items() if k != 'screens'}

ch = json.loads((BK / 'a1_ch2_chapter.json').read_text(encoding='utf-8'))
ch_before = copy.deepcopy(ch)
checklist = [
    "Say where you're from and give your city, country and role",
    'Ask, confirm and correct personal information',
    'Talk about yourself and your group',
    "Ask about and state someone's nationality",
    'Talk about another person',
    'Introduce people and describe their shared information',
    'Ask about individuals and groups and check their details',
    'Understand short spoken and written introductions',
    'Write and review a short personal profile',
]
record('A1-C02', 'completion.checklist', ch['completion']['checklist'], checklist, "Owner's completion objectives (intended chapter outcomes, not claims of mastery). Trailing full stops dropped to match the other checklists.")
ch['completion']['checklist'] = checklist
ch_before['completion']['checklist'] = checklist
assert ch == ch_before

(CH / 'data/a1_ch2_lesson_08.json').write_text(json.dumps(l08, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(CH / 'data/a1_ch2_chapter.json').write_text(json.dumps(ch, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(HERE / 'CHANGES.json').write_text(json.dumps({'date': '2026-11-30', 'source': 'REVIEW.md', 'changes': changes, 'test_fixtures': 'none changed: no answer, near miss or feedback changed'}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'{len(changes)} changes')
