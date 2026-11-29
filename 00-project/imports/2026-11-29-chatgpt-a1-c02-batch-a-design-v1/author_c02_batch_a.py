"""A1-C02 Batch A (Stage 7B.4.2), 29 Nov 2026: A1-C02-L02, L06, L03 from ChatGPT's design package.

Translates source/<lesson>-DESIGN.json (a design specification, not lc-lesson JSON) into the
documented lc-lesson/0.2 contract plus the preview extensions in 00-project/authoring/SCREEN_TYPES.md.
Unknown design fields (proposed_type, evidence, asset, aliases, engine_boundary, …) are never copied
into lesson JSON; they become contract fields, authoring notes or the asset mapping.

Also writes: the archives of the old L02/L03 (with scenario A1-C02-AI-01), the chapter manifest in
the Architecture v1.1 order, the answer tests (from ANSWER_TEST_SEEDS.csv plus added cases), and the
migration record. Import with tools/import_lesson.mjs. Provenance only afterwards.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/author_c02_batch_a.py
"""
import copy
import csv
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / 'source'
ROOT = HERE.parents[2]
CH = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from'
OUT = HERE / 'staging'
# The baselines: the backup taken before this batch (the live files are the new lessons after import).
BASE = ROOT / '00-project/backups/2026-11-29-before-c02-batch-a'
OUT.mkdir(exist_ok=True)
NOTE = 'A1-C02 Batch A (Stage 7B.4.2 design, 29 Nov 2026)'

design = {lid: json.loads((SRC / f'{lid}-DESIGN.json').read_text(encoding='utf-8')) for lid in ('A1-C02-L02', 'A1-C02-L06', 'A1-C02-L03')}
assets = {row['screen_id']: row for row in csv.DictReader((SRC / 'ASSET_MAP.csv').open(encoding='utf-8-sig'))}
ADDED = []  # (screen id, what Claude added or changed beyond a literal translation)


def base(a, type_, *, activity=None, support=None, cta='Continue'):
    return {'id': a['id'], 'type': type_, 'activity_type': activity, 'support_level': support if support is not None else a.get('support_level'),
            'scored': False, 'critical': False, 'cta': cta}


def loc(screen, field, ar):
    if ar:
        screen.setdefault('localizations', {}).setdefault('ar', {})[field] = ar


def note(screen, text):
    screen['authoring_note'] = f'{NOTE}: {text}'


def image_for(screen_id, characters=None):
    row = assets.get(screen_id)
    if not row:
        return None
    brief = row['final_brief'].rstrip('.') + '. No text in the image.'
    return {'id': row['image_id'], 'aspect': '1:1' if row['temp_visual'].startswith(('🇲', '🇪', '🇹', '🇬', '🇺')) else '3:2', 'brief': brief, 'characters': characters or []}


def facts(d, meanings=None, marks=None):
    """Design facts {"City": "Cairo"} → [{label, meaning?, value, mark?}] in order."""
    out = []
    for label, value in d.items():
        f = {'label': label}
        if meanings and label in meanings:
            f['meaning'] = meanings[label]
        f['value'] = value
        if marks and label in marks:
            f['mark'] = marks[label]
        out.append(f)
    return out


