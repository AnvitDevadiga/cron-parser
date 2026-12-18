import { CronDayOfWeek } from '../../src/fields';

describe('CronDayOfWeek validChars rejects non-numeric hash range ends', () => {
  test('rejects H(n-m) when the end value is not a number', () => {
    expect(CronDayOfWeek.validChars.test('H(1-A)')).toBe(false);
    expect(CronDayOfWeek.validChars.test('H(1-x)')).toBe(false);
    expect(CronDayOfWeek.validChars.test('H(1-5)')).toBe(true);
  });
});
