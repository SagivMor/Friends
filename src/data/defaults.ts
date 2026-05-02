import type { CircleConfig, Contact } from '../types';

export const circles: CircleConfig[] = [
  { name: 'Inner Circle', frequencyDays: 7 },
  { name: 'Close Friends', frequencyDays: 14 },
  { name: 'Friends', frequencyDays: 30 },
  { name: 'Acquaintances', frequencyDays: 90 },
  { name: 'Family', frequencyDays: 14 },
];

export const sampleContacts: Contact[] = [
  {
    id: 'c1',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    circle: 'Friends',
    lastContactedAt: new Date(Date.now() - 33 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Used to meet on Saturdays for coffee.',
  },
  {
    id: 'c2',
    name: 'Sarah Lane',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    circle: 'Close Friends',
    lastContactedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Check in on the new job and weekend hike.',
  },
  {
    id: 'c3',
    name: 'Uncle David',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
    circle: 'Family',
    lastContactedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Ask about the garden and dinner plans.',
  },
  {
    id: 'c4',
    name: 'Leo Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    circle: 'Inner Circle',
    lastContactedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Project update and sprint planning.',
  },
];