def slug(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')


def line(text, speaker):
    return {'speaker': speaker, 'text': text, 'audio': {'text': text, 'speaker': speaker}}


def answer_fields(a, accepted=None, near=None):
    return {
        'accepted': accepted or a['accepted'],
        'near_misses': near or a['near_misses'],
        'feedback_no_match': a['feedback_no_match'],
    }


# ── Translators, one per design type ─────────────────────────────────────────────────────────────
def lesson_opening(a, eyebrow):
    s = base(a, 'lesson_opening', cta='Start')
    s.update({'eyebrow': eyebrow, 'title': a['title'], 'subtitle': a['prompt'], 'image': None})
    loc(s, 'subtitle', a.get('optional_ar'))
    return s


def language_card(a, label='New word'):
    s = base(a, 'language_card')
    s.update({'label': label, 'target': a['target'], 'meaning': a['required_meaning'], 'example': a.get('example'), 'note': None, 'image': image_for(a['id'])})
    if a.get('group'):
        s['group'] = a['group']
    return s


def speaking(a, *, title=None, accepted=None, near=None, situation=None):
    s = base(a, 'speaking', activity='AT-28')
    s.update({'title': title or a['title'], 'situation': situation, 'partner': {'audio': a['partner']['audio']} if a.get('partner') else None,
              'prompt': a['prompt'], 'support': None, 'secondary_text': None, 'feedback_success': a['feedback_success'],
              'allow_retry': True, 'text_fallback': True, **answer_fields(a, accepted, near)})
    if a.get('cue'):
        s['cue'] = a['cue']
    if a.get('role_facts'):
        s['role'] = {'facts': a['role_facts']}
    if a.get('group'):
        s['group'] = a['group']
    loc(s, 'prompt', a.get('optional_ar'))
    if a.get('engine_boundary'):
        note(s, a['engine_boundary'])
    elif a.get('evidence'):
        note(s, a['evidence'])
    return s


def text_input(a, *, accepted=None, near=None):
    s = base(a, 'text_input', activity='AT-07')
    s.update({'title': a['title'], 'prompt': a['prompt'], 'stimulus': None, 'support': None, 'secondary_text': None,
              'feedback_success': a['feedback_success'], 'allow_retry': True, **answer_fields(a, accepted, near)})
    if a.get('cue'):
        s['cue'] = a['cue']
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, (a.get('evidence') or 'controlled writing') + '. The matcher ignores case and punctuation: the learner self-checks them; no orthography claim.')
    return s


def matching(a):
    s = base(a, 'matching', support='S1')
    left, right, pairs = [], [], []
    for p in a['pairs']:
        lid = slug(p['left']['text'])
        left.append({'id': lid, 'text': p['left']['text'], 'audio': p['left']['audio']})
        right.append({'id': f'{lid}-ar', 'text': p['right'], 'lang': p.get('right_lang', 'ar')})
        pairs.append([lid, f'{lid}-ar'])
    s.update({'title': a['title'], 'prompt': a['prompt'], 'left': left, 'right': right, 'pairs': pairs,
              'feedback_success': a['feedback_success'], 'feedback_retry': a['feedback_retry']})
    loc(s, 'prompt', a.get('optional_ar'))
    return s


def notice(a, examples=None, highlight_per_example=None):
    s = base(a, 'notice', activity='AT-11', support='S1')
    ex = examples
    if ex is None:
        ex = []
        for i, m in enumerate(a['models']):
            e = {'text': m['text'], 'audio': m['audio']}
            hl = highlight_per_example[i] if highlight_per_example else [h for h in a.get('highlight', []) if h in m['text']]
            if hl:
                e['highlight'] = hl
            if m.get('label'):
                e['label'] = m['label']
            ex.append(e)
    s.update({'title': a['title'], 'explanation': a['explanation'], 'examples': ex, 'image': image_for(a['id'])})
    loc(s, 'explanation', a.get('optional_ar'))
    return s


def choice(a, activity='AT-16'):
    s = base(a, 'choice', activity=activity, support='S0')
    s.update({'prompt': a['prompt'], 'stimulus': a.get('stimulus'), 'options': a['options'], 'transcript_after': bool(a.get('transcript_after')), 'max_replays': None})
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, f'design title "{a["title"]}" (a choice screen has no title field); {a.get("evidence", "")}'.rstrip('; '))
    return s


def reorder(a):
    s = base(a, 'reorder', activity='AT-08', support='S1')
    s.update({'prompt': a['prompt'], 'mode': 'words', 'items': a['tiles'], 'correct_orders': [a['correct_order']],
              'feedback_correct': a['feedback_success'], 'feedback_incorrect': a['feedback_no_match']})
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, f'design title "{a["title"]}" (a reorder screen has no title field); {a.get("evidence", "")}')
    return s


