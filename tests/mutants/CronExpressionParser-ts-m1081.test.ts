import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser range constraints', () => {
  test('rejects a numeric range whose upper bound exceeds the field maximum', () => {
    expect(() => CronExpressionParser.parse('0-61 * * * * *')).toThrow(
      'Constraint error, got range 0-61 expected range 0-59',
    );
  });
});
