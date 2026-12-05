'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormatter } from 'next-intl';
import { useExperience } from '@/contexts/ExperienceContext';

/** Counts up to `value` (ease-out, ~0.9 s); shows the final number at once when motion is reduced. */
export function AnimatedNumber({ value, duration = 900, prefix = '', suffix = '' }: { value: number; duration?: number; prefix?: string; suffix?: string }) {
  const { reducedMotion } = useExperience();
  const format = useFormatter();
  const [shown, setShown] = useState(reducedMotion ? value : 0);
  const from = useRef(0);
  useEffect(() => {
    if (reducedMotion) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(origin + (value - origin) * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
      else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reducedMotion]);
  return (
    // Isolated left-to-right, so "+9" doesn't become "9+" inside right-to-left text.
    <span className="tabular-nums" dir="ltr">
      {prefix}
      {format.number(shown)}
      {suffix}
    </span>
  );
}
