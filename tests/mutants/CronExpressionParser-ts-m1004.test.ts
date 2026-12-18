import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser field value limit', () => {
  test('rejects a minute list of 257 repeated values as duplicates rather than as too many values', () => {
    const minutes = Array(257).fill('0').join(',');
    expect(() => CronExpressionParser.parse(`${minutes} * * * *`, { tz: 'UTC' })).toThrow(
      'CronMinute Validation error, duplicate values found: 0',
    );
  });
});
