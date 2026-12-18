import { CronDayOfWeek } from '../../src/fields';

describe('CronDayOfWeek validChars accepts multi-digit hash ranges', () => {
  test('accepts H(n-m) with a multi-digit start value', () => {
    expect(CronDayOfWeek.validChars.test('H(10-12)')).toBe(true);
    expect(CronDayOfWeek.validChars.test('H(1-2)')).toBe(true);
    expect(CronDayOfWeek.validChars.test('H(10-12)x')).toBe(false);
  });
});
