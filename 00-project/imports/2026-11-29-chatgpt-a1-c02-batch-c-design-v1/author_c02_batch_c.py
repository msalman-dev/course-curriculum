"""A1-C02 Batch C (owner authorisation 30 Nov 2026): A1-C02-L10 "Asking About Another Person" (position 9)
and A1-C02-L11 "Asking About a Group" (position 10), from ChatGPT's design package (source/).

Translates source/BATCH_C_DESIGN.json (the controlling screen-level design; conceptual field names, not
lc-lesson JSON) into the documented lc-lesson/0.2 contract plus the preview extensions in
00-project/authoring/SCREEN_TYPES.md, including the approved Information Board (guided_exchange
`information_board`, character-turn `reveal`, learner-turn `active_card`). Design-only fields (evidence,
audio_gate, guard, notes, skip_policy, …) never go into lesson JSON: they become contract fields, learner
text where the design asks for it, or authoring notes. Every adaptation beyond a literal translation is
recorded in staging-batch-c/ADDED.json.

The design's accepted strings are literal examples; here they become answer patterns with explicit
full/contracted alternations (the app matcher also expands he's, she's, they're, isn't, aren't; it does
not expand who's / where's, so both are listed). build_c02c_tests.py checks every literal example.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/author_c02_batch_c.py
Then import: node tools/import_lesson.mjs <staging files> (validates first).
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / 'source'
OUT = HERE / 'staging-batch-c'
OUT.mkdir(exist_ok=True)
NOTE = 'A1-C02 Batch C (design v1.0, owner authorisation 30 Nov 2026)'
DESIGN = {L['architecture']['id']: L for L in json.loads((SRC / 'BATCH_C_DESIGN.json').read_text(encoding='utf-8'))}
ADDED = []  # (screen id, adaptation)
PRACTICE = {'title': 'Practice card', 'localizations': {'ar': {'title': 'بطاقة تدريبية'}}}


def base(a, type_, *, activity=None, support=None, cta='Continue'):
    return {'id': a['id'], 'type': type_, 'activity_type': activity, 'support_level': support, 'scored': False, 'critical': False, 'cta': cta}


def loc(s, field, ar):
    if ar:
        s.setdefault('localizations', {}).setdefault('ar', {})[field] = ar


def note(s, text):
    s['authoring_note'] = f'{NOTE}: {text}'


def added(sid, text):
    ADDED.append([sid, text])


def line(x):
    return {'speaker': x['speaker'], 'text': x['text'], 'audio': {'text': x['audio']['text'], 'speaker': x['audio']['speaker']}}


def facts(d):
    return [{'label': k, 'value': v.replace('; ', ' · ')} for k, v in d.items()]


def role(a):
    assert a.get('role_title') in (None, 'Practice card') and a.get('role_title_ar') in (None, 'بطاقة تدريبية')
    return {**PRACTICE, 'facts': facts(a['role_facts'])}


def card_text(d):
    """A choice screen's practice facts as its documented short text card (stimulus.text)."""
    return 'Practice card\n' + '\n'.join(f'{k}: {v}' for k, v in d.items())


# ── Translators ─────────────────────────────────────────────────────────────────────────────────
def lesson_opening(a, n):
    s = base(a, 'lesson_opening')
    s.update({'eyebrow': f'Chapter 2 · Lesson {n}', 'title': a['title'], 'subtitle': a['prompt'], 'image': None})
    loc(s, 'subtitle', a.get('optional_ar'))
    return s


def dialogue(a, instruction):
    s = base(a, 'dialogue')
    s.update({'title': a['title'], 'instruction': instruction, 'image': None, 'lines': [line(x) for x in a['lines']]})
    loc(s, 'instruction', a.get('optional_ar'))
    bits = [a['evidence']]
    if a.get('note'):
        bits.append(a['note'])
    if a.get('role_facts'):
        bits.append(f'design practice card {json.dumps(a["role_facts"], ensure_ascii=False)} not represented: a dialogue screen has no role card (the lines carry the facts)')
        added(a['id'], f'practice card {json.dumps(a["role_facts"], ensure_ascii=False)} not shown (no role card on dialogue); English instruction "{instruction}" written from the supplied Arabic support line')
    else:
        added(a['id'], f'English instruction "{instruction}" written from the supplied Arabic support line')
    note(s, '; '.join(bits))
    return s


