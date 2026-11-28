// Proposed (owner decision 28 Nov 2026): in a role-play, the learner's assigned facts stay visible
// for the whole conversation. The card shows facts ("Country: Japan"), never the sentence to say;
// the checker rejects a fact that contains an expected answer. It sticks under the lesson header,
// so it stays on screen at every learner turn even when the scenario panel is collapsed.
import React from 'react';
import { useTranslations } from 'next-intl';
import { IdCard } from 'lucide-react';

export interface RoleFacts {
  facts: { label: string; value: string }[];
}

export const RoleCard: React.FC<{ role: RoleFacts }> = ({ role }) => {
  const tp = useTranslations('lessonPreview');
  return (
    <aside
      data-role-card=""
      aria-label={tp('yourRole')}
      className="sticky top-[4.5rem] z-10 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-primary/25 bg-card/95 px-4 py-2.5 shadow-sm backdrop-blur"
    >
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
        <IdCard className="h-4 w-4" aria-hidden />
        {tp('yourRole')}
      </span>
      {role.facts.map((fact) => (
        <span key={fact.label} data-content="" className="text-base text-foreground">
          <span className="text-muted-foreground">{fact.label}:</span> <strong className="font-bold">{fact.value}</strong>
        </span>
      ))}
    </aside>
  );
};
