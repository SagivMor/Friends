import { useMemo, useState } from 'react';
import { ContactCard } from './components/ContactCard';
import { ContactForm } from './components/ContactForm';
import { useContacts } from './hooks/useContacts';
import { useLocale } from './hooks/useLocale';
import { fillTemplate, localeLabels, t, tCircle } from './i18n';
import type { Contact } from './types';

function App() {
  const {
    tabs,
    selectedTab,
    setSelectedTab,
    visible,
    overdue,
    dueSoon,
    recent,
    saveContact,
    markContacted,
    circles,
  } = useContacts();

  const { locale, setLocale } = useLocale();
  const [formOpen, setFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | undefined>(undefined);

  const leadingOverdue = useMemo(() => overdue.slice(0, 4), [overdue]);

  const handleOpenNew = () => {
    setEditingContact(undefined);
    setFormOpen(true);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-8 flex flex-col gap-6 rounded-[2rem] bg-white/90 p-6 shadow-soft backdrop-blur-sm sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{t(locale, 'appName')}</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{t(locale, 'headerTitle')}</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">{t(locale, 'headerSubtitle')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-full border border-slate-200 bg-slate-50 p-1 text-sm text-slate-700">
              {(['he', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`rounded-full px-4 py-2 transition ${locale === lang ? 'bg-sunrise text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {localeLabels[lang]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleOpenNew}
              className="inline-flex items-center justify-center rounded-full bg-sunrise px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e38e73]"
            >
              {t(locale, 'addContact')}
            </button>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-rose-500">{t(locale, 'forgottenFriends')}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">{t(locale, 'forgottenSubtitle')}</h2>
                </div>
                <div className="rounded-3xl bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700">{overdue.length} {t(locale, 'overdue')}</div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {leadingOverdue.length ? (
                  leadingOverdue.map((item) => (
                    <div key={item.contact.id} className="rounded-3xl border border-rose-100 bg-rose-50 p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">{item.contact.name}</p>
                          <p className="mt-2 text-sm text-slate-600">{tCircle(locale, item.contact.circle)}</p>
                        </div>
                        <div className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">{item.daysSince - item.circle.frequencyDays}d late</div>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-700">
                        <span>{item.daysSince} {t(locale, 'daysSinceContact')}</span>
                        <button
                          type="button"
                          onClick={() => markContacted(item.contact.id)}
                          className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-100"
                        >
                          {t(locale, 'markToday')}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="rounded-3xl border border-rose-100 bg-rose-50 p-6 text-sm text-slate-700">{t(locale, 'nothingOverdue')}</p>
                )}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] bg-white p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{t(locale, 'dueSoon')}</p>
                <div className="mt-5 space-y-4">
                  {dueSoon.length ? (
                    dueSoon.map((item) => (
                      <div key={item.contact.id} className="rounded-3xl border border-amber-100 bg-amber-50 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-semibold text-slate-900">{item.contact.name}</p>
                            <p className="mt-1 text-sm text-slate-600">{tCircle(locale, item.contact.circle)} • {item.daysSince} {t(locale, 'daysSinceContact')}</p>
                          </div>
                          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">{t(locale, 'statusDueSoon')}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-600">{t(locale, 'noDueSoon')}</p>
                  )}
                </div>
              </div>
              <div className="rounded-[2rem] bg-white p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{t(locale, 'recentlyContacted')}</p>
                <div className="mt-5 space-y-4">
                  {recent.length ? (
                    recent.map((item) => (
                      <div key={item.contact.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">{item.contact.name}</p>
                        <p className="mt-1 text-sm text-slate-600">{tCircle(locale, item.contact.circle)} • {item.contact.lastContactedAt.slice(0, 10)}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-600">{t(locale, 'noRecent')}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-white p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{t(locale, 'circles')}</p>
            <div className="mt-5 space-y-4">
              {circles.map((circle) => (
                <div key={circle.name} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{tCircle(locale, circle.name)}</p>
                      <p className="mt-1 text-sm text-slate-600">{fillTemplate(t(locale, 'everyDays'), { days: circle.frequencyDays })}</p>
                    </div>
                    <div className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{visible.filter((item) => item.contact.circle === circle.name).length}</div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-[2rem] bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{t(locale, 'contacts')}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{t(locale, 'browseYourCircles')}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedTab(tab)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedTab === tab ? 'bg-sunrise text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                >
                  {tab === 'All' ? (locale === 'he' ? 'כולם' : 'All') : tCircle(locale, tab)}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => (
              <ContactCard
                key={item.contact.id}
                contact={item.contact}
                locale={locale}
                onContacted={markContacted}
                onEdit={handleEdit}
              />
            ))}
          </div>
          {visible.length === 0 && (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
              {t(locale, 'noContactsInCircle')}
            </div>
          )}
        </section>
      </div>
      {formOpen && (
        <ContactForm
          circles={circles}
          contact={editingContact}
          locale={locale}
          onClose={() => setFormOpen(false)}
          onSave={saveContact}
        />
      )}
    </div>
  );
}

export default App;
