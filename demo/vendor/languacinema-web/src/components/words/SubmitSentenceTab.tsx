'use client';

import React, { useEffect, useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { CheckCircle, Clock, MessageSquarePlus, Pencil, Send, Undo2, X, XCircle } from 'lucide-react';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { languageLabel } from '@/lib/learnerLabels';
import { accentName } from '@/lib/pronunciation';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Field, Select, Textarea } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { contributionErrorKey } from '@/components/pronunciation/ContributeRecordingDialog';
import { ContributorTerms } from '@/components/pronunciation/ContributorTerms';
import { RecordingField } from '@/components/pronunciation/RecordingField';
import { useContributionTerms, useRecorder } from '@/components/pronunciation/useContributions';
import type { Language, SentenceSubmission, Word } from '@/types';

const MAX_RECORDING_SECONDS = 20;

type HttpError = { response?: { status?: number; data?: { message?: string; details?: { code?: string } } } };

const STATUS = {
  approved: { variant: 'success', icon: CheckCircle },
  rejected: { variant: 'destructive', icon: XCircle },
  pending: { variant: 'warning', icon: Clock },
  approving: { variant: 'warning', icon: Clock },
  withdrawn: { variant: 'muted', icon: Undo2 },
} as const;

const SENTENCE_REASONS = ['missing_word', 'incorrect', 'unnatural', 'duplicate', 'inappropriate', 'other'] as const;
type SentenceReason = (typeof SENTENCE_REASONS)[number];
const sentenceReason = (code: string): SentenceReason => ((SENTENCE_REASONS as readonly string[]).includes(code) ? (code as SentenceReason) : 'other');

const RECORDING_STATUSES = ['awaiting_target', 'pending', 'approving', 'approved', 'rejected', 'withdrawing', 'withdrawn', 'removing', 'removed'] as const;
type RecordingStatus = (typeof RECORDING_STATUSES)[number];
const recordingStatus = (s: string): RecordingStatus => ((RECORDING_STATUSES as readonly string[]).includes(s) ? (s as RecordingStatus) : 'pending');

/** Accents of a language, from its curated voices (the default accent first). */
function useAccents(code: string | undefined, enabled: boolean): string[] {
  const [accents, setAccents] = useState<string[]>([]);
  useEffect(() => {
    if (!enabled || !code) return;
    let live = true;
    api
      .getVoices(code)
      .then((r) => live && setAccents([...new Set((r.data?.voices ?? []).map((v) => v.locale))]))
      .catch(() => live && setAccents([]));
    return () => {
      live = false;
    };
  }, [code, enabled]);
  return accents;
}

/**
 * A learner writes their own sentence with the word; the team reviews it. When recordings are open
 * to contributors, they may also record themselves saying it (sent with the sentence, reviewed too).
 */
