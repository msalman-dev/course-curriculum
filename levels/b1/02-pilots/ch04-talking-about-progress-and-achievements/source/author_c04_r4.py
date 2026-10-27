#!/usr/bin/env python3
"""Authoring helper for B1-C04 R4 (27 Oct 2026). Writes data/*.json for the whole chapter.

The JSON files in ../data are the source of truth once written. This script exists so the first
R4 draft is reproducible and its patterns stay consistent (contractions are not expanded by the
app matcher, so "I've" and "I have" must both be listed). If the JSON has been edited by hand
after this date, do not rerun this script over it; edit the JSON instead.

Screen shapes follow the app's lc-lesson/0.2 validator. Two proposed screen types are used where
the existing ones cannot express the learning moment (see demo/app/src/proposed-screens/README.md):
  reply_choice   — reply to a character in conversation; the character reacts to the reply
  open_response  — personal speaking/writing with targeted tips, a self-check and a model; not graded
and one proposed optional field: dialogue.listen_first.

Usage: python3 author_c04_r4.py            (writes ../data/*.json)
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / 'data'

# ── pattern macros: the app matcher does not expand I've / haven't / hasn't / didn't ──────────
MACROS = {
    "<I've>": "(I've|I have|Ive)",
    "<you've>": "(you've|you have)",
    "<we've>": "(we've|we have|weve)",
    "<she's>": "(she's|she has)",
    "<he's>": "(he's|he has)",
    "<haven't>": "(haven't|have not|havent)",
    "<hasn't>": "(hasn't|has not|hasnt)",
    "<didn't>": "(didn't|did not|didnt)",
}


def _wrap_optional_alternatives(p: str) -> str:
    """[ a| b] → [(a|b)] when the "|" is at the bracket's top level (the app syntax needs a group)."""
    out, i = [], 0
    while i < len(p):
        if p[i] != '[':
            out.append(p[i]); i += 1; continue
        depth, j, top_bar = 0, i + 1, False
        while j < len(p) and not (p[j] == ']' and depth == 0):
            depth += p[j] in '([' ; depth -= p[j] in ')]'
            top_bar |= p[j] == '|' and depth == 0
            j += 1
        body = _wrap_optional_alternatives(p[i + 1:j])
        if top_bar:
            body = '(' + '|'.join(part.strip() for part in _split_top(body)) + ')'
            out.append('[' + body + ']')
        else:
            out.append('[' + body + ']')
        i = j + 1
    return ''.join(out)


def _split_top(body):
    parts, depth, cur = [], 0, ''
    for ch in body:
        depth += ch in '(['; depth -= ch in ')]'
        if ch == '|' and depth == 0:
            parts.append(cur); cur = ''
        else:
            cur += ch
    return parts + [cur]


def P(pattern: str) -> str:
    """Author-friendly pattern → app pattern syntax (punctuation is ignored by the matcher)."""
    for k, v in MACROS.items():
        pattern = pattern.replace(k, v)
    pattern = re.sub(r'\[[,.!?]\]', '', pattern)          # [,] [!] → nothing
    pattern = re.sub(r'\((\w+) \)\?', r'[\1] ', pattern)    # (some )? → [some]
    pattern = _wrap_optional_alternatives(pattern)
    return re.sub(r'\s+', ' ', pattern).strip()


def A(speaker, text):
    """Audio object. Spoken text drops emoji, which are not read aloud."""
    spoken = re.sub(r'[\U0001F300-\U0001FAFF☀-➿]\s*', '', text).strip()
    return {'text': spoken, 'speaker': speaker}


def L(speaker, text, highlight=None):
    d = {'speaker': speaker, 'text': text, 'audio': A(speaker, text)}
    if highlight:
        d['highlight'] = highlight
    return d


def T(text, speaker='narrator', **extra):
    return {'text': text, 'audio': A(speaker, text), **extra}


def turn(speaker, text):
    return {'speaker': speaker, 'text': text, 'audio': A(speaker, text)}


def learner(move, accepted, near_misses, no_match, required=True, branches=None, phrases=None):
    d = {'move': move, 'required': required, 'accepted': [P(a) for a in accepted],
         'near_misses': [{'pattern': P(p), 'feedback': f} for p, f in near_misses],
         'feedback_no_match': no_match}
    if branches:
        d['branches'] = branches
    if phrases:  # proposed field: phrase help shown for this turn only
        d['phrases'] = phrases
    return {'learner': d}


def img(screen_id, slug, brief, characters, aspect='3:2'):
    return {'id': f'{screen_id.lower()}-{slug}', 'aspect': aspect,
            'brief': brief.rstrip('.') + '. No text in the image.', 'characters': characters}


class Lesson:
    def __init__(self, lid):
        self.lid, self.n, self.screens = lid, 0, []

    def add(self, type_, at=None, sl=None, cta='Continue', scored=False, critical=False, inserted=None, **fields):
        # inserted='A' adds a screen after the current one without renumbering later screens (S07A).
        if inserted is None:
            self.n += 1
        sid = f'{self.lid}-S{self.n:02}{inserted or ""}'
        s = {'id': sid, 'type': type_, 'activity_type': at, 'support_level': sl,
             'scored': scored, 'critical': critical, 'cta': cta}
        for k, v in fields.items():
            s[k] = v(sid) if callable(v) else v
        self.screens.append(s)
        return sid


def answer(accepted, near, no_match):
    return {'accepted': [P(a) for a in accepted], 'near_misses': [{'pattern': P(p), 'feedback': f} for p, f in near],
            'feedback_no_match': no_match}


def opt(text, correct, feedback, reply=None):
    d = {'text': text, 'correct': correct, 'feedback': feedback}
    if reply:
        d['reply'] = turn(*reply)
    return d


def lesson_doc(lid, position, title, promise, objective, minutes, support, core, exposure, recycled, completion, screens, **extra):
    return {'schema_version': 'lc-lesson/0.2', 'id': lid, 'chapter_id': 'B1-C04', 'position': position,
            'kind': extra.pop('kind', 'lesson'), 'title': title, 'learner_promise': promise,
            'micro_objective': objective, 'estimated_minutes': minutes, 'support_range': support,
            'target_language': {'core': core, 'exposure': exposure}, 'recycled_language': recycled,
            'completion': completion, 'screens': screens, **extra}


# Common error tips reused across open responses (JS RegExp source, case-insensitive).
TIP_FINISHED_TIME = {
    'pattern': r"\b(have|has|'ve|'s)\s+(\w+\s+){0,3}?(\w+ed|made|done|been|seen|run|had|gone|taken|eaten|written|sung|played)\b[^.!?]*\b(yesterday|ago|last (night|week|weekend|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b",
    'feedback': 'You gave a finished time (**yesterday**, **last…**, **…ago**, **on Saturday**). With a finished time, use the past: **I baked it last Sunday.**',
}
TIP_SINCE_LENGTH = {
    'pattern': r"\bsince\s+(\w+\s+)?(years?|months?|weeks?|days?|hours?)\b",
    'feedback': 'A length of time takes **for**: **for three years**. Use **since** with a starting point: **since 2020**, **since March**.',
}
TIP_STATE_ING = {
    'pattern': r"\b(am|'m|is|are|been)\s+(knowing|having (it|this|my|a|an)|owning|believing)\b",
    'feedback': 'Know, own, believe and have (= own) usually don’t take -ing: **I’ve known her since March.**',
}
TIP_DIDNT_YET = {
    'pattern': r"\b(didn't|did not|didnt)\s+\w+\s+(\w+\s+){0,3}yet\b",
    'feedback': 'With **yet**, use **haven’t**: **I haven’t finished it yet.**',
}
TIP_NEVER_NOT = {
    'pattern': r"\b(haven't|have not|didn't|don't)\s+(\w+\s+)?never\b",
    'feedback': '**Never** already means “not ever”, so you don’t need **not**: **I’ve never tried it.**',
}

# "What worked" rules for open responses (rule-based noticing; never a grade).
LOOK_EXPERIENCE = {'pattern': r"\b(I've|I’ve|I have)\s+(never\s+)?(\w+ed|been|done|made|seen|sung|run|had|taken|eaten|written|swum)\b",
                   'feedback': 'You used **I’ve + past participle**.'}
LOOK_FINISHED_TIME = {'pattern': r"\b(yesterday|last (night|week|weekend|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|ago|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b",
                      'feedback': 'You used a finished time (**yesterday**, **last…**, **on…**).'}
LOOK_SEQUENCE = {'pattern': r"\b(at first|in the end|then)\b", 'feedback': 'You used **At first**, **Then** or **In the end**.'}
LOOK_SO_FAR = {'pattern': r"\b(so far|already|just)\b", 'feedback': 'You used **so far**, **already** or **just**.'}
LOOK_NOT_YET = {'pattern': r"\b(haven't|haven’t|have not)\b[^.!?]*\byet\b|\bnot yet\b", 'feedback': 'You used **haven’t… yet**.'}
LOOK_DURATION = {'pattern': r"\bfor\s+(\w+\s+)?(years?|months?|weeks?|days?)\b|\bsince\s+\w+", 'feedback': 'You used **for** or **since**.'}
LOOK_STATE = {'pattern': r"\b(I've|I’ve|I have)\s+(known|had|lived|owned)\b", 'feedback': 'You used **have known**, **had** or **lived**.'}
LOOK_NEXT = {'pattern': r"\b(going to|next|tomorrow|I'd like to|I’d like to)\b", 'feedback': 'You used **going to**, **next** or **I’d like to**.'}

CAST_NOTE = 'Six-Week Challenge'


