import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronDayOfMonth hashed range accepts multi-digit bounds', () => {
  test('accepts H(range) with two-digit bounds in day of month', () => {
    const options = { hashSeed: 'seed-1' };
    const daysOfMonth = CronExpressionParser.parse('0 0 H(10-20) * *', options).fields.dayOfMonth.values as number[];

    expect(daysOfMonth).toHaveLength(1);
    expect(daysOfMonth[0]).toBeGreaterThanOrEqual(10);
    expect(daysOfMonth[0]).toBeLessThanOrEqual(20);
  });
});
