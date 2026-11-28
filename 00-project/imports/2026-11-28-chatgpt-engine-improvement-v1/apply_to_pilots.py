#!/usr/bin/env python3
"""Applies the engine improvement spec v1 (PILOT_GROUP_PLAN.json) to the two A1 pilots, using the
preview's proposed contracts (group, localizations, matching). Run once from the repo root:

    python3 00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/apply_to_pilots.py

What it does, per lesson (every existing screen id and response is kept):
  1. puts the screens in the plan's order;
  2. adds `group` to the plan's multi-screen containers ("set": language cards on one page;
     "sequence": answer screens in one frame). Single-screen containers need no group;
  3. moves the Arabic out of joined "English · Arabic" guidance into localizations.ar.<field>;
  4. A1-C02-L01 only: adds the plan's two matching screens after each country set (S29A, S26A,
     new ids with the letter convention). They add recognition; all recall screens stay.

Input: the v1.2 pilots (backup: 00-project/backups/2026-11-28-before-engine-v1-pilots/).
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
FILES = {
    'A1-C01-L01': ROOT / 'levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_01.json',
    'A1-C02-L01': ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_01.json',
}
# Titles for the plan's container ids (the plan gives ids only). A "sequence" title heads its frame.
TITLES = {
    'greetings': 'Two ways to say hello',
    'countries-a': 'Three countries',
    'origin-pattern': 'Ask and answer',
    'recall-a': 'Remember the countries',
    'countries-b': 'Three more countries',
    'recall-b1': 'Remember the countries',
    'recall-b2': 'Remember the words',
}
LOCALIZABLE = ['title', 'subtitle', 'context', 'situation', 'goal', 'prompt', 'secondary_text', 'note', 'meaning', 'explanation', 'intro']
JOINED = re.compile(r'^(?P<en>.*\S)\s+·\s+(?P<ar>[؀-ۿ].*)$', re.S)


def narrator(text):
    return {'text': text, 'speaker': 'narrator'}


def matching(screen_id, words, title):
    """words: [(id, English, Arabic)]."""
    return {
        'id': screen_id, 'type': 'matching', 'activity_type': None, 'support_level': 'S1', 'scored': False, 'critical': False, 'cta': 'Continue',
        'title': title,
        'prompt': 'Match each country to its Arabic name. Tap a word to hear it.',
        'localizations': {'ar': {'prompt': 'طابِق كل بلد مع اسمه بالعربية. اضغط على الكلمة لتسمعها.'}},
        'left': [{'id': w, 'text': en, 'audio': narrator(en)} for w, en, _ in words],
        'right': [{'id': f'{w}-ar', 'text': ar, 'lang': 'ar'} for w, _, ar in words],
        'pairs': [[w, f'{w}-ar'] for w, _, _ in words],
        'feedback_success': 'All right: ' + ', '.join(f'{en} = {ar}' for _, en, ar in words) + '.',
        'feedback_retry': 'Some pairs aren’t right yet. Tap a word to hear it, then try those again.',
        'authoring_note': 'Engine spec v1 (ENG-04): recognition after the set is presented, before cued recall. Adds recognition; replaces nothing. Valid in Arabic support mode only (the right side is the Arabic meaning).',
    }


EXTRA = {
    'A1-C02-L01': {
        'A1-C02-L01-S29A': matching('A1-C02-L01-S29A', [('egypt', 'Egypt', 'مصر'), ('brazil', 'Brazil', 'البرازيل'), ('japan', 'Japan', 'اليابان')], 'Match the countries'),
        'A1-C02-L01-S26A': matching('A1-C02-L01-S26A', [('china', 'China', 'الصين'), ('italy', 'Italy', 'إيطاليا'), ('australia', 'Australia', 'أستراليا')], 'Match the countries'),
    }
}
# Where the new screens go: after these screens.
AFTER = {'A1-C02-L01-S29A': 'A1-C02-L01-S29', 'A1-C02-L01-S26A': 'A1-C02-L01-S26'}


def localize(screen):
    texts = {}
    for field in LOCALIZABLE:
        value = screen.get(field)
        m = JOINED.match(value) if isinstance(value, str) else None
        if m:
            screen[field] = m['en']
            texts[field] = m['ar']
    if texts:
        screen.setdefault('localizations', {}).setdefault('ar', {}).update(texts)
    return sorted(texts)


def main():
    plan = json.loads((HERE / 'PILOT_GROUP_PLAN.json').read_text())
    for entry in plan['lessons']:
        lid = entry['lesson_id']
        path = FILES[lid]
        lesson = json.loads(path.read_text())
        by_id = {s['id']: s for s in lesson['screens']}
        order = []
        for c in entry['containers']:
            ids = [ch['screen_id'] for ch in c['children']]
            for sid in ids:
                s = by_id.pop(sid)
                s.pop('group', None)
                if len(ids) > 1:
                    s['group'] = {'id': c['id'], 'title': TITLES[c['id']], 'mode': c['mode']}
                order.append(s)
                for new_id, after in AFTER.items():
                    if after == sid and new_id in EXTRA.get(lid, {}):
                        order.append(EXTRA[lid][new_id])
        assert not by_id, f'{lid}: screens missing from the plan: {list(by_id)}'
        moved = {}
        for s in order:
            fields = localize(s)
            if fields:
                moved[s['id']] = fields
        lesson['screens'] = order
        path.write_text(json.dumps(lesson, indent=2, ensure_ascii=False) + '\n')
        print(f'{lid}: {len(order)} screens; groups: {sorted({s["group"]["id"] for s in order if "group" in s})}; Arabic moved to localizations on {len(moved)} screens')


if __name__ == '__main__':
    main()