# ═══ L01 ═══════════════════════════════════════════════════════════════════════════════════════
def l01():
    x = Lesson('B1-C04-L01')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 1 · Week 1',
          title='Have You Ever Tried It?',
          subtitle='Join the Six-Week Challenge: ask people what they’ve done in their lives, and say what you’ve never done.',
          image=lambda s: img(s, 'hero', 'A bright community centre hall with a large hand-drawn poster area, Maya welcoming Leo, Amina and Tariq at a sign-up table, warm evening light', ['maya', 'leo', 'amina', 'tariq']),
          features=['Ask about life experiences', 'Answer with Yes, I have / No, I haven’t', 'Choose your own challenge'])
    x.add('situation', at='AT-01', eyebrow='Week 1 · Sign-up evening', title='One thing you’ve never done',
          context='Maya runs the Six-Week Challenge at the community centre. Everyone picks something new and shows it at the Show & Share evening in week six.',
          image=lambda s: img(s, 'sign-up', 'Maya holding a clipboard, Leo laughing nervously beside a sign-up table with a cooking pot sketch on his form', ['maya', 'leo']),
          lines=[L('maya', 'Welcome, everyone! Pick one thing you’ve never done, and learn it in six weeks.'),
                 L('leo', 'Six weeks? I’ve never cooked for a group!'),
                 L('maya', 'Perfect, Leo. That’s your challenge, then.')])
    x.add('dialogue', at='AT-16', title='Amina and Tariq sign up',
          instruction='Listen first. Who has never played music in front of people?',
          listen_first=True,
          lines=[L('maya', 'Amina, have you ever played in front of people?'),
                 L('amina', 'No, I haven’t. I’ve played the guitar at home, but never on a stage.'),
                 L('maya', 'Well, you can play at Show & Share in week six.'),
                 L('amina', 'Oh no… OK. I’ll try!'),
                 L('maya', 'Tariq, what about you? Have you ever run five kilometres?'),
                 L('tariq', 'Yes, I have, once. But I walked half of it!')])
    x.add('choice', at='AT-16', sl='S1', prompt='Who has never played music in front of people?',
          options=[opt('Amina', True, 'Yes. Amina says: **No, I haven’t.** She has only played at home.'),
                   opt('Tariq', False, 'Tariq talks about running, not music. Listen again to Amina.'),
                   opt('Maya', False, 'Maya asks the questions. Listen to Amina’s answer.')],
          transcript_after=True)
    x.add('language_card', at='AT-02', label='Ask about life experience',
          target=T('Have you ever…?'),
          meaning='Ask if something has happened **at any time in someone’s life**. You don’t say when.',
          example=T('Have you ever run five kilometres?', 'maya'),
          note='**Ever** means “at any time up to now”. The answer is about the person’s life so far.')
    # S06 — short answers only (I've never moves to S07A). The quick check applies the rule to a new
    # subject (he/has) heard as audio, so the answer is not shown on the screen.
    x.add('notice', at='AT-11', sl='S1', title='Short answers: have or has',
          explanation='Answer a **have** question with **have**, not **did**. For **he**, **she** or a name, use **has**.',
          examples=[T('Yes, I have.', 'tariq', highlight=['have']), T('No, I haven’t.', 'amina', highlight=['haven’t'])],
          check={'prompt': 'Listen to Maya’s question. Tariq ran 5K once. What’s the short answer?',
                 'stimulus': {'audio': A('maya', 'Has Tariq ever run five kilometres?')},
                 'options': [opt('Yes, he has.', True, 'Right. **Has** question, **has** answer.'),
                             opt('Yes, he did.', False, '**Did** answers a **did** question. Maya asked with **has**.'),
                             opt('Yes, he have.', False, 'With **he**, use **has**: he has, she has, Tariq has.')]})
    # S07 — grouped regular/irregular participles, explanation first.
    x.add('word_forms', at='AT-11', title='Have + past participle',
          intro='After **have** or **has**, use the **past participle**. Some verbs just add **-ed**. Others change.',
          columns=['base', 'past', 'past participle'],
          groups=[{'label': 'Regular: add -ed', 'rows': [
                      {'forms': ['try', 'tried', 'tried'], 'example': T('I’ve tried yoga.', 'leo')},
                      {'forms': ['cook', 'cooked', 'cooked'], 'example': T('I’ve cooked for my family.', 'leo')}]},
                  {'label': 'Irregular: learn them', 'rows': [
                      {'forms': ['see', 'saw', 'seen'], 'example': T('I’ve seen that film.', 'tariq')},
                      {'forms': ['do', 'did', 'done'], 'example': T('I’ve done a 5K race.', 'tariq')}]}],
          note='You’ll meet more irregular ones as you go: **make → made**, **be → been**.')
    # S07A — I've never… as its own step.
    x.add('language_card', at='AT-02', inserted='A', label='Say what you haven’t done',
          target=T('I’ve never…'),
          meaning='**Not at any time in my life.** Use the past participle after it.',
          example=T('I’ve never been on a stage.', 'amina'),
          note='**Never** already means “not ever”, so don’t add **not**: I’ve never tried it.')
    x.add('reply_choice', at='AT-13', sl='S1', title='Maya turns to you', context='Your challenge is baking bread. You tried it once, last year.',
          turn=turn('maya', 'So, have you ever baked bread?'), prompt='What do you say?',
          options=[opt('Yes, I have. I tried it last year.', True, '**Yes, I have** answers the experience question. **Last year** is a finished time, so the next sentence uses the past: **I tried**.',
                       ('maya', 'Oh nice, so you know the basics. Six weeks from now, you’ll be a real baker!')),
                   opt('Yes, I did. I tried it last year.', False, 'Maya asked with **have**, so start with **Yes, I have.**',
                       ('maya', 'Did…? Oh, you mean you have. OK!')),
                   opt('No, I’ve never tried it.', False, 'But you **have** tried it, once last year. Start with **Yes, I have.**',
                       ('maya', 'Never? I thought you tried it last year!'))])
    x.add('text_input', at='AT-07', sl='S2', title='Leo’s challenge card',
          prompt='Leo is filling in his card for the challenge. Complete it with the right form of **cook**.',
          stimulus=None, support={'kind': 'frame', 'text': 'I’ve never ___ for friends.'}, secondary_text=None,
          feedback_success='**cook → cooked.** After **have**, use the past participle. Cook is regular, so add **-ed**.', allow_retry=True,
          **answer(['cooked', "<I've> never cooked for friends."],
                   [('cook', 'After **I’ve never**, use the past participle. Cook is regular: add **-ed**.'),
                    ('cooking', 'Not the **-ing** form here. After **have**, use the past participle: add **-ed**.'),
                    ('(cookt|coocked|cokked|cookd)', 'Nearly! Check the spelling: cook + **-ed**.')],
                   'After **have**, use the past participle: **I’ve never cooked for friends.**'))
    x.add('reorder', at='AT-08', sl='S2', prompt='Amina says she only plays the guitar at home. Find out if she’s ever been brave enough to play for people.', mode='words',
          items=['played', 'ever', 'you', 'a', 'Have', 'stage?', 'on'],
          correct_orders=[['Have', 'you', 'ever', 'played', 'on', 'a', 'stage?']],
          audio=A('narrator', 'Have you ever played on a stage?'),
          feedback_correct='**Have + you + ever + past participle.** Listen to the whole question.',
          feedback_incorrect='Start with **Have**. **Ever** goes just before the past participle.')
    # S10A — real listening: the transcript appears only after answering.
    x.add('choice', at='AT-16', sl='S1', inserted='A', prompt='Listen to Amina’s answer. Who has played on a stage?',
          stimulus={'audio': A('amina', 'No, I haven’t. But my sister has. She sings in a band.')},
          options=[opt('Amina’s sister', True, 'Yes. **But my sister has.** She sings in a band.'),
                   opt('Amina', False, 'Amina says **No, I haven’t.** Listen for **But my sister has.**'),
                   opt('Nobody', False, 'Someone has. Listen for **But my sister has.**')],
          transcript_after=True)
    x.add('pronunciation', at='AT-26', sl='S1', title='Make your question sound natural',
          instruction='Listen first, then ask the question out loud.',
          model=T('Have you ever played on a stage?', 'maya'),
          focus={'kind': 'weak_forms', 'marked_text': 'Have you ever **played** on a **stage**?'},
          tip='**Have you** is quick and soft, joined together. Give **played** and **stage** a little more weight.',
          record=True, feedback_clear='That’s the question.',
          **answer(['Have you ever played on a stage?'], [('Have you ever play on a stage?', 'Say the past participle: **Have you ever played on a stage?**'),
                                                          ('Did you ever play on a stage?', 'Start with **Have**: **Have you ever played on a stage?**')],
                   'Try the whole question: **Have you ever played on a stage?**'))
    x.add('guided_exchange', at='AT-30', sl='S2', title='Getting to know Tariq',
          situation='Tariq sits next to you. You’ve baked bread once. You’ve never run five kilometres.',
          goal='Answer Tariq, then ask him a question.',
          phrase_bank=['Yes, I have.', 'No, I haven’t.', 'I’ve never…', 'Have you ever…?'],
          turns=[turn('tariq', 'So, have you ever baked bread?'),
                 learner('say you have', ['Yes[,] <I\'ve> baked (it|bread) once.', 'Yes[,] I have[, once].', '<I\'ve> baked (it|bread) once.',
                                          'I have[,] actually.', 'Actually[,] I have.', 'Yes[,] once.', 'Once[,] yes.', 'Yes[,] I have[,] actually.'],
                         [('Yes[,] I did[, once].', 'Tariq asked with **have**: **Yes, I have.**'),
                          ('Yes[,] <I\'ve> bake (it|bread)[ once].', 'After **I’ve**, say **baked**: **Yes, I’ve baked it once.**')],
                         'You’ve baked bread once: **Yes, I have.**', phrases=['Yes, I have.', 'Yes, once.']),
                 turn('tariq', 'Oh nice! What about running? Have you ever run five kilometres?'),
                 learner('say you never have', ['No[,] I <haven\'t>.', '<I\'ve> never run (five|5) (kilometres|km).', 'No[,] <I\'ve> never (run (five|5) (kilometres|km)|done it).', 'No[,] never.', 'Never.', 'No[,] not yet.'],
                         [('No[,] I <didn\'t>.', 'He asked with **have**: **No, I haven’t.**'),
                          ('<I\'ve> never (ran|runned) (five|5) (kilometres|km).', 'After **I’ve never**, the form is **run**: **I’ve never run five kilometres.**'),
                          ('No[,] I <haven\'t> never.', 'Use one negative: **No, I haven’t.**')],
                         'You’ve never done it: **No, I haven’t.**', phrases=['No, I haven’t.', 'I’ve never…']),
                 turn('tariq', 'Me neither, to be honest. OK, your turn. What do you want to know?'),
                 learner('ask about his experience', ['Have you ever (tried|baked|cooked|played|been|seen|made|done|run|sung|eaten|visited|swum|ridden|driven) [(a|an|the)] {name}[?]',
                                                      'Have you ever (tried|baked|cooked|played|sung|swum|travelled|danced|painted|run)[ alone| abroad| in public]?',
                                                      'Have you ever (been|travelled|gone) to {place}[?]'],
                         [('Did you ever {name}[?]', 'For life experience, start with **Have you ever…?** **Have you ever tried yoga?**'),
                          ('You have ever {name}[?]', 'Start the question with **Have**: **Have you ever tried yoga?**')],
                         'Ask about any experience: **Have you ever tried yoga?**', phrases=['Have you ever tried…?', 'Have you ever been to…?']),
                 turn('tariq', 'Hmm, no, I haven’t! Maybe that’s my next challenge.')],
          feedback_success='You answered with have and haven’t, and asked a question of your own.', text_fallback=True, allow_retry=True)
    x.add('open_response', at='AT-35', sl='S3', cta='Finish lesson', title='Your challenge',
          prompt='Tell Maya your challenge: something you’ve **never** done, something close to it you **have** tried, and what you’d like to do by week six.',
          situation='Real or imagined: cooking, a sport, music, a language, drawing…',
          support={'kind': 'frame', 'text': 'I’ve never…\nI’ve tried…\nBy week six, I’d like to…'}, allow_speech=True,
          watch_for=[TIP_NEVER_NOT,
                     {'pattern': r"\b(have|'ve)\s+never\s+(go|do|see|make|be|eat|take|write|run|swim|sing|cook|try|play|bake|draw)\b(?!\w)",
                      'feedback': 'After **I’ve never**, use the past participle: **I’ve never tried…**, **I’ve never been…**, **I’ve never made…**'},
                     {'pattern': r"\bI\s+(have|'ve)\s+(went|did|saw|ate|took|wrote|sang|swam|ran)\b",
                      'feedback': 'After **I’ve**, use the past participle: **been, done, seen, eaten, taken, written, sung, swum, run**.'}],
          look_for=[{'pattern': r"\b(I've|I’ve|I have)\s+never\s+\w+", 'feedback': 'You used **I’ve never…**'},
                    {'pattern': r"\b(I've|I’ve|I have)\s+(tried|done|made|played|cooked|baked|been|seen|learned|learnt|taken|sung)\b", 'feedback': 'You used **I’ve + past participle**.'},
                    {'pattern': r"\b(I'd|I’d|I would)\s+like\s+to\b|\bI\s+want\s+to\b", 'feedback': 'You used **I’d like to** or **I want to**.'}],
          checklist=['I said something I’ve never done.', 'I said something close to it that I have tried.', 'I said what I’d like to do by week six.', 'After have, I used the past participle (tried, been, made…).'],
          model=T('I’ve never played the piano. I’ve tried a keyboard app on my phone, and I really liked it. By week six, I’d like to play one song for my family.', 'amina'),
          feedback_done='Use the self-check below, or compare with an example. You can edit your answer.')
    completion = {'title': 'Welcome to the challenge!', 'ability': 'You can ask about life experiences and say what you have and haven’t done.',
                  'recap': ['Have you ever…?', 'Yes, I have. / No, I haven’t. / Yes, he has.', 'I’ve never…', 'tried, cooked · seen, done'],
                  'next_preview': 'Next: Leo cooks his first dinner, and you ask him how it went.', 'cta': 'Continue to Lesson 2'}
    return lesson_doc('B1-C04-L01', 1, 'Have You Ever Tried It?', 'Ask people about their life experiences and say what you’ve never done.',
                      'Ask and answer about life experience without a finished time: Have you ever…? / Yes, I have / No, I haven’t / I’ve never…',
                      12, ['S0', 'S3'],
                      ['Have you ever + past participle…?', 'Yes, I have. / No, I haven’t.', 'I’ve never + past participle', 'common participles: tried, cooked, made, seen, done, been'],
                      ['take up (a hobby)', 'Me neither.'],
                      ['A2-C06-L03: past-simple questions about events', 'A2-C21-L03: Have you tried…? (fixed chunk)'],
                      completion, x.screens)


