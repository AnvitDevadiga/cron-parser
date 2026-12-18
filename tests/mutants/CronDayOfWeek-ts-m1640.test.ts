import { CronDayOfWeek } from '../../src/fields';

describe('CronDayOfWeek validChars accepts multi-digit hash range ends', () => {
  test('accepts H(n-m) when the end value has more than one digit', () => {
    expect(CronDayOfWeek.validChars.test('H(1-10)')).toBe(true);
    expect(CronDayOfWeek.validChars.test('H(0-12)')).toBe(true);
    expect(CronDayOfWeek.validChars.test('H(1-2)')).toBe(true);
  });
});
