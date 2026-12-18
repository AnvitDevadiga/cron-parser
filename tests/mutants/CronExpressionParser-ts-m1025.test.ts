import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser rejects numeric values below the field minimum', () => {
  test('a day-of-month value of 0 throws a constraint error naming the 1-31 range', () => {
    expect(() => CronExpressionParser.parse('* * 0 * *', { tz: 'UTC' })).toThrow(
      'Constraint error, got value 0 expected range 1-31',
    );
  });
});
