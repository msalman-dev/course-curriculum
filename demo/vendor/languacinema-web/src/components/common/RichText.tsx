'use client';

import React, { useMemo } from 'react';
import DOMPurify from 'dompurify';

interface RichTextProps {
  html: string;
  className?: string;
}

// Renders admin-authored rich text (HTML), sanitized before injection.
export const RichText: React.FC<RichTextProps> = ({ html, className }) => {
  const clean = useMemo(
    () =>
      DOMPurify.sanitize(html || '', {
        ALLOWED_TAGS: [
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'p', 'span', 'div', 'br', 'hr',
          'strong', 'b', 'em', 'i', 'u', 's',
          'ul', 'ol', 'li',
          'a', 'blockquote', 'code', 'pre', 'mark',
        ],
        ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'dir'],
      }),
    [html]
  );

  return (
    <div
      dir="auto"
      className={`sentence-rich ${className || ''}`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
};
