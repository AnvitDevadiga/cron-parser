import { CronDayOfMonth, DayOfMonthRange } from '../../src';

describe('CronField wildcard detection by range length', () => {
  test('treats day-of-month values covering the full range 1-31 as a wildcard', () => {
    const values = Array.from({ length: 31 }, (_, i) => i + 1) as DayOfMonthRange[];
    const field = new CronDayOfMonth(values);
    expect(field.isWildcard).toBe(true);
  });
});
