import { useFormatter, useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  Clapperboard,
  Flame,
  Gamepad2,
  Globe,
  Headphones,
  Lightbulb,
  MessagesSquare,
  Mic,
  Repeat,
  Sparkles,
  Target,
  Youtube,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { isFeatureEnabled, type FeatureKey } from '@/lib/features';
import { displayLanguageName, endonym } from '@/lib/languages';
import type { CatalogLanguage } from '@/lib/catalog.server';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { SectionHeading } from '@/components/marketing/Sections';

/** A still of a film lesson: the scene, the active subtitle, the phrase and a spoken answer. */
function SceneMock() {
  const t = useTranslations('landing.hero.mock');
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-8 rounded-[2.5rem] bg-primary/30 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-cinema-muted shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 text-xs text-white/60">
          <span>{t('progress')}</span>
          <div className="flex gap-1">
            {[1, 1, 1, 0, 0].map((done, i) => (
              <span key={i} className={cn('h-1.5 w-6 rounded-full', done ? 'bg-reward' : 'bg-white/15')} />
            ))}
          </div>
        </div>
        <div className="relative aspect-video overflow-hidden bg-cinema">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,hsl(var(--reward)/0.35),transparent_55%),radial-gradient(circle_at_75%_70%,hsl(var(--primary)/0.45),transparent_60%)]" />
          <div className="absolute bottom-0 start-[18%] h-[70%] w-[22%] rounded-t-full bg-white/10" />
          <div className="absolute bottom-0 end-[20%] h-[78%] w-[24%] rounded-t-full bg-white/15" />
          <div className="absolute inset-x-4 bottom-3 text-center" dir="ltr" lang="en">
            <span className="rounded-md bg-black/70 px-2 py-1 text-sm font-medium text-white">
              Nice to meet you. <span className="text-reward">I&apos;m new here.</span>
            </span>
          </div>
        </div>
        <div className="space-y-3 p-4">
          <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-reward">{t('phraseLabel')}</p>
            <p className="mt-1 text-lg font-semibold text-white" dir="ltr" lang="en">
              I&apos;m new here.
            </p>
            <p className="text-sm text-white/70">{t('phraseMeaning')}</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
            <Mic className="h-5 w-5 shrink-0" />
            <span className="flex-1 text-sm font-medium">{t('speak')}</span>
            <span className="flex h-5 items-end gap-0.5">
              {[0.5, 1, 0.7, 0.9, 0.4].map((h, i) => (
                <span key={i} className="w-1 animate-pulse rounded-full bg-white/80" style={{ height: `${h * 100}%`, animationDelay: `${i * 120}ms` }} />
              ))}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-success/15 px-4 py-2.5 text-sm font-medium text-success">
            <CheckCircle2 className="h-4 w-4" />
            {t('correct')}
          </div>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  { key: 'watch', icon: Clapperboard },
  { key: 'understand', icon: Brain },
  { key: 'speak', icon: Mic },
  { key: 'review', icon: Repeat },
] as const;

const WAYS: { key: 'course' | 'movies' | 'videos' | 'novels' | 'games'; icon: typeof BookOpen; href: string; feature: FeatureKey }[] = [
  { key: 'course', icon: BookOpen, href: '/courses', feature: 'course' },
  { key: 'movies', icon: Clapperboard, href: '/features', feature: 'movies' },
  { key: 'videos', icon: Youtube, href: '/youtube', feature: 'youtube' },
  { key: 'novels', icon: Headphones, href: '/novels', feature: 'novels' },
  { key: 'games', icon: Gamepad2, href: '/features', feature: 'games' },
];

const MOTIVATION = [
  { key: 'streak', icon: Flame, tone: 'bg-streak/10 text-streak' },
  { key: 'xp', icon: Sparkles, tone: 'bg-reward/15 text-reward-ink' },
  { key: 'goals', icon: Target, tone: 'bg-success/10 text-success' },
  { key: 'achievements', icon: Award, tone: 'bg-primary/10 text-primary' },
] as const;

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

