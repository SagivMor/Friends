export type Language = 'he' | 'en';

export const defaultLanguage: Language = 'he';

export const localeLabels: Record<Language, string> = {
  he: 'עברית',
  en: 'English',
};

export const circleLabelMap: Record<Language, Record<string, string>> = {
  he: {
    'Inner Circle': 'מעגל פנימי',
    'Close Friends': 'חברים קרובים',
    Friends: 'חברים',
    Acquaintances: 'הכרים',
    Family: 'משפחה',
  },
  en: {
    'Inner Circle': 'Inner Circle',
    'Close Friends': 'Close Friends',
    Friends: 'Friends',
    Acquaintances: 'Acquaintances',
    Family: 'Family',
  },
};

export const translations: Record<Language, Record<string, string>> = {
  he: {
    appName: 'Heartstrings',
    headerTitle: 'תשמור על האנשים החשובים לך קרובים.',
    headerSubtitle: 'ראה מי צריך הודעה, מי מתקרב למועד ומסמן בקלות מעקב שבוצע.',
    addContact: '+ הוסף איש קשר',
    forgottenFriends: 'חברים נשכחים',
    forgottenSubtitle: 'החזרו אותם לשגרה שלך.',
    overdue: 'מאחרים',
    daysSinceContact: 'ימים מאז יצירת קשר',
    markToday: 'סמן היום',
    nothingOverdue: 'אין עדיין מאחרים — המשך את ההרגלים הטובים.',
    dueSoon: 'מגיעים בקרוב',
    noDueSoon: 'אין אנשי קשר שמתקרבים עדיין לחלון התזכורת.',
    recentlyContacted: 'נוצרו קשר לאחרונה',
    noRecent: 'אין יצירת קשר אחרונה עדיין.',
    circles: 'מעגלים',
    everyDays: 'כל {days} ימים',
    contacts: 'אנשי קשר',
    browseYourCircles: 'עיין במעגלים שלך',
    noContactsInCircle: 'אין אנשי קשר במשך המעגל הזה עדיין.',
    statusOK: 'בסדר',
    statusDueSoon: 'מתקרב',
    statusOverdue: 'מאחר',
    last: 'אחרון',
    noNotes: 'אין הערות עדיין.',
    edit: 'ערוך',
    addContactModal: 'הוסף איש קשר',
    editContactModal: 'ערוך איש קשר',
    saveContact: 'שמור איש קשר',
    cancel: 'ביטול',
    close: 'סגור',
    name: 'שם',
    circle: 'מעגל',
    lastContacted: 'יצירת קשר אחרונה',
    notes: 'הערות',
  },
  en: {
    appName: 'Heartstrings',
    headerTitle: 'Keep your people close.',
    headerSubtitle: 'See who needs a message, who is due soon, and quickly mark follow-ups as done.',
    addContact: '+ Add contact',
    forgottenFriends: 'Forgotten friends',
    forgottenSubtitle: 'Bring them back into your routine.',
    overdue: 'overdue',
    daysSinceContact: 'days since contact',
    markToday: 'Mark today',
    nothingOverdue: 'Nothing overdue yet — keep the good habits going.',
    dueSoon: 'Due soon',
    noDueSoon: 'No contacts are approaching their reminder window yet.',
    recentlyContacted: 'Recently contacted',
    noRecent: 'No recent contact recorded yet.',
    circles: 'Circles',
    everyDays: 'Every {days} days',
    contacts: 'Contacts',
    browseYourCircles: 'Browse your circles',
    noContactsInCircle: 'No contacts found in this circle yet.',
    statusOK: 'OK',
    statusDueSoon: 'Due soon',
    statusOverdue: 'Overdue',
    last: 'Last',
    noNotes: 'No notes yet.',
    edit: 'Edit',
    addContactModal: 'Add contact',
    editContactModal: 'Edit contact',
    saveContact: 'Save contact',
    cancel: 'Cancel',
    close: 'Close',
    name: 'Name',
    circle: 'Circle',
    lastContacted: 'Last contacted',
    notes: 'Notes',
  },
};

export function t(lang: Language, key: string) {
  return translations[lang][key] ?? key;
}

export function tCircle(lang: Language, circle: string) {
  return circleLabelMap[lang][circle] ?? circle;
}

export function fillTemplate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
}
