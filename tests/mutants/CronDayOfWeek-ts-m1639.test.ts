import { CronDayOfWeek } from '../../src/fields';

describe('CronDayOfWeek validChars rejects non-numeric hash range starts', () => {
  test('rejects H(n-m) when the start value is not a number', () => {
    expect(CronDayOfWeek.validChars.test('H(1-2)')).toBe(true);
    expect(CronDayOfWeek.validChars.test('H(a-1)')).toBe(false);
    expect(CronDayOfWeek.validChars.test('H(-1)')).toBe(false);
  });
});
