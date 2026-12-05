'use client';

import React, { useEffect, useId, useMemo, useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { Download, LogOut, Monitor, Moon, Settings as SettingsIcon, Sun, Trash2, Volume2 } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { LEARNER_STATS_KEY } from '@/contexts/RewardsContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { speakOptions } from '@/lib/languageAvailability';
import { displayLanguageName } from '@/lib/languages';
import { isCefr } from '@/lib/learnerLabels';
import { playSfx } from '@/lib/experience/sfx';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { Field, Input, Select } from '@/components/ui/Input';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { PageHeader } from '@/components/ui/PageHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Skeleton } from '@/components/ui/Skeleton';
import { Switch } from '@/components/ui/Switch';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import type { Language, Level, UserLanguageProfile } from '@/types';

type Tab = 'profile' | 'learning' | 'experience' | 'account';
const TABS: Tab[] = ['profile', 'learning', 'experience', 'account'];
const GOAL_PRESETS = [5, 10, 15, 30] as const;

const refId = (value: string | { _id: string } | undefined | null): string => (typeof value === 'object' && value !== null ? value._id : value || '');

export const Settings: React.FC = () => {
  const t = useTranslations('settings');
  const [tab, setTab] = useState<Tab>('profile');

  // Deep links: /settings#experience opens that tab.
  useEffect(() => {
    const hash = window.location.hash.slice(1) as Tab;
    if (TABS.includes(hash)) setTab(hash);
  }, []);

  return (
    <div className="container max-w-3xl py-8 sm:py-10">
      <PageHeader icon={<SettingsIcon />} title={t('title')} description={t('subtitle')} />
      <Tabs
        label={t('title')}
        value={tab}
        onChange={(v) => {
          setTab(v);
          history.replaceState(null, '', `#${v}`);
        }}
        items={TABS.map((value) => ({ value, label: t(`tabs.${value}`) }))}
        className="mb-6"
      />
      {tab === 'profile' && <ProfileTab />}
      {tab === 'learning' && <LearningTab />}
      {tab === 'experience' && <ExperienceTab />}
      {tab === 'account' && <AccountTab />}
    </div>
  );
};

/** Shared reference data for the profile and learning tabs. */
function useReference() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [profiles, setProfiles] = useState<UserLanguageProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    Promise.all([api.getLanguages(), api.getLevels(), api.getMyLanguageProfiles().catch(() => null)])
      .then(([langs, levs, profs]) => {
        setLanguages(langs.data ?? []);
        setLevels([...(levs.data ?? [])].sort((a, b) => a.position - b.position));
        setProfiles(profs?.data ?? []);
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);
  return { languages, levels, profiles, setProfiles, loading, failed };
}

function SaveBar({ dirty, saving, onSave, onDiscard }: { dirty: boolean; saving: boolean; onSave: () => void; onDiscard: () => void }) {
  const t = useTranslations('settings');
  if (!dirty) return null;
  return (
    <div className="sticky bottom-24 z-10 mt-6 flex animate-fade-up items-center justify-between gap-3 rounded-2xl border bg-popover p-3 ps-5 shadow-lift lg:bottom-6">
      <p className="text-sm font-medium">{t('unsaved')}</p>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={onDiscard} disabled={saving}>
          {t('discard')}
        </Button>
        <Button size="sm" onClick={onSave} loading={saving}>
          {saving ? t('saving') : t('save')}
        </Button>
      </div>
    </div>
  );
}

function ProfileTab() {
  const t = useTranslations('settings');
  const locale = useLocale();
  const format = useFormatter();
  const { user, refreshUser } = useAuth();
  const { success, error } = useToast();
  const { languages, loading } = useReference();
  const [name, setName] = useState(user?.name ?? '');
  const [nativeId, setNativeId] = useState(user?.source_language_id ?? '');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    setName(user?.name ?? '');
    setNativeId(user?.source_language_id ?? '');
  }, [user?.name, user?.source_language_id]);

  const dirty = !!user && (name.trim() !== (user.name ?? '') || nativeId !== (user.source_language_id ?? ''));

  const save = async () => {
    if (nativeId && nativeId === user?.target_language_id) return error(t('toast.sameLanguage'));
    setSaving(true);
    try {
      await api.updateCurrentUser({ name: name.trim(), source_language_id: nativeId });
      await refreshUser();
      success(t('toast.profileSaved'));
    } catch {
      error(t('toast.profileFailed'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Skeleton className="h-72 rounded-2xl" />;

  return (
    <>
      <Card className="space-y-5 p-6">
        <Field label={t('profile.name')}>
          {(p) => <Input {...p} value={name} onChange={(e) => setName(e.target.value)} placeholder={t('profile.namePlaceholder')} autoComplete="name" />}
        </Field>
        <Field label={t('profile.email')} hint={t('profile.emailHint')}>
          {(p) => <Input {...p} value={user?.email ?? ''} readOnly disabled dir="ltr" className="rtl:text-end" />}
        </Field>
        <Field label={t('profile.nativeLanguage')} hint={t('profile.nativeHint')}>
          {(p) => (
            <Select {...p} value={nativeId} onChange={(e) => setNativeId(e.target.value)}>
              <option value="">{t('profile.nativePlaceholder')}</option>
              {speakOptions(languages, user?.source_language_id)
                .filter((l) => l._id !== user?.target_language_id)
                .map((l) => (
                  <option key={l._id} value={l._id}>
                    {displayLanguageName(locale, l.abbreviation, l.name)}
                  </option>
                ))}
            </Select>
          )}
        </Field>
        {user?.createdAt && (
          <p className="text-sm text-muted-foreground">{t('profile.memberSince', { date: format.dateTime(new Date(user.createdAt), { dateStyle: 'long' }) })}</p>
        )}
      </Card>
      <SaveBar
        dirty={dirty}
        saving={saving}
        onSave={save}
        onDiscard={() => {
          setName(user?.name ?? '');
          setNativeId(user?.source_language_id ?? '');
        }}
      />
    </>
  );
}

function LearningTab() {
  const t = useTranslations('settings');
  const tLevels = useTranslations('course.levels');
  const locale = useLocale();
  const { user, refreshUser } = useAuth();
  const { languages: allLanguages } = useLanguagePrefs();
  const { success, error } = useToast();
  const queryClient = useQueryClient();
  const { levels, profiles, setProfiles, loading } = useReference();
  const current = user?.target_language_id ?? '';

  // Courses the learner has: the current one plus every language with a profile.
  const courses = useMemo(() => {
    const ids = new Set([current, ...profiles.map((p) => refId(p.target_language_id))].filter(Boolean));
    return [...ids].map((id) => allLanguages.find((l) => l._id === id)).filter((l): l is Language => !!l);
  }, [current, profiles, allLanguages]);

  const savedLevels = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of profiles) map[refId(p.target_language_id)] = refId(p.level_id);
    if (current) map[current] = user?.level_id ?? map[current] ?? '';
    return map;
  }, [profiles, current, user?.level_id]);
  const savedGoal = profiles.find((p) => refId(p.target_language_id) === current)?.daily_goal_minutes ?? 15;

  const [courseLevels, setCourseLevels] = useState<Record<string, string>>({});
  const [goal, setGoal] = useState(15);
  const [saving, setSaving] = useState(false);
  useEffect(() => setCourseLevels(savedLevels), [savedLevels]);
  useEffect(() => setGoal(savedGoal), [savedGoal]);

  const dirty = goal !== savedGoal || Object.keys(courseLevels).some((id) => courseLevels[id] !== savedLevels[id]);
  const levelName = (l: Level) => (isCefr(l.abbreviation) && l.abbreviation !== 'C2' ? tLevels(`${l.abbreviation}.name` as 'A1.name') : l.name);
  const currentLanguage = allLanguages.find((l) => l._id === current);
  const currentName = currentLanguage ? displayLanguageName(locale, currentLanguage.abbreviation, currentLanguage.name) : '';

  const save = async () => {
    if (current && !courseLevels[current]) return error(t('toast.levelRequired'));
    setSaving(true);
    try {
      const changed = Object.entries(courseLevels).filter(([id, level]) => level && level !== savedLevels[id]);
      await Promise.all(
        changed.map(([id, level]) =>
          id === current ? api.updateCurrentUser({ level_id: level }) : api.updateMyLanguageProfile(id, { level_id: level })
        )
      );
      if (current && goal !== savedGoal) await api.updateMyLanguageProfile(current, { daily_goal_minutes: goal });
      const fresh = await api.getMyLanguageProfiles().catch(() => null);
      if (fresh?.data) setProfiles(fresh.data);
      await refreshUser();
      void queryClient.invalidateQueries({ queryKey: LEARNER_STATS_KEY });
      void queryClient.invalidateQueries({ queryKey: ['course-levels'] });
      success(goal !== savedGoal && changed.length === 0 ? t('toast.goalSaved') : t('toast.profileSaved'));
    } catch {
      error(t('toast.profileFailed'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Skeleton className="h-96 rounded-2xl" />;

  return (
    <>
      <Card className="p-6">
        <h2 className="font-semibold">{t('learning.goalTitle')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('learning.goalHint', { language: currentName })}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label={t('learning.goalTitle')}>
          {GOAL_PRESETS.map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={goal === m}
              onClick={() => setGoal(m)}
              className={
                goal === m
                  ? 'rounded-2xl border-2 border-primary bg-primary/5 p-3 text-start'
                  : 'rounded-2xl border-2 border-border p-3 text-start transition-colors hover:border-primary/40'
              }
            >
              <span className="block text-lg font-bold tabular-nums">{t('minutes', { count: m })}</span>
              <span className="text-sm text-muted-foreground">{t(`learning.goalPresets.${m}`)}</span>
            </button>
          ))}
        </div>
        <label className="mt-4 flex items-center gap-4">
          <span className="w-20 shrink-0 text-sm text-muted-foreground">{t('learning.goalCustom')}</span>
          <input
            type="range"
            min={5}
            max={120}
            step={5}
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="flex-1 accent-primary"
            aria-valuetext={t('minutes', { count: goal })}
          />
          <span className="w-16 text-end text-sm font-semibold tabular-nums">{t('minutes', { count: goal })}</span>
        </label>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-semibold">{t('learning.title')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('learning.levelsHint')}</p>
        <ul className="mt-4 space-y-4">
          {courses.map((lang) => {
            const name = displayLanguageName(locale, lang.abbreviation, lang.name);
            return (
              <li key={lang._id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-3">
                  <LanguageMark code={lang.abbreviation} />
                  <span className="font-medium">{t('learning.courseLevel', { language: name })}</span>
                  {lang._id === current && <Badge>{t('learning.current')}</Badge>}
                </span>
                <div className="sm:w-64">
                  <Select
                    aria-label={t('learning.courseLevel', { language: name })}
                    value={courseLevels[lang._id] ?? ''}
                    onChange={(e) => setCourseLevels((c) => ({ ...c, [lang._id]: e.target.value }))}
                  >
                    <option value="">{t('learning.levelPlaceholder')}</option>
                    {levels.map((l) => (
                      <option key={l._id} value={l._id}>
                        {l.abbreviation} · {levelName(l)}
                      </option>
                    ))}
                  </Select>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
      <SaveBar
        dirty={dirty}
        saving={saving}
        onSave={save}
        onDiscard={() => {
          setCourseLevels(savedLevels);
          setGoal(savedGoal);
        }}
      />
    </>
  );
}

function SettingRow({ title, hint, children }: { title: string; hint?: string; children: (ids: { labelId: string; hintId?: string }) => React.ReactNode }) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-6 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p id={`${id}-l`} className="font-medium">
          {title}
        </p>
        {hint && (
          <p id={`${id}-h`} className="mt-0.5 text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
      <div className="shrink-0">{children({ labelId: `${id}-l`, hintId: hint ? `${id}-h` : undefined })}</div>
    </div>
  );
}

function ExperienceTab() {
  const t = useTranslations('settings.experience');
  const { prefs, setPref } = useExperience();
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{t('deviceHint')}</p>
      <Card className="divide-y p-6">
        <SettingRow title={t('sound')} hint={t('soundHint')}>
          {({ labelId, hintId }) => (
            <Switch checked={prefs.sound} onCheckedChange={(v) => setPref('sound', v)} aria-labelledby={labelId} aria-describedby={hintId} />
          )}
        </SettingRow>
        {prefs.sound && (
          <div className="flex items-center gap-4 py-4">
            <span className="w-20 shrink-0 text-sm text-muted-foreground">{t('volume')}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={prefs.volume}
              onChange={(e) => setPref('volume', Number(e.target.value))}
              onPointerUp={() => playSfx('correct')}
              onKeyUp={() => playSfx('tap')}
              className="flex-1 accent-primary"
              aria-label={t('volume')}
              aria-valuetext={`${Math.round(prefs.volume * 100)}%`}
            />
            <Button variant="outline" size="sm" onClick={() => playSfx('complete')}>
              <Volume2 className="h-4 w-4" aria-hidden />
              {t('test')}
            </Button>
          </div>
        )}
        <SettingRow title={t('haptics')} hint={t('hapticsHint')}>
          {({ labelId, hintId }) => (
            <Switch checked={prefs.haptics} onCheckedChange={(v) => setPref('haptics', v)} aria-labelledby={labelId} aria-describedby={hintId} />
          )}
        </SettingRow>
        <SettingRow title={t('autoplay')} hint={t('autoplayHint')}>
          {({ labelId, hintId }) => (
            <Switch checked={prefs.autoplayAudio} onCheckedChange={(v) => setPref('autoplayAudio', v)} aria-labelledby={labelId} aria-describedby={hintId} />
          )}
        </SettingRow>
      </Card>

      <Card className="space-y-6 p-6">
        <div>
          <p className="mb-3 font-medium">{t('theme')}</p>
          <SegmentedControl
            label={t('theme')}
            value={prefs.theme}
            onChange={(v) => setPref('theme', v)}
            className="w-full sm:w-auto"
            options={[
              { value: 'system', label: t('themes.system'), icon: <Monitor className="h-4 w-4" aria-hidden /> },
              { value: 'light', label: t('themes.light'), icon: <Sun className="h-4 w-4" aria-hidden /> },
              { value: 'dark', label: t('themes.dark'), icon: <Moon className="h-4 w-4" aria-hidden /> },
            ]}
          />
        </div>
        <div>
          <p className="font-medium">{t('motion')}</p>
          <p className="mb-3 mt-0.5 text-sm text-muted-foreground">{t('motionHint')}</p>
          <SegmentedControl
            label={t('motion')}
            value={prefs.motion}
            onChange={(v) => setPref('motion', v)}
            className="w-full sm:w-auto"
            options={[
              { value: 'system', label: t('motions.system') },
              { value: 'reduced', label: t('motions.reduced') },
              { value: 'full', label: t('motions.full') },
            ]}
          />
        </div>
        <div>
          <p className="mb-3 font-medium">{t('textSize')}</p>
          <SegmentedControl
            label={t('textSize')}
            value={prefs.textSize}
            onChange={(v) => setPref('textSize', v)}
            className="w-full sm:w-auto"
            options={[
              { value: 'md', label: <span className="text-sm">{t('textSizes.md')}</span> },
              { value: 'lg', label: <span className="text-base">{t('textSizes.lg')}</span> },
              { value: 'xl', label: <span className="text-lg">{t('textSizes.xl')}</span> },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}

function AccountTab() {
  const t = useTranslations('settings');
  const { logout } = useAuth();
  const router = useRouter();
  const { success, error } = useToast();
  const [exporting, setExporting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const download = async () => {
    setExporting(true);
    try {
      const res = await api.exportMyData();
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `languacinema-my-data-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      success(t('toast.exportReady'));
    } catch {
      error(t('toast.exportFailed'));
    } finally {
      setExporting(false);
    }
  };

  const remove = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await api.deleteMyAccount(password);
      await logout().catch(() => undefined);
      success(t('toast.deleted'));
      router.replace('/');
    } catch (e: unknown) {
      setDeleteError((e as { message?: string })?.message || t('toast.deleteFailed'));
      setDeleting(false);
    }
  };

  const signOut = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">{t('account.exportTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('account.exportBody')}</p>
        </div>
        <Button variant="outline" onClick={download} loading={exporting}>
          {!exporting && <Download className="h-4 w-4" aria-hidden />}
          {t('account.exportButton')}
        </Button>
      </Card>
      <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">{t('account.signOutTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('account.signOutBody')}</p>
        </div>
        <Button variant="outline" onClick={signOut}>
          <LogOut className="h-4 w-4" aria-hidden />
          {t('account.signOut')}
        </Button>
      </Card>
      <Card className="flex flex-col gap-4 border-destructive/30 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-destructive">{t('account.deleteTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('account.deleteBody')}</p>
        </div>
        <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
          <Trash2 className="h-4 w-4" aria-hidden />
          {t('account.deleteButton')}
        </Button>
      </Card>

      <Dialog
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
          setPassword('');
          setDeleteError(null);
        }}
        title={t('account.deleteConfirmTitle')}
        description={t('account.deleteConfirmBody')}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)} disabled={deleting}>
              {t('account.cancel')}
            </Button>
            <Button variant="destructive" onClick={remove} loading={deleting} disabled={!password}>
              {t('account.deleteConfirm')}
            </Button>
          </>
        }
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (password) void remove();
          }}
        >
          <Field label={t('account.password')} error={deleteError}>
            {(p) => <Input {...p} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} data-autofocus />}
          </Field>
        </form>
      </Dialog>
    </div>
  );
}
