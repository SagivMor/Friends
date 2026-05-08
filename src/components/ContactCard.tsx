import type { Contact } from '../types';
import { daysBetween, getCircleConfig, getContactStatus } from '../utils/date';
import { circles } from '../data/defaults';
import { t, tCircle } from '../i18n';
import type { Language } from '../i18n';

interface Props {
  contact: Contact;
  locale: Language;
  onContacted: (id: string) => void;
  onEdit: (contact: Contact) => void;
}

const statusProps = {
  ok: { labelKey: 'statusOK', className: 'bg-emerald-100 text-emerald-800' },
  dueSoon: { labelKey: 'statusDueSoon', className: 'bg-amber-100 text-amber-900' },
  overdue: { labelKey: 'statusOverdue', className: 'bg-rose-100 text-rose-900' },
};

export function ContactCard({ contact, locale, onContacted, onEdit }: Props) {
  const circle = getCircleConfig(circles, contact.circle);
  const daysSince = daysBetween(contact.lastContactedAt);
  const status = getContactStatus(daysSince, circle.frequencyDays) as keyof typeof statusProps;
  const daysLeft = circle.frequencyDays - daysSince;
  const timingLabel =
    locale === 'he'
      ? daysLeft < 0
        ? `עברו ${daysSince} ימים מתוך ${circle.frequencyDays} - איחור ${Math.abs(daysLeft)}`
        : daysLeft === 0
          ? `עברו ${daysSince} ימים מתוך ${circle.frequencyDays} - צריך היום`
          : `עברו ${daysSince} ימים מתוך ${circle.frequencyDays} - נשארו ${daysLeft}`
      : daysLeft < 0
        ? `${daysSince} of ${circle.frequencyDays} days - ${Math.abs(daysLeft)} late`
        : daysLeft === 0
          ? `${daysSince} of ${circle.frequencyDays} days - due today`
          : `${daysSince} of ${circle.frequencyDays} days - ${daysLeft} left`;

  return (
    <article className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100">
          {contact.avatar ? (
            <img src={contact.avatar} alt={contact.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-500">{contact.name.slice(0, 2)}</div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-slate-900">{contact.name}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{tCircle(locale, contact.circle)}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{t(locale, 'last')}: {daysSince}d</span>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusProps[status].className}`}>
          {t(locale, statusProps[status].labelKey)}
        </span>
      </div>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
        {timingLabel}
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{contact.notes || t(locale, 'noNotes')}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onContacted(contact.id)}
          className="inline-flex items-center justify-center rounded-full bg-sunrise px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#e38e73] focus:outline-none focus:ring-2 focus:ring-sunrise/30"
        >
          {t(locale, 'markToday')}
        </button>
        <button
          type="button"
          onClick={() => onEdit(contact)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          {t(locale, 'edit')}
        </button>
      </div>
    </article>
  );
}