# ═══ L02 ═══════════════════════════════════════════════════════════════════════════════════════
def l02():
    x = Lesson('B1-C04-L02')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 2 · Week 2',
          title='What Happened That Time?',
          subtitle='Leo cooked dinner for six friends. Ask about that one evening and help him tell the story.',
          image=lambda s: img(s, 'hero', 'Leo in a small kitchen holding a big pot of curry, an empty rice packet on the counter, friends laughing at a table behind him', ['leo']),
          features=['Ask about one occasion: When did…? How did it go?', 'Tell a story: At first… In the end…', 'Share a story of your own'])
    x.add('situation', at='AT-01', eyebrow='Week 2 · Monday at the centre', title='Leo has news',
          context='Leo arrives at the centre looking tired, but very happy.',
          image=lambda s: img(s, 'news', 'Leo grinning and showing Maya a photo on his phone of a dinner table for six', ['leo', 'maya']),
          lines=[L('leo', 'I did it! I’ve cooked for six people!'),
                 L('maya', 'You’re joking! When did you do it?'),
                 L('leo', 'On Saturday. It was… interesting.')])
    x.add('dialogue', at='AT-16', title='Leo’s Saturday dinner', instruction='Listen first. What went wrong?', listen_first=True,
          lines=[L('maya', 'What did you make?'),
                 L('leo', 'Vegetable curry. My grandmother’s recipe.'),
                 L('maya', 'Lovely! How did it go?'),
                 L('leo', 'Well, at first I was really nervous. Then I opened the cupboard, and there was no rice!'),
                 L('maya', 'Oh no! What did you do?'),
                 L('leo', 'My brother ran to the shop. We ate an hour late.'),
                 L('maya', 'And in the end?'),
                 L('leo', 'In the end, it went really well. Everyone asked for more.')])
    x.add('choice', at='AT-16', sl='S1', prompt='What went wrong at Leo’s dinner?',
          options=[opt('There was no rice.', True, 'Yes. Leo opened the cupboard and **there was no rice**.'),
                   opt('The curry was too spicy.', False, 'Nobody says that. Everyone asked for more! Listen for the cupboard.'),
                   opt('His friends arrived an hour late.', False, 'They **ate** an hour late, because Leo’s brother went to the shop for rice.')],
          transcript_after=True)
    x.add('comparison', at='AT-11', sl='S1', title='Any time in your life, or that one time?',
          items=[T('I’ve cooked for six people.', 'leo', label='Life experience'), T('I cooked on Saturday.', 'leo', label='A specific past time')],
          note='Talk about **life experience** without saying when: **I’ve cooked…** Once you say **when** or tell about **one specific time**, use the past: **I cooked…**',
          check={'prompt': 'Leo visited his grandmother last Sunday. Listen to Maya’s question. What does Leo say?',
                 'stimulus': {'audio': A('maya', 'When did you visit your grandmother?')},
                 'options': [opt('I visited her last Sunday.', True, 'Yes. **Last Sunday** is a finished time, so the past: **visited**.'),
                             opt('I’ve visited her last Sunday.', False, '**Last Sunday** is finished, so don’t use **have**: **I visited her.**'),
                             opt('I visit her last Sunday.', False, '**Last Sunday** is in the past, so the verb is past too: **I visited her.**')]})
    x.add('notice', at='AT-11', title='Questions that keep a story going',
          explanation='These are the questions Maya used to get Leo’s story. After **did**, use the base verb: **What did you make?** (not made).',
          examples=[T('When did you do it?', 'maya', highlight=['did'], label='When'), T('What did you make?', 'maya', highlight=['did', 'make'], label='Details'),
                    T('How did it go?', 'maya', highlight=['How did it go?'], label='The result'), T('What was it like?', 'maya', highlight=['What was it like?'], label='How it felt')],
          check=None)
    x.add('reply_choice', at='AT-13', sl='S1', title='Leo has another story', context='Leo mentions another time he cooked.',
          turn=turn('leo', 'I’ve cooked for my dad too.'), prompt='Find out when he cooked for his dad.',
          options=[opt('Oh nice! When did you cook for him?', True, '**When did you…?** asks when one past event happened, and Leo answers with a time: **last month**.',
                       ('leo', 'Last month, for his birthday. I made fish.')),
                   opt('Oh nice! When have you cooked for him?', False, '**When** asks about a finished time, so use **did**: **When did you cook for him?**',
                       ('leo', 'Er… you mean when did I do it? Last month.')),
                   opt('Oh nice! What did you made?', False, 'After **did**, use the base verb: **What did you make?**')])
    x.add('reply_choice', at='AT-13', sl='S1', title='React, then ask', context='Leo tells you how dinner for his dad went.',
          turn=turn('leo', 'It was a disaster. The fish was burnt!'), prompt='React to Leo’s news and ask for more.',
          options=[opt('Oh no! What happened in the end?', True, '**Oh no!** shows you care, and **What happened in the end?** asks Leo to finish his story.',
                       ('leo', 'In the end, we ordered pizza. Dad loved it!')),
                   opt('Wow, well done!', False, '**Well done** is for good news. For a disaster, try **Oh no!** and ask what happened.',
                       ('leo', 'Er… thanks? It was burnt!')),
                   opt('Have you ever burnt fish?', False, 'Correct English, but he’s just told you he has! Ask about **that** time: **What happened in the end?**',
                       ('leo', 'Yes, that’s what I’m telling you!'))])
    x.add('notice', at='AT-11', sl='S1', title='Tell it in order', explanation='These help people follow your story from beginning to end: **At first** for how it started, **Then** for what happened next, **In the end** for the result.',
          examples=[T('At first, I was really nervous.', 'leo', highlight=['At first'], label='Beginning'), T('Then I opened the cupboard, and there was no rice!', 'leo', highlight=['Then'], label='Next'),
                    T('In the end, everyone asked for more.', 'leo', highlight=['In the end'], label='The result')],
          check=None)
    x.add('text_input', at='AT-10', sl='S2', title='Leo texts his grandmother',
          prompt='Leo’s message has a small mistake: “I have made your curry last Saturday!” Write it correctly.',
          stimulus=None, support=None, secondary_text=None,
          feedback_success='Use the past simple because **last Saturday** is a specific finished time: **made**, with no **have**.', allow_retry=True,
          **answer(['I made your curry last Saturday[!]', 'Last Saturday[,] I made your curry[!]', 'I cooked your curry last Saturday[!]'],
                   [("<I've> made your curry last Saturday[!]", 'Look at **last Saturday**. Does it say when? Then you don’t need **have**.'),
                    ('I make your curry last Saturday[!]', 'Last Saturday is over, so the verb is past. What’s the past of **make**?'),
                    ('I maked your curry last Saturday[!]', '**Make** is irregular. Its past is **made**.'),
                    ('I have make your curry last Saturday[!]', 'Drop **have**, and use the past of **make**.')],
                   'A finished time takes the past simple: **I made your curry last Saturday!**'))
    x.add('pronunciation', at='AT-26', sl='S1', title='Sound interested',
          instruction='Listen, then ask Maya’s question as if you really want to know.',
          model=T('So, how did it go?', 'maya'),
          focus={'kind': 'intonation', 'marked_text': 'So, how did it **go**?'},
          tip='Give **go** more weight and let your voice fall at the end. Say **how did it** quickly and lightly, as one group.',
          record=True, feedback_clear='That’s the right question.',
          **answer(['[So] how did it go?'], [('[So] how it go?', 'Keep **did**: **So, how did it go?**'), ('[So] how did it went?', 'After **did**, say **go**: **So, how did it go?**')],
                   'Try: **So, how did it go?**'))
    x.add('guided_exchange', at='AT-30', sl='S2', title='Maya asks about your bread',
          situation='Last weekend you baked bread for your family. At first the bread came out too hard, but in the end everyone loved it.',
          goal='Answer Maya’s three questions about that weekend.',
          phrase_bank=['Yes, I have.', 'I baked it last weekend.', 'At first…', 'In the end…'],
          turns=[turn('maya', 'How’s your challenge going? Have you baked any bread for people?'),
                 learner('say you have', ['Yes[,] I have.', 'Yes[,] <I\'ve> baked (some|bread|a loaf|one)[ bread].', '<I\'ve> baked (some|bread|a loaf|one)[ bread].', 'Yes[,] I baked (some|bread|a loaf|one)[ bread] last weekend.',
                                          'Yes[,] for my family.', 'Yes[,] I have[,] for my family.', 'I have[,] actually.'],
                         [('Yes[,] I did.', 'Maya asked with **have**: **Yes, I have.**')], 'You have: **Yes, I have.**', phrases=['Yes, I have.', 'Yes, for my family.']),
                 turn('maya', 'Great! When did you bake it?'),
                 learner('give the finished time', ['[I baked it] last weekend.', 'I baked (it|bread|some bread|a loaf) last weekend.', 'Last weekend[,] for my family.', 'I baked (it|bread) for my family last weekend.'],
                         [('<I\'ve> baked (it|bread|some bread|a loaf) last weekend.', 'With **last weekend**, use the past: **I baked it last weekend.**'),
                          ('I bake (it|bread) last weekend.', 'It’s finished, so use the past: **I baked it last weekend.**')],
                         'Tell her when: **I baked it last weekend.**', phrases=['I baked it last…']),
                 turn('maya', 'And how did it go?'),
                 learner('tell the result', ['At first [(it|the bread)] was (too hard|hard|difficult)[,] but in the end (everyone|my family|they) loved it.', 'At first [(it|the bread)] was (too hard|hard|difficult).', '[In the end] (everyone|my family|they) loved it.', 'It went (well|really well)[.]', 'It went (well|really well)[,] (everyone|my family) loved it.',
                                             'It was (too hard|hard) at first[,] but in the end (everyone|my family|they) loved it.'],
                         [('At first it is (too hard|hard)[,] but in the end (everyone|my family|they) love it.', 'It’s a past story: **At first it was too hard, but in the end everyone loved it.**'),
                          ('It goes well.', 'Talk about that weekend in the past: **It went well.**')],
                         'Tell the story: **At first the bread was too hard, but in the end everyone loved it.**'),
                 turn('maya', 'That sounds like a success! You’ll have to bring some next week.')],
          feedback_success='You answered about an experience, gave a specific past time and told what happened in order.', text_fallback=True, allow_retry=True)
    x.add('open_response', at='AT-34', sl='S3', cta='Finish lesson', title='One evening, one story',
          prompt='Tell the story of **one time** you did something: say what the experience was, when it happened, what happened, and how it ended.',
          situation=None,
          support={'kind': 'frame', 'text': 'I’ve…\nI did it…\nAt first,…\nIn the end,…'}, allow_speech=True,
          look_for=[LOOK_EXPERIENCE, LOOK_FINISHED_TIME, LOOK_SEQUENCE],
          watch_for=[TIP_FINISHED_TIME,
                     {'pattern': r"\bdid\s+(you|he|she|they|we|I)\s+(\w+ed|made|went|saw|ate|took|had)\b",
                      'feedback': 'After **did**, use the base verb: **What did you make?**, **Where did you go?**'}],
          checklist=['A listener knows what the experience was.', 'I said when it happened.', 'I told what happened, in order.', 'I said how it ended.'],
          model=T('I’ve sung in public. I sang at my friend’s birthday last month. At first, my hands were shaking. In the end, everyone joined in.', 'amina'),
          feedback_done='Read it back: does it start with the experience and then tell one time? Compare with an example if you like.')
    completion = {'title': 'Nice storytelling!', 'ability': 'You can move from an experience to the story of one occasion, and ask good follow-up questions.',
                  'recap': ['I’ve cooked for six people. → I cooked on Saturday.', 'When did you…? What did you…?', 'How did it go? What was it like?', 'At first… Then… In the end…'],
                  'next_preview': 'Next: halfway through the challenge. What has Tariq done so far?', 'cta': 'Continue to Lesson 3'}
    return lesson_doc('B1-C04-L02', 2, 'What Happened That Time?', 'Move from an experience to the story of one evening, and keep the conversation going.',
                      'Switch from experience (present perfect) to one finished occasion (past simple) when asking and answering follow-up questions',
                      14, ['S0', 'S3'],
                      ['experience opener (present perfect) → past simple for one finished occasion', 'How did it go? / What was it like?', 'went (really) well · nervous · a disaster'],
                      ['burnt', 'Oh no! / Well done!'],
                      ['B1-C04-L01: Have you ever…? / Yes, I have', 'A2-C06-L03: When did…? / Where did…?', 'A2-C15-L04: did + base verb, What happened next?', 'A2-C15-L03: at first / then / in the end'],
                      completion, x.screens)


