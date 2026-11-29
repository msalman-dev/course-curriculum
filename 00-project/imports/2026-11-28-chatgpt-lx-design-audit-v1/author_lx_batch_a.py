"""LX Design Audit v1, Batch A (28 Nov 2026): A1-C01-L05, L03, L06 from DESIGN_SPEC.md §3.

Reads the live lesson files (byte-identical to the audited sources, see IMPLEMENTATION_REPORT.md),
applies the spec's screen-specific revisions and writes import-ready copies to staging/. Import
with tools/import_lesson.mjs. Provenance only: the live files are the source of truth afterwards.

Run: python3 -I 00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/author_lx_batch_a.py
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / 'levels/a1/02-pilots/ch01-meeting-someone-new/data'
OUT = Path(__file__).resolve().parent / 'staging'
OUT.mkdir(exist_ok=True)
NOTE = 'LX Design Audit v1 (Batch A, 28 Nov 2026)'


def load(name):
    return json.loads((DATA / name).read_text(encoding='utf-8'))


def by_id(lesson):
    return {s['id'].rsplit('-', 1)[1]: s for s in lesson['screens']}


def audio(text, speaker):
    return {'text': text, 'audio': {'text': text, 'speaker': speaker}}


def line(speaker, text):
    return {'speaker': speaker, **audio(text, speaker)}


def note(screen, what):
    old = screen.get('authoring_note')
    screen['authoring_note'] = f'{old} {NOTE}: {what}' if old else f'{NOTE}: {what}'


def image(screen_id, slug, brief, characters, aspect='3:2'):
    return {'id': f'{screen_id.lower()}-{slug}', 'aspect': aspect, 'brief': brief, 'characters': characters}


def presentation(screen_id, type_, cta='Continue', activity=None, support=None):
    return {'id': screen_id, 'type': type_, 'activity_type': activity, 'support_level': support, 'scored': False, 'critical': False, 'cta': cta}


def reorder(lesson, order):
    screens = by_id(lesson)
    assert sorted(order) == sorted(screens), (sorted(order), sorted(screens))
    lesson['screens'] = [screens[k] for k in order]


migration = []  # (screen id, change)

# ── A1-C01-L05 Asking How Someone Is ─────────────────────────────────────────────────────────────
l05 = load('a1_ch1_lesson_05.json')
S = by_id(l05)
P = 'A1-C01-L05'
TIMES = [('morning', 'صباح', 'maya', 'leo', 'Good morning, Leo.', 'Good morning, Maya.'),
         ('afternoon', 'بعد الظهر', 'alex', 'mia', 'Good afternoon, Mia.', 'Good afternoon.'),
         ('evening', 'مساء', 'leo', 'alex', 'Good evening, Alex.', 'Good evening.')]
BRIEF = 'Same community centre in the {t}; {a} greets {b}. The time of day shows through the light, not a clock. No text in the image.'

s02 = presentation(f'{P}-S02', 'scene_sequence')
s02.update({
    'title': 'One day at the centre',
    'scenes': [{
        'id': t, 'label': t.capitalize(), 'cue': {'text': ar, 'lang': 'ar'},
        'image': image(f'{P}-S02', t, BRIEF.format(t=t, a=a.capitalize(), b=b.capitalize()), [a, b]),
        'lines': [line(a, first), line(b, reply)],
    } for t, ar, a, b, first, reply in TIMES],
    'localizations': {'ar': {'title': 'يوم في المركز'}},
})
note(s02, 'situation → scene_sequence (three encounters, one at a time; Continue after all three). Same six lines and audio; the general context paragraph removed.')
S['S02'] = s02
migration.append((f'{P}-S02', 'type situation → scene_sequence; context paragraph removed; same 6 lines and audio in 3 scenes'))

for sid, (t, *_rest) in zip(['S03', 'S04', 'S05'], TIMES):
    card = S[sid]
    card['example'] = None
    card['image'] = image(card['id'], t, f'Thumbnail of the {t} scene from S02 (same community centre in the {t}). No text in the image.', [])
    note(card, 'repeated greeting example removed (taught in the next set); small same-scene picture.')
    migration.append((card['id'], 'example removed; same-scene thumbnail added'))

for sid, (t, *_rest) in zip(['S23', 'S24', 'S25'], TIMES):
    card = S[sid]
    card['example'] = None
    card['image'] = image(card['id'], t, f'Thumbnail of the {t} scene from S02. No text in the image.', [])
    card['note'] = 'Hi and Hello work at any time.'
    card['localizations'] = {'ar': {'note': 'يمكنك استخدام Hi وHello في أي وقت.'}}
    note(card, 'redundant example removed; one shared note; small time picture.')
    migration.append((card['id'], 'example removed; shared note replaced; time thumbnail added'))

S['S06']['feedback_success'] = 'Well done!'
S['S06']['feedback_retry'] = 'Try the remaining pairs.'
migration.append((f'{P}-S06', 'feedback shortened'))

for sid, (t, *_rest) in {'S07': TIMES[0], 'S08': TIMES[1], 'S09': TIMES[2]}.items():
    sc = S[sid]
    sc['prompt'] = 'Say the greeting.'
    sc['localizations']['ar']['prompt'] = 'قل التحية المناسبة.'
    sc['cue']['image'] = image(sc['id'], t, f'Decorative thumbnail of the {t} scene from S02, beside the Arabic cue. No text in the image.', [])
    note(sc, 'shorter prompt; decorative time picture beside the required Arabic cue (cue.image). Answers unchanged.')
    migration.append((sc['id'], 'prompt shortened; cue.image added; answers unchanged'))

S['S10']['context'] = 'Alex meets Mia.'
S['S10']['localizations']['ar']['context'] = 'يقابل أليكس ميا.'
S['S10']['image'] = image(S['S10']['id'], 'meeting', 'Alex and Mia greet each other face to face in the community centre hall in the morning. No text in the image.', ['alex', 'mia'])
migration.append((f'{P}-S10', 'context shortened; image id a1-c01-l05-s10-how-are-you → a1-c01-l05-s10-meeting (asset brief)'))

S['S26']['feedback_success'] = 'Good! You answered Leo.'
migration.append((f'{P}-S26', 'moved after S11 (before S28); success feedback revised; answers unchanged'))

S['S28']['note'] = 'Thanks. and Thank you. mean the same.'
S['S28']['localizations']['ar']['note'] = 'Thanks و Thank you بالمعنى نفسه.'
migration.append((f'{P}-S28', 'Thank you very much sentence removed from the note'))
l05['target_language']['supporting'] = [x for x in l05['target_language']['supporting'] if x != 'Thank you very much.']

s14 = presentation(f'{P}-S14', 'notice')
s14.update({
    'title': S['S14']['title'],
    'explanation': 'After I’m fine, thanks. And you?, you can say I’m fine, too.',
    'examples': [
        {**audio("I'm fine, thanks. And you?", 'mia'), 'label': 'أنا بخير، شكرًا. وأنت؟'},
        {**audio("I'm fine, too.", 'leo'), 'highlight': ['too'], 'label': 'أنا بخير أيضًا.'},
    ],
    'image': None,
    'localizations': {'ar': {'explanation': 'وبعد I’m fine, thanks. And you? يمكنك أن تقول I’m fine, too.'}},
})
note(s14, 'phrase_set (5 phrases) → notice with a two-line model, Mia then Leo; the Arabic meanings are the example labels (phrase_set has no meaning field).')
S['S14'] = s14
migration.append((f'{P}-S14', 'type phrase_set → notice; two-line model (Mia, Leo) with required Arabic labels'))

s15 = S['S15']
s15['prompt'] = 'Listen. What can Leo say?'
s15['localizations']['ar']['prompt'] = 'استمع. ماذا يمكن أن يقول ليو؟'
s15['stimulus'] = {'audio': {'text': "I'm fine, thanks. And you?", 'speaker': 'mia'}}
WRONG = "Mia asked how Leo is. He can say: I'm fine, too."
s15['options'] = [
    {'text': "I'm fine, too.", 'correct': True, 'feedback': 'Yes. Leo can say he is fine too.'},
    {'text': "What's your name?", 'correct': False, 'feedback': WRONG},
    {'text': "I'm Leo.", 'correct': False, 'feedback': WRONG},
]
s15['transcript_after'] = True
note(s15, "retargeted: Mia's line, recognise the reply I’m fine, too (modelled in S14). Not production.")
migration.append((f'{P}-S15', 'retargeted to contextual listening choice (Mia’s audio; options and feedback per spec)'))

l05['screens'] = list(S.values())
reorder(l05, 'S01 S02 S03 S04 S05 S23 S24 S25 S06 S16 S09 S07 S08 S10 S12 S11 S26 S28 S27 S20 S21 S22 S13 S14 S15 S17 S18 S19'.split())

# ── A1-C01-L03 Introducing a Friend ──────────────────────────────────────────────────────────────
l03 = load('a1_ch1_lesson_03.json')
S = by_id(l03)
P = 'A1-C01-L03'
S['S02']['instruction'] = 'Watch how Maya introduces Leo.'
S['S02']['localizations']['ar']['instruction'] = 'لاحظ كيف تعرّف مايا أليكس على ليو.'
S['S02']['image'] = image(S['S02']['id'], 'introduction', 'Maya stands next to Leo and gestures towards him while she talks to Alex, who faces them. Clear three-person staging. No text in the image.', ['maya', 'leo', 'alex'])
migration.append((f'{P}-S02', 'noticing instruction (was a question); three-person picture; one-column lines with speaker avatars (preview rule for 3+ speakers)'))

S['S04']['note'] = 'Maya + Leo'
S['S04']['localizations'] = {'ar': {'note': 'صديقان'}}
migration.append((f'{P}-S04', 'relationship caption "Maya + Leo" (optional Arabic صديقان); existing two-friends picture'))

S['S19']['image'] = image(S['S19']['id'], 'introduction', 'Maya gestures towards her friend Leo (same staging as S02). No text in the image.', ['maya', 'leo'])
migration.append((f'{P}-S19', 'relationship picture added'))

s13 = presentation(f'{P}-S13', 'pattern_explorer', activity=S['S13']['activity_type'], support=S['S13']['support_level'])
s13.update({
    'title': 'Change the friend',
    'models': [
        {'id': 'leo', 'facts': [{'label': 'Friend', 'value': 'Leo', 'mark': 'Leo'}], 'text': 'This is my friend, Leo.', 'meaning': 'هذا صديقي ليو.', 'audio': {'text': 'This is my friend, Leo.', 'speaker': 'maya'}},
        {'id': 'mia', 'facts': [{'label': 'Friend', 'value': 'Mia', 'mark': 'Mia'}], 'text': 'This is my friend, Mia.', 'meaning': 'هذه صديقتي ميا.', 'audio': {'text': 'This is my friend, Mia.', 'speaker': 'maya'}},
    ],
    'contrast': [
        {'label': 'Name only', 'text': 'This is Mia.', 'audio': {'text': 'This is Mia.', 'speaker': 'maya'}, 'localizations': {'ar': {'label': 'الاسم فقط'}}},
        {'label': 'Name + relationship', 'text': 'This is my friend, Mia.', 'audio': {'text': 'This is my friend, Mia.', 'speaker': 'maya'}, 'localizations': {'ar': {'label': 'الاسم وعلاقة الصداقة'}}},
    ],
    'authoring_note': f'{NOTE}: notice → pattern_explorer. Two authored models chosen by Friend cards (explore both to continue) and a name-only / name + relationship contrast. No score.',
})
S['S13'] = s13
migration.append((f'{P}-S13', 'type notice → pattern_explorer (Leo / Mia models, contrast rows)'))

S['S14']['note'] = 'Ask about a person.'
S['S14']['localizations']['ar']['note'] = 'اسأل عن شخص.'
migration.append((f'{P}-S14', 'note shortened'))

S['S17']['note'] = 'Say Welcome to someone who is new here.'
S['S17']['localizations']['ar']['note'] = 'قل Welcome لشخص جديد في المكان.'
S['S17']['example'].pop('highlight', None)
migration.append((f'{P}-S17', 'grammar note (Welcome to + a place) removed; example kept as an optional model, unhighlighted'))

for sid in ('S11', 'S12'):
    S[sid]['role'] = {'facts': [{'label': 'Friend', 'value': 'Mia'}]}
scenario = l03['ai_scenarios'][0]
assert scenario['id'] == 'A1-C01-AI-01'
scenario['goal'] = 'Meet Alex. Introduce Mia.'
scenario['localizations'] = {'ar': {'goal': 'قابل أليكس وعرّفه بميا.'}}
migration.append((f'{P}-S11', 'role card Friend: Mia; short setup (scenario goal "Meet Alex. Introduce Mia.", optional Arabic); scenario id and turns unchanged'))
migration.append((f'{P}-S12', 'role card Friend: Mia; same scenario, two required turns and ending unchanged'))
l03['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l03['screens']]

# ── A1-C01-L06 Correcting a Mistaken Name ────────────────────────────────────────────────────────
l06 = load('a1_ch1_lesson_06.json')
S = by_id(l06)
P = 'A1-C01-L06'
RIGHT = {'label': 'Right name', 'localizations': {'ar': {'label': 'الاسم الصحيح'}}}
WRONG_NAME = {'label': 'Wrong name', 'localizations': {'ar': {'label': 'الاسم الخطأ'}}}


def fact(kind, value, mark=None):
    out = {**copy.deepcopy(kind), 'value': value}
    if mark:
        out['mark'] = mark
    return {k: out[k] for k in ('label', 'value', 'mark', 'localizations') if k in out}


badge_brief = 'The name-badge table at the community centre; Alex greets Mia. The badges are blank: the player shows the name as text. No text in the image.'
s02 = presentation(f'{P}-S02', 'scene_sequence')
s02.update({
    'title': S['S02']['title'],
    'scenes': [
        {'id': 'wrong-name', 'label': 'Wrong name', 'localizations': {'ar': {'label': 'الاسم على البطاقة غير صحيح.'}},
         'image': image(f'{P}-S02', 'badge', badge_brief, ['alex', 'mia']), 'badge': {'text': 'Nora'}, 'facts': [fact(RIGHT, 'Mia')],
         'lines': [line('alex', 'Hi, Nora.'), line('mia', "My name's Mia, not Nora.")]},
        {'id': 'right-name', 'label': 'Right name', 'localizations': {'ar': {'label': 'تم تصحيح الاسم.'}},
         'image': image(f'{P}-S02', 'badge', badge_brief, ['alex', 'mia']), 'badge': {'text': 'Mia'},
         'lines': [line('alex', "I'm sorry."), line('mia', "That's OK.")]},
    ],
    'authoring_note': f'{NOTE}: situation → scene_sequence, two beats in the same setting (wrong badge, then corrected). Same four lines and audio; the long context removed. Name card and facts are UI text.',
})
S['S02'] = s02
migration.append((f'{P}-S02', 'type situation → scene_sequence (two beats: Wrong name / Right name); name card as UI text; same 4 lines'))

s04 = S['S04']
s04['facts'] = [fact(RIGHT, 'Mia', 'Mia'), fact(WRONG_NAME, 'Nora', 'not Nora')]
s04['target'].pop('highlight', None)
s04['example'].pop('highlight', None)
s04['note'] = None
s04.pop('localizations', None)
note(s04, 'right and wrong names as two labelled facts; their parts marked in both sentences; the rule note removed.')
migration.append((f'{P}-S04', 'facts Right name: Mia / Wrong name: Nora with distinct marks (language_card.facts); note removed'))

s08 = presentation(f'{P}-S08', 'pattern_explorer', activity=S['S08']['activity_type'], support=S['S08']['support_level'])
s08.update({
    'title': 'The right name first',
    'intro': S['S08']['explanation'],
    'models': [
        {'id': 'mia', 'facts': [fact(RIGHT, 'Mia', 'Mia'), fact(WRONG_NAME, 'Nora', 'not Nora')], 'text': "My name's Mia, not Nora.", 'audio': {'text': "My name's Mia, not Nora.", 'speaker': 'mia'}},
        {'id': 'nora', 'facts': [fact(RIGHT, 'Nora', 'Nora'), fact(WRONG_NAME, 'Mia', 'not Mia')], 'text': "My name's Nora, not Mia.", 'audio': {'text': "My name's Nora, not Mia.", 'speaker': 'nora'}},
    ],
    'contrast': [{'label': 'Also correct', 'text': "I'm Mia, not Nora.", 'audio': {'text': "I'm Mia, not Nora.", 'speaker': 'mia'}}],
    'note': "Writing: apostrophe in **name's** · comma before **not**.",
    'localizations': {'ar': {'intro': S['S08']['localizations']['ar']['explanation']}},
    'authoring_note': f'{NOTE}: notice (four repeats of one sentence) → pattern_explorer with two badge pairs (Mia/Nora, Nora/Mia), the "Also correct" short form and a punctuation self-check line. No score; later items use other names.',
})
S['S08'] = s08
migration.append((f'{P}-S08', 'type notice → pattern_explorer (Mia/Nora and Nora/Mia, Also correct, punctuation self-check)'))

S['S10']['prompt'] = 'Your name: Mia.\nWritten name: Maya.\nWrite a correction.'
S['S10']['localizations']['ar']['prompt'] = 'اسمك: ميا. الاسم المكتوب: مايا. اكتب تصحيحًا.'
migration.append((f'{P}-S10', 'facts on separate lines in the prompt; answers and feedback unchanged'))
l06['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l06['screens']]

# ── Chapter: Nora joins the cast (speaker of the second S08 model; the app has her voice) ────────
chapter = load('a1_ch1_chapter.json')
if not any(c['id'] == 'nora' for c in chapter['characters']):
    chapter['characters'].append({
        'id': 'nora', 'name': 'Nora',
        'visual_brief': 'Adult woman at the community centre who appears only in short name examples (L06). Warm, relaxed; a clothing accent distinct from Mia’s.',
        'voice_brief': 'Friendly adult feminine voice, clearly different from Mia and Maya; clear moderate pace.',
        'reference_image': None,
    })
    migration.append(('A1-C01 (chapter)', 'characters: nora added (voice for the S08 model "My name\'s Nora, not Mia."); lesson order unchanged'))

for name, lesson in [('A1-C01-L05.json', l05), ('A1-C01-L03.json', l03), ('A1-C01-L06.json', l06), ('A1-C01.chapter.json', chapter)]:
    (OUT / name).write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'MIGRATION.json').write_text(json.dumps(migration, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'wrote {OUT}: {len(migration)} changes')
for sid, what in migration:
    print(f'  {sid}: {what}')
