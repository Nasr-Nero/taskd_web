import { describe, expect, it } from 'vitest';
import { cn, formatBudget, formatDate, formatFileSize, pad2 } from './utils';

describe('US-31 Utilitaires d affichage', () => {
  it('Given conflicting classes, When they are merged, Then the last class wins', () => {
    const classes = ['px-2', 'px-4'];

    const result = cn(...classes);

    expect(result).toBe('px-4');
  });

  it('Given equal budget bounds, When the budget is formatted, Then only the amount is displayed', () => {
    const budget = { min: 5000, max: 5000, currency: 'XOF' as const };

    const result = formatBudget(budget);

    expect(result).toBe('XOF 5000');
  });

  it('Given different budget bounds, When the budget is formatted, Then the range is displayed', () => {
    const budget = { min: 5000, max: 9000, currency: 'XOF' as const };

    const result = formatBudget(budget);

    expect(result).toBe('XOF 5000 - 9000');
  });

  it('Given an empty date, When it is formatted, Then an empty string is returned', () => {
    const iso = '';

    const result = formatDate(iso);

    expect(result).toBe('');
  });

  it('Given an invalid date, When it is formatted, Then the original value is returned', () => {
    const iso = 'not-a-date';

    const result = formatDate(iso);

    expect(result).toBe('not-a-date');
  });

  it('Given a valid ISO date, When it is formatted, Then a capitalized French date is returned', () => {
    const iso = '2026-12-23';

    const result = formatDate(iso);

    expect(result).toBe('23 Décembre 2026');
  });

  it('Given a small file size, When it is formatted, Then a minimum of one kilobyte is displayed', () => {
    const bytes = 500;

    const result = formatFileSize(bytes);

    expect(result).toBe('1 ko');
  });

  it('Given a kilobyte file size, When it is formatted, Then it is displayed in kilobytes', () => {
    const bytes = 2048;

    const result = formatFileSize(bytes);

    expect(result).toBe('2 ko');
  });

  it('Given a megabyte file size, When it is formatted, Then it is displayed in megabytes', () => {
    const bytes = 2 * 1024 * 1024;

    const result = formatFileSize(bytes);

    expect(result).toBe('2 mo');
  });

  it('Given a single-digit number, When it is padded, Then it is left-padded with a zero', () => {
    const value = 3;

    const result = pad2(value);

    expect(result).toBe('03');
  });

  it('Given a two-digit number, When it is padded, Then it stays unchanged', () => {
    const value = 12;

    const result = pad2(value);

    expect(result).toBe('12');
  });
});
