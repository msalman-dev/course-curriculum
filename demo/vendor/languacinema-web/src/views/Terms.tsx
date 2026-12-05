import { useTranslations } from 'next-intl';
import { EmailLink } from '@/components/marketing/Sections';
import { LegalPage } from '@/components/marketing/LegalPage';

type Item = 'accurate' | 'secure' | 'responsible' | 'copy' | 'abuse' | 'automate' | 'unlawful';

const SECTIONS: { key: 'accept' | 'service' | 'account' | 'use' | 'content' | 'price' | 'disclaimer' | 'liability' | 'ending' | 'changes' | 'contact'; items?: Item[] }[] = [
  { key: 'accept' },
  { key: 'service' },
  { key: 'account', items: ['accurate', 'secure', 'responsible'] },
  { key: 'use', items: ['copy', 'abuse', 'automate', 'unlawful'] },
  { key: 'content' },
  { key: 'price' },
  { key: 'disclaimer' },
  { key: 'liability' },
  { key: 'ending' },
  { key: 'changes' },
  { key: 'contact' },
];

/** Date of the current draft. */
const UPDATED = new Date('2026-10-23T12:00:00Z');

export function Terms() {
  const t = useTranslations('marketing.terms');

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
