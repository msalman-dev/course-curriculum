'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Info, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { EmailLink, PageHero, SUPPORT_EMAIL } from '@/components/marketing/Sections';

export const Contact: React.FC = () => {
  const t = useTranslations('marketing.contact');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  // The form has no backend yet: submitting explains that and offers the email app instead.
  const [showNotSent, setShowNotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowNotSent(true);
  };

  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
    `${formData.message}\n\n— ${formData.name} <${formData.email}>`
  )}`;

  return (
    <div>
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} accent={t('hero.accent')} body={t('hero.body')} />

      <section className="container py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
          {/* Email */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border bg-card p-6 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-xl font-bold">{t('info.title')}</h2>
              <p className="mt-2 text-muted-foreground">{t('info.body')}</p>
              <EmailLink className="mt-4 inline-block break-all" />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8 lg:col-span-3">
            <h2 className="text-xl font-bold">{t('form.title')}</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-sm font-medium">
                    {t('form.name')}
                  </label>
                  <Input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    autoComplete="name"
                    placeholder={t('form.namePlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-sm font-medium">
                    {t('form.email')}
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    autoComplete="email"
                    dir="ltr"
                    className="text-start rtl:text-end"
                    placeholder={t('form.emailPlaceholder')}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-sm font-medium">
                  {t('form.subject')}
                </label>
                <Input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  placeholder={t('form.subjectPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium">
                  {t('form.message')}
                </label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder={t('form.messagePlaceholder')}
                />
              </div>

              {showNotSent && (
                <div role="status" className="flex gap-3 rounded-xl border border-warning/40 bg-warning/15 p-4 text-sm">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" />
                  <div>
                    <p className="font-semibold">{t('notSent.title')}</p>
                    <p className="mt-1 text-foreground/80">
                      {t.rich('notSent.body', { email: () => <EmailLink /> })}
                    </p>
                    <a
                      href={mailto}
                      className="mt-3 inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                      <Mail className="h-4 w-4" />
                      {t('notSent.open')}
                    </a>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full">
                <Send className="me-2 h-4 w-4 rtl:-scale-x-100" />
                {t('form.submit')}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
