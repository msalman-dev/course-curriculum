"""A1-C02 topic-policy refactor (owner, 29 Nov 2026): prepares the files to import.

- L02 and L03: ChatGPT's revised candidates (source/A1-C02-L0{2,3}-REVISED-CANDIDATE.json), applied
  as supplied after the comparison with the live files (every "keep" screen identical, every changed
  screen marked "revise" in SCREEN_CHANGES.csv; see CHANGES.json).
- L08, L07, L04, L09: Batch B v1.1 from author_c02_batch_b_v11.py (staging-batch-b/). A screen whose
  content is unchanged from the live v1 implementation keeps its live object verbatim (authoring note
  included), so only revised and new screens change.
- Retired activities: the live objects (accepted Batch A v1.0 for L02/L03; the pending Batch B v1
  implementation for L04/L09) go to the chapter archive with their provenance. Retired ids are never
  reused.

Reads the backup taken before this refactor (00-project/backups/2026-11-29-before-topic-refactor), so
a rerun gives the same result. Writes staging-final/ and CHANGES.json; import with tools/import_lesson.mjs.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/apply_topic_refactor.py
"""
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / 'source'
ROOT = HERE.parents[2]
BASE = ROOT / '00-project/backups/2026-11-29-before-topic-refactor'
OUT = HERE / 'staging-final'
OUT.mkdir(exist_ok=True)
FILES = {'A1-C02-L02': 'a1_ch2_lesson_02.json', 'A1-C02-L03': 'a1_ch2_lesson_03.json', 'A1-C02-L08': 'a1_ch2_lesson_08.json',
         'A1-C02-L07': 'a1_ch2_lesson_07.json', 'A1-C02-L04': 'a1_ch2_lesson_04.json', 'A1-C02-L09': 'a1_ch2_lesson_09.json'}
ACTION = {r['screen_id']: (r['action'], r['reason']) for r in csv.DictReader((SRC / 'SCREEN_CHANGES.csv').open(encoding='utf-8-sig'))}
live = {lid: json.loads((BASE / f).read_text(encoding='utf-8')) for lid, f in FILES.items()}
strip = lambda s: {k: v for k, v in s.items() if k != 'authoring_note'}

changes, retired, out = [], [], {}
for lid in FILES:
    if lid in ('A1-C02-L02', 'A1-C02-L03'):
        new = json.loads((SRC / f'{lid}-REVISED-CANDIDATE.json').read_text(encoding='utf-8'))
        provenance = 'accepted A1-C02 Batch A v1.0 (00-project/accepted/A1-C02-batch-a-v1.0)'
    else:
        new = json.loads((HERE / 'staging-batch-b' / f'{lid}.json').read_text(encoding='utf-8'))
        provenance = 'A1-C02 Batch B v1 implementation (29 Nov 2026, pending review; superseded by design v1.1)'
    old = {s['id']: s for s in live[lid]['screens']}
    screens = []
    for s in new['screens']:
        o = old.get(s['id'])
        if o is not None and strip(o) == strip(s):
            screens.append(o)  # unchanged: keep the live object verbatim
            status = 'unchanged'
        else:
            screens.append(s)
            status = 'new' if o is None else 'revised'
        action = ACTION.get(s['id'], ('-', ''))[0]
        changes.append({'screen_id': s['id'], 'status': status, 'design_action': action,
                        'fields': sorted(k for k in set(o or {}) | set(s) if k != 'authoring_note' and (o or {}).get(k) != s.get(k)) if status == 'revised' else []})
    for sid, o in old.items():
        if sid not in {s['id'] for s in new['screens']}:
            action, reason = ACTION.get(sid, ('archive', ''))
            assert action == 'archive', (sid, action)
            retired.append({'screen_id': sid, 'lesson_id': lid, 'source': provenance, 'reason': reason, 'screen': o})
            changes.append({'screen_id': sid, 'status': 'retired (archived)', 'design_action': action, 'fields': []})
    # A screen kept as "keep" in the design must be identical to the live one (L02/L03 candidates; Batch B
    # screens whose design is unchanged, except the two near misses recorded in ADDED.json).
    out[lid] = {**new, 'screens': screens}

for lid, d in out.items():
    ids = [s['id'] for s in d['screens']]
    assert len(set(ids)) == len(ids)
    assert not ({r['screen_id'] for r in retired} & set(ids)), 'retired id reused'
    (OUT / f'{lid}.json').write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

archive = {'archived': '2026-11-29', 'reason': 'A1-C02 topic-policy refactor (owner, 29 Nov 2026): activities retired because they taught or depended on optional topic vocabulary (Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British, American) or were redundant. Never reuse these screen ids. ChatGPT\'s own copy of the retired design objects: 00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/source/ARCHIVED_ACTIVITIES.json.',
           'count': len(retired), 'activities': retired}
(OUT / 'a1_ch2_topic_refactor_retired_2026-11-29.json').write_text(json.dumps(archive, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
summary = {}
for c in changes:
    lid = c['screen_id'].rsplit('-S', 1)[0]
    summary.setdefault(lid, {}).setdefault(c['status'], 0)
    summary[lid][c['status']] += 1
(HERE / 'CHANGES.json').write_text(json.dumps({'summary': summary, 'screens': changes}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(json.dumps(summary), f'; {len(retired)} retired activities archived')