def notice(a, highlights=None):
    s = base(a, 'notice', activity='AT-11', support='S1')
    ex = []
    for i, m in enumerate(a['models']):
        e = {'text': m['text'], 'audio': {'text': m['audio']['text'], 'speaker': m['audio']['speaker']}}
        if highlights and highlights[i]:
            e['highlight'] = highlights[i]
        ex.append(e)
    s.update({'title': a['title'], 'explanation': a['note'], 'examples': ex, 'image': None})
    if a.get('layout'):
        s['layout'] = a['layout']
    loc(s, 'explanation', a.get('optional_ar'))
    note(s, a['evidence'] + (f'; design visual: {a["visual"]}' if a.get('visual') else ''))
    return s


def choice(a):
    s = base(a, 'choice', activity='AT-16', support='S0')
    stimulus = None
    bits = [f'design title "{a["title"]}" (a choice screen has no title field)']
    if a.get('audio'):
        stimulus = {'audio': {'text': a['audio']['text'], 'speaker': a['audio']['speaker']}}
        bits.append('audio-first comprehension: no transcript or label before the first answer (the transcript is shown only after answering)')
    elif a.get('reading_text'):
        stimulus = {'text': a['reading_text']}
        bits.append('reading: the text stays on screen while answering; not translated before the answer')
    elif a.get('role_facts'):
        stimulus = {'text': card_text(a['role_facts'])}
        bits.append('the practice card is the documented short text card (stimulus.text)')
        added(a['id'], 'practice card shown as the choice\'s documented text card (stimulus.text, "Practice card" first line): a choice screen has no role card; the Arabic heading is not shown')
    s.update({'prompt': a['prompt'], 'stimulus': stimulus, 'options': a['options'], 'transcript_after': bool(stimulus and 'audio' in stimulus), 'max_replays': None})
    loc(s, 'prompt', a.get('optional_ar'))
    if a.get('evidence'):
        bits.append(a['evidence'])
    if a.get('audio_gate'):
        bits.append(f'{a["audio_gate"]}: the preview uses the browser voice, which nobody has checked')
    if a.get('note'):
        bits.append(a['note'])
    note(s, '; '.join(bits))
    return s


def reorder(a, prompt=None):
    """Design tokens keep "?" apart; the documented convention attaches it to the last word tile."""
    s = base(a, 'reorder', activity='AT-08', support='S1')
    tokens, order = list(a['tokens']), list(a['correct_order'])
    assert order[-1] == '?' and sorted(tokens) == sorted(order)
    last = order[-2]
    items = [t + '?' if t == last else t for t in tokens if t != '?']
    order = order[:-2] + [last + '?']
    assert items != order
    s.update({'prompt': prompt or a['prompt'], 'mode': 'words', 'items': items, 'correct_orders': [order],
              'feedback_correct': a['feedback_success'], 'feedback_incorrect': a['feedback_no_match']})
    loc(s, 'prompt', a.get('optional_ar'))
    bits = [f'design title "{a["title"]}" (a reorder screen has no title field)', 'the question mark joins the last tile (documented tile convention); word order unchanged']
    if a.get('role_facts'):
        bits.append(f'design practice card {json.dumps(a["role_facts"], ensure_ascii=False)}: a reorder screen has no role card; its purpose is in the prompt')
        added(a['id'], f'practice card {json.dumps(a["role_facts"], ensure_ascii=False)} expressed in the prompt "{prompt}" (a reorder screen has no role card)')
    note(s, '; '.join(bits))
    return s


def speaking(a, accepted, near):
    s = base(a, 'speaking', activity='AT-28', support='S1')
    s.update({'title': a['title'], 'situation': None, 'partner': None, 'prompt': a['prompt'], 'support': None, 'secondary_text': None,
              'feedback_success': a['feedback_success'], 'allow_retry': True, 'text_fallback': True,
              'accepted': accepted, 'near_misses': near, 'feedback_no_match': a['feedback_no_match']})
    if a.get('role_facts'):
        s['role'] = role(a)
    loc(s, 'prompt', a.get('optional_ar'))
    bits = [a.get('evidence', 'controlled production'), 'typed fallback is not speaking']
    if a.get('guard'):
        bits.append(f'preview short-answer guard ({a["guard"]}): a bare contracted "Yes, …\'s / …\'re." is rejected before matching')
    note(s, '; '.join(bits))
    return s


