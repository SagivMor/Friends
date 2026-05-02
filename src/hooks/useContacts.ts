import { useEffect, useMemo, useState } from 'react';
import { circles, sampleContacts } from '../data/defaults';
import type { CircleConfig, Contact, ContactStatus, CircleName } from '../types';
import { daysBetween, getCircleConfig, getContactStatus } from '../utils/date';

const storageKey = 'heartstrings.contacts';

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedTab, setSelectedTab] = useState<CircleName | 'All'>('All');

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Contact[];
        setContacts(parsed);
        return;
      } catch {
        // fall through
      }
    }
    setContacts(sampleContacts);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(contacts));
  }, [contacts]);

  const enriched = useMemo(() => {
    return contacts.map((contact) => {
      const circle = getCircleConfig(circles, contact.circle);
      const daysSince = daysBetween(contact.lastContactedAt);
      const status = getContactStatus(daysSince, circle.frequencyDays) as ContactStatus;
      return { contact, circle, daysSince, status };
    });
  }, [contacts]);

  const overdue = useMemo(
    () =>
      enriched
        .filter((item) => item.status === 'overdue')
        .sort((a, b) => b.daysSince - a.daysSince),
    [enriched]
  );

  const dueSoon = useMemo(
    () => enriched.filter((item) => item.status === 'dueSoon'),
    [enriched]
  );

  const recent = useMemo(
    () =>
      enriched
        .slice()
        .sort((a, b) => new Date(b.contact.lastContactedAt).getTime() - new Date(a.contact.lastContactedAt).getTime())
        .slice(0, 5),
    [enriched]
  );

  const tabs = useMemo(() => ['All', ...circles.map((circle) => circle.name)] as const, []);

  const visible = useMemo(() => {
    if (selectedTab === 'All') return enriched;
    return enriched.filter((item) => item.contact.circle === selectedTab);
  }, [enriched, selectedTab]);

  const saveContact = (updated: Contact) => {
    setContacts((current) => {
      const exists = current.some((item) => item.id === updated.id);
      if (exists) {
        return current.map((item) => (item.id === updated.id ? updated : item));
      }
      return [updated, ...current];
    });
  };

  const markContacted = (id: string) => {
    setContacts((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, lastContactedAt: new Date().toISOString() }
          : item
      )
    );
  };

  const resetContacts = () => setContacts(sampleContacts);

  return {
    contacts,
    tabs,
    selectedTab,
    setSelectedTab,
    visible,
    overdue,
    dueSoon,
    recent,
    saveContact,
    markContacted,
    resetContacts,
    circles,
  };
}
