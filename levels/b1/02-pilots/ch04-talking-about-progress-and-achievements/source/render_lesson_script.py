#!/usr/bin/env python3
"""Renders ../data/*.json as a readable lesson script (full_lesson_content_r4.md) for review.

Generated from the JSON every time, so the script never drifts from what the player shows.
Usage: python3 render_lesson_script.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / 'data'
OUT = HERE / 'full_lesson_content_r4.md'

chapter = json.loads((DATA / 'b1_ch4_chapter.json').read_text())
names = {c['id']: c['name'] for c in chapter['characters']}
name = lambda s: names.get(s, s.capitalize())


def options(opts):
    out = []
    for o in opts:
        out.append(f"   - {'✓' if o['correct'] else '✗'} {o['text']}  \n     _{o['feedback']}_")
        if o.get('reply'):
            out.append(f"     → {name(o['reply']['speaker'])}: “{o['reply']['text']}”")
    return out


def turns(ts):
    out = []
    for t in ts:
        if 'learner' in t:
            lr = t['learner']
            out.append(f"   - **You** ({lr.get('move', 'reply')}): accepts e.g. `{lr['accepted'][0]}`  \n     no match → _{lr['feedback_no_match']}_")
            for nm in lr['near_misses']:
                out.append(f"     near miss `{nm['pattern']}` → _{nm['feedback']}_")
        else:
            out.append(f"   - {name(t['speaker'])}: {t['text']}")
    return out


def screen(s):
    t = s['type']
    head = f"**{s['id'][-3:]} · {t}**" + (f" — {s['title']}" if s.get('title') else '')
    lines = [head]
    for key in ('eyebrow', 'subtitle', 'context', 'instruction', 'situation', 'goal', 'prompt', 'explanation', 'meaning', 'body'):
        if s.get(key):
            lines.append(f"   {key}: {s[key]}")
    if s.get('listen_first'):
        lines.append('   (listen first: text hidden until played)')
    if s.get('lines'):
        lines += [f"   - {name(l['speaker'])}: {l['text']}" for l in s['lines']]
    if s.get('target'):
        lines.append(f"   target: **{s['target']['text']}**")
    if s.get('example'):
        lines.append(f"   example: {s['example']['text']}")
    if s.get('turn'):
        lines.append(f"   {name(s['turn']['speaker'])}: “{s['turn']['text']}”")
    if s.get('stimulus') and s['stimulus'].get('audio'):
        lines.append(f"   audio ({name(s['stimulus']['audio']['speaker'])}): {s['stimulus']['audio']['text']}")
    for key in ('phrases', 'examples', 'items'):
        val = s.get(key)
        if val and isinstance(val[0], dict):
            lines += [f"   - {(v.get('label') + ': ') if v.get('label') else ''}{v['text']}" for v in val]
        elif val:
            lines += [f"   - {v}" for v in val]
    if s.get('model'):
        lines.append(f"   model: {s['model']['text']}")
    if s.get('focus'):
        lines.append(f"   focus ({s['focus']['kind']}): {s['focus']['marked_text']}")
    if s.get('tip'):
        lines.append(f"   tip: {s['tip']}")
    if s.get('support') and s['support'].get('text'):
        lines.append(f"   support: {s['support']['text']}".replace('\n', ' / '))
    if s.get('options'):
        lines += options(s['options'])
    if s.get('check'):
        lines.append(f"   check: {s['check']['prompt']}")
        lines += options(s['check']['options'])
    if s.get('accepted') and t != 'pronunciation':
        lines.append(f"   accepts e.g. `{s['accepted'][0]}`; no match → _{s['feedback_no_match']}_")
        lines += [f"   near miss `{n['pattern']}` → _{n['feedback']}_" for n in s.get('near_misses', [])]
    if s.get('turns'):
        lines += turns(s['turns'])
    if s.get('watch_for'):
        lines += [f"   tip if it appears: _{w['feedback']}_" for w in s['watch_for']]
    if s.get('checklist'):
        lines += [f"   ☐ {c}" for c in s['checklist']]
    if s.get('note'):
        lines.append(f"   note: {s['note']}")
    return '\n'.join(lines)


md = [f"# {chapter['id']} · {chapter['title']} — readable script (R4)", '',
      'Generated from `data/*.json` by `source/render_lesson_script.py`. Edit the JSON, then re-render. '
      '`reply_choice`, `open_response` and `listen_first` are proposed player additions (see `demo/app/src/proposed-screens/README.md`).', '',
      f"**Can-do:** {chapter['can_do']}", '', f"**Learner goal:** {chapter['learner_goal']}", '']
for i in range(1, 8):
    d = json.loads((DATA / f'b1_ch4_lesson_{i:02}.json').read_text())
    md += [f"## {d['id']} · {d['title']} ({d['kind']}, ~{d['estimated_minutes']} min, {len(d['screens'])} screens)", '',
           f"_{d['learner_promise']}_", '', f"- Objective: {d['micro_objective']}", f"- Core: {'; '.join(d['target_language']['core']) or '—'}",
           f"- Recycled: {'; '.join(d['recycled_language']) or '—'}", '']
    md += [screen(s) + '\n' for s in d['screens']]
    for sc in d.get('ai_scenarios', []):
        md += [f"**Scenario {sc['id']} · {sc['title']}** ({sc['mode']})", f"   situation: {sc['situation']}"] + turns(sc['turns']) + ['']
OUT.write_text('\n'.join(md) + '\n')
print('wrote', OUT.name, len(md), 'lines')