# ═══ L03 ═══════════════════════════════════════════════════════════════════════════════════════
def l03():
    x = Lesson('B1-C04-L03')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 3 · Week 3',
          title='What Have You Finished So Far?',
          subtitle='Halfway through the challenge. Say what you’ve already done, what you’ve just done, and what you haven’t done yet.',
          image=lambda s: img(s, 'hero', 'Tariq stretching at a running track in very bright orange running shoes, Maya holding a stopwatch', ['tariq', 'maya']),
          features=['already · just · yet', 'so far · make progress', 'Give a progress update'])
    x.add('situation', at='AT-01', eyebrow='Week 3 · At the running track', title='How’s the training going?',
          context='Maya meets Tariq after his run. He has a training app on his phone.',
          image=lambda s: img(s, 'track', 'Tariq showing Maya a running app with a progress line on his phone, both outdoors at a track', ['tariq', 'maya']),
          lines=[L('maya', 'How’s the training going?'), L('tariq', 'Good! I’ve already run three kilometres without stopping.')])
    x.add('dialogue', at='AT-16', title='Tariq’s progress', instruction='Listen first. What hasn’t Tariq done yet?', listen_first=True,
          lines=[L('maya', 'Three kilometres! That’s great progress.'),
                 L('tariq', 'Thanks. I’ve run nine times so far.'),
                 L('maya', 'Have you run five kilometres yet?'),
                 L('tariq', 'No, not yet. I’ve only done four.'),
                 L('maya', 'And have you bought proper running shoes yet?'),
                 L('tariq', 'Yes, I’ve just bought them. Look!'),
                 L('maya', 'Wow. They’re very… orange.')])
    x.add('choice', at='AT-16', sl='S1', prompt='What hasn’t Tariq done yet?',
          options=[opt('Run five kilometres', True, 'Right. **No, not yet. I’ve only done four.**'),
                   opt('Buy running shoes', False, 'He’s **just** bought them, the very orange ones!'),
                   opt('Run without stopping', False, 'He’s **already** run three kilometres without stopping.')],
          transcript_after=True)
    x.add('notice', at='AT-11', sl='S1', title='already · just · yet',
          explanation='**Already**: done, maybe sooner than expected. **Just**: a very short time ago. Both go after **have**. **Yet**: in questions and negatives, at the end.',
          examples=[T('I’ve already run three kilometres.', 'tariq', highlight=['already']), T('I’ve just bought them.', 'tariq', highlight=['just']),
                    T('Have you run five kilometres yet?', 'maya', highlight=['yet']), T('No, not yet.', 'tariq', highlight=['not yet'])],
          check={'prompt': 'Amina stopped practising a minute ago. Listen to Leo’s question. What does Amina say?',
                 'stimulus': {'audio': A('leo', 'Have you finished practising?')},
                 'options': [opt('Yes, I’ve just finished.', True, 'Yes. A minute ago is **just**, and it goes after **I’ve**.'),
                             opt('Yes, I just have finished.', False, '**Just** goes after **have**: **I’ve just finished.**'),
                             opt('Yes, I’ve finished yet.', False, '**Yet** is for questions and negatives. For a minute ago, use **just**.')]})
    x.add('language_card', at='AT-02', label='Talk about progress', target=T('so far'),
          meaning='**Up to now.** The number can still grow.',
          example=T('I’ve run nine times so far.', 'tariq'),
          note='Maya says **That’s great progress.** You **make progress** when you get better or move closer to your goal: **You’ve made great progress!**')
    x.add('reply_choice', at='AT-13', sl='S1', title='Maya asks about your bread', context='Your facts: you’ve baked four loaves. None of them was soft inside. You’re still trying.',
          turn=turn('maya', 'How’s the bread going? Have you baked a really soft loaf yet?'), prompt='What do you say?',
          options=[opt('Not yet, but I’ve made progress!', True, 'Honest and positive. **Not yet** + **I’ve made progress**.',
                       ('maya', 'That’s the spirit. Four loaves already!')),
                   opt('No, I didn’t yet.', False, 'With **yet**, use **haven’t**: **No, I haven’t yet.** or just **Not yet.**',
                       ('maya', 'You didn’t? Oh, you mean not yet.')),
                   opt('Yes, I’ve already baked it.', False, 'None of your loaves was soft, so the answer is **not yet**.',
                       ('maya', 'Really? I thought they were all a bit hard!'))])
    x.add('reorder', at='AT-08', sl='S2', prompt='You have news! Tell Maya.', mode='words',
          items=['my', 'taken', 'I’ve', 'oven.', 'loaf', 'out', 'best', 'just', 'the', 'of'],
          correct_orders=[['I’ve', 'just', 'taken', 'my', 'best', 'loaf', 'out', 'of', 'the', 'oven.']],
          feedback_correct='**Just** goes between **I’ve** and the past participle. Listen to your news.',
          feedback_incorrect='Start with **I’ve**. Where does **just** go? Then say what you took, and where from.',
          audio=A('narrator', 'I’ve just taken my best loaf out of the oven.'))
    x.add('text_input', at='AT-09', sl='S2', title='Tariq’s message to his sister',
          prompt='Tariq’s app says: ✓ new shoes (10 minutes ago) ✓ 4 km ✗ 5 km. Write one sentence for him: the shoes, and the five kilometres.',
          stimulus=None, support={'kind': 'keywords', 'text': 'just · bought · but · haven’t · yet'}, secondary_text=None,
          feedback_success='**Just** for ten minutes ago, and **haven’t… yet** for what isn’t done.', allow_retry=True,
          **answer(["<I've> just bought (new|running|new running) shoes[,] but I <haven't> run (five|5) (kilometres|km) yet.",
                    "<I've> just bought (new|running|new running) shoes[,] but I <haven't> done (five|5) (kilometres|km) yet.",
                    "<I've> just bought (new|running|new running) shoes[,] but not (five|5) (kilometres|km) yet."],
                   [("I just bought (new|running|new running) shoes[,] but I <haven't> run (five|5) (kilometres|km) yet.", 'Good! In British English we usually add have with just: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**'),
                    ("<I've> just bought (new|running|new running) shoes[,] but I <didn't> run (five|5) (kilometres|km) yet.", 'With **yet**, say **haven’t run**: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**'),
                    ("<I've> just bought (new|running|new running) shoes[,] but I <haven't> ran (five|5) (kilometres|km) yet.", 'After **haven’t**, the form is **run**: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**')],
                   'One way: **I’ve just bought new shoes, but I haven’t run five kilometres yet.**'))
    x.add('pronunciation', at='AT-26', sl='S1', title='Short and light: I’ve, we’ve, she’s',
          instruction='Listen and repeat. Keep the short form small, and stress the news.',
          model=T('We’ve already started, and she’s just finished.', 'maya'),
          focus={'kind': 'contraction', 'marked_text': 'We’ve already **started**, and she’s just **finished**.'},
          tip='**We’ve** and **she’s** are one quick sound each. Here **she’s** means **she has** because **finished** comes after it.',
          record=True, feedback_clear='That’s the sentence.',
          **answer(["(We've|We have) already started[,] and (she's|she has) just finished."],
                   [('We already started[,] and she just finished.', 'Keep the short forms: **We’ve already started, and she’s just finished.**')],
                   'Try: **We’ve already started, and she’s just finished.**'))
    x.add('guided_exchange', at='AT-30', sl='S2', title='Getting ready for Show & Share',
          situation='You’re helping Maya plan Show & Share. You booked the hall last week. You sent the invitations five minutes ago. You haven’t ordered the chairs.',
          goal='Tell Maya what’s already done, what you’ve just done, and what isn’t done yet.',
          phrase_bank=['I’ve already…', 'I’ve just…', 'I haven’t… yet.'],
          turns=[turn('maya', 'So, have you booked the hall?'),
                 learner('report an earlier result', ["Yes[,] <I've> already booked (it|the hall).", "Yes[,] I have[.]", "<I've> already booked (it|the hall).", "Yes[,] I booked it last week.", "Yes[,] already.", "Yes[,] I have[,] already."],
                         [("Yes[,] I already book (it|the hall).", 'Use **have** + **booked**: **Yes, I’ve already booked it.**')], 'It’s done: **Yes, I’ve already booked it.**', phrases=['Yes, I’ve already…']),
                 turn('maya', 'Brilliant. What about the invitations?'),
                 learner('report a very recent result', ["<I've> just sent them.", "<I've> just sent the invitations.", "Yes[,] <I've> just sent them."],
                         [("I just have sent them.", '**Just** goes after **I’ve**: **I’ve just sent them.**'), ("<I've> just send them.", 'After **I’ve just**, say **sent**: **I’ve just sent them.**')],
                         'Five minutes ago: **I’ve just sent them.**', phrases=['I’ve just…']),
                 turn('maya', 'Perfect timing! And the chairs?'),
                 learner('report something not done yet', ["I <haven't> ordered them yet.", "I <haven't> ordered the chairs yet.", "Not yet.", "No[,] not yet.", "No[,] I <haven't> ordered them yet."],
                         [("I <didn't> order them yet.", 'With **yet**, use **haven’t**: **I haven’t ordered them yet.**'), ("I <haven't> order them yet.", 'After **haven’t**, say **ordered**: **I haven’t ordered them yet.**')],
                         'Not done: **I haven’t ordered them yet.**', phrases=['I haven’t… yet.', 'Not yet.']),
                 turn('maya', 'OK, no problem. We’ve made real progress today.')],
          feedback_success='Clear update: already, just and not yet, each in the right place.', text_fallback=True, allow_retry=True)
    x.add('open_response', at='AT-35', sl='S3', cta='Finish lesson', title='Your progress so far',
          prompt='You’re three weeks into your challenge (real or imagined). What have you done so far? What have you just done? What haven’t you done yet?',
          situation=None, support={'kind': 'frame', 'text': 'So far, I’ve…\nI’ve just…\nI haven’t… yet.'}, allow_speech=True,
          look_for=[LOOK_SO_FAR, LOOK_NOT_YET],
          watch_for=[TIP_DIDNT_YET, TIP_FINISHED_TIME],
          checklist=['I said what I’ve done so far.', 'I used already or just.', 'I said one thing I haven’t done yet.'],
          model=T('So far, I’ve baked four loaves. I’ve just bought a better flour. I haven’t baked a soft loaf yet, but I’m getting closer.', 'leo'),
          feedback_done='Check it: so far, just, and not yet. You can use this shape every week.')
    completion = {'title': 'Halfway there!', 'ability': 'You can say what you’ve already done, just done and not done yet.',
                  'recap': ['I’ve already…', 'I’ve just…', 'Have you… yet? / Not yet.', 'so far · make progress'],
                  'next_preview': 'Next: Amina has had her guitar for twelve years. How long have you…?', 'cta': 'Continue to Lesson 4'}
    return lesson_doc('B1-C04-L03', 3, 'What Have You Finished So Far?', 'Say what you’ve already done, just done and not done yet in a project.',
                      'Explain completed and unfinished steps in a current project with already, just, yet and so far',
                      13, ['S0', 'S3'],
                      ['already / just + present perfect', 'Have you… yet? / I haven’t… yet / Not yet.', 'so far', 'make progress'],
                      ['proper (running shoes)', 'loaf / loaves'],
                      ['B1-C04-L01: present perfect and participles', 'B1-C04-L02: past simple with a finished time'],
                      completion, x.screens)


