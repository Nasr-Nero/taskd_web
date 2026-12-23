import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Budget } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBudget(b: Budget) {
  if (b.min === b.max) return `${b.currency} ${b.min}`;
  return `${b.currency} ${b.min} - ${b.max}`;
}

export function formatDate(iso: string) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const text = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  return text.replace(/(\d+ )(\p{L})/u, (_, n, c) => n + c.toUpperCase());
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} ko`;
  return `${Math.round(bytes / (1024 * 1024))} mo`;
}

export function pad2(n: number) {
  return String(n).padStart(2, '0');
}
