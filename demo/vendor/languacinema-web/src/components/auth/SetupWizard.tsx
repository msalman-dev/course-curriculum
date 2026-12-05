'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, Check, Eye, EyeOff } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useFeedback } from '@/contexts/ExperienceContext';
import { learnOptions, speakOptions } from '@/lib/languageAvailability';
import { displayLanguageName, endonym } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Input';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { ProgressBar } from '@/components/ui/Progress';
import { Logo } from '@/components/brand/Logo';
import type { Language, Level } from '@/types';

export interface SetupChoices {
  targetLanguageId: string;
  sourceLanguageId: string;
  levelId: string;
  dailyMinutes: number;
}

export interface AccountDetails {
  name: string;
  email: string;
  password: string;
}

type Step = 'learn' | 'speak' | 'level' | 'goal' | 'account';

const GOALS = [5, 10, 15, 30] as const;

/**
 * Getting started, one question per screen: what to learn, what you speak, your level, a
 * daily goal, then (when signing up) the account. One Continue button moves forward.
 */
export function SetupWizard({
  languages,
  levels,
  initial,
  withAccount,
  busy,
  onFinish,
  footer,
}: {
  languages: Language[];
  levels: Level[];
  initial?: Partial<SetupChoices> & { learnCode?: string | null };
  withAccount: boolean;
  busy: boolean;
  onFinish: (choices: SetupChoices, account: AccountDetails | null) => void;
  footer?: React.ReactNode;
}) {
  const t = useTranslations('auth.setup');
  const tAuth = useTranslations('auth');
  const tLevels = useTranslations('landing.levels.names');
  const locale = useLocale();
  const feedback = useFeedback();
  const steps: Step[] = withAccount ? ['learn', 'speak', 'level', 'goal', 'account'] : ['learn', 'speak', 'level', 'goal'];
  const [step, setStep] = useState<Step>('learn');

  const learnable = useMemo(() => learnOptions(languages, { isAdmin: false, currentId: initial?.targetLanguageId }), [languages, initial?.targetLanguageId]);
  const [choices, setChoices] = useState<SetupChoices>({
    targetLanguageId: initial?.targetLanguageId ?? '',
    sourceLanguageId: initial?.sourceLanguageId ?? '',
    levelId: initial?.levelId ?? '',
    dailyMinutes: initial?.dailyMinutes ?? 10,
  });
  const [account, setAccount] = useState<AccountDetails>({ name: '', email: '', password: '' });
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Sensible defaults once the reference data is in: the language from ?learn=, the only
  // open course, the interface language as "I speak", and the first level.
  useEffect(() => {
    setChoices((c) => {
      const next = { ...c };
      if (!next.targetLanguageId) {
        const fromLink = initial?.learnCode && learnable.find((o) => o.selectable && o.language.abbreviation.toLowerCase() === initial.learnCode);
        const only = learnable.filter((o) => o.selectable);
        next.targetLanguageId = fromLink ? fromLink.language._id : only.length === 1 ? only[0]!.language._id : '';
      }
      if (!next.sourceLanguageId) {
        const mine = speakOptions(languages).find((l) => l.abbreviation.toLowerCase() === locale && l._id !== next.targetLanguageId);
        next.sourceLanguageId = mine?._id ?? '';
      }
      if (!next.levelId && levels[0]) next.levelId = levels[0]._id;
      return next;
    });
  }, [languages, levels, learnable, locale, initial?.learnCode]);

  const target = languages.find((l) => l._id === choices.targetLanguageId);
  const nameOf = (l?: Language | null) => (l ? displayLanguageName(locale, l.abbreviation, l.name) : '');
  const levelName = (l: Level) => (['A1', 'A2', 'B1', 'B2', 'C1'].includes(l.abbreviation) ? tLevels(l.abbreviation as 'A1') : l.name);

  const index = steps.indexOf(step);
  const valid = (() => {
    switch (step) {
      case 'learn':
        return !!choices.targetLanguageId;
      case 'speak':
        return !!choices.sourceLanguageId && choices.sourceLanguageId !== choices.targetLanguageId;
      case 'level':
        return !!choices.levelId;
      case 'goal':
        return choices.dailyMinutes >= 5;
      case 'account':
        return account.name.trim().length > 0 && /\S+@\S+\.\S+/.test(account.email) && account.password.length >= 6 && agreed;
    }
  })();

  const next = () => {
    if (!valid) return;
    if (index < steps.length - 1) {
      feedback.whoosh();
      setStep(steps[index + 1]!);
      window.scrollTo({ top: 0 });
    } else {
      onFinish(choices, withAccount ? { ...account, name: account.name.trim(), email: account.email.trim() } : null);
    }
  };

  const pick = <K extends keyof SetupChoices>(key: K, value: SetupChoices[K]) => {
    feedback.select();
    setChoices((c) => ({ ...c, [key]: value }));
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-5 py-3">
          {index > 0 ? (
            <button
              type="button"
              onClick={() => setStep(steps[index - 1]!)}
              aria-label={t('back')}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            </button>
          ) : (
            <Link href="/" className="shrink-0" aria-label={tAuth('fields.homeLink')}>
              <Logo showWordmark={false} />
            </Link>
          )}
          <ProgressBar value={((index + 1) / steps.length) * 100} label={t('stepOf', { current: index + 1, total: steps.length })} className="flex-1" />
          <span className="w-12 text-end text-xs font-medium tabular-nums text-muted-foreground">
            {index + 1}/{steps.length}
          </span>
        </div>
      </header>

      <form
        className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pb-8 pt-8"
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <div key={step} className="flex-1 animate-fade-up">
          {step === 'learn' && (
            <StepIntro title={t('learn.title')} body={t('learn.body')}>
              {learnable.length === 0 ? (
                <p className="rounded-2xl border border-dashed p-5 text-muted-foreground">{t('learn.none')}</p>
              ) : (
                <ChoiceList label={t('learn.title')}>
                  {learnable.map(({ language, selectable, badge }) => (
                    <ChoiceCard
                      key={language._id}
                      selected={choices.targetLanguageId === language._id}
                      disabled={!selectable}
                      onSelect={() => pick('targetLanguageId', language._id)}
                      icon={<LanguageMark code={language.abbreviation} size="lg" />}
                      title={nameOf(language)}
                      body={endonym(language.abbreviation) !== nameOf(language) ? endonym(language.abbreviation) : undefined}
                      bodyLang={language.abbreviation.toLowerCase()}
                      badge={badge === 'coming_soon' ? t('learn.soon') : undefined}
                    />
                  ))}
                </ChoiceList>
              )}
            </StepIntro>
          )}

          {step === 'speak' && (
            <StepIntro title={t('speak.title')} body={t('speak.body')}>
              <ChoiceList label={t('speak.title')}>
                {speakOptions(languages)
                  .filter((l) => l._id !== choices.targetLanguageId)
                  .map((language) => (
                    <ChoiceCard
                      key={language._id}
                      selected={choices.sourceLanguageId === language._id}
                      onSelect={() => pick('sourceLanguageId', language._id)}
                      icon={<LanguageMark code={language.abbreviation} size="lg" />}
                      title={endonym(language.abbreviation, language.name)}
                      titleLang={language.abbreviation.toLowerCase()}
                      body={endonym(language.abbreviation) !== nameOf(language) ? nameOf(language) : undefined}
                    />
                  ))}
              </ChoiceList>
            </StepIntro>
          )}

          {step === 'level' && (
            <StepIntro title={t('level.title', { language: nameOf(target) })} body={t('level.body')}>
              <ChoiceList label={t('level.title', { language: nameOf(target) })}>
                {levels.map((level) => (
                  <ChoiceCard
                    key={level._id}
                    selected={choices.levelId === level._id}
                    onSelect={() => pick('levelId', level._id)}
                    icon={
                      <span className="grid h-10 w-11 place-items-center rounded-lg bg-primary/10 text-sm font-extrabold text-primary" dir="ltr">
                        {level.abbreviation}
                      </span>
                    }
                    title={levelName(level)}
                    body={t.has(`level.hints.${level.abbreviation}` as 'level.hints.A1') ? t(`level.hints.${level.abbreviation}` as 'level.hints.A1') : level.description}
                  />
                ))}
              </ChoiceList>
            </StepIntro>
          )}

          {step === 'goal' && (
            <StepIntro title={t('goal.title')} body={t('goal.body')}>
              <ChoiceList label={t('goal.title')}>
                {GOALS.map((minutes) => (
                  <ChoiceCard
                    key={minutes}
                    selected={choices.dailyMinutes === minutes}
                    onSelect={() => pick('dailyMinutes', minutes)}
                    icon={
                      <span className="grid h-10 w-11 place-items-center rounded-lg bg-success/10 text-sm font-extrabold tabular-nums text-success">{minutes}</span>
                    }
                    title={t(`goal.options.${minutes}`)}
                    body={t('goal.minutes', { count: minutes })}
                  />
                ))}
              </ChoiceList>
            </StepIntro>
          )}

          {step === 'account' && (
            <StepIntro title={t('account.title')} body={t('account.body')}>
              <div className="space-y-4">
                <Field label={tAuth('fields.name')}>
                  {(p) => (
                    <Input
                      {...p}
                      autoComplete="name"
                      placeholder={tAuth('fields.namePlaceholder')}
                      value={account.name}
                      onChange={(e) => setAccount((a) => ({ ...a, name: e.target.value }))}
                      className="h-12 text-base"
                      data-autofocus
                    />
                  )}
                </Field>
                <Field label={tAuth('fields.email')}>
                  {(p) => (
                    <Input
                      {...p}
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      placeholder={tAuth('fields.emailPlaceholder')}
                      value={account.email}
                      onChange={(e) => setAccount((a) => ({ ...a, email: e.target.value }))}
                      className="h-12 text-base rtl:text-end"
                    />
                  )}
                </Field>
                <Field label={tAuth('fields.password')} hint={tAuth('signup.passwordPlaceholder')}>
                  {(p) => (
                    <div className="relative">
                      <Input
                        {...p}
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={account.password}
                        onChange={(e) => setAccount((a) => ({ ...a, password: e.target.value }))}
                        className="h-12 pe-12 text-base"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? t('account.hidePassword') : t('account.showPassword')}
                        aria-pressed={showPassword}
                        className="absolute end-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
                      </button>
                    </div>
                  )}
                </Field>
                <label className="flex items-start gap-3 rounded-xl p-1 text-sm text-muted-foreground">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" />
                  <span>
                    {tAuth.rich('signup.agree', {
                      terms: (c) => (
                        <Link href="/terms" className="text-primary hover:underline">
                          {c}
                        </Link>
                      ),
                      privacy: (c) => (
                        <Link href="/privacy" className="text-primary hover:underline">
                          {c}
                        </Link>
                      ),
                    })}
                  </span>
                </label>
              </div>
            </StepIntro>
          )}
        </div>

        <div className="sticky bottom-0 -mx-5 mt-8 bg-gradient-to-t from-background via-background to-background/0 px-5 pt-6 pb-safe-4">
          <Button type="submit" size="xl" disabled={!valid} loading={busy && index === steps.length - 1}>
            {index < steps.length - 1 ? t('continue') : withAccount ? tAuth('signup.submit') : t('save')}
          </Button>
          {footer && <div className="mt-4 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </form>
    </div>
  );
}

function StepIntro({ title, body, children }: { title: string; body?: string; children: React.ReactNode }) {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {body && <p className="mt-2 text-muted-foreground">{body}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function ChoiceList({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-3">
      {children}
    </div>
  );
}

function ChoiceCard({
  selected,
  disabled,
  onSelect,
  icon,
  title,
  titleLang,
  body,
  bodyLang,
  badge,
}: {
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  titleLang?: string;
  body?: string | null;
  bodyLang?: string;
  badge?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        'flex w-full items-center gap-4 rounded-2xl border-2 bg-card p-4 text-start transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50',
        selected ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/40'
      )}
    >
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold" lang={titleLang}>
          {title}
        </span>
        {body && (
          <span className="block text-sm text-muted-foreground" lang={bodyLang}>
            {body}
          </span>
        )}
      </span>
      {badge && <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">{badge}</span>}
      <span
        className={cn(
          'grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-all',
          selected ? 'animate-pop border-primary bg-primary text-primary-foreground' : 'border-input'
        )}
        aria-hidden
      >
        {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
    </button>
  );
}
