import React from 'react';
import { useTranslations } from 'next-intl';
import type { ChapterCompletion } from '@/types/course';
import { setAudioClips } from '@/components/course-player/LessonAudio';
import { AUDIO_CLIPS, COURSE, chapterOfLesson } from '../data';
import fixtures from '../../fixtures/proposed-screens.json';
import { CoursePage } from './CoursePage';
import { LessonRoute } from './LessonRoute';
import { ReviewDrawer } from './ReviewDrawer';
import { useLocaleSwitch } from './locale';
import { go, useRoute } from './router';

setAudioClips(AUDIO_CLIPS);

/* eslint-disable @typescript-eslint/no-explicit-any */
const FIXTURES = fixtures as Record<string, { lesson: any; characters: { id: string; name: string }[] }>;

const TopBar: React.FC = () => {
  const tp = useTranslations('preview');
  const { locale, setLocale } = useLocaleSwitch();
  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="container flex h-16 max-w-5xl items-center gap-3">
        <button type="button" onClick={() => go('/')} className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm font-extrabold text-primary-foreground" aria-hidden>
            L
          </span>
          {tp('brand')}
        </button>
        <span className="hidden text-sm text-muted-foreground sm:inline">· {tp('tagline')}</span>
        <button
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
          className="ms-auto rounded-full border px-3 py-1.5 text-sm font-semibold text-foreground/70 hover:bg-muted"
          title={tp('interface')}
        >
          {locale === 'en' ? 'العربية' : 'English'}
        </button>
      </div>
    </header>
  );
};

export const App: React.FC = () => {
  const route = useRoute();

  if (route.page === 'lesson') {
    const lesson = COURSE.lessons[route.lessonId];
    const chapter = chapterOfLesson.get(route.lessonId);
    if (lesson && chapter) {
      return (
        <LessonRoute
          lesson={lesson}
          characters={chapter.characters}
          chapterCompletion={(chapter.completion as ChapterCompletion | null) ?? null}
          onExit={() => go(`/chapter/${chapter.id}`)}
        />
      );
    }
  }

  if (route.page === 'fixture' && FIXTURES[route.name]) {
    const fixture = FIXTURES[route.name]!;
    return <LessonRoute lesson={fixture.lesson} characters={fixture.characters} chapterCompletion={null} onExit={() => go('/')} />;
  }

  return (
    <div className="min-h-dvh bg-background">
      <TopBar />
      <CoursePage level={route.page === 'course' ? route.level : undefined} chapter={route.page === 'course' ? route.chapter : undefined} />
      <ReviewDrawer />
    </div>
  );
};