const FAQ = ['free', 'level', 'languages', 'devices', 'speaking'] as const;

export function Landing({ catalog }: { catalog: CatalogLanguage[] }) {
  const t = useTranslations('landing');
  const locale = useLocale();
  const format = useFormatter();
  const ways = WAYS.filter((w) => isFeatureEnabled(w.feature));
  const nameOf = (code: string) => displayLanguageName(locale, code);
  const live = catalog.filter((l) => l.status === 'live');
  const liveNames = format.list(live.map((l) => nameOf(l.code)), { type: 'conjunction' });
  const interfaceNames = format.list(routing.locales.map((l) => endonym(l)), { type: 'conjunction' });

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-cinema text-cinema-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.4),transparent_60%)]" />
        <div className="container relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm ring-1 ring-inset ring-white/15">
              <Sparkles className="h-4 w-4 text-reward" />
              {t('hero.badge')}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {t('hero.title')} <span className="text-reward">{t('hero.titleAccent')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">{t('hero.body')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className={buttonVariants({ size: 'lg', className: 'shadow-glow' })}>
                {t('hero.primaryCta')}
                <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </Link>
              <a href="#how-it-works" className={buttonVariants({ variant: 'inverse', size: 'lg' })}>
                {t('hero.secondaryCta')}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              {(['realScenes', 'guided', 'yourLanguage'] as const).map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" aria-hidden />
                  {t(`hero.points.${k}`)}
                </li>
              ))}
            </ul>
          </div>
          <SceneMock />
        </div>
      </section>

      {/* Languages, from the live catalogue */}
      {catalog.length > 0 && (
        <section className="border-b bg-card">
          <div className="container py-14">
            <SectionHeading eyebrow={t('languages.eyebrow')} title={t('languages.title')} body={t('languages.body')} />
            {/* Equal-width columns, centred however many languages there are; cards share one layout and height. */}
            <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 justify-center gap-4 sm:[grid-template-columns:repeat(auto-fit,minmax(15rem,18rem))]">
              {catalog.map((lang) => {
                const name = nameOf(lang.code);
                const own = endonym(lang.code);
                // "Available" only when there is a course to start; a live language without levels yet is coming.
                const status = lang.status === 'live' && lang.levels.length === 0 ? 'coming_soon' : lang.status;
                const content = (
                  <>
                    <div className="flex items-start gap-3">
                      <LanguageMark code={lang.code} size="lg" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{name}</p>
                        <p className="truncate text-sm text-muted-foreground" lang={lang.code}>
                          {own !== name ? own : '\u00a0'}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          status === 'live' && 'bg-success/10 text-success',
                          status === 'beta' && 'bg-info/10 text-info',
                          status === 'coming_soon' && 'bg-muted text-muted-foreground'
                        )}
                      >
                        {t(`languages.${status}`)}
                      </span>
                    </div>
                    <div className="mt-auto pt-4">
                      {lang.levels.length > 0 ? (
                        <ul className="flex flex-wrap gap-1.5" dir="ltr" aria-label={t('languages.levels', { list: lang.levels.join(', ') })}>
                          {lang.levels.map((level) => (
                            <li key={level} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                              {level}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-muted-foreground">{t('languages.noCourse')}</p>
                      )}
                    </div>
                  </>
                );
                return (
                  <li key={lang.code} className="flex">
                    {status === 'live' ? (
                      <Link
                        href={`/signup?learn=${lang.code}`}
                        aria-label={t('languages.start', { language: name })}
                        className="flex w-full flex-col rounded-2xl border bg-background p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div className="flex w-full flex-col rounded-2xl border border-dashed bg-background/60 p-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* How it works */}
      <section id="how-it-works" className="container scroll-mt-20 py-20">
        <SectionHeading eyebrow={t('how.eyebrow')} title={t('how.title')} body={t('how.body')} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ key, icon: Icon }, i) => (
            <li key={key} className="relative rounded-2xl border bg-card p-6 shadow-soft">
              <span className="absolute end-5 top-5 text-sm font-bold text-muted-foreground/60">{i + 1}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{t(`how.steps.${key}.title`)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(`how.steps.${key}.body`)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Ways to learn */}
      <section className="bg-muted/50 py-20">
        <div className="container">
          <SectionHeading eyebrow={t('ways.eyebrow')} title={t('ways.title')} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map(({ key, icon: Icon, href }) => (
              <Link
                key={key}
                href={href}
                className="group rounded-2xl border bg-card p-6 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <Icon className="h-7 w-7 text-primary" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold group-hover:text-primary">{t(`ways.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`ways.items.${key}.body`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Motivation */}
      <section className="container py-20">
        <SectionHeading eyebrow={t('motivation.eyebrow')} title={t('motivation.title')} body={t('motivation.body')} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOTIVATION.map(({ key, icon: Icon, tone }) => (
            <li key={key} className="rounded-2xl border bg-card p-6 shadow-soft">
              <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl', tone)}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold">{t(`motivation.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(`motivation.items.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Levels */}
      <section className="bg-muted/50 py-20">
        <div className="container">
          <SectionHeading eyebrow={t('levels.eyebrow')} title={t('levels.title')} body={t('levels.body')} />
          <ol className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-5">
            {CEFR.map((code) => {
              const languages = live.filter((l) => l.levels.includes(code));
              const available = languages.length > 0;
              return (
                <li key={code} className={cn('rounded-2xl border p-5 text-center', available ? 'border-primary/40 bg-card shadow-soft' : 'bg-card/60')}>
                  <p className="text-2xl font-extrabold" dir="ltr">
                    {code}
                  </p>
                  <p className="mt-1 text-sm font-medium">{t(`levels.names.${code}`)}</p>
                  <span
                    className={cn(
                      'mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      available ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {available ? t('levels.status.available') : t('levels.status.soon')}
                  </span>
                  {available && catalog.length > 1 && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {t('levels.availableIn', { languages: format.list(languages.map((l) => nameOf(l.code)), { type: 'conjunction' }) })}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Your language */}
      <section className="bg-cinema py-20 text-cinema-foreground">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Globe className="h-10 w-10 text-reward" aria-hidden />
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t('yourLanguage.title')}</h2>
            <p className="mt-4 text-lg text-white/75">{t('yourLanguage.body')}</p>
            <p className="mt-4 text-sm font-medium text-reward">{t('yourLanguage.interfaceIn', { languages: interfaceNames })}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ['explanations', Lightbulb],
                ['feedback', CheckCircle2],
                ['interface', Globe],
                ['culture', MessagesSquare],
              ] as const
            ).map(([k, Icon]) => (
              <li key={k} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <Icon className="h-5 w-5 text-reward" aria-hidden />
                <h3 className="mt-3 font-semibold">{t(`yourLanguage.points.${k}.title`)}</h3>
                <p className="mt-1 text-sm text-white/70">{t(`yourLanguage.points.${k}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container max-w-3xl py-20">
        <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
        <div className="mt-10 divide-y rounded-2xl border bg-card">
          {FAQ.map((k) => (
            <details key={k} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {t(`faq.items.${k}.q`)}
                <span className="text-xl text-muted-foreground transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground">
                {k === 'languages'
                  ? live.length > 0
                    ? t('faq.items.languages.a', { languages: liveNames })
                    : t('faq.items.languages.aNone')
                  : t(`faq.items.${k}.a`)}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <div className="pointer-events-none absolute -start-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">{t('cta.title')}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">{t('cta.body')}</p>
          <Link href="/signup" className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 font-semibold text-primary transition hover:bg-white/90 active:scale-[0.97]">
            {t('cta.button')}
            <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
