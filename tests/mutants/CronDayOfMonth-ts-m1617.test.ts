import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronDayOfMonth hashed range accepts two-digit upper bounds', () => {
  test('accepts H(range) whose upper bound has two digits in day of month', () => {
    const options = { hashSeed: 'seed-1' };
    const daysOfMonth = CronExpressionParser.parse('0 0 H(1-31) * *', options).fields.dayOfMonth.values as number[];

    expect(daysOfMonth).toHaveLength(1);
    expect(daysOfMonth[0]).toBeGreaterThanOrEqual(1);
    expect(daysOfMonth[0]).toBeLessThanOrEqual(31);
  });
});
