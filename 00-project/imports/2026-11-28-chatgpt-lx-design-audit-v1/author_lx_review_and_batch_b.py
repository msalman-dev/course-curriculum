"""LX Design Audit v1 — owner review of Batch A (focused refinements) and Batch B (29 Nov 2026).

Refinements (owner review, 29 Nov): A1-C01-L05 S14/S15, L03 S04/S19/S13, L06 S08.
Batch B (DESIGN_SPEC.md §4, CHECKPOINT_DECISIONS.md): A1-C01-L02, L07, checkpoint L04.

Reads the lesson files as they were before this round (backup), applies the changes and writes import-ready copies to
staging-review-b/, plus the answer-test changes and the migration record. Provenance only.

Run: python3 -I 00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/author_lx_review_and_batch_b.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
# Inputs: the backup taken before this round (the live files are the revised lessons after import).
DATA = ROOT / '00-project/backups/2026-11-29-before-lx-refinements-and-batch-b'
TESTS = DATA / 'answer_tests_A1-C01.json'
OUT = HERE / 'staging-review-b'
OUT.mkdir(exist_ok=True)
REVIEW = 'Owner review of LX Batch A (29 Nov 2026)'
BATCH_B = 'LX Design Audit v1, Batch B (29 Nov 2026)'
migration = []


def load(name):
    return json.loads((DATA / name).read_text(encoding='utf-8'))


def by_id(lesson):
    return {s['id'].rsplit('-', 1)[1]: s for s in lesson['screens']}


def say(text, speaker):
    return {'text': text, 'audio': {'text': text, 'speaker': speaker}}


def line(speaker, text, highlight=None):
    out = {'speaker': speaker, **say(text, speaker)}
    if highlight:
        out['highlight'] = highlight
    return out


def note(screen, source, what):
    old = screen.get('authoring_note')
    screen['authoring_note'] = f'{old} {source}: {what}' if old else f'{source}: {what}'


def reorder(lesson, order):
    screens = by_id(lesson)
    assert sorted(order) == sorted(screens), (sorted(order), sorted(screens))
    lesson['screens'] = [screens[k] for k in order]


def learner(move, accepted, near, no_match):
    return {'learner': {'move': move, 'required': True, 'accepted': accepted, 'near_misses': [{'pattern': p, 'feedback': f} for p, f in near], 'branches': [], 'feedback_no_match': no_match}}


# ── A1-C01-L05: S14 two-speaker model with too = أيضًا; S15 fresh audio ─────────────────────────
l05 = load('a1_ch1_lesson_05.json')
S = by_id(l05)
P = 'A1-C01-L05'
old14 = S['S14']
S['S14'] = {
    'id': f'{P}-S14', 'type': 'scene_sequence', 'activity_type': None, 'support_level': None, 'scored': False, 'critical': False, 'cta': 'Continue',
    'title': old14['title'],
    'scenes': [{
        'id': 'same', 'label': 'Use too when you feel the same.',
        'localizations': {'ar': {'label': 'استخدم too عندما تشعر بالشيء نفسه.'}},
        'facts': [{'label': 'too', 'value': 'أيضًا'}],
        'lines': [line('mia', "I'm fine, thanks. And you?"), line('leo', "I'm fine, too.", ['too'])],
    }],
    'authoring_note': f'{REVIEW}: notice → scene_sequence (one scene): Mia and Leo as a two-speaker model, too marked, too = أيضًا as a required fact, the explanation as the scene label; the duplicated paragraph is gone.',
}
migration.append((f'{P}-S14', 'type notice → scene_sequence (one scene): two-speaker model (Mia, Leo), "too" marked; fact too = أيضًا (required); label "Use too when you feel the same." (optional Arabic)'))
S['S15']['stimulus'] = {'audio': {'text': "I'm fine, thank you. And you?", 'speaker': 'mia'}}
note(S['S15'], REVIEW, 'fresh audio "I\'m fine, thank you. And you?" (not the S14 model line).')
migration.append((f'{P}-S15', 'stimulus audio → "I\'m fine, thank you. And you?" (Mia); options and feedback unchanged'))
l05['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l05['screens']]

# ── A1-C01-L03: S04 picture (no heart), S19 note + compact picture, S13 contrast per friend ──────
l03 = load('a1_ch1_lesson_03.json')
S = by_id(l03)
P = 'A1-C01-L03'
S['S19']['note'] = None
S['S19'].pop('localizations', None)
S['S19']['image'] = {'id': 'a1-c01-l03-s19-introduction', 'aspect': '1:1', 'brief': 'Compact: Maya gestures towards her friend Leo, the two of them only. No text in the image.', 'characters': ['maya', 'leo']}
migration.append((f'{P}-S19', 'note removed; compact square picture (Maya gestures to Leo); target, meaning, audio unchanged'))
migration.append((f'{P}-S04', 'temporary picture redrawn without the heart (same image id)'))
s13 = S['S13']
contrast_ar = {'Name only': 'الاسم فقط', 'Name + relationship': 'الاسم وعلاقة الصداقة'}
for m in s13['models']:
    name = m['facts'][0]['value']
    m['contrast'] = [
        {'label': 'Name only', 'text': f'This is {name}.', 'audio': {'text': f'This is {name}.', 'speaker': 'maya'}, 'localizations': {'ar': {'label': contrast_ar['Name only']}}},
        {'label': 'Name + relationship', 'text': f'This is my friend, {name}.', 'audio': {'text': f'This is my friend, {name}.', 'speaker': 'maya'}, 'localizations': {'ar': {'label': contrast_ar['Name + relationship']}}},
    ]
s13.pop('contrast', None)
note(s13, REVIEW, 'the contrast rows follow the selected friend; each row is written out with its own audio.')
migration.append((f'{P}-S13', 'contrast rows now per model (Leo: This is Leo. / This is my friend, Leo.; Mia: the same with Mia), authored, own audio'))
migration.append((f'{P}-S11', 'no content change: useful language now behind "What can I say?" (closed by default) in the preview'))
l03['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l03['screens']]

# ── A1-C01-L06: S08 "Also correct" per model ─────────────────────────────────────────────────────
l06 = load('a1_ch1_lesson_06.json')
S = by_id(l06)
P = 'A1-C01-L06'
s08 = S['S08']
also = {'mia': ("I'm Mia, not Nora.", 'mia', 'أنا ميا، ولست نورا.'), 'nora': ("I'm Nora, not Mia.", 'nora', 'أنا نورا، ولست ميا.')}
for m in s08['models']:
    text, speaker, ar = also[m['id']]
    m['contrast'] = [{'label': 'Also correct', 'text': text, 'audio': {'text': text, 'speaker': speaker}, 'localizations': {'ar': {'meaning': ar}}}]
s08.pop('contrast', None)
note(s08, REVIEW, '"Also correct" follows the selected pair, with its own audio and an optional Arabic meaning.')
migration.append((f'{P}-S08', '"Also correct" per model: I\'m Mia, not Nora. (Mia) / I\'m Nora, not Mia. (Nora), optional Arabic meanings'))
l06['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l06['screens']]

# ── A1-C01-L02 (Batch B) ─────────────────────────────────────────────────────────────────────────
l02 = load('a1_ch1_lesson_02.json')
S = by_id(l02)
P = 'A1-C01-L02'
S['S03']['instruction'] = 'Listen to Alex and Mia.'
migration.append((f'{P}-S03', 'instruction "Listen to Alex and Mia." (was a question); visible dialogue, no listening claim'))
S['S05']['note'] = None
S['S05']['image'] = None
S['S05'].pop('localizations', None)
migration.append((f'{P}-S05', 'note and decorative portrait removed; target, meaning, audio and example kept'))
S['S12']['explanation'] = 'Same meaning. The second form is shorter.'
S['S12']['localizations'] = {'ar': {'explanation': 'المعنى نفسه؛ الصيغة الثانية مختصرة.'}}
migration.append((f'{P}-S12', 'explanation shortened to one line (optional Arabic as specified); four examples, audio and highlights kept'))
group = {'id': 'meet-someone', 'title': 'Meet someone', 'mode': 'set'}
S['S08'].update({'label': 'Say it first', 'note': None, 'group': group, 'localizations': {'ar': {'label': 'ابدأ التعارف'}}})
S['S13'].update({'label': 'Reply', 'note': None, 'group': group, 'localizations': {'ar': {'label': 'ردّ على التحية'}}})
migration.append((f'{P}-S08', 'grouped with S13 ("Meet someone", set); label "Say it first" (optional Arabic); note removed (picture collapses)'))
migration.append((f'{P}-S13', 'grouped with S08; label "Reply" (optional Arabic); note removed; You too example and audio kept'))
old10 = S['S10']
S['S10'] = {
    'id': f'{P}-S10', 'type': 'guided_exchange', 'activity_type': 'AT-30', 'support_level': 'S1', 'scored': False, 'critical': False, 'cta': 'Continue',
    'title': 'A new visitor', 'situation': 'You meet someone new.', 'goal': 'Ask their name.', 'phrase_bank': [],
    'turns': [
        {'speaker': 'leo', **say('Hi.', 'leo')},
        learner('ask their name', ["(What's|What is) your name?", "(Hi|Hello). (What's|What is) your name?"], [
            ("[(Hi|Hello)] (What's|What is) name?", 'Almost. Add your: What’s your name?'),
            ('[(Hi|Hello)] Your name?', 'Practise the whole question. Start with What’s …'),
            ('(Hi|Hello).', 'Good greeting. Now ask their name. Start with What’s …'),
            ("(I'm|I am|My name is|My name's) {name}.", 'That gives your name. Ask theirs. Start with What’s …'),
        ], "Ask their name: **What's your name?**"),
        {'speaker': 'leo', **say("I'm Leo.", 'leo')},
    ],
    'speaker_reveal': [{'speaker': 'leo', 'before': 'New visitor', 'at': 2}],
    'feedback_success': 'Good. You asked their name.', 'allow_retry': True, 'text_fallback': True,
    'localizations': {'ar': {'situation': 'تقابل شخصًا جديدًا.', 'goal': 'اسأل عن اسمه.'}},
    'authoring_note': f'{BATCH_B}: speaking → guided_exchange with speaker reveal (LX-03): the partner is "New visitor" until "I\'m Leo." displays. A real information gap: the name is not shown before the question. A skipped line in practice shows the model and still reveals the name; it is not counted as matched.',
}
migration.append((f'{P}-S10', 'type speaking → guided_exchange (one learner turn) with speaker reveal: "New visitor" until Leo says "I\'m Leo."; accepted questions unchanged except addressing Leo by name'))
s11 = S['S11']
s11.update({'title': 'Meet a new visitor', 'situation': 'You are Leo. You meet someone new.', 'goal': 'Ask their name, give yours and reply.'})
s11['speaker_reveal'] = [{'speaker': 'maya', 'before': 'New visitor', 'at': 2}]
s11['localizations'] = {'ar': {'situation': 'أنت ليو. تقابل شخصًا جديدًا.', 'goal': 'اسأل عن الاسم، واذكر اسمك، ثم رُدّ.'}}
s11['turns'][1]['learner']['near_misses'][0]['feedback'] = 'Good greeting. Now ask their name. Start with What’s …'
s11['authoring_note'] = f'{BATCH_B}: speaker reveal: Maya is "New visitor" until "I\'m Maya. What\'s your name?" displays; situation and goal no longer name her. Three required moves, accepted answers unchanged.'
migration.append((f'{P}-S11', 'speaker reveal for Maya (until turn 2); title, situation, goal as specified; first near-miss says "their name"; answers unchanged'))
l02['screens'] = [S[s['id'].rsplit('-', 1)[1]] for s in l02['screens']]

# ── A1-C01-L07 (Batch B) ─────────────────────────────────────────────────────────────────────────
l07 = load('a1_ch1_lesson_07.json')
S = by_id(l07)
P = 'A1-C01-L07'
S['S02']['instruction'] = 'Listen to the ending.'
S['S02']['localizations']['ar']['instruction'] = 'استمع إلى نهاية المحادثة.'
S['S02']['image'] = {'id': 'a1-c01-l07-s02-leaving', 'aspect': '3:2', 'brief': 'Maya and Alex at the community centre doorway; one turns to leave while waving goodbye. No text in the image.', 'characters': ['maya', 'alex']}
migration.append((f'{P}-S02', 'instruction "Listen to the ending." (optional Arabic); temporary leaving picture; lines kept'))
S['S14']['note'] = 'A friendly way to say goodbye.'
S['S14']['localizations']['ar']['note'] = 'طريقة ودّية لتوديع شخص.'
migration.append((f'{P}-S14', 'note "A friendly way to say goodbye." (no promise of a future meeting)'))
S['S04']['phrases'] = [say('See you later.', 'maya'), {**say('See you.', 'leo'), 'meaning': 'أراك لاحقًا / إلى اللقاء'}]
S['S04']['note'] = 'See you is a shorter, friendly goodbye.'
S['S04']['localizations']['ar']['note'] = 'See you طريقة أقصر وودّية للوداع.'
migration.append((f'{P}-S04', 'phrase_set reduced to See you later. / See you. (with its meaning); one note'))
S['S05'] = {
    'id': f'{P}-S05', 'type': 'scene_sequence', 'activity_type': None, 'support_level': None, 'scored': False, 'critical': False, 'cta': 'Continue',
    'title': 'OK and That’s OK',
    'scenes': [
        {'id': 'understand', 'label': 'You understand', 'localizations': {'ar': {'label': 'الفهم'}},
         'facts': [{'label': 'OK', 'value': 'حسنًا / فهمت'}],
         'lines': [line('alex', 'My name is Alex.'), line('maya', 'OK. Nice to meet you.', ['OK.'])]},
        {'id': 'apology', 'label': 'An apology', 'localizations': {'ar': {'label': 'اعتذار'}},
         'facts': [{'label': 'That’s OK', 'value': 'لا بأس (لا مشكلة)'}],
         'lines': [line('leo', "I'm sorry."), line('mia', "That's OK.", ["That's OK."])]},
    ],
    'authoring_note': f'{BATCH_B}: language_card → scene_sequence, two contexts for OK; required meanings as facts; no question. Only OK as an acknowledgement is new.',
}
migration.append((f'{P}-S05', 'type language_card → scene_sequence (two scenes: You understand / An apology), meanings as required facts'))
S['S06']['title'] = 'Other short replies'
S['S06']['explanation'] = 'Listen and recognise them. You don’t need to say them yet.'
S['S06']['localizations']['ar']['explanation'] = 'استمع إليها وتعرّف عليها. لا تحتاج إلى قولها الآن.'
migration.append((f'{P}-S06', 'moved after S13; title "Other short replies"; note as specified; four recognition models kept'))
s07 = S['S07']
s07['prompt'] = 'Alex is leaving. What do you say?'
s07['localizations']['ar']['prompt'] = 'أليكس سيغادر. ماذا تقول؟'
s07['options'][1]['feedback'] = 'This question starts a meeting. Alex is leaving: say See you later.'
s07['options'][2]['feedback'] = 'This question continues a meeting. Alex is leaving: say See you later.'
migration.append((f'{P}-S07', 'prompt "Alex is leaving. What do you say?"; wrong feedback says the question starts or continues a meeting'))
s11 = S['S11']
s11['stimulus'] = {'audio': {'text': 'How are you?', 'speaker': 'leo'}}
s11['options'] = [
    {'text': 'Not bad, thanks.', 'correct': True, 'feedback': "Yes, that's an answer about how you are."},
    {'text': "My name's Leo.", 'correct': False, 'feedback': 'Leo asked how you are. Try Not bad, thanks.'},
    {'text': 'See you later.', 'correct': False, 'feedback': 'Leo asked how you are. Try Not bad, thanks.'},
]
s11['transcript_after'] = True
migration.append((f'{P}-S11', 'new audio (Leo: How are you?) and options, so it no longer rehearses the checkpoint item S08'))
s13 = S['S13']
s13.update({
    'title': 'From hello to goodbye', 'situation': 'Role-play: you meet someone new in the hall.',
    'goal': 'Meet someone new. Exchange names, ask how they are and say goodbye.',
    'role': {'facts': [{'label': 'Name', 'value': 'Mia'}]},
    'turns': [
        {'speaker': 'alex', **say('Hello.', 'alex')},
        learner('greet and ask their name', ["(Hi|Hello|Good morning|Good afternoon|Good evening) [there]. (What's|What is) your name?"], [
            ("(What's|What is) your name?", 'Good question. Greet them first: Hi. What’s your name?'),
            ('(Hi|Hello|Good morning|Good afternoon|Good evening).', 'Good greeting. Now ask their name.'),
            ("[(Hi|Hello|Good morning|Good afternoon|Good evening)] (I'm|I am|My name is|My name's) {name}.", 'Good. Now ask their name: What’s your name?'),
        ], "Say: **Hi. What's your name?**"),
        {'speaker': 'alex', **say("I'm Alex. What's your name?", 'alex')},
        learner('give your name and say Nice to meet you', ["(I'm|I am|My name is|My name's) Mia. Nice to meet you [Alex].", "Nice to meet you [Alex]. (I'm|I am|My name is|My name's) Mia."], [
            ("(I'm|I am|My name is|My name's) Mia.", "Good name. Now say you're happy to meet Alex."),
            ('Nice to meet you [Alex].', 'Good. Now give your name too: I’m Mia.'),
            ("(I'm|I am|My name is|My name's) {name}. [Nice to meet you [Alex]].", 'Check your role card: your name is Mia.'),
            ('Nice to meet you too [Alex].', 'Alex hasn’t said Nice to meet you yet, so leave out too.'),
        ], "Say: **I'm Mia. Nice to meet you.**"),
        {'speaker': 'alex', **say('Nice to meet you, too. How are you?', 'alex')},
        learner('answer and ask back', ["[(I'm|I am)] (fine|good|OK|okay) [(thanks|thank you)]. (And you|How are you)?", 'Not bad [(thanks|thank you)]. (And you|How are you)?'], [
            ("[(I'm|I am)] (fine|good|OK|okay) [(thanks|thank you)].", 'Good answer. Now ask Alex back.'),
            ('Not bad [(thanks|thank you)].', 'Good answer. Now ask Alex back.'),
            ('(And you|How are you)?', 'Answer first, then ask back: I’m fine, thanks. And you?'),
        ], "Say: **I'm fine, thanks. And you?**"),
        {'speaker': 'alex', **say("I'm good, thanks.", 'alex')},
        learner('say goodbye', ['[(Great|Good)] [OK] (Bye|Goodbye|See you|See you later) [Alex].'], [
            ('Nice to meet you [too] [Alex].', 'Now say goodbye.'),
            ('(Hi|Hello) [Alex].', 'Now say goodbye.'),
            ('(Thanks|Thank you).', 'Now say goodbye.'),
            ('(And you|How are you)?', 'Now say goodbye.'),
        ], 'Say: **See you later.**'),
        {'speaker': 'alex', **say('Bye.', 'alex')},
    ],
    'speaker_reveal': [{'speaker': 'alex', 'before': 'New visitor', 'at': 2}],
    'feedback_success': 'You practised a whole short conversation, from hello to goodbye.',
    'localizations': {'ar': {'situation': 'تمثيل أدوار: تقابل شخصًا جديدًا في القاعة.', 'goal': 'قابل شخصًا جديدًا: تبادلا الأسماء، واسأل عن حاله، ثم ودّعه.'}},
    'authoring_note': f'{BATCH_B}: four required moves (greet + ask name; name + Nice to meet you, either order; answer + ask back; goodbye), role Name: Mia, Alex as "New visitor" until his introduction. Missing-move feedback says what to add, not "wrong English".',
})
migration.append((f'{P}-S13', 'rebuilt as four required moves with role Name: Mia and speaker reveal for Alex (until turn 2); incomplete-task feedback'))
l07['screens'] = list(S.values())
reorder(l07, 'S01 S02 S03 S04A S14 S04 S05 S07 S12 S08 S09 S10 S11 S15 S13 S06 S16'.split())
migration.append((P, 'order: S01 S02 S03 S04A S14 S04 S05 S07 S12 S08 S09 S10 S11 S15 S13 S06 S16 (S12 before S08; S06 after S13)'))

# ── A1-C01-L04 checkpoint (Batch B) ──────────────────────────────────────────────────────────────
l04 = load('a1_ch1_lesson_04_checkpoint.json')
S = by_id(l04)
P = 'A1-C01-L04'
S['S01']['body'] = ('First, two short meetings. Then listen, remember phrases and answer short questions. '
                    'Scored short questions have one try. In the role-play, hints or retries affect your result. '
                    'Finish with a reading and writing practice task.')
migration.append((f'{P}-S01', 'body text as specified (order of the parts, one try, hints affect the role-play, practice tasks at the end)'))
sc = l04['ai_scenarios'][0]
sc['situation'] = 'Two short meetings at the community centre. Your friend Mia is with you.'
sc['goal'] = 'First meet a visitor. Later, talk to Alex and introduce Mia.'
sc['learner_role'] = 'You are Maya. Your friend Mia is with you.'
sc['speaker_reveal'] = [{'speaker': 'leo', 'before': 'New visitor', 'at': 2}]
narrator = next(i for i, t in enumerate(sc['turns']) if t.get('speaker') == 'narrator')
sc['dividers'] = [{'at': narrator, 'label': 'Later', 'localizations': {'ar': {'label': 'لاحقًا'}}}]
t1 = sc['turns'][1]['learner']
before = [n['feedback'] for n in t1['near_misses']] + [t1['feedback_no_match']]
reworded = {'Greet Leo first, then ask his name.': 'Greet the visitor first, then ask their name.', 'Good greeting. Now ask his name.': 'Good greeting. Now ask their name.',
            'First ask Leo his name.': 'First ask their name.', "Say hello and ask his name: **Hi. What's your name?**": "Say hello and ask their name: **Hi. What's your name?**"}
for n in t1['near_misses']:
    n['feedback'] = reworded[n['feedback']]
t1['feedback_no_match'] = reworded[t1['feedback_no_match']]
migration.append(('A1-C01-AI-02', f'speaker reveal: Leo is "New visitor" until turn 2; narrator line (turn {narrator}) is a "Later" divider (optional لاحقًا); situation and goal no longer name Leo; turn-1 feedback says "the visitor"/"their name"; turns and answers unchanged'))
migration.append((f'{P}-S06', 'setup shows the scenario goal "First meet a visitor. Later, talk to Alex and introduce Mia.", who you talk to (New visitor, Alex, Mia), and no answers'))
s09 = S['S09']
s09['options'] = [
    {'text': "I'm Nora.", 'correct': True, 'feedback': 'Correct. Capital I, capital N, apostrophe and full stop.'},
    {'text': "i'm Nora.", 'correct': False, 'feedback': 'I is always a capital letter: I’m Nora.'},
    {'text': 'Im Nora.', 'correct': False, 'feedback': 'I’m needs an apostrophe: I’m Nora.'},
]
migration.append((f'{P}-S09', 'fresh name Nora (I\'m Nora. / i\'m Nora. / Im Nora.) with matching feedback'))
for sid in ('S10', 'S11'):
    note(S[sid], BATCH_B, 'unscored practice evidence, after every scored item; shown apart from the scored results.')
l04['results']['mastered'] = {'title': 'Checkpoint passed', 'body': 'All assessed tasks correct on the first try.'}
l04['results']['passed']['title'] = 'Checkpoint passed'
l04['results']['not_yet']['title'] = 'Not yet — practise and try a new checkpoint.'
migration.append((f'{P} results', 'learner-facing titles: "Checkpoint passed" (mastered and passed), "Not yet — practise and try a new checkpoint."; internal state ids, weights and pass predicates unchanged'))
l04['screens'] = list(S.values())
reorder(l04, 'S01 S06 S07 S04 S08 S02 S03 S05 S09 S10 S11'.split())
migration.append((P, 'order: S01 S06 S07 S04 S08 S02 S03 S05 S09 S10 S11 (conversation first; later items can still be primed by it)'))

# ── Answer tests: changed fixtures (recorded, not hidden) ───────────────────────────────────────
tests = json.loads(TESTS.read_text(encoding='utf-8'))
changes = []
old = tests.pop('A1-C01-L02-S10')
tests['A1-C01-L02-S10#1'] = {
    'accept': ["What's your name?", 'What is your name?', "Hi. What's your name?", 'Hello. What is your name?'],
    'near': ["What's name?", 'Hi. What is name?', 'Your name?', 'Hello.', "I'm Maya.", 'My name is Mia.'],
    'none': ['Nice to meet you.', 'How are you?', 'Hello, Leo. What is your name?', 'Hi, Leo.'],
    'feedback': {'Hello.': 'Good greeting. Now ask their name. Start with What’s …', "I'm Maya.": 'That gives your name. Ask theirs. Start with What’s …'},
}
changes.append(('A1-C01-L02-S10', f'moved to A1-C01-L02-S10#1 (turn 1 of the new guided exchange); "Hello, Leo. What is your name?" and "Hi, Leo." now no-match (the learner doesn\'t know the name yet); was {json.dumps(old, ensure_ascii=False)}'))
for k in ('A1-C01-L07-S13#1', 'A1-C01-L07-S13#3', 'A1-C01-L07-S13#5'):
    changes.append((k, f'replaced (S13 rebuilt with four moves); was {json.dumps(tests.pop(k), ensure_ascii=False)}'))
tests['A1-C01-L07-S13#1'] = {'accept': ["Hi. What's your name?", 'Hello. What is your name?', "Good evening. What's your name?", "Hi there. What's your name?"],
                             'near': ["What's your name?", 'Hello.', "Hi. I'm Mia."], 'none': ['Goodbye.', 'Hi, Alex. What is your name?'],
                             'feedback': {'Hello.': 'Good greeting. Now ask their name.'}}
tests['A1-C01-L07-S13#3'] = {'accept': ["I'm Mia. Nice to meet you.", "My name's Mia. Nice to meet you, Alex.", "Nice to meet you. I am Mia.", "My name is Mia. Nice to meet you."],
                             'near': ["I'm Mia.", 'Nice to meet you, Alex.', "I'm Sam. Nice to meet you.", 'Nice to meet you too.'], 'none': ['Goodbye.', 'How are you?'],
                             'feedback': {"I'm Mia.": "Good name. Now say you're happy to meet Alex.", "I'm Sam. Nice to meet you.": 'Check your role card: your name is Mia.'}}
tests['A1-C01-L07-S13#5'] = {'accept': ["I'm fine, thanks. And you?", "I'm good. How are you?", 'Fine, thanks. And you?', 'Not bad. And you?'],
                             'near': ["I'm fine, thanks.", 'Not bad.', 'And you?'], 'none': ['Goodbye.', 'My name is Mia.'],
                             'feedback': {"I'm fine, thanks.": 'Good answer. Now ask Alex back.'}}
tests['A1-C01-L07-S13#7'] = {'accept': ['See you.', 'Goodbye.', 'Bye.', 'See you later.', 'OK. Bye, Alex.', 'Great. See you later.'],
                             'near': ['Nice to meet you.', 'Hello.', 'Thanks.', 'And you?', 'How are you?'], 'none': ["I'm sorry.", 'Good morning.'],
                             'feedback': {'Hello.': 'Now say goodbye.'}}
changes.append(('A1-C01-L07-S13#1/#3/#5/#7', 'new fixtures for the four moves, with wrong name, missing acknowledgement, missing ask-back, wrong closing and exact feedback'))
tests['A1-C01-AI-02#1']['feedback'] = {'What\'s your name?': 'Greet the visitor first, then ask their name.', 'Hi.': 'Good greeting. Now ask their name.'}
changes.append(('A1-C01-AI-02#1', 'same inputs; now also checks the reworded feedback (no name before the introduction)'))

for name, doc in (('A1-C01-L05.json', l05), ('A1-C01-L03.json', l03), ('A1-C01-L06.json', l06), ('A1-C01-L02.json', l02), ('A1-C01-L07.json', l07), ('A1-C01-L04.json', l04)):
    (OUT / name).write_text(json.dumps(doc, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(OUT / 'answer_tests_A1-C01.json').write_text(json.dumps(tests, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'MIGRATION.json').write_text(json.dumps(migration, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(OUT / 'TEST_FIXTURE_CHANGES.json').write_text(json.dumps(changes, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'wrote {OUT}: {len(migration)} changes, {len(changes)} test fixture changes')
