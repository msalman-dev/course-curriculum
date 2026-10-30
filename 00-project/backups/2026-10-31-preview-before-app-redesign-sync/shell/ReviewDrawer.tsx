import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AlertTriangle, CheckCircle2, ClipboardList, Download, FlaskConical, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COURSE, VALIDATION } from '../data';
import { useLocaleSwitch } from './locale';
import { store } from './storage';

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Reviewer tools, kept out of the learner flow behind one small button: what is on screen, what
 * the app's content validator says about this lesson, the screen data and per-screen notes.
 */
export const ReviewDrawer: React.FC<{ lesson?: any; screenId?: string | null }> = ({ lesson, screenId }) => {
  const t = useTranslations('preview');
  const [open, setOpen] = useState(false);
  const [, force] = useState(0);
  const { locale, setLocale } = useLocaleSwitch();
  const screen = lesson?.screens?.find((s: any) => s.id === screenId);
  const screenIndex = lesson?.screens?.findIndex((s: any) => s.id === screenId) ?? -1;
  const check = lesson ? VALIDATION.lessons[lesson.id] : undefined;
  const errors = check?.issues.filter((i) => i.level === 'error') ?? [];
  const warnings = check?.issues.filter((i) => i.level === 'warning') ?? [];
  const notes = store.get().notes;

  const setNote = (key: string, value: string) => {
    store.update((s) => {
      if (value.trim()) s.notes[key] = value;
      else delete s.notes[key];
    });
    force((n) => n + 1);
  };

  const exportNotes = () => {
    const blob = new Blob(
      [JSON.stringify({ exported: new Date().toISOString(), snapshot: COURSE.generated, fingerprint: COURSE.fingerprint, notes: store.get().notes }, null, 2)],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `languacinema-review-notes-${COURSE.generated}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const noteField = (key: string, label: string) => (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        value={notes[key] ?? ''}
        onChange={(e) => setNote(key, e.target.value)}
        rows={3}
        placeholder={t('notePlaceholder')}
        className="block w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
    </label>
  );

  return (
    <>
      {/* A slim tab on the screen edge, clear of the lesson's padding, header and Continue bar. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t('reviewTitle')}
        title={t('reviewTitle')}
        className="fixed start-0 top-1/2 z-30 grid h-20 w-5 -translate-y-1/2 place-items-center rounded-e-xl border border-s-0 border-slate-200 bg-white/90 text-slate-400 shadow-sm backdrop-blur transition hover:w-7 hover:text-blue-600"
      >
        <ClipboardList className="h-3.5 w-3.5" aria-hidden />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-start bg-slate-900/30" onClick={() => setOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t('reviewTitle')}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto bg-white p-5 shadow-2xl animate-fade-up"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t('reviewTitle')}</h2>
                <p className="text-sm text-slate-500">{t('reviewHint')}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t('close')} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-slate-500">{t('interface')}:</span>
              {(['en', 'ar'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={cn('rounded-full px-3 py-1 font-semibold', locale === l ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600')}
                >
                  {l === 'en' ? 'English' : 'العربية'}
                </button>
              ))}
            </div>

            {lesson && (
              <section className="mt-5 space-y-3">
                <p dir="ltr" className="text-sm text-slate-500">
                  <span className="font-mono font-semibold text-slate-800">{lesson.id}</span> · {lesson.title}
                </p>
                {screen && (
                  <p dir="ltr" className="text-sm text-slate-500">
                    {t('screen')} {screenIndex + 1}/{lesson.screens.length} · <span className="font-mono">{screen.id}</span> ·{' '}
                    <span className="font-mono font-semibold text-slate-800">{screen.type}</span>
                    {screen.type === 'dialogue' && screen.listen_first ? ' · listen_first' : ''}
                  </p>
                )}

                <div className="rounded-2xl border border-slate-200 p-3">
                  <p className="text-sm font-semibold text-slate-700">{t('importCheck')}</p>
                  {!check ? (
                    <p className="mt-1 text-sm text-slate-500">{t('notChecked')}</p>
                  ) : (
                    <>
                      <p className={cn('mt-1 flex items-center gap-2 text-sm', errors.length ? 'text-amber-700' : 'text-emerald-700')}>
                        {errors.length ? <AlertTriangle className="h-4 w-4" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
                        {errors.length ? t('importErrors', { count: errors.length }) : t('importOk')}
                        {warnings.length > 0 && <span className="text-slate-500">· {t('importWarnings', { count: warnings.length })}</span>}
                      </p>
                      {check.proposed.length > 0 && (
                        <p className="mt-1 flex items-start gap-2 text-sm text-violet-700">
                          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                          <span>
                            {t('proposed')}:{' '}
                            <span dir="ltr" className="font-mono">
                              {[...new Set(check.proposed.map((p) => p.type))].join(', ')}
                            </span>
                          </span>
                        </p>
                      )}
                      {[...check.issues, ...check.proposed_issues].length > 0 && (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-sm font-medium text-blue-600">Issues</summary>
                          <ul dir="ltr" className="mt-2 max-h-56 space-y-1 overflow-y-auto text-xs text-slate-600">
                            {[...check.issues, ...check.proposed_issues].map((i, n) => (
                              <li key={n}>
                                <span className={i.level === 'error' ? 'font-semibold text-amber-700' : 'text-slate-500'}>{i.level}</span>{' '}
                                <span className="font-mono">{i.path || '(file)'}</span>: {i.message}
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </>
                  )}
                </div>

                {screen && noteField(screen.id, t('noteScreen'))}
                {noteField(lesson.id, t('noteLesson'))}
              </section>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={exportNotes}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                <Download className="h-4 w-4" aria-hidden /> {t('exportNotes')} ({Object.keys(notes).length})
              </button>
              <span className="text-xs text-slate-500">{store.available() ? t('notesSaved') : t('storageOff')}</span>
            </div>

            {screen && (
              <details className="mt-5">
                <summary className="cursor-pointer text-sm font-medium text-blue-600">{t('screenJson')}</summary>
                <pre dir="ltr" className="mt-2 max-h-96 overflow-auto rounded-xl bg-slate-50 p-3 text-xs text-slate-700">{JSON.stringify(screen, null, 2)}</pre>
              </details>
            )}
            <p className="mt-6 text-xs text-slate-400">{t('snapshot', { date: COURSE.generated })}</p>
          </aside>
        </div>
      )}
    </>
  );
};
