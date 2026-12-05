'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { type Cue, type WordAssociation } from '@/types';

const LONG_PRESS_MS = 450;

interface Token {
  text: string;
  start_index: number;
  end_index: number;
  start: number;
  end: number;
}

// Build word tokens with timing. Uses real word_timings when the cue has them
// (e.g. from forced-alignment caption imports); otherwise estimates by
// distributing the sentence's duration across words proportionally to length.
function buildTokens(cue: Cue): Token[] {
  if (cue.word_timings && cue.word_timings.length > 0) {
    return [...cue.word_timings]
      .sort((a, b) => a.start_index - b.start_index)
      .map((timing) => ({
        text: cue.text.slice(timing.start_index, timing.end_index),
        ...timing,
      }));
  }

  const matches = Array.from(cue.text.matchAll(/\S+/g));
  const totalChars = matches.reduce((sum, m) => sum + m[0].length, 0) || 1;
  const duration = Math.max(0, cue.end - cue.start);
  let cursor = cue.start;
  return matches.map((m) => {
    const width = (m[0].length / totalChars) * duration;
    const token: Token = {
      text: m[0],
      start_index: m.index!,
      end_index: m.index! + m[0].length,
      start: cursor,
      end: cursor + width,
    };
    cursor += width;
    return token;
  });
}

interface KaraokeCueTextProps {
  cue: Cue;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  onWordClick: (assoc: WordAssociation) => void;
  onTokenSeek?: (time: number) => void;
}

// Renders the ACTIVE sentence with the currently spoken word highlighted.
// Runs its own small polling loop so the whole page doesn't re-render at 10Hz.
export const KaraokeCueText: React.FC<KaraokeCueTextProps> = ({
  cue,
  audioRef,
  onWordClick,
  onTokenSeek,
}) => {
  const tokens = useMemo(() => buildTokens(cue), [cue]);
  const associations = useMemo(
    () => [...(cue.word_associations || [])].sort((a, b) => a.start_index - b.start_index),
    [cue]
  );
  const [activeTokenIndex, setActiveTokenIndex] = useState(-1);

  // Long-press detection (tap = play from word; hold = open word meaning).
  // Kept in a ref so the karaoke re-renders don't reset a press in progress.
  const pressRef = useRef<{ timer: number | null; fired: boolean }>({ timer: null, fired: false });

  const startPress = (onLongPress: () => void) => {
    pressRef.current.fired = false;
    if (pressRef.current.timer) window.clearTimeout(pressRef.current.timer);
    pressRef.current.timer = window.setTimeout(() => {
      pressRef.current.fired = true;
      onLongPress();
    }, LONG_PRESS_MS);
  };

  const cancelPress = () => {
    if (pressRef.current.timer) {
      window.clearTimeout(pressRef.current.timer);
      pressRef.current.timer = null;
    }
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      const time = audioRef.current?.currentTime;
      if (time === undefined) return;
      let index = -1;
      for (let i = 0; i < tokens.length; i++) {
        if (time >= tokens[i].start) index = i;
        else break;
      }
      // Only highlight while inside the sentence's own window
      if (index >= 0 && time > cue.end + 0.3) index = -1;
      setActiveTokenIndex((prev) => (prev === index ? prev : index));
    }, 80);
    return () => window.clearInterval(interval);
  }, [tokens, cue.end, audioRef]);

  const findAssociation = (token: Token): WordAssociation | null =>
    associations.find(
      (assoc) => token.start_index < assoc.end_index && token.end_index > assoc.start_index
    ) || null;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  tokens.forEach((token, index) => {
    if (token.start_index > cursor) {
      parts.push(cue.text.slice(cursor, token.start_index));
    }
    const assoc = findAssociation(token);
    const isActive = index === activeTokenIndex;
    parts.push(
      <span
        key={index}
        onPointerDown={() => {
          if (assoc) startPress(() => onWordClick(assoc));
        }}
        onPointerUp={cancelPress}
        onPointerLeave={cancelPress}
        onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation();
          if (pressRef.current.fired) {
            pressRef.current.fired = false;
            return; // long-press already opened the word meaning
          }
          if (onTokenSeek) onTokenSeek(token.start);
        }}
        className={`rounded px-0.5 -mx-0.5 transition-colors duration-100 cursor-pointer select-none ${
          isActive ? 'bg-primary/70 text-primary-foreground' : ''
        } ${
          assoc
            ? 'underline decoration-dotted decoration-primary/60 underline-offset-4 hover:text-primary hover:decoration-solid'
            : ''
        }`}
      >
        {token.text}
      </span>
    );
    cursor = Math.max(cursor, token.end_index);
  });
  if (cursor < cue.text.length) {
    parts.push(cue.text.slice(cursor));
  }

  return <>{parts}</>;
};
