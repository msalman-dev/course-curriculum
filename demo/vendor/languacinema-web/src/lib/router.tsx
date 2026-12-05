'use client';

/**
 * The react-router APIs the learner views were written against, implemented on Next's
 * router through next-intl (so every link keeps the current locale). New code can use
 * `@/i18n/navigation` and `next/navigation` directly.
 */
import { forwardRef, useCallback, useEffect, useMemo, type AnchorHTMLAttributes } from 'react';
import { useParams as useNextParams, useSearchParams as useNextSearchParams } from 'next/navigation';
import { Link as IntlLink, usePathname, useRouter } from '@/i18n/navigation';

type To = string;

interface NavigateOptions {
  replace?: boolean;
  /** Accepted for compatibility; Next has no history state. Pass data in the URL instead. */
  state?: unknown;
}

/** `navigate('/path')`, `navigate('/path', { replace: true })`, `navigate(-1)`. */
export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to: To | number, options: NavigateOptions = {}) => {
      if (typeof to === 'number') {
        if (to < 0) router.back();
        else router.forward();
        return;
      }
      if (options.replace) router.replace(to);
      else router.push(to);
    },
    [router]
  );
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T {
  return useNextParams() as unknown as T;
}

/** `const [params] = useSearchParams()` — read-only, like the views use it. */
export function useSearchParams(): [URLSearchParams] {
  const params = useNextSearchParams();
  return [useMemo(() => new URLSearchParams(params?.toString() ?? ''), [params])];
}

/** Pathname without the locale prefix, plus the query string. */
export function useLocation() {
  const pathname = usePathname();
  const params = useNextSearchParams();
  const search = params?.toString() ? `?${params.toString()}` : '';
  return { pathname, search, hash: '', state: undefined as unknown };
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: To;
  replace?: boolean;
  state?: unknown;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, replace, state: _state, ...rest }, ref) {
  return <IntlLink ref={ref} href={to} replace={replace} {...rest} />;
});

export function Navigate({ to, replace = false }: { to: To; replace?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (replace) router.replace(to);
    else router.push(to);
  }, [router, to, replace]);
  return null;
}
