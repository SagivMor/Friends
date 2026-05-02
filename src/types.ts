export type CircleName = 'Inner Circle' | 'Close Friends' | 'Friends' | 'Acquaintances' | 'Family';

export interface CircleConfig {
  name: CircleName;
  frequencyDays: number;
}

export interface Contact {
  id: string;
  name: string;
  avatar?: string;
  circle: CircleName;
  lastContactedAt: string;
  notes: string;
}

export type ContactStatus = 'ok' | 'dueSoon' | 'overdue';
