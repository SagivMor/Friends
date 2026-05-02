import type { CircleConfig } from '../types';

export function daysBetween(dateString: string) {
  const date = new Date(dateString);
  const diff = Date.now() - date.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function getCircleConfig(circles: CircleConfig[], name: string) {
  return circles.find((circle) => circle.name === name) ?? circles[2];
}

export function getContactStatus(daysSince: number, frequencyDays: number) {
  if (daysSince > frequencyDays) return 'overdue';
  if (daysSince >= Math.max(1, frequencyDays - 3)) return 'dueSoon';
  return 'ok';
}

export function formatDateInput(dateString: string) {
  return new Date(dateString).toISOString().slice(0, 10);
}
