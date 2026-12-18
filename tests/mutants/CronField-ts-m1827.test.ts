import { CronDayOfMonth, DayOfMonthRange } from '../../src';

describe('CronField wildcard detection across the full value range', () => {
  test('treats day-of-month values covering every day 1-31 as a wildcard', () => {
    const values = Array.from({ length: 31 }, (_, i) => i + 1) as DayOfMonthRange[];
    const field = new CronDayOfMonth(values);
    expect(field.isWildcard).toBe(true);
  });

  test('does not treat day-of-month values 1-30 as a wildcard because day 31 is missing', () => {
    const values = Array.from({ length: 30 }, (_, i) => i + 1) as DayOfMonthRange[];
    const field = new CronDayOfMonth(values);
    expect(field.isWildcard).toBe(false);
  });
});