# ═══ L04 ═══════════════════════════════════════════════════════════════════════════════════════
def l04():
    x = Lesson('B1-C04-L04')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 4 · Week 4',
          title='How Long Have You Done It?',
          subtitle='Amina picked up her old guitar again. Talk about how long things have been true, with for and since.',
          image=lambda s: img(s, 'hero', 'Amina sitting on a chair in a practice room with an old, well-loved acoustic guitar, Leo listening in the doorway', ['amina', 'leo']),
          features=['How long have you…?', 'for three years · since March', 'know, have, believe: no -ing'])
    x.add('situation', at='AT-01', eyebrow='Week 4 · The practice room', title='Leo hears music',
          context='Leo hears a guitar in the practice room. It’s Amina.',
          image=lambda s: img(s, 'practice-room', 'Leo leaning in a doorway smiling while Amina plays guitar', ['leo', 'amina']),
          lines=[L('leo', 'Amina! That sounds great. How long have you played the guitar?'),
                 L('amina', 'Since I was sixteen. But I gave up for years.')])
    x.add('dialogue', at='AT-16', title='Amina’s guitar', instruction='Listen first. How long has Amina practised every day?', listen_first=True,
          lines=[L('leo', 'Really? Why did you give up?'),
                 L('amina', 'I was busy at university. The guitar stayed under my bed for ten years!'),
                 L('leo', 'And now?'),
                 L('amina', 'Now I practise every evening. I’ve practised every day for four weeks.'),
                 L('leo', 'I can tell! You’ve been practising a lot. How long have you known your teacher?'),
                 L('amina', 'Since March. She’s always believed in me.'),
                 L('leo', 'Well, don’t give up this time. Stick with it!'),
                 L('amina', 'I will. I’ve had this guitar for twelve years. It’s time!')])
    x.add('choice', at='AT-16', sl='S1', prompt='How long has Amina practised every day?',
          options=[opt('For four weeks', True, 'Yes. **I’ve practised every day for four weeks**: since the challenge started.'),
                   opt('Since she was sixteen', False, 'That’s when she **started playing**. Then she gave up for years.'),
                   opt('For ten years', False, 'That’s how long the guitar stayed **under her bed**!')],
          transcript_after=True)
    x.add('comparison', at='AT-11', sl='S1', title='for or since?',
          items=[T('I’ve practised for four weeks.', 'amina', label='for + a length of time'), T('I’ve known her since March.', 'amina', label='since + a starting point')],
          note='Both are about something that **started in the past and is still true now**. Ask about it with **How long have you…?**',
          check={'prompt': 'Tariq got his bike in 2020 and still has it. Listen to Leo’s question. How does Tariq start his answer?',
                 'stimulus': {'audio': A('leo', 'How long have you had your bike?')},
                 'options': [opt('Since 2020.', True, 'Yes. **2020** is a starting point, so **since**.'),
                             opt('For 2020.', False, '**For** needs a length of time, like **for six years**. 2020 is a starting point: **since 2020**.'),
                             opt('Since six years.', False, 'Six years is a length of time: **for six years**. Or use the start: **since 2020**.')]})
    x.add('notice', at='AT-11', sl='S1', title='Know, have, believe: no -ing',
          explanation='**Know**, **have** (= own), **own** and **believe** describe states, not actions. Don’t use **-ing** with them, even for a long time.',
          examples=[T('I’ve known Leo since the first week.', 'amina', highlight=['I’ve known']), T('I’ve owned this bike since 2020.', 'tariq', highlight=['I’ve owned']),
                    T('She’s always believed in me.', 'amina', highlight=['She’s always believed'])],
          check={'prompt': 'You’ve had your phone for two years. Listen to Leo’s question. What do you say?',
                 'stimulus': {'audio': A('leo', 'That phone looks old! How long have you had it?')},
                 'options': [opt('I’ve had it for two years.', True, 'Yes. **Have** (= own) is a state: **I’ve had it**, with no -ing.'),
                             opt('I’m having it for two years.', False, '**Have** (= own) doesn’t take -ing. For time up to now: **I’ve had it for two years.**'),
                             opt('I have it for two years.', False, '**I have it** is about now only. For time up to now: **I’ve had it for two years.**')]})
    x.add('notice', at='AT-11', title='Keep going, or stop?',
          explanation='**Give up**: stop trying. **Stick with** something: keep doing it, even when it’s hard.',
          examples=[T('Stick with it!', 'leo', highlight=['Stick with']), T('Don’t give up.', 'leo', highlight=['give up']),
                    T('I gave up for years.', 'amina', highlight=['gave up']), T('I’ve kept going.', 'amina', highlight=['kept going'])],
          check=None)
    x.add('reply_choice', at='AT-13', sl='S1', title='Leo is curious', context='Your facts: you met Maya at the sign-up evening, four weeks ago.',
          turn=turn('leo', 'You and Maya talk like old friends. How long have you known her?'), prompt='What do you say?',
          options=[opt('Only for four weeks!', True, 'Yes. Four weeks is a length of time, so **for**.',
                       ('leo', 'Only four weeks? Wow. It feels much longer!')),
                   opt('Since four weeks.', False, 'Four weeks is a length of time: **for four weeks**. Or use a starting point: **since the sign-up evening**.',
                       ('leo', 'Since…? Oh, you mean for four weeks.')),
                   opt('I know her four weeks.', False, 'For time up to now, say **I’ve known her for four weeks.**',
                       ('leo', 'Sorry, how long?'))])
    x.add('text_input', at='AT-10', sl='S2', title='Amina’s Show & Share profile',
          prompt='Write one sentence for Amina’s profile: she got her guitar twelve years ago, and she still has it.',
          stimulus=None, support={'kind': 'frame', 'text': 'She’s had…'}, secondary_text=None,
          feedback_success='**Has had** + **for** a length of time: she still has the guitar.', allow_retry=True,
          **answer(["<she's> had (it|her guitar|the guitar|this guitar) for (twelve|12) years.", "Amina has had (it|her guitar|the guitar) for (twelve|12) years."],
                   [("<she's> had (it|her guitar|the guitar) since (twelve|12) years.", 'Twelve years is a length: **She’s had her guitar for twelve years.**'),
                    ("She has (it|her guitar|the guitar) for (twelve|12) years.", 'Use **has had**: **She’s had her guitar for twelve years.**'),
                    ("<she's> having (it|her guitar|the guitar) for (twelve|12) years.", '**Have** (= own) doesn’t take -ing: **She’s had her guitar for twelve years.**')],
                   'One way: **She’s had her guitar for twelve years.**'))
    x.add('pronunciation', at='AT-26', sl='S1', title='How long have you known her?',
          instruction='Listen and repeat. Say the question as one smooth group.',
          model=T('How long have you known her?', 'leo'),
          focus={'kind': 'weak_forms', 'marked_text': 'How **long** have you **known** her?'},
          tip='Give **long** and **known** a little more weight. **Have you** is quick and soft, and **her** joins on to **known**.',
          record=True, feedback_clear='That’s the question.',
          **answer(['How long have you known her?'], [('How long do you know her?', 'Use **have you known**: **How long have you known her?**'),
                                                       ('How long have you know her?', 'Say **known**: **How long have you known her?**')],
                   'Try: **How long have you known her?**'))
    x.add('guided_exchange', at='AT-30', sl='S2', title='Amina asks you',
          situation='You’ve lived in this town for three years. You met Leo in week one. In week two you nearly gave up, but you kept baking.',
          goal='Answer with for or since, and say how you stuck with your challenge.',
          phrase_bank=['for three years', 'since week one', 'I nearly gave up, but…', 'I stuck with it.'],
          turns=[turn('amina', 'How long have you lived here?'),
                 learner('give a length of time', ["[<I've> lived here] for (three|3) years.", "<I've> lived (here|in this town) for (three|3) years."],
                         [("[<I've> lived here] since (three|3) years.", 'Three years is a length: **I’ve lived here for three years.**'),
                          ("I live here for (three|3) years.", 'For time up to now: **I’ve lived here for three years.**'),
                          ("I am living here (for|since) (three|3) years.", 'Say: **I’ve lived here for three years.**')],
                         'Give the length: **I’ve lived here for three years.**', phrases=['for… years']),
                 turn('amina', 'And how long have you known Leo?'),
                 learner('give a starting point', ["[<I've> known (him|Leo)] since (week one|the first week|the sign-up evening|the start of the challenge).", "[<I've> known (him|Leo)] for (four|4) weeks."],
                         [("[<I've> known (him|Leo)] since (four|4) weeks.", 'Four weeks is a length: **for four weeks**. Or: **since week one.**'),
                          ("I know (him|Leo) since week one.", 'Use **have known**: **I’ve known him since week one.**'),
                          ("I am knowing (him|Leo) since week one.", '**Know** doesn’t take -ing: **I’ve known him since week one.**')],
                         'Give the start: **I’ve known him since week one.**', phrases=['since week one', 'for four weeks']),
                 turn('amina', 'Have you ever wanted to give up?'),
                 learner('say you stuck with it', ["Yes[,] in week (two|2)[,] but I stuck with it.", "Yes[,] I nearly gave up[,] but I stuck with it.", "Yes[,] but I stuck with it.", "Yes[,] but I <didn't> give up.", "Yes[,] I nearly gave up in week (two|2)[,] but I kept (going|baking).", "Yes[,] in week (two|2).", "Yes[,] I nearly gave up."],
                         [("Yes[,] but I stick with it.", 'It’s a finished time (week two): **Yes, but I stuck with it.**'), ("Yes[,] but I <didn't> gave up.", 'After **didn’t**, say **give up**: **Yes, but I didn’t give up.**')],
                         'Tell her: **Yes, in week two, but I stuck with it.**', phrases=['I nearly gave up, but…', 'I stuck with it.']),
                 turn('amina', 'Me too. Let’s both keep going!')],
          feedback_success='You used for and since correctly, and told her how you kept going.', text_fallback=True, allow_retry=True)
    x.add('open_response', at='AT-35', sl='S3', cta='Finish lesson', title='Something you’ve had for a long time',
          prompt='Tell us about something that is still true: a thing you’ve had, a person you’ve known, a place you’ve lived, or a hobby you’ve stuck with. Say how long, and one memory of when it started.',
          situation=None, support={'kind': 'frame', 'text': 'I’ve had / known / lived… for… / since…\nI got it / met them / moved there…'}, allow_speech=True,
          look_for=[LOOK_DURATION, LOOK_STATE],
          watch_for=[TIP_SINCE_LENGTH, TIP_STATE_ING,
                     {'pattern': r"\bI\s+(know|live|own)\b(\s+\w+){0,3}\s+(for|since)\b|\bI\s+have\s+(a|an|this|my|the|it|these)\b(\s+\w+){0,3}\s+(for|since)\b",
                      'feedback': 'For time up to now, use **have** + the past participle: **I’ve known her for ten years.**, **I’ve lived here since 2019.**'}],
          checklist=['I said how long, with for or since.', 'I used have + known / had / lived (no -ing for know or have).', 'I added one memory in the past.'],
          model=T('I’ve known my best friend Sara since primary school. We met on the first day, when she gave me her pencil. I’ve had the pencil for twenty years!', 'amina'),
          feedback_done='Check how long, for or since, and one memory from the past.')
    completion = {'title': 'Keep going!', 'ability': 'You can say how long something has been true, with for and since, and use know, have and believe without -ing.',
                  'recap': ['How long have you…?', 'for four weeks · since March', 'I’ve known her / I’ve had it (no -ing)', 'stick with it · give up'],
                  'next_preview': 'Next: one week to go. Write your update for the group chat.', 'cta': 'Continue to Lesson 5'}
    return lesson_doc('B1-C04-L04', 4, 'How Long Have You Done It?', 'Say how long something has been true, and keep state verbs simple.',
                      'Describe an ongoing state or regular activity with How long have you…? and an accurate for/since phrase; keep state verbs (know, have, own, believe) in simple form',
                      14, ['S0', 'S3'],
                      ['How long have you + past participle…?', 'for + length of time / since + starting point', 'state verbs in present perfect simple: know, have (own), own, believe', 'stick with (it) / give up'],
                      ['You’ve been practising a lot. (heard once; present perfect continuous is not taught in this chapter)', 'keep going'],
                      ['A2-C18-L02: How long have you had it? / for / since (fixed health chunks)', 'B1-C04-L02: past simple for when it started', 'B1-C04-L03: present perfect results'],
                      completion, x.screens)