def text_input(a, accepted, near):
    s = base(a, 'text_input', activity='AT-07', support='S1')
    review = a['writing_review'].rstrip('.')
    success = a['feedback_success'] + f' Now check it yourself: {review[6].lower() + review[7:] if review.startswith("Check ") else review}.'
    s.update({'title': a['title'], 'prompt': a['prompt'], 'stimulus': None, 'support': None, 'secondary_text': None,
              'feedback_success': success, 'allow_retry': True, 'accepted': accepted, 'near_misses': near, 'feedback_no_match': a['feedback_no_match']})
    s['role'] = role(a)
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, 'controlled writing. The matcher ignores case and punctuation: the learner checks them (the design\'s writing review is the self-check in the success message); no orthography claim.')
    added(a['id'], f'writing review "{a["writing_review"]}" as the self-check in the success message')
    return s


def pronunciation(a, kind, marked, near):
    s = base(a, 'pronunciation', activity='AT-26', support='S1')
    s.update({'title': a['title'], 'instruction': a['prompt'], 'model': {'text': a['model']['text'], 'audio': {'text': a['model']['audio']['text'], 'speaker': a['model']['audio']['speaker']}},
              'focus': {'kind': kind, 'marked_text': marked}, 'tip': a['focus'], 'record': True,
              'feedback_clear': a['feedback_success'], 'accepted': a['accepted'], 'near_misses': near, 'feedback_no_match': a['feedback_no_match']})
    loc(s, 'instruction', a.get('optional_ar'))
    note(s, f'{a["evidence"]}. The app checks words only; it never judges the sound. Human audio QA needed before learners (browser voice in the preview).')
    added(a['id'], f'pronunciation focus {kind} "{marked}" (the design\'s focus text is the tip)')
    return s


def recap(a):
    s = base(a, 'recap', cta='Finish lesson')
    s.update({'title': a['title'], 'items': a['items']})
    note(s, a['evidence'])
    return s


def explorer_perspective(a):
    s = base(a, 'pattern_explorer', activity='AT-11', support='S1')
    participants = [{'speaker': p['speaker'], **({'facts': p['facts']} if p.get('facts') else {})} for p in a['participants']]
    models = [{'id': m['id'], 'facts': [], 'speaker': m['speaker'], 'addressee': m['addressee'], 'referent': m['referent'], 'lines': [line(l) for l in m['lines']]} for m in a['models']]
    s.update({'title': a['title'], 'intro': None, 'note': a['note'], 'image': None, 'layout': 'perspective', 'participants': participants, 'models': models,
              'groups': [{'id': g['id'], 'members': g['members'], 'facts': g['facts']} for g in a['groups']]})
    loc(s, 'note', a.get('optional_ar'))
    note(s, f'Batch B multi-participant perspective; {a["evidence"]}; every view must be opened, nothing scored. {a["design_note"]}')
    return s


def guided(a, turns_out, *, board=None):
    s = base(a, 'guided_exchange', activity='AT-30', support='S1')
    s.update({'title': a['title'], 'situation': a['situation'], 'goal': a['goal'], 'phrase_bank': [], 'turns': turns_out,
              'feedback_success': a['feedback_success'], 'text_fallback': True, 'allow_retry': True})
    if board:
        s['information_board'] = board
    elif a.get('role_facts'):
        s['role'] = role(a)
    loc(s, 'goal', a.get('optional_ar'))
    note(s, f'{a["evidence"]}. {a["skip_policy"]} {a["notes"]} The end message is neutral, so it stays true after a skipped line.')
    return s


def board_of(a):
    ib = a['information_board']
    reveals = any(t.get('reveal') for t in a['turns'])
    return {'mode': 'guided_order' if reveals else 'read_only',
            'cards': [{'id': c['id'], 'title': c['title'], 'fields': [{'id': f['id'], 'label': f['label'], 'meaning': f['required_label_ar'], 'value': f['initial_value']} for f in c['fields']]}
                      for c in ib['cards']]}


