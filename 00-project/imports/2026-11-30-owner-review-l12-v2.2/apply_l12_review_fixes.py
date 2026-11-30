"""Owner review of L12 v2.2 (30 Nov 2026): S21 conversation layout, S23 removed, S24 compact profile cards.
Decisions: S23 removed (same/different are not taught words and S22 already tests the reading);
notice layout "conversation" and guided_exchange.compact approved as new optional values.
Starts from 00-project/backups/2026-11-30-before-l12-review-fixes/ (re-runnable). Content, answers and
feedback are unchanged; only presentation fields change, plus S24's two redundant turn instructions.
"""
import copy, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
L = json.loads((ROOT / '00-project/backups/2026-11-30-before-l12-review-fixes/a1_ch2_lesson_12.json').read_text(encoding='utf-8'))
before = copy.deepcopy(L)
S = {s['id'][-3:]: s for s in L['screens']}
changes = []
S['S21']['layout'] = 'conversation'
changes.append({'id': S['S21']['id'], 'field': 'layout', 'before': None, 'after': 'conversation', 'why': 'Owner: Marco and Clara as a short conversation (avatars, names, bubbles, own audio), then the explanation, the student examples set apart.'})
s23 = S['S23']
L['screens'] = [s for s in L['screens'] if s['id'] != s23['id']]
changes.append({'id': s23['id'], 'field': 'screen', 'before': 'matching (people → cities)', 'after': 'removed (archived)', 'why': 'Owner decision: the proposed same/different replacement needs untaught words and adds little beyond S22.'})
s24 = S['S24']
facts = {f['label']: f['value'] for f in s24['role']['facts']}
def card(name):
    city, country = [x.strip() for x in facts[f'{name} — City, country'].split(',')]
    return {'id': name.lower(), 'title': name, 'fields': [
        {'id': 'role', 'label': 'Role', 'meaning': 'الدور', 'value': facts[f'{name} — Role']},
        {'id': 'city', 'label': 'City', 'meaning': 'المدينة', 'value': city},
        {'id': 'country', 'label': 'Country', 'meaning': 'البلد', 'value': country}]}
old_role = s24.pop('role')
s24['information_board'] = {'mode': 'read_only', 'cards': [card('Clara'), card('Marco')]}
s24['compact'] = True
removed_instr = []
for t in s24['turns']:
    if 'learner' in t:
        removed_instr.append({'instruction': t['learner'].pop('instruction', None), 'ar': t['learner'].pop('localizations', None)})
changes += [
    {'id': s24['id'], 'field': 'role → information_board (read_only)', 'before': old_role, 'after': s24['information_board'], 'why': 'Owner: two compact profile cards (name, role, city, country), visible throughout; the approved read-only board, no new field. Same facts.'},
    {'id': s24['id'], 'field': 'compact', 'before': None, 'after': True, 'why': 'Owner: no Your details / Your goal panel and no visible "Your turn"; Alex\'s question and the answer controls are the main content.'},
    {'id': s24['id'], 'field': 'turns[].learner.instruction', 'before': removed_instr, 'after': None, 'why': 'Owner: "Answer Alex." / "Give his city." repeat Alex\'s question; accepted answers and feedback unchanged.'}]
for a, b in zip([s for s in L['screens']], [s for s in before['screens'] if s['id'] != s23['id']]):
    if a['id'] not in (S['S21']['id'], s24['id']):
        assert a == b, a['id']
(CH / 'data/a1_ch2_lesson_12.json').write_text(json.dumps(L, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(CH / 'archive/a1_ch2_lesson_12_S23_retired_2026-11-30.json').write_text(json.dumps({'archived': '2026-11-30', 'reason': 'Owner review of L12 v2.2: S23 removed (never reuse the id).', 'activity': s23}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(Path(__file__).parent / 'CHANGES.json').write_text(json.dumps({'date': '2026-11-30', 'changes': changes, 'answer_tests': 'unchanged'}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(len(L['screens']), 'screens:', [s['id'][-3:] for s in L['screens']])
