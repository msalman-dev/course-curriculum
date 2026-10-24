#!/usr/bin/env python3
"""Read active pilot data; report structural links, never CEFR or runtime validity."""
import argparse
import collections
import json
from pathlib import Path


def audit(root):
    problems, courses = [], []
    for location in ['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'de/a1', 'de/a2', 'de/b1', 'de/b2', 'de/c1', 'de/c2']:
        base = root / 'levels' / location / '02-pilots'
        chapters, lessons, ids = [], {}, collections.defaultdict(list)
        for path in sorted(base.glob('ch*/data/*.json')):
            rel = str(path.relative_to(root))
            try:
                obj = json.loads(path.read_text())
            except Exception as exc:
                problems.append({'file': rel, 'problem': 'JSON parse', 'detail': str(exc)})
                continue
            if not isinstance(obj, dict):
                problems.append({'file': rel, 'problem': 'expected top-level object'})
                continue
            if obj.get('id'): ids[obj['id']].append(rel)
            if obj.get('schema_version') == 'lc-chapter/0.2':
                chapters.append((rel, obj))
            elif obj.get('schema_version') == 'lc-lesson/0.2':
                lessons[obj.get('id')] = (rel, obj)
                for screen in obj.get('screens', []):
                    if screen.get('id'): ids[screen['id']].append(rel)
        for ident, files in ids.items():
            if len(files) > 1: problems.append({'course': location, 'problem': 'duplicate active id', 'id': ident, 'files': files})
        linked = collections.Counter()
        for rel, chapter in chapters:
            for ident in chapter.get('lessons', []):
                linked[ident] += 1
                if ident not in lessons:
                    problems.append({'file': rel, 'problem': 'missing lesson reference', 'id': ident})
                elif lessons[ident][1].get('chapter_id') != chapter.get('id'):
                    problems.append({'file': lessons[ident][0], 'problem': 'chapter_id mismatch', 'id': ident})
        for ident, (rel, _) in lessons.items():
            if linked[ident] != 1:
                problems.append({'file': rel, 'problem': 'lesson must be referenced once', 'reference_count': linked[ident]})
        courses.append({'location': location, 'chapters': len(chapters), 'lessons': len(lessons), 'screens': sum(len(x[1].get('screens', [])) for x in lessons.values())})
    return {'root': str(root), 'check': 'JSON parsing, active-ID uniqueness and chapter/lesson link integrity only',
            'excluded': ['source copies', 'archives', 'canonical import bundle', 'schema validation', 'pedagogy', 'matcher', 'audio', 'live player'],
            'courses': courses, 'issues_count': len(problems), 'issues': problems}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    report = audit(args.root)
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k:v for k,v in report.items() if k not in ['issues','excluded']}, indent=2))
    if report['issues']: print(json.dumps(report['issues'][:20], ensure_ascii=False, indent=2))