def explorer(a, *, profile=False, names=True, marks=None):
    """profile_explorer and pattern_explorer designs → the (extended) pattern_explorer contract."""
    s = base(a, 'pattern_explorer', activity='AT-11', support='S1')
    models = []
    if profile:
        labels = a.get('required_labels', {})
        for p in a['profiles']:
            m = {'id': p['id']}
            if names:
                m['name'] = p['name']
            m['facts'] = facts(p['facts'], labels)
            m['lines'] = [line(x['text'], x['audio']['speaker']) for x in p['models']]
            models.append(m)
    else:
        for p in a['models']:
            m = {'id': p['id'], 'speaker': p['speaker'], 'addressee': p['addressee'], 'facts': facts(p['facts']),
                 'text': p['text'], 'audio': p['audio'], 'meaning': p.get('meaning')}
            if p.get('highlight'):
                m['highlight'] = p['highlight']
            models.append(m)
    s.update({'title': a['title'], 'intro': a['prompt'], 'image': image_for(a['id']), 'models': models})
    if a.get('contrast'):
        s['contrast'] = a['contrast']
    loc(s, 'intro', a.get('optional_ar'))
    note(s, f'design type {a["proposed_type"]} → pattern_explorer ({"profile: card name, labelled facts with required meanings, authored lines" if profile else "perspective: speaker → addressee, facts, highlights"}). {a.get("evidence", "")}')
    return s


def guided(a, situation, turns, *, phrase_bank=None):
    s = base(a, 'guided_exchange', activity='AT-30', support='S1')
    s.update({'title': a['title'], 'situation': situation, 'goal': a['goal'], 'role': {'facts': a['role_facts']}, 'phrase_bank': phrase_bank or [],
              'turns': turns, 'feedback_success': a['feedback_success'], 'text_fallback': True, 'allow_retry': True})
    loc(s, 'goal', a.get('optional_ar'))
    note(s, f'{a.get("context", "")} Per-turn intent is in the goal (learner "move" is not shown to learners).')
    return s


def learner(t, accepted=None, near=None):
    l = copy.deepcopy(t['learner'])
    if accepted:
        l['accepted'] = accepted
    if near:
        l['near_misses'] = near
    return {'learner': {'move': l['move'], 'required': True, 'accepted': l['accepted'], 'near_misses': l['near_misses'], 'feedback_no_match': l['feedback_no_match']}}


def character(t):
    return {'speaker': t['speaker'], 'text': t['text'], 'audio': t['audio']}


def recap(a):
    s = base(a, 'recap', cta='Finish lesson')
    s.update({'title': a['title'], 'items': a['lines']})
    return s


def by_id(d):
    return {a['id']: a for a in d['activities']}


