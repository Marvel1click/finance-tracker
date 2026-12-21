import { describe, expect, it } from 'vitest';
import { addDays, greeting, longDate, monthName, shortDate, toIso } from './dates';

describe('demo dates', () => {
  it('uses the local calendar day, not UTC', () => {
    expect(toIso(new Date(2026, 11, 21, 23, 59))).toBe('2026-12-21');
  });
  it('adds days across month, year and leap boundaries', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addDays('2028-03-01', -1)).toBe('2028-02-29');
    expect(addDays('2026-03-29', 1)).toBe('2026-03-30');
  });
  it('formats in British order', () => {
    expect(longDate('2026-12-21')).toBe('Monday, 21 December');
    expect(shortDate('2026-09-05')).toBe('5 Sep');
  });
  it('names earlier months', () => {
    expect(monthName('2026-01-31', 0)).toBe('Jan');
    expect(monthName('2026-01-31', 2)).toBe('Nov');
  });
  it('greets by time of day', () => {
    expect([0, 11, 12, 17, 18, 23].map(greeting)).toEqual(['Good morning', 'Good morning', 'Good afternoon', 'Good afternoon', 'Good evening', 'Good evening']);
    expect(greeting(-1)).toBe('Hello');
  });
});
