import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AlertTriangle, CheckCircle2, ClipboardList, Download, FileText, FlaskConical, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COURSE, VALIDATION } from '../data';
import { useLocaleSwitch } from './locale';
import { store } from './storage';
import { imageStatus, imagesIn } from '../proposed-screens/PreviewImage';
import { renderLesson } from './lessonScript.mjs';

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Reviewer tools, kept out of the learner flow behind one small button: what is on screen, what
 * the app's content validator says about this lesson, the screen data and per-screen notes.
 */
export const ReviewDrawer: React.FC<{ lesson?: any; screenId?: string | null; characters?: { id: string; name?: string }[] }> = ({ lesson, screenId, characters = [] }) => {
  const t = useTranslations('preview');
  const [open, setOpen] = useState(false);
  const [, force] = useState(0);
  const { locale, setLocale, support, setSupport } = useLocaleSwitch();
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

  const download = (data: unknown, name: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const meta = () => ({ exported: new Date().toISOString(), snapshot: COURSE.generated, fingerprint: COURSE.fingerprint });

  // The lesson as a readable script (screens, options, feedback, answers), for sending to a reviewer.
  const downloadLessonContent = () => {
    if (!lesson) return;
    const blob = new Blob([renderLesson(lesson, characters)], { type: 'text/markdown' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `${lesson.id}-content.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const exportNotes = () => download({ ...meta(), notes: store.get().notes }, `languacinema-review-notes-${COURSE.generated}.json`);

  // This lesson only: the lesson note and its screen notes, in screen order, each with its screen's
  // position and type, so the notes can be matched to the lesson file without guessing.
  const lessonNoteKeys = lesson
    ? [lesson.id, ...lesson.screens.map((s: any) => s.id)].filter((key: string) => notes[key]?.trim())
    : [];
  const exportLessonNotes = () => {
    if (!lesson) return;
    const all = store.get().notes;
    download(
      {
        ...meta(),
        lesson: { id: lesson.id, title: lesson.title, screens: lesson.screens.length },
        lesson_note: all[lesson.id] ?? null,
        screen_notes: lesson.screens
          .map((s: any, i: number) => ({ screen: s.id, position: i + 1, type: s.type, title: s.title ?? s.prompt ?? null, note: all[s.id] }))
          .filter((n: any) => n.note?.trim()),
      },
      `languacinema-review-notes-${lesson.id}-${COURSE.generated}.json`
    );
  };

  const noteField = (key: string, label: string) => (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-foreground/80">{label}</span>
      <textarea
        value={notes[key] ?? ''}
        onChange={(e) => setNote(key, e.target.value)}
        rows={3}
        placeholder={t('notePlaceholder')}
        className="block w-full rounded-xl border border-input px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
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
        className="fixed start-0 top-1/2 z-30 grid h-20 w-5 -translate-y-1/2 place-items-center rounded-e-xl border border-s-0 border-border bg-background/90 text-muted-foreground/80 shadow-sm backdrop-blur transition hover:w-7 hover:text-primary"
      >
        <ClipboardList className="h-3.5 w-3.5" aria-hidden />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-start bg-foreground/30" onClick={() => setOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t('reviewTitle')}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto bg-card p-5 shadow-2xl animate-fade-up"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-foreground">{t('reviewTitle')}</h2>
                <p className="text-sm text-muted-foreground">{t('reviewHint')}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t('close')} className="rounded-full p-2 text-muted-foreground hover:bg-muted">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">{t('interface')}:</span>
              {(['en', 'ar'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={cn('rounded-full px-3 py-1 font-semibold', locale === l ? 'bg-primary text-white' : 'bg-muted text-muted-foreground')}
                >
                  {l === 'en' ? 'English' : 'العربية'}
                </button>
              ))}
            </div>

            {/* Support language for lesson guidance (proposed localizations), separate from the interface. */}
            <div className="mt-2 flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">{t('supportText')}:</span>
              {(['ar', null] as const).map((l) => (
                <button
                  key={l ?? 'off'}
                  type="button"
                  onClick={() => setSupport(l)}
                  title={t('supportTextHint')}
                  className={cn('rounded-full px-3 py-1 font-semibold', support === l ? 'bg-primary text-white' : 'bg-muted text-muted-foreground')}
                >
                  {l === 'ar' ? 'العربية' : t('supportOff')}
                </button>
              ))}
            </div>

            {lesson && (
              <section className="mt-5 space-y-3">
                <p dir="ltr" className="text-sm text-muted-foreground">
                  <span className="font-mono font-semibold text-foreground">{lesson.id}</span> · {lesson.title}
                </p>
                {screen && (
                  <p dir="ltr" className="text-sm text-muted-foreground">
                    {t('screen')} {screenIndex + 1}/{lesson.screens.length} · <span className="font-mono">{screen.id}</span> ·{' '}
                    <span className="font-mono font-semibold text-foreground">{screen.type}</span>
                    {screen.type === 'dialogue' && screen.listen_first ? ' · listen_first' : ''}
                  </p>
                )}
                {/* PREVIEW (29 Nov 2026): picture status for reviewers; learners never see "missing". */}
                {screen && imagesIn(screen).length > 0 && (
                  <ul data-review-images="" className="space-y-0.5 text-xs text-muted-foreground">
                    {imagesIn(screen).map((img) => (
                      <li key={img.id}>
                        <span className="font-mono">{img.id}</span> · {imageStatus(img.id) === 'missing' ? t('pictureMissing') : t('pictureTemporary')}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="rounded-2xl border border-border p-3">
                  <p className="text-sm font-semibold text-foreground/80">{t('importCheck')}</p>
                  {!check ? (
                    <p className="mt-1 text-sm text-muted-foreground">{t('notChecked')}</p>
                  ) : (
                    <>
                      <p className={cn('mt-1 flex items-center gap-2 text-sm', errors.length ? 'text-warning-ink' : 'text-success')}>
                        {errors.length ? <AlertTriangle className="h-4 w-4" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
                        {errors.length ? t('importErrors', { count: errors.length }) : t('importOk')}
                        {warnings.length > 0 && <span className="text-muted-foreground">· {t('importWarnings', { count: warnings.length })}</span>}
                      </p>
                      {check.proposed.length > 0 && (
                        <p className="mt-1 flex items-start gap-2 text-sm text-primary">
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
                          <summary className="cursor-pointer text-sm font-medium text-primary">Issues</summary>
                          <ul dir="ltr" className="mt-2 max-h-56 space-y-1 overflow-y-auto text-xs text-muted-foreground">
                            {[...check.issues, ...check.proposed_issues].map((i, n) => (
                              <li key={n}>
                                <span className={i.level === 'error' ? 'font-semibold text-warning-ink' : 'text-muted-foreground'}>{i.level}</span>{' '}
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
              {lesson && (
                <button
                  type="button"
                  onClick={exportLessonNotes}
                  disabled={!lessonNoteKeys.length}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
                >
                  <Download className="h-4 w-4" aria-hidden /> {t('exportLessonNotes')} ({lessonNoteKeys.length})
                </button>
              )}
              <button
                type="button"
                onClick={exportNotes}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold',
                  lesson ? 'border border-border text-foreground/80 hover:bg-muted' : 'bg-cinema text-white hover:bg-cinema'
                )}
              >
                <Download className="h-4 w-4" aria-hidden /> {lesson ? t('exportAllNotes') : t('exportNotes')} ({Object.keys(notes).length})
              </button>
              <span className="text-xs text-muted-foreground">{store.available() ? t('notesSaved') : t('storageOff')}</span>
            </div>

            {lesson && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={downloadLessonContent}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground/80 hover:bg-muted"
                >
                  <FileText className="h-4 w-4" aria-hidden /> {t('downloadLessonContent')}
                </button>
                <p className="mt-1 text-xs text-muted-foreground">{t('downloadLessonContentHint')}</p>
              </div>
            )}

            {screen && (
              <details className="mt-5">
                <summary className="cursor-pointer text-sm font-medium text-primary">{t('screenJson')}</summary>
                <pre dir="ltr" className="mt-2 max-h-96 overflow-auto rounded-xl bg-muted/50 p-3 text-xs text-foreground/80">{JSON.stringify(screen, null, 2)}</pre>
              </details>
            )}
            <p className="mt-6 text-xs text-muted-foreground/80">{t('snapshot', { date: COURSE.generated })}</p>
          </aside>
        </div>
      )}
    </>
  );
};
