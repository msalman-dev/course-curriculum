// PREVIEW (owner review of L12, 30 Nov 2026): a choice's text card that is a short message exchange is
// drawn as messages: small avatar, name and bubble per line, the first writer on the start side.
// No new field. A text card counts as messages when it has at least two lines and every line is
// "Name: sentence." (a capitalised one-word name, the sentence ending with . ? or !), so a fact
// card such as "Maya: student" stays a card. In the course on 30 Nov 2026 only A1-C02-L12-S22 matches. The words are the same text, in the same
// order, and stay on screen while the learner answers.
import React from 'react';
import { cn } from '@/lib/utils';
import { SpeakerAvatar } from './SpeakerAvatar';

const LINE = /^([A-Z][a-z]+): (.+[.!?])$/;

/** The messages in a text card, or null when it isn't one. */
export function messagesOf(text: string | null | undefined): { speaker: string; name: string; text: string }[] | null {
  if (!text) return null;
  const lines = text.split('\n').filter((l) => l.trim());
  if (lines.length < 2) return null;
  const out = [];
  for (const l of lines) {
    const m = LINE.exec(l.trim());
    if (!m) return null;
    out.push({ speaker: m[1]!.toLowerCase(), name: m[1]!, text: m[2]! });
  }
  return out;
}

export const MessagesStimulus: React.FC<{ messages: { speaker: string; name: string; text: string }[] }> = ({ messages }) => {
  const first = messages[0]?.speaker;
  return (
    <ol data-messages="" className="space-y-2 rounded-3xl bg-muted/50 p-3">
      {messages.map((m, i) => {
        const end = m.speaker !== first;
        return (
          <li key={i} data-message={m.speaker} className={cn('flex items-start gap-2', end && 'flex-row-reverse')}>
            <SpeakerAvatar speaker={m.speaker} className="h-8 w-8 text-xs" />
            <div className={cn('min-w-0 max-w-[85%] rounded-2xl px-3.5 py-2', end ? 'rounded-se-md bg-primary/10' : 'rounded-ss-md bg-card shadow-sm')}>
              <p className="text-xs font-semibold text-muted-foreground">{m.name}</p>
              <p data-content="" className="text-lg text-foreground">{m.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
