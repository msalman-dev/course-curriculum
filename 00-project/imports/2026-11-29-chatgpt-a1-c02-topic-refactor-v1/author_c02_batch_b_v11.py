"""A1-C02 Batch B v1.1 (topic-policy refactor), 29 Nov 2026: A1-C02-L08, L07, L04, L09 from ChatGPT's revised design.

Ported from 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-b-design-v1/author_c02_batch_b.py (the v1 implementation,
now superseded). Controlling design: source/BATCH_B_DESIGN-v1.1.json (owner: optional topic words moved out;
L04 and L09 introduce no new nationality words; L09 is about introductions, plural reference and shared vs
individual facts). The fact-specific answer patterns below follow the v1.1 facts.


Translates source/BATCH_B_DESIGN-v1.1.json (the controlling screen-level specification; a design, not
lc-lesson JSON) into the documented lc-lesson/0.2 contract plus the preview extensions in
00-project/authoring/SCREEN_TYPES.md, including the Batch B extensions (multi-participant
perspective in pattern_explorer, role.title, role on text_input). Design-only fields (evidence,
first_attempt, audio_gate, writing_review, required_labels, …) never go into lesson JSON: they
become contract fields, learner text where the design asks for it, or authoring notes.

Reads the baseline from the backup taken before this batch (00-project/backups/2026-11-29-before-c02-batch-b),
so running it again gives the same result. Writes staging-batch-b/ (four lessons, the chapter with Nora and
Eli in the cast, the archive of the legacy L04, ADDED.json and MIGRATION.json). Import with
tools/import_lesson.mjs.

Run: python3 -I 00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/author_c02_batch_b_v11.py
"""
import csv
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / 'source'
ROOT = HERE.parents[2]
BASE = ROOT / '00-project/backups/2026-11-29-before-c02-batch-b'
OUT = HERE / 'staging-batch-b'
OUT.mkdir(exist_ok=True)
NOTE = 'A1-C02 Batch B v1.1 (topic-policy refactor, 29 Nov 2026)'

DESIGN = {L['architecture']['id']: L for L in json.loads((SRC / 'BATCH_B_DESIGN-v1.1.json').read_text(encoding='utf-8'))}
ADDED = []  # (screen id, what Claude added or adapted beyond a literal translation)
PRACTICE = {'title': 'Practice card', 'localizations': {'ar': {'title': 'بطاقة تدريبية'}}}

# Temporary pictures: design asset key → screen image id suffix (ASSET_MAP.csv).
ASSET_BRIEF = {row['asset_key']: row['brief'] for row in csv.DictReader((SRC / 'BATCH_B_ASSET_MAP-v1.1.csv').open(encoding='utf-8-sig'))}


def image(screen_id, key, characters):
    brief = ASSET_BRIEF[key].rstrip('.') + '. No text in the image.'
    return {'id': f'{screen_id.lower()}-{key}', 'aspect': '3:2', 'brief': brief, 'characters': characters}


def base(a, type_, *, activity=None, support=None, cta='Continue'):
    return {'id': a['id'], 'type': type_, 'activity_type': activity, 'support_level': support, 'scored': False, 'critical': False, 'cta': cta}


def loc(screen, field, ar):
    if ar:
        screen.setdefault('localizations', {}).setdefault('ar', {})[field] = ar


def note(screen, text):
    screen['authoring_note'] = f'{NOTE}: {text}'


def slug(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')


def line(x):
    return {'speaker': x['speaker'], 'text': x['text'], 'audio': {'text': x['audio']['text'], 'speaker': x['audio']['speaker']}}


def facts_of(d, meanings=None):
    out = []
    for label, value in d.items():
        f = {'label': label}
        if meanings and label in meanings:
            f['meaning'] = meanings[label]
        f['value'] = value
        out.append(f)
    return out


def role(facts):
    """A role card: assigned fictional facts, headed "Practice card" (task_fact_policy)."""
    return {**PRACTICE, 'facts': facts}


def arabic_near(p):
    """A design near miss "ياباني / يابانية" (both forms in one string) also as either form alone."""
    out = []
    for n in p:
        out.append(n)
        if '/' in n['pattern'] and re.search(r'[؀-ۿ]', n['pattern']):
            forms = [x.strip() for x in n['pattern'].split('/')]
            out.append({'pattern': f'({"|".join(forms)})', 'feedback': n['feedback']})
    return out


def group(g):
    if not g:
        return None
    return {'id': slug(g['id'].split('-', 3)[-1] if g['id'].startswith('A1-C02-L') else g['id']), 'title': g['title'], 'mode': g['mode']}


# ── Translators ─────────────────────────────────────────────────────────────────────────────────
def lesson_opening(a, n):
    s = base(a, 'lesson_opening')
    s.update({'eyebrow': f'Chapter 2 · Lesson {n}', 'title': a['title'], 'subtitle': a['prompt'], 'image': None})
    loc(s, 'subtitle', a.get('optional_ar'))
    return s


def language_card(a, label='New word'):
    s = base(a, 'language_card')
    if a.get('lexical_pair_country'):
        label = f'Country: {a["lexical_pair_country"]}'
    s.update({'label': label, 'target': a['target'], 'meaning': a['required_meaning'], 'example': a['example'], 'note': None,
              'image': image(a['id'], a['asset'], []) if a.get('asset') else None})
    if a.get('group'):
        s['group'] = group(a['group'])
    bits = []
    if a.get('lexical_pair_country'):
        bits.append(f'country pair "{a["lexical_pair_country"]}" in the card label (required, shown with support text off; a word association, not a personal fact)')
    if a.get('example_optional_ar'):
        bits.append(f'optional example translation "{a["example_optional_ar"]}" not represented (no field for it)')
    if bits:
        note(s, '; '.join(bits))
    return s


def speaking(a, *, accepted=None, near=None, extra=None):
    s = base(a, 'speaking', activity='AT-28', support='S1')
    s.update({'title': a['title'], 'situation': None, 'partner': {'audio': a['partner']['audio']} if a.get('partner') else None,
              'prompt': a['prompt'], 'support': None, 'secondary_text': None, 'feedback_success': a['feedback_success'],
              'allow_retry': True, 'text_fallback': True,
              'accepted': accepted or a['accepted'], 'near_misses': arabic_near(near or a['near_misses']), 'feedback_no_match': a['feedback_no_match']})
    if a.get('cue'):
        s['cue'] = a['cue']
    if a.get('role_facts'):
        s['role'] = role(facts_of(a['role_facts']))
    if a.get('group'):
        s['group'] = group(a['group'])
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, '; '.join(x for x in [a.get('evidence'), extra] if x))
    if extra:
        ADDED.append((a['id'], extra))
    return s