# ═══ L05 ═══════════════════════════════════════════════════════════════════════════════════════
def l05():
    x = Lesson('B1-C04-L05')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 5 · Week 5',
          title='Sharing a Progress Update',
          subtitle='One week to Show & Share. Read the group’s updates, then write your own.',
          image=lambda s: img(s, 'hero', 'A phone screen-style composition of a friendly group chat with small avatar circles for Maya, Tariq, Amina and Leo, abstract message bubbles without letters', ['maya', 'tariq', 'amina', 'leo']),
          features=['Read real-life updates', 'Plan: now → one moment → next', 'Write your own update'])
    x.add('situation', at='AT-01', eyebrow='Week 5 · The group chat', title='Maya’s message',
          context='Maya sends a message to the challenge group chat.',
          image=None,
          lines=[L('maya', 'One week to Show & Share! 🎉 Please post a quick update: what you’ve done so far, one moment from this week, and what’s next.')])
    x.add('dialogue', at='AT-21', title='Two updates arrive', instruction='Read or listen. What does each person still need to do?', listen_first=False,
          lines=[L('tariq', 'Week 5: I’ve run 4.5 km so far! On Tuesday I ran in the rain and didn’t stop once. I haven’t done the full 5K yet. Saturday is the day.',
                   ['so far', 'On Tuesday I ran', 'haven’t done', 'yet']),
                 L('amina', 'I’ve practised every day for five weeks. Yesterday I played my song for my sister, and she cried (good tears!). I haven’t learned the last part yet, so that’s my plan this week.',
                   ['for five weeks', 'Yesterday I played', 'haven’t learned', 'yet'])])
    x.add('choice', at='AT-21', sl='S1', prompt='What does Amina still need to do?',
          options=[opt('Learn the last part of her song', True, 'Yes. **I haven’t learned the last part yet.**'),
                   opt('Play the song for her sister', False, 'She did that **yesterday**. Her sister cried good tears.'),
                   opt('Practise every day', False, 'She’s done that **for five weeks**, and she’ll keep going.')],
          transcript_after=False)
    x.add('notice', at='AT-11', sl='S1', title='A good update has three parts',
          explanation='1. **Now**: what you’ve done so far (**I’ve…**). 2. **One moment**: something that happened, with a time (**On Tuesday I…**, **Yesterday I…**). 3. **Next**: what isn’t done yet, and your plan (**I haven’t… yet.**, **Next, I’m going to…**).',
          examples=[T('I’ve run 4.5 km so far!', 'tariq', highlight=['so far']), T('On Tuesday I ran in the rain.', 'tariq', highlight=['On Tuesday']),
                    T('I haven’t done the full 5K yet.', 'tariq', highlight=['yet'])],
          check=None)
    x.add('reorder', at='AT-24', sl='S2', prompt='Leo’s update is in the wrong order. Put it in the order of a good update: now → one moment → next.', mode='turns',
          items=['Next week I’m going to try a dessert.', 'I’ve cooked for friends three times so far.', 'On Friday I made pasta for six people. No disasters!'],
          correct_orders=[['I’ve cooked for friends three times so far.', 'On Friday I made pasta for six people. No disasters!', 'Next week I’m going to try a dessert.']],
          feedback_correct='Clear and easy to follow: so far → Friday → next week.',
          feedback_incorrect='Start with **now** (so far), then the **moment** (Friday), then **next**.')
    x.add('text_input', at='AT-10', sl='S2', title='One small fix', prompt='Leo’s first draft said: “I have made pasta on Friday.” Write it correctly.',
          stimulus=None, support=None, secondary_text=None, feedback_success='**On Friday** is a finished time, so the past: **I made**, with no **have**.', allow_retry=True,
          **answer(['I made pasta on Friday.', 'On Friday[,] I made pasta.', 'I made pasta for six people on Friday.', 'On Friday[,] I made pasta for six people.'],
                   [("<I've> made pasta on Friday.", 'With **on Friday**, use the past: **I made pasta on Friday.**'), ('I make pasta on Friday.', 'Friday is over, so: **I made pasta on Friday.**')],
                   'Use the past for Friday: **I made pasta on Friday.**'))
    x.add('text_input', at='AT-32', sl='S2', title='Start your update',
          prompt='Write part 1 of your update: your bread so far. Your facts: you’ve baked six loaves.',
          stimulus=None, support={'kind': 'frame', 'text': 'I’ve baked… so far.'}, secondary_text=None,
          feedback_success='**So far** + **I’ve baked**: the total up to now, and it can still grow.', allow_retry=True,
          **answer(["<I've> baked (six|6) loaves so far[!]", "So far[,] <I've> baked (six|6) loaves[!]", "<I've> baked (six|6) loaves of bread so far[!]", "<I've> made (six|6) loaves so far[!]"],
                   [('I baked (six|6) loaves so far[!]', 'With **so far**, use **I’ve**: **I’ve baked six loaves so far.**'), ("<I've> baked (six|6) loafs so far[!]", 'The plural is **loaves**: **I’ve baked six loaves so far.**')],
                   'Try: **I’ve baked six loaves so far.**'))
    x.add('open_response', at='AT-34', sl='S3', title='Post your update',
          prompt='Now write your whole update for the group chat. Use your bread challenge, or your own challenge. Three parts: **now → one moment → next**.',
          situation='Three or four sentences is perfect. Friendly, like a real message.',
          support={'kind': 'frame', 'text': 'I’ve… so far.\nOn… / Yesterday I…\nI haven’t… yet. Next, I’m going to…'}, allow_speech=False,
          look_for=[LOOK_SO_FAR, LOOK_FINISHED_TIME, LOOK_NOT_YET, LOOK_NEXT],
          watch_for=[TIP_FINISHED_TIME, TIP_DIDNT_YET, TIP_SINCE_LENGTH],
          checklist=['Now: I said what I’ve done so far.', 'One moment: I used the past with a time (yesterday, on Tuesday…).', 'Next: I said what isn’t done yet, or my plan.'],
          model=T('Week 5: I’ve baked six loaves so far! On Sunday I made my first soft loaf, and my neighbour asked for the recipe. I haven’t tried a sweet bread yet, so that’s next.', 'leo'),
          feedback_done='Before you post, check the three parts: now, one moment, next.')
    x.add('reply_choice', at='AT-13', sl='S1', cta='Finish lesson', title='Maya replies', context='Maya reads your update and replies straight away.',
          turn=turn('maya', 'Love this! When did you bake your first soft loaf?'), prompt='Reply to Maya.',
          options=[opt('On Sunday, and it was finally soft inside!', True, 'Yes. **On Sunday** is the finished time, and the story continues in the past.',
                       ('maya', 'Finally! Bring one on Saturday, please!')),
                   opt('I’ve baked it on Sunday.', False, '**On Sunday** is finished: **I baked it on Sunday.**',
                       ('maya', 'On Sunday? So you baked it on Sunday. Great!')),
                   opt('Since Sunday.', False, '**Since** is for something that is still continuing. The baking finished on Sunday: **On Sunday.**',
                       ('maya', 'Since Sunday? You’ve been baking for days?!'))])
    completion = {'title': 'Update posted!', 'ability': 'You can write a short progress update: what you’ve done so far, one moment in the past, and what’s next.',
                  'recap': ['Now: I’ve… so far.', 'One moment: On Tuesday I…', 'Next: I haven’t… yet.'],
                  'next_preview': 'Next: the night before Show & Share. Compare your progress with the group.', 'cta': 'Continue to Lesson 6'}
    return lesson_doc('B1-C04-L05', 5, 'Sharing a Progress Update', 'Read the group’s updates and write your own: now, one moment, next.',
                      'Read and write a short progress update connecting current results (present perfect), a dated moment (past simple) and the next step',
                      12, ['S0', 'S3'],
                      ['update structure: now (so far) → one moment (past + time) → next (not yet / going to)'],
                      ['good tears', 'No disasters!'],
                      ['B1-C04-L02: past simple for one finished occasion', 'B1-C04-L03: so far / just / already / not yet', 'B1-C04-L04: for + length of time', 'A2-C20-L01: I’m going to… (plans)'],
                      completion, x.screens)


