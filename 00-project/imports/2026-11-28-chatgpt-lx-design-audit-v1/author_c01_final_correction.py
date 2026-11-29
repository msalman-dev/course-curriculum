"""A1-C01 final minor correction (owner, 29 Nov 2026): L02-S10 success feedback.

The guided exchange's feedback_success is shown at the end even when the learner skipped the line,
and the contract has no outcome-specific success field, so the wording must stay true after a skip:
"Good. You asked their name." → "You met the new visitor." Idempotent; reads the live file.

Run: python3 -I 00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/author_c01_final_correction.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
src = ROOT / 'levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_02.json'
lesson = json.loads(src.read_text(encoding='utf-8'))
s10 = next(s for s in lesson['screens'] if s['id'] == 'A1-C01-L02-S10')
s10['feedback_success'] = 'You met the new visitor.'
note = 'Final correction (owner, 29 Nov 2026): neutral end message, true after a skipped line (no outcome-specific success field exists).'
if note not in s10.get('authoring_note', ''):
    s10['authoring_note'] = f"{s10.get('authoring_note', '')} {note}".strip()
(HERE / 'staging-final' / 'A1-C01-L02.json').write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('A1-C01-L02-S10 feedback_success →', s10['feedback_success'])