# ── A1-C02-L02 Talking About Your City and Country ───────────────────────────────────────────────
d = design['A1-C02-L02']
A = by_id(d)
P = 'A1-C02-L02'
screens = []
for a in d['activities']:
    sid, t = a['id'], a['proposed_type']
    if t == 'lesson_opening':
        s = lesson_opening(a, 'Chapter 2 · Lesson 2')
    elif t == 'profile_explorer':
        s = explorer(a, profile=True)
    elif t == 'language_card':
        s = language_card(a)
    elif t == 'matching':
        s = matching(a)
    elif t == 'notice':
        s = notice(a, highlight_per_example=[['the United Kingdom'], ['the UK'], ['the United States'], ['the US']])
    elif t == 'choice':
        s = choice(a)
    elif t == 'recap':
        s = recap(a)
    elif t == 'text_input':
        s = text_input(a)
    elif t == 'speaking':
        if sid in (f'{P}-S28', f'{P}-S42'):
            short, long_ = ('UK', 'United Kingdom') if sid.endswith('S28') else ('US', 'United States')
            s = speaking(a, accepted=[f"(I'm|I am) from the ({short}|{long_})."],
                         near=[{'pattern': f"(I'm|I am) from {short}.", 'feedback': f'Use the before {short}.'},
                               {'pattern': f"(I'm|I am) from {long_}.", 'feedback': f'Use the before {long_}.'}])
            ADDED.append((sid, f'accepted written as one pattern covering the design\'s four forms; near misses also catch "I am from {short}/{long_}."'))
        elif sid in (f'{P}-S26', f'{P}-S27'):
            short, long_ = ('US', 'United States') if sid.endswith('S26') else ('UK', 'United Kingdom')
            s = speaking(a, accepted=[f'[the] ({long_}|{short})'])
        else:
            s = speaking(a)
    elif t == 'guided_exchange':
        tr = a['turns']
        s = guided(a, 'Role-play: Leo is a visitor.', [
            character(tr[0]),
            learner(tr[1], accepted=["(I'm|I am) from Madrid. (And you|Where are you from)?"],
                    near=[{'pattern': "(I'm|I am) from Madrid.", 'feedback': 'Good! Now ask Leo the same question.'},
                          {'pattern': "(I'm|I am) from Spain. [(And you|Where are you from)?]", 'feedback': 'Good country answer. Give your city this time.'}]),
            character(tr[2]),
            learner(tr[3], accepted=['Nice to meet you[, too] [Leo].', 'You too.'],
                    near=[{'pattern': 'Nice to meet', 'feedback': 'Finish the expression: Nice to meet you.'}]),
        ])
        ADDED.append((sid, 'situation "Role-play: Leo is a visitor." (required field; reveals no origin); "Nice to meet you, too, Leo." also accepted'))
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    screens.append(s)

l02 = json.loads((BASE / 'a1_ch2_lesson_02.json').read_text(encoding='utf-8'))
arch = d['architecture']
l02_new = {
    'schema_version': 'lc-lesson/0.2', 'id': P, 'chapter_id': 'A1-C02', 'position': 2, 'kind': 'lesson',
    'title': arch['title'], 'learner_promise': d['learner_promise'], 'micro_objective': arch['can_do'],
    'estimated_minutes': 20, 'support_range': ['S0', 'S1'],
    'target_language': {'core': arch['core_words'] + d['productive_chunks'], 'exposure': ['Cairo', 'Rio de Janeiro', 'Ankara', 'Madrid'],
                        'supporting': d['supporting_language']},
    'recycled_language': d['recycled_language'],
    'completion': {'title': 'Nice work!', 'ability': 'You practised giving your city and country, and five more country names.',
                   'recap': d['completion_recap'], 'next_preview': 'Next: talk about your role.', 'cta': 'Continue to Lesson 3'},
    'screens': screens,
}