def exchange_turns(a, specs):
    """The design's opening / before / learner / reply order, flattened into documented turns.
    `specs[i]` = (accepted patterns, near misses) for design turn i."""
    out = [line(a['opening'])]
    for t, (acc, near) in zip(a['turns'], specs):
        if t.get('before'):
            out.append(line(t['before']))
        l = {'move': t['instruction'].rstrip('.').lower(), 'required': t['required'], 'accepted': acc, 'near_misses': near,
             'feedback_no_match': t['feedback_no_match'], 'instruction': t['instruction']}
        if t.get('optional_ar'):
            l['localizations'] = {'ar': {'instruction': t['optional_ar']}}
        if t.get('active_card'):
            l['active_card'] = t['active_card']
        out.append({'learner': l})
        reply = line(t['reply'])
        if t.get('reveal'):
            reply['reveal'] = [{'card': r['card_id'], 'field': r['field_id'], 'value': r['value']} for r in t['reveal']]
        out.append(reply)
    assert len(specs) == len(a['turns'])
    return out


def n(pattern, feedback):
    return {'pattern': pattern, 'feedback': feedback}


def feedbacks(a_or_t):
    """The design's near-miss feedback, in order (the patterns below follow the same order)."""
    return [x['feedback'] for x in a_or_t['near_misses']]


def near(a_or_t, patterns):
    fb = feedbacks(a_or_t)
    assert len(fb) == len(patterns), (a_or_t.get('id') or a_or_t.get('instruction'), fb)
    return [n(p, f) for p, f in zip(patterns, fb)]


WHO = "(Who is|Who's)"
WHERE = "(Where is|Where's)"
HE, SHE, THEY, WE = "(He's|He is)", "(She's|She is)", "(They're|They are)", "(We're|We are)"
HE_NOT, SHE_NOT, THEY_NOT = "(he isn't|he's not|he is not)", "(she isn't|she's not|she is not)", "(they aren't|they're not|they are not)"
# Near misses that differ from the accepted answer only in the full/contracted negative are merged into
# one pattern (the design lists "No, she isn't." / "No, she is not." / "No, she's not." separately with
# the same feedback); the feedback is the design's.
def dedupe_neg(a_or_t, patterns):
    out = []
    for p, f in zip(patterns, feedbacks(a_or_t)):
        if p is None:
            continue
        out.append(n(p, f))
    return out


