import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser range lower bound', () => {
  test('rejects a day-of-month range whose lower bound is below the field minimum', () => {
    expect(() => CronExpressionParser.parse('0 0 0 0-5 * *')).toThrow(
      'Constraint error, got range 0-5 expected range 1-31',
    );
  });
});