def text_input(a, *, accepted=None, near=None, extra=None):
    s = base(a, 'text_input', activity='AT-07', support='S1')
    review = a.get('writing_review', '').split('. Case/')[0].rstrip('.')
    success = a['feedback_success'] + (f' Now check it yourself: {review[6].lower() + review[7:] if review.startswith("Check ") else review}.' if review else '')
    s.update({'title': a['title'], 'prompt': a['prompt'], 'stimulus': None, 'support': None, 'secondary_text': None,
              'feedback_success': success, 'allow_retry': True,
              'accepted': accepted or a['accepted'], 'near_misses': near or a['near_misses'], 'feedback_no_match': a['feedback_no_match']})
    if a.get('role_facts'):
        s['role'] = role(facts_of(a['role_facts']))
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, f'{a.get("evidence", "controlled writing")}. The matcher ignores case and punctuation: the learner checks them (the self-check is in the success message); no orthography claim.'
         + (f' {extra}' if extra else ''))
    if extra:
        ADDED.append((a['id'], extra))
    return s


def matching(a):
    s = base(a, 'matching', support='S1')
    left, right, pairs = [], [], []
    for p in a['pairs']:
        lid, rid = slug(p['left']), slug(p['right'])
        left.append({'id': lid, 'text': p['left'], 'audio': {'text': p['left'], 'speaker': 'narrator'}})
        right.append({'id': rid, 'text': p['right']})
        pairs.append([lid, rid])
    s.update({'title': a['title'], 'prompt': a['prompt'], 'left': left, 'right': right, 'pairs': pairs,
              'feedback_success': a['feedback_correct'], 'feedback_retry': a['feedback_incorrect']})
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, f'{a["evidence"]}; the country names (left) play their audio.')
    return s


def notice(a, highlights=None, layout=None, labels=None, img=None):
    s = base(a, 'notice', activity='AT-11', support='S1')
    ex = []
    for i, m in enumerate(a['models']):
        e = {'text': m['text'], 'audio': m['audio']}
        if highlights and highlights[i]:
            e['highlight'] = highlights[i]
        if labels and labels[i]:
            e['label'] = labels[i]
        ex.append(e)
    s.update({'title': a['title'], 'explanation': a['note'], 'examples': ex, 'image': img})
    if layout:
        s['layout'] = layout
    loc(s, 'explanation', a.get('optional_ar'))
    return s


def choice(a):
    s = base(a, 'choice', activity='AT-16', support='S0')
    stim = a.get('stimulus')
    stimulus = None
    if stim and stim['kind'] == 'audio':
        stimulus = {'audio': stim['audio']}
    elif stim and stim['kind'] == 'text':
        stimulus = {'text': stim['text']}
    s.update({'prompt': a['prompt'], 'stimulus': stimulus, 'options': a['options'], 'transcript_after': bool(stimulus and 'audio' in stimulus), 'max_replays': None})
    loc(s, 'prompt', a.get('optional_ar'))
    bits = [f'design title "{a["title"]}" (a choice screen has no title field)']
    if a.get('evidence'):
        bits.append(a['evidence'] + ' (the transcript is shown only after answering)')
    if a.get('audio_gate'):
        bits.append(f'{a["audio_gate"]}: the preview uses the browser voice, which nobody has checked')
    note(s, '; '.join(bits))
    return s


def reorder(a):
    s = base(a, 'reorder', activity='AT-08', support='S1')
    s.update({'prompt': a['prompt'], 'mode': 'words', 'items': a['items'], 'correct_orders': [a['correct_order']],
              'feedback_correct': a['feedback_correct'], 'feedback_incorrect': a['feedback_incorrect']})
    loc(s, 'prompt', a.get('optional_ar'))
    note(s, f'design title "{a["title"]}" (a reorder screen has no title field)')
    return s


def pronunciation(a, kind, marked, accepted, near, no_match, instruction='Listen, then say it.'):
    s = base(a, 'pronunciation', activity='AT-26', support='S1')
    s.update({'title': a['title'], 'instruction': instruction, 'model': {'text': a['model']['text'], 'audio': a['model']['audio']},
              'focus': {'kind': kind, 'marked_text': marked}, 'tip': a['focus']['tip'], 'record': True,
              'feedback_clear': 'Good. Play the model again and compare.', 'accepted': accepted, 'near_misses': near, 'feedback_no_match': no_match})
    loc(s, 'instruction', a.get('optional_ar'))
    note(s, f'{a["evidence"]}. The app checks words only; it never judges the sound. Human audio QA needed before learners (browser voice in the preview).')
    return s


def dialogue(a, instruction=None, ar=None):
    s = base(a, 'dialogue')
    s.update({'title': a['title'], 'instruction': instruction, 'image': None, 'lines': [line(x) for x in a['lines']]})
    loc(s, 'instruction', ar)
    dropped = [x['optional_ar'] for x in a['lines'] if x.get('optional_ar')]
    if dropped:
        note(s, f'line translations in the design ({" / ".join(dropped)}) are not represented: a dialogue line has no support-text field')
    return s


def recap(a):
    s = base(a, 'recap', cta='Finish lesson')
    s.update({'title': a['title'], 'items': a['items']})
    note(s, a['evidence'])
    return s


def scenes(a, characters):
    s = base(a, 'scene_sequence')
    out = []
    for sc in a['scenes']:
        x = {'id': slug(sc['label']), 'label': sc['label']}
        if sc.get('image'):
            x['image'] = image(a['id'], sc['image'], characters)
        if sc.get('facts'):
            x['facts'] = facts_of(sc['facts'])
        x['lines'] = [line(l) for l in sc['lines']]
        out.append(x)
    s.update({'title': a['title'], 'scenes': out})
    note(s, f'{a["evidence"]}. Line translations in the design are not represented (no field for them).')
    return s


