'use client';

import React, { useEffect, useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { Send } from 'lucide-react';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { accentName } from '@/lib/pronunciation';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Field, Select } from '@/components/ui/Input';
import type { PronunciationContribution, PronunciationKind } from '@/types';
import { ContributorTerms } from './ContributorTerms';
import { RecordingField } from './RecordingField';
import { useRecorder, type ContributionTerms } from './useContributions';

const MAX_SECONDS = { word: 8, sentence: 20 } as const;
/** Recordings their contributor can still withdraw. */
const WITHDRAWABLE = new Set(['awaiting_target', 'pending', 'approved']);
const REASONS = ['wrong_text', 'poor_quality', 'wrong_accent', 'not_natural', 'inappropriate', 'duplicate', 'text_changed', 'target_rejected', 'reported', 'other'] as const;
type Reason = (typeof REASONS)[number];
const reasonOf = (code: string): Reason => ((REASONS as readonly string[]).includes(code) ? (code as Reason) : 'other');

/** Why a request failed, in the learner's words. */
export function contributionErrorKey(err: unknown): 'consentOutdated' | 'closed' | 'tooLarge' | 'failed' {
  const res = (err as { response?: { status?: number; data?: { details?: { code?: string } } } })?.response;
  const code = res?.data?.details?.code;
  if (code === 'CONSENT_OUTDATED') return 'consentOutdated';
  if (code === 'CONTRIBUTIONS_DISABLED') return 'closed';
  if (res?.status === 413) return 'tooLarge';
  return 'failed';
}

/**
 * Send a recording of a word or sentence for review: accept the contributor terms, choose the
 * accent, record in the browser, listen, send. Also lists the learner's own recordings of it,
 * which they can withdraw. Separate from private practice, which never leaves the device.
 */
export function ContributeRecordingDialog({
  open,
  onClose,
  kind,
  id,
  text,
  languageCode,
  locales,
  defaultLocale,
  terms,
}: {
  open: boolean;
  onClose: () => void;
  kind: PronunciationKind;
  id: string;
  text: string;
  languageCode: string;
  /** Accents of the language, in order (from the pronunciation list). */
  locales: string[];
  defaultLocale: string | null;
  terms: ContributionTerms;
}) {
  const t = useTranslations('vocabulary.contribute');
  const locale = useLocale();
  const { success, error } = useToast();
  const recorder = useRecorder(MAX_SECONDS[kind]);
  const [step, setStep] = useState<'terms' | 'record'>('terms');
  const [accepted, setAccepted] = useState(false);
  const [accent, setAccent] = useState('');
  const [sending, setSending] = useState(false);
  const [mine, setMine] = useState<PronunciationContribution[] | null>(null);

  const accents = locales.length ? locales : defaultLocale ? [defaultLocale] : [];

  const loadMine = async () => {
    try {
      const r = await api.getMyPronunciationContributions({ target: { kind, id } });
      setMine((r.data ?? []).filter((c) => c.status !== 'withdrawn'));
    } catch {
      setMine([]);
    }
  };

  useEffect(() => {
    if (!open) return recorder.reset();
    setStep('terms');
    setAccepted(false);
    setAccent(defaultLocale && accents.includes(defaultLocale) ? defaultLocale : (accents[0] ?? ''));
    setMine(null);
    void loadMine();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- each opening starts over
  }, [open]);

  const send = async () => {
    if (!recorder.take || recorder.tooLarge || !accent) return;
    setSending(true);
    try {
      const r = await api.contributePronunciation({
        target_kind: kind,
        target_id: id,
        locale: accent,
        consent_version: terms.version,
        file: recorder.take.blob,
        filename: recorder.take.filename,
      });
      if (!r.success) throw new Error();
      success(t('sent'));
      onClose();
    } catch (err) {
      error(t(`errors.${contributionErrorKey(err)}`));
    } finally {
      setSending(false);
    }
  };

  const withdraw = async (c: PronunciationContribution) => {
    try {
      await api.withdrawPronunciationContribution(c._id);
      success(t('withdrawn'));
      void loadMine();
    } catch {
      error(t('withdrawFailed'));
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('title')}
      description={<span {...contentProps(languageCode)}>{text}</span>}
      footer={
        step === 'terms' ? (
          <Button className="w-full sm:w-auto" disabled={!accepted} onClick={() => setStep('record')}>
            {t('continue')}
          </Button>
        ) : (
          <>
            <Button variant="ghost" onClick={() => setStep('terms')} disabled={sending}>
              {t('back')}
            </Button>
            <Button onClick={send} loading={sending} disabled={!recorder.take || recorder.tooLarge || !accent || recorder.state === 'recording'}>
              {!sending && <Send className="h-4 w-4" aria-hidden />}
              {t('send')}
            </Button>
          </>
        )
      }
    >
      <div className="space-y-5 pb-2">
        {step === 'terms' ? (
          <>
            <ContributorTerms version={terms.version} accepted={accepted} onAccepted={setAccepted} />
            <MyRecordings items={mine} onWithdraw={withdraw} />
          </>
        ) : (
          <>
            {accents.length > 1 && (
              <Field label={t('accent')}>
                {(props) => (
                  <Select {...props} value={accent} onChange={(e) => setAccent(e.target.value)}>
                    {accents.map((l) => (
                      <option key={l} value={l}>
                        {accentName(locale, l)}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
            )}
            <p className="text-sm text-muted-foreground">{t.rich('say', { text, w: (c) => <bdi {...contentProps(languageCode)}>{c}</bdi> })}</p>
            <RecordingField recorder={recorder} maxSeconds={MAX_SECONDS[kind]} disabled={sending} />
          </>
        )}
      </div>
    </Dialog>
  );
}

function MyRecordings({ items, onWithdraw }: { items: PronunciationContribution[] | null; onWithdraw: (c: PronunciationContribution) => Promise<void> }) {
  const t = useTranslations('vocabulary.contribute');
  const format = useFormatter();
  const locale = useLocale();
  const [busy, setBusy] = useState<string | null>(null);
  if (!items?.length) return null;
  return (
    <section className="border-t pt-4">
      <h3 className="mb-2 text-sm font-semibold">{t('mine')}</h3>
      <ul className="space-y-3">
        {items.map((c) => (
          <li key={c._id} className="space-y-2 rounded-xl border p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>
                {accentName(locale, c.locale)} · {format.dateTime(new Date(c.createdAt), { dateStyle: 'medium' })}
              </span>
              <Badge variant={c.status === 'approved' ? 'success' : c.status === 'rejected' || c.status === 'removed' ? 'muted' : 'warning'}>
                {t(`recordingStatus.${c.status}`)}
              </Badge>
            </div>
            {c.review?.reason_code && <p className="text-sm text-muted-foreground">{t(`reasons.${reasonOf(c.review.reason_code)}`)}</p>}
            {c.review?.note && (
              <p className="rounded-lg bg-muted p-2 text-sm text-muted-foreground">
                {t('note')} <span dir="auto">{c.review.note}</span>
              </p>
            )}
            {c.recording?.url && <audio src={mediaUrl(c.recording.url)} controls className="w-full" aria-label={t('recorder.preview')} />}
            {WITHDRAWABLE.has(c.status) && (
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                loading={busy === c._id}
                onClick={async () => {
                  setBusy(c._id);
                  await onWithdraw(c);
                  setBusy(null);
                }}
              >
                {t('withdraw')}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
