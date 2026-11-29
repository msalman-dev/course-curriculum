"""Temporary schematic illustrations for LX Design Audit v1, Batch A (28 Nov 2026).

ASSET_BRIEFS.csv supplies three day-scene SVGs and lists four more assets as "brief only; use
existing visual or UI illustration". These four are drawn here in the same schematic style as the
supplied ones (generic figures, no text in the image). They are placeholders for final artwork:
replacing one means replacing the file in demo/assets/images/ (lesson JSON keeps the image id).

Run: python3 -I 00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/draw_temporary_svgs.py
"""
import os
import sys

OUT = os.path.join(os.path.dirname(__file__), '..', '..', '..', 'demo', 'assets', 'images', 'lx-v1')

SKIN = ['#d6a17d', '#b97c58', '#e3b48f', '#8f5d43']
HAIR = ['#413b40', '#37363b', '#6b4a2f', '#2b2a30']


def figure(cx, body, skin, hair, arm='down', facing='right'):
    """One standing figure centred on cx (head at y=249, feet at y=380), as in the supplied SVGs."""
    d = cx - 206  # the supplied left figure is centred on x=206
    s = 1 if facing == 'right' else -1
    # Arms are drawn from the shoulder on the side the figure faces.
    sx, sy = cx + 18 * s, 292
    arms = {
        'down': f'M{sx} {sy} L{sx + 8 * s} 330',
        'wave': f'M{sx} {sy} L{sx + 30 * s} 277 L{sx + 38 * s} 253',
        'point': f'M{sx} {sy} L{sx + 34 * s} 288 L{sx + 62 * s} 284',
        'shoulder': f'M{sx} {sy} Q{sx + 26 * s} 268 {sx + 46 * s} 282',
    }
    return (
        f'<g><circle cx="{cx}" cy="249" r="23" fill="{skin}"/>'
        f'<path d="M{184 + d} 243 Q{185 + d} 214 {207 + d} 221 Q{232 + d} 219 {230 + d} 245Z" fill="{hair}"/>'
        f'<path d="M{175 + d} 342 L{180 + d} 289 Q{206 + d} 270 {231 + d} 289 L{241 + d} 342Z" fill="{body}"/>'
        f'<path d="{arms[arm]}" stroke="{skin}" stroke-width="12" fill="none" stroke-linecap="round"/>'
        f'<path d="M{190 + d} 341 L{186 + d} 380 M{221 + d} 341 L{225 + d} 380" stroke="#3a4051" stroke-width="12" stroke-linecap="round"/></g>'
    )


def room(width, height, wall, floor, window_light, sun=None):
    """Inside the community centre: wall, floor and one window (light shows the time of day)."""
    parts = [
        f'<rect width="{width}" height="{height}" fill="{wall}"/>',
        f'<rect y="{height - 92}" width="{width}" height="92" fill="{floor}"/>',
        f'<rect x="{width - 190}" y="70" width="120" height="110" rx="6" fill="{window_light}" stroke="#596171" stroke-width="6"/>',
        f'<path d="M{width - 130} 70 V180 M{width - 190} 125 H{width - 70}" stroke="#596171" stroke-width="4"/>',
    ]
    if sun:
        parts.insert(3, f'<circle cx="{width - 160}" cy="100" r="16" fill="{sun}"/>')
    return ''.join(parts)


def svg(width, height, label, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="{label}">'
        f'{body}</svg>\n'
    )


MAYA, LEO, ALEX, MIA = '#725eb1', '#327b78', '#b8613f', '#3f6fb8'

drawings = {
    # A1-C01-L03-S02 (and S19): Maya beside Leo, gesturing towards him, while Alex faces them.
    'l03-introduction.svg': svg(600, 400, 'Community centre: one person introduces a friend to another person',
        room(600, 400, '#efe3cf', '#c9b79c', '#cfe9f2')
        + figure(140, MAYA, SKIN[0], HAIR[0], arm='point')
        + figure(285, LEO, SKIN[1], HAIR[1], arm='down')
        + figure(470, ALEX, SKIN[2], HAIR[2], arm='wave', facing='left')),
    # A1-C01-L03-S04: two friends side by side, one arm round the other's shoulders.
    'l03-friends.svg': svg(400, 400, 'Two friends standing together',
        room(400, 400, '#f1e6d6', '#c9b79c', '#cfe9f2')
        + figure(150, MAYA, SKIN[0], HAIR[0], arm='shoulder')
        + figure(250, LEO, SKIN[1], HAIR[1], arm='down', facing='left')),
    # Owner review 29 Nov: no heart (it could suggest a romantic relationship).
    # A1-C01-L03-S19 (compact, square): Maya gestures towards her friend Leo; the two of them only.
    'l03-introduce-compact.svg': svg(400, 400, 'One person introduces a friend',
        room(400, 400, '#efe3cf', '#c9b79c', '#cfe9f2')
        + figure(130, MAYA, SKIN[0], HAIR[0], arm='point')
        + figure(275, LEO, SKIN[1], HAIR[1], arm='down', facing='left')),
    # A1-C01-L07-S02: at the doorway, one person leaves and waves; the other waves back.
    'l07-leaving.svg': svg(600, 400, 'Community centre doorway: one person leaves, both wave',
        room(600, 400, '#f1e2c9', '#c9b79c', '#f5d9a8', sun='#f0a858')
        + '<rect x="300" y="190" width="100" height="118" rx="4" fill="#5b6f80"/><rect x="310" y="200" width="80" height="108" fill="#fdf3dc"/>'
        + figure(200, MAYA, SKIN[0], HAIR[0], arm='wave')
        + figure(470, ALEX, SKIN[2], HAIR[2], arm='wave', facing='left')),
    # A1-C01-L05-S10: two people meet face to face in the hall on a bright morning.
    'l05-meeting.svg': svg(600, 400, 'Community centre hall, morning: two people meet',
        room(600, 400, '#f6e4c2', '#c9b79c', '#fff1c9', sun='#f5c45b')
        + figure(206, ALEX, SKIN[2], HAIR[2], arm='wave')
        + figure(388, MIA, SKIN[3], HAIR[3], arm='down', facing='left')),
    # A1-C01-L06-S02: the name-badge table; the badges are blank (the player shows the name).
    'l06-badge-table.svg': svg(600, 400, 'Community centre: a table with blank name badges and two people',
        room(600, 400, '#eee6da', '#c9b79c', '#cfe9f2')
        + figure(150, ALEX, SKIN[2], HAIR[2], arm='wave')
        + figure(450, MIA, SKIN[3], HAIR[3], arm='down', facing='left')
        + '<rect x="440" y="300" width="22" height="15" rx="2" fill="#ffffff" stroke="#8a90a8" stroke-width="2"/>'
        + '<rect x="235" y="300" width="130" height="16" rx="3" fill="#a77b52"/>'
        + '<path d="M245 316 V380 M355 316 V380" stroke="#7d5a3a" stroke-width="8"/>'
        + ''.join(f'<rect x="{x}" y="288" width="26" height="14" rx="2" fill="#ffffff" stroke="#8a90a8" stroke-width="2"/>' for x in (250, 287, 324))),
}

os.makedirs(OUT, exist_ok=True)
for name, content in drawings.items():
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(content)
    print('wrote', os.path.normpath(os.path.join(OUT, name)), file=sys.stderr)