# ═══ L06 ═══════════════════════════════════════════════════════════════════════════════════════
def l06():
    x = Lesson('B1-C04-L06')
    x.add('lesson_opening', cta='Start', eyebrow='Chapter 4 · Lesson 6 · Week 6',
          title='Comparing Our Progress',
          subtitle='The night before Show & Share. Catch up with the group, react to their news, and tell your six-week story.',
          image=lambda s: img(s, 'hero', 'The four friends around a café table at night, Tariq holding a race medal, Amina with a guitar case, Leo with a cake box', ['maya', 'leo', 'amina', 'tariq']),
          features=['React to good and bad news', 'Ask the right follow-up question', 'Tell your six-week story'])
    x.add('dialogue', at='AT-16', title='At the café', instruction='Listen first. Who has finished their challenge?', listen_first=True,
          lines=[L('maya', 'So, here we are. Tariq, have you done the 5K yet?'),
                 L('tariq', 'I did it! I ran five kilometres on Saturday!'),
                 L('amina', 'That’s amazing! How long did it take?'),
                 L('tariq', 'Thirty-four minutes. Slow, but I didn’t stop once.'),
                 L('maya', 'Well done! Amina, have you learned the last part of your song?'),
                 L('amina', 'Yes, I learned it on Wednesday. I’ve played it every night since then.'),
                 L('leo', 'I haven’t made my dessert yet. I’ve tried three times, and they’ve all been terrible.'),
                 L('maya', 'Oh no! Don’t give up, Leo. You’ve still got one day!')])
    x.add('choice', at='AT-16', sl='S1', prompt='Who has finished their challenge?',
          options=[opt('Tariq', True, 'Yes. **I did it! I ran five kilometres on Saturday!**'),
                   opt('Leo', False, 'Not yet. Leo **hasn’t made his dessert yet**.'),
                   opt('Nobody', False, 'Listen again to Tariq. He has some big news.')],
          transcript_after=True)
    x.add('notice', at='AT-11', title='React like a friend',
          explanation='React first, then ask for more. To agree, say **Me too** after a positive sentence and **Me neither** after a negative one.',
          examples=[T('That’s amazing! How long did it take?', 'amina', highlight=['That’s amazing!']), T('Oh no! What happened?', 'maya', highlight=['Oh no!']),
                    T('Me too! I’ve finished mine.', 'leo', highlight=['Me too']), T('Me neither! I haven’t made mine yet.', 'leo', highlight=['Me neither'])],
          check=None)
    x.add('reply_choice', at='AT-13', sl='S1', title='Leo’s dessert', context='You haven’t baked your sweet bread yet either.',
          turn=turn('leo', 'I haven’t made my dessert yet.'), prompt='Reply to Leo.',
          options=[opt('Me neither! I haven’t baked my sweet bread yet.', True, 'Right. After a negative, **Me neither**.',
                       ('leo', 'Ha! Let’s both do it tonight, then.')),
                   opt('Me too! I haven’t baked my sweet bread yet.', False, 'After a negative sentence, say **Me neither**.',
                       ('leo', 'You too? Oh, you mean you haven’t either.')),
                   opt('Well done!', False, '**Well done** is for good news. Leo’s dessert isn’t ready yet.',
                       ('leo', 'Er… I said I haven’t made it.'))])
    x.add('notice', at='AT-11', sl='S1', title='Conversations change time',
          explanation='Follow the question. **Up to now**: I’ve… · **One finished time**: I did… · **Still true**: for / since · **Next**: I’m going to…',
          examples=[T('Have you done the 5K yet?', 'maya', highlight=['Have you done']), T('I ran five kilometres on Saturday.', 'tariq', highlight=['ran', 'on Saturday']),
                    T('I’ve played it every night since then.', 'amina', highlight=['since then'])],
          check={'prompt': 'Listen to Amina. You want to know about that time. What do you ask?',
                 'stimulus': {'audio': A('amina', 'I’ve played my song for my family.')},
                 'options': [opt('When did you play it for them?', True, 'Yes. You’re asking about one occasion, so **did**.'),
                             opt('When have you played it for them?', False, '**When** asks about a finished time: **When did you play it for them?**'),
                             opt('How long have you played it for them?', False, 'She played it once, for her family. Ask about that time: **When did you play it?**')]})
    x.add('reply_choice', at='AT-13', sl='S1', title='Amina’s news', context='Amina gets a message and smiles.',
          turn=turn('amina', 'My teacher heard me play the whole song this afternoon!'), prompt='Celebrate, and ask about that moment.',
          options=[opt('That’s amazing! What did she say?', True, 'Great. It happened this afternoon, a finished moment, so **What did she say?**',
                       ('amina', 'She said, “You’re ready.” I nearly cried!')),
                   opt('That’s amazing! What has she said?', False, 'The moment is finished (this afternoon). Ask with **did**: **What did she say?**',
                       ('amina', 'Has she…? Oh, you mean what did she say? She said I’m ready!')),
                   opt('Don’t give up!', False, 'This is good news! Celebrate: **That’s amazing!**',
                       ('amina', 'Give up? It went really well!'))])
    x.add('guided_exchange', at='AT-30', sl='S3', title='Maya asks about your six weeks',
          situation='Six weeks ago, you couldn’t bake bread. You’ve baked eight loaves so far. Your best loaf was last Sunday. You nearly gave up in week two. Tomorrow you’re bringing bread to Show & Share.',
          goal='Tell Maya your story. Change the time when the question changes.',
          phrase_bank=['so far', 'last Sunday', 'I nearly gave up…', 'Tomorrow I’m going to…'],
          turns=[turn('maya', 'So, how many loaves have you baked?'),
                 learner('give the total so far', ["<I've> baked (eight|8) [loaves] [so far].", "(Eight|8) [loaves] so far.", "So far[,] <I've> baked (eight|8) [loaves]."],
                         [("I baked (eight|8) loaves so far.", 'With **so far**, use **I’ve**: **I’ve baked eight loaves so far.**'), ("<I've> baked (eight|8) loafs[ so far].", 'The plural is **loaves**: **I’ve baked eight loaves so far.**')],
                         'Give the total: **I’ve baked eight loaves so far.**', phrases=['I’ve baked… so far.']),
                 turn('maya', 'Eight! Which one was the best?'),
                 learner('describe one moment', ["The (one|loaf) from last Sunday.", "(My best loaf|The best one) was [the one] from last Sunday.", "I baked (my|the) best (one|loaf) last Sunday.", "Last Sunday.", "[It was] the one (from|I baked) last Sunday."],
                         [("<I've> baked (my|the) best (one|loaf) last Sunday.", 'Last Sunday is finished: **I baked my best loaf last Sunday.**'), ("The (one|loaf) (from|on) since Sunday.", 'Just say the day: **The one from last Sunday.**')],
                         'Name the moment: **I baked my best loaf last Sunday.**', phrases=['The one from last…', 'I baked it last…']),
                 turn('maya', 'Have you ever wanted to give up?'),
                 learner('say you kept going', ["Yes[,] in week (two|2)[,] but I stuck with it.", "Yes[,] I nearly gave up in week (two|2)[.]", "Yes[,] I nearly gave up[,] but I <didn't>.", "Yes[,] but I kept going.", "Yes[,] but I stuck with it.", "Yes[,] but I <didn't> give up."],
                         [("Yes[,] in week (two|2)[,] but I stick with it.", 'Week two is finished: **Yes, in week two, but I stuck with it.**')],
                         'Tell her: **Yes, in week two, but I stuck with it.**', phrases=['I nearly gave up in…', 'I stuck with it.']),
                 turn('maya', 'I’m glad you didn’t. And what’s the plan for tomorrow?'),
                 learner('say the next step', ["I'm going to bring (some )?bread[ to Show and Share| to Show & Share| tomorrow].", "I'm bringing (some )?bread[ tomorrow].", "Tomorrow I'm going to bring (some )?bread."],
                         [("I bring (some )?bread tomorrow.", 'For a plan, say **I’m going to bring some bread.**'), ("I will bring (some )?bread[ tomorrow].", 'Good. For a plan you’ve already made, try **I’m going to bring some bread.**')],
                         'Your plan: **I’m going to bring some bread.**', phrases=['I’m going to…']),
                 turn('maya', 'Perfect. I can’t wait!')],
          feedback_success='You moved between now, one moment and next, just like a real conversation.', text_fallback=True, allow_retry=True)
    x.add('open_response', at='AT-31', sl='S4', cta='Finish lesson', title='Your six weeks in one minute',
          prompt='Tomorrow is Show & Share. Practise telling a friend about your six weeks: what you’ve done so far, one moment you remember, how long you’ve kept going, and what’s next.',
          situation='Say it out loud if you can. You can use your bread story or your own challenge.',
          support={'kind': 'keywords', 'text': 'so far · already · last… / on… · for / since · not yet · going to'}, allow_speech=True,
          look_for=[LOOK_EXPERIENCE, LOOK_FINISHED_TIME, LOOK_DURATION, LOOK_NEXT],
          watch_for=[TIP_FINISHED_TIME, TIP_SINCE_LENGTH, TIP_DIDNT_YET, TIP_STATE_ING],
          checklist=['I said what I’ve done so far.', 'I told one moment in the past, with a time.', 'I said how long, with for or since.', 'I said what’s next.'],
          model=T('Six weeks ago, I was scared of the stage. I’ve practised every day for six weeks, and I’ve learned the whole song. On Wednesday I played it for my teacher, and she smiled the whole time. I haven’t played for a big group yet. Tomorrow is the day!', 'amina'),
          feedback_done='Try telling it again without reading. Use the self-check to see what to add.')
    completion = {'title': 'Ready for Show & Share!', 'ability': 'You can compare progress in a conversation, react to news and change time when the question changes.',
                  'recap': ['That’s amazing! · Oh no! · Don’t give up!', 'Me too. / Me neither.', 'Have you… yet? → I did it on…', 'How long did it take? / How long have you…?'],
                  'next_preview': 'Next: Show & Share. A reporter wants to hear your story.', 'cta': 'Continue to the checkpoint'}
    return lesson_doc('B1-C04-L06', 6, 'Comparing Our Progress', 'Catch up with friends, react to their news and tell your six-week story.',
                      'Discuss progress in a conversation, reacting to news and changing time reference when follow-up questions require it',
                      14, ['S0', 'S4'],
                      ['reactions: That’s amazing! / Well done! / Oh no! / Don’t give up!', 'Me too. / Me neither.', 'How long did it take? vs How long have you…?'],
                      ['You’ve still got one day.'],
                      ['B1-C04-L01–L05: experience, one occasion, already/just/yet, for/since, update structure', 'A2-C20-L01: I’m going to…'],
                      completion, x.screens)


