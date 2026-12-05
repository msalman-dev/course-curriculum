import { useTranslations } from 'next-intl';
import { Compass } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MainLayout } from '@/components/layout/MainLayout';
import { buttonVariants } from '@/components/ui/buttonVariants';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <MainLayout>
      <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary" aria-hidden>
          <Compass className="h-8 w-8" />
        </span>
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('title')}</h1>
        <p className="max-w-md text-muted-foreground">{t('body')}</p>
        <Link href="/" className={buttonVariants({ size: 'lg', className: 'mt-2' })}>
          {t('home')}
        </Link>
      </div>
    </MainLayout>
  );
}
