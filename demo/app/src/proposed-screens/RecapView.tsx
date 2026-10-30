import React from 'react';
import { Check } from 'lucide-react';
import { Card, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { RecapScreen } from './types';

/** Recap (in the app's schema, not yet in its player): the few things worth keeping from the lesson. */
export const RecapView: React.FC<{ screen: RecapScreen }> = ({ screen }) => (
  <div className="space-y-5">
    <ScreenTitle>{screen.title}</ScreenTitle>
    <Card>
      <ul className="space-y-3">
        {screen.items.map((item) => (
          <li key={item} dir="auto" className="flex items-start gap-3 text-lg text-foreground">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/5 text-primary" aria-hidden>
              <Check className="h-3.5 w-3.5" />
            </span>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    </Card>
  </div>
);