def explorer_perspective(a, *, meanings=None, referents=None, img=None):
    """Batch B multi-participant perspective: participants, groups, speaker → addressees, referent."""
    s = base(a, 'pattern_explorer', activity='AT-11', support='S1')
    meanings = meanings or a.get('required_labels') or {}
    participants = []
    for p in a['participants']:
        q = {'speaker': p['id']}
        if p.get('facts'):
            q['facts'] = facts_of(p['facts'], meanings)
        participants.append(q)
    groups = []
    for g in a.get('groups') or []:
        x = {'id': g['id'], 'members': g['members']}
        if g.get('facts'):
            x['facts'] = facts_of(g['facts'])
        groups.append(x)
    models = []
    for i, m in enumerate(a['models']):
        x = {'id': f'{m["speaker"]}-to-{"-".join(m["addressee"])}', 'facts': [], 'speaker': m['speaker'], 'addressee': m['addressee']}
        ref = m.get('referent') or (referents[i] if referents else None)
        if ref:
            x['referent'] = ref
        x['lines'] = [line(l) for l in m['lines']]
        models.append(x)
    s.update({'title': a['title'], 'intro': None, 'note': a.get('note'), 'image': img, 'layout': 'perspective', 'participants': participants, 'models': models})
    if groups:
        s['groups'] = groups
    loc(s, 'note', a.get('optional_ar'))
    note(s, 'Batch B multi-participant perspective: the people with their fixed facts, group membership drawn as an outlined box, the speaker, the listeners and who the model is about (text badges with their required Arabic meanings; screen-reader sentence). '
         f'{a.get("evidence", "exploration only")}; every view must be opened, nothing scored.')
    return s


def explorer_profile(a):
    s = base(a, 'pattern_explorer', activity='AT-11', support='S1')
    meanings = a.get('required_labels') or {}
    models = []
    for p in a['profiles']:
        m = {'id': p['id'], 'name': p['name'], 'facts': facts_of(p['facts'], meanings), 'lines': []}
        for l in p['lines']:
            x = line(l)
            if l.get('fact'):
                x['fact'] = l['fact']
            m['lines'].append(x)
        models.append(m)
    s.update({'title': a['title'], 'intro': None, 'note': a.get('note'), 'image': None, 'layout': 'profile', 'models': models})
    loc(s, 'note', a.get('optional_ar'))
    note(s, 'profile layout: name selectors, the stated facts (with required meanings for Country / Nationality where the labels are facts), each with its authored lines.')
    return s


def guided(a, situation, turns, goal_ar=None):
    s = base(a, 'guided_exchange', activity='AT-30', support='S1')
    s.update({'title': a['title'], 'situation': situation, 'goal': a['goal'], 'role': role(a['_role_facts']), 'phrase_bank': [],
              'turns': turns, 'feedback_success': 'You practised the conversation.', 'text_fallback': True, 'allow_retry': True})
    loc(s, 'goal', a.get('optional_ar') or goal_ar)
    note(s, f'{a["evidence"]}. {a["help_policy"]}. The screen success message is neutral, so it stays true after a skipped line. Situation line added (required field).')
    ADDED.append((a['id'], f'situation "{situation}" (required field); neutral end message "You practised the conversation."'))
    return s


def learner(t, accepted=None, near=None, extra=None):
    l = {'move': t['required_moves'][0].rstrip('.').lower(), 'required': True, 'accepted': accepted or t['accepted'],
         'near_misses': near if near is not None else t['near_misses'], 'feedback_no_match': t['feedback_no_match'], 'instruction': t['instruction']}
    if t.get('optional_ar'):
        l['localizations'] = {'ar': {'instruction': t['optional_ar']}}
    return {'learner': l}


def character(x):
    return {'speaker': x['speaker'], 'text': x['text'], 'audio': x['audio']}


def lesson(lid, screens, minutes, exposure, ability, next_preview, cta):
    d = DESIGN[lid]
    arch = d['architecture']
    recap_items = next(s for s in screens if s['type'] == 'recap')['items']
    return {
        'schema_version': 'lc-lesson/0.2', 'id': lid, 'chapter_id': 'A1-C02', 'position': arch['position'], 'kind': 'lesson',
        'title': arch['title'], 'learner_promise': d['learner_promise'], 'micro_objective': arch['can_do'],
        'estimated_minutes': minutes, 'support_range': ['S0', 'S1'],
        'target_language': {'core': arch['core_words'] + arch['new_or_developed_chunks'], 'exposure': exposure,
                            **({'supporting': arch['supporting_chunks']} if arch['supporting_chunks'] else {})},
        'recycled_language': [arch['recycling_from_architecture']],
        'completion': {'title': 'Nice work!', 'ability': ability, 'recap': recap_items, 'next_preview': next_preview, 'cta': cta},
        'screens': screens,
    }


def by_id(lid):
    return {a['id']: a for a in DESIGN[lid]['activities']}


WE = "(We're|We are)"
WE_NOT = "(we aren't|we're not|we are not)"
YOU_NOT = "(you aren't|you're not|you are not)"
NICE = ['Nice to meet you[, too] [Alex].', 'You too [Alex].']
NICE_NEAR = [{'pattern': 'Nice to meet', 'feedback': 'Finish the expression: Nice to meet you.'}]