# ═══ L07 · checkpoint ═══════════════════════════════════════════════════════════════════════════
def l07():
    x = Lesson('B1-C04-L07')
    x.add('checkpoint_intro', cta='Start checkpoint', title='Show & Share evening', subtitle='Chapter 4 checkpoint',
          body='The hall is full. A reporter from the local newsletter is talking to everyone. Answer a few quick questions, then tell her your story.',
          image=lambda s: img(s, 'hall', 'A busy community hall at night with string lights, a small stage with a guitar, a table of bread and desserts, Nora holding a notebook and a small recorder', ['nora']))
    x.add('choice', at='AT-16', sl='S0', scored=True, critical=True, prompt='Listen to Amina talking to the reporter. What did Amina do for the first time tonight?',
          stimulus={'audio': A('amina', 'I’ve played the guitar since I was sixteen, but I only started practising every day six weeks ago. Tonight I played on a stage for the first time. My hands were shaking, but everyone sang along.')},
          options=[opt('She played on a stage.', True, 'Yes. **Tonight I played on a stage for the first time.**'),
                   opt('She started playing the guitar.', False, 'She’s played **since she was sixteen**. Tonight was her first time **on a stage**.'),
                   opt('She practised every day.', False, 'She started that **six weeks ago**. Tonight was her first time **on a stage**.')],
          transcript_after=True, max_replays=2)
    x.add('choice', at='AT-13', sl='S0', scored=True, prompt='A visitor says: “I’ve never tried homemade bread.” Which reply fits best?',
          stimulus=None,
          options=[opt('Really? Try some. I baked it this afternoon.', True, 'Natural: **this afternoon** is finished, so **baked**.'),
                   opt('Really? Try some. I’ve baked it yesterday.', False, '**Yesterday** is a finished time: **I baked it yesterday.**'),
                   opt('Me too. I’ve never baked it.', False, 'After a negative (**never**), say **Me neither**. And you have baked it!')])
    x.add('choice', at='AT-12', sl='S0', scored=True, prompt='Tariq got his running shoes in week three. They still look new. What does he tell the reporter?',
          stimulus=None,
          options=[opt('I’ve had these shoes for three weeks.', True, 'Yes. **Have** (= own) + **for** a length of time.'),
                   opt('I’ve had these shoes since three weeks.', False, 'Three weeks is a length of time, so **for three weeks**.'),
                   opt('I’m having these shoes for three weeks.', False, '**Have** (= own) doesn’t take -ing: **I’ve had these shoes for three weeks.**')])
    x.add('text_input', at='AT-10', sl='S0', scored=True, title='The reporter’s notes',
          prompt='The reporter wrote: “Tariq has run five kilometres last Saturday.” Write the sentence correctly.',
          stimulus=None, support=None, secondary_text=None, feedback_success='Correct. **Tariq ran five kilometres last Saturday.**', allow_retry=False,
          **answer(['Tariq ran (five|5) (kilometres|km) last Saturday.', 'Last Saturday[,] Tariq ran (five|5) (kilometres|km).', '(He|Tariq) ran (five|5) (kilometres|km) last Saturday.'],
                   [('Tariq has ran (five|5) (kilometres|km) last Saturday.', 'With **last Saturday**, use the past without has: **Tariq ran five kilometres last Saturday.**'),
                    ('Tariq run (five|5) (kilometres|km) last Saturday.', 'The past of run is **ran**: **Tariq ran five kilometres last Saturday.**')],
                   'A finished time takes the past: **Tariq ran five kilometres last Saturday.**'))
    x.add('ai_setup', sl='S5', cta='Start conversation', title='Talk to the reporter', scenario_id='B1-C04-AI-01', useful_language=[])
    x.add('ai_conversation', sl='S5', scored=True, cta='Continue', scenario_id='B1-C04-AI-01')
    scenario = {
        'id': 'B1-C04-AI-01', 'mode': 'checkpoint', 'band': 'B1-Early', 'title': 'Northgate News interview',
        'situation': 'Nora writes for the town newsletter. She is interviewing people at Show & Share. Your facts: you’ve baked ten loaves in six weeks. This afternoon you baked bread for everyone here. You’ve known Maya for six weeks. You haven’t tried sourdough yet. Next month you’re going to take a baking class.',
        'learner_role': 'You took part in the Six-Week Challenge. Answer Nora’s questions using your facts.',
        'goal': 'Give a progress report and answer follow-up questions that change the time: total so far, one finished moment, how long, not yet, next step.',
        'characters': [{'id': 'nora', 'role': 'A friendly local reporter with a notebook. She asks short follow-up questions.'}],
        'support_level': 'S5',
        'allowed_language': ['I’ve baked ten loaves.', 'I baked it this afternoon.', 'I’ve known her for six weeks.', 'I haven’t tried sourdough yet.', 'I’m going to take a baking class.'],
        'forbidden_topics': ['recipes in detail', 'prices', 'personal contact details'],
        'turns': [
            turn('nora', 'Hi! I’m Nora, from Northgate News. So, what was your challenge?'),
            learner('name the challenge', ['[My challenge was] (baking bread|to bake bread|bread).', 'I (baked|learned to bake) bread.', '<I\'ve> (baked|been baking) bread.', 'I wanted to learn to bake bread.'],
                    [('My challenge is bake bread.', 'Say: **My challenge was baking bread.**')], 'Tell her: **My challenge was baking bread.**', required=False),
            turn('nora', 'Lovely. And how many loaves have you baked?'),
            learner('give the total', ["<I've> baked (ten|10) [loaves][ in six weeks| so far].", "(Ten|10) [loaves][ so far| in six weeks].", "So far[,] <I've> baked (ten|10) [loaves]."],
                    [("I baked (ten|10) loaves so far.", 'With **so far**, use **I’ve**: **I’ve baked ten loaves.**'), ("<I've> baked (ten|10) loafs.", 'The plural is **loaves**: **I’ve baked ten loaves.**')],
                    'Give the total: **I’ve baked ten loaves.**'),
            turn('nora', 'Ten! Is this bread on the table yours? When did you bake it?'),
            learner('give a finished time', ['[Yes] I baked it this afternoon.', '[Yes] this afternoon.', '[Yes] I baked (it|them|the bread) this afternoon[ for everyone].'],
                    [("[Yes] <I've> baked it this afternoon.", 'This afternoon is finished: **I baked it this afternoon.**'), ('[Yes] I bake it this afternoon.', 'It’s done: **I baked it this afternoon.**')],
                    'Say when: **I baked it this afternoon.**'),
            turn('nora', 'It smells wonderful. How long have you known Maya?'),
            learner('give a duration', ["[<I've> known her] for (six|6) weeks.", "[<I've> known her] since the (start|beginning) of the challenge.", "[<I've> known her] since (the sign-up evening|week one)."],
                    [("[<I've> known her] since (six|6) weeks.", 'Six weeks is a length: **I’ve known her for six weeks.**'), ('I know her (for|since) (six|6) weeks.', 'Use **have known**: **I’ve known her for six weeks.**'),
                     ("I am knowing her (for|since) (six|6) weeks.", '**Know** doesn’t take -ing: **I’ve known her for six weeks.**')],
                    'Say how long: **I’ve known her for six weeks.**'),
            turn('nora', 'And have you tried sourdough yet?'),
            learner('say not yet', ["No[,] not yet.", "No[,] I <haven't> (tried it|tried sourdough)[ yet].", "Not yet.", "I <haven't> tried (it|sourdough) yet."],
                    [("No[,] I <didn't> try (it|sourdough) yet.", 'With **yet**, use **haven’t**: **No, I haven’t tried it yet.**'), ('No[,] I <haven\'t> try (it|sourdough) yet.', 'After **haven’t**, say **tried**: **I haven’t tried it yet.**')],
                    'Not yet: **No, I haven’t tried it yet.**'),
            turn('nora', 'So what’s next for you?'),
            learner('say the next step', ["I'm going to take a baking class[ next month].", "Next month[,] I'm going to take a baking class.", "I'm taking a baking class next month."],
                    [('I take a baking class next month.', 'For a plan: **I’m going to take a baking class next month.**'), ("I will take a baking class[ next month].", 'For a plan you’ve already made: **I’m going to take a baking class.**')],
                    'Your plan: **I’m going to take a baking class next month.**'),
            turn('nora', 'Wonderful. Thanks! Look out for your story in Northgate News.'),
        ],
        'off_script': [{'when': 'learner gives a different true-sounding answer with the right time form', 'response': 'accept it and continue'},
                       {'when': 'learner is silent or off topic', 'response': 'follow support ladder D10'}],
        'success_criteria': ['gives a total with the present perfect', 'switches to the past for a finished time', 'uses for/since and have known correctly', 'says not yet with haven’t', 'states a plan'],
        'not_required': ['describing the recipe', 'giving opinions about other participants'],
        'can_do_rubric': {'0': 'one or more required turns never matched', '1': 'all required turns matched only after a frame or model',
                          '2': 'all required turns matched; highest support used was a hint', '3': 'all required turns matched with no support beyond replay'},
        'feedback_examples': {'strength': ['You gave your total, told one finished moment, said how long and what’s next. That’s a full progress story.'],
                              'improvement': [{'when': 'finished-time turn needed support', 'text': 'With a finished time, use the past: **I baked it this afternoon.**'},
                                              {'when': 'duration turn needed support', 'text': 'For a length of time: **I’ve known her for six weeks.**'},
                                              {'when': 'not-yet turn needed support', 'text': 'With yet, use haven’t: **I haven’t tried it yet.**'}]},
    }
    ids = [s['id'] for s in x.screens]
    doc = lesson_doc('B1-C04-L07', 7, 'Show & Share: Chapter 4 Checkpoint', 'Show you can tell a progress story and answer questions that change the time.',
                     'Explain progress on a new occasion, distinguishing a total so far, a finished moment, a duration and what is not done yet',
                     10, ['S0', 'S5'], [], [],
                     ['B1-C04-L01: experience and participles', 'B1-C04-L02: finished occasion in the past', 'B1-C04-L03: so far / yet', 'B1-C04-L04: for / since, state verbs', 'B1-C04-L06: reactions and time changes'],
                     {'title': 'Checkpoint complete', 'ability': 'You can tell a progress story and answer follow-up questions about time.',
                      'recap': ['Total so far: I’ve baked ten loaves.', 'One moment: I baked it this afternoon.', 'How long: I’ve known her for six weeks.', 'Not yet: I haven’t tried it yet.'],
                      'next_preview': 'Next chapter: Handling a Travel Problem', 'cta': 'Continue'},
                     x.screens, kind='checkpoint', ai_scenarios=[scenario])
    doc['scoring'] = {'components': [{'id': 'retrieval', 'screens': [ids[2], ids[3]], 'weight': 10},
                                     {'id': 'listening', 'screens': [ids[1]], 'weight': 20},
                                     {'id': 'language_control', 'screens': [ids[4]], 'weight': 20},
                                     {'id': 'can_do', 'scenario_id': 'B1-C04-AI-01', 'weight': 50}],
                      'pass': {'can_do_min': 2, 'other_items_min_percent': 70, 'critical_screens': [ids[1]]}}
    doc['results'] = {'mastered': {'title': 'Excellent!', 'body': 'You told your progress story clearly, and changed the time every time the question changed.'},
                      'passed': {'title': 'You can talk about your progress', 'body': None,
                                 'can_do_list': ['Ask and answer about life experience', 'Tell the story of one occasion in the past', 'Say what you’ve already done and haven’t done yet', 'Say how long, with for and since', 'Give a progress update and say what’s next'],
                                 'cta': 'Continue', 'secondary_cta': 'Review Chapter 4'},
                      'not_yet': {'title': 'Almost there', 'body': 'One part needs a little more practice.',
                                  'retry_targets': [
                                      {'when': 'finished-time turn needed support', 'trigger': {'learner_move': 'give a finished time'}, 'focus_card': 'I baked it this afternoon.', 'retry': 'part', 'cta': 'Try that part again'},
                                      {'when': 'duration turn needed support', 'trigger': {'learner_move': 'give a duration'}, 'focus_card': 'I’ve known her for six weeks.', 'retry': 'part', 'cta': 'Try that part again'},
                                      {'when': 'not-yet turn needed support', 'trigger': {'learner_move': 'say not yet'}, 'focus_card': 'I haven’t tried it yet.', 'retry': 'part', 'cta': 'Try that part again'},
                                      {'when': 'total turn needed support', 'trigger': {'learner_move': 'give the total'}, 'focus_card': 'I’ve baked ten loaves.', 'retry': 'part', 'cta': 'Try that part again'},
                                      {'when': 'critical listening item wrong', 'trigger': {'critical_screen': ids[1]}, 'focus_card': None, 'retry': 'micro', 'cta': 'Listen again'}],
                                  'secondary_cta': 'Review Chapter 4'}}
    return doc


CHAPTER = {
    'schema_version': 'lc-chapter/0.2', 'id': 'B1-C04', 'level': 'B1', 'position': 4,
    'title': 'The Six-Week Challenge',
    'can_do': 'Describe experiences, recent progress and things still unfinished, distinguishing lifetime experience from a finished event.',
    'learner_goal': 'Tell people what you’ve done in your life, how a challenge is going, how long you’ve kept at it and what’s next.',
    'lessons': [f'B1-C04-L{i:02}' for i in range(1, 8)],
    'characters': [
        {'id': 'maya', 'name': 'Maya', 'visual_brief': 'Late twenties, organiser of the community centre’s Six-Week Challenge; curly dark hair tied up, a lanyard and clipboard, warm and quick to laugh.', 'voice_brief': 'Clear, warm British English; encouraging.', 'reference_image': None},
        {'id': 'leo', 'name': 'Leo', 'visual_brief': 'Early twenties, a little chaotic and very likeable; messy hair, apron with a sauce stain; learning to cook for others.', 'voice_brief': 'Friendly British English; animated when telling stories.', 'reference_image': None},
        {'id': 'amina', 'name': 'Amina', 'visual_brief': 'Around thirty, calm and thoughtful; headscarf in soft colours, carries an old acoustic guitar in a worn case.', 'voice_brief': 'Gentle, clear voice.', 'reference_image': None},
        {'id': 'tariq', 'name': 'Tariq', 'visual_brief': 'Mid thirties, cheerful office worker training for his first 5K; very bright orange running shoes.', 'voice_brief': 'Relaxed, upbeat voice.', 'reference_image': None},
        {'id': 'nora', 'name': 'Nora', 'visual_brief': 'Forties, local newsletter reporter with glasses, a notebook and a small recorder; curious and kind.', 'voice_brief': 'Bright, clear voice; short questions.', 'reference_image': None},
        {'id': 'alex', 'name': 'Alex', 'visual_brief': 'Earlier B1 character kept in the cast for continuity; not used in this chapter’s R4 lessons.', 'voice_brief': 'Clear, natural adult voice.', 'reference_image': None},
    ],
    'completion': {'title': 'Chapter 4 complete', 'ability': 'You can describe experiences, progress so far and things still unfinished, and tell a finished event apart from life experience.',
                   'checklist': ['Ask and answer about life experience (Have you ever…?)', 'Tell the story of one occasion in the past', 'Say what you’ve already done, just done and not done yet',
                                 'Say how long something has been true, with for and since', 'Write a short progress update', 'Change time in a conversation when the question changes'],
                   'next_preview': 'Handling a Travel Problem', 'cta': 'Continue', 'secondary_cta': 'Review Chapter 4'},
}

FILES = ['b1_ch4_lesson_01.json', 'b1_ch4_lesson_02.json', 'b1_ch4_lesson_03.json', 'b1_ch4_lesson_04.json',
         'b1_ch4_lesson_05.json', 'b1_ch4_lesson_06.json', 'b1_ch4_lesson_07.json']


def main():
    lessons = [l01(), l02(), l03(), l04(), l05(), l06(), l07()]
    write = lambda name, doc: (DATA / name).write_text(json.dumps(doc, ensure_ascii=False, indent=1) + '\n')
    write('b1_ch4_chapter.json', CHAPTER)
    for name, lesson in zip(FILES, lessons):
        write(name, lesson)
    print('wrote', len(lessons), 'lessons,', sum(len(l['screens']) for l in lessons), 'screens')


if __name__ == '__main__':
    main()