export function SubmitSentenceTab({ word, targetLanguage, sourceLanguage }: { word: Word; targetLanguage: Language | null; sourceLanguage: Language | null }) {
  const t = useTranslations('vocabulary.word.submit');
  const locale = useLocale();
  const { success, error } = useToast();
  const terms = useContributionTerms();
  const recorder = useRecorder(MAX_RECORDING_SECONDS);
  const [targetText, setTargetText] = useState('');
  const [sourceText, setSourceText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissions, setSubmissions] = useState<SentenceSubmission[] | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [accent, setAccent] = useState('');
  const code = targetLanguage?.abbreviation?.toLowerCase();
  const sourceCode = sourceLanguage?.abbreviation?.toLowerCase();
  const accents = useAccents(code, !!terms);
  const chosenAccent = accent && accents.includes(accent) ? accent : (accents[0] ?? '');

  const loadSubmissions = async () => {
    try {
      const r = await api.getWordSubmissions(word._id);
      setSubmissions(r.success && r.data ? r.data : []);
    } catch {
      setSubmissions([]);
    }
  };

  useEffect(() => {
    setSubmissions(null);
    void loadSubmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word._id]);

  const includesWord = (text: string) => {
    try {
      return text.toLocaleLowerCase(code).includes(word.target_text.toLocaleLowerCase(code));
    } catch {
      return text.toLowerCase().includes(word.target_text.toLowerCase());
    }
  };

  const take = terms ? recorder.take : null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetLanguage) return error(t('missingInfo'));
    const text = targetText.trim();
    if (!text) return error(t('enterSentence'));
    if (!includesWord(text)) return error(t('mustInclude', { word: word.target_text }));
    if (take && (!accepted || !chosenAccent)) return error(t('acceptTerms'));
    if (take && recorder.tooLarge) return error(t('recordingTooLarge'));

    setIsSubmitting(true);
    try {
      const r = await api.submitSentence(
        {
          word_id: word._id,
          target_text: text,
          source_text: sourceText.trim() || undefined,
          target_language_id: targetLanguage._id,
          source_language_id: sourceLanguage?._id,
        },
        take && terms ? { file: take.blob, filename: take.filename, locale: chosenAccent, consent_version: terms.version } : null
      );
      if (!r.success) return error(r.message || t('submitFailed'));
      success(t('submitted'));
      setTargetText('');
      setSourceText('');
      recorder.reset();
      void loadSubmissions();
    } catch (e) {
      const err = e as HttpError;
      const status = err?.response?.status;
      if (status === 409 && err?.response?.data?.details?.code === 'DUPLICATE_SUBMISSION') error(t('duplicate'));
      else if (status === 422) error(t('mustInclude', { word: word.target_text }));
      else if (take) error(t(`recordingErrors.${contributionErrorKey(err)}`));
      else error(err?.response?.data?.message || t('submitFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const targetName = languageLabel(locale, targetLanguage);
  const sourceName = languageLabel(locale, sourceLanguage);

  return (
    <div className="space-y-8">
      <Card className="p-5 sm:p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <Send className="h-5 w-5 text-primary" aria-hidden />
          <span>{t.rich('title', { word: word.target_text, w: (c) => <bdi {...contentProps(code)}>{c}</bdi> })}</span>
        </h3>

        <form onSubmit={submit} className="space-y-4">
          <Field
            label={targetName ? t('sentenceIn', { language: targetName }) : t('sentenceInTarget')}
            hint={t.rich('mustContainHint', { word: word.target_text, w: (c) => <bdi {...contentProps(code)}>{c}</bdi> })}
          >
            {(props) => (
              <Textarea
                {...props}
                required
                value={targetText}
                onChange={(e) => setTargetText(e.target.value)}
                placeholder={t('sentencePlaceholder', { word: word.target_text })}
                {...(targetText ? contentProps(code) : {})}
                rows={3}
                disabled={isSubmitting}
              />
            )}
          </Field>

          <Field label={sourceName ? t('translationIn', { language: sourceName }) : t('translationInYours')}>
            {(props) => (
              <Textarea
                {...props}
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder={t('translationPlaceholder')}
                {...(sourceText ? contentProps(sourceCode) : {})}
                rows={2}
                disabled={isSubmitting}
              />
            )}
          </Field>

          {terms && (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium">{t('recordingLabel')}</p>
                <p className="text-sm text-muted-foreground">{t('recordingHint')}</p>
              </div>
              <RecordingField recorder={recorder} maxSeconds={MAX_RECORDING_SECONDS} disabled={isSubmitting} />
              {recorder.take && (
                <>
                  {accents.length > 1 && (
                    <Field label={t('accent')}>
                      {(props) => (
                        <Select {...props} value={chosenAccent} onChange={(e) => setAccent(e.target.value)} disabled={isSubmitting}>
                          {accents.map((l) => (
                            <option key={l} value={l}>
                              {accentName(locale, l)}
                            </option>
                          ))}
                        </Select>
                      )}
                    </Field>
                  )}
                  <ContributorTerms version={terms.version} accepted={accepted} onAccepted={setAccepted} />
                  <Button type="button" variant="ghost" size="sm" onClick={recorder.reset} disabled={isSubmitting}>
                    <X className="h-4 w-4" aria-hidden />
                    {t('removeRecording')}
                  </Button>
                </>
              )}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            loading={isSubmitting}
            disabled={!targetText.trim() || recorder.state === 'recording' || (!!take && (!accepted || recorder.tooLarge))}
          >
            {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
            {isSubmitting ? t('submitting') : t('submit')}
          </Button>
          <p className="text-center text-xs text-muted-foreground">{t('reviewNote')}</p>
        </form>
      </Card>

      <section>
        <h3 className="mb-4 text-lg font-semibold">{t('yourSubmissions')}</h3>
        {submissions === null ? (
          <div className="space-y-3">
            <Skeleton className="h-20 rounded-2xl" />
            <Skeleton className="h-20 rounded-2xl" />
          </div>
        ) : submissions.length === 0 ? (
          <EmptyState compact icon={<MessageSquarePlus />} title={t('noSubmissions')} description={t('noSubmissionsHint')} />
        ) : (
          <ul className="space-y-3">
            {submissions.map((s) => (
              <SubmissionItem key={s._id} submission={s} code={code} sourceCode={sourceCode} onChanged={loadSubmissions} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/** One of the learner's sentences: its review, its recording, and (while pending) edit and withdraw. */
function SubmissionItem({
  submission: s,
  code,
  sourceCode,
  onChanged,
}: {
  submission: SentenceSubmission;
  code?: string;
  sourceCode?: string;
  onChanged: () => Promise<void>;
}) {
  const t = useTranslations('vocabulary.word.submit');
  const tc = useTranslations('vocabulary.contribute');
  const format = useFormatter();
  const locale = useLocale();
  const { success, error } = useToast();
  const [editing, setEditing] = useState(false);
  const [confirmWithdraw, setConfirmWithdraw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState(s.target_text);
  const [source, setSource] = useState(s.source_text ?? '');

  const status = STATUS[s.status] ?? STATUS.pending;
  const Icon = status.icon;
  const pending = s.status === 'pending';
  const rec = s.recording;

  const save = async () => {
    if (!target.trim()) return error(t('enterSentence'));
    setBusy(true);
    try {
      const r = await api.editSentenceSubmission(s._id, { target_text: target.trim(), source_text: source.trim() || null });
      if (!r.success) throw new Error();
      success(t('edited'));
      setEditing(false);
      await onChanged();
    } catch (err) {
      error((err as HttpError)?.response?.status === 409 ? t('alreadyReviewed') : t('editFailed'));
    } finally {
      setBusy(false);
    }
  };

  const withdraw = async () => {
    setBusy(true);
    try {
      const r = await api.withdrawSentenceSubmission(s._id);
      if (!r.success) throw new Error();
      success(t('withdrawn'));
      await onChanged();
    } catch (err) {
      error((err as HttpError)?.response?.status === 409 ? t('alreadyReviewed') : t('withdrawFailed'));
    } finally {
      setBusy(false);
      setConfirmWithdraw(false);
    }
  };

  return (
    <li className="rounded-2xl border bg-card p-4">
      <div className="mb-2 flex items-start justify-between gap-2">
        {editing ? (
          <div className="min-w-0 flex-1 space-y-2">
            <Textarea value={target} onChange={(e) => setTarget(e.target.value)} {...contentProps(code)} rows={2} aria-label={t('sentenceInTarget')} disabled={busy} />
            <Textarea
              value={source}
              onChange={(e) => setSource(e.target.value)}
              {...(source ? contentProps(sourceCode) : {})}
              rows={2}
              aria-label={t('translationInYours')}
              placeholder={t('translationPlaceholder')}
              disabled={busy}
            />
            {rec && <p className="text-xs text-muted-foreground">{t('editDropsRecording')}</p>}
          </div>
        ) : (
          <p {...contentProps(code)} className="text-start font-medium">
            {s.target_text}
          </p>
        )}
        <Badge variant={status.variant} className="shrink-0">
          <Icon aria-hidden />
          {t(`status.${s.status in STATUS ? s.status : 'pending'}`)}
        </Badge>
      </div>

      {!editing && s.source_text && (
        <p className="mb-2 text-sm text-muted-foreground">
          {t('translationLabel')} <span dir="auto">{s.source_text}</span>
        </p>
      )}

      {s.approved_text && s.approved_text !== s.target_text && (
        <p className="mb-2 text-sm">
          <span className="text-muted-foreground">{t('approvedAs')}</span> <span {...contentProps(code)}>{s.approved_text}</span>
        </p>
      )}

      {s.status === 'rejected' && s.review?.reason_code && <p className="mt-2 text-sm text-muted-foreground">{t(`reasons.${sentenceReason(s.review.reason_code)}`)}</p>}
      {s.review?.note && (
        <p className="mt-2 rounded-lg bg-muted p-2 text-sm text-muted-foreground">
          {t('adminNote')} <span dir="auto">{s.review.note}</span>
        </p>
      )}

      {rec && (
        <div className="mt-3 space-y-2 rounded-xl bg-muted/60 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-medium">
              {t('yourRecording')}
              {rec.locale && <span className="text-muted-foreground"> · {accentName(locale, rec.locale)}</span>}
            </span>
            <Badge variant="outline">{tc(`recordingStatus.${recordingStatus(rec.status)}`)}</Badge>
          </div>
          {rec.review?.reason_code && <p className="text-sm text-muted-foreground">{tc(`reasons.${pronunciationReason(rec.review.reason_code)}`)}</p>}
          {rec.review?.note && (
            <p className="text-sm text-muted-foreground">
              {tc('note')} <span dir="auto">{rec.review.note}</span>
            </p>
          )}
          {rec.url && <audio src={mediaUrl(rec.url)} controls className="w-full" aria-label={t('yourRecording')} />}
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{t('submittedOn', { date: format.dateTime(new Date(s.createdAt), { dateStyle: 'medium' }) })}</p>
        {pending && (
          <div className="flex flex-wrap gap-1">
            {editing ? (
              <>
                <Button size="sm" variant="ghost" onClick={() => setEditing(false)} disabled={busy}>
                  {t('cancel')}
                </Button>
                <Button size="sm" onClick={save} loading={busy}>
                  {t('saveEdit')}
                </Button>
              </>
            ) : confirmWithdraw ? (
              <>
                <span className="self-center text-sm">{t('withdrawConfirm')}</span>
                <Button size="sm" variant="ghost" onClick={() => setConfirmWithdraw(false)} disabled={busy}>
                  {t('keep')}
                </Button>
                <Button size="sm" variant="destructive" onClick={withdraw} loading={busy}>
                  {t('withdraw')}
                </Button>
              </>
            ) : (
              <>
                <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
                  <Pencil className="h-4 w-4" aria-hidden />
                  {t('edit')}
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setConfirmWithdraw(true)}>
                  <Undo2 className="h-4 w-4" aria-hidden />
                  {t('withdraw')}
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

const PRONUNCIATION_REASONS = ['wrong_text', 'poor_quality', 'wrong_accent', 'not_natural', 'inappropriate', 'duplicate', 'text_changed', 'target_rejected', 'reported', 'other'] as const;
type PronunciationReason = (typeof PRONUNCIATION_REASONS)[number];
const pronunciationReason = (code: string): PronunciationReason =>
  (PRONUNCIATION_REASONS as readonly string[]).includes(code) ? (code as PronunciationReason) : 'other';
