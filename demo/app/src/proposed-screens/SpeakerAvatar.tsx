// Proposed (LX Design Audit v1): who is speaking, on every line, by name and a coloured initial.
// The name is always written next to the avatar, so identity never depends on colour.
import React from 'react';
import { useSpeakerName } from '@/components/course-player/castNames';
import { cn } from '@/lib/utils';

// Stable colours for the A1 cast (the temporary drawings use the same clothes colours); others hash.
const COLOURS: Record<string, string> = {
  maya: 'bg-[#725eb1]',
  leo: 'bg-[#327b78]',
  alex: 'bg-[#b8613f]',
  mia: 'bg-[#3f6fb8]',
  nora: 'bg-[#b0477a]',
  // A1-C02-L12 (30 Nov 2026): distinct colours for the new practice characters.
  clara: 'bg-[#8a5a83]',
  marco: 'bg-[#2f7d6d]',
  dalia: 'bg-[#a35d3a]',
  narrator: 'bg-slate-500',
};
const FALLBACK = ['bg-[#6b5b95]', 'bg-[#2f7d6d]', 'bg-[#a35d3a]', 'bg-[#3d6aa8]', 'bg-[#8a5a83]'];
const colourOf = (id: string) => COLOURS[id] ?? FALLBACK[[...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FALLBACK.length];

export const SpeakerAvatar: React.FC<{ speaker: string; className?: string }> = ({ speaker, className }) => {
  const name = useSpeakerName()(speaker);
  return (
    <span aria-hidden className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold text-white', colourOf(speaker), className)}>
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
};
