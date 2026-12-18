import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict field count', () => {
  test('rejects an expression with fewer than 6 fields in strict mode with the field count message', () => {
    expect(() => CronExpressionParser.parse('0 * * * *', { strict: true })).toThrow(
      'Invalid cron expression, expected 6 fields'
    );
  });
});
