// PREVIEW FORK of LanguaCinema web/src/components/course-player/screens/GuidedExchangeView.tsx.
// Proposed behaviour, marked "PREVIEW": the situation and goal sit in a "Your details" panel that
// collapses once the learner starts replying (it can be reopened), and the screen-wide phrase bank
// is only shown when the learner turns don't carry their own per-turn `phrases`. The proposed `role`
// facts card (RoleCard) stays visible throughout, even when the panel is collapsed. Proposed
// `speaker_reveal` (LX-03): see ScriptedConversationPlus.
// Proposed Information Board (A1-C02 Batch C, owner approval 30 Nov 2026): see InformationBoard. A fact
// becomes known only when the partner reply that carries its `reveal` displays; the reply after a
// skipped turn reveals it "with help". Wrong answers never reveal (no reply plays). The board state is
// this screen's own, so a fresh run of the screen starts from the original unknown fields.
// Owner review of L12 (30 Nov 2026): `compact: true` hides the "Your details / Your goal" panel (its
// support text, if any, stays as one line under the title) and the "Your turn" label (kept for screen
// readers), so the partner's question and the answer controls are the main content.
import React, { useCallback, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GuidedExchangeScreen } from '@/types/course';
import { PhraseChips, ScreenTitle } from '@/components/course-player/ui';
import { ScriptedConversationPlus } from './ScriptedConversationPlus';
import { RoleCard, type RoleFacts } from './RoleCard';
import type { BoardFieldState, BoardReveal, InformationBoard as Board, SpeakerReveal } from './types';
import { InformationBoard } from './InformationBoard';
import type { LcCharacterTurn, LcLearnerTurn } from '@/types/course';
import type { TurnReport } from '@/lib/course/checkpointScoring';

export const GuidedExchangePlus: React.FC<{ screen: GuidedExchangeScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const t = useTranslations('lesson.conversation');
  const tp = useTranslations('lessonPreview');
  const [open, setOpen] = useState(true);
  const role = (screen as GuidedExchangeScreen & { role?: RoleFacts | null }).role;
  const perTurnPhrases = screen.turns.some((turn) => 'learner' in turn && Array.isArray((turn.learner as { phrases?: unknown }).phrases));
  const board = (screen as GuidedExchangeScreen & { information_board?: Board | null }).information_board ?? null;
  const compact = (screen as GuidedExchangeScreen & { compact?: boolean }).compact === true;
  const firstActive = (screen.turns.find((turn) => 'learner' in turn) as (LcLearnerTurn & { learner: { active_card?: string } }) | undefined)?.learner.active_card;
  // No turn names a current card: none is current (one card, or a read-only set of profile cards).
  const [active, setActive] = useState<string | null>(firstActive ?? null);
  const [revealed, setRevealed] = useState<Record<string, string>>({});
  const [states, setStates] = useState<Record<string, BoardFieldState>>({});
  const [announcement, setAnnouncement] = useState('');
  const [reports, setReports] = useState<TurnReport[] | null>(null);
  const shown = useRef(new Set<string>());
  const onTurnStart = useCallback((turn: LcLearnerTurn) => {
    const card = (turn.learner as { active_card?: string }).active_card;
    if (card) setActive(card);
  }, []);
  const onLine = useCallback(
    (turn: LcCharacterTurn, afterSkip: boolean) => {
      const list = (turn as LcCharacterTurn & { reveal?: BoardReveal[] }).reveal;
      if (!board || !list?.length) return;
      const fresh = list.filter((r) => !shown.current.has(`${r.card}.${r.field}`));
      if (!fresh.length) return;
      fresh.forEach((r) => shown.current.add(`${r.card}.${r.field}`));
      setRevealed((v) => ({ ...v, ...Object.fromEntries(fresh.map((r) => [`${r.card}.${r.field}`, r.value])) }));
      setStates((v) => ({ ...v, ...Object.fromEntries(fresh.map((r) => [`${r.card}.${r.field}`, afterSkip ? 'assisted' : 'revealed'])) }));
      setAnnouncement(
        fresh
          .map((r) => {
            const card = board.cards.find((c) => c.id === r.card);
            return tp('boardAdded', { card: card?.title ?? r.card, field: card?.fields.find((f) => f.id === r.field)?.label ?? r.field, value: r.value });
          })
          .join('. ')
      );
    },
    [board, tp]
  );

  return (
    // With a sticky board, a line brought into view lands below the board (header + board), never under it.
    <div className={cn('space-y-5', board && '[&_ol>li]:scroll-mt-[14rem]')}>
      <ScreenTitle>{screen.title || t('practiceTitle')}</ScreenTitle>
      {role && <RoleCard role={role} />}
      {board && <InformationBoard board={board} revealed={revealed} states={states} active={active} announcement={announcement} />}
      {board && (
        // PREVIEW: the board's evidence for the checks: field states and turn outcomes, never a value.
        <div data-board-evidence={JSON.stringify({ active, states, turns: reports?.map((r) => r.outcome) ?? null })} hidden />
      )}
      {!compact && <div className="rounded-2xl bg-primary/5 text-primary">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start text-sm font-semibold"
        >
          {tp('yourDetails')}
          <ChevronDown className={cn('h-4 w-4 shrink-0 transition', open && 'rotate-180')} aria-hidden />
        </button>
        {open && (
          <div className="space-y-2 px-4 pb-4">
            <p dir="auto">{screen.situation}</p>
            <p dir="auto">
              <span className="font-semibold">{t('yourGoal')}: </span>
              {screen.goal}
            </p>
          </div>
        )}
      </div>}
      {compact && <p className="sr-only">{screen.situation} {screen.goal}</p>}
      {!perTurnPhrases && <PhraseChips phrases={screen.phrase_bank} />}
      <ScriptedConversationPlus
        inputId={`answer-${screen.id}`}
        contentId={screen.id}
        turns={screen.turns}
        allowTyping={screen.text_fallback ?? true}
        successMessage={screen.feedback_success ?? t('completed')}
        onResolved={onResolved}
        onLearnerReply={() => setOpen(false)}
        reveal={(screen as GuidedExchangeScreen & { speaker_reveal?: SpeakerReveal[] }).speaker_reveal}
        onTurnStart={board ? onTurnStart : undefined}
        onLine={board ? onLine : undefined}
        onReport={board ? (r) => setReports(r) : undefined}
        compact={compact}
      />
    </div>
  );
};
