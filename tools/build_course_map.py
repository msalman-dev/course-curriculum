#!/usr/bin/env python3
"""Writes a course map of one level from the actual lesson files: every chapter, and every lesson's
title, objective, new language and recycled language. Useful context for anyone writing or
reviewing a lesson (it shows what learners have already been taught). Planned lessons that only
exist as outlines are listed as such.

    python3 tools/build_course_map.py A1      → 00-project/authoring/course-maps/A1_COURSE_MAP.md
"""
import glob
import json
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLANS = {  # outline-only lessons come from the level plan
    'A2': 'levels/a2/01-curriculum-development/en_a2_proposed_curriculum_v3.json',
    'B1': 'levels/b1/01-curriculum-development/en_b1_lesson_outlines_v0.4.json',
    'B2': 'levels/b2/01-curriculum-development/en_b2_lesson_outlines_v0.1.json',
    'C1': 'levels/c1/01-curriculum-development/en_c1_lesson_outlines_v0.1.json',
}


def main(level):
    lessons, chapters = {}, {}
    for f in glob.glob(str(ROOT / f'levels/{level.lower()}/02-pilots/*/data/*.json')):
        try:
            d = json.loads(Path(f).read_text())
        except json.JSONDecodeError:
            continue
        if d.get('schema_version') == 'lc-lesson/0.2':
            lessons[d['id']] = d
        elif d.get('schema_version') == 'lc-chapter/0.2':
            chapters[d['id']] = d
    plan = {}
    if level in PLANS and (ROOT / PLANS[level]).exists():
        for ch in json.loads((ROOT / PLANS[level]).read_text())['chapters']:
            plan[ch['id']] = ch
            chapters.setdefault(ch['id'], {'id': ch['id'], 'title': ch['title'], 'can_do': ch.get('can_do_goal') or ch.get('can_do') or ch.get('chapter_fields', {}).get('Can-Do', ''),
                                           'lessons': [l.get('id', f"{ch['id']}-L{i:02}") for i, l in enumerate(ch['lessons'], 1)], 'position': ch['chapter_number']})
    out = [f'# {level} course map (current lessons)', '',
           f'Generated {date.today().isoformat()} from the lesson files by `tools/build_course_map.py`. It shows what each lesson actually teaches; '
           f'the level\'s planned scope and progression are in its syllabus. Don\'t edit by hand.', '']
    total = full = 0
    for cid in sorted(chapters, key=lambda c: (chapters[c].get('position', 0), c)):
        ch = chapters[cid]
        out += [f'## {cid} · {ch["title"]}', '', f'**Can-do:** {ch.get("can_do", "")}', '']
        for i, lid in enumerate(ch['lessons'], 1):
            total += 1
            l = lessons.get(lid)
            if l:
                full += 1
                tl = l.get('target_language', {})
                out.append(f'{i}. **{lid} · {l["title"]}** ({l.get("kind", "lesson")}, {len(l["screens"])} screens): {l.get("micro_objective", "")}')
                if tl.get('core'):
                    out.append(f'   - New: {"; ".join(tl["core"])}')
                if l.get('recycled_language'):
                    out.append(f'   - Recycled: {"; ".join(l["recycled_language"])}')
            else:
                o = next((x for x in plan.get(cid, {}).get('lessons', []) if x.get('id') == lid), {})
                out.append(f'{i}. {lid} · {o.get("title", "?")}: outline only (not written yet). {o.get("can_do", "")}')
        out.append('')
    out.insert(4, f'{len(chapters)} chapters · {total} lessons ({full} written, {total - full} outline only).\n')
    dest = ROOT / f'00-project/authoring/course-maps/{level}_COURSE_MAP.md'
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text('\n'.join(out) + '\n')
    print('wrote', dest.relative_to(ROOT), f'({len(chapters)} chapters, {total} lessons)')


if __name__ == '__main__':
    for lvl in sys.argv[1:] or ['A1']:
        main(lvl.upper())
