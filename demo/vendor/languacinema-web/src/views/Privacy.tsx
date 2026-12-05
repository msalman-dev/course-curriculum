import { useTranslations } from 'next-intl';
import { EmailLink } from '@/components/marketing/Sections';
import { LegalPage } from '@/components/marketing/LegalPage';

type Item = 'account' | 'profile' | 'activity' | 'messages' | 'provide' | 'progress' | 'personalise' | 'support' | 'improve' | 'access' | 'correct' | 'delete' | 'export';

const SECTIONS: { key: 'intro' | 'collect' | 'voice' | 'use' | 'cookies' | 'sharing' | 'security' | 'rights' | 'children' | 'changes' | 'contact'; items?: Item[] }[] = [
  { key: 'intro' },
  { key: 'collect', items: ['account', 'profile', 'activity', 'messages'] },
  { key: 'voice' },
  { key: 'use', items: ['provide', 'progress', 'personalise', 'support', 'improve'] },
  { key: 'cookies' },
  { key: 'sharing' },
  { key: 'security' },
  { key: 'rights', items: ['access', 'correct', 'delete', 'export'] },
  { key: 'children' },
  { key: 'changes' },
  { key: 'contact' },
];

/** Date of the current draft. */
const UPDATED = new Date('2026-10-23T12:00:00Z');

export function Privacy() {
  const t = useTranslations('marketing.privacy');

  return (
    <LegalPage
      title={t('title')}
      updated={UPDATED}
      sections={SECTIONS.map(({ key, items }) => ({
        id: key,
        title: t(`sections.${key}.title`),
        body: key === 'contact' ? t.rich('sections.contact.body', { email: () => <EmailLink /> }) : t(`sections.${key}.body`),
        items: items?.map((i) => t(`items.${i}`)),
      }))}
    />
  );
}
