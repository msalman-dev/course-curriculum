import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, ChevronDown, ClipboardCheck, Clock, Headphones, Lock, Mic, Play, Sparkles, X } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { COURSE, LEVELS, type ChapterEntry, type LessonEntry } from '../data';
import { go } from './router';
import { store } from './storage';

// The learner course page, modelled on the app's web/src/views/Stories.tsx (level picker, level
// card, chapters as modules with their lesson rows). Data comes from the curriculum files instead
// of the API; outline-only lessons show as "Coming soon" and can't be opened.

const LessonRow: React.FC<{ lesson: LessonEntry }> = ({ lesson }) => {
  const t = useTranslations('course');
  const tc = useTranslations('common');
  const tp = useTranslations('preview');
  const finished = !!store.get().finished[lesson.id];
  const locked = !lesson.full;
  return (
    <div className={cn('p-3 sm:p-4 transition-colors', locked ? 'opacity-60' : 'hover:bg-muted/30')}>
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex-shrink-0">
          {finished ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
          ) : locked ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <Lock className="h-5 w-5 text-foreground/40" />
            </div>
          ) : lesson.kind === 'checkpoint' ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-300 bg-amber-50">
              <ClipboardCheck className="h-5 w-5 text-amber-600" />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-muted">
              <Play className="h-5 w-5 text-foreground/60" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold sm:text-lg">
              <bdi dir="auto">{lesson.title}</bdi>
            </h3>
            {lesson.kind === 'checkpoint' && <Badge variant="warning">{tp('checkpoint')}</Badge>}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {locked ? (
              <span>{tp('outlineOnly')}</span>
            ) : (
              <>
                {lesson.minutes && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden />
                    {tc('minutes', { count: lesson.minutes })}
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-green-600" aria-label={t('lesson.hasAudio')} />
                  <Mic className="h-4 w-4 text-blue-600" aria-hidden />
                </span>
              </>
            )}
          </div>
          {lesson.outcome && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              <bdi dir="auto">{lesson.outcome}</bdi>
            </p>
          )}
        </div>
        <div className="flex-shrink-0">
          <Button size="sm" disabled={locked} onClick={() => go(`/${lesson.id}`)} className={finished ? 'bg-green-600 hover:bg-green-700' : ''}>
            {locked ? tp('comingSoon') : finished ? t('lesson.review') : t('lesson.start')}
          </Button>
        </div>
      </div>
    </div>
  );
};