# ── A1-C02-L08 Talking About Us (position 5) ─────────────────────────────────────────────────────
P = 'A1-C02-L08'
s08 = []
for a in DESIGN[P]['activities']:
    sid, t = a['id'], a['proposed_type']
    n = sid.split('-S')[1]
    if t == 'lesson_opening':
        s = lesson_opening(a, 5)
    elif t == 'scene_sequence':
        s = scenes(a, ['maya', 'mia'])
    elif t == 'language_card':
        s = language_card(a)
    elif sid.endswith('S05'):
        s = notice(a, layout='pairs', labels=[a['facts']['one'], a['facts']['two'], a['facts']['one'], a['facts']['two']],
                   img=image(sid, 'one-two-roles', []))
        ADDED.append((sid, 'pairs layout (a student → students, a teacher → teachers); the design\'s required meanings one/two (شخص واحد / شخصان) as the example labels, shown as meanings'))
    elif sid.endswith('S12'):
        s = notice(a, layout='pairs', highlights=[['Are you'], ['we are'], ['Are you'], ["we aren't"]])
        ADDED.append((sid, 'pairs layout: question → group answer; highlights Are you / we are / we aren\'t'))
    elif sid.endswith('S16'):
        s = notice(a, highlights=[["aren't"], ["'re not"], ['are not'], ["We're"]])
    elif sid.endswith('S08'):
        s = explorer_perspective(a)
    elif sid.endswith('S19'):
        s = explorer_perspective(a, referents=[['maya', 'mia'], ['maya', 'mia']], img=image(sid, 'room-b-group', ['maya', 'mia']))
        ADDED.append((sid, 'referent added to both models (the visitors\' group: "Are we…?" / "Are you…?"), so the view shows who the question is about; group fact Location: Room B'))
    elif t == 'choice':
        s = choice(a)
    elif t == 'reorder':
        s = reorder(a)
    elif t == 'text_input':  # S23
        s = text_input(a, accepted=[f'{WE} from China.'],
                       near=[{'pattern': "(I'm|I am) from China.", 'feedback': 'Write about the group.'},
                             {'pattern': f'{WE} Chinese.', 'feedback': 'Write the country: China.'}],
                       extra='near miss added: the nationality instead of the country')
    elif t == 'speaking':
        acc = near = extra = None
        if n == '10':
            acc = [f'{WE} students.']
            near = [{'pattern': "(I'm|I am) a student.", 'feedback': 'Speak for both of you.'}, {'pattern': f'{WE} (a student|student).', 'feedback': 'Use students for two people.'}]
            extra = 'patterns cover the design\'s forms; near miss also catches "We\'re student."'
        elif n == '11':
            acc = [f'{WE} from Japan.']
            near = [{'pattern': "(I'm|I am) from Japan.", 'feedback': 'Speak for the group.'}, {'pattern': f'{WE} from (Egypt|Brazil|China|Italy|Australia).', 'feedback': 'Check the card: your group is from Japan.'}]
            extra = 'near miss added for a wrong country'
        elif n == '15':
            acc = ['Yes, we are.']
            near = [{'pattern': 'Yes, (I am|I\'m).', 'feedback': 'Answer for your group.'}, {'pattern': f'No, {WE_NOT}.', 'feedback': 'Check the card: you are students.'}]
            extra = 'the design\'s near miss "Yes, we\'re." equals "Yes, we are." after the matcher expands we\'re, so it can\'t be a pattern: the preview short-answer guard rejects it before matching (app limitation recorded); near miss added for a wrong "No"'
        elif n == '17':
            acc = [f'No, {WE_NOT} [teachers]. {WE} students.', f'No, {WE} students.']
            near = [{'pattern': f'No, {WE_NOT} [teachers].', 'feedback': 'Now give the correct role.'}, {'pattern': "No, (I'm|I am) a student.", 'feedback': 'Speak for both.'}]
            extra = 'patterns cover the design\'s five forms and also "No, we aren\'t teachers. We\'re students."'
        elif n == '18':
            acc = ["(We aren't|We're not|We are not) from Japan."]
            near = [{'pattern': f'{WE} from Japan.', 'feedback': 'Use not to reject the information.'}, {'pattern': "(I'm not|I am not) from Japan.", 'feedback': 'Speak for the group.'}]
            extra = 'near miss added: "I\'m not from Japan." (speak for the group)'
        elif n == '20':
            near = a['near_misses']
        elif n == '21':
            acc = [f'No, {YOU_NOT}. (You\'re|You are) in Room B.', "No, (you're|you are) in Room B."]
            near = [{'pattern': f'No, {WE_NOT}[ in Room A].', 'feedback': 'You are outside the group. Use you.'},
                    {'pattern': f'No, {YOU_NOT}.', 'feedback': 'Now give the correct room: Room B.'},
                    {'pattern': 'Yes, you are.', 'feedback': 'Check the card: the visitors are in Room B.'}]
            extra = 'near misses added: the short answer without the room, and a wrong "Yes"'
        elif n == '26':
            near = a['near_misses'] + [{'pattern': "(You're|You are) students.", 'feedback': 'Make it a question: start with Are you.'}]
            extra = 'near miss added: a statement instead of a question'
        elif n == '27':
            acc = [f'No, {WE_NOT}.']
            near = [{'pattern': "No, (I'm not|I am not).", 'feedback': 'Speak for both people.'}, {'pattern': 'Yes, we are.', 'feedback': 'Check the card: you are students, not teachers.'}]
            extra = 'near miss added for a wrong "Yes"'
        s = speaking(a, accepted=acc, near=near, extra=extra)
    elif t == 'guided_exchange':  # S24
        tr = a['turns']
        a['_role_facts'] = facts_of(a['role_facts'])
        s = guided(a, 'Role-play: you and Maya arrive at reception.', [
            character(tr[0]['partner']),
            learner(tr[0], accepted=[f'No, {WE_NOT} [teachers]. {WE} students.', f'[No,] {WE} students.'],
                    near=[{'pattern': f'No, {WE_NOT} [teachers].', 'feedback': 'Add the correct role.'}, {'pattern': "No, (I'm|I am) a student.", 'feedback': 'Speak for both of you.'}]),
            character(tr[1]['partner']),
            learner(tr[1], accepted=['Yes, we are [from Italy].', f'Yes, {WE} from Italy.'],
                    near=[{'pattern': "Yes, (I'm|I am) [from Italy].", 'feedback': 'Speak for the group.'}, {'pattern': f'No, {WE_NOT} [from Italy].', 'feedback': 'Check the card: your group is from Italy.'}]),
            character(tr[2]['partner']),
            learner(tr[2], near=[{'pattern': 'Am I in Room A?', 'feedback': 'Ask for both of you.'}, {'pattern': 'Are you in Room A?', 'feedback': 'Ask about your own group.'}]),
            character(tr[3]['partner']),
            learner(tr[3], accepted=NICE, near=NICE_NEAR),
            character(a['closing']),
        ])
        ADDED.append((sid, 'turn 1 also accepts "We\'re students." (a correction without No); turn 2: "Yes, we\'re." is rejected by the preview guard (the design\'s near miss equals the accepted answer after expansion); near misses added for a wrong "No" (turn 2), "Are you in Room A?" (turn 3) and an unfinished "Nice to meet" (turn 4, the design had none)'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    s08.append(s)

# ── A1-C02-L07 Talking About Nationalities (position 6) ─────────────────────────────────────────
P = 'A1-C02-L07'
s07 = []
STRESS = {'Japanese': ['nese'], 'Chinese': ['nese'], 'Italian': ['tal']}
for a in DESIGN[P]['activities']:
    sid, t = a['id'], a['proposed_type']
    n = sid.split('-S')[1]
    if t == 'lesson_opening':
        s = lesson_opening(a, 6)
    elif t == 'pattern_explorer':  # S02 profile
        s = explorer_profile(a)
    elif t == 'language_card':
        s = language_card(a)
    elif t == 'matching':
        s = matching(a)
    elif t == 'notice':  # S21 word beats
        s = notice(a, highlights=[STRESS[m['text']] for m in a['models']])
        note(s, 'stressed syllable highlighted (Japa**nese**, Chi**nese**, I**tal**ian); British English target; design syllables: ' + json.dumps(a['pronunciation_focus']['models'], ensure_ascii=False) + '. ' + a['pronunciation_focus']['audio_qa'] + ': the browser voice has not been checked.')
        ADDED.append((sid, 'the stressed part of each word highlighted (nese / nese / tal) so the rule is visible beside the audio'))
    elif t == 'choice':
        s = choice(a)
    elif t == 'pronunciation':  # S24
        s = pronunciation(a, 'word_stress', "I'm I**tal**ian.", ["I'm Italian."],
                          [{'pattern': "(I'm|I am) Italy.", 'feedback': 'Say the nationality: Italian.'}], "Say: I'm Italian.")
        ADDED.append((sid, 'pronunciation contract fields: focus word_stress "I\'m I**tal**ian.", near miss "I\'m Italy." (the type needs one), neutral "Good. Play the model again and compare."'))
    elif t == 'dialogue':  # S28
        s = dialogue(a, instruction=a['note'], ar=a.get('optional_ar'))
    elif t == 'text_input':  # S31
        s = text_input(a, accepted=["(I'm|I am) Chinese."],
                       near=[{'pattern': "(I'm|I am) from Chinese.", 'feedback': 'Nationality does not use from.'},
                             {'pattern': "(I'm|I am) from China.", 'feedback': 'That gives the country. Write the nationality.'},
                             {'pattern': "(I'm|I am) China.", 'feedback': 'Use the nationality: Chinese.'}],
                       extra='near misses added: the country sentence, and the country word for the nationality')
    elif t == 'speaking':
        acc = near = extra = None
        if n == '29':
            acc = ['What nationality are you?', "What (is|'s) your nationality?"]
            near = a['near_misses'] + [{'pattern': 'Are you {name}?', 'feedback': 'Ask about nationality: What nationality are you?'}]
            extra = 'also accepts the natural "What\'s your nationality?"; near miss for a name question'
        s = speaking(a, accepted=acc, near=near, extra=extra)
    elif t == 'guided_exchange':  # S32
        tr = a['turns']
        a['_role_facts'] = facts_of(a['role_facts'])
        s = guided(a, 'Role-play: you meet a visitor.', [
            character(tr[0]['partner']),
            learner(tr[0], accepted=['What nationality are you?', "What (is|'s) your nationality?"]),
            character(tr[1]['partner']),
            learner(tr[1], accepted=["(I'm|I am) Brazilian."],
                    near=[{'pattern': "(I'm|I am) Japanese.", 'feedback': 'Check the nationality field.'}, {'pattern': "(I'm|I am) from Brazil.", 'feedback': 'Give your nationality, not country.'}]),
            character(tr[2]['partner']),
            learner(tr[2], accepted=["(I'm|I am) from Japan."],
                    near=[{'pattern': "(I'm|I am) from Brazil.", 'feedback': 'Check the country field.'}, {'pattern': "(I'm|I am) (Japanese|Brazilian).", 'feedback': 'Give your country, not a nationality.'}]),
            character(a['closing']),
        ])
        ADDED.append((sid, 'turn 1 also accepts "What\'s your nationality?"; turn 3 near miss added for a nationality instead of the country'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    s07.append(s)

# ── A1-C02-L04 Talking About Another Person (position 7; legacy lesson replaced) ────────────────
P = 'A1-C02-L04'
s04 = []
SHE, HE = "(She's|She is)", "(He's|He is)"
for a in DESIGN[P]['activities']:
    sid, t = a['id'], a['proposed_type']
    n = sid.split('-S')[1]
    if t == 'lesson_opening':
        s = lesson_opening(a, 7)
    elif t == 'dialogue':  # S13
        s = dialogue(a, instruction=a['note'])
    elif t == 'language_card':
        s = language_card(a)
    elif t == 'matching':
        s = matching(a)
    elif t == 'pattern_explorer':  # S04
        s = explorer_perspective(a)
    elif t == 'notice':  # S22
        s = notice(a, layout='pairs', highlights=[['He is'], ["He's"], ['She is'], ["She's"]])
        ADDED.append((sid, 'pairs layout: full form → short form'))
    elif t == 'choice':
        s = choice(a)
    elif t == 'reorder':
        s = reorder(a)
    elif t == 'pronunciation':  # S09
        s = pronunciation(a, 'contraction', "**She's** Egyptian.", ["She's Egyptian."],
                          [{'pattern': f'{HE} Egyptian.', 'feedback': 'Say she’s, as in the model.'}, {'pattern': f'{SHE} Egypt.', 'feedback': 'Say the nationality: Egyptian.'}],
                          "Say: She's Egyptian.")
        ADDED.append((sid, 'pronunciation contract fields: focus contraction "**She\'s** Egyptian.", two near misses (the type needs one). The matcher expands she\'s, so "She is Egyptian." also matches: word matching only, as the design says'))
    elif t == 'text_input':
        if n == '25':
            s = text_input(a, accepted=[f'{HE} a teacher.'],
                           near=[{'pattern': f'{HE} teacher.', 'feedback': 'Use a before teacher.'}, {'pattern': f'{SHE} a teacher.', 'feedback': 'Check the card: Daniel is he.'}],
                           extra='near miss added: the wrong pronoun')
        else:  # S26
            s = text_input(a, accepted=[f'{SHE} Japanese.'],
                           near=[{'pattern': f'{SHE} Japan.', 'feedback': 'Use the nationality adjective.'}, {'pattern': f'{SHE} from Japan.', 'feedback': 'Write the nationality: Japanese.'},
                                 {'pattern': f'{HE} Japanese.', 'feedback': 'Check the card: Emma is she.'}],
                           extra='near misses added: the country sentence and the wrong pronoun')
    elif t == 'speaking':
        acc = near = extra = None
        if n == '10':
            acc = [f'{SHE} from Egypt.']
            near = [{'pattern': f'{HE} from Egypt.', 'feedback': 'Use she.'}, {'pattern': "(I'm|I am) from Egypt.", 'feedback': 'Talk about Maya.'},
                    {'pattern': f'{SHE} Egyptian.', 'feedback': 'Give the country: Egypt.'}]
            extra = 'near miss added: the nationality instead of the country'
        elif n == '11':
            acc = [f'{HE} Brazilian.']
            near = [{'pattern': f'{HE} from Brazil.', 'feedback': 'Give the nationality.'}, {'pattern': f'{SHE} Brazilian.', 'feedback': 'Use he.'}]
        s = speaking(a, accepted=acc, near=near, extra=extra)
    elif t == 'guided_exchange':  # S28
        tr = a['turns']
        v1, v2 = a['role_facts']['Visitor 1'], a['role_facts']['Visitor 2']
        a['_role_facts'] = [
            {'label': f'{v1["Name"]} ({v1["Pronoun"]})', 'value': v1['Role']},
            {'label': f'{v1["Name"]}: country, nationality', 'value': f'{v1["Country"]}, {v1["Nationality"]}'},
            {'label': f'{v2["Name"]} ({v2["Pronoun"]})', 'value': v2['Role']},
            {'label': f'{v2["Name"]}: country, nationality', 'value': f'{v2["Country"]}, {v2["Nationality"]}'},
        ]
        s = guided(a, 'Role-play: you tell Alex about two visitors.', [
            character(tr[0]['partner']),
            learner(tr[0], accepted=[f'{SHE} Nora. {SHE} a teacher.', f'{SHE} a teacher. {SHE} Nora.', f'This is Nora. {SHE} a teacher.'],
                    near=[{'pattern': f'({SHE}|This is) Nora.', 'feedback': 'Add her role.'}, {'pattern': f'{SHE} a teacher.', 'feedback': 'Add her name.'},
                          {'pattern': f'{HE} Nora. {HE} a teacher.', 'feedback': 'Check the card: Nora is she.'}]),
            character(tr[1]['partner']),
            learner(tr[1], accepted=[f'{SHE} from Italy. {SHE} Australian.', f'{SHE} Australian. {SHE} from Italy.'],
                    near=[{'pattern': f'{SHE} Italian.', 'feedback': 'Check the stated nationality.'}, {'pattern': f'{SHE} from Italy.', 'feedback': 'Add her nationality.'},
                          {'pattern': f'{SHE} Australian.', 'feedback': 'Add her country.'}]),
            character(tr[2]['partner']),
            learner(tr[2], accepted=[f'{HE} Eli. {HE} a student.', f'{HE} a student. {HE} Eli.', f'This is Eli. {HE} a student.'],
                    near=[{'pattern': f'({HE}|This is) Eli.', 'feedback': 'Add his role.'}, {'pattern': f'{HE} a student.', 'feedback': 'Add his name.'},
                          {'pattern': f'{SHE} Eli. {SHE} a student.', 'feedback': 'Check the card: Eli is he.'}]),
            character(tr[3]['partner']),
            learner(tr[3], accepted=[f'{HE} from Egypt. {HE} Egyptian.', f'{HE} Egyptian. {HE} from Egypt.'],
                    near=[{'pattern': f'{HE} from Egypt.', 'feedback': 'Add his nationality.'}, {'pattern': f'{HE} Egyptian.', 'feedback': 'Add his country.'}]),
            character(a['closing']),
        ])
        ADDED.append((sid, 'the two nested visitor cards flattened into four rows (role card limit 4 facts, short values): "Nora (she): Teacher", "Nora: country, nationality: Italy, Australian", "Eli (he): Student", "Eli: country, nationality: Egypt, Egyptian"; near misses added for each missing part and the wrong pronoun'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    s04.append(s)

# ── A1-C02-L09 Introducing a Group (position 8) ─────────────────────────────────────────────────
P = 'A1-C02-L09'
s09 = []
THEY = "(They're|They are)"
for a in DESIGN[P]['activities']:
    sid, t = a['id'], a['proposed_type']
    n = sid.split('-S')[1]
    if t == 'lesson_opening':
        s = lesson_opening(a, 8)
    elif t == 'language_card':
        s = language_card(a)
    elif t == 'matching':
        s = matching(a)
    elif t == 'scene_sequence':  # S13
        s = scenes(a, ['maya', 'alex'])
        for sc in s['scenes']:
            if sc['id'] == 'two-friends':
                sc['image']['characters'] = ['maya', 'leo', 'mia', 'alex']
            else:
                sc['image']['characters'] = ['maya', 'mia', 'alex']
    elif sid.endswith('S14'):
        s = notice(a, highlights=[['This is', 'friend'], ['These are', 'friends'], ['This is']], img=image(sid, 'one-two-friends', ['leo', 'mia']))
    elif sid.endswith('S26'):
        s = notice(a, highlights=[['and'], ['and']])
        note(s, 'supporting only (no extra checkpoint requirement).')
    elif t == 'pronunciation':  # S15
        s = pronunciation(a, 'contrast', '**This** is. **These** are.', ['This is. These are.'],
                          [{'pattern': 'This is. This is.', 'feedback': 'Say both: This is, then These are.'}, {'pattern': 'These are. These are.', 'feedback': 'Say both: This is, then These are.'}],
                          'Say: This is. These are.')
        ADDED.append((sid, 'pronunciation contract fields: focus contrast "**This** is. **These** are.", near misses for saying one form twice. Rehearsal and self-comparison only'))
    elif t == 'choice':
        s = choice(a)
    elif t == 'reorder':
        s = reorder(a)
    elif sid.endswith('S19'):
        s = explorer_perspective(a)
    elif sid.endswith('S21'):
        s = explorer_profile(a)
        note(s, 'profile layout: two named member rows per card with their stated facts; the authored sentences below them (not tied to one person). The design\'s required labels Role / Room are not separate rows here: each member row shows "role · room".')
        ADDED.append((sid, 'member rows ("Nora: Teacher · Room A"); the shared-fact sentences are untied lines under them, so a mixed pair never shows a shared role'))
    elif t == 'text_input':
        if n == '25':
            s = text_input(a, accepted=[f'{THEY} teachers.'],
                           near=[{'pattern': f'{THEY} (a teacher|teacher).', 'feedback': 'Use teachers for more than one person.'}],
                           extra='near miss also catches "They\'re teacher."')
        else:  # S27
            s = text_input(a, accepted=[f'{THEY} students and {THEY.lower()} in Room A.', f'{THEY} in Room A and {THEY.lower()} students.',
                                        f'{THEY} students and in Room A.', f'{THEY} in Room A and students.'],
                           near=[{'pattern': f'{THEY} students.', 'feedback': 'Add the room with and.'}, {'pattern': f'{THEY} in Room A.', 'feedback': 'Add their role with and.'},
                                 {'pattern': f'{THEY} students. {THEY} in Room A.', 'feedback': 'Join the two facts with and.'}],
                           extra='patterns cover the design\'s eight forms; near misses added: the room alone, and two sentences without and')
    elif t == 'speaking':
        acc = near = extra = None
        if n == '18':
            acc = ['These are my friends, (Leo and Mia|Mia and Leo).']
            near = [{'pattern': 'This is (Leo and Mia|Mia and Leo).', 'feedback': 'That is a natural introduction. Here practise These are.'},
                    {'pattern': 'These are my friend, (Leo and Mia|Mia and Leo).', 'feedback': 'Use friends for two people.'},
                    {'pattern': 'This is my friend, (Leo|Mia).', 'feedback': 'Introduce both friends.'}]
            extra = 'near miss added: introducing only one friend'
        elif n == '22':
            acc = [f'{THEY} Turkish.']
            near = [{'pattern': f'{THEY} from Turkey.', 'feedback': 'Give their nationality.'}, {'pattern': f'{WE} Turkish.', 'feedback': 'Talk about the other people.'}]
        elif n == '31':
            acc = [f'{THEY} in Room B.']
            near = [{'pattern': f'{THEY} students.', 'feedback': 'Their roles are different. Give the shared room.'}, {'pattern': f'{WE} in Room B.', 'feedback': 'Talk about the other people.'},
                    {'pattern': f'{THEY} in Room A.', 'feedback': 'Check the cards: both are in Room B.'}]
            extra = 'near miss added: the wrong room'
        elif n == '23':
            acc = [f'{THEY} from the (UK|United Kingdom).']
            near = [{'pattern': f'{THEY} from (UK|United Kingdom).', 'feedback': 'Use the before UK.'}, {'pattern': f'{THEY} from the (US|United States).', 'feedback': 'Check the card: they are from the UK.'}]
            extra = 'near miss added: the other taught country (the v1 near miss "They\'re British." was removed: British is now optional topic vocabulary)'
        s = speaking(a, accepted=acc, near=near, extra=extra)
    elif t == 'guided_exchange':  # S29 (Milestone 2, unscored)
        tr = a['turns']
        f1, f2 = a['role_facts']['Friend 1'], a['role_facts']['Friend 2']
        assert f1['Room'] == f2['Room'] and f1['Role'] == f2['Role'] and f1['Nationality'] != f2['Nationality']
        a['_role_facts'] = [
            {'label': f'{f1["Name"]} ({f1["Pronoun"]}): role, nationality', 'value': f'{f1["Role"]}, {f1["Nationality"]}'},
            {'label': f'{f2["Name"]} ({f2["Pronoun"]}): role, nationality', 'value': f'{f2["Role"]}, {f2["Nationality"]}'},
            {'label': 'Room (both)', 'value': f1['Room']},
        ]
        s = guided(a, 'Role-play: you welcome two friends. Alex is the host.', [
            character(tr[0]['partner']),
            learner(tr[0], accepted=['These are my friends, (Nora and Emma|Emma and Nora).', 'This is (Nora and Emma|Emma and Nora).', 'These are (Nora and Emma|Emma and Nora).'],
                    near=[{'pattern': 'This is [my friend] (Nora|Emma).', 'feedback': 'Introduce both friends.'}, {'pattern': 'These are my friend, (Nora and Emma|Emma and Nora).', 'feedback': 'Use friends for two people.'}]),
            character(tr[1]['partner']),
            learner(tr[1], accepted=[f'{THEY} teachers.'],
                    near=[{'pattern': f'{WE} teachers.', 'feedback': 'Talk about the two friends.'}, {'pattern': f'{THEY} (a teacher|teacher).', 'feedback': 'Use teachers for two people.'}]),
            character(tr[2]['partner']),
            learner(tr[2], accepted=[f'{THEY} in Room B.'],
                    near=[{'pattern': f'{THEY} in Room A.', 'feedback': 'Check the shared room on the cards.'}, {'pattern': f'{WE} in Room B.', 'feedback': 'Talk about the two friends.'}]),
            character(tr[3]['partner']),
            learner(tr[3], accepted=[f'{SHE} Egyptian.', 'Nora is Egyptian.'],
                    near=[{'pattern': f'{THEY} Egyptian.', 'feedback': 'Only Nora has that nationality.'}, {'pattern': f'({SHE}|Nora is) Japanese.', 'feedback': 'Check Nora’s nationality on the card.'}]),
            character(a['closing']),
        ])
        ADDED.append((sid, 'the two nested friend cards flattened into three rows (each friend: role, nationality; the shared room once); near misses added: plural friend, "teacher" without s, and Emma\'s nationality for Nora'))
    elif t == 'recap':
        s = recap(a)
    else:
        raise SystemExit(f'unhandled {sid} {t}')
    s09.append(s)

lessons = {
    'A1-C02-L08': lesson('A1-C02-L08', s08, 20, ['Room A', 'Room B', 'reception'], 'You practised speaking for a group and checking its details.', 'Next: talk about nationalities.', 'Continue to Lesson 6'),
    'A1-C02-L07': lesson('A1-C02-L07', s07, 22, [], 'You practised saying a nationality and telling it apart from a country.', 'Next: tell someone about another person.', 'Continue to Lesson 7'),
    'A1-C02-L04': lesson('A1-C02-L04', s04, 14, ['Daniel', 'Sofia', 'Emma'], 'You practised telling someone about another person.', 'Next: introduce a group.', 'Continue to Lesson 8'),
    'A1-C02-L09': lesson('A1-C02-L09', s09, 15, ['and', 'Room A', 'Room B'], 'You practised introducing friends and reporting what they share.', 'Next: ask about other people.', 'Continue'),
}

# Fact sets: every role card and fixed fact is an assigned practice fact (scenario policy); record them.
for lid, d in lessons.items():
    assert len({s['id'] for s in d['screens']}) == len(d['screens']), lid
    assert [s['id'] for s in d['screens']] == [a['id'] for a in DESIGN[lid]['activities']], lid

# ── Legacy L04: archive, migration check against SCREEN_MIGRATION.csv ───────────────────────────
old04 = json.loads((BASE / 'a1_ch2_lesson_04.json').read_text(encoding='utf-8'))
mig = list(csv.DictReader((SRC / 'BASELINE_SCREEN_MIGRATION.csv').open(encoding='utf-8-sig')))
legacy_rows = {r['id']: r for r in mig if r['old_type']}
live_ids = {s['id']: s['type'] for s in old04['screens']}
new_ids = {s['id'] for s in s04}
migration = {'checked': '2026-11-29', 'baseline': 'live A1-C02-L04 (backup 00-project/backups/2026-11-29-before-c02-batch-b/a1_ch2_lesson_04.json)', 'rows': [], 'discrepancies': []}
for sid, typ in live_ids.items():
    row = legacy_rows.get(sid)
    if not row:
        migration['discrepancies'].append(f'{sid} ({typ}) is live but not in SCREEN_MIGRATION.csv')
        continue
    if row['old_type'] != typ:
        migration['discrepancies'].append(f'{sid}: live type {typ}, CSV old_type {row["old_type"]}')
    kept = sid in new_ids
    if (row['decision'] == 'retain') != kept:
        migration['discrepancies'].append(f'{sid}: decision {row["decision"]} but the new lesson {"uses" if kept else "does not use"} the id')
    new_type = next((s['type'] for s in s04 if s['id'] == sid), None)
    migration['rows'].append({'id': sid, 'old_type': typ, 'decision': row['decision'], 'new_type': new_type, 'reason': row['reason']})
for sid in legacy_rows:
    if sid not in live_ids:
        migration['discrepancies'].append(f'{sid} is in SCREEN_MIGRATION.csv but not in the live lesson')
retired = [r['id'] for r in migration['rows'] if r['decision'] == 'archive']
for lid, d in lessons.items():
    for s in d['screens']:
        assert s['id'] not in retired or lid != 'A1-C02-L04', f'retired id reused: {s["id"]}'
migration['retired_ids'] = retired
migration['note'] = 'Retained ids keep their learning purpose with revised content (S04 comparison → pattern_explorer, same "He or she?" purpose). Retired ids are not reused. The design derived the table from the A1-full-course.zip baseline; the live file matches it exactly.' if not migration['discrepancies'] else 'See discrepancies.'

archive = {'archived': '2026-11-29', 'reason': 'Replaced by the A1-C02 Batch B design (Stage 7B.4.2). Retired screen ids (S02, S05, S06, S07, S12) must not be reused; retained ids keep their learning purpose.',
           'source_file': 'levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_04.json', 'lesson': old04}

# ── Chapter: Nora and Eli join the cast (voices in the app: lessonAudio.ts nora, eli) ──────────
chapter = json.loads((BASE / 'a1_ch2_chapter.json').read_text(encoding='utf-8'))
c01 = json.loads((ROOT / 'levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_chapter.json').read_text(encoding='utf-8'))
nora = next(c for c in c01['characters'] if c['id'] == 'nora')
ids = [c['id'] for c in chapter['characters']]
if 'nora' not in ids:
    chapter['characters'].append({**nora, 'visual_brief': 'Adult woman who appears in Chapter 2 dialogues and practice cards (L07, L04, L09). Warm, relaxed; a clothing accent distinct from Mia’s. Her facts change between practice cards; none is a fixed biography.'})
if 'eli' not in ids:
    chapter['characters'].append({'id': 'eli', 'name': 'Eli', 'visual_brief': 'Adult man who appears in Chapter 2 practice cards (L04, L09). Calm, friendly; clothing distinct from Leo’s and Alex’s. His facts change between practice cards; none is a fixed biography.',
                                  'voice_brief': 'Friendly adult masculine voice, clearly different from Leo and Alex; clear moderate pace.', 'reference_image': None})
assert chapter['lessons'][4:8] == ['A1-C02-L08', 'A1-C02-L07', 'A1-C02-L04', 'A1-C02-L09'], chapter['lessons']

for lid, d in lessons.items():
    (OUT / f'{lid}.json').write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'A1-C02.chapter.json').write_text(json.dumps(chapter, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'a1_ch2_lesson_04_archived_2026-11-29.json').write_text(json.dumps(archive, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'ADDED.json').write_text(json.dumps(ADDED, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'MIGRATION.json').write_text(json.dumps(migration, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'wrote {OUT.relative_to(ROOT)}: ' + ', '.join(f'{k} {len(v["screens"])}' for k, v in lessons.items())
      + f' screens; {len(ADDED)} recorded additions; migration discrepancies: {migration["discrepancies"] or "none"}')
