import { useMemo, useState } from 'react';
import { ContactCard } from './components/ContactCard';
import { ContactForm } from './components/ContactForm';
import { useContacts } from './hooks/useContacts';
import { useLocale } from './hooks/useLocale';
import { fillTemplate, localeLabels, t, tCircle } from './i18n';
import type { Contact } from './types';

function timingText(locale: 'he' | 'en', daysSince: number, frequencyDays: number) {
  const delta = frequencyDays - daysSince;

  if (locale === 'he') {
    if (delta < 0) return `עברו ${daysSince} / צריך כל ${frequencyDays} - איחור ${Math.abs(delta)}`;
    if (delta === 0) return `עברו ${daysSince} / צריך היום`;
    return `עברו ${daysSince} / צריך כל ${frequencyDays} - נשארו ${delta}`;
  }

  if (delta < 0) return `${daysSince}/${frequencyDays} days - ${Math.abs(delta)} late`;
  if (delta === 0) return `${daysSince}/${frequencyDays} days - due today`;
  return `${daysSince}/${frequencyDays} days - ${delta} left`;
}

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
  const [editingContact, setEditingContact] = useState<Contact | undefined>();

  const closePeople = useMemo(
    () => visible.filter((item) => item.status !== 'overdue').slice(0, 6),
    [visible]
  );

  const neglectedPeople = useMemo(
    () => visible.filter((item) => item.status === 'overdue').slice(0, 6),
    [visible]
  );

  const openNewContact = () => {
    setEditingContact(undefined);
    setFormOpen(true);
  };

  const openEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setFormOpen(true);
  };

  return (
    <main className="people-home" dir={locale === 'he' ? 'rtl' : 'ltr'}>
      <header className="people-home-header">
        <div>
          <p>{t(locale, 'appName')}</p>
          <h1>{locale === 'he' ? 'דף הבית של האנשים' : 'People home'}</h1>
        </div>
        <div className="header-actions">
          <div className="language-toggle" aria-label="בחירת שפה">
            {(['he', 'en'] as const).map((lang) => (
              <button
                className={locale === lang ? 'active' : ''}
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
              >
                {localeLabels[lang]}
              </button>
            ))}
          </div>
          <button className="add-contact-button" type="button" onClick={openNewContact}>
            {t(locale, 'addContact')}
          </button>
        </div>
      </header>

      <section className="people-layout">
        <div className="visual-panel" aria-label="חלוקת אנשי קשר">
          <div className="map-summary">
            <div>
              <strong>{closePeople.length}</strong>
              <span>{locale === 'he' ? 'קרובים' : 'close'}</span>
            </div>
            <div>
              <strong>{neglectedPeople.length}</strong>
              <span>{locale === 'he' ? 'מוזנחים' : 'neglected'}</span>
            </div>
          </div>

          <div className="friend-map">
            <div className="friend-circle friend-circle-top">
              <span className="circle-title">{locale === 'he' ? 'קרוב' : 'Close'}</span>
              <div className="people-list">
                {closePeople.length ? (
                  closePeople.map((item) => (
                    <button
                      className="person-chip"
                      key={item.contact.id}
                      type="button"
                      onClick={() => openEditContact(item.contact)}
                    >
                      <span>{item.contact.name}</span>
                      <small>{timingText(locale, item.daysSince, item.circle.frequencyDays)}</small>
                    </button>
                  ))
                ) : (
                  <span className="empty-chip">{locale === 'he' ? 'אין עדיין' : 'None yet'}</span>
                )}
              </div>
            </div>

            <div className="friend-circle friend-circle-bottom">
              <span className="circle-title">{locale === 'he' ? 'מוזנח' : 'Neglected'}</span>
              <div className="people-list">
                {neglectedPeople.length ? (
                  neglectedPeople.map((item) => (
                    <button
                      className="person-chip neglected-chip"
                      key={item.contact.id}
                      type="button"
                      onClick={() => markContacted(item.contact.id)}
                      title={t(locale, 'markToday')}
                    >
                      <span>{item.contact.name}</span>
                      <small>{timingText(locale, item.daysSince, item.circle.frequencyDays)}</small>
                    </button>
                  ))
                ) : (
                  <span className="empty-chip">{locale === 'he' ? 'אין מוזנחים' : 'None overdue'}</span>
                )}
              </div>
            </div>
          </div>

          <nav className="circle-tabs" aria-label={t(locale, 'circles')}>
            {tabs.map((tab) => (
              <button
                className={selectedTab === tab ? 'active' : ''}
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
              >
                {tab === 'All' ? (locale === 'he' ? 'כולם' : 'All') : tCircle(locale, tab)}
              </button>
            ))}
          </nav>
        </div>

        <aside className="system-panel">
          <section>
            <div className="panel-heading">
              <p>{t(locale, 'forgottenFriends')}</p>
              <strong>{overdue.length} {t(locale, 'overdue')}</strong>
            </div>
            <div className="compact-list">
              {overdue.length ? (
                overdue.slice(0, 4).map((item) => (
                  <button key={item.contact.id} type="button" onClick={() => markContacted(item.contact.id)}>
                    <span>{item.contact.name}</span>
                    <small>{timingText(locale, item.daysSince, item.circle.frequencyDays)}</small>
                  </button>
                ))
              ) : (
                <p>{t(locale, 'nothingOverdue')}</p>
              )}
            </div>
          </section>

          <section>
            <div className="panel-heading">
              <p>{t(locale, 'dueSoon')}</p>
            </div>
            <div className="compact-list">
              {dueSoon.length ? (
                dueSoon.slice(0, 3).map((item) => (
                  <button key={item.contact.id} type="button" onClick={() => openEditContact(item.contact)}>
                    <span>{item.contact.name}</span>
                    <small>{timingText(locale, item.daysSince, item.circle.frequencyDays)}</small>
                  </button>
                ))
              ) : (
                <p>{t(locale, 'noDueSoon')}</p>
              )}
            </div>
          </section>

          <section>
            <div className="panel-heading">
              <p>{t(locale, 'circles')}</p>
            </div>
            <div className="circle-summary">
              {circles.map((circle) => (
                <div key={circle.name}>
                  <span>
                    {tCircle(locale, circle.name)}
                    <small>{visible.filter((item) => item.contact.circle === circle.name).length}</small>
                  </span>
                  <strong>{fillTemplate(t(locale, 'everyDays'), { days: circle.frequencyDays })}</strong>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>

      <section className="contacts-section">
        <div className="section-title">
          <div>
            <p>{t(locale, 'contacts')}</p>
            <h2>{t(locale, 'browseYourCircles')}</h2>
          </div>
          <span>{visible.length}</span>
        </div>

        <div className="contacts-grid">
          {visible.map((item) => (
            <ContactCard
              contact={item.contact}
              key={item.contact.id}
              locale={locale}
              onContacted={markContacted}
              onEdit={openEditContact}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <div className="empty-state">{t(locale, 'noContactsInCircle')}</div>
        )}
      </section>

      <section className="recent-strip" aria-label={t(locale, 'recentlyContacted')}>
        <p>{t(locale, 'recentlyContacted')}</p>
        <div>
          {recent.map((item) => (
            <button key={item.contact.id} type="button" onClick={() => openEditContact(item.contact)}>
              {item.contact.name}
            </button>
          ))}
        </div>
      </section>

      {formOpen && (
        <ContactForm
          circles={circles}
          contact={editingContact}
          locale={locale}
          onClose={() => setFormOpen(false)}
          onSave={saveContact}
        />
      )}
    </main>
  );
}

export default App;