# ── A1-C02-L06 Talking About Your Role ───────────────────────────────────────────────────────────
d = design['A1-C02-L06']
P = 'A1-C02-L06'
screens = []
for a in d['activities']:
    sid, t = a['id'], a['proposed_type']
    if t == 'lesson_opening':
        s = lesson_opening(a, 'Chapter 2 · Lesson 3')
    elif t == 'situation':
        s = base(a, 'situation')
        s.update({'eyebrow': None, 'title': a['title'], 'context': a['context'], 'image': image_for(sid, ['maya', 'alex']),
                  'lines': [line(x['text'], x['audio']['speaker']) for x in a['lines']]})
        loc(s, 'context', a.get('optional_ar'))
    elif t == 'language_card':
        s = language_card(a)
    elif t == 'matching':
        s = matching(a)
    elif t == 'notice':
        hl = {f'{P}-S08': [[], ['a student'], ['a teacher']], f'{P}-S17': [['new', 'here'], ['here']]}[sid]
        s = notice(a, highlight_per_example=hl)
    elif t == 'pattern_explorer':
        s = explorer(a)
    elif t == 'choice':
        s = choice(a)
    elif t == 'text_input':
        two = "((I'm|I am) Leo|My (name's|name is) Leo)"
        s = text_input(a, accepted=[f"{two}. (I'm|I am) a student.", f"(I'm|I am) a student. {two}."],
                       near=[{'pattern': "(I'm|I am) Leo.", 'feedback': 'Good. Add your role.'},
                             {'pattern': "(I'm|I am) a student.", 'feedback': 'Good. Add your name.'},
                             {'pattern': f"{two}. (I'm|I am) student.", 'feedback': 'Use a before student.'}])
        ADDED.append((sid, 'accepted as two patterns: the design\'s eight forms, and the same facts in the opposite order (role first, as the brief allows)'))
    elif t == 'speaking':
        if sid == f'{P}-S06':
            # The design's literal near misses, plus the forms typed without the shadda.
            s = speaking(a, near=a['near_misses'][:3] + [{'pattern': '(معلم|معلمة)', 'feedback': 'Say it in English.'}] + a['near_misses'][3:])
        else:
            s = speaking(a)
    elif t == 'guided_exchange':
        tr = a['turns']
        s = guided(a, 'Role-play: your first day in class.', [
            character(tr[0]),
            learner(tr[1], accepted=["((I'm|I am) Mia|My (name's|name is) Mia). (I'm|I am) a student."],
                    near=[{'pattern': "((I'm|I am) Mia|My (name's|name is) Mia).", 'feedback': 'Good. Now give your role.'},
                          {'pattern': "(I'm|I am) a student.", 'feedback': 'Good. Give your name too.'}]),
            character(tr[2]),
            learner(tr[3], accepted=["(I'm|I am) new here."], near=[{'pattern': "(I'm|I am) new.", 'feedback': 'Add here.'}]),
            character(tr[4]),
            learner(tr[5], accepted=['Nice to meet you[, too] [Alex].', 'You too.'], near=[{'pattern': 'Nice to meet', 'feedback': 'Finish the expression: Nice to meet you.'}]),
        ])
        ADDED.append((sid, 'situation "Role-play: your first day in class." (required field)'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    screens.append(s)
ADDED.append((f'{P}-S06', 'near miss added for معلم / معلمة typed without the shadda'))
arch = d['architecture']
l06_new = {
    'schema_version': 'lc-lesson/0.2', 'id': P, 'chapter_id': 'A1-C02', 'position': 3, 'kind': 'lesson',
    'title': arch['title'], 'learner_promise': d['learner_promise'], 'micro_objective': arch['can_do'],
    'estimated_minutes': 18, 'support_range': ['S0', 'S1'],
    'target_language': {'core': arch['core_words'] + d['productive_chunks'], 'exposure': ['a person', 'a class', 'a new student'],
                        'supporting': d['supporting_language']},
    'recycled_language': d['recycled_language'],
    'completion': {'title': 'Nice work!', 'ability': 'You practised saying your role and understanding someone else’s.',
                   'recap': d['completion_recap'], 'next_preview': 'Next: check details and correct mistakes.', 'cta': 'Continue to Lesson 4'},
    'screens': screens,
}

# ── A1-C02-L03 Checking Personal Information ─────────────────────────────────────────────────────
d = design['A1-C02-L03']
P = 'A1-C02-L03'
old03 = json.loads((BASE / 'a1_ch2_lesson_03.json').read_text(encoding='utf-8'))
screens = []
for a in d['activities']:
    sid, t = a['id'], a['proposed_type']
    if t == 'lesson_opening':
        s = lesson_opening(a, 'Chapter 2 · Lesson 4')
    elif t == 'profile_explorer':
        # S13: one person (Maya) on every card, so the cards are the fact labels; S22: two people.
        s = explorer(a, profile=True, names=sid.endswith('S22'))
    elif t == 'pattern_explorer':
        s = explorer(a)
    elif t == 'language_card':
        if sid.endswith('S06'):
            old = next(x for x in old03['screens'] if x['id'] == sid)
            s = language_card(a, label=old['label'])
            ADDED.append((sid, 'kept identity and label; target, meaning (now Arabic, required) and example from the design; old English-prose meaning, note and picture removed'))
        else:
            s = language_card(a, label='New phrase' if sid.endswith('S42') else 'New word')
    elif t == 'notice':
        if sid.endswith('S27'):
            m = a['models']
            s = notice(a, examples=[
                {'text': 'Room A. Room B.', 'audio': {'text': 'Room A. Room B.', 'speaker': 'narrator'}, 'label': 'الغرفة A / الغرفة B'},
                {**{k: m[2][k] for k in ('text', 'audio')}, 'highlight': ['Am I'], 'label': m[2]['label']},
                {**{k: m[3][k] for k in ('text', 'audio')}, 'highlight': ['you are'], 'label': m[3]['label']},
                {**{k: m[4][k] for k in ('text', 'audio')}, 'highlight': ["you aren't"], 'label': m[4]['label']},
            ])
            ADDED.append((sid, 'the design\'s five examples exceed the app\'s notice limit (4): "Room A." and "Room B." are one example, "Room A. Room B.", whose label is their required meanings (الغرفة A / الغرفة B, shown as the meaning)'))
        else:
            hl = {f'{P}-S14': [[], ['Are you'], ['I am']], f'{P}-S16': [[], ['right']], f'{P}-S23': [['I am'], ["I'm not"], ['I am not']]}[sid]
            s = notice(a, highlight_per_example=hl)
    elif t == 'choice':
        s = choice(a)
    elif t == 'reorder':
        s = reorder(a)
    elif t == 'speaking':
        acc = None
        near = None
        if sid.endswith('S43'):
            acc = ["(That's|That is) right."]
        elif sid.endswith('S25'):
            acc = ["No[, (I'm|I am) not.] (I'm|I am) from China."]
            near = [{'pattern': "No, (I'm|I am) not.", 'feedback': 'Good. Now give the correct country.'}, {'pattern': "No, (I'm|I am) from Japan.", 'feedback': 'Check your country: China.'}]
        elif sid.endswith('S26'):
            acc = ["No[, (I'm|I am) not.] (I'm|I am) a student."]
            near = [{'pattern': "No, (I'm|I am) not.", 'feedback': 'Good. Now give your role.'}, {'pattern': "No, (I'm|I am) student.", 'feedback': 'Use a before student.'}]
        elif sid.endswith('S31'):
            acc = ["(You aren't|You're not|You are not) in Room A."]
        elif sid.endswith('S35'):
            near = a['near_misses'] + [{'pattern': '(معلم|معلمة)', 'feedback': 'Say it in English.'}]
            ADDED.append((sid, 'near miss added for معلم / معلمة typed without the shadda'))
        s = speaking(a, accepted=acc, near=near)
    elif t == 'guided_exchange':
        tr = a['turns']
        if sid.endswith('S44'):
            s = guided(a, 'Role-play: Leo asks about your role.', [
                character(tr[0]),
                learner(tr[1], accepted=['Yes, I am. (And you|Are you a student)?']),
                character(tr[2]),
            ])
        elif sid.endswith('S36'):
            s = guided(a, 'Role-play: Alex checks your details at reception.', [
                character(tr[0]),
                learner(tr[1], accepted=['Yes, I am.', "[Yes,] (That's|that is) right.", "Yes, (I'm|I am) Mia."],
                        near=[{'pattern': "No, (I'm|I am) not.", 'feedback': 'Check your name. It is Mia.'}]),
                character(tr[2]),
                learner(tr[3], accepted=["No[, (I'm|I am) not.] (I'm|I am) from Mexico."],
                        near=[{'pattern': "No, (I'm|I am) not.", 'feedback': 'Good. Give the correct country.'}, {'pattern': 'Yes, I am.', 'feedback': 'Check your country: Mexico.'}]),
                character(tr[4]),
                learner(tr[5], accepted=['[OK.] Are you a teacher?'],
                        near=[{'pattern': "(You are|You're) a teacher.", 'feedback': 'Make a question with Are you.'}, {'pattern': 'Are you teacher?', 'feedback': 'Use a before teacher.'}]),
                character(tr[6]),
                learner(tr[7], accepted=['Nice to meet you[, too] [Alex].', 'You too.'], near=[{'pattern': 'Nice to meet', 'feedback': 'Finish the expression: Nice to meet you.'}]),
            ])
            ADDED.append((sid, 'also accepted: "Yes, I\'m Mia." / "Yes, I am Mia." (turn 1), "OK. Are you a teacher?" (turn 3), "Nice to meet you, too, Alex."'))
        else:  # S37
            s = guided(a, 'Role-play: a visitor asks you about her room.', [
                character(tr[0]),
                learner(tr[1], accepted=["No, (you aren't|you're not|you are not)."],
                        near=[{'pattern': "No, (I'm|I am) not.", 'feedback': 'Answer about Mia with you.'}, {'pattern': 'Yes, you are.', 'feedback': 'Check the location: Room B.'}]),
                character(tr[2]),
                learner(tr[3], accepted=['Yes, you are.'],
                        near=[{'pattern': 'Yes, I am.', 'feedback': 'Answer about Mia with you.'}, {'pattern': "No, (you aren't|you're not|you are not).", 'feedback': 'Room B is correct.'}]),
                character(tr[4]),
                learner(tr[5], accepted=['(Bye|Goodbye|See you later|See you) [Mia].'], near=[{'pattern': 'Good (morning|afternoon|evening).', 'feedback': 'Choose a closing expression.'}]),
            ])
        ADDED.append((sid, f'situation "{s["situation"]}" (required field)'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    screens.append(s)
arch = d['architecture']
l03_new = {
    'schema_version': 'lc-lesson/0.2', 'id': P, 'chapter_id': 'A1-C02', 'position': 4, 'kind': 'lesson',
    'title': arch['title'], 'learner_promise': d['learner_promise'], 'micro_objective': arch['can_do'],
    'estimated_minutes': 22, 'support_range': ['S0', 'S1'],
    'target_language': {'core': arch['core_words'] + d['productive_chunks'], 'exposure': ['Room A', 'Room B'], 'supporting': d['supporting_language']},
    'recycled_language': d['recycled_language'],
    'completion': {'title': 'Nice work!', 'ability': 'You practised checking details, and saying yes or no and the right information.',
                   'recap': d['completion_recap'], 'next_preview': 'Next: talk about us.', 'cta': 'Continue to Lesson 5'},
    'screens': screens,
}

# ── Archives of the old L02 / L03 (residence and language; candidate for the later C09 block) ───
archive_dir = CH / 'archive'
for lid, old in (('02', l02), ('03', old03)):
    rec = {'archived': '2026-11-29', 'reason': 'Replaced by the A1-C02 Batch A design (Stage 7B.4.2). The residence and language content is kept for its approved future placement (candidate: the later C09 block in Architecture v1.1; not authorised yet). Do not reuse these screen ids or scenario ids.',
           'source_file': f'levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_{lid}.json', 'lesson': old}
    (OUT / f'a1_ch2_lesson_{lid}_archived_2026-11-29.json').write_text(json.dumps(rec, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

# ── Chapter manifest: Architecture v1.1 order (lessons without files only warn) ─────────────────
chapter = json.loads((BASE / 'a1_ch2_chapter.json').read_text(encoding='utf-8'))
chapter['lessons'] = ['A1-C02-L01', 'A1-C02-L02', 'A1-C02-L06', 'A1-C02-L03', 'A1-C02-L08', 'A1-C02-L07', 'A1-C02-L04',
                      'A1-C02-L09', 'A1-C02-L10', 'A1-C02-L11', 'A1-C02-L12', 'A1-C02-L13', 'A1-C02-L05']

for name, doc in (('A1-C02-L02.json', l02_new), ('A1-C02-L06.json', l06_new), ('A1-C02-L03.json', l03_new), ('A1-C02.chapter.json', chapter)):
    (OUT / name).write_text(json.dumps(doc, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'ADDED.json').write_text(json.dumps(ADDED, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'wrote {OUT}: L02 {len(l02_new["screens"])}, L06 {len(l06_new["screens"])}, L03 {len(l03_new["screens"])} screens; {len(ADDED)} recorded additions')