const ChapterModule: React.FC<{ chapter: ChapterEntry }> = ({ chapter }) => {
  const t = useTranslations('course');
  const tp = useTranslations('preview');
  const done = chapter.lessons.filter((l) => store.get().finished[l.id]).length;
  return (
    <div id={chapter.id} className={cn('scroll-mt-6 overflow-hidden rounded-xl border bg-card shadow-soft', chapter.rebuilt && 'ring-2 ring-primary/40')}>
      <div className="border-b bg-primary/5 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="mb-1 text-sm font-semibold text-primary">{tp('chapter', { number: chapter.number })}</p>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold sm:text-2xl">
                <bdi dir="auto">{chapter.title}</bdi>
              </h2>
              <Badge dir="ltr">{chapter.level}</Badge>
            </div>
            <p className="text-muted-foreground">
              <bdi dir="auto">{chapter.outcome}</bdi>
            </p>
          </div>
          <div className="shrink-0 sm:text-end">
            <p className="text-sm text-muted-foreground">{t('module.completed', { done, total: chapter.lessons.length })}</p>
            <div className="mt-2 h-2 w-32 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: `${(done / chapter.lessons.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
      <div className="divide-y">
        {chapter.lessons.map((lesson) => (
          <LessonRow key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
};

export const CoursePage: React.FC<{ level?: string; chapter?: string }> = ({ level: routeLevel, chapter: focusChapter }) => {
  const t = useTranslations('course');
  const tp = useTranslations('preview');
  const tc = useTranslations('common');
  const initial = routeLevel && (LEVELS as readonly string[]).includes(routeLevel) ? routeLevel : (store.get().level ?? 'A1');
  const [level, setLevel] = useState(initial);
  const [picker, setPicker] = useState(false);
  const chapters = COURSE.chapters.filter((c) => c.level === level);
  const rebuilt = COURSE.chapters.find((c) => c.rebuilt);
  const totalLessons = chapters.reduce((n, c) => n + c.lessons.length, 0);
  const ready = chapters.reduce((n, c) => n + c.lessons.filter((l) => l.full).length, 0);

  useEffect(() => {
    if (routeLevel && (LEVELS as readonly string[]).includes(routeLevel)) setLevel(routeLevel);
  }, [routeLevel]);
  useEffect(() => {
    store.update((s) => void (s.level = level));
  }, [level]);
  useEffect(() => {
    if (focusChapter) requestAnimationFrame(() => document.getElementById(focusChapter)?.scrollIntoView({ block: 'start' }));
    else window.scrollTo({ top: 0 });
  }, [focusChapter, level]);

  return (
    <div className="container max-w-5xl py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">{t('title', { language: tp('language') })}</h1>
        <p className="text-muted-foreground">{t('subtitle')}</p>
      </div>

      {rebuilt && (
        <div className="mb-8 flex flex-col gap-4 rounded-xl border border-primary/30 bg-primary/5 p-5 sm:flex-row sm:items-center">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-6 w-6" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="font-semibold">{tp('rebuiltTitle')}</p>
            <p className="text-sm text-muted-foreground">
              <bdi dir="ltr">
                {rebuilt.level} · {rebuilt.title}
              </bdi>{' '}
              — {tp('rebuiltBody')}
            </p>
          </div>
          <Button onClick={() => go(`/chapter/${rebuilt.id}`)} className="gap-2">
            {tp('openChapter')} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Button>
        </div>
      )}

      <div className="mb-8">
        <button
          onClick={() => setPicker(true)}
          className="flex w-full items-center gap-4 rounded-xl border bg-card px-4 py-4 shadow-soft transition-colors hover:bg-muted/30 sm:px-6 md:w-auto"
          aria-haspopup="dialog"
          aria-label={t('levelPicker.open')}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10">
            <span className="text-lg font-bold text-primary" dir="ltr">
              {level}
            </span>
          </div>
          <div className="flex-1 text-start">
            <span className="text-lg font-semibold">
              {t(`levels.${level}.name`)} <span dir="ltr">{level}</span>
            </span>
            <p className="text-sm text-muted-foreground">
              {t('levelPicker.chapters', { count: chapters.length })} · {tp('lessonsCount', { count: totalLessons })} · {tp('ready', { count: ready })}
            </p>
          </div>
          <ChevronDown className="h-5 w-5 flex-shrink-0 text-foreground/40" />
        </button>
      </div>

      {picker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setPicker(false)}>
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-hidden rounded-2xl bg-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="level-picker-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b p-6">
              <div>
                <h2 id="level-picker-title" className="text-xl font-bold">
                  {t('levelPicker.title', { language: tp('language') })}
                </h2>
                <p className="text-sm text-muted-foreground">{t('levelPicker.subtitle')}</p>
              </div>
              <button onClick={() => setPicker(false)} className="rounded-full p-2 transition-colors hover:bg-muted" aria-label={tc('close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[60vh] space-y-3 overflow-y-auto p-6">
              {LEVELS.map((code) => {
                const count = COURSE.chapters.filter((c) => c.level === code).length;
                return (
                  <button
                    key={code}
                    onClick={() => {
                      setLevel(code);
                      setPicker(false);
                      go(`/level/${code}`);
                    }}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-xl border-2 p-4 transition-all hover:border-primary/50',
                      code === level ? 'border-primary bg-primary/5' : 'border-muted hover:bg-muted/30'
                    )}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary" dir="ltr">
                      {code}
                    </span>
                    <span className="flex-1 text-start">
                      <span className="block font-semibold">{t(`levels.${code}.name`)}</span>
                      <span className="block text-sm text-muted-foreground">{t('levelPicker.chapters', { count })}</span>
                    </span>
                    {code === level && <CheckCircle2 className="h-5 w-5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {chapters.map((chapter) => (
          <ChapterModule key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </div>
  );
};
