import DOMPurify from 'dompurify';

/**
 * Admin-authored rich text arrives from two very different places: the
 * contentEditable editor in the admin dashboard (`document.execCommand`, which
 * emits `<div>` soup) and copy-paste out of chat assistants (which wrap whole
 * blocks of prose inside a heading tag and hang editor-specific attributes off
 * everything). Rendered raw, both look broken — paste-wrapped paragraphs come
 * out as page-wide bold headings.
 *
 * This module turns either of them into the small, predictable subset of HTML
 * the `.rich-doc` stylesheet can lay out as one continuous document.
 */

/** Sanitize admin-authored rich HTML, allowing media + YouTube embeds. */
export const sanitizeRich = (html: string): string =>
  DOMPurify.sanitize(html || '', {
    ADD_TAGS: ['iframe'],
    ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'target', 'controls', 'poster'],
  });

const HEADINGS = 'h1,h2,h3,h4,h5,h6';

// A heading holding any of these isn't a heading — it's a container the author's
// editor left behind, and its children belong at the document level.
const NOT_INSIDE_A_HEADING = new Set([
  'P',
  'DIV',
  'UL',
  'OL',
  'LI',
  'BLOCKQUOTE',
  'HR',
  'TABLE',
  'PRE',
  'FIGURE',
  'SECTION',
  'ARTICLE',
  'IMG',
  'VIDEO',
  'AUDIO',
  'IFRAME',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
]);

// Everything else — editor bookkeeping (`data-*`, `class`), and inline `style`
// that fights the stylesheet — is dropped.
const KEEP_ATTRS: Record<string, Set<string>> = {
  '*': new Set(['dir', 'lang']),
  A: new Set(['href', 'target', 'rel', 'title']),
  IMG: new Set(['src', 'alt', 'title', 'width', 'height']),
  VIDEO: new Set(['src', 'controls', 'poster']),
  AUDIO: new Set(['src', 'controls']),
  SOURCE: new Set(['src', 'type']),
  IFRAME: new Set(['src', 'allow', 'allowfullscreen', 'frameborder', 'title']),
  TD: new Set(['colspan', 'rowspan']),
  TH: new Set(['colspan', 'rowspan', 'scope']),
};

const unwrap = (el: Element): void => {
  const parent = el.parentNode;
  if (!parent) return;
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
};

const isBlank = (el: Element): boolean =>
  !el.textContent?.trim() && !el.querySelector('img,video,audio,iframe,hr,table');

/**
 * Collapse an editor's markup into the subset `.rich-doc` styles: real headings,
 * paragraphs, lists, quotes, media and tables — nothing else, no stray
 * attributes, every block tagged `dir="auto"` so Arabic and English can sit side
 * by side without either being authored with an explicit direction.
 */
export const normalizeRichHtml = (raw: string): string => {
  if (!raw) return '';
  const doc = new DOMParser().parseFromString(`<body>${sanitizeRich(raw)}</body>`, 'text/html');
  const body = doc.body;

  // 1. Unwrap headings that are really containers. Repeat: they nest.
  for (let pass = 0; pass < 6; pass++) {
    const fake = Array.from(body.querySelectorAll(HEADINGS)).filter((h) =>
      Array.from(h.children).some((c) => NOT_INSIDE_A_HEADING.has(c.tagName))
    );
    if (!fake.length) break;
    fake.forEach(unwrap);
  }

  // 2. A heading whose whole text is bold is just a heading — drop the bold so
  //    the type scale, not the paste, decides how loud it is.
  body.querySelectorAll(HEADINGS).forEach((h) => {
    const only = h.children.length === 1 ? h.children[0] : null;
    if (only && (only.tagName === 'STRONG' || only.tagName === 'B')) unwrap(only);
  });

  // 3. `execCommand` writes one <div> per line; those are paragraphs.
  body.querySelectorAll('div').forEach((div) => {
    if (Array.from(div.children).some((c) => NOT_INSIDE_A_HEADING.has(c.tagName))) {
      unwrap(div);
      return;
    }
    const p = doc.createElement('p');
    while (div.firstChild) p.appendChild(div.firstChild);
    if (div.getAttribute('dir')) p.setAttribute('dir', div.getAttribute('dir') as string);
    div.replaceWith(p);
  });

  // 4. Strip editor bookkeeping.
  body.querySelectorAll('*').forEach((el) => {
    const keep = KEEP_ATTRS[el.tagName] || KEEP_ATTRS['*'];
    Array.from(el.attributes).forEach((attr) => {
      if (!KEEP_ATTRS['*'].has(attr.name) && !keep.has(attr.name)) el.removeAttribute(attr.name);
    });
    if (el.tagName === 'A') {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // 5. Drop blank paragraphs and headings the unwrapping left behind.
  body.querySelectorAll('p,h1,h2,h3,h4,h5,h6,li,blockquote').forEach((el) => {
    if (isBlank(el)) el.remove();
  });

  // 6. Headings and section breaks do the same job — keep the heading.
  body.querySelectorAll('hr').forEach((hr) => {
    const next = hr.nextElementSibling;
    const prev = hr.previousElementSibling;
    if (!next || !prev || /^H[1-6]$/.test(next.tagName) || prev.tagName === 'HR') hr.remove();
  });

  // 7. Wide tables need something to scroll inside of.
  body.querySelectorAll('table').forEach((table) => {
    if ((table.parentElement as HTMLElement)?.classList?.contains('rich-table')) return;
    const wrap = doc.createElement('div');
    wrap.className = 'rich-table';
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });

  // 8. Let the browser pick direction per block from its own first strong character.
  Array.from(body.children).forEach((el) => {
    if (!el.getAttribute('dir')) el.setAttribute('dir', 'auto');
  });

  return body.innerHTML;
};

/** True when `html` has any readable content at all (TipTap leaves empty <p>s). */
export const hasRichContent = (html?: string | null): boolean =>
  !!html &&
  (html.replace(/<[^>]*>/g, '').trim().length > 0 ||
    /<(img|video|audio|iframe|table)\b/i.test(html));