# ── A1-C02-L10 Asking About Another Person (position 9) ──────────────────────────────────────────
L = 'A1-C02-L10'
A = {a['id'].split('-')[-1]: a for a in DESIGN[L]['activities']}
s10 = [
    lesson_opening(A['S01'], 9),
    dialogue(A['S02'], "Maya asks Alex about a new visitor's name and country."),
    notice(A['S03'], highlights=[['Who is'], ["Who's"], ['Where is', 'from'], ["Where's", 'from']]),
    notice(A['S04'], highlights=[['he'], ['he'], ['he'], ['he']]),
    choice(A['S05']),
    reorder(A['S06'], prompt='Make the question. You want to know her country.'),
    speaking(A['S07'], [f'{WHO} he?'], near(A['S07'], [f'{WHO} she?', f'{WHERE} he from?'])),
    guided(A['S08'], exchange_turns(A['S08'], [
        ([f'{WHO} she?'], near(A['S08']['turns'][0], [f'{WHO} he?', f'{WHERE} she from?'])),
        ([f'{WHERE} (she|Hana) from?'], near(A['S08']['turns'][1], ['Where are she from?', f'{WHO} she?'])),
    ]), board=board_of(A['S08'])),
    dialogue(A['S09'], "Maya checks a visitor's role and country."),
    notice(A['S10'], highlights=[['is'], ['Is'], ['is'], ['Is']]),
    notice(A['S11'], highlights=[['he is'], ["he isn't"], ['she is'], ["she isn't"]]),
    choice(A['S12']),
    reorder(A['S13'], prompt='Make a question. You want to check his role.'),
    speaking(A['S14'], ['Is she from Japan?'], near(A['S14'], ['Is he from Japan?', f'{SHE} from Japan.', 'Is she Japanese?'])),
    notice(A['S15'], highlights=[["isn't"], ["'s not"], ["isn't"], ["'s not"]]),
    speaking(A['S16'], ['Yes, he is.'], near(A['S16'], ['Yes, she is.', f'No, {HE_NOT}.'])),
    speaking(A['S17'], [f'No, {SHE_NOT}. {SHE} from Italy.', f'No, {SHE.lower()} from Italy.'],
             dedupe_neg(A['S17'], [f'No, {SHE_NOT}.', 'Yes, she is.', f'No, {SHE.lower()} from China.', None, None])),
    text_input(A['S18'], [f"(He isn't|He's not|He is not) a student."], near(A['S18'], [f'{HE} a student.', "(She isn't|She's not|She is not) a student."])),
    choice(A['S19']),
    pronunciation(A['S20'], 'linking', '**Is she** from Italy?', near(A['S20'], [f'{SHE} from Italy.'])),
]
t21 = A['S21']['turns']
s10.append(guided(A['S21'], exchange_turns(A['S21'], [
    ([f'{WHO} he?'], near(t21[0], [f'{WHO} she?', f'{WHERE} he from?'])),
    ([f'{WHERE} (he|Adam) from?'], near(t21[1], ['Where are he from?', f'{WHO} he?'])),
    (['Is (he|Adam) a teacher?'], near(t21[2], ['Is he a student?', f'{HE} a teacher.'])),
    ([f'No, {HE_NOT}. {HE} from Egypt.', f'No, {HE.lower()} from Egypt.', f"(He isn't|He's not|He is not) from Japan. {HE} from Egypt."],
     dedupe_neg(t21[3], [f'No, {HE_NOT}.', 'Yes, he is.', f'No, {HE.lower()} from Japan.', None, None])),
]), board=board_of(A['S21'])))
t22 = A['S22']['turns']
s10.append(guided(A['S22'], exchange_turns(A['S22'], [
    ([f'{SHE} Sara.'], near(t22[0], [f'{HE} Sara.', "(I'm|I am) Sara."])),
    ([f'No, {SHE_NOT}. {SHE} a student.', f'No, {SHE.lower()} a student.'], dedupe_neg(t22[1], [f'No, {SHE_NOT}.', 'Yes, she is.', None, None])),
    (['Yes, she is.'], dedupe_neg(t22[2], ['Yes, he is.', f'No, {SHE_NOT}.', None, None])),
])))
s10.append(recap(A['S23']))
added('A1-C02-L10/L11 notices', 'highlights on the notice examples mark the form being taught (who is / where is … from, is before he/she, short answers, the two negatives, are they); the design gives the examples without marks (L10-S10 asks to "show the word-order move")')
added('A1-C02-L10-S22', 'design per-turn "Well done." success lines are not represented (a learner turn has no success field); the reply plays instead')

