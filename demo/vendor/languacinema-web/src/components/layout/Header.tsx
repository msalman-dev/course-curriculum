'use client';

import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, ChevronDown, LogOut, Menu as MenuIcon, Settings, UserCircle, X } from 'lucide-react';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { Logo } from '@/components/brand/Logo';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/Button';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { Menu, MenuItem, MenuLabel, MenuSeparator, menuItemClass } from '@/components/ui/Menu';
import { cn } from '@/lib/utils';
import { isAdminRole, learnOptions } from '@/lib/languageAvailability';
import { displayLanguageName } from '@/lib/languages';
import { LocaleSwitcher } from './LocaleSwitcher';
import { StreakChip } from './StreakChip';
import { isCurrent, navItems } from './nav';

/** Initials for the avatar button. */
const initials = (name?: string | null) =>
  (name ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => [...w][0])
    .join('')
    .toUpperCase() || '·';

export const Header: React.FC = () => {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const locale = useLocale();
  const { user, isAuthenticated, logout } = useAuth();
  const { languages, currentTarget, setTargetLanguageId } = useLanguagePrefs();
  const { success, error: showError } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the guest drawer on navigation; Escape closes it too.
  useEffect(() => setDrawerOpen(false), [pathname]);
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const items = navItems(isAuthenticated);
  const nameOf = (abbr?: string, fallback = '') => displayLanguageName(locale, abbr, fallback);

  const courseOptions = learnOptions(languages, { isAdmin: isAdminRole(user?.role), currentId: currentTarget?._id });
  const canSwitchCourse = courseOptions.filter((o) => o.selectable).length > 1;

  const changeLanguage = async (id: string) => {
    if (id === currentTarget?._id) return;
    try {
      await setTargetLanguageId(id);
      const lang = languages.find((l) => l._id === id);
      success(t('switchedTo', { language: nameOf(lang?.abbreviation, lang?.name) }));
    } catch {
      showError(t('switchFailed'));
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const courseLabel = currentTarget && (
    <>
      <LanguageMark code={currentTarget.abbreviation} />
      {/* Guests also see the interface language by name; the code alone keeps the two apart. */}
      {isAuthenticated && <span className="hidden xl:inline">{nameOf(currentTarget.abbreviation, currentTarget.name)}</span>}
    </>
  );

  const courseMenuItems = courseOptions.map(({ language: lang, selectable, badge }) => (
    <MenuItem key={lang._id} selected={currentTarget?._id === lang._id} disabled={!selectable} onClick={() => changeLanguage(lang._id)}>
      <LanguageMark code={lang.abbreviation} />
      <span className="flex-1">{nameOf(lang.abbreviation, lang.name)}</span>
      {badge && <Badge variant={badge === 'beta' ? 'info' : 'muted'}>{tc(`languageBadge.${badge}`)}</Badge>}
      {currentTarget?._id === lang._id && <Check className="text-primary" aria-hidden />}
    </MenuItem>
  ));

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center gap-3">
        <Link href={isAuthenticated ? '/dashboard' : '/'} aria-label="LanguaCinema" className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav className="ms-4 hidden flex-1 items-center gap-1 lg:flex" aria-label={t('main')}>
          {items.map((item) => {
            const current = isCurrent(item, pathname);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors',
                  current ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4" aria-hidden />
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-1">
          {isAuthenticated && <StreakChip />}

          {currentTarget &&
            (canSwitchCourse ? (
              <Menu
                triggerClassName="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium transition-colors hover:bg-accent"
                trigger={
                  <>
                    <span className="sr-only">{t('imLearning')}:</span>
                    {courseLabel}
                    <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
                  </>
                }
              >
                <MenuLabel>{t('imLearning')}</MenuLabel>
                {courseMenuItems}
              </Menu>
            ) : (
              <span className="hidden items-center gap-1.5 px-2 text-sm font-medium sm:inline-flex" title={t('learningLanguage')}>
                <span className="sr-only">{t('imLearning')}:</span>
                {courseLabel}
              </span>
            ))}

          <LocaleSwitcher className="hidden sm:inline-flex" showName={!isAuthenticated} />

          {isAuthenticated ? (
            <Menu
              label={t('account')}
              triggerClassName="ms-1 grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-2 ring-background transition hover:ring-primary/30"
              trigger={<span aria-hidden>{initials(user?.name)}</span>}
              className="w-64"
            >
              <div className="px-3 pb-2 pt-1.5">
                <p className="truncate text-sm font-semibold">{user?.name}</p>
                <p className="truncate text-xs text-muted-foreground" dir="ltr">
                  {user?.email}
                </p>
              </div>
              <MenuSeparator />
              <Link href="/profile" role="menuitem" tabIndex={-1} className={menuItemClass()}>
                <UserCircle aria-hidden />
                {t('profile')}
              </Link>
              <Link href="/settings" role="menuitem" tabIndex={-1} className={menuItemClass()}>
                <Settings aria-hidden />
                {t('settings')}
              </Link>
              <div className="sm:hidden">
                <MenuSeparator />
                <LocaleSwitcher className="w-full justify-start px-3" />
              </div>
              <MenuSeparator />
              <MenuItem destructive onClick={handleLogout}>
                <LogOut aria-hidden />
                {t('logout')}
              </MenuItem>
            </Menu>
          ) : (
            <>
              <Link href="/login" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'hidden sm:inline-flex')}>
                {t('login')}
              </Link>
              <Link href="/signup" className={buttonVariants({ size: 'sm' })}>
                {t('getStarted')}
              </Link>
              <button
                type="button"
                className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'lg:hidden')}
                onClick={() => setDrawerOpen((o) => !o)}
                aria-expanded={drawerOpen}
                aria-controls="guest-drawer"
                aria-label={drawerOpen ? t('closeMenu') : t('openMenu')}
              >
                {drawerOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Guests on small screens: a drawer. Learners use the bottom tab bar instead. */}
      {!isAuthenticated && drawerOpen && (
        <div id="guest-drawer" className="animate-fade-in border-t bg-background lg:hidden">
          <nav className="container flex flex-col gap-1 py-3" aria-label={t('main')}>
            {items.map((item) => {
              const current = isCurrent(item, pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium',
                    current ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
                  )}
                >
                  <item.icon className="h-5 w-5" aria-hidden />
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>
          <div className="container flex items-center justify-between gap-2 border-t py-3">
            <LocaleSwitcher />
            <Link href="/login" className={buttonVariants({ variant: 'outline' })}>
              {t('login')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
