import { CronDayOfWeek } from '../../src/fields';

describe('CronDayOfWeek isValidChar is anchored at the end', () => {
  test('rejects a last-day value with trailing characters', () => {
    expect(CronDayOfWeek.isValidChar('5L')).toBe(true);
    expect(CronDayOfWeek.isValidChar('5LX')).toBe(false);
    expect(CronDayOfWeek.isValidChar('LX')).toBe(false);
  });
});