# ── A1-C02-L11 Asking About a Group (position 10) ────────────────────────────────────────────────
L = 'A1-C02-L11'
B = {a['id'].split('-')[-1]: a for a in DESIGN[L]['activities']}
t17, t18 = B['S17']['turns'], B['S18']['turns']
s11 = [
    lesson_opening(B['S01'], 10),
    dialogue(B['S02'], 'Maya asks Alex about two people and their shared country.'),
    notice(B['S03'], highlights=[['is she'], ['are they'], ['is she'], ['are they']]),
    explorer_perspective(B['S04']),
    choice(B['S05']),
    reorder(B['S06']),
    speaking(B['S07'], ['Who are they?'], near(B['S07'], [f'{WHO} he?', 'Who is they?', 'Where are they from?'])),
    notice(B['S08'], highlights=[['They are'], ['Are they'], ['they are'], ["they aren't"]]),
    choice(B['S09']),
    notice(B['S10'], highlights=[["aren't"], ["'re not"], ["aren't"], ["'re not"]]),
    speaking(B['S11'], ['Are they teachers?'], near(B['S11'], ['Are they a teacher?', 'Is they teachers?', f'{THEY} teachers.'])),
    speaking(B['S12'], ['Yes, they are.'], dedupe_neg(B['S12'], ['Yes, we are.', f'No, {THEY_NOT}.', None, None])),
    speaking(B['S13'], [f'No, {THEY_NOT}. {THEY} teachers.', f'No, {THEY.lower()} teachers.'],
             dedupe_neg(B['S13'], [f'No, {THEY_NOT}.', 'Yes, they are.', f'No, {WE.lower()} teachers.', None, None])),
    text_input(B['S14'], ["(They aren't|They're not|They are not) in Room A."], near(B['S14'], [f'{THEY} in Room A.', "(We aren't|We're not|We are not) in Room A."])),
    choice(B['S15']),
    choice(B['S16']),
    guided(B['S17'], exchange_turns(B['S17'], [
        (['Who are they?'], near(t17[0], [f'{WHO} she?', 'Who is they?'])),
        (['Where are they from?'], near(t17[1], ['Where is they from?', 'Where are you from?'])),
        (['Are they teachers?'], near(t17[2], ['Are they a teacher?', 'Are you teachers?'])),
        (['Are they in Room B?'], near(t17[3], ['Are they in Room A?', 'Is they in Room B?'])),
    ]), board=board_of(B['S17'])),
    guided(B['S18'], exchange_turns(B['S18'], [
        ([f'No, {THEY_NOT}. {THEY} students.', f'No, {THEY.lower()} students.'], dedupe_neg(t18[0], [f'No, {THEY_NOT}.', 'Yes, they are.', None, None])),
        (['Yes, they are.'], dedupe_neg(t18[1], [f'No, {THEY_NOT}.', 'Yes, we are.', None, None])),
        ([f'No, {THEY_NOT}. {THEY} in Room B.', f'No, {THEY.lower()} in Room B.'], dedupe_neg(t18[2], [f'No, {THEY_NOT}.', 'Yes, they are.', None, None])),
        ([f'{THEY} (Yusuf and Sami|Sami and Yusuf).'], near(t18[3], [f'{HE} Yusuf.', f'{THEY} Rana and Noor.'])),
    ]), board=board_of(B['S18'])),
    speaking(B['S19'], [f'{THEY} in Room B.'], near(B['S19'], [f'{THEY} students.', f'{THEY} teachers.', f'{THEY} in Room A.'])),
    recap(B['S20']),
]
added('A1-C02-L11-S18', 'read-only board (mode "read_only"): the design\'s mode "guided_order" with no reveal actions; the current group follows each turn')


def lesson(lid, screens, ability, next_preview, cta):
    d = DESIGN[lid]
    arch = d['architecture']
    lo, hi = d['estimated_minutes_range']
    recap_items = next(s for s in screens if s['type'] == 'recap')['items']
    out = {
        'schema_version': 'lc-lesson/0.2', 'id': lid, 'chapter_id': 'A1-C02', 'position': arch['position'], 'kind': 'lesson',
        'title': arch['title'], 'learner_promise': d['learner_promise'], 'micro_objective': arch['can_do'],
        'estimated_minutes': (lo + hi) // 2, 'support_range': ['S0', 'S1'],
        'target_language': {'core': arch['core_words'] + arch['new_or_developed_chunks'], 'exposure': []},
        'recycled_language': [arch['recycling_from_architecture']],
        'completion': {'title': 'Nice work!', 'ability': ability, 'recap': recap_items, 'next_preview': next_preview, 'cta': cta},
        'screens': screens,
    }
    assert [s['id'] for s in screens] == [a['id'] for a in d['activities']], lid
    assert len(screens) == d['counts']['screens']
    return out


lessons = {
    'A1-C02-L10': lesson('A1-C02-L10', s10, 'You practised asking about another person and checking their details.', 'Next: ask about a group.', 'Continue to Lesson 10'),
    'A1-C02-L11': lesson('A1-C02-L11', s11, 'You practised asking about groups and checking their shared facts.', "Next: understand people's introductions.", 'Continue'),
}
for lid, d in lessons.items():
    (OUT / f'{lid}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'ADDED.json').write_text(json.dumps(ADDED, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print('wrote ' + ', '.join(f'{k} {len(v["screens"])} screens' for k, v in lessons.items()) + f'; {len(ADDED)} recorded adaptations')
