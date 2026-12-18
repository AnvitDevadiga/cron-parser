import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict empty expression', () => {
  test('rejects an empty expression in strict mode with the invalid cron expression message', () => {
    expect(() => CronExpressionParser.parse('', { strict: true })).toThrow('Invalid cron expression');
  });
});
