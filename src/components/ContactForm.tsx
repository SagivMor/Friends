import { useEffect, useState, type FormEvent } from 'react';
import type { CircleConfig, Contact } from '../types';
import { t, tCircle } from '../i18n';
import type { Language } from '../i18n';

interface Props {
  circles: CircleConfig[];
  contact?: Contact;
  locale: Language;
  onClose: () => void;
  onSave: (contact: Contact) => void;
}

const emptyContact = (circles: CircleConfig[]): Contact => ({
  id: `contact-${Date.now()}`,
  name: '',
  avatar: '',
  circle: circles[0].name,
  lastContactedAt: new Date().toISOString().slice(0, 10),
  notes: '',
});

export function ContactForm({ circles, contact, locale, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<Contact>(contact ?? emptyContact(circles));

  useEffect(() => {
    if (contact) setDraft(contact);
  }, [contact]);

  const handleChange = (field: keyof Contact, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({ ...draft, lastContactedAt: new Date(draft.lastContactedAt).toISOString() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6">
      <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{contact ? t(locale, 'editContactModal') : t(locale, 'addContactModal')}</h2>
            <p className="mt-1 text-sm text-slate-500">{t(locale, 'headerSubtitle')}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
          >
            {t(locale, 'close')}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">{t(locale, 'name')}</label>
            <input
              value={draft.name}
              onChange={(event) => handleChange('name', event.target.value)}
              placeholder={locale === 'he' ? 'שם מלא' : 'Full name'}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sunrise focus:ring-2 focus:ring-sunrise/20"
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">{t(locale, 'circle')}</label>
              <select
                value={draft.circle}
                onChange={(event) => handleChange('circle', event.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sunrise focus:ring-2 focus:ring-sunrise/20"
              >
                {circles.map((circle) => (
                  <option key={circle.name} value={circle.name}>{tCircle(locale, circle.name)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t(locale, 'lastContacted')}</label>
              <input
                type="date"
                value={draft.lastContactedAt.slice(0, 10)}
                onChange={(event) => handleChange('lastContactedAt', event.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sunrise focus:ring-2 focus:ring-sunrise/20"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">{t(locale, 'notes')}</label>
            <textarea
              value={draft.notes}
              onChange={(event) => handleChange('notes', event.target.value)}
              rows={4}
              placeholder={locale === 'he' ? 'תזכורת קצרה על מה לספר או נושאים למעקב.' : 'Quick reminder about what to say or topics to follow up on.'}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sunrise focus:ring-2 focus:ring-sunrise/20"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-3xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              {t(locale, 'cancel')}
            </button>
            <button type="submit" className="rounded-3xl bg-sunrise px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e38e73]">
              {t(locale, 'saveContact')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
